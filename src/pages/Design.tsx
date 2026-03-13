import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

// ─── Types ────────────────────────────────────────────────────────────────────
interface DesignState {
  outfit: string;
  color: string;
  colorName: string;
  pattern: string;
  material: string;
  text: string;
  font: string;
  textPos: string;
  effect: string;
  size: string;
  qty: number;
  logoUrl: string | null;
  logoX: number;
  logoY: number;
  logoSize: number;
  delivery: string;
}

interface OutfitDef {
  id: string;
  nameEn: string;
  nameAr: string;
  cat: string;
  catAr: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const COLORS = [
  { n: 'Black', nAr: 'أسود', h: '#1a1a1a' },
  { n: 'White', nAr: 'أبيض', h: '#f0f0f0' },
  { n: 'Navy', nAr: 'كحلي', h: '#1e3a5f' },
  { n: 'Red', nAr: 'أحمر', h: '#cc2222' },
  { n: 'Forest', nAr: 'أخضر غابة', h: '#1a5c2e' },
  { n: 'Burgundy', nAr: 'بورجوندي', h: '#6b1a1a' },
  { n: 'Camel', nAr: 'جملي', h: '#c4914a' },
  { n: 'Slate', nAr: 'رمادي', h: '#4a5568' },
  { n: 'Dusty Pink', nAr: 'وردي', h: '#c47a85' },
  { n: 'Sky Blue', nAr: 'أزرق سماوي', h: '#3b82f6' },
  { n: 'Olive', nAr: 'زيتوني', h: '#6b7a24' },
  { n: 'Charcoal', nAr: 'فحمي', h: '#2d3748' },
  { n: 'Cream', nAr: 'كريمي', h: '#e8dcc8' },
  { n: 'Purple', nAr: 'بنفسجي', h: '#6b46c1' },
  { n: 'Terracotta', nAr: 'تيراكوتا', h: '#b54a2a' },
  { n: 'Mint', nAr: 'نعناعي', h: '#3aaa7a' },
  { n: 'Gradient: Purple–Pink', nAr: 'تدرج: بنفسجي-وردي', h: 'gradient-1' },
  { n: 'Gradient: Blue–Teal', nAr: 'تدرج: أزرق-فيروزي', h: 'gradient-2' },
  { n: 'Gradient: Sunset', nAr: 'تدرج: غروب', h: 'gradient-3' },
  { n: 'Gradient: Dark', nAr: 'تدرج: داكن', h: 'gradient-4' },
];

const GRADIENTS: Record<string, [string, string]> = {
  'gradient-1': ['#7F77DD', '#ec4899'],
  'gradient-2': ['#3b82f6', '#14b8a6'],
  'gradient-3': ['#f97316', '#ef4444'],
  'gradient-4': ['#1a1a2e', '#4a5568'],
};

const OUTFITS: OutfitDef[] = [
  { id: 'classic-tee', nameEn: 'Classic T-Shirt', nameAr: 'تيشرت كلاسيكي', cat: 'Tops', catAr: 'توبس' },
  { id: 'vneck-tee', nameEn: 'V-Neck Tee', nameAr: 'تيشرت ياقة V', cat: 'Tops', catAr: 'توبس' },
  { id: 'longsleeve', nameEn: 'Long Sleeve', nameAr: 'كم طويل', cat: 'Tops', catAr: 'توبس' },
  { id: 'polo', nameEn: 'Polo Shirt', nameAr: 'بولو شيرت', cat: 'Tops', catAr: 'توبس' },
  { id: 'oversized', nameEn: 'Oversized', nameAr: 'أوفرسايز', cat: 'Tops', catAr: 'توبس' },
  { id: 'crop-top', nameEn: 'Crop Top', nameAr: 'كروب توب', cat: 'Tops', catAr: 'توبس' },
  { id: 'hoodie', nameEn: 'Hoodie', nameAr: 'هودي', cat: 'Hoodies', catAr: 'هوديات' },
  { id: 'zip-hoodie', nameEn: 'Zip Hoodie', nameAr: 'هودي زيبر', cat: 'Hoodies', catAr: 'هوديات' },
  { id: 'sweatshirt', nameEn: 'Sweatshirt', nameAr: 'سويتشيرت', cat: 'Hoodies', catAr: 'هوديات' },
  { id: 'jeans', nameEn: 'Jeans', nameAr: 'جينز', cat: 'Bottoms', catAr: 'بناطيل' },
  { id: 'joggers', nameEn: 'Joggers', nameAr: 'جوجر', cat: 'Bottoms', catAr: 'بناطيل' },
  { id: 'shorts', nameEn: 'Shorts', nameAr: 'شورت', cat: 'Bottoms', catAr: 'بناطيل' },
  { id: 'skirt', nameEn: 'Mini Skirt', nameAr: 'جيبة قصيرة', cat: 'Bottoms', catAr: 'بناطيل' },
  { id: 'maxi-skirt', nameEn: 'Maxi Skirt', nameAr: 'جيبة ماكسي', cat: 'Bottoms', catAr: 'بناطيل' },
  { id: 'dress', nameEn: 'Dress', nameAr: 'فستان', cat: 'Dresses', catAr: 'فساتين' },
  { id: 'maxi-dress', nameEn: 'Maxi Dress', nameAr: 'فستان ماكسي', cat: 'Dresses', catAr: 'فساتين' },
  { id: 'bomber', nameEn: 'Bomber Jacket', nameAr: 'جاكيت بومبر', cat: 'Jackets', catAr: 'جاكيتات' },
  { id: 'denim-jacket', nameEn: 'Denim Jacket', nameAr: 'جاكيت جينز', cat: 'Jackets', catAr: 'جاكيتات' },
  { id: 'blazer', nameEn: 'Blazer', nameAr: 'بليزر', cat: 'Jackets', catAr: 'جاكيتات' },
  { id: 'trenchcoat', nameEn: 'Trench Coat', nameAr: 'ترنش كوت', cat: 'Jackets', catAr: 'جاكيتات' },
  { id: 'sneakers', nameEn: 'Sneakers', nameAr: 'سنيكرز', cat: 'Shoes', catAr: 'أحذية' },
  { id: 'boots', nameEn: 'Boots', nameAr: 'بوتس', cat: 'Shoes', catAr: 'أحذية' },
  { id: 'cap', nameEn: 'Cap', nameAr: 'كاب', cat: 'Accessories', catAr: 'إكسسوارات' },
];

const MATERIALS = [
  { id: 'cotton', en: 'Cotton', ar: 'قطن', descEn: 'Soft & breathable', descAr: 'ناعم ومريح' },
  { id: 'polyester', en: 'Polyester', ar: 'بوليستر', descEn: 'Wrinkle-resistant', descAr: 'مقاوم للتجاعيد' },
  { id: 'silk', en: 'Silk', ar: 'حرير', descEn: 'Luxurious & smooth', descAr: 'فاخر ولامع' },
  { id: 'wool', en: 'Wool', ar: 'صوف', descEn: 'Warm & insulating', descAr: 'دافئ وعازل' },
  { id: 'denim', en: 'Denim', ar: 'دنيم', descEn: 'Strong & durable', descAr: 'قوي ومتين' },
  { id: 'leather', en: 'Leather', ar: 'جلد', descEn: 'Elegant & premium', descAr: 'أنيق وفاخر' },
  { id: 'linen', en: 'Linen', ar: 'كتان', descEn: 'Lightweight, summer-ready', descAr: 'خفيف ومثالي للصيف' },
  { id: 'velvet', en: 'Velvet', ar: 'مخمل', descEn: 'Rich texture', descAr: 'ملمس غني' },
  { id: 'fleece', en: 'Fleece', ar: 'فليس', descEn: 'Cozy & soft', descAr: 'دافئ وناعم' },
  { id: 'mesh', en: 'Mesh / Dry-Fit', ar: 'شبكي / دراي فت', descEn: 'Sport performance', descAr: 'أداء رياضي' },
];

const EFFECTS = [
  { id: 'none', en: 'Normal', ar: 'طبيعي' },
  { id: 'glow', en: 'Neon Glow', ar: 'متوهج نيون' },
  { id: 'metallic', en: 'Metallic Foil', ar: 'معدني' },
  { id: 'holo', en: 'Holographic', ar: 'هولوجرام' },
  { id: 'vintage', en: 'Vintage', ar: 'فينتاج' },
  { id: 'emboss', en: 'Embossed', ar: 'بارز' },
  { id: 'puff', en: 'Puff Print', ar: 'طباعة منتفخة' },
  { id: 'uv', en: 'UV Reactive', ar: 'يتوهج في الظلام' },
];

const PATTERNS = [
  { id: 'none', en: 'Solid', ar: 'سادة' },
  { id: 'stripe', en: 'Stripes', ar: 'مخطط' },
  { id: 'check', en: 'Checkered', ar: 'كاروهات' },
  { id: 'dots', en: 'Polka Dots', ar: 'نقاط' },
  { id: 'camo', en: 'Camouflage', ar: 'مموه' },
  { id: 'tiedye', en: 'Tie-Dye', ar: 'تاي داي' },
  { id: 'floral', en: 'Floral', ar: 'زهري' },
  { id: 'geo', en: 'Geometric', ar: 'هندسي' },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];

const DELIVERY = [
  { id: 'standard', en: 'Standard (7–10 days)', ar: 'عادي (٧-١٠ أيام)', price: 0 },
  { id: 'express', en: 'Express (3–5 days)', ar: 'سريع (٣-٥ أيام)', price: 8 },
  { id: 'overnight', en: 'Overnight (1–2 days)', ar: 'في يوم (١-٢ يوم)', price: 24 },
];

// ─── SVG Helpers ──────────────────────────────────────────────────────────────
function shadeHex(hex: string, amt: number): string {
  if (!hex.startsWith('#')) return hex;
  const r = Math.max(0, Math.min(255, parseInt(hex.slice(1, 3), 16) + amt));
  const g = Math.max(0, Math.min(255, parseInt(hex.slice(3, 5), 16) + amt));
  const b = Math.max(0, Math.min(255, parseInt(hex.slice(5, 7), 16) + amt));
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

function lum(hex: string): number {
  if (!hex.startsWith('#')) return 128;
  return 0.299 * parseInt(hex.slice(1, 3), 16) + 0.587 * parseInt(hex.slice(3, 5), 16) + 0.114 * parseInt(hex.slice(5, 7), 16);
}

function resolveColor(color: string): string {
  if (GRADIENTS[color]) return GRADIENTS[color][0];
  return color;
}

// ─── SVG Clothing Drawings ────────────────────────────────────────────────────
function getClothingSVG(id: string, color: string, pattern: string, patternId: string = 'mainpat'): string {
  const base = resolveColor(color);
  const fill = pattern === 'none' ? base : `url(#${patternId})`;
  const s = shadeHex(base, -38);
  const hl = shadeHex(base, 48);

  const drawings: Record<string, string> = {
    'classic-tee': `
      <path d="M80,55 L50,70 L38,110 L65,118 L65,320 L255,320 L255,118 L282,110 L270,70 L240,55 L200,38 Q160,28 120,38 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M120,38 Q160,28 200,38 L200,55 Q160,42 120,55 Z" fill="${s}" opacity="0.4"/>
      <path d="M80,55 L50,70 L38,110 L65,118 L65,55 Z" fill="${s}" opacity="0.18"/>
      <path d="M240,55 L270,70 L282,110 L255,118 L255,55 Z" fill="${s}" opacity="0.12"/>
      <path d="M65,200 Q160,212 255,200" fill="none" stroke="${hl}" stroke-width="0.8" opacity="0.15"/>`,

    'vneck-tee': `
      <path d="M80,55 L50,70 L38,110 L65,118 L65,320 L255,320 L255,118 L282,110 L270,70 L240,55 L200,38 L160,88 L120,38 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M120,38 L160,88 L200,38 L200,55 L160,102 L120,55 Z" fill="${s}" opacity="0.3"/>
      <path d="M80,55 L50,70 L38,110 L65,118 L65,55 Z" fill="${s}" opacity="0.18"/>
      <path d="M240,55 L270,70 L282,110 L255,118 L255,55 Z" fill="${s}" opacity="0.12"/>`,

    'longsleeve': `
      <path d="M80,55 L30,90 L18,165 L18,205 L52,205 L65,132 L65,320 L255,320 L255,132 L268,205 L302,205 L302,165 L290,90 L240,55 L200,38 Q160,28 120,38 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M120,38 Q160,28 200,38 L200,55 Q160,42 120,55 Z" fill="${s}" opacity="0.35"/>
      <path d="M80,55 L30,90 L18,165 L52,205 L65,132 L65,55 Z" fill="${s}" opacity="0.22"/>
      <path d="M240,55 L290,90 L302,165 L268,205 L255,132 L255,55 Z" fill="${s}" opacity="0.14"/>
      <rect x="15" y="196" width="38" height="10" rx="4" fill="${s}" opacity="0.5"/>
      <rect x="267" y="196" width="38" height="10" rx="4" fill="${s}" opacity="0.5"/>`,

    'polo': `
      <path d="M80,55 L50,70 L38,110 L65,118 L65,320 L255,320 L255,118 L282,110 L270,70 L240,55 L200,38 L175,44 L160,40 L145,44 L120,38 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M145,44 L160,40 L175,44 L178,92 L160,98 L142,92 Z" fill="${hl}" opacity="0.85" stroke="${s}" stroke-width="1"/>
      <circle cx="160" cy="66" r="2.5" fill="${s}" opacity="0.55"/>
      <circle cx="160" cy="76" r="2.5" fill="${s}" opacity="0.55"/>
      <path d="M80,55 L50,70 L38,110 L65,118 L65,55 Z" fill="${s}" opacity="0.18"/>
      <path d="M240,55 L270,70 L282,110 L255,118 L255,55 Z" fill="${s}" opacity="0.12"/>`,

    'oversized': `
      <path d="M68,50 L28,74 L15,122 L52,132 L55,345 L265,345 L268,132 L305,122 L292,74 L252,50 L205,30 Q160,18 115,30 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M115,30 Q160,18 205,30 L205,50 Q160,36 115,50 Z" fill="${s}" opacity="0.35"/>
      <path d="M68,50 L28,74 L15,122 L52,132 L52,50 Z" fill="${s}" opacity="0.22"/>
      <path d="M252,50 L292,74 L305,122 L268,132 L268,50 Z" fill="${s}" opacity="0.14"/>`,

    'crop-top': `
      <path d="M90,55 L60,68 L48,105 L75,112 L75,230 L245,230 L245,112 L272,105 L260,68 L230,55 L200,40 Q160,30 120,40 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M120,40 Q160,30 200,40 L200,55 Q160,43 120,55 Z" fill="${s}" opacity="0.35"/>
      <path d="M90,55 L60,68 L48,105 L75,112 L75,55 Z" fill="${s}" opacity="0.2"/>
      <path d="M230,55 L260,68 L272,105 L245,112 L245,55 Z" fill="${s}" opacity="0.14"/>
      <path d="M75,228 L245,228" stroke="${s}" stroke-width="1.8" opacity="0.5"/>`,

    'hoodie': `
      <path d="M75,58 L35,82 L22,134 L58,144 L58,345 L262,345 L262,144 L298,134 L285,82 L245,58 L205,38 Q160,26 115,38 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M115,38 Q128,28 145,24 Q160,20 175,24 Q192,28 205,38 L195,56 Q180,42 160,40 Q140,42 125,56 Z" fill="${s}" opacity="0.5"/>
      <path d="M75,58 L35,82 L22,134 L58,144 L58,58 Z" fill="${s}" opacity="0.22"/>
      <path d="M245,58 L285,82 L298,134 L262,144 L262,58 Z" fill="${s}" opacity="0.14"/>
      <rect x="130" y="258" width="60" height="48" rx="5" fill="${s}" opacity="0.2" stroke="${s}" stroke-width="0.8"/>
      <path d="M58,258 L262,258 L262,275 L58,275 Z" fill="${s}" opacity="0.1"/>`,

    'zip-hoodie': `
      <path d="M75,58 L35,82 L22,134 L58,144 L58,345 L160,345 L160,58" fill="${fill}" stroke="${s}" stroke-width="1" opacity="0.97"/>
      <path d="M245,58 L285,82 L298,134 L262,144 L262,345 L160,345 L160,58" fill="${shadeHex(base, -8)}" stroke="${s}" stroke-width="1" opacity="0.97"/>
      <path d="M75,58 L35,82 L22,134 L58,144 L58,58 Z" fill="${s}" opacity="0.2"/>
      <path d="M245,58 L285,82 L298,134 L262,144 L262,58 Z" fill="${s}" opacity="0.14"/>
      <path d="M115,36 Q135,28 160,26 Q185,28 205,36" fill="${s}" opacity="0.4" stroke="${s}" stroke-width="1.2"/>
      <line x1="160" y1="26" x2="160" y2="345" stroke="${s}" stroke-width="2" opacity="0.6"/>
      <rect x="155" y="102" width="10" height="15" rx="2.5" fill="${s}" opacity="0.6"/>`,

    'sweatshirt': `
      <path d="M80,55 L40,78 L28,128 L62,137 L62,338 L258,338 L258,137 L292,128 L280,78 L240,55 L200,40 Q160,30 120,40 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M120,40 Q160,30 200,40 L200,55 Q160,43 120,55 Z" fill="${s}" opacity="0.35"/>
      <path d="M80,55 L40,78 L28,128 L62,137 L62,55 Z" fill="${s}" opacity="0.2"/>
      <path d="M240,55 L280,78 L292,128 L258,137 L258,55 Z" fill="${s}" opacity="0.14"/>
      <path d="M62,308 L62,322 L258,322 L258,308" fill="none" stroke="${s}" stroke-width="1.5" opacity="0.4"/>`,

    'jeans': `
      <path d="M62,40 L62,232 L85,385 L140,385 L160,265 L180,385 L235,385 L258,232 L258,40 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M62,40 L62,82 L258,82 L258,40 Z" fill="${s}" opacity="0.18"/>
      <line x1="160" y1="40" x2="160" y2="255" stroke="${s}" stroke-width="1.5" opacity="0.5"/>
      <path d="M62,82 Q160,96 258,82" fill="none" stroke="${s}" stroke-width="1" opacity="0.4"/>
      <path d="M95,112 Q100,185 90,235" fill="none" stroke="${hl}" stroke-width="1.5" opacity="0.35"/>
      <path d="M225,112 Q220,185 230,235" fill="none" stroke="${hl}" stroke-width="1.5" opacity="0.35"/>
      <rect x="62" y="37" width="196" height="9" rx="3" fill="${s}" opacity="0.35"/>
      <rect x="144" y="40" width="32" height="19" rx="3" fill="${s}" opacity="0.22"/>
      <circle cx="160" cy="52" r="3.5" fill="${s}" opacity="0.5"/>`,

    'joggers': `
      <path d="M65,42 L62,232 L82,374 L138,374 L158,258 L178,374 L234,374 L255,232 L255,42 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <rect x="60" y="36" width="200" height="13" rx="6" fill="${s}" opacity="0.3"/>
      <path d="M82,38 Q160,30 238,38" fill="none" stroke="${s}" stroke-width="1.5" opacity="0.5"/>
      <line x1="158" y1="42" x2="158" y2="250" stroke="${s}" stroke-width="1.2" opacity="0.4"/>
      <rect x="66" y="363" width="70" height="12" rx="5" fill="${s}" opacity="0.4"/>
      <rect x="184" y="363" width="70" height="12" rx="5" fill="${s}" opacity="0.4"/>`,

    'shorts': `
      <path d="M65,42 L62,222 L96,222 L158,184 L222,222 L255,222 L255,42 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <rect x="60" y="37" width="200" height="10" rx="4" fill="${s}" opacity="0.3"/>
      <line x1="158" y1="42" x2="158" y2="192" stroke="${s}" stroke-width="1.5" opacity="0.45"/>
      <path d="M62,82 Q160,94 258,82" fill="none" stroke="${s}" stroke-width="1" opacity="0.35"/>
      <path d="M96,220 Q130,228 158,225 Q186,228 222,220" fill="none" stroke="${s}" stroke-width="1.2" opacity="0.45"/>`,

    'skirt': `
      <path d="M100,42 L258,42 L280,235 L40,235 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <rect x="98" y="36" width="164" height="10" rx="4" fill="${s}" opacity="0.35"/>
      <path d="M120,52 L105,232" fill="none" stroke="${s}" stroke-width="0.8" opacity="0.25"/>
      <path d="M160,52 L158,232" fill="none" stroke="${s}" stroke-width="0.8" opacity="0.2"/>
      <path d="M200,52 L215,232" fill="none" stroke="${s}" stroke-width="0.8" opacity="0.25"/>
      <path d="M40,230 L280,230" stroke="${s}" stroke-width="1.5" opacity="0.45"/>`,

    'maxi-skirt': `
      <path d="M105,42 L255,42 L288,395 L32,395 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <rect x="103" y="36" width="154" height="10" rx="4" fill="${s}" opacity="0.35"/>
      <path d="M130,52 L105,392" fill="none" stroke="${s}" stroke-width="0.8" opacity="0.2"/>
      <path d="M160,52 L158,392" fill="none" stroke="${s}" stroke-width="0.8" opacity="0.18"/>
      <path d="M190,52 L215,392" fill="none" stroke="${s}" stroke-width="0.8" opacity="0.2"/>
      <path d="M32,388 L288,388" stroke="${s}" stroke-width="1.5" opacity="0.4"/>`,

    'dress': `
      <path d="M100,30 L80,50 L90,66 L68,345 L252,345 L230,66 L240,50 L220,30 L190,18 Q160,12 130,18 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M130,18 Q160,12 190,18 L190,30 L180,38 Q160,30 140,38 L130,30 Z" fill="${s}" opacity="0.4"/>
      <path d="M100,30 L80,50 L90,66 L100,30 Z" fill="${s}" opacity="0.2"/>
      <path d="M220,30 L240,50 L230,66 L220,30 Z" fill="${s}" opacity="0.15"/>
      <path d="M90,128 Q160,142 230,128" fill="none" stroke="${s}" stroke-width="0.8" opacity="0.3"/>`,

    'maxi-dress': `
      <path d="M105,30 L85,52 L92,66 L55,405 L265,405 L228,66 L235,52 L215,30 L188,18 Q160,12 132,18 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M132,18 Q160,12 188,18 L188,30 L178,38 Q160,30 142,38 L132,30 Z" fill="${s}" opacity="0.4"/>
      <path d="M105,30 L85,52 L92,66 L105,30 Z" fill="${s}" opacity="0.2"/>
      <path d="M215,30 L235,52 L228,66 L215,30 Z" fill="${s}" opacity="0.15"/>
      <path d="M92,122 Q160,136 228,122" fill="none" stroke="${s}" stroke-width="0.8" opacity="0.3"/>
      <path d="M68,388 L252,388" stroke="${s}" stroke-width="1" opacity="0.3"/>`,

    'bomber': `
      <path d="M72,52 L32,80 L20,134 L58,145 L58,315 L262,315 L262,145 L300,134 L288,80 L248,52 L205,38 Q160,26 115,38 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M115,38 Q136,28 160,26 Q184,28 205,38 L198,54 Q180,40 160,38 Q140,40 122,54 Z" fill="${s}" opacity="0.45"/>
      <path d="M72,52 L32,80 L20,134 L58,145 L58,52 Z" fill="${s}" opacity="0.22"/>
      <path d="M248,52 L288,80 L300,134 L262,145 L262,52 Z" fill="${s}" opacity="0.15"/>
      <path d="M58,298 Q160,310 262,298 L262,315 Q160,325 58,315 Z" fill="${s}" opacity="0.2"/>
      <rect x="55" y="294" width="210" height="10" rx="4" fill="${s}" opacity="0.22"/>`,

    'denim-jacket': `
      <path d="M78,52 L38,77 L25,130 L62,140 L62,318 L160,318 L160,52" fill="${fill}" stroke="${s}" stroke-width="1" opacity="0.97"/>
      <path d="M242,52 L282,77 L295,130 L258,140 L258,318 L160,318 L160,52" fill="${shadeHex(base, -6)}" stroke="${s}" stroke-width="1" opacity="0.97"/>
      <path d="M78,52 L38,77 L25,130 L62,140 L62,52 Z" fill="${s}" opacity="0.2"/>
      <path d="M242,52 L282,77 L295,130 L258,140 L258,52 Z" fill="${s}" opacity="0.14"/>
      <path d="M118,36 Q138,28 160,26 Q182,28 202,36" fill="${s}" opacity="0.4" stroke="${s}" stroke-width="1.2"/>
      <line x1="160" y1="26" x2="160" y2="318" stroke="${s}" stroke-width="1.8" opacity="0.5"/>
      <rect x="72" y="162" width="40" height="30" rx="3" fill="${s}" opacity="0.18" stroke="${s}" stroke-width="0.8"/>
      <rect x="208" y="162" width="40" height="30" rx="3" fill="${s}" opacity="0.18" stroke="${s}" stroke-width="0.8"/>
      <path d="M62,138 Q100,152 160,155 Q220,152 258,138" fill="none" stroke="${s}" stroke-width="0.8" opacity="0.4"/>`,

    'blazer': `
      <path d="M78,50 L38,76 L25,132 L62,142 L62,355 L158,355 L158,50" fill="${fill}" stroke="${s}" stroke-width="1.2"/>
      <path d="M242,50 L282,76 L295,132 L258,142 L258,355 L162,355 L162,50" fill="${shadeHex(base, -5)}" stroke="${s}" stroke-width="1.2"/>
      <path d="M78,50 L38,76 L25,132 L62,142 L62,50 Z" fill="${s}" opacity="0.2"/>
      <path d="M242,50 L282,76 L295,132 L258,142 L258,50 Z" fill="${s}" opacity="0.14"/>
      <path d="M118,34 L140,42 L158,34 L158,82 L145,96 L135,88 Z" fill="${hl}" opacity="0.88" stroke="${s}" stroke-width="1"/>
      <path d="M202,34 L180,42 L162,34 L162,82 L175,96 L185,88 Z" fill="${hl}" opacity="0.88" stroke="${s}" stroke-width="1"/>
      <line x1="160" y1="96" x2="160" y2="355" stroke="${s}" stroke-width="1.5" opacity="0.5"/>
      <circle cx="160" cy="202" r="4" fill="${s}" opacity="0.4"/>
      <circle cx="160" cy="232" r="4" fill="${s}" opacity="0.4"/>
      <circle cx="160" cy="262" r="4" fill="${s}" opacity="0.4"/>
      <rect x="62" y="202" width="40" height="28" rx="3" fill="${s}" opacity="0.15" stroke="${s}" stroke-width="0.8"/>`,

    'trenchcoat': `
      <path d="M72,48 L28,82 L15,142 L55,155 L55,405 L158,405 L158,48" fill="${fill}" stroke="${s}" stroke-width="1.2"/>
      <path d="M248,48 L292,82 L305,142 L265,155 L265,405 L162,405 L162,48" fill="${shadeHex(base, -5)}" stroke="${s}" stroke-width="1.2"/>
      <path d="M72,48 L28,82 L15,142 L55,155 L55,48 Z" fill="${s}" opacity="0.22"/>
      <path d="M248,48 L292,82 L305,142 L265,155 L265,48 Z" fill="${s}" opacity="0.14"/>
      <path d="M112,32 L138,40 L158,32 L158,84 L142,102 L132,92 Z" fill="${hl}" opacity="0.88" stroke="${s}" stroke-width="1"/>
      <path d="M208,32 L182,40 L162,32 L162,84 L178,102 L188,92 Z" fill="${hl}" opacity="0.88" stroke="${s}" stroke-width="1"/>
      <line x1="160" y1="102" x2="160" y2="405" stroke="${s}" stroke-width="1.8" opacity="0.55"/>
      <rect x="52" y="150" width="50" height="8" rx="3" fill="${s}" opacity="0.25"/>
      <rect x="218" y="150" width="50" height="8" rx="3" fill="${s}" opacity="0.25"/>
      <path d="M55,262 L95,270 L95,298 L55,290 Z" fill="${s}" opacity="0.15" stroke="${s}" stroke-width="0.8"/>
      <path d="M265,262 L225,270 L225,298 L265,290 Z" fill="${s}" opacity="0.15" stroke="${s}" stroke-width="0.8"/>`,

    'sneakers': `
      <path d="M40,202 C40,150 70,120 122,112 L200,112 C246,112 278,136 278,168 L278,202 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M40,202 L278,202 L292,232 L28,232 Z" fill="${shadeHex(base, -15)}" stroke="${s}" stroke-width="1"/>
      <path d="M28,232 L292,232 L295,248 L25,248 Z" fill="${s}" opacity="0.55" stroke="${s}" stroke-width="0.8"/>
      <path d="M68,140 L90,128 L112,122 L132,120" fill="none" stroke="${hl}" stroke-width="1.8" opacity="0.6"/>
      <path d="M120,112 L130,100 L160,96 L190,100 L200,112" fill="${hl}" opacity="0.5" stroke="${s}" stroke-width="1"/>
      <path d="M140,152 L162,146 M148,164 L170,158 M156,176 L178,170" fill="none" stroke="${s}" stroke-width="1" opacity="0.35"/>
      <circle cx="156" cy="142" r="4" fill="${s}" opacity="0.4"/>
      <circle cx="156" cy="157" r="4" fill="${s}" opacity="0.4"/>
      <circle cx="156" cy="172" r="4" fill="${s}" opacity="0.4"/>`,

    'boots': `
      <path d="M90,62 L90,255 C90,255 75,272 72,305 L72,355 L228,355 L228,305 C225,272 210,255 210,255 L210,62 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M90,62 L210,62 L210,82 L90,82 Z" fill="${s}" opacity="0.2"/>
      <path d="M90,82 L90,255 L96,255 L96,82 Z" fill="${s}" opacity="0.15"/>
      <path d="M210,82 L210,255 L204,255 L204,82 Z" fill="${s}" opacity="0.1"/>
      <path d="M72,305 L228,305" stroke="${s}" stroke-width="1.5" opacity="0.4"/>
      <path d="M80,345 L220,345" stroke="${s}" stroke-width="1.5" opacity="0.3"/>
      <path d="M96,112 L102,107 L108,112 L102,117 Z M96,132 L102,127 L108,132 L102,137 Z M96,152 L102,147 L108,152 L102,157 Z" fill="${s}" opacity="0.5"/>`,

    'cap': `
      <path d="M72,182 C72,100 248,100 248,182 L248,222 L72,222 Z" fill="${fill}" stroke="${s}" stroke-width="1.5"/>
      <path d="M72,182 L248,182" fill="none" stroke="${s}" stroke-width="1" opacity="0.3"/>
      <path d="M55,222 L72,222 L72,212 L55,212 Z" fill="${shadeHex(base, -10)}" stroke="${s}" stroke-width="1.2"/>
      <path d="M40,220 C42,208 52,205 72,212 L72,222 Z" fill="${shadeHex(base, -18)}" stroke="${s}" stroke-width="1"/>
      <circle cx="160" cy="106" r="6.5" fill="${hl}" opacity="0.7" stroke="${s}" stroke-width="0.8"/>
      <path d="M72,220 C100,228 220,228 248,220" fill="none" stroke="${s}" stroke-width="1.2" opacity="0.4"/>
      <rect x="140" y="177" width="40" height="28" rx="3" fill="${hl}" opacity="0.4" stroke="${s}" stroke-width="0.8"/>`,
  };

  return drawings[id] || drawings['classic-tee'];
}

function getPatternDef(color: string, pattern: string): string {
  const base = resolveColor(color);
  const dark = shadeHex(base, -45);
  const light = shadeHex(base, 35);

  if (pattern === 'stripe')
    return `<pattern id="mainpat" patternUnits="userSpaceOnUse" width="12" height="12"><rect width="12" height="12" fill="${base}"/><rect width="6" height="12" fill="${dark}" opacity=".35"/></pattern>`;
  if (pattern === 'check')
    return `<pattern id="mainpat" patternUnits="userSpaceOnUse" width="16" height="16"><rect width="16" height="16" fill="${base}"/><rect width="8" height="8" fill="${dark}" opacity=".3"/><rect x="8" y="8" width="8" height="8" fill="${dark}" opacity=".3"/></pattern>`;
  if (pattern === 'dots')
    return `<pattern id="mainpat" patternUnits="userSpaceOnUse" width="14" height="14"><rect width="14" height="14" fill="${base}"/><circle cx="7" cy="7" r="2.5" fill="${dark}" opacity=".4"/></pattern>`;
  if (pattern === 'camo')
    return `<pattern id="mainpat" patternUnits="userSpaceOnUse" width="40" height="40"><rect width="40" height="40" fill="${base}"/><ellipse cx="8" cy="8" rx="7" ry="5" fill="${dark}" opacity=".4" transform="rotate(20 8 8)"/><ellipse cx="28" cy="18" rx="9" ry="5" fill="${shadeHex(base, -20)}" opacity=".3" transform="rotate(-15 28 18)"/><ellipse cx="16" cy="32" rx="6" ry="4" fill="${dark}" opacity=".35" transform="rotate(40 16 32)"/><ellipse cx="35" cy="35" rx="5" ry="7" fill="${shadeHex(base, -15)}" opacity=".25"/></pattern>`;
  if (pattern === 'tiedye')
    return `<pattern id="mainpat" patternUnits="userSpaceOnUse" width="60" height="60"><rect width="60" height="60" fill="${base}"/><circle cx="30" cy="30" r="10" fill="none" stroke="${dark}" stroke-width="3" opacity=".3"/><circle cx="30" cy="30" r="20" fill="none" stroke="${light}" stroke-width="2" opacity=".25"/><circle cx="30" cy="30" r="28" fill="none" stroke="${dark}" stroke-width="2" opacity=".2"/></pattern>`;
  if (pattern === 'floral')
    return `<pattern id="mainpat" patternUnits="userSpaceOnUse" width="30" height="30"><rect width="30" height="30" fill="${base}"/><circle cx="15" cy="15" r="3" fill="${light}" opacity=".5"/><circle cx="15" cy="8" r="2" fill="${light}" opacity=".35"/><circle cx="15" cy="22" r="2" fill="${light}" opacity=".35"/><circle cx="8" cy="15" r="2" fill="${light}" opacity=".35"/><circle cx="22" cy="15" r="2" fill="${light}" opacity=".35"/></pattern>`;
  if (pattern === 'geo')
    return `<pattern id="mainpat" patternUnits="userSpaceOnUse" width="20" height="20"><rect width="20" height="20" fill="${base}"/><polygon points="10,2 18,18 2,18" fill="${dark}" opacity=".2"/></pattern>`;
  return '';
}

function getGradientDef(color: string): string {
  if (!GRADIENTS[color]) return '';
  const [c1, c2] = GRADIENTS[color];
  return `<linearGradient id="maingradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${c1}"/><stop offset="100%" style="stop-color:${c2}"/></linearGradient>`;
}

// ─── Main Component ───────────────────────────────────────────────────────────
const TABS_EN = ['Item Type', 'Colors', 'Pattern', 'Material', 'Text & Logo', 'Effects', 'Size & Order'];
const TABS_AR = ['نوع القطعة', 'الألوان', 'النمط', 'الخامة', 'نص ولوجو', 'التأثيرات', 'المقاس والطلب'];

const INITIAL_STATE: DesignState = {
  outfit: 'classic-tee',
  color: '#1a1a1a',
  colorName: 'Black',
  pattern: 'none',
  material: 'cotton',
  text: 'FASY',
  font: 'sans',
  textPos: 'center',
  effect: 'none',
  size: 'M',
  qty: 1,
  logoUrl: null,
  logoX: 132,
  logoY: 52,
  logoSize: 56,
  delivery: 'standard',
};

export default function Design() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const ar = language === 'ar';

  const [state, setState] = useState<DesignState>({ ...INITIAL_STATE });
  const [activeTab, setActiveTab] = useState(0);
  const [toast, setToast] = useState<{ msg: string; visible: boolean }>({ msg: '', visible: false });
  const [history, setHistory] = useState<DesignState[]>([{ ...INITIAL_STATE }]);
  const [histIdx, setHistIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showToast = useCallback((msg: string) => {
    setToast({ msg, visible: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2600);
  }, []);

  const pushHistory = useCallback((newState: DesignState) => {
    setHistory(prev => {
      const next = prev.slice(0, histIdx + 1);
      next.push({ ...newState });
      if (next.length > 60) next.shift();
      return next;
    });
    setHistIdx(prev => Math.min(prev + 1, 59));
  }, [histIdx]);

  const update = useCallback((patch: Partial<DesignState>) => {
    setState(prev => {
      const next = { ...prev, ...patch };
      pushHistory(next);
      return next;
    });
  }, [pushHistory]);

  const undo = () => {
    if (histIdx <= 0) return;
    const idx = histIdx - 1;
    setState({ ...history[idx] });
    setHistIdx(idx);
  };

  const redo = () => {
    if (histIdx >= history.length - 1) return;
    const idx = histIdx + 1;
    setState({ ...history[idx] });
    setHistIdx(idx);
  };

  const randomize = () => {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const randomOutfit = pick(OUTFITS);
    const randomColor = pick(COLORS);
    const pats = ['none', 'none', 'none', 'stripe', 'check', 'dots', 'camo'];
    const newState: DesignState = {
      ...state,
      outfit: randomOutfit.id,
      color: randomColor.h,
      colorName: ar ? randomColor.nAr : randomColor.n,
      pattern: pick(pats),
      material: pick(MATERIALS).id,
      effect: pick(EFFECTS).id,
    };
    setState(newState);
    pushHistory(newState);
    showToast(ar ? 'تم توليد تصميم عشوائي!' : 'Random design generated!');
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => update({ logoUrl: ev.target?.result as string });
    reader.readAsDataURL(file);
  };

  const saveDesign = () => {
    if (!user) {
      showToast(ar ? 'سجّل دخولك أولاً لحفظ التصميم' : 'Please sign in to save your design');
      return;
    }
    try {
      const storageKey = `saved_designs_${user.id}`;
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      // Map "colorName" and "outfit" to "name" and "type" etc as required by Account.tsx local storage schema
      saved.push({
        id: Date.now().toString(),
        name: state.text || state.colorName,
        type: state.outfit,
        color: state.color,
        style: state.pattern,
        material: state.material,
        text: state.text,
        logo: state.logoUrl,
        date: new Date().toISOString()
      });
      localStorage.setItem(storageKey, JSON.stringify(saved));
      showToast(ar ? `تم الحفظ! (${saved.length} تصميم)` : `Saved! (${saved.length} designs)`);
    } catch {
      showToast(ar ? 'تم الحفظ بنجاح!' : 'Design saved!');
    }
  };

  // Price calculation
  const matMult: Record<string, number> = { silk: 1.8, leather: 2.2, wool: 1.5, velvet: 1.6, linen: 1.2, denim: 1.1, fleece: 1.0, polyester: 0.9, mesh: 0.95, cotton: 1.0 };
  const typeMult: Record<string, number> = { sneakers: 1.5, boots: 1.6, blazer: 2.0, trenchcoat: 2.2, 'denim-jacket': 1.8, bomber: 1.6, 'maxi-dress': 1.4, dress: 1.3, hoodie: 1.2, 'zip-hoodie': 1.25, jeans: 1.1, cap: 0.7 };
  const basePrice = 49;
  const unitPrice = Math.round(basePrice * (matMult[state.material] || 1) * (typeMult[state.outfit] || 1));
  const deliveryPrice = DELIVERY.find(d => d.id === state.delivery)?.price || 0;
  const total = unitPrice * state.qty + deliveryPrice;

  // ─── Build main SVG ──────────────────────────────────────────────────────
  const mainSVG = () => {
    const isGradient = !!GRADIENTS[state.color];
    const base = resolveColor(state.color);
    const textColor = lum(base) > 145 ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.88)';
    const fontMap: Record<string, string> = { sans: '500 18px sans-serif', serif: '500 18px Georgia,serif', mono: '500 16px monospace', cursive: '500 20px cursive', bold: '700 20px sans-serif', light: '300 22px sans-serif' };

    const posMap: Record<string, { x: number; y: number }> = {
      'top-left': { x: 95, y: 115 }, center: { x: 160, y: 195 },
      'top-right': { x: 225, y: 115 }, 'bottom-left': { x: 95, y: 285 },
      bottom: { x: 160, y: 295 }, 'bottom-right': { x: 225, y: 285 },
    };
    const tp = posMap[state.textPos] || posMap.center;

    const patDef = state.pattern !== 'none' ? getPatternDef(state.color, state.pattern) : '';
    const gradDef = isGradient ? getGradientDef(state.color) : '';

    let effectStyle = '';
    if (state.effect === 'glow') effectStyle = `filter: drop-shadow(0 0 6px ${base})`;
    if (state.effect === 'metallic') effectStyle = 'filter: brightness(1.15) contrast(1.1)';

    const clothing = getClothingSVG(state.outfit, state.color, state.pattern);

    const logoEl = state.logoUrl
      ? `<image href="${state.logoUrl}" x="${state.logoX}" y="${state.logoY}" width="${state.logoSize}" height="${state.logoSize}" clip-path="inset(0 round 4px)" opacity="0.9"/>`
      : '';

    const textEl = state.text
      ? `<text x="${tp.x}" y="${tp.y}" text-anchor="middle" font="${fontMap[state.font] || fontMap.sans}" fill="${textColor}" style="font:${fontMap[state.font] || fontMap.sans}">${state.text}</text>`
      : '';

    return `
      <svg width="100%" height="100%" viewBox="0 0 320 420" xmlns="http://www.w3.org/2000/svg" style="${effectStyle}">
        <defs>
          ${patDef}
          ${gradDef}
        </defs>
        <g>
          ${clothing}
        </g>
        ${logoEl}
        ${textEl}
      </svg>
    `;
  };

  const outfitName = (o: OutfitDef) => ar ? o.nameAr : o.nameEn;
  const catName = (o: OutfitDef) => ar ? o.catAr : o.cat;

  const cats = [...new Set(OUTFITS.map(o => o.cat))];

  const tabLabels = ar ? TABS_AR : TABS_EN;

  return (
    <div className={`relative z-10 container mx-auto px-4 md:px-16 py-12 ${ar ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-black text-white mb-4 tracking-tight">
          {ar ? 'استوديو ' : 'Design '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
            {ar ? 'التصميم' : 'Studio'}
          </span>
        </h1>
        <p className="text-xl text-white/60">
          {ar ? 'صمّم قطعتك بأدوات احترافية مع معاينة فورية' : 'Design your piece with professional tools and live preview'}
        </p>
      </div>

      <div className="flex flex-col-reverse xl:grid xl:grid-cols-2 gap-8">
        {/* ── LEFT PANEL ── */}
        <div className="space-y-4">
          {/* Tabs */}
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex overflow-x-auto border-b border-white/10">
              {tabLabels.map((label, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`px-4 py-3 text-sm font-semibold whitespace-nowrap transition-all ${activeTab === i ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="p-6 min-h-[480px] max-h-[580px] overflow-y-auto">

              {/* ── Tab 0: Item Type ── */}
              {activeTab === 0 && (
                <div className="space-y-4">
                  {cats.map(cat => {
                    const catItems = OUTFITS.filter(o => o.cat === cat);
                    const catLabel = ar ? catItems[0].catAr : cat;
                    return (
                      <div key={cat}>
                        <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">{catLabel}</p>
                        <div className="grid grid-cols-3 gap-2">
                          {catItems.map(o => (
                            <button
                              key={o.id}
                              onClick={() => update({ outfit: o.id })}
                              className={`p-3 rounded-xl border text-sm font-semibold transition-all ${state.outfit === o.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}
                            >
                              <div
                                className="mb-2 mx-auto"
                                dangerouslySetInnerHTML={{
                                  __html: `<svg viewBox="0 0 320 420" width="48" height="60" xmlns="http://www.w3.org/2000/svg">${getClothingSVG(o.id, state.color, state.pattern)}</svg>`
                                }}
                              />
                              {outfitName(o)}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ── Tab 1: Colors ── */}
              {activeTab === 1 && (
                <div className="space-y-6">
                  <div>
                    <p className="text-sm font-semibold text-white/60 mb-3">{ar ? 'الألوان الأساسية' : 'Solid Colors'}</p>
                    <div className="flex flex-wrap gap-3">
                      {COLORS.filter(c => !c.h.startsWith('gradient')).map(c => (
                        <button
                          key={c.h}
                          title={ar ? c.nAr : c.n}
                          onClick={() => update({ color: c.h, colorName: ar ? c.nAr : c.n })}
                          className={`w-9 h-9 rounded-full transition-all ${state.color === c.h ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent scale-110' : 'hover:scale-110'}`}
                          style={{ backgroundColor: c.h, border: c.h === '#f0f0f0' ? '1px solid rgba(255,255,255,0.2)' : undefined }}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white/60 mb-3">{ar ? 'تدرجات لونية' : 'Gradients'}</p>
                    <div className="grid grid-cols-2 gap-3">
                      {COLORS.filter(c => c.h.startsWith('gradient')).map(c => {
                        const [c1, c2] = GRADIENTS[c.h] || ['#000', '#000'];
                        return (
                          <button
                            key={c.h}
                            onClick={() => update({ color: c.h, colorName: ar ? c.nAr : c.n })}
                            className={`h-12 rounded-xl border-2 transition-all ${state.color === c.h ? 'border-white scale-105' : 'border-transparent hover:scale-102'}`}
                            style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                          />
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white/60 mb-3">{ar ? 'لون مخصص' : 'Custom Color'}</p>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={state.color.startsWith('#') ? state.color : '#7F77DD'}
                        onChange={e => update({ color: e.target.value, colorName: e.target.value })}
                        className="w-10 h-10 rounded-lg cursor-pointer border border-white/10 bg-transparent"
                      />
                      <span className="text-white/60 text-sm font-mono">{state.color}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Tab 2: Pattern ── */}
              {activeTab === 2 && (
                <div className="grid grid-cols-2 gap-3">
                  {PATTERNS.map(p => (
                    <button
                      key={p.id}
                      onClick={() => update({ pattern: p.id })}
                      className={`p-4 rounded-xl border text-sm font-semibold transition-all ${state.pattern === p.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}
                    >
                      {ar ? p.ar : p.en}
                    </button>
                  ))}
                </div>
              )}

              {/* ── Tab 3: Material ── */}
              {activeTab === 3 && (
                <div className="grid grid-cols-2 gap-3">
                  {MATERIALS.map(m => (
                    <button
                      key={m.id}
                      onClick={() => update({ material: m.id })}
                      className={`p-4 rounded-xl border text-left transition-all ${state.material === m.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}
                    >
                      <div className="font-bold text-sm">{ar ? m.ar : m.en}</div>
                      <div className="text-xs opacity-75 mt-1">{ar ? m.descAr : m.descEn}</div>
                    </button>
                  ))}
                </div>
              )}

              {/* ── Tab 4: Text & Logo ── */}
              {activeTab === 4 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-white/70 mb-2">{ar ? 'النص المطبوع' : 'Custom Text'}</label>
                    <input
                      type="text"
                      value={state.text}
                      onChange={e => update({ text: e.target.value.slice(0, 30) })}
                      placeholder={ar ? 'اكتب نصك هنا...' : 'Type your text here...'}
                      maxLength={30}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-purple-500 transition-all"
                    />
                    <p className={`text-xs mt-1 text-right ${state.text.length > 25 ? 'text-red-400' : state.text.length > 18 ? 'text-yellow-400' : 'text-white/30'}`}>
                      {state.text.length} / 30
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-white/70 mb-2">{ar ? 'الخط' : 'Font'}</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'sans', en: 'Modern Sans', ar: 'عصري' },
                        { id: 'serif', en: 'Classic Serif', ar: 'كلاسيكي' },
                        { id: 'mono', en: 'Tech Mono', ar: 'تقني' },
                        { id: 'cursive', en: 'Cursive Script', ar: 'خط يد' },
                        { id: 'bold', en: 'Wide Bold', ar: 'عريض' },
                        { id: 'light', en: 'Thin Light', ar: 'رفيع' },
                      ].map(f => (
                        <button key={f.id} onClick={() => update({ font: f.id })}
                          className={`p-3 rounded-xl text-sm border transition-all ${state.font === f.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}>
                          {ar ? f.ar : f.en}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-white/70 mb-2">{ar ? 'موضع النص' : 'Text Position'}</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'top-left', en: '↖ Top Left', ar: '↗ أعلى يسار' },
                        { id: 'center', en: '⊙ Center', ar: '⊙ وسط' },
                        { id: 'top-right', en: '↗ Top Right', ar: '↖ أعلى يمين' },
                        { id: 'bottom-left', en: '↙ Bot Left', ar: '↘ أسفل يسار' },
                        { id: 'bottom', en: '↓ Bottom', ar: '↓ أسفل' },
                        { id: 'bottom-right', en: '↘ Bot Right', ar: '↙ أسفل يمين' },
                      ].map(p => (
                        <button key={p.id} onClick={() => update({ textPos: p.id })}
                          className={`p-3 rounded-xl text-xs font-semibold border transition-all ${state.textPos === p.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}>
                          {ar ? p.ar : p.en}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-white/70 mb-2">{ar ? 'إضافة لوجو' : 'Upload Logo'}</label>
                    <label className="flex items-center gap-2 cursor-pointer bg-white/5 border border-white/10 hover:bg-white/10 text-white/70 px-4 py-3 rounded-xl transition-all text-sm w-fit">
                      <i className="ri-image-add-line text-lg" />
                      {ar ? 'رفع صورة' : 'Choose image'}
                      <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                    </label>

                    {state.logoUrl && (
                      <div className="mt-4 space-y-4 p-4 bg-white/5 rounded-xl border border-white/10">
                        {/* Thumbnail + Remove */}
                        <div className="flex items-center gap-3">
                          <img src={state.logoUrl} alt="logo" className="w-12 h-12 object-contain rounded-lg border border-white/10" />
                          <span className="text-white/60 text-sm flex-1">{ar ? 'تم رفع اللوجو ✓' : 'Logo uploaded ✓'}</span>
                          <button
                            onClick={() => update({ logoUrl: null, logoX: 132, logoY: 52, logoSize: 56 })}
                            className="text-red-400 text-xs border border-red-400/30 px-3 py-1 rounded-lg hover:bg-red-400/10 transition-all"
                          >
                            {ar ? 'حذف' : 'Remove'}
                          </button>
                        </div>

                        {/* Size slider */}
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-xs text-white/50">{ar ? 'الحجم' : 'Size'}</span>
                            <span className="text-xs font-mono text-purple-400">{state.logoSize}px</span>
                          </div>
                          <input
                            type="range"
                            min={20}
                            max={180}
                            step={1}
                            value={state.logoSize}
                            onChange={e => setState(prev => ({ ...prev, logoSize: Number(e.target.value) }))}
                            className="w-full accent-purple-500"
                          />
                          <div className="flex justify-between text-xs text-white/25 mt-0.5">
                            <span>{ar ? 'صغير' : 'Small'}</span>
                            <span>{ar ? 'كبير' : 'Large'}</span>
                          </div>
                        </div>

                        {/* X position slider */}
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-xs text-white/50">{ar ? 'الموضع الأفقي ←→' : 'Horizontal ←→'}</span>
                            <span className="text-xs font-mono text-purple-400">x: {state.logoX}</span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={Math.max(0, 320 - state.logoSize)}
                            step={1}
                            value={state.logoX}
                            onChange={e => setState(prev => ({ ...prev, logoX: Number(e.target.value) }))}
                            className="w-full accent-purple-500"
                          />
                          <div className="flex justify-between text-xs text-white/25 mt-0.5">
                            <span>{ar ? 'يسار' : 'Left'}</span>
                            <span>{ar ? 'يمين' : 'Right'}</span>
                          </div>
                        </div>

                        {/* Y position slider */}
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-xs text-white/50">{ar ? 'الموضع الرأسي ↑↓' : 'Vertical ↑↓'}</span>
                            <span className="text-xs font-mono text-purple-400">y: {state.logoY}</span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={Math.max(0, 420 - state.logoSize)}
                            step={1}
                            value={state.logoY}
                            onChange={e => setState(prev => ({ ...prev, logoY: Number(e.target.value) }))}
                            className="w-full accent-purple-500"
                          />
                          <div className="flex justify-between text-xs text-white/25 mt-0.5">
                            <span>{ar ? 'أعلى' : 'Top'}</span>
                            <span>{ar ? 'أسفل' : 'Bottom'}</span>
                          </div>
                        </div>

                        {/* Quick position presets */}
                        <div>
                          <span className="text-xs text-white/50 block mb-2">{ar ? 'مواضع سريعة' : 'Quick positions'}</span>
                          <div className="grid grid-cols-3 gap-1.5">
                            {[
                              { en: '↖', ar: '↗', x: 30, y: 80 },
                              { en: '↑', ar: '↑', x: Math.round((320 - state.logoSize) / 2), y: 80 },
                              { en: '↗', ar: '↖', x: 290 - state.logoSize, y: 80 },
                              { en: '←', ar: '→', x: 30, y: Math.round((420 - state.logoSize) / 2) },
                              { en: '⊙', ar: '⊙', x: Math.round((320 - state.logoSize) / 2), y: Math.round((420 - state.logoSize) / 2) },
                              { en: '→', ar: '←', x: 290 - state.logoSize, y: Math.round((420 - state.logoSize) / 2) },
                              { en: '↙', ar: '↘', x: 30, y: 380 - state.logoSize },
                              { en: '↓', ar: '↓', x: Math.round((320 - state.logoSize) / 2), y: 380 - state.logoSize },
                              { en: '↘', ar: '↙', x: 290 - state.logoSize, y: 380 - state.logoSize },
                            ].map((pos, i) => (
                              <button
                                key={i}
                                onClick={() => setState(prev => ({ ...prev, logoX: Math.max(0, pos.x), logoY: Math.max(0, pos.y) }))}
                                className="py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all"
                              >
                                {ar ? pos.ar : pos.en}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Reset position */}
                        <button
                          onClick={() => setState(prev => ({ ...prev, logoX: 132, logoY: 52, logoSize: 56 }))}
                          className="w-full py-2 text-xs text-white/40 border border-white/10 rounded-lg hover:bg-white/5 hover:text-white/60 transition-all"
                        >
                          {ar ? '↺ إعادة ضبط الموضع' : '↺ Reset position'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ── Tab 5: Effects ── */}
              {activeTab === 5 && (
                <div className="grid grid-cols-2 gap-3">
                  {EFFECTS.map(ef => (
                    <button
                      key={ef.id}
                      onClick={() => update({ effect: ef.id })}
                      className={`p-4 rounded-xl border text-sm font-semibold transition-all ${state.effect === ef.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}
                    >
                      {ar ? ef.ar : ef.en}
                    </button>
                  ))}
                </div>
              )}

              {/* ── Tab 6: Size & Order ── */}
              {activeTab === 6 && (
                <div className="space-y-5">
                  <div>
                    <p className="text-sm font-semibold text-white/70 mb-3">{ar ? 'المقاس' : 'Size'}</p>
                    <div className="flex flex-wrap gap-2">
                      {SIZES.map(sz => (
                        <button key={sz} onClick={() => update({ size: sz })}
                          className={`w-14 h-10 rounded-xl text-sm font-bold border transition-all ${state.size === sz ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}>
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white/70 mb-3">{ar ? 'الكمية' : 'Quantity'}</p>
                    <div className="flex items-center gap-4">
                      <button onClick={() => update({ qty: Math.max(1, state.qty - 1) })}
                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white text-xl hover:bg-white/10 transition-all">−</button>
                      <span className="text-white font-bold text-lg w-8 text-center">{state.qty}</span>
                      <button onClick={() => update({ qty: Math.min(50, state.qty + 1) })}
                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white text-xl hover:bg-white/10 transition-all">+</button>
                      <span className="text-white/40 text-xs">{ar ? 'الحد الأقصى 50' : 'Max 50'}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white/70 mb-3">{ar ? 'التوصيل' : 'Delivery'}</p>
                    <div className="space-y-2">
                      {DELIVERY.map(d => (
                        <button key={d.id}
                          onClick={() => setState(prev => ({ ...prev, delivery: d.id }))}
                          className={`w-full p-4 rounded-xl border text-sm flex justify-between items-center transition-all ${state.delivery === d.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}>
                          <span className="font-semibold">{ar ? d.ar : d.en}</span>
                          <span className="font-bold">{d.price === 0 ? (ar ? 'مجاني' : 'Free') : `$${d.price}`}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="text-2xl font-black text-purple-400">${total.toFixed(2)}</div>
                    {state.qty > 1 && (
                      <div className="text-white/40 text-xs mt-1">${unitPrice} × {state.qty} {deliveryPrice > 0 ? `+ $${deliveryPrice} ${ar ? 'توصيل' : 'delivery'}` : ''}</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button disabled={histIdx <= 0} onClick={undo}
              className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${histIdx > 0 ? 'bg-white/10 text-white hover:bg-white/15' : 'bg-white/5 text-white/25 cursor-not-allowed'}`}>
              ↩ {ar ? 'تراجع' : 'Undo'}
            </button>
            <button disabled={histIdx >= history.length - 1} onClick={redo}
              className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${histIdx < history.length - 1 ? 'bg-white/10 text-white hover:bg-white/15' : 'bg-white/5 text-white/25 cursor-not-allowed'}`}>
              ↪ {ar ? 'إعادة' : 'Redo'}
            </button>
            <button onClick={randomize} className="flex-1 py-3 rounded-xl font-semibold text-sm bg-white/10 text-white hover:bg-white/15 transition-all">
              ⚄ {ar ? 'عشوائي' : 'Random'}
            </button>
          </div>
        </div>

        {/* ── RIGHT PANEL: Preview ── */}
        <div className="sticky top-4 xl:top-20 z-20">
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-white font-bold text-lg">
                  {ar ? 'معاينة حية' : 'Live Preview'}
                </h3>
                <p className="text-white/40 text-xs mt-0.5">
                  {OUTFITS.find(o => o.id === state.outfit)?.[ar ? 'nameAr' : 'nameEn']} · {state.colorName} · {PATTERNS.find(p => p.id === state.pattern)?.[ar ? 'ar' : 'en']}
                </p>
              </div>
              <div className="flex gap-1 flex-wrap justify-end">
                {[state.size, MATERIALS.find(m => m.id === state.material)?.[ar ? 'ar' : 'en'], EFFECTS.find(e => e.id === state.effect)?.[ar ? 'ar' : 'en']].filter(Boolean).map((badge, i) => (
                  <span key={i} className="text-xs px-2 py-1 rounded-full bg-white/10 text-white/60">{badge}</span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center py-6 xl:py-10 bg-gradient-to-b from-white/[0.02] to-transparent min-h-[300px] xl:min-h-[460px]">
              <div
                className="drop-shadow-2xl w-full max-w-[220px] xl:max-w-[320px]"
                dangerouslySetInnerHTML={{ __html: mainSVG() }}
              />
            </div>

            <div className="p-4 border-t border-white/10 space-y-3">
              <div className="text-2xl font-black text-purple-400">${total.toFixed(2)}</div>
              <button onClick={saveDesign}
                className="w-full py-3 bg-white/10 text-white rounded-xl font-semibold text-sm hover:bg-white/15 transition-all">
                {ar ? 'حفظ التصميم' : 'Save Design'}
              </button>
              <button
                onClick={() => {
                  if (!state.size) { showToast(ar ? 'اختر المقاس أولاً' : 'Please select a size'); return; }
                  showToast(ar ? `تم الإضافة للسلة ✓` : `Added to cart ✓`);
                }}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-black text-base hover:shadow-lg hover:shadow-purple-500/30 transition-all transform hover:scale-[1.02]">
                {ar ? 'إضافة للسلة ←' : 'Add to Cart →'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-semibold px-6 py-3 rounded-2xl transition-all duration-300 pointer-events-none z-50 ${toast.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
        {toast.msg}
      </div>
    </div>
  );
}