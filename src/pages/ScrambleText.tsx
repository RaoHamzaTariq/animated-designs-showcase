import { useEffect, useState, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><'

interface ScrambleTextProps {
  text: string
  isHovered: boolean
  className?: string
}

export default function ScrambleText({ text, isHovered, className }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text)
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  useEffect(() => {
    if (isHovered) {
      const len = text.length
      let cursor = 0
      const framesPerChar = 4

      intervalRef.current = setInterval(() => {
        cursor++
        const revealedCount = Math.floor(cursor / framesPerChar)

        let result = ''
        for (let i = 0; i < len; i++) {
          if (text[i] === ' ') {
            result += ' '
          } else if (i < revealedCount) {
            result += text[i]
          } else {
            result += CHARS[Math.floor(Math.random() * CHARS.length)]
          }
        }
        setDisplay(result)

        if (revealedCount >= len) {
          clearInterval(intervalRef.current)
          setDisplay(text)
        }
      }, 25)
    } else {
      clearInterval(intervalRef.current)
      setDisplay(text)
    }

    return () => clearInterval(intervalRef.current)
  }, [isHovered, text])

  return <span className={className}>{display}</span>
}
