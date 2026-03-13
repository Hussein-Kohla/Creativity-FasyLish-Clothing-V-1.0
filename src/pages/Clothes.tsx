import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useCountdown } from '../hooks/useCountdown';
import { useUser } from '../contexts/UserContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Clothes() {
  const { t, language } = useLanguage();
  const { addToCart } = useCart();
  const { hours, minutes, seconds } = useCountdown();
  const { isVIP, wishlist, toggleWishlist } = useUser();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [sortBy, setSortBy] = useState('featured');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const itemsPerPage = 6;

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const rawProducts = [
    {
      id: 'c1',
      name: language === 'ar' ? 'هودي كوانتم نوار الفاخر' : 'Premium Quantum Noir Hoodie',
      category: 'hoodies',
      collection: 'Quantum Luxe',
      basePrice: 179,
      oldPrice: 299,
      discount: 40,
      image: '/Premium-Quantum-Noir-Hoodie.jpg',
      sizes: ['S', 'M', 'L', 'XL'],
      featured: true,
      new: false
    },
    {
      id: 'c2',
      name: language === 'ar' ? 'جاكيت سايبر لوكس الذكي' : 'Smart Cyber Luxe Jacket',
      category: 'jackets',
      collection: 'Cyber Fashion',
      basePrice: 219,
      oldPrice: 340,
      discount: 36,
      image: '/Smart-Cyber-Luxe-Jacket.jpg',
      sizes: ['M', 'L', 'XL', 'XXL'],
      featured: true,
      new: true
    },
    {
      id: 'c3',
      name: language === 'ar' ? 'تيشرت نيون بولس المتوهج' : 'Glowing Neon Pulse T-Shirt',
      category: 'tshirts',
      collection: 'Neon Pulse',
      basePrice: 89,
      oldPrice: 145,
      discount: 39,
      image: 'Neon-Pulse-T-Shirt.jpg',
      sizes: ['XS', 'S', 'M', 'L'],
      featured: true,
      new: false
    },
    {
      id: 'c4',
      name: language === 'ar' ? 'كسوف الإصدار المحدود' : 'Limited Edition Eclipse',
      category: 'limited',
      collection: 'Eclipse Design',
      basePrice: 299,
      oldPrice: 499,
      discount: 40,
      image: 'limited-edition-esclipe.avif',
      sizes: ['M', 'L', 'XL'],
      featured: true,
      new: true
    },
    {
      id: 'c5',
      name: language === 'ar' ? 'باركا العاصفة القطبية' : 'Arctic Storm Parka',
      category: 'jackets',
      collection: 'Arctic Storm',
      basePrice: 249,
      oldPrice: 389,
      discount: 36,
      image: 'Arctic-Storm-Parka.avif',
      sizes: ['S', 'M', 'L', 'XL'],
      featured: false,
      new: false
    },
    {
      id: 'c6',
      name: language === 'ar' ? 'هودي الشعلة الشمسية' : 'Solar Flare Hoodie',
      category: 'hoodies',
      collection: 'Solar Flare',
      basePrice: 159,
      oldPrice: 245,
      discount: 35,
      image: 'Solar-Flare-Hoodie.webp',
      sizes: ['M', 'L', 'XL'],
      featured: false,
      new: true
    },
    {
      id: 'c7',
      name: language === 'ar' ? 'تيشرت عداء منتصف الليل' : 'Midnight Runner T-Shirt',
      category: 'tshirts',
      collection: 'Midnight Runner',
      basePrice: 79,
      oldPrice: 125,
      discount: 37,
      image: 'Midnight-Runner-T-Shirt.avif',
      sizes: ['S', 'M', 'L', 'XL'],
      featured: false,
      new: false
    },
    {
      id: 'c8',
      name: language === 'ar' ? 'جاكيت الشبح النخبة' : 'Phantom Elite Jacket',
      category: 'limited',
      collection: 'Phantom Elite',
      basePrice: 329,
      oldPrice: 489,
      discount: 33,
      image: 'Phantom-Elite-jacket.avif',
      sizes: ['L', 'XL', 'XXL'],
      featured: false,
      new: true
    },
    {
      id: 'c9',
      name: language === 'ar' ? 'جاكيت المضمار السريع' : 'Fast Track Jacket',
      category: 'jackets',
      collection: 'Quantum Luxe',
      basePrice: 189,
      oldPrice: 279,
      discount: 32,
      image: 'Fast-Track-Jacket.avif',
      sizes: ['S', 'M', 'L', 'XL'],
      featured: false,
      new: false
    },
    {
      id: 'c10',
      name: language === 'ar' ? 'قميص أورورا الرياضي' : 'Aurora Active Shirt',
      category: 'tshirts',
      collection: 'Aurora Range',
      basePrice: 95,
      oldPrice: 150,
      discount: 36,
      image: 'Aurora-Active-Shirt.avif',
      sizes: ['S', 'M', 'L'],
      featured: false,
      new: true
    },
    {
      id: 'c11',
      name: language === 'ar' ? 'هودي الفضاء' : 'Universe Hoodie',
      category: 'hoodies',
      collection: 'Space Edition',
      basePrice: 189,
      oldPrice: 299,
      discount: 36,
      image: 'universe-Hoodie.jpg',
      sizes: ['M', 'L', 'XL'],
      featured: true,
      new: false
    },
    {
      id: 'c12',
      name: language === 'ar' ? 'جاكيت المطر النيون' : 'Neon Rain Jacket',
      category: 'jackets',
      collection: 'Cyber Fashion',
      basePrice: 259,
      oldPrice: 399,
      discount: 35,
      image: 'Neon-Rain-Jacket.jpg',
      sizes: ['S', 'M', 'L', 'XL'],
      featured: false,
      new: true
    },
    {
      id: 'c13',
      name: language === 'ar' ? 'تيشرت صدى الكروم' : 'Chrome Echo T-Shirt',
      category: 'tshirts',
      collection: 'Quantum Luxe',
      basePrice: 85,
      oldPrice: 130,
      discount: 34,
      image: 'Chrome-Echo-T-Shirt.avif',
      sizes: ['S', 'M', 'L'],
      featured: false,
      new: false
    },
    {
      id: 'c14',
      name: language === 'ar' ? 'معطف زينيث عالي التقنية' : 'Zenith High-Tech Coat',
      category: 'limited',
      collection: 'Zenith Line',
      basePrice: 459,
      oldPrice: 650,
      discount: 29,
      image: 'Zenith-High-Tech-Coat.jpg',
      sizes: ['M', 'L', 'XL'],
      featured: true,
      new: true
    },
    {
      id: 'c15',
      name: language === 'ar' ? 'هودي أحمر داكن' : 'Crimson Dark Hoodie',
      category: 'hoodies',
      collection: 'Crimson Drop',
      basePrice: 165,
      oldPrice: 250,
      discount: 34,
      image: 'Crimson-Dark-Hoodie.jpg',
      sizes: ['S', 'M', 'L', 'XL'],
      featured: false,
      new: false
    }
  ];

  // Apply VIP Discount
  const products = rawProducts.map(p => ({
    ...p,
    price: isVIP ? Math.floor(p.basePrice * 0.85) : p.basePrice // Extra 15% off for VIP
  }));

  let filteredProducts = [...products];

  // Apply Search Filter
  if (searchQuery.trim() !== '') {
    filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }

  // Apply Category Filter
  if (filterCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === filterCategory);
  }

  // Apply Sort
  filteredProducts = filteredProducts.sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'discount') return b.discount - a.discount;
    if (sortBy === 'newest') return a.new === b.new ? 0 : a.new ? -1 : 1;
    return a.featured === b.featured ? 0 : a.featured ? -1 : 1; // default 'featured'
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  // Ensure we don't stay on a phantom page if filtering reduces total items
  if (currentPage > totalPages) setCurrentPage(1);

  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleSizeSelection = (id: string, size: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedSizes(prev => ({ ...prev, [id]: size }));
  };

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.stopPropagation();
    const size = selectedSizes[product.id] || product.sizes[0]; // Default to first size if not selected
    addToCart({ id: `${product.id}-${size}`, name: `${product.name} (${size})`, price: product.price });
  };

  const handleToggleWishlist = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/account');
      return;
    }
    toggleWishlist(id);
  };

  return (
    <>
      <div className="relative z-10 container mx-auto px-4 md:px-16 lg:px-32 py-10 lg:py-20">
        <div className="mb-8 lg:mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-4xl lg:text-6xl font-black text-white mb-4 tracking-tight">
                {language === 'ar' ? 'متجر ' : 'Fashion '}
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${isVIP ? 'from-yellow-400 to-amber-600' : 'from-purple-500 to-pink-500'}`}>
                  {language === 'ar' ? 'الأزياء' : 'Store'}
                </span>
              </h1>
              <p className="text-xl text-white/70 leading-relaxed">{t('fashion_store_desc')}</p>
            </div>
            {/* search */}
            <div className="flex items-center gap-4 mb-16">
              <div className="relative w-full lg:w-auto">
                <input
                  placeholder={language === 'ar' ? 'ابحث بالاسم...' : 'Search by name...'}
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  className="w-full lg:w-96 px-6 py-4 pl-14 rtl:pl-6 rtl:pr-14 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 text-base md:text-lg focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all duration-300"
                  type="text"
                />
                <i className="ri-search-line absolute left-5 rtl:left-auto rtl:right-5 top-1/2 transform -translate-y-1/2 text-white/50 text-xl"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-6">
          <div className="relative p-8 bg-gradient-to-r from-red-600 via-pink-600 to-orange-500 rounded-3xl overflow-hidden group ">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 animate-pulse"></div>
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left rtl:md:text-right">
              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full flex items-center justify-center animate-bounce">
                  <i className="ri-fire-fill text-3xl md:text-4xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-2xl md:text-4xl font-black text-white mb-2 md:mb-3">{t('flash_sale')}</h3>
                  <p className="text-base md:text-xl text-white/90">{t('flash_sale_desc')}</p>
                </div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-3xl md:text-5xl font-black text-yellow-300 mb-2 md:mb-3" style={{ direction: "ltr" }}>
                  <div className="bg-black/40 px-3 py-1 md:px-4 md:py-2 rounded-xl">{hours}</div><span>:</span>
                  <div className="bg-black/40 px-3 py-1 md:px-4 md:py-2 rounded-xl">{minutes}</div><span>:</span>
                  <div className="bg-black/40 px-3 py-1 md:px-4 md:py-2 rounded-xl">{seconds}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
            <div className="p-4 lg:p-6 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl">
              <div className="flex items-center gap-4">
                <i className="ri-truck-line text-3xl text-white"></i>
                <div>
                  <h4 className="text-xl font-bold text-white">{t('free_shipping')}</h4>
                  <p className="text-green-200">{t('for_orders_over')}</p>
                </div>
              </div>
            </div>
            <div className="p-4 lg:p-6 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl">
              <div className="flex items-center gap-4">
                <i className="ri-gift-line text-3xl text-white"></i>
                <div>
                  <h4 className="text-xl font-bold text-white">{t('new_customer')}</h4>
                  <p className="text-blue-200">{t('extra_discount')}</p>
                </div>
              </div>
            </div>
            <div className={`p-4 lg:p-6 bg-gradient-to-r ${isVIP ? 'from-yellow-500 to-amber-600' : 'from-purple-600 to-pink-600'} rounded-2xl`}>
              <div className="flex items-center gap-4">
                <i className="ri-vip-crown-line text-3xl text-white"></i>
                <div>
                  <h4 className="text-xl font-bold text-white">{isVIP ? (language === 'ar' ? 'أنت عضو VIP' : 'You are VIP') : t('vip_membership')}</h4>
                  <p className={isVIP ? "text-yellow-100 font-bold" : "text-purple-200"}>{isVIP ? (language === 'ar' ? 'خصم إضافي 15% مفعل' : 'Extra 15% off Active') : t('exclusive_perks')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row md:items-center gap-4 wrap">
              <span className="text-white/70 text-lg">{language === 'ar' ? 'التصنيف:' : 'Category:'}</span>
              <div className="flex gap-2 flex-wrap">
                {[
                  { id: 'all', name: language === 'ar' ? 'الكل' : 'All' },
                  { id: 'hoodies', name: language === 'ar' ? 'هوديز' : 'Hoodies' },
                  { id: 'jackets', name: language === 'ar' ? 'جواكيت' : 'Jackets' },
                  { id: 'tshirts', name: language === 'ar' ? 'تيشرتات' : 'T-Shirts' },
                  { id: 'limited', name: language === 'ar' ? 'محدود' : 'Limited' },
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => { setFilterCategory(cat.id); setCurrentPage(1); }}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${filterCategory === cat.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white/70 text-lg">{t('sort_by')}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white text-lg cursor-pointer hover:bg-white/15 transition-all duration-300 min-w-48 appearance-none focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="featured" className="bg-gray-800">{t('sort_featured')}</option>
                <option value="newest" className="bg-gray-800">{t('sort_newest')}</option>
                <option value="name" className="bg-gray-800">{t('sort_name')}</option>
                <option value="price-low" className="bg-gray-800">{t('sort_price_low')}</option>
                <option value="price-high" className="bg-gray-800">{t('sort_price_high')}</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {paginatedProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            const activeSize = selectedSizes[product.id] || product.sizes[0];

            return (
              <div key={product.id} className={`relative group cursor-pointer transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 ${isVIP ? 'shadow-yellow-500/20 hover:shadow-yellow-500/40' : 'shadow-purple-500/20'}`}>
                <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border shadow-2xl transition-all duration-500 h-full flex flex-col ${isVIP ? 'border-yellow-500/30' : 'border-white/10'}`}>
                  <div className="relative h-80 overflow-hidden shrink-0">
                    <img alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={product.image} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      {isVIP && <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-4 py-2 rounded-full text-xs font-black shadow-lg shadow-yellow-500/50 animate-pulse">VIP -15%</div>}
                      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-black ">-{product.discount}% OFF</div>
                      {product.new && <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-black">{language === 'ar' ? 'جديد' : 'NEW'}</div>}
                      {product.featured && <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-black">⭐ {language === 'ar' ? 'مميز' : 'Featured'}</div>}
                    </div>

                    <button
                      onClick={(e) => handleToggleWishlist(product.id, e)}
                      className={`absolute top-4 left-4 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm shadow-md hover:scale-110 ${isWishlisted ? 'bg-red-500/20 text-red-500 border border-red-500/50' : 'bg-white/20 text-white/80 hover:bg-white/40'}`}
                    >
                      <i className={isWishlisted ? "ri-heart-fill text-xl drop-shadow-md" : "ri-heart-line text-xl"}></i>
                    </button>

                    <div className="absolute bottom-4 left-4 right-4 flex gap-3 transition-all duration-300 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        className={`flex-1 py-3 bg-gradient-to-r text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform active:scale-95 ${isVIP ? 'from-yellow-500 to-amber-600 hover:shadow-yellow-500/50 text-black font-bold' : 'from-purple-600 to-pink-600'}`}
                      >
                        <i className="ri-shopping-cart-line mr-2"></i>{t('add_to_cart')}
                      </button>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300 line-clamp-2">{product.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-white/60 mb-4 flex-wrap">
                        <span className="px-2 py-1 bg-white/10 rounded-lg">{product.category}</span>
                        <span className="px-2 py-1 bg-white/10 rounded-lg">{product.collection}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-4 flex-wrap">
                        <span className="text-sm text-white/60">{language === 'ar' ? 'المقاسات:' : 'Sizes:'}</span>
                        {product.sizes.map(size => (
                          <span
                            key={size}
                            onClick={(e) => toggleSizeSelection(product.id, size, e)}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all duration-300 cursor-pointer border ${activeSize === size ? (isVIP ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-black border-transparent shadow-lg shadow-yellow-500/30' : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent shadow-lg shadow-purple-500/30') : 'bg-white/10 text-white/70 border-white/10 hover:border-purple-500/50 hover:bg-white/20 hover:text-white'}`}
                          >
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-auto flex-wrap">
                      <div className="flex flex-col">
                        <span className="text-sm line-through text-white/50">{product.oldPrice} {t('riyal')}</span>
                        <span className={`text-2xl font-black ${isVIP ? 'text-yellow-400' : 'text-green-400'}`}>{product.price} <span className="text-base font-semibold">{t('riyal')}</span></span>
                      </div>
                      <div className="text-xs text-yellow-400 font-bold bg-yellow-400/10 px-2 py-1 rounded-lg border border-yellow-400/20 whitespace-nowrap shrink-0">{t('save')} {product.oldPrice - product.price} {t('riyal')}</div>
                    </div>
                  </div>

                  {/* Frame Animation */}
                  <div className="absolute inset-0 rounded-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100 pointer-events-none">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-purple-500"></div>
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500"></div>
                    <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-pink-500 to-purple-500"></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 py-8">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 bg-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/20"
            >
              {language === 'ar' ? <i className="ri-arrow-right-line text-xl"></i> : <i className="ri-arrow-left-line text-xl"></i>}
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${currentPage === page ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50' : 'bg-white/10 text-white hover:bg-white/20'}`}
              >
                {page}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 bg-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/20"
            >
              {language === 'ar' ? <i className="ri-arrow-left-line text-xl"></i> : <i className="ri-arrow-right-line text-xl"></i>}
            </button>
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-white/50 bg-white/5 rounded-3xl mx-auto max-w-2xl border border-white/10">
            <i className="ri-search-line text-6xl mb-4 block opacity-50"></i>
            <p className="text-2xl">{language === 'ar' ? 'لا توجد منتجات مطابقة لهذا البحث' : 'No products match your search'}</p>
          </div>
        )}
      </div>
    </>
  );
}
