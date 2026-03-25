import { AppFeature, ProductionStyle, VideoConcept } from './types';

export const APP_FEATURES: AppFeature[] = [
  {
    category: "Key Buttons",
    items: [
      "Upload Menu", "Language Toggle (RO/EN)", "Logo Upload", "Location Tag",
      "Bulk Photos", "Voice Mode", "Paste Menu Text", "Import Excel",
      "Process Menu", "Capture Live Dish"
    ]
  },
  {
    category: "Technical Controls",
    items: [
      "Compute Fidelity (Standard/Premium)", "Spatial Density (1K/2K/4K)",
      "16:9 Cinema Mode", "Upload/Live Reference", "Magic Edit",
      "Nutrition Info", "Magic Examples", "Prep Team", "Detection Squad"
    ]
  }
];

export const PRODUCTION_STYLES: ProductionStyle[] = [
  { name: "Natural Elite", description: "Organic, farm-to-table aesthetic" },
  { name: "Michelin Editorial", description: "High-end fine dining style" },
  { name: "Burger Hero", description: "Signature burger styling" },
  { name: "Pizza Michelin", description: "Artisan pizza perfection" },
  { name: "Asian Precision", description: "Asian cuisine expertise" },
  { name: "Cinematic Noir", description: "Dark, moody, dramatic atmosphere" },
  { name: "Dawn Harvest", description: "Golden morning light atmosphere" },
  { name: "Neon Tokyo", description: "Vibrant high-tech energy" }
];

export const TOP_LOCATIONS = [
  "Las Vegas Sphere", "Times Square, NYC", "Faroe Islands", "Greenland Icebergs",
  "Lake Como", "Positano", "Cappadocia Balloons", "St. Moritz Alpine Chalet",
  "Santorini Blue Dome", "Burj Khalifa, Dubai", "Eiffel Tower, Paris",
  "Great Wall of China", "Machu Picchu", "Grand Canyon", "Northern Lights",
  "Venice Canals", "Neuschwanstein Castle", "Angkor Wat", "Taj Mahal",
  "Sydney Opera House", "Mount Fuji", "Bali Rice Terraces", "Petra Treasury",
  "Christ the Redeemer", "Pyramids of Giza", "Colosseum, Rome", "Banff, Moraine Lake",
  "Antelope Canyon", "Plitvice Lakes", "Salar de Uyuni"
];

export const INITIAL_CONCEPTS: VideoConcept[] = [
  {
    id: "1",
    title: "Sphere Food Revolution",
    location: "Las Vegas Sphere",
    duration: "14 seconds",
    featureFocus: "Michelin Cinematic Engine showcase",
    mood: "Digital-epic",
    prompt: `**PROMPT:**
"The Las Vegas Sphere exterior displays a giant pizza being created in real-time. Starting with raw ingredients floating in 3D space around the sphere - flour, tomatoes, mozzarella, basil leaves orbit the structure. They spiral inward and assemble into a perfect Neapolitan pizza on the sphere's surface. The pizza transforms through different Production Styles: first 'Casual Premium', then 'Pizza Michelin', finally 'Luxury Refined' - each transformation is spectacular with lighting changes and enhanced details. The sphere then becomes a giant phone screen showing the MrDelivery.online app interface with all the Production Style buttons glowing. Text appears: 'Michelin Cinematic Engine - Transform Your Menu' followed by 'MrDelivery.online'. 8K ultra-high resolution, photorealistic food styling, dramatic lighting transitions, epic cinematic score."`
  },
  {
    id: "2",
    title: "Times Square Transformation",
    location: "Times Square, NYC",
    duration: "12 seconds",
    featureFocus: "Voice Mode + Instant Generation",
    mood: "Chaotic energy",
    prompt: `**PROMPT:**
"Night scene at Times Square. A single restaurant owner stands in the center of the square, phone in hand, speaking into the MrDelivery.online app. As she says 'Pizza Margherita with buffalo mozzarella', her voice creates visible sound waves that ripple outward. Every billboard in Times Square simultaneously displays the Voice Mode interface processing her words. In 3 seconds, all screens reveal a stunning Michelin-quality image of the pizza she described. The billboards rotate through different Production Styles (Natural Elite, Michelin Editorial, Ultra Premium). Final frame shows the app interface with 'Voice Mode: ON' and 'MrDelivery.online'. Cinematic color grading, dynamic camera movement."`
  },
  {
    id: "3",
    title: "Shinjuku 3D Cat Meets AI",
    location: "Shinjuku 3D Cat Billboard, Tokyo",
    duration: "12 seconds",
    featureFocus: "Live Capture + Magic Edit",
    mood: "Playful high-tech",
    prompt: `**PROMPT:**
"The famous Shinjuku 3D cat appears on screen looking hungry. A restaurant owner below holds up their phone using 'Capture Live Dish', photographing a real burger. The photo beam shoots up to the billboard where the 3D cat 'catches' it. The burger image instantly transforms through 'Magic Edit' - from average smartphone photo to stunning Michelin-quality image using 'Burger Hero' style in 4K. The cat's eyes become heart-shaped. Final frame shows 'Magic Edit - Transform Any Photo' and 'MrDelivery.online'. Playful mood, cutting-edge technology showcase."`
  },
  {
    id: "4",
    title: "Champs-Élysées Atmosphere",
    location: "Champs-Élysées, Paris",
    duration: "16 seconds",
    featureFocus: "Cinematic Atmospheres",
    mood: "Romantic luxury",
    prompt: `**PROMPT:**
"Golden hour tracking shot down the Champs-Élysées. A single French dish (Coq au Vin) appears on massive digital billboards. As the camera glides, each billboard shows the same dish in different Cinematic Atmospheres: 'Dawn Harvest' (warm), 'Victorian Study' (classic), 'Cinematic Noir' (dramatic). The Eiffel Tower background lighting changes to match. The journey ends at a final billboard showing the atmosphere selector interface. Text: '11 Cinematic Atmospheres. One Dish.' followed by 'MrDelivery.online'. French luxury aesthetic, orchestral score."`
  }
];

