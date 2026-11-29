// Certificates rendered on Home (featured) and Certificates page.
// Tuple format: [title, issuer, year, image, group, imageAlt]
export const certificates = [
  ['Belajar Membuat Aplikasi Web dengan React', 'Dicoding', '2026', '/assets/react_dicoding.png', 'Web', 'Sertifikat Dicoding kelas React atas nama Muhamad Fadhlurrahman'],
  ['Belajar Membuat Front-End Web untuk Pemula', 'Dicoding', '2026', '/assets/frontend_dicoding.png', 'Web', 'Sertifikat Dicoding kelas Front-End untuk Pemula'],
  ['Belajar Pemrograman Dasar dengan Java', 'Dicoding', '2026', '/assets/java_dicoding.png', 'Programming', 'Sertifikat Dicoding kelas dasar pemrograman Java'],
  ['Sertifikat Course JavaScript', 'Dicoding', '2026', '/assets/cert-javascript.png', 'Programming', 'Sertifikat Dicoding kelas Belajar Dasar Pemrograman JavaScript'],
  ['Sertifikat Web Developer', 'Dicoding', '2026', '/assets/cert-web-developer.png', 'Web', 'Sertifikat Dicoding kelas Belajar Membuat Aplikasi Web'],
  ['Full-Stack Development - Nasional', 'Digitalent Komdigi', '2026', '/assets/cert-fullstack.png', 'Web', 'Sertifikat Digitalent Komdigi Full-Stack Development Nasional'],
  ['Front-End & Back-End Development - Nasional', 'Digitalent Komdigi', '2026', '/assets/cert-frontend-backend.png', 'Web', 'Sertifikat Digitalent Komdigi Front-End & Back-End Development Nasional'],
  ['Intermediate Assistant Web Developer - Nasional', 'Digitalent Komdigi', '2026', '/assets/cert-assistant-web-developer.png', 'Web', 'Sertifikat Digitalent Komdigi Intermediate Assistant Web Developer Nasional'],
  ['Pemrograman Dart Dasar', 'ID-Networkers', '2026', '/assets/dart_idn.png', 'Programming', 'Sertifikat ID-Networkers kelas pemrograman Dart'],
  ['Programming Fundamental - Nasional', 'Digitalent Komdigi', '2026', '/assets/cert-programming-fundamental.png', 'Programming', 'Sertifikat Digitalent Komdigi Programming Fundamental Nasional'],
  ['Associate Data Scientist + Python - Nasional', 'Digitalent Komdigi', '2026', '/assets/cert-associate-data-scientist.png', 'Data', 'Sertifikat Digitalent Komdigi Associate Data Scientist dan Python Nasional'],
  ['Data Scientist Supervisor - Nasional', 'Digitalent Komdigi', '2026', '/assets/cert-data-scientist-supervisor.png', 'Data', 'Sertifikat Digitalent Komdigi Data Scientist Supervisor Nasional'],
  ['Study Case Bootcamp Machine Learning & AI for Beginner', 'DQLab', '2026', '/assets/ai_machine_learning.png', 'Data', 'Sertifikat DQLab Study Case Bootcamp Machine Learning & AI for Beginner atas nama Muhamad Fadhlurrahman'],
  ['Study Case Bootcamp Data Analyst with SQL & Python', 'DQLab', '2026', '/assets/python_sql.png', 'Data', 'Sertifikat DQLab Study Case Bootcamp Data Analyst with SQL & Python atas nama Muhamad Fadhlurrahman'],
  ['Study Case Bootcamp Data Analyst with Excel', 'DQLab', '2026', '/assets/excel.png', 'Data', 'Sertifikat DQLab Study Case Bootcamp Data Analyst with Excel atas nama Muhamad Fadhlurrahman'],
  ['Introduction to Data Science with Python', 'DQLab', '2026', '/assets/datascicen_dqlab.png', 'Data', 'Sertifikat DQLab Introduction to Data Science with Python'],
  ['Red Hat System Administration I', 'Red Hat', '2026', '/assets/redhat.png', 'Systems', 'Sertifikat kehadiran Red Hat System Administration I (RH124)'],
  ['Cloud Essentials CA - DEX - AWS - Nasional', 'Digitalent Komdigi / AWS', '2026', '/assets/cert-cloud-aws.png', 'Systems', 'Sertifikat Cloud Essentials AWS Nasional dari Digitalent Komdigi dan AWS'],
  ['Fundamental Of Microsoft Fabric Dan Azure - Nasional', 'Digitalent Komdigi / Microsoft', '2026', '/assets/cert-microsoft-fabric-azure.png', 'Systems', 'Sertifikat Fundamental Microsoft Fabric dan Azure Nasional'],
  ['Fundamental of Cloud Computing - Huawei - Nasional', 'Digitalent Komdigi / Huawei', '2026', '/assets/cert-cloud-huawei.png', 'Systems', 'Sertifikat Fundamental Cloud Computing Huawei Nasional'],
  ['Intermediate Associate Network Administrator - Nasional', 'Digitalent Komdigi', '2026', '/assets/cert-network-administrator.png', 'Networking', 'Sertifikat Digitalent Komdigi Intermediate Associate Network Administrator Nasional'],
  ['Fundamental Cybersecurity - DEX - Google - Nasional', 'Digitalent Komdigi / Google', '2026', '/assets/cert-cybersecurity-google.png', 'Networking', 'Sertifikat Fundamental Cybersecurity Google Nasional'],
  ['Computer and Network Engineering', 'BONET', '2024', '/assets/bonet.png', 'Networking', 'Sertifikat kompetensi BONET bidang teknik komputer dan jaringan'],
  ['Praktik Kerja Lapangan - IT Support', 'PT Indofarma Tbk', '2023', '/assets/indofarma.png', 'Experience', 'Sertifikat praktik kerja lapangan IT Support di PT Indofarma Tbk'],
  ['Praktik Kerja Lapangan - IT Service', 'Madina Group Indonesia', '2023', '/assets/Madina_Flash.png', 'Experience', 'Sertifikat praktik kerja lapangan IT Service di Madina Group Indonesia'],
].map(([title, issuer, year, image, group, imageAlt]) => ({ title, issuer, year, image, group, imageAlt }))

export const certificateGroups = ['Semua', ...new Set(certificates.map((item) => item.group))]

// Certificates highlighted on the Home page (3 cards, 2 columns on mobile).
export const featuredCertificates = [
  'Belajar Membuat Aplikasi Web dengan React',
  'Pemrograman Dart Dasar',
  'Study Case Bootcamp Machine Learning & AI for Beginner',
]
  .map((title) => certificates.find((item) => item.title === title))
  .filter(Boolean)
