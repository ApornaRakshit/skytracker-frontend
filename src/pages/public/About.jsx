import { useEffect, useState } from 'react';
import api from '../../services/api';
import AboutHero from '../../components/about/AboutHero';
import WhoWeAre from '../../components/about/WhoWeAre';
import WhatWeDo from '../../components/about/WhatWeDo';

const DEFAULT_ABOUT = {
  general: {
    seo_title: 'About Us | AI Workspace Center',
    background_color: '#000000',
    content_width: '1200px',
    section_spacing: 64
  },
  about_hero: {
    visible: true,
    heading_first: 'ABOUT',
    heading_second: 'SKY TRACKER',
    subtitle: 'Innovative Solutions. Lasting Impact.',
    heading_color: '#FFFFFF',
    accent_color: '#22C55E',
    subtitle_color: '#FFFFFF',
    height: '400px',
    background_image: '/assets/about-defaults/about-hero.png',
    background_position_x: 'right',
    background_position_y: 'center',
    overlay_opacity: 0.35,
    show_diagonal_accent: true
  },
  who_we_are: {
    visible: true,
    order: 1,
    icon: 'Target',
    image_url: '',
    heading: 'WHO WE ARE',
    paragraphs: [
      'Sky Tracker is a leading event activation and distribution company, dedicated to delivering creative and effective solutions that connect brands with their audience.',
      'With a passion for innovation and a commitment to excellence, we help businesses grow and make an impact.'
    ],
    text_color: '#FFFFFF',
    icon_color: '#22C55E'
  },
  what_we_do: {
    visible: true,
    order: 2,
    icon: 'Lightbulb',
    image_url: '',
    heading: 'WHAT WE DO',
    paragraphs: [
      'We specialize in event activation, brand distribution and creative marketing solutions that help our clients achieve their goals.',
      'From nationwide retail distribution to high-impact brand activations, our team executes every campaign with precision.'
    ],
    text_color: '#FFFFFF',
    icon_color: '#22C55E'
  }
};

export default function About() {
  const [about, setAbout] = useState(DEFAULT_ABOUT);

  useEffect(() => {
    api
      .get('/pages/about')
      .then((res) => {
        if (res.data?.about) {
          setAbout({ ...DEFAULT_ABOUT, ...res.data.about });
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (about.general?.seo_title) {
      document.title = about.general.seo_title;
    }
  }, [about.general?.seo_title]);

  const blocks = [
    { key: 'who_we_are', order: Number(about.who_we_are?.order) || 1, el: <WhoWeAre key="who" data={about.who_we_are} /> },
    { key: 'what_we_do', order: Number(about.what_we_do?.order) || 2, el: <WhatWeDo key="what" data={about.what_we_do} /> }
  ].sort((a, b) => a.order - b.order);

  return (
    <div
      className="w-full flex-1"
      style={{ backgroundColor: about.general?.background_color || '#000000' }}
    >
      <AboutHero hero={about.about_hero} />

      <section
        className="mx-auto px-6 sm:px-10"
        style={{
          maxWidth: about.general?.content_width || '1200px',
          paddingTop: `${about.general?.section_spacing ?? 64}px`,
          paddingBottom: `${about.general?.section_spacing ?? 64}px`
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {blocks.map((b) => b.el)}
        </div>
      </section>
    </div>
  );
}
