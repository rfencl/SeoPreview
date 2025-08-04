import { FileText, Share2, Twitter, CheckCircle, AlertCircle, XCircle, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { SeoAnalysisResult, MetaTag } from "@/types/seo";
import { useState } from "react";

interface MetaTagAnalysisProps {
  result: SeoAnalysisResult;
}

export default function MetaTagAnalysis({ result }: MetaTagAnalysisProps) {
  const { title, description, metaTags, openGraphTags, twitterTags } = result;
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    basic: false,
    openGraph: false,
    twitter: false
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getBasicTags = (): MetaTag[] => {
    const tags: MetaTag[] = [];

    // Title tag
    if (title) {
      const length = title.length;
      let status: MetaTag['status'] = 'good';
      let statusText = 'GOOD';
      
      if (length < 30) {
        status = 'too_short';
        statusText = 'TOO SHORT';
      } else if (length > 60) {
        status = 'too_long';
        statusText = 'TOO LONG';
      }
      
      tags.push({
        name: 'Title Tag',
        content: `<title>${title}</title>`,
        status,
        statusText
      });
    } else {
      tags.push({
        name: 'Title Tag',
        content: 'Not found',
        status: 'missing',
        statusText: 'MISSING'
      });
    }

    // Meta description
    if (description) {
      const length = description.length;
      let status: MetaTag['status'] = 'good';
      let statusText = 'GOOD';
      
      if (length < 120) {
        status = 'too_short';
        statusText = 'TOO SHORT';
      } else if (length > 160) {
        status = 'too_long';
        statusText = 'TOO LONG';
      }
      
      tags.push({
        name: 'Meta Description',
        content: `<meta name="description" content="${description}">`,
        status,
        statusText
      });
    } else {
      tags.push({
        name: 'Meta Description',
        content: 'Not found',
        status: 'missing',
        statusText: 'MISSING'
      });
    }

    // Other meta tags
    const importantTags = ['viewport', 'robots', 'keywords'];
    importantTags.forEach(tagName => {
      const content = metaTags?.[tagName];
      if (content) {
        tags.push({
          name: tagName.charAt(0).toUpperCase() + tagName.slice(1) + ' Meta Tag',
          content: `<meta name="${tagName}" content="${content}">`,
          status: 'good',
          statusText: 'GOOD'
        });
      } else {
        tags.push({
          name: tagName.charAt(0).toUpperCase() + tagName.slice(1) + ' Meta Tag',
          content: 'Not found',
          status: 'missing',
          statusText: 'MISSING'
        });
      }
    });

    return tags;
  };

  const getOpenGraphTags = (): MetaTag[] => {
    const tags: MetaTag[] = [];
    const importantOgTags = ['og:title', 'og:description', 'og:image', 'og:url', 'og:type'];
    
    importantOgTags.forEach(tagName => {
      const content = openGraphTags?.[tagName];
      if (content) {
        let status: MetaTag['status'] = 'good';
        let statusText = 'GOOD';
        
        if (tagName === 'og:description' && content.length < 100) {
          status = 'too_short';
          statusText = 'TOO SHORT';
        }
        
        tags.push({
          name: tagName,
          content: `<meta property="${tagName}" content="${content}">`,
          status,
          statusText
        });
      } else {
        tags.push({
          name: tagName,
          content: 'Not found',
          status: 'missing',
          statusText: 'MISSING'
        });
      }
    });

    return tags;
  };

  const getTwitterTags = (): MetaTag[] => {
    const tags: MetaTag[] = [];
    const importantTwitterTags = ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image'];
    
    importantTwitterTags.forEach(tagName => {
      const content = twitterTags?.[tagName];
      if (content) {
        tags.push({
          name: tagName,
          content: `<meta name="${tagName}" content="${content}">`,
          status: 'good',
          statusText: 'GOOD'
        });
      } else {
        tags.push({
          name: tagName,
          content: 'Not found',
          status: 'missing',
          statusText: 'MISSING'
        });
      }
    });

    return tags;
  };

  const getStatusColor = (status: MetaTag['status']) => {
    switch (status) {
      case 'good': return 'bg-brand-green';
      case 'warning': return 'bg-brand-amber';
      case 'too_short':
      case 'too_long': return 'bg-brand-amber';
      case 'missing': return 'bg-brand-red';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBadgeColor = (status: MetaTag['status']) => {
    switch (status) {
      case 'good': return 'bg-brand-green text-white';
      case 'warning': return 'bg-brand-amber text-white';
      case 'too_short':
      case 'too_long': return 'bg-brand-amber text-white';
      case 'missing': return 'bg-brand-red text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getTagStats = (tags: MetaTag[]) => {
    const total = tags.length;
    const good = tags.filter(tag => tag.status === 'good').length;
    const warnings = tags.filter(tag => tag.status === 'warning' || tag.status === 'too_short' || tag.status === 'too_long').length;
    const missing = tags.filter(tag => tag.status === 'missing').length;
    return { total, good, warnings, missing, percentage: Math.round((good / total) * 100) };
  };

  const getStatusIcon = (percentage: number) => {
    if (percentage >= 80) return <CheckCircle className="w-5 h-5 text-green-600" />;
    if (percentage >= 50) return <AlertCircle className="w-5 h-5 text-amber-600" />;
    return <XCircle className="w-5 h-5 text-red-600" />;
  };

  const renderTagGroup = (title: string, icon: React.ReactNode, tags: MetaTag[], sectionKey: string) => {
    const stats = getTagStats(tags);
    const isExpanded = expandedSections[sectionKey];
    
    return (
      <Collapsible>
        <div className="border rounded-lg overflow-hidden">
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost" 
              className="w-full p-4 sm:p-6 hover:bg-gray-50 flex items-center justify-between"
              onClick={() => toggleSection(sectionKey)}
            >
              <div className="flex items-center space-x-3">
                {icon}
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900 text-sm sm:text-base">{title}</h4>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {stats.good}/{stats.total} optimized • {stats.percentage}% complete
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                {getStatusIcon(stats.percentage)}
                <div className="flex items-center space-x-1">
                  {stats.good > 0 && (
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-xs text-green-600">{stats.good}</span>
                    </div>
                  )}
                  {stats.warnings > 0 && (
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                      <span className="text-xs text-amber-600">{stats.warnings}</span>
                    </div>
                  )}
                  {stats.missing > 0 && (
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-xs text-red-600">{stats.missing}</span>
                    </div>
                  )}
                </div>
                
                <Eye className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
              </div>
            </Button>
          </CollapsibleTrigger>
          
          <CollapsibleContent>
            <div className="px-4 pb-4 sm:px-6 sm:pb-6 border-t bg-gray-50">
              <div className="space-y-3 sm:space-y-4 pt-4">
                {tags.map((tag, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 bg-white rounded-lg space-y-2 sm:space-y-0 shadow-sm">
                    <div className="flex items-start sm:items-center space-x-3 min-w-0 flex-1">
                      <div className={`w-3 h-3 rounded-full flex-shrink-0 mt-1 sm:mt-0 ${getStatusColor(tag.status)}`}></div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-gray-900 text-sm sm:text-base">{tag.name}</p>
                        <p className="text-xs sm:text-sm text-gray-600 font-mono break-all">{tag.content}</p>
                      </div>
                    </div>
                    <Badge className={`px-2 py-1 text-xs rounded-full self-start sm:self-center flex-shrink-0 ${getStatusBadgeColor(tag.status)}`}>
                      {tag.statusText}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>
    );
  };

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg sm:text-xl font-semibold text-gray-900">
          Detailed Meta Tag Analysis
        </CardTitle>
        <p className="text-sm text-gray-600">
          Click on each section to see detailed tag information and recommendations
        </p>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          {renderTagGroup(
            "Basic SEO Tags",
            <FileText className="w-5 h-5 text-blue-600" />,
            getBasicTags(),
            "basic"
          )}

          {renderTagGroup(
            "Open Graph Tags",
            <Share2 className="w-5 h-5 text-purple-600" />,
            getOpenGraphTags(),
            "openGraph"
          )}

          {renderTagGroup(
            "Twitter Card Tags",
            <Twitter className="w-5 h-5 text-sky-600" />,
            getTwitterTags(),
            "twitter"
          )}
        </div>
      </CardContent>
    </Card>
  );
}
