# 🚀 글로벌 북허브 배포·SEO 등록 체크리스트 (`SEO_LAUNCH_GUIDE.md`)

- 대상 사이트: `drafts/global-book-hub-site/` — **Chef K · Global Pantry Series** + **Little Lanterns of Asia** (영문 정적 사이트, GitHub Pages 무료 호스팅)
- 기준 시각: **2026-12-27 (KST)** · 비용: **0원** (GitHub Pages 공개 저장소 무료 · Google Search Console 무료 · Bing Webmaster Tools 무료 · Pinterest Business 무료 · 유료 광고 0원)
- ⚠️ 이 문서는 운영용이라 `robots.txt`에 `Disallow: /SEO_LAUNCH_GUIDE.md`로 인덱싱을 막아 두었습니다. 저장소에 올리지 않아도 사이트 동작에는 영향이 없습니다.

---

## 0. 지금 상태 (완성된 것 / 남은 것)

| 구분 | 상태 |
|---|---|
| 7개 HTML 페이지 (홈 + 가이드 6) | ✅ 완성 · HTML 태그 균형 / JSON-LD / 내부링크 / 개인정보 0건 검사 통과 (2026-12-27 동화책 추가) |
| 동화책 《Haetae, Tiger & Little Dokkaebi》 (Little Lanterns of Asia · Book 1: Korea) | ✅ 홈 `#kids` 섹션 · `guides/korean-bedtime-tales-for-kids.html` · `$4.99` · Ages 4–8 · 24쪽 |
| 구조화 데이터 | ✅ `WebSite` · `Book`×3 · `BookSeries`×2(Global Pantry / Little Lanterns of Asia) · `Product`(번들) · `Person`(Chef K) · `Article` · `Recipe`×2/레시피 가이드 · `FAQPage` · `BreadcrumbList` |
| `sitemap.xml` · `robots.txt` · `og-cover.jpg`(1200×630) | ✅ 완성 |
| 이미지 사본 (`assets/`) | ✅ 기존 표지·지역 아트에서 새 사본 생성 (원본 무수정) |
| **Payhip 구매 버튼** | ⏳ 버튼은 있지만 `data-payhip-url=""` **빈 값** — 가입 후 실제 상품 URL을 넣어야 함 (가짜 링크 0건) |
| **동화책 판매 링크** | ⏳ 아직 Payhip·Amazon KDP·Google Play Books 실제 URL 없음 → 버튼 없이 `Coming Soon on Payhip · Amazon KDP · Google Play Books` 플레이스홀더만 표시 (가짜 링크 0건) |
| **GitHub 저장소 생성·배포** | ⏳ 별도 단계 (아래 §2) |
| **Search Console / Bing / Pinterest 등록** | ⏳ 본인 계정 로그인 필요 (아래 §3–§5) |

---

## 1. 사이트 파일 구조

```
drafts/global-book-hub-site/
├─ index.html                              # 홈 (Vol.1 / Vol.2 / 번들 / Kids Book 1 / 무료 가이드 6개 / FAQ)
├─ guides/
│  ├─ korean-fridge-cleanout.html          # Vol.1 · Korean fridge cleanout
│  ├─ latin-american-pantry.html           # Vol.2 · Latin America
│  ├─ spanish-budget-cooking.html          # Vol.2 · Spain
│  ├─ middle-east-ramadan-desserts.html    # Vol.2 · Middle East (Ramadan/Eid desserts)
│  ├─ indian-vegetarian-sweets.html        # Vol.2 · India (sweets + dal + chana)
│  └─ korean-bedtime-tales-for-kids.html   # Little Lanterns of Asia · Book 1: Korea (동화책 소개·미리 읽기·한국어 단어 6개)
├─ assets/
│  ├─ cover-vol1.jpg          (640×960)  ← cover_A_kfood.png 사본
│  ├─ vol2-pantry.jpg         (640×960)  ← Vol.2 표지 아트 사본
│  ├─ korean-pantry.jpg       (800×800)  ← Vol.1 p11_banner 사본
│  ├─ cover-kids-book1.jpg    (800×800)  ← cover_kids_tales.png 사본 (동화책 표지)
│  ├─ preview-kids-book1.jpg  (1200×600) ← preview_kids_tales.png 사본 (표지+내지 3컷)
│  ├─ region-latin-america.jpg / region-spain.jpg / region-europe.jpg /
│  │  region-middle-east.jpg / region-india.jpg (800×800)
│  └─ favicon.svg
├─ styles.css · script.js
├─ og-cover.jpg               (1200×630) ← 두 권 표지 + 시리즈 타이틀 합성
├─ sitemap.xml · robots.txt
├─ .nojekyll                  ← GitHub Pages가 Jekyll 처리 없이 정적 파일 그대로 서빙
└─ SEO_LAUNCH_GUIDE.md        (이 문서)
```

