# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [Muhammad Jibril]

**Kelas:** [ 11 ]

**Nama Proyek:** Data Santri [React Components Project-1]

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

> [Pada project ini saya memisahkan tampilan menjadi komponen Card agar kode lebih rapi dan reusable. Komponen Card digunakan untuk menampilkan data setiap santri seperti nama, kelas, dan hafalan.]
> [ Struktur ini dibuat supaya jika data bertambah, kita tidak perlu menulis ulang HTML satu per satu, cukup menggunakan .map() untuk menampilkan semua data. ]

---

## ðŸ—£ï¸ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks (misalnya saat menyambungkan LocalStorage dengan form contact).*

**Prompt 1 (Fokus pada Logika / State):**

> [ Buatkan contoh React yang menampilkan data array santri menggunakan map dan component Card ]



**Prompt 2 (Fokus pada UI / Routing):**

>  [ Buatkan component Card di React untuk menampilkan nama, kelas, dan hafalan]

> 

**Hasil Evaluasi Prompt:***Apakah AI langsung memberikan kode yang benar? Atau kamu harus mengoreksi prompt tersebut? Jelaskan.*

> [ AI langsung memberikan struktur yang cukup sesuai. Namun saya tetap perlu menyesuaikan data agar cocok dengan kebutuhan proyek, seperti menambahkan id sebagai key saat melakukan mapping agar tidak terjadi error di React. ]

> 

---

## ðŸ› 3. Log Problem Solving

*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.*

- **Deskripsi Error / Bug:** *Contoh: Data pesan di form kontak hilang saat halaman di-refresh.*
    
    > [ Awalnya saya bingung kenapa data tidak muncul satu per satu dalam bentuk card.Masalahnya adalah saya belum menggunakan .map() untuk merender array data santri.]
    > 
- **Langkah Investigasi:** *Bagaimana cara kamu mencari tahu letak kesalahannya? (Apakah pakai console.log?)*
    
    > [Saya mengecek kembali kode dan menyadari bahwa data array hanya disimpan, tetapi tidak ditampilkan secara dinamis. Saya juga melihat contoh dokumentasi React tentang penggunaan .map(). ]
    > 
- **Kolaborasi dengan AI:** *Bagaimana kamu mengarahkan AI untuk membantu mencari solusi?*
    
    > [Saya meminta AI untuk membantu memperbaiki cara menampilkan array di React menggunakan component terpisah (Card).]
    > 
- **Solusi Akhir:** *Jelaskan secara singkat logika pemecahan masalahnya (jangan sekadar copy-paste kode).*
    
    > [ Saya menggunakan .map() untuk mengiterasi data santri, lalu mengirimkan props (nama, kelas, hafalan) ke component Card. Dengan begitu setiap data tampil dalam bentuk card yang terpisah.]
    > 

---

## ðŸŽ¯ 4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> [Setelah mengerjakan project ini, saya belajar bahwa React sangat bergantung pada konsep component dan reusable code. Dengan memecah tampilan menjadi component seperti Card, kode menjadi lebih rapi dan mudah dikembangkan.]
> [ Saya juga memahami bahwa manusia tetap berperan sebagai pengatur struktur aplikasi, sedangkan AI membantu mempercepat pembuatan kode. ]