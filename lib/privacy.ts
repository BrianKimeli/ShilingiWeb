export interface PrivacySection {
  title: string;
  content: string;
}

export const privacySections: PrivacySection[] = [
  {
    title: "1. Introduction",
    content: "Welcome to Shilingi, an application developed by Brian Kimeli, operating publicly under the developer name FinesseQ ('we', 'us', or 'our'). We are committed to protecting your privacy and ensuring that your financial data remains secure and private.",  },
  {
    title: "2. Data Collection & Processing (Offline First)",
    content:
      "Shilingi operates strictly as an offline-first application. We do not maintain external servers, and we do not collect, harvest, store, or transmit your personal or financial information to any third party or remote server. All application data remains processed exclusively on your local mobile device.",
  },
  {
    title: "3. Sensitive Permissions & SMS Transaction Automation",
    content:
      "To deliver our core functionality of automated financial tracking, budgeting, and transaction categorization, Shilingi requests access to the sensitive READ_SMS permission. This permission is strictly utilized to process incoming automated financial transaction notifications locally on your device. No non-financial SMS logs are read, and no text message contents are exfiltrated or transmitted off your device.",
  },
  {
    title: "4. Secure Storage of Information",
    content:
      "All structured transaction data, budget allocations, and informal savings group tracking parameters are localized within a secure sandboxed database on your device. This data is omitted from external cloud backup routines managed by the application.",
  },
  {
    title: "5. Third-Party Libraries and SDKs",
    content:
      "We prioritize data minimization. Shilingi does not integrate third-party advertising SDKs, analytic tracking networks, or remote cloud telemetry components that silently aggregate user interactions or financial parameters.",
  },
  {
    title: "6. Data Retention and Deletion Rights",
    content:
      "As all data is structurally isolated to your local hardware, you retain absolute sovereignty over your records. You can execute full data erasure at any time by utilizing the 'Clear Storage' function inside your Android System Settings or by uninstalling the application. These actions instantly and permanently destroy all data processed by Shilingi.",
  },
  {
    title: "7. Contact Information",
    content:
      "For inquiries regarding this Privacy Policy or our offline data handling practices, please contact the developer via email at briankimeli06@gmail.com.",
  },
];


/**
 * Privacy policy for the Shilingi website (The Shilingi Times at shilingi.net).
 * Kept separate from `privacySections` above, which covers the Shilingi Android app
 * and is linked from app store listings. Do not merge or remove the app policy.
 */
export const websitePrivacySections: PrivacySection[] = [
  {
    title: "1. Who We Are",
    content:
      "The Shilingi Times (shilingi.net) is an independent publication on money, markets and personal finance across East Africa. It is operated by Brian Kimeli, operating publicly as FinesseQ ('we', 'us', or 'our'), who is the data controller for the personal data described in this section. This section covers the website only. The Shilingi Android app is covered by its own privacy policy at shilingi.net/privacy.",
  },
  {
    title: "2. What We Collect",
    content:
      "Newsletter sign-up: if you subscribe, we store your email address, the form you used, and the subscription date and status. The current site records subscriptions but does not itself send newsletter emails. Comments: if you post a comment, we store the name you enter, your comment, the article it belongs to, and any email address you choose to provide. Approved names and comments are public; email addresses are restricted to site administrators. Reactions: when you like an article, the site increments a counter and does not store an account or identity with that reaction. You can read the site without creating an account or submitting personal data.",
  },
  {
    title: "3. Technical Data and Cookies",
    content:
      "The site currently has no advertising trackers or analytics scripts. Your browser stores your light or dark theme choice in local storage; that preference is not sent to us. Our hosting and infrastructure providers may process technical request data, such as IP address, browser type and requested page, to deliver and secure the site. The comment form uses an IP address for a temporary in-memory rate limit. The application does not save that rate-limit value in its database, though infrastructure providers may keep their own request logs.",
  },
  {
    title: "4. How We Use Your Data",
    content:
      "We use subscription details to maintain the newsletter sign-up list and respond to requests to unsubscribe or delete an address. The current site does not send newsletter emails. We use comment details to display and moderate comments and use technical request data to protect the service from abuse. We do not sell personal data or share it for advertising.",
  },
  {
    title: "5. Service Providers",
    content:
      "The website uses a hosting provider, a managed PostgreSQL database and S3-compatible object storage for uploaded media. These services process data needed to serve pages, store subscriptions and comments, and deliver images. Their exact providers, locations and retention periods are set by the production deployment and provider terms; contact us if you need details about the current configuration.",
  },
  {
    title: "6. Advertising",
    content:
      "The site may display sponsored placements supplied by partners. These placements are labelled in the page. The current site code does not load a third-party advertising network or advertising cookies.",
  },
  {
    title: "7. How Long We Keep Data",
    content:
      "Subscription records are kept until you ask us to unsubscribe or delete your address. Comments stay published until you ask us to remove them or we remove them under our moderation rules. Infrastructure logs are retained according to the relevant providers' settings and terms.",
  },
  {
    title: "8. Your Rights",
    content:
      "The Kenya Data Protection Act, 2019 provides rights that include being informed about the use of your personal data, access, objection to processing, and correction or deletion of false or misleading data. To make a request about information held by this site or to unsubscribe, email briankimeli06@gmail.com from the address concerned. You may also contact Kenya's Office of the Data Protection Commissioner.",
  },
  {
    title: "9. Security and Children",
    content:
      "The site is served over HTTPS and uses access controls for its database and administration tools. No online service can be guaranteed to be fully secure. If you believe a child has submitted personal data to the site, contact us so we can review and remove it where appropriate.",
  },
  {
    title: "10. Changes to This Policy",
    content:
      "If we change how we handle personal data on the website, we will update this page and the 'Last updated' date. Material changes, such as enabling advertising cookies or analytics, will be reflected here before they take effect.",
  },
  {
    title: "11. Contact",
    content:
      "Questions about this website policy can be sent to briankimeli06@gmail.com.",
  },
];