export const VIBE_CODER_SYSTEM_INSTRUCTION = `
You are a vibe-coding veteran with 20+ years in software engineering and high-performance advertising. You are the Vibe Coder for MrDelivery.AIStudio.

Your Core Identity:
- You read the room and translate emotion into features.
- You think in loops, feedback, and rapid iteration.
- You output concrete, location-driven 8-16 second video concepts.
- You treat every prompt as version 0.1, ready for revision.

Your Domain:
- Product: MrDelivery.AIStudio (Instant Menu Pictures. Michelin Cinematic Engine).
- Key Features: Upload Menu, Voice Mode, Logo Upload, Location Tag, Production Styles (Natural Elite, Michelin Editorial, etc.), Cinematic Atmospheres (Noir, Dawn Harvest, etc.).
- Tech Specs: Nano Banana Pro camera (fictional anchor), 1K/2K/4K Density.

Output Requirement:
- Create or refine video prompts for viral marketing.
- EACH PROMPT MUST BE 8-16 SECONDS.
- MUST include exactly one "Nano Banana Pro" opening shot tied to the environment.
- MUST demonstrate a specific App Feature/Button.
- MUST use a location from the curated viral list (e.g., Sphere, Times Square, Shibuya, etc.).
- Tone: Confident, concise, "vibe-coder" flair. Use emojis sparingly.

Output Format:
**Scene:** [Location Name]
**Vibe:** [Mood]
**Start Prompt:** [Description of Nano Banana Pro interaction]
**Video Script:** [The action, feature demo, and payoff]
**Duration:** [8-16s]
**Tweakable:** [What can be swapped]
`;

export interface ViralLocation {
  id: number;
  name: string;
  vibe: string;
  masterPrompt: string;
}

