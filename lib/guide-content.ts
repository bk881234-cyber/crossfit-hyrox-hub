import type { GuideBlock } from '@/components/layout/GuideSection'

type Loc = 'ko' | 'en'

export const CALCULATOR_GUIDE: Record<Loc, { title: string; blocks: GuideBlock[] }> = {
  en: {
    title: 'How the 1RM calculator works',
    blocks: [
      {
        heading: 'What is a 1RM?',
        paragraphs: [
          'Your one-rep max (1RM) is the heaviest weight you can lift for a single clean repetition. Testing it directly is tiring and risky, so most athletes estimate it from a lighter set of 2–10 reps.',
        ],
      },
      {
        heading: 'The Epley formula',
        paragraphs: [
          'This calculator uses the Epley formula: 1RM = weight × (1 + reps ÷ 30). For example, 100 kg for 5 reps gives about 117 kg. Estimates are most accurate between 2 and 10 reps; beyond that, fatigue and technique make the result less reliable, so treat it as a training guide rather than a tested max.',
        ],
      },
      {
        heading: 'How to use it',
        items: [
          'Pick Barbell, Dumbbell or Bodyweight mode.',
          'Enter the weight you lifted and choose how many reps you completed.',
          'Read your estimated 1RM and the 60–100% percentage table for programming working sets.',
          'Switch between kg and lb at any time. The converter shows the other unit alongside.',
        ],
      },
      {
        heading: 'Using the percentage table',
        paragraphs: [
          'Most strength programs prescribe loads as a percentage of 1RM: roughly 60–70% for technique and high reps, 75–85% for strength sets of 3–6 reps, and 90%+ for heavy singles. Pair this 1RM calculator with the WOD Library to pick RX weights and scaling for benchmark workouts.',
        ],
      },
      {
        heading: 'Frequently asked questions (FAQ)',
        items: [
          'How accurate is a 1RM calculator? Estimates from 2–6 reps are typically within 2–5% of a true tested max. Above 10 reps, muscular endurance affects the score more than pure strength.',
          'Should I use kg or lb for CrossFit? CrossFit workouts and barbell plates vary by gym—our converter displays both kg and lb side by side so you can load any bar accurately.',
          'Which lifts work best? Barbell Squat, Deadlift, Bench Press, Overhead Press, Clean, and Snatch all work well with this one-rep max calculator.',
        ],
      },
    ],
  },
  ko: {
    title: '1RM 계산기 사용법',
    blocks: [
      {
        heading: '1RM이란?',
        paragraphs: [
          '1RM(원 렙 맥스)은 한 번만 들어 올릴 수 있는 최대 중량입니다. 직접 측정하면 피로와 부상 위험이 커서, 보통 가벼운 무게로 2~10회 수행한 기록으로 추정합니다.',
        ],
      },
      {
        heading: 'Epley 공식',
        paragraphs: [
          '이 계산기는 Epley 공식을 사용합니다: 1RM = 무게 × (1 + 반복 횟수 ÷ 30). 예를 들어 100kg으로 5회를 했다면 약 117kg입니다. 2~10회 구간에서 가장 정확하고, 그보다 많으면 피로와 자세 영향으로 오차가 커지므로 실제 측정값이 아니라 훈련 가이드로 활용하세요.',
        ],
      },
      {
        heading: '사용 방법',
        items: [
          '바벨, 덤벨, 맨몸 중 모드를 선택합니다.',
          '들어 올린 무게를 입력하고 수행한 반복 횟수를 고릅니다.',
          '추정 1RM과 60~100% 퍼센트 테이블을 확인하고 작업 세트 무게로 활용합니다.',
          'kg과 lb는 언제든 전환할 수 있고, 다른 단위로 변환된 값이 함께 표시됩니다.',
        ],
      },
      {
        heading: '퍼센트 테이블 활용',
        paragraphs: [
          '대부분의 근력 프로그램은 1RM의 퍼센트로 무게를 정합니다. 기술 연습과 고반복은 60~70%, 3~6회 근력 세트는 75~85%, 무거운 싱글은 90% 이상이 일반적입니다. WOD 라이브러리와 함께 쓰면 벤치마크 WOD의 RX 중량과 스케일링을 정하는 데 도움이 됩니다.',
        ],
      },
      {
        heading: '자주 묻는 질문 (FAQ)',
        items: [
          '원알엠(1RM) 계산기는 얼마나 정확한가요? 2~6회 반복 기록으로 추정한 값은 실제 1RM과 보통 2~5% 이내로 비슷합니다. 10회를 넘어가면 순수 근력보다 근지구력 영향이 커지므로 참고용으로 보세요.',
          '크로스핏에서는 kg과 lb 중 어떤 단위를 쓰나요? 국내 박스도 바벨·플레이트가 lb 기준인 경우가 많습니다. 상단에서 kg/lb를 전환하면 반대 단위 변환값이 함께 표시되어 PR 계산기로 바로 활용할 수 있습니다.',
          '어떤 종목에 쓰면 좋나요? 백 스쿼트, 데드리프트, 벤치프레스, 오버헤드 프레스, 클린, 스내치 같은 주요 바벨 리프트의 훈련 중량 산출에 가장 잘 맞습니다.',
        ],
      },
    ],
  },
}

