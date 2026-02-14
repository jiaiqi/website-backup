<template>
  <div class="flex w-full flex-col items-center bg-[#ecf0f5] min-h-screen">
    <div class="w-[1400px] flex-col relative">
      <!-- Banner区域 -->
      <div class="flex flex-col w-full relative">
        <img class="w-full" src="/images/ribbon1.d7b79c2d.png" alt="img">
        
        <!-- Logo -->
        <!-- <a class="absolute left-[10%] top-[5%]" href="/">
          <img src="/images/visitor_logo.3de96393.png" alt="logo">
        </a> -->
        
        <!-- 快捷入口 -->
        <div class="absolute left-[5%] top-[65%] w-[90%]">
          <section class="block min-h-[250px] p-[15px]">
            <div class="block">
              <div class="relative w-full block bg-white mt-[7%] rounded-[50px] shadow-[0_1px_15px_0_rgba(0,0,0,0.1)]">
                <div class="flex flex-row py-5 px-4">
                  <div class="entry-item">
                    <a href="javascript:;" @click="openRegisterDialog" class="loginindex"><i class="fa fa-user loginindexi"></i></a>
                    <a href="javascript:;" @click="openRegisterDialog" class="loginindex">文艺志愿者登录</a>
                  </div>
                  <div class="entry-item borderleft">
                    <a href="https://zg.wyzyz.org/rts/web/clav-xh-admin/PageHome" class="loginindex"><i class="fa fa-users loginindexi"></i></a>
                    <a href="https://zg.wyzyz.org/rts/web/clav-xh-admin/PageHome" class="loginindex">文艺志愿组织登录</a>
                  </div>
                  <div class="entry-item borderleft">
                    <a href="javascript:;" @click="openRegisterDialog" class="loginindex"><i class="fa fa-bullhorn loginindexi"></i></a>
                    <a href="javascript:;" @click="openRegisterDialog" class="loginindex">重大活动(项目)申报</a>
                  </div>
                  <div class="entry-item borderleft">
                    <a href="javascript:;" @click="openRegisterDialog" class="loginindex"><i class="fa fa-search loginindexi"></i></a>
                    <a href="javascript:;" @click="openRegisterDialog" class="loginindex">文艺志愿组织查询</a>
                  </div>
                  <div class="entry-item borderleft z-[1000]">
                    <a href="javascript:;" @click="openRegisterDialog" class="loginindex"><i class="fa fa-user-plus loginindexi"></i></a>
                    <a href="javascript:;" @click="openRegisterDialog" class="loginindex">文艺志愿者注册</a>
                  </div>
                  <div class="entry-item borderleft z-[1000] flex items-end">
                    <a href="javascript:;" @click="openRegisterDialog" class="loginindex">操作文档</a>
                  </div>
                  <div class="entry-item"></div>
                </div>
              </div>
            </div>
          </section>
        </div>
        
        <!-- 统计卡片 -->
        <div class="countindexdiv">
          <div class="countindexnumber">
            <div v-for="stat in statistics.slice(0, 5)" :key="stat.statKey" class="flex flex-col mb-1">
              <label class="numberlabel">{{ stat.statName }}（{{ stat.unit || '人' }}）</label>
              <div class="flex flex-row w-full justify-center items-center">
                <NumberAnimate :value="stat.statValue" />
              </div>
            </div>
          </div>
        </div>
        
        <!-- 丝带装饰 -->
        <img
          src="data:image/png;base64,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"
          class="ribbon1top" alt="img">
        <img
          src="data:image/png;base64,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"
          class="ribbon1bottom" alt="img">
      </div>
      
      <!-- 志愿者之星 -->
      <div class="flex w-full flex-col mt-[150px]">
        <!-- 标题背景 -->
        <div class="volunteer-title-bg xl:w-[1170px] lg:w-[970px] md:w-[750px] h-[172px] ml-[3%] self-center items-center justify-center bg-cover">
          <label class="label_colorindex labelposition">
            <i class="fa fa-star starfont"></i>
            <i class="fa fa-star starfont"></i>
            <i class="fa fa-star starfont"></i>
            <a class="!text-[#313d4f] !text-[28px] !font-bold" href="/volunteer">文艺志愿服务之星</a>
            <i class="fa fa-star starfont"></i>
            <i class="fa fa-star starfont"></i>
            <i class="fa fa-star starfont"></i>
            <a class="float-right mt-[6%] mr-[3%]" href="/volunteer">
              <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAAEAgMAAAD+L4dCAAAADFBMVEUAgf8AAAAAgf8Agf8/2NOJAAAAA3RSTlPjAEle0lMTAAAAF0lEQVQI12NoCuOMUGCwCfkYfABCQkQAXcYH2xwm9gwAAAAASUVORK5CYII=" alt="img">
            </a>
          </label>
        </div>
        
        <!-- 志愿者列表 -->
        <div class="xl:w-[1170px] lg:w-[970px] md:w-[750px] self-center px-[15px] mt-[124px] relative clearfix">
          <div v-for="star in stars" :key="star.id" class="w-1/4 px-[15px] float-left text-center pb-[30px] relative">
            <div class="relative">
                <img class="voluntservicea-avatar max-w-full rounded-full h-[250px] w-[250px] border-solid border-4 border-[#ac8c5b]"
                     :src="getFullImageUrl(star.avatar) || '/images/visitor_logo.3de96393.png'">
                <span class="voluntservicea1">
                  <p>{{ star.name }}</p>({{ star.serviceHours }}小时)
                </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 底部 -->
    <footer class="main-footer">
      <div class="xl:w-[1170px] lg:w-[970px] md:w-[750px] h-auto mx-auto relative main-footer-bg">
        <!-- <div class="lastfont">Copyright © 2024<a href="http://www.wyzyz.org/" target="_blank" rel="noreferrer">中国文联网络文艺传播中心</a>. 版权所有</div>
        <div class="lastfont">技术支持:&nbsp;<a href="#" target="_blank" rel="noreferrer">文艺网（北京）传媒有限公司</a></div>
        <ul class="main-footerul">友情链接：<a href="http://www.cflac.org.cn/" target="_blank" rel="noreferrer"><u>中国文学艺术界联合会</u></a>&nbsp;<a href="http://www.wyzyz.org/" target="_blank" rel="noreferrer"><u>中国文艺志愿者</u></a>&nbsp;<a href="https://chinavolunteer.mca.gov.cn/site/home" target="_blank" rel="noreferrer"><u>全国志愿服务信息系统</u></a></ul>
        <div class="lastfont"><a href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer">京ICP备14006586号-2</a></div>
     -->
      </div> 
    </footer>

    <!-- 注册弹窗 -->
    <Teleport to="body">
      <div v-if="showRegisterDialog" class="register-dialog-overlay" @click.self="closeRegisterDialog">
        <div class="register-dialog-content">
          <button class="register-dialog-close" @click="closeRegisterDialog">
            <i class="fa fa-times"></i>
          </button>
          <div class="register-dialog-body" :style="{ backgroundColor: registerConfig?.backgroundColor || '#B03023' }">
            <img 
              :src="registerConfig?.bannerImage || '/images/register-banner.png'" 
              class="register-banner" 
              alt="banner"
              @error="$event.target.src = '/images/register-banner.png'"
            >
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
const volunteer = useVolunteer()
const { getFullImageUrl } = useImage()

