export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question:
      "You receive an email claiming your account will be suspended unless you click a link within 24 hours. What is the BEST first action?",
    options: [
      "Click the link immediately to avoid suspension",
      "Reply with your password to verify your identity",
      "Contact the company through their official website or app",
      "Forward the email to all colleagues as a warning",
    ],
    correctIndex: 2,
    explanation:
      "Urgency and threats are classic phishing tactics. Always verify through official channels — never use links in suspicious emails.",
  },
  {
    id: 2,
    question:
      'The sender address is "security@paypa1.com" (with the number 1 instead of letter l). This is an example of:',
    options: [
      "A legitimate security notification",
      "Typosquatting / domain spoofing",
      "Two-factor authentication",
      "A company rebrand",
    ],
    correctIndex: 1,
    explanation:
      "Attackers use lookalike domains (paypa1 vs paypal) to trick users. Always inspect sender addresses carefully.",
  },
  {
    id: 3,
    question:
      "A website URL shows a padlock icon but the address is `https://secure-bank-login.xyz.com`. Is it safe?",
    options: [
      "Yes — the padlock means it's fully verified",
      "Yes — HTTPS means the site is legitimate",
      "No — HTTPS only encrypts traffic; the domain may still be fake",
      "Only safe if you received the link via email",
    ],
    correctIndex: 2,
    explanation:
      "HTTPS encrypts data but does NOT prove legitimacy. Check the full domain and certificate details.",
  },
  {
    id: 4,
    question:
      "Someone on the phone claims to be IT support and asks for your MFA code to 'fix your account'. You should:",
    options: [
      "Provide the code — IT needs it",
      "Give them your password instead",
      "Refuse and report through official IT channels",
      "Share the code if they know your employee ID",
    ],
    correctIndex: 2,
    explanation:
      "No legitimate IT team will ask for MFA codes. This is vishing (voice phishing) / social engineering.",
  },
  {
    id: 5,
    question:
      "Which attachment type poses the HIGHEST risk when unexpected?",
    options: [
      "PDF invoice from unknown sender",
      ".exe or .zip with password in email body",
      "PNG company logo",
      "Plain text calendar invite",
    ],
    correctIndex: 1,
    explanation:
      "Executable and password-protected archives are common malware delivery methods in phishing campaigns.",
  },
];