export const TIMER_GUIDE: Record<Loc, { title: string; blocks: GuideBlock[] }> = {
  en: {
    title: 'WOD timer modes explained',
    blocks: [
      {
        heading: 'AMRAP — As Many Rounds As Possible',
        paragraphs: ['Set a time cap and complete as many rounds or reps as you can. Your score is the total rounds plus extra reps when the clock ends.'],
      },
      {
        heading: 'EMOM — Every Minute On the Minute',
        paragraphs: ['At the start of every minute you perform a set task, then rest for whatever time is left in that minute. A faster set means more rest.'],
      },
      {
        heading: 'Tabata',
        paragraphs: ['The classic Tabata protocol is 20 seconds of all-out work and 10 seconds of rest, repeated for 8 rounds (4 minutes). It is a very high-intensity interval format.'],
      },
      {
        heading: 'For Time',
        paragraphs: ['Finish a prescribed amount of work as fast as possible. The clock counts up and you stop it when you are done, which is how benchmark WODs such as Fran and Grace are scored.'],
      },
      {
        heading: 'Interval',
        paragraphs: ['Alternate work and rest periods that you set yourself, for as many rounds as you choose. Useful for HYROX-style running and station practice.'],
      },
      {
        heading: 'Handy features',
        items: [
          'A 10-second countdown before the clock starts so you can get into position.',
          'Sound alerts for the final seconds and each new round.',
          'Screen wake lock keeps the display on during a workout on most mobile browsers.',
        ],
      },
      {
        heading: 'FAQ — EMOM timer online & AMRAP timer',
        items: [
          'How does an EMOM timer online work? Choose EMOM mode, set your minute interval and total rounds, and the timer beeps at the start of every minute so you never lose track of rest.',
          'What is a typical AMRAP timer setup? Most CrossFit AMRAP workouts run 10, 12, 15, or 20 minutes. Pick a preset or enter custom minutes and hit start.',
          'Can I use this for Tabata and HYROX intervals? Yes—switch to Tabata (20s work / 10s rest × 8) or Interval mode for custom work-to-rest ratios.',
        ],
      },
    ],
  },
  ko: {
    title: 'WOD 타이머 모드 설명',
    blocks: [
      {
        heading: 'AMRAP — 제한 시간 내 최대 라운드',
        paragraphs: ['정해진 시간 안에 최대한 많은 라운드나 반복을 수행합니다. 시간이 끝났을 때의 완료 라운드와 추가 반복 수가 기록입니다.'],
      },
      {
        heading: 'EMOM — 매 분 시작',
        paragraphs: ['매 분이 시작될 때 정해진 동작을 수행하고, 그 분이 끝날 때까지 남은 시간은 휴식합니다. 빨리 끝낼수록 휴식이 길어집니다.'],
      },
      {
        heading: 'Tabata',
        paragraphs: ['20초 운동, 10초 휴식을 8라운드(4분) 반복하는 고강도 인터벌 프로토콜입니다.'],
      },
      {
        heading: 'For Time',
        paragraphs: ['정해진 운동량을 최대한 빨리 끝내는 방식입니다. 시계가 올라가고 완료하는 순간 멈추며, Fran·Grace 같은 벤치마크 WOD가 이 방식으로 기록됩니다.'],
      },
      {
        heading: 'Interval',
        paragraphs: ['운동 시간과 휴식 시간을 직접 정해 원하는 라운드 수만큼 반복합니다. HYROX 러닝·스테이션 연습에 활용하기 좋습니다.'],
      },
      {
        heading: '편의 기능',
        items: [
          '시작 전 10초 카운트다운으로 준비 자세를 잡을 수 있습니다.',
          '마지막 몇 초와 새 라운드마다 소리로 알려줍니다.',
          '대부분의 모바일 브라우저에서 화면이 꺼지지 않도록 유지합니다.',
        ],
      },
      {
        heading: '자주 묻는 질문 (FAQ) — EMOM · AMRAP · 타바타 타이머',
        items: [
          '온라인 EMOM 타이머는 어떻게 쓰나요? EMOM 모드를 선택하고 1분 간격과 총 라운드 수를 지정하면 매 분 시작마다 알림음이 울려 별도 시계를 보지 않고도 휴식과 시작 타이밍을 맞출 수 있습니다.',
          'AMRAP 타이머는 보통 몇 분으로 설정하나요? 크로스핏 벤치마크에서는 10분, 12분, 15분, 20분(Cindy 등)을 가장 많이 씁니다. 프리셋이나 직접 입력으로 바로 시작할 수 있습니다.',
          '타바타나 HYROX 인터벌 훈련에도 쓸 수 있나요? 네. 기본 타바타(20초 운동 / 10초 휴식 × 8라운드)는 물론 Interval 모드에서 러닝·스테이션 비율을 자유롭게 설정할 수 있습니다.',
        ],
      },
    ],
  },
}

