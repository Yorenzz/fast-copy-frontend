import { ref } from 'vue'

export type ThemeMode = 'light' | 'dark' | 'auto'

const STORAGE_KEY = 'theme-mode'
const isDark = ref(false)
const themeMode = ref<ThemeMode>('auto')

/**
 * 获取系统主题偏好
 */
function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/**
 * 应用主题到 DOM
 */
function applyTheme(dark: boolean) {
  const root = document.documentElement
  if (dark) {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

/**
 * 更新 isDark 状态
 */
function updateIsDark() {
  if (themeMode.value === 'auto') {
    isDark.value = getSystemTheme() === 'dark'
  } else {
    isDark.value = themeMode.value === 'dark'
  }
  applyTheme(isDark.value)
}

/**
 * 暗黑模式 Composable
 */
export function useDark() {
  /**
   * 设置主题模式
   */
  const setThemeMode = (mode: ThemeMode) => {
    themeMode.value = mode
    localStorage.setItem(STORAGE_KEY, mode)
    updateIsDark()
  }

  /**
   * 切换暗黑模式（在 light 和 dark 之间切换）
   */
  const toggleDark = () => {
    const newMode = isDark.value ? 'light' : 'dark'
    setThemeMode(newMode)
  }

  /**
   * 初始化主题
   */
  const initTheme = () => {
    // 从 localStorage 读取保存的主题模式
    const savedMode = localStorage.getItem(STORAGE_KEY) as ThemeMode | null
    if (savedMode && ['light', 'dark', 'auto'].includes(savedMode)) {
      themeMode.value = savedMode
    }

    // 更新主题
    updateIsDark()

    // 监听系统主题变化（仅在 auto 模式下生效）
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handleChange = () => {
        if (themeMode.value === 'auto') {
          updateIsDark()
        }
      }
      mediaQuery.addEventListener('change', handleChange)

      // 返回清理函数
      return () => {
        mediaQuery.removeEventListener('change', handleChange)
      }
    }
  }

  return {
    isDark,
    themeMode,
    setThemeMode,
    toggleDark,
    initTheme
  }
}
