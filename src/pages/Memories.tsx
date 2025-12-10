import { useParams, Link } from 'react-router-dom';
import { useItinerary } from '../hooks/useItinerary';
import { formatDate } from '../utils/transforms';
import { ChevronLeft, Camera, MessageSquare, Loader2 } from 'lucide-react';

export const Memories: React.FC = () => {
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

  const day = date ? days.find(d => d.date === date) : null;

  // If no date specified, show all days with notes/photo tips
  const daysWithMemories = days.filter(d =>
    d.segments.some(s => s.notes || s.photoTips)
  );

  // Single day view
  if (day) {
    const memorableSegments = day.segments.filter(s => s.notes || s.photoTips);

    return (
      <div className="space-y-6">
        {/* Back link */}
        <Link
          to={`/day/${date}`}
          className="inline-flex items-center gap-1 text-sm text-quiet-500 hover:text-quiet-700 transition-colors"
        >
          <ChevronLeft size={16} />
          Back to Day {day.dayNumber}
        </Link>

        {/* Header */}
        <header>
          <h1 className="text-2xl font-light text-quiet-800 mb-1">
            Day {day.dayNumber} Memories
          </h1>
          <p className="text-quiet-500">{formatDate(day.date, 'long')}</p>
        </header>

        {/* Notes and Photo Tips */}
        {memorableSegments.length > 0 ? (
          <div className="space-y-4">
            {memorableSegments.map((segment, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-linen-200 p-5"
              >
                <h3 className="font-medium text-quiet-800 mb-3">
                  {segment.activity || segment.type}
                </h3>

                {segment.notes && (
                  <div className="flex items-start gap-3 mb-3">
                    <MessageSquare size={16} className="text-quiet-400 mt-0.5" />
                    <p className="text-quiet-600">{segment.notes}</p>
                  </div>
                )}

                {segment.photoTips && (
                  <div className="flex items-start gap-3">
                    <Camera size={16} className="text-quiet-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-quiet-500 mb-1">Photo idea</p>
                      <p className="text-quiet-600">{segment.photoTips}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-linen-50 rounded-xl border border-linen-200 p-8 text-center">
            <Camera size={32} className="mx-auto text-quiet-300 mb-3" />
            <p className="text-quiet-500">No notes or photo tips for this day</p>
          </div>
        )}
      </div>
    );
  }

  // All memories view
  return (
    <div className="space-y-6">
      {/* Header */}
      <header>
        <h1 className="text-2xl font-light text-quiet-800 mb-1">
          Photo Tips & Notes
        </h1>
        <p className="text-quiet-500">Capture these moments</p>
      </header>

      {/* Days with memories */}
      {daysWithMemories.length > 0 ? (
        <div className="space-y-6">
          {daysWithMemories.map(day => (
            <section key={day.date}>
              <div className="flex items-center gap-3 mb-3">
                <h2 className="text-sm font-medium text-quiet-600">
                  Day {day.dayNumber} • {formatDate(day.date, 'short')}
                </h2>
                <div className="flex-1 h-px bg-linen-200" />
              </div>

              <div className="space-y-3">
                {day.segments
                  .filter(s => s.photoTips || s.notes)
                  .map((segment, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-lg border border-linen-200 p-4"
                    >
                      <p className="font-medium text-quiet-800 text-sm mb-2">
                        {segment.activity}
                      </p>

                      {segment.photoTips && (
                        <div className="flex items-start gap-2 text-sm">
                          <Camera size={14} className="text-quiet-400 mt-0.5" />
                          <p className="text-quiet-600">{segment.photoTips}</p>
                        </div>
                      )}

                      {segment.notes && !segment.photoTips && (
                        <p className="text-sm text-quiet-500">{segment.notes}</p>
                      )}
                    </div>
                  ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="bg-linen-50 rounded-xl border border-linen-200 p-8 text-center">
          <Camera size={32} className="mx-auto text-quiet-300 mb-3" />
          <p className="text-quiet-500">No photo tips in the itinerary</p>
        </div>
      )}
    </div>
  );
};

export default Memories;
