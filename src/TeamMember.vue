<script setup lang="ts">
import { ref } from 'vue'
import type { cats } from './tasks'
import { useTasksStore } from './tasks.store'

const props = defineProps<{ cat: typeof cats[number] }>()
const tasksStore = useTasksStore()
const hovered = ref(false)

function dropTask(event: DragEvent) {
  hovered.value = false
  const id = Number(event.dataTransfer?.getData('application/x-task-id'))
  const task = tasksStore.tasks.find(task => task.id === id)
  if (task && task.catId !== props.cat.id) tasksStore.assignTask(id, props.cat.id)
}
</script>

<template>
  <div class="member" :class="{ hovered }" :style="{ background: props.cat.color }"
       @dragover.prevent="hovered = true" @dragleave="hovered = false" @drop.prevent="dropTask">
    <strong>{{ props.cat.name }}</strong>
    <span>Задач · {{ tasksStore.tasks.filter(task => task.catId === props.cat.id).length }}</span>
    <svg viewBox="0 0 100 90" aria-hidden="true">
      <path :fill="props.cat.fur" stroke="#382e35" stroke-width="2.6"
            d="M12 48 13 12Q14 5 20 9L40 23Q50 21 60 23L80 9Q86 5 87 12L88 48Q103 85 81 99H19Q-3 85 12 48Z" />
      <path fill="#f6ab9e" d="M20 33V17L33 27ZM80 33V17L67 27Z"/>
      <g fill="#382e35">
        <path v-if="props.cat.id === 1" d="M38 26l4 11 2-12m3 0 4 14 3-14m2 0 3 12 4-11"/>
        <ellipse cx="34" cy="50" rx="3.1" ry="5.3"/><ellipse cx="66" cy="50" rx="3.1" ry="5.3"/>
        <path d="M46 55Q50 53 54 55L50 59Z"/>
      </g>
      <path d="M42 60q4 6 8-2 4 8 8 2M8 57l14 2M8 67l14-3M92 57l-14 2M92 67l-14-3"
            stroke="#382e35" fill="none" stroke-width="2" stroke-linecap="round"/>
    </svg>
  </div>
</template>
