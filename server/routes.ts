import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import * as cheerio from "cheerio";

const analyzeUrlSchema = z.object({
  url: z.string().url(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Analyze URL endpoint
  app.post("/api/analyze", async (req, res) => {
    try {
      const { url } = analyzeUrlSchema.parse(req.body);
      
      // Normalize URL
      const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;
      
      // Fetch HTML
      const response = await fetch(normalizedUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; SEO-Analyzer/1.0)',
        },
        timeout: 10000,
      });
      
      if (!response.ok) {
        return res.status(400).json({ 
          message: `Failed to fetch website: ${response.status} ${response.statusText}` 
        });
      }
      
      const html = await response.text();
      const $ = cheerio.load(html);
      
      // Extract meta tags
      const title = $('title').text() || $('meta[property="og:title"]').attr('content') || '';
      const description = $('meta[name="description"]').attr('content') || 
                         $('meta[property="og:description"]').attr('content') || '';
      
      // Basic meta tags
      const metaTags: Record<string, string> = {};
      $('meta').each((_, element) => {
        const name = $(element).attr('name') || $(element).attr('property');
        const content = $(element).attr('content');
        if (name && content) {
          metaTags[name] = content;
        }
      });
      
      // Open Graph tags
      const openGraphTags: Record<string, string> = {};
      $('meta[property^="og:"]').each((_, element) => {
        const property = $(element).attr('property');
        const content = $(element).attr('content');
        if (property && content) {
          openGraphTags[property] = content;
        }
      });
      
      // Twitter tags
      const twitterTags: Record<string, string> = {};
      $('meta[name^="twitter:"]').each((_, element) => {
        const name = $(element).attr('name');
        const content = $(element).attr('content');
        if (name && content) {
          twitterTags[name] = content;
        }
      });
      
      // Calculate scores
      const basicTagsCount = [
        title,
        description,
        metaTags['viewport'],
        metaTags['keywords'],
        metaTags['robots'],
        metaTags['canonical'] || $('link[rel="canonical"]').attr('href')
      ].filter(Boolean).length;
      
      const openGraphCount = Object.keys(openGraphTags).length;
      const twitterCount = Object.keys(twitterTags).length;
      
      const scores = {
        basicTags: Math.round((basicTagsCount / 6) * 100),
        openGraph: Math.round((openGraphCount / 5) * 100),
        twitterCards: Math.round((twitterCount / 4) * 100),
        overall: 0,
      };
      
      scores.overall = Math.round((scores.basicTags + scores.openGraph + scores.twitterCards) / 3);
      
      // Generate recommendations
      const recommendations: Array<{
        type: 'error' | 'warning' | 'success';
        title: string;
        description: string;
        priority: 'high' | 'medium' | 'low';
      }> = [];
      
      // Title recommendations
      if (!title) {
        recommendations.push({
          type: 'error',
          title: 'Missing title tag',
          description: 'Add a descriptive title tag to improve search engine visibility and user experience.',
          priority: 'high'
        });
      } else if (title.length < 30) {
        recommendations.push({
          type: 'warning',
          title: 'Title tag too short',
          description: `Your title is ${title.length} characters. Aim for 50-60 characters for optimal display in search results.`,
          priority: 'medium'
        });
      } else if (title.length > 60) {
        recommendations.push({
          type: 'warning',
          title: 'Title tag too long',
          description: `Your title is ${title.length} characters. Keep it under 60 characters to prevent truncation in search results.`,
          priority: 'medium'
        });
      } else {
        recommendations.push({
          type: 'success',
          title: 'Great title tag optimization',
          description: `Your title tag is well-optimized with ${title.length} characters and follows best practices.`,
          priority: 'low'
        });
      }
      
      // Description recommendations
      if (!description) {
        recommendations.push({
          type: 'error',
          title: 'Missing meta description',
          description: 'Add a meta description to improve click-through rates from search results.',
          priority: 'high'
        });
      } else if (description.length < 120) {
        recommendations.push({
          type: 'warning',
          title: 'Meta description too short',
          description: `Your description is ${description.length} characters. Aim for 150-160 characters for better search result display.`,
          priority: 'medium'
        });
      } else if (description.length > 160) {
        recommendations.push({
          type: 'warning',
          title: 'Meta description too long',
          description: `Your description is ${description.length} characters. Keep it under 160 characters to prevent truncation.`,
          priority: 'medium'
        });
      }
      
      // Open Graph recommendations
      if (!openGraphTags['og:title']) {
        recommendations.push({
          type: 'warning',
          title: 'Missing Open Graph title',
          description: 'Add og:title to improve how your content appears when shared on social media.',
          priority: 'medium'
        });
      }
      
      if (!openGraphTags['og:description']) {
        recommendations.push({
          type: 'warning',
          title: 'Missing Open Graph description',
          description: 'Add og:description to provide context when your content is shared on social media.',
          priority: 'medium'
        });
      }
      
      if (!openGraphTags['og:image']) {
        recommendations.push({
          type: 'error',
          title: 'Missing Open Graph image',
          description: 'Add og:image to ensure your content displays with an attractive image when shared.',
          priority: 'high'
        });
      }
      
      // Twitter Card recommendations
      if (!twitterTags['twitter:card']) {
        recommendations.push({
          type: 'error',
          title: 'Add Twitter Card meta tags',
          description: 'Twitter Cards are missing. Add twitter:card, twitter:title, twitter:description, and twitter:image to improve social sharing.',
          priority: 'high'
        });
      }
      
      const analysisResult = {
        url: normalizedUrl,
        title,
        description,
        metaTags,
        openGraphTags,
        twitterTags,
        score: scores,
        recommendations,
        analyzedAt: new Date().toISOString(),
      };
      
      // Store analysis
      await storage.createSeoAnalysis({
        url: normalizedUrl,
        title,
        description,
        metaTags,
        openGraphTags,
        twitterTags,
        score: JSON.stringify(scores),
        recommendations,
      });
      
      res.json(analysisResult);
    } catch (error) {
      console.error('Analysis error:', error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: 'Invalid URL provided' });
      }
      res.status(500).json({ 
        message: error instanceof Error ? error.message : 'Failed to analyze website' 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
