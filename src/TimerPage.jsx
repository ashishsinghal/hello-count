import { useEffect, useRef, useState } from 'react'
import './TimerPage.css'

const PRESETS = [15, 25, 45]

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainder = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`
}

function TimerPage() {
  const [duration, setDuration] = useState(25)
  const [secondsRemaining, setSecondsRemaining] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const deadlineRef = useRef(null)

  useEffect(() => {
    if (!isRunning) return undefined

    const intervalId = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000))
      setSecondsRemaining(next)
      if (next === 0) setIsRunning(false)
    }, 250)

    return () => window.clearInterval(intervalId)
  }, [isRunning])

  const progress = ((duration * 60 - secondsRemaining) / (duration * 60)) * 100

  function chooseDuration(minutes) {
    setDuration(minutes)
    setSecondsRemaining(minutes * 60)
    deadlineRef.current = null
    setIsRunning(false)
  }

  function resetTimer() {
    setSecondsRemaining(duration * 60)
    deadlineRef.current = null
    setIsRunning(false)
  }

  function toggleTimer() {
    if (isRunning) {
      setSecondsRemaining(Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000)))
      setIsRunning(false)
      return
    }

    deadlineRef.current = Date.now() + secondsRemaining * 1000
    setIsRunning(true)
  }

  return (
    <main className="timer-screen">
      <div className="timer-glow timer-glow-one" aria-hidden="true" />
      <div className="timer-glow timer-glow-two" aria-hidden="true" />
      <header className="timer-topbar">
        <a className="timer-brand" href="#home"><span aria-hidden="true">◌</span> stillspace</a>
        <a className="timer-home-link" href="#home">← Back home</a>
      </header>

      <section className="timer-content" aria-labelledby="timer-heading">
        <p className="timer-eyebrow"><span aria-hidden="true" /> YOUR MOMENT OF FOCUS</p>
        <h1 id="timer-heading">Make room for<br /><em>what matters.</em></h1>
        <p className="timer-subtitle">A little focus goes a long way. Take a breath and begin.</p>

        <div className="timer-card">
          <div
            className="timer-ring"
            style={{ background: `conic-gradient(#f2b887 ${progress}%, rgba(255,255,255,.12) ${progress}% 100%)` }}
          >
            <div className="timer-ring-inner">
              <span className="timer-label">{secondsRemaining === 0 ? 'SESSION COMPLETE' : isRunning ? 'FOCUSING' : 'READY WHEN YOU ARE'}</span>
              <time className="timer-digits" aria-label={`${Math.floor(secondsRemaining / 60)} minutes ${secondsRemaining % 60} seconds remaining`}>
                {formatTime(secondsRemaining)}
              </time>
              <span className="timer-caption">minutes of focus</span>
            </div>
          </div>

          <div className="timer-presets" aria-label="Choose session length">
            {PRESETS.map((minutes) => (
              <button
                className={`timer-preset${duration === minutes ? ' selected' : ''}`}
                key={minutes}
                type="button"
                onClick={() => chooseDuration(minutes)}
                aria-pressed={duration === minutes}
                disabled={isRunning}
              >
                {minutes} min
              </button>
            ))}
          </div>

          <div className="timer-actions">
            <button className="timer-start" type="button" onClick={toggleTimer} disabled={secondsRemaining === 0}>
              {isRunning ? 'Pause session' : 'Begin focus'}
              <span aria-hidden="true">{isRunning ? 'Ⅱ' : '→'}</span>
            </button>
            <button className="timer-reset" type="button" onClick={resetTimer} aria-label="Reset timer">
              ↻
            </button>
          </div>
        </div>

        <p className="timer-footnote"><span aria-hidden="true">✦</span> One thing at a time. You’ve got this.</p>
      </section>
    </main>
  )
}

export default TimerPage
