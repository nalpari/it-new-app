# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# 개발 서버 실행 (http://localhost:3000)
pnpm dev

# 프로덕션 빌드
pnpm build

# 프로덕션 서버 실행
pnpm start

# ESLint 실행
pnpm lint
```

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 (PostCSS plugin 방식)
- **React**: v19 with React Compiler 활성화
- **Database**: Supabase (PostgreSQL)
- **Package Manager**: pnpm

## Project Structure

```
src/
├── app/                  # Next.js App Router
│   ├── layout.tsx        # 루트 레이아웃
│   ├── page.tsx          # 홈페이지 (뉴스 목록)
│   ├── globals.css       # 전역 스타일 및 Tailwind 설정
│   └── news/
│       └── [id]/
│           └── page.tsx  # 뉴스 상세 페이지
├── lib/
│   └── supabase.ts       # Supabase 클라이언트
└── types/
    └── database.ts       # Supabase 타입 정의
```

## Key Configurations

- **Path alias**: `@/*` -> `./src/*`
- **React Compiler**: next.config.ts에서 활성화됨
- **Tailwind v4**: `@import "tailwindcss"` 문법 사용, `@theme inline` 블록으로 CSS 변수 정의

## Database Schema

### news 테이블
| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| title | TEXT | 뉴스 제목 |
| contents | TEXT | 뉴스 내용 |
| created_at | TIMESTAMPTZ | 생성일시 |
| updated_at | TIMESTAMPTZ | 수정일시 |
| read_count | INTEGER | 조회수 |
| writer | TEXT | 작성자 |

## Design System

- **Theme**: 다크 모드 기본 (#0a0a0a 배경)
- **Accent Color**: 골드 (#d4af37)
- **Font**: Pretendard Variable
- **Animation**: fadeInUp with staggered delays
