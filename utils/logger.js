import chalk from 'chalk';

const getTimestamp = () => new Date().toLocaleString('id-ID', { hour12: false });

export function logMessage({ status, msgId, command, senderName, senderNumber, groupName, isGroup, body }) {
    const timestamp = chalk.cyan(`[${getTimestamp()}]`);
    const messageBody = chalk.white(`» ${body}`);

    let logStatus;
    let commandInfo = '';
    let senderInfo;
    let location;

    switch (status) {
        case 'SUCCESS':
            logStatus = chalk.bgGreen.black(' SUCCESS ');
            commandInfo = chalk.yellow(`[CMD: ${command}]`);
            senderInfo = chalk.magentaBright(`${senderName} (${senderNumber.split('@')[0]})`);
            location = isGroup ? chalk.blueBright(`in group "${groupName}"`) : chalk.greenBright('in Private Chat');
            break;
        case 'FAIL':
            logStatus = chalk.bgRed.black(' NOT FOUND ');
            commandInfo = chalk.red(`[CMD: ${command}]`);
            senderInfo = chalk.magentaBright(`${senderName} (${senderNumber.split('@')[0]})`);
            location = isGroup ? chalk.blueBright(`in group "${groupName}"`) : chalk.greenBright('in Private Chat');
            break;
        case 'MESSAGE':
            logStatus = chalk.bgBlue.black(' MESSAGE ');
            senderInfo = chalk.magentaBright(`${senderName} (${senderNumber.split('@')[0]})`);
            location = isGroup ? chalk.blueBright(`in group "${groupName}"`) : chalk.greenBright('in Private Chat');
            break;
        case 'SENT': // <-- KASUS BARU UNTUK PESAN TERKIRIM
            logStatus = chalk.bgCyan.black(' SENT ');
            senderInfo = chalk.yellowBright(`Bot (${global.botName || 'Me'})`);
            location = isGroup ? chalk.blueBright(`to group "${groupName}"`) : chalk.greenBright(`to ${senderNumber.split('@')[0]}`);
            break;
        default:
            logStatus = chalk.bgGray.black(' UNKNOWN ');
            senderInfo = chalk.gray(senderName);
            location = '';
    }

    console.log(`\n${logStatus} ${commandInfo}`);
    console.log(`${timestamp} ${senderInfo} ${location}`);
    if (body && body.trim()) {
      console.log(messageBody);
    }
    console.log(chalk.gray(`  └─ ID: ${msgId}`));
}