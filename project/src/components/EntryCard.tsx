import { Calendar, Activity, Moon, Droplet, Dumbbell, Pill, AlertCircle } from 'lucide-react';
import { HealthEntry } from '../types';

interface EntryCardProps {
  entry: HealthEntry;
  onClick: () => void;
}

export default function EntryCard({ entry, onClick }: EntryCardProps) {
  const moodEmojis = {
    great: '😄',
    good: '🙂',
    okay: '😐',
    bad: '😟',
    terrible: '😢',
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 cursor-pointer border border-gray-100 hover:border-blue-200"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-4 h-4" />
          <span className="text-sm font-medium">{formatDate(entry.date)}</span>
        </div>
        {entry.mood && (
          <span className="text-3xl">{moodEmojis[entry.mood]}</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
          <Activity className="w-4 h-4 text-blue-600" />
          <div>
            <div className="text-xs text-gray-600">Energy</div>
            <div className="text-sm font-semibold text-gray-800">{entry.energyLevel}/10</div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-indigo-50 px-3 py-2 rounded-lg">
          <Moon className="w-4 h-4 text-indigo-600" />
          <div>
            <div className="text-xs text-gray-600">Sleep</div>
            <div className="text-sm font-semibold text-gray-800">{entry.sleepHours}h</div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-cyan-50 px-3 py-2 rounded-lg">
          <Droplet className="w-4 h-4 text-cyan-600" />
          <div>
            <div className="text-xs text-gray-600">Water</div>
            <div className="text-sm font-semibold text-gray-800">{entry.waterIntake}oz</div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-green-50 px-3 py-2 rounded-lg">
          <Dumbbell className="w-4 h-4 text-green-600" />
          <div>
            <div className="text-xs text-gray-600">Exercise</div>
            <div className="text-sm font-semibold text-gray-800">{entry.exerciseMinutes}m</div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {entry.symptoms.length > 0 && (
          <div className="flex items-center gap-1 bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-medium">
            <AlertCircle className="w-3 h-3" />
            <span>{entry.symptoms.length} symptom{entry.symptoms.length !== 1 ? 's' : ''}</span>
          </div>
        )}
        {entry.medications.length > 0 && (
          <div className="flex items-center gap-1 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
            <Pill className="w-3 h-3" />
            <span>{entry.medications.length} med{entry.medications.length !== 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

      {entry.notes && (
        <p className="mt-4 text-sm text-gray-600 line-clamp-2">
          {entry.notes}
        </p>
      )}
    </div>
  );
}
