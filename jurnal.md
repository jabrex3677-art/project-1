# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [Muhammad Jibril]

**Kelas:** [ 11 ]

**Nama Proyek:** project-1

**Link Vercel:** [-]

---

## ðŸ—ï¸ 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite
- **Routing:** `react-router-dom`
- **Styling:** [ CSS Modules]
- **Manajemen State:** `useState` & `localStorage`
- **AI Code Editor / LLM Assistant:** [ ChatGPT ]

**Alasan Pemisahan Komponen:***Tuliskan alasan logismu mengapa kamu membagi komponen seperti Header, Footer, atau Card. Bagaimana struktur folder `src/components` milikmu?*

> [Dengan cara ini, proses pengembangan dan debugging menjadi lebih mudah karena setiap bagian memiliki tanggung jawab tersendiri. Struktur folder src/components saya digunakan untuk menyimpan komponen-komponen UI agar project lebih terorganisir dan scalable ketika project berkembang menjadi lebih besar.]
> [ Selain itu, pemisahan komponen membuat tampilan dapat digunakan kembali (reusable) pada halaman lain tanpa harus menulis ulang kode yang sama. ]

---

## ðŸ—£ï¸ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks (misalnya saat menyambungkan LocalStorage dengan form contact).*

**Prompt 1 (Fokus pada Logika / State):**

> [ "Bantu saya membuat fitur form contact di React yang terhubung dengan LocalStorage. Gunakan useState untuk menyimpan input form dan useEffect untuk menyimpan data secara otomatis ke LocalStorage. Pastikan data tetap muncul setelah halaman di-refresh." ]



**Prompt 2 (Fokus pada UI / Routing):**

>  "Bantu saya membuat tampilan halaman React dengan React Router yang memiliki navigasi Home, About, dan Contact. Gunakan komponen terpisah untuk setiap halaman dan tambahkan navbar sederhana agar perpindahan halaman berjalan tanpa reload."

> 

**Hasil Evaluasi Prompt:***Apakah AI langsung memberikan kode yang benar? Atau kamu harus mengoreksi prompt tersebut? Jelaskan.*

> [ AI tidak langsung memberikan kode yang sepenuhnya benar karena ada beberapa bagian yang masih perlu disesuaikan, seperti struktur folder dan penempatan routing. Saya harus memperjelas prompt agar AI menghasilkan kode yang sesuai dengan kebutuhan project saya. Setelah prompt diperbaiki dan dibuat lebih spesifik, hasil kode menjadi lebih tepat dan mudah digunakan. ]

> 

---

## ðŸ› 3. Log Problem Solving

*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.*

- **Deskripsi Error / Bug:** *Contoh: Data pesan di form kontak hilang saat halaman di-refresh.*
    
    > [Tampilan halaman React tidak muncul dan browser hanya menampilkan layar putih (blank page) setelah menambahkan React Router]
    > 
- **Langkah Investigasi:** *Bagaimana cara kamu mencari tahu letak kesalahannya? (Apakah pakai console.log?)*
    
    > [Saya mengecek pesan error di terminal dan inspect browser. Setelah itu saya memeriksa kembali import file dan struktur routing yang saya buat. Saya juga menggunakan console.log() untuk memastikan komponen berhasil dipanggil.]
    > 
- **Kolaborasi dengan AI:** *Bagaimana kamu mengarahkan AI untuk membantu mencari solusi?*
    
    > [Bantu saya mencari penyebab halaman React menjadi blank putih setelah menggunakan React Router. Tolong cek kemungkinan kesalahan pada BrowserRouter, Routes, dan Route.]
    > 
- **Solusi Akhir:** *Jelaskan secara singkat logika pemecahan masalahnya (jangan sekadar copy-paste kode).*
    
    > [Ternyata ada kesalahan pada penulisan import dan struktur Route di React Router. Setelah memperbaiki penempatan BrowserRouter dan memastikan path serta elemen komponennya benar, halaman akhirnya dapat tampil normal kembali.]
    > 

---

## ðŸŽ¯ 4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> [Selama satu minggu mengerjakan proyek ini dengan metode vibecoding, saya jadi paham bahwa manusia tetap berperan sebagai pengarah utama atau “arsitek” yang menentukan ide, tujuan, dan apa yang ingin dibuat. AI hanya membantu sebagai alat untuk mempercepat proses, seperti menulis atau membuat kode sesuai instruksi.

Saya juga belajar bahwa walaupun AI bisa sangat membantu, tetap perlu manusia yang memberi arahan yang jelas supaya hasilnya sesuai dengan yang diinginkan. Tanpa arahan dari manusia, hasil dari AI bisa saja melenceng atau kurang tepat.

Jadi, kesimpulannya manusia tetap yang mengatur dan berpikir, sedangkan AI hanya membantu dalam proses pengerjaan supaya lebih cepat dan mudah.]
>