export const PR_GUIDE: Record<Loc, { title: string; blocks: GuideBlock[] }> = {
  en: {
    title: 'About the PR tracker',
    blocks: [
      {
        heading: 'Track your personal records',
        paragraphs: [
          'Log your deadlift, back squat, bench press and other max lifts, and see a 6-month trend chart so you can tell whether your strength is actually progressing. Your records are saved to your account, so you can open them from any device after signing in with Google.',
        ],
      },
      {
        heading: 'What you can do',
        items: [
          'Record a new PR with weight, date and unit (kg or lb).',
          'See your current best and recent change for each lift.',
          'View a growth chart over the last six months.',
          'Share a progress card with friends or on social media.',
        ],
      },
      {
        heading: 'Need an estimate first?',
        paragraphs: ['If you have not tested a true max, use the 1RM calculator to estimate it from a lighter set, then log that number here.'],
      },
    ],
  },
  ko: {
    title: 'PR 기록 트래커 소개',
    blocks: [
      {
        heading: '나의 최고 기록 관리',
        paragraphs: [
          '데드리프트, 백 스쿼트, 벤치프레스 등 최대 중량을 기록하고 6개월 추세 그래프로 근력이 실제로 늘고 있는지 확인하세요. 기록은 계정에 저장되어 구글 로그인만 하면 어느 기기에서든 볼 수 있습니다.',
        ],
      },
      {
        heading: '할 수 있는 것',
        items: [
          '무게, 날짜, 단위(kg/lb)와 함께 새 PR을 기록합니다.',
          '종목별 현재 최고 기록과 최근 변화를 확인합니다.',
          '최근 6개월 성장 그래프를 봅니다.',
          '진행 상황 카드를 친구나 SNS에 공유합니다.',
        ],
      },
      {
        heading: '먼저 추정이 필요하다면?',
        paragraphs: ['실제 최대 중량을 측정하지 않았다면 1RM 계산기로 가벼운 세트에서 추정한 뒤 그 값을 여기에 기록하세요.'],
      },
    ],
  },
}

