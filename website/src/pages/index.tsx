import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <div className={styles.heroContent}>
          <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          
          {/* Code Snippet Preview - Phase 2 Enhancement */}
          <div className={styles.heroVisual}>
            <div className={styles.heroCard}>
              <div className={styles.codeSnippet}>
                <div className={styles.codeHeader}>
                  <span className={styles.codeDot} style={{background: '#ff5f56'}}></span>
                  <span className={styles.codeDot} style={{background: '#ffbd2e'}}></span>
                  <span className={styles.codeDot} style={{background: '#27c93f'}}></span>
                </div>
                <pre className={styles.codeContent}>
                  <code>{`// Build autonomous AI agents with confidence
const platform = new AgenticPlatform({
  reliability: "guaranteed",
  security: "architectural",
  governance: "compliant",
  intelligence: "reasoning-powered"
});

await platform.deploy();`}</code>
                </pre>
              </div>
            </div>
          </div>
          
          <div className={styles.buttons}>
            <Link
              className="button button--primary button--lg"
              to="/docs/">
              Get Started
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="https://github.com/raphaelmansuy/the_agentic_platform">
              View on GitHub
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function CallToAction() {
  return (
    <section className={styles.cta}>
      <div className="container">
        <div className={styles.ctaContent}>
          <Heading as="h2" className={styles.ctaTitle}>
            Explore the Reference Architecture
          </Heading>
          <p className={styles.ctaSubtitle}>
            A needs-driven approach to building production-ready AI agent infrastructure.
          </p>
          <div className={styles.ctaButtons}>
            <Link
              className="button button--primary button--lg"
              to="/docs/">
              Read the Architecture
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title} Reference Architecture`}
      description="A needs-driven reference architecture for building production-ready autonomous AI agent infrastructure. Explore the eight fundamental challenges and seven-layer architecture.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <CallToAction />
      </main>
    </Layout>
  );
}
