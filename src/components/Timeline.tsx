import type { ItinerarySegment } from '../types';
import { formatTime, isTravelType, getRegionChip } from '../utils/transforms';
import { ChipGroup } from './Chip';
import {
  Plane,
  Hotel,
  Camera,
  Utensils,
  Map,
  Sun,
  Waves,
  Building2,
  TreePine,
  Sparkles,
  Car,
  Ship,
  Clock
} from 'lucide-react';

interface TimelineProps {
  segments: ItinerarySegment[];
  showChips?: boolean;
  compact?: boolean;
}

// Get icon based on segment type
const getTypeIcon = (type: string): React.ElementType => {
  const lowerType = type.toLowerCase();

  if (lowerType.includes('flight') || lowerType.includes('airport')) return Plane;
  if (lowerType.includes('hotel') || lowerType.includes('check')) return Hotel;
  if (lowerType.includes('transfer') || lowerType.includes('car')) return Car;
  if (lowerType.includes('boat')) return Ship;
  if (lowerType.includes('breakfast') || lowerType.includes('lunch') || lowerType.includes('dinner') || lowerType.includes('brunch')) return Utensils;
  if (lowerType.includes('temple') || lowerType.includes('museum') || lowerType.includes('historical')) return Building2;
  if (lowerType.includes('beach') || lowerType.includes('pool')) return Waves;
  if (lowerType.includes('sunset') || lowerType.includes('sunrise')) return Sun;
  if (lowerType.includes('waterfall') || lowerType.includes('nature')) return TreePine;
  if (lowerType.includes('spa') || lowerType.includes('wellness') || lowerType.includes('yoga')) return Sparkles;
  if (lowerType.includes('sightseeing') || lowerType.includes('walking') || lowerType.includes('tour')) return Map;

  return Camera;
};

export const Timeline: React.FC<TimelineProps> = ({ segments, showChips = true, compact = false }) => {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-4 top-2 bottom-2 w-px bg-linen-200" />

      <div className="space-y-4">
        {segments.map((segment, index) => {
          const Icon = getTypeIcon(segment.type);
          const isTravel = isTravelType(segment.type);
          const regionChip = getRegionChip(segment.country);

          return (
            <div
              key={segment.id || index}
              className={`
                relative pl-10
                ${compact ? 'py-2' : 'py-3'}
              `}
            >
              {/* Timeline dot */}
              <div
                className={`
                  absolute left-2 top-4 w-5 h-5 rounded-full
                  flex items-center justify-center
                  ${isTravel
                    ? 'bg-quiet-100 text-quiet-500'
                    : 'bg-linen-200 text-quiet-600'
                  }
                `}
              >
                <Icon size={12} />
              </div>

              <div
                className={`
                  bg-white rounded-lg border border-linen-200
                  ${compact ? 'p-3' : 'p-4'}
                  hover:border-linen-300 transition-colors
                `}
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    {/* Time and Type */}
                    <div className="flex items-center gap-2 text-quiet-500 text-sm mb-1">
                      {segment.time && (
                        <>
                          <Clock size={12} />
                          <span className="font-medium">{formatTime(segment.time)}</span>
                          <span className="text-linen-300">·</span>
                        </>
                      )}
                      <span className="capitalize">{segment.type || 'Activity'}</span>
                    </div>

                    {/* Activity title */}
                    <h3 className={`
                      text-quiet-800 font-medium
                      ${compact ? 'text-sm' : 'text-base'}
                    `}>
                      {segment.activity || segment.type}
                    </h3>

                    {/* Location */}
                    {segment.location && (
                      <p className="text-quiet-500 text-sm mt-0.5">
                        {segment.location}
                        {segment.city && segment.location !== segment.city && (
                          <span className="text-linen-400"> · {segment.city}</span>
                        )}
                      </p>
                    )}
                  </div>

                  {/* Chips */}
                  {showChips && (
                    <ChipGroup
                      regions={regionChip ? [regionChip] : []}
                      type={segment.type}
                      size="sm"
                    />
                  )}
                </div>

                {/* Details section - only if has content */}
                {!compact && (segment.notes || segment.tips || segment.weather) && (
                  <div className="mt-3 pt-3 border-t border-linen-100 space-y-2">
                    {segment.weather && (
                      <p className="text-quiet-400 text-sm flex items-center gap-1.5">
                        <Sun size={12} />
                        {segment.weather}
                      </p>
                    )}
                    {segment.notes && (
                      <p className="text-quiet-600 text-sm">
                        {segment.notes}
                      </p>
                    )}
                    {segment.tips && (
                      <p className="text-quiet-500 text-sm italic">
                        💡 {segment.tips}
                      </p>
                    )}
                    {segment.photoTips && (
                      <p className="text-quiet-500 text-sm">
                        📷 {segment.photoTips}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
