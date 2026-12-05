import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const DEFAULT_HOMEPAGE = {
  header: {
    visible: true,
    logo_url: '',
    logo_width: 180,
    logo_height: 60,
    logo_position: 'left',
    company_name: 'SKY TRACKER',
    tagline: 'EVENT ACTIVATION | DISTRIBUTION'
  },
  hero: {
    visible: true,
    heading: 'SKY TRACKER',
    subheading: 'EVENT ACTIVATION | DISTRIBUTION',
    description: '',
    text_align: 'left',
    desktop_text_align: 'left',
    text_color: '#FFFFFF',
    background_color: '#000000',
    background_image: ''
  },
  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    whatsapp: '',
    visible: true,
    icon_size: 18,
    order: ['facebook', 'instagram', 'youtube', 'whatsapp']
  },
  skyline: {
    visible: true,
    image_url: '',
    height: 160,
    color: '#22C55E',
    position: 'bottom',
    bottom_bg_color: '#22C55E'
  },
  footer: {
    visible: true,
    copyright_text: 'Sky Tracker Limited © website 2012',
    description: '',
    background_color: '#22C55E',
    text_color: '#FFFFFF',
    show_navigation: true
  }
};

const SiteContext = createContext({
  settings: {},
  homepage: DEFAULT_HOMEPAGE,
  navigation: [],
  clients: [],
  loading: true,
  refreshSite: () => {}
});

export function SiteProvider({ children }) {
  const [data, setData] = useState({
    settings: {},
    homepage: DEFAULT_HOMEPAGE,
    navigation: [],
    clients: []
  });
  const [loading, setLoading] = useState(true);

  const fetchSite = async () => {
    try {
      const [siteRes, homeRes, navRes] = await Promise.all([
        api.get('/public/site'),
        api.get('/homepage'),
        api.get('/navigation')
      ]);

      setData({
        settings: siteRes.data.settings || {},
        homepage: homeRes.data.homepage || DEFAULT_HOMEPAGE,
        navigation: navRes.data.items || siteRes.data.navigation || [],
        clients: siteRes.data.clients || []
      });
    } catch {
      // Fallback to defaults if API is unavailable
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSite();
  }, []);

  return (
    <SiteContext.Provider value={{ ...data, loading, refreshSite: fetchSite }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
