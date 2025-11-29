import { Printer } from 'lucide-react'
import VisualCard from './VisualCard'
import { StoryCard } from '../types'
import './StoryDisplay.css'

interface StoryDisplayProps {
  cards: StoryCard[]
}

function StoryDisplay({ cards }: StoryDisplayProps) {
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="story-display">
      <div className="story-header">
        <h2>📚 내 소셜스토리 | My Social Story</h2>
        <button className="print-button" onClick={handlePrint}>
          <Printer size={20} />
          Print
        </button>
      </div>

      <div className="cards-grid">
        {cards.map((card) => (
          <VisualCard
            key={card.id}
            text={card.text}
            imageUrl={card.imageUrl}
            emoji={card.emoji}
          />
        ))}
      </div>

      <div className="story-footer">
        <p>✨ 이 이야기를 통해 배워요! | Learning through this story!</p>
      </div>
    </div>
  )
}

export default StoryDisplay
