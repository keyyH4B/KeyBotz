import { Sticker, StickerTypes } from 'wa-sticker-formatter';

export async function createSticker(mediaBuffer, options = {}) {
    const { packname, author } = options;

    try {
        const sticker = new Sticker(mediaBuffer, {
            pack: packname,      
            author: author,  
            type: StickerTypes.FULL, 
            quality: 70,   
        });

        return await sticker.toBuffer();
    } catch (error) {
        console.error("Gagal membuat stiker dengan wa-sticker-formatter:", error);
        throw new Error("Gagal memproses media menjadi stiker. Pastikan formatnya didukung (gambar/video pendek).");
    }
};

export const myfunction = (conn, from, msg) => ({
    reply: (text) => conn.sendMessage(from, { text }, { quoted: msg }),

    react: (emoji) => conn.sendMessage(from, { react: { text: emoji, key: msg.key } }),
    
    sendSticker: (stickerBuffer) => conn.sendMessage(from, { sticker: stickerBuffer }, { quoted: msg }),

    sendImage: (image, caption = "") => {
        const imageContent = (typeof image === 'string') ? { url: image } : image;
        return conn.sendMessage(from, { image: imageContent, caption }, { quoted: msg });
    },

    sendVideo: (video, caption = "") => {
        const videoContent = (typeof video === 'string') ? { url: video } : video;
        return conn.sendMessage(from, { video: videoContent, caption }, { quoted: msg });
    },
    
    button: (text, buttons) => conn.sendMessage(from, { text, buttons, headerType: 1 }, { quoted: msg }),

    sendAudio: (audio, ptt = false) => conn.sendMessage(from, { audio, ptt, mimetype: "audio/mpeg" }, { quoted: msg }),

    sendDocument: (doc, filename, mimetype = "application/octet-stream") => conn.sendMessage(from, {
        document: doc,
        mimetype,
        fileName: filename,
    }, { quoted: msg }),

    sendLocation: (lat, long, address = "") => conn.sendMessage(from, {
        location: { degreesLatitude: lat, degreesLongitude: long },
        address,
    }, { quoted: msg }),
});

export const reply = (conn, from, text, msg = null) => conn.sendMessage(from, { text }, { quoted: msg });
export const react = (conn, from, emoji, msg) => conn.sendMessage(from, { react: { text: emoji, key: msg.key } });