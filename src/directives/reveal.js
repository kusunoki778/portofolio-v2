const MAX_TOTAL_STAGGER = 420
const DEFAULT_STAGGER = 70
const INTRO_FALLBACK = 2600

let observer = null
let introPending = !introSeen()
let queued = []

function introSeen() {
  try {
    return sessionStorage.getItem('portfolio-intro-seen') === '1'
  } catch {
    return true
  }
}

function reduceMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getObserver() {
  if (observer) return observer

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const node = entry.target
        observer.unobserve(node)
        node.classList.add('is-visible')

        const onEnd = (event) => {
          if (event.target !== node || event.animationName !== 'reveal-in') return
          node.removeEventListener('animationend', onEnd)
          node.classList.remove('reveal', 'is-visible')
          node.style.removeProperty('--reveal-delay')
        }
        node.addEventListener('animationend', onEnd)
      }
    },
    { threshold: 0.01, rootMargin: '0px 0px -4% 0px' },
  )

  return observer
}

function observe(node) {
  if (node.isConnected) getObserver().observe(node)
}

function flushQueue() {
  introPending = false
  const nodes = queued
  queued = []
  nodes.forEach(observe)
}

if (typeof window !== 'undefined') {
  window.addEventListener('portfolio:intro-done', flushQueue)
  window.setTimeout(flushQueue, INTRO_FALLBACK)
}

export const reveal = {
  mounted(el, binding) {
    if (reduceMotion()) return

    const value = typeof binding.value === 'number' ? binding.value : DEFAULT_STAGGER
    const nodes = binding.modifiers.stagger ? Array.from(el.children) : [el]
    if (!nodes.length) return

    const step = binding.modifiers.stagger
      ? Math.min(value, MAX_TOTAL_STAGGER / Math.max(1, nodes.length - 1))
      : 0

    el.__revealNodes = nodes

    nodes.forEach((node, index) => {
      const delay = binding.modifiers.stagger ? Math.round(index * step) : value
      node.style.setProperty('--reveal-delay', `${delay}ms`)
      node.classList.add('reveal')

      if (introPending) {
        queued.push(node)
        return
      }

      observe(node)
    })
  },

  unmounted(el) {
    const nodes = el.__revealNodes || []
    nodes.forEach((node) => {
      if (observer) observer.unobserve(node)
      node.classList.remove('reveal', 'is-visible')
      node.style.removeProperty('--reveal-delay')
    })
    delete el.__revealNodes
  },
}
