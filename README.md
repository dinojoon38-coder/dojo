# web: 친구 테스트용 사이트 (Netlify에 이 폴더를 올려요)

- `index.html`: 소개 페이지 (설치 버튼)
- `play/`: 게임. `tools/build-web.sh`가 `n5-app/www`를 복사해서 만들어요. 직접 고치지 말고 `n5-app/www`를 고친 뒤 스크립트를 다시 돌려요.
- `img/`: 소개 페이지 스크린샷 (`tools/shots.html`로 찍음), 공유 이미지 `og.png`
- `manifest.webmanifest`, `sw.js`: 홈 화면 설치와 오프라인용
- `index.html`의 `__SITE__`는 배포 주소로 바꿔야 카카오톡 미리보기 이미지가 나와요.
