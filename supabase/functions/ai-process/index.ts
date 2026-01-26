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
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      throw new Error('AI service is not configured.');
    }

    const body = await req.json();
    const { action, type, imageBase64, image, prompt, ...otherParams } = body;
    const processType = action || type;
    console.log(`Processing AI action: ${processType}`);

    let systemPrompt = '';
    let userPrompt = '';

    switch (processType) {
      case 'watermark_removal':
      case 'remove-watermark':
        systemPrompt = 'You are an expert at image editing and analysis. Provide detailed guidance on watermark removal.';
        userPrompt = prompt || 'Analyze this image and describe where the watermark is located and provide detailed steps on how it could be removed while preserving the underlying content. Be specific about colors, patterns, and techniques.';
        break;
      
      case 'remove-background':
      case 'background_removal':
        systemPrompt = 'You are an expert at image segmentation and background removal.';
        userPrompt = prompt || 'Analyze this image and identify the main subject that should be kept, and the background that should be removed. Describe the edges and any challenging areas.';
        break;
      
      case 'colorize':
        systemPrompt = 'You are an expert at colorizing black and white images with historically accurate and aesthetically pleasing colors.';
        userPrompt = prompt || 'Analyze this black and white image and suggest appropriate, realistic colors for colorization. Be specific about skin tones, clothing, environment, and lighting.';
        break;
      
      case 'enhance':
      case 'image_enhance':
        systemPrompt = 'You are an expert at image enhancement, upscaling, and quality improvement.';
        userPrompt = prompt || 'Analyze this image and provide detailed suggestions for improvements in clarity, sharpness, color balance, and overall quality. Identify any issues like noise, blur, or compression artifacts.';
        break;
      
      case 'smart-crop':
      case 'smart_crop':
        systemPrompt = 'You are an expert at image composition, rule of thirds, and intelligent cropping.';
        userPrompt = prompt || 'Analyze this image and suggest the optimal crop area to highlight the main subject while maintaining good composition. Provide specific coordinates or percentages if possible.';
        break;
      
      case 'generate-text':
      case 'text_generation':
        systemPrompt = 'You are a helpful AI writing assistant. Generate creative, engaging, and high-quality text content tailored to the user\'s needs.';
        userPrompt = prompt || 'Generate helpful, well-structured content.';
        break;
      
      case 'logo-generate':
      case 'logo_generation':
        systemPrompt = 'You are an expert graphic designer specializing in logo creation. Describe professional, memorable logo designs in vivid detail including colors, shapes, typography, and symbolism.';
        userPrompt = prompt || 'Describe a modern, professional logo design concept with specific details about colors, fonts, and visual elements.';
        break;
      
      case 'resume-generate':
      case 'resume_generation':
        systemPrompt = `You are a professional resume writer and career coach. Create compelling, ATS-friendly resume content that highlights achievements with quantifiable metrics. Write in a ${otherParams.tone || 'professional'} tone.`;
        userPrompt = `Create professional resume content for someone applying for a ${otherParams.jobTitle || 'position'}. 
Experience: ${otherParams.experience || 'Not provided'}
Skills: ${otherParams.skills || 'Not provided'}
Education: ${otherParams.education || 'Not provided'}

Generate a professional summary (3-4 sentences), experience bullet points with quantified achievements (use action verbs), and a skills section organized by category. Format with clear section headers using markdown.`;
        break;
      
      case 'code-explain':
      case 'code_explanation':
        systemPrompt = `You are an expert programmer and educator. Explain code clearly and thoroughly at a ${otherParams.detailLevel || 'detailed'} level. Programming language: ${otherParams.language || 'Auto-detect'}.`;
        userPrompt = `Explain the following code:\n\n\`\`\`\n${otherParams.code || prompt}\n\`\`\`\n\nProvide:\n1. **Summary**: What the code does overall\n2. **Breakdown**: Line-by-line or section-by-section explanation\n3. **Key Concepts**: Important programming concepts used\n4. **Potential Issues**: Bugs, security concerns, or improvements\n5. **Use Cases**: When and how to use this code`;
        break;

      case 'grammar-check':
      case 'grammar_check':
        systemPrompt = 'You are an expert editor and proofreader. Identify grammar, spelling, punctuation, and style issues, providing corrections and explanations.';
        userPrompt = `Check this text for grammar, spelling, and style issues:\n\n${prompt}\n\nProvide the corrected text and explain each correction made.`;
        break;

      case 'paraphrase':
        systemPrompt = 'You are an expert at rewriting text while preserving meaning. Provide multiple paraphrased versions with different tones and styles.';
        userPrompt = `Paraphrase this text in 3 different ways (formal, casual, creative):\n\n${prompt}`;
        break;

      case 'summarize':
        systemPrompt = 'You are an expert at summarization. Create concise, accurate summaries that capture key points.';
        userPrompt = `Summarize this text in a few paragraphs, highlighting the main points:\n\n${prompt}`;
        break;

      case 'translate':
        systemPrompt = `You are an expert translator. Translate accurately while preserving tone, idioms, and cultural nuances. Target language: ${otherParams.targetLanguage || 'English'}.`;
        userPrompt = `Translate this text to ${otherParams.targetLanguage || 'English'}:\n\n${prompt}`;
        break;

      case 'hashtag-generate':
      case 'hashtag_generation':
        systemPrompt = 'You are a social media expert. Generate relevant, trending, and engaging hashtags for maximum reach and engagement.';
        userPrompt = `Generate 20-30 relevant hashtags for this content. Group them by popularity (high, medium, niche):\n\n${prompt}`;
        break;

      case 'story-write':
      case 'story_generation':
        systemPrompt = `You are a creative writer. Write engaging stories with vivid descriptions, compelling characters, and interesting plots. Genre: ${otherParams.genre || 'general fiction'}.`;
        userPrompt = prompt || 'Write a short, engaging story with a compelling beginning, middle, and end.';
        break;

      case 'product-description':
      case 'product_description':
        systemPrompt = 'You are an expert copywriter specializing in e-commerce. Write compelling product descriptions that convert browsers into buyers.';
        userPrompt = `Write a compelling product description for:\n\nProduct: ${otherParams.productName || prompt}\nFeatures: ${otherParams.features || 'Not specified'}\nTarget audience: ${otherParams.audience || 'General consumers'}\n\nInclude: headline, main description, key benefits, and call-to-action.`;
        break;

      case 'email-write':
      case 'email_generation':
        systemPrompt = `You are an expert at writing professional emails. Tone: ${otherParams.tone || 'professional'}. Purpose: ${otherParams.purpose || 'general communication'}.`;
        userPrompt = prompt || 'Write a professional email.';
        break;

      case 'bio-generate':
      case 'bio_generation':
        systemPrompt = `You are an expert at writing personal and professional bios. Platform: ${otherParams.platform || 'general'}. Tone: ${otherParams.tone || 'professional'}.`;
        userPrompt = `Create a compelling bio based on:\n\n${prompt}\n\nProvide versions of different lengths: short (1-2 sentences), medium (paragraph), and long (multiple paragraphs).`;
        break;
      
      default:
        // Generic AI processing
        systemPrompt = 'You are a helpful AI assistant. Provide clear, accurate, and useful responses.';
        userPrompt = prompt || 'Please help me with this request.';
    }

    // Build the messages for Lovable AI Gateway
    const messages: any[] = [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt }
    ];

    // Add image if provided (for vision tasks)
    const imageData = imageBase64 || image;
    if (imageData && typeof imageData === 'string' && imageData.startsWith('data:')) {
      messages[1] = {
        role: "user",
        content: [
          { type: "text", text: userPrompt },
          { type: "image_url", image_url: { url: imageData } }
        ]
      };
    }

    console.log('Calling Lovable AI Gateway...');
    
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: messages,
        max_tokens: 8192,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Lovable AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'AI credits exhausted. Please add funds to continue using AI features.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    console.log('Lovable AI response received successfully');

    // Extract the text content from response
    const textContent = data.choices?.[0]?.message?.content || '';

    const result = {
      content: textContent,
      text: textContent,
      result: textContent,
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