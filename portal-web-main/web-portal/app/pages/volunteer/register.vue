<template>
  <div class=" w-full py-xl" :style="{ backgroundColor: config?.backgroundColor || '#B03023' }">
    <div class="h-full w-full flex flex-col">
      <!-- Banner图片 -->
      <div class="mx-auto px-4 max-w-[1075px]">
        <img 
          :src="config?.bannerImage || '/images/register-banner.png'" 
          class="w-full h-auto object-cover max-h-[650px]" 
          alt="banner"
          @error="$event.target.src = '/images/register-banner.png'"
        >
      </div>

          <!-- 返回按钮 -->
      <NuxtLink to="/volunteer" class="w-[200px] mx-auto text-center mt-8 px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full transition">
        返回智慧平台
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
const volunteer = useVolunteer()
const { getFullImageUrl } = useImage()

const config = ref(null)

onMounted(async () => {
  try {
    const data = await volunteer.getRegisterQrcode()
    if (data) {
      config.value = {
        ...data,
        bannerImage: getFullImageUrl(data.bannerImage),
        qrcodeImage: getFullImageUrl(data.qrcodeImage),
        description2: data.description?.split('，')[1] || '参与文艺志愿活动！'
      }
    }
  } catch (error) {
    console.error('获取配置失败:', error)
  }
})
</script>

<style scoped>
/* 确保页面填满视口 */
.h-screen {
  height: 100vh;
  height: 100dvh; /* 动态视口高度，适配移动端 */
}
</style>
