<script setup lang="ts">
import TaskList from './TaskList.vue'
import TeamMember from './TeamMember.vue'
import { currentCat, cats } from './tasks'
import { notice, dismiss } from './notify'

function reset() {
  window.location.reload()
}
</script>

<template>
  <header>
    <strong><img src="/cat.svg" alt="" width="34">Котдел</strong>
    <button class="link" @click="reset">Сбросить</button>
    <span class="profile">Вы — {{ currentCat.name }}</span>
  </header>

  <main>
    <h1>Задачи команды</h1>
    <p class="hint">Перетащите задачу на кота или выберите исполнителя в списке.</p>
    <div class="team">
      <TeamMember v-for="cat in cats" :key="cat.id" :cat="cat" />
    </div>
    <TaskList />
  </main>

  <div role="status">
    <div v-if="notice" class="toast">
      {{ notice.message }}
      <button v-if="notice.action" @click="notice.action.onClick">
        {{ notice.action.label }}
      </button>
      <button aria-label="Закрыть" @click="dismiss">×</button>
    </div>
  </div>
</template>
