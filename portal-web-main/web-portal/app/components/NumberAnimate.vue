<template>
  <div class="number-animate-view">
    <div v-for="(digit, index) in digits" :key="index" class="number-animate-column-container">
      <div 
        class="number-animate-column" 
        :class="{ increase: isAnimating }"
        :style="{ transform: `translateY(-${digit * 10}%)` }"
      >
        <div class="number-animate-digit"><span>0</span></div>
        <div class="number-animate-digit"><span>1</span></div>
        <div class="number-animate-digit"><span>2</span></div>
        <div class="number-animate-digit"><span>3</span></div>
        <div class="number-animate-digit"><span>4</span></div>
        <div class="number-animate-digit"><span>5</span></div>
        <div class="number-animate-digit"><span>6</span></div>
        <div class="number-animate-digit"><span>7</span></div>
        <div class="number-animate-digit"><span>8</span></div>
        <div class="number-animate-digit"><span>9</span></div>
        <div class="number-animate-digit"><span>,</span></div>
        <div class="number-animate-digit"><span>.</span></div>
        <div class="number-animate-digit"><span>-</span></div>
      </div>
      <span class="number-placeholder">{{ digit }}</span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  value: {
    type: Number,
    default: 0
  },
  duration: {
    type: Number,
    default: 4000
  }
})

const digits = ref([])
const isAnimating = ref(false)

function updateDigits() {
  const valueStr = String(props.value)
  digits.value = valueStr.split('').map(d => parseInt(d) || 0)
}

onMounted(() => {
  updateDigits()
  // 触发动画
  setTimeout(() => {
    isAnimating.value = true
  }, 100)
})

watch(() => props.value, () => {
  updateDigits()
})
</script>

<style scoped>
.number-animate-view {
  display: flex;
  height: auto;
  overflow: hidden;
  position: relative;
}

.number-placeholder {
  visibility: hidden;
}

.number-animate-column-container {
  position: relative;
  height: 37px !important;
  width: 28px;
}

.number-animate-column {
  height: 370px !important;
  position: absolute;
  top: 0;
  transition: transform var(--duration, 4s) cubic-bezier(0.37, 0.37, 0.11, 1.25);
}

.number-animate-column.increase {
  color: #00b200;
}

.number-animate-digit {
  height: 10%;
  background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAmCAMAAADkx9tQAAAAOVBMVEXv8/b///81vf////76+/7w9Pd50f9byv81uf81v/80u/9cy/7y9fjy8/d20f+k3/5gyP9Ew/6i3f0QWSitAAAApUlEQVQ4y6WPWxaDIAxEeZjyEIp2/4vtJP2g7WmDyqAmx8uQwWS33b50x8Nli9G4Zq31WPwV9bYBL6+2o94twFZRNFnDqtuLG/WyW482j/0Z7Fkoh2fzbi7vsrzcVPKxe1EEbH6JqpQMrOifW8wEqLmncFUxHTg8KZSAh9FImZ0mZmc5/JK7wj1MTuq9XStEVBCARIWMdPhRHpid9nUNQd7wqd25J+DdBuMsyIy4AAAAAElFTkSuQmCC') no-repeat;
  background-size: 100% 100%;
  color: #1a91eb;
  float: left;
  font-size: 20px;
  font-weight: 700;
  height: 37px !important;
  padding-top: 3px;
  width: 28px;
}

.number-animate-digit > span {
  display: block;
  height: 37px;
  width: 28px;
  line-height: 37px;
}
</style>
