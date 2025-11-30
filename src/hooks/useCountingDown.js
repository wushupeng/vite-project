import { computed, onMounted, ref } from "vue";
import CountingDown from '@/common/CountingDown';
import { STATE, DURATION } from '@/common/dict';

export default function useCountingDown() {
    let instance = null;
    const time = ref(DURATION);
    const isPending = ref(false);
    const success = () => {
        console.log("counting down resolved");
    };
    const fail = () => {
        console.log("counting down rejected");
    };
    const stateHook = (state) => {
        if (state === STATE.PENDING) {
            console.log("counting down is pending");
            isPending.value = true;
        } else {
            isPending.value = false;
        }
    }
    function createInstance() {
        if (instance === null) {
            instance = new CountingDown(time, success, fail, stateHook);
        }
        return instance;
    }
    function startCountingDown() {
        if (instance.state === STATE.INIT || instance.state === STATE.RESOLVED || instance.state === STATE.REJECTED) {
            instance.start();
        }
    }
    function terminalCountingDown() {
        if (instance.state === STATE.PENDING) {
            instance.terminal();
        }
    }
    function reset() {
        instance.reset();
    }
    onMounted(() => { createInstance(); });
    return {
        time,
        isPending,
        createInstance,
        startCountingDown,
        terminalCountingDown,
        reset
    }
}
