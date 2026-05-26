export interface FakeEmail {
  id: string;
  from: string;
  subject: string;
  preview: string;
  body: string;
  redFlags: string[];
  isPhishing: boolean;
}

export const fakeEmails: FakeEmail[] = [
  {
    id: "1",
    from: "security@paypa1-support.com",
    subject: "URGENT: Your account will be locked in 2 hours",
    preview:
      "We detected unusual activity. Verify your identity immediately...",
    body: `Dear Customer,

We detected suspicious login attempts from Russia. Your account will be PERMANENTLY LOCKED in 2 hours unless you verify now.

Click here to verify: http://paypa1-secure-login.xyz/verify

Enter your password and SSN to confirm identity.

Thank you,
PayPal Security Team`,
    redFlags: [
      "Urgent threatening language",
      "Misspelled domain (paypa1)",
      "Suspicious external link",
      "Requests SSN and password",
      "Generic greeting",
    ],
    isPhishing: true,
  },
  {
    id: "2",
    from: "noreply@notifications.paypal.com",
    subject: "You received a payment of $250.00",
    preview: "John Smith sent you $250.00. View transaction details...",
    body: `Hello,

John Smith sent you $250.00 USD.

Transaction ID: 5XK82941LP392810N

Log in to your PayPal account at paypal.com to view details. Do not reply to this email.

PayPal`,
    redFlags: [],
    isPhishing: false,
  },
];

export interface WebsiteComparison {
  id: string;
  label: string;
  url: string;
  isLegitimate: boolean;
  indicators: string[];
}

export const websiteComparisons: WebsiteComparison[] = [
  {
    id: "real",
    label: "Legitimate Bank",
    url: "https://www.chase.com/login",
    isLegitimate: true,
    indicators: [
      "Correct domain (chase.com)",
      "Valid SSL certificate",
      "Consistent branding",
      "No urgent pop-ups",
    ],
  },
  {
    id: "fake",
    label: "Phishing Clone",
    url: "https://www.chase-secure-login.xyz/auth",
    isLegitimate: false,
    indicators: [
      "Typosquatted subdomain trick",
      "Wrong TLD (.xyz)",
      "Misspelled path",
      "Recently registered domain",
    ],
  },
];

export const securityTips = [
  {
    title: "Verify the Sender",
    description:
      "Check the full email address, not just the display name. Hover over links before clicking.",
  },
  {
    title: "Don't Trust Urgency",
    description:
      "Phishers create false deadlines. Legitimate organizations rarely threaten immediate account closure.",
  },
  {
    title: "Use MFA Everywhere",
    description:
      "Multi-factor authentication blocks most credential-stuffing attacks even if passwords leak.",
  },
  {
    title: "Report Suspicious Messages",
    description:
      "Use your organization's phishing report button. Early reports stop spread across teams.",
  },
];
