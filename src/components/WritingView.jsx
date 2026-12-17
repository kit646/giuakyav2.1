import React, { useState, useEffect } from 'react'
import { PenLine, FileDown, CheckCircle2, ArrowLeft, RotateCcw, Shuffle, BookOpen } from 'lucide-react'

const STORAGE_KEY = 'a2_writing_test_01_draft'

const FAMILY_PARAGRAPH_TOPICS = [
  {
    name: '1. Your father (Công việc & tính cách)',
    q: 'Write a short paragraph about your father in 50-60 words.',
    info: [
      'What his job is and where he works.',
      'What he looks like and what his personality is like.',
      'What you and he often do together at weekends.',
    ],
    sample:
      'Let me tell you about my father. He works as an engineer at a big company in our city. He is tall, friendly, and always has a warm smile because he loves his family. At weekends, we often play badminton and drink coffee together. If I have any problem, he always helps me.',
    vocab: 'Let me tell you about... | works as an engineer | because he loves his family | If I have any problem, he always helps me.',
  },
  {
    name: '2. Your mother (Thói quen & sở thích)',
    q: "Write about your mother's daily routine and hobbies in 50-60 words.",
    info: [
      'What time she gets up and what she does in the morning.',
      'What her favourite hobby is in her free time.',
      'Why she is the most important person to you.',
    ],
    sample:
      'Let me tell you about my mother. She usually gets up at five thirty to cook a healthy breakfast for us. In her free time, she likes planting flowers because it helps her relax. She is very important to me because she always cares for me. If I feel sad, she always makes me happy.',
    vocab: 'Let me tell you about... | cook a healthy breakfast | because it helps her relax | If I feel sad, she always makes me happy.',
  },
  {
    name: '3. Your older brother (Học tập & ước mơ)',
    q: 'Write about your older brother in 50-60 words.',
    info: [
      'Where he is studying or working now.',
      'What sport or activity he is good at.',
      'What his plan for the future is.',
    ],
    sample:
      'Let me tell you about my older brother, Hung. He is twenty-three years old and works in an office in Ho Chi Minh City. He is very active and good at football because he practises every day. Next year, he wants to open a small shop. If he comes home, we always play together.',
    vocab: 'Let me tell you about... | works in an office | because he practises every day | If he comes home, we always play together.',
  },
  {
    name: '4. Your younger sister (Ngoại hình & việc học)',
    q: 'Write a paragraph describing your younger sister in 50-60 words.',
    info: [
      'How old she is and which school she goes to.',
      'What subjects she likes best at school.',
      'How you usually help her at home.',
    ],
    sample:
      'Let me tell you about my younger sister, Mai. She is twelve years old and studies at a school near our house. She has long hair and a happy smile. At school, she likes English and Art because she loves drawing. If she has difficult homework in the evening, I always help her.',
    vocab: 'Let me tell you about... | studies at a school | because she loves drawing | If she has difficult homework..., I always help her.',
  },
  {
    name: '5. Your grandmother (Cuộc sống khi nghỉ hưu)',
    q: "Write about your grandmother's life now in 50-60 words.",
    info: [
      'Where she lives and who she lives with.',
      'What she enjoys doing every day.',
      'What special memory you have with her.',
    ],
    sample:
      'Let me tell you about my grandmother. She is seventy-two years old and lives with my parents in our hometown. Every morning, she waters her small garden because she enjoys staying active. My favourite memory with her is listening to old stories at night. If I have free time on holidays, I always visit her.',
    vocab: 'Let me tell you about... | stays active | because she enjoys staying active | If I have free time..., I always visit her.',
  },
  {
    name: '6. Your grandfather (Kinh nghiệm & lời khuyên)',
    q: 'Write about your grandfather and what you learn from him in 50-60 words.',
    info: [
      'What his job was in the past.',
      'What he likes doing in his free time today.',
      'What useful advice he often gives you.',
    ],
    sample:
      'Let me tell you about my grandfather. In the past, he worked as a history teacher at a local school for many years. Today, he likes reading newspapers and playing chess with his friends because it is fun. He often tells me to study hard. If I need good advice, I always ask him.',
    vocab: 'Let me tell you about... | worked as a history teacher | because it is fun | If I need good advice, I always ask him.',
  },
  {
    name: '7. Your uncle (Chuyến đi & kỷ niệm)',
    q: 'Write about your uncle and a memorable time with him in 50-60 words.',
    info: [
      'Where he lives and how often you see him.',
      'What kind of person he is.',
      'What memorable trip or activity you did together.',
    ],
    sample:
      'Let me tell you about my uncle. He lives in Da Nang, so I usually meet him twice a year on holidays. He is very funny and kind because he always tells interesting stories. Last summer, we went on a camping trip by the beach. If he visits our house, we always have a great time.',
    vocab: 'Let me tell you about... | twice a year | because he always tells interesting stories | If he visits..., we always have a great time.',
  },
  {
    name: '8. Your cousin (Tình bạn trong gia đình)',
    q: 'Write about a cousin you are close to in 50-60 words.',
    info: [
      'How old he/she is and what he/she is doing now.',
      'What common interests you both share.',
      'Why you enjoy spending time with him/her.',
    ],
    sample:
      'Let me tell you about my cousin, Minh. He is nineteen years old and studies IT at a big university. We are very close because we both like volleyball and video games. When we meet, we can talk for hours without feeling bored. If I feel tired after school, he always plays games with me.',
    vocab: 'Let me tell you about... | because we both like... | When we meet... | If I feel tired..., he always plays games with me.',
  },
  {
    name: '9. Your whole family (Bữa cơm & hoạt động cuối tuần)',
    q: 'Write about how your family spends weekends together in 50-60 words.',
    info: [
      'How many people there are in your family.',
      'What everyone does together on Sunday evenings.',
      'Why family time is meaningful to you.',
    ],
    sample:
      'Let me tell you about my family. There are four people in my family: my parents, my sister, and me. Every Sunday evening, we cook dinner together and watch a funny movie because everyone is free. Family time is very special to me. If we stay together at weekends, we always feel happy.',
    vocab: 'Let me tell you about... | because everyone is free | If we stay together at weekends, we always feel happy.',
  },
  {
    name: '10. A relative living far away (Người thân ở xa)',
    q: 'Write about a relative who lives far from your home in 50-60 words.',
    info: [
      'Who this relative is and where he/she lives.',
      'How your family keeps in touch with him/her.',
      'When you hope to visit him/her next.',
    ],
    sample:
      'Let me tell you about my aunt, Lan. She moved to Australia five years ago and now works at a bakery there. Although she lives far away, we still talk on video calls every weekend because we miss her. She often sends us nice photos. If I save enough money, I will visit her.',
    vocab: 'Let me tell you about... | talk on video calls | because we miss her | If I save enough money, I will visit her.',
  },
]

