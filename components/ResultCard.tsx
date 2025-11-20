
import React, { useState } from 'react';
import { GeneratedOutfit, Language, Product } from '../types';
import { editOutfitImage } from '../services/volcengineService';
import { translations } from '../services/translations';

interface ResultCardProps {
  outfit: GeneratedOutfit;
  onUpdate: (id: string, newUrl: string) => void;
  language: Language;
}

export const ResultCard: React.FC<ResultCardProps> = ({ outfit, onUpdate, language }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showInput, setShowInput] = useState(false);
  // New state for tracking selected product for details view
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const t = translations[language];

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    try {
      // Using the current image URL (which is base64) as source for the edit
      const newImageBase64 = await editOutfitImage(outfit.imageUrl, "image/png", prompt, language);
      onUpdate(outfit.id, newImageBase64);
      setShowInput(false);
      setPrompt('');
    } catch (error) {
      console.error("Failed to edit", error);
      alert("Failed to edit image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Share functionality handling for native mobile sharing (WeChat etc.)
  const handleShare = async () => {
    if (!outfit.imageUrl) return;

    try {
      // Convert base64 to blob for sharing
      const base64Response = await fetch(outfit.imageUrl);
      const blob = await base64Response.blob();
      const file = new File([blob], `outfit-${outfit.category}.png`, { type: blob.type });

      if (navigator.share) {
        await navigator.share({
          title: language === 'en' ? 'My Outfit' : '我的搭配',
          text: language === 'en' ? 'Check out this look!' : '看看这个搭配！',
          files: [file],
        });
      } else {
        alert(t.shareFail);
      }
    } catch (error) {
      console.log('Error sharing:', error);
      // Don't alert if user cancelled the share
    }
  };

  const displayName = t.categories[outfit.category];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full transition-all hover:shadow-md fade-in relative">
      
      {/* Product Details Overlay */}
      {selectedProduct && (
        <div className="absolute inset-0 z-20 bg-white/95 backdrop-blur-sm p-6 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-200">
          <div className="relative w-full flex flex-col items-center">
            <button 
              onClick={(e) => { e.stopPropagation(); setSelectedProduct(null); }}
              className="absolute right-0 top-0 p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-full transition-colors"
              aria-label={t.close}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="w-32 h-32 rounded-lg overflow-hidden shadow-md mb-4 border border-gray-200 flex-shrink-0">
              <img 
                src={selectedProduct.imageUrl} 
                alt={language === 'en' ? selectedProduct.nameEn : selectedProduct.nameZh}
                className="w-full h-full object-cover"
              />
            </div>
            
            <h4 className="text-lg font-bold text-gray-900 mb-1">
              {language === 'en' ? selectedProduct.nameEn : selectedProduct.nameZh}
            </h4>
            
            <p className="text-brand-600 font-bold text-xl mb-3">{selectedProduct.price}</p>
            
            <div className="w-full bg-gray-50 rounded-lg p-3 mb-4 text-left">
              <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">{t.nearestStore}</p>
              <div className="flex justify-between items-center">
                  <p className="text-sm font-medium text-gray-800">
                      {language === 'en' ? selectedProduct.storeNameEn : selectedProduct.storeNameZh}
                  </p>
                  <span className="text-xs text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-100">
                      {selectedProduct.distance}
                  </span>
              </div>
            </div>
            
            <p className="text-sm text-gray-500 mb-6 max-w-xs leading-relaxed line-clamp-3">
              {language === 'en' ? selectedProduct.descriptionEn : selectedProduct.descriptionZh}
            </p>
            
            <button 
              className="w-full max-w-[200px] bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-black transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              {t.visitStore}
            </button>
          </div>
        </div>
      )}

      <div className="relative group aspect-[9/16] bg-gray-50 overflow-hidden">
        <img 
          src={outfit.imageUrl} 
          alt={displayName} 
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover transition-opacity duration-500 ${isLoading ? 'opacity-50' : 'opacity-100'}`}
        />
        
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* Hover Overlay for Actions */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
             <div className="flex gap-2">
                <button 
                  onClick={() => {
                      const link = document.createElement('a');
                      link.href = outfit.imageUrl;
                      link.download = `outfit-${outfit.category}.png`;
                      link.click();
                  }}
                  className="text-white hover:text-brand-300 transition-colors bg-white/10 p-2 rounded-full backdrop-blur-sm"
                  title={t.download}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                </button>
                <button 
                  onClick={handleShare}
                  className="text-white hover:text-brand-300 transition-colors bg-white/10 p-2 rounded-full backdrop-blur-sm"
                  title={t.share}
                >
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
                   </svg>
                </button>
             </div>

             <button 
                onClick={() => setShowInput(!showInput)}
                className="bg-white text-gray-900 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1 hover:bg-brand-50 transition-colors shadow-sm"
             >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l2.846-.813a11.19 11.19 0 0 0 3.58-1.225l7.931-7.931a2.1 2.1 0 0 1 0 2.965l-7.931 7.932a11.186 11.186 0 0 1-3.586 1.064ZM9 10.5c-.371.65-.709 1.341-1.002 2.05m9-9a1.875 1.875 0 0 0-2.652 0l-9 9a1.875 1.875 0 0 0-.628 1.474l.357 10.357a1.875 1.875 0 0 0 2.257 2.257l10.357-.357a1.875 1.875 0 0 0 1.474-.628l9-9a1.875 1.875 0 0 0 0-2.652l-6.68-6.682Z" />
                </svg>
                {t.edit}
             </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-gray-900">{displayName}</h3>
            <div className="h-1 w-10 bg-brand-200 rounded mt-1"></div>
          </div>
        </div>

        {showInput && (
          <div className="mb-4 animate-in slide-in-from-bottom-2 fade-in duration-300">
            <form onSubmit={handleEdit} className="relative">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={t.editPlaceholder}
                className="w-full text-sm border border-gray-200 bg-gray-50 rounded-lg pl-3 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                disabled={isLoading}
              />
              <button 
                type="submit"
                disabled={!prompt.trim() || isLoading}
                className="absolute right-1 top-1 bottom-1 px-2 text-brand-600 disabled:text-gray-300 hover:text-brand-700 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                </svg>
              </button>
            </form>
          </div>
        )}

        {/* Matched Products Section */}
        {outfit.matchedProducts && outfit.matchedProducts.length > 0 && (
          <div className="mt-2 pt-3 border-t border-gray-100">
            <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-2">{t.availableInStore}</p>
            <div className="space-y-3">
              {outfit.matchedProducts.map((product) => (
                <div 
                  key={product.id} 
                  onClick={() => setSelectedProduct(product)}
                  className="flex items-center gap-3 group cursor-pointer hover:bg-gray-50 p-2 -mx-2 rounded-lg transition-colors"
                >
                  <div className="w-10 h-10 rounded-md bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-200">
                    <img 
                      src={product.imageUrl} 
                      alt={language === 'en' ? product.nameEn : product.nameZh} 
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-xs font-medium text-gray-800 truncate group-hover:text-brand-600 transition-colors">
                      {language === 'en' ? product.nameEn : product.nameZh}
                    </p>
                    <div className="flex items-center gap-2">
                        <p className="text-[10px] text-gray-500">{product.price}</p>
                        {product.distance && (
                            <span className="text-[9px] text-brand-600 bg-brand-50 px-1.5 rounded-full border border-brand-100">
                                {product.distance}
                            </span>
                        )}
                    </div>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                      </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
