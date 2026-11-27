
import express from 'express'
import session from 'express-session'
import dotenv from 'dotenv'
import { getDiscordMembers } from '../discordBot.js'
import fs from 'fs/promises'
import path from 'path'
import crypto from 'crypto'

dotenv.config({ path: process.cwd() + '/.env', override: true })

const app = express()
const PORT = 3001
const ADMIN_ID = '1242561509800808509'

const DATA_DIR = path.join(process.cwd(), 'data')
const ANNOUNCEMENTS_FILE = path.join(DATA_DIR, 'announcements.json')
const PROFILES_FILE = path.join(DATA_DIR, 'valorant-profiles.json')

app.use(express.json())

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    sameSite: 'lax'
  }
}))

// FONCTIONS FICHIERS
async function readJson(file, fallback = []) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return fallback
    throw error
  }
}

async function saveJson(file, data) {
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(file, JSON.stringify(data, null, 2), 'utf8')
}

const readAnnouncements = () => readJson(ANNOUNCEMENTS_FILE)
const saveAnnouncements = data => saveJson(ANNOUNCEMENTS_FILE, data)

const readProfiles = () => readJson(PROFILES_FILE)
const saveProfiles = data => saveJson(PROFILES_FILE, data)

// CONNEXION OBLIGATOIRE
function requireLogin(req, res, next) {
  if (!req.session.discordUser) {
    return res.status(401).json({ error: 'Connexion Discord requise' })
  }
  next()
}

// ADMINISTRATEUR
function requireAdmin(req, res, next) {
  if (!req.session.discordUser) {
    return res.status(401).json({ error: 'Connexion requise' })
  }

  if (req.session.discordUser.id !== ADMIN_ID) {
    return res.status(403).json({ error: 'Accès interdit' })
  }

  next()
}

// CONNEXION DISCORD
app.get('/auth/discord', (req, res) => {
  const params = new URLSearchParams({
    client_id: process.env.DISCORD_CLIENT_ID,
    redirect_uri: 'http://localhost:3001/auth/discord/callback',
    response_type: 'code',
    scope: 'identify'
  })

  res.redirect(`https://discord.com/oauth2/authorize?${params}`)
})

