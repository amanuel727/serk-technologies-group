export interface VentureItem {
  slug: string;
  name: string;
  tagline: string;
  maturity: 'CONCEPT' | 'RESEARCH_PROTOTYPE' | 'INTERNAL_ALPHA' | 'PILOT_PRIVATE_BETA' | 'PRODUCTION_AVAILABLE' | 'OPERATING_VENTURE';
  summary: string;
  market: string;
  status: string;
}

export const venturesData: VentureItem[] = [
  {
    slug: 'visit-tigray',
    name: 'Visit Tigray',
    tagline: 'Authentic Heritage, Tourism & Cultural Exploration',
    maturity: 'OPERATING_VENTURE',
    summary:
      'Destination storytelling platform, vetted tour operator booking, and cultural preservation guide showcasing historical rock-hewn churches, mountain landscapes, and hospitality.',
    market: 'Tourism, Heritage & Global Destination Travel',
    status: 'Live digital platform curating certified itineraries and hospitality guides.',
  },
];
