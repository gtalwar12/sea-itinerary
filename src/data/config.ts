import type { TripConfig, SheetColumnMapping } from '../types';

// Trip configuration
export const tripConfig: TripConfig = {
  name: 'South East Asia',
  startDate: '2025-12-14',
  endDate: '2026-01-01',
  // Google Sheet ID - extract from the sheet URL
  // URL format: https://docs.google.com/spreadsheets/d/SHEET_ID/edit
  sheetId: import.meta.env.VITE_GOOGLE_SHEET_ID || '',
  sheetName: 'Itinerary',
};

// Column mapping matches Google Sheet headers exactly
export const columnMapping: SheetColumnMapping = {
  id: 'ID',
  date: 'Date',
  time: 'Time',
  country: 'Country',
  city: 'City',
  type: 'Type',
  hotel: 'Hotel',
  activity: 'Activity',
  location: 'Location',
  weather: 'Weather',
  notes: 'Notes',
  tips: 'Tips',
  photoTips: 'Photo_Tips',
  source: 'Source',
};

// Google Sheets API key (read-only access)
export const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY || '';

// Build the Google Sheets API URL
export const getSheetApiUrl = (): string => {
  const { sheetId, sheetName } = tripConfig;
  return `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${sheetName}?key=${GOOGLE_API_KEY}`;
};

// Calculate trip duration in days
export const getTripDuration = (): number => {
  const start = new Date(tripConfig.startDate);
  const end = new Date(tripConfig.endDate);
  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
};

// Get all dates in the trip
export const getTripDates = (): string[] => {
  const dates: string[] = [];
  const start = new Date(tripConfig.startDate);
  const end = new Date(tripConfig.endDate);

  const current = new Date(start);
  while (current <= end) {
    dates.push(current.toISOString().split('T')[0]);
    current.setDate(current.getDate() + 1);
  }

  return dates;
};
