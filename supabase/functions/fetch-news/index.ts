import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('NEWSAPI_KEY');
    if (!apiKey) {
      throw new Error('NEWSAPI_KEY is not configured');
    }

    const url = 'https://newsapi.org/v2/everything?q=AI&language=en&sortBy=publishedAt&pageSize=20';

    const response = await fetch(url, {
      headers: { 'X-Api-Key': apiKey },
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`NewsAPI request failed [${response.status}]: ${errorBody}`);
    }

    const data = await response.json();

    // Normalize articles to our TrendItem format
    const items = (data.articles || []).map((article: any, index: number) => ({
      id: `news-${index}-${Date.now()}`,
      title: article.title || 'Untitled',
      url: article.url || article.link || '',
      source: article.source?.name || 'Unknown',
      date: article.publishedAt || new Date().toISOString(),
      snippet: article.description || undefined,
    }));

    return new Response(JSON.stringify({ items }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error fetching news:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
