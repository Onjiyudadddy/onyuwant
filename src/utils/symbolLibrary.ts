import { Language } from '../types'

export interface Symbol {
  keywords: {
    en: string[]
    ko: string[]
  }
  emoji: string
  imageUrl: string
  category: string
}

export const symbolLibrary: Symbol[] = [
  // Emotions & Feelings
  {
    keywords: {
      en: ['happy', 'joy', 'glad', 'cheerful', 'fun', 'enjoy', 'smile', 'laugh'],
      ko: ['행복', '기쁨', '즐거', '웃', '좋아', '재미']
    },
    emoji: '😊',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%23FFD700"/%3E%3Ccircle cx="35" cy="40" r="5" fill="%23000"/%3E%3Ccircle cx="65" cy="40" r="5" fill="%23000"/%3E%3Cpath d="M 30 60 Q 50 75 70 60" stroke="%23000" stroke-width="3" fill="none"/%3E%3C/svg%3E',
    category: 'emotions'
  },
  {
    keywords: {
      en: ['sad', 'cry', 'upset', 'unhappy', 'hurt'],
      ko: ['슬프', '우', '속상', '아프', '눈물']
    },
    emoji: '😢',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%2387CEEB"/%3E%3Ccircle cx="35" cy="40" r="5" fill="%23000"/%3E%3Ccircle cx="65" cy="40" r="5" fill="%23000"/%3E%3Cpath d="M 30 70 Q 50 55 70 70" stroke="%23000" stroke-width="3" fill="none"/%3E%3Ccircle cx="32" cy="50" r="3" fill="%234682B4"/%3E%3C/svg%3E',
    category: 'emotions'
  },
  {
    keywords: {
      en: ['angry', 'mad', 'frustrated', 'annoyed'],
      ko: ['화', '짜증', '속상', '열받']
    },
    emoji: '😠',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%23FF6347"/%3E%3Cpath d="M 30 35 L 40 40" stroke="%23000" stroke-width="3"/%3E%3Cpath d="M 70 35 L 60 40" stroke="%23000" stroke-width="3"/%3E%3Ccircle cx="35" cy="45" r="4" fill="%23000"/%3E%3Ccircle cx="65" cy="45" r="4" fill="%23000"/%3E%3Cpath d="M 30 70 Q 50 60 70 70" stroke="%23000" stroke-width="3" fill="none"/%3E%3C/svg%3E',
    category: 'emotions'
  },
  // Social Interactions
  {
    keywords: {
      en: ['friend', 'play', 'together', 'share'],
      ko: ['친구', '놀', '함께', '같이', '나누']
    },
    emoji: '👫',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="35" cy="30" r="12" fill="%23FFB6C1"/%3E%3Cellipse cx="35" cy="55" rx="15" ry="20" fill="%2387CEEB"/%3E%3Ccircle cx="65" cy="30" r="12" fill="%23FFB6C1"/%3E%3Cellipse cx="65" cy="55" rx="15" ry="20" fill="%2398FB98"/%3E%3C/svg%3E',
    category: 'social'
  },
  {
    keywords: {
      en: ['hello', 'hi', 'greet', 'wave', 'good morning'],
      ko: ['안녕', '인사', '반가', '손흔들']
    },
    emoji: '👋',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Cellipse cx="50" cy="70" rx="15" ry="8" fill="%23FFE4B5"/%3E%3Crect x="45" y="40" width="10" height="30" fill="%23FFE4B5"/%3E%3Cellipse cx="50" cy="25" rx="8" ry="12" fill="%23FFE4B5" transform="rotate(-20 50 25)"/%3E%3Cpath d="M 45 35 Q 30 30 25 40" stroke="%23FFE4B5" stroke-width="6" fill="none"/%3E%3C/svg%3E',
    category: 'social'
  },
  {
    keywords: {
      en: ['thank', 'please', 'sorry', 'excuse me'],
      ko: ['감사', '고마', '미안', '죄송', '실례']
    },
    emoji: '🙏',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect x="35" y="30" width="12" height="40" fill="%23FFE4B5" transform="rotate(-15 41 50)"/%3E%3Crect x="53" y="30" width="12" height="40" fill="%23FFE4B5" transform="rotate(15 59 50)"/%3E%3Cellipse cx="50" cy="25" rx="15" ry="8" fill="%23FFE4B5"/%3E%3C/svg%3E',
    category: 'social'
  },
  {
    keywords: {
      en: ['wait', 'turn', 'patience', 'line'],
      ko: ['기다', '차례', '순서', '참']
    },
    emoji: '⏰',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="40" fill="none" stroke="%23000" stroke-width="4"/%3E%3Ccircle cx="50" cy="50" r="35" fill="%23FFF"/%3E%3Cline x1="50" y1="50" x2="50" y2="25" stroke="%23000" stroke-width="3"/%3E%3Cline x1="50" y1="50" x2="70" y2="50" stroke="%23000" stroke-width="3"/%3E%3C/svg%3E',
    category: 'behavior'
  },
  // Actions & Activities
  {
    keywords: {
      en: ['eat', 'food', 'meal', 'lunch', 'dinner', 'breakfast'],
      ko: ['먹', '음식', '밥', '식사', '급식']
    },
    emoji: '🍽️',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="35" fill="none" stroke="%23A9A9A9" stroke-width="3"/%3E%3Cline x1="25" y1="50" x2="40" y2="50" stroke="%23A9A9A9" stroke-width="2"/%3E%3Cline x1="60" y1="50" x2="75" y2="50" stroke="%23A9A9A9" stroke-width="2"/%3E%3Cpath d="M 35 40 Q 50 30 65 40" stroke="%23FFD700" stroke-width="3" fill="%23FFA500"/%3E%3C/svg%3E',
    category: 'activities'
  },
  {
    keywords: {
      en: ['sleep', 'rest', 'nap', 'bed', 'tired'],
      ko: ['자', '잠', '쉬', '피곤', '침대']
    },
    emoji: '😴',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect x="20" y="50" width="60" height="30" rx="5" fill="%234169E1"/%3E%3Ccircle cx="40" cy="40" r="15" fill="%23FFE4B5"/%3E%3Ctext x="65" y="35" font-size="20"%3EZ%3C/text%3E%3Ctext x="70" y="25" font-size="15"%3EZ%3C/text%3E%3C/svg%3E',
    category: 'activities'
  },
  {
    keywords: {
      en: ['school', 'learn', 'study', 'class', 'teacher'],
      ko: ['학교', '공부', '배우', '수업', '선생']
    },
    emoji: '🏫',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect x="20" y="40" width="60" height="40" fill="%23FFB6C1"/%3E%3Cpolygon points="50,15 15,40 85,40" fill="%23FF6347"/%3E%3Crect x="43" y="55" width="14" height="25" fill="%238B4513"/%3E%3Crect x="30" y="50" width="10" height="10" fill="%234169E1"/%3E%3Crect x="60" y="50" width="10" height="10" fill="%234169E1"/%3E%3C/svg%3E',
    category: 'places'
  },
  {
    keywords: {
      en: ['playground', 'park', 'outside', 'play outside'],
      ko: ['놀이터', '공원', '밖', '바깥']
    },
    emoji: '🎠',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect x="15" y="70" width="70" height="5" fill="%238B4513"/%3E%3Crect x="25" y="30" width="5" height="40" fill="%23A9A9A9"/%3E%3Crect x="70" y="30" width="5" height="40" fill="%23A9A9A9"/%3E%3Cpath d="M 25 35 Q 50 15 75 35" stroke="%23FFD700" stroke-width="3" fill="none"/%3E%3Crect x="45" y="35" width="10" height="35" fill="%23FF6347"/%3E%3C/svg%3E',
    category: 'places'
  },
  {
    keywords: {
      en: ['home', 'house', 'family'],
      ko: ['집', '가족', '엄마', '아빠']
    },
    emoji: '🏠',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Cpolygon points="50,20 15,50 85,50" fill="%23FF6347"/%3E%3Crect x="25" y="50" width="50" height="35" fill="%23FFE4B5"/%3E%3Crect x="40" y="60" width="20" height="25" fill="%238B4513"/%3E%3Crect x="55" y="55" width="12" height="12" fill="%234169E1"/%3E%3C/svg%3E',
    category: 'places'
  },
  // Behaviors
  {
    keywords: {
      en: ['listen', 'hear', 'pay attention'],
      ko: ['듣', '귀기울', '집중', '주목']
    },
    emoji: '👂',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Cellipse cx="50" cy="50" rx="20" ry="30" fill="%23FFE4B5"/%3E%3Cpath d="M 70 40 Q 80 50 70 60" stroke="%23FFE4B5" stroke-width="8" fill="none"/%3E%3Cpath d="M 75 35 Q 90 50 75 65" stroke="%23ADD8E6" stroke-width="2" fill="none"/%3E%3C/svg%3E',
    category: 'behavior'
  },
  {
    keywords: {
      en: ['look', 'see', 'watch', 'eyes'],
      ko: ['보', '눈', '바라', '쳐다']
    },
    emoji: '👀',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Cellipse cx="35" cy="50" rx="18" ry="12" fill="%23FFF" stroke="%23000" stroke-width="2"/%3E%3Cellipse cx="65" cy="50" rx="18" ry="12" fill="%23FFF" stroke="%23000" stroke-width="2"/%3E%3Ccircle cx="35" cy="50" r="6" fill="%234169E1"/%3E%3Ccircle cx="65" cy="50" r="6" fill="%234169E1"/%3E%3Ccircle cx="37" cy="48" r="2" fill="%23FFF"/%3E%3Ccircle cx="67" cy="48" r="2" fill="%23FFF"/%3E%3C/svg%3E',
    category: 'behavior'
  },
  {
    keywords: {
      en: ['sit', 'chair', 'seat'],
      ko: ['앉', '의자', '자리']
    },
    emoji: '🪑',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect x="20" y="40" width="60" height="8" fill="%238B4513"/%3E%3Crect x="20" y="20" width="60" height="20" fill="%23A0522D"/%3E%3Crect x="22" y="48" width="6" height="35" fill="%238B4513"/%3E%3Crect x="72" y="48" width="6" height="35" fill="%238B4513"/%3E%3C/svg%3E',
    category: 'behavior'
  },
  {
    keywords: {
      en: ['walk', 'go', 'move'],
      ko: ['걷', '가', '이동']
    },
    emoji: '🚶',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="25" r="12" fill="%23FFE4B5"/%3E%3Crect x="45" y="37" width="10" height="30" fill="%234169E1"/%3E%3Cpath d="M 50 67 L 40 90" stroke="%234169E1" stroke-width="6"/%3E%3Cpath d="M 50 67 L 65 85" stroke="%234169E1" stroke-width="6"/%3E%3C/svg%3E',
    category: 'behavior'
  },
  // Objects & Items
  {
    keywords: {
      en: ['toy', 'game', 'ball'],
      ko: ['장난감', '놀이', '공', '게임']
    },
    emoji: '🎾',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="35" fill="%23FF6347"/%3E%3Ccircle cx="50" cy="50" r="30" fill="%23FFD700"/%3E%3Ccircle cx="50" cy="50" r="25" fill="%234169E1"/%3E%3C/svg%3E',
    category: 'objects'
  },
  {
    keywords: {
      en: ['book', 'read', 'story'],
      ko: ['책', '읽', '이야기', '동화']
    },
    emoji: '📖',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect x="25" y="25" width="50" height="50" fill="%234169E1"/%3E%3Cpath d="M 50 25 L 50 75" stroke="%23000" stroke-width="2"/%3E%3Crect x="30" y="35" width="15" height="3" fill="%23FFF"/%3E%3Crect x="55" y="35" width="15" height="3" fill="%23FFF"/%3E%3Crect x="30" y="45" width="15" height="3" fill="%23FFF"/%3E%3Crect x="55" y="45" width="15" height="3" fill="%23FFF"/%3E%3C/svg%3E',
    category: 'objects'
  },
  // Feelings & States
  {
    keywords: {
      en: ['good', 'great', 'nice', 'well done', 'correct'],
      ko: ['좋은', '잘했', '훌륭', '멋진', '옳은', '맞']
    },
    emoji: '👍',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect x="35" y="50" width="30" height="35" fill="%23FFE4B5"/%3E%3Cellipse cx="50" cy="45" rx="12" ry="18" fill="%23FFE4B5" transform="rotate(-20 50 45)"/%3E%3Ccircle cx="50" cy="70" r="25" fill="%2332CD32"/%3E%3Cpath d="M 40 70 L 47 77 L 60 60" stroke="%23FFF" stroke-width="4" fill="none"/%3E%3C/svg%3E',
    category: 'feelings'
  },
  {
    keywords: {
      en: ['help', 'assist', 'support'],
      ko: ['도와', '돕', '지원']
    },
    emoji: '🤝',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect x="15" y="45" width="35" height="12" fill="%23FFE4B5"/%3E%3Crect x="50" y="45" width="35" height="12" fill="%23FFD700"/%3E%3Cellipse cx="25" cy="51" rx="8" ry="15" fill="%23FFE4B5"/%3E%3Cellipse cx="75" cy="51" rx="8" ry="15" fill="%23FFD700"/%3E%3C/svg%3E',
    category: 'social'
  },
  {
    keywords: {
      en: ['love', 'like', 'care', 'heart'],
      ko: ['사랑', '좋아해', '애정', '마음']
    },
    emoji: '❤️',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Cpath d="M 50 75 Q 20 50 20 35 Q 20 20 35 20 Q 50 20 50 35 Q 50 20 65 20 Q 80 20 80 35 Q 80 50 50 75" fill="%23FF1493"/%3E%3C/svg%3E',
    category: 'feelings'
  }
]

export function findSymbolForText(text: string, language: Language): Symbol {
  const lowerText = text.toLowerCase()

  for (const symbol of symbolLibrary) {
    const keywords = symbol.keywords[language]
    for (const keyword of keywords) {
      if (lowerText.includes(keyword.toLowerCase())) {
        return symbol
      }
    }
  }

  // Default symbol if no match found
  return {
    keywords: { en: ['default'], ko: ['기본'] },
    emoji: '💭',
    imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Cellipse cx="50" cy="60" rx="35" ry="25" fill="%23E0E0E0"/%3E%3Ccircle cx="30" cy="35" r="15" fill="%23E0E0E0"/%3E%3Ccircle cx="20" cy="20" r="8" fill="%23E0E0E0"/%3E%3C/svg%3E',
    category: 'default'
  }
}
