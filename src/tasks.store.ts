import { defineStore } from 'pinia'
import { ref } from 'vue'
import { notify } from './notify'
import { initialTasks, type Task } from './tasks'

export type AssignmentResult =
  | { ok: true; task: Task }
  | { ok: false; id: number }

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref(initialTasks)
  let failOnce = true

  function changeAssignee(id: number, catId: number): AssignmentResult {
    const task = tasks.value.find(item => item.id === id)
    if (!task) return { ok: false, id }
    if (task.catId === catId) return { ok: true, task }

    // One reproducible failure per page load.
    if (id === 102 && failOnce) {
      failOnce = false
      return { ok: false, id }
    }

    return { ok: true, task: { ...task, previousCatId: task.catId, catId } }
  }

  function updateTask(updated: Task) {
    tasks.value = tasks.value.map(task => task.id === updated.id ? updated : task)
  }

  function notifyAssignment(result: AssignmentResult) {
    notify({ message: result.ok ? 'Исполнитель изменён' : 'Не удалось передать задачу' })
  }

  async function assignTask(id: number, catId: number, { silent = false } = {}) {
    const result = changeAssignee(id, catId)
    if (result.ok) updateTask(result.task)
    if (!silent) notifyAssignment(result)
    return result
  }

  return { tasks, assignTask }
})
