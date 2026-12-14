import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://akcent-docs.pages.dev',

  integrations: [
    starlight({
      title: 'Akcent Docs',

      description:
        'Community-maintained documentation for Restaurant Tycoon 3 Wiki editors.',

      logo: {
        src: './src/assets/logo-icon.png',
        alt: 'Akcent Docs',
      },

      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/AkcentG/akcent-docs',
        },
        {
          icon: 'discord',
          label: 'Discord',
          href: 'https://discord.gg/EzySztb9jE',
        },
      ],

      editLink: {
        baseUrl:
          'https://github.com/AkcentG/akcent-docs/edit/main/',
      },

      customCss: ['./src/styles/custom.css'],

      components: {
        Head: './src/components/Head.astro',
        PageFrame: './src/components/PageFrame.astro',
      },

      sidebar: [
        {
          label: '📘 Getting Started',
          collapsed: false,
          items: [
            { label: 'Introduction', link: '/introduction/' },
            { label: 'Quick Start', link: '/quick-start/' },
            { label: 'Useful Links', link: '/useful-links/' },
          ],
        },
        {
          label: '💡 Guides',
          collapsed: false,
          items: [
            { label: 'Tips & Tricks', link: '/tips/' },
            { label: 'Questions & Answers', link: '/qa/' },
          ],
        },
        {
          label: '📚 Resources',
          collapsed: false,
          items: [
            { label: 'Reference Library', link: '/reference-library/' },
            {
              label: 'Image Sourcing',
              collapsed: true,
              items: [
                {
                  label: 'Overview',
                  link: '/reference-library/image-sourcing/',
                },
                {
                  label: 'BloxDump',
                  link: '/reference-library/image-sourcing/blox-dump/',
                },
                {
                  label: 'Fleasion',
                  link: '/reference-library/image-sourcing/fleasion/',
                },
              ],
            },
            {
              label: 'Wiki Module Information',
              collapsed: true,
              items: [
                {
                  label: 'Build Mode Items',
                  link: '/reference-library/module-information/build-mode-items/',
                },
                {
                  label: 'Food Items',
                  link: '/reference-library/module-information/food-items/',
                },
                {
                  label: 'Country Data',
                  link: '/reference-library/module-information/country-data/',
                },
              ],
            },
            { label: 'Credits', link: '/credits/' },
            { label: 'About', link: '/about/' },
            { label: 'Contact', link: '/contact/' },
            { label: 'Disclaimer', link: '/disclaimer/' },
            { label: 'Copyright Information', link: '/copyright/' },
          ],
        },
      ],
    }),
  ],
});