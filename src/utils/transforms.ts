import type { ItinerarySegment, DayData, RegionChip } from '../types';
import { TRAVEL_TYPE_KEYWORDS, REGION_COUNTRIES } from '../types';
import { columnMapping, tripConfig } from '../data/config';

/**
 * Parse raw Google Sheets data into typed segments
 */
export const parseSheetData = (rawData: string[][]): ItinerarySegment[] => {
  if (!rawData || rawData.length < 2) return [];

  const headers = rawData[0];
  const rows = rawData.slice(1);

  // Create header index map
  const headerIndex: Record<string, number> = {};
  headers.forEach((header, index) => {
    headerIndex[header] = index;
  });

  return rows
    .filter(row => row.length > 0 && row[headerIndex[columnMapping.id]])
    .map(row => ({
      id: row[headerIndex[columnMapping.id]] || '',
      date: normalizeDate(row[headerIndex[columnMapping.date]] || ''),
      time: row[headerIndex[columnMapping.time]] || '',
      country: row[headerIndex[columnMapping.country]] || '',
      city: row[headerIndex[columnMapping.city]] || '',
      type: row[headerIndex[columnMapping.type]] || '',
      hotel: row[headerIndex[columnMapping.hotel]] || '',
      activity: row[headerIndex[columnMapping.activity]] || '',
      location: row[headerIndex[columnMapping.location]] || '',
      weather: row[headerIndex[columnMapping.weather]] || '',
      notes: row[headerIndex[columnMapping.notes]] || '',
      tips: row[headerIndex[columnMapping.tips]] || '',
      photoTips: row[headerIndex[columnMapping.photoTips]] || '',
      source: row[headerIndex[columnMapping.source]] || '',
    }));
};

/**
 * Normalize date string to YYYY-MM-DD format
 */
export const normalizeDate = (dateStr: string): string => {
  if (!dateStr) return '';

  // If already in YYYY-MM-DD format
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return dateStr;
  }

  // Try parsing various formats
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  return date.toISOString().split('T')[0];
};

/**
 * Check if a type indicates travel/logistics
 */
export const isTravelType = (type: string): boolean => {
  if (!type) return false;
  const lowerType = type.toLowerCase();
  return TRAVEL_TYPE_KEYWORDS.some(keyword => lowerType.includes(keyword));
};

/**
 * Get region chip from country
 */
export const getRegionChip = (country: string): RegionChip | null => {
  if (!country) return null;
  return REGION_COUNTRIES[country] || null;
};

/**
 * Group segments by date into DayData
 */
export const groupByDay = (segments: ItinerarySegment[]): DayData[] => {
  const dayMap = new Map<string, ItinerarySegment[]>();

  // Group segments by date
  segments.forEach(segment => {
    if (!segment.date) return;
    const existing = dayMap.get(segment.date) || [];
    existing.push(segment);
    dayMap.set(segment.date, existing);
  });

  // Convert to DayData array
  const days: DayData[] = [];
  const startDate = new Date(tripConfig.startDate);

  dayMap.forEach((daySegments, date) => {
    const currentDate = new Date(date);
    const dayNumber = Math.ceil(
      (currentDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
    ) + 1;

    // Collect unique region chips for the day
    const regionChipsSet = new Set<RegionChip>();
    const citiesSet = new Set<string>();

    daySegments.forEach(segment => {
      const chip = getRegionChip(segment.country);
      if (chip) regionChipsSet.add(chip);
      if (segment.city) citiesSet.add(segment.city);
    });

    // Sort segments by time
    const sortedSegments = [...daySegments].sort((a, b) => {
      if (!a.time) return 1;
      if (!b.time) return -1;
      return a.time.localeCompare(b.time);
    });

    days.push({
      date,
      dayNumber,
      segments: sortedSegments,
      regionChips: Array.from(regionChipsSet),
      cities: Array.from(citiesSet),
    });
  });

  // Sort by date
  return days.sort((a, b) => a.date.localeCompare(b.date));
};

/**
 * Format date for display
 */
export const formatDate = (dateStr: string, format: 'short' | 'long' | 'weekday' = 'short'): string => {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  switch (format) {
    case 'long':
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    case 'weekday':
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    case 'short':
    default:
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
  }
};

/**
 * Format time for display (12h format)
 */
export const formatTime = (timeStr: string): string => {
  if (!timeStr) return '';

  // If already has AM/PM, return as-is
  if (/[ap]m/i.test(timeStr)) return timeStr;

  // Try parsing HH:MM format
  const match = timeStr.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return timeStr;

  const hours = parseInt(match[1], 10);
  const minutes = match[2];
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;

  return `${displayHours}:${minutes} ${period}`;
};

/**
 * Get current trip day based on today's date
 * Returns null - actual data comes from useItinerary hook
 */
export const getCurrentTripDay = (): DayData | null => {
  return null; // Will be populated from actual data
};

/**
 * Check if a date is within the trip range
 */
export const isWithinTrip = (dateStr: string): boolean => {
  const date = new Date(dateStr);
  const start = new Date(tripConfig.startDate);
  const end = new Date(tripConfig.endDate);
  return date >= start && date <= end;
};