const EMAIL_TOPICS = [
  {
    name: '1. Your neighbourhood (Đề Test 1 - HahaHihi)',
    q: 'Write an email to your friend, HahaHihi, about the area where you live.',
    info: [
      'Describe your neighbourhood and its location.',
      'Tell her about two places you often visit there.',
      'Invite her to spend the weekend in your town or city.',
    ],
    sample:
      'Hi HahaHihi,\nHow are you? I am writing this email to tell you about the area where I live.\nI live in a quiet neighbourhood near my school because it is safe. Every afternoon, I walk in a big park because it helps me relax. On Sundays, I drink milk tea at a small cafe. Would you like to visit my city this weekend? If you come, we will have fun!\nLet me know soon.\nAll the best,\nTai',
    vocab: 'quiet neighbourhood (khu dân cư yên tĩnh) | because it helps me relax | Would you like to ...? | If you come, we will have fun!',
  },
  {
    name: '2. Family activities & picnic (Đề mẫu - Jack)',
    q: 'Write an informal email to your friend, Jack, about the activities you do with your family.',
    info: [
      'Tell him what you usually do with your family at weekends.',
      'Describe an activity you really enjoy doing with them.',
      'Invite Jack to join your family for a picnic this Sunday.',
    ],
    sample:
      'Hi Jack,\nHow are you? I am writing this email to tell you about my family activities.\nAt weekends, we usually cook dinner and watch movies together because everyone is free. I really enjoy playing badminton with my dad because it makes me healthy. Would you like to join my family for a picnic this Sunday? If you come, we will have a great time!\nLet me know soon.\nAll the best,\nTai',
    vocab: 'cook dinner together | because everyone is free | Would you like to ...? | If you come, we will have a great time!',
  },
  {
    name: '3. Your favourite hobby (Sở thích cá nhân)',
    q: 'Write an email to your friend, Anna, about your favourite hobby.',
    info: [
      'Say what your favourite hobby is and when you do it.',
      'Explain why you like this hobby.',
      'Invite Anna to do this hobby with you next Saturday.',
    ],
    sample:
      'Hi Anna,\nHow are you? I am writing this email to tell you about my favourite hobby.\nMy favourite hobby is playing badminton, and I usually play it every afternoon because I want to stay strong. I also enjoy it because I can meet my friends at the park. Would you like to play badminton with me next Saturday? If you come, we will have a great time!\nLet me know soon.\nAll the best,\nTai',
    vocab: 'favourite hobby | because I want to stay strong | Would you like to ...? | If you come, we will have a great time!',
  },
  {
    name: '4. Your birthday party (Mời tiệc sinh nhật)',
    q: 'Write an email to invite your friend, Minh, to your birthday party.',
    info: [
      'Tell him when and where the party will be.',
      'Describe what food and activities there will be at the party.',
      'Ask him what music or games he likes.',
    ],
    sample:
      'Hi Minh,\nHow are you? I am writing this email to tell you about my birthday party.\nMy party will be at my house at 6 p.m. this Saturday because it is my birthday. We will eat pizza, drink juice, and sing karaoke because everyone loves music. Would you like to tell me what songs or games you like? If you come early, we will have a great time!\nLet me know soon.\nAll the best,\nTai',
    vocab: 'at my house at 6 p.m. | because everyone loves music | Would you like to ...? | If you come early, we will have a great time!',
  },
  {
    name: '5. A school trip (Chuyến đi thực tế của trường)',
    q: 'Write an email to your friend, Sam, about a school trip you went on last week.',
    info: [
      'Where you went and how you travelled there.',
      'What you saw or did during the trip.',
      'Why you enjoyed the trip.',
    ],
    sample:
      'Hi Sam,\nHow are you? I am writing this email to tell you about my school trip last week.\nMy class went to a big museum in the city centre by bus because it is far from school. We saw old photos and learned about history because it was very interesting. Would you like to visit that museum with me next month? If you come, we will have a great time!\nLet me know soon.\nAll the best,\nTai',
    vocab: 'went to ... by bus | because it is far | because it was very interesting | If you come, we will have a great time!',
  },
  {
    name: '6. Your new pet (Thú cưng mới)',
    q: 'Write an email to your friend, Lucy, about a new pet you got.',
    info: [
      'What kind of pet it is and what its name is.',
      'What it looks like and what it likes doing.',
      'Invite Lucy to come to your home to see your pet.',
    ],
    sample:
      'Hi Lucy,\nHow are you? I am writing this email to tell you about my new pet.\nLast week, I got a small white dog named Milo because I love animals. He has big brown eyes and likes running in the garden because he is very active. Would you like to visit my house this Sunday to see him? If you come, we will have a great time!\nLet me know soon.\nAll the best,\nTai',
    vocab: 'a small white dog | because I love animals | Would you like to visit...? | If you come, we will have a great time!',
  },
  {
    name: '7. Weekend plans (Kế hoạch cuối tuần)',
    q: 'Write an email to your friend, Ben, about your plans for this weekend.',
    info: [
      'What you are going to do on Saturday morning.',
      'Who you are going to meet on Sunday.',
      'Invite Ben to join you.',
    ],
    sample:
      'Hi Ben,\nHow are you? I am writing this email to tell you about my plans for this weekend.\nOn Saturday morning, I am going to clean my room and finish my homework because I want to be free later. On Sunday, I will go to the cinema with my cousin because there is a good movie. Would you like to join us this Sunday? If you come, we will have a great time!\nLet me know soon.\nAll the best,\nTai',
    vocab: 'am going to + V | because I want to be free | Would you like to join us? | If you come, we will have a great time!',
  },
  {
    name: '8. Your favourite restaurant (Quán ăn yêu thích)',
    q: 'Write an email to your friend, Emma, about your favourite restaurant.',
    info: [
      'Where the restaurant is and how often you go there.',
      'What food you usually order and why you like it.',
      'Invite Emma to eat there with you.',
    ],
    sample:
      'Hi Emma,\nHow are you? I am writing this email to tell you about my favourite restaurant.\nThere is a nice noodle shop near my house, and I go there every Friday because it is very close. I usually order beef noodles and iced tea because the food is delicious and cheap. Would you like to eat there with me this Friday? If you come, we will have a great time!\nLet me know soon.\nAll the best,\nTai',
    vocab: 'noodle shop near my house | because the food is delicious and cheap | Would you like to eat...? | If you come, we will have a great time!',
  },
  {
    name: '9. Buying something new (Mua đồ mới)',
    q: 'Write an email to your friend, Alex, about something new you bought recently.',
    info: [
      'What you bought and where you bought it.',
      'Why you needed or wanted it.',
      'How you feel about it.',
    ],
    sample:
      'Hi Alex,\nHow are you? I am writing this email to tell you about a new bike I bought yesterday.\nI bought a blue bike at a shop near the market because my school is far from home. I feel very happy with it because riding a bike is fast and good exercise. Would you like to ride bikes together this Saturday? If you come, we will have a great time!\nLet me know soon.\nAll the best,\nTai',
    vocab: 'bought a blue bike | because my school is far | because riding a bike is fast | If you come, we will have a great time!',
  },
  {
    name: '10. Helping with English homework (Giúp bạn học bài)',
    q: 'Write an email to your friend, Linh, who wants to study English with you.',
    info: [
      'When and where you can meet to study.',
      'What you will bring to help her.',
      'Why studying together is a good idea.',
    ],
    sample:
      'Hi Linh,\nHow are you? I am writing this email to tell you about studying English together.\nWe can meet at the school library at 3 p.m. this Thursday because it is very quiet there. I will bring my English notebook and some easy tests because we can practise together. Would you like to meet me at the library this Thursday? If you come, we will have a great time!\nLet me know soon.\nAll the best,\nTai',
    vocab: 'at the school library | because it is very quiet | because we can practise together | If you come, we will have a great time!',
  },
]

