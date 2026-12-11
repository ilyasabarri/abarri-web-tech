export type Locale = 'en' | 'fr';

export type DemoIndustryId = 'dental' | 'roofing' | 'medspa';

export type LegalDocId = 'privacy' | 'terms' | 'refund';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lastUpdatedLabel: string;
  summary: string;
  sections: LegalSection[];
  contactPrompt: string;
  contactButton: string;
  backHomeLabel: string;
}

export interface SchedulerDay {
  label: string;
  date: string;
  isoDate: string;
}

export interface DemoOption {
  id: string;
  label: string;
  durationOrSpec: string;
  estimateLabel: string;
}

export interface DemoCard {
  id: DemoIndustryId;
  badge: string;
  title: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  metricTag: string;
  simulator: {
    modalEyebrow: string;
    modalTitle: string;
    step1Label: string;
    step2Label: string;
    step3Label: string;
    optionsTitle: string;
    options: DemoOption[];
    secondaryFieldLabel: string;
    secondaryFieldPlaceholder: string;
    secondaryOptions?: string[];
    slotTitle: string;
    slots: string[];
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    nextButton: string;
    backButton: string;
    submitButton: string;
    confirmationTitle: string;
    confirmationSubtitle: string;
    automationLogs: string[];
    restartButton: string;
  };
}

export interface PortfolioItem {
  id: string;
  title: string;
  url: string;
  image: string;
  category: string;
  statusLabel: string;
  isInProgress?: boolean;
  summary: string;
  highlights: string[];
  visitLabel: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    divisionBadge: string;
    links: {
      liveSystems: string;
      work: string;
      process: string;
      pricing: string;
      parentCompany: string;
    };
    cta: string;
    toggleLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trustStrip: {
      title: string;
      detail: string;
    }[];
  };
  comparison: {
    eyebrow: string;
    title: string;
    subtitle: string;
    problemCard: {
      badge: string;
      title: string;
      items: string[];
    };
    solutionCard: {
      badge: string;
      title: string;
      items: string[];
    };
  };
  demos: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: DemoCard[];
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: PortfolioItem[];
  };
  parentCompany: {
    eyebrow: string;
    title: string;
    description: string;
    proofCards: {
      tag: string;
      title: string;
      description: string;
      url?: string;
    }[];
    ctaLink: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      stepLabel: string;
      dayLabel: string;
      title: string;
      description: string;
      deliverableTag: string;
    }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    availabilityText: string;
    paymentNote: string;
    tiers: {
      id: 'simple' | 'standard' | 'complex';
      name: string;
      badge?: string;
      recommended?: boolean;
      price: string;
      priceSubtitle: string;
      summary: string;
      checklist: string[];
      cta: string;
    }[];
  };
  booking: {
    eyebrow: string;
    headline: string;
    subcopy: string;
    emailsLabel: string;
    locationLabel: string;
    locationValue: string;
    form: {
      packageLabel: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phoneCodeLabel: string;
      phonePlaceholder: string;
      websiteLabel: string;
      websitePlaceholder: string;
      goalLabel: string;
      goalPlaceholder: string;
      goalOptions: string[];
      notesLabel: string;
      notesPlaceholder: string;
      callSlotToggleLabel: string;
      callSlotSkipLabel: string;
      submitButton: string;
      submittingButton: string;
      validationError: string;
      successTitle: string;
      successMessage: string;
      resetButton: string;
    };
    scheduler: {
      badge: string;
      title: string;
      duration: string;
      timezone: string;
      selectDayLabel: string;
      days: SchedulerDay[];
      selectTimeLabel: string;
      times: string[];
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      bookedTag: string;
      confirmSlotButton: string;
      confirmingButton: string;
      validationError: string;
      slotConfirmedTitle: string;
      slotConfirmedSubtitle: string;
      changeSlotButton: string;
    };
  };
  footer: {
    divisionText: string;
    copyright: string;
    links: {
      parentCompany: string;
      work: string;
      liveDemos: string;
      pricing: string;
      contact: string;
    };
    legalLinks: {
      privacy: string;
      terms: string;
      refund: string;
    };
  };
  legal: Record<LegalDocId, LegalDocument>;
}
