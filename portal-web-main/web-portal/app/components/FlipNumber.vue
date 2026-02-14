<template>
  <span class="flip-number">{{ displayValue }}</span>
</template>

<script setup>
const props = defineProps({
  value: {
    type: Number,
    default: 0
  }
})

const displayValue = ref('0')

function formatNumber(num) {
  return num.toString().padStart(6, '0')
}

watch(() => props.value, (newVal) => {
  displayValue.value = formatNumber(newVal)
}, { immediate: true })
</script>

<style scoped>
.flip-number {
  font-family: 'Courier New', monospace;
  letter-spacing: 2px;
}
</style>