function countWords(text) {
  const trimmed = String(text || '').trim()
  if (!trimmed) return 0
  return trimmed.split(/\s+/).filter(Boolean).length
}

function clampIntegerScore(val) {
  const parsed = Number(val)
  if (!Number.isFinite(parsed)) return 0
  const rounded = Math.round(parsed)
  if (rounded < 0) return 0
  if (rounded > 5) return 5
  return rounded
}

function formatExactDecimal(num) {
  return String(Number(num.toFixed(6)))
}

function splitSentences(text) {
  return String(text || '')
    .split(/[.!?\n]+/)
    .map((s) => s.trim())
    .filter(Boolean)
}

function detectGrammarAndVocabularyErrors(text, partNum) {
  const clean = String(text || '').trim()
  const grammarErrors = []
  const vocabularyErrors = []

  if (!clean) {
    grammarErrors.push('No writing provided for grammar check.')
    vocabularyErrors.push('No writing provided for vocabulary check.')
    return { grammarErrors, vocabularyErrors }
  }

  const words = clean.split(/\s+/).filter(Boolean)
  const wc = words.length
  const rawSentences = clean.match(/[^.!?\n]+[.!?\n]?/g) || [clean]
  const sentences = rawSentences.map((s) => s.trim()).filter(Boolean)
  const lower = clean.toLowerCase()

  // --- GRAMMAR CHECKS ---
  if (sentences.length <= 1 && wc > 0) {
    grammarErrors.push(`[Sentence Structure] "${clean}" -> Only one sentence/fragment; separate complete sentences properly.`)
  }

  for (const sent of sentences) {
    const thirdPersonSlip = sent.match(/\b(?:he|she|it)\s+(?:have|go|do|study|work|live|visit|like|want|make|come|eat|drink)\b/i)
    if (thirdPersonSlip) {
      grammarErrors.push(`[Subject-Verb Agreement] "${thirdPersonSlip[0]}" in "${sent}" -> Use third-person singular verb form (has, goes, studies, works, lives, visits, likes).`)
    }

    const pluralSlip = sent.match(/\b(?:i|we|they)\s+(?:was|has|goes|does|studies|works|lives|visits)\b/i)
    if (pluralSlip) {
      grammarErrors.push(`[Subject-Verb Agreement] "${pluralSlip[0]}" in "${sent}" -> Verb form does not match subject.`)
    }

    const pluralNounSlip = sent.match(/\b(?:two|three|four|five|many|several|some|few)\s+([a-z]+)\b/gi)
    if (pluralNounSlip) {
      for (const matchStr of pluralNounSlip) {
        const parts = matchStr.trim().split(/\s+/)
        const noun = (parts[1] || '').toLowerCase().replace(/[^a-z]/g, '')
        if (
          noun &&
          noun.length > 2 &&
          !noun.endsWith('s') &&
          !['people', 'children', 'men', 'women', 'places', 'years'].includes(noun)
        ) {
          grammarErrors.push(`[Plural Noun] "${matchStr}" in "${sent}" -> Use plural noun form after a plural determiner/number.`)
        }
      }
    }

    if (partNum === 1 && /\baunt\b/i.test(sent) && !/\b(was|were|studied|worked|graduated|lived|went|had|became|born)\b/i.test(sent)) {
      grammarErrors.push(`[Past Tense] "${sent}" -> Missing past-tense verb for a life story event.`)
    }

    if (/\b(?:want to|like to|plan to|decide to|hope to)\s+([a-z]+(?:ed|ing|s))\b/i.test(sent)) {
      const infHit = sent.match(/\b(?:want to|like to|plan to|decide to|hope to)\s+([a-z]+(?:ed|ing|s))\b/i)
      grammarErrors.push(`[Verb After 'to'] "${infHit[0]}" in "${sent}" -> Use base verb (V1) after "to".`)
    }

    const lowercaseI = sent.match(/(?:^|\s)i(?=\s|[.,!?']|$)/)
    if (lowercaseI) {
      grammarErrors.push(`[Capitalization] "i" in "${sent}" -> Capitalize pronoun "I".`)
    }

    if (!/[.!?]$/.test(sent) && sent.length > 6) {
      grammarErrors.push(`[Punctuation] "${sent}" -> Missing end punctuation (. ! ?).`)
    }
  }

  if (grammarErrors.length === 0) {
    grammarErrors.push('No clear A1+ grammar errors detected in the submitted lines.')
  }

  // --- VOCABULARY CHECKS ---
  if (wc < 10) {
    vocabularyErrors.push(`[Limited Range - ${wc} words] "${clean}" -> Very few words used to express ideas.`)
  }

  const freq = Object.create(null)
  const stopWords = new Set(['the', 'and', 'a', 'an', 'to', 'in', 'on', 'at', 'of', 'for', 'is', 'was', 'she', 'he', 'it', 'i', 'my', 'her', 'his', 'you', 'your', 'with'])
  for (const w of words) {
    const norm = w.toLowerCase().replace(/[^a-z']/g, '')
    if (!norm || norm.length <= 2 || stopWords.has(norm)) continue
    freq[norm] = (freq[norm] || 0) + 1
  }
  const repeated = Object.entries(freq)
    .filter(([, count]) => count >= 2)
    .map(([word, count]) => `"${word}" (${count}x)`)
  if (repeated.length > 0) {
    vocabularyErrors.push(`[Repetition] ${repeated.join(', ')} -> Repeated words; vary vocabulary where possible.`)
  }

  const awkwardPhrases = [
    { regex: /\bvery much like\b/i, note: 'Prefer "like ... very much" or "really like" in natural English.' },
    { regex: /\bdo a mistake\b/i, note: 'Use collocation "make a mistake".' },
    { regex: /\bmore better\b/i, note: 'Use "better" instead of "more better".' },
    { regex: /\bmore good\b/i, note: 'Use "better" instead of "more good".' },
    { regex: /\blisten music\b/i, note: 'Include preposition: "listen to music".' },
    { regex: /\bgo to home\b/i, note: 'Use "go home" without "to".' },
    { regex: /\bmarried with\b/i, note: 'Use "married to" instead of "married with".' },
  ]
  for (const item of awkwardPhrases) {
    const match = clean.match(item.regex)
    if (match) {
      vocabularyErrors.push(`[Word Choice / Collocation] "${match[0]}" -> ${item.note}`)
    }
  }

  if (partNum === 1 && !/\b(aunt|niece|nephew|born|university|college|school|studied|job|work|career)\b/i.test(lower)) {
    vocabularyErrors.push(`[Topic Vocabulary] "${clean}" -> Missing key life-story / study / work vocabulary.`)
  }
  if (partNum === 2 && !/\b(neighbourhood|neighborhood|area|live|street|park|cafe|market|weekend|visit|invite)\b/i.test(lower)) {
    vocabularyErrors.push(`[Topic Vocabulary] "${clean}" -> Missing key neighbourhood / places / weekend invitation vocabulary.`)
  }

  if (vocabularyErrors.length === 0) {
    vocabularyErrors.push('No clear A1+ vocabulary or word-choice errors detected in the submitted lines.')
  }

  return { grammarErrors, vocabularyErrors }
}

function applyStrictA1PlusCap(text, raw, partNum) {
  const clean = String(text || '').trim()
  if (!clean) {
    return { content: 0, organization: 0, grammar: 0, vocabulary: 0, total: 0 }
  }

  let c = clampIntegerScore(raw.content)
  let o = clampIntegerScore(raw.organization)
  let g = clampIntegerScore(raw.grammar)
  let v = clampIntegerScore(raw.vocabulary)

  const words = clean.split(/\s+/).filter(Boolean)
  const wc = words.length
  const sentences = splitSentences(clean)
  const lower = clean.toLowerCase()

  let itemsCovered = 0
  if (partNum === 1) {
    if (/\b(born|birth|19\d\d|20\d\d|year)\b/i.test(lower)) itemsCovered++
    if (/\b(study|studied|university|college|school|major|subject)\b/i.test(lower)) itemsCovered++
    if (/\b(after|finished|graduated|worked|work|job|became|company|hospital|teacher)\b/i.test(lower)) itemsCovered++
  } else {
    if (/\b(neighbourhood|neighborhood|area|live|near|next to|street|quiet|busy|peaceful|crowded)\b/i.test(lower)) itemsCovered++
    const placeHits = lower.match(/\b(park|cafe|café|coffee shop|market|supermarket|mall|library|museum|cinema|restaurant|beach|lake|temple|pagoda|stadium)\b/g) || []
    if (new Set(placeHits).size >= 2 || /\b(two places|2 places)\b/i.test(lower)) itemsCovered++
    if (/\b(weekend|invite|come|visit|join|spend|saturday|sunday|town|city)\b/i.test(lower)) itemsCovered++
  }

  if (wc <= 6 || (sentences.length <= 1 && wc < 10)) {
    c = Math.min(c, 1)
    o = Math.min(o, 1)
    g = Math.min(g, 1)
    v = Math.min(v, 1)
  } else if (wc < 12 || sentences.length === 1) {
    c = Math.min(c, 1)
    o = Math.min(o, 1)
    g = Math.min(g, 2)
    v = Math.min(v, 1)
  }

  if (itemsCovered === 0 && wc < 15) {
    c = Math.min(c, 1)
  } else if (itemsCovered === 1) {
    c = Math.min(c, 2)
  } else if (itemsCovered === 2) {
    c = Math.min(c, 4)
  }

  if (sentences.length < 2) {
    o = Math.min(o, 1)
  } else if (sentences.length === 2 && !/\b(and|but|because|so)\b/i.test(lower)) {
    o = Math.min(o, 3)
  }

  return {
    content: c,
    organization: o,
    grammar: g,
    vocabulary: v,
    total: (c + o + g + v) / 4,
  }
}

function evaluateStrictlyFallback(text, partNum) {
  const clean = String(text || '').trim()
  const { grammarErrors, vocabularyErrors } = detectGrammarAndVocabularyErrors(clean, partNum)

  if (!clean) {
    return {
      scores: { content: 0, organization: 0, grammar: 0, vocabulary: 0, total: 0 },
      grammarErrors,
      vocabularyErrors,
    }
  }

  const words = clean.split(/\s+/).filter(Boolean)
  const wc = words.length
  const sentences = splitSentences(clean)
  const lower = clean.toLowerCase()

  let itemsCovered = 0
  if (partNum === 1) {
    if (/\b(born|birth|19\d\d|20\d\d|year)\b/i.test(lower)) itemsCovered++
    if (/\b(study|studied|university|college|school|major|subject)\b/i.test(lower)) itemsCovered++
    if (/\b(after|finished|graduated|worked|work|job|became|company|hospital|teacher)\b/i.test(lower)) itemsCovered++
  } else {
    if (/\b(neighbourhood|neighborhood|area|live|near|next to|street|quiet|busy|peaceful|crowded)\b/i.test(lower)) itemsCovered++
    const placeHits = lower.match(/\b(park|cafe|café|coffee shop|market|supermarket|mall|library|museum|cinema|restaurant|beach|lake|temple|pagoda|stadium)\b/g) || []
    if (new Set(placeHits).size >= 2 || /\b(two places|2 places)\b/i.test(lower)) itemsCovered++
    if (/\b(weekend|invite|come|visit|join|spend|saturday|sunday|town|city)\b/i.test(lower)) itemsCovered++
  }

  if (wc < 12 || sentences.length <= 1) {
    const base = wc <= 4 ? 0 : 1
    const strictShort = applyStrictA1PlusCap(
      clean,
      { content: base, organization: base, grammar: base, vocabulary: base },
      partNum
    )
    return { scores: strictShort, grammarErrors, vocabularyErrors }
  }

  let content = 2
  if (itemsCovered >= 3 && wc >= 35) content = 5
  else if (itemsCovered >= 3 && wc >= 20) content = 4
  else if (itemsCovered >= 2 && wc >= 15) content = 3
  else if (itemsCovered >= 1) content = 2
  else content = 1

  const linkers = lower.match(/\b(and|but|because|so|then|after|when|also)\b/g) || []
  let organization = 2
  if (sentences.length >= 3 && linkers.length >= 2 && wc >= 25) organization = 5
  else if (sentences.length >= 2 && linkers.length >= 1 && wc >= 16) organization = 4
  else if (sentences.length >= 2 && wc >= 12) organization = 3
  else organization = 1

  const hasAgreementSlip =
    /\b(he|she|it)\s+(have|go|do|study|work|live|visit|like)\b/i.test(lower) ||
    /\b(i|we|they)\s+(was|has|goes|does|studies|works|lives)\b/i.test(lower)
  const hasBasicVerb = /\b(is|are|was|were|am|has|have|had|do|does|did|go|went|study|studied|work|worked|live|lived|visit|visited|like|liked|invite|invited)\b/i.test(lower)

  let grammar = 2
  if (!hasBasicVerb) grammar = 1
  else if (!hasAgreementSlip && wc >= 25 && sentences.length >= 2) grammar = 4
  else if (!hasAgreementSlip && wc >= 15) grammar = 3
  else grammar = 2

  const uniqueWords = new Set(
    words.map((w) => w.toLowerCase().replace(/[^a-z0-9']/g, '')).filter(Boolean)
  )
  const ratio = uniqueWords.size / Math.max(1, wc)
  let vocabulary = 2
  if (wc >= 25 && ratio >= 0.65 && !hasAgreementSlip) vocabulary = 4
  else if (wc >= 15 && ratio >= 0.55) vocabulary = 3
  else if (wc >= 12) vocabulary = 2
  else vocabulary = 1

  const finalScores = applyStrictA1PlusCap(
    clean,
    { content, organization, grammar, vocabulary },
    partNum
  )

  return { scores: finalScores, grammarErrors, vocabularyErrors }
}

function escapePdfLiteral(str) {
  return String(str || '')
    .replace(/[^\x20-\x7E]/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
}

function wrapLinesForPdf(lines, maxLen) {
  const out = []
  for (const line of lines) {
    if (!line) {
      out.push('')
      continue
    }
    const words = String(line).split(/\s+/)
    let cur = ''
    for (const w of words) {
      const next = cur ? `${cur} ${w}` : w
      if (next.length <= maxLen) {
        cur = next
      } else {
        if (cur) out.push(cur)
        cur = w
      }
    }
    if (cur) out.push(cur)
  }
  return out
}

function buildGradingReportPdf(report) {
  const p1 = report.part1.scores
  const p2 = report.part2.scores
  const overall = formatExactDecimal(report.overallTotal)
  const studentLabel = report.studentName ? report.studentName : 'Student'

  const p1Grammar = report.part1.grammarErrors?.length > 0
    ? report.part1.grammarErrors
    : detectGrammarAndVocabularyErrors(report.part1Text, 1).grammarErrors
  const p1Vocab = report.part1.vocabularyErrors?.length > 0
    ? report.part1.vocabularyErrors
    : detectGrammarAndVocabularyErrors(report.part1Text, 1).vocabularyErrors

  const p2Grammar = report.part2.grammarErrors?.length > 0
    ? report.part2.grammarErrors
    : detectGrammarAndVocabularyErrors(report.part2Text, 2).grammarErrors
  const p2Vocab = report.part2.vocabularyErrors?.length > 0
    ? report.part2.vocabularyErrors
    : detectGrammarAndVocabularyErrors(report.part2Text, 2).vocabularyErrors

  const rawLines = [
    '========================================================================',
    '         WRITING TEST 01 - GRAMMAR & VOCABULARY ERROR REPORT',
    '========================================================================',
    `  Student: ${studentLabel}`,
    `  Overall Score: ${overall} / 10`,
    '------------------------------------------------------------------------',
    '',
    '  [ PART 1 ]  SCORE TABLE',
    '  +-------------+--------------+-----------+------------+----------+',
    '  | Content     | Organization | Grammar   | Vocabulary | Total    |',
    '  +-------------+--------------+-----------+------------+----------+',
    `  | ${String(p1.content + '/5').padEnd(11)} | ${String(p1.organization + '/5').padEnd(12)} | ${String(p1.grammar + '/5').padEnd(9)} | ${String(p1.vocabulary + '/5').padEnd(10)} | ${String(formatExactDecimal(p1.total) + '/5').padEnd(8)} |`,
    '  +-------------+--------------+-----------+------------+----------+',
    '  Part 1 - Grammar Errors:',
    ...p1Grammar.map((err) => `    * ${err}`),
    '  Part 1 - Vocabulary Errors:',
    ...p1Vocab.map((err) => `    * ${err}`),
    '',
    '------------------------------------------------------------------------',
    '',
    '  [ PART 2 ]  SCORE TABLE',
    '  +-------------+--------------+-----------+------------+----------+',
    '  | Content     | Organization | Grammar   | Vocabulary | Total    |',
    '  +-------------+--------------+-----------+------------+----------+',
    `  | ${String(p2.content + '/5').padEnd(11)} | ${String(p2.organization + '/5').padEnd(12)} | ${String(p2.grammar + '/5').padEnd(9)} | ${String(p2.vocabulary + '/5').padEnd(10)} | ${String(formatExactDecimal(p2.total) + '/5').padEnd(8)} |`,
    '  +-------------+--------------+-----------+------------+----------+',
    '  Part 2 - Grammar Errors:',
    ...p2Grammar.map((err) => `    * ${err}`),
    '  Part 2 - Vocabulary Errors:',
    ...p2Vocab.map((err) => `    * ${err}`),
    '',
    '========================================================================',
  ]

  const wrapped = wrapLinesForPdf(rawLines, 78)
  const linesPerPage = 48
  const pagesLines = []
  for (let i = 0; i < wrapped.length; i += linesPerPage) {
    pagesLines.push(wrapped.slice(i, i + linesPerPage))
  }
  if (pagesLines.length === 0) pagesLines.push(['WRITING TEST 01 REPORT'])

  const encoder = new TextEncoder()
  const objects = []
  const pageIds = []
  let nextObjId = 4
  const pageSpecs = []

  pagesLines.forEach((pLines, pageIdx) => {
    const contentId = nextObjId++
    const pageId = nextObjId++
    pageIds.push(pageId)

    const streamOps = [
      '0.85 0.02 0.05 rg',
      '40 792 532 24 re',
      'f',
      '1 1 1 rg',
      'BT',
      '/F2 10 Tf',
      '48 800 Td',
      '(WRITING TEST 01 - GRADING & ERROR REPORT) Tj',
      'ET',
      '0.1 0.1 0.12 rg',
      'BT',
      '/F1 9.2 Tf',
      '13.5 TL',
      '42 770 Td',
    ]

    pLines.forEach((line, idx) => {
      if (idx > 0) streamOps.push('T*')
      streamOps.push(`(${escapePdfLiteral(line)}) Tj`)
    })

    streamOps.push(
      'ET',
      '0.45 0.45 0.48 rg',
      'BT',
      '/F1 8.5 Tf',
      `42 36 Td (Page ${pageIdx + 1} of ${pagesLines.length}  |  A1+ Assessment Report) Tj`,
      'ET'
    )

    const streamText = streamOps.join('\n')
    const byteLen = encoder.encode(streamText).length

    pageSpecs.push({ pageId, contentId, streamText, byteLen })
  })

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>\nendobj\n`)
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>\nendobj\n')
  objects.push(`${nextObjId} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`)
  const boldFontId = nextObjId++

  for (const spec of pageSpecs) {
    objects.push(
      `${spec.contentId} 0 obj\n<< /Length ${spec.byteLen} >>\nstream\n${spec.streamText}\nendstream\nendobj\n`
    )
    objects.push(
      `${spec.pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 3 0 R /F2 ${boldFontId} 0 R >> >> /Contents ${spec.contentId} 0 R >>\nendobj\n`
    )
  }

  let pdfStr = '%PDF-1.4\n'
  const offsets = [0]
  for (const obj of objects) {
    offsets.push(encoder.encode(pdfStr).length)
    pdfStr += obj
  }

  const xrefStart = encoder.encode(pdfStr).length
  pdfStr += `xref\n0 ${objects.length + 1}\n`
  pdfStr += '0000000000 65535 f \n'
  for (let i = 1; i <= objects.length; i++) {
    pdfStr += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
  }
  pdfStr += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`

  return encoder.encode(pdfStr)
}

export default function WritingView({ onNavigateHome, isMobileMode = false }) {
  const initialSaved = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })()

  const [activeTab, setActiveTab] = useState(() =>
    ['test01', 'family', 'email'].includes(initialSaved.activeTab) ? initialSaved.activeTab : 'test01'
  ) // 'test01' | 'family' | 'email'
  const [studentName, setStudentName] = useState(() => initialSaved.studentName || '')
  const [part1Text, setPart1Text] = useState(() => initialSaved.part1Text || '')
  const [part2Text, setPart2Text] = useState(() => initialSaved.part2Text || '')
  const [statusMessage, setStatusMessage] = useState('')
  const [assessmentReport, setAssessmentReport] = useState(null)

  const [familyTopicIdx, setFamilyTopicIdx] = useState(() =>
    Number.isInteger(initialSaved.familyTopicIdx) ? initialSaved.familyTopicIdx : 0
  )
  const [familyText, setFamilyText] = useState(() => initialSaved.familyText || '')
  const [showFamilySample, setShowFamilySample] = useState(false)

  const [emailTopicIdx, setEmailTopicIdx] = useState(() =>
    Number.isInteger(initialSaved.emailTopicIdx) ? initialSaved.emailTopicIdx : 0
  )
  const [emailText, setEmailText] = useState(() => initialSaved.emailText || '')
  const [showEmailSample, setShowEmailSample] = useState(false)

  // Persist draft and active writing tab/topic automatically
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          activeTab,
          studentName,
          part1Text,
          part2Text,
          familyTopicIdx,
          familyText,
          emailTopicIdx,
          emailText,
        })
      )
    } catch (_) {}
  }, [activeTab, studentName, part1Text, part2Text, familyTopicIdx, familyText, emailTopicIdx, emailText])

  const w1 = countWords(part1Text)
  const w2 = countWords(part2Text)

  const handleSubmitWriting = () => {
    setStatusMessage('')
    const p1Result = evaluateStrictlyFallback(part1Text, 1)
    const p2Result = evaluateStrictlyFallback(part2Text, 2)
    const overallTotal = p1Result.scores.total + p2Result.scores.total

    setAssessmentReport({
      studentName: studentName.trim(),
      part1Text,
      part2Text,
      part1: p1Result,
      part2: p2Result,
      overallTotal,
    })
  }

  const handleReset = () => {
    setPart1Text('')
    setPart2Text('')
    setAssessmentReport(null)
    setStatusMessage('')
  }

  const handleDownloadPdf = () => {
    if (!assessmentReport) return
    try {
      const pdfBytes = buildGradingReportPdf(assessmentReport)
      const blob = new Blob([pdfBytes], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'WRITING-TEST-01-Report.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1500)
    } catch (_err) {
      setStatusMessage('Unable to generate PDF report.')
    }
  }

  return (
    <div className={isMobileMode ? 'w-full px-3 py-4 space-y-5 pb-24' : 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-20'}>
      {/* Header Banner */}
      <div className="rounded-2xl border border-[#FFCCCC] bg-[#FFF5F5] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#FF0000] text-white flex items-center justify-center shadow-sm shrink-0">
            <PenLine className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#FF0000]">
              English Writing Practice - WRITING TEST 01
            </h1>
            <p className="text-xs sm:text-sm text-[#E60000] font-semibold">
              Luyện viết chuẩn A1+ • Chấm điểm 4 tiêu chí & Xuất báo cáo PDF
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {(part1Text || part2Text || assessmentReport) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#FFCCCC] bg-white hover:bg-[#FFE6E6] text-[#DC2626] text-xs font-bold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại</span>
            </button>
          )}
          {onNavigateHome && (
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Trang chủ</span>
            </button>
          )}
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('test01')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'test01'
              ? 'bg-[#FF0000] text-white shadow-sm'
              : 'text-slate-700 hover:bg-white'
          }`}
        >
          Writing Test 01 (Part 1 &amp; Part 2)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('family')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'family'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-700 hover:bg-white'
          }`}
        >
          Luyện Đoạn Văn: Family Members (10 đề)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('email')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'email'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-700 hover:bg-white'
          }`}
        >
          Luyện Viết Email (Part 2 • 10 đề)
        </button>
      </div>

      {activeTab === 'email' && (() => {
        const topic = EMAIL_TOPICS[emailTopicIdx] || EMAIL_TOPICS[0]
        const emailWords = countWords(emailText)
        const isGoodLen = emailWords >= 35
        return (
          <section className="rounded-2xl border border-brand-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-brand-100 pb-3">
              <h2 className="text-lg font-extrabold text-brand-700">PART 2 • INFORMAL EMAIL PRACTICE (A2.1)</h2>
              <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
                5 points
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <label htmlFor="emailTopicSelect" className="text-xs sm:text-sm font-bold text-slate-700">
                Chọn đề Email:
              </label>
              <select
                id="emailTopicSelect"
                value={emailTopicIdx}
                onChange={(e) => {
                  setEmailTopicIdx(parseInt(e.target.value, 10) || 0)
                  setShowEmailSample(false)
                }}
                className="flex-1 min-w-[220px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer"
              >
                {EMAIL_TOPICS.map((item, idx) => (
                  <option key={item.name} value={idx}>
                    {item.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  let nxt = emailTopicIdx
                  while (nxt === emailTopicIdx && EMAIL_TOPICS.length > 1) {
                    nxt = Math.floor(Math.random() * EMAIL_TOPICS.length)
                  }
                  setEmailTopicIdx(nxt)
                  setShowEmailSample(false)
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Đổi đề ngẫu nhiên</span>
              </button>
              <button
                type="button"
                onClick={() => setShowEmailSample((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{showEmailSample ? 'Ẩn bài mẫu' : 'Xem bài mẫu & gợi ý'}</span>
              </button>
              <button
                type="button"
                onClick={() => setEmailText('')}
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Xóa bài
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-brand-50/70 border border-brand-200 text-xs sm:text-sm text-brand-900 font-medium">
              <strong>Khung chuẩn 3 phần:</strong> (1) Mở thư (<i>Hi ..., How are you? I am writing this email to tell you about...</i>) → (2) Thân thư (đủ 3 ý, dùng <i>because / if</i>) → (3) Kết thư (<i>Let me know soon. All the best, Tai</i>).
            </div>

            <div className="space-y-1.5 text-sm sm:text-base text-slate-900">
              <p className="font-bold">{topic.q}</p>
              <p className="text-slate-600">In your email:</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-800">
                {topic.info.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>

            <div>
              <textarea
                rows={8}
                value={emailText}
                onChange={(e) => setEmailText(e.target.value)}
                placeholder={'Hi ...,\nHow are you? I am writing this email to tell you about...\n\n...\n\nLet me know soon.\nAll the best,\nTai'}
                className={`w-full rounded-xl border p-3.5 leading-relaxed text-slate-900 placeholder-slate-400 transition focus:outline-none text-sm sm:text-base ${
                  isGoodLen
                    ? 'border-emerald-500 bg-emerald-50/30 ring-2 ring-emerald-500/20'
                    : 'border-brand-300 bg-brand-50/20 focus:border-brand-500 focus:bg-white'
                }`}
              />
              <div className="mt-2 flex items-center justify-between text-xs sm:text-sm font-bold">
                <span className={isGoodLen ? 'text-emerald-600' : 'text-slate-500'}>
                  {isGoodLen
                    ? 'Độ dài tốt (nên viết khoảng 50–85 từ đủ 3 phần Opening / Body / Closing).'
                    : `Khuyên viết tối thiểu 35+ từ (còn ${35 - emailWords} từ nữa).`}
                </span>
                <span className={isGoodLen ? 'text-emerald-600' : 'text-brand-700'}>
                  {emailWords} {emailWords === 1 ? 'word' : 'words'}
                </span>
              </div>
            </div>

            {showEmailSample && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2.5 text-sm text-emerald-950">
                <div className="font-bold">
                  Bài mẫu tham khảo ({countWords(topic.sample)} words):
                </div>
                <p className="leading-relaxed whitespace-pre-line">{topic.sample}</p>
                <div className="p-2.5 rounded-lg bg-white border border-dashed border-emerald-300 text-xs sm:text-sm text-slate-700">
                  <strong>Cụm từ gợi ý:</strong> {topic.vocab}
                </div>
              </div>
            )}
          </section>
        )
      })()}

      {activeTab === 'family' && (() => {
        const topic = FAMILY_PARAGRAPH_TOPICS[familyTopicIdx] || FAMILY_PARAGRAPH_TOPICS[0]
        const famWords = countWords(familyText)
        const isInRange = famWords >= 50 && famWords <= 60
        return (
          <section className="rounded-2xl border border-emerald-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
              <h2 className="text-lg font-extrabold text-emerald-700">PART 1 • FAMILY MEMBERS (50–60 WORDS)</h2>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                5 points
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <label htmlFor="familyTopicSelect" className="text-xs sm:text-sm font-bold text-slate-700">
                Chọn đề gia đình:
              </label>
              <select
                id="familyTopicSelect"
                value={familyTopicIdx}
                onChange={(e) => {
                  setFamilyTopicIdx(parseInt(e.target.value, 10) || 0)
                  setShowFamilySample(false)
                }}
                className="flex-1 min-w-[220px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer"
              >
                {FAMILY_PARAGRAPH_TOPICS.map((item, idx) => (
                  <option key={item.name} value={idx}>
                    {item.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  let nxt = familyTopicIdx
                  while (nxt === familyTopicIdx && FAMILY_PARAGRAPH_TOPICS.length > 1) {
                    nxt = Math.floor(Math.random() * FAMILY_PARAGRAPH_TOPICS.length)
                  }
                  setFamilyTopicIdx(nxt)
                  setShowFamilySample(false)
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Đổi đề ngẫu nhiên</span>
              </button>
              <button
                type="button"
                onClick={() => setShowFamilySample((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{showFamilySample ? 'Ẩn bài mẫu' : 'Xem bài mẫu & gợi ý'}</span>
              </button>
              <button
                type="button"
                onClick={() => setFamilyText('')}
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Xóa bài
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm text-emerald-950 font-medium">
              <strong>Khung mẫu đa năng (Part 1):</strong> <i>Let me tell you about ...</i> → Ý 1 &amp; 2 (dùng <i>because / so / when</i>) → Ý 3 → Câu kết (<i>If ..., he/she always ...</i>).
            </div>

            <div className="space-y-1.5 text-sm sm:text-base text-slate-900">
              <p className="font-bold">{topic.q}</p>
              <p className="text-slate-600">Include the following information:</p>
              <ol className="list-decimal pl-5 space-y-1 text-slate-800">
                {topic.info.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ol>
            </div>

            <div>
              <textarea
                rows={6}
                value={familyText}
                onChange={(e) => setFamilyText(e.target.value)}
                placeholder="Type your paragraph here (50-60 words)..."
                className={`w-full rounded-xl border p-3.5 leading-relaxed text-slate-900 placeholder-slate-400 transition focus:outline-none text-sm sm:text-base ${
                  isInRange
                    ? 'border-emerald-500 bg-emerald-50/30 ring-2 ring-emerald-500/20'
                    : 'border-rose-300 bg-rose-50/30 focus:border-rose-500 focus:bg-white'
                }`}
              />
              <div className="mt-2 flex items-center justify-between text-xs sm:text-sm font-bold">
                <span className={isInRange ? 'text-emerald-600' : 'text-rose-600'}>
                  {isInRange
                    ? 'Đạt chuẩn độ dài 50–60 words!'
                    : famWords < 50
                      ? `Còn thiếu ${50 - famWords} từ (cần 50–60 words)`
                      : `Đang thừa ${famWords - 60} từ (giới hạn 60 words)`}
                </span>
                <span className={isInRange ? 'text-emerald-600' : 'text-rose-600'}>
                  {famWords} {famWords === 1 ? 'word' : 'words'}
                </span>
              </div>
            </div>

            {showFamilySample && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2.5 text-sm text-emerald-950">
                <div className="font-bold">
                  Bài mẫu tham khảo ({countWords(topic.sample)} words):
                </div>
                <p className="leading-relaxed">{topic.sample}</p>
                <div className="p-2.5 rounded-lg bg-white border border-dashed border-emerald-300 text-xs sm:text-sm text-slate-700">
                  <strong>Cụm từ gợi ý:</strong> {topic.vocab}
                </div>
              </div>
            )}
          </section>
        )
      })()}

      {activeTab === 'test01' && (
      <>
      {/* Student name input */}
      <section className="rounded-2xl border border-[#FFCCCC] bg-white p-5 shadow-sm sm:p-6">
        <label htmlFor="studentNameInput" className="block text-sm font-bold text-[#E60000]">
          Student's name
        </label>
        <input
          type="text"
          id="studentNameInput"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="Enter student's name"
          className="mt-2 w-full rounded-xl border border-[#FFCCCC] bg-[#FFF5F5]/50 px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-[#FF0000] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF0000]/20 text-sm sm:text-base"
        />
      </section>

      {/* PART 1 */}
      <section className="rounded-2xl border border-[#FFCCCC] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between border-b border-[#FFCCCC] pb-3">
          <h2 className="text-lg font-extrabold text-[#FF0000]">PART 1</h2>
          <span className="rounded-full border border-[#FFCCCC] bg-[#FFF5F5] px-3 py-1 text-xs font-bold text-[#E60000]">
            5 points
          </span>
        </div>

        <div className="mt-4 space-y-1.5 text-sm leading-relaxed text-slate-900 sm:text-base">
          <p className="font-semibold">Write a life story about your aunt in 50–60 words.</p>
          <p>Include the following information:</p>
          <p>1. When and where she was born.</p>
          <p>2. Where and what she studied.</p>
          <p>3. What she did after finishing her studies.</p>
        </div>

        <div className="mt-4">
          <textarea
            id="part1Input"
            rows={6}
            value={part1Text}
            onChange={(e) => setPart1Text(e.target.value)}
            placeholder="Write your response for Part 1..."
            className="w-full rounded-xl border border-[#FFCCCC] bg-[#FFF5F5]/50 p-3.5 leading-relaxed text-slate-900 placeholder-slate-400 transition focus:border-[#FF0000] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF0000]/20 text-sm sm:text-base"
          />
        </div>

        <div className="mt-2.5 flex items-center justify-end">
          <span className="text-xs font-bold text-[#E60000] sm:text-sm">
            {w1} {w1 === 1 ? 'word' : 'words'}
          </span>
        </div>
      </section>

      {/* PART 2 */}
      <section className="rounded-2xl border border-[#FFCCCC] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between border-b border-[#FFCCCC] pb-3">
          <h2 className="text-lg font-extrabold text-[#FF0000]">PART 2</h2>
          <span className="rounded-full border border-[#FFCCCC] bg-[#FFF5F5] px-3 py-1 text-xs font-bold text-[#E60000]">
            5 points
          </span>
        </div>

        <div className="mt-4 space-y-1.5 text-sm leading-relaxed text-slate-900 sm:text-base">
          <p className="font-semibold">Write an email to your friend, HahaHihi, about the area where you live.</p>
          <p>In your email:</p>
          <p>- Describe your neighbourhood and its location.</p>
          <p>- Tell her about two places you often visit there.</p>
          <p>- Invite her to spend the weekend in your town or city.</p>
        </div>

        <div className="mt-4">
          <textarea
            id="part2Input"
            rows={6}
            value={part2Text}
            onChange={(e) => setPart2Text(e.target.value)}
            placeholder="Write your response for Part 2..."
            className="w-full rounded-xl border border-[#FFCCCC] bg-[#FFF5F5]/50 p-3.5 leading-relaxed text-slate-900 placeholder-slate-400 transition focus:border-[#FF0000] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF0000]/20 text-sm sm:text-base"
          />
        </div>

        <div className="mt-2.5 flex items-center justify-end">
          <span className="text-xs font-bold text-[#E60000] sm:text-sm">
            {w2} {w2 === 1 ? 'word' : 'words'}
          </span>
        </div>
      </section>

      {/* Submit button */}
      <div className="flex flex-col items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={handleSubmitWriting}
          className="min-h-[48px] w-full sm:w-auto rounded-2xl bg-[#FF0000] hover:bg-[#E60000] px-8 py-3.5 font-extrabold text-white shadow-md transition active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-[#FF0000]/30 cursor-pointer flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>Submit your writing</span>
        </button>
        {statusMessage && (
          <div role="status" aria-live="polite" className="text-center text-xs font-semibold text-[#DC2626] sm:text-sm">
            {statusMessage}
          </div>
        )}
      </div>

      {/* Results section */}
      {assessmentReport && (
        <section className="rounded-2xl border-2 border-[#FF0000] bg-[#FFF5F5] p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FFCCCC] pb-3">
            <h2 className="text-lg font-extrabold text-[#E60000]">RESULTS</h2>
            {assessmentReport.studentName && (
              <div className="text-xs font-bold text-[#E60000] sm:text-sm">
                Student: {assessmentReport.studentName}
              </div>
            )}
          </div>

          {/* Part 1 Horizontal Table */}
          <div className="mt-5">
            <div className="mb-2 text-xs font-bold uppercase tracking-wide text-[#E60000]">Part 1</div>
            <div className="overflow-x-auto rounded-xl border border-[#FFCCCC] bg-white">
              <table className="w-full border-collapse table-fixed min-w-[320px] text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#FF0000] text-white">
                    <th scope="col" className="border border-[#FFCCCC] py-2.5 px-1 text-center">Content</th>
                    <th scope="col" className="border border-[#FFCCCC] py-2.5 px-1 text-center">Organization</th>
                    <th scope="col" className="border border-[#FFCCCC] py-2.5 px-1 text-center">Grammar</th>
                    <th scope="col" className="border border-[#FFCCCC] py-2.5 px-1 text-center">Vocabulary</th>
                    <th scope="col" className="border border-[#FFCCCC] py-2.5 px-1 text-center">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-[#FFCCCC] py-2.5 px-1 text-center font-semibold">{assessmentReport.part1.scores.content}/5</td>
                    <td className="border border-[#FFCCCC] py-2.5 px-1 text-center font-semibold">{assessmentReport.part1.scores.organization}/5</td>
                    <td className="border border-[#FFCCCC] py-2.5 px-1 text-center font-semibold">{assessmentReport.part1.scores.grammar}/5</td>
                    <td className="border border-[#FFCCCC] py-2.5 px-1 text-center font-semibold">{assessmentReport.part1.scores.vocabulary}/5</td>
                    <td className="border border-[#FFCCCC] py-2.5 px-1 text-center font-extrabold text-[#FF0000]">{formatExactDecimal(assessmentReport.part1.scores.total)}/5</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Part 2 Horizontal Table */}
          <div className="mt-5">
            <div className="mb-2 text-xs font-bold uppercase tracking-wide text-[#E60000]">Part 2</div>
            <div className="overflow-x-auto rounded-xl border border-[#FFCCCC] bg-white">
              <table className="w-full border-collapse table-fixed min-w-[320px] text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#FF0000] text-white">
                    <th scope="col" className="border border-[#FFCCCC] py-2.5 px-1 text-center">Content</th>
                    <th scope="col" className="border border-[#FFCCCC] py-2.5 px-1 text-center">Organization</th>
                    <th scope="col" className="border border-[#FFCCCC] py-2.5 px-1 text-center">Grammar</th>
                    <th scope="col" className="border border-[#FFCCCC] py-2.5 px-1 text-center">Vocabulary</th>
                    <th scope="col" className="border border-[#FFCCCC] py-2.5 px-1 text-center">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-[#FFCCCC] py-2.5 px-1 text-center font-semibold">{assessmentReport.part2.scores.content}/5</td>
                    <td className="border border-[#FFCCCC] py-2.5 px-1 text-center font-semibold">{assessmentReport.part2.scores.organization}/5</td>
                    <td className="border border-[#FFCCCC] py-2.5 px-1 text-center font-semibold">{assessmentReport.part2.scores.grammar}/5</td>
                    <td className="border border-[#FFCCCC] py-2.5 px-1 text-center font-semibold">{assessmentReport.part2.scores.vocabulary}/5</td>
                    <td className="border border-[#FFCCCC] py-2.5 px-1 text-center font-extrabold text-[#FF0000]">{formatExactDecimal(assessmentReport.part2.scores.total)}/5</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Combined score out of 10 */}
          <div className="mt-6 flex items-center justify-between rounded-xl border border-[#FF0000] bg-white px-4 py-3.5">
            <span className="text-sm font-bold text-[#E60000] sm:text-base">Combined Total</span>
            <span className="text-lg font-extrabold text-[#FF0000] sm:text-xl">
              {formatExactDecimal(assessmentReport.overallTotal)} / 10
            </span>
          </div>

          {/* Download PDF Report */}
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="min-h-[44px] w-full sm:w-auto rounded-xl bg-[#DC2626] hover:bg-[#E60000] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition focus:outline-none focus:ring-2 focus:ring-[#FF0000] cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <FileDown className="w-4 h-4" />
              <span>Download PDF Report</span>
            </button>
          </div>
        </section>
      )}
      </>
      )}
    </div>
  )
}
