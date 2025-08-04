import { Search, Facebook, Twitter, Linkedin, Globe, ChevronDown, Check, Image } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SeoAnalysisResult } from "@/types/seo";

interface PreviewCardsProps {
  result: SeoAnalysisResult;
}

export default function PreviewCards({ result }: PreviewCardsProps) {
  const { title, description, url, openGraphTags, twitterTags } = result;
  
  const domain = new URL(url).hostname;
  const titleLength = title?.length || 0;
  const descriptionLength = description?.length || 0;

  const getTitleColor = (length: number) => {
    if (length >= 50 && length <= 60) return "text-brand-green";
    if (length >= 30 && length < 50 || length > 60 && length <= 70) return "text-brand-amber";
    return "text-brand-red";
  };

  const getDescriptionColor = (length: number) => {
    if (length >= 150 && length <= 160) return "text-brand-green";
    if (length >= 120 && length < 150 || length > 160 && length <= 180) return "text-brand-amber";
    return "text-brand-red";
  };

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <CardContent className="p-0">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">Social Media Previews</h3>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8">
          {/* Google Search Preview */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-medium text-gray-900 flex items-center">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
              Google Search Preview
            </h4>
            <div className="border rounded-lg p-3 sm:p-4 bg-gray-50">
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-xs sm:text-sm">
                  <div className="w-3 h-3 sm:w-4 sm:h-4 bg-gray-300 rounded-full flex-shrink-0"></div>
                  <span className="text-green-700 truncate">{url}</span>
                  <ChevronDown className="w-3 h-3 text-gray-400 flex-shrink-0" />
                </div>
                <h5 className="text-lg sm:text-xl text-blue-600 hover:underline cursor-pointer leading-tight">
                  {title || "Untitled Page"}
                </h5>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {description || "No meta description available for this page."}
                </p>
                <div className="flex items-center space-x-2 sm:space-x-4 text-xs text-gray-500 mt-2">
                  <span>4 days ago</span>
                  <span>•</span>
                  <span>Mobile-friendly</span>
                </div>
              </div>
            </div>
            {/* Character count indicators */}
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Title length:</span>
                <span className="font-medium">
                  <span className={getTitleColor(titleLength)}>{titleLength}</span>/60 characters
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Description length:</span>
                <span className="font-medium">
                  <span className={getDescriptionColor(descriptionLength)}>{descriptionLength}</span>/160 characters
                </span>
              </div>
            </div>
          </div>

          {/* Facebook Preview */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-medium text-gray-900 flex items-center">
              <Facebook className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
              Facebook Preview
            </h4>
            <div className="border rounded-lg overflow-hidden bg-white">
              {/* Facebook post header */}
              <div className="p-3 border-b bg-gray-50">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex-shrink-0"></div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm">John Smith</p>
                    <p className="text-xs text-gray-500 flex items-center">
                      2 hours ago • <Globe className="w-3 h-3 ml-1" />
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-sm">Check out this amazing website!</p>
              </div>
              
              {/* Facebook card preview */}
              <div className="border-t">
                <div className="aspect-video bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
                  <Image className="w-10 h-10 sm:w-12 sm:h-12 text-white opacity-60" />
                </div>
                <div className="p-3">
                  <p className="text-xs text-gray-500 uppercase tracking-wide truncate">{domain}</p>
                  <h5 className="font-semibold text-gray-900 mt-1 leading-tight">
                    {openGraphTags?.["og:title"] || title || "Untitled Page"}
                  </h5>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                    {openGraphTags?.["og:description"] || description || "No description available."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Twitter Preview */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-medium text-gray-900 flex items-center">
              <Twitter className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
              Twitter/X Preview
            </h4>
            <div className="border rounded-xl overflow-hidden bg-white">
              {/* Twitter post header */}
              <div className="p-3 sm:p-4 border-b">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-400 rounded-full flex-shrink-0"></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center space-x-1">
                      <p className="font-bold text-sm">Jane Doe</p>
                      <div className="w-4 h-4 bg-blue-400 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <p className="text-gray-500 text-sm">@janedoe</p>
                      <span className="text-gray-500">·</span>
                      <p className="text-gray-500 text-sm">3h</p>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm">Just found this incredible tool! 🚀</p>
              </div>
              
              {/* Twitter card preview */}
              <div className="border rounded-lg m-3 sm:m-4 overflow-hidden">
                <div className="aspect-video bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center">
                  <Image className="w-10 h-10 sm:w-12 sm:h-12 text-white opacity-60" />
                </div>
                <div className="p-3">
                  <h5 className="font-semibold text-gray-900 leading-tight">
                    {twitterTags?.["twitter:title"] || title || "Untitled Page"}
                  </h5>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                    {twitterTags?.["twitter:description"] || description || "No description available."}
                  </p>
                  <p className="text-xs text-gray-500 mt-2 truncate">🔗 {domain}</p>
                </div>
              </div>
            </div>
          </div>

          {/* LinkedIn Preview */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-medium text-gray-900 flex items-center">
              <Linkedin className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
              LinkedIn Preview
            </h4>
            <div className="border rounded-lg overflow-hidden bg-white">
              {/* LinkedIn post header */}
              <div className="p-3 sm:p-4 border-b">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-700 rounded-full flex-shrink-0"></div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-sm">Marketing Manager</p>
                    <p className="text-gray-500 text-xs">1,234 followers • 2h</p>
                  </div>
                </div>
                <p className="mt-3 text-sm">Excited to share this valuable resource with my network!</p>
              </div>
              
              {/* LinkedIn card preview */}
              <div className="border-t">
                <div className="aspect-video bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                  <Image className="w-10 h-10 sm:w-12 sm:h-12 text-white opacity-60" />
                </div>
                <div className="p-3 sm:p-4">
                  <h5 className="font-semibold text-gray-900 leading-tight">
                    {openGraphTags?.["og:title"] || title || "Untitled Page"}
                  </h5>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                    {openGraphTags?.["og:description"] || description || "No description available."}
                  </p>
                  <p className="text-xs text-gray-500 mt-2 truncate">{domain}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
