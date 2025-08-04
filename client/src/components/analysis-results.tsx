import { CheckCircle, AlertCircle, XCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import PreviewCards from "./preview-cards";
import MetaTagAnalysis from "./meta-tag-analysis";
import Recommendations from "./recommendations";
import { SeoAnalysisResult } from "@/types/seo";

interface AnalysisResultsProps {
  result: SeoAnalysisResult;
}

export default function AnalysisResults({ result }: AnalysisResultsProps) {
  const getStatusIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="w-8 h-8 text-brand-green" />;
    if (score >= 50) return <AlertCircle className="w-8 h-8 text-brand-amber" />;
    return <XCircle className="w-8 h-8 text-brand-red" />;
  };

  const getStatusText = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Fair";
    return "Needs work";
  };

  const getStatusColor = (score: number) => {
    if (score >= 80) return "text-brand-green";
    if (score >= 50) return "text-brand-amber";
    return "text-brand-red";
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.round(diffMs / 60000);
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? '' : 's'} ago`;
    const diffHours = Math.round(diffMins / 60);
    return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
  };

  return (
    <div className="space-y-8">
      {/* Overview Score Card */}
      <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <CardContent className="p-0">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">SEO Score Overview</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Analyzed {formatTime(result.analyzedAt)}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-brand-green/10 rounded-full flex items-center justify-center mb-3">
                <span className={`text-2xl font-bold ${getStatusColor(result.score.overall)}`}>
                  {result.score.overall}
                </span>
              </div>
              <h4 className="font-medium text-gray-900">Overall Score</h4>
              <p className="text-sm text-gray-500">{getStatusText(result.score.overall)}</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-3">
                {getStatusIcon(result.score.basicTags)}
              </div>
              <h4 className="font-medium text-gray-900">Basic Tags</h4>
              <p className={`text-sm ${getStatusColor(result.score.basicTags)}`}>
                {result.score.basicTags}% complete
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-3">
                {getStatusIcon(result.score.openGraph)}
              </div>
              <h4 className="font-medium text-gray-900">Open Graph</h4>
              <p className={`text-sm ${getStatusColor(result.score.openGraph)}`}>
                {result.score.openGraph}% complete
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-3">
                {getStatusIcon(result.score.twitterCards)}
              </div>
              <h4 className="font-medium text-gray-900">Twitter Cards</h4>
              <p className={`text-sm ${getStatusColor(result.score.twitterCards)}`}>
                {result.score.twitterCards}% complete
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <PreviewCards result={result} />
      <MetaTagAnalysis result={result} />
      <Recommendations recommendations={result.recommendations} />
    </div>
  );
}
