import { Sparkles, AlertTriangle, Info, CheckCircle, Lightbulb, TrendingUp } from 'lucide-react';
import { HealthSuggestion } from '../utils/healthAnalysis';

interface AISuggestionsProps {
  suggestions: HealthSuggestion[];
  insights: string[];
}

export default function AISuggestions({ suggestions, insights }: AISuggestionsProps) {
  const getIcon = (type: HealthSuggestion['type']) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'tip':
        return <Lightbulb className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getColors = (type: HealthSuggestion['type']) => {
    switch (type) {
      case 'warning':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'tip':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  const getIconColor = (type: HealthSuggestion['type']) => {
    switch (type) {
      case 'warning':
        return 'text-red-500';
      case 'success':
        return 'text-green-500';
      case 'tip':
        return 'text-yellow-500';
      default:
        return 'text-blue-500';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-gradient-to-br from-blue-500 to-green-500 p-2 rounded-lg">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">AI Health Insights</h2>
      </div>

      <p className="text-gray-600 mb-6">
        Based on your recent health data, here are personalized suggestions to optimize your wellness:
      </p>

      <div className="space-y-3 mb-6">
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.id}
            className={`border rounded-lg p-4 ${getColors(suggestion.type)} transition-all hover:shadow-md`}
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 ${getIconColor(suggestion.type)}`}>
                {getIcon(suggestion.type)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium leading-relaxed">
                  {suggestion.message}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {insights.length > 0 && (
        <div className="border-t border-gray-200 pt-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-bold text-gray-800">Pattern Analysis</h3>
          </div>
          <div className="space-y-2">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-100 rounded-lg p-3"
              >
                <p className="text-sm text-gray-700 leading-relaxed">{insight}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 bg-gradient-to-r from-blue-50 to-green-50 border border-blue-100 rounded-lg p-4">
        <p className="text-xs text-gray-600 leading-relaxed">
          <strong>Note:</strong> These suggestions are based on general health guidelines and patterns in your data.
          They are not medical advice. Always consult with a healthcare professional for personalized medical guidance.
        </p>
      </div>
    </div>
  );
}
