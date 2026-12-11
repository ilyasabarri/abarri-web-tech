import { Locale, SiteContent } from './content.model';
import { getUpcomingBusinessDays } from '../utils/schedule-dates';

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  en: {
    meta: {
      title: 'ABARRI WEB TECH — Custom Booking Websites & Automated Lead Systems Starting From 7 Days',
      description:
        'High-speed web development and lead-automation division of ABARRI Technology (abarri.tech). Whatever your business, we build your virtual presence in the best way possible—custom websites, booking engines, and automated lead funnels delivered starting from 7 days.',
    },
    nav: {
      divisionBadge: 'A Division of ABARRI Technology',
      links: {
        liveSystems: 'Live Systems',
        work: 'Our Work',
        process: '7+ Day Process',
        pricing: 'Pricing',
        parentCompany: 'Parent Company',
      },
      cta: 'Book 15-Min Call',
      toggleLabel: 'Switch language to French',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'HIGH-SPEED WEB & AUTOMATION DIVISION • ABARRI.TECH',
      headline: 'Custom Booking Websites & Automated Lead Systems Starting From 7 Days.',
      subheadline:
        'Whatever your business, we engineer your virtual presence in the best way possible. Stop losing mobile visitors and after-hours inquiries to slow, static websites—get a custom conversion platform connected to your calendar, SMS/WhatsApp, and CRM in as little as 7 days for one flat fee.',
      primaryCta: 'Book a 15-Minute Demo Call',
      secondaryCta: 'Explore Live Demos',
      trustStrip: [
        {
          title: '7-Day Minimum Turnaround',
          detail: 'From live prototype to launch starting from 7 days, depending on scope',
        },
        {
          title: '100% Ownership',
          detail: 'Full source code & cloud deployment, zero monthly retainers',
        },
        {
          title: 'Backed by ABARRI Technology',
          detail: 'Software engineering group behind EmailWand & Drawnaq',
        },
      ],
    },
    comparison: {
      eyebrow: 'REVENUE ARCHITECTURE',
      title: 'Why Standard SMB Websites Leak Revenue vs. Our Conversion Stack',
      subtitle:
        'Most businesses pay thousands for a static digital brochure that fails to represent their brand or capture leads when visitors browse on mobile after hours.',
      problemCard: {
        badge: 'LEGACY BROCHURE SITES',
        title: 'Why Standard SMB Websites Leak Revenue',
        items: [
          'Slow DIY templates (Wix/GoDaddy) that lose mobile traffic',
          'Static "Contact Us" forms with zero instant follow-up',
          'Missed calls and unbooked leads after 5:00 PM',
          'Bloated agencies charging $4,000+ and taking 8–12 weeks',
        ],
      },
      solutionCard: {
        badge: 'ABARRI WEB TECH SYSTEM',
        title: 'The ABARRI Web Tech Conversion Stack',
        items: [
          'Sub-second custom Angular web application engineered for mobile conversion',
          'Embedded 24/7 instant booking & automated quote-calculator funnel',
          'Automated SMS, email, and WhatsApp lead routing via Make.com & Firebase',
          'Delivered starting from 7 days for a transparent one-time investment',
        ],
      },
    },
    demos: {
      eyebrow: 'INTERACTIVE LIVE SYSTEMS',
      title: 'Test Our Conversion Funnels Firsthand',
      subtitle:
        'We craft custom digital platforms for any business or industry. Test three sample conversion architectures below—appointment booking, instant quote estimation, and consultation checkout—to experience the speed firsthand.',
      cards: [
        {
          id: 'dental',
          badge: 'LIVE PROTOTYPE • CLINICS',
          title: 'Dental & Aesthetic Clinic System',
          summary:
            'Built to turn local search and ad clicks into confirmed chair appointments without front-desk bottlenecks.',
          features: [
            'Mobile-first treatment showcase',
            '60-second appointment slot picker',
            'Automated SMS/email reminder workflow',
          ],
          ctaLabel: 'Test Interactive Funnel',
          metricTag: 'Avg. booking time: 48s',
          simulator: {
            modalEyebrow: 'INTERACTIVE FUNNEL SIMULATOR • DENTAL & AESTHETIC',
            modalTitle: '60-Second Patient Booking Flow',
            step1Label: '1. Select Treatment',
            step2Label: '2. Slot & Patient Info',
            step3Label: '3. Automated Dispatch',
            optionsTitle: 'Choose a clinical consultation or treatment:',
            options: [
              {
                id: 'veneers',
                label: 'Porcelain Veneers Consultation',
                durationOrSpec: '30 min • Digital Smile Scan',
                estimateLabel: '$0 Consultation',
              },
              {
                id: 'whitening',
                label: 'In-Office Laser Whitening',
                durationOrSpec: '60 min • Same-Day Result',
                estimateLabel: '$349 Session',
              },
              {
                id: 'aligners',
                label: 'Clear Aligners 3D Assessment',
                durationOrSpec: '45 min • iTero 3D Imaging',
                estimateLabel: 'Free Scan',
              },
            ],
            secondaryFieldLabel: 'Patient Status',
            secondaryFieldPlaceholder: 'Select status',
            secondaryOptions: ['New Patient', 'Returning Patient', 'Urgent Pain / Same-Day'],
            slotTitle: 'Pick an available appointment window:',
            slots: ['Tomorrow • 09:30 AM', 'Tomorrow • 02:15 PM', 'Thu • 11:00 AM', 'Fri • 04:30 PM'],
            nameLabel: 'Patient Full Name',
            namePlaceholder: 'Sarah Mitchell',
            phoneLabel: 'Mobile Number (for SMS reminder)',
            phonePlaceholder: '+1 (555) 234-8910',
            emailLabel: 'Email Address',
            emailPlaceholder: 'sarah@example.com',
            nextButton: 'Continue to Time Slot →',
            backButton: '← Back',
            submitButton: 'Confirm Appointment & Trigger Workflow',
            confirmationTitle: 'Appointment Confirmed & Calendar Synced',
            confirmationSubtitle:
              'In production, your patient receives instant confirmation while your clinic CRM and Google/Practice calendar update automatically.',
            automationLogs: [
              'Google / Practice Calendar event locked in real time',
              'SMS confirmation + 24h reminder queued via Twilio / Make.com',
              'Patient record synced to clinic CRM with treatment tag',
            ],
            restartButton: 'Test Another Scenario',
          },
        },
        {
          id: 'roofing',
          badge: 'LIVE PROTOTYPE • CONTRACTORS',
          title: 'Roofing & Home Services Quote Funnel',
          summary:
            'Qualifies homeowners by ZIP code and project scope before dispatching hot estimates directly to your estimators.',
          features: [
            'Multi-step instant roof/project estimator',
            'ZIP-code qualification',
            'Instant CRM & SMS dispatch to the sales team',
          ],
          ctaLabel: 'Test Interactive Funnel',
          metricTag: 'Instant quote + ZIP check',
          simulator: {
            modalEyebrow: 'INTERACTIVE FUNNEL SIMULATOR • ROOFING & SOLAR',
            modalTitle: 'Instant Project & Roof Quote Estimator',
            step1Label: '1. Project Scope',
            step2Label: '2. ZIP & Dispatch',
            step3Label: '3. Instant Estimate',
            optionsTitle: 'Select service type & approximate roof size:',
            options: [
              {
                id: 'shingle',
                label: 'Architectural Shingle Replacement (1,800–2,400 sq ft)',
                durationOrSpec: '2-Day Install • 30-Yr Warranty',
                estimateLabel: '$7,800 – $9,600',
              },
              {
                id: 'metal',
                label: 'Standing Seam Metal Roof (2,000+ sq ft)',
                durationOrSpec: '3–4 Day Install • 50-Yr Rating',
                estimateLabel: '$14,500 – $18,200',
              },
              {
                id: 'repair',
                label: 'Emergency Storm & Leak Repair',
                durationOrSpec: 'Same-Day Inspection',
                estimateLabel: '$650 – $1,450',
              },
            ],
            secondaryFieldLabel: 'Property ZIP / Postal Code',
            secondaryFieldPlaceholder: 'e.g. 75024 or 10000',
            slotTitle: 'Preferred on-site inspection slot:',
            slots: ['Tomorrow • 08:00 AM', 'Tomorrow • 01:00 PM', 'Thu • 10:30 AM', 'Sat • 09:00 AM'],
            nameLabel: 'Homeowner Name',
            namePlaceholder: 'David Carter',
            phoneLabel: 'Phone Number (SMS estimate)',
            phonePlaceholder: '+1 (555) 819-4402',
            emailLabel: 'Email Address',
            emailPlaceholder: 'david@example.com',
            nextButton: 'Continue to ZIP & Inspection →',
            backButton: '← Back',
            submitButton: 'Generate Instant Estimate & Dispatch',
            confirmationTitle: 'Estimate Generated & Sales Team Notified',
            confirmationSubtitle:
              'ZIP qualification passed. Your sales rep received an instant SMS alert with the property scope and inspection time.',
            automationLogs: [
              'Service area ZIP verified against territory rules',
              'Estimator SMS alert dispatched in < 2 seconds via Make.com',
              'Lead & price range logged to HubSpot / JobNimbus CRM',
            ],
            restartButton: 'Test Another Scenario',
          },
        },
        {
          id: 'medspa',
          badge: 'LIVE PROTOTYPE • MED-SPA',
          title: 'Med-Spa & Wellness Booking Platform',
          summary:
            'Presents high-ticket treatments with an effortless deposit/consultation checkout and automated no-show recovery.',
          features: [
            'High-converting service menu',
            'Deposit/consultation booking flow',
            'Automated no-show recovery sequence',
          ],
          ctaLabel: 'Test Interactive Funnel',
          metricTag: 'Built-in no-show recovery',
          simulator: {
            modalEyebrow: 'INTERACTIVE FUNNEL SIMULATOR • MED-SPA & WELLNESS',
            modalTitle: 'Treatment Selection & Consultation Flow',
            step1Label: '1. Select Package',
            step2Label: '2. Reserve Slot',
            step3Label: '3. Automated Sync',
            optionsTitle: 'Choose a signature treatment or consultation:',
            options: [
              {
                id: 'hydrafacial',
                label: 'Signature HydraFacial + LED Therapy',
                durationOrSpec: '60 min • $50 Deposit Applied',
                estimateLabel: '$225 Package',
              },
              {
                id: 'laser',
                label: 'Laser Skin Rejuvenation Consultation',
                durationOrSpec: '30 min • VISIA Skin Analysis',
                estimateLabel: '$75 Credited',
              },
              {
                id: 'injectables',
                label: 'Facial Balancing & Injectables Consult',
                durationOrSpec: '45 min • Senior Nurse Injector',
                estimateLabel: 'Custom Plan',
              },
            ],
            secondaryFieldLabel: 'Preferred Reminder Channel',
            secondaryFieldPlaceholder: 'Select channel',
            secondaryOptions: ['SMS Text Message', 'WhatsApp Notification', 'Email + SMS'],
            slotTitle: 'Choose your consultation time:',
            slots: ['Tomorrow • 10:00 AM', 'Tomorrow • 03:30 PM', 'Fri • 12:00 PM', 'Sat • 11:30 AM'],
            nameLabel: 'Client Name',
            namePlaceholder: 'Nadia Benali',
            phoneLabel: 'Mobile / WhatsApp Number',
            phonePlaceholder: '+1 (555) 602-7714',
            emailLabel: 'Email Address',
            emailPlaceholder: 'nadia@example.com',
            nextButton: 'Continue to Reservation →',
            backButton: '← Back',
            submitButton: 'Reserve Slot & Activate Reminders',
            confirmationTitle: 'Consultation Reserved & Recovery Flow Active',
            confirmationSubtitle:
              'Deposit hold simulated and automated WhatsApp/SMS pre-visit care instructions scheduled to minimize no-shows.',
            automationLogs: [
              'Calendar slot reserved with pre-visit intake link',
              '24h & 2h SMS/WhatsApp confirmation sequence armed',
              'Automated reschedule link ready for no-show recovery',
            ],
            restartButton: 'Test Another Scenario',
          },
        },
      ],
    },
    portfolio: {
      eyebrow: 'RECENT CLIENT BUILDS',
      title: 'Websites Engineered for Real Businesses',
      subtitle:
        'From Brussels emergency roofing and Marrakech luxury mobility to creative studios and post-production specialists—every platform is custom-built around how that business wins clients.',
      items: [
        {
          id: 'supreme-toiture',
          title: 'Supreme Toiture',
          url: 'https://supremetoiture.be/',
          image: 'assets/portfolio/supremetoiture.jpg',
          category: 'Brussels, Belgium • Roofing & Emergency Repairs',
          statusLabel: 'Live in Production',
          summary:
            'High-trust conversion website for a Brussels roofing contractor featuring 24/7 emergency call routing, service breakdowns, project gallery, and a free on-site quote funnel.',
          highlights: ['24/7 Click-to-Call', 'Free Quote Funnel', '8-Service Architecture'],
          visitLabel: 'Visit supremetoiture.be',
        },
        {
          id: 'kesh-majestic-mobility',
          title: 'Kesh Majestic Mobility',
          url: 'https://keshmajesticmobility.com/',
          image: 'assets/portfolio/keshmajesticmobility.jpg',
          category: 'Marrakech, Morocco • Luxury Chauffeur & Transfers',
          statusLabel: 'Live in Production',
          summary:
            'Bespoke luxury mobility platform with a 4-mode ride booking engine (Airport, Day Trip, Intercity, Hourly), dynamic EUR/USD/GBP conversion, 4 languages, and instant WhatsApp dispatch.',
          highlights: ['Live Ride Booking', '4 Languages • 3 Currencies', 'WhatsApp Integration'],
          visitLabel: 'Visit keshmajesticmobility.com',
        },
        {
          id: 'taha-el-maanaoui',
          title: 'Taha El Maanaoui',
          url: 'https://portfolio-taha-editor.vercel.app/',
          image: 'assets/portfolio/taha-editor.jpg',
          category: 'Global • Senior Video Editor & 3D Specialist',
          statusLabel: 'Final Launch Phase',
          isInProgress: true,
          summary:
            'Cinematic dark-mode portfolio engineered to convert agency and creator leads—complete with an interactive 6-project reel showcase, 13-service directory, and bilingual EN/FR toggle.',
          highlights: ['Interactive Reel Carousel', 'EN / FR Toggle', 'Project Brief Funnel'],
          visitLabel: 'Preview Staging Build',
        },
        {
          id: 'north-creative-agency',
          title: 'North Creative Agency',
          url: 'https://north-creative-agency.vercel.app/',
          image: 'assets/portfolio/north-creative.jpg',
          category: 'Creative Studio • 3D, CGI & Digital Production',
          statusLabel: 'Final Launch Phase',
          isInProgress: true,
          summary:
            'Editorial studio website anchored by a 3D starfield centerpiece, showcasing 7 creative disciplines, an interactive case-study carousel, team roster, and direct project intake.',
          highlights: ['3D Hero Centerpiece', '7-Discipline Catalog', 'EN / FR Toggle'],
          visitLabel: 'Preview Staging Build',
        },
      ],
    },
    parentCompany: {
      eyebrow: 'PARENT ENGINEERING INFRASTRUCTURE',
      title: 'Engineered Under ABARRI Technology',
      description:
        'ABARRI WEB TECH operates as the dedicated SMB web and conversion-automation branch of ABARRI Technology (abarri.tech), a software engineering company building cloud platforms, AI applications, and B2B SaaS products.',
      proofCards: [
        {
          tag: 'SaaS',
          title: 'EmailWand',
          description: 'Enterprise email verification and deliverability API developed by ABARRI Tech.',
          url: 'https://abarri.tech/en/realisations/emailwand',
        },
        {
          tag: 'AI Platform',
          title: 'Drawnaq',
          description: 'AI-powered visual design generation platform engineered by ABARRI Tech.',
          url: 'https://abarri.tech/en/realisations/drawnaq',
        },
        {
          tag: 'Enterprise & B2B Deployments',
          title: 'Calimeter & International Clients',
          description:
            'Custom web platforms built for regulated inspection bodies (Calimeter) and international creative directors.',
          url: 'https://abarri.tech/en/realisations',
        },
      ],
      ctaLink: 'Visit Parent Company (abarri.tech) →',
    },
    process: {
      eyebrow: 'EXECUTION TIMELINE',
      title: 'The 7+ Day Sprint Process',
      subtitle:
        'A tightly scoped engineering sprint starting from 7 days minimum—replacing multi-month agency delays with a clear, predictable launch timeline.',
      steps: [
        {
          stepLabel: 'Step 01',
          dayLabel: 'Day 1',
          title: 'Live Custom Prototype',
          description:
            'We build a working preview tailored to your brand and industry before you commit to full production.',
          deliverableTag: 'Interactive Staging URL',
        },
        {
          stepLabel: 'Step 02',
          dayLabel: 'Days 2–5+',
          title: 'Full Engineering & Automation',
          description:
            'Complete custom build in Angular & Firebase, integrated with your booking calendar, SMS/WhatsApp alerts, and CRM.',
          deliverableTag: 'Angular + Make.com + CRM',
        },
        {
          stepLabel: 'Step 03',
          dayLabel: 'Day 7+',
          title: 'Launch, SEO & Full Handover',
          description:
            'Deployed on fast global cloud hosting with technical SEO, SSL security, analytics, and 100% ownership transferred to you.',
          deliverableTag: '100% Source Code & DNS',
        },
      ],
    },
    pricing: {
      eyebrow: 'TRANSPARENT FLAT INVESTMENT',
      title: 'One Flat Fee. Zero Monthly Agency Retainers.',
      subtitle:
        'Everything required to replace a leaking brochure site with an automated 24/7 booking and lead-capture engine.',
      availabilityText: '2 build slots open this week',
      paymentNote:
        '30% advance to start your build, remaining 70% upon delivery • Secure international invoicing via a Payoneer verified payment link (USD / GBP / EUR).',
      tiers: [
        {
          id: 'simple',
          name: 'Simple',
          price: '$1,199 before tax',
          priceSubtitle: 'One-time payment • 30% advance • Zero monthly charges',
          summary: '4–5 pages, clean conversion-focused layouts, and automated lead capture.',
          checklist: [
            'Custom mobile-first website (up to 5 core pages / high-converting landing architecture)',
            'Embedded 24/7 appointment booking or instant-quote funnel',
            'Automated email + SMS / WhatsApp lead notifications & CRM sync',
            'Technical on-page SEO, speed optimization & SSL setup',
            '14 days of post-launch technical support & full code ownership',
            'Zero monthly agency fees',
          ],
          cta: 'Claim Your Build Slot',
        },
        {
          id: 'standard',
          name: 'Standard',
          badge: 'RECOMMENDED',
          recommended: true,
          price: '$1,499 before tax',
          priceSubtitle: 'One-time payment • 30% advance • Zero monthly charges',
          summary: '6–7 pages, bespoke detailed layouts, and multi-channel booking + CRM automation.',
          checklist: [
            '6–7 custom mobile-first pages with conversion architecture',
            'Multi-step quote calculator + 24/7 calendar booking funnel',
            'Automated email + SMS / WhatsApp workflows via Make.com & CRM',
            '2 full revision cycles & structured content formatting',
            'Technical SEO, schema markup, speed optimization & SSL setup',
            '30 days post-launch support, full code ownership & zero monthly fees',
          ],
          cta: 'Claim Your Build Slot',
        },
        {
          id: 'complex',
          name: 'Complex',
          badge: '3D & WEB APPS',
          price: '$1,999 before tax',
          priceSubtitle: 'Scope-based one-time fee • 30% advance • Zero monthly charges',
          summary: '7+ pages or custom web app featuring interactive 3D visuals and advanced integrations.',
          checklist: [
            '7+ custom pages or full-stack web application architecture',
            'Interactive 3D / Three.js / WebGL hero & product visuals',
            'Custom API integrations, client portals & complex CRM pipelines',
            'Bespoke motion choreography & advanced UI micro-interactions',
            'Multilingual (EN / FR / AR) + dynamic regional currency routing',
            'Priority engineering support, full code ownership & zero monthly fees',
          ],
          cta: 'Start Your Project',
        },
      ],
    },
    booking: {
      eyebrow: 'DIRECT BOOKING & PROJECT BRIEF',
      headline: 'Ready to Turn More Visitors Into Booked Appointments?',
      subcopy:
        'Send your current website URL or pick a 15-minute slot directly on the calendar. We will walk through your conversion gaps and map out your Day-1 live prototype.',
      emailsLabel: 'Direct Email',
      locationLabel: 'Engineering Hubs',
      locationValue:
        'Tangier & Rabat, Morocco (serving US, UK, Canada & Europe remotely across EST/GMT time zones).',
      form: {
        packageLabel: 'Selected Option',
        nameLabel: 'Your Name',
        namePlaceholder: 'Alex Morgan',
        emailLabel: 'Email Address',
        emailPlaceholder: 'alex@company.com',
        phoneLabel: 'Phone Number',
        phoneCodeLabel: 'Country dial code',
        phonePlaceholder: '612 345 678',
        websiteLabel: 'Business Website URL (Optional)',
        websitePlaceholder: 'https://yourbusiness.com',
        goalLabel: 'Primary Goal (Optional)',
        goalPlaceholder: 'Select a goal or leave blank',
        goalOptions: [
          'Build a New High-Converting Website',
          'Upgrade / Redesign Existing Website',
          'Automated Booking & Lead Capture System',
          'Custom Web App / Interactive 3D Experience',
          'General Inquiry / Other',
        ],
        notesLabel: 'Project Notes',
        notesPlaceholder: 'Briefly describe your business, target clients, or any 3D/automation features you need...',
        callSlotToggleLabel: 'Book 15-Min Discovery Call Slot (Optional)',
        callSlotSkipLabel: 'No call needed yet — reply by email/WhatsApp',
        submitButton: 'Submit Inquiry & Confirm Selection',
        submittingButton: 'Saving & Notifying...',
        validationError: 'Please enter your name, email address, valid phone number, and project notes.',
        successTitle: 'Inquiry Received — Expect Your Brief Shortly',
        successMessage:
          'Thank you! Your project details are saved and a notification was dispatched to abarri.ilyas@gmail.com. We will reply within 1 business day.',
        resetButton: 'Send Another Inquiry',
      },
      scheduler: {
        badge: 'LIVE SCHEDULER • INSTANT CONFIRMATION',
        title: '15-Minute Discovery & Prototype Walkthrough',
        duration: '15 min • Google Meet / Zoom',
        timezone: 'EST / GMT / CET Sync',
        selectDayLabel: 'Select a day',
        days: getUpcomingBusinessDays('en'),
        selectTimeLabel: 'Available windows (EST)',
        times: ['09:30 AM', '11:00 AM', '01:30 PM', '03:00 PM', '04:30 PM'],
        nameLabel: 'Your Name',
        namePlaceholder: 'Alex Morgan',
        emailLabel: 'Your Email (for calendar invite)',
        emailPlaceholder: 'alex@company.com',
        bookedTag: 'Booked',
        confirmSlotButton: 'Book 15-Min Call Slot',
        confirmingButton: 'Booking Slot...',
        validationError: 'Please enter your name and email to confirm this call slot.',
        slotConfirmedTitle: 'Discovery Call Booked',
        slotConfirmedSubtitle:
          'Your slot is saved and abarri.ilyas@gmail.com has been notified for:',
        changeSlotButton: 'Book Another Time',
      },
    },
    footer: {
      divisionText: 'A Division of ABARRI Technology (abarri.tech)',
      copyright: '© 2026 ABARRI WEB TECH. All rights reserved.',
      links: {
        parentCompany: 'Parent Company (abarri.tech)',
        work: 'Our Work',
        liveDemos: 'Live Demos',
        pricing: 'Pricing',
        contact: 'Contact',
      },
      legalLinks: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        refund: 'Refund Policy',
      },
    },
    legal: {
      privacy: {
        eyebrow: 'LEGAL DOCUMENTATION • PRIVACY',
        title: 'Privacy Policy',
        metaTitle: 'Privacy Policy — ABARRI WEB TECH',
        metaDescription:
          'How ABARRI WEB TECH collects, uses, and protects your inquiry and booking data.',
        lastUpdatedLabel: 'Effective Date: December 10, 2026',
        summary:
          'ABARRI WEB TECH (a division of ABARRI Technology, abarri.tech) respects your privacy. This policy explains what information we collect when you browse this website or submit a project inquiry, how it is stored, and your rights.',
        sections: [
          {
            heading: '1. Information You Provide Directly',
            paragraphs: [
              'When you submit a project brief or book a 15-minute discovery call through our inquiry form, we collect only the details needed to review your request and respond:',
            ],
            bullets: [
              'Your name and preferred contact method (email address or WhatsApp number)',
              'Selected service tier (Simple, Standard, or Complex) and optional primary goal',
              'Optional current business website URL and required project notes describing your build',
              'Optional discovery call day and time slot selected in the scheduler',
            ],
          },
          {
            heading: '2. Technical Data, Currency Localization & Preferences',
            paragraphs: [
              'To serve fast regional pricing and preserve your viewing preferences, our website performs minimal client-side checks:',
            ],
            bullets: [
              'Automatic region check via ipapi.co (with browser timezone fallback) strictly to display pricing in USD ($) for international visitors or Moroccan Dirhams (DH) for visitors in Morocco.',
              'Browser localStorage preferences to remember your selected color theme (dark or light), language (EN or FR), and manual currency override.',
              'We do not sell, rent, or broker your personal data, and we do not run third-party behavioral advertising trackers.',
            ],
          },
          {
            heading: '3. How Your Data Is Stored & Processed',
            paragraphs: [
              'Submitted project inquiries and call bookings are securely recorded in Google Firebase (Cloud Firestore) and forwarded by transactional email notification via Web3Forms to our engineering contact inbox (abarri.ilyas@gmail.com) solely for client communication and project scoping.',
              'We retain inquiry and project records only for as long as necessary to evaluate, deliver, and support your project or comply with standard invoicing obligations.',
            ],
          },
          {
            heading: '4. Your Rights & Contact',
            paragraphs: [
              'You may request access to, correction of, or permanent deletion of any inquiry or booking record we hold at any time by writing to abarri.ilyas@gmail.com.',
            ],
          },
        ],
        contactPrompt: 'Questions about your personal data or deletion requests?',
        contactButton: 'Book Call or Send Inquiry',
        backHomeLabel: '← Back to Home',
      },
      terms: {
        eyebrow: 'LEGAL DOCUMENTATION • TERMS',
        title: 'Terms of Service',
        metaTitle: 'Terms of Service — ABARRI WEB TECH',
        metaDescription:
          'Service scope, 30% advance payment terms, 7+ day sprint delivery, and 100% code ownership terms for ABARRI WEB TECH.',
        lastUpdatedLabel: 'Effective Date: December 10, 2026',
        summary:
          'These Terms of Service govern web design, engineering, interactive 3D, and lead-automation projects delivered by ABARRI WEB TECH, operating under ABARRI Technology (abarri.tech) from Tangier & Rabat, Morocco.',
        sections: [
          {
            heading: '1. Scope of Services & Delivery Timeline',
            paragraphs: [
              'We build custom conversion-focused websites, automated booking and quote funnels, CRM/WhatsApp/SMS integrations, and interactive 3D web experiences tailored to your business.',
              'Standard delivery timelines start from 7 days minimum once kickoff assets and project brief confirmation are received. Complex multi-integration builds or custom 3D web applications follow the agreed milestone schedule confirmed during scoping.',
            ],
          },
          {
            heading: '2. Pricing, 30% Advance & Invoicing',
            paragraphs: [
              'All packages operate on transparent project-based pricing with zero recurring agency retainers unless separately contracted:',
            ],
            bullets: [
              '30% Advance Payment: Required upon confirming your build slot to schedule engineering time and initiate full sprint production.',
              '70% Final Balance: Due upon completion and your approval of the staging build prior to final production launch and full handover.',
              'International payments are invoiced via a verified Payoneer payment link (USD / GBP / EUR); Moroccan clients may settle via local DH invoicing arrangements.',
            ],
          },
          {
            heading: '3. Client Responsibilities',
            paragraphs: [
              'To maintain sprint velocity starting from 7 days, clients agree to provide timely brand assets (logos, copy direction, service pricing/offers, domain DNS access, or required third-party credentials) and consolidated revision feedback within agreed review windows.',
            ],
          },
          {
            heading: '4. Intellectual Property & 100% Ownership',
            paragraphs: [
              'Upon receipt of full final payment, 100% ownership of the custom front-end/back-end source code, build repository, and configured cloud deployment created specifically for your project transfers to you.',
              'Pre-existing open-source frameworks (such as Angular, Firebase SDKs, or Three.js) remain governed by their respective open-source licenses. ABARRI WEB TECH reserves the right to list live launched work in our portfolio unless a written confidentiality agreement states otherwise.',
            ],
          },
          {
            heading: '5. Third-Party Services & Limitation of Liability',
            paragraphs: [
              'Third-party platforms integrated into your build—including hosting providers, domain registrars, WhatsApp/SMS gateways, CRM tools, and payment processors—operate under their own terms and fee schedules. To the maximum extent permitted by law, ABARRI WEB TECH’s aggregate liability for any claim relating to a project shall not exceed the total fees paid for that specific project.',
            ],
          },
        ],
        contactPrompt: 'Need clarification on project scope, invoicing, or NDA terms?',
        contactButton: 'Discuss Your Project',
        backHomeLabel: '← Back to Home',
      },
      refund: {
        eyebrow: 'LEGAL DOCUMENTATION • REFUNDS',
        title: 'Refund Policy',
        metaTitle: 'Refund Policy — ABARRI WEB TECH',
        metaDescription:
          'Clear refund and cancellation rules covering the Day-1 prototype stage, 30% advance deposit, and final 70% milestone.',
        lastUpdatedLabel: 'Effective Date: December 10, 2026',
        summary:
          'We structure every build with a Day-1 preview check and milestone split (30% advance / 70% upon delivery) so expectations stay aligned and risk remains minimal on both sides.',
        sections: [
          {
            heading: '1. Pre-Production Prototype Alignment (Day 1)',
            paragraphs: [
              'Before locking in full sprint production, we align with you on visual direction and scope through our discovery process and Day-1 custom prototype preview. You are never forced into an open-ended monthly contract.',
            ],
          },
          {
            heading: '2. 30% Advance Deposit Terms',
            paragraphs: [
              'Once you approve moving forward and submit the 30% advance payment to reserve your build slot, our engineering team immediately allocates sprint capacity and begins architecture, UI engineering, and automation setup.',
              'Because dedicated engineering labor and slot capacity are reserved upon payment, the 30% advance is non-refundable once production engineering work has commenced.',
            ],
          },
          {
            heading: '3. Cancellations Prior to Final Handover (70% Balance)',
            paragraphs: [
              'If business priorities change mid-sprint and you elect to pause or cancel before final launch approval:',
            ],
            bullets: [
              'You will not be charged the remaining 70% final balance unless you choose to proceed to completion and handover.',
              'Source code and cloud handover require full settlement; partial unpaid builds remain the property of ABARRI WEB TECH until finalized.',
            ],
          },
          {
            heading: '4. Non-Delivery Guarantee',
            paragraphs: [
              'If ABARRI WEB TECH is unable to deliver the agreed prototype or core scope and fails to remedy the issue within 5 business days after receiving written notice at abarri.ilyas@gmail.com, any unrendered advance payment will be refunded in full to your original Payoneer or bank payment method.',
            ],
          },
          {
            heading: '5. Requesting a Billing Review',
            paragraphs: [
              'For any billing question or refund review, contact us directly at abarri.ilyas@gmail.com with your project name and Payoneer/invoice reference. All inquiries receive a written response within 2 business days.',
            ],
          },
        ],
        contactPrompt: 'Questions about a payment, milestone, or invoice?',
        contactButton: 'Contact Our Team',
        backHomeLabel: '← Back to Home',
      },
    },
  },
  fr: {
    meta: {
      title: 'ABARRI WEB TECH — Sites Sur Mesure & Systèmes Automatisés dès 7 Jours',
      description:
        "Division haute vélocité d'ABARRI Technology (abarri.tech). Quel que soit votre secteur, nous créons votre présence digitale dans les meilleures conditions : sites sur mesure, réservation et tunnels automatisés livrés à partir de 7 jours.",
    },
    nav: {
      divisionBadge: "Une division d'ABARRI Technology",
      links: {
        liveSystems: 'Systèmes Live',
        work: 'Réalisations',
        process: 'Sprint 7+ Jours',
        pricing: 'Tarif',
        parentCompany: 'Maison Mère',
      },
      cta: 'Appel Découverte 15 Min',
      toggleLabel: 'Passer en anglais',
      menuOpenLabel: 'Ouvrir le menu',
      menuCloseLabel: 'Fermer le menu',
    },
    hero: {
      eyebrow: 'DIVISION WEB & AUTOMATISATION HAUTE VÉLOCITÉ • ABARRI.TECH',
      headline: 'Sites de Réservation Sur Mesure & Systèmes de Leads Automatisés dès 7 Jours.',
      subheadline:
        'Quel que soit votre secteur d’activité, nous concevons votre présence digitale de la meilleure façon possible. Ne perdez plus de visiteurs mobiles ni de demandes hors horaires sur un site lent : obtenez une plateforme connectée à votre agenda, SMS/WhatsApp et CRM à partir de 7 jours pour un tarif unique.',
      primaryCta: 'Réserver un Appel Démo de 15 Min',
      secondaryCta: 'Explorer les Démos Live',
      trustStrip: [
        {
          title: 'Délai Minimum : 7 Jours',
          detail: 'Du prototype à la mise en ligne dès 7 jours selon la portée du projet',
        },
        {
          title: 'Propriété à 100 %',
          detail: 'Code source complet & hébergement cloud, zéro abonnement mensuel',
        },
        {
          title: 'Propulsé par ABARRI Technology',
          detail: "Le groupe d'ingénierie derrière EmailWand & Drawnaq",
        },
      ],
    },
    comparison: {
      eyebrow: 'ARCHITECTURE DE CONVERSION',
      title: 'Pourquoi les Sites Vitrines Classiques Perdent des Clients vs. Notre Stack',
      subtitle:
        'Trop d’entreprises investissent dans un site vitrine statique qui ne reflète pas leur niveau d’exigence et laisse filer les prospects mobiles dès la fermeture des bureaux.',
      problemCard: {
        badge: 'SITES CLASSIQUES',
        title: 'Pourquoi les Sites Standards Perdent du Chiffre',
        items: [
          'Modèles lents (Wix/GoDaddy) qui font fuir le trafic mobile',
          'Formulaires « Contactez-nous » statiques sans suivi immédiat',
          'Appels manqués et prospects non réservés après 17h00',
          'Agences surchargées facturant 40 000+ MAD sur 8 à 12 semaines',
        ],
      },
      solutionCard: {
        badge: 'SYSTÈME ABARRI WEB TECH',
        title: 'La Stack de Conversion ABARRI Web Tech',
        items: [
          'Application web Angular sur mesure ultra-rapide conçue pour le mobile',
          'Réservation 24/7 intégrée & calculateur de devis automatisé',
          'Routage instantané SMS, email et WhatsApp via Make.com & Firebase',
          'Livré à partir de 7 jours pour un investissement unique et transparent',
        ],
      },
    },
    demos: {
      eyebrow: 'SYSTÈMES INTERACTIFS EN DIRECT',
      title: 'Testez Nos Tunnels de Conversion en Temps Réel',
      subtitle:
        'Nous concevons la présence digitale idéale pour tout type d’entreprise et de secteur. Testez trois exemples d’architectures ci-dessous — prise de rendez-vous, calculateur de devis et réservation premium — pour éprouver notre réactivité en direct.',
      cards: [
        {
          id: 'dental',
          badge: 'PROTOTYPE LIVE • CLINIQUES',
          title: 'Système Clinique Dentaire & Esthétique',
          summary:
            'Conçu pour transformer les clics publicitaires et locaux en rendez-vous confirmés sans surcharger votre secrétariat.',
          features: [
            'Présentation des soins optimisée mobile',
            'Sélecteur de créneau en 60 secondes',
            'Rappels automatiques par SMS, WhatsApp & email',
          ],
          ctaLabel: 'Tester le Tunnel Interactif',
          metricTag: 'Temps moyen : 48 sec',
          simulator: {
            modalEyebrow: 'SIMULATEUR INTERACTIF • CLINIQUE DENTAIRE & ESTHÉTIQUE',
            modalTitle: 'Prise de Rendez-Vous Patient en 60 Secondes',
            step1Label: '1. Choisir le Soin',
            step2Label: '2. Créneau & Infos',
            step3Label: '3. Routage Auto',
            optionsTitle: 'Sélectionnez une consultation ou un traitement :',
            options: [
              {
                id: 'veneers',
                label: 'Consultation Facettes & Esthétique',
                durationOrSpec: '30 min • Bilan Sourire 3D',
                estimateLabel: 'Bilan Offert',
              },
              {
                id: 'whitening',
                label: 'Blanchiment Laser au Cabinet',
                durationOrSpec: '60 min • Résultat Immédiat',
                estimateLabel: '2 500 MAD',
              },
              {
                id: 'aligners',
                label: 'Aligneurs Transparents (Scan 3D)',
                durationOrSpec: '45 min • Empreinte Optique',
                estimateLabel: 'Devis Précis',
              },
            ],
            secondaryFieldLabel: 'Statut du Patient',
            secondaryFieldPlaceholder: 'Sélectionner',
            secondaryOptions: ['Nouveau Patient', 'Patient Suivi', 'Urgence / Douleur'],
            slotTitle: 'Choisissez un créneau disponible :',
            slots: ['Demain • 09:30', 'Demain • 14:15', 'Jeudi • 11:00', 'Vendredi • 16:30'],
            nameLabel: 'Nom Complet du Patient',
            namePlaceholder: 'Salma El Amrani',
            phoneLabel: 'Numéro Mobile / WhatsApp',
            phonePlaceholder: '+212 661 23 45 67',
            emailLabel: 'Adresse Email',
            emailPlaceholder: 'salma@exemple.ma',
            nextButton: 'Choisir le Créneau →',
            backButton: '← Retour',
            submitButton: 'Confirmer & Lancer l’Automatisation',
            confirmationTitle: 'Rendez-Vous Confirmé & Agenda Synchronisé',
            confirmationSubtitle:
              'En production, le patient reçoit sa confirmation immédiate tandis que votre agenda et CRM clinique se mettent à jour automatiquement.',
            automationLogs: [
              'Créneau verrouillé dans Google / Agenda Clinique en temps réel',
              'Confirmation WhatsApp / SMS + rappel 24h planifiés via Make.com',
              'Fiche patient créée dans votre CRM avec le soin sélectionné',
            ],
            restartButton: 'Tester un Autre Scénario',
          },
        },
        {
          id: 'roofing',
          badge: 'PROTOTYPE LIVE • TRAVAUX & ÉNERGIE',
          title: 'Tunnel de Devis BTP, Toiture & Solaire',
          summary:
            'Qualifie les demandes par zone géographique et surface avant d’envoyer une estimation instantanée à votre équipe commerciale.',
          features: [
            'Estimateur multi-étapes instantané',
            'Qualification par ville / code postal',
            'Envoi CRM & alerte SMS instantanée aux commerciaux',
          ],
          ctaLabel: 'Tester le Tunnel Interactif',
          metricTag: 'Devis instantané + zone',
          simulator: {
            modalEyebrow: 'SIMULATEUR INTERACTIF • BTP & SOLAIRE',
            modalTitle: 'Calculateur Instantané de Devis & Visite Technique',
            step1Label: '1. Portée du Projet',
            step2Label: '2. Zone & Visite',
            step3Label: '3. Estimation',
            optionsTitle: 'Sélectionnez le type d’intervention :',
            options: [
              {
                id: 'shingle',
                label: 'Étanchéité & Réfection Toiture (150–220 m²)',
                durationOrSpec: 'Chantier 2–3 jours • Garantie 10 ans',
                estimateLabel: '38 000 – 54 000 MAD',
              },
              {
                id: 'metal',
                label: 'Installation Solaire / Structure Métallique',
                durationOrSpec: 'Pose 3–4 jours • Étude incluse',
                estimateLabel: '65 000 – 95 000 MAD',
              },
              {
                id: 'repair',
                label: 'Diagnostic Fuite & Intervention Rapide',
                durationOrSpec: 'Visite sous 24h',
                estimateLabel: '3 500 – 7 000 MAD',
              },
            ],
            secondaryFieldLabel: 'Ville / Code Postal du Bien',
            secondaryFieldPlaceholder: 'ex. Tanger 90000 ou Rabat 10000',
            slotTitle: 'Créneau souhaité pour la visite technique :',
            slots: ['Demain • 08:30', 'Demain • 13:30', 'Jeudi • 10:30', 'Samedi • 09:30'],
            nameLabel: 'Nom du Propriétaire',
            namePlaceholder: 'Karim Tazi',
            phoneLabel: 'Téléphone (envoi devis SMS)',
            phonePlaceholder: '+212 662 88 10 20',
            emailLabel: 'Adresse Email',
            emailPlaceholder: 'karim@exemple.ma',
            nextButton: 'Continuer vers la Zone & Visite →',
            backButton: '← Retour',
            submitButton: 'Générer l’Estimation & Notifier l’Équipe',
            confirmationTitle: 'Estimation Générée & Équipe Alertée',
            confirmationSubtitle:
              'Zone validée. Votre responsable technique a reçu une alerte SMS/WhatsApp avec la fourchette et le créneau demandé.',
            automationLogs: [
              'Zone géographique vérifiée selon vos critères de secteur',
              'Alerte SMS commercial envoyée en < 2 secondes via Make.com',
              'Prospect et estimation enregistrés dans le pipeline CRM',
            ],
            restartButton: 'Tester un Autre Scénario',
          },
        },
        {
          id: 'medspa',
          badge: 'PROTOTYPE LIVE • MED-SPA & BIEN-ÊTRE',
          title: 'Plateforme de Réservation Med-Spa & Bien-Être',
          summary:
            'Met en valeur vos soins premium avec réservation avec acompte et séquence automatisée anti-absence.',
          features: [
            'Menu des soins orienté conversion',
            'Parcours acompte ou consultation',
            'Séquence automatisée de relance anti-no-show',
          ],
          ctaLabel: 'Tester le Tunnel Interactif',
          metricTag: 'Relance anti-absence intégrée',
          simulator: {
            modalEyebrow: 'SIMULATEUR INTERACTIF • MED-SPA & ESTHÉTIQUE',
            modalTitle: 'Sélection de Soin & Réservation Premium',
            step1Label: '1. Choisir le Soin',
            step2Label: '2. Réserver',
            step3Label: '3. Suivi Auto',
            optionsTitle: 'Choisissez un soin signature ou une consultation :',
            options: [
              {
                id: 'hydrafacial',
                label: 'HydraFacial Signature + Photothérapie LED',
                durationOrSpec: '60 min • Acompte déductible',
                estimateLabel: '1 600 MAD',
              },
              {
                id: 'laser',
                label: 'Consultation Laser & Diagnostic Cutané',
                durationOrSpec: '30 min • Analyse personnalisée',
                estimateLabel: '400 MAD (déduits)',
              },
              {
                id: 'injectables',
                label: 'Bilan Esthétique & Médecine Douce',
                durationOrSpec: '45 min • Praticien Senior',
                estimateLabel: 'Plan Sur Mesure',
              },
            ],
            secondaryFieldLabel: 'Canal de Rappel Préféré',
            secondaryFieldPlaceholder: 'Choisir le canal',
            secondaryOptions: ['WhatsApp', 'SMS', 'Email + WhatsApp'],
            slotTitle: 'Sélectionnez votre horaire :',
            slots: ['Demain • 10:00', 'Demain • 15:30', 'Vendredi • 12:00', 'Samedi • 11:30'],
            nameLabel: 'Nom Complet',
            namePlaceholder: 'Nadia Benali',
            phoneLabel: 'Numéro Mobile / WhatsApp',
            phonePlaceholder: '+212 663 40 50 60',
            emailLabel: 'Adresse Email',
            emailPlaceholder: 'nadia@exemple.ma',
            nextButton: 'Continuer vers la Réservation →',
            backButton: '← Retour',
            submitButton: 'Réserver & Activer les Rappels',
            confirmationTitle: 'Consultation Réservée & Séquence Activée',
            confirmationSubtitle:
              'La réservation est confirmée et les rappels WhatsApp/SMS pré-visite sont armés pour éliminer les rendez-vous manqués.',
            automationLogs: [
              'Créneau bloqué avec envoi du questionnaire pré-visite',
              'Rappels automatisés H-24 et H-2 prêts sur WhatsApp / SMS',
              'Lien de reprogrammation automatique en cas d’imprévu',
            ],
            restartButton: 'Tester un Autre Scénario',
          },
        },
      ],
    },
    portfolio: {
      eyebrow: 'RÉALISATIONS CLIENTS RÉCENTES',
      title: 'Des Sites Web Conçus pour de Vraies Entreprises',
      subtitle:
        'Couvreurs d’urgence à Bruxelles, mobilité de luxe à Marrakech, studios créatifs ou spécialistes 3D — chaque plateforme est façonnée sur mesure autour de votre activité et de vos clients.',
      items: [
        {
          id: 'supreme-toiture',
          title: 'Supreme Toiture',
          url: 'https://supremetoiture.be/',
          image: 'assets/portfolio/supremetoiture.jpg',
          category: 'Bruxelles, Belgique • Toiture & Urgences 24/24',
          statusLabel: 'En Production',
          summary:
            'Site haute confiance pour un couvreur bruxellois intégrant appels d’urgence 24h/24, présentation de 8 prestations, galerie de chantiers et demande de devis gratuit après visite.',
          highlights: ['Appel Direct 24/24', 'Tunnel Devis Gratuit', '8 Pôles Métiers'],
          visitLabel: 'Visiter supremetoiture.be',
        },
        {
          id: 'kesh-majestic-mobility',
          title: 'Kesh Majestic Mobility',
          url: 'https://keshmajesticmobility.com/',
          image: 'assets/portfolio/keshmajesticmobility.jpg',
          category: 'Marrakech, Maroc • Chauffeur Privé & Transferts',
          statusLabel: 'En Production',
          summary:
            'Plateforme de mobilité haut de gamme dotée d’un moteur de réservation 4 modes (Aéroport, Excursion, Interurbain, À l’heure), conversion EUR/USD/GBP, 4 langues et dispatching WhatsApp.',
          highlights: ['Réservation en Direct', '4 Langues • 3 Devises', 'Intégration WhatsApp'],
          visitLabel: 'Visiter keshmajesticmobility.com',
        },
        {
          id: 'taha-el-maanaoui',
          title: 'Taha El Maanaoui',
          url: 'https://portfolio-taha-editor.vercel.app/',
          image: 'assets/portfolio/taha-editor.jpg',
          category: 'International • Monteur Vidéo Senior & Artiste 3D',
          statusLabel: 'Finition en Cours',
          isInProgress: true,
          summary:
            'Portfolio dark-mode cinématographique pensé pour convertir agences et créateurs : carrousel interactif de 6 projets, catalogue de 13 services et bascule bilingue EN / FR.',
          highlights: ['Carrousel Projets', 'Bascule EN / FR', 'Parcours Brief Projet'],
          visitLabel: 'Voir l’Aperçu Live',
        },
        {
          id: 'north-creative-agency',
          title: 'North Creative Agency',
          url: 'https://north-creative-agency.vercel.app/',
          image: 'assets/portfolio/north-creative.jpg',
          category: 'Studio Créatif • 3D, CGI & Production Digitale',
          statusLabel: 'Finition en Cours',
          isInProgress: true,
          summary:
            'Site de studio éditorial centré sur un visuel 3D interactif, présentant 7 disciplines créatives, un carrousel de réalisations, l’équipe et une prise de brief directe.',
          highlights: ['Visuel Hero 3D', '7 Disciplines', 'Bascule EN / FR'],
          visitLabel: 'Voir l’Aperçu Live',
        },
      ],
    },
    parentCompany: {
      eyebrow: 'INFRASTRUCTURE D’INGÉNIERIE',
      title: 'Conçu sous ABARRI Technology',
      description:
        "ABARRI WEB TECH opère comme la branche dédiée au web haute conversion et à l'automatisation PME d'ABARRI Technology (abarri.tech), une société d'ingénierie logicielle développant plateformes cloud, applications IA et produits SaaS B2B.",
      proofCards: [
        {
          tag: 'SaaS',
          title: 'EmailWand',
          description:
            'API et plateforme SaaS de vérification et délivrabilité email développée par ABARRI Tech.',
          url: 'https://abarri.tech/realisations/emailwand',
        },
        {
          tag: 'Plateforme IA',
          title: 'Drawnaq',
          description:
            'Plateforme de création et génération visuelle propulsée par l’IA conçue par ABARRI Tech.',
          url: 'https://abarri.tech/en/realisations/drawnaq',
        },
        {
          tag: 'Déploiements Entreprise & B2B',
          title: 'Calimeter & Projets Internationaux',
          description:
            'Plateformes web sur mesure livrées pour des organismes de contrôle réglementé (Calimeter) et des directeurs artistiques internationaux.',
          url: 'https://abarri.tech/realisations',
        },
      ],
      ctaLink: 'Visiter la Maison Mère (abarri.tech) →',
    },
    process: {
      eyebrow: 'CALENDRIER D’EXÉCUTION',
      title: 'Le Processus Sprint (7 Jours Minimum)',
      subtitle:
        'Un sprint d’ingénierie rigoureux à partir de 7 jours minimum qui remplace les délais d’agence de plusieurs mois par un calendrier clair et prévisible.',
      steps: [
        {
          stepLabel: 'Étape 01',
          dayLabel: 'Jour 1',
          title: 'Prototype Live Sur Mesure',
          description:
            'Nous construisons un aperçu fonctionnel adapté à votre marque et à votre secteur avant même votre engagement en production complète.',
          deliverableTag: 'URL de Prévisualisation Live',
        },
        {
          stepLabel: 'Étape 02',
          dayLabel: 'Jours 2–5+',
          title: 'Ingénierie & Automatisation Complète',
          description:
            'Développement complet sous Angular & Firebase, connecté à votre agenda de réservation, alertes SMS/WhatsApp et CRM.',
          deliverableTag: 'Angular + Make.com + CRM',
        },
        {
          stepLabel: 'Étape 03',
          dayLabel: 'Jour 7+',
          title: 'Lancement, SEO & Transfert Total',
          description:
            'Déployé sur un hébergement cloud mondial rapide avec SEO technique, sécurité SSL, analytics et propriété transférée à 100 %.',
          deliverableTag: '100 % Code Source & DNS',
        },
      ],
    },
    pricing: {
      eyebrow: 'INVESTISSEMENT FORFAITAIRE TRANSPARENT',
      title: 'Un Tarif Unique. Zéro Abonnement d’Agence.',
      subtitle:
        'Tout le nécessaire pour remplacer un site statique par un moteur de prise de rendez-vous et de capture de leads actif 24/7.',
      availabilityText: '2 créneaux ouverts cette semaine',
      paymentNote:
        '30 % d’acompte au démarrage du projet, 70 % à la livraison • Facturation internationale sécurisée via un lien de paiement vérifié Payoneer (USD / GBP / EUR).',
      tiers: [
        {
          id: 'simple',
          name: 'Essentiel',
          price: '$1,199 HT',
          priceSubtitle: 'Paiement unique • 30 % d’acompte • Zéro abonnement mensuel',
          summary: '4–5 pages, architecture épurée orientée conversion et capture automatisée.',
          checklist: [
            'Site web mobile-first sur mesure (jusqu’à 5 pages clés / architecture de conversion)',
            'Module de prise de rendez-vous 24/7 ou tunnel de devis instantané intégré',
            'Notifications automatisées email + SMS / WhatsApp & synchronisation CRM',
            'SEO technique on-page, optimisation vitesse & certificat SSL',
            '14 jours de support technique post-lancement & propriété totale du code',
            'Zéro frais récurrents d’agence',
          ],
          cta: 'Réserver Votre Créneau',
        },
        {
          id: 'standard',
          name: 'Standard',
          badge: 'RECOMMANDÉ',
          recommended: true,
          price: '$1,499 HT',
          priceSubtitle: 'Paiement unique • 30 % d’acompte • Zéro abonnement mensuel',
          summary: '6–7 pages, design sur mesure détaillé et automatisation CRM multicanale.',
          checklist: [
            '6–7 pages mobile-first sur mesure orientées conversion',
            'Calculateur de devis multi-étapes + prise de rendez-vous 24/7',
            'Workflows Make.com + CRM + alertes SMS / WhatsApp complets',
            '2 cycles de révisions & mise en forme structurée du contenu',
            'SEO technique, données structurées, vitesse optimisée & SSL',
            '30 jours de support, propriété totale du code & zéro abonnement',
          ],
          cta: 'Réserver Votre Créneau',
        },
        {
          id: 'complex',
          name: 'Complexe',
          badge: '3D & WEB APP',
          price: '$1,999 HT',
          priceSubtitle: 'Tarif unique selon portée • 30 % d’acompte • Zéro abonnement mensuel',
          summary: '7+ pages ou application web complète avec 3D interactive et intégrations avancées.',
          checklist: [
            '7+ pages sur mesure ou architecture d’application web complète',
            'Expériences & visuels 3D interactifs (Three.js / WebGL)',
            'Intégrations API sur mesure, portails clients & pipelines CRM avancés',
            'Animations fluides sur mesure & micro-interactions UI premium',
            'Multilingue (EN / FR / AR) + tarification régionale dynamique',
            'Support prioritaire, propriété totale du code & zéro abonnement',
          ],
          cta: 'Démarrer Votre Projet',
        },
      ],
    },
    booking: {
      eyebrow: 'RÉSERVATION DIRECTE & BRIEF PROJET',
      headline: 'Prêt à Transformer Plus de Visiteurs en Rendez-Vous Confirmés ?',
      subcopy:
        'Partagez l’URL de votre site actuel ou choisissez directement un créneau de 15 minutes. Nous analyserons vos fuites de conversion et planifierons votre prototype dès le Jour 1.',
      emailsLabel: 'Email Direct',
      locationLabel: 'Bureaux d’Ingénierie',
      locationValue:
        'Tanger & Rabat, Maroc (accompagnement à distance Maroc, Europe, US, UK & Canada sur fuseaux GMT/EST).',
      form: {
        packageLabel: 'Option Sélectionnée',
        nameLabel: 'Votre Nom',
        namePlaceholder: 'Youssef Berrada',
        emailLabel: 'Adresse Email',
        emailPlaceholder: 'youssef@entreprise.ma',
        phoneLabel: 'Numéro de Téléphone',
        phoneCodeLabel: 'Indicatif téléphonique',
        phonePlaceholder: '6 12 34 56 78',
        websiteLabel: 'URL du Site Actuel (Optionnel)',
        websitePlaceholder: 'https://votreentreprise.ma',
        goalLabel: 'Objectif Principal (Optionnel)',
        goalPlaceholder: 'Choisir un objectif ou laisser vide',
        goalOptions: [
          'Créer un Nouveau Site Haute Conversion',
          'Refonte / Modernisation d’un Site Existant',
          'Système de Réservation & Capture Automatisée',
          'Application Web Sur Mesure / Expérience 3D',
          'Demande Générale / Autre',
        ],
        notesLabel: 'Détails du Projet',
        notesPlaceholder: 'Décrivez brièvement votre activité, vos objectifs ou vos besoins 3D / automatisation...',
        callSlotToggleLabel: 'Réserver un Appel Découverte de 15 Min (Optionnel)',
        callSlotSkipLabel: 'Pas d’appel nécessaire — contactez-moi par email/WhatsApp',
        submitButton: 'Envoyer la Demande & Confirmer',
        submittingButton: 'Enregistrement...',
        validationError: 'Veuillez renseigner votre nom, email, numéro de téléphone et les détails du projet.',
        successTitle: 'Demande Enregistrée — Réponse Rapide',
        successMessage:
          'Merci ! Vos informations ont été enregistrées et transmises à abarri.ilyas@gmail.com. Nous vous répondrons sous 1 jour ouvré.',
        resetButton: 'Envoyer une Autre Demande',
      },
      scheduler: {
        badge: 'AGENDA LIVE • CONFIRMATION INSTANTANÉE',
        title: 'Appel Découverte & Démo Prototype (15 Min)',
        duration: '15 min • Google Meet / Zoom',
        timezone: 'Fuseaux GMT / CET / EST',
        selectDayLabel: 'Choisir un jour',
        days: getUpcomingBusinessDays('fr'),
        selectTimeLabel: 'Créneaux disponibles (GMT+1)',
        times: ['10:00', '11:30', '14:30', '16:00', '17:30'],
        nameLabel: 'Votre Nom',
        namePlaceholder: 'Youssef Berrada',
        emailLabel: 'Votre Email (invitation agenda)',
        emailPlaceholder: 'youssef@entreprise.ma',
        bookedTag: 'Réservé',
        confirmSlotButton: 'Réserver ce Créneau de 15 Min',
        confirmingButton: 'Réservation...',
        validationError: 'Veuillez saisir votre nom et votre email pour confirmer le créneau.',
        slotConfirmedTitle: 'Appel Découverte Réservé',
        slotConfirmedSubtitle:
          'Votre créneau est enregistré et abarri.ilyas@gmail.com a reçu votre demande pour :',
        changeSlotButton: 'Choisir un Autre Créneau',
      },
    },
    footer: {
      divisionText: "Une division d'ABARRI Technology (abarri.tech)",
      copyright: '© 2026 ABARRI WEB TECH. Tous droits réservés.',
      links: {
        parentCompany: 'Maison Mère (abarri.tech)',
        work: 'Réalisations',
        liveDemos: 'Démos Live',
        pricing: 'Tarif',
        contact: 'Contact',
      },
      legalLinks: {
        privacy: 'Politique de Confidentialité',
        terms: 'Conditions d’Utilisation',
        refund: 'Politique de Remboursement',
      },
    },
    legal: {
      privacy: {
        eyebrow: 'MENTIONS LÉGALES • CONFIDENTIALITÉ',
        title: 'Politique de Confidentialité',
        metaTitle: 'Politique de Confidentialité — ABARRI WEB TECH',
        metaDescription:
          'Comment ABARRI WEB TECH collecte, utilise et protège vos données de demande de projet et de rendez-vous.',
        lastUpdatedLabel: 'Date d’effet : 10 décembre 2026',
        summary:
          'ABARRI WEB TECH (division d’ABARRI Technology, abarri.tech) respecte votre vie privée. Cette politique détaille les données collectées lors de votre navigation ou de l’envoi d’un brief projet, leur stockage et vos droits.',
        sections: [
          {
            heading: '1. Données que vous fournissez directement',
            paragraphs: [
              'Lorsque vous soumettez un brief projet ou réservez un appel découverte de 15 minutes via notre formulaire, nous collectons uniquement les informations nécessaires pour analyser votre demande et vous répondre :',
            ],
            bullets: [
              'Votre nom et votre canal de contact préféré (adresse email ou numéro WhatsApp)',
              'L’option tarifaire sélectionnée (Essentiel, Standard ou Complexe) et l’objectif éventuel',
              'L’URL facultative de votre site existant ainsi que les détails obligatoires décrivant votre projet',
              'Le jour et le créneau horaire éventuels choisis dans le planificateur d’appel',
            ],
          },
          {
            heading: '2. Données techniques, devise régionale & préférences',
            paragraphs: [
              'Pour adapter automatiquement la devise affichée et conserver vos préférences d’interface, le site effectue des vérifications minimales côté navigateur :',
            ],
            bullets: [
              'Détection régionale automatique via ipapi.co (avec repli sur le fuseau horaire) uniquement pour afficher les tarifs en USD ($) à l’international ou en Dirhams (DH) pour les visiteurs au Maroc.',
              'Stockage local (localStorage) pour mémoriser votre thème visuel (sombre ou clair), votre langue (EN ou FR) et votre choix manuel de devise.',
              'Nous ne vendons, louons ni ne partageons vos données à des fins publicitaires et n’utilisons aucun traceur publicitaire tiers.',
            ],
          },
          {
            heading: '3. Hébergement & Traitement des données',
            paragraphs: [
              'Les briefs et demandes de rendez-vous soumis sont enregistrés dans Google Firebase (Cloud Firestore) et transmis par notification email via Web3Forms vers notre adresse de contact ingénierie (abarri.ilyas@gmail.com) exclusivement pour le suivi commercial et la réalisation de votre projet.',
              'Nous conservons ces données uniquement pendant la durée nécessaire au traitement de votre demande, à la livraison du projet et au respect des obligations comptables.',
            ],
          },
          {
            heading: '4. Vos droits & Contact',
            paragraphs: [
              'Vous pouvez demander à tout moment l’accès, la rectification ou la suppression définitive de vos données de contact ou de réservation en écrivant à abarri.ilyas@gmail.com.',
            ],
          },
        ],
        contactPrompt: 'Une question sur vos données ou une demande de suppression ?',
        contactButton: 'Réserver ou Envoyer un Message',
        backHomeLabel: '← Retour à l’Accueil',
      },
      terms: {
        eyebrow: 'MENTIONS LÉGALES • CONDITIONS',
        title: 'Conditions d’Utilisation',
        metaTitle: 'Conditions d’Utilisation — ABARRI WEB TECH',
        metaDescription:
          'Périmètre des prestations, acompte de 30 %, délais à partir de 7 jours et cession de propriété totale du code chez ABARRI WEB TECH.',
        lastUpdatedLabel: 'Date d’effet : 10 décembre 2026',
        summary:
          'Les présentes Conditions d’Utilisation encadrent les prestations de création web, d’expériences 3D interactives et d’automatisation de leads réalisées par ABARRI WEB TECH, division d’ABARRI Technology (abarri.tech), basée à Tanger et Rabat, Maroc.',
        sections: [
          {
            heading: '1. Périmètre des services & Délais de livraison',
            paragraphs: [
              'Nous concevons et développons des sites web haute conversion sur mesure, des modules de réservation et calculateurs de devis, des intégrations CRM/WhatsApp/SMS ainsi que des expériences web 3D interactives.',
              'Les délais de réalisation démarrent à partir de 7 jours minimum après confirmation du brief et réception des éléments de démarrage. Les projets complexes (multi-intégrations ou 3D sur mesure) suivent le calendrier validé lors du cadrage.',
            ],
          },
          {
            heading: '2. Tarification, Acompte de 30 % & Facturation',
            paragraphs: [
              'Nos formules reposent sur un tarif forfaitaire transparent, sans abonnement d’agence récurrent sauf contrat de maintenance distinct :',
            ],
            bullets: [
              'Acompte de 30 % : versé à la validation du projet pour réserver votre créneau d’ingénierie et lancer la production complète.',
              'Solde de 70 % : réglé à la fin du sprint après validation de la version de préproduction et avant la mise en ligne finale et la cession complète.',
              'Les paiements internationaux s’effectuent via un lien vérifié Payoneer (USD / GBP / EUR) ; au Maroc, le règlement en Dirhams (DH) s’effectue selon les modalités convenues sur facture.',
            ],
          },
          {
            heading: '3. Collaboration & Responsabilités du Client',
            paragraphs: [
              'Afin de tenir nos délais à partir de 7 jours, le client s’engage à fournir dans les temps convenus les éléments nécessaires (logo, textes ou orientations de contenu, accès DNS/hébergement ou comptes tiers) et à regrouper ses retours lors des cycles de révision prévus.',
            ],
          },
          {
            heading: '4. Propriété Intellectuelle & Cession à 100 %',
            paragraphs: [
              'Dès réception du paiement intégral (solde de 70 % compris), la propriété complète du code source spécifique, du dépôt et du déploiement cloud configuré pour le projet est transférée à 100 % au client.',
              'Les bibliothèques open-source utilisées (telles qu’Angular, les SDK Firebase ou Three.js) restent soumises à leurs licences respectives. Sauf accord de confidentialité (NDA) contraire, ABARRI WEB TECH peut présenter les réalisations publiées dans son portfolio.',
            ],
          },
          {
            heading: '5. Services Tiers & Limitation de Responsabilité',
            paragraphs: [
              'Les services tiers intégrés (hébergeurs, bureaux d’enregistrement de domaines, passerelles SMS/WhatsApp, CRM ou prestataires de paiement) restent régis par leurs propres conditions et tarifs. Dans la limite autorisée par la loi, la responsabilité globale d’ABARRI WEB TECH au titre d’un projet ne saurait excéder le montant total effectivement perçu pour ce projet.',
            ],
          },
        ],
        contactPrompt: 'Besoin de précisions sur le périmètre, la facturation ou un NDA ?',
        contactButton: 'Échanger sur Votre Projet',
        backHomeLabel: '← Retour à l’Accueil',
      },
      refund: {
        eyebrow: 'MENTIONS LÉGALES • REMBOURSEMENTS',
        title: 'Politique de Remboursement',
        metaTitle: 'Politique de Remboursement — ABARRI WEB TECH',
        metaDescription:
          'Règles transparentes concernant le prototype Jour 1, l’acompte de 30 % et le solde final de 70 % chez ABARRI WEB TECH.',
        lastUpdatedLabel: 'Date d’effet : 10 décembre 2026',
        summary:
          'Chaque projet suit un cadrage clair dès le Jour 1 et un paiement en deux temps (30 % d’acompte au démarrage / 70 % à la livraison) afin de garantir une visibilité totale aux deux parties.',
        sections: [
          {
            heading: '1. Alignement & Prototype Jour 1 avant engagement complet',
            paragraphs: [
              'Avant de lancer le développement complet, nous validons ensemble l’orientation visuelle et fonctionnelle dès la phase de découverte et le prototype personnalisé du Jour 1, sans jamais vous enfermer dans un forfait mensuel imposé.',
            ],
          },
          {
            heading: '2. Conditions relatives à l’acompte de 30 %',
            paragraphs: [
              'Une fois votre créneau confirmé et l’acompte de 30 % réglé, notre équipe d’ingénierie mobilise immédiatement sa capacité de production et démarre l’architecture, le développement UI et la mise en place des automatisations.',
              'En raison de la mobilisation immédiate des ressources d’ingénierie et du blocage du créneau de sprint, l’acompte de 30 % n’est plus remboursable dès le démarrage effectif des travaux de production.',
            ],
          },
          {
            heading: '3. Annulation avant la livraison finale (Solde de 70 %)',
            paragraphs: [
              'Si vos priorités évoluent en cours de sprint et que vous décidez de suspendre ou d’annuler le projet avant la validation finale :',
            ],
            bullets: [
              'Le solde restant de 70 % n’est pas facturé tant que vous ne demandez pas la finalisation et la mise en production.',
              'La remise complète du code source et le transfert en production demeurent subordonnés au règlement intégral du projet.',
            ],
          },
          {
            heading: '4. Garantie en cas de non-livraison',
            paragraphs: [
              'Si ABARRI WEB TECH se trouvait dans l’impossibilité de livrer le prototype ou le périmètre convenu et n’y remédiait pas dans un délai de 5 jours ouvrés suivant une notification écrite adressée à abarri.ilyas@gmail.com, les sommes avancées pour la prestation non fournie seront intégralement remboursées via le moyen de paiement initial (Payoneer ou virement).',
            ],
          },
          {
            heading: '5. Demande de réexamen de facturation',
            paragraphs: [
              'Pour toute question liée à un paiement ou à une demande de remboursement, contactez-nous directement à abarri.ilyas@gmail.com en précisant le nom de votre projet et la référence Payoneer/facture. Une réponse écrite vous est apportée sous 2 jours ouvrés.',
            ],
          },
        ],
        contactPrompt: 'Une question sur un règlement, un palier ou une facture ?',
        contactButton: 'Contacter Notre Équipe',
        backHomeLabel: '← Retour à l’Accueil',
      },
    },
  },
};