- 생성/검증 도구(사이트 밖): `drafts/global-book-hub-tools/{make_assets.py, build_site.py, validate_site.py}` (동화책 웹 이미지 `assets/cover-kids-book1.jpg`·`assets/preview-kids-book1.jpg`는 `drafts/payhip-kids-bedtime-tales/{cover_kids_tales.png, preview_kids_tales.png}`에서 생성)
- 로컬 미리보기(선택): `python3 -m http.server 8000 -d drafts/global-book-hub-site` → `http://localhost:8000/`
- 검증 재실행: `python3 drafts/global-book-hub-tools/validate_site.py` (오류 0이면 종료코드 0)

---

## 2. 배포 전 1회 세팅 — BASE URL · GitHub Pages

### 2-1. BASE URL 확인 (중요)
현재 모든 canonical / OG / JSON-LD / sitemap 주소는 아래를 가정합니다.

```
https://changhyun512-glitch.github.io/global-book-hub/
```

- GitHub 계정 `@changhyun512-glitch`의 공개 Pages 주소라서 **저장소 이름을 `global-book-hub`로 만들면 그대로 동작**합니다.
- 저장소 이름을 다르게 하거나 사용자명이 다르면 **6개 HTML + sitemap.xml + robots.txt** 안의 `https://changhyun512-glitch.github.io/global-book-hub/`를 새 주소로 일괄 치환한 뒤 다시 검증하세요.

```bash
cd drafts/global-book-hub-site
# 예: 저장소 이름을 my-pantry-books 로 바꾸는 경우
grep -rl 'https://changhyun512-glitch.github.io/global-book-hub/' . \
  | xargs sed -i 's#https://changhyun512-glitch.github.io/global-book-hub/#https://changhyun512-glitch.github.io/my-pantry-books/#g'
python3 ../global-book-hub-tools/validate_site.py   # (BASE 상수도 같은 값으로 바꿔야 통과)
```
*(검증 스크립트의 `BASE` 상수는 `drafts/global-book-hub-tools/validate_site.py` 맨 위에 있습니다.)*

### 2-2. GitHub 저장소 + Pages (무료, public)
```bash
cd drafts/global-book-hub-site
git init -b main
git add .
git commit -m "Add Chef K Global Pantry book hub site"
gh repo create global-book-hub --public --source=. --push
# → GitHub 웹: Settings → Pages → Build and deployment
#    Source: Deploy from a branch / Branch: main / Folder: / (root) → Save
```
- 몇 분 뒤 `https://changhyun512-glitch.github.io/global-book-hub/` 가 열립니다.
- `SEO_LAUNCH_GUIDE.md`는 올려도 되지만 원치 않으면 커밋 전에 `rm SEO_LAUNCH_GUIDE.md` (robots.txt가 이미 인덱싱을 막습니다).
- **Vol. 2 PDF 완성 후**: 최종 표지가 나오면 `drafts/global-book-hub-tools/make_assets.py`의 `VOL2_BG`를 그 표지로 바꿔 `assets/vol2-pantry.jpg`만 교체하면 됩니다 (현재는 Vol.2 텍스트 없는 배경 아트 사용, 홈 카드 캡션은 "World pantry spread").

### 2-3. Payhip 상품 URL 연결 (가입 후)
1. Payhip 가입 → 상품 3개 생성: **Vol. 1 $4.99 / Vol. 2 $4.99 / Bundle $8.99** (PDF 업로드)
2. 각 상품의 공개 URL 확인: `https://payhip.com/b/XXXXX` 형태
3. 사이트의 빈 `data-payhip-url=""`를 실제 URL로 채웁니다 — 한 번에:

