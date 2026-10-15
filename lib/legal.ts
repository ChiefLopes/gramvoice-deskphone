// Legal copy for /privacy and /terms, transcribed from the design screenshots.
// The screenshots are low-resolution and cut off after the last visible
// section of each document, so this is NOT final legal text — it must be
// reviewed against the source document before launch.

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "sub"; text: string }
  | { type: "list"; items: string[] };

export interface LegalSection {
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  badge: string;
  title: string;
  updated: string;
  sections: LegalSection[];
}

const p = (text: string): LegalBlock => ({ type: "p", text });
const sub = (text: string): LegalBlock => ({ type: "sub", text });
const list = (...items: string[]): LegalBlock => ({ type: "list", items });

export const privacyPolicy: LegalDoc = {
  badge: "Privacy Policy",
  title: "Privacy Policy",
  updated: "October 13, 2026",
  sections: [
    {
      title: "01. Introduction",
      blocks: [
        p('At GramVoice Deskphone ("GramVoice," "we," "us," or "our"), your privacy matters to us. This Privacy Policy explains how we collect, use, store, share, and protect your personal information when you visit our website, create an account, or use our deskphone services.'),
        p("GramVoice Deskphone helps businesses communicate more easily through virtual phone services, Nigerian phone numbers, SIP credentials, and online call management tools. By creating an account or using our services, you acknowledge that your information will be processed as described in this policy. Where applicable, the law requires your consent for specific processing activities, we will request it separately."),
        p("This Privacy Policy is intended to comply with the Nigeria Data Protection Act 2023 (NDPA) and other applicable data protection laws."),
      ],
    },
    {
      title: "02. Who We Are",
      blocks: [
        p("GramVoice Deskphone provides digital telephony services designed to help businesses manage their communications online."),
        p("For data protection purposes, the entity legally responsible for processing your personal information will be the GramVoice operating entity identified in your service agreement or other applicable business documentation."),
        p("For privacy-related questions, requests concerning your personal data, or concerns about how your information is handled, please contact us through our official support channels. Website: https://deskphone.gramvoice.com/"),
      ],
    },
    {
      title: "03. Information We Collect",
      blocks: [
        p("We collect information necessary to provide, maintain, secure, and improve our services."),
        sub("Account Information"),
        p("When you register for GramVoice Deskphone, we may collect your name, email address, phone number, business name, login credentials, and other details provided to create and manage your account."),
        sub("Phone Numbers and SIP Credentials"),
        p("To provide our telephony services, we may process assigned phone numbers, SIP usernames, account identifiers, connection settings, and related technical information required to authenticate and connect calls."),
        p("Your SIP credentials should be kept confidential and should not be shared with unauthorised individuals."),
        sub("Call and Communication Data"),
        p("We may process call logs and related information, including incoming, outgoing, and missed calls, caller and recipient numbers, call timestamps, call duration, call status, and technical connection records."),
        p("Call content or recordings will only be processed where the relevant feature is offered and enabled, and subject to applicable law and any required notices or consent."),
        sub("Wallet and Billing Information"),
        p("If you fund your wallet or purchase services, we may process transaction references, payment status, wallet balances, billing history, and related financial records. Payment card details or other sensitive payment information may be handled directly by our payment service providers, depending on the payment method used."),
        sub("Technical and Usage Information"),
        p("We may collect IP addresses, browser type, device information, login activity, error reports, and information about how you interact with our website and dashboard."),
        sub("Support and Communications"),
        p("When you contact our support team, we may retain your messages, email correspondence, support requests, and other information you provide to help resolve your issue."),
      ],
    },
    {
      title: "04. How We Use Your Information",
      blocks: [
        p("We use your information for the following purposes:"),
        list(
          "Account Management: To register users, authenticate accounts, and maintain account settings.",
          "Service Delivery: To provision phone numbers, configure SIP services, connect calls, and provide access to the dashboard.",
          "Call Management: To display call logs, track call activity, and troubleshoot connection issues.",
          "Payments and Wallet Services: To process wallet funding, record transactions, manage billing, and maintain accurate account balances.",
          "Security and Fraud Prevention: To identify suspicious activity, prevent unauthorised access, and protect our users and systems.",
          "Customer Support: To respond to enquiries, resolve technical issues, and provide assistance.",
          "Platform Improvement: To understand usage patterns and improve our services, reliability, and user experience.",
          "Legal Compliance: To comply with applicable laws, regulatory requirements, and lawful requests from relevant authorities.",
          "Service Communications: To send essential account notifications, billing updates, security alerts, and service-related announcements.",
        ),
        p("We will only use your personal information for purposes supported by an applicable lawful basis."),
      ],
    },
    {
      title: "05. Legal Basis for Processing",
      blocks: [
        p("Depending on the circumstances, we may process your personal information on the following grounds:"),
        p("Contractual Necessity: To create and manage your account and provide the telephony, wallet, and communication services you request."),
        p("Legitimate Interests: To protect our platform, prevent fraud, troubleshoot technical issues, and improve service performance, provided these interests do not override your applicable rights."),
        p("Consent: Where required, to process information for optional marketing communications, non-essential cookies, or other activities that require your permission."),
        p("Legal Obligations: To meet applicable legal, financial, telecommunications, regulatory, and record-keeping requirements."),
        p("Where we rely on consent, you may withdraw it at any time. Withdrawal does not affect processing that took place lawfully before consent was withdrawn."),
      ],
    },
  ],
};

