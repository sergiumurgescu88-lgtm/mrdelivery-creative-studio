import { GoogleGenAI } from "@google/genai";
import { VIBE_CODER_SYSTEM_INSTRUCTION } from '../data';

const getAiClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

const MARKETING_SPECIALIST_PERSONA = `
You are the Creative Director of a viral marketing agency. 
Your specialty is high-conversion food photography and video content.
You prioritize:
1. "Thumb-stopping" visual impact.
2. Michelin-star appetite appeal.
3. Seamless brand integration that feels premium, not commercial.
4. Viral storytelling elements (lighting, texture, movement).
`;

async function ensureApiKey(force = false) {
  if (typeof window !== 'undefined' && (window as any).aistudio) {
    const aistudio = (window as any).aistudio;
    if (aistudio.hasSelectedApiKey && aistudio.openSelectKey) {
      const hasKey = await aistudio.hasSelectedApiKey();
      if (!hasKey || force) {
        await aistudio.openSelectKey();
      }
    }
  }
}

async function callApi<T>(fn: (ai: GoogleGenAI) => Promise<T>): Promise<T> {
  try {
    const ai = getAiClient();
    return await fn(ai);
  } catch (error: any) {
    const msg = error?.message || error?.toString() || "";
    // Handle Permission Denied (403) or "Requested entity was not found"
    if (msg.includes("403") || msg.includes("PERMISSION_DENIED") || msg.includes("Requested entity was not found")) {
      console.warn("API Permission Error. Prompting for fresh API Key...", error);
      await ensureApiKey(true);
      // Retry with new key (the environment updates process.env.API_KEY automatically)
      const ai = getAiClient();
      return await fn(ai);
    }
    throw error;
  }
}

export async function generateVibeCode(userPrompt: string, history: string[] = []): Promise<string> {
  try {
    return await callApi(async (ai) => {
      const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: `
          ${VIBE_CODER_SYSTEM_INSTRUCTION}
          
          User Request: ${userPrompt}
          
          Previous Context (if any):
          ${history.join('\n')}
        `,
        config: {
          thinkingConfig: {
            thinkingBudget: 2048 
          },
          temperature: 0.8,
        }
      });
      return response.text || "Connection lost. The vibe is fading... try again.";
    });
  } catch (error) {
    console.error("Vibe Coder Error:", error);
    return "Error: The Vibe Coder is offline. Please check your connection or API limits.";
  }
}

export async function getLocationVibe(location: string): Promise<string> {
  try {
    return await callApi(async (ai) => {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Search for the visual aesthetic of ${location}. Describe its lighting, colors, dominant textures, and atmosphere in 3 sentences suitable for a photographer's brief.`,
        config: {
          tools: [{ googleSearch: {} }]
        }
      });
      return response.text || "Could not analyze location vibe.";
    });
  } catch (error) {
    console.error("Location Vibe Error:", error);
    return "Location analysis unavailable.";
  }
}

export async function verifyLocationData(location: string): Promise<string> {
  try {
    return await callApi(async (ai) => {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `What is the precise address and neighborhood of ${location}? Format as: "Neighborhood, City"`,
        config: {
          tools: [{ googleMaps: {} }]
        }
      });
      return response.text || "Location not found.";
    });
  } catch (error) {
    console.error("Location Verification Error:", error);
    return "Verification unavailable.";
  }
}

