export interface Toast {
  text: string
  position: ToastPosition
  duration: number
  theme: ToastTheme
}

export type ToastTheme = 'dark' | 'light'
export type ToastPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

