<script setup lang="ts">
import { ref } from 'vue'
import { cats, type Task } from './tasks'
import { useTasksStore } from './tasks.store'
import TakeTask from './actions/TakeTask.vue'
import AssignToAuthor from './actions/AssignToAuthor.vue'
import DrawLots from './actions/DrawLots.vue'
import RestoreAssignee from './actions/RestoreAssignee.vue'

const props = defineProps<{ task: Task }>()
const tasksStore = useTasksStore()
const expanded = ref(false)

async function selectCat(event: Event) {
  const select = event.target as HTMLSelectElement
  const result = await tasksStore.assignTask(props.task.id, Number(select.value))
  if (!result.ok) select.value = String(props.task.catId)
}
</script>

<template>
  <div class="task">
    <div class="line">
      <div class="title" draggable="true"
           @dragstart="$event.dataTransfer?.setData('application/x-task-id', String(props.task.id))">
        <span class="grip" aria-hidden="true">⠿</span>
        <span class="number">#{{ props.task.id }}</span>
        {{ props.task.title }}
      </div>
      <select :value="props.task.catId" :aria-label="'Исполнитель задачи ' + props.task.id" @change="selectCat">
        <option v-for="cat in cats" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
      </select>
      <button class="more" :aria-expanded="expanded" :aria-label="'Действия с задачей ' + props.task.id"
              @click="expanded = !expanded">•••</button>
    </div>
    <div v-if="expanded" class="actions">
      <TakeTask :task="props.task" />
      <AssignToAuthor :task="props.task" />
      <DrawLots :task="props.task" />
      <RestoreAssignee :task="props.task" />
    </div>
  </div>
</template>