```bash
cd drafts/global-book-hub-site
python3 - <<'EOF'
from pathlib import Path
URLS = {  # ← 실제 Payhip 상품 URL로 바꿔 넣기
    "vol1":   "https://payhip.com/b/VOL1_ID",
    "vol2":   "https://payhip.com/b/VOL2_ID",
    "bundle": "https://payhip.com/b/BUNDLE_ID",
}
import re
for p in [Path("index.html"), *Path("guides").glob("*.html")]:
    t = p.read_text(encoding="utf-8")
    def fix(m):
        prod = m.group(0)
        key = re.search(r'data-product="([^"]+)"', prod).group(1)
        return prod.replace('data-payhip-url=""', f'data-payhip-url="{URLS[key]}"')
    t2 = re.sub(r'<button[^>]*data-payhip-url=""[^>]*>', fix, t)
    p.write_text(t2, encoding="utf-8")
    print("updated", p)
EOF
```
- 버튼은 `script.js`가 그 URL로 이동시킵니다. 연결 후에도 `validate_site.py`는 "data-payhip-url must stay empty"에서 멈추므로, **런칭 시에는 그 검사 항목만 주석 처리**하거나 그대로 두고 수동 확인하세요.
- (선택) JSON-LD `Book.offers`에 `"url": "https://payhip.com/b/..."` 를 추가하면 검색엔진이 상품 URL을 더 정확히 읽습니다 (`build_site.py`의 offers 블록에 한 줄 추가 후 재빌드).
- 버튼 클릭 안내 문구: **"Checkout for … on Payhip is being connected. Please check back shortly."** (URL 연결 전에만 나옴)

---

## 3. Google Search Console 등록 (무료)

1. https://search.google.com/search-console → **속성 추가 → URL 접두어** → `https://changhyun512-glitch.github.io/global-book-hub/`
2. **소유권 확인**: GitHub Pages는 DNS 편집이 없으므로 **HTML 파일** 방식 추천 —
   - GSC가 주는 `googleXXXXXXXX.html` 파일을 다운로드 → `drafts/global-book-hub-site/` 루트에 넣고 commit·push → GSC에서 **확인** 클릭.
   - (또는 HTML 태그 방식: 주는 `<meta name="google-site-verification" ...>`를 `index.html` `<head>`에 추가)
3. 좌측 **Sitemaps** → `sitemap.xml` 입력 → 제출. 상태가 "성공"으로 바뀌는지 확인.
4. **URL 검사(URL Inspection)** 로 아래 7개를 하나씩 넣고 **색인 요청(Request indexing)**:
   - `…/global-book-hub/`
   - `…/global-book-hub/guides/korean-fridge-cleanout.html`
   - `…/global-book-hub/guides/latin-american-pantry.html`
   - `…/global-book-hub/guides/spanish-budget-cooking.html`
   - `…/global-book-hub/guides/middle-east-ramadan-desserts.html`
   - `…/global-book-hub/guides/indian-vegetarian-sweets.html`
   - `…/global-book-hub/guides/korean-bedtime-tales-for-kids.html`
5. 2–3일 뒤 GSC **색인 → 페이지**에서 "색인됨" 확인. (새 사이트는 보통 며칠~2주)
6. (선택) **리치 결과 테스트** https://search.google.com/test/rich-results 에 각 URL을 넣어 `Recipe` / `FAQ` / `Book` 구조화 데이터 인식 확인.

### 페이지별 목표 검색어(롱테일 SEO 맵)
| 페이지 | 주요 타깃 키워드 |
|---|---|
| `index.html` | chef k zero-waste pantry ebook, zero waste global cookbook, korean pantry guide pdf, global pantry recipes ebook |
| `korean-fridge-cleanout.html` | korean fridge cleanout, what to make with half a cabbage, korean pantry staples, kimchi tofu stew, cabbage egg pancake |
| `latin-american-pantry.html` | latin american pantry staples, arroz chaufa recipe, tacos al pastor skillet, leftover rice recipe, peruvian fried rice |
| `spanish-budget-cooking.html` | spanish budget cooking, tortilla española recipe, gazpacho recipe, one pan arroz caldoso, budget spanish meals |
| `middle-east-ramadan-desserts.html` | ramadan desserts, eid dessert, quick kunafa recipe, kataifi dessert, chicken mandi rice, iftar recipes |
| `indian-vegetarian-sweets.html` | indian vegetarian sweets, cardamom semolina bites, sooji sweet, no fry indian dessert, dal tadka recipe, chana masala |
| `korean-bedtime-tales-for-kids.html` | korean bedtime stories for kids, korean folk tales for children, haetae, dokkaebi, tiger and magpie, hojakdo, learn korean words for kids, korean picture book ages 4-8 |

