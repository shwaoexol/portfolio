import React from 'react'
import './Skills.scss'


const SkillCircle = ({ percent }) => {
  const radius = 50
  const arc = 270
  const offset = arc - (arc * percent) / 100

  const getColors = () => {
    if (percent >= 70) return ["#9b5cff", "#ff4ecd"]
    if (percent >= 50) return ["#ffd700", "#ffb347"]
    return ["#ff7a7a", "#ff4ecd"]
  }

  const [start, end] = getColors()

  return (
    <svg width="200" height="200" viewBox="0 0 120 120" className="skills__circle">
      <defs>
        <linearGradient id={`grad-${percent}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={start} />
          <stop offset="100%" stopColor={end} />
        </linearGradient>
      </defs>

      {/* фон */}
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="#1e1e1e"
        strokeWidth="8"
        strokeDasharray="270 44"
        transform="rotate(-90 60 60)"
      />

      {/* прогресс */}
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke={`url(#grad-${percent})`}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="270 44"
        strokeDashoffset={offset}
        transform="rotate(-90 60 60)"
        className="skill-progress"
      />

      {/* ПРОЦЕНТ ВНУТРИ */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#fff"
        fontSize="18"
        fontWeight="600"
      >
        {percent}%
      </text>
    </svg>
  )
}

export default SkillCircle
