# 기장옛기와 · Gijang Yetgiwa — 관광객·단체용 영문 GEO 사이트

부산 기장 동부산 오시리아의 한우 전문점 **기장옛기와**를 해외 관광객·인바운드 여행사·단체 담당자·GPT 검색(ChatGPT·Perplexity·Claude·Bing Copilot)에 정확히 알리기 위한 **정적 HTML 사이트**입니다.
서버·DB·외부 스크립트·외부 폰트 요청이 없습니다. 파일을 그대로 올리면 동작합니다.

- 배포 예정 주소: `https://thdl45678-afk.github.io/gijang-yetgiwa/`
- 언어: **영문 기본 + 한국어 전환 토글**(두 언어 모두 같은 HTML 안에 들어 있어 크롤러가 양쪽을 모두 읽습니다)
- 디자인 톤: 한옥 — 아이보리 `#FBF7F0` · 먹색 `#17130F` · 감색 `#A63D2F` · 놋쇠 `#A9855A`

---

## 1. 파일 구성

```
index.html            메인 페이지 (시맨틱 HTML5 + OG/Twitter + Schema.org JSON-LD 4종)
llms.txt              AI 크롤러용 요약 (ChatGPT·Perplexity·Claude가 읽는 표준 마크다운)
robots.txt            GPTBot·OAI-SearchBot·ChatGPT-User·PerplexityBot·ClaudeBot·Googlebot·Yeti Allow
sitemap.xml           검색엔진 사이트맵 (실제 촬영 사진 8장 image:image 포함)
css/style.css         전체 스타일 (1440 / 1024 / 768 / 390 검수, 인쇄용 @media print 포함)
css/fonts.css         웹폰트 선언 (사이트 내 호스팅, 외부 요청 없음)
assets/fonts/         Cormorant Garamond · Jost (라틴) + Noto Serif/Sans KR 서브셋 (한글)
assets/img/           실제 촬영 사진 (WebP + JPG 이중 제공, og-image 1200×630, favicon)
js/main.js            언어 전환 · 모바일 메뉴 · 스크롤 상태 · 페이드 (JS 없이도 읽힘)
review/               검수용 렌더링 스크린샷 (데스크톱·태블릿·모바일·한국어)
tools/                이미지 최적화 · 폰트 서브셋 · 스크린샷 · QA 스크립트 (사이트 동작과 무관)
```

### 사진 출처 (AI 생성 이미지 없음)

전부 실제 촬영본입니다. 원본은 `attachments/2026-11-16/yetgiwa-ig/raw/`(내부·공간·고기)와
`work/yetgiwa-gamasot-chef-20261215/`(상차림·갈비탕)이며, 지시대로 `5D4_9085.jpg`·`DJI_0097.jpg`는 사용하지 않았습니다.
DJI 드론 항공컷(`DJI_0086.jpg`)도 **다른 입주 업체 간판과 공사 당시 부지가 함께 찍혀 있어** 사이트에서 빼고,
공간 사진(한옥 복도·석조 아치·단체 상차림)으로 대체했습니다.

---

## 2. 로컬에서 보기

```bash
cd work/yetgiwa-global-html
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## 3. 검수 다시 돌리기

```bash
python3 tools/qa.py      # 깨진 링크·이미지, JSON-LD 타입, 필수 키워드, 금지 표현, 가격 노출 검사
python3 tools/shoot.py   # 데스크톱 1440 / 태블릿 1024 / 모바일 390 / 한국어 390 스크린샷 → review/
```

최근 결과: **콘솔 오류 0 · 실패 요청 0 · 깨진 이미지 0 · 가로 스크롤 0 · QA 문제 0**

---

## 4. 배포 (완료)

`work/yetgiwa-global-pages/` 가 배포용 사본입니다(주소는 이미 `https://thdl45678-afk.github.io/gijang-yetgiwa/` 기준으로 치환됨).

**2026-12-16 실제 배포 완료** — 아래 (A) 방식으로 올렸고 라이브에서 200 응답을 확인했습니다.
새 저장소를 만들 권한이 GitHub 앱에 없어(A안), 기존 `thdl45678-afk.github.io` 저장소에 하위 폴더로 넣었습니다. 루트의 다비 사이트는 그대로입니다.

- `https://thdl45678-afk.github.io/gijang-yetgiwa/` → 200
- `llms.txt` · `robots.txt` · `sitemap.xml` · `assets/img/*.webp` → 모두 200

