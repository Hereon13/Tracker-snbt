TRACKER SNBT 2027 - PAKET UNGGAH

ISI FOLDER
  index.html        isi web (tampilan + semua fitur)
  manifest.json     agar bisa dipasang di layar utama HP
  sw.js             agar bisa dibuka tanpa internet
  icons/            gambar aplikasi
  api/tutor.js      backend AI Tutor (opsional)

CARA PASANG (dari HP atau laptop)
  1. Buat akun di github.com, buat repositori baru, unggah SEMUA isi folder ini
     (Add file > Upload files). Pastikan folder icons dan api ikut terunggah.
  2. Buat akun di vercel.com, login dengan GitHub, Add New Project, pilih repositori tadi, Deploy.
  3. Buka alamat dari Vercel di Chrome HP (pakai internet), lalu pilih "Tambahkan ke layar utama".
     Setelah itu tracker bisa dibuka tanpa internet.

AKTIFKAN AI TUTOR (boleh dilewati dulu)
  Di Vercel: Settings > Environment Variables, tambahkan
    ANTHROPIC_API_KEY = key dari akun pengembang Anthropic (biaya per pemakaian)
    TUTOR_CODE        = kode rahasia buatanmu (jangan dikosongkan)
  Lalu Redeploy. Saat pertama memakai tutor, aplikasi akan meminta kode itu.

CATATAN
  - Data tersimpan di browser tiap perangkat, tidak tersinkron antar HP dan laptop.
  - Setiap mengubah index.html, naikkan angka V di sw.js (mis. snbt-v2) agar HP memuat versi baru.
  - Tanggal ujian di pengaturan tracker bawaannya 19 April 2027. Cek jadwal resmi di situs SNPMB.
