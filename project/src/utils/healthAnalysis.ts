import { HealthEntry } from '../types';

export interface HealthSuggestion {
  id: string;
  type: 'warning' | 'info' | 'success' | 'tip';
  category: 'sleep' | 'exercise' | 'hydration' | 'energy' | 'mood' | 'symptoms' | 'general';
  message: string;
  priority: number;
}

export function generateHealthSuggestions(entries: HealthEntry[]): HealthSuggestion[] {
  const suggestions: HealthSuggestion[] = [];
  let idCounter = 0;

  if (entries.length === 0) {
    return [
      {
        id: String(idCounter++),
        type: 'info',
        category: 'general',
        message: 'Start tracking your daily health metrics to receive personalized insights and recommendations.',
        priority: 1,
      },
      {
        id: String(idCounter++),
        type: 'tip',
        category: 'general',
        message: 'Consistency is key! Try to log an entry every day to identify patterns in your health.',
        priority: 2,
      },
    ];
  }

  const recentEntries = entries.slice(0, 7);
  const avgEnergy = recentEntries.reduce((sum, e) => sum + e.energyLevel, 0) / recentEntries.length;
  const avgSleep = recentEntries.reduce((sum, e) => sum + e.sleepHours, 0) / recentEntries.length;
  const avgWater = recentEntries.reduce((sum, e) => sum + e.waterIntake, 0) / recentEntries.length;
  const avgExercise = recentEntries.reduce((sum, e) => sum + e.exerciseMinutes, 0) / recentEntries.length;

  const allSymptoms = recentEntries.flatMap(e => e.symptoms);
  const symptomFrequency = new Map<string, { count: number; avgSeverity: number }>();

  allSymptoms.forEach(s => {
    const existing = symptomFrequency.get(s.name);
    if (existing) {
      existing.count++;
      existing.avgSeverity = (existing.avgSeverity * (existing.count - 1) + s.severity) / existing.count;
    } else {
      symptomFrequency.set(s.name, { count: 1, avgSeverity: s.severity });
    }
  });

  if (avgSleep < 6) {
    suggestions.push({
      id: String(idCounter++),
      type: 'warning',
      category: 'sleep',
      message: `You're averaging only ${avgSleep.toFixed(1)} hours of sleep. This is significantly below the recommended 7-9 hours and may affect your health, mood, and cognitive function.`,
      priority: 1,
    });
  } else if (avgSleep < 7) {
    suggestions.push({
      id: String(idCounter++),
      type: 'info',
      category: 'sleep',
      message: `You're averaging ${avgSleep.toFixed(1)} hours of sleep. Try to get at least 7 hours for optimal health and energy levels.`,
      priority: 2,
    });
  } else if (avgSleep > 9) {
    suggestions.push({
      id: String(idCounter++),
      type: 'info',
      category: 'sleep',
      message: `You're sleeping ${avgSleep.toFixed(1)} hours on average. While rest is important, excessive sleep might indicate underlying issues - consider consulting a healthcare provider.`,
      priority: 2,
    });
  } else {
    suggestions.push({
      id: String(idCounter++),
      type: 'success',
      category: 'sleep',
      message: `Excellent sleep pattern! You're averaging ${avgSleep.toFixed(1)} hours, which is within the optimal range.`,
      priority: 4,
    });
  }

  if (avgWater < 40) {
    suggestions.push({
      id: String(idCounter++),
      type: 'warning',
      category: 'hydration',
      message: `Your water intake is very low at ${Math.round(avgWater)}oz daily. Dehydration can cause fatigue, headaches, and reduced cognitive function. Aim for at least 64oz (8 glasses) per day.`,
      priority: 1,
    });
  } else if (avgWater < 64) {
    suggestions.push({
      id: String(idCounter++),
      type: 'info',
      category: 'hydration',
      message: `You're drinking ${Math.round(avgWater)}oz of water daily. Try to increase to at least 64oz for better hydration and overall health.`,
      priority: 2,
    });
  } else {
    suggestions.push({
      id: String(idCounter++),
      type: 'success',
      category: 'hydration',
      message: `Great hydration! You're averaging ${Math.round(avgWater)}oz of water daily. Keep it up!`,
      priority: 5,
    });
  }

  if (avgExercise < 20) {
    suggestions.push({
      id: String(idCounter++),
      type: 'warning',
      category: 'exercise',
      message: `You're averaging only ${Math.round(avgExercise)} minutes of exercise per day. The WHO recommends at least 150 minutes per week (about 21 minutes daily) for adults.`,
      priority: 1,
    });
  } else if (avgExercise < 30) {
    suggestions.push({
      id: String(idCounter++),
      type: 'info',
      category: 'exercise',
      message: `You're getting ${Math.round(avgExercise)} minutes of exercise daily. Try to increase to 30+ minutes for optimal cardiovascular health.`,
      priority: 2,
    });
  } else if (avgExercise > 120) {
    suggestions.push({
      id: String(idCounter++),
      type: 'info',
      category: 'exercise',
      message: `You're very active with ${Math.round(avgExercise)} minutes of daily exercise! Remember to balance intense workouts with adequate rest and recovery to prevent burnout and injury.`,
      priority: 3,
    });
  } else {
    suggestions.push({
      id: String(idCounter++),
      type: 'success',
      category: 'exercise',
      message: `Excellent activity level! You're averaging ${Math.round(avgExercise)} minutes of exercise per day.`,
      priority: 5,
    });
  }

  if (avgEnergy < 4) {
    suggestions.push({
      id: String(idCounter++),
      type: 'warning',
      category: 'energy',
      message: `Your energy levels are consistently low (${avgEnergy.toFixed(1)}/10). Focus on improving sleep quality, staying hydrated, eating balanced meals, and consider checking with a doctor to rule out deficiencies.`,
      priority: 1,
    });
  } else if (avgEnergy < 6) {
    suggestions.push({
      id: String(idCounter++),
      type: 'info',
      category: 'energy',
      message: `Your energy levels are below optimal (${avgEnergy.toFixed(1)}/10). Regular exercise, quality sleep, and proper nutrition can help boost your energy.`,
      priority: 2,
    });
  } else if (avgEnergy >= 7) {
    suggestions.push({
      id: String(idCounter++),
      type: 'success',
      category: 'energy',
      message: `Your energy levels are excellent (${avgEnergy.toFixed(1)}/10)! Keep maintaining your healthy habits.`,
      priority: 5,
    });
  }

  const moodCounts = recentEntries.reduce((acc, e) => {
    if (e.mood) acc[e.mood] = (acc[e.mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const negativeCount = (moodCounts['bad'] || 0) + (moodCounts['terrible'] || 0);
  const positiveCount = (moodCounts['great'] || 0) + (moodCounts['good'] || 0);

  if (negativeCount >= 4) {
    suggestions.push({
      id: String(idCounter++),
      type: 'warning',
      category: 'mood',
      message: `You've experienced negative moods on ${negativeCount} of the last ${recentEntries.length} days. Consider reaching out to a mental health professional or trusted friend for support.`,
      priority: 1,
    });
  } else if (negativeCount >= 2) {
    suggestions.push({
      id: String(idCounter++),
      type: 'info',
      category: 'mood',
      message: `You've had some challenging days recently. Self-care activities, talking to loved ones, or professional support can help improve your mood.`,
      priority: 2,
    });
  } else if (positiveCount >= 5) {
    suggestions.push({
      id: String(idCounter++),
      type: 'success',
      category: 'mood',
      message: `Your mood has been consistently positive! Whatever you're doing is working - keep it up!`,
      priority: 5,
    });
  }

  if (symptomFrequency.size > 0) {
    const sortedSymptoms = Array.from(symptomFrequency.entries())
      .sort((a, b) => b[1].count - a[1].count);

    const mostCommon = sortedSymptoms[0];
    if (mostCommon[1].count >= 3) {
      suggestions.push({
        id: String(idCounter++),
        type: 'warning',
        category: 'symptoms',
        message: `You've reported '${mostCommon[0]}' ${mostCommon[1].count} times in the past week with an average severity of ${mostCommon[1].avgSeverity.toFixed(1)}/10. Consider consulting a healthcare provider.`,
        priority: 1,
      });
    }

    const highSeveritySymptoms = sortedSymptoms.filter(([_, data]) => data.avgSeverity >= 7);
    if (highSeveritySymptoms.length > 0 && mostCommon[1].count < 3) {
      suggestions.push({
        id: String(idCounter++),
        type: 'warning',
        category: 'symptoms',
        message: `You've reported high-severity symptoms recently. If they persist or worsen, please seek medical attention.`,
        priority: 1,
      });
    }
  }

  const lowEnergyDays = recentEntries.filter(e => e.energyLevel < 5 && e.sleepHours < 7);
  if (lowEnergyDays.length >= 3) {
    suggestions.push({
      id: String(idCounter++),
      type: 'info',
      category: 'general',
      message: `Low energy is strongly correlating with insufficient sleep in your data. Prioritizing 7-8 hours of sleep could significantly improve your energy levels.`,
      priority: 2,
    });
  }

  const highActivityDays = recentEntries.filter(e => e.exerciseMinutes > 60);
  if (highActivityDays.length >= 4 && avgSleep < 8) {
    suggestions.push({
      id: String(idCounter++),
      type: 'info',
      category: 'general',
      message: `You're exercising regularly but averaging only ${avgSleep.toFixed(1)} hours of sleep. Active individuals need 7-9 hours for proper recovery and muscle repair.`,
      priority: 2,
    });
  }

  const dehydratedDays = recentEntries.filter(e => e.waterIntake < 40 && e.energyLevel < 5);
  if (dehydratedDays.length >= 2) {
    suggestions.push({
      id: String(idCounter++),
      type: 'info',
      category: 'general',
      message: `Low energy often occurs on days when you drink less water. Staying hydrated throughout the day can help maintain energy levels.`,
      priority: 3,
    });
  }

  if (entries.length >= 7 && entries.length < 14) {
    suggestions.push({
      id: String(idCounter++),
      type: 'tip',
      category: 'general',
      message: `Great job tracking for ${entries.length} days! Keep it up to see longer-term trends and more personalized insights.`,
      priority: 4,
    });
  } else if (entries.length >= 30) {
    suggestions.push({
      id: String(idCounter++),
      type: 'success',
      category: 'general',
      message: `Amazing commitment! You've tracked ${entries.length} days. This consistent data helps you understand your health patterns better.`,
      priority: 4,
    });
  }

  return suggestions.sort((a, b) => a.priority - b.priority).slice(0, 6);
}

export function analyzeCorrelations(entries: HealthEntry[]): string[] {
  const insights: string[] = [];

  if (entries.length < 5) return insights;

  const correlationData = entries.map(e => ({
    sleep: e.sleepHours,
    energy: e.energyLevel,
    exercise: e.exerciseMinutes,
    water: e.waterIntake,
  }));

  const avgSleep = correlationData.reduce((sum, d) => sum + d.sleep, 0) / correlationData.length;
  const highEnergyDays = correlationData.filter(d => d.energy >= 7);
  const lowEnergyDays = correlationData.filter(d => d.energy <= 4);

  if (highEnergyDays.length >= 2) {
    const avgSleepHighEnergy = highEnergyDays.reduce((sum, d) => sum + d.sleep, 0) / highEnergyDays.length;
    if (avgSleepHighEnergy > avgSleep + 0.5) {
      insights.push(`On your high-energy days, you sleep an average of ${avgSleepHighEnergy.toFixed(1)} hours - that's ${(avgSleepHighEnergy - avgSleep).toFixed(1)} hours more than your average!`);
    }
  }

  if (lowEnergyDays.length >= 2) {
    const avgWaterLowEnergy = lowEnergyDays.reduce((sum, d) => sum + d.water, 0) / lowEnergyDays.length;
    const avgWaterTotal = correlationData.reduce((sum, d) => sum + d.water, 0) / correlationData.length;
    if (avgWaterLowEnergy < avgWaterTotal - 10) {
      insights.push(`You tend to drink less water on low-energy days. Try staying hydrated to maintain energy levels.`);
    }
  }

  return insights;
}
