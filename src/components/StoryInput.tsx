import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { StoryCard, Language } from '../types'
import { parseStoryToCards } from '../utils/storyParser'
import './StoryInput.css'

interface StoryInputProps {
  onGenerate: (cards: StoryCard[]) => void
  language: Language
}

function StoryInput({ onGenerate, language }: StoryInputProps) {
  const [storyText, setStoryText] = useState('')

  const placeholderText = language === 'ko'
    ? `소셜스토리를 입력하세요. 예시:

나는 친구들과 놀이터에서 놀아요.
친구가 장난감을 빌려달라고 하면, 나는 "좋아"라고 말해요.
차례를 기다리는 것은 좋은 행동이에요.
친구와 함께 노는 것은 즐거워요.`
    : `Enter your social story. Example:

I play with my friends at the playground.
When a friend asks to borrow a toy, I say "okay".
Waiting for my turn is good behavior.
Playing with friends is fun.`

  const handleGenerate = () => {
    if (storyText.trim()) {
      const cards = parseStoryToCards(storyText, language)
      onGenerate(cards)
    }
  }

  return (
    <div className="story-input-container">
      <textarea
        className="story-textarea"
        value={storyText}
        onChange={(e) => setStoryText(e.target.value)}
        placeholder={placeholderText}
        rows={8}
      />
      <button
        className="generate-button"
        onClick={handleGenerate}
        disabled={!storyText.trim()}
      >
        <Sparkles size={20} />
        {language === 'ko' ? '소셜스토리 만들기' : 'Create Social Story'}
      </button>
    </div>
  )
}

export default StoryInput
