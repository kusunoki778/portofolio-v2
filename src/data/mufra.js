// Answer engine for Asisten Mufra.
// Local rules only: no network, no model, so answers stay accurate to the portfolio data.
import { certificates } from './certificates.js'
import { education, experience, profile, skills } from './profile.js'
import { projects } from './projects.js'

const stopWords = new Set([
  'belajar', 'membuat', 'aplikasi', 'dengan', 'untuk', 'pemula', 'dasar', 'course',
  'sertifikat', 'sertifikasi', 'nasional', 'digitalent', 'komdigi', 'dari', 'yang',
  'studi', 'case', 'bootcamp', 'the', 'of', 'dan',
])

const genericProjectWords = new Set(['web', 'mobile', 'system', 'management', 'mini', 'apps', 'site', 'peta', 'lapak'])

const negativeWords = ['jelek', 'buruk', 'bodoh', 'goblok', 'anjing', 'babi', 'sampah', 'scam', 'penipu', 'nipu', 'memalukan', 'payah', 'cupu', 'gagal']
const positiveWords = ['keren', 'bagus', 'mantap', 'hebat', 'wow', 'nice', 'good', 'suka', 'pintar', 'rapi', 'kece', 'solid']

const normalize = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/nde\s*kat/g, 'ndekat')
    .replace(/\bumkm\b/g, 'ndekat')
    .replace(/\bproject\b/g, 'proyek')
    .replace(/\bapa aja\b/g, 'apa saja')
    .replace(/\bportofolio\b/g, 'portfolio')
const has = (text, words) => words.some((word) => text.includes(word))

const projectList = () => `Semua proyek yang terdata: ${projects.map((project) => project.title).join(', ')}.`

