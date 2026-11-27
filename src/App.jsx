
import { useState, useEffect } from 'react'
import './App.css'

const DISCORD_URL = 'https://discord.gg/xgNwcyFWp'
const TWITCH_URL = 'https://twitch.tv/mimiithegoat'
const TIKTOK_URL = 'https://www.tiktok.com/@mimi_the_goattt'

const ranks = [
  'Fer 1', 'Fer 2', 'Fer 3',
  'Bronze 1', 'Bronze 2', 'Bronze 3',
  'Argent 1', 'Argent 2', 'Argent 3',
  'Or 1', 'Or 2', 'Or 3',
  'Platine 1', 'Platine 2', 'Platine 3',
  'Diamant 1', 'Diamant 2', 'Diamant 3',
  'Ascendant 1', 'Ascendant 2', 'Ascendant 3',
  'Immortel 1', 'Immortel 2', 'Immortel 3',
  'Radiant'
]

const rankTierIds = {
  'Fer 1': 3, 'Fer 2': 4, 'Fer 3': 5,
  'Bronze 1': 6, 'Bronze 2': 7, 'Bronze 3': 8,
  'Argent 1': 9, 'Argent 2': 10, 'Argent 3': 11,
  'Or 1': 12, 'Or 2': 13, 'Or 3': 14,
  'Platine 1': 15, 'Platine 2': 16, 'Platine 3': 17,
  'Diamant 1': 18, 'Diamant 2': 19, 'Diamant 3': 20,
  'Ascendant 1': 21, 'Ascendant 2': 22, 'Ascendant 3': 23,
  'Immortel 1': 24, 'Immortel 2': 25, 'Immortel 3': 26,
  Radiant: 27
}

const RANK_ICON_BASE =
  'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04'

const roleTranslations = {
  Duelist: 'Duelliste',
  Initiator: 'Initiateur',
  Controller: 'Contrôleur',
  Sentinel: 'Sentinelle'
}

const events = [
  {
    title: 'Parties viewers Console',
    platform: 'Console',
    description: 'Viens jouer avec la communauté en partie personnalisée.',
    icon: '🎮'
  },
  {
    title: 'Parties viewers PC',
    platform: 'PC',
    description: 'Retrouve les joueurs PC de Mimi World.',
    icon: '🖥️'
  },
  {
    title: 'Soirée personnalisée',
    platform: 'Tous',
    description: 'Une soirée pour jouer ensemble et s’amuser.',
    icon: '💜'
  }
]

const quizQuestions = [
  {
    question: 'Quel agent possède la capacité Rendez-vous ?',
    answers: ['Chamber', 'Cypher', 'Omen', 'Yoru'],
    correct: 'Chamber'
  },
  {
    question: 'Quel agent peut créer un mur toxique ?',
    answers: ['Viper', 'Sage', 'Astra', 'Harbor'],
    correct: 'Viper'
  },
  {
    question: 'Quel agent possède un compagnon nommé Wingman ?',
    answers: ['Gekko', 'Skye', 'Fade', 'Tejo'],
    correct: 'Gekko'
  },
  {
    question: 'Quel agent peut créer un clone de lui-même ?',
    answers: ['Yoru', 'Omen', 'Iso', 'Neon'],
    correct: 'Yoru'
  },
  {
    question: 'Quel agent utilise des étoiles pour ses capacités ?',
    answers: ['Astra', 'Omen', 'Clove', 'Brimstone'],
    correct: 'Astra'
  },
  {
    question: 'Quel agent peut contrôler une tourelle ?',
    answers: ['Killjoy', 'Cypher', 'Chamber', 'Deadlock'],
    correct: 'Killjoy'
  },
  {
    question: 'Quelle arme coûte 2 900 crédits ?',
    answers: ['Vandal', 'Phantom', 'Operator', 'Guardian'],
    correct: 'Vandal'
  },
  {
    question: 'Quelle arme possède un mode rafale ?',
    answers: ['Bulldog', 'Phantom', 'Vandal', 'Guardian'],
    correct: 'Bulldog'
  },
  {
    question: 'Quel agent possède une capacité appelée Voile sombre ?',
    answers: ['Omen', 'Clove', 'Astra', 'Brimstone'],
    correct: 'Omen'
  },
  {
    question: 'Quel agent peut ressusciter un allié ?',
    answers: ['Sage', 'Skye', 'Clove', 'Killjoy'],
    correct: 'Sage'
  },
  {
    question: 'Quel agent peut utiliser un mur d’eau ?',
    answers: ['Harbor', 'Viper', 'Astra', 'Brimstone'],
    correct: 'Harbor'
  },
  {
    question: 'Quel agent possède une capacité appelée Flashpoint ?',
    answers: ['Breach', 'Skye', 'KAY/O', 'Phoenix'],
    correct: 'Breach'
  },
  {
    question: 'Quel agent peut courir sur les murs avec son ultime ?',
    answers: ['Neon', 'Jett', 'Raze', 'Yoru'],
    correct: 'Neon'
  },
  {
    question: 'Quel agent utilise des pièges sonores ?',
    answers: ['Cypher', 'Killjoy', 'Chamber', 'Deadlock'],
    correct: 'Cypher'
  },
  {
    question: 'Quel agent possède une capacité appelée Résurrection ?',
    answers: ['Sage', 'Skye', 'Clove', 'Phoenix'],
    correct: 'Sage'
  },
  {
    question: 'Quel agent peut désactiver les capacités ennemies ?',
    answers: ['KAY/O', 'Breach', 'Sova', 'Fade'],
    correct: 'KAY/O'
  },
  {
    question: 'Quel agent utilise des grenades et des explosifs ?',
    answers: ['Raze', 'Jett', 'Neon', 'Reyna'],
    correct: 'Raze'
  },
  {
    question: 'Quel agent peut utiliser un drone de reconnaissance ?',
    answers: ['Sova', 'Fade', 'Skye', 'Gekko'],
    correct: 'Sova'
  },
  {
    question: 'Quel agent peut devenir invisible avec son ultime ?',
    answers: ['Reyna', 'Jett', 'Omen', 'Yoru'],
    correct: 'Reyna'
  },
  {
    question: 'Quel agent peut créer des fumigènes depuis la carte ?',
    answers: ['Brimstone', 'Phoenix', 'Breach', 'Sova'],
    correct: 'Brimstone'
  }
]

function shuffleArray(items) {
  return [...items].sort(() => Math.random() - 0.5)
}

/* =========================================
   ARRIÈRE-PLAN AGENTS VALORANT
========================================= */

