import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useUser } from '../contexts/UserContext';
import CartSidebar from './CartSidebar';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { t, language, setLanguage } = useLanguage();
  const { cart, setIsCartOpen } = useCart();
  const { user } = useAuth();
  const { isVIP, setIsVIP } = useUser();
  const navigate = useNavigate();

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return !document.documentElement.classList.contains('light-mode');
  });
  
  // Sync state if it was changed externally (e.g., Settings page)
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(!document.documentElement.classList.contains('light-mode'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showVipModal, setShowVipModal] = useState(false);
  const [isProcessingVip, setIsProcessingVip] = useState(false);

  const handleFeatureClick = (id: string) => {
    if (id === 'language') {
      setLanguage(language === 'ar' ? 'en' : 'ar');
    } else if (id === 'mode') {
      const isCurrentlyLight = document.documentElement.classList.contains('light-mode');
      if (isCurrentlyLight) {
        document.documentElement.classList.remove('light-mode');
        document.documentElement.classList.add('dark');
        setIsDarkMode(true);
      } else {
        document.documentElement.classList.add('light-mode');
        document.documentElement.classList.remove('dark');
        setIsDarkMode(false);
      }
    } else if (id === 'profile') {
      navigate('/account');
    } else if (id === 'VIP') {
      if (!user) {
        navigate('/account');
      } else {
        setShowVipModal(true);
      }
    }
    setActiveCategory(id);
  };

  const handleSubscribeVIP = () => {
    setIsProcessingVip(true);
    setTimeout(() => {
      setIsVIP(true);
      setIsProcessingVip(false);
      setShowVipModal(false);
    }, 1500);
  };


  const [activeCategory, setActiveCategory] = useState('all');

  const navItems = [
    { name: 'home', icon: 'ri-home-4-line', path: '/' },
    { name: 'clothes', icon: 'ri-shirt-line', path: '/clothes' },
    { name: 'design', icon: 'ri-brush-line', path: '/design' },
    { name: 'about', icon: 'ri-information-line', path: '/about' },
  ];

  const bottomNavItems = [
    { name: 'account', icon: 'ri-user-line', path: '/account' },
  ];

  const Features = [
    { id: 'language', icon: 'ri-translate-2', color: 'cyan' },
    { id: 'mode', icon: isDarkMode ? 'ri-sun-line' : 'ri-moon-line', color: isDarkMode ? 'orange' : 'blue' },
    { id: 'profile', icon: 'ri-user-line', color: 'red' },
    { id: 'VIP', icon: 'ri-vip-crown-line', color: 'yellow' },
  ];

  // Helper function to build dynamic Tailwind classes based on colors
  const getColorClasses = (color: string, isActive: boolean) => {
    if (isActive) {
      if (color === 'cyan') return 'bg-gradient-to-br from-cyan-500/30 to-purple-500/30 border-cyan-400/50 text-cyan-400 shadow-lg shadow-cyan-500/25';
      if (color === 'pink') return 'bg-gradient-to-br from-pink-500/30 to-purple-500/30 border-pink-400/50 text-pink-400 shadow-lg shadow-pink-500/25';
      if (color === 'blue') return 'bg-gradient-to-br from-blue-500/30 to-purple-500/30 border-blue-400/50 text-blue-400 shadow-lg shadow-blue-500/25';
      if (color === 'orange') return 'bg-gradient-to-br from-orange-500/30 to-red-500/30 border-orange-400/50 text-orange-400 shadow-lg shadow-orange-500/25';
      if (color === 'purple') return 'bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-purple-400/50 text-purple-400 shadow-lg shadow-purple-500/25';
      if (color === 'green') return 'bg-gradient-to-br from-green-500/30 to-emerald-500/30 border-green-400/50 text-green-400 shadow-lg shadow-green-500/25';
      if (color === 'red') return 'bg-gradient-to-br from-red-500/30 to-orange-500/30 border-red-400/50 text-red-400 shadow-lg shadow-red-500/25';
      if (color === 'yellow') return 'bg-gradient-to-br from-yellow-500/30 to-orange-500/30 border-yellow-400/50 text-yellow-400 shadow-lg shadow-yellow-500/25';
    }
    // Default inactive state
    return `bg-gray-800/50 border-gray-600/30 text-gray-400 hover:border-${color}-500/40`;
  };

  const getGlowColor = (color: string) => {
    const map: any = {
      cyan: 'from-cyan-400/50 to-purple-400/50',
      pink: 'from-pink-400/50 to-purple-400/50',
      blue: 'from-blue-400/50 to-blue-500/50',
      orange: 'from-orange-400/50 to-orange-500/50',
      purple: 'from-purple-400/50 to-purple-500/50',
      green: 'from-green-400/50 to-green-500/50',
      red: 'from-red-400/50 to-red-500/50',
      yellow: 'from-yellow-400/50 to-yellow-500/50'
    };
    return map[color] || map.cyan;
  };

  return (
    <>
      <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-x-hidden">

        {/* Global Background Effects */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>
        <div className="fixed inset-0 opacity-5 pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent animate-pulse"></div>
          <div className="w-full h-full" style={{ backgroundImage: "linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)", backgroundSize: "50px 50px" }}></div>
        </div>

        <div className="relative z-10 w-full min-h-screen">
          {/* Main content wrapper with margin for sidebars */}
          <main className="md:ml-24 md:mr-24 pt-4 pb-24 md:pb-4 px-4 md:px-0">
            {children}
          </main>

          {/* Left Navbar */}
          <div className="hidden md:block fixed left-6 top-1/2 transform -translate-y-1/2 z-50 navbar-container">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 via-purple-500/10 to-pink-500/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-black/40 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-4 shadow-2xl">
              <div className="absolute -inset-1 bg-gradient-to-b from-cyan-500/50 via-transparent to-purple-500/50 rounded-2xl opacity-30 animate-pulse"></div>

              <div className="relative space-y-6">
                <div className="space-y-4">
                  {navItems.map(item => {
                    const isActive = pathname === item.path;
                    return (
                      <div key={item.name} className="relative group">
                        <div className={`absolute inset-0 bg-gradient-to-r ${getGlowColor('cyan')} rounded-xl blur-md scale-75 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}></div>
                        <Link
                          to={item.path}
                          className={`relative flex items-center justify-center w-12 h-12 rounded-xl border transition-all duration-300 ${getColorClasses('cyan', isActive)}`}
                        >
                          <i className={`${item.icon} text-xl ${isActive ? 'animate-pulse' : ''}`}></i>
                          {isActive && (
                            <div className="absolute -inset-1 pointer-events-none">
                              <div className="w-1 h-1 bg-cyan-400 rounded-full absolute top-0 left-0 animate-ping"></div>
                              <div className="w-1 h-1 bg-purple-400 rounded-full absolute top-0 right-0 animate-ping delay-300"></div>
                              <div className="w-1 h-1 bg-pink-400 rounded-full absolute bottom-0 right-0 animate-ping delay-700"></div>
                              <div className="w-1 h-1 bg-cyan-400 rounded-full absolute bottom-0 left-0 animate-ping delay-1000"></div>
                            </div>
                          )}
                        </Link>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-center">
                  <div className="w-8 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                </div>

                <div className="space-y-4">
                  {bottomNavItems.map(item => {
                    const isActive = pathname === item.path;
                    return (
                      <div key={item.name} className="relative group">
                        <div className={`absolute inset-0 bg-gradient-to-r ${getGlowColor('pink')} rounded-xl blur-md scale-75 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}></div>
                        <Link
                          to={item.path}
                          className={`relative flex items-center justify-center w-12 h-12 rounded-xl border transition-all duration-300 ${getColorClasses('pink', isActive)}`}
                        >
                          <i className={`${item.icon} text-xl ${isActive ? 'animate-pulse' : ''}`}></i>
                          {isActive && (
                            <div className="absolute -inset-1 pointer-events-none">
                              <div className="w-1 h-1 bg-pink-400 rounded-full absolute top-0 left-0 animate-ping"></div>
                              <div className="w-1 h-1 bg-purple-400 rounded-full absolute bottom-0 right-0 animate-ping delay-500"></div>
                            </div>
                          )}
                        </Link>
                      </div>
                    );
                  })}

                  {/* Add Cart Button manually */}
                  <div className="relative group mt-4">
                    <div className={`absolute inset-0 bg-gradient-to-r ${getGlowColor('pink')} rounded-xl blur-md scale-75 transition-opacity duration-300 opacity-0 group-hover:opacity-50`}></div>
                    <button
                      onClick={() => setIsCartOpen(true)}
                      className="relative flex items-center justify-center w-12 h-12 rounded-xl border transition-all duration-300 bg-gray-800/50 border-gray-600/30 text-gray-400 hover:border-pink-500/40"
                    >
                      <i className="ri-shopping-cart-line text-xl"></i>
                      {cart.length > 0 && (
                        <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                          {cart.length}
                        </span>
                      )}
                    </button>
                  </div>
                </div>

              </div>

            </div>
            {/* Edge pulse lines */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400/60 to-transparent animate-pulse delay-1000"></div>
          </div>

          {/* Right Sidebar (Categories) */}
          <div className="hidden md:block fixed right-6 top-1/2 transform -translate-y-1/2 z-50 sidebar-container">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/20 via-pink-500/10 to-cyan-500/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-black/40 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-4 shadow-2xl">
              <div className="absolute -inset-1 bg-gradient-to-b from-purple-500/50 via-transparent to-cyan-500/50 rounded-2xl opacity-30 animate-pulse"></div>

              <div className="relative space-y-4">
                <div className="text-center mb-6">
                  <div className="text-sm font-light text-gray-400 tracking-widest animate-fade-in">{t('features')}</div>
                  <div className="w-12 h-px bg-gradient-to-r from-transparent via-purple-400/60 to-transparent mx-auto mt-2 animate-pulse"></div>
                </div>

                {Features.map(feature => {
                  const isActive = activeCategory === feature.id;
                  return (
                    <div key={feature.id} className="relative category-item group">
                      <div className={`absolute inset-0 bg-gradient-to-r ${getGlowColor(feature.color)} rounded-xl blur-md transition-opacity duration-300 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-75 group-hover:opacity-50'}`}></div>
                      <button
                        onClick={() => handleFeatureClick(feature.id)}
                        className={`relative w-12 h-12 rounded-xl border transition-all duration-300 flex items-center justify-center overflow-hidden ${getColorClasses(feature.color, isActive)}`}
                        title={feature.id}
                      >
                        <i className={`${feature.icon} text-xl ${isActive ? 'animate-pulse' : ''}`}></i>
                        <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        </div>
                      </button>
                    </div>
                  );
                })}

              </div>
              {/* Edge pulse lines right */}
              <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-purple-400/60 to-transparent animate-pulse"></div>
              <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-pulse delay-500"></div>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-gray-900/90 backdrop-blur-xl border-t border-white/10 px-6 py-4 flex justify-between items-center pb-safe">
        <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={`flex flex-col items-center ${pathname === '/' ? 'text-cyan-400' : 'text-gray-400'}`}>
          <i className="ri-home-4-line text-2xl"></i>
        </Link>
        <Link to="/clothes" onClick={() => setIsMobileMenuOpen(false)} className={`flex flex-col items-center ${pathname === '/clothes' ? 'text-cyan-400' : 'text-gray-400'}`}>
          <i className="ri-shirt-line text-2xl"></i>
        </Link>
        <Link to="/design" onClick={() => setIsMobileMenuOpen(false)} className={`flex flex-col items-center ${pathname === '/design' ? 'text-cyan-400' : 'text-gray-400'}`}>
          <i className="ri-brush-line text-2xl"></i>
        </Link>
        <button onClick={() => setIsCartOpen(true)} className="relative flex flex-col items-center text-pink-400">
          <i className="ri-shopping-cart-line text-2xl"></i>
          {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">{cart.length}</span>}
        </button>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`flex flex-col items-center transition-colors ${isMobileMenuOpen ? 'text-white' : 'text-gray-400'}`}>
          <i className={isMobileMenuOpen ? "ri-close-line text-2xl scale-125" : "ri-menu-4-line text-2xl hover:scale-110"}></i>
        </button>
      </div>

      {/* Mobile Full Screen Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-gray-900/95 backdrop-blur-3xl pt-20 px-6 pb-28 overflow-y-auto animate-fade-in">
          <div className="text-white text-3xl font-black mb-8">{t('menu') || 'Menu'}</div>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            {navItems.map(item => (
              <Link key={item.name} to={item.path} onClick={() => setIsMobileMenuOpen(false)} className={`p-4 rounded-2xl flex flex-col items-center justify-center gap-2 border ${pathname === item.path ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400' : 'border-white/10 bg-white/5 text-gray-300 hover:bg-white/10'}`}>
                <i className={`${item.icon} text-3xl`}></i>
                <span className="text-xs font-semibold uppercase tracking-wider">{item.name}</span>
              </Link>
            ))}
          </div>

          <div className="text-white/50 text-xs font-bold uppercase mb-4 tracking-wider">{t('features') || 'Features'}</div>
          <div className="grid grid-cols-4 gap-4 mb-8">
            {Features.map(feature => (
              <button key={feature.id} onClick={() => { handleFeatureClick(feature.id); setIsMobileMenuOpen(false); }} className={`relative p-4 rounded-2xl flex flex-col items-center justify-center gap-2 border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10`}>
                <i className={`${feature.icon} text-2xl ${feature.color ? `text-${feature.color}-400` : ''}`}></i>
              </button>
            ))}
          </div>

          <div className="text-white/50 text-xs font-bold uppercase mb-4 tracking-wider">{t('account') || 'Account'}</div>
          <div className="grid grid-cols-1 gap-4">
            {bottomNavItems.map(item => (
              <Link key={item.name} to={item.path} onClick={() => setIsMobileMenuOpen(false)} className={`p-4 rounded-2xl flex items-center gap-4 border ${pathname === item.path ? 'border-pink-500 bg-pink-500/10 text-pink-400' : 'border-white/10 bg-white/5 text-gray-300 hover:bg-white/10'}`}>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                  <i className={`${item.icon} text-xl`}></i>
                </div>
                <span className="text-base font-semibold capitalize">{item.name}</span>
                <i className="ri-arrow-right-s-line text-xl ml-auto opacity-50"></i>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* VIP Modal */}
      {showVipModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[110] flex items-center justify-center p-4">
            <div className={`bg-gray-900 border ${isVIP ? 'border-yellow-500/50' : 'border-white/10'} rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-full blur-[100px] opacity-10 -z-10"></div>
                
                <div className="absolute top-4 right-4 rtl:left-4 rtl:right-auto">
                    <button onClick={() => !isProcessingVip && setShowVipModal(false)} className="text-white/50 hover:text-white transition-colors">
                        <i className="ri-close-line text-2xl"></i>
                    </button>
                </div>

                <div className="text-center mb-8 pt-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-yellow-500/30">
                        <i className="ri-vip-crown-fill text-4xl text-gray-900"></i>
                    </div>
                    <h2 className="text-3xl font-black text-white mb-2">{language === 'ar' ? 'عضوية VIP' : 'VIP Membership'}</h2>
                    <p className="text-white/60">
                        {isVIP 
                          ? (language === 'ar' ? 'أنت مستمتع حالياً بمميزات العضوية الذهبية.' : 'You are currently enjoying Golden VIP perks.') 
                          : (language === 'ar' ? 'اشترك الآن واحصل على خصومات حصرية!' : 'Subscribe now and unlock exclusive discounts!')}
                    </p>
                </div>

                {!isVIP ? (
                  <>
                    <ul className="space-y-4 mb-8 text-white/80">
                      <li className="flex items-center gap-3">
                        <i className="ri-check-line text-green-500 text-xl"></i>
                        <span>{language === 'ar' ? 'خصم 15% دائم على منتجات الموقع' : 'Permanent 15% discount on store items'}</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <i className="ri-check-line text-green-500 text-xl"></i>
                        <span>{language === 'ar' ? 'أولوية في الدعم وتجهيز الطلبات' : 'Priority support and order processing'}</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <i className="ri-check-line text-green-500 text-xl"></i>
                        <span>{language === 'ar' ? 'شارة مميزة داخل البروفايل' : 'Exclusive glowing badge in profile'}</span>
                      </li>
                    </ul>

                    <button
                        onClick={handleSubscribeVIP}
                        disabled={isProcessingVip}
                        className="w-full py-4 bg-gradient-to-r from-yellow-400 to-amber-600 hover:from-yellow-300 hover:to-amber-500 rounded-xl text-black font-bold text-lg disabled:opacity-50 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-yellow-500/25 transition-all"
                    >
                        {isProcessingVip ? (
                            <>
                                <i className="ri-loader-4-line animate-spin text-xl"></i>
                                {language === 'ar' ? 'جاري التفعيل...' : 'Activating...'}
                            </>
                        ) : (
                            <>
                                <i className="ri-vip-diamond-line text-xl"></i>
                                {language === 'ar' ? 'اشترك بـ 99 ريال / شهر' : 'Subscribe for R99 / mo'}
                            </>
                        )}
                    </button>
                  </>
                ) : (
                  <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 text-center">
                    <p className="text-yellow-400 font-bold text-lg mb-1">{language === 'ar' ? 'عضوية نشطة' : 'Active Membership'}</p>
                    <p className="text-white/50 text-sm">{language === 'ar' ? 'تُجدد تلقائياً الشهر القادم.' : 'Renews automatically next month.'}</p>
                  </div>
                )}
            </div>
        </div>
      )}

      <CartSidebar />
    </>
  );
}
