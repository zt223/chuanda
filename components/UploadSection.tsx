
import React, { useState, useRef } from 'react';
import { UploadedImage, Language } from '../types';
import { translations } from '../services/translations';

interface UploadSectionProps {
  onGenerate: (clothing: UploadedImage, model: UploadedImage | null) => void;
  isProcessing: boolean;
  language: Language;
}

export const UploadSection: React.FC<UploadSectionProps> = ({ onGenerate, isProcessing, language }) => {
  const [clothingPreview, setClothingPreview] = useState<string | null>(null);
  const [clothingFile, setClothingFile] = useState<UploadedImage | null>(null);
  
  const [modelPreview, setModelPreview] = useState<string | null>(null);
  const [modelFile, setModelFile] = useState<UploadedImage | null>(null);

  const clothingInputRef = useRef<HTMLInputElement>(null);
  const modelInputRef = useRef<HTMLInputElement>(null);
  
  const t = translations[language];

  const handleClothingChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) processClothing(file);
  };

  const handleModelChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) processModel(file);
  };

  const processClothing = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      const image = { base64, mimeType: file.type };
      setClothingPreview(base64);
      setClothingFile(image);
    };
    reader.readAsDataURL(file);
  };

  const processModel = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      const image = { base64, mimeType: file.type };
      setModelPreview(base64);
      setModelFile(image);
    };
    reader.readAsDataURL(file);
  };

  const handleDropClothing = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processClothing(e.dataTransfer.files[0]);
    }
  };

  const handleGenerateClick = () => {
    if (clothingFile) {
      onGenerate(clothingFile, modelFile);
    }
  };

  const resetClothing = (e: React.MouseEvent) => {
    e.stopPropagation();
    setClothingPreview(null);
    setClothingFile(null);
    if(clothingInputRef.current) clothingInputRef.current.value = '';
  };

  const resetModel = (e: React.MouseEvent) => {
    e.stopPropagation();
    setModelPreview(null);
    setModelFile(null);
    if(modelInputRef.current) modelInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-xl mx-auto mb-8 space-y-4">
      
      {/* Layout: Two columns on sm+, one column on xs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Model Upload Section (Optional) - 1/3 width */}
        <div className="sm:col-span-1">
          <div 
            className={`h-full min-h-[350px] border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all cursor-pointer relative overflow-hidden group
              ${modelPreview ? 'border-brand-300 bg-brand-50' : 'border-gray-200 hover:border-brand-300 hover:bg-gray-50'}`}
            onClick={() => !modelPreview && modelInputRef.current?.click()}
          >
            <input
              type="file"
              ref={modelInputRef}
              onChange={handleModelChange}
              className="hidden"
              accept="image/*"
            />

            {modelPreview ? (
               <>
                <img src={modelPreview} alt="Model" className="absolute inset-0 w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
                <button 
                    onClick={resetModel}
                    className="absolute top-2 right-2 bg-white/90 hover:bg-white text-gray-700 p-1.5 rounded-full shadow-sm z-10"
                    title={t.remove}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                </button>
                <div className="absolute bottom-0 inset-x-0 py-2 text-xs font-medium text-white z-10">
                  {t.customModel}
                </div>
               </>
            ) : (
              <>
                <div className="w-10 h-10 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                     <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                   </svg>
                </div>
                <h3 className="text-xs font-bold text-gray-700 mb-0.5">{t.uploadModelTitle}</h3>
                <p className="text-[10px] text-gray-400 leading-tight">{t.uploadModelSubtitle}</p>
              </>
            )}
          </div>
        </div>

        {/* Clothing Upload Section (Required) - 2/3 width */}
        <div className="sm:col-span-2">
          <div 
            className={`h-full min-h-[240px] sm:min-h-[350px] border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all relative overflow-hidden
              ${clothingPreview ? 'border-brand-500 bg-white' : 'border-brand-200 hover:border-brand-400 hover:bg-brand-50 cursor-pointer group'}`}
            onClick={() => !clothingPreview && clothingInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDropClothing}
          >
            <input
              type="file"
              ref={clothingInputRef}
              onChange={handleClothingChange}
              className="hidden"
              accept="image/*"
            />

            {clothingPreview ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="aspect-[4/3] w-full max-h-[300px] relative rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shadow-inner">
                    <img src={clothingPreview} alt="Uploaded Clothing" className="w-full h-full object-contain" />
                </div>
                
                {/* Overlay when processing */}
                {isProcessing && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 rounded-xl">
                    <div className="animate-spin rounded-full h-10 w-10 border-4 border-brand-500 border-t-transparent mb-3"></div>
                    <p className="text-brand-900 font-medium animate-pulse text-sm">{t.consulting}</p>
                    </div>
                )}

                {!isProcessing && (
                    <button 
                        onClick={resetClothing}
                        className="absolute top-2 right-2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-md transition-all z-20"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
              </div>
            ) : (
              <>
                <div className="w-14 h-14 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{t.uploadClothTitle}</h3>
                <p className="text-gray-500 text-sm mb-3">{t.uploadClothSubtitle}</p>
                <p className="text-xs text-gray-400">{t.supports}</p>
              </>
            )}
          </div>
        </div>

      </div>

      {/* Action Button */}
      <button
        onClick={handleGenerateClick}
        disabled={!clothingFile || isProcessing}
        className={`w-full py-3.5 rounded-xl font-bold text-lg shadow-sm transition-all flex items-center justify-center gap-2
          ${!clothingFile || isProcessing
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
            : 'bg-brand-600 text-white hover:bg-brand-700 hover:shadow-md active:scale-[0.99]'}`}
      >
        {isProcessing ? (
            <>
             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
             {t.generating}
            </>
        ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l2.846-.813a11.19 11.19 0 0 0 3.58-1.225l7.931-7.931a2.1 2.1 0 0 1 0 2.965l-7.931 7.932a11.186 11.186 0 0 1-3.586 1.064ZM9 10.5c-.371.65-.709 1.341-1.002 2.05m9-9a1.875 1.875 0 0 0-2.652 0l-9 9a1.875 1.875 0 0 0-.628 1.474l.357 10.357a1.875 1.875 0 0 0 2.257 2.257l10.357-.357a1.875 1.875 0 0 0 1.474-.628l9-9a1.875 1.875 0 0 0 0-2.652l-6.68-6.682Z" />
              </svg>
              {t.generate}
            </>
        )}
      </button>

    </div>
  );
};
