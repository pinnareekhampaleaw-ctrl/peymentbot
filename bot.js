const {
  Client,
  GatewayIntentBits,
  EmbedBuilder
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = 'MTUwNzYwNjA2MTQyMTQyODgxNg.GXWF_1.kgp-5oDFiiX9JGfq0pKF6UNamZvnB0fZU6hzBo';

client.on('messageCreate', async (message) => {

  if (message.author.bot) return;

  // ตรวจคำว่า THB
  if (message.content.toUpperCase().includes('THB')) {

    // ดึงตัวเลข
    const amount = parseInt(message.content);

    // ถ้าไม่มีเลข
    if (isNaN(amount)) return;

    const embed = new EmbedBuilder()

      .setColor('#0047FF')

      .setTitle('🔊 PAYMENT SERFORTX OFFICIAL')

      .setDescription(
`• ซื้อสินค้าทางร้านต้องโอนบัญชีนี้เท่านั้น

• เมื่อโอนเงินแล้วรอแอดมินเพิ่มคิวให้`
      )

      .addFields(

       {

  name: '🟢 กสิกรไทย (K PLUS)',

  value: '179-2-99390-3',

  inline: false

},

{

  name: '🟠 TrueMoney Wallet',

  value: '080-346-7536',

  inline: false

},

       {
  name: '💸 ยอดที่ต้องชำระ',
  value: `\`\`\`
${amount}.- THB
\`\`\``,
  inline: false
}

      )

      .setImage('attachment://qr.png')

      .setFooter({
        text: 'กรุณาแจ้งหลักฐานการชำระเงินด้วยนะครับ'
      });

    await message.channel.send({
      embeds: [embed],
      files: ['./qr.png']
    });

  }

});

client.login(TOKEN);