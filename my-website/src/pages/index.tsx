import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import FeaturedChapters from '@site/src/components/FeaturedChapters';
import Heading from '@theme/Heading';
import { useState, useEffect } from 'react';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className={styles.heroContent}>
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/ai-native-book/intro">
            Explore AI Books →
          </Link>
        </div>
        {/* Books Bubble */}
        <div className={styles.booksBubble}>
          <div className={styles.booksBubbleContent}>
            <h3 className={styles.booksBubbleTitle}>Books</h3>
            <div className={styles.booksBubbleItems}>
              <Link
                className={styles.booksBubbleItem}
                to="/docs/ai-native-book/intro">
                AI Native Book: The Nervous System of Robots and AI Technology
              </Link>
              <Link
                className={styles.booksBubbleItem}
                to="/docs/ai-everyday-applications/intro">
                AI in Everyday Applications
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function WhatYouWillLearnSection() {
  return (
    <section className={styles.whatYouWillLearnSection}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <h2 className={styles.whatYouWillLearnTitle}>What You'll Learn</h2>
            <p className={styles.whatYouWillLearnSubtitle}>
              Discover the fascinating world of AI and its practical applications through our comprehensive books and resources
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col col--12">
            <div className={styles.learningCardsContainer}>
              <div className={styles.learningCard}>
                <div className={styles.learningCardIcon}>🧠</div>
                <h3 className={styles.learningCardTitle}>AI Fundamentals</h3>
                <p className={styles.learningCardDescription}>
                  Master the core concepts of artificial intelligence, neural networks, and machine learning algorithms that power modern AI systems.
                </p>
              </div>
              <div className={styles.learningCard}>
                <div className={styles.learningCardIcon}>🤖</div>
                <h3 className={styles.learningCardTitle}>Neural Networks</h3>
                <p className={styles.learningCardDescription}>
                  Understand how artificial neural networks mimic the human brain and learn to solve complex problems through deep learning.
                </p>
              </div>
              <div className={styles.learningCard}>
                <div className={styles.learningCardIcon}>🌐</div>
                <h3 className={styles.learningCardTitle}>AI Applications</h3>
                <p className={styles.learningCardDescription}>
                  Explore real-world applications of AI in robotics, natural language processing, computer vision, and autonomous systems.
                </p>
              </div>
              <div className={styles.learningCard}>
                <div className={styles.learningCardIcon}>🔧</div>
                <h3 className={styles.learningCardTitle}>Development Skills</h3>
                <p className={styles.learningCardDescription}>
                  Gain practical skills in AI development, implementation, and deployment of intelligent systems and applications.
                </p>
              </div>
              <div className={styles.learningCard}>
                <div className={styles.learningCardIcon}>⚖️</div>
                <h3 className={styles.learningCardTitle}>Ethics & Safety</h3>
                <p className={styles.learningCardDescription}>
                  Learn about ethical considerations, safety protocols, and responsible development of AI technologies for society.
                </p>
              </div>
              <div className={styles.learningCard}>
                <div className={styles.learningCardIcon}>🚀</div>
                <h3 className={styles.learningCardTitle}>Future Trends</h3>
                <p className={styles.learningCardDescription}>
                  Stay ahead with insights into emerging AI technologies, AGI, and the future of artificial intelligence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookOverviewSection() {
  return (
    <section className={styles.bookOverviewSection}>
      <div className={styles.bookOverviewContainer}>
        <div className={styles.bookImageColumn}>
          <div className={styles.bookIcon}>
            <svg
              className={styles.iconSvg}
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Transmitter signals with waves and transmission elements */}
              <defs>
                <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                  <stop offset="0%" stopColor="#667eea" stopOpacity="1"/>
                  <stop offset="70%" stopColor="#667eea" stopOpacity="0.5"/>
                  <stop offset="100%" stopColor="#667eea" stopOpacity="0"/>
                </radialGradient>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur"/>
                  <feComposite in="blur" in2="SourceGraphic" operator="over"/>
                </filter>
                <filter id="strongGlow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur"/>
                  <feComposite in="blur" in2="SourceGraphic" operator="over"/>
                </filter>
                <linearGradient id="transmitterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#667eea"/>
                  <stop offset="100%" stopColor="#764ba2"/>
                </linearGradient>
                <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7"/>
                  <stop offset="100%" stopColor="#ec4899"/>
                </linearGradient>
              </defs>

              {/* Central transmitter dish */}
              <circle cx="100" cy="100" r="15" fill="url(#transmitterGradient)" filter="url(#strongGlow)" opacity="0.9"/>
              <circle cx="100" cy="100" r="8" fill="white" opacity="0.7"/>

              {/* Transmitter tower/base */}
              <rect x="98" y="115" width="4" height="20" fill="url(#transmitterGradient)" filter="url(#glow)" opacity="0.8"/>
              <rect x="95" y="135" width="10" height="8" fill="url(#waveGradient)" filter="url(#glow)" opacity="0.7"/>

              {/* Transmission waves going outward */}
              <path d="M100,100 C120,80 140,80 160,100" stroke="url(#waveGradient)" strokeWidth="2" fill="none" filter="url(#glow)" opacity="0.6"/>
              <path d="M100,100 C120,120 140,120 160,100" stroke="url(#waveGradient)" strokeWidth="2" fill="none" filter="url(#glow)" opacity="0.6"/>
              <path d="M100,100 C80,80 60,80 40,100" stroke="url(#waveGradient)" strokeWidth="2" fill="none" filter="url(#glow)" opacity="0.6"/>
              <path d="M100,100 C80,120 60,120 40,100" stroke="url(#waveGradient)" strokeWidth="2" fill="none" filter="url(#glow)" opacity="0.6"/>
              <path d="M100,100 C80,60 80,40 100,20" stroke="url(#waveGradient)" strokeWidth="2" fill="none" filter="url(#glow)" opacity="0.6"/>
              <path d="M100,100 C120,60 120,40 100,20" stroke="url(#waveGradient)" strokeWidth="2" fill="none" filter="url(#glow)" opacity="0.6"/>
              <path d="M100,100 C80,140 80,160 100,180" stroke="url(#waveGradient)" strokeWidth="2" fill="none" filter="url(#glow)" opacity="0.6"/>
              <path d="M100,100 C120,140 120,160 100,180" stroke="url(#waveGradient)" strokeWidth="2" fill="none" filter="url(#glow)" opacity="0.6"/>

              {/* Secondary wave layers */}
              <path d="M100,100 C130,70 160,70 190,100" stroke="url(#waveGradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" opacity="0.4"/>
              <path d="M100,100 C130,130 160,130 190,100" stroke="url(#waveGradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" opacity="0.4"/>
              <path d="M100,100 C70,70 40,70 10,100" stroke="url(#waveGradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" opacity="0.4"/>
              <path d="M100,100 C70,130 40,130 10,100" stroke="url(#waveGradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" opacity="0.4"/>
              <path d="M100,100 C60,60 60,20 100,0" stroke="url(#waveGradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" opacity="0.4"/>
              <path d="M100,100 C140,60 140,20 100,0" stroke="url(#waveGradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" opacity="0.4"/>
              <path d="M100,100 C60,140 60,180 100,200" stroke="url(#waveGradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" opacity="0.4"/>
              <path d="M100,100 C140,140 140,180 100,200" stroke="url(#waveGradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" opacity="0.4"/>

              {/* Signal beams going to different directions */}
              <line x1="100" y1="100" x2="60" y2="60" stroke="url(#transmitterGradient)" strokeWidth="2" filter="url(#glow)" opacity="0.7"/>
              <line x1="100" y1="100" x2="140" y2="60" stroke="url(#transmitterGradient)" strokeWidth="2" filter="url(#glow)" opacity="0.7"/>
              <line x1="100" y1="100" x2="140" y2="140" stroke="url(#transmitterGradient)" strokeWidth="2" filter="url(#glow)" opacity="0.7"/>
              <line x1="100" y1="100" x2="60" y2="140" stroke="url(#transmitterGradient)" strokeWidth="2" filter="url(#glow)" opacity="0.7"/>
              <line x1="100" y1="100" x2="100" y2="50" stroke="url(#transmitterGradient)" strokeWidth="2" filter="url(#glow)" opacity="0.7"/>
              <line x1="100" y1="100" x2="100" y2="150" stroke="url(#transmitterGradient)" strokeWidth="2" filter="url(#glow)" opacity="0.7"/>
              <line x1="100" y1="100" x2="50" y2="100" stroke="url(#transmitterGradient)" strokeWidth="2" filter="url(#glow)" opacity="0.7"/>
              <line x1="100" y1="100" x2="150" y2="100" stroke="url(#transmitterGradient)" strokeWidth="2" filter="url(#glow)" opacity="0.7"/>

              {/* Receiving stations/points */}
              <circle cx="60" cy="60" r="5" fill="url(#waveGradient)" filter="url(#glow)" opacity="0.8"/>
              <circle cx="140" cy="60" r="5" fill="url(#waveGradient)" filter="url(#glow)" opacity="0.8"/>
              <circle cx="140" cy="140" r="5" fill="url(#waveGradient)" filter="url(#glow)" opacity="0.8"/>
              <circle cx="60" cy="140" r="5" fill="url(#waveGradient)" filter="url(#glow)" opacity="0.8"/>
              <circle cx="100" cy="50" r="5" fill="url(#waveGradient)" filter="url(#glow)" opacity="0.8"/>
              <circle cx="100" cy="150" r="5" fill="url(#waveGradient)" filter="url(#glow)" opacity="0.8"/>
              <circle cx="50" cy="100" r="5" fill="url(#waveGradient)" filter="url(#glow)" opacity="0.8"/>
              <circle cx="150" cy="100" r="5" fill="url(#waveGradient)" filter="url(#glow)" opacity="0.8"/>

              {/* Additional transmission signals */}
              <circle cx="100" cy="100" r="25" fill="none" stroke="url(#waveGradient)" strokeWidth="1" filter="url(#glow)" opacity="0.3"/>
              <circle cx="100" cy="100" r="40" fill="none" stroke="url(#waveGradient)" strokeWidth="0.8" filter="url(#glow)" opacity="0.2"/>
              <circle cx="100" cy="100" r="60" fill="none" stroke="url(#waveGradient)" strokeWidth="0.6" filter="url(#glow)" opacity="0.15"/>

              {/* Signal indicators */}
              <circle cx="80" cy="85" r="2.5" fill="#667eea" filter="url(#strongGlow)"/>
              <circle cx="120" cy="85" r="2.5" fill="#667eea" filter="url(#strongGlow)"/>
              <circle cx="80" cy="115" r="2.5" fill="#667eea" filter="url(#strongGlow)"/>
              <circle cx="120" cy="115" r="2.5" fill="#667eea" filter="url(#strongGlow)"/>
              <circle cx="100" cy="75" r="2.5" fill="#667eea" filter="url(#strongGlow)"/>
              <circle cx="100" cy="125" r="2.5" fill="#667eea" filter="url(#strongGlow)"/>
              <circle cx="75" cy="100" r="2.5" fill="#667eea" filter="url(#strongGlow)"/>
              <circle cx="125" cy="100" r="2.5" fill="#667eea" filter="url(#strongGlow)"/>

              {/* Transmission signal dots along wave paths */}
              <circle cx="130" cy="90" r="2" fill="#a855f7" filter="url(#glow)"/>
              <circle cx="130" cy="110" r="2" fill="#a855f7" filter="url(#glow)"/>
              <circle cx="70" cy="90" r="2" fill="#a855f7" filter="url(#glow)"/>
              <circle cx="70" cy="110" r="2" fill="#a855f7" filter="url(#glow)"/>
              <circle cx="90" cy="70" r="2" fill="#a855f7" filter="url(#glow)"/>
              <circle cx="110" cy="70" r="2" fill="#a855f7" filter="url(#glow)"/>
              <circle cx="90" cy="130" r="2" fill="#a855f7" filter="url(#glow)"/>
              <circle cx="110" cy="130" r="2" fill="#a855f7" filter="url(#glow)"/>

              {/* Outer signal receivers */}
              <circle cx="30" cy="35" r="3" fill="#ec4899" filter="url(#strongGlow)"/>
              <circle cx="170" cy="35" r="3" fill="#ec4899" filter="url(#strongGlow)"/>
              <circle cx="170" cy="165" r="3" fill="#ec4899" filter="url(#strongGlow)"/>
              <circle cx="30" cy="165" r="3" fill="#ec4899" filter="url(#strongGlow)"/>
            </svg>
          </div>
        </div>
        <div className={styles.bookContentColumn}>
          <div className={styles.bookContentWrapper}>
            <h2 className={styles.bookTitle}>AI Native Book: The Nervous System of Robots and AI Technology</h2>
            <p className={styles.bookDescription}>
              Explore the fascinating world of artificial intelligence and its applications in creating
              intelligent systems that mimic the human nervous system. This comprehensive guide delves
              into the cutting-edge technologies that power modern AI systems and how they're revolutionizing
              the way we interact with technology.
            </p>
            <p className={styles.bookDescription}>
              From neural networks to machine learning algorithms, discover how AI systems are designed,
              developed, and deployed in real-world applications. Learn about the ethical implications,
              safety considerations, and future possibilities of AI nervous systems.
            </p>
            <div className={styles.bookActions}>
              <Link
                className="button button--primary button--lg"
                to="/docs/ai-native-book/intro">
                Read More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TechnologiesUsedSection() {
  return (
    <section className={styles.technologiesSection}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <h2 className={styles.technologiesTitle}>Technologies Used</h2>
            <p className={styles.technologiesSubtitle}>
              Built with cutting-edge technologies and tools for the best learning experience
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col col--12">
            <div className={styles.technologiesGrid}>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>⚛️</div>
                <div className={styles.technologyName}>React</div>
              </div>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>📝</div>
                <div className={styles.technologyName}>MDX</div>
              </div>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>🎨</div>
                <div className={styles.technologyName}>CSS3</div>
              </div>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>📦</div>
                <div className={styles.technologyName}>Docusaurus</div>
              </div>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>🌐</div>
                <div className={styles.technologyName}>TypeScript</div>
              </div>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>⚡</div>
                <div className={styles.technologyName}>Node.js</div>
              </div>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>🔄</div>
                <div className={styles.technologyName}>Webpack</div>
              </div>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>🔍</div>
                <div className={styles.technologyName}>GraphQL</div>
              </div>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>🧠</div>
                <div className={styles.technologyName}>Speckit</div>
              </div>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>🤖</div>
                <div className={styles.technologyName}>Qwen</div>
              </div>
              <div className={styles.technologyItem}>
                <div className={styles.technologyIcon}>💬</div>
                <div className={styles.technologyName}>Claude</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const [showFeatured, setShowFeatured] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show featured section when scrolled down past hero section (100vh)
      const scrolled = window.scrollY > window.innerHeight * 0.8;
      setShowFeatured(scrolled);
    };

    // Set initial state based on scroll position
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <BookOverviewSection />
      <WhatYouWillLearnSection />
      <TechnologiesUsedSection />
      <main className={showFeatured ? '' : styles.hideFeatured}>
        <FeaturedChapters />
      </main>
    </Layout>
  );
}
