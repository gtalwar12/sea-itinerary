import { useState, useEffect } from 'react';
import type { ItinerarySegment, DayData } from '../types';
import { getSheetApiUrl } from '../data/config';
import { parseSheetData, groupByDay } from '../utils/transforms';
import { sampleData } from '../data/sampleData';

interface UseItineraryResult {
  segments: ItinerarySegment[];
  days: DayData[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useItinerary = (): UseItineraryResult => {
  const [segments, setSegments] = useState<ItinerarySegment[]>([]);
  const [days, setDays] = useState<DayData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const apiUrl = getSheetApiUrl();

      // Check if API key and sheet ID are configured
      if (!apiUrl || apiUrl.includes('undefined') || !apiUrl.includes('key=')) {
        // Use sample data if not configured
        console.log('Using sample data (Google Sheets not configured)');
        const parsedSegments = parseSheetData(sampleData);
        setSegments(parsedSegments);
        setDays(groupByDay(parsedSegments));
        setLoading(false);
        return;
      }

      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();

      if (!data.values) {
        throw new Error('No data found in sheet');
      }

      const parsedSegments = parseSheetData(data.values);
      setSegments(parsedSegments);
      setDays(groupByDay(parsedSegments));
    } catch (err) {
      console.error('Error fetching itinerary:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');

      // Fallback to sample data on error
      console.log('Falling back to sample data');
      const parsedSegments = parseSheetData(sampleData);
      setSegments(parsedSegments);
      setDays(groupByDay(parsedSegments));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    segments,
    days,
    loading,
    error,
    refetch: fetchData,
  };
};

/**
 * Hook to get a specific day's data
 */
export const useDay = (date: string): { day: DayData | null; loading: boolean; error: string | null } => {
  const { days, loading, error } = useItinerary();

  const day = days.find(d => d.date === date) || null;

  return { day, loading, error };
};

/**
 * Hook to get today's day data
 */
export const useToday = (): { day: DayData | null; loading: boolean } => {
  const { days, loading } = useItinerary();
  const today = new Date().toISOString().split('T')[0];
  const day = days.find(d => d.date === today) || null;

  return { day, loading };
};
