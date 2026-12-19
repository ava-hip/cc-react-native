import Svg, { Circle, Path, Rect } from 'react-native-svg'
import colors from '../theme/colors'

// Grille de points : 7 colonnes x 10 lignes, espacées de 12
const DOTS = []
for (let row = 0; row < 10; row++) {
  for (let col = 0; col < 7; col++) {
    DOTS.push({ x: 7 + col * 12, y: 6 + row * 12 })
  }
}

// Les 3 carrés : centre (cx, cy) et opacité, du plus loin au plus proche
const SQUARES = [
  { cx: 42, cy: 78, opacity: 0.5 },
  { cx: 54, cy: 66, opacity: 0.75 },
  { cx: 66, cy: 54, opacity: 1 },
]
const SIDE = 47

const HeroIllustration = ({ style }) => {
  return (
    <Svg width={98} height={120} viewBox="0 0 98 120" style={style}>
      {DOTS.map((dot) => (
        <Circle
          key={`${dot.x}-${dot.y}`}
          cx={dot.x}
          cy={dot.y}
          r={1}
          fill={colors.onDarkMuted}
          opacity={0.3}
        />
      ))}

      {SQUARES.map((square) => (
        <Rect
          key={square.cx}
          x={square.cx - SIDE / 2}
          y={square.cy - SIDE / 2}
          width={SIDE}
          height={SIDE}
          rx={7}
          fill="none"
          stroke={colors.primary}
          strokeWidth={1.25}
          opacity={square.opacity}
          transform={`rotate(-10 ${square.cx} ${square.cy})`}
        />
      ))}

      <Circle cx={80} cy={24} r={3} fill={colors.primary} />

      <Path
        d="M7 97h12M13 91v12"
        stroke={colors.primary}
        strokeWidth={2}
        opacity={0.8}
      />
    </Svg>
  )
}

export default HeroIllustration
