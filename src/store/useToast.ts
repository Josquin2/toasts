import { useStore } from './toastStore'
import type { Toast } from '@/types/toast'

export function useToast() {
  const defaultSettings: Toast = {
    text: 'write some text in your toast!',
    position: 'bottom-right',
    duration: 2500,
    theme: 'dark',
  }
  const { setToast, deleteToast } = useStore()
  let counter: number = 0
  // create toast here

  function toastWithSettings(settings: Toast) {
    setToast(counter, settings)

    return new Promise<void>((res) => {
      counter++
      setTimeout(res, settings.duration)
    }).finally(() => {
      deleteToast(counter)
    })
  }

  function toast(text: string) {
    const toastSettings = { ...defaultSettings, text }
    const toastId = counter++

    setToast(toastId, toastSettings)

    return new Promise<void>((resolve) => {
      setTimeout(resolve, toastSettings.duration)
      counter++
    }).finally(() => {
      deleteToast(toastId)
    })
  }

  return { toast, toastWithSettings }
}
