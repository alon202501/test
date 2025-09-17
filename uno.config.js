import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetUno,
  presetWind,
  transformerDirectives,
  transformerVariantGroup
} from 'unocss'
import presetChinese from 'unocss-preset-chinese'
import presetAntd from 'unocss-preset-antd'

export default defineConfig({
  presets: [
    presetUno(),
    presetWind(),
    presetAttributify(),
    presetIcons({
      collections: {
        'ant-design': () => import('@iconify-json/ant-design/icons.json').then(i => i.default),
        'carbon': () => import('@iconify-json/carbon/icons.json').then(i => i.default),
        'tabler': () => import('@iconify-json/tabler/icons.json').then(i => i.default)
      },
      scale: 1.2,
      warn: true
    }),
    presetChinese({
      chineseType: 'simplified'
    }),
    presetAntd()
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup()
  ],
  shortcuts: [
    // 布局相关
    ['flex-center', 'flex items-center justify-center'],
    ['flex-between', 'flex items-center justify-between'],
    ['flex-around', 'flex items-center justify-around'],
    ['flex-col-center', 'flex flex-col items-center justify-center'],
    
    // 文本相关
    ['text-ellipsis', 'overflow-hidden text-ellipsis whitespace-nowrap'],
    ['text-ellipsis-2', 'overflow-hidden line-clamp-2'],
    ['text-ellipsis-3', 'overflow-hidden line-clamp-3'],
    
    // 按钮样式
    ['btn', 'px-4 py-2 rounded border border-transparent font-medium text-sm transition-colors cursor-pointer'],
    ['btn-primary', 'btn bg-blue-500 text-white hover:bg-blue-600'],
    ['btn-secondary', 'btn bg-gray-500 text-white hover:bg-gray-600'],
    ['btn-outline', 'btn border-gray-300 text-gray-700 hover:bg-gray-50'],
    
    // 卡片样式
    ['card', 'bg-white rounded-lg shadow-sm border border-gray-200 p-4'],
    ['card-hover', 'card hover:shadow-md transition-shadow'],
    
    // 输入框样式
    ['input', 'px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'],
    
    // 页面容器
    ['container-sm', 'max-w-screen-sm mx-auto px-4'],
    ['container-md', 'max-w-screen-md mx-auto px-4'],
    ['container-lg', 'max-w-screen-lg mx-auto px-4'],
    ['container-xl', 'max-w-screen-xl mx-auto px-4'],
    
    // 响应式网格
    ['grid-responsive', 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'],
    
    // 动画
    ['animate-fade-in', 'animate-duration-300 animate-ease-in-out animate-fade-in'],
    ['animate-slide-up', 'animate-duration-300 animate-ease-in-out animate-slide-in-up']
  ],
  theme: {
    colors: {
      primary: {
        50: '#eff6ff',
        100: '#dbeafe',
        200: '#bfdbfe',
        300: '#93c5fd',
        400: '#60a5fa',
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
        800: '#1e40af',
        900: '#1e3a8a'
      },
      success: {
        50: '#f0f9ff',
        100: '#e0f2fe',
        200: '#bae6fd',
        300: '#7dd3fc',
        400: '#38bdf8',
        500: '#0ea5e9',
        600: '#0284c7',
        700: '#0369a1',
        800: '#075985',
        900: '#0c4a6e'
      },
      warning: {
        50: '#fffbeb',
        100: '#fef3c7',
        200: '#fde68a',
        300: '#fcd34d',
        400: '#fbbf24',
        500: '#f59e0b',
        600: '#d97706',
        700: '#b45309',
        800: '#92400e',
        900: '#78350f'
      },
      error: {
        50: '#fef2f2',
        100: '#fee2e2',
        200: '#fecaca',
        300: '#fca5a5',
        400: '#f87171',
        500: '#ef4444',
        600: '#dc2626',
        700: '#b91c1c',
        800: '#991b1b',
        900: '#7f1d1d'
      }
    },
    fontFamily: {
      sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif'],
      mono: ['SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace']
    },
    breakpoints: {
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px'
    }
  },
  rules: [
    // 自定义规则
    [/^text-shadow-(.+)$/, ([, c]) => ({ 'text-shadow': `0 2px 4px ${c}` })],
    [/^backdrop-blur-(.+)$/, ([, c]) => ({ 'backdrop-filter': `blur(${c}px)` })]
  ],
  safelist: [
    // 确保这些类不会被清除
    'i-ant-design:home',
    'i-ant-design:user',
    'i-ant-design:setting',
    'i-carbon:menu',
    'i-carbon:close',
    'i-tabler:sun',
    'i-tabler:moon'
  ]
})