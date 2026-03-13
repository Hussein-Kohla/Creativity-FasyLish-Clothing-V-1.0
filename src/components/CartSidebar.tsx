import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function CartSidebar() {
    const { cart, removeFromCart, isCartOpen, setIsCartOpen } = useCart();
    const { language, t } = useLanguage();

    const [showCheckoutModal, setShowCheckoutModal] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    if (!isCartOpen) return null;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleCheckoutClick = () => {
        setShowCheckoutModal(true);
    };

    const handleConfirmPayment = () => {
        if (!paymentMethod) return;
        setIsProcessing(true);
        // Simulate fake processing time
        setTimeout(() => {
            setIsProcessing(false);
            setPaymentSuccess(true);
            setTimeout(() => {
                setPaymentSuccess(false);
                setShowCheckoutModal(false);
                setIsCartOpen(false);
                // If there's a clearCart in the future we could call it here.
            }, 3000);
        }, 2000);
    };

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                onClick={() => setIsCartOpen(false)}
            />

            {/* Sidebar Panel */}
            <div className={`fixed top-0 ${language === 'ar' ? 'left-0' : 'right-0'} h-full w-full md:w-96 bg-gray-900 border-${language === 'ar' ? 'r' : 'l'} border-purple-500/20 shadow-2xl z-[101] p-6 flex flex-col transform transition-transform duration-300`}>
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black text-white">{language === 'ar' ? 'سلة المشتريات' : 'Shopping Cart'}</h2>
                    <button
                        onClick={() => setIsCartOpen(false)}
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-red-500 transition-colors"
                    >
                        <i className="ri-close-line text-xl"></i>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                    {cart.length === 0 ? (
                        <div className="text-center text-white/50 mt-10">
                            <i className="ri-shopping-cart-line text-6xl mb-4 opacity-20"></i>
                            <p>{language === 'ar' ? 'السلة فارغة حالياً' : 'Your cart is empty'}</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="flex gap-4 bg-white/5 p-4 rounded-2xl relative group hover:bg-white/10 transition-colors">
                                <div className="flex-1">
                                    <h3 className="text-white font-bold">{item.name}</h3>
                                    <div className="text-purple-400 font-bold mt-1">{item.price} {t('riyal')}</div>
                                    <div className="text-sm text-white/50 mt-1">{language === 'ar' ? 'الكمية' : 'Quantity'}: {item.quantity}</div>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    <i className="ri-delete-bin-line text-xl"></i>
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-white/70">{language === 'ar' ? 'المجموع الكلي:' : 'Total:'}</span>
                        <span className="text-2xl font-black text-white">{total.toFixed(2)} {t('riyal')}</span>
                    </div>
                    <button
                        disabled={cart.length === 0}
                        onClick={handleCheckoutClick}
                        className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                    >
                        {cart.length === 0
                            ? (language === 'ar' ? 'السلة فارغة' : 'Cart Empty')
                            : (language === 'ar' ? 'إتمام الدفع' : 'Checkout')}
                    </button>
                </div>
            </div>

            {/* Checkout Modal Simulation */}
            {showCheckoutModal && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[110] flex items-center justify-center p-4">
                    <div className="bg-gray-900 border border-white/10 rounded-3xl p-8 max-w-md w-full shadow-2xl relative">
                        <div className="absolute top-4 right-4">
                            <button onClick={() => !isProcessing && setShowCheckoutModal(false)} className="text-white/50 hover:text-white transition-colors">
                                <i className="ri-close-line text-2xl"></i>
                            </button>
                        </div>

                        {!paymentSuccess ? (
                            <>
                                <h2 className="text-3xl font-black text-white mb-2">{language === 'ar' ? 'الدفع' : 'Payment'}</h2>
                                <p className="text-white/60 mb-8">{language === 'ar' ? 'اختر طريقة الدفع المناسبة لك' : 'Choose your preferred payment method'}</p>

                                <div className="space-y-4 mb-8">
                                    <button
                                        onClick={() => setPaymentMethod('visa')}
                                        className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${paymentMethod === 'visa' ? 'bg-blue-500/20 border-blue-500' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                                    >
                                        <div className="w-12 h-8 bg-white rounded flex items-center justify-center">
                                            <span className="text-blue-700 font-bold italic text-sm">VISA</span>
                                        </div>
                                        <span className="text-white font-semibold flex-1 text-left">{language === 'ar' ? 'بطاقة ائتمان' : 'Credit Card'}</span>
                                        {paymentMethod === 'visa' && <i className="ri-check-line text-blue-500 text-xl"></i>}
                                    </button>

                                    <button
                                        onClick={() => setPaymentMethod('instapay')}
                                        className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${paymentMethod === 'instapay' ? 'bg-purple-500/20 border-purple-500' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                                    >
                                        <div className="w-12 h-8 bg-purple-600 rounded flex items-center justify-center">
                                            <span className="text-white font-bold text-xs">InstaPay</span>
                                        </div>
                                        <span className="text-white font-semibold flex-1 text-left">InstaPay</span>
                                        {paymentMethod === 'instapay' && <i className="ri-check-line text-purple-500 text-xl"></i>}
                                    </button>

                                    <button
                                        onClick={() => setPaymentMethod('paypal')}
                                        className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${paymentMethod === 'paypal' ? 'bg-blue-400/20 border-blue-400' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                                    >
                                        <div className="w-12 h-8 bg-blue-100 rounded flex items-center justify-center">
                                            <i className="ri-paypal-fill text-blue-800 text-xl"></i>
                                        </div>
                                        <span className="text-white font-semibold flex-1 text-left">PayPal</span>
                                        {paymentMethod === 'paypal' && <i className="ri-check-line text-blue-400 text-xl"></i>}
                                    </button>
                                </div>

                                <div className="border-t border-white/10 pt-6 mb-6">
                                    <div className="flex justify-between items-center text-lg">
                                        <span className="text-white/70">{language === 'ar' ? 'الإجمالي:' : 'Total:'}</span>
                                        <span className="font-black text-white">{total.toFixed(2)} {t('riyal')}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleConfirmPayment}
                                    disabled={!paymentMethod || isProcessing}
                                    className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-bold text-lg disabled:opacity-50 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-green-500/25 transition-all"
                                >
                                    {isProcessing ? (
                                        <>
                                            <i className="ri-loader-4-line animate-spin text-xl"></i>
                                            {language === 'ar' ? 'جاري المعالجة...' : 'Processing...'}
                                        </>
                                    ) : (
                                        <>
                                            <i className="ri-secure-payment-line text-xl"></i>
                                            {language === 'ar' ? 'تأكيد الدفع' : 'Confirm Payment'}
                                        </>
                                    )}
                                </button>
                            </>
                        ) : (
                            <div className="py-12 text-center text-white flex flex-col items-center">
                                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                                    <i className="ri-check-line text-5xl text-green-500"></i>
                                </div>
                                <h3 className="text-2xl font-bold mb-2">{language === 'ar' ? 'تم الدفع بنجاح!' : 'Payment Successful!'}</h3>
                                <p className="text-white/60">{language === 'ar' ? 'شكراً لتسوقك معنا، سيتم تجهيز طلبك قريباً.' : 'Thank you for your purchase, your order will be prepared soon.'}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
