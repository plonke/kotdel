import { shallowRef } from 'vue'

interface Notice {
  message: string
  action?: { label: string; onClick: () => void }
}

export const notice = shallowRef<Notice>()

export function notify(options: Notice) {
  notice.value = options
}

export function dismiss() {
  notice.value = undefined
}
