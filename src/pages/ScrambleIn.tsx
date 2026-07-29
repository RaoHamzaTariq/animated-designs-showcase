import { useEffect, useState, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><'

interface ScrambleInProps {
  text: string
  delay: number
  triggered: boolean
}

export default function ScrambleIn({ text, delay, triggered }: ScrambleInProps) {
  const [display, setDisplay] = useState('')
  const startedRef = useRef(false)
  const frameRef = useRef(0)

  useEffect(() => {
    if (!triggered || startedRef.current) return
    startedRef.current = true

    const startTimeout = setTimeout(() => {
      const len = text.length
      let cursor = 0
      const revealStep = 0.5

      const interval = setInterval(() => {
        cursor += revealStep
        const revealedCount = Math.floor(cursor)
        const randomAhead = 3

        let result = ''
        for (let i = 0; i < len; i++) {
          const ch = text[i]
          if (ch === ' ') {
            result += ' '
          } else if (i < revealedCount) {
            result += text[i]
          } else if (i < revealedCount + randomAhead) {
            result += CHARS[Math.floor(Math.random() * CHARS.length)]
          } else {
            result += ''
          }
        }
        setDisplay(result)
        frameRef.current++

        if (revealedCount >= len) {
          clearInterval(interval)
          setDisplay(text)
        }
      }, 25)

      return () => clearInterval(interval)
    }, delay)

    return () => clearTimeout(startTimeout)
  }, [text, delay, triggered])

  if (!triggered) return <span>&nbsp;</span>

  return <span>{display || '\u00A0'}</span>
}
