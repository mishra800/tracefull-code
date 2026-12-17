/*
 * Page-level JSON-LD structured data (schema.org), keyed by URL path.
 *
 * The GLOBAL Organization + WebSite schema lives in index.html so it is on
 * every page even before JavaScript runs. The page entries below reference it
 * through "@id" (https://tracenetwork.in/#organization and /#website).
 *
 * Rendered by <StructuredData /> in App.jsx for the current route.
 * To add schema for another page, add its path here.
 */

const SITE = 'https://tracenetwork.in';
const ORG = { '@id': `${SITE}/#organization` };
const WEBSITE = { '@id': `${SITE}/#website` };

/* Service page: Service + BreadcrumbList */
const servicePage = (path, name, serviceType, description, breadcrumbName) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE}${path}#service`,
      name,
      url: `${SITE}${path}`,
      serviceType,
      provider: ORG,
      description,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: breadcrumbName, item: `${SITE}${path}` },
      ],
    },
  ],
});

/* Simple page (WebPage / CollectionPage) */
const infoPage = (type, path, name, description) => ({
  '@context': 'https://schema.org',
  '@type': type,
  '@id': `${SITE}${path}#webpage`,
  url: `${SITE}${path}`,
  name,
  description,
  isPartOf: WEBSITE,
  about: ORG,
  inLanguage: 'en-IN',
});

