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
    name: "eBHealth",
    type: "Web-based patient records and health center management system",
    description: "A web-based patient records management and health center management system developed as part of our System Integration and Architecture project. It supports patient records management, medicine inventory, and reporting, and was deployed at Camanchiles Barangay Health Center on December 21, 2026.",
    image: "images/ebhealth-banner.webp",
    imageAlt: "eBHealth banner artwork with a desktop monitor mockup for the Barangay Health Center Management System",
    imageMode: "banner",
    tech: ["PHP", "Apache", "Docker", "Supabase PostgreSQL", "PHP PDO"],
    status: "Deployed",
    linksDescription: "The deployed system is for administrative use. View its deployment certificate or private source repository.",
    projectLinks: [
      { label: "View Deployment Certificate PDF", url: "images/Allen-Moroni-Villegas-eBHealth-System-Deployment-Certificate.pdf" },
      { label: "Source Code (Private)", url: "https://github.com/allenmoronivillegas-glitch/eBHealth" }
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
    status: "Completed",
    github: "https://github.com/allenmoronivillegas-glitch/eventease",
    demo: "",
    apk: "",
    walkthroughId: "eventease-walkthrough",
    walkthroughButtonLabel: "View App Walkthrough",
    screenshots: [
      {
        step: "01",
        phase: "Getting started",
        title: "App Launch",
        description: "Introduces the EventEase brand and its Plan. Manage. Celebrate. tagline before the organizer enters the app.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/98a0dbe9-eb77-416e-a80c-fbcdf7102b70.webp",
        alt: "EventEase splash screen showing the app logo and Plan. Manage. Celebrate. tagline."
      },
      {
        step: "02",
        phase: "Account access",
        title: "Create an Account",
        description: "Shows the sign-up experience, with fields for the organizer's name, email, password, and password confirmation, plus Google sign-up.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/5d1b867c-4dc6-46d5-a23a-3aa269d45710.webp",
        alt: "EventEase Create your account screen with blank name, email, password, and confirmation fields and a Google sign-up option."
      },
      {
        step: "03",
        phase: "Account access",
        title: "Member Sign In",
        description: "Shows the login experience for returning organizers, including email and password fields, password recovery, and Google sign-in.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/70536af9-5bb3-4fe1-89b1-929f88a76e19.webp",
        alt: "EventEase Welcome back login screen with blank email and password fields, Forgot password link, and Google sign-in."
      },
      {
        step: "04",
        phase: "Getting started",
        title: "Organizer Dashboard",
        description: "Provides the organizer's starting point, with event and attendee totals and quick actions to register an attendee or create an event.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/531868fe-845e-4943-b7ae-52ba85c9b1e6.webp",
        alt: "EventEase organizer dashboard showing event totals and primary actions; the profile photo is obscured.",
        redactions: [{ x: 4.7, y: 14.1, w: 12.0, h: 5.3, shape: "circle" }]
      },
      {
        step: "05",
        phase: "Event creation",
        title: "Create New Event — Basic Information",
        description: "Starts an event draft by entering the event title, selecting its category, and setting the venue capacity.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/baa44f3d-69e8-4222-a1bd-ec41e464e9a6.webp",
        alt: "EventEase Create New Event form showing event title, category, and capacity fields."
      },
      {
        step: "06",
        phase: "Event creation",
        title: "Create New Event — Schedule & Venue",
        description: "Completes the draft details with the event date, time, venue, virtual or hybrid option, and description before saving the draft.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/32201f0d-c6b5-4a04-93fd-139494bf4e35.webp",
        alt: "EventEase Create New Event form showing date, time, location, virtual or hybrid toggle, description, and Save Draft action."
      },
      {
        step: "07",
        phase: "Event management",
        title: "Events Directory",
        description: "Lists events with search and category filters, registration progress, check-in totals, and actions to manage or publish an event.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/132f781d-b45b-4566-951f-11256aaf6629.webp",
        alt: "EventEase Events Directory showing search and category filters and an event card with registration progress and management actions."
      },
      {
        step: "08",
        phase: "Event management",
        title: "Event Overview & Live Metrics",
        description: "Shows the saved event overview, including its category, status, date, time, venue, total capacity, registrations, check-ins, and check-in rate.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/2b5e7d88-51ba-47de-beeb-eb94db7f5805.webp",
        alt: "EventEase event overview for AI and Cloud Architecture Summit with event details and live event metrics."
      },
      {
        step: "09",
        phase: "Attendee registration",
        title: "Register Attendee",
        description: "Associates a new attendee with an event by entering the attendee's name, email address, ticket pass, and contact phone. Sample personal details are obscured.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/abd150a1-0892-49c7-a31a-6e4d3e5fc650.webp",
        alt: "EventEase Register Attendee form with sample name, email, and phone details obscured.",
        redactions: [
          { x: 23.5, y: 42.5, w: 50.0, h: 3.4 },
          { x: 23.5, y: 52.3, w: 53.0, h: 3.4 },
          { x: 23.5, y: 72.1, w: 38.0, h: 3.4 }
        ]
      },
      {
        step: "10",
        phase: "Attendee registration",
        title: "Registration Saved Successfully",
        description: "Confirms that the attendee record was saved to Firebase and shows the updated registered-attendee total in the event metrics.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/727726f0-4daf-4ee2-8f03-ec0a7c242402.webp",
        alt: "EventEase event metrics after registration, with a successful Firebase save confirmation and one registered attendee."
      },
      {
        step: "11",
        phase: "Attendee registration",
        title: "Attendees Directory",
        description: "Provides a searchable list of event attendees, with ticket-tier and registration-status filters. Sample attendee names and email addresses are obscured.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/d8c4efc7-cb81-4041-9e97-cce3df22cffa.webp",
        alt: "EventEase Attendees directory with sample attendee names and email addresses obscured.",
        redactions: [
          { x: 22.5, y: 49.6, w: 40.0, h: 4.5 },
          { x: 22.5, y: 59.0, w: 42.0, h: 4.5 }
        ]
      },
      {
        kind: "feature",
        phase: "Additional features · Schedule & timeline",
        title: "Master Schedule & Timeline",
        description: "Provides a combined schedule view for event sessions and tracks, with an event filter and an empty state before agenda sessions are added.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/c0606399-45ae-437e-b1c4-dc501f4bb0c9.webp",
        alt: "EventEase Master Schedule and Timeline page showing the All Events Combined filter and no sessions planned."
      },
      {
        kind: "feature",
        phase: "Additional features · Schedule & timeline",
        title: "Add Agenda Session",
        description: "Opens the session form to associate a session with an event and enter its title, time slot, speaker or host, room, and track.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/0972db22-3aa4-40b9-8158-622962e41286.webp",
        alt: "EventEase Add Agenda Session form showing the associated event, session title, time slot, speaker, room, and track fields."
      },
      {
        kind: "feature",
        phase: "Additional features · Broadcast announcements",
        title: "Broadcasts — Empty State",
        description: "Introduces the Broadcasts area, where the organizer can filter announcements by event and see the empty state before sending a message.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/f3b627d1-e20e-4fe3-9c1b-e73dc0c53c5b.webp",
        alt: "EventEase Broadcasts page showing the All Events filter and no broadcasts found empty state."
      },
      {
        kind: "feature",
        phase: "Additional features · Broadcast announcements",
        title: "Create a Broadcast Announcement",
        description: "Opens the announcement form and provides fields for event destination, audience target, priority level, headline, and message details.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/9d54eaba-96a3-47e1-a890-63150a1c9e45.webp",
        alt: "EventEase blank Broadcast Announcement form showing event destination, audience target, priority, headline, and message fields."
      },
      {
        kind: "feature",
        phase: "Additional features · Broadcast announcements",
        title: "Compose the Announcement",
        description: "Shows a completed sample announcement with its selected event, all-attendees audience, normal priority, headline, and message.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/201888b1-f41b-4019-aa4e-998ff49902dc.webp",
        alt: "EventEase Broadcast Announcement form filled with sample Schedule Update headline and message."
      },
      {
        kind: "feature",
        phase: "Additional features · Broadcast announcements",
        title: "Broadcast Sent Successfully",
        description: "Displays the new announcement in the Broadcasts list and confirms that the broadcast was sent to all attendees.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/1c17f0a7-8abc-4136-b08e-931d6e0c72ab.webp",
        alt: "EventEase Broadcasts list showing the sent Schedule Update announcement and success toast."
      },
      {
        kind: "feature",
        phase: "Additional features · Settings & preferences",
        title: "Profile & Appearance Settings",
        description: "Shows profile, photo, and appearance preferences. Personal profile details and the profile photo are obscured for privacy.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/75ad97b6-31d4-45c7-8350-5d763c445dd6.webp",
        alt: "EventEase Settings screen showing profile, profile photo, and appearance options with personal identity details obscured.",
        redactions: [
          { x: 6.5, y: 13.6, w: 13.5, h: 6.2, shape: "circle" },
          { x: 22.5, y: 14.5, w: 51.0, h: 4.8 },
          { x: 8.0, y: 52.0, w: 77.0, h: 5.4 },
          { x: 8.0, y: 61.4, w: 77.0, h: 5.4 }
        ]
      },
      {
        kind: "feature",
        phase: "Additional features · Settings & preferences",
        title: "Notifications, Security & Account Settings",
        description: "Shows notification preferences for new registrations, check-ins, and daily summaries, along with password-reset and account controls.",
        image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/943b5a61-14f9-402b-a1d0-6f0259469c52.webp",
        alt: "EventEase Settings screen showing notification toggles, security password reset, and account options."
      }
    ]
  },
  {
    name: "HopeGive App",
    type: "Android / mobile application",
    description: "HopeGive is a mobile giving app project that presents fundraising campaigns for community causes. Its interface highlights initiatives such as tree planting and school supplies for students, with campaign details, progress indicators, and amounts raised.",
    image: "images/hopegive-banner.png?v=20261224-4",
    imageAlt: "HopeGive mobile giving application promotional banner featuring its fundraising interface.",
    imageMode: "banner",
    tech: ["Kotlin", "Android SDK", "Firebase Authentication", "Cloud Firestore", "Firebase Realtime Database", "Push Notifications", "Cloudinary"],
    status: "Completed",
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
        image: "images/hopegive-walkthrough/01-app-splash.webp?v=20261225-1",
        alt: "HopeGive mobile application splash screen with its logo and Every peso changes lives tagline."
      },
      {
        step: "02",
        phase: "Getting started",
        title: "Welcome & Access Options",
        description: "Welcomes visitors and presents the main entry points: log in, create an account, or continue as a guest.",
        image: "images/hopegive-walkthrough/02-welcome-access.webp?v=20261225-1",
        alt: "HopeGive welcome screen showing login, account creation, and guest access options."
      },
      {
        step: "03",
        phase: "Account access",
        title: "Account Registration",
        description: "Guides new members through basic account details and the available verification choices before registration.",
        image: "images/hopegive-walkthrough/03-account-registration.webp?v=20261225-1",
        alt: "HopeGive account registration screen with personal detail fields and SMS or email verification options."
      },
      {
        step: "04",
        phase: "Account access",
        title: "Member Sign In",
        description: "Provides returning members with email and password access, password recovery, and available social sign-in options.",
        image: "images/hopegive-walkthrough/04-member-signin.webp?v=20261225-1",
        alt: "HopeGive sign-in screen showing email, masked password, password recovery, and social sign-in options."
      },
      {
        step: "05",
        phase: "Account access",
        title: "Member Home Dashboard",
        description: "Gives members a quick overview of featured and recently added campaigns. The captured screen retains the app’s current empty-campaign state.",
        image: "images/hopegive-walkthrough/05-member-dashboard.webp?v=20261225-1",
        alt: "HopeGive member home dashboard showing the trending campaign area and recent campaign empty state."
      },
      {
        step: "06",
        phase: "Campaigns & community",
        title: "Campaign Feed & Post Composer",
        description: "Organizes updates into campaign categories and provides a composer interface for creating community posts.",
        image: "images/hopegive-walkthrough/06-campaign-feed.webp?v=20261225-1",
        alt: "HopeGive campaign feed with category filters and a post composer."
      },
      {
        step: "07",
        phase: "Campaigns & community",
        title: "Community Directory",
        description: "Shows the community directory and member roles. Names and profile images are intentionally blurred in this portfolio preview.",
        image: "images/hopegive-walkthrough/07-community-directory.webp?v=20261225-1",
        alt: "HopeGive community directory showing member entries and roles, with identifying details blurred."
      },
      {
        step: "08",
        phase: "Donation journey",
        title: "Choose a Donation Amount",
        description: "Lets members enter or select an amount for a one-time contribution before proceeding to payment.",
        image: "images/hopegive-walkthrough/08-donation-amount-one-time.webp?v=20261225-1",
        alt: "HopeGive one-time donation screen showing the donation amount selection step."
      },
      {
        step: "09",
        phase: "Donation journey",
        title: "Select a Payment Method",
        description: "Presents the available payment options for the selected donation.",
        image: "images/hopegive-walkthrough/09-payment-method-selection.webp?v=20261225-1",
        alt: "HopeGive donation checkout screen showing payment method selection."
      },
      {
        step: "10",
        phase: "Donation journey",
        title: "Review Donation",
        description: "Summarizes the donation details so members can review their contribution before confirming.",
        image: "images/hopegive-walkthrough/10-review-donation.webp?v=20261225-1",
        alt: "HopeGive donation review screen showing the contribution details before confirmation."
      },
      {
        step: "11",
        phase: "Donation journey",
        title: "Donation Processing",
        description: "Shows the in-progress transaction state and the app’s confirmation feedback during the donation workflow.",
        image: "images/hopegive-walkthrough/11-donation-processing.webp?v=20261225-1",
        alt: "HopeGive donation processing screen showing transaction progress and confirmation feedback."
      },
      {
        step: "12",
        phase: "Donation journey",
        title: "Donation Successful",
        description: "Confirms the completed donation and displays the transaction outcome.",
        image: "images/hopegive-walkthrough/12-donation-successful.webp?v=20261225-1",
        alt: "HopeGive donation success screen confirming the completed contribution."
      },
      {
        kind: "feature",
        phase: "Additional features · Giving history",
        title: "Donation History",
        description: "Provides a dedicated view where members can review their recorded donation activity. This capture shows the empty state before donations are listed.",
        image: "images/hopegive-walkthrough/additional-donation-history.webp?v=20261225-2",
        alt: "HopeGive My Donations screen showing the donation history empty state."
      },
      {
        kind: "feature",
        phase: "Additional features · Payment settings",
        title: "Saved Payment Methods",
        description: "Shows the member’s payment-method area for managing available giving options. No payment credentials are displayed.",
        image: "images/hopegive-walkthrough/09-payment-methods.webp?v=20261225-1",
        alt: "HopeGive payment methods screen showing the member payment-method area without exposed credentials."
      },
      {
        kind: "feature",
        phase: "Additional features · Giving history",
        title: "Impact Report",
        description: "Presents a member-facing view of giving impact and donation totals. The screenshot shows the current no-donations state.",
        image: "images/hopegive-walkthrough/additional-impact-report.webp?v=20261225-2",
        alt: "HopeGive impact report screen showing the no-donations empty state."
      },
      {
        kind: "feature",
        phase: "Additional features · Member account",
        title: "Member Profile",
        description: "Displays the member profile and account information available within the app.",
        image: "images/hopegive-walkthrough/additional-member-profile.webp?v=20261225-1",
        alt: "HopeGive member profile screen showing the account profile and member details."
      },
      {
        kind: "feature",
        phase: "Additional features · Recurring donations",
        title: "Monthly Donation",
        description: "Highlights the recurring monthly giving option alongside the one-time donation flow.",
        image: "images/hopegive-walkthrough/additional-monthly-donation.webp?v=20261225-1",
        alt: "HopeGive monthly donation screen showing the recurring contribution option."
      },
      {
        kind: "feature",
        phase: "Additional features · AI-powered assistance",
        title: "HopeGive Assistant",
        description: "Shows the in-app support assistant answering a member’s question about choosing a campaign, with suggested prompts and a message composer.",
        image: "images/hopegive-walkthrough/additional-ai-assistant.webp?v=20261225-2",
        alt: "HopeGive Assistant chat screen answering how to choose a campaign."
      },
      {
        kind: "feature",
        phase: "Additional features · Notifications",
        title: "Notifications",
        description: "Displays member notifications for a successful donation and a newly added Typhoon Campaign.",
        image: "images/hopegive-walkthrough/additional-notifications.webp?v=20261225-2",
        alt: "HopeGive notifications screen showing donation success and a new campaign alert."
      },
      {
        kind: "feature",
        phase: "Additional features · Messaging",
        title: "Messenger",
        description: "Shows the messaging inbox with conversations for HopeGive Assistant, the Admin Team, and the Support Team.",
        image: "images/hopegive-walkthrough/additional-messenger.webp?v=20261225-2",
        alt: "HopeGive Messenger inbox listing Assistant, Admin Team, and Support Team conversations."
      }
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
    image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/44c6b52a-6755-47af-807f-86f0a344d907.webp",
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
    image: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/99d597ce-9c21-44b1-af31-0f93868bd490.webp",
    imageAlt: "Introduction to AI Literacy and Responsible Use certificate issued on 15 September 2026 to Allen Moroni Villegas.",
    title: "Introduction to AI Literacy and Responsible Use",
    description: "Completed a self-paced micro-credential course within five hours of study, aligned with PQF Level 6 descriptors, under the Handog ng Pangulo Caravan: ACHIEVE-ing Future-Ready Skills through Micro-credentials.",
    certificateId: "3B23R49LGZA5W",
    date: "September 15, 2026",
    link: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KiBOabLB9dTGacQE10RUakhnAZ/99d597ce-9c21-44b1-af31-0f93868bd490.webp",
    linkLabel: "View Certificate"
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
