import util from "util";
import { reply, react } from "./myfunction.js";
import { myfunction } from "./myfunction.js";
import { logMessage } from "./utils/logger.js";

const normalizedJID = (num) =>
    num.includes("@") ? num : `${num}@s.whatsapp.net`;

export async function handleMessage(conn, msg, plugins) { 
    const ownerJID = normalizedJID(global.ownerNumber); 
    const from = msg.key.remoteJid;
    const sender = msg.key.participant || from;
    const isOwner = sender === ownerJID;
    const pushName = msg.pushName || "Tanpa Nama";
    const isGroup = from.endsWith("@g.us");

    const text =
        msg.message?.conversation ||
        msg.message?.extendedTextMessage?.text ||
        msg.message?.imageMessage?.caption ||
        msg.message?.videoMessage?.caption ||
        msg.message?.buttonsResponseMessage?.selectedButtonId ||
        msg.message?.listResponseMessage?.singleSelectReply?.selectedRowId ||
        msg.message?.templateButtonReplyMessage?.selectedId ||
        "";

    if (isOwner && text.startsWith(">")) {
        const code = text.slice(1).trim();
        if (!code) return reply(conn, from, "Masukkan kode untuk dieksekusi.", msg);

        try {
            const m = { conn, msg, from, sender, reply: (txt) => reply(conn, from, txt, msg) };
            let evalResult = await eval(`(async () => { ${code} })()`);
            if (typeof evalResult !== "string") {
                evalResult = util.inspect(evalResult, { depth: 1 });
            }
            await reply(conn, from, `✅ *Hasil Eval:*\n\n${evalResult}`, msg);
        } catch (err) {
            await reply(conn, from, `❌ *Error Eval:*\n\n${err.message}`, msg);
        }
        return;
    }

    const logData = {
        msgId: msg.key.id,
        senderName: pushName,
        senderNumber: sender,
        isGroup,
        body: text.trim(),
        groupName: isGroup ? (await conn.groupMetadata(from)).subject : '',
    };
    
    const prefix = global.prefix || "!";
    const isGlobalPrefix = global.multiPrefix || false;
    let isCommand = false;
    let command = "";
    let args = [];
    let body = text.trim();

    const prefixUsed = isGlobalPrefix ? "" : (body.startsWith(prefix) ? prefix : null);
    
    if (isGlobalPrefix || prefixUsed) {
        isCommand = true;
        const commandBody = isGlobalPrefix ? body : body.slice(prefix.length);
        const parts = commandBody.trim().split(/\s+/);
        command = parts.shift().toLowerCase();
        args = parts;
    }

    if (!isCommand) {
        if (logData.body) logMessage({ ...logData, status: 'MESSAGE' }); 
        return;
    }

    const plugin = plugins.find((p) => p.command.includes(command));
    if (!plugin){
        logMessage({ ...logData, status: 'FAIL', command});
        return;
    }
    try {
        logMessage({ ...logData, status: 'SUCCESS', command});
       // ... (kode di atasnya)
        await react(conn, from, "⏳", msg); 

        const contextInfo = msg.message?.extendedTextMessage?.contextInfo;
        const quoted = contextInfo?.quotedMessage ? {
            key: {
                remoteJid: from,
                fromMe: contextInfo.participant === (conn.user?.id.split(':')[0] + '@s.whatsapp.net'),
                id: contextInfo.stanzaId,
                participant: contextInfo.participant
            },
            message: contextInfo.quotedMessage
        } : null;

        const m = {
            conn,
            msg,
            from,
            sender,
            isGroup,
            isOwner,
            args,
            text,
            body,
            command,
            pushName,
            quoted,
            ...myfunction(conn, from, msg)
        };
        
        await plugin(m, { conn }); 

        await react(conn, from, "✅", msg);
    } catch (error) {
        console.error(`❌ Error saat menjalankan plugin '${command}':`, error);
        await reply(conn, from, `Terjadi error:\n${error.message}`, msg);
        await react(conn, from, "❌", msg); 
    }
}