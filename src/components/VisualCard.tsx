import './VisualCard.css'

interface VisualCardProps {
  text: string
  imageUrl: string
  emoji: string
}

function VisualCard({ text, imageUrl, emoji }: VisualCardProps) {
  return (
    <div className="visual-card">
      <div className="card-image-container">
        <div className="card-emoji">{emoji}</div>
        <img src={imageUrl} alt={text} className="card-image" />
      </div>
      <div className="card-text">{text}</div>
    </div>
  )
}

export default VisualCard