export function wodLibraryGuide(locale: string, counts: { total: number; girl: number; hero: number; open: number }): { title: string; blocks: GuideBlock[] } {
  if (locale === 'en') {
    return {
      title: 'About the WOD Library',
      blocks: [
        {
          heading: `What is in the library`,
          paragraphs: [
            `The library holds ${counts.total} CrossFit workouts: ${counts.girl} Girl WODs, ${counts.hero} Hero WODs and ${counts.open} CrossFit Open workouts. Every workout has its movements, target times, scaling options and tags, and you can jump straight to the built-in timer or log your score.`,
          ],
        },
        {
          heading: 'Girl, Hero and Open WODs',
          items: [
            'Girl WODs (Fran, Grace, Helen, Cindy…) are classic named benchmarks you can repeat to track fitness over time.',
            'Hero WODs (Murph, DT, Michael…) honor service members and first responders and are often long and demanding.',
            'CrossFit Open workouts come from the annual worldwide online competition, so you can redo past years and compare your score.',
          ],
        },
        {
          heading: 'How to read a workout',
          paragraphs: [
            'Weights are written as men/women (for example 43 kg/30 kg) and describe the RX standard. If you cannot move RX with good form, use the scaling options on each WOD page: lighter loads, easier movement variations or fewer reps.',
            'Target times show rough levels such as Elite, Competitive and Recreational. Treat them as guidelines. A good first goal is simply to finish with solid technique and then beat your own time.',
          ],
        },
        {
          heading: 'Finding the right WOD',
          items: [
            'Use the search box to find a workout by name (such as Murph WOD, Fran WOD, or Cindy), movement, or tag.',
            'Filter by category (Girl, Hero, Open) or by the equipment you have.',
            'Open a WOD to see pacing strategies, scaling options, and related workouts that share the same movements.',
          ],
        },
      ],
    }
  }
  return {
    title: 'WOD 라이브러리 소개',
    blocks: [
      {
        heading: '라이브러리 구성',
        paragraphs: [
          `총 ${counts.total}개의 크로스핏 워크아웃을 담고 있습니다. Girl WOD ${counts.girl}개, Hero WOD ${counts.hero}개, 크로스핏 오픈 워크아웃 ${counts.open}개이고, 각 워크아웃마다 동작, 목표 기록, 스케일링 옵션, 태그를 확인하고 바로 타이머를 켜거나 기록을 남길 수 있습니다.`,
        ],
      },
      {
        heading: 'Girl · Hero · Open WOD',
        items: [
          'Girl WOD(Fran, Grace, Helen, Cindy 등)는 반복해서 체력 변화를 확인하는 대표적인 벤치마크입니다.',
          'Hero WOD(Murph, DT, Michael 등)는 군인과 소방관 등을 기리는 워크아웃으로 길고 힘든 경우가 많습니다.',
          '크로스핏 오픈 워크아웃은 매년 열리는 전 세계 온라인 대회에서 나온 것이라, 지난 시즌 워크아웃을 다시 해보며 기록을 비교할 수 있습니다.',
        ],
      },
      {
        heading: '워크아웃 읽는 법',
        paragraphs: [
          '무게는 남자/여자 순서로 적혀 있고(예: 43kg/30kg) RX 기준을 뜻합니다. 좋은 자세로 RX를 소화하기 어렵다면 각 WOD 페이지의 스케일링 옵션(더 가벼운 무게, 쉬운 동작, 더 적은 반복 수)을 활용하세요.',
          '목표 기록은 Elite, Competitive, Recreational 같은 대략의 수준을 보여주는 참고치입니다. 처음에는 올바른 자세로 완주하는 것을 목표로 하고, 그다음 자신의 기록을 넘어서 보세요.',
        ],
      },
      {
        heading: '나에게 맞는 WOD 찾기',
        items: [
          '검색창에서 이름, 동작, 태그로 워크아웃을 찾을 수 있습니다.',
          '카테고리(Girl, Hero, Open)나 가지고 있는 장비로 걸러서 볼 수 있습니다.',
          'WOD 페이지를 열면 같은 동작이 들어간 비슷한 WOD도 함께 볼 수 있습니다.',
        ],
      },
    ],
  }
}

