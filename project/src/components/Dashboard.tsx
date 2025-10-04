import { useState, useEffect, useMemo } from 'react';
import { Plus, LogOut, TrendingUp, Calendar, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { HealthEntry } from '../types';
import EntryCard from './EntryCard';
import EntryDetail from './EntryDetail';
import EntryForm from './EntryForm';
import AISuggestions from './AISuggestions';
import { generateHealthSuggestions, analyzeCorrelations } from '../utils/healthAnalysis';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [entries, setEntries] = useState<HealthEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<HealthEntry | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<HealthEntry | undefined>(undefined);

  useEffect(() => {
    const storedEntries = localStorage.getItem('health_journal_entries');
    if (storedEntries) {
      setEntries(JSON.parse(storedEntries));
    }
  }, []);

  const saveEntries = (newEntries: HealthEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem('health_journal_entries', JSON.stringify(newEntries));
  };

  const handleSaveEntry = (entry: HealthEntry) => {
    const existingIndex = entries.findIndex(e => e.id === entry.id);
    let newEntries: HealthEntry[];

    if (existingIndex >= 0) {
      newEntries = [...entries];
      newEntries[existingIndex] = entry;
    } else {
      newEntries = [entry, ...entries];
    }

    newEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    saveEntries(newEntries);
    setIsFormOpen(false);
    setEditingEntry(undefined);
  };

  const handleDeleteEntry = (id: string) => {
    const newEntries = entries.filter(e => e.id !== id);
    saveEntries(newEntries);
    setSelectedEntry(null);
  };

  const handleEditEntry = () => {
    if (selectedEntry) {
      setEditingEntry(selectedEntry);
      setSelectedEntry(null);
      setIsFormOpen(true);
    }
  };

  const calculateStats = () => {
    if (entries.length === 0) return null;

    const last7Days = entries.slice(0, Math.min(7, entries.length));
    const avgEnergy = last7Days.reduce((sum, e) => sum + e.energyLevel, 0) / last7Days.length;
    const avgSleep = last7Days.reduce((sum, e) => sum + e.sleepHours, 0) / last7Days.length;
    const totalExercise = last7Days.reduce((sum, e) => sum + e.exerciseMinutes, 0);

    return {
      avgEnergy: avgEnergy.toFixed(1),
      avgSleep: avgSleep.toFixed(1),
      totalExercise,
      entriesCount: entries.length,
    };
  };

  const stats = calculateStats();

  const suggestions = useMemo(() => generateHealthSuggestions(entries), [entries]);
  const insights = useMemo(() => analyzeCorrelations(entries), [entries]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-green-500 p-2 rounded-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Health Journal
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700 font-medium hidden sm:block">
                {user?.fullName || user?.email}
              </span>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {entries.length > 0 && (
          <AISuggestions suggestions={suggestions} insights={insights} />
        )}

        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Avg Energy</div>
                  <div className="text-3xl font-bold text-blue-600">{stats.avgEnergy}</div>
                  <div className="text-xs text-gray-500 mt-1">Last 7 days</div>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-500">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Avg Sleep</div>
                  <div className="text-3xl font-bold text-indigo-600">{stats.avgSleep}h</div>
                  <div className="text-xs text-gray-500 mt-1">Last 7 days</div>
                </div>
                <TrendingUp className="w-8 h-8 text-indigo-500" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Exercise</div>
                  <div className="text-3xl font-bold text-green-600">{stats.totalExercise}m</div>
                  <div className="text-xs text-gray-500 mt-1">Last 7 days</div>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-cyan-500">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Total Entries</div>
                  <div className="text-3xl font-bold text-cyan-600">{stats.entriesCount}</div>
                  <div className="text-xs text-gray-500 mt-1">All time</div>
                </div>
                <Calendar className="w-8 h-8 text-cyan-500" />
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Your Journal Entries</h2>
          <button
            onClick={() => {
              setEditingEntry(undefined);
              setIsFormOpen(true);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg hover:from-blue-600 hover:to-green-600 transition-all duration-200 shadow-lg hover:shadow-xl font-medium"
          >
            <Plus className="w-5 h-5" />
            New Entry
          </button>
        </div>

        {entries.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <div className="bg-gradient-to-br from-blue-100 to-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Start Your Health Journey</h3>
            <p className="text-gray-600 mb-6">
              Track your daily health metrics, symptoms, and medications all in one place.
            </p>
            <button
              onClick={() => setIsFormOpen(true)}
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg hover:from-blue-600 hover:to-green-600 transition-all duration-200 shadow-lg hover:shadow-xl font-medium"
            >
              <Plus className="w-5 h-5" />
              Create Your First Entry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {entries.map((entry) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                onClick={() => setSelectedEntry(entry)}
              />
            ))}
          </div>
        )}
      </main>

      {isFormOpen && (
        <EntryForm
          entry={editingEntry}
          onSave={handleSaveEntry}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingEntry(undefined);
          }}
        />
      )}

      {selectedEntry && (
        <EntryDetail
          entry={selectedEntry}
          onClose={() => setSelectedEntry(null)}
          onEdit={handleEditEntry}
          onDelete={() => handleDeleteEntry(selectedEntry.id)}
        />
      )}
    </div>
  );
}
