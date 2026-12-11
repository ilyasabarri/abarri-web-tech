export interface DialCodePreset {
  dial: string;
  label: string;
}

const COUNTRY_TO_DIAL_CODE: Record<string, string> = {
  MA: '+212',
  US: '+1',
  CA: '+1',
  GB: '+44',
  UK: '+44',
  FR: '+33',
  BE: '+32',
  CH: '+41',
  DE: '+49',
  ES: '+34',
  IT: '+39',
  NL: '+31',
  PT: '+351',
  LU: '+352',
  IE: '+353',
  AT: '+43',
  SE: '+46',
  NO: '+47',
  DK: '+45',
  FI: '+358',
  PL: '+48',
  DZ: '+213',
  TN: '+216',
  EG: '+20',
  AE: '+971',
  SA: '+966',
  QA: '+974',
  KW: '+965',
  OM: '+968',
  BH: '+973',
  JO: '+962',
  LB: '+961',
  AU: '+61',
  NZ: '+64',
  JP: '+81',
  SG: '+65',
  IN: '+91',
  BR: '+55',
  MX: '+52',
  TR: '+90',
};

export const COMMON_DIAL_CODE_PRESETS: DialCodePreset[] = [
  { dial: '+212', label: 'Morocco (+212)' },
  { dial: '+1', label: 'US / Canada (+1)' },
  { dial: '+44', label: 'UK (+44)' },
  { dial: '+33', label: 'France (+33)' },
  { dial: '+32', label: 'Belgium (+32)' },
  { dial: '+41', label: 'Switzerland (+41)' },
  { dial: '+34', label: 'Spain (+34)' },
  { dial: '+49', label: 'Germany (+49)' },
  { dial: '+39', label: 'Italy (+39)' },
  { dial: '+31', label: 'Netherlands (+31)' },
  { dial: '+971', label: 'UAE (+971)' },
  { dial: '+966', label: 'Saudi Arabia (+966)' },
  { dial: '+61', label: 'Australia (+61)' },
];

export function getDialCodeForCountry(
  countryCode: string | null | undefined,
  regionFallback: 'intl' | 'ma' = 'intl'
): string {
  const code = (countryCode ?? '').trim().toUpperCase();
  if (code && COUNTRY_TO_DIAL_CODE[code]) {
    return COUNTRY_TO_DIAL_CODE[code];
  }
  return regionFallback === 'ma' ? '+212' : '+1';
}
