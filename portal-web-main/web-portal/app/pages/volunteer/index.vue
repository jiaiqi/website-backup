<template>
  <div class="flex w-full flex-col items-center bg-[#ecf0f5] min-h-screen">
    <div class="w-[1400px] flex-col relative">
      <!-- Banner区域 -->
      <div class="flex flex-col w-full relative">
        <img class="w-full" src="/images/ribbon1.d7b79c2d.png" alt="img">
        
        <!-- Logo -->
        <a class="absolute left-[10%] top-[5%]" href="/">
          <img src="/images/visitor_logo.3de96393.png" alt="logo">
        </a>
        
        <!-- 统计数据卡片 - 右侧 -->
        <div class="countindexdiv">
          <div class="countindexnumber">
            <div v-for="stat in statistics" :key="stat.statKey" class="flex flex-col mb-4">
              <label class="numberlabel">{{ stat.statName }}（{{ stat.unit || '人' }}）</label>
              <div class="flex flex-row w-full justify-center items-center">
                <FlipNumber :value="stat.statValue" />
              </div>
            </div>
          </div>
        </div>
        
        <!-- 快捷入口 -->
        <div class="absolute left-[5%] top-[65%] w-[90%]">
          <section class="block min-h-[250px] p-[15px]">
            <div class="block">
              <div class="relative w-full block bg-white mt-[7%] rounded-[50px] shadow-[0_1px_15px_0_rgba(0,0,0,0.1)]">
                <div class="flex flex-row py-5 px-4">
                  <div class="entry-item">
                    <a href="#" class="loginindex"><i class="fa fa-user loginindexi"></i></a>
                    <a href="#" class="loginindex">文艺志愿者登录</a>
                  </div>
                  <div class="entry-item borderleft">
                    <a href="#" class="loginindex"><i class="fa fa-users loginindexi"></i></a>
                    <a href="#" class="loginindex">文艺志愿组织登录</a>
                  </div>
                  <div class="entry-item borderleft">
                    <a href="#" class="loginindex"><i class="fa fa-bullhorn loginindexi"></i></a>
                    <a href="#" class="loginindex">重大活动(项目)申报</a>
                  </div>
                  <div class="entry-item borderleft">
                    <a href="#" class="loginindex"><i class="fa fa-search loginindexi"></i></a>
                    <a href="#" class="loginindex">文艺志愿组织查询</a>
                  </div>
                  <div class="entry-item borderleft z-[1000]">
                    <NuxtLink to="/volunteer/register" class="loginindex"><i class="fa fa-user-plus loginindexi"></i></NuxtLink>
                    <NuxtLink to="/volunteer/register" class="loginindex">文艺志愿者注册</NuxtLink>
                  </div>
                  <div class="entry-item borderleft z-[1000] flex items-end">
                    <a href="#" class="loginindex">操作文档</a>
                  </div>
                  <div class="entry-item"></div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      
      <!-- 志愿者之星 -->
      <div class="flex flex-col items-center mt-[30px] mb-[50px]">
        <div class="text-center mb-8">
          <h2 class="text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <span class="text-yellow-500">★★★</span>
            文艺志愿服务之星
            <span class="text-yellow-500">★★★</span>
          </h2>
        </div>
        <div class="flex flex-row flex-wrap justify-center gap-6">
          <div v-for="star in stars" :key="star.id" class="star-item">
            <div class="star-avatar-container">
              <div class="star-avatar-ring">
                <div class="star-avatar-inner">
                  <img v-if="star.avatar" :src="getImageUrl(star.avatar)" :alt="star.name">
                  <div v-else class="star-avatar-placeholder">
                    <i class="fa fa-user"></i>
                  </div>
                </div>
              </div>
              <div class="star-badge">CLAVA</div>
            </div>
            <div class="star-name">{{ star.name }}</div>
            <div class="star-hours">{{ star.serviceHours }}小时</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const volunteer = useVolunteer()
const runtimeConfig = useRuntimeConfig()

const statistics = ref([])
const stars = ref([])

function getImageUrl(url) {
  if (!url) return ''
  if (url.startsWith('http')) return url
  return runtimeConfig.public.apiBase + url
}

onMounted(async () => {
  try {
    statistics.value = await volunteer.getStatistics()
    stars.value = await volunteer.getStars()
  } catch (error) {
    console.error('获取数据失败:', error)
  }
})
</script>

<style scoped>
.countindexdiv {
  position: absolute;
  right: 5%;
  top: 15%;
  z-index: 10;
}

.countindexnumber {
  background: linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%);
  border-radius: 8px;
  padding: 20px;
  color: white;
  min-width: 200px;
}

.numberlabel {
  font-size: 12px;
  opacity: 0.8;
  margin-bottom: 4px;
}

.entry-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 20px;
  min-width: 100px;
}

.entry-item.borderleft {
  border-left: 1px solid #e5e7eb;
}

.loginindex {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #374151;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
}

.loginindex:hover {
  color: #3b82f6;
}

.loginindexi {
  font-size: 24px;
  margin-bottom: 8px;
  color: #f97316;
}

.entry-item:nth-child(2) .loginindexi {
  color: #22c55e;
}

.entry-item:nth-child(3) .loginindexi {
  color: #ef4444;
}

.entry-item:nth-child(4) .loginindexi {
  color: #a855f7;
}

.entry-item:nth-child(5) .loginindexi {
  color: #3b82f6;
}

.star-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 10px;
}

.star-avatar-container {
  position: relative;
  width: 120px;
  height: 120px;
}

.star-avatar-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.star-avatar-inner {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: white;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.star-avatar-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.star-avatar-placeholder {
  color: #9ca3af;
  font-size: 40px;
}

.star-badge {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%) translateY(50%);
  background: #2563eb;
  color: white;
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 4px;
}

.star-name {
  margin-top: 20px;
  background: linear-gradient(180deg, #fef08a 0%, #fbbf24 100%);
  padding: 4px 16px;
  border-radius: 20px;
  font-weight: bold;
  color: #1f2937;
}

.star-hours {
  margin-top: 4px;
  font-size: 14px;
  color: #6b7280;
}
</style>
