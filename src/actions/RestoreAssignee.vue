<script setup lang="ts">
import { cats, type Task } from '../tasks'
import { useTasksStore } from '../tasks.store'

const props = defineProps<{ task: Task }>()
const tasksStore = useTasksStore()
</script>

<template>
  <button v-if="props.task.previousCatId"
          @click="tasksStore.assignTask(props.task.id, props.task.previousCatId)">
    Вернуть · {{ cats.find(cat => cat.id === props.task.previousCatId)?.name }}
  </button>
</template>