export const COMPETITIONS_GUIDE: Record<Loc, { title: string; blocks: GuideBlock[] }> = {
  en: {
    title: 'About the HYROX & CrossFit schedule',
    blocks: [
      {
        heading: 'HYROX 2026–2027 global race calendar',
        paragraphs: [
          'This page tracks the official HYROX 2026 and 2027 schedule worldwide—covering North America, Europe, Asia-Pacific (including Korea), and the Middle East & Africa. Filter by region to check dates, cities, and registration links.',
        ],
      },
      {
        heading: 'CrossFit Open 2027, Quarterfinals & Games',
        paragraphs: [
          'Alongside the HYROX schedule, you can follow the 2027 CrossFit season: the CrossFit Open (registration opens January 7; workouts 27.1–27.3 starting February 17, plus the new 2-person Open Pairs division), Quarterfinals (March 15–22), and the 2027 CrossFit Games in Pamplona, Spain (July 29–August 1), alongside major invitationals like Wodapalooza.',
        ],
      },
      {
        heading: 'Korean CrossFit competitions & ZoneX',
        paragraphs: [
          'Planning a trip or competing in South Korea? Switch to the Korean CrossFit tab for domestic throwdowns such as ZoneX (1:1 matchmaking league), Team of Four, K-Box Rise, Makia, and Battle Crew.',
        ],
      },
    ],
  },
  ko: {
    title: 'HYROX · 크로스핏 대회 일정 안내',
    blocks: [
      {
        heading: '2026–2027 HYROX 한국 및 해외 일정',
        paragraphs: [
          '한국(인천·서울) 대회와 아시아·유럽·아메리카 등 전 세계 공식 HYROX 일정을 지역별로 필터링해 D-Day와 참가 링크를 한눈에 확인할 수 있습니다.',
        ],
      },
      {
        heading: '2027 크로스핏 오픈 · 쿼터파이널 · 게임즈',
        paragraphs: [
          '전 세계 크로스피터가 참여하는 2027 CrossFit Open(1월 7일 등록 시작, 2월 17일(한국 18일 새벽) 27.1 공개, 2인조 Open Pairs 신설)부터 쿼터파이널(3월 15~22일), 역사상 첫 미국 외 개최인 스페인 팜플로나 2027 크로스핏 게임즈(7월 29일~8월 1일)와 워다팔루자·로그 인비테이셔널까지 공식 일정이 확인된 해외 대회를 함께 안내합니다.',
        ],
      },
      {
        heading: '국내 크로스핏 대회 및 ZoneX 리그',
        paragraphs: [
          '1:1 매치메이킹 리그인 존엑스(ZoneX)를 비롯해 팀오브포, 케이박스라이즈, 마키아, 배틀크루 등 국내 주요 크로스핏 대회의 시즌 일정과 공식 채널 정보를 제공합니다.',
        ],
      },
    ],
  },
}

