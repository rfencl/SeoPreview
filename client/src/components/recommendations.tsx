import { Lightbulb, AlertCircle, AlertTriangle, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Recommendation } from "@/types/seo";

interface RecommendationsProps {
  recommendations: Recommendation[];
}

export default function Recommendations({ recommendations }: RecommendationsProps) {
  const getIcon = (type: Recommendation['type']) => {
    switch (type) {
      case 'error': return <AlertCircle className="w-5 h-5 text-brand-red mt-0.5" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-brand-amber mt-0.5" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-brand-green mt-0.5" />;
      default: return <AlertCircle className="w-5 h-5 text-gray-500 mt-0.5" />;
    }
  };

  const getBorderColor = (type: Recommendation['type']) => {
    switch (type) {
      case 'error': return 'border-brand-red bg-red-50';
      case 'warning': return 'border-brand-amber bg-amber-50';
      case 'success': return 'border-brand-green bg-green-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  if (recommendations.length === 0) {
    return (
      <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <CardContent className="p-0">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Lightbulb className="w-6 h-6 mr-2 text-brand-amber" />
            SEO Recommendations
          </h3>
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-brand-green mx-auto mb-4" />
            <p className="text-gray-600">Great job! No major SEO issues found.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Sort recommendations by priority
  const sortedRecommendations = [...recommendations].sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <CardContent className="p-0">
        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
          <Lightbulb className="w-6 h-6 mr-2 text-brand-amber" />
          SEO Recommendations
        </h3>
        
        <div className="space-y-4">
          {sortedRecommendations.map((recommendation, index) => (
            <div 
              key={index} 
              className={`border-l-4 p-4 rounded-r-lg ${getBorderColor(recommendation.type)}`}
            >
              <div className="flex items-start space-x-3">
                {getIcon(recommendation.type)}
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{recommendation.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{recommendation.description}</p>
                  {recommendation.type === 'error' && (
                    <div className="mt-2">
                      <button className="text-sm text-brand-blue hover:underline">
                        View code example
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
