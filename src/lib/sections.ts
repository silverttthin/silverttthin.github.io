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
    description: '생각과 일상의 짧은 단상들',
  },
  {
    key: 'study',
    label: 'study',
    href: '/study',
    description: '배운 개념과 문제 해결 과정의 기록',
  },
  {
    key: 'book',
    label: 'book',
    href: '/book',
    description: '읽은 책에서 남긴 문장과 생각',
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
