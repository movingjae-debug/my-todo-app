create table public.cafe (
  id bigint primary key,
  "받은날짜" text,
  "경로" text not null check ("경로" in ('앱리뷰', '설문', '전화메모', '인스타DM')),
  "별점" smallint check ("별점" between 1 and 5),
  "내용" text,
  "유형" text check ("유형" in ('요청', '칭찬', '문의', '불만')),
  "감정" text check ("감정" in ('부정', '긍정', '중립')),
  created_at timestamptz not null default now()
);

comment on table public.cafe is '카페 고객 피드백 (앱리뷰/설문/전화메모/인스타DM)';