function ValorantBackground() {
  const [agents, setAgents] = useState([])

  useEffect(() => {
    let cancelled = false

    fetch('https://valorant-api.com/v1/agents?isPlayableCharacter=true&language=fr-FR')
      .then(res => {
        if (!res.ok) throw new Error('API indisponible')
        return res.json()
      })
      .then(data => {
        if (cancelled) return

        const portraits = (data.data || [])
          .filter(agent => agent.isPlayableCharacter && agent.fullPortrait)
          .map(agent => ({
            id: agent.uuid,
            name: agent.displayName,
            image: agent.fullPortrait
          }))

        setAgents(portraits)
      })
      .catch(error => console.error('Erreur arrière-plan VALORANT :', error))

    return () => {
      cancelled = true
    }
  }, [])

  if (!agents.length) return null

  return (
    <>
      <style>{`
        .valorant-bg {
          position: fixed;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 25px;
          opacity: .20;
          background:
            radial-gradient(ellipse at 15% 50%, rgba(120,25,55,.20), transparent 55%),
            radial-gradient(ellipse at 85% 50%, rgba(110,40,170,.20), transparent 55%);
        }
        .valorant-bg::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(8,7,13,.80), rgba(8,7,13,.35) 50%, rgba(8,7,13,.80));
        }
        .valorant-bg-track {
          display: flex;
          align-items: center;
          gap: 55px;
          width: max-content;
          animation: valorantAgentsScroll 100s linear infinite;
        }
        .valorant-bg-track.second {
          animation-direction: reverse;
          animation-duration: 125s;
          margin-left: -250px;
        }
        .valorant-bg-track img {
          width: 150px;
          height: 230px;
          object-fit: contain;
          flex-shrink: 0;
          filter: saturate(.8);
        }
        @keyframes valorantAgentsScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .app { position: relative; isolation: isolate; }
        .app > .sidebar, .app > .main-content {
          position: relative;
          z-index: 2;
        }
        .app > .particle-background { z-index: 1; }
        @media (max-width: 700px) {
          .valorant-bg-track img { width: 100px; height: 160px; }
          .valorant-bg { opacity: .13; }
        }
        @media (prefers-reduced-motion: reduce) {
          .valorant-bg-track { animation: none; }
        }
      `}</style>

      <div className="valorant-bg" aria-hidden="true">
        <div className="valorant-bg-track">
          {[...agents, ...agents].map((agent, index) => (
            <img key={`${agent.id}-${index}`} src={agent.image} alt="" loading="lazy" />
          ))}
        </div>
        <div className="valorant-bg-track second">
          {[...agents, ...agents].map((agent, index) => (
            <img key={`${agent.id}-second-${index}`} src={agent.image} alt="" loading="lazy" />
          ))}
        </div>
      </div>
    </>
  )
}

function FlowerRain() {
  const flowers = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    delay: `${(i * 1.7) % 18}s`,
    duration: `${10 + (i % 7) * 2}s`,
    size: `${12 + (i % 4) * 4}px`,
    flower: ['🌸', '🌷', '✿', '💮', '🌺'][i % 5]
  }))

  return (
    <div className="flower-layer" aria-hidden="true">
      {flowers.map(flower => (
        <span
          className="flower-particle"
          key={flower.id}
          style={{
            left: flower.left,
            animationDelay: flower.delay,
            animationDuration: flower.duration,
            fontSize: flower.size
          }}
        >
          {flower.flower}
        </span>
      ))}
    </div>
  )
}

function SageCompanion() {
  const [sageImage, setSageImage] = useState('')
  const [message, setMessage] = useState('Coucou ! Bienvenue dans Mimi World 💜')

  useEffect(() => {
    fetch('https://valorant-api.com/v1/agents?language=fr-FR')
      .then(res => res.json())
      .then(data => {
        const sage = data.data?.find(agent => agent.displayName === 'Sage')
        if (sage) setSageImage(sage.displayIcon)
      })
      .catch(error => console.error('Erreur Sage :', error))
  }, [])

  const messages = [
    'Coucou ! Bienvenue dans Mimi World 💜',
    'Prête à jouer ? 🌸',
    'N’oublie pas de rejoindre le Discord !',
    'Bonne chance dans tes games ✨'
  ]

  const changeMessage = () => {
    const next = messages[(messages.indexOf(message) + 1) % messages.length]
    setMessage(next)
  }

  return (
    <button
      className="sage-companion"
      onClick={changeMessage}
      title="Clique sur Sage !"
      aria-label="Changer le message de Sage"
    >
      <span className="sage-speech">{message}</span>
      {sageImage ? <img src={sageImage} alt="Sage de VALORANT" /> : <span className="sage-fallback">🌸</span>}
    </button>
  )
}

/* =========================
   ARCADE MIMI WORLD
========================= */