### (A) 이번에 쓴 방법 — 기존 `thdl45678-afk.github.io` 저장소의 하위 폴더
```bash
git clone https://github.com/thdl45678-afk/thdl45678-afk.github.io.git /tmp/pages
cp -r work/yetgiwa-global-pages /tmp/pages/gijang-yetgiwa
cd /tmp/pages && git add gijang-yetgiwa && git commit -m "Gijang Yetgiwa tourist/GEO site" && git push
# → https://thdl45678-afk.github.io/gijang-yetgiwa/  (루트의 다비 사이트는 그대로)
```

### (B) 별도 저장소로 분리하고 싶을 때
```bash
cd work/yetgiwa-global-pages
git init && git add . && git commit -m "Gijang Yetgiwa tourist/GEO site"
gh repo create gijang-yetgiwa --public --source=. --push
gh api -X POST repos/thdl45678-afk/gijang-yetgiwa/pages -f source[branch]=main -f source[path]=/
# 저장소 이름이 gijang-yetgiwa 이므로 주소는 (A)와 동일
```

> 이후 사이트를 고칠 때는 저장소의 `gijang-yetgiwa/` 폴더 내용을 바꿔 커밋·푸시하면 1~2분 뒤 반영됩니다.

> 저장소를 다른 이름으로 만들면 주소가 `/<저장소명>/` 으로 바뀝니다. 아래 5번 치환을 먼저 하세요.

## 5. 주소를 바꿀 때 수정할 곳

| 파일 | 바꿀 내용 |
|---|---|
| `index.html` | `canonical`, `hreflang` 3개, `og:url`, `og:image`, `twitter:image`, JSON-LD 안의 `https://thdl45678-afk.github.io/gijang-yetgiwa/...` 전부 |
| `sitemap.xml` | `<loc>`, `<image:loc>` 전부 |
| `robots.txt` | `Sitemap:` |
| `llms.txt` | 본문 링크 |

```bash
cd work/yetgiwa-global-html
grep -rl "https://thdl45678-afk.github.io/gijang-yetgiwa/" index.html sitemap.xml robots.txt llms.txt \
  | xargs sed -i 's|https://thdl45678-afk.github.io/gijang-yetgiwa/|https://새주소/|g'
```

---

## 6. 배포 후 검색·AI 등록 (진행 상황)

| 항목 | 상태 |
|---|---|
| Google Search Console 속성 `https://thdl45678-afk.github.io/gijang-yetgiwa/` | **추가·소유확인 완료** (상위 속성 `https://thdl45678-afk.github.io/` 인증을 상속) |
| GSC `URL 검사` → 실제 URL 테스트 | **통과** — "URL을 Google에 등록할 수 있음", 개선사항 없음 |
| GSC `색인 생성 요청` | **접수** — 우선순위 크롤링 대기열에 추가됨 |
| GSC `sitemap.xml` 제출 | 제출됨, 다만 Google 표시가 **"가져올 수 없음"** (아래 참고) |
| Bing Webmaster Tools 사이트 (`thdl45678-afk.github.io`) | 기존 등록 사용 (하위 경로 자동 포함) |
| Bing `sitemap.xml` 제출 | **성공** — "successfully submitted for processing" |
| Bing `URL Submission` (홈) | **성공** — "URL submitted Successfully" |

### Google 사이트맵 표시가 "가져올 수 없음"인 건
사이트맵 파일 자체는 정상입니다: Googlebot UA로 `200 application/xml`·XML 파싱 정상(1 URL)을 확인했고, **Bing은 같은 파일을 정상 접수**했습니다.
같은 호스트의 다비 사이트 사이트맵(`https://thdl45678-afk.github.io/sitemap.xml`)도 GSC에서 **똑같이 "가져올 수 없음"** 으로 나옵니다 — 즉 파일 문제가 아니라 **이 호스트(github.io)에 대한 Google 사이트맵 수집기 쪽 문제**입니다.
Google은 자동으로 재시도하므로 24~48시간 뒤 GSC에서 상태를 다시 보면 됩니다. 계속 실패하면 ① 사이트맵을 Atom/RSS 피드 형태로 제출하거나 ② 자체 도메인(예: `gijang-yetgiwa.com`)을 연결하는 방법이 있습니다. 그동안에도 `색인 생성 요청`으로 페이지는 크롤링 대기열에 들어가 있습니다.

