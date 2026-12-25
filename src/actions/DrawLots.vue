<script setup lang="ts">
import { cats, type Task } from '../tasks'
import { useTasksStore } from '../tasks.store'

const props = defineProps<{ task: Task }>()
const tasksStore = useTasksStore()

function drawLots() {
  const others = cats.filter(cat => cat.id !== props.task.catId)
  const winner = others[Math.floor(Math.random() * others.length)]
  tasksStore.assignTask(props.task.id, winner.id)
}
</script>

<template>
  <button @click="drawLots">Выбрать жребием</button>
</template>
