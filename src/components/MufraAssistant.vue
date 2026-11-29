<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'

const open = ref(false)
const question = ref('')
const messages = ref([
  { from: 'mufra', text: 'Halo, saya Asisten Mufra. Ada yang bisa dibantu?' },
])
const typing = ref(false)
const suggestions = ['Proyek apa yang pernah dibuat?', 'Teknologi apa yang dikuasai?', 'Bagaimana cara menghubungi?']

const closeOnEscape = (event) => {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => window.addEventListener('keydown', closeOnEscape))
onUnmounted(() => window.removeEventListener('keydown', closeOnEscape))

const answer = (value) => {
  const text = value.toLowerCase()
  if (text.includes('mufra') || text.includes('kamu siapa') || text.includes('siapa kamu') || text.includes('perkenalkan')) return 'Saya Asisten Mufra, asisten virtual di portfolio Muhamad Fadhlurrahman. Saya membantu menjawab pertanyaan tentang proyek, teknologi, sertifikat, CV, dan kontak.'
  if (text.includes('proyek')) return 'Ada beberapa proyek web dan mobile, termasuk Nadi, RT Management System, TMII CMS, Livora, dan MyResep. Lihat halaman Proyek untuk detailnya.'
  if (text.includes('teknologi') || text.includes('skill')) return 'Teknologi yang digunakan mencakup React, Vue, Laravel, PHP, TypeScript, JavaScript, Flutter, dan database SQL.'
  if (text.includes('sertifikat')) return 'Portfolio ini memuat 25 sertifikat dalam kategori Web, Programming, Data, Systems, Networking, dan Experience.'
  if (text.includes('cv') || text.includes('resume')) return 'CV tersedia di halaman CV dan bisa dibaca langsung atau diunduh.'
  if (text.includes('hubungi') || text.includes('kontak') || text.includes('email')) return 'Untuk informasi lebih lanjut, silakan hubungi Muhamad melalui email.'
  return 'Saya belum menemukan informasi tersebut di portfolio. Untuk informasi lebih lanjut, silakan hubungi Muhamad melalui email.'
}

const ask = async (value = question.value) => {
  const text = value.trim()
  if (!text || typing.value) return
  messages.value.push({ from: 'user', text })
  question.value = ''
  typing.value = true
  await nextTick()
  window.setTimeout(() => {
    messages.value.push({ from: 'mufra', text: answer(text) })
    typing.value = false
  }, 650)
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
          <p class="max-w-[85%] rounded-xl px-3 py-2 text-sm leading-6" :class="message.from === 'user' ? 'bg-[var(--text-primary)] text-[var(--surface)]' : 'bg-[var(--surface-card)] text-[var(--text-primary)]'">{{ message.text }}</p>
        </div>
        <p v-if="typing" class="w-fit rounded-xl bg-[var(--surface-card)] px-3 py-2 text-sm tracking-[0.25em] text-[var(--text-muted)]" aria-label="Mufra sedang mengetik">•••</p>
      </div>
      <div class="flex flex-wrap gap-1.5 px-3 pb-3">
        <button v-for="suggestion in suggestions" :key="suggestion" type="button" class="rounded-full border border-[var(--line)] px-2.5 py-1 text-xs text-[var(--text-muted)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]" @click="ask(suggestion)">{{ suggestion }}</button>
      </div>
      <form class="flex gap-2 border-t border-[var(--line)] p-3" @submit.prevent="ask()">
        <label class="sr-only" for="mufra-question">Pertanyaan untuk Mufra</label>
        <input id="mufra-question" v-model="question" type="text" class="min-w-0 flex-1 rounded-lg border border-[var(--line-strong)] bg-transparent px-3 py-2 text-sm outline-none placeholder:text-[var(--text-faint)] focus:border-[var(--text-primary)]" placeholder="Tulis pertanyaan..." autocomplete="off" />
        <button type="submit" class="rounded-lg bg-[var(--text-primary)] px-3 py-2 text-sm font-bold text-[var(--surface)]" :disabled="typing">Kirim</button>
      </form>
    </section>
    <button v-if="!open" type="button" class="mufra-launcher group flex items-center gap-3 rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-2.5 text-left shadow-lg shadow-black/10" aria-label="Buka Asisten Mufra" @click="open = true">
      <span class="mufra-robot" aria-hidden="true"><span class="mufra-antenna" /><span class="mufra-face"><i /><i /></span></span>
      <span><strong class="block text-sm text-[var(--text-primary)]">Asisten Mufra</strong><span class="block text-xs text-[var(--text-muted)]">Tanya tentang portfolio</span></span>
    </button>
  </div>
</template>
