import React, { useEffect, useState } from 'react'
import { format } from 'date-fns'

/*
  Clock component with enhanced styling and animations:
  - Blinking colon
  - Animated pulse ring using CSS variables for accent color
  - Rotating subtle gradient via pseudo element
*/

function timeToColor(date) {
  const hours = date.getHours() // 0-23
  const minutes = date.getMinutes() // 0-59
  const seconds = date.getSeconds() // 0-59

  // Map each to 0-255
  const r = Math.round((hours / 23) * 255)
  const g = Math.round((minutes / 59) * 255)
  const b = Math.round((seconds / 59) * 255)

  const toHex = (n) => n.toString(16).padStart(2, '0')
  return {
    hex: `#${toHex(r)}${toHex(g)}${toHex(b)}`,
    r,
    g,
    b
  }
}

export default function Clock() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const { hex: color, r, g, b } = timeToColor(now)
  const timeString = format(now, 'HH:mm:ss')
  const dateString = format(now, 'EEEE, MMMM do yyyy')

  // Choose text color (white/black) depending on luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  const textColor = luminance > 0.6 ? '#111' : '#fff'

  return (
    <div
      className="clock"
      style={{
        background: `linear-gradient(135deg, ${color}, #111)`,
        ['--accent-color']: color,
        ['--accent-r']: r,
        ['--accent-g']: g,
        ['--accent-b']: b
      }}
    >
      <div className="clock-inner" style={{ color: textColor }}>
        <div className="ring" aria-hidden="true" />
        <div className="date">{dateString}</div>
        <div className="time">
          <span className="hour">{format(now, 'HH')}</span>
          <span className="colon">:</span>
          <span className="minute">{format(now, 'mm')}</span>
          <span className="colon">:</span>
          <span className="second">{format(now, 'ss')}</span>
        </div>
        <div className="hex">
          Color: <span className="hex-value" style={{ color: color }}>{color}</span>
        </div>
      </div>
    </div>
  )
}