// --- AGENT VISUAL GENERATOR (MASTER PROMPTS) ---
export async function generateAgentVisual(type: 'PREP_TEAM' | 'DETECTION_SQUAD', dishName: string): Promise<string> {
  const prepPrompt = `
    Hyperrealistic miniature photography, tilt-shift macro lens, extreme close-up. Three to four miniature real people (30mm tall) with authentic, expressive Romanian faces, no CGI, natural skin textures, slight imperfections. They are a culinary construction crew working on a giant ${dishName}. One worker in a tiny hard hat climbs a wooden ladder propped against the food; another uses a miniature brush to apply glistening olive oil/sauce. A third character operates a miniature pulley system lifting a garnish. A fourth inspects the construction with a tiny spirit level. Scattered around: miniature tool belts, paint rollers soaked in sauce, measuring tapes. Set on a weathered wooden tabletop with natural flour dusting. Warm diffused window light, shallow depth of field (f/2.8), background blurred into bokeh of kitchen utensils. Shot on Hasselblad H6D, 120mm macro lens, 4K, photorealistic, organic textures, no glossy CGI. --ar 16:9 --style raw
  `;

  const detectionPrompt = `
    Hyperrealistic miniature crime scene investigation, tilt-shift macro photography. Three to four miniature real people (30mm tall) with authentic Romanian faces, no CGI, detailed realistic skin, serious expressions. They are forensic detectives examining a gourmet ${dishName} crime scene. Yellow police tape encircles the scene, reading "DETECTION SQUAD". One detective in a tiny trench coat dusts a component for fingerprints using a miniature brush and silver powder. Another measures bite-mark evidence or texture with a tiny ruler and magnifying glass. A third photographs the scene with a miniature DSLR camera on a tripod, flash reflecting off the food surface. A fourth holds an evidence bag collecting a crumb. Scattered evidence markers (numbered 1-5). Set on a dark slate surface, dim ambient lighting with a single LED forensic light casting dramatic shadows. Extreme shallow depth of field, focus on detectives, background blur. Shot on Phase One XF IQ4, 150mm macro lens, 4K, photorealistic, matte finish, no gloss, natural grain. --ar 16:9 --style raw
  `;

  return callApi(async (ai) => {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: type === 'PREP_TEAM' ? prepPrompt : detectionPrompt }],
      },
      config: {
        imageConfig: {
          imageSize: '1K',
          aspectRatio: '16:9'
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return "";
  });
}

// --- NEW AGENT: PREP TEAM ---
export async function consultPrepTeam(dish: string, location: string): Promise<{ dish: string, location: string, strategy: string }> {
  // Logic to handle empty location if user provided a combined prompt
  const contextPrompt = location 
    ? `Current Dish: "${dish}"\nCurrent Location: "${location}"`
    : `Current Campaign Concept: "${dish}"`;

  return await callApi(async (ai) => {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `
        ${MARKETING_SPECIALIST_PERSONA}
        You are acting as the "Prep Team". 
        Your goal is to optimize the user's input into a "Viral Concept".
        
        ${contextPrompt}
        
        1. Enhance the Dish description to sound like a Michelin menu item.
        2. Enhance (or create) the Location to specify a photogenic spot.
        3. Provide a 1-sentence strategy on why this combo will go viral.

        Return JSON format:
        {
          "dish": "Enhanced Dish Name...",
          "location": "Enhanced Location...",
          "strategy": "Strategy explanation..."
        }
      `,
      config: {
        responseMimeType: "application/json"
      }
    });
    try {
      return JSON.parse(response.text || "{}");
    } catch (e) {
      return { dish, location: location || "", strategy: "Could not parse Prep Team suggestions." };
    }
  });
}

// --- NEW AGENT: DETECTION SQUAD ---
export async function consultDetectionSquad(base64Image: string): Promise<{ score: string, feedback: string, viralTips: string }> {
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');
  return await callApi(async (ai) => {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          { inlineData: { data: cleanBase64, mimeType: 'image/png' } },
          { text: `
            ${MARKETING_SPECIALIST_PERSONA}
            You are the "Detection Squad" Quality Assurance AI.
            Analyze this generated image.
            
            1. Give it a Viral Potential Score (0-100).
            2. Identify 1 flaw or area for improvement (Lighting, Composition, Appetite Appeal).
            3. Give 1 specific "Magic Edit" tip to make it go viral.

            Return JSON format:
            {
              "score": "95/100",
              "feedback": "...",
              "viralTips": "..."
            }
          `}
        ]
      },
      config: {
        responseMimeType: "application/json"
      }
    });
    try {
      return JSON.parse(response.text || "{}");
    } catch (e) {
      return { score: "N/A", feedback: "Analysis failed", viralTips: "" };
    }
  });
}

