import { useItinerary } from '../hooks/useItinerary';
import { tripConfig, getTripDuration } from '../data/config';
import { formatDate } from '../utils/transforms';
import { DayCard } from '../components/DayCard';
import { MapPin, Calendar, Globe2, Loader2 } from 'lucide-react';

export const Home: React.FC = () => {
  const { days, loading, error } = useItinerary();

  // Calculate trip stats
  const totalDays = getTripDuration();
  const today = new Date().toISOString().split('T')[0];
  const tripStart = new Date(tripConfig.startDate);
  const tripEnd = new Date(tripConfig.endDate);
  const todayDate = new Date(today);

  // Determine trip status
  const isBefore = todayDate < tripStart;
  const isDuring = todayDate >= tripStart && todayDate <= tripEnd;
  const isAfter = todayDate > tripEnd;

  // Find current or next day
  const currentDay = isDuring ? days.find(d => d.date === today) : null;
  const upcomingDays = days.filter(d => d.date >= today).slice(0, isBefore ? 5 : 3);

  // Count unique countries and cities
  const countries = new Set(days.flatMap(d => d.segments.map(s => s.country).filter(Boolean)));
  const cities = new Set(days.flatMap(d => d.segments.map(s => s.city).filter(Boolean)));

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
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="text-center py-8">
        <h1 className="text-3xl font-light text-quiet-800 mb-2">
          {tripConfig.name}
        </h1>
        <p className="text-quiet-500 text-lg mb-6">
          {formatDate(tripConfig.startDate, 'short')} – {formatDate(tripConfig.endDate, 'short')}, {new Date(tripConfig.endDate).getFullYear()}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-1.5 text-quiet-600">
            <Calendar size={16} className="text-quiet-400" />
            <span>{totalDays} days</span>
          </div>
          <div className="flex items-center gap-1.5 text-quiet-600">
            <Globe2 size={16} className="text-quiet-400" />
            <span>{countries.size} countries</span>
          </div>
          <div className="flex items-center gap-1.5 text-quiet-600">
            <MapPin size={16} className="text-quiet-400" />
            <span>{cities.size} cities</span>
          </div>
        </div>
      </section>

      {/* Error message if any */}
      {error && (
        <div className="bg-quiet-50 border border-quiet-200 rounded-lg p-4 text-center">
          <p className="text-quiet-600 text-sm">
            Unable to load from Google Sheets. Showing sample data.
          </p>
        </div>
      )}

      {/* Trip Status */}
      <section className="bg-white rounded-xl border border-linen-200 p-5">
        {isBefore && (
          <div className="text-center">
            <p className="text-quiet-500 mb-1">Trip starts in</p>
            <p className="text-2xl font-light text-quiet-800">
              {Math.ceil((tripStart.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24))} days
            </p>
            <p className="text-quiet-400 text-sm mt-2">
              {formatDate(tripConfig.startDate, 'long')}
            </p>
          </div>
        )}

        {isDuring && currentDay && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-medium text-quiet-600">Today</span>
            </div>
            <DayCard day={currentDay} variant="featured" />
          </div>
        )}

        {isDuring && !currentDay && (
          <div className="text-center">
            <p className="text-quiet-600">No activities scheduled for today</p>
          </div>
        )}

        {isAfter && (
          <div className="text-center">
            <p className="text-quiet-500">Trip completed</p>
            <p className="text-lg font-light text-quiet-800 mt-1">
              What an adventure!
            </p>
          </div>
        )}
      </section>

      {/* Upcoming Days */}
      {upcomingDays.length > 0 && (
        <section>
          <h2 className="text-lg font-medium text-quiet-700 mb-4">
            {isBefore ? 'Upcoming Days' : 'Next Up'}
          </h2>
          <div className="space-y-3">
            {upcomingDays.map(day => (
              <DayCard key={day.date} day={day} />
            ))}
          </div>
        </section>
      )}

      {/* Quick Links */}
      <section className="grid grid-cols-2 gap-3">
        <a
          href="/itinerary"
          className="block bg-white rounded-xl border border-linen-200 p-4 text-center hover:border-linen-300 transition-colors"
        >
          <Calendar size={24} className="mx-auto text-quiet-400 mb-2" />
          <span className="text-sm font-medium text-quiet-700">Full Itinerary</span>
        </a>
        <a
          href="/info"
          className="block bg-white rounded-xl border border-linen-200 p-4 text-center hover:border-linen-300 transition-colors"
        >
          <Globe2 size={24} className="mx-auto text-quiet-400 mb-2" />
          <span className="text-sm font-medium text-quiet-700">Trip Info</span>
        </a>
      </section>
    </div>
  );
};

export default Home;