export const PAGE_SCHEMAS = {
  '/': {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE}/#webpage`,
    url: `${SITE}/`,
    name: 'Trace Network | IT and Cybersecurity Solutions',
    about: ORG,
    isPartOf: WEBSITE,
    inLanguage: 'en-IN',
  },

  '/network-security': servicePage(
    '/network-security',
    'Network Security Solutions',
    'Network Security and Cybersecurity',
    'Enterprise network security solutions for protecting business networks and IT environments.',
    'Network Security'
  ),

  '/networking': servicePage(
    '/networking',
    'Enterprise Networking Solutions',
    'Enterprise Networking',
    'Enterprise networking solutions for business connectivity, network design and network infrastructure.',
    'Networking'
  ),

  '/infrastructure': servicePage(
    '/infrastructure',
    'IT Infrastructure Solutions',
    'IT Infrastructure and Data Center Solutions',
    'IT infrastructure solutions for enterprise environments, data centers, servers, storage and cloud infrastructure.',
    'Infrastructure'
  ),

  '/visibility': servicePage(
    '/visibility',
    'Network Visibility Solutions',
    'Network Monitoring and Security Visibility',
    'Network visibility and monitoring solutions to support enterprise network operations and security monitoring.',
    'Visibility'
  ),

  '/collaboration': servicePage(
    '/collaboration',
    'Business Collaboration Solutions',
    'Business Communication and Collaboration',
    'Business collaboration and communication solutions supporting workplace communication and productivity.',
    'Collaboration'
  ),

  '/events': infoPage(
    'CollectionPage',
    '/events',
    'Events | Trace Network',
    'Events, activities and updates published by Trace Network.'
  ),

  '/blogs': {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE}/blogs#blog`,
    url: `${SITE}/blogs`,
    name: 'Trace Network Blog',
    description:
      'Articles and insights about enterprise networking, cybersecurity, IT infrastructure and technology.',
    publisher: ORG,
    inLanguage: 'en-IN',
  },

  '/news': infoPage(
    'CollectionPage',
    '/news',
    'News | Trace Network',
    'Company news, announcements and updates from Trace Network.'
  ),

  '/certificate': infoPage(
    'WebPage',
    '/certificate',
    'Certificates | Trace Network',
    'Company certificates and credentials published by Trace Network.'
  ),

  '/iso': infoPage(
    'WebPage',
    '/iso',
    'ISO Certifications | Trace Network',
    'Information about ISO standards and certification credentials published by Trace Network.'
  ),

  '/noc': servicePage(
    '/noc',
    'Network Operations Center Services',
    'Network Operations and Monitoring',
    'Network operations services for monitoring, performance management, troubleshooting and IT infrastructure support.',
    'NOC Services'
  ),

  '/security-audits': servicePage(
    '/security-audits',
    'Cybersecurity Audit Services',
    'Cybersecurity and IT Security Audits',
    'Security audit services to assess IT security controls, identify risks and support security improvements.',
    'Security Audits'
  ),

  '/software-licensing-productivity-solutions': servicePage(
    '/software-licensing-productivity-solutions',
    'Software Licensing and Productivity Solutions',
    'Enterprise Software Licensing and Productivity',
    'Software licensing and productivity solutions for business software and workplace productivity.',
    'Software Licensing & Productivity Solutions'
  ),

  '/network-penetration-testing': servicePage(
    '/network-penetration-testing',
    'Network Penetration Testing Services',
    'Network Penetration Testing and Vulnerability Assessment',
    'Authorized network penetration testing to identify security weaknesses and provide remediation recommendations.',
    'Network Penetration Testing'
  ),

  '/professional-services': servicePage(
    '/professional-services',
    'Professional IT Services',
    'Professional IT and Cybersecurity Consulting',
    'Professional IT services and consulting for business technology and cybersecurity needs.',
    'Professional Services'
  ),

  /* ---------- AI Solutions ----------
     Organization + WebSite are NOT repeated here: they come from the global
     schema in index.html (same @id), so this page only adds its own nodes. */
  '/ai-solutions/ai-infrastructure': {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE}/ai-solutions/ai-infrastructure/#webpage`,
        url: `${SITE}/ai-solutions/ai-infrastructure/`,
        name: 'AI Infrastructure Solutions | Trace Network',
        description:
          'Explore AI infrastructure solutions from Trace Network. Build a reliable, scalable and efficient technology infrastructure to support artificial intelligence workloads and business requirements.',
        isPartOf: WEBSITE,
        about: { '@id': `${SITE}/ai-solutions/ai-infrastructure/#service` },
        breadcrumb: { '@id': `${SITE}/ai-solutions/ai-infrastructure/#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${SITE}/ai-solutions/ai-infrastructure/#service`,
        name: 'AI Infrastructure Solutions',
        serviceType: 'AI Infrastructure Solutions',
        description:
          'AI infrastructure solutions designed to support scalable computing, efficient AI workloads and business technology requirements.',
        url: `${SITE}/ai-solutions/ai-infrastructure/`,
        provider: ORG,
        areaServed: { '@type': 'Country', name: 'India' },
        audience: { '@type': 'BusinessAudience' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE}/ai-solutions/ai-infrastructure/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'AI Solutions', item: `${SITE}/ai-solutions/` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'AI Infrastructure',
            item: `${SITE}/ai-solutions/ai-infrastructure/`,
          },
        ],
      },
    ],
  },

  '/ai-solutions/ai-cloud': {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE}/ai-solutions/ai-cloud/#webpage`,
        url: `${SITE}/ai-solutions/ai-cloud/`,
        name: 'AI Cloud | GPU Cloud, Hybrid & Private Cloud for AI Workloads | Trace Network',
        description:
          'Access the cloud infrastructure needed to develop, deploy and scale AI workloads. Trace Network helps you identify GPU, hybrid and private cloud solutions tailored to your AI requirements.',
        isPartOf: WEBSITE,
        about: { '@id': `${SITE}/ai-solutions/ai-cloud/#service` },
        breadcrumb: { '@id': `${SITE}/ai-solutions/ai-cloud/#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${SITE}/ai-solutions/ai-cloud/#service`,
        name: 'AI Cloud Solutions',
        serviceType: 'AI Cloud Solutions',
        description:
          'GPU, hybrid and private cloud solutions designed to support AI workloads, model development and scalable computing requirements.',
        url: `${SITE}/ai-solutions/ai-cloud/`,
        provider: ORG,
        areaServed: { '@type': 'Country', name: 'India' },
        audience: { '@type': 'BusinessAudience' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE}/ai-solutions/ai-cloud/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'AI Solutions', item: `${SITE}/ai-solutions/` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'AI Cloud',
            item: `${SITE}/ai-solutions/ai-cloud/`,
          },
        ],
      },
    ],
  },

  '/ai-solutions/ai-security': {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE}/ai-solutions/ai-security/#webpage`,
        url: `${SITE}/ai-solutions/ai-security/`,
        name: 'AI Security | AI Data Security, Shadow AI & DLP | Trace Network',
        description:
          'Protect your data as AI enters the enterprise. Trace Network secures data, users and AI environments with AI data security, shadow AI protection, DLP, zero trust, endpoint and network security.',
        isPartOf: WEBSITE,
        about: { '@id': `${SITE}/ai-solutions/ai-security/#service` },
        breadcrumb: { '@id': `${SITE}/ai-solutions/ai-security/#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${SITE}/ai-solutions/ai-security/#service`,
        name: 'AI Security Solutions',
        serviceType: 'AI Security Solutions',
        description:
          'Enterprise AI security solutions including AI data security, shadow AI protection, data loss prevention, zero trust, and endpoint protection.',
        url: `${SITE}/ai-solutions/ai-security/`,
        provider: ORG,
        areaServed: { '@type': 'Country', name: 'India' },
        audience: { '@type': 'BusinessAudience' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE}/ai-solutions/ai-security/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'AI Solutions', item: `${SITE}/ai-solutions/` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'AI Security',
            item: `${SITE}/ai-solutions/ai-security/`,
          },
        ],
      },
    ],
  },

  '/ai-solutions/ai-labs': {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE}/ai-solutions/ai-labs/#webpage`,
        url: `${SITE}/ai-solutions/ai-labs/`,
        name: 'AI Labs Setup | Turnkey AI & ML Labs for Universities & Enterprises | Trace Network',
        description:
          'Set up turnkey AI and machine learning labs with high-performance GPU workstations, servers, platforms, and storage for universities, research institutes, and enterprises.',
        isPartOf: WEBSITE,
        about: { '@id': `${SITE}/ai-solutions/ai-labs/#service` },
        breadcrumb: { '@id': `${SITE}/ai-solutions/ai-labs/#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${SITE}/ai-solutions/ai-labs/#service`,
        name: 'AI Labs Setup & Solutions',
        serviceType: 'AI Labs Setup',
        description:
          'Turnkey AI/ML lab infrastructure with high-performance GPU workstations, GPU servers, AI software platforms, and enterprise storage.',
        url: `${SITE}/ai-solutions/ai-labs/`,
        provider: ORG,
        areaServed: { '@type': 'Country', name: 'India' },
        audience: { '@type': 'BusinessAudience' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE}/ai-solutions/ai-labs/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'AI Solutions', item: `${SITE}/ai-solutions/` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'AI Labs',
            item: `${SITE}/ai-solutions/ai-labs/`,
          },
        ],
      },
    ],
  },
};

/* Path → schema, ignoring a trailing slash and letter case. */
export function getPageSchema(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '').toLowerCase() || '/';
  return PAGE_SCHEMAS[clean] || null;
}
