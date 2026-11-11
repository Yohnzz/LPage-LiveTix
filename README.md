# LiveTix Web (landing page)

    npm install
    npm run dev      # buka http://localhost:5173
    npm run build    # hasil di folder dist/

Yang perlu disesuaikan sebelum rilis:
- Semua tombol dengan href="#" (Masuk, Beli tiket, Buat akun) -> sambungkan ke rute/URL asli.
- Data contoh di src/LiveTixLanding.jsx: CONCERTS, FAQ, tarif di METHODS.
- Tarif pembayaran (QRIS 0,7%, e-wallet 1,8%, VA Rp 3.000) cocokkan dengan Midtrans.
