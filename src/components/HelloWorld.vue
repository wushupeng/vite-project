<template>
  <div class="row">
  <el-select v-model="sourceType" placeholder="Select" style="width: 240px" @change="emitActions">
    <el-option
      v-for="item in options"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    />
  </el-select>
  <el-checkbox label="是否使用流量" v-model="isTraffic" />
  <el-input-number v-model="num" :min="0" :max="4" @change="closeWindow" />
  <el-button type="primary" @click="handleConfirm">确定</el-button>
  </div>
  <div class="row" v-if="showCountingDown">
    <el-checkbox label="自动暂停" v-model="enableAutoPause" @change="toggleEnableAutoPause"/>
    <div v-if="showCountingDownTime">{{ time }}s</div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import useCountingDown from '@/hooks/useCountingDown.js';

const {time,isPending,
        startCountingDown,
        terminalCountingDown,
        reset} = useCountingDown();
const sourceType = ref('6')
const num = ref(0)
const isTraffic = ref(false)
const enableAutoPause = ref(true)
const options = [
  {
    value: '6',
    label: '中心拉流',
  },
  {
    value: '2',
    label: '设备拉流',
  },
]

const showCountingDown = computed(() => {
  return sourceType.value === '2' && isTraffic.value;
})
const showCountingDownTime = computed(() => {
  return isPending.value && enableAutoPause.value;
})

//methods
const emitActions = (value) => {
  if(value === '2' && isTraffic.value && enableAutoPause.value){
    startCountingDown();
  }else{
    terminalCountingDown();
  }
}

const toggleEnableAutoPause = (value) => {
  if(value){
    if(sourceType.value === '2' && isTraffic.value){
      reset();
    }
  }else{
    terminalCountingDown();
    reset();
  }
}

const handleConfirm = () => {
  if(num.value > 0){
    emitActions(sourceType.value);
  }
}

const closeWindow = () => {
  if(num.value === 0){
    terminalCountingDown();
    reset();
  }
}
</script>
<style lang="css" scoped>
.row {
  height: 32px;
  display: flex;
  gap:8px;
  align-items: center;
  margin-bottom: 16px;
}
</style>