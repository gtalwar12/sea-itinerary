import { Link } from 'react-router-dom';
import type { DayData } from '../types';
import { formatDate, isTravelType } from '../utils/transforms';
import { ChipGroup } from './Chip';
import { ChevronRight, MapPin } from 'lucide-react';

interface DayCardProps {
  day: DayData;
  variant?: 'default' | 'featured';
}

export const DayCard: React.FC<DayCardProps> = ({ day, variant = 'default' }) => {
  const isFeatured = variant === 'featured';

  // Count different segment types
  const travelSegments = day.segments.filter(s => isTravelType(s.type)).length;
  const activitySegments = day.segments.length - travelSegments;

  // Get main activities for preview
  const mainActivities = day.segments
    .filter(s => !isTravelType(s.type) && s.activity)
    .slice(0, 3)
    .map(s => s.activity);

  return (
    <Link
      to={`/day/${day.date}`}
      className={`
        block group
        bg-white rounded-xl border border-linen-200
        hover:border-linen-300 hover:shadow-sm
        transition-all duration-200
        ${isFeatured ? 'p-6' : 'p-4'}
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Date header */}
          <div className="flex items-center gap-3 mb-2">
            <div className={`
              flex flex-col items-center justify-center
              ${isFeatured ? 'w-14 h-14' : 'w-12 h-12'}
              rounded-lg bg-linen-100
            `}>
              <span className={`
                font-semibold text-quiet-800
                ${isFeatured ? 'text-xl' : 'text-lg'}
              `}>
                {new Date(day.date).getDate()}
              </span>
              <span className="text-xs text-quiet-500 uppercase">
                {formatDate(day.date, 'weekday')}
              </span>
            </div>

            <div>
              <h3 className={`
                font-medium text-quiet-800
                ${isFeatured ? 'text-lg' : 'text-base'}
              `}>
                Day {day.dayNumber}
              </h3>
              <p className="text-sm text-quiet-500">
                {formatDate(day.date, 'long').replace(/^[A-Za-z]+,\s*/, '')}
              </p>
            </div>
          </div>

          {/* Cities */}
          {day.cities.length > 0 && (
            <div className="flex items-center gap-1.5 text-sm text-quiet-600 mb-3">
              <MapPin size={14} className="text-quiet-400" />
              {day.cities.join(' → ')}
            </div>
          )}

          {/* Region chips - day level (no Travel chip) */}
          <ChipGroup
            regions={day.regionChips}
            showTravel={false}
            size="sm"
            className="mb-3"
          />

          {/* Activity preview */}
          {mainActivities.length > 0 && (
            <div className="space-y-1">
              {mainActivities.map((activity, i) => (
                <p key={i} className="text-sm text-quiet-600 truncate">
                  • {activity}
                </p>
              ))}
              {activitySegments > 3 && (
                <p className="text-xs text-quiet-400">
                  +{activitySegments - 3} more activities
                </p>
              )}
            </div>
          )}
        </div>

        {/* Arrow indicator */}
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-linen-50 text-quiet-400 group-hover:bg-linen-100 group-hover:text-quiet-600 transition-colors">
          <ChevronRight size={18} />
        </div>
      </div>

      {/* Segment count footer */}
      <div className="mt-4 pt-3 border-t border-linen-100 flex items-center gap-4 text-xs text-quiet-500">
        <span>{day.segments.length} segments</span>
        {travelSegments > 0 && (
          <span>{travelSegments} travel</span>
        )}
        {activitySegments > 0 && (
          <span>{activitySegments} activities</span>
        )}
      </div>
    </Link>
  );
};

export default DayCard;
