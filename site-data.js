/* =====================================================================
   EDIT THIS FILE TO UPDATE YOUR PORTFOLIO (no need to touch index.html)
   1) EMAILJS_CONFIG  -> paste your EmailJS keys (see README.md)
   2) PROJECTS        -> add / edit / delete project cards
   3) ACHIEVEMENTS    -> add / edit / delete achievement cards
   Leave a field as "" to show a placeholder. Keep the commas and quotes.
   ===================================================================== */

/* ---- 1. EmailJS (public values only, safe to keep in frontend code) ----
   Until you replace all three YOUR_... values, the contact form keeps
   using your existing Web3Forms setup. */
const EMAILJS_CONFIG = {
  publicKey:  "HZKiXCtLuEoypVADK",
  serviceId:  "service_m4j3e2f",
  templateId: "template_wa9pj6d"
};

/* ---- 2. Projects ----
   image : path or URL of a screenshot, e.g. "images/hopegive.png" ("" = placeholder)
   tech  : list of technologies, e.g. ["Flutter", "Dart", "Firebase"] ([] = placeholder)
   status: e.g. "In development", "Prototype", "Published" ("" = placeholder)
   github / demo / apk: full links; leave demo or apk as "" until ready */
const PROJECTS = [
  {
    name: "HopeGive App",
    type: "Android / mobile application",
    description: "HopeGive is a mobile giving app project that presents fundraising campaigns for community causes. Its interface highlights initiatives such as tree planting and school supplies for students, with campaign details, progress indicators, and amounts raised.",
    image: "images/hopegive-banner.png",
    imageAlt: "HopeGive mobile giving application promotional banner featuring its fundraising interface.",
    imageMode: "banner",
    tech: ["Kotlin", "Android SDK", "Firebase Authentication", "Cloud Firestore", "Firebase Realtime Database", "Push Notifications", "Cloudinary"],
    status: "In Development",
    github: "https://github.com/allenmoronivillegas-glitch/UlamShare",
    demo: "",
    apk: "",
    linksDescription: "HopeGive is the renamed version of the original UlamShare project. The source repository still uses its original name.",
    walkthroughId: "hopegive-walkthrough",
    screenshots: [
      {
        step: "01",
        phase: "Getting started",
        title: "App Launch",
        description: "Introduces HopeGive’s visual identity and its purpose as a community-focused mobile giving platform.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/5d914749-aabe-4d58-b526-671e6e125d18.webp",
        alt: "HopeGive mobile application splash screen with its logo and Every peso changes lives tagline."
      },
      {
        step: "02",
        phase: "Getting started",
        title: "Welcome & Access Options",
        description: "Welcomes visitors and presents the main entry points: log in, create an account, or continue as a guest.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/e2f1de37-a5bd-4839-9e1e-a4f67809c677.webp",
        alt: "HopeGive welcome screen showing login, account creation, and guest access options."
      },
      {
        step: "03",
        phase: "Account access",
        title: "Account Registration",
        description: "Guides new members through basic account details and the available verification choices before registration.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/5aa18a13-8086-405f-83ac-9beeaeb6bbbf.webp",
        alt: "HopeGive account registration screen with personal detail fields and SMS or email verification options."
      },
      {
        step: "04",
        phase: "Account access",
        title: "Member Sign In",
        description: "Provides returning members with email and password access, password recovery, and available Google or Facebook sign-in options.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/2ad80a02-5bae-4f85-a053-56df29536e59.webp",
        alt: "HopeGive sign-in screen showing email, masked password, password recovery, and social sign-in options."
      },
      {
        step: "05",
        phase: "Account access",
        title: "Member Home Dashboard",
        description: "Gives members a quick overview of featured and recently added campaigns. The captured screen retains the app’s current empty-campaign state.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/9d594677-7d9d-4204-adc5-a042c6cc8b6e.webp",
        alt: "HopeGive member home dashboard showing the trending campaign area and recent campaign empty state, with account identifiers obscured."
      },
      {
        step: "06",
        phase: "Campaigns & community",
        title: "Campaign Feed & Post Composer",
        description: "Organizes updates into All, Official, Community, and Live Campaigns, with a composer interface for creating community posts.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/5489ea28-ceef-4046-9bb0-9d2b792c1a17.webp",
        alt: "HopeGive campaign feed with category filters and a post composer; the account name is obscured."
      },
      {
        step: "07",
        phase: "Campaigns & community",
        title: "Community Directory",
        description: "Shows the community directory and account roles. Names and profile images are intentionally blurred in this portfolio preview.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/021285ae-c91c-4f92-af57-e6dba2b92b6b.webp",
        alt: "HopeGive community directory showing user entries and roles, with names and profile photos blurred for privacy."
      },
      {
        step: "08",
        phase: "Donations & impact",
        title: "Donation History",
        description: "Provides a dedicated view for members to review their donation activity. This capture shows the empty state before donations are recorded.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/860ecdca-c9dd-402d-9341-b6d9d173887d.webp",
        alt: "HopeGive My Donations screen showing the donation history empty state."
      },
      {
        step: "09",
        phase: "Donations & impact",
        title: "Payment Methods",
        description: "Displays the payment-method selection interface, including GCash, Maya, and credit or debit card options. No payment credentials are shown.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/f0b7ae07-d814-4892-8671-036d28bc054c.webp",
        alt: "HopeGive payment method screen showing GCash, Maya, and card options without account credentials."
      },
      {
        step: "10",
        phase: "Donations & impact",
        title: "Impact Report",
        description: "Presents a member-facing view of giving impact and donation totals. The screenshot shows the current no-donations state.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/ebf0af06-27d1-4efc-9e2d-fe1c545abc01.webp",
        alt: "HopeGive impact report screen showing the no-donations empty state."
      },
      {
        step: "11",
        phase: "Communication & profile",
        title: "Messenger",
        description: "Brings conversations with the HopeGive Assistant, admin team, and support team into one inbox. Personal names and message previews are blurred.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/8a8fc27d-cf73-43d0-9c41-a417b2f26e8d.webp",
        alt: "HopeGive Messenger inbox with assistant, admin, and support conversations; private message details are obscured."
      },
      {
        step: "12",
        phase: "Communication & profile",
        title: "Notifications",
        description: "Provides a central place for campaign and account updates, with a clear empty state when there are no new notifications.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/8faeb0e4-f758-4c9d-9e67-e9c7fe18cae7.webp",
        alt: "HopeGive notifications screen showing the no-notifications empty state."
      },
      {
        step: "13",
        phase: "Communication & profile",
        title: "Profile & Account Overview",
        description: "Combines a member summary with shortcuts to donations, community users, messaging, impact reports, payment methods, notifications, and sign-out. The account name is obscured.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/97c3e50a-9cf1-4645-923e-3aa5b16a57e9.webp",
        alt: "HopeGive member profile and account overview with giving metrics and account shortcuts; the account name is blurred."
      }
    ]
  },
  {
    name: "EventEase",
    type: "Flutter mobile app and web admin interface",
    description: "EventEase is an event management project with separate organizer and attendee experiences. It includes authentication, event creation and management workflows, and Firebase-backed data integration, with a companion web admin interface.",
    image: "images/eventease-dashboard-showcase.webp",
    imageAlt: "EventEase event management banner showing the organizer dashboard and attendee mobile interface.",
    imageMode: "banner",
    tech: ["Flutter", "Dart", "Firebase Authentication", "Cloud Firestore", "Firebase Realtime Database"],
    status: "In Development",
    github: "https://github.com/allenmoronivillegas-glitch/eventease",
    demo: "",
    apk: ""
  },
  {
    name: "eBHealth",
    type: "Web-based patient records and health center management system",
    description: "A web-based patient records management and health center management system developed as part of our System Integration and Architecture project. It supports patient records management, medicine inventory, and reporting, and was deployed at Camanchiles Barangay Health Center on December 21, 2026.",
    image: "images/ebhealth-banner.webp",
    imageAlt: "eBHealth banner artwork with a desktop monitor mockup for the Barangay Health Center Management System",
    imageMode: "banner",
    tech: ["PHP", "Apache", "Docker", "Supabase PostgreSQL", "PDO PostgreSQL"],
    status: "Deployed",
    linksDescription: "The deployed system is for administrative use. View its deployment certificate or private source repository.",
    projectLinks: [
      { label: "View Deployment Certificate PDF", url: "images/Allen-Moroni-Villegas-eBHealth-System-Deployment-Certificate.pdf" },
      { label: "Source Code (Private)", url: "https://github.com/allenmoronivillegas-glitch/eBHealth" }
    ]
  }
];

