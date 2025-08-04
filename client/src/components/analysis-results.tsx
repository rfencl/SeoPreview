import { CheckCircle, AlertCircle, XCircle, Share2, FileText } from "lucide-react";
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
    <div className="space-y-6 sm:space-y-8">
      {/* Overview Score Card */}
      <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
        <CardContent className="p-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 space-y-2 sm:space-y-0">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900">SEO Score Overview</h3>
            <div className="flex items-center space-x-2">
              <span className="text-xs sm:text-sm text-gray-500">Analyzed {formatTime(result.analyzedAt)}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-brand-green/10 rounded-full flex items-center justify-center mb-2 sm:mb-3">
                <span className={`text-xl sm:text-2xl font-bold ${getStatusColor(result.score.overall)}`}>
                  {result.score.overall}
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-medium text-gray-900">Overall Score</h4>
              <p className="text-xs sm:text-sm text-gray-500">{getStatusText(result.score.overall)}</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-2 sm:mb-3">
                {getStatusIcon(result.score.basicTags)}
              </div>
              <h4 className="text-sm sm:text-base font-medium text-gray-900">Basic Tags</h4>
              <p className={`text-xs sm:text-sm ${getStatusColor(result.score.basicTags)}`}>
                {result.score.basicTags}% complete
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-2 sm:mb-3">
                {getStatusIcon(result.score.openGraph)}
              </div>
              <h4 className="text-sm sm:text-base font-medium text-gray-900">Open Graph</h4>
              <p className={`text-xs sm:text-sm ${getStatusColor(result.score.openGraph)}`}>
                {result.score.openGraph}% complete
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-2 sm:mb-3">
                {getStatusIcon(result.score.twitterCards)}
              </div>
              <h4 className="text-sm sm:text-base font-medium text-gray-900">Twitter Cards</h4>
              <p className={`text-xs sm:text-sm ${getStatusColor(result.score.twitterCards)}`}>
                {result.score.twitterCards}% complete
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Basic SEO Summary */}
        <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
          <CardContent className="p-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900">Basic SEO</h4>
              </div>
              <span className={`text-sm font-medium ${getStatusColor(result.score.basicTags)}`}>
                {result.score.basicTags}%
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              Essential meta tags for search engines
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Title Tag</span>
                <span className={result.title ? "text-green-600" : "text-red-600"}>
                  {result.title ? "✓" : "✗"}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Meta Description</span>
                <span className={result.description ? "text-green-600" : "text-red-600"}>
                  {result.description ? "✓" : "✗"}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Viewport Tag</span>
                <span className={result.metaTags?.viewport ? "text-green-600" : "text-red-600"}>
                  {result.metaTags?.viewport ? "✓" : "✗"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Social Media Summary */}
        <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
          <CardContent className="p-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Share2 className="w-4 h-4 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900">Social Media</h4>
              </div>
              <span className={`text-sm font-medium ${getStatusColor(result.score.openGraph)}`}>
                {result.score.openGraph}%
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              How your content appears when shared
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Facebook/LinkedIn</span>
                <span className={result.openGraphTags && Object.keys(result.openGraphTags).length > 0 ? "text-green-600" : "text-red-600"}>
                  {result.openGraphTags && Object.keys(result.openGraphTags).length > 0 ? "✓" : "✗"}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Twitter/X Cards</span>
                <span className={result.twitterTags && Object.keys(result.twitterTags).length > 0 ? "text-green-600" : "text-red-600"}>
                  {result.twitterTags && Object.keys(result.twitterTags).length > 0 ? "✓" : "✗"}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Image Optimization</span>
                <span className={result.openGraphTags?.['og:image'] ? "text-green-600" : "text-amber-500"}>
                  {result.openGraphTags?.['og:image'] ? "✓" : "~"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SEO Health Summary */}
        <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
          <CardContent className="p-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900">SEO Health</h4>
              </div>
              <span className={`text-sm font-medium ${getStatusColor(result.score.overall)}`}>
                {getStatusText(result.score.overall)}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              Overall optimization status
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Critical Issues</span>
                <span className={result.recommendations.filter(r => r.priority === 'high').length === 0 ? "text-green-600" : "text-red-600"}>
                  {result.recommendations.filter(r => r.priority === 'high').length === 0 ? "None" : result.recommendations.filter(r => r.priority === 'high').length}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Improvements</span>
                <span className="text-amber-600">
                  {result.recommendations.filter(r => r.priority === 'medium').length}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Suggestions</span>
                <span className="text-blue-600">
                  {result.recommendations.filter(r => r.priority === 'low').length}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <PreviewCards result={result} />
      <MetaTagAnalysis result={result} />
      <Recommendations recommendations={result.recommendations} />
    </div>
  );
}
