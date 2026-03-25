import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Image as ImageIcon, Loader2, Zap, CheckCircle, Wand2, ScanEye, Upload, Download, Clapperboard, Monitor, Users, ShieldCheck, Film, RefreshCw, Smartphone, Camera, Bot, User, Utensils, Building, ChevronDown, X, Leaf, Info, AlertTriangle, Eye, HardHat, Globe } from 'lucide-react';
import { getLocationVibe, verifyLocationData, generatePrototypeImage, editImage, generateVideoScript, consultPrepTeam, consultDetectionSquad, analyzeNutrition, generateAgentVisual } from '../services/geminiService';
import { VIRAL_LOCATIONS, ViralLocation } from '../data';

const PrototypeLab: React.FC = () => {
  // --- CORE STATE ---
  // Replaced separate dish/location with single campaign context
  const [campaignContext, setCampaignContext] = useState('Omletă țărănească at Hanul lui Manuc, Bucharest');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  
  // --- REFERENCE IMAGES ---
  const [logoImg, setLogoImg] = useState<string | null>(null);
  const [characterImg, setCharacterImg] = useState<string | null>(null);
  const [dishImg, setDishImg] = useState<string | null>(null);
  const [locationImg, setLocationImg] = useState<string | null>(null);

  // --- BUTTON STATES & MODIFIERS ---
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [showAspectRatioMenu, setShowAspectRatioMenu] = useState(false);
  
  const [isMagicEditMode, setIsMagicEditMode] = useState(false);
  const [editPrompt, setEditPrompt] = useState('');
  
  // --- BRANDING STATE ---
  const [brandingStyle, setBrandingStyle] = useState<'SUBTLE' | 'PROMINENT'>('SUBTLE');

  // --- MAGIC EXAMPLES STATE ---
  const [showMagicExamples, setShowMagicExamples] = useState(false);
  const [isReadyToLaunch, setIsReadyToLaunch] = useState(false);

  // --- UNIFIED CAPTURE STATE ---
  type CaptureType = 'LOGO' | 'CHARACTER' | 'DISH' | 'LOCATION' | 'NUTRITION';
  type CaptureMode = 'MENU' | 'CAMERA' | 'ANALYSIS';
  
  const [captureState, setCaptureState] = useState<{ type: CaptureType; mode: CaptureMode } | null>(null);
  const [nutritionData, setNutritionData] = useState<any>(null);
  const [nutritionImage, setNutritionImage] = useState<string | null>(null);
  
  // --- CAMERA STATE ---
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sharedFileInputRef = useRef<HTMLInputElement>(null);
  
  // --- PROCESS STATES ---
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [videoScript, setVideoScript] = useState<string | null>(null);
  
  // --- AGENT FEEDBACK ---
  const [prepTeamFeedback, setPrepTeamFeedback] = useState<string | null>(null);
  const [detectionFeedback, setDetectionFeedback] = useState<any | null>(null);
  const [activeAgentOverlay, setActiveAgentOverlay] = useState<{
    type: 'PREP_TEAM' | 'DETECTION_SQUAD';
    image: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null); // For general ref upload button

  const ASPECT_RATIOS = ['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'];

  // --- ACTIONS ---

  const handleRegenerate = async () => {
    if (!campaignContext) return;
    setIsProcessing(true);
    setStatusMessage('Marketing Specialist Constructing Vibe...');
    setVideoScript(null);
    setDetectionFeedback(null);
    setActiveAgentOverlay(null);
    // Reset launch state once regenerated
    setIsReadyToLaunch(false);

    try {
      // 1. Get Context (Vibe) from the full string
      const vibe = await getLocationVibe(campaignContext);
      
      // 2. Generate Image with unified context
      // We pass campaignContext as 'dish' param, and empty string for 'location', 
      // the service handles this logic.
      const img = await generatePrototypeImage(campaignContext, "", vibe, {
        size: '1K', // Defaulting to 1K for speed/stability in demo
        aspectRatio: aspectRatio as any,
        addLogo: !!logoImg, // Implied by presence of logo image
        brandingStyle: brandingStyle, // Pass current branding style
        addLocation: !!locationImg, // Implied by presence of location image
        addNutrition: nutritionData !== null, // If we have nutrition data, we can render it into the image too
        isLiveRef: false, // Live Ref toggle removed from UI, defaulting to standard tripod
        refImages: {
            logo: logoImg,
            character: characterImg,
            dish: dishImg,
            location: locationImg
        }
      });

      setGeneratedImage(img);
      setStatusMessage('');
    } catch (error) {
      console.error(error);
      setStatusMessage('Generation Failed. Check API Key.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePrepTeam = async () => {
    if (!campaignContext) return;
    setIsProcessing(true);
    setStatusMessage('Prep Team Construction Crew assembling...');
    
    // Reset previous overlay
    setActiveAgentOverlay(null);

    try {
      // 1. Get Strategy Text
      // Pass unified context
      const strategyPromise = consultPrepTeam(campaignContext, "");
      // 2. Generate Visual (Master Prompt)
      const visualPromise = generateAgentVisual('PREP_TEAM', campaignContext);

      const [strategy, visual] = await Promise.all([strategyPromise, visualPromise]);

      // Merge results back into single input
      const enhancedContext = strategy.location 
        ? `${strategy.dish} in ${strategy.location}`
        : strategy.dish;
      
      setCampaignContext(enhancedContext);
      setPrepTeamFeedback(strategy.strategy);
      
      if (visual) {
        setActiveAgentOverlay({ type: 'PREP_TEAM', image: visual });
      }

    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
      setStatusMessage('');
    }
  };

  const handleDetectionSquad = async () => {
    if (!generatedImage) return;
    setIsProcessing(true);
    setStatusMessage('Detection Squad Forensics deploying...');
    
    // Reset previous overlay
    setActiveAgentOverlay(null);

    try {
      // 1. Get Analysis
      const analysisPromise = consultDetectionSquad(generatedImage);
      // 2. Generate Visual (Master Prompt)
      const visualPromise = generateAgentVisual('DETECTION_SQUAD', campaignContext);

      const [result, visual] = await Promise.all([analysisPromise, visualPromise]);
      
      setDetectionFeedback(result);
       if (visual) {
        setActiveAgentOverlay({ type: 'DETECTION_SQUAD', image: visual });
      }

    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
      setStatusMessage('');
    }
  };

  const handleMagicExampleSelect = (location: ViralLocation) => {
    // Attempt to extract just the dish name from the current input if possible, 
    // otherwise default to a generic "Premium Dish" if input is empty or too complex.
    // A simple heuristic: if the context is short (< 30 chars), assume it's a dish name.
    let currentDish = "Premium Gourmet Dish";
    if (campaignContext && campaignContext.length < 50) {
        currentDish = campaignContext.split(' at ')[0]; // Basic split to try and separate dish from existing location
    }

    // Replace the [DISH] placeholder in the master prompt
    const finalPrompt = location.masterPrompt.replace('[DISH]', currentDish);
    
    setCampaignContext(finalPrompt);
    setShowMagicExamples(false);
    setIsReadyToLaunch(true);
  };

  const handleMagicEdit = async () => {
    if (!generatedImage || !editPrompt) return;
    setIsProcessing(true);
    setStatusMessage('Applying Magic Edit...');
    try {
      const edited = await editImage(generatedImage, editPrompt);
      setGeneratedImage(edited);
      setIsMagicEditMode(false); // Exit edit mode after apply
      setEditPrompt('');
    } catch (error) {
      console.error(error);
      alert('Edit failed');
    } finally {
      setIsProcessing(false);
      setStatusMessage('');
    }
  };

  const handleGenerateVideoScript = async () => {
    if (!generatedImage) return;
    setIsProcessing(true);
    setStatusMessage('Vibe Coder creating video script...');
    try {
      const script = await generateVideoScript(generatedImage, `Context: ${campaignContext}`);
      setVideoScript(script);
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
      setStatusMessage('');
    }
  };

  const handleUploadRef = () => {
    fileInputRef.current?.click();
  };

  const handleMainFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setGeneratedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `mrdelivery_${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // --- UNIFIED CAPTURE HANDLERS ---
  
  const handleCaptureOpen = (type: CaptureType) => {
    setCaptureState({ type, mode: 'MENU' });
    if (type === 'NUTRITION') {
      setNutritionData(null);
    }
  };

  const closeCapture = () => {
    setCaptureState(null);
    stopCamera();
  };

  const startCamera = async (modeOverride?: 'user' | 'environment') => {
    const mode = typeof modeOverride === 'string' ? modeOverride : facingMode;
    
    // Stop any existing stream first
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    setCaptureState(prev => prev ? { ...prev, mode: 'CAMERA' } : null);
    
    setTimeout(async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: mode } });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      } catch (err) {
        console.error("Camera error", err);
        alert("Could not access camera. Please check permissions.");
        setCaptureState(prev => prev ? { ...prev, mode: 'MENU' } : null);
      }
    }, 100);
  };

  const toggleCamera = () => {
    const newMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(newMode);
    startCamera(newMode);
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const captureImage = () => {
    if (videoRef.current && captureState) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      
      // If selfie mode, we want the captured image to be mirrored to match the preview (or unmirrored depending on pref, usually capture is raw)
      // Standard behavior: preview is mirrored, capture is not. 
      // But if we want 'what you see is what you get' for selfie:
      if (facingMode === 'user') {
          ctx?.translate(canvas.width, 0);
          ctx?.scale(-1, 1);
      }
      
      ctx?.drawImage(videoRef.current, 0, 0);
      const base64 = canvas.toDataURL('image/jpeg');
      
      processCapturedImage(base64, captureState.type);
      stopCamera();
    }
  };

  const handleGenericUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && captureState) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        processCapturedImage(base64, captureState.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const processCapturedImage = (base64: string, type: CaptureType) => {
    switch (type) {
      case 'LOGO':
        setLogoImg(base64);
        setCaptureState(null);
        break;
      case 'CHARACTER':
        setCharacterImg(base64);
        setCaptureState(null);
        break;
      case 'DISH':
        setDishImg(base64);
        setCaptureState(null);
        break;
      case 'LOCATION':
        setLocationImg(base64);
        setCaptureState(null);
        break;
      case 'NUTRITION':
        setNutritionImage(base64);
        setCaptureState({ type: 'NUTRITION', mode: 'ANALYSIS' });
        analyzeNutritionData(base64);
        break;
    }
  };

  const analyzeNutritionData = async (base64: string) => {
    setIsProcessing(true);
    setStatusMessage("AI Nutritionist Analysis in progress...");
    try {
      const data = await analyzeNutrition(base64);
      setNutritionData(data);
    } catch (error) {
      console.error("Nutrition Analysis Failed", error);
      alert("Analysis failed. Please try again.");
      setCaptureState({ type: 'NUTRITION', mode: 'MENU' });
    } finally {
      setIsProcessing(false);
      setStatusMessage('');
    }
  };

  // Helper to determine tailwind aspect ratio class or style
  const getAspectRatioStyle = () => {
    const [w, h] = aspectRatio.split(':').map(Number);
    return { aspectRatio: `${w}/${h}` };
  };

  const getCaptureTitle = (type: CaptureType) => {
    switch(type) {
      case 'LOGO': return 'UPLOAD LOGO';
      case 'CHARACTER': return 'UPLOAD CHARACTER';
      case 'DISH': return 'UPLOAD DISH REF';
      case 'LOCATION': return 'UPLOAD LOCATION REF';
      case 'NUTRITION': return 'AI NUTRITION SCANNER';
      default: return 'CAPTURE';
    }
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500 pb-12 relative">
      
      {/* MAGIC EXAMPLES MODAL */}
      {showMagicExamples && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
           <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
             <div className="p-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
               <div>
                  <h3 className="text-xl font-bold text-yellow-500 flex items-center gap-2">
                    <Globe className="w-5 h-5" /> VIRAL LOCATION DATABASE
                  </h3>
                  <p className="text-xs text-slate-400">Select a location to apply the Master Marketing Prompt</p>
               </div>
               <button onClick={() => setShowMagicExamples(false)} className="text-slate-500 hover:text-white">
                 <X className="w-6 h-6" />
               </button>
             </div>
             
             <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 custom-scrollbar">
               {VIRAL_LOCATIONS.map((loc) => (
                 <button
                   key={loc.id}
                   onClick={() => handleMagicExampleSelect(loc)}
                   className="flex flex-col items-start text-left p-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-yellow-500 rounded-xl transition-all group"
                 >
                   <div className="flex justify-between w-full mb-1">
                     <span className="font-bold text-slate-200 text-sm group-hover:text-yellow-400 transition-colors">{loc.name}</span>
                     <span className="text-[10px] text-slate-600 font-mono">#{loc.id}</span>
                   </div>
                   <p className="text-xs text-slate-400 italic line-clamp-2">{loc.vibe}</p>
                 </button>
               ))}
             </div>
           </div>
        </div>
      )}

      {/* UNIFIED CAPTURE MODAL */}
      {captureState && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
               <h3 className="text-lg font-bold text-blue-400 flex items-center gap-2">
                 <Camera className="w-5 h-5" /> {getCaptureTitle(captureState.type)}
               </h3>
               <button onClick={closeCapture} className="text-slate-500 hover:text-white transition-colors">
                 <X className="w-6 h-6" />
               </button>
            </div>

            {/* Content Area */}
            <div className="p-6 min-h-[300px] flex flex-col items-center justify-center">
              
              {/* MODE: MENU */}
              {captureState.mode === 'MENU' && (
                <div className="grid grid-cols-2 gap-4 w-full">
                  <button 
                    onClick={() => startCamera()}
                    className="flex flex-col items-center justify-center gap-4 bg-slate-800 hover:bg-slate-700 p-8 rounded-xl border border-slate-700 transition-all hover:border-blue-500 group"
                  >
                    <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20">
                      <Camera className="w-8 h-8 text-blue-400" />
                    </div>
                    <span className="font-bold text-slate-200">LIVE CAM</span>
                  </button>
                  <button 
                    onClick={() => sharedFileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center gap-4 bg-slate-800 hover:bg-slate-700 p-8 rounded-xl border border-slate-700 transition-all hover:border-green-500 group"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20">
                      <Upload className="w-8 h-8 text-green-400" />
                    </div>
                    <span className="font-bold text-slate-200">UPLOAD IMAGE</span>
                    <input type="file" ref={sharedFileInputRef} className="hidden" accept="image/*" onChange={handleGenericUpload} />
                  </button>
                </div>
              )}

              {/* MODE: CAMERA */}
              {captureState.mode === 'CAMERA' && (
                <div className="relative w-full h-full bg-black rounded-xl overflow-hidden aspect-[3/4]">
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className={`w-full h-full object-cover ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
                  />
                  
                  {/* Top Controls */}
                  <div className="absolute top-4 right-4 flex gap-4 z-10">
                     <button
                      onClick={toggleCamera}
                      className="bg-slate-900/50 p-3 rounded-full text-white backdrop-blur-sm hover:bg-slate-900/70 transition-colors border border-slate-700/50"
                     >
                       <RefreshCw className="w-6 h-6" />
                     </button>
                  </div>

                  <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-8 z-10">
                     <button
                      onClick={() => { stopCamera(); setCaptureState({ ...captureState, mode: 'MENU' }); }}
                      className="bg-red-500/80 p-3 rounded-full text-white hover:bg-red-600 transition-colors backdrop-blur-sm"
                     >
                       <X className="w-6 h-6" />
                     </button>
                     <button 
                      onClick={captureImage}
                      className="w-20 h-20 bg-white rounded-full border-4 border-slate-300 shadow-lg active:scale-95 transition-transform" 
                     />
                     {/* Spacer to keep center alignment */}
                     <div className="w-12"></div>
                  </div>
                </div>
              )}

              {/* MODE: ANALYSIS (NUTRITION ONLY) */}
              {captureState.mode === 'ANALYSIS' && (
                <div className="w-full">
                  {isProcessing ? (
                     <div className="flex flex-col items-center justify-center py-12">
                       <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
                       <p className="text-blue-400 font-mono animate-pulse">{statusMessage}</p>
                     </div>
                  ) : nutritionData ? (
                     <div className="space-y-4 animate-in slide-in-from-bottom-4">
                        <div className="flex gap-4">
                           {nutritionImage && (
                             <img src={nutritionImage} className="w-24 h-24 object-cover rounded-lg border border-slate-700" alt="Analyzed Food" />
                           )}
                           <div className="flex-1">
                              <h4 className="text-xl font-bold text-slate-100">{nutritionData.dishName}</h4>
                              <p className="text-sm text-slate-400 mt-1">{nutritionData.briefSummary}</p>
                              <div className="flex items-center gap-2 mt-2">
                                 <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs font-bold border border-blue-500/30">
                                   Score: {nutritionData.healthScore}/10
                                 </span>
                              </div>
                           </div>
                        </div>

                        <div className="grid grid-cols-4 gap-2 text-center bg-slate-950 p-3 rounded-xl border border-slate-800">
                           <div>
                              <div className="text-xs text-slate-500 uppercase font-bold">CALORIES</div>
                              <div className="text-lg font-bold text-slate-200">{nutritionData.calories}</div>
                           </div>
                           <div>
                              <div className="text-xs text-slate-500 uppercase font-bold">PROTEIN</div>
                              <div className="text-lg font-bold text-slate-200">{nutritionData.macros?.protein}</div>
                           </div>
                           <div>
                              <div className="text-xs text-slate-500 uppercase font-bold">CARBS</div>
                              <div className="text-lg font-bold text-slate-200">{nutritionData.macros?.carbs}</div>
                           </div>
                           <div>
                              <div className="text-xs text-slate-500 uppercase font-bold">FATS</div>
                              <div className="text-lg font-bold text-slate-200">{nutritionData.macros?.fats}</div>
                           </div>
                        </div>

                        {nutritionData.allergens?.length > 0 && (
                          <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex items-start gap-3">
                             <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
                             <div>
                                <div className="text-xs font-bold text-red-400 uppercase mb-1">Allergens Detected</div>
                                <div className="flex flex-wrap gap-1">
                                   {nutritionData.allergens.map((a: string, i: number) => (
                                     <span key={i} className="text-xs bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded">
                                       {a}
                                     </span>
                                   ))}
                                </div>
                             </div>
                          </div>
                        )}
                        
                        <button 
                          onClick={closeCapture}
                          className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-colors"
                        >
                          CLOSE SCANNER
                        </button>
                     </div>
                  ) : null}
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* LEFT COLUMN: CONTROLS (The Studio Grid) */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Input Context - REFACTORED TO SINGLE CAMPAIGN BOX */}
        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
            <div>
              <label className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2 block">
                Campaign Name / Visual Context
              </label>
              <textarea 
                value={campaignContext} 
                onChange={e => { setCampaignContext(e.target.value); setIsReadyToLaunch(false); }}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-100 font-medium min-h-[100px] focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none text-sm leading-relaxed"
                placeholder="e.g. Summer Burger Promo at Times Square"
              />
            </div>

            {prepTeamFeedback && (
              <div className="text-xs text-yellow-500 bg-yellow-900/10 p-2 rounded border border-yellow-500/20 italic animate-in fade-in">
                "Strategy: {prepTeamFeedback}"
              </div>
            )}

            {/* REFERENCE UPLOAD GRID */}
            <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-800">
                {/* 1. Logo */}
                <div 
                    onClick={() => handleCaptureOpen('LOGO')}
                    className={`relative border border-dashed rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-all ${logoImg ? 'border-orange-500 bg-orange-500/10' : 'border-slate-700 hover:border-slate-500 hover:bg-slate-800'}`}
                >
                    {logoImg ? (
                        <div className="w-full flex flex-col items-center">
                          <img src={logoImg} className="h-8 w-8 object-contain mb-1" alt="Logo Ref" /> 
                          {/* NEW: Branding Style Toggle Inside Box if Logo Exists */}
                          <div className="flex gap-1 mt-1 z-10" onClick={(e) => e.stopPropagation()}>
                             <button 
                               onClick={() => setBrandingStyle('SUBTLE')}
                               className={`text-[8px] px-1.5 py-0.5 rounded border ${brandingStyle === 'SUBTLE' ? 'bg-orange-500 text-white border-orange-500' : 'bg-slate-900 text-slate-400 border-slate-700'}`}
                             >
                               SUBTLE
                             </button>
                             <button 
                               onClick={() => setBrandingStyle('PROMINENT')}
                               className={`text-[8px] px-1.5 py-0.5 rounded border ${brandingStyle === 'PROMINENT' ? 'bg-orange-500 text-white border-orange-500' : 'bg-slate-900 text-slate-400 border-slate-700'}`}
                             >
                               HERO
                             </button>
                          </div>
                        </div>
                    ) : (
                        <>
                          <CheckCircle className="w-6 h-6 text-slate-500 mb-1" />
                          <span className="text-[10px] uppercase font-bold text-slate-400 text-center">Adauga Logoul</span>
                        </>
                    )}
                </div>

                {/* 2. Character */}
                <div 
                    onClick={() => handleCaptureOpen('CHARACTER')}
                    className={`border border-dashed rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-all ${characterImg ? 'border-purple-500 bg-purple-500/10' : 'border-slate-700 hover:border-slate-500 hover:bg-slate-800'}`}
                >
                    {characterImg ? (
                        <img src={characterImg} className="h-8 w-8 object-cover mb-1 rounded-full" alt="Char Ref" /> 
                    ) : (
                        <User className="w-6 h-6 text-slate-500 mb-1" />
                    )}
                    <span className="text-[10px] uppercase font-bold text-slate-400 text-center">Adauga Personajul</span>
                </div>

                {/* 3. Dish */}
                <div 
                    onClick={() => handleCaptureOpen('DISH')}
                    className={`border border-dashed rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-all ${dishImg ? 'border-red-500 bg-red-500/10' : 'border-slate-700 hover:border-slate-500 hover:bg-slate-800'}`}
                >
                    {dishImg ? (
                        <img src={dishImg} className="h-8 w-8 object-cover mb-1 rounded" alt="Dish Ref" /> 
                    ) : (
                        <Utensils className="w-6 h-6 text-slate-500 mb-1" />
                    )}
                    <span className="text-[10px] uppercase font-bold text-slate-400 text-center">Adauga Poza Preparat</span>
                </div>

                {/* 4. Location */}
                <div 
                    onClick={() => handleCaptureOpen('LOCATION')}
                    className={`relative border border-dashed rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-all ${locationImg ? 'border-green-500 bg-green-500/10' : 'border-slate-700 hover:border-slate-500 hover:bg-slate-800'}`}
                >
                    {locationImg ? (
                        <img src={locationImg} className="h-8 w-8 object-cover mb-1 rounded" alt="Loc Ref" /> 
                    ) : (
                        <Building className="w-6 h-6 text-slate-500 mb-1" />
                    )}
                    <span className="text-[10px] uppercase font-bold text-slate-400 text-center">Adauga Poza Locatie</span>
                    <span className="absolute -top-2 -right-2 text-[8px] bg-green-500 text-black px-1 rounded font-bold animate-pulse">IMPORTANT</span>
                </div>
            </div>
        </div>

        {/* --- STUDIO GRID --- */}
        <div className="space-y-3">
          
          {/* REGENERATE */}
          <button 
            onClick={handleRegenerate}
            disabled={isProcessing}
            className={`w-full text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
              isReadyToLaunch 
                ? 'bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 shadow-green-900/20' 
                : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 shadow-red-900/20'
            }`}
          >
            {isProcessing ? <Loader2 className="animate-spin" /> : (isReadyToLaunch ? <Zap className="fill-white" /> : <RefreshCw />)}
            {isProcessing ? 'PROCESSING...' : (isReadyToLaunch ? 'LAUNCH CAMPAIGN' : 'REGENERATE')}
          </button>

          {/* GRID BUTTONS */}
          <div className="grid grid-cols-2 gap-3 relative">
            
            {/* ASPECT RATIO DROPDOWN */}
            <div className="relative">
              <button 
                onClick={() => setShowAspectRatioMenu(!showAspectRatioMenu)}
                className={`w-full p-3 rounded-lg border flex items-center justify-between gap-2 text-xs font-bold transition-all ${aspectRatio !== '1:1' ? 'bg-slate-800 border-yellow-500 text-yellow-400' : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'}`}
              >
                <div className="flex items-center gap-2">
                  <Monitor className="w-4 h-4" /> 
                  <span>{aspectRatio} MODE</span>
                </div>
                <ChevronDown className="w-3 h-3" />
              </button>
              
              {showAspectRatioMenu && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50 max-h-60 overflow-y-auto">
                  {ASPECT_RATIOS.map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => { setAspectRatio(ratio); setShowAspectRatioMenu(false); }}
                      className={`w-full text-left px-4 py-3 text-xs font-mono hover:bg-slate-800 transition-colors ${aspectRatio === ratio ? 'text-yellow-500 bg-slate-800/50' : 'text-slate-300'}`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* MAGIC EDIT */}
            <button 
              onClick={() => setIsMagicEditMode(!isMagicEditMode)}
              className={`p-3 rounded-lg border flex items-center gap-2 text-xs font-bold transition-all ${isMagicEditMode ? 'bg-slate-800 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'}`}
            >
              <Wand2 className="w-4 h-4" /> MAGIC EDIT
            </button>

            {/* NUTRITION */}
            <button 
              onClick={() => handleCaptureOpen('NUTRITION')}
              className={`p-3 rounded-lg border flex items-center gap-2 text-xs font-bold transition-all ${nutritionData ? 'bg-slate-800 border-blue-500 text-blue-400' : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <ScanEye className="w-4 h-4" /> NUTRITION
            </button>

            {/* MAGIC EXAMPLES */}
            <button 
              onClick={() => setShowMagicExamples(true)}
              className="bg-slate-900 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white p-3 rounded-lg flex items-center gap-2 text-xs font-bold transition-all hover:border-yellow-500/50"
            >
              <Film className="w-4 h-4" /> MAGIC EXAMPLES
            </button>
          </div>

          {/* BOTTOM ROW */}
          <div className="grid grid-cols-2 gap-3">
             <button 
              onClick={handlePrepTeam}
              disabled={isProcessing}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-500 hover:text-white p-3 rounded-lg flex items-center justify-center gap-2 text-xs font-bold transition-colors"
             >
               <HardHat className="w-4 h-4" /> PREP TEAM
             </button>
             <button 
              onClick={handleDetectionSquad}
              disabled={!generatedImage || isProcessing}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-500 hover:text-white p-3 rounded-lg flex items-center justify-center gap-2 text-xs font-bold transition-colors"
             >
               <ShieldCheck className="w-4 h-4" /> DETECTION SQUAD
             </button>
          </div>

          {/* DOWNLOAD */}
          <button 
            onClick={handleDownload}
            disabled={!generatedImage}
            className="w-full bg-slate-950 border border-slate-700 hover:border-orange-500 text-orange-500 hover:text-orange-400 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all mt-4 disabled:opacity-50"
          >
            <Download className="w-5 h-5" /> DOWNLOAD ASSET
          </button>
        </div>
      </div>

      {/* RIGHT COLUMN: PREVIEW & VIBE CODER */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Image Preview Area */}
        <div 
          className="relative bg-black rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center shadow-2xl transition-all duration-500 group mx-auto"
          style={{ 
            ...getAspectRatioStyle(),
            maxHeight: '70vh',
            width: '100%',
            maxWidth: aspectRatio === '21:9' || aspectRatio === '16:9' ? '100%' : 'auto'
          }}
        >
           {/* MAIN GENERATED IMAGE OR PLACEHOLDER */}
           {generatedImage ? (
             <img src={generatedImage} alt="Studio Output" className="w-full h-full object-contain" />
           ) : (
             <div className="text-center opacity-30">
               <ImageIcon className="w-24 h-24 mx-auto mb-4 text-slate-600" />
               <p className="text-slate-500 font-mono tracking-widest">NO ASSET LOADED</p>
             </div>
           )}

           {/* LOADING STATE */}
           {isProcessing && (
             <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-10">
               <Loader2 className="w-12 h-12 text-red-500 animate-spin mb-4" />
               <p className="text-red-400 font-mono animate-pulse">{statusMessage}</p>
             </div>
           )}

           {/* AGENT VISUAL OVERLAY */}
           {activeAgentOverlay && !isProcessing && (
             <div className="absolute inset-0 z-20 bg-black/90 backdrop-blur-sm animate-in fade-in flex flex-col items-center justify-center p-8">
                <div className="relative max-w-4xl w-full border-2 border-yellow-500/50 rounded-xl overflow-hidden shadow-2xl">
                  <img src={activeAgentOverlay.image} alt="Agent Action" className="w-full h-full object-cover" />
                  
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6 pt-12">
                    <h3 className="text-2xl font-bold text-yellow-500 mb-2 flex items-center gap-2">
                       {activeAgentOverlay.type === 'PREP_TEAM' ? <HardHat /> : <ShieldCheck />}
                       {activeAgentOverlay.type === 'PREP_TEAM' ? 'PREP TEAM: CONSTRUCTION' : 'DETECTION SQUAD: FORENSICS'}
                    </h3>
                    <p className="text-slate-300 italic text-lg leading-relaxed">
                      {activeAgentOverlay.type === 'PREP_TEAM' ? `"${prepTeamFeedback}"` : `"${detectionFeedback?.feedback}"`}
                    </p>
                  </div>

                  <button 
                    onClick={() => setActiveAgentOverlay(null)}
                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
             </div>
           )}

           {/* Magic Edit Overlay */}
           {isMagicEditMode && generatedImage && !isProcessing && !activeAgentOverlay && (
             <div className="absolute bottom-0 left-0 right-0 bg-slate-900/90 p-4 border-t border-cyan-500/30 backdrop-blur-md">
               <div className="flex gap-2">
                 <input 
                  type="text" 
                  value={editPrompt} 
                  onChange={e => setEditPrompt(e.target.value)}
                  placeholder="Describe your edit (e.g. 'Add steam', 'Remove background')..."
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-cyan-500"
                  autoFocus
                 />
                 <button 
                  onClick={handleMagicEdit}
                  className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 py-2 rounded-lg"
                 >
                   APPLY
                 </button>
               </div>
             </div>
           )}
           
           {/* Detection Squad Small Feedback Overlay (If overlay closed but data exists) */}
           {detectionFeedback && !isProcessing && !activeAgentOverlay && (
             <div className="absolute top-4 right-4 bg-slate-900/90 border border-slate-700 p-4 rounded-xl backdrop-blur-md max-w-xs animate-in slide-in-from-top-4">
                <div className="flex items-center gap-2 mb-2 border-b border-slate-700 pb-2">
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                  <span className="font-bold text-sm text-slate-200">Viral Quality Report</span>
                  <span className="ml-auto font-mono text-xl font-bold text-green-400">{detectionFeedback.score}</span>
                </div>
                <div className="space-y-2 text-xs text-slate-300">
                  <p><strong className="text-slate-500 uppercase">Flaw:</strong> {detectionFeedback.feedback}</p>
                  <p><strong className="text-slate-500 uppercase">Viral Tip:</strong> {detectionFeedback.viralTips}</p>
                </div>
                <div className="flex gap-2 mt-3">
                  <button 
                    onClick={() => setDetectionFeedback(null)} 
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-xs py-2 rounded text-slate-400"
                  >
                    Dismiss
                  </button>
                  <button 
                    onClick={() => setActiveAgentOverlay({ type: 'DETECTION_SQUAD', image: activeAgentOverlay?.image || '' })} 
                    className="flex-1 bg-green-900/30 hover:bg-green-900/50 text-green-400 text-xs py-2 rounded flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3 h-3" /> View Scene
                  </button>
                </div>
             </div>
           )}
        </div>

        {/* VIBE CODER INTEGRATION */}
        {generatedImage && (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                 <Bot className="w-6 h-6 text-yellow-500" /> Vibe Coder Studio
               </h3>
               <button 
                onClick={handleGenerateVideoScript}
                disabled={isProcessing}
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-4 py-2 rounded-lg text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(234,179,8,0.2)]"
               >
                 <Clapperboard className="w-4 h-4" /> GENERATE VIDEO PROMPT
               </button>
             </div>

             {videoScript ? (
               <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 relative group">
                 <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => navigator.clipboard.writeText(videoScript)}
                      className="text-slate-400 hover:text-white text-xs bg-slate-800 px-2 py-1 rounded"
                    >
                      COPY SCRIPT
                    </button>
                 </div>
                 <div className="prose prose-invert prose-sm max-w-none">
                   <p className="whitespace-pre-wrap font-mono text-slate-300 leading-relaxed">{videoScript}</p>
                 </div>
               </div>
             ) : (
               <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-6 text-center text-slate-500 text-sm">
                 Once you are happy with the image, ask the Vibe Coder to generate a video script based on it.
               </div>
             )}
          </div>
        )}

      </div>
    </div>
  );
};

export default PrototypeLab;