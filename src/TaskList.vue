<script setup lang="ts">
import { ref } from 'vue'
import TaskRow from './TaskRow.vue'
import { notify } from './notify'
import { cats } from './tasks'
import { useTasksStore, type AssignmentResult } from './tasks.store'

const tasksStore = useTasksStore()
const selectedIds = ref<number[]>([])
const assigneeId = ref(0)

function submit() {
  assignSelected(selectedIds.value, assigneeId.value)
  selectedIds.value = []
  assigneeId.value = 0
}

async function assignSelected(ids: number[], catId: number) {
  const results = await Promise.all(
    ids.map(id => tasksStore.assignTask(id, catId, { silent: true }))
  )

  showSummary(results, catId)
}

function showSummary(results: AssignmentResult[], catId: number) {
  const failedIds = results.flatMap(result => result.ok ? [] : [result.id])
  const assigned = results.length - failedIds.length

  notify({
    message: `Передано ${assigned} из ${results.length}`,
    action: failedIds.length > 0
      ? {
          label: 'Повторить неудачные',
          onClick: () => assignSelected(failedIds, catId),
        }
      : undefined,
  })
}
</script>

<template>
  <section class="list" aria-label="Список задач">
    <form class="bulk" @submit.prevent="submit">
      <strong>Выбрано · {{ selectedIds.length }}</strong>
      <select v-model="assigneeId" aria-label="Новый исполнитель">
        <option disabled :value="0">Новый исполнитель</option>
        <option v-for="cat in cats" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
      </select>
      <button :disabled="!selectedIds.length || !assigneeId">Передать</button>
    </form>

    <div v-for="task in tasksStore.tasks" :key="task.id" class="row">
      <input v-model="selectedIds" type="checkbox" :value="task.id" :aria-label="'Выбрать задачу ' + task.id">
      <TaskRow :task="task" />
    </div>
  </section>
</template>

<style scoped>
.bulk {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .6rem;
  padding: .8rem 1.2rem;
  border-bottom: 1px solid #eeeae7;
}
strong { margin-right: auto; font-size: .9rem; }
button { background: #6245c3; color: white; }
button:disabled { background: #eae8ef; color: #656070; cursor: default; }
input { width: 1.1rem; height: 1.1rem; margin: 0; accent-color: #6245c3; cursor: pointer; }
</style>
