<script setup lang="ts">
import TaskRow from './TaskRow.vue'
import { useTasksStore } from './tasks.store'

const tasksStore = useTasksStore()
</script>

<template>
  <section class="list" aria-label="Список задач">
    <div v-for="task in tasksStore.tasks" :key="task.id" class="row">
      <TaskRow :task="task" />
    </div>
  </section>
</template>