const findProject = (text) => {
  const scored = projects
    .map((project) => {
      const words = `${project.title} ${project.slug.replaceAll('-', ' ')}`
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((word) => word.length >= 4 && !genericProjectWords.has(word))
      const score = words.filter((word) => new RegExp(`\\b${word}\\b`).test(text)).length
      return { project, score }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  return scored[0]?.project
}

const projectReply = (project, text) => {
  if (has(text, ['masalah', 'problem', 'latar belakang'])) return `Masalah yang ingin diselesaikan di ${project.title}: ${project.problem}`
  if (has(text, ['solusi', 'cara kerja', 'cara mengatasi'])) return `Solusi ${project.title}: ${project.solution}`
  if (has(text, ['fitur', 'highlight', 'kelebihan'])) {
    return `Fitur utama ${project.title}: ${project.highlights?.join(' ') || 'belum ada rincian fitur.'}`
  }
  if (has(text, ['link', 'demo', 'repo', 'github', 'situs'])) {
    const links = []
    if (project.link) links.push(`Demo: ${project.link}`)
    if (project.repo) links.push(`Kode sumber: ${project.repo}`)
    return links.length ? links.join('. ') : `${project.title} belum punya tautan demo atau kode sumber yang dipublikasikan.`
  }
  return `${project.title} adalah ${project.type.toLowerCase()} (${project.year}), ${project.context.toLowerCase()}. ${project.summary} Teknologi: ${project.stack.join(', ')}. Peran Muhamad: ${project.role}`
}

const certificateReply = (text) => {
  const tokens = text.split(' ').filter((token) => token.length >= 3 && !stopWords.has(token))
  const scored = certificates
    .map((certificate) => {
      const title = certificate.title.toLowerCase()
      const score = tokens.filter((token) => new RegExp(`\\b${token}\\b`).test(title)).length
      return { certificate, score }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  if (scored.length) {
    const best = scored[0].score
    const matches = scored.filter((item) => item.score === best).map((item) => item.certificate)
    if (matches.length === 1) {
      const certificate = matches[0]
      return `${certificate.title} dari ${certificate.issuer}, tahun ${certificate.year}, kategori ${certificate.group}.`
    }
    return `Sertifikat yang cocok: ${matches.map((item) => item.title).join('; ')}.`
  }

  const issuer = ['dicoding', 'dqlab', 'digitalent', 'red hat', 'bonet', 'id-networkers'].find((name) => text.includes(name))
  if (issuer) {
    const matches = certificates.filter((item) => item.issuer.toLowerCase().includes(issuer))
    if (matches.length) {
      const label = matches[0].issuer.split(' / ')[0]
      return `Sertifikat dari ${label}: ${matches.map((item) => item.title).join('; ')}.`
    }
  }

  const counts = [...new Set(certificates.map((item) => item.group))]
    .map((group) => `${group} ${certificates.filter((item) => item.group === group).length}`)
    .join(', ')
  return `Portfolio ini memuat ${certificates.length} sertifikat: ${counts}.`
}

const skillReply = () => `Bidang yang dikuasai: ${skills.map(([label, items]) => `${label} (${items})`).join('. ')}.`

const educationReply = () => education.map((item) => `${item.role} di ${item.place} (${item.period}). ${item.detail}`).join(' ')

const experienceReply = () => experience.map((item) => `${item.role} di ${item.place}, ${item.period}. ${item.detail}`).join(' ')

const greetingReply = (text) => {
  if (/^(assalamualaikum|assalamu alaikum|salam)/.test(text)) {
    return 'Waalaikumsalam. Saya Asisten Mufra. Saya bisa bantu soal proyek, teknologi, sertifikat, CV, dan kontak.'
  }
  const time = text.match(/^selamat (pagi|siang|sore|malam)/)
  if (time) {
    return `Selamat ${time[1]}! Saya Asisten Mufra. Saya bisa bantu soal proyek, teknologi, sertifikat, CV, dan kontak.`
  }
  if (/^(halo|hallo|hai|hi|hello|hey)\b/.test(text)) {
    return 'Halo! Saya Asisten Mufra. Saya bisa bantu soal proyek, teknologi, sertifikat, CV, dan kontak. Mau mulai dari mana?'
  }
  if (/^(pagi|siang|sore|malam)\b/.test(text)) {
    return `Selamat ${text.split(' ')[0]}! Saya Asisten Mufra. Saya bisa bantu soal proyek, teknologi, sertifikat, CV, dan kontak.`
  }
  return null
}

const capability =
  'Saya bisa bantu menjelaskan proyek, teknologi, sertifikat, pendidikan, pengalaman, CV, kontak, dan informasi singkat tentang Muhamad. Coba tanya "Jelaskan Livora" atau "Siapa Muhamad?".'

export const mufraFallback =
  'Saya belum yakin maksud pertanyaannya. Saya bisa bantu soal proyek, teknologi, sertifikat, pendidikan, pengalaman, CV, atau kontak. Contoh: "Jelaskan Livora" atau "Siapa Muhamad?" Kalau butuh info lain, silakan hubungi Muhamad lewat email.'

export const answer = (value) => {
  const text = normalize(value)
  if (!text) return mufraFallback

  if (has(text, negativeWords)) {
    return 'Saya di sini untuk membantu informasi portfolio. Kalau ada pertanyaan soal proyek, teknologi, sertifikat, pendidikan, pengalaman, CV, atau kontak, silakan.'
  }

  if (has(text, ['sertifikat', 'sertifikasi'])) return certificateReply(text)

  const mentionedProject = findProject(text)
  if (mentionedProject) return projectReply(mentionedProject, text)

  if (text.includes('bisa apa') || text.includes('bisa bantu') || text === 'bantuan' || text === 'help') return capability

  if (text.includes('kamu siapa') || text.includes('siapa kamu') || text.includes('siapa mufra') || text.includes('mufra itu') || text.includes('perkenalkan')) {
    return 'Saya Asisten Mufra, asisten virtual di portfolio Muhamad Fadhlurrahman. Saya membantu menjawab pertanyaan tentang proyek, teknologi, sertifikat, pendidikan, pengalaman, CV, dan kontak.'
  }

  if (text.includes('fadhlurrahman') || text.includes('siapa muhamad') || text.includes('tentang muhamad')) {
    return `${profile.name} adalah ${profile.headline} yang berbasis di ${profile.location}. Ia membangun aplikasi web dan mobile, dan terbuka untuk magang pengembangan perangkat lunak. Saat ini ia memperdalam ${profile.focus}.`
  }

  if (has(text, ['developer', 'programmer', 'engineer', 'full stack', 'fullstack', 'pengembang'])) {
    return 'Muhamad berfokus pada pengembangan aplikasi web dan mobile. Teknologi yang paling sering dipakai: React, Vue, Laravel, PHP, TypeScript, JavaScript, dan Flutter. Ia juga terbuka untuk magang pengembangan perangkat lunak.'
  }

  if (has(text, positiveWords)) {
    return 'Terima kasih. Kalau ingin tahu lebih jauh, saya bisa bantu soal proyek, teknologi, sertifikat, pendidikan, pengalaman, CV, dan kontak.'
  }

  if (text.includes('proyek') && has(text, ['apa saja', 'daftar', 'pernah'])) return projectList()
  if (text.includes('proyek')) return 'Ada beberapa proyek web dan mobile, termasuk Nadi, RT Management System, TMII CMS, Livora, dan MyResep. Semua proyek ada di halaman Proyek.'
  if (has(text, ['teknologi', 'skill', 'stack', 'keahlian'])) return skillReply()
  if (has(text, ['pendidikan', 'kuliah', 'sekolah', 'kampus', 'ipk', 'jurusan'])) return educationReply()
  if (has(text, ['pengalaman', 'kerja', 'magang', 'internship', 'pkl'])) {
    if (text === 'magang' || has(text, ['lowongan', 'tersedia', 'bisa magang', 'cari magang', 'butuh magang'])) {
      return 'Muhamad terbuka untuk magang pengembangan perangkat lunak atau pengembang web. Pengalaman PKL sebelumnya ada di PT Madina Flash dan PT Indofarma Tbk.'
    }
    return experienceReply()
  }
  if (has(text, ['cv', 'resume', 'riwayat hidup'])) return 'CV tersedia di halaman CV dan bisa dibaca langsung atau diunduh.'
  if (has(text, ['hubungi', 'kontak', 'email', 'github', 'linkedin'])) {
    return `Email: ${profile.email}. GitHub: ${profile.github}. LinkedIn: ${profile.linkedin}. Silakan hubungi lewat email atau LinkedIn untuk diskusi atau peluang magang.`
  }

  if (/^(makasih|terima kasih|thanks|thank you|thx|tq)\b/.test(text)) return 'Sama-sama. Kalau ada yang ingin ditanyakan soal portfolio, silakan.'
  if (text.includes('apa kabar')) return 'Baik, terima kasih. Saya siap membantu soal proyek, teknologi, sertifikat, pendidikan, pengalaman, CV, dan kontak.'
  if (/^(oke|ok|siap|baik|sip|mantap)\b/.test(text)) return 'Siap. Silakan tanya kapan saja.'

  const greeting = greetingReply(text)
  if (greeting) return greeting

  return mufraFallback
}
