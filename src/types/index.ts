// Core data types derived from Google Sheet schema

export interface ItinerarySegment {
  id: string;
  date: string; // YYYY-MM-DD format
  time: string;
  country: string;
  city: string;
  type: string;
  hotel: string;
  activity: string;
  location: string;
  weather: string;
  notes: string;
  tips: string;
  photoTips: string;
  source: string;
}

export interface DayData {
  date: string;
  dayNumber: number;
  segments: ItinerarySegment[];
  regionChips: RegionChip[];
  cities: string[];
}

export type RegionChip = 'Cambodia' | 'Laos' | 'Indonesia';

export interface TripConfig {
  name: string;
  startDate: string;
  endDate: string;
  sheetId: string;
  sheetName: string;
}

// Column mapping from Google Sheet
export interface SheetColumnMapping {
  id: string;
  date: string;
  time: string;
  country: string;
  city: string;
  type: string;
  hotel: string;
  activity: string;
  location: string;
  weather: string;
  notes: string;
  tips: string;
  photoTips: string;
  source: string;
}

// Travel type detection keywords
export const TRAVEL_TYPE_KEYWORDS = [
  'flight',
  'hotel',
  'check-in',
  'check-out',
  'checkin',
  'checkout',
  'transfer',
  'airport',
  'car',
  'boat',
] as const;

// Region mapping
export const REGION_COUNTRIES: Record<string, RegionChip> = {
  'Cambodia': 'Cambodia',
  'Laos': 'Laos',
  'Indonesia': 'Indonesia',
};
