import React, { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Mic, Printer, Download, RotateCcw } from 'lucide-react'

const TEST_BANK = {
  1: {
    part1: [
      'How often do you have English classes?',
      'What do you usually do in your free time?',
      'Do you use the internet every day?',
      'How often do you meet your friends?'
    ],
    part2: 'Tell me what jobs you think are interesting.'
  },
  2: {
    part1: [
      'What is your favourite food?',
      'Do you like cooking?',
      'Who usually buys food in your family?',
      'How often do you eat at restaurants?'
    ],
    part2: 'Tell me something about your daily routine.'
  },
  3: {
    part1: [
      'What is your hometown like?',
      'What is your favourite place in your hometown?',
      'Do you like going to the cinema?',
      'What can young people do in your hometown?'
    ],
    part2: 'Tell me something about restaurants in your town/city.'
  },
  4: {
    part1: [
      'How many people are there in your family?',
      'What is your favourite room in your house?',
      'Do you live in a house or a flat?',
      'Do you help your parents with the housework?'
    ],
    part2: 'Tell me something about your house or flat.'
  },
  5: {
    part1: [
      'How often do you see your friends?',
      'What do you usually talk about with your friends?',
      'Do you prefer having many friends or a few friends?',
      'Is it important to have good friends?'
    ],
    part2: 'Tell me about an important person in your life.'
  },
  6: {
    part1: [
      'When is your birthday?',
      'Do you like birthday parties?',
      'Who do you usually celebrate your birthday with?',
      'What do you usually do on your birthday?'
    ],
    part2: 'Tell me something about your last birthday.'
  },
  7: {
    part1: [
      'Why are you studying English?',
      'How do you study English outside class?',
      'Do you use a computer to study English?',
      'How often do you use the internet?'
    ],
    part2: 'Tell me something about your daily routine.'
  },
  8: {
    part1: [
      'What job would you like to do in the future?',
      'Do you prefer working alone or with other people?',
      'Is it interesting to be a teacher?',
      'What jobs are popular in your country?'
    ],
    part2: 'Tell me what jobs you think are interesting.'
  },
  9: {
    part1: [
      'Do you like eating out?',
      'What is your favourite restaurant?',
      'Who do you usually go to restaurants with?',
      'Are there many restaurants near your house?'
    ],
    part2: 'Tell me something about restaurants in your town/city.'
  },
  10: {
    part1: [
      'Where do you live?',
      'Is your house big or small?',
      'How many bedrooms are there in your house?',
      'Do you like your neighbourhood?'
    ],
    part2: 'Tell me something about your house or flat.'
  },
  11: {
    part1: [
      'Who is your best friend?',
      'How often do you talk to your best friend?',
      'What do you usually do together?',
      'Do you prefer meeting friends at home or outside?'
    ],
    part2: 'Tell me about an important person in your life.'
  },
  12: {
    part1: [
      'What did you do on your last birthday?',
      'Did you have a birthday party last year?',
      'What birthday present did you receive?',
      'Do you prefer celebrating your birthday at home or in a restaurant?'
    ],
    part2: 'Tell me something about your last birthday.'
  },
  13: {
    part1: [
      'What time do you usually get up?',
      'Do you have breakfast every morning?',
      'What do you usually do in the evening?',
      'What time do you go to bed?'
    ],
    part2: 'Tell me something about your daily routine.'
  },
  14: {
    part1: [
      'Do you like using a computer?',
      'Which do you prefer, a laptop or a tablet?',
      'What do you usually use the internet for?',
      'Do you use social media?'
    ],
    part2: 'Tell me what jobs you think are interesting.'
  },
  15: {
    part1: [
      'What kind of food do you like?',
      'Do you prefer eating at home or in restaurants?',
      'How often do you eat fast food?',
      'Can you cook your favourite food?'
    ],
    part2: 'Tell me something about restaurants in your town/city.'
  },
  16: {
    part1: [
      'Do you live with your family?',
      'How many rooms are there in your house?',
      'What do you usually do at home?',
      'Is there a garden near your house?'
    ],
    part2: 'Tell me something about your house or flat.'
  },
  17: {
    part1: [
      'How often do you meet your friends?',
      'Where do you usually meet your friends?',
      'What activities do you enjoy doing together?',
      'Do you prefer talking to friends online or face to face?'
    ],
    part2: 'Tell me about an important person in your life.'
  },
  18: {
    part1: [
      'Do you enjoy birthday celebrations?',
      'What is the best birthday present you have received?',
      'Do you usually invite friends to your birthday party?',
      'What food do you usually have at birthday parties?'
    ],
    part2: 'Tell me something about your last birthday.'
  },
  19: {
    part1: [
      'What do you usually do after school or work?',
      'How do you spend your weekends?',
      'Do you exercise every day?',
      'Do you prefer staying at home or going out?'
    ],
    part2: 'Tell me something about your daily routine.'
  },
  20: {
    part1: [
      'What kind of job do you want in the future?',
      'Would you like to work in an office?',
      'Is it important to have a good salary?',
      'Do you think being a doctor is an interesting job?'
    ],
    part2: 'Tell me what jobs you think are interesting.'
  },
  21: {
    part1: [
      'Are there many restaurants in your hometown?',
      'What kind of food can you eat in your town?',
      'Do you prefer small or big restaurants?',
      'How often do you go out for dinner?'
    ],
    part2: 'Tell me something about restaurants in your town/city.'
  },
  22: {
    part1: [
      'What is your favourite place in your home?',
      'Do you have your own bedroom?',
      'What can you see from your bedroom window?',
      'Would you like to live in a bigger house?'
    ],
    part2: 'Tell me something about your house or flat.'
  },
  23: {
    part1: [
      'Who do you spend most of your free time with?',
      'Is your best friend a student or a worker?',
      'What do you like most about your friends?',
      'Do you often help your friends?'
    ],
    part2: 'Tell me about an important person in your life.'
  },
  24: {
    part1: [
      'What month is your birthday?',
      'What do you usually do with your family on your birthday?',
      'Do you like receiving presents?',
      'What kind of birthday cake do you like?'
    ],
    part2: 'Tell me something about your last birthday.'
  },
  25: {
    part1: [
      'How do you usually go to school or work?',
      'What do you usually do in the morning?',
      'How often do you use your mobile phone?',
      'What do you usually do before going to bed?'
    ],
    part2: 'Tell me something about your daily routine.'
  }
}

const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 76 // ~477.52

function formatTestCode(testId) {
  return String(testId).padStart(2, '0')
}

function clampScore(val) {
  return Math.max(0, Math.min(5, Math.round(val * 10) / 10))
}

function buildStepsForTest(testId) {
  const bank = TEST_BANK[testId] || TEST_BANK[1]
  const list = []

  bank.part1.forEach((qText, idx) => {
    list.push({
      index: idx,
      part: 1,
      questionNumber: idx + 1,
      duration: 20,
      label: `Part 1 • Question ${idx + 1} of 4`,
      partTitle: 'PART 1 – Giving Information',
      prompt: qText
    })
  })

  list.push({
    index: 4,
    part: 2,
    questionNumber: 1,
    duration: 60,
    label: 'Part 2 • Extended Response',
    partTitle: 'PART 2 – Extended Response',
    prompt: bank.part2
  })

  return list
}

