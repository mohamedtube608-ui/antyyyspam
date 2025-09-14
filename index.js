const {partials,Client, GatewayIntentBits,PermissionFlagsBits} = require("discord.js");
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
      partials: ['CHANNEL'],
});
const AntiSpam = require("discord-anti-spam");
const antiSpam = new AntiSpam({
  warnThreshold: 3, 
  muteTreshold: 3, 
  warnMessage: "تم تحذيرك بسبب السبام",
  muteMessage: "تم اعطاك ميوت لمدة ساعة", 
  unMuteTime: 60,
  verbose: true,
  removeMessages: true,
    ignoredPermissions: [PermissionFlagsBits.Administrator],

});

client.on("ready", () => console.log(`Logged in as ${client.user.tag}.`));

client.on("messageCreate", (message) => antiSpam.message(message));

client.login(process.env.token);
