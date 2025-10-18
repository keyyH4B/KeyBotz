import "./config.js";
import makeWASocket, {
    makeCacheableSignalKeyStore,
    useMultiFileAuthState,
    fetchLatestBaileysVersion,
    DisconnectReason,
} from "@whiskeysockets/baileys";
import pino from "pino";
import readline from "readline";
import fs from "fs";
import path from "path";
import qrcode from "qrcode-terminal";
import { handleMessage } from "./handler.js";
import { logMessage } from "./utils/logger.js"; 

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

const getMessageBody = (message) => {
    return message?.conversation ||
           message?.extendedTextMessage?.text ||
           message?.imageMessage?.caption ||
           message?.videoMessage?.caption ||
           (message?.stickerMessage ? '[Sticker Sent]' : '') ||
           (message?.imageMessage ? '[Image Sent]' : '') ||
           (message?.videoMessage ? '[Video Sent]' : '') ||
           (message?.audioMessage ? '[Audio Sent]' : '') ||
           '';
};


async function loadPlugins() {
    const pluginsDir = path.resolve("./plugins");
    const plugins = [];

    if (!fs.existsSync(pluginsDir)) {
        console.log("⚠️ Folder plugins tidak ditemukan. Membuat folder...");
        fs.mkdirSync(pluginsDir, { recursive: true });
        return plugins;
    }

    const files = fs.readdirSync(pluginsDir, { recursive: true })
        .filter((f) => f.endsWith(".js") && !fs.statSync(path.join(pluginsDir, f)).isDirectory());

    console.log(`🔌 Memuat ${files.length} plugin...`);
    for (const file of files) {
        try {
            const pluginPath = path.resolve(pluginsDir, file);
            const pluginModule = await import(`file://${pluginPath}?update=${Date.now()}`);
            const plugin = pluginModule.default;
            
            if (plugin && typeof plugin === "function" && plugin.command && Array.isArray(plugin.command)) {
                plugins.push(plugin);
                console.log(`- [ ✓ ] Berhasil memuat: ${file}`);
            } else {
                console.log(`- [ ⚠️ ] Plugin tidak valid: ${file} (format tidak sesuai)`);
            }
        } catch (err) {
            console.log(`- [ ❌ ] Gagal memuat plugin ${file}: ${err.message}`);
        }
    }
    return plugins;
}

async function connectBot() {
    const plugins = await loadPlugins();
    console.log(`✅ Total ${plugins.length} plugin berhasil dimuat.`);

    const sessionDir = path.resolve("./session");
    if (!fs.existsSync(sessionDir)) {
        fs.mkdirSync(sessionDir);
    }

    const { state, saveCreds } = await useMultiFileAuthState(sessionDir);
    const { version, isLatest } = await fetchLatestBaileysVersion();
    console.log(`✅ Menggunakan Baileys v${version.join(".")} (Terbaru: ${isLatest})`);
    
    let usePairingCode = false;

    if (!state.creds.registered) {
        const choice = await question("Pilih metode login:\n1. QR Code\n2. Pairing Code\n\nMasukkan pilihan (1/2): ");
        if (choice.trim() === "2") {
            usePairingCode = true;
        } else if (choice.trim() !== "1") {
            console.log("Pilihan tidak valid, menggunakan QR Code secara default.");
        }
    }

    const logger = pino({ level: "silent" });

    const conn = makeWASocket({
        version,
        logger,
        printQRInTerminal: !usePairingCode,
        auth: {
            creds: state.creds,
            keys: makeCacheableSignalKeyStore(state.keys, logger),
        },
        browser: ["Ubuntu", "Safari", "1.0.0"],
        generateHighQualityLinkPreview: false,
    });

    if (usePairingCode && !conn.authState.creds.registered) {
        const phoneNumber = await question("Masukkan nomor WA Anda (cth: 628xxxx): ");
        try {
            const code = await conn.requestPairingCode(phoneNumber);
            console.log(`\n🔗 Kode Pairing Anda: ${code}\n`);
        } catch (error) {
            console.error("Gagal meminta Pairing Code:", error);
            rl.close();
        }
    }

    conn.ev.on("creds.update", saveCreds);

    conn.ev.on("connection.update", (update) => {
        const { connection, lastDisconnect, qr } = update;
        
        if (qr && !usePairingCode) {
             console.log("Silakan pindai QR Code di bawah ini:");
             qrcode.generate(qr, { small: true });
        }

        if (connection === "close") {
            const statusCode = lastDisconnect?.error?.output?.statusCode ?? lastDisconnect?.error?.status;
            const shouldReconnect = statusCode !== DisconnectReason.loggedOut;

            console.log(`❌ Koneksi terputus (Kode: ${statusCode}). Mencoba menyambung kembali: ${shouldReconnect}`);

            if (shouldReconnect) {
                setTimeout(connectBot, 5000);
            } else {
                console.log("❌ Tidak dapat menyambung kembali (Logged Out). Hapus folder 'session' dan coba lagi.");
            }
        } else if (connection === "open") {
            console.log("✅ Bot berhasil terhubung ke WhatsApp!");
            console.log(`🤖 Nama Bot: ${global.botName || "Unknown"}`);
        }
    });

    conn.ev.on("messages.upsert", async (m) => {
        try {
            const msg = m.messages[0];
            if (!msg.message || msg.message.protocolMessage) return;
            if (msg.key.fromMe) {
                if (conn.user) { 
                    const from = msg.key.remoteJid;
                    const isGroup = from.endsWith('@g.us');
                    const groupName = isGroup ? (await conn.groupMetadata(from))?.subject || from : '';
                    
                    logMessage({
                        status: 'SENT',
                        msgId: msg.key.id,
                        senderName: global.botName,
                        senderNumber: from,
                        groupName,
                        isGroup,
                        body: getMessageBody(msg.message),
                    });
                }
                return;
            }

            if (global.autoread) {
                await conn.readMessages([msg.key]);
            }
            
            await handleMessage(conn, msg, plugins);

        } catch (err) {
            console.error("⚠️ Error pada 'messages.upsert':", err);
        }
    });
}

connectBot();