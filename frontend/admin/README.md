# Frontend Admin

Next.js + typescript + material ui 활용한 admin dashboard.

## Getting Started

Node.js 24.22 이상, npm 11 이상이 필요하다. (`package.json` 의 `engines`, `.nvmrc`)

First, run the development server:

```bash
npm install

# 기본 (custom server, http://localhost:3000)
npm run dev

# 소규모 모드 (SITE_ID=4) for Windows / others
npm run dev:smWin
npm run dev:sm

# 대규모 모드 (SITE_ID=1) for Windows / others
npm run dev:lgWin
npm run dev:lg
```

run the local to production mode:

```bash
npm install
npm run build    # next build + custom server 컴파일(dist/index.js)
npm run start    # NODE_ENV=production node dist/index.js
```

- 정적 검사 / 테스트 : `npm run typecheck`, `npm run lint`, `npm test`
- 배포 환경별 빌드/실행 : `npm run build:prodlg` / `start:prodlg` 등 (`.env.production-lg`, `-sm`, `-k8s-lg`, `-k8s-sm` 파일에 `SITE_ID`·`SERVER_API_URL` 기본값이 들어 있다. k8s 용은 클러스터 내부 `http://apigateway:8000` 이며, 브라우저가 여는 이미지 URL 에도 쓰이므로 외부 접속 환경에서는 apigateway 도메인으로 바꿔 빌드한다)

### 환경변수

- `.env.local.sample` 파일처럼 `.env.local` 파일을 생성하여 필요한 환경변수를 세팅한다. (`PORT`, 기본값 3000)
- API Gateway 주소는 `SERVER_API_URL`(기본값 `http://localhost:8000`)로 지정한다.
- 사용하고 있는 환경변수는 `./src/constants/env.ts`, `./next.config.js` 파일을 확인한다.

## 폴더 구조

```bash
├─public                 # static resource root
│  ├─images
│  └─locales             # 다국어 message.json
│
├─server                # custom server (express)
│  └─index.ts
│
├─src                   # source root
│   ├─@types                # type declaration
│   ├─components            # components
│   ├─constants             # constants
│   ├─hooks                 # custom hooks
│   ├─libs                  # deps library custom
│   ├─pages                 # next.js page routing (Pages Router)
│   │   ├─api               # next.js api routing
│   │   └─auth              # 로그인 관련
│   ├─service               # API 호출
│   ├─stores                # jotai 상태관리
│   ├─styles                # material ui theme 관리
│   └─utils                 # utils
│
├─test                      # test 관련
│
│ .env.local.sample     # environment variables sample
│ .nvmrc                # node version
│ .prettierrc.js        # prettier config
│ Dockerfile            # Docker 배포 시
│ eslint.config.mjs     # eslint config (flat config)
│ i18n.config.js        # i18n(locales) config
│ jest.config.js        # jest config
│ jest.setup.ts         # jest에서 testing-library 사용하기 위한 설정(그외 jest에 필요한 외부 라이브러리 설정)
│ manifest.yml          # cf 배포 시
│ next-env.d.ts         # next.js type declare
│ next.config.js        # next.js config
│ package.json
│ README.md
│ tsconfig.json          # typescript config
└ tsconfig.server.json   # custom server 사용 시 typescript config

```
