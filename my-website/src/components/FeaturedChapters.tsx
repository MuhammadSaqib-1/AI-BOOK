import React from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './FeaturedChapters.module.css';

const featuredChapters = [
  {
    title: 'Future Developments',
    description: 'Explore the cutting-edge advancements and future possibilities in AI nervous systems and neural interfaces.',
    link: '/docs/ai-native-book/future-developments',
    color: '#667eea'
  },
  {
    title: 'Ethics & Safety Considerations',
    description: 'Understand the critical ethical implications and safety measures in developing AI nervous systems.',
    link: '/docs/ai-native-book/ethics-safety-considerations',
    color: '#764ba2'
  },
  {
    title: 'Adaptive Neural Interfaces',
    description: 'Discover how AI systems adapt and interface with neural networks for enhanced performance.',
    link: '/docs/ai-native-book/adaptive-neural-interfaces',
    color: '#f093fb'
  }
];

function ChapterCard({ title, description, link, color }) {
  return (
    <div className={clsx('col col--4', styles.chapterCard)}>
      <div
        className={styles.chapterCardContent}
        style={{
          background: `linear-gradient(135deg, ${color} 0%, ${color}00 100%)`,
          border: `1px solid ${color}80`
        }}
      >
        <h3 className={styles.chapterTitle}>{title}</h3>
        <p className={styles.chapterDescription}>{description}</p>
        <Link to={link} className={styles.chapterLink}>
          Read Chapter →
        </Link>
      </div>
    </div>
  );
}

export default function FeaturedChapters(): JSX.Element {
  return (
    <section className={styles.featuredChapters}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <h2 className={styles.featuredChaptersTitle}>
              Featured Chapters
            </h2>
            <p className={styles.featuredChaptersSubtitle}>
              Explore our most popular and insightful chapters on AI nervous systems
            </p>
          </div>
        </div>
        <div className="row">
          {featuredChapters.map((chapter, index) => (
            <ChapterCard key={index} {...chapter} />
          ))}
        </div>
      </div>
    </section>
  );
}