---

## 4. Bing Webmaster Tools 등록 (야후 검색까지 한 번에)

- **야후 검색 결과는 Bing 인덱스를 사용**하므로, Bing에 사이트를 등록하면 Yahoo 검색 노출의 기반이 됩니다 (별도 야후 사이트 등록 불필요).
1. https://www.bing.com/webmasters → **Google Search Console에서 가져오기(Import)** 로 방금 만든 GSC 속성을 그대로 연결 (가장 빠름, 0원)
   - 또는 **Add site manually**: 사이트 URL 입력 → 확인 방법은 `BingSiteAuth.xml` 파일을 사이트 루트에 업로드 (GSC의 HTML 파일 방식과 동일) 또는 `<meta name="msvalidate.01">` 태그.
2. **Sitemaps** → `https://changhyun512-glitch.github.io/global-book-hub/sitemap.xml` 제출
3. **URL Inspection → Submit URL** 로 7개 URL 색인 요청 (하루 제한 있으니 나눠서)
4. (선택) **IndexNow** 활성화 — Bing이 "IndexNow"를 켜 두면 새 글 올릴 때 즉시 통보 가능 (지금은 정적 사이트라 수동 제출로 충분)
5. 1주 뒤 Bing **Site Explorer → Indexed** 수 확인.

---

## 5. Pinterest Business (무료 트래픽) — 레시피 검색 전략

1. https://business.pinterest.com → **무료 Business 계정 생성** (또는 기존 개인 계정 전환)
2. **도메인 소유 확인**: Settings → Link to Pinterest → Claim → Websites → **HTML tag** 방식
   - Pinterest가 주는 `<meta name="p:domain_verify" content="…">`를 `index.html` `<head>`의 주석 표시 바로 아래에 붙여넣고 commit·push → **Verify**.
   - 확인 후 태그는 지워도 유지됩니다.
3. **Rich Pins(Recipe)**: 가이드 5개 페이지에 이미 `Schema.org Recipe` JSON-LD(재료·조리시간·인분·이미지)가 들어 있어, Pinterest가 해당 URL 핀을 "Recipe Rich Pin"으로 읽을 수 있습니다. 핀을 만들 때 **링크를 각 가이드 URL로** 지정하세요.
4. **핀 전략 (0원 · 주 3–5핀, 총 10핀부터)**
   - 형식: **세로 2:3 (1000×1500)** 이미지 · 짧은 영문 오버레이 1줄 (예: "15-minute kunafa cup")
   - 핀 10종 세트:
     1. 홈 (`/`) — "Zero-waste pantry ebooks — Vol.1 K-Food + Vol.2 World"
     2. Vol.1 커버 (`assets/cover-vol1.jpg`) — "Korean 3-day zero-waste pantry guide"
     3. Vol.2 아트 — "26 one-pan recipes from 5 pantries"
     4. Korean guide — "What to make with half a cabbage"
     5. Latin guide — "Arroz chaufa & skillet tacos al pastor"
     6. Spanish guide — "Tortilla española, gazpacho & one-pot rice"
     7. Middle East guide — "15-minute kunafa crisp cup"
     8. India guide — "No-fry cardamom semolina bites"
     9. 번들 — "Vol.1 + Vol.2 bundle $8.99"
     10. 무료 가이드 묶음 — "5 free zero-waste recipe guides"
   - 제목/설명은 페이지의 H1·목표 키워드를 그대로 사용 (핀 이미지·텍스트·랜딩페이지가 일치해야 Pinterest 분배에 유리 — 공식 도움말 기준).
   - **보드 5개**: Korean Zero-Waste Kitchen · Latin American Pantry · Spanish Budget Cooking · Ramadan & Eid Desserts · Indian Vegetarian Sweets (각 보드에 가이드 핀 + 나중에 관련 핀 추가)
   - **AI 표기 주의**: Pinterest는 메타데이터/분류기로 AI 생성·수정 이미지에 "AI modified" 라벨을 자동 표시합니다. 우리 표지·사진은 AI 생성 보조라는 사실을 이미 사이트·책에 표시하고 있으니 숨기지 말고 그대로 운영하세요.
