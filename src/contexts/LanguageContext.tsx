import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations = {
    ar: {
        // Layout
        categories: 'الفئات',
        features: 'المميزات',
        search: 'ابحث عن المنتجات...',

        // Home
        premium_collection: 'المجموعة المتميزة',
        home_subtitle: 'اكتشف مجموعتنا الحصرية من الأزياء الراقية مع أحدث صيحات الموضة العالمية',
        shop_now: 'تسوق الآن',
        view_collection: 'شاهد المجموعة',
        flash_sale: 'عرض فلاش 🔥',
        flash_sale_desc: 'خصم يصل إلى 50% على مجموعة مختارة',
        limited_time: 'لفترة محدودة',
        new_arrivals: 'وصل حديثاً ✨',
        new_arrivals_desc: 'خصم 25% على أول طلب للعملاء الجدد',
        premium_members: 'أعضاء التميز 👑',
        premium_members_desc: 'شحن مجاني + عوائد مجانية للأعضاء',
        special_features: 'مميزات خاصة',
        fast_shipping: 'شحن سريع',
        fast_shipping_desc: 'توصيل خلال 24-48 ساعة',
        quality_guarantee: 'ضمان الجودة',
        quality_guarantee_desc: 'منتجات عالية الجودة مضمونة',
        customer_service: 'خدمة العملاء',
        customer_service_desc: 'دعم 24/7 لجميع استفساراتكم',

        // Clothes
        fashion_store: 'متجر الأزياء',
        fashion_store_desc: 'اكتشف مجموعتنا الكاملة من الأزياء الراقية والعصرية',
        showing: 'عرض',
        out_of: 'من أصل',
        products: 'منتج',
        filters: 'الفلاتر',
        sort_by: 'ترتيب حسب:',
        sort_featured: 'المميزة',
        sort_newest: 'الأحدث أولاً',
        sort_name: 'الاسم (أ-ي)',
        sort_price_low: 'السعر: الأقل أولاً',
        sort_price_high: 'السعر: الأعلى أولاً',
        add_to_cart: 'أضف للسلة',
        quick_view: 'معاينة سريعة',
        save: 'وفر',
        riyal: 'ريال',

        // General
        free_shipping: 'شحن مجاني',
        for_orders_over: 'للطلبات فوق 299 ريال',
        new_customer: 'عميل جديد؟',
        extra_discount: 'خصم 15% إضافي',
        vip_membership: 'عضوية VIP',
        exclusive_perks: 'مزايا حصرية',
    },
    en: {
        // Layout
        categories: 'Categories',
        features: 'Features',
        search: 'Search products...',

        // Home
        premium_collection: 'PREMIUM COLLECTION',
        home_subtitle: 'Discover our exclusive collection of high-end fashion with the latest global trends.',
        shop_now: 'Shop Now',
        view_collection: 'View Collection',
        flash_sale: 'FLASH SALE 🔥',
        flash_sale_desc: 'Up to 50% off on selected items',
        limited_time: 'Limited Time',
        new_arrivals: 'NEW ARRIVALS ✨',
        new_arrivals_desc: '25% off first order for new customers',
        premium_members: 'PREMIUM MEMBERS 👑',
        premium_members_desc: 'Free shipping + free returns for members',
        special_features: 'Special Features',
        fast_shipping: 'Fast Shipping',
        fast_shipping_desc: 'Delivery within 24-48 hours',
        quality_guarantee: 'Quality Guarantee',
        quality_guarantee_desc: 'Guaranteed high-quality products',
        customer_service: 'Customer Service',
        customer_service_desc: '24/7 support for all your inquiries',

        // Clothes
        fashion_store: 'Fashion Store',
        fashion_store_desc: 'Explore our complete collection of modern, high-end fashion',
        showing: 'Showing',
        out_of: 'out of',
        products: 'products',
        filters: 'Filters',
        sort_by: 'Sort By:',
        sort_featured: 'Featured',
        sort_newest: 'Newest First',
        sort_name: 'Name (A-Z)',
        sort_price_low: 'Price: Low to High',
        sort_price_high: 'Price: High to Low',
        add_to_cart: 'Add to Cart',
        quick_view: 'Quick View',
        save: 'Save',
        riyal: 'SAR',

        // General
        free_shipping: 'Free Shipping',
        for_orders_over: 'On orders over 299 SAR',
        new_customer: 'New Customer?',
        extra_discount: 'Extra 15% Off',
        vip_membership: 'VIP Membership',
        exclusive_perks: 'Exclusive Perks',
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
    const [language, setLanguage] = useState<Language>('en');

    useEffect(() => {
        // Ensure document direction matches language for proper RTL/LTR rendering
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = language;
    }, [language]);

    const t = (key: string): string => {
        return (translations[language] as any)[key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
