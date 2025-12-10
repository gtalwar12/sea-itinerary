import { useItinerary } from '../hooks/useItinerary';
import { tripConfig, getTripDuration } from '../data/config';
import { formatDate } from '../utils/transforms';
import { ChipGroup } from '../components/Chip';
import type { RegionChip } from '../types';
import {
  Calendar,
  MapPin,
  Globe2,
  Building2,
  Loader2
} from 'lucide-react';

export const Info: React.FC = () => {
  const { days, segments, loading } = useItinerary();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-quiet-400 animate-spin mx-auto mb-3" />
          <p className="text-quiet-500">Loading...</p>
        </div>
      </div>
    );
  }

  // Calculate stats
  const totalDays = getTripDuration();
  const countries = Array.from(new Set(segments.map(s => s.country).filter(Boolean)));
  const cities = Array.from(new Set(segments.map(s => s.city).filter(Boolean)));
  const hotels = Array.from(new Set(segments.map(s => s.hotel).filter(Boolean)));

  // Group cities by country
  const citiesByCountry: Record<string, string[]> = {};
  segments.forEach(s => {
    if (s.country && s.city) {
      if (!citiesByCountry[s.country]) {
        citiesByCountry[s.country] = [];
      }
      if (!citiesByCountry[s.country].includes(s.city)) {
        citiesByCountry[s.country].push(s.city);
      }
    }
  });

  // Get date range for each country
  const countryDates: Record<string, { start: string; end: string; days: number }> = {};
  countries.forEach(country => {
    const countryDays = days.filter(d =>
      d.segments.some(s => s.country === country)
    );
    if (countryDays.length > 0) {
      countryDates[country] = {
        start: countryDays[0].date,
        end: countryDays[countryDays.length - 1].date,
        days: countryDays.length,
      };
    }
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <header>
        <h1 className="text-2xl font-light text-quiet-800 mb-1">
          Trip Information
        </h1>
        <p className="text-quiet-500">{tripConfig.name}</p>
      </header>

      {/* Overview Card */}
      <section className="bg-white rounded-xl border border-linen-200 p-6">
        <h2 className="text-sm font-medium text-quiet-500 uppercase tracking-wide mb-4">
          Overview
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <Calendar size={20} className="text-quiet-400 mt-0.5" />
            <div>
              <p className="font-medium text-quiet-800">{totalDays} Days</p>
              <p className="text-sm text-quiet-500">
                {formatDate(tripConfig.startDate, 'short')} – {formatDate(tripConfig.endDate, 'short')}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Globe2 size={20} className="text-quiet-400 mt-0.5" />
            <div>
              <p className="font-medium text-quiet-800">{countries.length} Countries</p>
              <p className="text-sm text-quiet-500">{countries.join(', ')}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={20} className="text-quiet-400 mt-0.5" />
            <div>
              <p className="font-medium text-quiet-800">{cities.length} Cities</p>
              <p className="text-sm text-quiet-500">
                {cities.slice(0, 4).join(', ')}
                {cities.length > 4 && ` +${cities.length - 4}`}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Building2 size={20} className="text-quiet-400 mt-0.5" />
            <div>
              <p className="font-medium text-quiet-800">{hotels.length} Hotels</p>
              <p className="text-sm text-quiet-500">Accommodations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Regions Section */}
      <section className="bg-white rounded-xl border border-linen-200 p-6">
        <h2 className="text-sm font-medium text-quiet-500 uppercase tracking-wide mb-4">
          Destinations
        </h2>
        <div className="space-y-6">
          {countries.map(country => {
            const dates = countryDates[country];
            const countryCities = citiesByCountry[country] || [];
            const countryHotels = hotels.filter(h =>
              segments.some(s => s.country === country && s.hotel === h)
            );

            return (
              <div key={country} className="border-b border-linen-100 pb-5 last:border-0 last:pb-0">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <ChipGroup
                      regions={[country as RegionChip]}
                      showTravel={false}
                      size="md"
                    />
                    <span className="text-quiet-700 font-medium">{country}</span>
                  </div>
                  {dates && (
                    <span className="text-sm text-quiet-500">
                      {dates.days} days
                    </span>
                  )}
                </div>

                {dates && (
                  <p className="text-sm text-quiet-500 mb-2">
                    {formatDate(dates.start, 'short')} – {formatDate(dates.end, 'short')}
                  </p>
                )}

                {/* Cities */}
                <div className="flex items-center gap-2 text-sm mb-2">
                  <MapPin size={14} className="text-quiet-400" />
                  <span className="text-quiet-600">{countryCities.join(' → ')}</span>
                </div>

                {/* Hotels */}
                {countryHotels.length > 0 && (
                  <div className="flex items-center gap-2 text-sm">
                    <Building2 size={14} className="text-quiet-400" />
                    <span className="text-quiet-500">{countryHotels.join(', ')}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Hotels List */}
      <section className="bg-white rounded-xl border border-linen-200 p-6">
        <h2 className="text-sm font-medium text-quiet-500 uppercase tracking-wide mb-4">
          Accommodations
        </h2>
        <div className="space-y-4">
          {hotels.map(hotel => {
            // Find the hotel's location info
            const hotelSegment = segments.find(s => s.hotel === hotel);
            const checkInSegment = segments.find(
              s => s.hotel === hotel && s.type.toLowerCase().includes('check-in')
            );
            const checkOutSegment = segments.find(
              s => s.hotel === hotel && s.type.toLowerCase().includes('check-out')
            );

            return (
              <div key={hotel} className="flex items-start gap-3 pb-3 border-b border-linen-100 last:border-0">
                <Building2 size={18} className="text-quiet-400 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-quiet-800">{hotel}</p>
                  {hotelSegment && (
                    <p className="text-sm text-quiet-500">
                      {hotelSegment.city}, {hotelSegment.country}
                    </p>
                  )}
                  {(checkInSegment || checkOutSegment) && (
                    <p className="text-xs text-quiet-400 mt-1">
                      {checkInSegment && `Check-in: ${formatDate(checkInSegment.date, 'short')}`}
                      {checkInSegment && checkOutSegment && ' • '}
                      {checkOutSegment && `Check-out: ${formatDate(checkOutSegment.date, 'short')}`}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Data Source Note */}
      <section className="bg-linen-50 rounded-xl border border-linen-200 p-4">
        <p className="text-sm text-quiet-500 text-center">
          Data sourced from Google Sheets • Read-only view
        </p>
      </section>
    </div>
  );
};

export default Info;
