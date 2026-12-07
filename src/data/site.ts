export const site = {
  name: 'Outdoor Transylvania Fly Fishing Romania',
  brand: 'Outdoor Transylvania Fly Fishing Romania',
  company: 'Outdoor Transylvania Fly Fishing Romania S.R.L.',
  email: 'transylvaniaflyfishing@yahoo.com',
  phones: ['+40 724 580 508', '+40 751 584 644'],
  whatsapp: '+40724580508',
  season: '1 April to 30 September',
  social: [
    { label: 'Facebook page', href: 'https://www.facebook.com/transylvaniaflyfishing', icon: 'facebook' },
    { label: 'Sebastian on Facebook', href: 'https://www.facebook.com/budeanu.sebastiaan', icon: 'facebook' },
    { label: 'Instagram', href: 'https://www.instagram.com/sebastiandbudeanu/', icon: 'instagram' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCJyxUU3s9G_vznLma96rAQQ', icon: 'youtube' },
    { label: 'X (Twitter)', href: 'https://twitter.com/FlyOutdoor', icon: 'x' },
  ],
  partners: [
    ['Zefix Fly Fishing', 'https://www.zefixflyfishing.de/', 'logo_zefix'],
    ['Troutline', 'https://www.troutline.ro/', 'logo_troutline'],
    ['Axe & Knife', 'https://www.facebook.com/share/18fdhisW9g/', 'logo_axeknife'],
    ['Project Healing Waters', 'https://projecthealingwaters.org/', 'logo_phw_dark'],
  ],
};

export const tel = (p: string) => `tel:${p.replace(/\s+/g, '')}`;
