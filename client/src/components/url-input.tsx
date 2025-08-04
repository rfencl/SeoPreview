import { useState } from "react";
import { Globe, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { SeoAnalysisResult } from "@/types/seo";

interface UrlInputProps {
  onAnalysisStart: () => void;
  onAnalysisComplete: (result: SeoAnalysisResult) => void;
  isLoading: boolean;
}

export default function UrlInput({ onAnalysisStart, onAnalysisComplete, isLoading }: UrlInputProps) {
  const [url, setUrl] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    onAnalysisStart();

    try {
      const response = await apiRequest("POST", "/api/analyze", { url: url.trim() });
      const result = await response.json();
      onAnalysisComplete(result);
      
      toast({
        title: "Analysis complete",
        description: "Website has been successfully analyzed for SEO optimization.",
      });
    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        title: "Analysis failed",
        description: error instanceof Error ? error.message : "Failed to analyze website. Please check the URL and try again.",
        variant: "destructive",
      });
      onAnalysisComplete({
        url: url.trim(),
        score: { overall: 0, basicTags: 0, openGraph: 0, twitterCards: 0 },
        recommendations: [],
        analyzedAt: new Date().toISOString(),
      });
    }
  };

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-6 sm:mb-8">
      <CardContent className="max-w-2xl mx-auto p-0">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 text-center mb-2">Analyze Website SEO</h2>
        <p className="text-sm sm:text-base text-gray-600 text-center mb-4 sm:mb-6">Enter a URL to analyze its meta tags and SEO optimization</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Mobile-first responsive input */}
          <div className="flex flex-col sm:flex-row sm:relative gap-3 sm:gap-0">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
              </div>
              <Input
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="pl-9 sm:pl-10 sm:pr-28 py-3 text-base sm:text-lg w-full"
                required
                disabled={isLoading}
              />
            </div>
            <div className="sm:absolute sm:inset-y-0 sm:right-0 sm:pr-2 flex items-center">
              <Button 
                type="submit" 
                disabled={isLoading || !url.trim()}
                className="bg-brand-blue text-white hover:bg-blue-700 font-medium w-full sm:w-auto px-4 sm:px-6 py-3 transition-colors"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    <span className="hidden sm:inline">Analyzing</span>
                    <span className="sm:hidden">Loading...</span>
                  </>
                ) : (
                  "Analyze"
                )}
              </Button>
            </div>
          </div>
        </form>

        {isLoading && (
          <div className="mt-4 sm:mt-6 text-center">
            <div className="inline-flex items-center space-x-3">
              <div className="animate-spin rounded-full h-5 w-5 sm:h-6 sm:w-6 border-b-2 border-brand-blue"></div>
              <span className="text-sm sm:text-base text-gray-600">Fetching and analyzing website...</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
