import { FileText, Share2, Twitter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SeoAnalysisResult, MetaTag } from "@/types/seo";

interface MetaTagAnalysisProps {
  result: SeoAnalysisResult;
}

export default function MetaTagAnalysis({ result }: MetaTagAnalysisProps) {
  const { title, description, metaTags, openGraphTags, twitterTags } = result;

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

  const renderTagGroup = (title: string, icon: React.ReactNode, tags: MetaTag[]) => (
    <div className="border rounded-lg p-4">
      <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
        {icon}
        {title}
      </h4>
      
      <div className="space-y-4">
        {tags.map((tag, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${getStatusColor(tag.status)}`}></div>
              <div>
                <p className="font-medium text-gray-900">{tag.name}</p>
                <p className="text-sm text-gray-600 font-mono">{tag.content}</p>
              </div>
            </div>
            <Badge className={`px-2 py-1 text-xs rounded-full ${getStatusBadgeColor(tag.status)}`}>
              {tag.statusText}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <CardContent className="p-0">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Detailed Meta Tag Analysis</h3>
        
        <div className="space-y-6">
          {renderTagGroup(
            "Basic SEO Tags",
            <FileText className="w-5 h-5 mr-2" />,
            getBasicTags()
          )}

          {renderTagGroup(
            "Open Graph Tags",
            <Share2 className="w-5 h-5 mr-2" />,
            getOpenGraphTags()
          )}

          {renderTagGroup(
            "Twitter Card Tags",
            <Twitter className="w-5 h-5 mr-2" />,
            getTwitterTags()
          )}
        </div>
      </CardContent>
    </Card>
  );
}
