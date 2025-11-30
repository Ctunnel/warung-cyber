# CYBER TUNNEL STORE

Website e-commerce untuk produk VPN, SSH, dan paket internet murah dengan tema **Cyber/Sci-Fi** yang futuristik.

## 🎨 Tema & Desain

### Cyber Tunnel Theme
- **Background**: Gambar laptop dengan interface sci-fi yang memukau
- **Warna Dominan**: Hitam pekat dengan aksen cyan/biru terang (#00ffff)
- **Efek Visual**: 
  - Glowing effects dengan shadow cyan
  - Animated borders dengan rotasi gradient
  - Backdrop blur untuk efek depth
  - Particle effects yang bergerak dinamis
  - Glitch effects pada logo

### Fitur Visual
- **Responsive Design**: Optimal untuk desktop dan mobile
- **Dark Theme**: Interface gelap yang nyaman untuk mata
- **Neon Colors**: Warna cyan yang eye-catching
- **Smooth Animations**: Transisi yang halus dan modern
- **Glass Morphism**: Efek kaca blur pada cards dan modal

## 🛒 Fitur E-commerce
- **Keranjang Belanja**: Users dapat menambahkan beberapa produk sekaligus
- **Sistem Checkout**: Otomatis mengirim pesanan ke WhatsApp
- **Manajemen Produk**: Filter produk berdasarkan kategori
- **Responsive Design**: Optimal untuk desktop dan mobile

### 📦 Produk
- **SSH SG**: Support SSL, SNI
- **VMESS SG**: Support TLS, NTLS, GRPC, Support Willcard
- **VLESS SG**: Support TLS, NTLS, GRPC, Support Willcard
- **TROJAN SG**: Support TLS, NTLS, GRPC, Support Willcard
- **SSH ID**: Support SSL, SNI, UDP
- **VMESS ID-NEVA**: Support TLS, NTLS, GRPC, Support Willcard
- **VLESS ID-NEVA**: Support TLS, NTLS, GRPC, Support Willcard
- **TROJAN ID-NEVA**: Support TLS, NTLS, GRPC, Support Willcard
- **UDP-ZIVPN**: Produk khusus dengan kualitas super premium

### 📱 Paket Internet Murah
- **XL Conference**: 7 hari, 15GB, bisa refill
- **XL EDU**: 7 hari, 15GB, bisa refill

### 🆓 Config Gratis
- XL EDUKASI
- XL Conference
- Pro Campion
- UDP
- AXIS MUSIK
- AXIS VIDIO

### 🔐 Admin Panel
- **Login Admin**: Username: `fanaya`, Password: `fanaya`
- **Manajemen Produk**: Tambah, edit, hapus produk
- **Pengaturan Kontak**: Ubah link WhatsApp, Telegram, dll
- **Review Management**: Lihat ulasan pelanggan

### 📝 Review System
- Users dapat memberikan ulasan untuk produk
- Ulasan tersimpan di localStorage
- Email integration untuk notifikasi

## Struktur File

```
├── index.html          # Halaman utama
├── styles.css          # Stylesheet
├── script.js           # JavaScript functionality
├── logo.png            # Logo website
└── README.md           # Dokumentasi
```

## Cara Deploy ke Cloudflare Workers & Pages

### 1. Persiapan
- Pastikan Anda memiliki akun Cloudflare
- Install Wrangler CLI: `npm install -g wrangler`

### 2. Deploy ke Cloudflare Pages
```bash
# Login ke Cloudflare
wrangler login

# Deploy project
wrangler pages deploy . --project-name cyber-tunnel-store
```

### 3. Deploy ke Cloudflare Workers
Buat file `wrangler.toml`:
```toml
name = "cyber-tunnel-store"
main = "index.html"
compatibility_date = "2023-05-18"

[env.production]
name = "cyber-tunnel-store"
routes = [
  { pattern = "yourdomain.com/*", zone_name = "yourdomain.com" }
]
```

Deploy dengan:
```bash
wrangler deploy --env production
```

## Konfigurasi

### Admin Settings
- Username: `fanaya`
- Password: `fanaya`

### Kontak
- WhatsApp: `https://wa.me/6287816665405`
- Telegram: `https://t.me/cyber_tunneell`
- Saluran WhatsApp: `https://saluran.ctvpn.site`
- Testimony: `https://testimony.tcvpn.site`

### Customization
- Ubah kontak di Admin Panel → Pengaturan Kontak
- Tambah/edit produk di Admin Panel → Manajemen Produk
- Customisasi warna dan layout di `styles.css`

## Teknologi

- **HTML5**: Semantic markup
- **CSS3**: Modern styling dengan flexbox dan grid
- **Vanilla JavaScript**: Tidak ada dependencies
- **Font Awesome**: Icons
- **LocalStorage**: Data persistence
- **Responsive Design**: Mobile-first approach

## Browser Support

- Chrome (versi terbaru)
- Firefox (versi terbaru)
- Safari (versi terbaru)
- Edge (versi terbaru)
- Opera (versi terbaru)

## Features

### 🛒 Shopping Cart
- Add/remove products
- Quantity adjustment
- Real-time price calculation
- Persistent storage

### 📱 Mobile Responsive
- Touch-friendly interface
- Optimized for mobile screens
- Swipe gestures support

### 🔍 Product Filtering
- Filter by category
- Search functionality
- Sort by price

### 💾 Data Management
- LocalStorage for cart
- Admin settings persistence
- Review storage

### 🎨 UI/UX
- Modern gradient design
- Smooth animations
- Toast notifications
- Loading states

## Security

- Input validation
- XSS protection
- Safe data handling
- No external dependencies

## Performance

- Optimized images
- Minimal JavaScript
- CSS animations
- Fast loading

## Support

Untuk support atau pertanyaan:
- WhatsApp: +6287816665405
- Telegram: @cyber_tunneell

## License

MIT License - feel free to use for commercial purposes

---

**CYBER TUNNEL STORE** - Solusi Internet Mudah dan Murah