// RETOUR DISCORD
app.get('/auth/discord/callback', async (req, res) => {
  try {
    const code = req.query.code

    const tokenResponse = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: process.env.DISCORD_CLIENT_ID,
        client_secret: process.env.DISCORD_CLIENT_SECRET,
        grant_type: 'authorization_code',
        code,
        redirect_uri: 'http://localhost:3001/auth/discord/callback'
      })
    })

    const tokenData = await tokenResponse.json()

    if (!tokenResponse.ok) {
      return res.status(400).send('Erreur Discord')
    }

    const userResponse = await fetch('https://discord.com/api/users/@me', {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`
      }
    })

    const user = await userResponse.json()

    if (!userResponse.ok || !user.id) {
      return res.status(400).send('Impossible de récupérer le compte Discord')
    }

    req.session.discordUser = {
      id: user.id,
      username: user.username,
      avatar: user.avatar
    }

    req.session.save(() => {
      res.redirect('http://localhost:5173')
    })
  } catch (error) {
    console.error(error)
    res.status(500).send('Erreur de connexion Discord')
  }
})

// DECONNEXION
app.get('/auth/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('http://localhost:5173')
  })
})

// COMPTE CONNECTE
app.get('/api/me', (req, res) => {
  const user = req.session.discordUser || null

  res.json({
    user,
    isAdmin: Boolean(user && user.id === ADMIN_ID)
  })
})

// STATUT SERVEUR
app.get('/api/status', (req, res) => {
  res.json({ online: true })
})

// CLASSEMENT DISCORD
app.get('/api/ranking', async (req, res) => {
  try {
    const members = await getDiscordMembers()
    res.json(members)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Erreur classement' })
  }
})

// ANNONCES
app.get('/api/announcements', async (req, res) => {
  try {
    res.json(await readAnnouncements())
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Impossible de charger les annonces' })
  }
})

app.post('/api/announcements', requireAdmin, async (req, res) => {
  try {
    const { title, message } = req.body

    if (
      typeof title !== 'string' ||
      typeof message !== 'string' ||
      !title.trim() ||
      !message.trim() ||
      title.length > 100 ||
      message.length > 3000
    ) {
      return res.status(400).json({ error: 'Titre ou message invalide' })
    }

    const announcements = await readAnnouncements()

    const announcement = {
      id: crypto.randomUUID(),
      title: title.trim(),
      message: message.trim(),
      date: new Date().toISOString()
    }

    announcements.unshift(announcement)
    await saveAnnouncements(announcements)

    res.status(201).json(announcement)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Impossible de publier l’annonce' })
  }
})

app.put('/api/announcements/:id', requireAdmin, async (req, res) => {
  try {
    const { title, message } = req.body

    if (
      typeof title !== 'string' ||
      typeof message !== 'string' ||
      !title.trim() ||
      !message.trim() ||
      title.length > 100 ||
      message.length > 3000
    ) {
      return res.status(400).json({ error: 'Titre ou message invalide' })
    }

    const announcements = await readAnnouncements()
    const index = announcements.findIndex(item => item.id === req.params.id)

    if (index === -1) {
      return res.status(404).json({ error: 'Annonce introuvable' })
    }

    announcements[index] = {
      ...announcements[index],
      title: title.trim(),
      message: message.trim()
    }

    await saveAnnouncements(announcements)
    res.json(announcements[index])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Impossible de modifier l’annonce' })
  }
})

app.delete('/api/announcements/:id', requireAdmin, async (req, res) => {
  try {
    const announcements = await readAnnouncements()
    const filtered = announcements.filter(item => item.id !== req.params.id)

    if (filtered.length === announcements.length) {
      return res.status(404).json({ error: 'Annonce introuvable' })
    }

    await saveAnnouncements(filtered)
    res.json({ success: true })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Impossible de supprimer l’annonce' })
  }
})

// ===================================
// PROFILS VALORANT MIMI WORLD
// ===================================

// Voir tous les profils : accessible à tous
app.get('/api/valorant/profiles', async (req, res) => {
  try {
    const profiles = await readProfiles()
    res.json(profiles)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Impossible de charger les profils' })
  }
})

// Voir son propre profil
app.get('/api/valorant/profile/me', requireLogin, async (req, res) => {
  try {
    const profiles = await readProfiles()
    const profile = profiles.find(
      item => item.discordId === req.session.discordUser.id
    )

    res.json(profile || null)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Impossible de charger ton profil' })
  }
})

// Créer ou modifier son profil
app.put('/api/valorant/profile', requireLogin, async (req, res) => {
  try {
    const { valorantName, platform, rank, role, mode, microphone } = req.body

    const allowedPlatforms = ['PC', 'Console']
    const allowedRoles = [
      'Duelliste',
      'Initiateur',
      'Contrôleur',
      'Sentinelle',
      'Flexible'
    ]
    const allowedModes = ['Classé', 'Détente', 'Personnalisé', 'Tous']

    if (
      typeof valorantName !== 'string' ||
      !valorantName.trim() ||
      valorantName.trim().length > 40 ||
      !allowedPlatforms.includes(platform) ||
      typeof rank !== 'string' ||
      !rank.trim() ||
      rank.length > 40 ||
      !allowedRoles.includes(role) ||
      !allowedModes.includes(mode) ||
      typeof microphone !== 'boolean'
    ) {
      return res.status(400).json({ error: 'Informations de profil invalides' })
    }

    const profiles = await readProfiles()
    const discordUser = req.session.discordUser

    const profile = {
      discordId: discordUser.id,
      discordUsername: discordUser.username,
      discordAvatar: discordUser.avatar,
      valorantName: valorantName.trim(),
      platform,
      rank,
      role,
      mode,
      microphone,
      updatedAt: new Date().toISOString()
    }

    const index = profiles.findIndex(
      item => item.discordId === discordUser.id
    )

    if (index >= 0) {
      profiles[index] = profile
    } else {
      profiles.push(profile)
    }

    await saveProfiles(profiles)

    res.json({
      success: true,
      profile
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Impossible de sauvegarder ton profil' })
  }
})

// Supprimer son propre profil
app.delete('/api/valorant/profile', requireLogin, async (req, res) => {
  try {
    const profiles = await readProfiles()
    const filtered = profiles.filter(
      item => item.discordId !== req.session.discordUser.id
    )

    await saveProfiles(filtered)
    res.json({ success: true })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Impossible de supprimer ton profil' })
  }
})

// VERIFICATION ADMINISTRATEUR
app.get('/api/admin', requireAdmin, (req, res) => {
  res.json({ authorized: true })
})

app.get('/api/admin/check', requireAdmin, (req, res) => {
  res.json({ authorized: true })
})

app.listen(PORT, () => {
  console.log('ADMIN ID:', ADMIN_ID)
  console.log(`Mimi World server running on port ${PORT}`)
})
