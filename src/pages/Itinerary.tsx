import { useState } from 'react';
import { useItinerary } from '../hooks/useItinerary';
import { tripConfig } from '../data/config';
import { DayCard } from '../components/DayCard';
import type { RegionChip } from '../types';
import { Calendar, Filter, Loader2, X } from 'lucide-react';

export const Itinerary: React.FC = () => {
  const { days, loading } = useItinerary();
  const [activeFilter, setActiveFilter] = useState<RegionChip | null>(null);

  // Get all unique regions
  const allRegions = Array.from(
    new Set(days.flatMap(d => d.regionChips))
  ).sort() as RegionChip[];

  // Filter days by region if filter is active
  const filteredDays = activeFilter
    ? days.filter(d => d.regionChips.includes(activeFilter))
    : days;

  // Group days by month
  const daysByMonth = filteredDays.reduce((acc, day) => {
    const monthKey = day.date.substring(0, 7); // YYYY-MM
    if (!acc[monthKey]) {
      acc[monthKey] = [];
    }
    acc[monthKey].push(day);
    return acc;
  }, {} as Record<string, typeof days>);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-quiet-400 animate-spin mx-auto mb-3" />
          <p className="text-quiet-500">Loading itinerary...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <header>
        <h1 className="text-2xl font-light text-quiet-800 mb-1">
          Full Itinerary
        </h1>
        <p className="text-quiet-500">
          {tripConfig.name} • {days.length} days
        </p>
      </header>

      {/* Region Filters */}
      {allRegions.length > 1 && (
        <div className="bg-white rounded-xl border border-linen-200 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Filter size={16} className="text-quiet-400" />
            <span className="text-sm font-medium text-quiet-600">Filter by region</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveFilter(null)}
              className={`
                px-3 py-1.5 rounded-full text-sm font-medium transition-colors
                ${activeFilter === null
                  ? 'bg-quiet-800 text-white'
                  : 'bg-linen-100 text-quiet-600 hover:bg-linen-200'
                }
              `}
            >
              All Regions
            </button>
            {allRegions.map(region => (
              <button
                key={region}
                onClick={() => setActiveFilter(activeFilter === region ? null : region)}
                className={`
                  px-3 py-1.5 rounded-full text-sm font-medium transition-colors
                  border
                  ${activeFilter === region
                    ? 'bg-linen-200 border-linen-400 text-quiet-800'
                    : 'bg-linen-50 border-linen-200 text-quiet-600 hover:bg-linen-100'
                  }
                `}
              >
                {region}
                {activeFilter === region && (
                  <X size={12} className="inline ml-1" />
                )}
              </button>
            ))}
          </div>

          {activeFilter && (
            <p className="text-xs text-quiet-500 mt-3">
              Showing {filteredDays.length} of {days.length} days
            </p>
          )}
        </div>
      )}

      {/* Days grouped by month */}
      {Object.entries(daysByMonth).map(([monthKey, monthDays]) => {
        const monthDate = new Date(monthKey + '-01');
        const monthName = monthDate.toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric',
        });

        return (
          <section key={monthKey}>
            {/* Month header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-2 text-quiet-600">
                <Calendar size={18} className="text-quiet-400" />
                <h2 className="text-lg font-medium">{monthName}</h2>
              </div>
              <div className="flex-1 h-px bg-linen-200" />
              <span className="text-sm text-quiet-400">{monthDays.length} days</span>
            </div>

            {/* Day cards */}
            <div className="space-y-3">
              {monthDays.map(day => (
                <DayCard key={day.date} day={day} />
              ))}
            </div>
          </section>
        );
      })}

      {/* Empty state */}
      {filteredDays.length === 0 && (
        <div className="text-center py-12 bg-linen-50 rounded-xl">
          <p className="text-quiet-500">No days match the selected filter</p>
          <button
            onClick={() => setActiveFilter(null)}
            className="mt-3 text-sm text-quiet-600 hover:text-quiet-800 underline"
          >
            Clear filter
          </button>
        </div>
      )}
    </div>
  );
};

export default Itinerary;
