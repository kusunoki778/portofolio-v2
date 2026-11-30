<script setup>
import { onMounted, ref } from 'vue'

const visible = ref(false)

const finishIntro = () => window.dispatchEvent(new Event('portfolio:intro-done'))

onMounted(() => {
  if (sessionStorage.getItem('portfolio-intro-seen')) return
  visible.value = true
  sessionStorage.setItem('portfolio-intro-seen', '1')
  window.setTimeout(() => { visible.value = false }, 1100)
})
</script>

<template>
  <Transition name="intro" @after-leave="finishIntro">
    <div v-if="visible" class="fixed inset-0 z-[100] grid place-items-center bg-[var(--surface)]" aria-label="Membuka portfolio" role="status">
      <p class="font-mono text-sm tracking-[0.12em] text-[var(--text-muted)]">Membuka portfolio...</p>
    </div>
  </Transition>
</template>