function buildA21SampleAnswer(prompt, isPart2) {
  const q = (prompt || '').toLowerCase()

  if (isPart2) {
    if (q.includes('jobs') && q.includes('interesting')) {
      return 'I think there are several interesting jobs today, especially being a teacher or a tour guide. First, being a teacher is wonderful because you can share knowledge and help young students grow every day. Also, teachers meet many different people, so their work is never boring. Second, a tour guide is an exciting job because you can travel to new places and talk about local culture. However, both jobs require patience and good communication skills. In short, I find jobs that let me help others and learn new things the most interesting.'
    }
    if (q.includes('daily routine')) {
      return 'I usually follow a simple and healthy daily routine from Monday to Friday. First, I wake up at half past six, brush my teeth, and have a quick breakfast with bread and milk. Then, I leave home at seven fifteen and go to university by motorbike. In the morning, I attend my English and major classes, and I have lunch with my friends at the canteen. After that, I go home in the afternoon to rest and do my homework. Finally, I have dinner with my family at seven and go to bed around ten thirty.'
    }
    if (q.includes('restaurants')) {
      return 'There are many great restaurants in my city, and they offer different kinds of delicious food. First, near my house, there are several small local restaurants that serve traditional Vietnamese dishes like pho and broken rice. They are very popular because the food is fresh and the prices are cheap for students. In addition, there are modern restaurants in the city centre where people can enjoy Korean barbecue or Italian pizza. However, I prefer small family restaurants because the atmosphere is warm and friendly. Overall, eating out in my city is convenient and enjoyable.'
    }
    if (q.includes('house or flat')) {
      return 'I live in a comfortable two-storey house with my parents and my younger sister. First, downstairs there is a bright living room, a modern kitchen, and a small bathroom. Upstairs, there are three bedrooms, and my favourite place is my own bedroom because it is quiet and cosy. In my room, there is a big window, a study desk, and a bookshelf. Although our house is not very large, it is clean and close to a green park. I really love living there because my family feels happy and safe.'
    }
    if (q.includes('important person')) {
      return 'An important person in my life is my mother because she always supports and cares for me. First, she is forty-six years old and works as an accountant in a local company. Even though she is very busy with her job, she still wakes up early every morning to cook breakfast for our family. Whenever I feel stressed about my studies, she listens to me and gives me helpful advice. Moreover, she teaches me how to be kind and hard-working. For these reasons, I love and respect my mother very much.'
    }
    if (q.includes('last birthday')) {
      return 'My last birthday was a really happy and memorable day for me. First, in the morning, my parents and friends sent me many warm wishes and messages. In the evening, I invited five close friends to a cosy restaurant near my house for dinner. We ate delicious food, talked about our university life, and took lots of photos together. After dinner, everyone sang the birthday song, and we shared a big chocolate cake. I also received a nice watch from my parents. Finally, I went home feeling very grateful and joyful.'
    }
    return 'Today, I would like to talk about this topic because it plays an important role in my everyday life. First, I usually spend time on it with my family or close friends, which makes me feel relaxed and happy. Also, it helps me learn useful habits and balance my study schedule. Even when I am busy during the week, I try to make time for it at weekends. Finally, I think it brings many positive experiences to my life.'
  }

  if (q.includes('english classes')) {
    return 'I have English classes three times a week at my university, on Mondays, Wednesdays, and Fridays. I really enjoy them because the lessons are interactive and helpful.'
  }
  if (q.includes('free time') && !q.includes('who')) {
    return 'In my free time, I usually listen to English music and watch short videos online. Sometimes I also go for a walk in the park because it helps me relax after studying.'
  }
  if (q.includes('internet every day') || q.includes('often do you use the internet') || q.includes('use the internet for')) {
    return 'Yes, I use the internet every day to check my study materials and read the news. In addition, I use it to chat with my friends and watch educational videos.'
  }
  if (q.includes('meet your friends') || q.includes('see your friends')) {
    return 'I usually meet my friends three or four times a week at university or at a local coffee shop. We like studying together and chatting during our breaks.'
  }
  if (q.includes('favourite food') || q.includes('kind of food do you like')) {
    return 'My favourite food is Vietnamese noodle soup because it is warm, delicious, and healthy. I also like grilled chicken with rice when I eat lunch with my friends.'
  }
  if (q.includes('like cooking') || q.includes('cook your favourite food')) {
    return 'Yes, I enjoy cooking simple meals at home because it saves money and feels fun. However, I am still learning how to cook more difficult dishes.'
  }
  if (q.includes('buys food')) {
    return 'My mother usually buys food at the local market early in the morning because the vegetables and meat are very fresh. Sometimes I go with her at weekends to help carry the bags.'
  }
  if (q.includes('eat at restaurants') || q.includes('eating out') || q.includes('go out for dinner')) {
    return 'I eat at restaurants about twice a month, usually on weekends with my family or friends. Although I enjoy eating out, I still prefer home-cooked meals most of the time.'
  }
  if (q.includes('hometown like')) {
    return 'My hometown is peaceful and friendly, with many green trees and small local shops. Although it is not a huge city, life there is very comfortable and convenient.'
  }
  if (q.includes('favourite place in your hometown')) {
    return 'My favourite place in my hometown is the central park near the river because the air is fresh and cool. Many people go there in the evening to walk and exercise.'
  }
  if (q.includes('cinema')) {
    return 'Yes, I love going to the cinema with my friends when there is a new action or comedy movie. Watching films on a big screen is much more exciting than watching at home.'
  }
  if (q.includes('young people do in your hometown')) {
    return 'Young people in my hometown can visit trendy coffee shops, play sports at the stadium, or go to the shopping mall. At weekends, they often meet friends to take photos and enjoy street food.'
  }
  if (q.includes('how many people') && q.includes('family')) {
    return 'There are four people in my family: my parents, my younger brother, and me. We are very close, so we always have dinner together in the evening.'
  }
  if (q.includes('favourite room') || q.includes('favourite place in your home')) {
    return 'My favourite room in my house is my bedroom because it is quiet, comfortable, and private. I can study at my desk and relax there after a long day.'
  }
  if (q.includes('house or a flat')) {
    return 'I live in a two-storey house with my family in a quiet neighbourhood. It has a small balcony where my mother grows flowers.'
  }
  if (q.includes('housework')) {
    return 'Yes, I often help my parents with the housework after finishing my homework. For example, I usually wash the dishes and sweep the floor in the evening.'
  }
  if (q.includes('talk about with your friends')) {
    return 'We usually talk about our university classes, favourite movies, and plans for the weekend. Sometimes we also share advice when someone has a problem.'
  }
  if (q.includes('many friends or a few friends')) {
    return 'I prefer having a few close friends because we can understand and trust each other deeply. Having true friends is much better than knowing many people.'
  }
  if (q.includes('important to have good friends')) {
    return 'Yes, it is very important to have good friends because they make our lives happier and help us during difficult times. Good friends also encourage us to study and work harder.'
  }
  if (q.includes('birthday') || q.includes('present')) {
    return 'My birthday is in October, and I usually celebrate it with my family and a few close friends. We often have a nice dinner together and share a birthday cake.'
  }
  if (q.includes('studying english') || q.includes('study english')) {
    return 'I am studying English because it is important for my future career and helps me communicate with people from other countries. Outside class, I practice by watching English videos and learning new vocabulary every day.'
  }
  if (q.includes('job') || q.includes('teacher') || q.includes('doctor') || q.includes('salary') || q.includes('office') || q.includes('working alone')) {
    return 'In the future, I would like to have a dynamic job where I can work with friendly colleagues and use English. I prefer working in a team because we can share ideas and help each other finish tasks faster.'
  }
  if (q.includes('where do you live') || q.includes('neighbourhood') || q.includes('bedrooms') || q.includes('rooms') || q.includes('garden') || q.includes('bigger house')) {
    return 'I live in a comfortable house with my family in a friendly and safe neighbourhood. It is close to my university and local shops, so travelling every day is very convenient.'
  }
  if (q.includes('best friend') || q.includes('online or face to face') || q.includes('at home or outside') || q.includes('help your friends')) {
    return 'My best friend is a university student, and we talk almost every day. I prefer meeting face to face because we can laugh together and enjoy a cup of coffee.'
  }
  if (q.includes('get up') || q.includes('breakfast') || q.includes('in the evening') || q.includes('go to bed') || q.includes('weekends') || q.includes('exercise') || q.includes('go to school') || q.includes('in the morning') || q.includes('mobile phone')) {
    return 'I usually get up at half past six, have a light breakfast, and go to university by motorbike. In the evening, I finish my homework and relax before going to bed at ten thirty.'
  }
  if (q.includes('computer') || q.includes('laptop') || q.includes('social media')) {
    return 'I prefer using a laptop because it has a bigger screen and a keyboard, which makes typing assignments much easier. I also use social media for about an hour a day to stay connected with friends.'
  }
  if (q.includes('fast food')) {
    return 'I only eat fast food once or twice a month because it is not very healthy. Instead, I prefer fresh home-cooked meals with rice, meat, and vegetables.'
  }

  return 'Yes, I really enjoy it because it is useful and interesting in my daily life. In addition, I often do it with my friends or family when I have free time.'
}

