const handler = async (m, { conn }) => {
  const time = new Date().toLocaleString("en-GB", { timeZone: "Asia/Jakarta" });
  const nodeVersion = process.version;
  const os = process.platform;
  const cpuArch = process.arch;
  const uptime = process.uptime();
  const memoryUsage = process.memoryUsage().heapUsed / 1024 / 1024;
  const botName = global.botName;
  const version = global.version;
  const owner = global.ownerName;

  const text =
`🐱 *${botName} Info*  
─────────────────────
✨ *Version:* ${version}  
💖 *Made by:* ${owner}  
📅 *Server Time:* ${time}  
💻 *Node.js:* ${nodeVersion}  
🖥️ *Platform:* ${os} (${cpuArch})  
⏱️ *Uptime:* ${Math.floor(uptime)} seconds  
🧠 *Memory:* ${memoryUsage.toFixed(2)} MB  

─────────────────────
🐾 *Status:* Purring happily and ready to serve you~  
Meow! I’m your cute little assistant, helping with stickers, replies, and more! 💬🐾  
`;

  await conn.sendMessage(m.from, { text }, { quoted: m.msg });
};

handler.help = ["info"];
handler.tags = ["info"];
handler.command = ["info"];

export default handler;

