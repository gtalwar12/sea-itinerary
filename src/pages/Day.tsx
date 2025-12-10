import { useParams, Link } from 'react-router-dom';
import { useItinerary } from '../hooks/useItinerary';
import { formatDate } from '../utils/transforms';
import { Timeline } from '../components/Timeline';
import { ChipGroup } from '../components/Chip';
import { ChevronLeft, ChevronRight, MapPin, Loader2 } from 'lucide-react';

export const Day: React.FC = () => {
  const { date } = useParams<{ date: string }>();
  const { days, loading } = useItinerary();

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

  const day = days.find(d => d.date === date);

  if (!day) {
    return (
      <div className="text-center py-12">
        <p className="text-quiet-500 mb-4">Day not found</p>
        <Link
          to="/"
          className="text-quiet-600 hover:text-quiet-800 underline"
        >
          Back to home
        </Link>
      </div>
    );
  }

  // Find previous and next days
  const currentIndex = days.findIndex(d => d.date === date);
  const prevDay = currentIndex > 0 ? days[currentIndex - 1] : null;
  const nextDay = currentIndex < days.length - 1 ? days[currentIndex + 1] : null;

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <div className="flex items-center justify-between">
        {prevDay ? (
          <Link
            to={`/day/${prevDay.date}`}
            className="flex items-center gap-1 text-sm text-quiet-500 hover:text-quiet-700 transition-colors"
          >
            <ChevronLeft size={16} />
            Day {prevDay.dayNumber}
          </Link>
        ) : (
          <div />
        )}

        <Link
          to="/itinerary"
          className="text-sm text-quiet-500 hover:text-quiet-700 transition-colors"
        >
          All Days
        </Link>

        {nextDay ? (
          <Link
            to={`/day/${nextDay.date}`}
            className="flex items-center gap-1 text-sm text-quiet-500 hover:text-quiet-700 transition-colors"
          >
            Day {nextDay.dayNumber}
            <ChevronRight size={16} />
          </Link>
        ) : (
          <div />
        )}
      </div>

      {/* Day Header */}
      <header className="bg-white rounded-xl border border-linen-200 p-6">
        <div className="flex items-start gap-4">
          {/* Date badge */}
          <div className="flex flex-col items-center justify-center w-16 h-16 rounded-lg bg-linen-100">
            <span className="text-2xl font-semibold text-quiet-800">
              {new Date(day.date).getDate()}
            </span>
            <span className="text-xs text-quiet-500 uppercase">
              {formatDate(day.date, 'weekday')}
            </span>
          </div>

          <div className="flex-1">
            <h1 className="text-xl font-medium text-quiet-800 mb-1">
              Day {day.dayNumber}
            </h1>
            <p className="text-quiet-500">
              {formatDate(day.date, 'long')}
            </p>

            {/* Cities */}
            {day.cities.length > 0 && (
              <div className="flex items-center gap-1.5 text-sm text-quiet-600 mt-2">
                <MapPin size={14} className="text-quiet-400" />
                {day.cities.join(' → ')}
              </div>
            )}

            {/* Region chips (no Travel chip at day level) */}
            <ChipGroup
              regions={day.regionChips}
              showTravel={false}
              size="sm"
              className="mt-3"
            />
          </div>
        </div>

        {/* Day summary */}
        <div className="mt-4 pt-4 border-t border-linen-100">
          <div className="flex items-center gap-6 text-sm text-quiet-500">
            <span>{day.segments.length} activities</span>
            {day.segments[0]?.time && (
              <span>Starting at {day.segments[0].time}</span>
            )}
          </div>
        </div>
      </header>

      {/* Timeline */}
      <section>
        <h2 className="text-sm font-medium text-quiet-500 uppercase tracking-wide mb-4">
          Schedule
        </h2>
        <Timeline segments={day.segments} showChips={true} />
      </section>

      {/* Notes section - if any segment has notes */}
      {day.segments.some(s => s.notes || s.tips) && (
        <section className="bg-linen-50 rounded-xl border border-linen-200 p-5">
          <h2 className="text-sm font-medium text-quiet-600 mb-3">Notes & Tips</h2>
          <div className="space-y-3">
            {day.segments
              .filter(s => s.notes || s.tips)
              .map((segment, i) => (
                <div key={i} className="text-sm">
                  <p className="font-medium text-quiet-700">{segment.activity}</p>
                  {segment.notes && (
                    <p className="text-quiet-600 mt-1">{segment.notes}</p>
                  )}
                  {segment.tips && (
                    <p className="text-quiet-500 italic mt-1">💡 {segment.tips}</p>
                  )}
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Bottom navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-linen-200">
        {prevDay ? (
          <Link
            to={`/day/${prevDay.date}`}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-linen-100 text-quiet-700 hover:bg-linen-200 transition-colors"
          >
            <ChevronLeft size={16} />
            <span className="text-sm">Previous Day</span>
          </Link>
        ) : (
          <div />
        )}

        {nextDay ? (
          <Link
            to={`/day/${nextDay.date}`}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-linen-100 text-quiet-700 hover:bg-linen-200 transition-colors"
          >
            <span className="text-sm">Next Day</span>
            <ChevronRight size={16} />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};

export default Day;