5. Pinterest는 핀이 **몇 달~몇 년 뒤에도 계속 노출**될 수 있는 검색형 플랫폼이라고 공식 도움말이 안내합니다. 꾸준히 핀을 쌓는 것이 핵심입니다(유료 광고 0원).
6. (선택) 나중에 스페인어판(`Vol. 2` 스페인어)을 내면 Pinterest 스페인어권(멕시코·스페인·남미) 핀을 추가 — 지금은 영문판만.

---

## 6. IndexNow / Search Console 없이도 할 수 있는 것

- GSC·Bing 제출 후 **2주간은 매주 1회** `site:` 검색(구글·빙·야후)으로 색인 수 확인.
- 이후 새 가이드 페이지를 추가하면: `sitemap.xml`에 URL + `lastmod` 추가 → GSC·Bing에서 sitemap 재제출 → URL 검사 색인 요청.
- 문의·연락처는 사이트에 **이메일·전화·주소를 넣지 않았습니다**. 구매 문의는 Payhip 스토어의 연락 기능을 쓰세요 (개인정보 노출 0 유지).

---

## 7. 체크리스트 (복사해서 사용)

- [ ] GitHub `global-book-hub` 공개 저장소 생성 + Pages(main/root) 활성화 → 사이트 URL 열림 확인
- [ ] `https://…/index.html` 대신 `https://…/global-book-hub/` 가 200으로 열리는지 확인
- [ ] Payhip 가입 → Vol.1 $4.99 / Vol.2 $4.99 / Bundle $8.99 상품 업로드
- [ ] `data-payhip-url=""` 6개 페이지 일괄 치환(§2-3) → 버튼 클릭 시 Payhip 상품으로 이동 확인 (동화책 페이지는 버튼이 없고 `Coming Soon on Payhip · Amazon KDP · Google Play Books` 플레이스홀더 — 실제 Payhip/KDP/Google Play URL이 생기면 `#kids` 섹션과 `guides/korean-bedtime-tales-for-kids.html` CTA에 링크 추가)
- [ ] Google Search Console: URL 접두어 속성 → HTML 파일 확인 → `sitemap.xml` 제출 → 7 URL 색인 요청
- [ ] Bing Webmaster Tools: GSC 가져오기 → sitemap 제출 → URL 제출 (야후 커버)
- [ ] Pinterest Business: 무료 계정 → HTML 태그로 도메인 확인 → 첫 핀 10개 업로드
- [ ] 리치 결과 테스트(선택): Recipe/FAQ/Book 인식 확인
- [ ] 2주 후: GSC·Bing 색인 페이지 수 / Pinterest Analytics 첫 확인

---

## 8. 출처·참고 (2026-12-27 확인)

- GitHub Pages 공개 저장소 무료: https://docs.github.com/pages
- Google Search Console 도움말: https://support.google.com/webmasters/answer/34592
- Bing Webmaster Tools: https://www.bing.com/webmasters/help
- Pinterest Business 무료 계정: https://business.pinterest.com/getting-started/
- Pinterest 도메인 확인: https://help.pinterest.com/en/business/article/claim-your-website
- Pinterest Rich Pins (Recipe, Schema.org): https://help.pinterest.com/en/business/article/rich-pins · https://developers.pinterest.com/docs/web-features/recipe-rich-pins/
- Pinterest Gen AI 라벨: https://help.pinterest.com/en/article/gen-ai-labels
- Pinterest 핀 분배·수명: https://help.pinterest.com/en/business/article/pin-performance-and-distribution
- Payhip 수수료(Free 플랜 5% + 결제대행 수수료): https://payhip.com/pricing
