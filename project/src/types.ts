export interface HealthEntry {
  id: string;
  date: string;
  mood: 'great' | 'good' | 'okay' | 'bad' | 'terrible' | '';
  energyLevel: number;
  sleepHours: number;
  waterIntake: number;
  exerciseMinutes: number;
  notes: string;
  symptoms: Symptom[];
  medications: Medication[];
}

export interface Symptom {
  id: string;
  name: string;
  severity: number;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  takenAt: string;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
}
