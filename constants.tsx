
import React from 'react';
import { WordTheme, WordCard } from './types';

export const THEME_COLORS: Record<string, string> = {
  '위로': 'bg-blue-50',
  '용기': 'bg-orange-50',
  '인내': 'bg-emerald-50',
  '감사': 'bg-yellow-50',
  '소망': 'bg-indigo-50',
  '지혜': 'bg-purple-50',
  '평안': 'bg-teal-50',
};

export const DEFAULT_WORDS: WordCard[] = [
  {
    id: 'def-1',
    theme: WordTheme.PEACE,
    keyword: '평안',
    verse: '평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라 내가 너희에게 주는 것은 세상이 주는 것과 같지 아니하니라 너희는 마음에 근심하지도 말고 두려워하지도 말라',
    reference: '요한복음 14:27',
    context: '예수님께서 제자들에게 남기신 약속의 평안입니다. 세상의 상황에 흔들리지 않는 근원적인 평온함을 묵상해보세요.',
    questions: ['지금 당신의 마음을 어지럽게 하는 가장 큰 걱정은 무엇인가요?', '세상이 주는 평안과 주님이 주시는 평안의 차이는 무엇이라고 생각하시나요?', '오늘 하루, 이 평안을 지키기 위해 당신이 할 수 있는 작은 선택은 무엇인가요?'],
    imageUrl: 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'def-2',
    theme: WordTheme.COURAGE,
    keyword: '용기',
    verse: '내가 네게 명령한 것이 아니냐 강하고 담대하라 두려워하지 말며 놀라지 말라 네가 어디로 가든지 네 하나님 여호와가 너와 함께 하시느니라 하시니라',
    reference: '여호수아 1:9',
    context: '새로운 시작을 앞둔 여호수아에게 주신 격려입니다. 혼자가 아니라 하나님이 함께하신다는 사실이 큰 용기가 됩니다.',
    questions: ['오늘 당신이 마주해야 할 가장 "강하고 담대해야 할" 상황은 무엇인가요?', '"어디로 가든지 함께하신다"는 약속이 당신에게 어떤 안도감을 주나요?', '두려움을 용기로 바꾸기 위해 오늘 선포하고 싶은 한 문장은 무엇인가요?'],
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'def-3',
    theme: WordTheme.COMFORT,
    keyword: '위로',
    verse: '수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라',
    reference: '마태복음 11:28',
    context: '지친 영혼들을 향한 가장 따뜻한 초대입니다. 당신의 짐을 내려놓고 진정한 쉼의 의미를 발견해보세요.',
    questions: ['지금 당신의 어깨를 무겁게 누르고 있는 "수고로운 짐"은 무엇인가요?', '주님 안에서 "쉰다"는 것은 당신에게 어떤 이미지인가요?', '오늘 단 10분이라도 모든 짐을 내려놓고 오롯이 쉴 시간을 가질 수 있을까요?'],
    imageUrl: 'https://images.unsplash.com/photo-1444464666168-49d633b867ad?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'def-4',
    theme: WordTheme.GRATITUDE,
    keyword: '감사',
    verse: '범사에 감사하라 이것이 그리스도 예수 안에서 너희를 향하신 하나님의 뜻이니라',
    reference: '데살로니가전서 5:18',
    context: '모든 상황 속에서 감사를 발견하는 것은 영적인 실력입니다. 일상의 아주 작은 것부터 감사의 제목을 찾아보세요.',
    questions: ['당연하게 여겼던 것들 중 사실은 감사해야 할 3가지는 무엇인가요?', '어려운 상황 속에서도 감사를 선택할 수 있는 이유는 무엇인가요?', '오늘 당신이 만나는 사람들에게 감사의 표현을 전할 계획이 있나요?'],
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'def-5',
    theme: WordTheme.HOPE,
    keyword: '소망',
    verse: '여호와의 말씀이니라 너희를 향한 나의 생각을 내가 아나니 평안이요 재앙이 아니니라 너희에게 미래와 희망을 주는 것이니라',
    reference: '예레미야 29:11',
    context: '고난 중에도 하나님은 우리를 향한 선한 계획을 가지고 계십니다. 당신의 미래를 신뢰하며 소망을 품어보세요.',
    questions: ['현재의 상황이 재앙처럼 느껴질 때, 이 말씀을 어떻게 신뢰할 수 있을까요?', '당신이 꿈꾸는 미래에 하나님은 어떤 희망을 담아두셨을까요?', '오늘 하루, 소망을 잃지 않기 위해 붙들어야 할 생각은 무엇인가요?'],
    imageUrl: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'def-6',
    theme: WordTheme.WISDOM,
    keyword: '지혜',
    verse: '너희 중에 누구든지 지혜가 부족하거든 모든 사람에게 후히 주시고 꾸짖지 아니하시는 하나님께 구하라 그리하면 주시리라',
    reference: '야고보서 1:5',
    context: '선택의 기로에서 우리는 한계에 부딪힙니다. 지혜의 근원이신 분께 마음을 열고 가르침을 청해보세요.',
    questions: ['오늘 당신에게 가장 명확한 지혜가 필요한 결정은 무엇인가요?', '"꾸짖지 않으시고 후히 주신다"는 말씀이 기도하는 마음에 어떤 위안을 주나요?', '지혜를 구한 후, 오늘 당신이 가장 먼저 실천해야 할 태도는 무엇인가요?'],
    imageUrl: 'https://images.unsplash.com/photo-1454165833767-6226d244f0d7?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'def-7',
    theme: WordTheme.PATIENCE,
    keyword: '인내',
    verse: '오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리가 날개치며 올라감 같을 것이요 달음박질하여도 곤비하지 아니하겠고 걸어가도 피곤하지 아니하리로다',
    reference: '이사야 40:31',
    context: '기다림은 멈춤이 아니라 힘을 얻는 시간입니다. 하나님을 바라보며 새롭게 채워질 에너지를 기대하세요.',
    questions: ['지금 당신의 삶에서 가장 기다림이 필요한 영역은 어디인가요?', '"독수리 같은 새 힘"이 당신의 일상에서 어떻게 나타나길 원하시나요?', '인내하는 동안 당신이 놓치지 말아야 할 기쁨은 무엇인가요?'],
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'def-8',
    theme: WordTheme.COURAGE,
    keyword: '확신',
    verse: '내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라',
    reference: '빌립보서 4:13',
    context: '단순한 긍정의 힘이 아니라, 그리스도와의 연합에서 오는 확신입니다. 당신의 능력 너머에 있는 그분의 능력을 의지하세요.',
    questions: ['자신의 한계 때문에 포기하고 싶었던 일이 있나요?', '"주님 안에서"라는 조건이 당신의 성취 기준을 어떻게 바꾸어 놓나요?', '오늘 마주할 일들 중 주님의 능력이 가장 간절한 순간은 언제인가요?'],
    imageUrl: 'https://images.unsplash.com/photo-1510784722466-f2aa9c52fff6?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'def-9',
    theme: WordTheme.PEACE,
    keyword: '안식',
    verse: '여호와는 나의 목자시니 내게 부족함이 없으리로다 그가 나를 푸른 풀밭에 누이시며 쉴 만한 물 가로 인도하시는도다',
    reference: '시편 23:1-2',
    context: '완벽한 돌봄 아래 있는 양의 평안함입니다. 목자 되신 분의 인도하심에 온전히 몸을 맡기는 묵상을 해보세요.',
    questions: ['오늘 당신이 찾아가야 할 "푸른 풀밭"은 구체적으로 어디인가요?', '목자 되신 주님이 당신을 인도하고 계시다는 증거를 최근에 보신 적이 있나요?', '부족함이 없다는 고백이 당신의 욕심을 어떻게 내려놓게 하나요?'],
    imageUrl: 'https://images.unsplash.com/photo-1501854140801-50d01674aa3e?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'def-10',
    theme: WordTheme.HOPE,
    keyword: '합력',
    verse: '우리가 알거니와 하나님을 사랑하는 자 곧 그의 뜻대로 부르심을 입은 자들에게는 모든 것이 합력하여 선을 이루느니라',
    reference: '로마서 8:28',
    context: '우리의 실수나 아픔까지도 선하게 바꾸시는 신비로운 은혜입니다. 인생의 조각들이 어떻게 맞춰질지 기대해보세요.',
    questions: ['지금은 이해되지 않는 당신 인생의 "퍼즐 조각"은 무엇인가요?', '"선을 이루신다"는 약속이 오늘의 고통을 어떻게 견디게 하나요?', '나중에 돌아보았을 때 이 상황이 어떤 선한 결과가 될지 상상해본다면?'],
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop'
  }
];

