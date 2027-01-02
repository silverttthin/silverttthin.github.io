export type PostSectionKey = 'memo' | 'study' | 'book';

export interface SectionMeta {
  key: PostSectionKey;
  label: string;
  href: string;
  description: string;
}

export const SITE = {
  title: '싱슝생슝',
  description: 'memo, study, book을 기록하는 공간',
};

export const POST_SECTIONS: SectionMeta[] = [
  {
    key: 'memo',
    label: 'memo',
    href: '/memo',
    description: '느낀 점, 스쳐간 생각 기록하는 일기장',
  },
  {
    key: 'study',
    label: 'study',
    href: '/study',
    description: '아 공부하기 싫다',
  },
  {
    key: 'book',
    label: 'book',
    href: '/book',
    description: '책 책 책을 읽읍시다',
  },
];

export const SECTION_MAP: Record<PostSectionKey, SectionMeta> = {
  memo: POST_SECTIONS[0],
  study: POST_SECTIONS[1],
  book: POST_SECTIONS[2],
};

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}