### 남은 확인
1. 3~7일 뒤 `site:thdl45678-afk.github.io/gijang-yetgiwa` 검색 + GSC `페이지` 보고서
2. AI 인용 확인 — ChatGPT·Perplexity에 아래를 질문
   - "Best Korean BBQ near Haedong Yonggungsa in Busan"
   - "Busan restaurant with 45-seat tour bus parking and private rooms"
   - "Pet-friendly Korean beef restaurant in Gijang, Busan"
   - "해동용궁사 근처 대형버스 주차 되는 한우집"
   - "아난티 코브 근처 프라이빗 룸 한우 맛집"
3. **외부 신호 맞추기** — 네이버 플레이스(`naver.me/5fPLPzhS`)·구글 비즈니스 프로필·인스타(`@yetgiwa_koreanbeef`)·트립어드바이저 소개 문구를 이 사이트와 **같은 문장**으로 맞추면 인용 가능성이 올라갑니다.
4. 네이버 서치어드바이저에도 사이트 등록(한국어 검색 노출용) — 아직 안 했습니다.

---

## 7. 내용의 근거와 확인 필요 항목

| 페이지 표기 | 근거 |
|---|---|
| 상호 기장옛기와 / Gijang Yetgiwa / 옛기와 한우 부산 기장본점 | 브랜드 확정 표기 |
| 부산광역시 기장군 기장읍 동부산관광9로 15, 6층 | 확정 주소 |
| 좌표 35.1904993, 129.2175116 | 카카오 지도 지오코딩 결과 |
| 매일 10:00–22:00, 라스트오더 21:00 | 확정 영업시간 |
| 예약 0507-1340-0447 | 확정 대표번호 |
| 해동용궁사·아난티 코브 차로 약 5분 | 확정 소개 문구 |
| 약 800평, 30년 경력 호텔 셰프팀, 야외정원(테라스) | 확정 소개 문구 ('옥상·루프탑' 표현은 사용하지 않음) |
| 45인승 관광버스 전용 주차, 기사님 식사 안내 | 확정 소개 문구 |
| 6인 단독룸·VIP룸·무궁화홀·키즈룸·동백홀(애견) | 기존 소개·미니앱 표기 |
| 영어·일본어·번체중국어 메뉴판 | 확정 |
| 메뉴 구성(한우·암소갈비·육회·불고기정식·돌솥밥·갈비탕·떡갈비·냉면·삼겹살 무한리필·한식뷔페·출장뷔페·단체도시락) | 매장 메뉴판·미니앱·블로그 초안과 일치 |

**가격은 사이트 어디에도 넣지 않았습니다.** (지시: 구가격·미확인 가격 금지 → "예약 시 부위·인원에 맞춰 안내"로 처리)

### 대표님이 정해 주시면 바꿀 것
- 무궁화홀·동백홀처럼 **룸 이름을 그대로 노출**해도 되는지 (현재는 노출)
- **버스 기사님 식사**를 "준비 가능"으로 단정해도 되는지 (현재 "예약 시 안내" 톤)
- 인스타·플레이스 **소개 문구를 이 사이트 문장으로 통일**할지
- 영문 로마자 주소 `Dongbusangwangwang 9-ro` 는 도로명주소 공식 영문 표기입니다(한국어 병기 있음).

---

## 8. 검수 스크린샷 (`review/`)

| 파일 | 내용 |
|---|---|
| `desktop-hero.png` · `mobile-hero.png` | 첫 화면 (1440 / 390) |
| `desktop-full.png` · `mobile-full.png` | 전체 페이지 |
| `tablet-1024-full.png` | 태블릿 폭 |
| `mobile-ko-*.png` | 한국어 모드 (첫 화면·전체) |
| `desktop-<섹션>.png` / `mobile-<섹션>.png` | about · menu · rooms · groups · gallery · visit · faq |
| `mobile-drawer.png` · `mobile-faq-open.png` | 모바일 메뉴 펼침 · FAQ 답변 열림 |

---

## 9. 손보는 법

- **문구 수정**: `index.html` 안에서 `<span class="lang-en">` / `<span class="lang-ko">` 짝을 함께 고치세요. 한쪽만 고치면 전환했을 때 어긋납니다.
- **사진 교체**: 원본을 `assets/img/`에 같은 이름(.webp/.jpg)으로 넣거나 `tools/prep_images.py`의 목록을 고쳐 다시 생성.
- **FAQ 추가**: 화면용 `<details class="faq-item">`와 JSON-LD `FAQPage.mainEntity` **양쪽에** 추가해야 검색·AI에 반영됩니다.
- **한글 폰트**: 새 한글 단어가 들어가면 `python3 tools/subset_fonts.py`로 서브셋을 다시 만들어야 그 글자가 웹폰트로 나옵니다(빠지면 시스템 폰트로 대체되어 보이기는 합니다).
