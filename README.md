# 🤖 KeyBotz

<div align="center">

![KeyBotz Banner](https://img.shields.io/badge/KeyBotz-WhatsApp%20Bot-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)

**Lightweight WhatsApp Bot Built with Node.js**

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/github/license/keyyH4B/KeyBotz?style=flat)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/keyyH4B/KeyBotz?style=flat)](https://github.com/keyyH4B/KeyBotz/stargazers)

*Crafted with ❤️ by H4B of Key*

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Commands](#-commands) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [Commands](#-commands)
- [Plugins](#-plugins)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

## 🎯 About

KeyBotz adalah WhatsApp bot yang ringan dan efisien yang dibangun menggunakan Node.js. Bot ini dirancang untuk memberikan berbagai fitur otomasi dan utilitas untuk meningkatkan pengalaman WhatsApp Anda dengan performa yang optimal dan mudah dikustomisasi.

## ✨ Features

- 🚀 **Lightweight & Fast** - Dioptimalkan untuk performa maksimal dengan resource minimal
- 🔌 **Plugin System** - Sistem plugin modular untuk kemudahan pengembangan
- 🛡️ **Secure** - Implementasi keamanan terbaik untuk melindungi data Anda
- 🎨 **Customizable** - Mudah dikonfigurasi sesuai kebutuhan Anda
- 📱 **Multi-Device Support** - Mendukung WhatsApp Multi-Device
- 🔄 **Auto-Reconnect** - Sistem reconnect otomatis untuk stabilitas maksimal
- 📊 **Rich Media Support** - Mendukung gambar, video, audio, sticker, dan dokumen
- 👥 **Group Management** - Fitur manajemen grup yang lengkap
- 🤖 **Command Handler** - Handler command yang efisien dan mudah digunakan

## 📦 Prerequisites

Pastikan Anda telah menginstal:

- [Node.js](https://nodejs.org/) (v16.x atau lebih tinggi)
- [Git](https://git-scm.com/)
- [FFmpeg](https://ffmpeg.org/) (untuk pemrosesan media)

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/keyyH4B/KeyBotz.git
cd KeyBotz
```

### Install Dependencies

```bash
npm install
```

### Setup Configuration

```bash
# Copy file konfigurasi
cp config.example.js config.js

# Edit konfigurasi sesuai kebutuhan
nano config.js
```

## ⚙️ Configuration

Edit file `config.js` dengan informasi Anda:

```javascript
module.exports = {
  owner: ['628xxx'], // Nomor owner
  prefix: '.', // Prefix command
  botName: 'KeyBotz',
  ownerName: 'H4B',
  // ... konfigurasi lainnya
}
```

## 🎮 Usage

### Menjalankan Bot

```bash
npm start
```

### Scan QR Code

1. Jalankan bot dengan command di atas
2. Scan QR code yang muncul di terminal menggunakan WhatsApp Anda
3. Tunggu hingga bot tersambung
4. Bot siap digunakan! 🎉

### Development Mode

```bash
npm run dev
```

## 📝 Commands

Berikut adalah beberapa command yang tersedia:
(Bot akan terus di kembangkan)

### General Commands

| Command | Deskripsi | Usage |
|---------|-----------|-------|
| `.ping` | Mengecek response time bot | `.ping` |
| `.info` | Informasi bot | `.info` |
| `.sticker` | Membuat sticker foto/video | `.sticker` |

> **Note:** Prefix default adalah `.` - dapat diubah di config

## 🔌 Plugins

KeyBotz menggunakan sistem plugin yang modular. Anda dapat menambahkan plugin sendiri dengan membuat file di folder `plugins/`:

```javascript
const handler = async (m, { conn }) => {
  const start = new Date().getTime()
  await m.reply("Pinging...")
  const end = new Date().getTime()

  const responseTime = end - start

  m.reply(`🏓 Pong!\nResponse time: ${responseTime}ms`)
}

handler.help = ["ping"]
handler.tags = ["info"]
handler.command = ["ping"]

export default handler
```

## 🤝 Contributing

Kontribusi sangat diapresiasi! Jika Anda ingin berkontribusi:

1. Fork repository ini
2. Buat branch baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan Anda (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Contact

H4B of Key - [@keyyH4B](https://github.com/keyyH4B)

Project Link: [https://github.com/keyyH4B/KeyBotz](https://github.com/keyyH4B/KeyBotz)

---

<div align="center">

### ⭐ Don't forget to give this project a star! ⭐

**Made with ❤️ by H4B**

[Report Bug](https://github.com/keyyH4B/KeyBotz/issues) • [Request Feature](https://github.com/keyyH4B/KeyBotz/issues)

</div>
