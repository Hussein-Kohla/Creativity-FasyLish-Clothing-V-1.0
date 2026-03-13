import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export interface InteractivePreviewProps {
    selectedType: string;
    selectedColor: string;
    selectedPattern: string;
    selectedMaterial: string;
    customText: string;
    selectedFont: string;
    selectedEffect: string;
    logoUrl: string | null;
}

export default function InteractivePreview({
    selectedType,
    selectedColor,
    selectedPattern,
    selectedMaterial,
    customText,
    selectedFont,
    selectedEffect,
    logoUrl
}: InteractivePreviewProps) {
    const { language } = useLanguage();

    // 3D Camera/Container State
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const containerRef = useRef<HTMLDivElement>(null);

    // Text State
    const [textPos, setTextPos] = useState({ x: 0, y: -40 });
    const [textScale, setTextScale] = useState(1);

    // Logo State
    const [logoPos, setLogoPos] = useState({ x: 0, y: 0 });
    const [logoScale, setLogoScale] = useState(1);

    // Dragging states
    const [isDragging, setIsDragging] = useState<'container' | 'text' | 'logo' | null>(null);
    const lastMousePos = useRef({ x: 0, y: 0 });

    // Handle Dragging
    const handleMouseDown = (e: React.MouseEvent, type: 'container' | 'text' | 'logo') => {
        // Only capture left clicks
        if (e.button !== 0) return;
        setIsDragging(type);
        lastMousePos.current = { x: e.clientX, y: e.clientY };
        if (type !== 'container') {
            e.stopPropagation(); // prevent container drag if dragging item
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;

        const deltaX = e.clientX - lastMousePos.current.x;
        const deltaY = e.clientY - lastMousePos.current.y;
        lastMousePos.current = { x: e.clientX, y: e.clientY };

        if (isDragging === 'container') {
            setRotation(prev => ({
                x: prev.x - deltaY * 0.5,
                y: prev.y + deltaX * 0.5
            }));
        } else if (isDragging === 'text') {
            // Adjust movement scale based on zoom so it feels 1:1
            setTextPos(prev => ({
                x: prev.x + deltaX / zoom,
                y: prev.y + deltaY / zoom
            }));
        } else if (isDragging === 'logo') {
            setLogoPos(prev => ({
                x: prev.x + deltaX / zoom,
                y: prev.y + deltaY / zoom
            }));
        }
    };

    const handleMouseUp = () => {
        setIsDragging(null);
    };

    const handleWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        setZoom(prev => Math.min(Math.max(0.3, prev - e.deltaY * 0.001), 3));
    };

    useEffect(() => {
        // Global mouse up to catch drags outside window
        window.addEventListener('mouseup', handleMouseUp);
        return () => window.removeEventListener('mouseup', handleMouseUp);
    }, []);

    // Ensure SVGs get colored correctly, whether hex or gradient
    const isGradient = selectedColor.startsWith('gradient-');
    let fillStr = selectedColor;
    let gradientStops = null;

    if (isGradient) {
        fillStr = "url(#color-gradient)";
        // Map preset to stops
        if (selectedColor === 'gradient-1') gradientStops = <><stop offset="0%" stopColor="#a855f7" /><stop offset="100%" stopColor="#ec4899" /></>;
        if (selectedColor === 'gradient-2') gradientStops = <><stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor="#2dd4bf" /></>;
        if (selectedColor === 'gradient-3') gradientStops = <><stop offset="0%" stopColor="#f97316" /><stop offset="100%" stopColor="#ef4444" /></>;
        if (selectedColor === 'gradient-4') gradientStops = <><stop offset="0%" stopColor="#111827" /><stop offset="100%" stopColor="#4b5563" /></>;
        if (selectedColor === 'gradient-5') gradientStops = <><stop offset="0%" stopColor="#6366f1" /><stop offset="50%" stopColor="#a855f7" /><stop offset="100%" stopColor="#ec4899" /></>;
        if (selectedColor === 'gradient-6') gradientStops = <><stop offset="0%" stopColor="#10b981" /><stop offset="100%" stopColor="#a3e635" /></>;
    }

    // Paths mapping
    const getPath = () => {
        switch (selectedType) {
            case 'tshirts':
                return "M 150 50 Q 200 65 250 50 L 320 120 L 290 150 L 260 120 L 260 350 Q 200 360 140 350 L 140 120 L 110 150 L 80 120 Z";
            case 'hoodie':
                return "M 150 80 Q 200 120 250 80 L 330 140 L 300 170 L 270 140 L 270 380 Q 200 390 130 380 L 130 140 L 100 170 L 70 140 Z M 160 80 C 160 30 240 30 240 80";
            case 'pants':
                return "M 150 50 L 250 50 L 270 150 L 270 350 L 210 350 L 200 180 L 190 350 L 130 350 L 130 150 Z";
            case 'dress':
                return "M 170 50 L 230 50 L 250 120 L 210 160 L 280 380 Q 200 400 120 380 L 190 160 L 150 120 Z";
            case 'skirt':
                return "M 160 50 Q 200 60 240 50 L 320 300 Q 200 320 80 300 Z";
            case 'shoes':
                return "M 150 200 C 150 150 200 150 220 180 L 280 220 C 300 240 300 300 280 300 L 100 300 C 80 300 80 250 100 220 Z";
            default:
                // Default generic shape
                return "M 150 50 Q 200 65 250 50 L 320 120 L 290 150 L 260 120 L 260 350 Q 200 360 140 350 L 140 120 L 110 150 L 80 120 Z";
        }
    };

    const currentPath = getPath();

    return (
        <div className="flex flex-col gap-4 w-full">
            <div
                ref={containerRef}
                className="relative w-full h-[600px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing shadow-inner flex items-center justify-center border border-white/10 group"
                onMouseDown={(e) => handleMouseDown(e, 'container')}
                onMouseMove={handleMouseMove}
                onWheel={handleWheel}
                style={{ perspective: '1200px' }}
            >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none mix-blend-overlay"></div>

                <div
                    className="relative w-[400px] h-[400px] transition-transform flex items-center justify-center transform-style-3d"
                    style={{
                        transform: `scale(${zoom}) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                        transition: isDragging === 'container' ? 'none' : 'transform 0.1s ease-out'
                    }}
                >
                    {/* Main SVG Render */}
                    <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl overflow-visible">
                        <defs>
                            {isGradient && (
                                <linearGradient id="color-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    {gradientStops}
                                </linearGradient>
                            )}
                            {/* Pattern Defs */}
                            <pattern id="pattern-stripe" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                                <rect width="10" height="20" fill="rgba(0,0,0,0.2)" />
                            </pattern>
                            <pattern id="pattern-check" width="40" height="40" patternUnits="userSpaceOnUse">
                                <rect width="20" height="20" fill="rgba(255,255,255,0.15)" />
                                <rect x="20" y="20" width="20" height="20" fill="rgba(255,255,255,0.15)" />
                            </pattern>

                            {/* Material Texture Defs */}
                            <filter id="material-cotton" x="0%" y="0%" width="100%" height="100%">
                                <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
                                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.15 0" in="noise" result="coloredNoise" />
                                <feBlend in="SourceGraphic" in2="coloredNoise" mode="multiply" />
                            </filter>
                            <filter id="material-denim" x="0%" y="0%" width="100%" height="100%">
                                <feTurbulence type="fractalNoise" baseFrequency="0.1 0.01" numOctaves="2" result="noise" />
                                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.25 0" in="noise" result="coloredNoise" />
                                <feBlend in="SourceGraphic" in2="coloredNoise" mode="multiply" />
                            </filter>
                            <filter id="material-leather" x="0%" y="0%" width="100%" height="100%">
                                <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="4" result="noise" />
                                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.3 0" in="noise" result="coloredNoise" />
                                <feBlend in="SourceGraphic" in2="coloredNoise" mode="multiply" />
                            </filter>

                            {/* Advanced Effects Defs */}
                            <filter id="effect-glow">
                                <feGaussianBlur stdDeviation="15" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* Base Clothing Path Colored */}
                        <path
                            d={currentPath}
                            fill={fillStr}
                            filter={
                                selectedEffect === 'glow' ? 'url(#effect-glow)' :
                                    selectedMaterial === 'cotton' ? 'url(#material-cotton)' :
                                        selectedMaterial === 'denim' ? 'url(#material-denim)' :
                                            selectedMaterial === 'leather' ? 'url(#material-leather)' :
                                                'none'
                            }
                            className="transition-all duration-300 pointer-events-none"
                            style={{
                                mixBlendMode: selectedEffect === 'metallic' ? 'screen' : 'normal',
                                opacity: selectedEffect === 'holo' ? 0.9 : 1
                            }}
                        />

                        {/* Pattern Overlay */}
                        {selectedPattern !== 'none' && (
                            <path
                                d={currentPath}
                                fill={`url(#pattern-${selectedPattern})`}
                                className="pointer-events-none mix-blend-overlay"
                            />
                        )}

                        {/* Shading Overlay for Realism */}
                        <path
                            d={currentPath}
                            className="pointer-events-none mix-blend-multiply opacity-30"
                            fill="url(#base-shading)"
                        />
                        <defs>
                            <linearGradient id="base-shading" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#000" stopOpacity="0.4" />
                                <stop offset="30%" stopColor="#000" stopOpacity="0" />
                                <stop offset="70%" stopColor="#000" stopOpacity="0" />
                                <stop offset="100%" stopColor="#000" stopOpacity="0.6" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Draggable Logo */}
                    {logoUrl && (
                        <div
                            className={`absolute cursor-move border-2 ${isDragging === 'logo' ? 'border-dashed border-cyan-400' : 'border-transparent hover:border-dashed hover:border-white/50'} p-1 group z-20`}
                            style={{
                                transform: `translate(${logoPos.x}px, ${logoPos.y}px) scale(${logoScale}) translateZ(20px)`,
                            }}
                            onMouseDown={(e) => handleMouseDown(e, 'logo')}
                        >
                            <img src={logoUrl} alt="Logo" className="w-[120px] h-[120px] object-contain drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] pointer-events-none" />
                            {/* Resize Handle */}
                            <div
                                className="absolute -bottom-2 -right-2 w-4 h-4 bg-cyan-400 rounded-full cursor-se-resize hidden group-hover:block"
                                onMouseDown={(e) => {
                                    e.stopPropagation();
                                    // A simple scale increment on click for demonstrative purposes, or track mouse similarly
                                    setLogoScale(s => s === 1 ? 1.5 : s === 1.5 ? 2 : 0.5);
                                }}
                                title={language === 'ar' ? 'انقر لتغيير الحجم' : 'Click to resize'}
                            />
                        </div>
                    )}

                    {/* Draggable Text */}
                    {customText && (
                        <div
                            className={`absolute cursor-move border-2 ${isDragging === 'text' ? 'border-dashed border-purple-400' : 'border-transparent hover:border-dashed hover:border-white/50'} p-2 group z-30 transition-shadow`}
                            style={{
                                transform: `translate(${textPos.x}px, ${textPos.y}px) scale(${textScale}) translateZ(30px)`,
                            }}
                            onMouseDown={(e) => handleMouseDown(e, 'text')}
                        >
                            <div className={`whitespace-nowrap pointer-events-none select-none drop-shadow-lg
                  ${selectedFont === 'inter' ? 'font-sans font-bold' : selectedFont === 'serif' ? 'font-serif' : selectedFont === 'mono' ? 'font-mono' : 'font-cursive text-3xl'}
                  ${selectedEffect === 'glow' ? 'text-white drop-shadow-[0_0_15px_rgba(255,255,255,1)]' : selectedEffect === 'holo' ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 font-black' : 'text-white/90'}
              `} style={{ fontSize: '3rem' }}>
                                {customText}
                            </div>
                            {/* Resize Handle */}
                            <div
                                className="absolute -bottom-2 -right-2 w-4 h-4 bg-purple-400 rounded-full cursor-se-resize hidden group-hover:block"
                                onMouseDown={(e) => {
                                    e.stopPropagation();
                                    setTextScale(s => s === 1 ? 1.5 : s === 1.5 ? 2 : 0.5);
                                }}
                                title={language === 'ar' ? 'انقر لتغيير الحجم' : 'Click to resize'}
                            />
                        </div>
                    )}
                </div>

                {/* Floating Help Note */}
                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md rounded-xl p-4 text-white/70 text-sm flex gap-6 px-6 z-40 border border-white/10 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="flex items-center gap-2"><i className="ri-drag-move-fill text-cyan-400"></i> {language === 'ar' ? 'اسحب الماوس للدوران والتنقل' : 'Drag to Rotate & Move items'}</span>
                    <span className="flex items-center gap-2"><i className="ri-zoom-in-line text-pink-400"></i> {language === 'ar' ? 'البكرة للزوم' : 'Scroll to Zoom'}</span>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                <button
                    onClick={() => { setZoom(1); setRotation({ x: 0, y: 0 }); setTextPos({ x: 0, y: -40 }); setTextScale(1); setLogoPos({ x: 0, y: 0 }); setLogoScale(1); }}
                    className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold transition-colors flex items-center gap-2"
                >
                    <i className="ri-focus-3-line text-xl"></i> {language === 'ar' ? 'إعادة ضبط الكاميرا' : 'Reset Camera'}
                </button>
            </div>
        </div>
    );
}
