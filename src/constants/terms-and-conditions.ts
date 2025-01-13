const serviceName = '[Website/Service Name]';
const minimumAge = '[minimum age]';
const effectiveDate = '[Date]';
const contactInformation = '[contact information]';
const stateOrCountry = '[State/Country]';

export type Subsection = {
  title: string;
  content?: string;
  subsections?: Subsection[];
};

export type Policy = {
  title: string;
  content?: string;
  subsections?: Subsection[];
};

export const DEGEN_ARENA_POLICIES: Policy[] = [
  {
    title: 'Acceptance of Terms',
    content: `By accessing and using ${serviceName} ("Service"), you agree to comply with and be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use the Service.`,
  },
  {
    title: 'Changes to Terms',
    content:
      'We reserve the right to modify these Terms at any time. Any changes will be posted on this page, and your continued use of the Service constitutes acceptance of the modified Terms.',
  },
  {
    title: 'Use of the Service',
    subsections: [
      {
        title: 'Eligibility',
        content: `You must be at least ${minimumAge} to use the Service.`,
      },
      {
        title: 'Account',
        content:
          'You are responsible for maintaining the confidentiality of your account and password and for all activities that occur under your account.',
      },
      {
        title: 'Prohibited Activities',
        content:
          'You agree not to use the Service for any unlawful or prohibited activities, including but not limited to:',
        subsections: [
          {
            title: 'Violating Laws',
            content: 'Violating any applicable laws or regulations.',
          },
          {
            title: 'Intellectual Property',
            content: 'Infringing on any intellectual property rights.',
          },
          {
            title: 'Malicious Content',
            content: 'Distributing harmful or malicious content.',
          },
        ],
      },
    ],
  },
  {
    title: 'Content',
    subsections: [
      {
        title: 'Your Content',
        content:
          'You retain ownership of the content you submit to the Service. However, by submitting content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and distribute your content.',
      },
      {
        title: 'Our Content',
        content:
          'All content provided by us on the Service is protected by intellectual property rights and may not be used without our permission.',
      },
    ],
  },
  {
    title: 'Termination',
    content:
      'We may terminate or suspend your access to the Service at any time, without prior notice or liability, for any reason, including if you breach these Terms.',
  },
  {
    title: 'Disclaimer of Warranties',
    content:
      'The Service is provided on an "as is" and "as available" basis. We make no warranties, express or implied, regarding the Service, including but not limited to warranties of merchantability, fitness for a particular purpose, and non-infringement.',
  },
  {
    title: 'Limitation of Liability',
    content:
      'To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from:',
    subsections: [
      {
        title: 'Your Use',
        content: 'Your use or inability to use the Service.',
      },
      {
        title: 'Unauthorized Access',
        content:
          'Any unauthorized access to or use of our servers and/or any personal information stored therein.',
      },
    ],
  },
  {
    title: 'Governing Law',
    content: `These Terms are governed by and construed in accordance with the laws of ${stateOrCountry}, without regard to its conflict of law principles.`,
  },
  {
    title: 'Contact Us',
    content: `If you have any questions about these Terms, please contact us at ${contactInformation}.`,
  },
  {
    title: 'Privacy Policy',
    subsections: [
      {
        title: 'Effective Date',
        content: effectiveDate,
      },
      {
        title: 'Introduction',
        content: `${serviceName} ("Service") values your privacy. This Privacy Policy outlines how we collect, use, and protect your personal information.`,
      },
      {
        title: 'Information We Collect',
        subsections: [
          {
            title: 'Personal Information',
            content:
              'We may collect personal information such as your name, email address, and payment information when you register for the Service, make a purchase, or contact us.',
          },
          {
            title: 'Usage Data',
            content:
              'We collect information about how you use the Service, including your IP address, browser type, and pages visited.',
          },
        ],
      },
      {
        title: 'How We Use Your Information',
        subsections: [
          {
            title: 'To Provide the Service',
            content:
              'We use your personal information to provide and improve the Service.',
          },
          {
            title: 'To Communicate',
            content:
              'We may use your contact information to send you updates, promotional materials, and other information related to the Service.',
          },
          {
            title: 'To Improve the Service',
            content:
              'We analyze usage data to understand how the Service is used and to improve its functionality.',
          },
        ],
      },
      {
        title: 'Sharing Your Information',
        content:
          'We do not sell or rent your personal information to third parties. We may share your information with:',
        subsections: [
          {
            title: 'Service Providers',
            content:
              'Third-party companies that assist us in providing the Service.',
          },
          {
            title: 'Legal Requirements',
            content: 'If required by law or to protect our rights.',
          },
        ],
      },
      {
        title: 'Security',
        content:
          'We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. However, no internet transmission is completely secure, and we cannot guarantee absolute security.',
      },
      {
        title: 'Your Rights',
        content: `You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us at ${contactInformation}.`,
      },
      {
        title: 'Cookies',
        content:
          'We use cookies to enhance your experience on the Service. You can control the use of cookies through your browser settings.',
      },
      {
        title: "Children's Privacy",
        content: `The Service is not intended for children under the age of ${minimumAge}. We do not knowingly collect personal information from children under this age.`,
      },
      {
        title: 'Changes to This Privacy Policy',
        content:
          'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.',
      },
      {
        title: 'Contact Us',
        content: `If you have any questions about this Privacy Policy, please contact us at ${contactInformation}.`,
      },
    ],
  },
];
