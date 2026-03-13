import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useCountdown } from '../hooks/useCountdown';
import { useUser } from '../contexts/UserContext';
import { Link } from 'react-router-dom';

export default function Home() {
  const { t, language } = useLanguage();
  const { addToCart } = useCart();
  const { hours, minutes, seconds } = useCountdown();
  const { isVIP, setIsVIP } = useUser();
  const [showVIPModal, setShowVIPModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'visa' | 'instapay' | 'paypal' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleAddToCart = (id: string, name: string, price: number) => {
    addToCart({ id, name, price });
  };

  const handleSubscribeClick = () => {
    if (isVIP) return;
    setShowVIPModal(true);
  };

  const processVIPPayment = () => {
    if (!paymentMethod) return;
    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      setIsVIP(true);

      // Auto close after success
      setTimeout(() => {
        setShowVIPModal(false);
        setPaymentSuccess(false);
        setPaymentMethod(null);
      }, 3000);
    }, 2000);
  };

  return (
    <>
      <main className="flex-1 p-4 lg:p-8 relative z-10" style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}>
        <div className="text-center mb-12 py-4 lg:py-8">
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">Creativity</span>
            <br />
            <span className="text-3xl lg:text-5xl text-white/90">{t('premium_collection')}</span>
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">{t('home_subtitle')}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 lg:gap-6">
            <Link to="/clothes" className="cursor-pointer px-6 lg:px-8 py-3 lg:py-4 bg-gradient-to-r from-purple-600 to-pink-600 
            text-white text-base lg:text-lg font-bold rounded-full hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 
            transform hover:scale-105">
              <i className="ri-shopping-bag-line mr-2"></i>{t('shop_now')}
            </Link>
            <Link to="/clothes" className="cursor-pointer px-6 lg:px-8 py-3 lg:py-4 border-2 border-white/30 text-white text-base 
            lg:text-lg font-bold rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300">
              <i className="ri-play-circle-line mr-2"></i>{t('view_collection')}
            </Link>
          </div>
        </div>

        <div className="mb-16 space-y-6">

          {/* first card */}
          <div className="bg-gradient-to-r from-red-600 via-pink-600 to-orange-500 rounded-3xl p-8 text-white relative overflow-hidden group transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/25">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16 group-hover:scale-125 transition-transform duration-500"></div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="ri-fire-fill text-3xl"></i>
                </div>
                <div>
                  <h3 className="text-4xl font-black mb-3">{t('flash_sale')}</h3>
                  <p className="text-xl opacity-90 mb-2">{t('flash_sale_desc')}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-5xl font-mono font-black mb-2 flex gap-2" style={{ direction: 'ltr' }}>
                  <span>{hours}</span>:<span>{minutes}</span>:<span>{seconds}</span>
                </div>
                <div className="text-lg opacity-75">{t('limited_time')}</div>
              </div>
            </div>
          </div>

          {/* second card */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden group transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/25">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16 group-hover:scale-125 transition-transform duration-500"></div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="ri-star-fill text-3xl"></i>
                </div>
                <div>
                  <h3 className="text-4xl font-black mb-3">{t('new_arrivals')}</h3>
                  <p className="text-xl opacity-90 mb-2">{t('new_arrivals_desc')}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-white/20 px-4 py-2 rounded-lg text-lg font-mono inline-block">Code: NEW25</div>
              </div>
            </div>
          </div>

          <div
            onClick={handleSubscribeClick}
            className={`bg-gradient-to-r ${isVIP ? 'from-yellow-400 via-amber-500 to-yellow-600' : 'from-amber-500 via-yellow-500 to-orange-400'} rounded-3xl p-8 text-white relative overflow-hidden group ${isVIP ? 'cursor-default' : 'cursor-pointer'} transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/40`}
          >
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16 group-hover:scale-125 transition-transform duration-500"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-4 lg:gap-6">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white/20 rounded-full flex shrink-0 items-center justify-center">
                  <i className={`${isVIP ? 'ri-vip-diamond-fill text-3xl lg:text-4xl text-yellow-200 animate-pulse' : 'ri-vip-crown-fill text-2xl lg:text-3xl'}`}></i>
                </div>
                <div>
                  <h3 className="text-2xl lg:text-4xl font-black mb-2 lg:mb-3">{isVIP ? (language === 'ar' ? 'أنت عضو VIP مميز' : 'You are a VIP Member') : t('premium_members')}</h3>
                  <p className="text-base lg:text-xl opacity-90 mb-2">{isVIP ? (language === 'ar' ? 'خصم 15% مفعل على جميع المنتجات!' : '15% extra discount is active on all products!') : t('premium_members_desc')}</p>
                </div>
              </div>
              <div className="text-right">
                {isVIP ? (
                  <div className="bg-yellow-800/40 px-6 py-3 rounded-xl text-yellow-200 font-bold border border-yellow-500/50 flex items-center gap-2">
                    <i className="ri-checkbox-circle-fill"></i> {language === 'ar' ? 'مفعل بنجاح' : 'Successfully Activated'}
                  </div>
                ) : (
                  <button className="bg-white text-orange-500 px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg pointer-events-none text-lg">
                    {language === 'ar' ? 'اشترك الآن 99 ريال' : 'Subscribe Now 99 SAR'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-16">
          {/* Card 1 */}
          <div className="relative group cursor-pointer">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl 
            group-hover:shadow-purple-500/30 transition-all duration-700">
              <div className="relative h-[700px] overflow-hidden">
                <img alt="LUXURY ELEGANCE" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                src="/luxury-elegance.png" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
              </div>
              <div className="absolute top-6 right-6 bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-full text-lg font-black shadow-2xl animate-pulse">40% OFF</div>
              <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold">Evening Wear</div>

              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="mb-4">
                  <h3 className="text-3xl font-black mb-2 group-hover:text-purple-300 transition-colors duration-300">LUXURY ELEGANCE</h3>
                  <h4 className="text-xl font-semibold text-purple-300 mb-3">Premium Designer Collection</h4>
                  <p className="text-lg opacity-90 leading-relaxed">Sophisticated evening wear for the modern woman</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl font-black text-green-400">179 {t('riyal')}</span>
                      <span className="text-lg line-through opacity-60">299 {t('riyal')}</span>
                    </div>
                    <div className="text-sm text-yellow-400">{t('save')} 40%</div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleAddToCart('h1', 'Luxury Elegance', 179); }}
                    className="bg-gradient-to-r cursor-pointer from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
                  >
                    <i className="ri-shopping-cart-line mr-2"></i>{t('add_to_cart')}
                  </button>
                </div>
              </div>

              {/* Frame Animation */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-purple-500"></div>
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500"></div>
                <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-pink-500 to-purple-500"></div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative group cursor-pointer">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl group-hover:shadow-purple-500/30 transition-all duration-700">
              <div className="relative h-[700px] overflow-hidden">
                <img alt="MODERN GENTLEMAN" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                src="/modern-gentelman.jpg" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
              </div>
              <div className="absolute top-6 right-6 bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-full text-lg font-black shadow-2xl animate-pulse">30% OFF</div>
              <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold">Smart Casual</div>

              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="mb-4">
                  <h3 className="text-3xl font-black mb-2 group-hover:text-purple-300 transition-colors duration-300">MODERN GENTLEMAN</h3>
                  <h4 className="text-xl font-semibold text-purple-300 mb-3">Executive Casual Line</h4>
                  <p className="text-lg opacity-90 leading-relaxed">Premium smart-casual wear for professionals</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl font-black text-green-400">174 {t('riyal')}</span>
                      <span className="text-lg line-through opacity-60">249 {t('riyal')}</span>
                    </div>
                    <div className="text-sm text-yellow-400">{t('save')} 30%</div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleAddToCart('h2', 'Modern Gentleman', 174); }}
                    className="bg-gradient-to-r cursor-pointer from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
                  >
                    <i className="ri-shopping-cart-line mr-2 "></i>{t('add_to_cart')}
                  </button>
                </div>
              </div>
              {/* Frame Animation */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-purple-500"></div>
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500"></div>
                <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-pink-500 to-purple-500"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center py-10 lg:py-16 mb-12">
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-8">
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              {t('special_features')}
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300">
              <i className="ri-truck-line text-4xl text-purple-400 mb-4"></i>
              <h3 className="text-xl font-bold text-white mb-2">{t('fast_shipping')}</h3>
              <p className="text-white/70">{t('fast_shipping_desc')}</p>
            </div>
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300">
              <i className="ri-shield-check-line text-4xl text-green-400 mb-4"></i>
              <h3 className="text-xl font-bold text-white mb-2">{t('quality_guarantee')}</h3>
              <p className="text-white/70">{t('quality_guarantee_desc')}</p>
            </div>
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300">
              <i className="ri-customer-service-line text-4xl text-blue-400 mb-4"></i>
              <h3 className="text-xl font-bold text-white mb-2">{t('customer_service')}</h3>
              <p className="text-white/70">{t('customer_service_desc')}</p>
            </div>
          </div>
        </div>

      </main>

      {/* VIP Checkout Modal */}
      {showVIPModal && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/60 backdrop-blur-sm" style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}>
          <div className="w-full max-w-md bg-gray-900 border border-white/10 rounded-3xl p-8 relative shadow-2xl overflow-hidden">

            {/* Decorative blob bg */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-full blur-[80px] opacity-20 pointer-events-none"></div>

            <button
              onClick={() => setShowVIPModal(false)}
              className="absolute top-4 right-4 rtl:right-auto rtl:left-4 w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors z-20"
            >
              <i className="ri-close-line text-xl"></i>
            </button>

            {!paymentSuccess ? (
              <>
                <div className="text-center mb-8 relative z-10">
                  <div className="w-20 h-20 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4 animate-bounce">
                    <i className="ri-vip-crown-fill"></i>
                  </div>
                  <h3 className="text-3xl font-black text-white mb-2">{language === 'ar' ? 'الاشتراك المميز (VIP)' : 'VIP Subscription'}</h3>
                  <p className="text-white/60">{language === 'ar' ? 'احصل على خصم 15% إضافي وأولوية في الدعم' : 'Get extra 15% discount and priority support.'}</p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 w-full mb-8 relative z-10">
                  <div className="flex justify-between text-lg mb-2 text-white">
                    <span>{language === 'ar' ? 'القيمة الإجمالية:' : 'Total Amount:'}</span>
                    <span className="font-bold text-yellow-400">99 {t('riyal')} / {language === 'ar' ? 'شهرياً' : 'Month'}</span>
                  </div>
                </div>

                <div className="mb-6 relative z-10">
                  <h4 className="text-white/80 font-semibold mb-4">{language === 'ar' ? 'اختر طريقة الدفع:' : 'Select Payment Method:'}</h4>
                  <div className="space-y-3">
                    <button
                      onClick={() => setPaymentMethod('visa')}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${paymentMethod === 'visa' ? 'border-yellow-500 bg-yellow-500/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}
                    >
                      <div className="flex items-center gap-3">
                        <i className="ri-visa-line text-3xl text-blue-500"></i>
                        <span className="text-white font-medium">{language === 'ar' ? 'بطاقة ائتمان (فيزا / ماستركارد)' : 'Credit Card (Visa / Mastercard)'}</span>
                      </div>
                      <i className={`ri-checkbox-circle-fill text-xl bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 transition-opacity ${paymentMethod === 'visa' ? 'opacity-100' : 'opacity-0'}`}></i>
                    </button>

                    <button
                      onClick={() => setPaymentMethod('instapay')}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${paymentMethod === 'instapay' ? 'border-yellow-500 bg-yellow-500/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}
                    >
                      <div className="flex items-center gap-3">
                        <i className="ri-bank-card-fill text-3xl text-purple-500"></i>
                        <span className="text-white font-medium">{language === 'ar' ? 'إنستا باي' : 'InstaPay'}</span>
                      </div>
                      <i className={`ri-checkbox-circle-fill text-xl bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 transition-opacity ${paymentMethod === 'instapay' ? 'opacity-100' : 'opacity-0'}`}></i>
                    </button>

                    <button
                      onClick={() => setPaymentMethod('paypal')}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${paymentMethod === 'paypal' ? 'border-yellow-500 bg-yellow-500/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}
                    >
                      <div className="flex items-center gap-3">
                        <i className="ri-paypal-fill text-3xl text-blue-400"></i>
                        <span className="text-white font-medium">{language === 'ar' ? 'باي بال' : 'PayPal'}</span>
                      </div>
                      <i className={`ri-checkbox-circle-fill text-xl bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 transition-opacity ${paymentMethod === 'paypal' ? 'opacity-100' : 'opacity-0'}`}></i>
                    </button>
                  </div>
                </div>

                <div className="relative z-10">
                  <button
                    disabled={!paymentMethod || isProcessing}
                    onClick={processVIPPayment}
                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all ${!paymentMethod || isProcessing ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:shadow-lg hover:shadow-yellow-500/30 active:scale-95'}`}
                  >
                    {isProcessing ? (
                      <>
                        <i className="ri-loader-4-line animate-spin text-2xl"></i>
                        {language === 'ar' ? 'جاري الدفع...' : 'Processing...'}
                      </>
                    ) : (
                      <>
                        <i className="ri-vip-crown-line text-xl"></i>
                        {language === 'ar' ? 'تأكيد الدفع' : 'Confirm Payment'}
                      </>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-8 relative z-10">
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-checkbox-circle-fill text-6xl text-green-500 animate-pulse"></i>
                </div>
                <h3 className="text-3xl font-black text-white mb-4">{language === 'ar' ? 'تهانينا!' : 'Congratulations!'}</h3>
                <p className="text-white/70 text-lg mb-8">{language === 'ar' ? 'أنت الآن عضو VIP. سيتم تطبيق الخصم فوراً.' : 'You are now a VIP member. Discount applied immediately.'}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
