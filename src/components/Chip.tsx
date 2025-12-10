import type { RegionChip } from '../types';
import { isTravelType } from '../utils/transforms';

interface RegionChipProps {
  region: RegionChip;
  size?: 'sm' | 'md';
}

/**
 * Region chip component for Cambodia, Laos, Indonesia
 * Muted styling with subtle borders
 */
export const RegionChipComponent: React.FC<RegionChipProps> = ({ region, size = 'md' }) => {
  const sizeClasses = size === 'sm'
    ? 'px-2 py-0.5 text-xs'
    : 'px-3 py-1 text-sm';

  return (
    <span
      className={`
        inline-flex items-center
        ${sizeClasses}
        rounded-full
        border border-linen-300
        bg-linen-100
        text-quiet-600
        font-medium
        whitespace-nowrap
      `}
    >
      {region}
    </span>
  );
};

interface TravelChipProps {
  size?: 'sm' | 'md';
}

/**
 * Travel chip for logistics segments (flights, hotels, transfers)
 * Only shown when type matches travel keywords
 */
export const TravelChipComponent: React.FC<TravelChipProps> = ({ size = 'md' }) => {
  const sizeClasses = size === 'sm'
    ? 'px-2 py-0.5 text-xs'
    : 'px-3 py-1 text-sm';

  return (
    <span
      className={`
        inline-flex items-center
        ${sizeClasses}
        rounded-full
        border border-quiet-200
        bg-quiet-50
        text-quiet-500
        font-medium
        whitespace-nowrap
      `}
    >
      Travel
    </span>
  );
};

interface ChipGroupProps {
  regions?: RegionChip[];
  showTravel?: boolean;
  type?: string;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Group of chips with proper spacing
 * Handles both region chips and travel chip logic
 */
export const ChipGroup: React.FC<ChipGroupProps> = ({
  regions = [],
  showTravel = false,
  type,
  size = 'md',
  className = '',
}) => {
  const shouldShowTravel = showTravel || (type && isTravelType(type));

  if (regions.length === 0 && !shouldShowTravel) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {regions.map((region) => (
        <RegionChipComponent key={region} region={region} size={size} />
      ))}
      {shouldShowTravel && <TravelChipComponent size={size} />}
    </div>
  );
};

export default ChipGroup;
