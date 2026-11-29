import LegalPageLayout from './LegalPageLayout'

const sections = [
  {
    title: '1. Information this website handles',
    paragraphs: [
      'The website stores your appearance preference (Auto, Day, or Night) in your browser’s local storage so it can remember your choice. This preference stays on your device and is not sent to ScrytechAI.',
      'The contact form currently operates as a front-end demonstration. When you fill it in, the entered details remain in the page while it is open; this website does not transmit or store the submission. The confirmation shown after submission does not mean ScrytechAI has received your message. Please do not enter confidential or sensitive information in this form. To contact us, email scrytechai@gmail.com.',
    ],
  },
  {
    title: '2. Information processed by service providers',
    paragraphs: [
      'The site loads the Inter typeface from Google Fonts. When your browser requests the font, Google may receive technical information such as your IP address, browser details, and the requested resource. Google processes that information under its own privacy terms.',
      'The website’s hosting provider may process standard server and security logs, which can include your IP address, request time, browser or device information, and the page requested. Log handling and retention depend on the hosting provider and its configuration.',
    ],
  },
  {
    title: '3. Cookies and analytics',
    paragraphs: [
      'The website does not currently use advertising cookies or analytics tools. It uses browser local storage only for the appearance preference described above. Your browser controls let you clear local storage and manage cookies or other site data.',
    ],
  },
  {
    title: '4. How information may be used',
    paragraphs: [
      'Technical information handled by the hosting provider may be used to deliver, protect, and troubleshoot the website. ScrytechAI does not receive contact-form submissions through the current demonstration form.',
    ],
  },
  {
    title: '5. Retention and security',
    paragraphs: [
      'Your appearance preference remains in your browser until you change or clear it. Server-log retention is determined by the hosting provider. We use reasonable measures appropriate to a public informational website, but no internet transmission or storage method can be guaranteed completely secure.',
    ],
  },
  {
    title: '6. Your choices and requests',
    paragraphs: [
      'You can change your appearance setting at any time using the theme icon, or clear this site’s local storage through your browser. For privacy questions or requests concerning information processed by ScrytechAI, contact scrytechai@gmail.com. Depending on the laws that apply to you, you may have rights to request access, correction, deletion, or other controls over personal information.',
    ],
  },
  {
    title: '7. Children’s privacy',
    paragraphs: [
      'This website is intended for businesses and general audiences, and is not directed to children. We do not knowingly collect personal information from children through this website.',
    ],
  },
  {
    title: '8. Changes to this policy',
    paragraphs: [
      'We may update this policy when the website or its data practices change. The latest version will be posted on this page with its updated date.',
    ],
  },
]

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      intro="ScrytechAI (“we”, “us”, or “our”) respects your privacy. This policy explains what information may be handled when you visit this website and the choices available to you."
      sections={sections}
    />
  )
}