function evaluateSpokenResponses(responses) {
  return responses.map((item, idx) => {
    const isPart2 = idx === 4 || item.step.part === 2
    const text = (item.transcript || '').trim()
    const words = text ? text.split(/\s+/).filter(Boolean) : []
    const hasBlob = item.audioBlob && item.audioBlob.size > 1200
    const hasVoice = item.speechActivityRatio > 0.05 || hasBlob || words.length > 0

    if (!hasVoice) {
      return {
        transcript: '[No spoken audio detected]',
        pronunciation: 0.0,
        content: 0.0,
        grammar: 0.0,
        vocabulary: 0.0,
        organization: 0.0,
        detailedErrors:
          '• Pronunciation: No voice signal was detected during the recording period. Speak clearly into your microphone right after the chime.\n• Content: No spoken answer was recorded to address the prompt.\n• Grammar: Unable to assess spoken sentence structures without recorded speech.\n• Vocabulary: No spoken vocabulary sample was captured.\n• Organization: Speak immediately after the chime and connect simple CEFR A2.1 sentences with "and", "but", "because", "so", "although", "first", "then", or "finally".',
        sampleAnswer: buildA21SampleAnswer(item.step.prompt, isPart2)
      }
    }

    const estWords =
      words.length > 0
        ? words.length
        : Math.round(
            Math.min(isPart2 ? 85 : 30, Math.max(7, item.durationSec * (0.95 + item.speechActivityRatio * 2.3)))
          )
    const target = isPart2 ? 75 : 24
    const ratio = Math.min(1.15, estWords / target)
    const base = 2.1 + ratio * 2.0

    const lower = text.toLowerCase()
    const connectors = [
      'and',
      'but',
      'because',
      'so',
      'first',
      'second',
      'then',
      'also',
      'however',
      'although',
      'moreover',
      'finally'
    ]
    const foundConnectors = connectors.filter((c) => new RegExp(`\\b${c}\\b`, 'i').test(lower))

    const specificGrammarNotes = []
    if (/\b(he|she|it)\s+(like|live|eat|go|play|study|have|want|get|work|cook)\b/i.test(lower)) {
      specificGrammarNotes.push('check third-person singular verb endings (-s/-es) with he/she/it')
    }
    if (/\bi\s+has\b/i.test(lower) || /\b(he|she|it)\s+have\b/i.test(lower)) {
      specificGrammarNotes.push('check "have" vs. "has" agreement with the subject')
    }
    if (
      /\bno\s+have\b/i.test(lower) ||
      (/\bnot\s+like\b/i.test(lower) && !/\b(do|does|don't|doesn't)\s+not\s+like\b/i.test(lower))
    ) {
      specificGrammarNotes.push('use "do not / don\'t" or "does not / doesn\'t" for negative present simple statements')
    }
    if (/\bmore\s+(easier|bigger|cheaper|better|faster)\b/i.test(lower)) {
      specificGrammarNotes.push('avoid double comparatives (use "easier" instead of "more easier")')
    }

    const errorLines = []
    if (estWords < (isPart2 ? 55 : 12)) {
      errorLines.push(
        `• Content: Your spoken answer is brief (about ${estWords} words). At CEFR A2.1 level, expand your response with 1–2 extra sentences explaining why or giving a specific example.`
      )
    } else {
      errorLines.push('• Content: Your spoken response addresses the prompt well with clear A2.1 details and examples.')
    }

    errorLines.push(
      '• Pronunciation: Focus on clear word stress, final consonant endings (-s, -ed, -t, -d), and natural phrasing pauses.'
    )

    if (specificGrammarNotes.length > 0) {
      errorLines.push(`• Grammar: Detected issue in spoken phrasing — ${specificGrammarNotes.join('; ')}.`)
    } else {
      errorLines.push(
        '• Grammar: Maintain accurate verb tenses (present simple for routines, past simple for last birthday), subject-verb agreement, and prepositions (in, on, at).'
      )
    }

    errorLines.push(
      '• Vocabulary: Use varied everyday CEFR A2.1 vocabulary and descriptive adjectives (e.g., comfortable, convenient, enjoyable, friendly) instead of repeating basic words.'
    )

    if (foundConnectors.length === 0) {
      errorLines.push(
        '• Organization: Use cohesive linking words such as "because", "so", "although", "however", "in addition", "first", "then", or "finally" to structure your ideas clearly.'
      )
    } else {
      errorLines.push(
        `• Organization: Good use of linking word(s) (${foundConnectors.join(', ')}); continue organizing ideas in logical sequence.`
      )
    }

    return {
      transcript: text || `[Voice audio recorded (${item.durationSec}s) — replay or download the audio file below]`,
      pronunciation: clampScore(base + (hasVoice ? 0.3 : 0)),
      content: clampScore(base + 0.2),
      grammar: clampScore(base - 0.1 - specificGrammarNotes.length * 0.2),
      vocabulary: clampScore(base - 0.1),
      organization: clampScore(base - 0.1 + Math.min(0.5, foundConnectors.length * 0.2)),
      detailedErrors: errorLines.join('\n'),
      sampleAnswer: buildA21SampleAnswer(item.step.prompt, isPart2)
    }
  })
}

const LINKER_REGEX =
  /\b(First|Second|Then|After that|Finally|Also|However|Although|Moreover|In addition|In short|Overall|For these reasons|Today|Whenever|Even though|and|but|because|so|also|first|then|finally|although|however)\b/g

