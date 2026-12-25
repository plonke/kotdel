<script setup lang="ts">
import { cats, type Task } from '../tasks'
import { useTasksStore } from '../tasks.store'

const props = defineProps<{ task: Task }>()
const tasksStore = useTasksStore()
</script>

<template>
  <button v-if="props.task.authorId !== props.task.catId"
          @click="tasksStore.assignTask(props.task.id, props.task.authorId)">
    Назначить автору · {{ cats.find(cat => cat.id === props.task.authorId)?.name }}
  </button>
</template>
