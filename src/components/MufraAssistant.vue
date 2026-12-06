<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { answer, mufraFallback } from '../data/mufra'

const open = ref(false)
const question = ref('')
const messages = ref([
  { from: 'mufra', text: 'Halo, saya Asisten Mufra. Ada yang bisa dibantu?' },
])
const typing = ref(false)

const closeOnEscape = (event) => {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => window.addEventListener('keydown', closeOnEscape))
onUnmounted(() => window.removeEventListener('keydown', closeOnEscape))

const askRemote = async (history) => {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 20000)

  try {
    const response = await fetch('/api/mufra', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history }),
      signal: controller.signal,
    })
    if (!response.ok) return null

    const data = await response.json()
    return typeof data.reply === 'string' && data.reply.trim() ? data.reply.trim() : null
  } catch {
    return null
  } finally {
    window.clearTimeout(timer)
  }
}

const ask = async (value = question.value) => {
  const text = value.trim()
  if (!text || typing.value) return

  messages.value.push({ from: 'user', text })
  question.value = ''
  typing.value = true

  const started = Date.now()
  const local = answer(text)
  let reply = local

  // Known portfolio questions stay local and exact. Only free-form questions
  // reach the AI, and any API failure falls back to the local answer.
  if (local === mufraFallback) {
    const history = messages.value
      .slice(-7, -1)
      .map((message) => ({ role: message.from === 'user' ? 'user' : 'assistant', content: message.text }))
    history.push({ role: 'user', content: text })
    reply = (await askRemote(history)) || local
  }

  const wait = Math.max(0, 320 - (Date.now() - started))
  window.setTimeout(() => {
    messages.value.push({ from: 'mufra', text: reply })
    typing.value = false
  }, wait)
}
</script>

<template>
  <div class="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
    <section v-if="open" class="mb-3 flex w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] shadow-xl shadow-black/10" aria-label="Asisten Mufra">
      <header class="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
        <div><strong class="block text-sm">Asisten Mufra</strong><span class="text-xs text-[var(--text-muted)]">Siap membantu</span></div>
        <button type="button" class="rounded-md px-2 py-1 text-lg leading-none text-[var(--text-muted)] hover:text-[var(--text-primary)]" aria-label="Tutup Asisten Mufra" @click="open = false">×</button>
      </header>
      <div class="max-h-80 space-y-3 overflow-y-auto p-3" aria-live="polite">
        <div v-for="(message, index) in messages" :key="index" class="flex" :class="message.from === 'user' ? 'justify-end' : 'justify-start'">
          <p class="max-w-[85%] whitespace-pre-line rounded-xl px-3 py-2 text-sm leading-6" :class="message.from === 'user' ? 'bg-[var(--text-primary)] text-[var(--surface)]' : 'bg-[var(--surface-card)] text-[var(--text-primary)]'">{{ message.text }}</p>
        </div>
        <p v-if="typing" class="w-fit rounded-xl bg-[var(--surface-card)] px-3 py-2 text-sm tracking-[0.25em] text-[var(--text-muted)]" aria-label="Mufra sedang mengetik">•••</p>
      </div>
      <form class="flex gap-2 border-t border-[var(--line)] p-3" @submit.prevent="ask()">
        <label class="sr-only" for="mufra-question">Pertanyaan untuk Mufra</label>
        <input id="mufra-question" v-model="question" type="text" class="min-w-0 flex-1 rounded-lg border border-[var(--line-strong)] bg-transparent px-3 py-2 text-sm outline-none placeholder:text-[var(--text-faint)] focus:border-[var(--text-primary)]" placeholder="Tulis pertanyaan..." autocomplete="off" />
        <button type="submit" class="rounded-lg bg-[var(--text-primary)] px-3 py-2 text-sm font-bold text-[var(--surface)]" :disabled="typing">Kirim</button>
      </form>
    </section>
    <button v-if="!open" type="button" class="mufra-launcher group relative grid size-14 place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] shadow-lg shadow-black/10" aria-label="Buka Asisten Mufra" @click="open = true">
      <span class="mufra-tip" aria-hidden="true">Asisten Mufra</span>
      <span class="mufra-robot" aria-hidden="true"><span class="mufra-antenna" /><span class="mufra-face"><i /><i /></span></span>
    </button>
  </div>
</template>