function renderHighlightedSample(text) {
  const parts = String(text || '').split(LINKER_REGEX)
  return parts.map((part, idx) => {
    if (idx % 2 === 1) {
      return (
        <span key={idx} className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 font-semibold">
          {part}
        </span>
      )
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>
  })
}

export default function SpeakingView({ onNavigateHome, isMobileMode = false }) {
  const [view, setView] = useState('WELCOME') // 'WELCOME' | 'EXAM' | 'EVALUATING' | 'RESULTS'
  const [studentName, setStudentName] = useState('')
  const [selectedTestId, setSelectedTestId] = useState(1)

  const [micBannerMsg, setMicBannerMsg] = useState('')
  const [toastMsg, setToastMsg] = useState('')

  // Exam UI state
  const [steps, setSteps] = useState([])
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [phase, setPhase] = useState('IDLE') // 'IDLE' | 'TTS_SEQUENCE' | 'BEEP' | 'RECORDING' | 'EVALUATING' | 'RESULTS'
  const [promptVisible, setPromptVisible] = useState(false)
  const [revealedPrompt, setRevealedPrompt] = useState('')
  const [examinerSpeaking, setExaminerSpeaking] = useState(false)
  const [examinerCaption, setExaminerCaption] = useState('Examiner preparing...')
  const [stageStatusText, setStageStatusText] = useState('Examiner speaking...')
  const [showRecordingMonitor, setShowRecordingMonitor] = useState(false)
  const [audioLevelLabel, setAudioLevelLabel] = useState('Microphone active...')
  const [liveTranscriptUI, setLiveTranscriptUI] = useState('Speak clearly after the chime sound...')
  const [secondsRemaining, setSecondsRemaining] = useState(20)
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true)
  const [timerCaptionTop, setTimerCaptionTop] = useState('Wait for chime')
  const [timerHelperNote, setTimerHelperNote] = useState('Wait for the chime before speaking.')

  const [evaluationResult, setEvaluationResult] = useState(null)

  // Mutable refs for async timers/media
  const mountedRef = useRef(true)
  const activeStepTokenRef = useRef(0)
  const phaseRef = useRef('IDLE')
  const isAdvancingRef = useRef(false)
  const audioCtxRef = useRef(null)
  const micAvailableRef = useRef(false)
  const mediaStreamRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const analyserNodeRef = useRef(null)
  const rmsIntervalRef = useRef(null)
  const rmsSamplesRef = useRef([])
  const audioChunksRef = useRef([])
  const recognitionRef = useRef(null)
  const liveTranscriptRef = useRef('')
  const finalTranscriptRef = useRef('')
  const timerIntervalRef = useRef(null)
  const ttsSafetyTimeoutRef = useRef(null)
  const ttsHeartbeatIntervalRef = useRef(null)
  const stepStartTimeRef = useRef(0)
  const responsesRef = useRef([])
  const stepsRef = useRef([])
  const currentStepIndexRef = useRef(0)
  const studentNameRef = useRef('')
  const selectedTestIdRef = useRef(1)
  const toastTimerRef = useRef(null)
  const createdUrlsRef = useRef([])

  const setPhaseSync = (next) => {
    phaseRef.current = next
    if (mountedRef.current) setPhase(next)
  }

  const showToast = (msg) => {
    if (!mountedRef.current) return
    setToastMsg(msg)
    clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => {
      if (mountedRef.current) setToastMsg('')
    }, 3600)
  }

  const clearSpeechTimers = () => {
    clearTimeout(ttsSafetyTimeoutRef.current)
    clearInterval(ttsHeartbeatIntervalRef.current)
    ttsSafetyTimeoutRef.current = null
    ttsHeartbeatIntervalRef.current = null
  }

  const stopRmsMonitoring = () => {
    clearInterval(rmsIntervalRef.current)
    rmsIntervalRef.current = null
    if (!rmsSamplesRef.current.length) return 0
    const activeCount = rmsSamplesRef.current.filter((v) => v > 0.032).length
    return activeCount / rmsSamplesRef.current.length
  }

  const stopBrowserSpeechRecognition = () => {
    if (recognitionRef.current) {
      const rec = recognitionRef.current
      recognitionRef.current = null
      try {
        rec.onresult = null
        rec.onend = null
        rec.onerror = null
        rec.stop()
      } catch (e) {}
    }
  }

  const cleanupAllMedia = () => {
    activeStepTokenRef.current += 1
    clearInterval(timerIntervalRef.current)
    clearInterval(rmsIntervalRef.current)
    clearSpeechTimers()
    stopBrowserSpeechRecognition()
    clearTimeout(toastTimerRef.current)

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel()
      } catch (e) {}
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop()
      } catch (e) {}
      mediaRecorderRef.current = null
    }

    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop())
      } catch (e) {}
      mediaStreamRef.current = null
    }

    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      try {
        audioCtxRef.current.close()
      } catch (e) {}
      audioCtxRef.current = null
    }

    createdUrlsRef.current.forEach((url) => {
      try {
        URL.revokeObjectURL(url)
      } catch (e) {}
    })
    createdUrlsRef.current = []
  }

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      cleanupAllMedia()
    }
  }, [])

  const getOrCreateAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx()
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {})
    }
    return audioCtxRef.current
  }

  const playLoudStartChime = () => {
    return new Promise((resolve) => {
      const ctx = getOrCreateAudioContext()
      if (!ctx) {
        setTimeout(resolve, 650)
        return
      }

      try {
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {})
        }
        const now = ctx.currentTime

        const compressor = ctx.createDynamicsCompressor()
        compressor.threshold.setValueAtTime(-10, now)
        compressor.knee.setValueAtTime(8, now)
        compressor.ratio.setValueAtTime(10, now)
        compressor.attack.setValueAtTime(0.002, now)
        compressor.release.setValueAtTime(0.18, now)

        const masterGain = ctx.createGain()
        masterGain.gain.setValueAtTime(1.0, now)

        compressor.connect(masterGain)
        masterGain.connect(ctx.destination)

        const playTone = (freq, offsetSec, durSec) => {
          const t0 = now + offsetSec
          const partials = [
            { mult: 1.0, amp: 0.75, type: 'triangle' },
            { mult: 2.0, amp: 0.35, type: 'sine' },
            { mult: 1.5, amp: 0.22, type: 'sine' }
          ]
          partials.forEach((p) => {
            const osc = ctx.createOscillator()
            const g = ctx.createGain()
            osc.type = p.type
            osc.frequency.setValueAtTime(freq * p.mult, t0)

            g.gain.setValueAtTime(0.0001, t0)
            g.gain.linearRampToValueAtTime(p.amp, t0 + 0.012)
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + durSec)

            osc.connect(g)
            g.connect(compressor)

            osc.start(t0)
            osc.stop(t0 + durSec + 0.02)
          })
        }

        playTone(987.77, 0.0, 0.35)
        playTone(1318.51, 0.22, 0.48)

        setTimeout(resolve, 720)
      } catch (e) {
        setTimeout(resolve, 650)
      }
    })
  }

  const setupAnalyserNode = (stream) => {
    try {
      const ctx = getOrCreateAudioContext()
      if (!ctx) return
      const source = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 512
      source.connect(analyser)
      analyserNodeRef.current = analyser
    } catch (e) {
      analyserNodeRef.current = null
    }
  }

  const queryMicrophonePermissionState = async () => {
    if (!navigator.permissions || typeof navigator.permissions.query !== 'function') {
      return 'unknown'
    }
    try {
      const status = await navigator.permissions.query({ name: 'microphone' })
      return status && status.state ? status.state : 'unknown'
    } catch (e) {
      return 'unknown'
    }
  }

  const acquirePersistentMicrophone = async () => {
    if (mediaStreamRef.current && mediaStreamRef.current.active) {
      const hasLiveTrack = mediaStreamRef.current.getAudioTracks().some((t) => t.readyState === 'live')
      if (hasLiveTrack) {
        micAvailableRef.current = true
        setMicBannerMsg('')
        if (!analyserNodeRef.current) {
          setupAnalyserNode(mediaStreamRef.current)
        }
        return true
      }
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      micAvailableRef.current = false
      setMicBannerMsg(
        'Microphone API is unavailable in this browser. Please use a modern browser (Chrome/Edge/Safari) with HTTPS.'
      )
      return false
    }

    const permState = await queryMicrophonePermissionState()
    if (permState === 'denied') {
      micAvailableRef.current = false
      setMicBannerMsg(
        'Microphone permission is blocked. Allow microphone access in your browser site settings, then click "Retry Mic".'
      )
      return false
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1
        }
      })

      mediaStreamRef.current = stream
      micAvailableRef.current = true
      setMicBannerMsg('')
      setupAnalyserNode(stream)
      return true
    } catch (err) {
      micAvailableRef.current = false
      setMicBannerMsg(
        'Unable to access the microphone. Please allow microphone permission in your browser and click "Retry Mic".'
      )
      return false
    }
  }

  const startRmsMonitoring = () => {
    clearInterval(rmsIntervalRef.current)
    rmsSamplesRef.current = []
    if (!analyserNodeRef.current) return

    const dataArray = new Uint8Array(analyserNodeRef.current.frequencyBinCount)
    rmsIntervalRef.current = setInterval(() => {
      if (phaseRef.current !== 'RECORDING' || !analyserNodeRef.current) return
      analyserNodeRef.current.getByteTimeDomainData(dataArray)
      let sumSquares = 0
      for (let i = 0; i < dataArray.length; i++) {
        const norm = (dataArray[i] - 128) / 128
        sumSquares += norm * norm
      }
      const rms = Math.sqrt(sumSquares / dataArray.length)
      rmsSamplesRef.current.push(rms)
      if (mountedRef.current) {
        setAudioLevelLabel(rms > 0.035 ? 'Voice detected...' : 'Listening...')
      }
    }, 150)
  }

  const speakText = (text, stepToken, rate = 0.94) => {
    return new Promise((resolve) => {
      clearSpeechTimers()

      if (!text) {
        resolve()
        return
      }

      if (mountedRef.current) {
        setExaminerCaption(text)
      }

      const wordCount = text.trim().split(/\s+/).filter(Boolean).length
      const charCount = text.length
      const speechFactor = rate > 0 ? 0.94 / rate : 1
      const estimatedMs = Math.round((charCount * 110 + wordCount * 220) * speechFactor)
      const generousSafetyBufferMs = Math.max(8000, estimatedMs + 6000)

      let finished = false
      const done = () => {
        if (finished) return
        finished = true
        clearSpeechTimers()
        if (mountedRef.current) setExaminerSpeaking(false)
        if (activeStepTokenRef.current === stepToken && mountedRef.current) {
          resolve()
        }
      }

      ttsSafetyTimeoutRef.current = setTimeout(done, generousSafetyBufferMs)

      if (!('speechSynthesis' in window)) {
        if (mountedRef.current) setExaminerSpeaking(true)
        clearTimeout(ttsSafetyTimeoutRef.current)
        ttsSafetyTimeoutRef.current = setTimeout(done, Math.max(3000, estimatedMs + 800))
        return
      }

      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume()
        }
        window.speechSynthesis.cancel()
      } catch (e) {}

      const startTime = Date.now()
      let hasStartedSpeaking = false

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = rate
      utterance.pitch = 1.0

      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : []
      const preferredVoice =
        voices.find((v) => /en[-_](US|GB)/i.test(v.lang) && /natural|neural|google|samantha|daniel/i.test(v.name)) ||
        voices.find((v) => /^en/i.test(v.lang))
      if (preferredVoice) {
        utterance.voice = preferredVoice
      }

      utterance.onstart = () => {
        hasStartedSpeaking = true
        if (activeStepTokenRef.current === stepToken && mountedRef.current) {
          setExaminerSpeaking(true)
        }
      }

      utterance.onend = () => {
        setTimeout(done, 250)
      }

      utterance.onerror = (ev) => {
        const elapsed = Date.now() - startTime
        if (ev && ev.error === 'interrupted' && elapsed < estimatedMs) {
          return
        }
        done()
      }

      ttsHeartbeatIntervalRef.current = setInterval(() => {
        if (finished || activeStepTokenRef.current !== stepToken || !mountedRef.current) {
          clearSpeechTimers()
          return
        }
        try {
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume()
          }
          const elapsed = Date.now() - startTime
          if (
            hasStartedSpeaking &&
            !window.speechSynthesis.speaking &&
            !window.speechSynthesis.pending &&
            elapsed > 800
          ) {
            setTimeout(done, 200)
          }
        } catch (e) {}
      }, 300)

      try {
        window.speechSynthesis.speak(utterance)
      } catch (e) {
        done()
      }
    })
  }

  const pickSupportedAudioMimeType = () => {
    if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
      return ''
    }
    const candidates = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus']
    for (const mime of candidates) {
      if (MediaRecorder.isTypeSupported(mime)) return mime
    }
    return ''
  }

  const startRecordingForStep = () => {
    audioChunksRef.current = []
    if (!mediaStreamRef.current || !mediaStreamRef.current.active || typeof MediaRecorder === 'undefined') {
      return
    }
    try {
      const mimeType = pickSupportedAudioMimeType()
      const options = mimeType ? { mimeType } : undefined
      const recorder = new MediaRecorder(mediaStreamRef.current, options)
      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }
      recorder.start(250)
      mediaRecorderRef.current = recorder
    } catch (e) {
      mediaRecorderRef.current = null
    }
  }

  const stopRecordingAndGetBlob = () => {
    return new Promise((resolve) => {
      const mimeUsed =
        (mediaRecorderRef.current && mediaRecorderRef.current.mimeType) ||
        pickSupportedAudioMimeType() ||
        'audio/webm'
      const ext = mimeUsed.includes('mp4') ? 'm4a' : mimeUsed.includes('ogg') ? 'ogg' : 'webm'

      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        const rec = mediaRecorderRef.current
        rec.onstop = () => {
          const blob = audioChunksRef.current.length
            ? new Blob(audioChunksRef.current, { type: rec.mimeType || mimeUsed })
            : null
          mediaRecorderRef.current = null
          resolve({ blob, extension: ext })
        }
        try {
          rec.stop()
        } catch (e) {
          mediaRecorderRef.current = null
          resolve({ blob: null, extension: ext })
        }
      } else {
        const blob = audioChunksRef.current.length ? new Blob(audioChunksRef.current, { type: mimeUsed }) : null
        mediaRecorderRef.current = null
        resolve({ blob, extension: ext })
      }
    })
  }

  const startBrowserSpeechRecognition = (stepToken) => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRec) return
    try {
      const rec = new SpeechRec()
      rec.lang = 'en-US'
      rec.continuous = true
      rec.interimResults = true

      // Keep prior recognized words across SpeechRecognition restarts within the same question
      let baseFinalStr = finalTranscriptRef.current ? `${finalTranscriptRef.current} ` : ''
      let fatalSpeechError = false

      rec.onspeechstart = () => {
        if (activeStepTokenRef.current !== stepToken || phaseRef.current !== 'RECORDING') return
        if (mountedRef.current && !liveTranscriptRef.current) {
          setLiveTranscriptUI('Recognizing English speech...')
        }
      }

      rec.onresult = (event) => {
        if (activeStepTokenRef.current !== stepToken || phaseRef.current !== 'RECORDING') return
        let sessionFinalStr = ''
        let interimStr = ''
        for (let i = 0; i < event.results.length; i++) {
          const transcriptPiece = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            sessionFinalStr += transcriptPiece + ' '
          } else {
            interimStr += transcriptPiece
          }
        }
        const combinedFinal = (baseFinalStr + sessionFinalStr).trim()
        finalTranscriptRef.current = combinedFinal
        liveTranscriptRef.current = (baseFinalStr + sessionFinalStr + interimStr).trim()
        if (mountedRef.current && liveTranscriptRef.current) {
          setLiveTranscriptUI(liveTranscriptRef.current)
        }
      }

      rec.onerror = (event) => {
        if (activeStepTokenRef.current !== stepToken || phaseRef.current !== 'RECORDING') return
        const err = event?.error || 'unknown'
        if (err === 'no-speech' || err === 'aborted') return
        if (err === 'network' || err === 'service-not-allowed') {
          fatalSpeechError = true
          if (mountedRef.current && !liveTranscriptRef.current) {
            setLiveTranscriptUI(
              'Phụ đề trực tiếp bị trình duyệt/mạng chặn (thường gặp trên Brave). Hãy dùng Chrome hoặc Edge để hiện chữ — file ghi âm của bạn vẫn đang lưu bình thường.'
            )
          }
        } else if (err === 'not-allowed') {
          fatalSpeechError = true
          if (mountedRef.current) {
            setLiveTranscriptUI('Microphone permission blocked for live subtitles.')
          }
        } else if (err === 'audio-capture' && mountedRef.current && !liveTranscriptRef.current) {
          setLiveTranscriptUI('Audio capture busy — retrying subtitles...')
        }
      }

      rec.onend = () => {
        if (fatalSpeechError) return
        if (activeStepTokenRef.current === stepToken && phaseRef.current === 'RECORDING') {
          baseFinalStr = finalTranscriptRef.current ? `${finalTranscriptRef.current} ` : ''
          try {
            rec.start()
          } catch (e) {}
        }
      }

      rec.start()
      recognitionRef.current = rec
    } catch (e) {
      recognitionRef.current = null
    }
  }

  const evaluateAndShowResults = async () => {
    setPhaseSync('EVALUATING')
    if (mountedRef.current) setView('EVALUATING')

    await new Promise((r) => setTimeout(r, 450))
    if (!mountedRef.current) return

    const gradedItems = evaluateSpokenResponses(responsesRef.current)
    const detailedQuestions = responsesRef.current.map((resp, idx) => {
      const g = gradedItems[idx]
      const qScore =
        Math.round(((g.pronunciation + g.content + g.grammar + g.vocabulary + g.organization) / 5) * 100) / 100
      return {
        ...resp,
        transcript: g.transcript,
        criteria: {
          pronunciation: g.pronunciation,
          content: g.content,
          grammar: g.grammar,
          vocabulary: g.vocabulary,
          organization: g.organization
        },
        questionScore: qScore,
        detailedErrors: g.detailedErrors,
        sampleAnswer: g.sampleAnswer
      }
    })

    const p1 = detailedQuestions.slice(0, 4)
    const meanCrit = (key) => Math.round((p1.reduce((acc, q) => acc + q.criteria[key], 0) / 4) * 100) / 100
    const part1CriteriaAvg = {
      pronunciation: meanCrit('pronunciation'),
      content: meanCrit('content'),
      grammar: meanCrit('grammar'),
      vocabulary: meanCrit('vocabulary'),
      organization: meanCrit('organization')
    }
    const part1Total = Math.round((p1.reduce((acc, q) => acc + q.questionScore, 0) / 4) * 100) / 100

    const part2Question = detailedQuestions[4]
    const part2Criteria = { ...part2Question.criteria }
    const part2Total = part2Question.questionScore
    const totalMarksOutOf10 = Math.round((part1Total + part2Total) * 100) / 100

    setEvaluationResult({
      testId: selectedTestIdRef.current,
      studentName: studentNameRef.current || 'Test Taker',
      completedAt: new Date().toLocaleString('en-US'),
      part1Questions: p1,
      part2Question,
      part1CriteriaAvg,
      part1Total,
      part2Criteria,
      part2Total,
      totalMarksOutOf10
    })

    setPhaseSync('RESULTS')
    setView('RESULTS')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const finishStepAndAdvance = async (expectedToken = activeStepTokenRef.current) => {
    if (isAdvancingRef.current) return
    if (expectedToken !== activeStepTokenRef.current) return
    if (phaseRef.current !== 'RECORDING') return

    isAdvancingRef.current = true
    if (mountedRef.current) setNextBtnDisabled(true)
    clearInterval(timerIntervalRef.current)
    stopBrowserSpeechRecognition()
    const speechActivityRatio = stopRmsMonitoring()

    const step = stepsRef.current[currentStepIndexRef.current]
    const elapsedSec = Math.max(
      1,
      Math.min(step.duration, Math.round((Date.now() - stepStartTimeRef.current) / 1000))
    )

    const { blob, extension } = await stopRecordingAndGetBlob()
    const audioUrl = blob ? URL.createObjectURL(blob) : ''
    if (audioUrl) createdUrlsRef.current.push(audioUrl)
    const transcript = (liveTranscriptRef.current || finalTranscriptRef.current || '').trim()

    responsesRef.current.push({
      step,
      durationSec: elapsedSec,
      speechActivityRatio,
      audioBlob: blob,
      audioUrl,
      fileExtension: extension,
      transcript
    })

    isAdvancingRef.current = false
    await runStep(currentStepIndexRef.current + 1)
  }

  const runStep = async (stepIndex) => {
    clearInterval(timerIntervalRef.current)
    clearSpeechTimers()
    stopRmsMonitoring()
    stopBrowserSpeechRecognition()

    if (!mountedRef.current) return

    if (stepIndex >= stepsRef.current.length) {
      await evaluateAndShowResults()
      return
    }

    currentStepIndexRef.current = stepIndex
    setCurrentStepIndex(stepIndex)
    const stepToken = ++activeStepTokenRef.current
    const step = stepsRef.current[stepIndex]

    setPhaseSync('TTS_SEQUENCE')
    liveTranscriptRef.current = ''
    finalTranscriptRef.current = ''
    audioChunksRef.current = []

    setPromptVisible(true)
    setRevealedPrompt(step.prompt)
    setShowRecordingMonitor(true)
    setLiveTranscriptUI('Speak clearly after the chime — your English subtitles will appear here...')
    setNextBtnDisabled(true)
    setTimerCaptionTop('Wait for chime')
    setTimerHelperNote('Wait for the chime before speaking.')
    setSecondsRemaining(step.duration)
    setStageStatusText('Examiner speaking...')

    const reveal = (txt) => {
      if (!mountedRef.current) return
      setRevealedPrompt(txt)
      setPromptVisible(true)
    }

    if (step.part === 1 && step.questionNumber === 1) {
      await speakText(
        'This is the speaking test for English 1, level A2.1. Part 1, Giving Information. In this part, I will ask you four short questions. You have to answer each question in 20 seconds.',
        stepToken,
        0.94
      )
      if (activeStepTokenRef.current !== stepToken || !mountedRef.current) return
      reveal(step.prompt)
      await speakText(`Now, Question 1. ${step.prompt}`, stepToken, 0.94)
      if (activeStepTokenRef.current !== stepToken || !mountedRef.current) return
      await speakText('Begin speaking when you hear this sound.', stepToken, 0.96)
    } else if (step.part === 1 && step.questionNumber > 1) {
      reveal(step.prompt)
      await speakText(`Question ${step.questionNumber}. ${step.prompt}`, stepToken, 0.94)
      if (activeStepTokenRef.current !== stepToken || !mountedRef.current) return
      await speakText('Begin speaking when you hear this sound.', stepToken, 0.96)
    } else if (step.part === 2) {
      await speakText(
        'Now, let us turn to Part 2, Extended Response. In this part, I will ask you a question and you have to answer the question in 60 seconds. Here is your question.',
        stepToken,
        0.94
      )
      if (activeStepTokenRef.current !== stepToken || !mountedRef.current) return
      reveal(step.prompt)
      await speakText(`${step.prompt} Begin speaking when you hear this sound.`, stepToken, 0.94)
    }

    if (activeStepTokenRef.current !== stepToken || !mountedRef.current) return

    setPhaseSync('BEEP')
    setTimerCaptionTop('Chime')
    setExaminerCaption('CHIME — Start speaking now!')
    await playLoudStartChime()
    if (activeStepTokenRef.current !== stepToken || !mountedRef.current) return

    setPhaseSync('RECORDING')
    stepStartTimeRef.current = Date.now()
    setNextBtnDisabled(false)
    setTimerCaptionTop('Recording')
    setTimerHelperNote('Click below to submit early and move to the next question.')
    setStageStatusText('Recording...')

    const streamReady =
      mediaStreamRef.current &&
      mediaStreamRef.current.active &&
      mediaStreamRef.current.getAudioTracks().some((t) => t.readyState === 'live')

    if (!streamReady) {
      await acquirePersistentMicrophone()
    }

    const finalStreamReady =
      micAvailableRef.current &&
      mediaStreamRef.current &&
      mediaStreamRef.current.active &&
      mediaStreamRef.current.getAudioTracks().some((t) => t.readyState === 'live')

    setShowRecordingMonitor(true)
    const hasSpeechRec = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
    if (finalStreamReady) {
      startRecordingForStep()
      if (hasSpeechRec) {
        setLiveTranscriptUI('Listening... speak in English now.')
        startBrowserSpeechRecognition(stepToken)
      } else {
        setLiveTranscriptUI('Voice audio is recording (live English subtitles require Chrome or Edge).')
      }
      startRmsMonitoring()
    } else {
      setAudioLevelLabel('Mic blocked')
      setLiveTranscriptUI('Microphone is blocked. Allow microphone permission in browser settings and click "Retry Mic".')
    }

    let remaining = step.duration
    setSecondsRemaining(remaining)

    timerIntervalRef.current = setInterval(async () => {
      if (activeStepTokenRef.current !== stepToken || phaseRef.current !== 'RECORDING') return
      remaining -= 1
      setSecondsRemaining(Math.max(0, remaining))
      if (remaining <= 0) {
        clearInterval(timerIntervalRef.current)
        await finishStepAndAdvance(stepToken)
      }
    }, 1000)
  }

  const beginTestSession = async () => {
    const cleanName = studentName.trim() || 'Test Taker'
    studentNameRef.current = cleanName
    selectedTestIdRef.current = selectedTestId

    const builtSteps = buildStepsForTest(selectedTestId)
    stepsRef.current = builtSteps
    setSteps(builtSteps)
    currentStepIndexRef.current = 0
    setCurrentStepIndex(0)
    responsesRef.current = []
    setEvaluationResult(null)

    getOrCreateAudioContext()
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices()
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume()
        }
        const silentUnlock = new SpeechSynthesisUtterance(' ')
        silentUnlock.volume = 0
        window.speechSynthesis.speak(silentUnlock)
      } catch (e) {}
    }

    await acquirePersistentMicrophone()
    setView('EXAM')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    await runStep(0)
  }

  const handleRetryMic = async () => {
    const ok = await acquirePersistentMicrophone()
    if (ok) {
      showToast('Microphone enabled.')
      if (phaseRef.current === 'RECORDING') {
        setShowRecordingMonitor(true)
        setAudioLevelLabel('Microphone active...')
        startRecordingForStep()
        startBrowserSpeechRecognition(activeStepTokenRef.current)
        startRmsMonitoring()
      }
    } else {
      showToast('Microphone permission is blocked. Please allow microphone access in your browser.')
    }
  }

  const handleRetake = () => {
    activeStepTokenRef.current += 1
    clearInterval(timerIntervalRef.current)
    clearInterval(rmsIntervalRef.current)
    clearSpeechTimers()
    stopBrowserSpeechRecognition()
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel()
      } catch (e) {}
    }
    setPhaseSync('IDLE')
    setView('WELCOME')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const exportReportTxt = () => {
    const res = evaluationResult
    if (!res) return
    const testCode = formatTestCode(res.testId)
    const p1c = res.part1CriteriaAvg
    const p2c = res.part2Criteria
    const col = (v) => String(v).padEnd(13, ' ')

    const lines = [
      '====================================================================',
      `A2.1 SPEAKING TEST – TIẾNG ANH 1 (TEST ${testCode})`,
      '====================================================================',
      `Student Name: ${res.studentName}`,
      `Marks: ${res.totalMarksOutOf10.toFixed(2)} / 10`,
      `Completed: ${res.completedAt}`,
      '',
      'Part 1.',
      '| Pronunciation | Content       | Grammar       | Vocabulary    | Organization  | Total         |',
      `| ${col(p1c.pronunciation.toFixed(2))} | ${col(p1c.content.toFixed(2))} | ${col(p1c.grammar.toFixed(2))} | ${col(p1c.vocabulary.toFixed(2))} | ${col(p1c.organization.toFixed(2))} | ${col(res.part1Total.toFixed(2) + ' / 5')} |`,
      '',
      'Part 2',
      '| Pronunciation | Content       | Grammar       | Vocabulary    | Organization  | Total         |',
      `| ${col(p2c.pronunciation.toFixed(2))} | ${col(p2c.content.toFixed(2))} | ${col(p2c.grammar.toFixed(2))} | ${col(p2c.vocabulary.toFixed(2))} | ${col(p2c.organization.toFixed(2))} | ${col(res.part2Total.toFixed(2) + ' / 5')} |`,
      '',
      '====================================================================',
      'DETAILED ERROR BREAKDOWN & CEFR A2.1 MODEL ANSWERS',
      '====================================================================',
      '',
      ...res.part1Questions.flatMap((q, i) => [
        `[Part 1 - Question ${i + 1}] ${q.step.prompt}`,
        `Question Score: ${q.questionScore.toFixed(2)} / 5 (Pronunciation: ${q.criteria.pronunciation.toFixed(1)}/5 | Content: ${q.criteria.content.toFixed(1)}/5 | Grammar: ${q.criteria.grammar.toFixed(1)}/5 | Vocabulary: ${q.criteria.vocabulary.toFixed(1)}/5 | Organization: ${q.criteria.organization.toFixed(1)}/5)`,
        `Recognized Speech Transcript: "${q.transcript}"`,
        `Detailed Error Analysis:\n${q.detailedErrors}`,
        `Suggested Model Answer (CEFR A2.1): "${q.sampleAnswer}"`,
        '--------------------------------------------------------------------'
      ]),
      `[Part 2 - Extended Response] ${res.part2Question.step.prompt}`,
      `Part 2 Total: ${res.part2Total.toFixed(2)} / 5 (Pronunciation: ${p2c.pronunciation.toFixed(1)}/5 | Content: ${p2c.content.toFixed(1)}/5 | Grammar: ${p2c.grammar.toFixed(1)}/5 | Vocabulary: ${p2c.vocabulary.toFixed(1)}/5 | Organization: ${p2c.organization.toFixed(1)}/5)`,
      `Recognized Speech Transcript: "${res.part2Question.transcript}"`,
      `Detailed Error Analysis:\n${res.part2Question.detailedErrors}`,
      `Suggested Model Answer (CEFR A2.1): "${res.part2Question.sampleAnswer}"`,
      '===================================================================='
    ]

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `A2_1_Speaking_Test${testCode}_${res.studentName.replace(/\s+/g, '_')}_ScoreReport.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const currentStep = steps[currentStepIndex] || {
    part: 1,
    questionNumber: 1,
    duration: 20,
    label: 'Part 1 • Question 1 of 4',
    partTitle: 'PART 1 – Giving Information',
    prompt: ''
  }
  const timerRatio = currentStep.duration > 0 ? Math.max(0, secondsRemaining) / currentStep.duration : 0
  const timerDashOffset = CIRCLE_CIRCUMFERENCE * (1 - timerRatio)
  const testCode = formatTestCode(selectedTestId)

  return (
    <div className={isMobileMode ? 'w-full px-3 py-4 pb-16' : 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-16'}>
      <style>{`
        .speaking-ring-progress {
          transition: stroke-dashoffset 0.25s linear, stroke 0.3s ease;
          transform: rotate(-90deg);
          transform-origin: 50% 50%;
        }
        @keyframes speakingFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .speaking-question-reveal {
          animation: speakingFadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes speakingEqBounce {
          0%, 100% { height: 6px; }
          50% { height: 20px; }
        }
        .speaking-eq-1 { animation: speakingEqBounce 0.75s ease-in-out infinite 0.0s; }
        .speaking-eq-2 { animation: speakingEqBounce 0.75s ease-in-out infinite 0.15s; }
        .speaking-eq-3 { animation: speakingEqBounce 0.75s ease-in-out infinite 0.30s; }
        .speaking-eq-4 { animation: speakingEqBounce 0.75s ease-in-out infinite 0.45s; }
        .speaking-eq-paused .speaking-eq-1,
        .speaking-eq-paused .speaking-eq-2,
        .speaking-eq-paused .speaking-eq-3,
        .speaking-eq-paused .speaking-eq-4 {
          animation: none;
          height: 6px;
        }
      `}</style>

      {/* Top Navigation & Status */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm rounded-xl border border-slate-200 shadow-xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Về danh sách đề</span>
        </button>

        <div className="flex items-center gap-2">
          {view !== 'WELCOME' && (
            <>
              <span className="hidden sm:inline-block text-xs font-medium text-slate-500 truncate max-w-[180px]">
                {studentName.trim() || 'Test Taker'}
              </span>
              <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                Test {testCode}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Microphone Warning Banner */}
      {micBannerMsg && (
        <div className="mb-5 rounded-2xl bg-rose-600 text-white px-4 py-3.5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs sm:text-sm leading-relaxed">
            <span className="font-bold">Microphone Notice: </span>
            <span>{micBannerMsg}</span>
          </div>
          <button
            type="button"
            onClick={handleRetryMic}
            className="px-3.5 py-2 text-xs font-bold rounded-xl bg-white text-rose-700 hover:bg-rose-50 transition cursor-pointer shrink-0"
          >
            Retry Mic
          </button>
        </div>
      )}

      {/* Toast */}
      {toastMsg && (
        <div className="fixed bottom-16 right-4 z-50 max-w-sm bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-xl shadow-lg">
          {toastMsg}
        </div>
      )}

      {/* VIEW 1: WELCOME */}
      {view === 'WELCOME' && (
        <section className="w-full max-w-lg mx-auto bg-white rounded-3xl border border-rose-200 shadow-card overflow-hidden">
          <div className="bg-gradient-to-r from-rose-600 to-red-600 px-6 sm:px-8 py-6 text-white">
            <div className="text-xs font-semibold uppercase tracking-widest text-rose-100 mb-1">
              Tiếng Anh 1 • CEFR Level A2.1
            </div>
            <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight flex items-center gap-2">
              <Mic className="w-6 h-6 shrink-0" />
              <span>A2.1 SPEAKING TEST</span>
            </h1>
            <p className="text-xs sm:text-sm text-rose-100 mt-1.5 leading-relaxed">
              Part 1: Giving Information (4 × 20s) • Part 2: Extended Response (60s)
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            <div>
              <label htmlFor="speakingStudentName" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                Student Name
              </label>
              <input
                id="speakingStudentName"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter student full name..."
                className="w-full rounded-xl border border-rose-200 bg-rose-50/40 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition"
              />
            </div>

            <div>
              <label htmlFor="speakingTestSelect" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                Select Test (Test 01 – Test 25)
              </label>
              <select
                id="speakingTestSelect"
                value={selectedTestId}
                onChange={(e) => setSelectedTestId(parseInt(e.target.value, 10) || 1)}
                className="w-full rounded-xl border border-rose-200 bg-rose-50/40 px-4 py-3 text-sm font-semibold text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition cursor-pointer"
              >
                {Array.from({ length: 25 }, (_, i) => i + 1).map((num) => (
                  <option key={num} value={num}>
                    Test {formatTestCode(num)}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={beginTestSession}
                className="w-full py-3.5 px-6 rounded-2xl bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-bold text-base shadow-sm transition cursor-pointer"
              >
                Start Speaking Test
              </button>
              <p className="text-center text-xs text-slate-400 mt-3">
                Tap once to unlock examiner audio and keep your microphone active for the session.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* VIEW 2: EXAM */}
      {view === 'EXAM' && (
        <section className="w-full bg-white rounded-3xl border border-rose-200 shadow-card overflow-hidden">
          <div className="px-5 sm:px-8 py-4 bg-rose-50/70 border-b border-rose-200/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-lg bg-rose-600 text-white">
                TEST {testCode}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-700">{currentStep.partTitle}</span>
            </div>

            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold ${
                phase === 'RECORDING'
                  ? 'bg-rose-600 text-white'
                  : 'bg-white text-rose-700 border border-rose-200'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  phase === 'RECORDING' ? 'bg-white animate-ping' : 'bg-rose-600'
                }`}
              />
              <span>{stageStatusText}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px] sm:min-h-[420px]">
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-rose-100">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-rose-600 mb-3">
                  {currentStep.label}
                </div>

                <h2 className="speaking-question-reveal text-2xl sm:text-3xl font-bold text-slate-900 leading-snug tracking-tight">
                  {revealedPrompt || currentStep.prompt}
                </h2>
              </div>

              <div className="mt-8 space-y-3">
                <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200/70 flex items-center gap-3">
                  <div
                    className={`flex items-end gap-1 h-5 shrink-0 ${examinerSpeaking ? '' : 'speaking-eq-paused'}`}
                    aria-hidden="true"
                  >
                    <span className="w-1 bg-rose-600 rounded-full speaking-eq-1" />
                    <span className="w-1 bg-rose-600 rounded-full speaking-eq-2" />
                    <span className="w-1 bg-rose-600 rounded-full speaking-eq-3" />
                    <span className="w-1 bg-rose-600 rounded-full speaking-eq-4" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-snug">{examinerCaption}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 bg-rose-50/30 flex flex-col items-center justify-center text-center">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center mb-6">
                <svg className="w-full h-full" viewBox="0 0 180 180">
                  <circle cx="90" cy="90" r="76" fill="none" stroke="#FFE4E6" strokeWidth="10" />
                  <circle
                    cx="90"
                    cy="90"
                    r="76"
                    fill="none"
                    stroke={secondsRemaining <= 5 && phase === 'RECORDING' ? '#DC2626' : '#E11D48'}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={CIRCLE_CIRCUMFERENCE}
                    strokeDashoffset={timerDashOffset}
                    className="speaking-ring-progress"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-rose-500 mb-1">
                    {timerCaptionTop}
                  </span>
                  <span className="text-5xl sm:text-6xl font-bold text-slate-900 tabular-nums tracking-tight">
                    {Math.max(0, secondsRemaining)}
                  </span>
                  <span className="text-xs font-medium text-slate-500 mt-1">seconds</span>
                </div>
              </div>

              <div className="w-full max-w-xs space-y-2.5">
                <button
                  type="button"
                  disabled={nextBtnDisabled}
                  onClick={() => finishStepAndAdvance()}
                  className="w-full py-3 px-5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-rose-100 disabled:text-rose-300 text-white text-sm font-bold transition cursor-pointer disabled:cursor-not-allowed shadow-sm disabled:shadow-none"
                >
                  Submit &amp; Next Question
                </button>
                <p className="text-xs text-slate-500">{timerHelperNote}</p>
              </div>
            </div>
          </div>

          {/* Bottom Live English Subtitles Status Bar */}
          <div className="bg-slate-900 text-white px-5 sm:px-8 py-4 border-t border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                    phase === 'RECORDING'
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-800 text-slate-300 border border-slate-700'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      phase === 'RECORDING' ? 'bg-white animate-pulse' : 'bg-slate-400'
                    }`}
                  />
                  {phase === 'RECORDING' ? 'Live EN Subtitles' : 'Standby'}
                </span>
                <span className="text-xs font-semibold text-slate-300">
                  Phụ đề tiếng Anh những từ bạn nói
                </span>
              </div>
              <span className="text-xs font-semibold text-rose-300">
                {phase === 'RECORDING' ? audioLevelLabel : 'Wait for chime'}
              </span>
            </div>
            <p
              aria-live="polite"
              className={`text-sm sm:text-base leading-relaxed min-h-[24px] ${
                phase === 'RECORDING' && liveTranscriptRef.current
                  ? 'text-white font-medium'
                  : 'text-slate-400 italic'
              }`}
            >
              {liveTranscriptUI}
            </p>
          </div>

          <div className="px-6 py-4 bg-rose-50/70 border-t border-rose-200/80 flex flex-col items-center justify-center gap-2">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-800">
              {currentStep.part === 1 ? 'Part 1' : 'Part 2'}
            </div>
            <div className="flex items-center gap-3" aria-label="Question progress">
              {steps.map((s, idx) => (
                <span
                  key={idx}
                  className={`inline-block rounded-full transition-all duration-200 ${
                    idx === currentStepIndex
                      ? 'w-4 h-4 bg-rose-600 ring-4 ring-rose-200'
                      : idx < currentStepIndex
                      ? 'w-3 h-3 bg-rose-300'
                      : 'w-3 h-3 bg-rose-100 border border-rose-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* VIEW 3: EVALUATING */}
      {view === 'EVALUATING' && (
        <section className="w-full max-w-md mx-auto bg-white rounded-3xl border border-rose-200 shadow-card p-8 sm:p-10 text-center">
          <div className="w-12 h-12 mx-auto mb-5 rounded-full border-4 border-rose-100 border-t-rose-600 animate-spin" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">Evaluating Speech &amp; Generating Report</h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            Analyzing your recordings across Pronunciation, Content, Grammar, Vocabulary, and Organization, with detailed error feedback and CEFR A2.1 model answers...
          </p>
        </section>
      )}

      {/* VIEW 4: RESULTS */}
      {view === 'RESULTS' && evaluationResult && (
        <section className="w-full space-y-6">
          <div className="bg-white rounded-3xl border border-rose-200 shadow-card p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-rose-100">
              <div className="space-y-1.5">
                <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider">
                  Detailed Speaking Evaluation Report (CEFR A2.1)
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight pt-1">
                  A2.1 SPEAKING TEST (TEST {formatTestCode(evaluationResult.testId)})
                </h1>
                <p className="text-base sm:text-lg font-bold text-slate-900">
                  Student Name: {evaluationResult.studentName}
                </p>
                <p className="text-xs text-slate-500">Completed: {evaluationResult.completedAt}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 bg-white hover:bg-rose-50 text-slate-700 text-xs font-bold transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Report</span>
                </button>
                <button
                  type="button"
                  onClick={exportReportTxt}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition cursor-pointer shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Report (.txt)</span>
                </button>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake / Choose Test</span>
                </button>
              </div>
            </div>

            <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-rose-100">Overall Exam Result</div>
                <div className="text-3xl sm:text-4xl font-bold tracking-tight mt-0.5 tabular-nums">
                  Marks: {evaluationResult.totalMarksOutOf10.toFixed(2)} / 10
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm">
                <div className="px-3.5 py-2 rounded-xl bg-white/15 border border-white/20">
                  <span className="text-rose-100">Part 1:</span>
                  <span className="font-bold tabular-nums ml-1">{evaluationResult.part1Total.toFixed(2)}</span>
                  <span className="text-rose-100">/ 5</span>
                </div>
                <div className="px-3.5 py-2 rounded-xl bg-white/15 border border-white/20">
                  <span className="text-rose-100">Part 2:</span>
                  <span className="font-bold tabular-nums ml-1">{evaluationResult.part2Total.toFixed(2)}</span>
                  <span className="text-rose-100">/ 5</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-rose-700 mb-2">
                  Part 1 — Giving Information (Average Score)
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-rose-200">
                  <table className="w-full text-center text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-rose-50 text-slate-700 font-bold border-b border-rose-200">
                        <th className="py-2.5 px-3 border-r border-rose-100">Pronunciation</th>
                        <th className="py-2.5 px-3 border-r border-rose-100">Content</th>
                        <th className="py-2.5 px-3 border-r border-rose-100">Grammar</th>
                        <th className="py-2.5 px-3 border-r border-rose-100">Vocabulary</th>
                        <th className="py-2.5 px-3 border-r border-rose-100">Organization</th>
                        <th className="py-2.5 px-3 text-rose-700">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white font-semibold text-slate-800 tabular-nums">
                        <td className="py-3.5 px-3 border-r border-rose-100">{evaluationResult.part1CriteriaAvg.pronunciation.toFixed(2)} / 5</td>
                        <td className="py-3.5 px-3 border-r border-rose-100">{evaluationResult.part1CriteriaAvg.content.toFixed(2)} / 5</td>
                        <td className="py-3.5 px-3 border-r border-rose-100">{evaluationResult.part1CriteriaAvg.grammar.toFixed(2)} / 5</td>
                        <td className="py-3.5 px-3 border-r border-rose-100">{evaluationResult.part1CriteriaAvg.vocabulary.toFixed(2)} / 5</td>
                        <td className="py-3.5 px-3 border-r border-rose-100">{evaluationResult.part1CriteriaAvg.organization.toFixed(2)} / 5</td>
                        <td className="py-3.5 px-3 font-bold text-rose-700 bg-rose-50/60">{evaluationResult.part1Total.toFixed(2)} / 5</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-rose-700 mb-2">
                  Part 2 — Extended Response
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-rose-200">
                  <table className="w-full text-center text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-rose-50 text-slate-700 font-bold border-b border-rose-200">
                        <th className="py-2.5 px-3 border-r border-rose-100">Pronunciation</th>
                        <th className="py-2.5 px-3 border-r border-rose-100">Content</th>
                        <th className="py-2.5 px-3 border-r border-rose-100">Grammar</th>
                        <th className="py-2.5 px-3 border-r border-rose-100">Vocabulary</th>
                        <th className="py-2.5 px-3 border-r border-rose-100">Organization</th>
                        <th className="py-2.5 px-3 text-rose-700">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white font-semibold text-slate-800 tabular-nums">
                        <td className="py-3.5 px-3 border-r border-rose-100">{evaluationResult.part2Criteria.pronunciation.toFixed(2)} / 5</td>
                        <td className="py-3.5 px-3 border-r border-rose-100">{evaluationResult.part2Criteria.content.toFixed(2)} / 5</td>
                        <td className="py-3.5 px-3 border-r border-rose-100">{evaluationResult.part2Criteria.grammar.toFixed(2)} / 5</td>
                        <td className="py-3.5 px-3 border-r border-rose-100">{evaluationResult.part2Criteria.vocabulary.toFixed(2)} / 5</td>
                        <td className="py-3.5 px-3 border-r border-rose-100">{evaluationResult.part2Criteria.organization.toFixed(2)} / 5</td>
                        <td className="py-3.5 px-3 font-bold text-rose-700 bg-rose-50/60">{evaluationResult.part2Total.toFixed(2)} / 5</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 px-1">
              Detailed Error Breakdown &amp; CEFR A2.1 Model Answers — Part 1
            </h2>
            <div className="space-y-4">
              {evaluationResult.part1Questions.map((qItem, idx) => (
                <SpeakingQuestionCard
                  key={idx}
                  qItem={qItem}
                  headingLabel={`Part 1 - Question ${idx + 1}`}
                  testId={evaluationResult.testId}
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 px-1">
              Detailed Error Breakdown &amp; CEFR A2.1 Model Answers — Part 2
            </h2>
            <div className="space-y-4">
              <SpeakingQuestionCard
                qItem={evaluationResult.part2Question}
                headingLabel="Part 2 - Extended Response"
                testId={evaluationResult.testId}
              />
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

function SpeakingQuestionCard({ qItem, headingLabel, testId }) {
  const c = qItem.criteria
  const testCode = formatTestCode(testId)
  const safeFileBase = `A2_1_Test${testCode}_${headingLabel.replace(/[^a-zA-Z0-9]/g, '_')}`

  return (
    <div className="bg-white rounded-2xl border border-rose-200 shadow-card p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-rose-600">{headingLabel}</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5 leading-snug">{qItem.step.prompt}</h3>
        </div>
        <div className="shrink-0 px-3.5 py-1.5 rounded-xl bg-rose-600 text-white text-right self-start">
          <div className="text-[10px] font-bold uppercase tracking-wider text-rose-100">Question Score</div>
          <div className="text-base font-bold tabular-nums">{qItem.questionScore.toFixed(2)} / 5</div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
        <div className="p-2 rounded-xl bg-rose-50/70 border border-rose-100">
          <div className="text-slate-500 font-medium">Pronunciation</div>
          <div className="font-bold text-slate-900 mt-0.5 tabular-nums">{c.pronunciation.toFixed(1)} / 5</div>
        </div>
        <div className="p-2 rounded-xl bg-rose-50/70 border border-rose-100">
          <div className="text-slate-500 font-medium">Content</div>
          <div className="font-bold text-slate-900 mt-0.5 tabular-nums">{c.content.toFixed(1)} / 5</div>
        </div>
        <div className="p-2 rounded-xl bg-rose-50/70 border border-rose-100">
          <div className="text-slate-500 font-medium">Grammar</div>
          <div className="font-bold text-slate-900 mt-0.5 tabular-nums">{c.grammar.toFixed(1)} / 5</div>
        </div>
        <div className="p-2 rounded-xl bg-rose-50/70 border border-rose-100">
          <div className="text-slate-500 font-medium">Vocabulary</div>
          <div className="font-bold text-slate-900 mt-0.5 tabular-nums">{c.vocabulary.toFixed(1)} / 5</div>
        </div>
        <div className="p-2 rounded-xl bg-rose-50/70 border border-rose-100 col-span-2 sm:col-span-1">
          <div className="text-slate-500 font-medium">Organization</div>
          <div className="font-bold text-slate-900 mt-0.5 tabular-nums">{c.organization.toFixed(1)} / 5</div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm">
        <div className="font-bold text-slate-700 mb-1">Recognized Speech Transcript:</div>
        <p className="text-slate-800 italic leading-relaxed">"{qItem.transcript}"</p>
      </div>

      <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200/80 text-xs sm:text-sm">
        <div className="font-bold text-rose-800 mb-1.5">Detailed Error Analysis:</div>
        <div className="text-slate-700 leading-relaxed whitespace-pre-line">{qItem.detailedErrors}</div>
      </div>

      <div className="p-4 rounded-xl bg-rose-50/30 border border-rose-200 text-xs sm:text-sm">
        <div className="font-bold text-slate-900 mb-1.5">Suggested Model Answer (CEFR A2.1 with Linking Words):</div>
        <p className="text-slate-800 leading-relaxed">{renderHighlightedSample(qItem.sampleAnswer)}</p>
      </div>

      {qItem.audioUrl && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-rose-100">
          <audio controls playsInline src={qItem.audioUrl} className="h-9 w-full sm:w-64" />
          <a
            href={qItem.audioUrl}
            download={`${safeFileBase}.${qItem.fileExtension}`}
            className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition text-center shrink-0"
          >
            Download Audio (.{qItem.fileExtension})
          </a>
        </div>
      )}
    </div>
  )
}
