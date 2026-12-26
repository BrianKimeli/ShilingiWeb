export interface TermsSection {
  title: string;
  content: string;
}

export const termsSection: TermsSection[] = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By downloading or using Shilingi, these terms will automatically apply to you, you should make sure therefore that you read them carefully before using the app.",
  },
  {
    title: "2. Use of the App",
    content:
      "Shilingi is a personal finance tool intended for your own private use. You are not allowed to copy or modify the app, any part of the app, or our trademarks in any way. You are not allowed to attempt to extract the source code of the app.",
  },
  {
    title: "3. SMS Reading & Accuracy",
    content:
      "The app functions by reading financial transaction SMS messages on your device. While we strive for 100% accuracy in parsing, Shilingi is not responsible for any financial decisions made based on potentially incorrect interpretations of these messages. Always verify your actual bank or M-PESA balance via official channels.",
  },
  {
    title: "4. Offline Responsibility",
    content:
      "Since Shilingi stores all data locally on your device, it is your responsibility to keep your phone secure. We are not responsible for any data loss if your device is lost, stolen, or damaged, or if you clear the app's cache and storage.",
  },
  {
    title: "5. No Financial Advice",
    content:
      "The insights and information provided by Shilingi are for informational purposes only and do not constitute professional financial advice. Always consult with a qualified financial advisor for serious financial planning.",
  },
  {
    title: "6. Changes to These Terms",
    content:
      "We may update our Terms of Service from time to time. Thus, you are advised to review this page periodically for any changes. We will notify you of any changes by posting the new Terms of Service on this page.",
  },
  {
    title: "7. Contact Us",
    content:
      "If you have any questions or suggestions about our Terms of Service, do not hesitate to contact the developer.",
  },
];

/**
 * Terms of service for The Shilingi Times website (shilingi.net).
 * Kept separate from `termsSection` above, which covers the Shilingi Android app.
 */
export const websiteTermsSections: TermsSection[] = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing or reading The Shilingi Times (shilingi.net), you agree to these Terms of Service. These terms apply to the website only; the Shilingi Android app is governed by its own terms at shilingi.net/terms.",
  },
  {
    title: "2. Editorial Information Only (Not Financial Advice)",
    content:
      "Articles, analysis, calculators, and commentary published on The Shilingi Times are for general informational and educational purposes only. They do not constitute financial, investment, tax, or legal advice. Always verify rates, fees, and product terms with official institutions or a licensed advisor before making financial decisions.",
  },
  {
    title: "3. Intellectual Property & Fair Use",
    content:
      "Unless otherwise credited, original articles, graphics, and branding on The Shilingi Times are owned by Shilingi / FinesseQ. You may share links and quote brief excerpts with clear attribution and a link back to the original article. Reproducing full articles or scraping content for commercial use requires prior written permission.",
  },
  {
    title: "4. Reader Comments & Conduct",
    content:
      "When posting a comment, you are responsible for what you write. Do not post spam, harassment, defamatory statements, unlawful material, or misleading financial promotions. We reserve the right to moderate, hide, or remove comments that violate these rules.",
  },
  {
    title: "5. Newsletters, Sponsors & External Links",
    content:
      "Sponsored placements and partner content are labelled clearly. External links are provided for convenience and source verification; we are not responsible for the content, availability, or privacy practices of third-party websites.",
  },
  {
    title: "6. Availability & Limitation of Liability",
    content:
      "We aim to keep The Shilingi Times accurate and available, but the site is provided 'as is' without warranties of uninterrupted access or completeness. To the fullest extent permitted by law, we are not liable for any loss or damage arising from reliance on content published on the site.",
  },
  {
    title: "7. Governing Law",
    content:
      "These Terms of Service are governed by the laws of the Republic of Kenya.",
  },
  {
    title: "8. Changes & Contact",
    content:
      "We may update these terms as the publication evolves. Continued use of the site after updates constitutes acceptance of the revised terms. Questions can be sent to briankimeli06@gmail.com.",
  },
];
