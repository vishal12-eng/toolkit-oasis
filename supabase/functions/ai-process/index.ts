import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
    if (!GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY is not configured');
      throw new Error('AI service is not configured. Please add your Gemini API key.');
    }

    const body = await req.json();
    const { action, type, imageBase64, prompt, ...otherParams } = body;
    const processType = action || type;
    console.log(`Processing AI action: ${processType}`);

    let systemPrompt = '';
    let userPrompt = '';

    switch (processType) {
      case 'remove-watermark':
        systemPrompt = 'You are an expert at image editing. Describe how to remove the watermark from this image and provide guidance.';
        userPrompt = prompt || 'Analyze this image and describe where the watermark is located and how it could be removed while preserving the underlying content.';
        break;
      
      case 'remove-background':
        systemPrompt = 'You are an expert at image segmentation and background removal.';
        userPrompt = prompt || 'Analyze this image and identify the main subject that should be kept, and the background that should be removed.';
        break;
      
      case 'colorize':
        systemPrompt = 'You are an expert at colorizing black and white images.';
        userPrompt = prompt || 'Analyze this black and white image and suggest appropriate colors for colorization.';
        break;
      
      case 'enhance':
        systemPrompt = 'You are an expert at image enhancement and upscaling.';
        userPrompt = prompt || 'Analyze this image and suggest improvements for clarity, sharpness, and overall quality.';
        break;
      
      case 'smart-crop':
        systemPrompt = 'You are an expert at image composition and cropping.';
        userPrompt = prompt || 'Analyze this image and suggest the optimal crop area to highlight the main subject while maintaining good composition.';
        break;
      
      case 'generate-text':
        systemPrompt = 'You are a helpful AI writing assistant. Generate creative, engaging, and high-quality text content.';
        userPrompt = prompt || 'Generate some helpful content.';
        break;
      
      case 'logo-generate':
        systemPrompt = 'You are an expert graphic designer specializing in logo creation. Describe a professional, memorable logo design in detail.';
        userPrompt = prompt || 'Describe a modern, professional logo design concept.';
        break;
      
      case 'resume-generate':
        systemPrompt = `You are a professional resume writer and career coach. Create compelling, ATS-friendly resume content that highlights achievements and skills effectively. Write in a ${otherParams.tone || 'professional'} tone.`;
        userPrompt = `Create professional resume content for someone applying for a ${otherParams.jobTitle || 'position'}. 
Experience: ${otherParams.experience || 'Not provided'}
Skills: ${otherParams.skills || 'Not provided'}
Education: ${otherParams.education || 'Not provided'}

Generate a professional summary, experience bullet points with quantified achievements, and a skills section. Format it cleanly with clear section headers.`;
        break;
      
      case 'code-explain':
        systemPrompt = `You are an expert programmer and educator. Explain code clearly and thoroughly at a ${otherParams.detailLevel || 'detailed'} level. Language: ${otherParams.language || 'Auto-detect'}.`;
        userPrompt = `Explain the following code:\n\n${otherParams.code || prompt}\n\nProvide:\n1. A summary of what the code does\n2. Line-by-line or section-by-section explanation\n3. Key concepts used\n4. Potential improvements or issues\n5. Example use cases`;
        break;
      
      default:
        throw new Error(`Unknown action: ${processType}`);
    }

    // Build the content parts for Gemini API
    const parts: any[] = [{ text: `${systemPrompt}\n\n${userPrompt}` }];

    // Add image if provided
    if (imageBase64) {
      // Extract base64 data and mime type
      const matches = imageBase64.match(/^data:(.+);base64,(.+)$/);
      if (matches) {
        parts.push({
          inline_data: {
            mime_type: matches[1],
            data: matches[2]
          }
        });
      }
    }

    console.log('Calling Google Gemini API...');
    
    // Use Gemini 1.5 Flash for fast, cost-effective responses
    const model = 'gemini-1.5-flash';
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;

    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: parts
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 8192,
        },
        safetySettings: [
          { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
          { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
          { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
          { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        ]
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      if (response.status === 403) {
        return new Response(JSON.stringify({ error: 'Invalid API key or API access denied.' }), {
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log('Gemini response received successfully');

    // Extract the text content from Gemini response
    const textContent = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    const result = {
      content: textContent,
      text: textContent,
    };

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in ai-process function:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'An unexpected error occurred' 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
