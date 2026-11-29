import LegalPageLayout from './LegalPageLayout'

const sections = [
  {
    title: '1. About these terms',
    paragraphs: [
      'These terms apply to your access to and use of the ScrytechAI website. By using the website, you agree to follow these terms and applicable laws. If you do not agree, please do not use the website.',
      'These terms cover the website only. Any consulting, development, or other services require a separate written agreement between the relevant parties.',
    ],
  },
  {
    title: '2. Website information',
    paragraphs: [
      'The website provides general information about ScrytechAI and its capabilities. Descriptions, examples, diagrams, performance figures, and other materials are illustrative and may change. They are not a quote, project commitment, or guarantee of a particular result.',
      'You should assess whether information on this website is suitable for your needs and seek professional advice where appropriate.',
    ],
  },
  {
    title: '3. Acceptable use',
    paragraphs: [
      'Use the website lawfully and do not attempt to disrupt its operation, bypass security controls, introduce malicious code, or access systems or information without authorization.',
      'Do not use the website or its content in a way that infringes another person’s rights or violates applicable law.',
    ],
  },
  {
    title: '4. Intellectual property',
    paragraphs: [
      'Unless stated otherwise, the website and its content—including text, design, graphics, and ScrytechAI branding—are owned by or licensed to ScrytechAI and are protected by applicable intellectual-property laws.',
      'You may access and view the website for personal or internal business reference. You may not reproduce, adapt, distribute, publish, or commercially exploit website content without prior written permission, except where applicable law permits.',
    ],
  },
  {
    title: '5. Contact form and communications',
    paragraphs: [
      'The contact form currently functions as a front-end demonstration. Submitting it does not send a message to ScrytechAI or create a business relationship. For inquiries, contact scrytechai@gmail.com directly.',
      'Emailing or otherwise contacting ScrytechAI does not create a service contract. Any engagement is subject to a separate written agreement.',
    ],
  },
  {
    title: '6. Third-party services and links',
    paragraphs: [
      'The website may link to third-party websites or rely on third-party services. These are provided for convenience; ScrytechAI does not control and is not responsible for third-party content, availability, or practices. Your use of those services is subject to their own terms and policies.',
    ],
  },
  {
    title: '7. Availability and disclaimers',
    paragraphs: [
      'We aim to keep the website available and current, but do not guarantee uninterrupted access, accuracy, completeness, or error-free operation. To the extent permitted by law, the website is provided “as is” and “as available”, without warranties not expressly stated in a separate written agreement.',
    ],
  },
  {
    title: '8. Limitation of liability',
    paragraphs: [
      'To the extent permitted by applicable law, ScrytechAI is not liable for indirect, incidental, special, or consequential loss arising from use of, or inability to use, this informational website. Nothing in these terms limits liability where such limitation is prohibited by law.',
    ],
  },
  {
    title: '9. Changes and governing law',
    paragraphs: [
      'We may revise these terms by posting an updated version on this page. The revised terms apply from the date they are posted.',
      'These terms are intended to be governed by the laws of India, subject to mandatory laws that apply to you. Any dispute forum or jurisdiction should be confirmed in a signed service agreement or with qualified legal counsel.',
    ],
  },
]

export default function TermsOfService() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      intro="Welcome to the ScrytechAI website. These terms explain the basic rules for using this website. They are written for this informational site and do not replace a negotiated agreement for professional services."
      sections={sections}
    />
  )
}
