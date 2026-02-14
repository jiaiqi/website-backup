<template>
  <div class="number-animate-view">
    <div v-for="(item, index) in displayItems" :key="index" class="number-animate-column-container">
      <div v-if="item.type === 'digit'" class="number-animate-digit-bg">
        <div
          class="number-animate-column"
          :class="{ 'animate-ready': animationReady }"
          :style="{ transform: `translateY(-${item.value * 10}%)` }"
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
        </div>
      </div>
      <div v-else class="number-animate-symbol">
        <span>{{ item.char }}</span>
      </div>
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

const displayItems = ref([])
const animationReady = ref(false)

function formatNumber(num) {
  return num.toLocaleString('en-US')
}

function createDigitItems(val, initialValue = 0) {
  const formatted = formatNumber(val)
  const items = []
  for (const char of formatted) {
    if (/\d/.test(char)) {
      items.push({
        type: 'digit',
        value: initialValue,
        targetValue: parseInt(char)
      })
    } else {
      items.push({ type: 'symbol', char })
    }
  }
  return items
}

function animateToValue(val) {
  const formatted = formatNumber(val)
  let digitIndex = 0

  for (const char of formatted) {
    if (/\d/.test(char)) {
      if (displayItems.value[digitIndex] && displayItems.value[digitIndex].type === 'digit') {
        displayItems.value[digitIndex].value = parseInt(char)
      }
      digitIndex++
    }
  }
}

onMounted(() => {
  displayItems.value = createDigitItems(props.value, 0)

  requestAnimationFrame(() => {
    animationReady.value = true

    requestAnimationFrame(() => {
      animateToValue(props.value)
    })
  })
})

watch(() => props.value, (newVal) => {
  animateToValue(newVal)
})
</script>

<style scoped>
.number-animate-view {
  display: flex;
  height: auto;
  overflow: hidden;
  position: relative;
}

.number-animate-column-container {
  position: relative;
  height: 37px;
  width: 28px;
}

.number-animate-digit-bg {
  position: relative;
  height: 37px;
  width: 28px;
  overflow: hidden;
  background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAmCAMAAADkx9tQAAAAOVBMVEXv8/b///81vf////76+/7w9Pd50f9byv81uf81v/80u/9cy/7y9fjy8/d20f+k3/5gyP9Ew/6i3f0QWSitAAAApUlEQVQ4y6WPWxaDIAxEeZjyEIp2/4vtJP2g7WmDyqAmx8uQwWS33b50x8Nli9G4Zq31WPwV9bYBL6+2o94twFZRNFnDqtuLG/WyW482j/0Z7Fkoh2fzbi7vsrzcVPKxe1EEbH6JqpQMrOifW8wEqLmncFUxHTg8KZSAh9FImZ0mZmc5/JK7wj1MTuq9XStEVBCARIWMdPhRHpid9nUNQd7wqd25J+DdBuMsyIy4AAAAAElFTkSuQmCC') no-repeat;
  background-size: 100% 100%;
}

.number-animate-column {
  position: absolute;
  top: 0;
  left: 0;
  height: 370px;
}

.number-animate-column.animate-ready {
  transition: transform 4s cubic-bezier(0.37, 0.37, 0.11, 1.25);
}

.number-animate-digit {
  height: 37px;
  width: 28px;
  color: #1a91eb;
  font-size: 20px;
  font-weight: 700;
  line-height: 37px;
  text-align: center;
}

.number-animate-digit > span {
  display: block;
  height: 37px;
  width: 28px;
}

.number-animate-symbol {
  height: 37px;
  width: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1a91eb;
  font-size: 20px;
  font-weight: 700;
}

.number-animate-symbol > span {
  display: block;
  text-align: center;
}
</style>
