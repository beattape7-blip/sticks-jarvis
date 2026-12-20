# STICKS J.A.R.V.I.S.

STICKS Drum Studio 대표 이현도 님의 음성·ERP·AI 비서 PWA.

- 운영 주소: <https://beattape7-blip.github.io/sticks-jarvis/>
- 스틱스 ERP 운영센터 앱(<https://sticks-app-v3.pages.dev/>)과 **다른 주소·다른 앱**으로 분리되어 있어 홈 화면에 각각 따로 설치할 수 있습니다.

## 기능

- 실제 마이크 음성 대화 (무료 Web Speech API · `ko-KR`) — 코어 탭 / "말하기" 버튼 / 데스크탑 `Space` 키, `Esc` 중지·모달 닫기
- 텍스트 입력(입력 버튼)으로 조용한 곳에서도 사용 가능
- 스틱스 ERP 연동(관리자 키 입력): 오늘/내일/다음 수업, 미납, 학생 진도·일지·커리큘럼
- Google Gemini 무료 API 대화형 AI(선택): ERP 실시간 데이터를 참고해 자유 질문에 답변, 최근 대화 4턴 기억
- 메트로놈(40~240 BPM), 시안/골드 테마, 45° 홀로그램 반사, HUD 숨김
- 음성 합성 시 영문 표기는 한글 발음으로 치환(`STICKS J.A.R.V.I.S.` → "스틱스 자비스")

## 홈 화면에 추가(설치)

- **Android Chrome**: 주소 열기 → 오른쪽 위 메뉴(⋮) → "홈 화면에 추가" 또는 "앱 설치"
- **iPhone**: Safari 공유 버튼 → "홈 화면에 추가"
- **데스크탑 Chrome/Edge**: 주소창 오른쪽 설치 아이콘 또는 설정 모달의 "홈 화면에 추가"

## 설정(⚙)

- Apps Script URL: 기본값 자동 입력
- 관리자 키(adminKey): 운영센터 ERP 설정에 입력한 키 — 주소가 달라 자동으로 불러오지 않으므로 한 번만 입력
- Gemini API 키: <https://aistudio.google.com/apikey> 무료 발급. 비우면 키워드 기반 응답으로 동작.

모든 키는 사용자 브라우저의 `localStorage`에만 저장되며 이 저장소에 포함되지 않습니다.