const showRegisterDialog = ref(false)
const registerConfig = ref(null)

const statistics = ref([
  { statKey: 'users', statName: '注册用户数', statValue: 161368, unit: '人' },
  { statKey: 'volunteers', statName: '注册文艺志愿者数', statValue: 93899, unit: '人' },
  { statKey: 'organizations', statName: '注册文艺志愿者组织数', statValue: 5296, unit: '个' },
  { statKey: 'activities', statName: '文艺志愿活动数', statValue: 16386, unit: '次' },
  { statKey: 'hours', statName: '文艺志愿服务时长', statValue: 1426001, unit: '小时' }
])
const stars = ref([
  { id: 1, name: '武晓霞', serviceHours: 4614, avatar: '' },
  { id: 2, name: '康呼和', serviceHours: 3612, avatar: '' },
  { id: 3, name: '霍志宁', serviceHours: 2561, avatar: '' },
  { id: 4, name: '谢林宏', serviceHours: 2521, avatar: '' },
  { id: 5, name: '董建辉', serviceHours: 2459, avatar: '' },
  { id: 6, name: '李萍', serviceHours: 2394, avatar: '' },
  { id: 7, name: '左利涛', serviceHours: 2386, avatar: '' },
  { id: 8, name: '宋子奇', serviceHours: 2212, avatar: '' }
])

function openRegisterDialog() {
  showRegisterDialog.value = true
  document.body.style.overflow = 'hidden'
}

function closeRegisterDialog() {
  showRegisterDialog.value = false
  document.body.style.overflow = ''
}