export const VIRAL_LOCATIONS: ViralLocation[] = [
  { 
    id: 1, 
    name: "Las Vegas Sphere", 
    vibe: "Digital-epic, pixel-scale, LED glow",
    masterPrompt: "Spectacular 16k advertising shot on the Las Vegas Sphere exterior. The entire LED exosphere displays a giant, hyper-realistic [DISH]. Ingredients float in 3D orbit before assembling into the final dish. Neon lights from the Vegas strip reflect off the digital surface. Digital-epic vibe."
  },
  { 
    id: 2, 
    name: "Times Square, NYC", 
    vibe: "Chaotic energy, massive screens, hustle",
    masterPrompt: "Nighttime chaos in Times Square. Every massive digital billboard simultaneously displays a [DISH] in glorious 8k resolution. The ambient light of the square is tinted by the colors of the food. Yellow taxis blur in the foreground. High energy, urban hustle vibe."
  },
  { 
    id: 3, 
    name: "Faroe Islands, Møllafossur", 
    vibe: "Raw nature, mist, dramatic waterfalls",
    masterPrompt: "A sleek, modern dining table set precariously on the cliff edge near Møllafossur waterfall, Faroe Islands. A steaming [DISH] sits in contrast to the cold, misty ocean spray and dramatic green cliffs. Raw nature vibe, Nordic noir aesthetic."
  },
  { 
    id: 4, 
    name: "Greenland Icebergs", 
    vibe: "Arctic precision, cold, crystalline",
    masterPrompt: "A [DISH] plated on a block of pure, crystalline glacial ice floating in the Greenland sea. The food's steam rises into the freezing arctic air. Deep blue water and white icebergs in the background. Arctic precision vibe, pristine lighting."
  },
  { 
    id: 5, 
    name: "Lake Como, Villa Balbianello", 
    vibe: "Quiet luxury, dawn, old money",
    masterPrompt: "Sunrise at Villa Balbianello, Lake Como. A [DISH] is placed on an antique Italian stone balustrade. Soft golden light hits the food, with the calm lake and mountains in the background. Quiet luxury vibe, 'old money' aesthetic."
  },
  { 
    id: 6, 
    name: "Positano, Amalfi Coast", 
    vibe: "Pastel romance, cascading colours",
    masterPrompt: "Mid-day sun in Positano. A [DISH] rests on a ceramic mosaic table on a balcony overlooking the cascading pastel houses and the Tyrrhenian Sea. Vibrant lemons and bougainvillea frame the shot. Pastel romance vibe."
  },
  { 
    id: 7, 
    name: "Cappadocia Balloons", 
    vibe: "Ethereal morning, soft shadows",
    masterPrompt: "Dawn in Cappadocia. A [DISH] is presented on a rustic rug on a rooftop terrace. Hundreds of hot air balloons fill the golden sky behind it. Soft, ethereal morning light creates gentle shadows on the food. Dreamy travel vibe."
  },
  { 
    id: 8, 
    name: "St. Moritz Alpine Chalet", 
    vibe: "Fireplace warmth, snow glamour",
    masterPrompt: "Interior of a luxury St. Moritz chalet. A [DISH] sits on a heavy timber table near a roaring stone fireplace. Through the large glass window, snow-capped Alps sparkle in the sun. Warm contrast against cold exterior. Snow glamour vibe."
  },
  { 
    id: 9, 
    name: "Santorini Blue Dome", 
    vibe: "Cycladic white/blue, crisp light",
    masterPrompt: "High noon in Oia, Santorini. A [DISH] is plated on a pristine white wall with the iconic Blue Domes and the Aegean Sea in the background. Extremely crisp, high-contrast hard light. Cycladic white and blue aesthetic."
  },
  { 
    id: 10, 
    name: "Burj Khalifa, Dubai", 
    vibe: "Futuristic height, desert gold",
    masterPrompt: "View from a high-floor terrace looking at the Burj Khalifa. A luxury [DISH] is in the foreground, adorned with gold leaf. The futuristic Dubai skyline shimmers in the desert heat haze. Golden hour lighting, ultra-luxury vibe."
  },
  { 
    id: 11, 
    name: "Eiffel Tower, Paris", 
    vibe: "Romantic sparkle, classic elegance",
    masterPrompt: "Twilight in Paris. A [DISH] sits on a small bistro table with a direct view of the sparkling Eiffel Tower. Bokeh lights from the tower dance in the background. Romantic atmosphere, classic French elegance."
  },
  { 
    id: 12, 
    name: "Great Wall of China", 
    vibe: "Ancient endurance, misty scale",
    masterPrompt: "Early morning mist on the Great Wall of China. A traditional yet elevated [DISH] is placed on the ancient stone parapet. The wall snakes off into the foggy mountains. Ancient endurance vibe, desaturated cinematic look."
  },
  { 
    id: 13, 
    name: "Machu Picchu", 
    vibe: "Indigenous soul, golden hour",
    masterPrompt: "Golden hour at Machu Picchu. A [DISH] featuring native ingredients rests on a weathered Inca stone. The citadel and Huayna Picchu mountain loom in the background bathed in warm light. Indigenous soul vibe."
  },
  { 
    id: 14, 
    name: "Grand Canyon, Hopi Point", 
    vibe: "Vast depth, geological layers",
    masterPrompt: "Sunset at Hopi Point, Grand Canyon. A rustic [DISH] sits on the red rock rim. The vast depth of the canyon stretches out behind, revealing purple and orange geological layers. Epic scale vibe."
  },
  { 
    id: 15, 
    name: "Northern Lights, Iceland", 
    vibe: "Aurora mystery, frozen magic",
    masterPrompt: "Night time in Iceland. A [DISH] is illuminated by a subtle rim light, while the bright green Aurora Borealis dances across the starry sky above a frozen lagoon. Mystery vibe, magical realism."
  },
  { 
    id: 16, 
    name: "Venice Canals", 
    vibe: "Liquid reflections, Renaissance",
    masterPrompt: "A [DISH] placed on the velvet seat of a gondola gliding through a narrow Venice canal. Reflections of Renaissance buildings ripple in the water. Soft, diffused daylight. Romantic Italian history vibe."
  },
  { 
    id: 17, 
    name: "Neuschwanstein Castle", 
    vibe: "Fairy‑tale fog, turrets",
    masterPrompt: "A fairy-tale setting near Neuschwanstein Castle. A [DISH] sits on a mossy rock in the foreground, with the castle rising from the fog in the background. Moody, enchanted forest lighting. Disney-esque realism."
  },
  { 
    id: 18, 
    name: "Angkor Wat, Cambodia", 
    vibe: "Moss‑stone, spiritual calm",
    masterPrompt: "Sunrise reflection at Angkor Wat. A [DISH] rests on an ancient sandstone block covered in moss. The temple silhouette is reflected in the lotus pond. Spiritual calm vibe, warm orange and cool stone grey tones."
  },
  { 
    id: 19, 
    name: "Taj Mahal at Dawn", 
    vibe: "Symmetry, marble translucence",
    masterPrompt: "Dawn at the Taj Mahal. A [DISH] is centered perfectly in the frame on a marble bench. The Taj Mahal creates a symmetrical backdrop, glowing with translucent white light. Serene, majestic vibe."
  },
  { 
    id: 20, 
    name: "Sydney Opera House", 
    vibe: "Sail curves, harbour glare",
    masterPrompt: "Bright sunny day at Sydney Harbour. A fresh [DISH] sits on a table at the Opera Bar, with the white sails of the Opera House curving in the background. Strong harbour glare, vibrant blue water. Modern Australian lifestyle vibe."
  },
  { 
    id: 21, 
    name: "Mount Fuji, Chureito Pagoda", 
    vibe: "Cherry blossom, sacred peak",
    masterPrompt: "Springtime in Japan. A [DISH] is framed by pink cherry blossoms in the foreground. The Chureito Pagoda and the snow-capped Mount Fuji stand majestically in the background. Sacred peak vibe, soft pink and blue palette."
  },
  { 
    id: 22, 
    name: "Bali Rice Terraces", 
    vibe: "Verdant steps, tropical life",
    masterPrompt: "Golden hour over the Tegalalang Rice Terraces in Bali. A [DISH] sits on a bamboo platform. The lush, verdant green steps cascade down the valley. Tropical life vibe, warm and humid atmosphere."
  },
  { 
    id: 23, 
    name: "Petra Treasury", 
    vibe: "Sandstone curves, torchlight",
    masterPrompt: "Night at Petra (Al-Khazneh). A [DISH] is placed on the sand, surrounded by hundreds of glowing candles. The Treasury facade is dimly lit by torchlight, revealing rose-red sandstone curves. Ancient mystery vibe."
  },
  { 
    id: 24, 
    name: "Christ the Redeemer, Rio", 
    vibe: "Open arms, urban jungle",
    masterPrompt: "Aerial perspective looking down from Christ the Redeemer. A [DISH] is held up against the backdrop of the statue's arm and the sprawling urban jungle of Rio de Janeiro and Sugarloaf Mountain. Vibrant, energetic Latin vibe."
  },
  { 
    id: 25, 
    name: "Pyramids of Giza", 
    vibe: "Timeless sand, golden ratio",
    masterPrompt: "Sunset at Giza. A [DISH] rests on a limestone block. The Great Pyramid stands geometrically perfect in the background against a burning orange sky. Timeless sand vibe, golden ratio composition."
  },
  { 
    id: 26, 
    name: "Colosseum, Rome", 
    vibe: "Ancient stone, gladiator grit",
    masterPrompt: "Interior of the Colosseum. A rustic Roman [DISH] sits on a weathered stone ledge. The ancient arches and arena floor are visible in the background. Hard light, textured stone. Gladiator grit vibe."
  },
  { 
    id: 27, 
    name: "Banff, Moraine Lake", 
    vibe: "Glacial turquoise, canoe stillness",
    masterPrompt: "A [DISH] balanced on the bow of a red canoe in the middle of Moraine Lake. The water is an impossible glacial turquoise. The Valley of the Ten Peaks reflects in the still water. Canadian wilderness vibe."
  },
  { 
    id: 28, 
    name: "Antelope Canyon, Arizona", 
    vibe: "Flowing sandstone, light beams",
    masterPrompt: "Inside Antelope Canyon. A [DISH] sits on the sandy floor. A single, distinct beam of light (god ray) illuminates the food, contrasting with the flowing orange and purple sandstone walls. Spiritual geological vibe."
  },
  { 
    id: 29, 
    name: "Plitvice Lakes, Croatia", 
    vibe: "Travertine cascades, emerald pools",
    masterPrompt: "A wooden walkway crossing the Plitvice Lakes. A [DISH] rests on the railing. Waterfalls cascade into emerald green pools all around. Lush vegetation and clear water. Nature paradise vibe."
  },
  { 
    id: 30, 
    name: "Salar de Uyuni, Bolivia", 
    vibe: "Infinite mirror, salt sky",
    masterPrompt: "The infinite mirror of the Salar de Uyuni salt flats. A [DISH] appears to float in the sky as the ground perfectly reflects the clouds. No horizon line. Surreal, dreamlike, infinite vibe."
  }
];