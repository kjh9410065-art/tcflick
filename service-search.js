/* TCFLiCK 서비스 통합 검색 — 서버 전송 없이 공개 기능 링크를 탐색합니다. */
(()=>{
  'use strict';
  const catalog=[
    ['퇴직금 계산','NOVIQ · 노빅','근속기간과 평균임금으로 예상 퇴직금을 계산합니다.','https://noviq.tcflick.com/retirement','퇴직금 근속 기간 급여 계산 퇴사'],
    ['연봉 실수령액','NOVIQ · 노빅','연봉과 공제를 기준으로 월 예상 실수령액을 계산합니다.','https://noviq.tcflick.com/salary','급여 월급 세금 연봉 실수령액'],
    ['대출이자 계산','NOVIQ · 노빅','대출 원금·금리·기간을 입력해 상환액을 계산합니다.','https://noviq.tcflick.com/loan','대출 이자 상환 원리금 금리'],
    ['복리 계산','NOVIQ · 노빅','투자 원금과 수익률로 기간별 복리 결과를 계산합니다.','https://noviq.tcflick.com/compound-interest','복리 투자 저축 이자'],
    ['판매 마진 계산','NOVIQ · 노빅','원가와 수수료를 기준으로 판매 마진을 계산합니다.','https://noviq.tcflick.com/sales-margin','온라인 쇼핑몰 판매 수익 원가 순이익'],
    ['부가세 계산','NOVIQ · 노빅','공급가액과 부가세 금액을 계산합니다.','https://noviq.tcflick.com/vat','부가세 부가가치세 세금 사업'],
    ['날짜 차이 계산','NOVIQ · 노빅','두 날짜 사이의 기간과 일수를 계산합니다.','https://noviq.tcflick.com/date-difference','날짜 일수 기간 디데이'],
    ['자동차 이용 방식 진단','MINGKA · 밍카','4가지 질문으로 장기렌트·리스 이용 방식을 비교해 봅니다.','https://mingka.tcflick.com/','자동차 장기렌트 리스 차량 진단'],
    ['자동차 구매·렌트·리스 총비용 비교','MINGKA · 밍카','입력 조건으로 여러 차량 이용 방식의 예상 총비용을 비교합니다.','https://mingka.tcflick.com/total-cost-compare.html','자동차 장기렌트 리스 구매 월비용 총비용'],
    ['AI 도구 추천','NERDING · 너딩','작업 목적·예산·난이도로 AI 도구를 추천받습니다.','https://nerding.tcflick.com/recommend','ai 인공지능 도구 추천 무료 프로그램'],
    ['AI 도구 비교','NERDING · 너딩','선택한 AI 서비스를 비교합니다.','https://nerding.tcflick.com/compare','ai 인공지능 성능 서비스 비교'],
    ['AI 비용 계산','NERDING · 너딩','AI 모델 사용 비용을 추정하는 도구를 이용합니다.','https://nerding.tcflick.com/tools/ai-cost-calculator','ai api 토큰 모델 비용 요금'],
    ['QR코드 만들기','NERDING · 너딩','URL 등을 QR코드로 만드는 무료 개발 도구입니다.','https://nerding.tcflick.com/tools/qr','qr 큐알 코드 링크 생성'],
    ['공연 일정·예매정보 찾기','MOVOKA · 모보카','뮤지컬·콘서트·연극 등의 공연 정보와 공식 예매 경로를 확인합니다.','https://movoka.tcflick.com/','공연 공연장 뮤지컬 연극 콘서트 티켓 클래식 날짜'],
    ['문서 양식 작성·인쇄','문서담','사직서·위임장·회의록 등의 문서를 선택해 작성하고 인쇄합니다.','https://munsudam.tcflick.com/','문서 양식 서류 사직서 위임장 차용증 서식 인쇄'],
    ['이미지 압축·변환·편집','FLiCK Photo · 플릭포토','이미지 용량 줄이기와 JPG·PNG·WebP 변환, 편집 도구를 엽니다.','https://photo.tcflick.com/','사진 이미지 용량 줄이기 압축 jpg png webp 형식 변환'],
    ['사진 자르기·크기 변경','FLiCK Photo · 플릭포토','사진 자르기, 회전, 크기 조절이 가능한 편집기를 엽니다.','https://photo.tcflick.com/','이미지 사진 자르기 크기 조절 회전 편집'],
    ['워터마크·모자이크','FLiCK Photo · 플릭포토','워터마크와 모자이크 도구가 포함된 편집기를 엽니다.','https://photo.tcflick.com/','이미지 사진 로고 워터마크 모자이크 필터']
  ];
  const input=document.getElementById('portfolio-search-input');
  const results=document.getElementById('portfolio-search-results');
  const status=document.getElementById('portfolio-search-status');
  const examples=document.getElementById('portfolio-search-examples');
  if(!input||!results||!status)return;
  const normalize=s=>String(s).normalize('NFKC').toLocaleLowerCase('ko-KR').replace(/[^a-z0-9가-힣]+/g,' ').trim();
  const entries=catalog.map(([name,service,description,url,keywords])=>({name,service,description,url,query:normalize([name,service,description,keywords].join(' '))}));
  function render(){
    const q=normalize(input.value);results.replaceChildren();
    if(!q){status.textContent='검색어를 입력하거나 예시를 선택해 보세요.';return}
    const terms=q.split(/\s+/).filter(Boolean);
    const matches=entries.map(e=>({e,score:(e.query.includes(q)?12:0)+terms.reduce((score,t)=>score+(normalize(e.name).includes(t)?4:e.query.includes(t)?1:0),0)})).filter(x=>terms.every(t=>x.e.query.includes(t))).sort((a,b)=>b.score-a.score).slice(0,7);
    if(!matches.length){status.textContent='일치하는 도구가 없습니다. 다른 단어로 검색해 보세요.';return}
    status.textContent=matches.length+'개 결과 표시';
    for(const {e} of matches){
      const a=document.createElement('a');a.className='portfolio-search-result';a.href=e.url;
      const left=document.createElement('span');left.className='portfolio-result-text';
      const title=document.createElement('strong');title.textContent=e.name;
      const detail=document.createElement('small');detail.textContent=e.description;
      left.append(title,detail);
      const right=document.createElement('span');right.className='portfolio-result-source';right.textContent=e.service+' ↗';
      a.append(left,right);results.append(a);
    }
  }
  input.addEventListener('input',render);
  examples?.addEventListener('click',event=>{
    const b=event.target.closest('[data-example]');
    if(!b)return;input.value=b.dataset.example;render();input.focus();
  });
  render();
})();