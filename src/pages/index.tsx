import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

type SectionCard = {
  title: string;
  description: string;
  to: string;
  badge: string;
};

const sections: SectionCard[] = [
  {
    badge: 'Docs',
    title: 'Tech',
    description: '주제별로 정리한 기술 노트, 아키텍처, 트러블슈팅 아카이브',
    to: '/docs/test',
  },
  {
    badge: 'Journal',
    title: 'Blog',
    description: '개발 회고, 프로젝트 경험, 학습 기록을 시간순으로 남깁니다.',
    to: '/blog',
  },
  {
    badge: 'Profile',
    title: 'About',
    description: '소개와 연락처, 프로젝트 링크를 모아둔 페이지입니다.',
    to: '/about',
  },
];

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>silverttthin.github.io</p>
          <h1 className={styles.title}>{siteConfig.title}</h1>
          <p className={styles.subtitle}>{siteConfig.tagline}</p>
          <div className={styles.actions}>
            <Link className="button button--primary button--md" to="/docs/test">
              Tech 문서 보기
            </Link>
            <Link className="button button--secondary button--md" to="/blog">
              Blog 둘러보기
            </Link>
          </div>
        </section>

        <section className={styles.grid} aria-label="주요 섹션">
          {sections.map((section) => (
            <Link key={section.title} to={section.to} className={styles.card}>
              <span className={styles.badge}>{section.badge}</span>
              <h2 className={styles.cardTitle}>{section.title}</h2>
              <p className={styles.cardDesc}>{section.description}</p>
            </Link>
          ))}
        </section>
      </main>
    </Layout>
  );
}
