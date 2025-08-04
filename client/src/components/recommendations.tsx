import { Lightbulb, AlertCircle, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
      <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
        <CardContent className="p-0">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6 flex items-center">
            <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-brand-amber" />
            SEO Recommendations
          </h3>
          <div className="text-center py-6 sm:py-8">
            <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-brand-green mx-auto mb-3 sm:mb-4" />
            <p className="text-sm sm:text-base text-gray-600">Great job! No major SEO issues found.</p>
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

  // Group recommendations by priority
  const highPriority = sortedRecommendations.filter(r => r.priority === 'high');
  const mediumPriority = sortedRecommendations.filter(r => r.priority === 'medium');
  const lowPriority = sortedRecommendations.filter(r => r.priority === 'low');

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg sm:text-xl font-semibold text-gray-900 flex items-center">
            <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-blue-600" />
            SEO Recommendations
          </CardTitle>
          <div className="flex items-center space-x-2">
            {highPriority.length > 0 && <Badge variant="destructive" className="text-xs">{highPriority.length} Critical</Badge>}
            {mediumPriority.length > 0 && <Badge variant="secondary" className="text-xs bg-amber-100 text-amber-800">{mediumPriority.length} Medium</Badge>}
            {lowPriority.length > 0 && <Badge variant="outline" className="text-xs">{lowPriority.length} Low</Badge>}
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Actionable steps to improve your SEO performance
        </p>
      </CardHeader>
      <CardContent className="pt-0">
        
        <div className="space-y-3 sm:space-y-4">
          {sortedRecommendations.map((recommendation, index) => (
            <div 
              key={index} 
              className={`border-l-4 p-3 sm:p-4 rounded-r-lg ${getBorderColor(recommendation.type)}`}
            >
              <div className="flex items-start space-x-3">
                {getIcon(recommendation.type)}
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 text-sm sm:text-base leading-tight">{recommendation.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{recommendation.description}</p>
                  {recommendation.type === 'error' && (
                    <div className="mt-2">
                      <button className="text-xs sm:text-sm text-brand-blue hover:underline transition-colors">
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
