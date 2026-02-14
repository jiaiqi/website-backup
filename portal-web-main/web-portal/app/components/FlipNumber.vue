<template>
  <div class="flip-number flex justify-center gap-1">
    <span 
      v-for="(digit, index) in displayDigits" 
      :key="index"
      class="digit-box"
    >
      {{ digit }}
    </span>
  </div>
</template>

<script setup>
const props = defineProps({
  value: {
    type: Number,
    default: 0
  },
  digits: {
    type: Number,
    default: 6
  }
})

const displayDigits = computed(() => {
  const str = props.value.toString()
  const padded = str.padStart(props.digits, '0')
  return padded.split('')
})
</script>

<style scoped>
.flip-number {
  font-family: 'Courier New', monospace;
}

.digit-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 32px;
  background: rgba(255, 255, 255, 0.9);
  color: #333;
  font-size: 18px;
  font-weight: bold;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
