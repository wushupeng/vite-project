import { STATE, DURATION } from "./dict.js"

export default class CountingDown {
    constructor(timeRef, resolve, reject, stateHook) {
        this.time = timeRef;
        this.state = STATE.INIT;
        this.animateId = 0;
        this.lastTS = 0;
        this.resolve = resolve;
        this.reject = reject;
        this.stateHook = stateHook;
    }
    autoPause() {
        this.resolve();
        clearInterval(this.animateId);
        this.state = STATE.RESOLVED;
        this.stateHook(this.state);
    }
    step() {
        this.time.value--;
        if (this.time.value === 0) {
            this.autoPause();
        }
    }
    start() {
        if (this.state === STATE.PENDING) return;
        if (this.state !== STATE.INIT) { this.reset(); }
        this.lastTS = performance.now()
        this.animateId = setInterval(()=>this.step(),1000);
        this.state = STATE.PENDING;
        this.stateHook(this.state);
    }
    terminal() {
        if (this.state != STATE.PENDING) return;
        clearInterval(this.animateId);
        this.state = STATE.REJECTED;
        this.reject();
        this.stateHook(this.state);
    }
    reset() {
        this.state = STATE.INIT;
        clearInterval(this.animateId);
        this.animateId = 0;
        this.lastTS = 0;
        this.time.value = DURATION;
        this.stateHook(this.state);
    }

}