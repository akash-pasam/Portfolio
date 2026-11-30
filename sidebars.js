/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  portfolioSidebar: [
    'intro',
    'experience',
    {
      type: 'category',
      label: 'Architecture & Case Studies',
      collapsed: false,
      items: [
        'projects/eks-platform',
        'projects/gitops-iac',
      ],
    },
    'skills-certs',
  ],
};

module.exports = sidebars;
