import { reactive, type Reactive } from 'vue'
import type { Toast } from '@/types/toast'

const state: Reactive<Map<number, Toast>> = reactive(new Map())

export function useStore() {
  function getToast(id: number) {
    if (!state.has(id)) {
      throw new Error('there is no such id')
    }
    return state.get(id)
  }

  function setToast(id: number, toast: Toast) {
    if (state.has(id)) {
      throw new Error('there is a toast with this id')
    }
    state.set(id, toast)

    console.log(state.get(id))
  }

  function deleteToast(id: number) {
    console.log(`id: ${id}`)
    console.log(state.has(id))
    if (!state.has(id)) {
      throw new Error('there is no such id')
    }
    state.delete(id)
  }

  return { state, getToast, setToast, deleteToast }
}