onMounted(async () => {
  try {
    const qrcodeData = await volunteer.getRegisterQrcode()
    if (qrcodeData) {
      registerConfig.value = {
        ...qrcodeData,
        bannerImage: getFullImageUrl(qrcodeData.bannerImage),
        qrcodeImage: getFullImageUrl(qrcodeData.qrcodeImage)
      }
    }

    const statsData = await volunteer.getStatistics()
    if (statsData && statsData.length > 0) {
      statistics.value = statsData
    }
    const starsData = await volunteer.getStars()
    if (starsData && starsData.length > 0) {
      stars.value = starsData
    }
  } catch (error) {
    console.error('获取数据失败:', error)
  }
})
</script>

<style scoped>
/* 快捷入口样式 */
.entry-item {
  width: 16.66666667%;
}

.borderleft {
  border-left: 1px solid #dfe2e9;
}

.loginindex,
.loginindex:hover {
  color: #313d4f;
  display: block;
  font-size: 18px;
  line-height: 30px;
  text-align: center;
  width: 100%;
  text-decoration: none;
}

.loginindexi {
  color: #ee8f0a;
  display: block;
  font-size: 48px;
  margin-bottom: 5px;
  text-align: center;
  width: 100%;
}

/* 统计卡片样式 */
.countindexdiv {
  background: url('/images/countbg.png');
  background-size: 100% 100%;
  height: 454px;
  position: absolute;
  right: 9%;
  top: 15%;
  width: 317px;
}

.countindexnumber {
  margin: 40px auto;
  padding: 10px 0;
  text-align: center;
  width: 79%;
}

.numberlabel {
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  line-height: 2em;
  margin-bottom: 5px;
}

/* 丝带装饰样式 */
.ribbon1top {
  position: absolute;
  right: 0;
  top: 0;
  vertical-align: middle;
}

.ribbon1bottom {
  position: absolute;
  right: 19.9%;
  top: 55%;
  vertical-align: middle;
}

/* 志愿者之星标题背景 */
.volunteer-title-bg {
  background: url('/images/visitor_volunteer.png');
  background-size: 100% 100%;
  position: relative;
}

/* 志愿者之星标题样式 */
.starfont {
  color: #7f90a4;
  font-size: 8px;
  margin-left: 12px;
  margin-right: 12px;
}

.label_colorindex {
  color: #313d4f;
  display: block;
  font-size: 28px;
  padding-top: 6%;
  text-align: center;
  width: 100%;
}

.labelposition {
  left: 3%;
  position: absolute;
  width: 90% !important;
}

/* 志愿者卡片样式 */
.voluntservicea-avatar{
  background: url('/images/visitor_logo.3de96393.png');
  background-size: 100% 100%;
  width: 250px;
  height: 250px;
}
.voluntservicea1 {
  background: url('data:image/png;base64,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') no-repeat;
  background-size: 100% 100%;
  color: #313d4f;
  font-size: 12px;
  height: 85px;
  left: 0;
  line-height: 47px;
  position: absolute;
  text-align: center;
  top: 85%;
  width: 100%;
}

.voluntservicea1 p {
  display: inline;
  font-size: 18px;
  font-weight: 700;
}

/* 底部样式 */
.main-footer {
  background: #ecf0f5 url('/images/footer.png') no-repeat;
  background-size: 100% 100%;
  border: none;
  height: 400px;
  padding: 0;
  width: 100%;
  margin-top: -100px;
  margin-bottom: 50px;
}

/* .main-footer-bg {
  font-weight: 400;
  padding-top: 11%;
  color: #313d4f;
  font-size: 14px;
  text-align: center;
} */

.lastfont {
  color: #313d4f;
  font-size: 14px;
  text-align: center;
  display: block;
  width: 100%;
  margin-bottom: 5px;
}

.main-footerul {
  display: inline-block;
  margin: 10px auto;
  padding: 0;
  text-align: center;
  width: 100%;
}

.main-footer-bg a {
  color: #313d4f;
  font-size: 14px;
}

/* 清除浮动 */
.clearfix::after {
  content: "";
  display: table;
  clear: both;
}

/* 注册弹窗样式 */
.register-dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.register-dialog-content {
  position: relative;
  max-width: 800px;
  max-height: 90vh;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.register-dialog-close {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: all 0.3s ease;
}

.register-dialog-close:hover {
  background: #fff;
  transform: scale(1.1);
}

.register-dialog-close i {
  font-size: 18px;
  color: #333;
}

.register-dialog-body {
  max-height: 90vh;
  overflow-y: auto;
}

.register-banner {
  display: block;
  width: 100%;
  height: auto;
  max-height: 85vh;
  object-fit: contain;
}

@media (max-width: 768px) {
  .register-dialog-content {
    max-width: 95%;
    max-height: 95vh;
  }

  .register-dialog-close {
    width: 32px;
    height: 32px;
    top: 8px;
    right: 8px;
  }

  .register-dialog-close i {
    font-size: 16px;
  }
}
</style>
