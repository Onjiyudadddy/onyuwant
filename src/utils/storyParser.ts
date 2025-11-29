import { StoryCard, Language } from '../types'
import { findSymbolForText } from './symbolLibrary'

export function parseStoryToCards(storyText: string, language: Language): StoryCard[] {
  const sentences = storyText
    .split(/[.!?。！？\n]+/)
    .map(s => s.trim())
    .filter(s => s.length > 0)

  return sentences.map((sentence, index) => {
    const symbol = findSymbolForText(sentence, language)

    return {
      id: `card-${index}`,
      text: sentence,
      imageUrl: symbol.imageUrl,
      emoji: symbol.emoji
    }
  })
}
