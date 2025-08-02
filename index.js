require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`📘 EncyclopediaBot is online as ${client.user.tag}`);
});

client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  if (message.content.startsWith('!search')) {
    const query = message.content.split(' ').slice(1).join(' ');
    message.channel.send(`🔎 Searching for: **${query}**... (feature coming soon)`);
  }

  if (message.content.startsWith('!submit')) {
    const entry = message.content.split(' ').slice(1).join(' ');
    message.channel.send(`📚 Entry submitted: ${entry}`);
    // Later: Save to file/database
  }
});

client.login(process.env.DISCORD_TOKEN);
