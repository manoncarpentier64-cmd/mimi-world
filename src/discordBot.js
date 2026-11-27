
import { Client, GatewayIntentBits } from 'discord.js'

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
})

let connexion = null
let membresEnCache = null
let derniereRecuperation = 0

async function connecterBot() {
  if (!connexion) {
    connexion = client.login(process.env.DISCORD_BOT_TOKEN)
      .catch(error => {
        connexion = null
        throw error
      })
  }

  await connexion
}

export async function getDiscordMembers() {
  await connecterBot()

  // Réutilise les membres pendant 30 secondes
  if (membresEnCache && Date.now() - derniereRecuperation < 30000) {
    return membresEnCache
  }

  const guild = await client.guilds.fetch(
    process.env.DISCORD_GUILD_ID
  )

  const members = await guild.members.fetch()

  const resultat = members
    .filter(member => !member.user.bot)
    .map(member => ({
      id: member.id,
      username: member.user.globalName || member.user.username,
      avatar: member.user.displayAvatarURL({
        extension: 'png',
        size: 128
      }),
      xp: 0,
      level: 1
    }))

  membresEnCache = resultat
  derniereRecuperation = Date.now()

  return resultat
}