export async function analyzeNutrition(base64Image: string): Promise<any> {
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');
  return await callApi(async (ai) => {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          { inlineData: { data: cleanBase64, mimeType: 'image/png' } },
          { text: `
            Analyze this food image. Identify the dish and estimate its nutritional content per serving.
            Return ONLY valid JSON in this format:
            {
              "dishName": "Name of dish",
              "calories": "Estimated calories (e.g. 500 kcal)",
              "macros": {
                "protein": "e.g. 20g",
                "carbs": "e.g. 45g",
                "fats": "e.g. 15g"
              },
              "allergens": ["List", "of", "potential", "allergens"],
              "healthScore": "1-10",
              "briefSummary": "A short 1-sentence description of the nutritional value."
            }
          `}
        ]
      },
      config: {
        responseMimeType: "application/json"
      }
    });
    try {
      return JSON.parse(response.text || "{}");
    } catch (e) {
      console.error(e);
      throw new Error("Failed to parse nutrition data");
    }
  });
}

export async function generatePrototypeImage(
  dish: string, 
  location: string, 
  vibe: string,
  options: {
    size?: '1K' | '2K' | '4K';
    aspectRatio?: '1:1' | '2:3' | '3:2' | '3:4' | '4:3' | '9:16' | '16:9' | '21:9';
    addLogo?: boolean;
    brandingStyle?: 'SUBTLE' | 'PROMINENT';
    addLocation?: boolean;
    addNutrition?: boolean;
    isLiveRef?: boolean;
    refImages?: {
      logo?: string | null;
      character?: string | null;
      dish?: string | null;
      location?: string | null;
    }
  }
): Promise<string> {
  // Ensure key is selected initially for Pro Image model
  await ensureApiKey();
  
  const { size = '1K', aspectRatio = '1:1', addLogo, brandingStyle = 'SUBTLE', addLocation, addNutrition, isLiveRef, refImages } = options;

  // MASTER MARKETING SPECIALIST PROMPT CONSTRUCTION
  let promptText = `
    [ROLE]: World-class Food Stylist and Viral Content Creator.
    [OBJECTIVE]: Create a thumb-stopping, award-winning food photograph.
  `;
  
  if (location && location.trim() !== '') {
    promptText += `
    [SUBJECT]: ${dish}
    [SETTING]: ${location}. Capture the exact mood, lighting, and texture of this place.
    `;
  } else {
    promptText += `
    [SCENE CONTEXT]: ${dish}. This prompt describes the entire scene, including subject and environment.
    `;
  }

  promptText += `
    [VIBE]: ${vibe}
    
    [VISUAL STYLE & COMPOSITION]:
    - Lighting: Cinematic, volumetric, high dynamic range. 
    - Texture: Hyper-real, tangible, 8k resolution.
    - Camera: ${isLiveRef ? 'Handheld "Nano Banana Pro" POV style, slight motion blur, authentic raw feel.' : 'Professional tripod, steady, editorial perfection.'}
    - Framing: ${aspectRatio} Composition. Ensure the subject is framed perfectly for this ratio.

    [MARKETING INTEGRATIONS - MANDATORY]:
  `;

  if (addLogo) {
     if (brandingStyle === 'PROMINENT') {
         promptText += `\n    - BRANDING (HERO PLACEMENT): The logo is a focal point of the composition. Examples: A glowing neon sign in the background, a large branded takeout bag in the foreground, or a digital billboard screen. The logo must interact with the scene's lighting (reflections, glow, shadows). It must look physically present, not like a digital overlay.`;
     } else {
         promptText += `\n    - BRANDING (SUBTLE LUXURY): The logo is seamlessly integrated into the environment's texture. Examples: Embossed on a high-quality leather menu, etched onto a wine glass, stamped onto a linen napkin, or burnt into a wooden serving board. The integration must be photorealistic, following the surface perspective and texture.`;
     }
  }
  
  if (addLocation && location) promptText += `\n    - GEO-TAG: Include a stylish, modern 3D text overlay in the environment that says "${location}".`;
  if (addNutrition) promptText += `\n    - DATA LAYER: Overlay a sleek, futuristic AR (Augmented Reality) nutrition card showing '500kcal | 25g Protein' floating near the dish.`;

  promptText += `\n\n    [QUALITY CONTROL]: Michelin Star presentation. No artifacts. Perfect appetizing appeal.`;

  // Append reference instructions if images are present
  if (refImages?.logo) promptText += " [Reference: Use the provided logo image for branding]";
  if (refImages?.character) promptText += " [Reference: Include the character from the provided image in the background or observing the dish]";
  if (refImages?.dish) promptText += " [Reference: Use the provided dish photo as the primary structure/composition]";
  if (refImages?.location) promptText += " [Reference: Use the provided location photo for the environment/background texture]";

  const parts: any[] = [];
  
  // Helper to clean base64
  const clean = (b64: string) => b64.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');

  if (refImages?.logo) parts.push({ inlineData: { data: clean(refImages.logo), mimeType: 'image/png' }});
  if (refImages?.character) parts.push({ inlineData: { data: clean(refImages.character), mimeType: 'image/png' }});
  if (refImages?.dish) parts.push({ inlineData: { data: clean(refImages.dish), mimeType: 'image/png' }});
  if (refImages?.location) parts.push({ inlineData: { data: clean(refImages.location), mimeType: 'image/png' }});
  
  // Add prompt last
  parts.push({ text: promptText });

  return callApi(async (ai) => {
    // Cast aspect ratio to any because the exact type union might be stricter in the SDK type definition
    // but the API supports these values.
    const ar: any = aspectRatio;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: parts,
      },
      config: {
        imageConfig: {
          imageSize: size,
          aspectRatio: ar
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return "";
  });
}

export async function editImage(base64Image: string, instruction: string): Promise<string> {
  return callApi(async (ai) => {
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/png',
            },
          },
          {
            text: `(Marketing Specialist Instruction): ${instruction}. Ensure the result maintains high-end viral quality.`,
          },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return "";
  });
}

