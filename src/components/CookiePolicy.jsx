import LegalPageLayout from './LegalPageLayout'

const sections = [
  {
    title: '1. What cookies are',
    paragraphs: [
      'Cookies are small text files that websites may save in your browser. Similar technologies, such as browser local storage, can also keep information on your device.',
    ],
  },
  {
    title: '2. What this website uses',
    paragraphs: [
      'The website does not currently set its own analytics, advertising, or tracking cookies. It does not currently use an analytics or advertising platform.',
      'The site stores your selected appearance mode in browser local storage under “scrytechai-theme”. This remembers your Day, Night, or Auto preference on this device. Local storage is not a cookie; you can remove it through your browser’s site-data settings. Clearing it restores the automatic time-based appearance.',
    ],
  },
  {
    title: '3. Third-party services',
    paragraphs: [
      'The website requests the Inter font from Google Fonts. That request can share technical details, such as your IP address and browser information, with Google. Third-party services operate under their own privacy and cookie practices. See Google’s privacy policy at https://policies.google.com/privacy.',
      'The hosting provider may use technical storage or process request logs to deliver and secure the website. These practices depend on the provider and its configuration.',
    ],
  },
  {
    title: '4. Managing cookies and site data',
    paragraphs: [
      'Most browsers let you review, block, or delete cookies and other site data. If you clear this website’s local storage, your appearance preference will be forgotten and the site will return to automatic mode. Browser controls may affect how third-party services work.',
    ],
  },
  {
    title: '5. Changes to this policy',
    paragraphs: [
      'If we add cookies or similar technologies, we will update this policy to describe their purpose and provide any choices or notices required by applicable law.',
    ],
  },
]

export default function CookiePolicy() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      intro="This policy describes cookies and similar technologies used by the ScrytechAI website. It reflects the site’s current implementation and will be updated if these practices change."
      sections={sections}
    />
  )
}
