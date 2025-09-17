import { createApp } from 'vue'
// import pinia from './store'
// import router from './router'
import App from './App.vue'

// 样式导入
import 'ant-design-vue/dist/reset.css'
import './assets/styles/index.less'
import 'uno.css'

/**
 * 注册全局组件
 */
async function registerGlobalComponents(app) {
  // app.use(pinia)
  // app.use(router)
}

/**
 * 启动脚本
 * @returns {*} app
 */
async function bootApp() {
  // 创建应用实例
  const app = createApp(App)
  // 注册全局组件
  await registerGlobalComponents(app)
  // 挂载应用
  app.mount('#app')
  //
  return app
}

// 启动应用
bootApp(app).then(() => {
  // 开发环境下的调试信息
  if (import.meta.env.DEV) {
    console.log('🚀 NMJL Web Template 启动成功！')
    console.log('📦 当前环境：', import.meta.env.MODE)
    console.log('🌐 API 地址：', import.meta.env.VITE_API_BASE_URL || '未配置')
  }
})


