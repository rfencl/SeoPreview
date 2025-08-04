export interface SeoAnalysisResult {
  url: string;
  title?: string;
  description?: string;
  metaTags?: Record<string, string>;
  openGraphTags?: Record<string, string>;
  twitterTags?: Record<string, string>;
  score: {
    overall: number;
    basicTags: number;
    openGraph: number;
    twitterCards: number;
  };
  recommendations: Recommendation[];
  analyzedAt: string;
}

export interface Recommendation {
  type: 'error' | 'warning' | 'success';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

export interface MetaTag {
  name: string;
  content?: string;
  status: 'good' | 'warning' | 'missing' | 'too_short' | 'too_long';
  statusText: string;
}
