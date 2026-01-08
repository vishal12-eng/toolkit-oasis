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
      throw new Error('AI service is not configured');
    }

    const body = await req.json();
    const { action, type, imageBase64, prompt, ...otherParams } = body;
    const processType = action || type;
    console.log(`Processing AI action: ${processType}`);

    let systemPrompt = '';
    let userPrompt = '';
    let useImageModel = false;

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
        useImageModel = true;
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
        systemPrompt = 'You are an expert graphic designer specializing in logo creation. Create professional, memorable logos.';
        userPrompt = prompt || 'Create a modern, professional logo design.';
        useImageModel = true;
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

    // Build messages array
    const messages: any[] = [
      { role: 'system', content: systemPrompt },
    ];

    if (imageBase64) {
      messages.push({
        role: 'user',
        content: [
          { type: 'text', text: userPrompt },
          {
            type: 'image_url',
            image_url: { url: imageBase64 }
          }
        ]
      });
    } else {
      messages.push({ role: 'user', content: userPrompt });
    }

    console.log('Calling Lovable AI Gateway...');
    
    const requestBody: any = {
      model: useImageModel ? 'google/gemini-2.5-flash-image-preview' : 'google/gemini-2.5-flash',
      messages,
    };

    if (useImageModel) {
      requestBody.modalities = ['image', 'text'];
    }

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'AI credits exhausted. Please try again later.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    console.log('AI response received successfully');

    const result: any = {
      content: data.choices?.[0]?.message?.content || '',
      text: data.choices?.[0]?.message?.content || '',
    };

    // Check for generated images
    if (data.choices?.[0]?.message?.images?.[0]?.image_url?.url) {
      result.image = data.choices[0].message.images[0].image_url.url;
    }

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