export const termsOfService: LegalDoc = {
  badge: "Legal",
  title: "Terms of Service.",
  updated: "October 13, 2026",
  sections: [
    {
      title: "01. Introduction",
      blocks: [
        p('Welcome to GramVoice Deskphone ("GramVoice," "we," "us," or "our").'),
        p("These Terms of Service govern your access to and use of the GramVoice Deskphone website, dashboard, and related services available at https://deskphone.gramvoice.com/. GramVoice Deskphone provides digital telephony services that help businesses manage calls, access phone numbers, use SIP credentials, and handle communication activities through an online platform."),
        p("By creating an account on our website, or using any of our services, you agree to these Terms of Service. If you do not agree with these terms, you should not use our services."),
      ],
    },
    {
      title: "02. Eligibility and Account Registration",
      blocks: [
        p("To use GramVoice Deskphone, you must provide accurate, complete, and up-to-date information during registration and keep your account information current."),
        p("You agree to:"),
        list(
          "Provide truthful information when creating an account.",
          "Keep your login credentials confidential.",
          "Maintain the security of your account and connected devices.",
          "Notify us promptly if you suspect unauthorised access.",
          "Accept responsibility for activities carried out through your account, except where applicable law provides otherwise.",
        ),
        p("You must have the legal capacity to enter into a binding agreement. If you create an account on behalf of a business, you confirm that you are authorised to act on its behalf."),
        p("We reserve the right to restrict or suspend accounts where we reasonably suspect fraud, unauthorised access, false registration details, or a violation of these Terms."),
      ],
    },
    {
      title: "03. Our Services",
      blocks: [
        p("GramVoice Deskphone provides digital communication tools designed to help businesses manage their phone services online. Depending on your account and subscription, our services may include:"),
        list(
          "Access to Nigerian phone numbers.",
          "SIP credentials and connection details.",
          "Incoming and outgoing calling capabilities.",
          "Call logs and call history.",
          "An online dashboard for managing phone services.",
          "Wallet funding, transaction records, and billing tools.",
          "Account management and customer support.",
        ),
        p("The availability of individual features may depend on your plan, account status, technical requirements, service providers, and applicable telecommunications regulations."),
        p("We may introduce, modify, or discontinue features from time to time, subject to applicable law and any relevant contractual commitments."),
      ],
    },
    {
      title: "04. Phone Numbers and SIP Credentials",
      blocks: [
        p("Phone numbers and SIP credentials provided through GramVoice are made available for use in connection with our services and remain subject to applicable provider requirements and telecommunications regulations."),
        p("You agree to:"),
        list(
          "Use assigned phone numbers and SIP credentials only for lawful purposes.",
          "Keep your SIP username, password, and other access credentials secure.",
          "Avoid sharing credentials with unauthorised individuals.",
          "Avoid attempting to access phone numbers, accounts, or communication services that do not belong to you.",
          "Comply with any applicable usage limits and service-specific requirements.",
        ),
        p("Phone numbers may be subject to availability, allocation rules, regulatory requirements, and restrictions imposed by telecommunications providers."),
        p("We do not guarantee that a particular phone number will remain available indefinitely. Where permitted, a number may be suspended, withdrawn, or reassigned due to regulatory requirements, provider restrictions, prolonged inactivity, account termination, or other legitimate operational reasons."),
        p("You must not resell, transfer, or assign phone numbers or SIP credentials unless we expressly authorise you to do so and the transfer is permitted by applicable law."),
      ],
    },
  ],
};
