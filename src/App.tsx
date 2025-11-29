import { useState } from 'react'
import StoryInput from './components/StoryInput'
import StoryDisplay from './components/StoryDisplay'
import { StoryCard } from './types'
import './App.css'

function App() {
  const [storyCards, setStoryCards] = useState<StoryCard[]>([])
  const [language, setLanguage] = useState<'en' | 'ko'>('ko')

  const handleStoryGenerate = (cards: StoryCard[]) => {
    setStoryCards(cards)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌟 소셜스토리 만들기</h1>
        <p className="subtitle">Social Story Creator for Kids</p>
      </header>

      <div className="language-toggle">
        <button
          className={language === 'ko' ? 'active' : ''}
          onClick={() => setLanguage('ko')}
        >
          한국어
        </button>
        <button
          className={language === 'en' ? 'active' : ''}
          onClick={() => setLanguage('en')}
        >
          English
        </button>
      </div>

      <StoryInput onGenerate={handleStoryGenerate} language={language} />

      {storyCards.length > 0 && <StoryDisplay cards={storyCards} />}
    </div>
  )
}

export default App
