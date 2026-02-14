<template>
  <span class="number-animate">{{ displayValue }}</span>
</template>

<script setup>
const props = defineProps({
  value: {
    type: Number,
    default: 0
  },
  duration: {
    type: Number,
    default: 2000
  }
})

const displayValue = ref(0)
let animationFrame = null

function animateNumber(start, end, duration) {
  const startTime = performance.now()
  
  function update(currentTime) {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    
    // 使用 easeOutExpo 缓动函数
    const easeProgress = 1 - Math.pow(2, -10 * progress)
    displayValue.value = Math.floor(start + (end - start) * easeProgress)
    
    if (progress < 1) {
      animationFrame = requestAnimationFrame(update)
    } else {
      displayValue.value = end
    }
  }
  
  animationFrame = requestAnimationFrame(update)
}

function formatNumber(num) {
  return num.toLocaleString('zh-CN')
}

onMounted(() => {
  animateNumber(0, props.value, props.duration)
})

onUnmounted(() => {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
  }
})

watch(() => props.value, (newValue) => {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
  }
  animateNumber(displayValue.value, newValue, props.duration)
})
</script>
