// 여행 전 할 일과 챙길 물건을 조건(기간·동행·교통·날씨·계절)에 맞춰 만든다. 화면과 무관한 순수 함수.
export function buildChecklist({ days = 1, companion = 'couple', mode = 'car', rainy = false, date = '' } = {}) {
  const month = Number((date || '').slice(5, 7)) || null;
  const before = ['숙소·교통편 예약 확인', '가려는 곳의 영업시간·휴무일 확인', '출발 전날 날씨 다시 확인', '여행 예산 정하기', '함께 가는 사람에게 일정 링크 보내기'];
  if (days >= 2) before.push('숙소 체크인·체크아웃 시간 확인');

  const basic = ['신분증', '휴대폰·충전기', '보조배터리', '카드·현금', '상비약(소화제·진통제·밴드)', '마스크·손소독제'];
  if (days >= 2) basic.push('세면도구', `갈아입을 옷(${days - 1}박 분량)`, '충전 케이블·멀티 어댑터');

  const extra = [];
  if (mode === 'car') extra.push('운전면허증', '차량 점검(타이어·연료·워셔액)', '내비게이션 거치대·차량용 충전기', '하이패스·주차 정산용 카드');
  else extra.push('교통카드(충전 확인)', '가볍게 멘 가방(많이 걷고 환승해요)', '기차·버스 예매 내역 캡처');
  if (rainy) extra.push('우산·우비', '젖은 물건 담을 비닐봉지');
  if ([12, 1, 2].includes(month)) extra.push('핫팩·장갑·목도리', '두꺼운 겉옷');
  else if ([6, 7, 8].includes(month)) extra.push('선크림·모자', '휴대용 선풍기·물병');
  else if (month) extra.push('일교차에 대비한 얇은 겉옷');
  if (companion === 'family') extra.push('아이 간식·물티슈', '아이 여벌 옷', '아이 상비약(평소 쓰는 것)');
  if (companion === 'solo') extra.push('가족·친구에게 일정 공유', '비상 연락처 메모');
  if (companion === 'couple') extra.push('사진 찍을 배터리 여유');

  return [{ title: '출발 전에 할 일', items: before }, { title: '꼭 챙길 것', items: basic }, { title: '이번 여행에 맞춰 더 챙길 것', items: extra }];
}