/* ---- 3. Achievements (all placeholders until you add your own) ----
   type: "badge"       -> round badge image + details
         "certificate" -> certificate image + details
         "details"     -> text-only card
   badge / image: path or URL of your badge or certificate picture,
                  e.g. "images/badges/my-badge.png" ("" = placeholder)
   title, description, date: your text ("" = placeholder)
   link     : certificate verification URL ("" = placeholder, optional)
   linkLabel: button text, e.g. "Verify certificate" ("" = default)
   To add one: copy a { ... } block, paste it with a comma between blocks.
   To remove one: delete its { ... } block. */
const ACHIEVEMENTS = [
  {
    type: "badge",
    badge: "images/ms-word-associate-badge.webp",
    badgeMode: "contain",
    image: "",
    title: "Microsoft Office Specialist: Word Associate",
    description: "Microsoft Office Specialist badge for Word Associate in Microsoft 365 Apps.",
    date: "November 16, 2024",
    link: "https://www.credly.com/badges/f436e0c9-f0e3-424d-8ccf-31fc4e50659b/public_url",
    linkLabel: "View Certificate"
  },
  {
    type: "certificate",
    badge: "",
    image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/3f9920e8-52e1-4d03-888d-e679baf1bd20.webp",
    imageAlt: "CodeCraft Expo 2026 certificate of participation awarded to Allen Moroni Villegas on May 28, 2026.",
    title: "CodeCraft Expo 2026 — Certificate of Participation",
    description: "Recognized for active participation during CodeCraft Expo 2026, including presenting a developed system and showcasing preparation, creativity, collaboration, and technical skills.",
    date: "May 28, 2026",
    link: "https://docs.google.com/presentation/d/1Ahgq5_r7xPXvhyrOLk0CPQKWsTCh29-XaDObevVNLto/edit?slide=id.p1#slide=id.p1",
    linkLabel: "View Presentation"
  },
  {
    type: "certificate",
    badge: "",
    image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/2f184f24-17c1-45f5-88ee-ae7c68c39af3.webp",
    imageAlt: "Certificate of completion for Introduction to AI Literacy and Responsible Use, issued September 15, 2026, to Allen Moroni Villegas.",
    title: "Introduction to AI Literacy and Responsible Use",
    description: "Completed a self-paced micro-credential course within five hours of study, aligned with PQF Level 6 descriptors, under the Handog ng Pangulo Caravan: ACHIEVE-ing Future-Ready Skills through Micro-credentials.",
    certificateId: "3B23R49LGZA5W",
    date: "September 15, 2026"
  },
  {
    type: "certificate",
    badge: "",
    image: "images/ebhealth-deployment-certificate.png",
    imageAlt: "Certificate of System Deployment awarded to Allen Moroni Villegas for the eBHealth deployment on December 21, 2026.",
    title: "Certificate of System Deployment",
    description: "Awarded to Allen Moroni Villegas for deploying eBHealth at Camanchiles Barangay Health Center. Issued by Mariano De Jose Jr., RN, Nurse II – Nurse Deployment Program (NDP).",
    date: "December 21, 2026",
    link: "images/ebhealth-deployment-certificate.pdf",
    linkLabel: "View Certificate PDF"
  },
  {
    type: "certificate",
    badge: "",
    image: "images/work-smarter-with-ai-certificate.webp",
    imageAlt: "Canva Design School Work smarter with AI certificate awarded to Allen Moroni Villegas.",
    imageMode: "natural",
    title: "Work smarter with AI",
    description: "Completed the Canva Design School course, equivalent to 1 hour of training.",
    credentialId: "3c0791",
    date: "December 23, 2026",
    link: "images/work-smarter-with-ai-certificate.pdf",
    linkLabel: "View Certificate PDF"
  },
  {
    type: "certificate",
    badge: "",
    image: "images/ai-skills-for-students-certificate.webp",
    imageAlt: "Canva Design School AI skills for students certificate awarded to Allen Moroni Villegas.",
    imageMode: "natural",
    title: "AI skills for students",
    description: "Completed the Canva Design School course, equivalent to 1 hour 30 minutes of training.",
    credentialId: "7da880",
    date: "December 23, 2026",
    link: "images/ai-skills-for-students-certificate.pdf",
    linkLabel: "View Certificate PDF"
  }
];
