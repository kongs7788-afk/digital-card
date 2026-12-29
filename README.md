# 공민규 조교수 디지털 명함

경운대학교 임상병리학과의 모바일 퍼스트 온라인 명함입니다. HTML5/CSS3/JavaScript만으로 동작하며 별도 서버, 계정, 추적 코드 또는 외부 라이브러리가 없습니다.

**배포 URL:** https://kongs7788-afk.github.io/digital-card/

## GitHub Pages 배포
1. 저장소 설정(Settings) → Pages → Build and deployment에서 Deploy from a branch를 선택합니다.
2. Branch는 main, 폴더는 /(root)를 선택하고 Save를 누릅니다.
3. GitHub Pages의 배포 완료 알림과 위 URL의 정상 표시를 확인합니다.

## 명함 정보 수정
- `index.html`: 한국어 및 영어 이름, 직위, 연락처, 기관 주소와 URL, Open Graph 공유 정보, 화면에 표시되는 문구와 전화·문자·이메일 링크를 수정합니다.
- `contact.vcf`: 연락처 저장용 파일입니다. 동일한 정보를 UTF-8과 CRLF 줄바꿈으로 수정하세요. 전화번호는 국제 형식을 권장합니다.
- `script.js`: 공유·복사용 URL과 명함 제목을 관리합니다.
- `assets/portrait.webp`: 제공된 캐릭터 사진.
- `assets/official-ci.png`: 경운대학교 공식 경운UI 페이지의 국문 시그니처 (출처: https://www.ikw.ac.kr/page/2454/1616.tc).
- `assets/share-card.jpg`: 카카오톡 등 공유 미리보기 이미지. 이름/직위 변경 시 함께 갱신합니다.
- `assets/qr.png`: 배포 URL을 담은 QR코드. URL이 변경되면 새 주소에 맞게 다시 생성해야 합니다.
- `manifest.webmanifest` 및 `assets/icon-*.png`: 홈 화면 이름과 아이콘 설정.

## 기능 및 참고
- 연락처 저장 버튼은 vCard 파일로 전화번호, 학교 이메일, 소속, 직위, 주소와 공식 홈페이지 정보를 제공합니다. 스마트폰의 연락처 앱에서 추가/저장을 확인해야 합니다.
- Web Share API가 지원되지 않는 브라우저에서는 URL 복사 또는 직접 복사로 대체합니다.
- 방문자 데이터 수집 기능, 광고, 제3자 분석 서비스가 없습니다. 공개 GitHub 저장소 및 Pages는 링크를 아는 사람이 열람할 수 있습니다. 검색엔진에 색인하지 않도록 noindex를 지정했으나 접근 제한을 제공하는 것은 아닙니다.
- 홈 화면 추가 기능은 기기/브라우저에 따라 메뉴 이름이 다르며 실제 설치 가능 여부도 달라질 수 있습니다.
