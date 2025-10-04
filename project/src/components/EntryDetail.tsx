import { X, Calendar, Activity, Moon, Droplet, Dumbbell, Pill, AlertCircle, CreditCard as Edit, Trash2 } from 'lucide-react';
import { HealthEntry } from '../types';

interface EntryDetailProps {
  entry: HealthEntry;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function EntryDetail({ entry, onClose, onEdit, onDelete }: EntryDetailProps) {
  const moodEmojis = {
    great: '😄',
    good: '🙂',
    okay: '😐',
    bad: '😟',
    terrible: '😢',
  };

  const moodLabels = {
    great: 'Great',
    good: 'Good',
    okay: 'Okay',
    bad: 'Bad',
    terrible: 'Terrible',
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8">
        <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-green-500 px-6 py-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center gap-3 text-white">
            <Calendar className="w-6 h-6" />
            <h2 className="text-xl font-bold">{formatDate(entry.date)}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-1 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {entry.mood && (
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-6 text-center">
              <div className="text-6xl mb-3">{moodEmojis[entry.mood]}</div>
              <div className="text-2xl font-bold text-gray-800">
                Feeling {moodLabels[entry.mood]}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-500 p-2 rounded-lg">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-gray-700">Energy Level</span>
              </div>
              <div className="text-3xl font-bold text-blue-600">{entry.energyLevel}/10</div>
            </div>

            <div className="bg-indigo-50 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-indigo-500 p-2 rounded-lg">
                  <Moon className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-gray-700">Sleep</span>
              </div>
              <div className="text-3xl font-bold text-indigo-600">{entry.sleepHours} hours</div>
            </div>

            <div className="bg-cyan-50 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-cyan-500 p-2 rounded-lg">
                  <Droplet className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-gray-700">Water Intake</span>
              </div>
              <div className="text-3xl font-bold text-cyan-600">{entry.waterIntake} oz</div>
            </div>

            <div className="bg-green-50 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-green-500 p-2 rounded-lg">
                  <Dumbbell className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-gray-700">Exercise</span>
              </div>
              <div className="text-3xl font-bold text-green-600">{entry.exerciseMinutes} min</div>
            </div>
          </div>

          {entry.symptoms.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <h3 className="text-lg font-bold text-gray-800">Symptoms</h3>
              </div>
              <div className="space-y-2">
                {entry.symptoms.map((symptom) => (
                  <div
                    key={symptom.id}
                    className="bg-red-50 border border-red-100 rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-800">{symptom.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Severity:</span>
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                          {symptom.severity}/10
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {entry.medications.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Pill className="w-5 h-5 text-green-500" />
                <h3 className="text-lg font-bold text-gray-800">Medications</h3>
              </div>
              <div className="space-y-2">
                {entry.medications.map((medication) => (
                  <div
                    key={medication.id}
                    className="bg-green-50 border border-green-100 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-medium text-gray-800">{medication.name}</div>
                        {medication.dosage && (
                          <div className="text-sm text-gray-600 mt-1">{medication.dosage}</div>
                        )}
                      </div>
                      <div className="text-sm text-gray-500">
                        {formatTime(medication.takenAt)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {entry.notes && (
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">Notes</h3>
              <div className="bg-gray-50 rounded-lg p-4 text-gray-700 whitespace-pre-wrap">
                {entry.notes}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              onClick={onDelete}
              className="flex-1 px-6 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition font-medium flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
            <button
              onClick={onEdit}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg hover:from-blue-600 hover:to-green-600 transition font-medium flex items-center justify-center gap-2"
            >
              <Edit className="w-4 h-4" />
              Edit Entry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
