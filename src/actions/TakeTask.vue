<script setup lang="ts">
import { currentCat, type Task } from '../tasks'
import { useTasksStore } from '../tasks.store'

const props = defineProps<{ task: Task }>()
const tasksStore = useTasksStore()
</script>

<template>
  <button v-if="props.task.catId !== currentCat.id"
          @click="tasksStore.assignTask(props.task.id, currentCat.id)">Взять себе</button>
</template>
