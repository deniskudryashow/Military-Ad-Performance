
import React from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

interface AIInsightsProps {
  insights: string | null;
  loading: boolean;
}

const AIInsights: React.FC<AIInsightsProps> = ({ insights, loading }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
      <div className="flex items-center space-x-2 mb-4">
        <Sparkles className="w-5 h-5 text-indigo-200" />
        <h3 className="text-lg font-semibold">Gemini Performance Analysis</h3>
      </div>
      
      {loading ? (
        <div className="flex flex-col items-center justify-center py-8 space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-200" />
          <p className="text-indigo-100 text-sm font-medium">Crunching campaign numbers...</p>
        </div>
      ) : insights ? (
        <div className="prose prose-invert prose-sm max-w-none">
          <div className="whitespace-pre-wrap leading-relaxed text-indigo-50">
            {insights}
          </div>
        </div>
      ) : (
        <p className="text-indigo-200 italic">No analysis available at this time.</p>
      )}
    </div>
  );
};

export default AIInsights;