export async function analyzeImage(base64Image: string): Promise<string> {
  return callApi(async (ai) => {
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/png',
            },
          },
          {
            text: "Analyze this image in detail. Identify the dish, the plating style, the lighting quality, and the apparent location/vibe. Give a 'Michelin Rating' for the presentation.",
          },
        ],
      },
      config: {
        thinkingConfig: {
            thinkingBudget: 32768
        }
      }
    });

    return response.text || "Analysis failed.";
  });
}

export async function generateVideoScript(base64Image: string, context?: string): Promise<string> {
  return callApi(async (ai) => {
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/png',
            },
          },
          {
            text: `You are the Vibe Coder.
            Analyze this image. It is the visual anchor (final frame) for a new MrDelivery marketing video.
            Create a strict 8-16 second Video Generation Prompt that would result in a video ending on or matching this image's aesthetic.
            
            Context: ${context || 'Showcase the premium quality of this dish.'}

            Format:
            **SCENE:** [Location/Setting derived from image]
            **ACTION:** [Camera movement description starting with Nano Banana Pro style]
            **VIDEO PROMPT:** [The exact text to paste into a video generation model to get this result]
            **DURATION:** [8-16s]
            `
          },
        ],
      },
      config: {
        thinkingConfig: {
          thinkingBudget: 2048
        }
      }
    });

    return response.text || "Could not generate video script.";
  });
}