function Arcade() {
  const [game, setGame] = useState(null)
  const [agents, setAgents] = useState([])
  const [skins, setSkins] = useState([])
  const [loading, setLoading] = useState(true)
  const [rounds, setRounds] = useState([])
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [dataError, setDataError] = useState('')
  const [difficulty, setDifficulty] = useState('normal')
  const [timeLeft, setTimeLeft] = useState(20)
  const [voiceError, setVoiceError] = useState(false)

  // Place tes propres extraits audio autorisés dans public/voices/
  // Exemple : public/voices/jett-01.mp3
  const voiceClips = [
    { agent: 'Jett', audio: '/voices/jett-01.mp3' },
    { agent: 'Sage', audio: '/voices/sage-01.mp3' },
    { agent: 'Phoenix', audio: '/voices/phoenix-01.mp3' },
    { agent: 'Omen', audio: '/voices/omen-01.mp3' },
    { agent: 'Reyna', audio: '/voices/reyna-01.mp3' },
    { agent: 'Sova', audio: '/voices/sova-01.mp3' },
    { agent: 'Killjoy', audio: '/voices/killjoy-01.mp3' },
    { agent: 'Raze', audio: '/voices/raze-01.mp3' },
    { agent: 'Viper', audio: '/voices/viper-01.mp3' },
    { agent: 'Cypher', audio: '/voices/cypher-01.mp3' }
  ]

  const difficultySettings = {
    facile: { label: 'Facile', choices: 3, rounds: 8, time: 30 },
    normal: { label: 'Normal', choices: 4, rounds: 10, time: 20 },
    difficile: { label: 'Difficile', choices: 5, rounds: 12, time: 15 },
    expert: { label: 'Expert', choices: 6, rounds: 15, time: 10 }
  }

  useEffect(() => {
    const loadGamesData = async () => {
      try {
        const [agentResponse, skinResponse] = await Promise.all([
          fetch('https://valorant-api.com/v1/agents?isPlayableCharacter=true&language=fr-FR'),
          fetch('https://valorant-api.com/v1/weapons/skins?language=fr-FR')
        ])

        if (!agentResponse.ok || !skinResponse.ok) {
          throw new Error('Impossible de récupérer les données.')
        }

        const agentData = await agentResponse.json()
        const skinData = await skinResponse.json()

        setAgents((agentData.data || []).filter(agent =>
          agent.isPlayableCharacter && agent.displayName && agent.displayIcon
        ))

        setSkins((skinData.data || []).filter(skin =>
          skin.displayName &&
          skin.displayIcon &&
          !skin.displayName.toLowerCase().includes('standard') &&
          !skin.displayName.toLowerCase().includes('random favorite')
        ))
      } catch (error) {
        console.error('Erreur Arcade :', error)
        setDataError('Certains mini-jeux n’ont pas pu charger leurs images.')
      } finally {
        setLoading(false)
      }
    }

    loadGamesData()
  }, [])

  const currentRound = rounds[questionIndex]

  useEffect(() => {
    if (!game || finished || selected !== null || !currentRound) return

    setTimeLeft(difficultySettings[difficulty].time)

    const timer = setInterval(() => {
      setTimeLeft(previous => {
        if (previous <= 1) {
          clearInterval(timer)
          setSelected('__TIMEOUT__')
          return 0
        }
        return previous - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [game, finished, questionIndex, selected, currentRound, difficulty])

  const createOptions = (answer, pool, count) => {
    const wrongAnswers = shuffleArray(pool.filter(item => item !== answer)).slice(0, count - 1)
    return shuffleArray([answer, ...wrongAnswers])
  }

  const startGame = type => {
    let newRounds = []
    const settings = difficultySettings[difficulty]

    if (type === 'quiz') {
      newRounds = shuffleArray(quizQuestions)
        .slice(0, Math.min(settings.rounds, quizQuestions.length))
        .map(question => ({
          ...question,
          options: createOptions(question.correct, question.answers, Math.min(settings.choices, question.answers.length)),
          answer: question.correct,
          image: null
        }))
    }

    if (type === 'agent') {
      if (agents.length < settings.choices) {
        setDataError('Pas assez d’agents chargés pour cette difficulté.')
        return
      }

      newRounds = shuffleArray(agents).slice(0, settings.rounds).map(agent => {
        const names = agents.map(item => item.displayName)
        return {
          question: 'Quel agent se cache derrière ce portrait ?',
          answer: agent.displayName,
          options: createOptions(agent.displayName, names, settings.choices),
          image: agent.displayIcon,
          type: 'agent'
        }
      })
    }

    if (type === 'skin') {
      if (skins.length < settings.choices) {
        setDataError('Pas assez de skins chargés pour cette difficulté.')
        return
      }

      newRounds = shuffleArray(skins).slice(0, settings.rounds).map(skin => {
        const names = skins.map(item => item.displayName)
        return {
          question: 'Reconnais-tu ce skin ?',
          answer: skin.displayName,
          options: createOptions(skin.displayName, names, settings.choices),
          image: skin.displayIcon,
          type: 'skin'
        }
      })
    }

    if (type === 'voice') {
      const availableVoices = shuffleArray(voiceClips).slice(0, settings.rounds)

      newRounds = availableVoices.map(clip => ({
        question: 'À qui appartient cette voix ?',
        answer: clip.agent,
        options: createOptions(
          clip.agent,
          agents.map(agent => agent.displayName),
          settings.choices
        ),
        audio: clip.audio,
        type: 'voice'
      }))
    }

    if (!newRounds.length) {
      setDataError('Les données du jeu ne sont pas encore disponibles. Réessaie.')
      return
    }

    setDataError('')
    setVoiceError(false)
    setGame(type)
    setRounds(newRounds)
    setQuestionIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
    setTimeLeft(settings.time)
  }

  const chooseAnswer = answer => {
    if (selected !== null || !currentRound) return

    setSelected(answer)

    if (answer === currentRound.answer) {
      setScore(previous => previous + 1)
    }
  }

  const nextQuestion = () => {
    if (questionIndex + 1 >= rounds.length) {
      setFinished(true)
    } else {
      setQuestionIndex(previous => previous + 1)
      setSelected(null)
      setVoiceError(false)
    }
  }

  const backToArcade = () => {
    setGame(null)
    setRounds([])
    setSelected(null)
    setFinished(false)
    setVoiceError(false)
  }

  const gameNames = {
    quiz: 'Quiz Valorant',
    agent: "Devine l'agent",
    skin: 'Devine le skin',
    voice: 'À qui est cette voix ?'
  }

  const panelStyle = {
    maxWidth: '760px',
    margin: '22px auto',
    padding: '30px',
    border: '1px solid rgba(192,132,252,.25)',
    borderRadius: '20px',
    background: 'rgba(31,20,45,.94)',
    textAlign: 'center',
    color: 'white'
  }

  const answerStyle = {
    minHeight: '54px',
    padding: '12px',
    border: '1px solid rgba(192,132,252,.3)',
    borderRadius: '12px',
    background: '#2b1d3b',
    color: 'white',
    fontWeight: '700',
    cursor: 'pointer'
  }

  if (loading) {
    return (
      <section className="page-animated">
        <div className="page-heading">
          <span>🎮</span>
          <div><h2>Arcade</h2><p>Préparation des mini-jeux...</p></div>
        </div>
        <p className="empty-message">Chargement des jeux Mimi World 💜</p>
      </section>
    )
  }

  if (game && finished) {
    return (
      <section className="page-animated">
        <div style={panelStyle}>
          <div style={{ fontSize: '65px' }}>🏆</div>
          <p style={{ color: '#d8aaff', letterSpacing: '3px', fontWeight: 800 }}>
            PARTIE TERMINÉE
          </p>
          <h2>Bien joué !</h2>
          <div style={{ fontSize: '54px', fontWeight: 900, color: '#d8aaff', margin: '20px' }}>
            {score} / {rounds.length}
          </div>
          <p>
            {score === rounds.length
              ? 'Incroyable, un sans-faute ! 💜'
              : score >= rounds.length / 2
                ? 'Bravo ! Tu connais bien VALORANT 🌸'
                : 'Continue de jouer pour progresser ✨'}
          </p>
          <p style={{ color: '#c084fc', marginTop: '10px' }}>
            Difficulté : {difficultySettings[difficulty].label}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px', marginTop: '22px' }}>
            <button className="refresh-button" onClick={() => startGame(game)}>Rejouer ↻</button>
            <button className="refresh-button" onClick={backToArcade}>Retour à l'Arcade</button>
          </div>
        </div>
      </section>
    )
  }

  if (game && currentRound) {
    const isCorrect = selected === currentRound.answer
    const timedOut = selected === '__TIMEOUT__'

    return (
      <section className="page-animated">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
          <button className="refresh-button" onClick={backToArcade}>← Arcade</button>
          <strong>{gameNames[game]}</strong>
          <strong>⭐ {score} pts</strong>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#d8aaff', fontWeight: 800 }}>
          <span>{difficultySettings[difficulty].label}</span>
          <span>⏱️ {timeLeft}s</span>
        </div>

        <div style={{ height: '8px', marginBottom: '22px', overflow: 'hidden', borderRadius: '20px', background: '#30223d' }}>
          <div style={{
            height: '100%',
            width: `${((questionIndex + 1) / rounds.length) * 100}%`,
            borderRadius: '20px',
            background: 'linear-gradient(90deg,#9333ea,#e9a8ff)',
            transition: 'width .3s ease'
          }} />
        </div>

        <div style={panelStyle}>
          <p style={{ color: '#d8aaff', letterSpacing: '3px', fontWeight: 800 }}>
            QUESTION {questionIndex + 1} / {rounds.length}
          </p>
          <h2 style={{ margin: '12px 0 24px' }}>{currentRound.question}</h2>

          {currentRound.image && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '190px',
              margin: '0 auto 22px',
              padding: '15px',
              borderRadius: '16px',
              background: 'radial-gradient(circle,#563477,#21152f 70%)',
              overflow: 'hidden'
            }}>
              <img
                src={currentRound.image}
                alt="Image mystère"
                style={{
                  maxWidth: '230px',
                  maxHeight: '190px',
                  objectFit: 'contain',
                  filter: currentRound.type === 'agent' ? 'brightness(0)' : 'none',
                  transform: difficulty === 'expert' ? 'scale(1.7)' : difficulty === 'difficile' ? 'scale(1.35)' : 'scale(1)',
                  clipPath: difficulty === 'expert' ? 'inset(20% 20%)' : difficulty === 'difficile' ? 'inset(10% 10%)' : 'none'
                }}
              />
            </div>
          )}

          {currentRound.audio && (
            <div style={{
              padding: '22px',
              marginBottom: '22px',
              borderRadius: '15px',
              background: 'rgba(147,51,234,.14)',
              border: '1px solid rgba(192,132,252,.25)'
            }}>
              <div style={{ fontSize: '35px', marginBottom: '10px' }}>🎧</div>
              <p style={{ marginBottom: '15px' }}>Écoute attentivement l'extrait !</p>
              <audio
                controls
                src={currentRound.audio}
                style={{ width: '100%' }}
                onError={() => setVoiceError(true)}
              />
              {voiceError && (
                <p style={{ color: '#fda4af', fontSize: '13px', marginTop: '10px' }}>
                  Extrait introuvable. Vérifie le fichier dans public/voices.
                </p>
              )}
            </div>
          )}

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
            gap: '12px'
          }}>
            {currentRound.options.map(option => {
              let style = { ...answerStyle }

              if (selected !== null && option === currentRound.answer) {
                style = { ...style, borderColor: '#4ade80', background: 'rgba(34,197,94,.2)' }
              } else if (selected === option) {
                style = { ...style, borderColor: '#fb7185', background: 'rgba(244,63,94,.2)' }
              }

              return (
                <button
                  key={option}
                  style={style}
                  onClick={() => chooseAnswer(option)}
                  disabled={selected !== null}
                >
                  {option}
                </button>
              )
            })}
          </div>

          {selected !== null && (
            <div style={{
              marginTop: '20px',
              padding: '13px',
              borderRadius: '10px',
              color: isCorrect ? '#86efac' : '#fda4af',
              background: isCorrect ? 'rgba(34,197,94,.12)' : 'rgba(244,63,94,.12)',
              fontWeight: 700
            }}>
              {timedOut
                ? `⏰ Temps écoulé ! La réponse était : ${currentRound.answer}`
                : isCorrect
                  ? '✨ Bonne réponse !'
                  : `Oups ! La bonne réponse était : ${currentRound.answer}`}
            </div>
          )}

          <button
            className="refresh-button"
            style={{ marginTop: '22px', opacity: selected === null ? .4 : 1 }}
            onClick={nextQuestion}
            disabled={selected === null}
          >
            {questionIndex + 1 === rounds.length ? 'Voir mon résultat 🏆' : 'Question suivante →'}
          </button>
        </div>
      </section>
    )
  }

  const gameCards = [
    {
      id: 'quiz',
      icon: '🎯',
      title: 'Quiz Valorant',
      description: 'Des questions techniques sur les agents, les capacités, les armes et les maps.',
      detail: 'Jusqu’à 15 questions'
    },
    {
      id: 'agent',
      icon: '🎭',
      title: "Devine l'agent",
      description: 'Retrouve les agents cachés derrière des portraits sombres et zoomés.',
      detail: 'Portraits mystères'
    },
    {
      id: 'skin',
      icon: '🎨',
      title: 'Devine le skin',
      description: 'Reconnais les skins avec des images de plus en plus difficiles.',
      detail: 'Skins mystères'
    },
    {
      id: 'voice',
      icon: '🎧',
      title: 'À qui est cette voix ?',
      description: 'Écoute un extrait audio en français et retrouve l’agent.',
      detail: 'Blind test audio'
    }
  ]

  return (
    <section className="page-animated">
      <div className="page-heading">
        <span>🎮</span>
        <div>
          <h2>Arcade</h2>
          <p>Les jeux de Mimi World</p>
        </div>
      </div>

      <div className="valorant-banner">
        <span>✦ MIMI WORLD ARCADE ✦</span>
        <h2>À TOI DE <strong>JOUER !</strong></h2>
        <p>Teste tes connaissances et défie tes amis 💜</p>
        <div style={{ fontSize: '28px', marginTop: '15px' }}>🎯 🎭 🎨 🎧</div>
      </div>

      <h2 className="section-title">⚡ Choisis ta difficulté</h2>
      <div className="feature-grid">
        {Object.entries(difficultySettings).map(([id, setting]) => (
          <button
            key={id}
            className="feature-card"
            onClick={() => setDifficulty(id)}
            style={{
              border: difficulty === id ? '2px solid #c084fc' : undefined,
              background: difficulty === id ? 'rgba(147,51,234,.20)' : undefined
            }}
          >
            <span>{id === 'facile' ? '🌸' : id === 'normal' ? '🎯' : id === 'difficile' ? '🔥' : '💀'}</span>
            <h3>{setting.label}</h3>
            <p>{setting.choices} choix · {setting.time} secondes</p>
            {difficulty === id && <small style={{ color: '#c084fc' }}>✓ Sélectionnée</small>}
          </button>
        ))}
      </div>

      <h2 className="section-title">🕹️ Choisis ton jeu</h2>

      <div className="feature-grid">
        {gameCards.map(item => (
          <div className="feature-card" key={item.id}>
            <span>{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <small style={{ color: '#c084fc', fontWeight: 700 }}>{item.detail}</small>
            <button
              className="refresh-button"
              style={{ marginTop: '15px' }}
              onClick={() => startGame(item.id)}
            >
              Jouer maintenant →
            </button>
          </div>
        ))}
      </div>

      {dataError && <p className="empty-message">{dataError}</p>}

      <div className="info-card">
        <h3>💜 Arcade Mimi World</h3>
        <p>Joue aux mini-jeux, gagne des points et teste tes connaissances sur VALORANT !</p>
        <p>Les images des agents et des skins sont récupérées depuis l'API communautaire VALORANT.</p>
        <p>Le jeu des voix nécessite tes propres fichiers audio autorisés dans le dossier public/voices.</p>
      </div>
    </section>
  )
}

/* =========================
   VALORANT HUB
========================= */

function ValorantHub() {
  const [tab, setTab] = useState('home')
  const [agents, setAgents] = useState([])
  const [agentsLoading, setAgentsLoading] = useState(true)
  const [agentsError, setAgentsError] = useState('')
  const [agentFilter, setAgentFilter] = useState('Tous')
  const [search, setSearch] = useState('')
  const [rankIcons, setRankIcons] = useState({})
  const [rankIconsLoading, setRankIconsLoading] = useState(true)
  const [maps, setMaps] = useState([])
  const [mapsLoading, setMapsLoading] = useState(true)
  const [mapsError, setMapsError] = useState('')
  const [selectedMap, setSelectedMap] = useState(null)
  const [lineupAgent, setLineupAgent] = useState('Tous')
  const [lineupMap, setLineupMap] = useState('Toutes')
  const [lineupSite, setLineupSite] = useState('Tous')
  const [lineupType, setLineupType] = useState('Tous')

  const loadAgents = async () => {
    setAgentsLoading(true)
    setAgentsError('')

    try {
      const response = await fetch('https://valorant-api.com/v1/agents?isPlayableCharacter=true&language=fr-FR')
      if (!response.ok) throw new Error('Impossible de contacter l’API.')
      const result = await response.json()

      const playableAgents = result.data
        .filter(agent => agent.isPlayableCharacter)
        .map(agent => ({
          id: agent.uuid,
          name: agent.displayName,
          role: roleTranslations[agent.role?.displayName] || agent.role?.displayName || 'Autre',
          image: agent.displayIcon || agent.displayIconSmall || agent.bustPortrait,
          description: agent.description || 'Découvre cet agent dans VALORANT.'
        }))
        .sort((a, b) => a.name.localeCompare(b.name))

      setAgents(playableAgents)
    } catch (error) {
      console.error('Erreur agents VALORANT :', error)
      setAgentsError('Impossible de charger les agents. Réessaie.')
    } finally {
      setAgentsLoading(false)
    }
  }

  const loadRankIcons = async () => {
    setRankIconsLoading(true)
    const icons = {}

    ranks.forEach(rank => {
      const tierId = rankTierIds[rank]
      if (tierId) icons[rank] = `${RANK_ICON_BASE}/${tierId}/largeicon.png`
    })

    const checkedIcons = {}

    await Promise.all(
      Object.entries(icons).map(([rank, url]) =>
        new Promise(resolve => {
          const image = new Image()
          image.onload = () => {
            checkedIcons[rank] = url
            resolve()
          }
          image.onerror = resolve
          image.src = url
        })
      )
    )

    setRankIcons(checkedIcons)
    setRankIconsLoading(false)
  }

  const loadMaps = async () => {
    setMapsLoading(true)
    setMapsError('')
    setSelectedMap(null)

    try {
      const response = await fetch('https://valorant-api.com/v1/maps?language=fr-FR')
      if (!response.ok) throw new Error('Impossible de récupérer les maps.')
      const result = await response.json()

      const allMaps = (result.data || [])
        .filter(map => map.displayName && map.splash)
        .map(map => ({
          id: map.uuid,
          name: map.displayName,
          image: map.splash,
          minimap: map.displayIcon || map.listViewIcon || null,
          description: map.narrativeDescription || map.tacticalDescription || 'Découvre cette carte dans VALORANT.'
        }))
        .sort((a, b) => a.name.localeCompare(b.name))

      setMaps(allMaps)
      if (!allMaps.length) setMapsError('Aucune map avec une image disponible.')
    } catch (error) {
      console.error('Erreur maps VALORANT :', error)
      setMapsError('Impossible de charger les maps. Réessaie.')
    } finally {
      setMapsLoading(false)
    }
  }

  useEffect(() => {
    loadAgents()
    loadRankIcons()
    loadMaps()
  }, [])

  const tabs = [
    { id: 'home', label: 'Accueil', icon: '🏠' },
    { id: 'agents', label: 'Agents', icon: '🎭' },
    { id: 'ranks', label: 'Ranks', icon: '🏆' },
    { id: 'maps', label: 'Maps', icon: '🗺️' },
    { id: 'lineups', label: 'Lineups', icon: '🎯' },
    { id: 'mates', label: 'Trouver des mates', icon: '👥' },
    { id: 'events', label: 'Tournois & Events', icon: '🏅' }
  ]

  const filteredAgents = agents.filter(agent => {
    const matchesRole = agentFilter === 'Tous' || agent.role === agentFilter
    const matchesSearch = agent.name.toLowerCase().includes(search.toLowerCase())
    return matchesRole && matchesSearch
  })

  const lineupSearch = [
    'VALORANT',
    lineupAgent === 'Tous' ? '' : lineupAgent,
    lineupMap === 'Toutes' ? '' : lineupMap,
    lineupSite === 'Tous' ? '' : `site ${lineupSite}`,
    lineupType === 'Tous' ? '' : lineupType,
    'lineup guide'
  ].filter(Boolean).join(' ')

  const youtubeLineupUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(lineupSearch)}`

  return (
    <section className="page-animated">
      <div className="page-heading">
        <span>🎯</span>
        <div><h2>Valorant Hub</h2><p>Tout l'univers Valorant de Mimi World</p></div>
      </div>

      <div className="valorant-tabs">
        {tabs.map(item => (
          <button
            key={item.id}
            className={tab === item.id ? 'valorant-tab active' : 'valorant-tab'}
            onClick={() => {
              setTab(item.id)
              setSearch('')
            }}
          >
            <span>{item.icon}</span> {item.label}
          </button>
        ))}
      </div>

      {tab === 'home' && (
        <>
          <div className="valorant-banner">
            <span>✦ MIMI WORLD ✦</span>
            <h2>WELCOME TO THE<br /><strong>VALORANT HUB</strong></h2>
            <p>Agents, ranks, maps, lineups et communauté.</p>
            <button onClick={() => setTab('mates')}>Rejoindre la communauté →</button>
          </div>
          <h2 className="section-title">Explore le Hub</h2>
          <div className="feature-grid">
            {tabs.slice(1).map(item => (
              <button className="feature-card" key={item.id} onClick={() => setTab(item.id)}>
                <span>{item.icon}</span>
                <h3>{item.label}</h3>
                <p>Découvrir la section {item.label.toLowerCase()}.</p>
              </button>
            ))}
          </div>
        </>
      )}

      {tab === 'agents' && (
        <>
          <h2 className="section-title">🎭 Tous les agents VALORANT</h2>
          <p className="hub-description">Retrouve les agents jouables, leurs portraits et leurs rôles.</p>
          <input className="hub-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un agent..." />
          <div className="valorant-filters">
            {['Tous', 'Duelliste', 'Initiateur', 'Contrôleur', 'Sentinelle'].map(role => (
              <button key={role} className={agentFilter === role ? 'filter-button active' : 'filter-button'} onClick={() => setAgentFilter(role)}>
                {role}
              </button>
            ))}
          </div>

          {agentsLoading && <p className="empty-message">Chargement des agents... 💜</p>}
          {!agentsLoading && agentsError && (
            <div className="empty-message">
              <p>{agentsError}</p>
              <button className="refresh-button" onClick={loadAgents}>Réessayer ↻</button>
            </div>
          )}
          {!agentsLoading && !agentsError && (
            <>
              <p className="hub-description">{filteredAgents.length} agent(s) affiché(s)</p>
              <div className="agent-grid">
                {filteredAgents.map(agent => (
                  <div className="agent-card" key={agent.id}>
                    <div className="agent-image-container">
                      {agent.image ? <img className="agent-portrait" src={agent.image} alt={`Portrait de ${agent.name}`} loading="lazy" /> : <div className="agent-no-image">🎭</div>}
                    </div>
                    <div className="agent-card-info">
                      <small className="agent-role">{agent.role}</small>
                      <h3>{agent.name}</h3>
                      <p>{agent.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              {filteredAgents.length === 0 && <p className="empty-message">Aucun agent trouvé.</p>}
            </>
          )}
          <div className="info-card">
            <h3>💜 Les agents Mimi World</h3>
            <p>La liste et les portraits sont récupérés automatiquement depuis les données VALORANT.</p>
          </div>
        </>
      )}

      {tab === 'ranks' && (
        <>
          <h2 className="section-title">🏆 Les rangs VALORANT</h2>
          <p className="hub-description">Les 25 rangs du classement compétitif VALORANT.</p>
          {rankIconsLoading && <p className="empty-message">Chargement des logos... 💜</p>}
          <div className="rank-grid">
            {ranks.map(rank => (
              <div className="rank-card" key={rank}>
                {rankIcons[rank] ? <img src={rankIcons[rank]} alt={`Logo officiel ${rank}`} className="rank-logo" /> : <div className="rank-logo-placeholder">{rankIconsLoading ? '…' : '🏆'}</div>}
                <strong>{rank}</strong>
              </div>
            ))}
          </div>
          {!rankIconsLoading && Object.keys(rankIcons).length !== 25 && (
            <div className="empty-message">
              <p>{Object.keys(rankIcons).length}/25 logos chargés.</p>
              <button className="refresh-button" onClick={loadRankIcons}>Réessayer ↻</button>
            </div>
          )}
          <div className="info-card">
            <h3>💡 Le savais-tu ?</h3>
            <p>Le classement compétitif permet de mesurer ta progression au fil des parties.</p>
          </div>
        </>
      )}

      {tab === 'maps' && (
        <>
          <div className="maps-heading">
            <div>
              <h2 className="section-title">🗺️ Toutes les maps VALORANT</h2>
              <p className="hub-description">Découvre les cartes et leurs mini-maps.</p>
            </div>
            <button className="refresh-button" onClick={loadMaps} disabled={mapsLoading}>{mapsLoading ? 'Chargement...' : '↻ Actualiser'}</button>
          </div>
          {mapsLoading && <p className="empty-message">Chargement des maps... 💜</p>}
          {!mapsLoading && mapsError && (
            <div className="empty-message">
              <p>{mapsError}</p>
              <button className="refresh-button" onClick={loadMaps}>Réessayer ↻</button>
            </div>
          )}
          {!mapsLoading && !mapsError && (
            <>
              <p className="hub-description">{maps.length} maps trouvées.</p>
              <div className="all-maps-grid">
                {maps.map(map => (
                  <div className="all-map-card" key={map.id}>
                    <div className="all-map-image">
                      <img src={map.image} alt={`Illustration de ${map.name}`} loading="lazy" />
                      <div className="all-map-name">{map.name}</div>
                    </div>
                    <div className="all-map-info">
                      <p>{map.description}</p>
                      {map.minimap && (
                        <button className="map-minimap-button" onClick={() => setSelectedMap(selectedMap === map.id ? null : map.id)}>
                          {selectedMap === map.id ? 'Masquer la mini-map ↑' : 'Voir la mini-map 🗺️'}
                        </button>
                      )}
                      {selectedMap === map.id && map.minimap && <img className="all-map-minimap" src={map.minimap} alt={`Mini-map de ${map.name}`} />}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
          <div className="info-card">
            <h3>💜 Les maps Mimi World</h3>
            <p>Les illustrations et informations viennent de l'API communautaire VALORANT. La liste peut comprendre des cartes hors rotation compétitive.</p>
          </div>
        </>
      )}

      {tab === 'lineups' && (
        <>
          <div className="lineup-hero">
            <span>🎯 GUIDE BOOK</span>
            <h2>LINEUPS <strong>VALORANT</strong></h2>
            <p>Trouve des guides selon ton agent, ta map et ton site.</p>
            <span className="lineup-decoration">🌸 ✦ 💜</span>
          </div>
          <h2 className="section-title">🔎 Trouver un lineup</h2>
          <div className="lineup-filters">
            <label>
              Agent
              <select value={lineupAgent} onChange={e => setLineupAgent(e.target.value)}>
                <option value="Tous">Tous les agents</option>
                {agents.map(agent => <option key={agent.id} value={agent.name}>{agent.name}</option>)}
              </select>
            </label>
            <label>
              Map
              <select value={lineupMap} onChange={e => setLineupMap(e.target.value)}>
                <option value="Toutes">Toutes les maps</option>
                {maps.map(map => <option key={map.id} value={map.name}>{map.name}</option>)}
              </select>
            </label>
            <label>
              Site
              <select value={lineupSite} onChange={e => setLineupSite(e.target.value)}>
                <option value="Tous">Tous les sites</option>
                <option value="A">Site A</option>
                <option value="B">Site B</option>
                <option value="C">Site C</option>
              </select>
            </label>
            <label>
              Type
              <select value={lineupType} onChange={e => setLineupType(e.target.value)}>
                <option value="Tous">Attaque & défense</option>
                <option value="Attaque">Attaque</option>
                <option value="Défense">Défense</option>
              </select>
            </label>
          </div>
          <div className="lineup-result-card">
            <div className="lineup-result-icon">🌸</div>
            <div>
              <span className="lineup-result-label">TA RECHERCHE</span>
              <h3>{lineupAgent === 'Tous' ? 'Tous les agents' : lineupAgent}{' · '}{lineupMap === 'Toutes' ? 'Toutes les maps' : lineupMap}</h3>
              <p>{lineupSite === 'Tous' ? 'Tous les sites' : `Site ${lineupSite}`}{' · '}{lineupType === 'Tous' ? 'Attaque et défense' : lineupType}</p>
            </div>
            <a href={youtubeLineupUrl} target="_blank" rel="noopener noreferrer" className="lineup-search-button">Voir les guides ↗</a>
          </div>
          <h2 className="section-title">✨ Les agents à lineups</h2>
          <p className="hub-description">Choisis un agent pour rechercher des démonstrations et tutoriels adaptés.</p>
          <div className="lineup-agent-grid">
            {['Sova', 'Viper', 'Brimstone', 'KAY/O', 'Fade', 'Killjoy'].map((name, index) => {
              const agent = agents.find(item => item.name.toLowerCase() === name.toLowerCase())
              const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(`VALORANT ${name} lineups ${lineupMap === 'Toutes' ? '' : lineupMap}`)}`
              return (
                <a className="lineup-agent-card" href={url} target="_blank" rel="noopener noreferrer" key={name} onClick={() => setLineupAgent(name)}>
                  {agent?.image ? <img src={agent.image} alt={name} loading="lazy" /> : <span className="lineup-agent-emoji">{['🏹', '☣️', '🔥', '⚡', '👁️', '🤖'][index]}</span>}
                  <strong>{name}</strong>
                  <small>Rechercher ses lineups ↗</small>
                </a>
              )
            })}
          </div>
          <div className="info-card">
            <h3>💜 La bibliothèque Mimi World</h3>
            <p>Les guides vidéo s'ouvrent dans une recherche dédiée. Les lineups précis seront ajoutés progressivement avec leurs images, leurs positions de départ et leurs explications.</p>
          </div>
        </>
      )}

      {tab === 'mates' && (
        <div className="mates-discord-section">
          <div className="mates-discord-card">
            <span className="mates-discord-icon">💜</span>
            <h2>Rejoins la Mimi Family !</h2>
            <p>Tu cherches des mates pour jouer à VALORANT ? Retrouve les joueurs PC et Console directement sur notre Discord.</p>
            <div className="mates-discord-features">
              <div>🎮 Parties personnalisées</div>
              <div>🖥️ Joueurs PC</div>
              <div>🎧 Joueurs Console</div>
              <div>💜 Une communauté pour jouer ensemble</div>
            </div>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="mates-discord-button">Rejoindre le Discord ↗</a>
          </div>
        </div>
      )}

      {tab === 'events' && (
        <>
          <h2 className="section-title">🏅 Tournois & événements</h2>
          <p className="hub-description">Les événements de la communauté Mimi World.</p>
          <div className="feature-grid">
            {events.map(event => (
              <div className="feature-card event-card" key={event.title}>
                <span>{event.icon}</span>
                <h3>{event.title}</h3>
                <small className="agent-role">{event.platform}</small>
                <p>{event.description}</p>
                <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="event-link">Rejoindre le Discord ↗</a>
              </div>
            ))}
          </div>
          <div className="info-card">
            <h3>💜 Tu veux participer ?</h3>
            <p>Rejoins le Discord pour retrouver les annonces et les prochaines soirées Valorant.</p>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">Rejoindre Mimi World ↗</a>
          </div>
        </>
      )}
    </section>
  )
}

