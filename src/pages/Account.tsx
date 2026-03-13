import React, { useState, useEffect, useRef } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { useUser } from '../contexts/UserContext'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'

// ─── Product data (temporary — replace with API fetch in production) ──────────

const allProducts = [
  { id: 'c1',  nameAr: 'هودي كوانتم نوار الفاخر',    nameEn: 'Premium Quantum Noir Hoodie',  price: 179, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c2',  nameAr: 'جاكيت سايبر لوكس الذكي',     nameEn: 'Smart Cyber Luxe Jacket',      price: 219, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c3',  nameAr: 'تيشرت نيون بولس المتوهج',    nameEn: 'Glowing Neon Pulse T-Shirt',   price: 89,  image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c4',  nameAr: 'كسوف الإصدار المحدود',        nameEn: 'Limited Edition Eclipse',      price: 299, image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c5',  nameAr: 'باركا العاصفة القطبية',       nameEn: 'Arctic Storm Parka',           price: 249, image: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c6',  nameAr: 'هودي الشعلة الشمسية',        nameEn: 'Solar Flare Hoodie',           price: 159, image: 'https://images.unsplash.com/photo-1509942774463-bb25867a57c5?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c7',  nameAr: 'تيشرت عداء منتصف الليل',     nameEn: 'Midnight Runner T-Shirt',      price: 79,  image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c8',  nameAr: 'جاكيت الشبح النخبة',         nameEn: 'Phantom Elite Jacket',        price: 329, image: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c9',  nameAr: 'جاكيت المضمار السريع',       nameEn: 'Fast Track Jacket',            price: 189, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c10', nameAr: 'قميص أورورا الرياضي',        nameEn: 'Aurora Active Shirt',          price: 95,  image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c11', nameAr: 'هودي كوزموس',               nameEn: 'Cosmos Hoodie',                price: 189, image: 'https://images.unsplash.com/photo-1614030424754-24d0eac46a48?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c12', nameAr: 'جاكيت المطر النيون',         nameEn: 'Neon Rain Jacket',             price: 259, image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c13', nameAr: 'تيشرت صدى الكروم',          nameEn: 'Chrome Echo T-Shirt',          price: 85,  image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c14', nameAr: 'معطف زينيث عالي التقنية',   nameEn: 'Zenith High-Tech Coat',        price: 459, image: 'https://images.unsplash.com/photo-1539533018447-63fcce2651e6?w=400&auto=format&fit=crop&fm=webp&q=75' },
  { id: 'c15', nameAr: 'هودي أحمر داكن',            nameEn: 'Crimson Dark Hoodie',          price: 165, image: 'https://images.unsplash.com/photo-1556821840-a3528b188a10?w=400&auto=format&fit=crop&fm=webp&q=75' },
]

// ─── Sub-components ────────────────────────────────────────────────────────────

type InputFieldProps = {
  icon: string
  type: string
  placeholder: string
  required?: boolean
  value: string
  onChange: (v: string) => void
}

function InputField({ icon, type, placeholder, required, value, onChange }: InputFieldProps) {
  return (
    <div className="group relative">
      <div className="absolute inset-y-0 left-0 rtl:left-auto rtl:right-0 pl-4 rtl:pr-4 flex items-center pointer-events-none">
        <i className={`${icon} text-white/40 group-focus-within:text-white transition-colors`}></i>
      </div>
      <input
        required={required}
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-4 pl-12 rtl:pr-12 rtl:pl-4 pr-4 placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all"
        placeholder={placeholder}
      />
    </div>
  )
}

// ─── Saved designs ────────────────────────────────────────────────────────────

type SavedDesign = {
  id: string
  name: string
  type: string
  color: string
  style: string
  material: string
  text?: string
  logo?: string
  date: string
}

function useLocalSavedDesigns(userId?: string) {
  const storageKey = userId ? `saved_designs_${userId}` : null

  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>(() => {
    if (!storageKey) return []
    try {
      const raw = localStorage.getItem(storageKey)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  // Reload designs when userId changes (login / logout / switch account)
  useEffect(() => {
    if (!storageKey) {
      setSavedDesigns([])
      return
    }
    try {
      const raw = localStorage.getItem(storageKey)
      setSavedDesigns(raw ? JSON.parse(raw) : [])
    } catch {
      setSavedDesigns([])
    }
  }, [storageKey])

  const handleDelete = (id: string) => {
    if (!storageKey) return
    const updated = savedDesigns.filter(d => d.id !== id)
    setSavedDesigns(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
  }

  return { savedDesigns, handleDelete }
}

// ─── Auth Form ────────────────────────────────────────────────────────────────

function AuthForm({
  accentGradient,
  shadowColor,
  language,
}: {
  accentGradient: string
  shadowColor: string
  language: string
}) {
  const { signInWithEmail, signUpWithEmail, resetPassword } = useAuth()
  const [isLogin, setIsLogin] = useState(true)
  const [isForgot, setIsForgot] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  // form fields
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const ar = language === 'ar'

  const resetForm = () => {
    setError(null)
    setSuccessMsg(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccessMsg(null)

    try {
      if (isForgot) {
        const { error } = await resetPassword(email)
        if (error) throw error
        setSuccessMsg(ar ? 'تم إرسال رابط إعادة تعيين كلمة المرور على بريدك' : 'Password reset link sent to your email')
        return
      }

      if (isLogin) {
        const { error } = await signInWithEmail(email, password)
        if (error) throw error
      } else {
        const { error } = await signUpWithEmail(email, password, fullName)
        if (error) throw error
        setSuccessMsg(ar ? 'تم إنشاء الحساب! تحقق من بريدك لتأكيد الحساب.' : 'Account created! Check your email to confirm.')
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(
        msg.includes('Invalid login')
          ? (ar ? 'البريد أو كلمة المرور غلط' : 'Invalid email or password')
          : msg.includes('already registered')
          ? (ar ? 'البريد مسجل بالفعل' : 'Email already registered')
          : msg
      )
    } finally {
      setLoading(false)
    }
  }


  return (
    <div
      className="relative z-10 flex items-center justify-center min-h-[80vh] px-4 py-20"
      style={{ direction: ar ? 'rtl' : 'ltr' }}
    >
      <div className={`relative max-w-md w-full bg-black/40 backdrop-blur-xl border ${accentGradient.includes('yellow') ? 'border-yellow-500/30' : 'border-white/10'} rounded-3xl p-8 shadow-2xl overflow-hidden`}>
        <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${accentGradient} rounded-full blur-[100px] opacity-20 -z-10`}></div>
        <div className={`absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr ${accentGradient} rounded-full blur-[100px] opacity-20 -z-10`}></div>

        {/* Header */}
        <div className="text-center mb-10">
          <i className={`ri-user-smile-line text-6xl text-transparent bg-clip-text bg-gradient-to-r ${accentGradient} mb-4 inline-block drop-shadow-lg`}></i>
          <h2 className="text-3xl font-black text-white">
            {isForgot
              ? (ar ? 'استعادة كلمة المرور' : 'Reset Password')
              : isLogin
              ? (ar ? 'مرحباً بعودتك' : 'Welcome Back')
              : (ar ? 'إنشاء حساب جديد' : 'Create Account')}
          </h2>
          <p className="text-white/50 mt-2">
            {isForgot
              ? (ar ? 'أدخل بريدك وسنرسل لك رابط الاستعادة' : 'Enter your email and we\'ll send a reset link')
              : isLogin
              ? (ar ? 'قم بتسجيل الدخول للوصول لحسابك' : 'Sign in to access your account')
              : (ar ? 'انضم إلينا واكتشف الأزياء' : 'Join us and discover fashion')}
          </p>
        </div>

        {/* Login / Register toggle (hidden when forgot) */}
        {!isForgot && (
          <div className="flex bg-white/5 p-1 rounded-2xl mb-8 border border-white/5">
            <button
              onClick={() => { setIsLogin(true); resetForm() }}
              className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all duration-300 ${isLogin ? `bg-gradient-to-r ${accentGradient} text-white shadow-lg` : 'text-white/50 hover:text-white hover:bg-white/5'}`}
            >
              {ar ? 'تسجيل دخول' : 'Login'}
            </button>
            <button
              onClick={() => { setIsLogin(false); resetForm() }}
              className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all duration-300 ${!isLogin ? `bg-gradient-to-r ${accentGradient} text-white shadow-lg` : 'text-white/50 hover:text-white hover:bg-white/5'}`}
            >
              {ar ? 'حساب جديد' : 'Register'}
            </button>
          </div>
        )}

        {/* Feedback messages */}
        {error && (
          <div className="mb-4 px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm text-center">
            <i className="ri-error-warning-line mr-2"></i>{error}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 px-4 py-3 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 text-sm text-center">
            <i className="ri-checkbox-circle-line mr-2"></i>{successMsg}
          </div>
        )}

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {!isLogin && !isForgot && (
            <InputField icon="ri-user-line" type="text" placeholder={ar ? 'الاسم بالكامل' : 'Full Name'} required value={fullName} onChange={setFullName} />
          )}
          <InputField icon="ri-mail-line" type="email" placeholder={ar ? 'البريد الإلكتروني' : 'Email Address'} required value={email} onChange={setEmail} />
          {!isForgot && (
            <InputField icon="ri-lock-line" type="password" placeholder={ar ? 'كلمة المرور' : 'Password'} required value={password} onChange={setPassword} />
          )}

          {isLogin && !isForgot && (
            <div className="flex justify-end">
              <button type="button" onClick={() => { setIsForgot(true); resetForm() }} className="text-sm text-purple-400 hover:text-purple-300 hover:underline">
                {ar ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
              </button>
            </div>
          )}

          <button
            disabled={loading || !!successMsg}
            type="submit"
            className={`w-full py-4 mt-2 rounded-xl font-bold text-white bg-gradient-to-r ${accentGradient} hover:shadow-lg ${shadowColor} transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-95`}
          >
            {loading
              ? <i className="ri-loader-4-line animate-spin text-2xl"></i>
              : isForgot
              ? (ar ? 'إرسال الرابط' : 'Send Reset Link')
              : isLogin
              ? (ar ? 'دخول' : 'Sign In')
              : (ar ? 'تسجيل' : 'Sign Up')}
          </button>
        </form>

        {/* Back from forgot */}
        {isForgot && (
          <button onClick={() => { setIsForgot(false); resetForm() }} className="w-full mt-4 text-sm text-white/40 hover:text-white/70 transition-colors text-center">
            {ar ? '← العودة لتسجيل الدخول' : '← Back to Sign In'}
          </button>
        )}

        {/* OAuth — removed: Google/Apple OAuth is not configured in Supabase.
             To re-enable, add the providers in the Supabase dashboard and restore the buttons. */}
      </div>
    </div>
  )
}

// ─── Main Account Page ─────────────────────────────────────────────────────────

export default function Account() {
  const { t, language } = useLanguage()
  const { isVIP, wishlist, toggleWishlist } = useUser()
  const { addToCart } = useCart()
  const { user, loading, signOut } = useAuth()
  const { savedDesigns, handleDelete } = useLocalSavedDesigns(user?.id)

  const accentGradient = isVIP
    ? 'from-yellow-400 via-amber-500 to-yellow-600'
    : 'from-indigo-500 via-purple-500 to-pink-500'
  const shadowColor = isVIP ? 'shadow-yellow-500/30' : 'shadow-purple-500/30'

  const wishlistedProducts = allProducts.filter(p => wishlist.includes(p.id))

  // ── Loading skeleton ──────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="relative z-10 flex items-center justify-center min-h-[80vh]">
        <i className="ri-loader-4-line animate-spin text-4xl text-white/40"></i>
      </div>
    )
  }

  // ── Not logged in → show auth form ────────────────────────────────────────
  if (!user) {
    return <AuthForm accentGradient={accentGradient} shadowColor={shadowColor} language={language} />
  }

  // ── Logged in → show profile ──────────────────────────────────────────────
  const displayName = user.full_name || user.email?.split('@')[0] || 'User'
  const avatarSrc = user.avatar_url ?? `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(displayName)}`
  const ar = language === 'ar'

  return (
    <div
      className="relative z-10 container mx-auto px-32 py-20"
      style={{ direction: ar ? 'rtl' : 'ltr' }}
    >
      {/* ── Profile Header ──────────────────────────────────────────────── */}
      <div className={`mb-16 p-10 rounded-3xl bg-white/5 backdrop-blur-md border ${isVIP ? 'border-yellow-500/50 shadow-2xl shadow-yellow-500/20' : 'border-white/10 shadow-2xl shadow-black/50'} relative overflow-hidden flex items-center gap-8`}>
        <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${accentGradient} rounded-full blur-[120px] opacity-20 -z-10`}></div>

        {/* Avatar */}
        <div className="relative">
          <div className={`w-32 h-32 rounded-full border-4 ${isVIP ? 'border-yellow-400' : 'border-purple-500'} flex items-center justify-center bg-gray-900 overflow-hidden`}>
            <img src={avatarSrc} alt="Profile" className="w-full h-full object-cover" />
          </div>
          {isVIP && (
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-400 to-amber-600 text-black w-10 h-10 rounded-full flex items-center justify-center border-4 border-gray-900 shadow-lg">
              <i className="ri-vip-crown-fill text-xl"></i>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1">
          <h1 className="text-4xl font-black text-white mb-2 tracking-tight">{displayName}</h1>
          <p className="text-white/60 text-lg flex items-center gap-2">
            <i className="ri-mail-line"></i> {user.email}
          </p>
          {isVIP && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 font-bold">
              <i className="ri-vip-diamond-line text-lg"></i>
              {ar ? 'عضوية VIP ذهبية' : 'Golden VIP Member'}
            </div>
          )}
        </div>

        {/* Logout */}
        <button
          onClick={signOut}
          className="px-6 py-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all rounded-xl font-bold flex items-center gap-2 border border-red-500/30"
        >
          <i className="ri-logout-circle-r-line text-xl"></i>
          {ar ? 'خروج' : 'Logout'}
        </button>
      </div>

      {/* ── Wishlist ────────────────────────────────────────────────────── */}
      <div className="mb-16">
        <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3">
          <i className="ri-heart-pulse-fill text-red-500"></i>
          <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
            {ar ? 'المنتجات المفضلة' : 'Wishlist'}
          </span>
        </h2>

        {wishlistedProducts.length === 0 ? (
          <div className="text-center py-16 bg-white/5 rounded-3xl border border-white/10">
            <i className="ri-heart-line text-6xl text-white/20 mb-4 block"></i>
            <p className="text-xl text-white/50">{ar ? 'قائمتك المفضلة فارغة.' : 'Your wishlist is empty.'}</p>
            <a href="/clothes" className={`mt-6 inline-block px-8 py-3 bg-gradient-to-r ${accentGradient} text-white rounded-full font-bold shadow-lg hover:scale-105 transition-transform`}>
              {ar ? 'تصفح المتجر' : 'Browse Store'}
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistedProducts.map(product => {
              const price = isVIP ? Math.floor(product.price * 0.85) : product.price
              const name = ar ? product.nameAr : product.nameEn
              return (
                <div
                  key={product.id}
                  className={`bg-gray-800/50 rounded-2xl overflow-hidden border ${isVIP ? 'border-yellow-500/20' : 'border-white/10'} group hover:-translate-y-2 transition-transform duration-300 relative`}
                >
                  <div className="h-64 overflow-hidden relative">
                    <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 left-3 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                    >
                      <i className="ri-heart-3-fill text-lg"></i>
                    </button>
                  </div>
                  <div className="p-5">
                    <h3 className="text-white font-bold mb-2 line-clamp-1">{name}</h3>
                    <div className="flex justify-between items-end">
                      <span className={`text-xl font-black ${isVIP ? 'text-yellow-400' : 'text-green-400'}`}>
                        {price} {t('riyal')}
                      </span>
                      <button
                        onClick={() => addToCart({ id: `${product.id}-M`, name: `${name} (M)`, price })}
                        className={`w-10 h-10 rounded-xl bg-gradient-to-r ${accentGradient} flex items-center justify-center text-white font-bold hover:shadow-lg transition-all`}
                      >
                        <i className="ri-shopping-cart-2-line"></i>
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* ── Saved Designs ──────────────────────────────────────────────── */}
      <div className="mt-16 border-t border-white/10 pt-16">
        <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3">
          <i className="ri-palette-line text-blue-500"></i>
          <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
            {ar ? 'التصاميم المحفوظة' : 'Custom Designs'}
          </span>
        </h2>

        {savedDesigns.length === 0 ? (
          <div className="text-center py-16 bg-white/5 rounded-3xl border border-white/10">
            <i className="ri-t-shirt-line text-6xl text-white/20 mb-4 block"></i>
            <p className="text-xl text-white/50">{ar ? 'لم تقم بحفظ أي تصميم بعد.' : "You haven't saved any designs yet."}</p>
            <a href="/design" className={`mt-6 inline-block px-8 py-3 bg-gradient-to-r ${accentGradient} text-white rounded-full font-bold shadow-lg hover:scale-105 transition-transform`}>
              {ar ? 'ابدأ التصميم' : 'Start Designing'}
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedDesigns.map(design => (
              <div
                key={design.id}
                className={`bg-white/5 border ${isVIP ? 'border-yellow-500/20' : 'border-white/10'} rounded-2xl p-6 relative group overflow-hidden hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1`}
              >
                <div className="absolute top-4 right-4 z-20">
                  <button
                    onClick={() => handleDelete(design.id)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-colors"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>

                <div className="h-40 bg-black/30 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden">
                  <i
                    className={`text-6xl drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] ${
                      design.type === 'hoodie' ? 'ri-user-smile-fill'
                      : design.type === 'dress' ? 'ri-user-4-fill'
                      : design.type === 'skirt' ? 'ri-umbrella-fill'
                      : design.type === 'pants' ? 'ri-user-fill'
                      : design.type === 'shoes' ? 'ri-footprint-fill'
                      : 'ri-t-shirt-2-fill'
                    }`}
                    style={{ color: design.color.startsWith('#') ? design.color : '#fff' }}
                  ></i>
                  {design.logo && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-lg p-1">
                      <img src={design.logo} alt="Logo" className="w-full h-full object-contain" />
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{design.name}</h3>
                <p className="text-sm text-white/50 mb-3">
                  {ar ? 'تاريخ الحفظ:' : 'Saved on:'} {new Date(design.date).toLocaleDateString()}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-3 py-1 bg-white/10 rounded-full text-white/80">{design.style}</span>
                  <span className="text-xs px-3 py-1 bg-white/10 rounded-full text-white/80">{design.material}</span>
                  {design.text && (
                    <span className="text-xs px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
                      "{design.text}"
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}