export const EXTENDED_WORDS_POOL: WordCard[] = [
  {
    id: 'ext-1',
    theme: WordTheme.WISDOM,
    keyword: '빛',
    verse: '주의 말씀은 내 발에 등이요 내 길에 빛이니이다',
    reference: '시편 119:105',
    context: '어두운 길을 걸을 때 가장 필요한 것은 작은 불빛입니다. 주님의 말씀이 당신의 오늘을 어떻게 밝히고 있나요?',
    questions: ['지금 당신의 인생에서 가장 "어둡게" 느껴지는 부분은 어디인가요?', '말씀이 "등불"이 된다는 것은 구체적으로 어떤 도움을 의미할까요?', '오늘 당신의 선택 중 하나님의 가이드가 필요한 부분은 무엇인가요?'],
    imageUrl: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ext-2',
    theme: WordTheme.COMFORT,
    keyword: '사랑',
    verse: '사랑 안에 두려움이 없고 온전한 사랑이 두려움을 내쫓나니',
    reference: '요한일서 4:18',
    context: '두려움은 사랑이 없을 때 자라납니다. 당신을 향한 완벽한 사랑을 묵상하며 마음의 평안을 되찾으세요.',
    questions: ['요즘 당신을 가장 두렵게 만드는 생각은 무엇인가요?', '하나님의 "온전한 사랑"이 그 두려움을 어떻게 녹일 수 있을까요?', '누군가를 향해 조건 없는 사랑을 표현할 작은 기회가 오늘 있을까요?'],
    imageUrl: 'https://images.unsplash.com/photo-1518199266791-bd373292e931?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ext-3',
    theme: WordTheme.PATIENCE,
    keyword: '열매',
    verse: '우리가 선을 행하되 낙심하지 말지니 포기하지 아니하면 때가 이르매 거두리라',
    reference: '갈라디아서 6:9',
    context: '씨를 뿌리는 일과 거두는 일 사이에는 반드시 "시간"이 필요합니다. 낙심의 유혹을 이기고 끝까지 견디는 힘을 구하세요.',
    questions: ['오랫동안 노력했지만 결과가 보이지 않아 낙심하고 있는 일은 무엇인가요?', '"때가 이르면 거둔다"는 약속이 당신에게 어떤 인내의 힘을 주나요?', '오늘 포기하지 않고 "한 걸음 더" 내딛기 위해 필요한 마음가짐은 무엇인가요?'],
    imageUrl: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=800&auto=format&fit=crop'
  }
];

export const Icons = {
  Back: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  ),
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  SoundOn: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    </svg>
  ),
  SoundOff: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
    </svg>
  ),
  Download: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  ),
  Heart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
    </svg>
  )
};
