/**
 * 해외 크로스핏 대회. 공식 사이트에서 일정이 확인된 것만 싣는다 (확인일 2026-12-28).
 * 새 일정이 공식 발표되면 여기에 추가한다.
 */
export type CrossfitGlobalCategory = 'official' | 'invitational'

export interface CrossfitGlobalEvent {
  id: string
  category: CrossfitGlobalCategory
  name: string
  nameEn: string
  date: string
  endDate: string
  place: string
  placeEn: string
  descKo: string
  descEn: string
  url: string
}

export const CROSSFIT_GLOBAL_EVENTS: CrossfitGlobalEvent[] = [
  {
    id: 'cf-open-2027',
    category: 'official',
    name: '2027 크로스핏 오픈',
    nameEn: '2027 CrossFit Open',
    date: '2027-02-17',
    endDate: '2027-03-08',
    place: '온라인 (전 세계 누구나 참가 · 27.1 스코틀랜드 글래스고 라이브)',
    placeEn: 'Online (open worldwide · 27.1 live from CrossFit Glasgow)',
    descKo: '등록 시작 1/7. 27.1 (2/17~22) · 27.2 (2/24~3/1) · 27.3 (3/3~8) 공개. 2027 시즌부터 와드 공개가 수요일(한국 목요일 새벽)로 앞당겨지고, 2인조 파트너 부문(Open Pairs)이 신설됩니다.',
    descEn: 'Registration opens Jan 7. Workouts 27.1 (Feb 17–22), 27.2 (Feb 24–Mar 1) and 27.3 (Mar 3–8). New for 2027: Wednesday releases and a 2-person Open Pairs division.',
    url: 'https://games.crossfit.com/open/schedule',
  },
  {
    id: 'cf-quarterfinals-2027',
    category: 'official',
    name: '2027 크로스핏 쿼터파이널',
    nameEn: '2027 CrossFit Quarterfinals',
    date: '2027-03-15',
    endDate: '2027-03-22',
    place: '온라인 (오픈 상위 25% 진출)',
    placeEn: 'Online (top 25% from the CrossFit Open)',
    descKo: '오픈 개인전 및 에이지 그룹 상위 25% 선수가 소속 박스에서 치르는 온라인 예선 라운드. 세미파이널 진출권을 두고 경쟁합니다.',
    descEn: 'Online competition window for the top 25% of Individual and Age-Group athletes from the Open, competing locally at affiliates for Semifinals spots.',
    url: 'https://games.crossfit.com/competitions',
  },
  {
    id: 'cf-games-2027',
    category: 'official',
    name: '2027 크로스핏 게임즈',
    nameEn: '2027 CrossFit Games',
    date: '2027-07-29',
    endDate: '2027-08-01',
    place: '스페인 팜플로나 · Navarra Arena',
    placeEn: 'Pamplona, Spain · Navarra Arena',
    descKo: '역사상 최초로 미국 외 지역에서 열리는 크로스핏 게임즈 개인전 파이널. 남녀 각 상위 40명의 엘리트가 세계 최강의 자리를 겨룹니다.',
    descEn: 'The first Individual CrossFit Games ever held outside the United States, featuring the top 40 men and top 40 women at Navarra Arena.',
    url: 'https://games.crossfit.com/games',
  },
  {
    id: 'wodapalooza-2027',
    category: 'invitational',
    name: '워다팔루자 마이애미 비치 2027',
    nameEn: 'Wodapalooza Miami Beach 2027',
    date: '2027-03-11',
    endDate: '2027-03-14',
    place: '미국 플로리다 마이애미 비치 · Lummus Park',
    placeEn: 'Miami Beach, Florida · Lummus Park',
    descKo: '15주년을 맞이하는 북미 대표 크로스핏·피트니스 페스티벌. 엘리트 개인·팀과 커뮤니티 디비전(Rx·Open·Masters·Teens 등)이 함께 열립니다.',
    descEn: 'The 15th-anniversary edition of the premier Miami Beach fitness festival featuring Elite Individuals, Teams, and Community divisions.',
    url: 'https://wodapalooza.com',
  },
  {
    id: 'rogue-invitational-2026',
    category: 'invitational',
    name: '로그 인비테이셔널 2026',
    nameEn: 'Rogue Invitational 2026',
    date: '2026-10-23',
    endDate: '2026-10-25',
    place: '영국 스코틀랜드 애버딘 · P&J Live',
    placeEn: 'Aberdeen, Scotland · P&J Live',
    descKo: '로그 피트니스가 주최하는 초청 인비테이셔널 대회 (8회째).',
    descEn: 'Invitational competition hosted by Rogue Fitness (8th edition).',
    url: 'https://www.roguefitness.com/be/en/invitational',
  },
]

export const CROSSFIT_OFFICIAL_CALENDAR_URL = 'https://games.crossfit.com/competitions'
