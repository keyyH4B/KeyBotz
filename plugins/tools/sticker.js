import { createSticker } from '../../myfunction.js';
import { downloadMediaMessage } from '@whiskeysockets/baileys';

const handler = async (m, { conn, args }) => {
  try {
    await m.reply('⏳ Sedang memproses stiker, mohon tunggu...');

    const defaultPackname = global.packname ;
    const defaultAuthor = global.author;

    let customPackname = defaultPackname;
    let customAuthor = defaultAuthor;
    if (args && args.length > 0) {
      const parts = args.join(' ').split('|');
      customPackname = parts[0]?.trim() || defaultPackname;
      customAuthor = parts[1]?.trim() || customPackname; 
    }

    const sourceMessage = m.quoted || m.msg;
    const messageContent = sourceMessage.message;

    if (!messageContent) {
        return m.reply('Media tidak ditemukan. Pastikan Anda mengirim/membalas gambar atau video.');
    }

    const messageType = Object.keys(messageContent)[0];
    if (!['imageMessage', 'videoMessage'].includes(messageType)) {
      return m.reply('📌 Kirim atau balas gambar/video (maks 10 detik) dengan perintah ini untuk membuat stiker.');
    }

    if (messageType === 'videoMessage') {
      const duration = messageContent.videoMessage.seconds || 0;
      if (duration > 10) {
        return m.reply('❌ Video terlalu panjang! Durasi maksimal adalah 10 detik.');
      }
    }
    const mediaBuffer = await downloadMediaMessage(sourceMessage, 'buffer', {}, {
        logger: conn.logger,
        reuploadRequest: conn.updateMediaMessage
    });
    
    if (!mediaBuffer || mediaBuffer.length === 0) {
      return m.reply('❌ Gagal mengunduh media. Silakan coba lagi.');
    }

    const isVideo = messageType === 'videoMessage';

    const stickerBuffer = await createSticker(mediaBuffer, {
      packname: customPackname,
      author: customAuthor,
      isVideo
    });

    await m.sendSticker(stickerBuffer);

  } catch (err) {
    console.error('Error di plugin/sticker:', err);
    await m.reply(`❌ Gagal membuat stiker: ${err.message}`);
  }
};

handler.help = ['sticker [packname|author]'];
handler.tags = ['tools'];
handler.command = ['s', 'sticker', 'stiker', 'sgif'];

export default handler;