import { useState, useEffect } from 'react';
import { X, Plus, Loader2 } from 'lucide-react';
import { HealthEntry, Symptom, Medication } from '../types';

interface EntryFormProps {
  entry?: HealthEntry;
  onSave: (entry: HealthEntry) => void;
  onCancel: () => void;
}

export default function EntryForm({ entry, onSave, onCancel }: EntryFormProps) {
  const [date, setDate] = useState(entry?.date || new Date().toISOString().split('T')[0]);
  const [mood, setMood] = useState<HealthEntry['mood']>(entry?.mood || '');
  const [energyLevel, setEnergyLevel] = useState(entry?.energyLevel || 5);
  const [sleepHours, setSleepHours] = useState(entry?.sleepHours || 0);
  const [waterIntake, setWaterIntake] = useState(entry?.waterIntake || 0);
  const [exerciseMinutes, setExerciseMinutes] = useState(entry?.exerciseMinutes || 0);
  const [notes, setNotes] = useState(entry?.notes || '');
  const [symptoms, setSymptoms] = useState<Symptom[]>(entry?.symptoms || []);
  const [medications, setMedications] = useState<Medication[]>(entry?.medications || []);
  const [loading, setLoading] = useState(false);

  const [newSymptomName, setNewSymptomName] = useState('');
  const [newSymptomSeverity, setNewSymptomSeverity] = useState(5);
  const [newMedicationName, setNewMedicationName] = useState('');
  const [newMedicationDosage, setNewMedicationDosage] = useState('');

  const moodOptions: { value: HealthEntry['mood']; label: string; emoji: string }[] = [
    { value: 'great', label: 'Great', emoji: '😄' },
    { value: 'good', label: 'Good', emoji: '🙂' },
    { value: 'okay', label: 'Okay', emoji: '😐' },
    { value: 'bad', label: 'Bad', emoji: '😟' },
    { value: 'terrible', label: 'Terrible', emoji: '😢' },
  ];

  const addSymptom = () => {
    if (newSymptomName.trim()) {
      setSymptoms([
        ...symptoms,
        {
          id: Date.now().toString(),
          name: newSymptomName,
          severity: newSymptomSeverity,
        },
      ]);
      setNewSymptomName('');
      setNewSymptomSeverity(5);
    }
  };

  const removeSymptom = (id: string) => {
    setSymptoms(symptoms.filter(s => s.id !== id));
  };

  const addMedication = () => {
    if (newMedicationName.trim()) {
      setMedications([
        ...medications,
        {
          id: Date.now().toString(),
          name: newMedicationName,
          dosage: newMedicationDosage,
          takenAt: new Date().toISOString(),
        },
      ]);
      setNewMedicationName('');
      setNewMedicationDosage('');
    }
  };

  const removeMedication = (id: string) => {
    setMedications(medications.filter(m => m.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newEntry: HealthEntry = {
      id: entry?.id || Date.now().toString(),
      date,
      mood,
      energyLevel,
      sleepHours,
      waterIntake,
      exerciseMinutes,
      notes,
      symptoms,
      medications,
    };

    setTimeout(() => {
      onSave(newEntry);
      setLoading(false);
    }, 300);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            {entry ? 'Edit Entry' : 'New Journal Entry'}
          </h2>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How are you feeling?
            </label>
            <div className="grid grid-cols-5 gap-2">
              {moodOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setMood(option.value)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    mood === option.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{option.emoji}</div>
                  <div className="text-xs font-medium text-gray-700">{option.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Energy Level (1-10)
              </label>
              <input
                type="number"
                value={energyLevel}
                onChange={(e) => setEnergyLevel(Number(e.target.value))}
                min="1"
                max="10"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sleep (hours)
              </label>
              <input
                type="number"
                value={sleepHours}
                onChange={(e) => setSleepHours(Number(e.target.value))}
                min="0"
                max="24"
                step="0.5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Water (oz)
              </label>
              <input
                type="number"
                value={waterIntake}
                onChange={(e) => setWaterIntake(Number(e.target.value))}
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Exercise (minutes)
              </label>
              <input
                type="number"
                value={exerciseMinutes}
                onChange={(e) => setExerciseMinutes(Number(e.target.value))}
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Symptoms
            </label>
            <div className="space-y-2 mb-3">
              {symptoms.map((symptom) => (
                <div
                  key={symptom.id}
                  className="flex items-center justify-between bg-red-50 px-4 py-2 rounded-lg"
                >
                  <div>
                    <span className="font-medium text-gray-800">{symptom.name}</span>
                    <span className="text-sm text-gray-600 ml-2">
                      Severity: {symptom.severity}/10
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSymptom(symptom.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newSymptomName}
                onChange={(e) => setNewSymptomName(e.target.value)}
                placeholder="Symptom name"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <input
                type="number"
                value={newSymptomSeverity}
                onChange={(e) => setNewSymptomSeverity(Number(e.target.value))}
                min="1"
                max="10"
                placeholder="1-10"
                className="w-20 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <button
                type="button"
                onClick={addSymptom}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Medications
            </label>
            <div className="space-y-2 mb-3">
              {medications.map((medication) => (
                <div
                  key={medication.id}
                  className="flex items-center justify-between bg-green-50 px-4 py-2 rounded-lg"
                >
                  <div>
                    <span className="font-medium text-gray-800">{medication.name}</span>
                    {medication.dosage && (
                      <span className="text-sm text-gray-600 ml-2">
                        {medication.dosage}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeMedication(medication.id)}
                    className="text-green-600 hover:text-green-800"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newMedicationName}
                onChange={(e) => setNewMedicationName(e.target.value)}
                placeholder="Medication name"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <input
                type="text"
                value={newMedicationDosage}
                onChange={(e) => setNewMedicationDosage(e.target.value)}
                placeholder="Dosage"
                className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <button
                type="button"
                onClick={addMedication}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              placeholder="How was your day? Any additional thoughts..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg hover:from-blue-600 hover:to-green-600 transition font-medium disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                'Save Entry'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
