import javascript from '../../assets/icons/javascript-original.svg'
import typescript from '../../assets/icons/typescript-original.svg'
import php from '../../assets/icons/php-original.svg'
import dart from '../../assets/icons/dart-original.svg'
import rust from '../../assets/icons/rust-original.svg'
import react from '../../assets/icons/react-original.svg'
import laravel from '../../assets/icons/laravel-original.svg'
import flutter from '../../assets/icons/flutter-original.svg'
import './TechnologyIcon.css'

const icons: Record<string, string> = { javascript, typescript, php, dart, rust, react, laravel, flutter }

export default function TechnologyIcon({ slug }: { slug: string }) {
  const name = slug.split('/').at(-1) ?? slug
  const icon = icons[name]
  if (!icon) return null

  return (
    <span className={`technology-icon technology-icon--${name}`} aria-hidden="true">
      <img src={icon} alt="" width="34" height="34" />
    </span>
  )
}