/* =========================
   APPLICATION PRINCIPALE
========================= */

function App() {
  const [active, setActive] = useState('home')
  const [adminTab, setAdminTab] = useState('dashboard')
  const [serverOnline, setServerOnline] = useState(false)
  const [ranking, setRanking] = useState([])
  const [rankingLoading, setRankingLoading] = useState(true)
  const [discordUser, setDiscordUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)

  const [announcementTitle, setAnnouncementTitle] = useState('')
  const [announcementText, setAnnouncementText] = useState('')
  const [announcements, setAnnouncements] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [announcementLoading, setAnnouncementLoading] = useState(false)
  const [announcementMessage, setAnnouncementMessage] = useState('')

  const [twitchLink, setTwitchLink] = useState(TWITCH_URL)
  const [tiktokLink, setTiktokLink] = useState(TIKTOK_URL)
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2800)
    return () => clearTimeout(timer)
  }, [])

  const particles = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    delay: `${(i * 0.8) % 12}s`,
    duration: `${10 + (i % 8) * 2}s`,
    size: `${3 + (i % 4) * 2}px`
  }))

  const loadRanking = async () => {
    setRankingLoading(true)
    try {
      const res = await fetch('/api/ranking')
      const data = await res.json()
      if (!res.ok) throw new Error('Erreur classement')
      if (Array.isArray(data)) setRanking(data)
    } catch (error) {
      console.error('Erreur ranking :', error)
    } finally {
      setRankingLoading(false)
    }
  }

  const loadUser = async () => {
    try {
      const res = await fetch('/api/me')
      const data = await res.json()
      setDiscordUser(data.user)
      setIsAdmin(data.isAdmin === true)
    } catch {
      setDiscordUser(null)
      setIsAdmin(false)
    }
  }

  const loadAnnouncements = async () => {
    try {
      const res = await fetch('/api/announcements')
      const data = await res.json()
      if (!res.ok) throw new Error('Erreur annonces')
      if (Array.isArray(data)) setAnnouncements(data)
    } catch (error) {
      console.error('Erreur annonces :', error)
    }
  }

  useEffect(() => {
    fetch('/api/status')
      .then(res => res.json())
      .then(data => setServerOnline(data.online))
      .catch(() => setServerOnline(false))

    loadUser()
    loadRanking()
    loadAnnouncements()
  }, [])

  const logout = () => {
    window.location.href = '/auth/logout'
  }

  const saveAnnouncement = async () => {
    if (!announcementTitle.trim() || !announcementText.trim()) {
      setAnnouncementMessage('Remplis le titre et le contenu.')
      return
    }

    setAnnouncementLoading(true)
    setAnnouncementMessage('')

    try {
      const url = editingId ? `/api/announcements/${editingId}` : '/api/announcements'
      const res = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: announcementTitle, message: announcementText })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Impossible d’enregistrer.')

      await loadAnnouncements()
      setAnnouncementTitle('')
      setAnnouncementText('')
      setEditingId(null)
      setAnnouncementMessage('Annonce enregistrée ! 💜')
    } catch (error) {
      setAnnouncementMessage(error.message)
    } finally {
      setAnnouncementLoading(false)
    }
  }

  const editAnnouncement = item => {
    setAnnouncementTitle(item.title)
    setAnnouncementText(item.message)
    setEditingId(item.id)
    setAnnouncementMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancelEdit = () => {
    setAnnouncementTitle('')
    setAnnouncementText('')
    setEditingId(null)
    setAnnouncementMessage('')
  }

  const deleteAnnouncement = async id => {
    if (!window.confirm('Supprimer définitivement cette annonce ?')) return
    try {
      const res = await fetch(`/api/announcements/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Impossible de supprimer.')
      await loadAnnouncements()
      setAnnouncementMessage('Annonce supprimée.')
    } catch (error) {
      setAnnouncementMessage(error.message)
    }
  }

  const formatDate = date => date ? new Date(date).toLocaleDateString('fr-FR') : ''

  const pages = [
    { id: 'home', label: 'Accueil', icon: '🏠' },
    { id: 'arcade', label: 'Arcade', icon: '🎮' },
    { id: 'ranking', label: 'Classement', icon: '🏆' },
    { id: 'valorant', label: 'Valorant Hub', icon: '🎯' }
  ]

  const adminPages = [
    { id: 'dashboard', label: 'Vue générale', icon: '📊' },
    { id: 'announcements', label: 'Annonces', icon: '📢' },
    { id: 'games', label: 'Jeux', icon: '🎮' },
    { id: 'twitch', label: 'Twitch', icon: '🟣' },
    { id: 'tiktok', label: 'TikTok', icon: '🎵' }
  ]

  return (
    <div className="app">
      <ValorantBackground />

      {showIntro && (
        <div className="intro-screen">
          <div className="intro-content">
            <div className="intro-logo">💜</div>
            <h1>MIMI WORLD</h1>
            <p>WELCOME TO OUR UNIVERSE</p>
            <div className="loading-bar"><div className="loading-progress"></div></div>
            <small>CHARGEMENT DE TON UNIVERS...</small>
          </div>
        </div>
      )}

      <FlowerRain />
      <SageCompanion />

      <div className="particle-background" aria-hidden="true">
        {particles.map(particle => (
          <span
            key={particle.id}
            className="light-particle"
            style={{
              left: particle.left,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              width: particle.size,
              height: particle.size
            }}
          />
        ))}
      </div>

      <aside className="sidebar">
        <div className="logo">
          <span>💜</span>
          <div><h2>MIMI WORLD</h2><small>COMMUNITY</small></div>
        </div>

        <p className="menu-title">MENU PRINCIPAL</p>
        <nav>
          {pages.map(page => (
            <button
              key={page.id}
              className={active === page.id ? 'nav-item active' : 'nav-item'}
              onClick={() => setActive(page.id)}
            >
              <span>{page.icon}</span>{page.label}
            </button>
          ))}
        </nav>

        {isAdmin && (
          <>
            <p className="menu-title" style={{ marginTop: 35 }}>ADMINISTRATION</p>
            <button className={active === 'admin' ? 'nav-item active' : 'nav-item'} onClick={() => setActive('admin')}>
              <span>⚙️</span>Admin Panel
            </button>
          </>
        )}

        <div className="sidebar-bottom">
          <div className="server-status">
            <span className={serverOnline ? 'status-dot online' : 'status-dot'} />
            {serverOnline ? 'Serveur en ligne' : 'Serveur hors ligne'}
          </div>

          {discordUser ? (
            <div className="profile">
              <div className="profile-avatar">
                {discordUser.avatar ? <img src={`https://cdn.discordapp.com/avatars/${discordUser.id}/${discordUser.avatar}.png`} alt="" /> : '👤'}
              </div>
              <span>{discordUser.username}</span>
              <button onClick={logout}>Déconnexion</button>
            </div>
          ) : (
            <a className="login-button" href="/auth/discord">Se connecter avec Discord</a>
          )}
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="welcome-label">BIENVENUE DANS</span>
            <h1>Mimi World <span>✦</span></h1>
          </div>
          <div className="topbar-right"><span>💜</span><span>Communauté gaming</span></div>
        </header>

        {active === 'home' && (
          <section className="page-animated">
            <div className="hero">
              <div>
                <span className="hero-tag">✦ TON ESPACE COMMUNAUTAIRE</span>
                <h2>Bienvenue dans<br /><span>Mimi World</span></h2>
                <p>Un endroit pour jouer, partager et s'amuser ensemble.</p>
                <button onClick={() => setActive('valorant')}>Découvrir Valorant Hub →</button>
              </div>
              <div className="hero-decoration">💜</div>
            </div>

            <h2 className="section-title">Explorer Mimi World</h2>
            <div className="feature-grid">
              <button className="feature-card" onClick={() => setActive('arcade')}>
                <span>🎮</span><h3>Arcade</h3><p>Découvre les jeux de la communauté.</p>
              </button>
              <button className="feature-card" onClick={() => setActive('ranking')}>
                <span>🏆</span><h3>Classement</h3><p>Retrouve les membres du serveur.</p>
              </button>
              <button className="feature-card" onClick={() => setActive('valorant')}>
                <span>🎯</span><h3>Valorant Hub</h3><p>Agents, maps, ranks et lineups.</p>
              </button>
            </div>

            <h2 className="section-title">💜 Retrouvez-moi sur mes réseaux</h2>
            <div className="social-grid">
              <a className="social-card twitch-card" href={twitchLink} target="_blank" rel="noopener noreferrer">
                <div className="social-icon"><img src="https://cdn.simpleicons.org/twitch/FFFFFF" alt="Twitch" /></div>
                <div>
                  <span className="social-label">TWITCH</span>
                  <h3>mimiithegoat</h3>
                  <p>Rejoins-moi en live sur Valorant !</p>
                </div>
                <span className="social-arrow">↗</span>
              </a>
              <a className="social-card tiktok-card" href={tiktokLink} target="_blank" rel="noopener noreferrer">
                <div className="social-icon"><img src="https://cdn.simpleicons.org/tiktok/FFFFFF" alt="TikTok" /></div>
                <div>
                  <span className="social-label">TIKTOK</span>
                  <h3>@mimi_the_goattt</h3>
                  <p>Retrouve mes clips et mes lives !</p>
                </div>
                <span className="social-arrow">↗</span>
              </a>
            </div>

            <a className="info-card mimi-family-card" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
              <h3>💜 La Mimi Family</h3>
              <p>Rejoins notre communauté Discord et viens jouer avec nous !</p>
              <span>REJOINDRE LE DISCORD ↗</span>
            </a>

            {announcements.length > 0 && (
              <>
                <h2 className="section-title">📢 Dernières annonces</h2>
                {announcements.map(item => (
                  <div className="info-card" key={item.id}>
                    <h3>{item.title}</h3><p>{item.message}</p><small>{formatDate(item.date)}</small>
                  </div>
                ))}
              </>
            )}
          </section>
        )}

        {active === 'arcade' && <Arcade />}

        {active === 'ranking' && (
          <section className="page-animated">
            <div className="page-heading">
              <span>🏆</span>
              <div><h2>Classement des membres</h2><p>Les membres de ton serveur Discord</p></div>
              <button className="refresh-button" onClick={loadRanking}>↻ Actualiser</button>
            </div>
            <div className="ranking-summary">
              <span>👥</span><div><strong>{ranking.length}</strong><p>Membres affichés</p></div>
            </div>
            {rankingLoading ? (
              <p className="empty-message">Chargement des membres...</p>
            ) : ranking.length === 0 ? (
              <p className="empty-message">Aucun membre reçu.</p>
            ) : (
              <>
                <div className="podium">
                  {ranking.slice(0, 3).map((member, index) => (
                    <div className={`podium-card place-${index + 1}`} key={member.id}>
                      <div className="member-avatar"><img src={member.avatar} alt="" /></div>
                      <span className="medal">{['🥇', '🥈', '🥉'][index]}</span>
                      <h3>{member.username}</h3><p>Niveau {member.level}</p>
                    </div>
                  ))}
                </div>
                <div className="member-list">
                  <div className="member-list-heading"><h3>Tous les membres</h3><span>{ranking.length} membres</span></div>
                  {ranking.map((member, index) => (
                    <div className="member-row" key={member.id}>
                      <span className="member-position">#{index + 1}</span>
                      <img src={member.avatar} alt="" />
                      <div className="member-name"><strong>{member.username}</strong><small>Niveau {member.level}</small></div>
                      <span className="member-xp">{member.xp} XP</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        )}

        {active === 'valorant' && <ValorantHub />}

        {active === 'admin' && (
          <section className="page-animated">
            {!isAdmin ? (
              <div className="empty-message">Accès réservé à l'administratrice.</div>
            ) : (
              <>
                <div className="page-heading"><span>⚙️</span><div><h2>Admin Panel</h2><p>Gestion de ton univers Mimi World</p></div></div>
                <div className="feature-grid">
                  {adminPages.map(page => (
                    <button
                      key={page.id}
                      className="feature-card"
                      onClick={() => setAdminTab(page.id)}
                      style={{ borderColor: adminTab === page.id ? '#a855f7' : undefined }}
                    >
                      <span>{page.icon}</span><h3>{page.label}</h3><p>Gérer cette section</p>
                    </button>
                  ))}
                </div>

                {adminTab === 'dashboard' && (
                  <>
                    <h2 className="section-title">Vue générale</h2>
                    <div className="feature-grid">
                      <div className="feature-card"><span>👥</span><h3>{ranking.length}</h3><p>Membres Discord récupérés</p></div>
                      <div className="feature-card"><span>📢</span><h3>{announcements.length}</h3><p>Annonces publiées</p></div>
                      <div className="feature-card"><span>🟢</span><h3>{serverOnline ? 'En ligne' : 'Hors ligne'}</h3><p>État du serveur</p></div>
                    </div>
                    <div className="info-card"><h3>Bienvenue dans ton administration 💜</h3><p>Depuis cet espace, tu peux organiser les annonces, les jeux et tes réseaux.</p></div>
                  </>
                )}

                {adminTab === 'announcements' && (
                  <>
                    <h2 className="section-title">{editingId ? '✏️ Modifier une annonce' : '📢 Publier une annonce'}</h2>
                    <div className="info-card admin-form">
                      <label>Titre de l'annonce</label>
                      <input value={announcementTitle} onChange={e => setAnnouncementTitle(e.target.value)} placeholder="Ex : Soirée viewers ce soir !" />
                      <label>Contenu</label>
                      <textarea value={announcementText} onChange={e => setAnnouncementText(e.target.value)} placeholder="Écris ton annonce ici..." rows="5" />
                      <button onClick={saveAnnouncement} disabled={announcementLoading}>
                        {announcementLoading ? 'Enregistrement...' : editingId ? 'Enregistrer les modifications' : 'Publier l’annonce'}
                      </button>
                      {editingId && <button onClick={cancelEdit}>Annuler la modification</button>}
                      {announcementMessage && <p>{announcementMessage}</p>}
                    </div>
                    <h2 className="section-title">Annonces publiées ({announcements.length})</h2>
                    {announcements.length === 0 ? (
                      <p className="empty-message">Aucune annonce pour le moment.</p>
                    ) : announcements.map(item => (
                      <div className="info-card" key={item.id}>
                        <h3>{item.title}</h3><p>{item.message}</p><small>{formatDate(item.date)}</small>
                        <div className="admin-actions">
                          <button onClick={() => editAnnouncement(item)}>✏️ Modifier</button>
                          <button onClick={() => deleteAnnouncement(item.id)}>🗑️ Supprimer</button>
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {adminTab === 'games' && (
                  <>
                    <h2 className="section-title">🎮 Gestion des jeux</h2>
                    <div className="feature-grid">
                      <div className="feature-card"><span>🕹️</span><h3>Arcade</h3><p>Quiz Valorant, devine l'agent, devine le skin et blind test des voix.</p></div>
                      <div className="feature-card"><span>🖥️</span><h3>Valorant PC</h3><p>Espace joueurs PC.</p></div>
                      <div className="feature-card"><span>🎮</span><h3>Valorant Console</h3><p>Espace joueurs console.</p></div>
                    </div>
                    <div className="info-card"><h3>Gestion des jeux</h3><p>Les mini-jeux Arcade sont accessibles depuis le menu principal.</p></div>
                  </>
                )}

                {adminTab === 'twitch' && (
                  <>
                    <h2 className="section-title">🟣 Gestion Twitch</h2>
                    <div className="info-card admin-form">
                      <label>Lien de ta chaîne Twitch</label>
                      <input value={twitchLink} onChange={e => setTwitchLink(e.target.value)} placeholder="https://twitch.tv/..." />
                      <button onClick={() => window.open(twitchLink, '_blank', 'noopener,noreferrer')}>Tester ma chaîne Twitch ↗</button>
                    </div>
                    <div className="info-card"><h3>mimiithegoat</h3><p>Ton espace Twitch sera affiché sur le site. La détection automatique du direct sera ajoutée ensuite.</p></div>
                  </>
                )}

                {adminTab === 'tiktok' && (
                  <>
                    <h2 className="section-title">🎵 Gestion TikTok</h2>
                    <div className="info-card admin-form">
                      <label>Lien de ton profil TikTok</label>
                      <input value={tiktokLink} onChange={e => setTiktokLink(e.target.value)} placeholder="https://www.tiktok.com/@..." />
                      <button onClick={() => window.open(tiktokLink, '_blank', 'noopener,noreferrer')}>Tester mon profil TikTok ↗</button>
                    </div>
                    <div className="info-card"><h3>@mimi_the_goattt</h3><p>Ton profil sera affiché sur le site. La détection automatique du direct sera ajoutée ensuite.</p></div>
                  </>
                )}
              </>
            )}
          </section>
        )}

        <footer className="footer">Mimi World 💜 Fait avec amour pour la communauté.</footer>
      </main>
    </div>
  )
}

export default App
