// @ts-check
const {themes} = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Akash Reddy | Senior Cloud & Kubernetes Engineer',
  tagline: 'Enterprise Amazon EKS, Platform Engineering, & GitOps Architecture',
  url: 'https://akash-pasam.github.io',
  baseUrl: '/portfolio/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  organizationName: 'akash-pasam',
  projectName: 'portfolio',
  trailingSlash: false,

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
        },
        blog: false,
        theme: {
          customCss: undefined,
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Akash Reddy',
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'portfolioSidebar',
            position: 'left',
            label: 'Portfolio & Architecture',
          },
          {
            href: 'mailto:akashreddypasam@gmail.com',
            label: 'Contact',
            position: 'right',
          },
          {
            href: 'https://github.com/akash-pasam',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        copyright: `Copyright Â© ${new Date().getFullYear()} Akash Reddy. Built with Docusaurus.`,
      },
      prism: {
        theme: themes.github,
        darkTheme: themes.dracula,
        additionalLanguages: ['hcl', 'yaml', 'bash'],
      },
    }),
};

module.exports = config;
