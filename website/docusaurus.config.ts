import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Agentic Platform',
  tagline: 'Reference Architecture for Production-Ready AI Agents',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  // Replace with your actual GitHub Pages URL
  url: 'https://raphaelmansuy.github.io',
  
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/agentic_platform_reference/',

  // GitHub pages deployment config.
  organizationName: 'raphaelmansuy', // Your GitHub org/user name
  projectName: 'agentic_platform_reference', // Your repo name
  deploymentBranch: 'gh-pages',
  
  // Trailing slash configuration for GitHub Pages
  trailingSlash: true,

  onBrokenLinks: 'throw',

  // Markdown configuration
  markdown: {
    format: 'detect',
  },

  // Useful metadata like html lang
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Global metadata
  headTags: [
    // Preconnect to Google Fonts for faster font loading
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
    // Preload the Google Fonts stylesheet for faster font loading
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap',
        as: 'style',
      },
    },
    // Structured data for search engines
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org/',
        '@type': 'WebSite',
        name: 'Agentic Platform',
        url: 'https://raphaelmansuy.github.io/agentic_platform_reference/',
      }),
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Update this to your repo
          editUrl: 'https://github.com/raphaelmansuy/agentic_platform_reference/tree/main/',
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: 'Agentic Platform Blog',
            description: 'Latest updates and articles from Agentic Platform',
          },
          // Update this to your repo
          editUrl: 'https://github.com/raphaelmansuy/agentic_platform_reference/tree/main/',
          blogTitle: 'Blog',
          blogDescription: 'Latest updates and articles',
          postsPerPage: 10,
          blogSidebarTitle: 'All posts',
          blogSidebarCount: 'ALL',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        // Sitemap configuration
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
        // Google Analytics - uncomment and add your tracking ID
        // gtag: {
        //   trackingID: 'G-XXXXXXXXXX',
        //   anonymizeIP: true,
        // },
      } satisfies Preset.Options,
    ],
  ],

  // Additional plugins
  plugins: [
    // Local search plugin
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        docsRouteBasePath: '/docs',
        blogRouteBasePath: '/blog',
        indexDocs: true,
        indexBlog: true,
        indexPages: true,
      },
    ],
    // Ideal image plugin for WebP/AVIF compression
    [
      '@docusaurus/plugin-ideal-image',
      {
        quality: 70,
        max: 1030,
        min: 640,
        steps: 2,
        disableInDev: false,
      },
    ],
    // PWA plugin for offline support
    [
      '@docusaurus/plugin-pwa',
      {
        debug: true,
        offlineModeActivationStrategies: [
          'appInstalled',
          'standalone',
          'queryString',
        ],
        pwaHead: [
          {
            tagName: 'link',
            rel: 'icon',
            href: '/img/logo.png',
          },
          {
            tagName: 'link',
            rel: 'manifest',
            href: '/manifest.json',
          },
          {
            tagName: 'meta',
            name: 'theme-color',
            content: '#0f172a',
          },
          {
            tagName: 'meta',
            name: 'apple-mobile-web-app-capable',
            content: 'yes',
          },
          {
            tagName: 'meta',
            name: 'apple-mobile-web-app-status-bar-style',
            content: '#000',
          },
          {
            tagName: 'link',
            rel: 'apple-touch-icon',
            href: '/img/logo.png',
          },
          {
            tagName: 'link',
            rel: 'mask-icon',
            href: '/img/logo.svg',
            color: '#0f172a',
          },
          {
            tagName: 'meta',
            name: 'msapplication-TileImage',
            content: '/img/logo.png',
          },
          {
            tagName: 'meta',
            name: 'msapplication-TileColor',
            content: '#000',
          },
        ],
      },
    ],
  ],

  themeConfig: {
    // Social card image for sharing
    image: 'img/social-card.png',
    
    // SEO metadata
    metadata: [
      {name: 'keywords', content: 'agentic platform, AI agents, autonomous agents, LLM orchestration, agent architecture, MCP protocol, A2A protocol, AI infrastructure, production AI agents, agent reliability'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'twitter:site', content: '@raphaelmansuy'},
      {property: 'og:type', content: 'website'},
    ],
    
    // Color mode configuration
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    
    // Announcement bar disabled for cleaner UX
    // announcementBar: {
    //   id: 'announcement',
    //   content: '⭐️ If you like this template, give it a star on <a target="_blank" rel="noopener noreferrer" href="https://github.com/your-username/your-repo-name">GitHub</a>! ⭐️',
    //   backgroundColor: '#25c2a0',
    //   textColor: '#ffffff',
    //   isCloseable: true,
    // },
    
    navbar: {
      title: 'Agentic Platform',
      hideOnScroll: true,
      logo: {
        alt: 'Agentic Platform Logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/about', label: 'About', position: 'left'},
        // Right side items
        {
          href: 'https://github.com/raphaelmansuy/agentic_platform_reference',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
      ],
    },
    
    footer: {
      style: 'light',
      logo: {
        alt: 'Agentic Platform Logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        href: 'https://github.com/raphaelmansuy/agentic_platform_reference',
        width: 160,
      },
      links: [
        {
          title: 'Reference Architecture',
          items: [
            {
              label: 'Introduction',
              to: '/docs/',
            },
            {
              label: 'Core Concepts',
              to: '/docs/category/core-concepts',
            },
            {
              label: 'The Eight Needs',
              to: '/docs/category/the-eight-needs',
            },
            {
              label: 'Architecture',
              to: '/docs/category/architecture',
            },
            {
              label: 'Technology Landscape',
              to: '/docs/category/technology-landscape',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub Discussions',
              href: 'https://github.com/raphaelmansuy/agentic_platform_reference/discussions',
            },
            {
              label: 'Twitter',
              href: 'https://twitter.com/raphaelmansuy',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Blog',
              to: '/blog',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/raphaelmansuy/agentic_platform_reference',
            },
            {
              label: 'About',
              to: '/about',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Agentic Platform. Built with Docusaurus.`,
    },
    
    // Prism code highlighting
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'yaml', 'typescript', 'python'],
    },
    
    // Table of contents configuration
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    
    // Docs configuration
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