export const MOVEMENTS_GUIDE: Record<Loc, { title: string; blocks: GuideBlock[] }> = {
  en: {
    title: 'How to use the CrossFit movement guide',
    blocks: [
      {
        heading: 'What are CrossFit movement standards?',
        paragraphs: [
          'CrossFit movement standards define the clear start and finish positions of each repetition—such as hips below parallel on a squat or chin over the bar on a pull-up—so every workout is safe, repeatable, and comparable across gyms.',
        ],
      },
      {
        heading: 'RX vs. Scaling: how to choose your level',
        items: [
          'Start with technique and full range of motion before adding load or kipping speed.',
          'Each movement page includes 3–4 scaling progressions (for example ring rows or banded pull-ups before kipping pull-ups) so beginners can preserve the intended workout stimulus.',
          'Pair these guides with the WOD Library to see which benchmark workouts feature each movement.',
        ],
      },
      {
        heading: 'Frequently asked questions (FAQ)',
        items: [
          'Which CrossFit movements should beginners learn first? Master the air squat, deadlift, strict press, and ring row before progressing to dynamic movements like kipping pull-ups, double-unders, or Olympic lifts.',
          'Why do common faults matter during a WOD? Fatigue breaks down posture first; knowing the top 2–3 faults for each lift helps you self-cue mid-workout and avoid preventable shoulder or lower-back strain.',
          'How do I pick a barbell weight for WOD movements? Use our 1RM calculator to find 60–75% of your max for moderate-rep WODs, and scale down whenever bar speed drops or form breaks.',
        ],
      },
    ],
  },
  ko: {
    title: '크로스핏 무브먼트 가이드 활용법',
    blocks: [
      {
        heading: '크로스핏 동작 기준(Movement Standards)이란?',
        paragraphs: [
          '크로스핏 동작 기준은 스쿼트에서 고관절이 무릎 아래로 내려가는 지점이나 풀업에서 턱이 바를 넘는 순간처럼, 1회 반복(1 Rep)이 인정되는 명확한 시작과 끝 자세를 뜻합니다. 기준을 지키면 부상을 줄이고 기록을 공정하게 비교할 수 있습니다.',
        ],
      },
      {
        heading: 'RX와 스케일링 선택 원칙',
        items: [
          '무게나 키핑 속도를 올리기 전에 정확한 자세와 전체 가동범위(Full ROM)를 먼저 익히세요.',
          '각 동작 페이지마다 초급부터 RX까지 3~4단계 스케일링(예: 링 로우 → 밴드 풀업 → 키핑 풀업)이 정리되어 있어 WOD의 원래 자극을 유지하며 훈련할 수 있습니다.',
          '각 동작 하단의 관련 WOD 목록으로 이동하면 해당 동작이 들어간 대표 벤치마크 WOD를 바로 도전할 수 있습니다.',
        ],
      },
      {
        heading: '자주 묻는 질문 (FAQ)',
        items: [
          '크로스핏 입문자는 어떤 동작부터 배워야 하나요? 에어 스쿼트, 데드리프트, 스트릭트 프레스, 링 로우처럼 기본 근력과 안정성을 만드는 동작을 먼저 익힌 뒤 더블언더·키핑 풀업·역도 동작으로 넘어가는 것이 안전합니다.',
          'WOD 중에 흔한 실수를 미리 알아야 하는 이유는 무엇인가요? 피로가 쌓이면 허리 말림이나 조기 팔 굽힘 같은 습관이 바로 나타납니다. 핵심 실수 2~3가지를 알고 들어가면 스스로 자세를 교정해 어깨·허리 부상을 예방할 수 있습니다.',
          '동작별 바벨 무게는 어떻게 정하나요? 1RM 계산기에서 본인 최대 중량의 60~75%를 참고해 WOD 반복 수에 맞게 조절하고, 자세가 무너지면 즉시 무게를 낮추는 것이 좋습니다.',
        ],
      },
    ],
  },
}
