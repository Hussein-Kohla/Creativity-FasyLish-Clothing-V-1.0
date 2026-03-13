import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

// ─── Animated counter hook ────────────────────────────────────────────────────
function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// ─── Project card ─────────────────────────────────────────────────────────────
type Project = {
  title: string;
  titleAr: string;
  desc: string;
  descAr: string;
  tags: string[];
  color: string;
  icon: string;
  portfolioLink?: string;
};

const projects: Project[] = [
  {
    title: 'Clothes Shop (Fasylish)',
    titleAr: 'متجر الملابس (فاسيليش)',
    desc: 'Full e-commerce experience with VIP system, custom design builder, cart, wishlist, and bilingual support.',
    descAr: 'تجربة متجر إلكتروني كاملة مع نظام VIP، منشئ تصاميم، سلة، قائمة مفضلة، ودعم ثنائي اللغة.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Supabase'],
    color: 'from-purple-600 to-pink-600',
    icon: 'ri-store-3-line',
    portfolioLink: './',
  },
  {
  title: 'Solar System',
  titleAr: 'النظام الشمسي',
  desc: 'Interactive 3D solar system with realistic planet orbits, animations, and smooth camera controls — built to explore Three.js and GSAP.',
  descAr: 'نظام شمسي ثلاثي الأبعاد تفاعلي بمدارات واقعية وأنيميشن سلس — مشروع لاستكشاف Three.js وGSAP.',
  tags: ['Three.js', 'Next.js', 'Tailwind', 'GSAP'],
  color: 'from-cyan-500 to-indigo-600',
  icon: 'ri-planet-line',
  portfolioLink: "https://creativity-universe-v-1-0.vercel.app/"
  },
{
  title: 'Headphones Store',
  titleAr: 'متجر السماعات',
  desc: 'Sleek product showcase with immersive GSAP animations, smooth transitions, and a bold visual experience — built to master Next.js and animation-driven UI.',
  descAr: 'واجهة منتج أنيقة بأنيميشن GSAP مثير وانتقالات سلسة وألوان جريئة — مشروع لإتقان Next.js وبناء تجارب بصرية.',
  tags: ['Next.js', 'Tailwind', 'GSAP'],
  color: 'from-amber-500 to-orange-600',
  icon: 'ri-headphone-line',
  portfolioLink: 'https://creativity-headphone-v-2-0.vercel.app/',
},
  {
    title: 'Bilingual SPA',
    titleAr: 'تطبيق أحادي الصفحة ثنائي اللغة',
    desc: 'RTL/LTR switching, context-based translations, and persistent language preference.',
    descAr: 'تبديل RTL/LTR، ترجمات مبنية على Context، وحفظ تفضيل اللغة.',
    tags: ['i18n', 'React Context', 'RTL'],
    color: 'from-green-500 to-emerald-600',
    icon: 'ri-translate-2',
    
  },
];

// ─── Skill pill ───────────────────────────────────────────────────────────────
const skills = [
  { name: 'Next.js', level: 95, color: '#ffffff' },
  { name: 'React', level: 85, color: '#61DAFB' },
  { name: 'TypeScript', level: 85, color: '#3178C6' },
  { name: 'JavaScript', level: 72, color: '#ffffff' },
  { name: 'HTML/CSS', level: 96, color: '#ffffff' },
  { name: 'Tailwind CSS', level: 95, color: '#38BDF8' },
  { name: 'Node.js', level: 56, color: '#8CC84B' },
  { name: 'Supabase', level: 57, color: '#3ECF8E' },
  { name: 'Figma', level: 60, color: '#F24E1E' },
];

export default function About() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  // Intersection observer for counter start
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.4 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const projectsCount = useCounter(projects.length, 1200, statsVisible);
  const yearsCount = useCounter(3, 1500, statsVisible);
  const toolsCount = useCounter(skills.length, 1800, statsVisible);

  return (
    <div
      className="relative z-10 min-h-screen"
      style={{ direction: ar ? 'rtl' : 'ltr' }}
    >
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-20 pb-32 px-6 lg:px-32">
        {/* Background blobs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-pink-600/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-mono mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              {ar ? 'متاح للعمل الحر' : 'Available for freelance'}
            </div>

            <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight mb-6 tracking-tight">
              {ar ? (
                <>
                  أنا <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">حسين</span>
                  <br />أحمد كحلة
                </>
              ) : (
                <>
                  I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">Hussein</span>
                  <br />Ahmed Kohla
                </>
              )}
            </h1>

            <p className="text-2xl text-white/60 font-light mb-4">
              {ar ? 'مطور واجهات أمامية' : 'Front-end Developer'}
              <span className="text-purple-400 font-mono"> & </span>
              {ar ? 'متعلم شغوف' : 'Passionate Learner'}
            </p>

            <p className="text-lg text-white/50 leading-relaxed mb-10 max-w-lg">
              {ar
                ? 'كل مشروع بكتبه هو تجربة برمجية جديدة — بستكشف فيها أداة، فكرة، أو طريقة تفكير مختلفة. مش بشتغل على منتجات، بشتغل على نفسي.'
                : 'Every project I write is a new coding experiment — exploring a tool, an idea, or a different way of thinking. I\'m not building products, I\'m building myself.'}
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#portfolio"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl hover:shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300"
              >
                {ar ? 'شوف مشاريعي' : 'View Projects'}
              </a>
              <a
                href="https://wa.me/01113297903"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <i className="ri-whatsapp-line text-green-400 text-xl"></i>
                {ar ? 'تواصل معايا' : 'Get in Touch'}
              </a>
            </div>
          </div>

          {/* Avatar with wild animation */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Spinning rings */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/40 animate-spin" style={{ animationDuration: '12s', margin: '-24px' }}></div>
              <div className="absolute inset-0 rounded-full border border-pink-500/30 animate-spin" style={{ animationDuration: '8s', animationDirection: 'reverse', margin: '-48px' }}></div>
              <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-spin" style={{ animationDuration: '20s', margin: '-72px' }}></div>

              {/* Floating orbs */}
              <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0s', animationDuration: '2s' }}></div>
              <div className="absolute -bottom-6 -left-6 w-6 h-6 rounded-full bg-pink-500 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '2.5s' }}></div>
              <div className="absolute top-1/2 -right-10 w-4 h-4 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '1s', animationDuration: '1.8s' }}></div>

              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/40 to-pink-500/40 blur-2xl scale-110"></div>

              {/* Photo — replace src with your real photo */}
              <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
                <img
                  src="/profile-img.png"
                  alt="Hussein Ahmed Kohla"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-full text-white text-sm font-mono whitespace-nowrap">
                <span className="text-green-400">{'<'}</span>
                Hussein
                <span className="text-green-400">{' />'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <section ref={statsRef} className="px-6 lg:px-32 py-16 border-y border-white/5">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
          {[
            { value: projectsCount, label: ar ? 'مشروع' : 'Projects', suffix: '+' },
            { value: yearsCount, label: ar ? 'سنوات خبرة' : 'Years Learning', suffix: '+' },
            { value: toolsCount, label: ar ? 'أداة وتقنية' : 'Tools & Tech', suffix: '' },
          ].map((s, i) => (
            <div key={i} className="group">
              <div className="text-5xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                {s.value}{s.suffix}
              </div>
              <div className="text-white/50 text-lg font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── About / Story ──────────────────────────────────────────────────── */}
      <section className="px-6 lg:px-32 py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-8">
              {ar ? 'عني' : 'About Me'}
              <span className="block w-16 h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-4"></span>
            </h2>
            <div className="space-y-5 text-lg text-white/60 leading-relaxed">
              <p>
                {ar
                  ? 'اسمي حسين أحمد كحلة، مطور واجهات أمامية بيشغف بالكود والتصميم. مش بشتغل على مشاريع تجارية دلوقتي — بس بستخدم الكود عشان أتعلم وأجرب وأطور نفسي.'
                  : 'I\'m Hussein Ahmed Kohla, a front-end developer passionate about code and design. I\'m not working on commercial projects right now — but I use code to learn, experiment, and grow.'}
              </p>
              <p>
                {ar
                  ? 'كل مشروع في portfolio بتاعي هو تجربة: ممكن أكون بجرب React Hooks، أو Supabase Auth، أو أبني تجربة مستخدم بالعربي والإنجليزي مع دعم RTL. الفكرة مش المشروع نفسه، الفكرة هي اللي بتعلمه منه.'
                  : 'Every project in my portfolio is an experiment: maybe I\'m trying React Hooks, Supabase Auth, or building a bilingual UX with RTL support. The point isn\'t the project itself — it\'s what I learn from it.'}
              </p>
              <p>
                {ar
                  ? 'أيضاً بستمتع بتجربة أدوات AI الجديدة في البرمجة وإزاي ممكن تسرع الـ workflow وتفتح أفكار جديدة للمطور العادي.'
                  : 'I also enjoy experimenting with new AI coding tools and how they can speed up workflows and open new possibilities for everyday developers.'}
              </p>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">
              {ar ? 'التقنيات اللي بشتغل بيها' : 'Tech Stack'}
            </h3>
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-white/80 font-mono text-sm">{skill.name}</span>
                    <span className="text-white/40 text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Projects / Portfolio ───────────────────────────────────────────── */}
      <section id="portfolio" className="px-6 lg:px-32 py-24 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
              {ar ? 'مشاريع' : 'Projects'}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> {ar ? 'تجريبية' : '& Experiments'}</span>
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              {ar
                ? 'مش portfolio تجاري — كل مشروع هنا هو درس تعلمته أو فكرة جربتها.'
                : 'Not a commercial portfolio — every project here is a lesson learned or an idea tested.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <div
                key={i}
                className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 hover:-translate-y-1 transition-all duration-500"
              >
                {/* Gradient top bar */}
                <div className={`h-1 bg-gradient-to-r ${p.color}`}></div>

                <div className="p-8">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${p.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`${p.icon} text-2xl text-white`}></i>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{ar ? p.titleAr : p.title}</h3>
                  <p className="text-white/50 leading-relaxed mb-6">{ar ? p.descAr : p.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-white/60">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Portfolio link placeholder */}
                  <a
                    href={p.portfolioLink ?? '#'}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r ${p.color} hover:opacity-80 transition-opacity`}
                    >
                      <i className="ri-external-link-line text-white/40"></i>
                      {ar ? 'عرض المشروع' : 'View Project'}
                    </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vision & Mission ──────────────────────────────────────────────── */}
      <section className="px-6 lg:px-32 py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl hover:bg-white/8 transition-all">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-eye-line text-3xl text-white"></i>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{ar ? 'هدفي' : 'My Goal'}</h3>
            <p className="text-white/60 leading-relaxed text-lg">
              {ar
                ? 'أبني مشاريع حقيقية تثبت إني فاهم المفاهيم مش بس قارئها — وأوصل لمستوى يخليني أساهم في مشاريع open-source أو أشتغل مع فرق محترفة.'
                : 'Build real projects that prove I understand concepts — not just read about them — and reach a level where I can contribute to open-source or work with professional teams.'}
            </p>
          </div>
          <div className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl hover:bg-white/8 transition-all">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-code-s-slash-line text-3xl text-white"></i>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{ar ? 'فلسفتي في البرمجة' : 'My Coding Philosophy'}</h3>
            <p className="text-white/60 leading-relaxed text-lg">
              {ar
                ? '"الكود الكويس هو اللي بيشرح نفسه" — بحب الـ components الصغيرة، الأسماء الواضحة، والمنطق البسيط اللي محتاجش تعليق عشان تفهمه.'
                : '"Good code explains itself" — I love small components, clear naming, and simple logic that needs no comment to understand.'}
            </p>
          </div>
        </div>
      </section>

      {/* ── Contact / Social Links ─────────────────────────────────────────── */}
      <section className="px-6 lg:px-32 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            {ar ? 'ابقى على تواصل' : 'Let\'s Connect'}
          </h2>
          <p className="text-white/50 text-lg mb-16 max-w-xl mx-auto">
            {ar
              ? 'سواء كنت عاوز تتعاون، تسأل، أو بس تقول "كودك كان كويس" 😄'
              : 'Whether you want to collaborate, ask something, or just say "nice code" 😄'}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* GitHub */}
            <a
              href="https://github.com/Hussein-Kohla"
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center gap-3 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gray-900 border border-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="ri-github-fill text-2xl text-white"></i>
              </div>
              <span className="text-white/60 text-sm font-medium group-hover:text-white transition-colors">GitHub</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/hussein-kohla-568bb2389/"
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center gap-3 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-[#0A66C2]/20 hover:border-[#0A66C2]/50 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[#0A66C2]/20 border border-[#0A66C2]/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="ri-linkedin-fill text-2xl text-[#0A66C2]"></i>
              </div>
              <span className="text-white/60 text-sm font-medium group-hover:text-white transition-colors">LinkedIn</span>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/01113297903"
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center gap-3 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-green-500/20 hover:border-green-500/50 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-green-500/20 border border-green-500/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="ri-whatsapp-line text-2xl text-green-400"></i>
              </div>
              <span className="text-white/60 text-sm font-medium group-hover:text-white transition-colors">WhatsApp</span>
            </a>

            {/* Gmail */}
            <a
              href="https://mail.google.com/mail/?view=cm&to=husseinahmedkohla@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col items-center gap-3 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-red-500/20 hover:border-red-500/50 hover:-translate-y-2 transition-all duration-300"
              >
              <div className="w-12 h-12 bg-red-500/20 border border-red-500/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="ri-mail-fill text-2xl text-red-400"></i>
              </div>
              <span className="text-white/60 text-sm font-medium group-hover:text-white transition-colors">Gmail</span>
            </a>

            {/* YouTube */}
            <a
              href="https://youtube.com/@"
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center gap-3 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-red-600/20 hover:border-red-600/50 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-red-600/20 border border-red-600/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="ri-youtube-fill text-2xl text-red-500"></i>
              </div>
              <span className="text-white/60 text-sm font-medium group-hover:text-white transition-colors">YouTube</span>
            </a>
          </div>

          {/* Bottom tagline */}
          <div className="mt-20 font-mono text-white/20 text-sm">
            <span className="text-purple-400">const</span> hussein = {'{'} passion: <span className="text-green-400">'∞'</span>, coffee: <span className="text-yellow-400">true</span> {'}'}
          </div>
        </div>
      </section>
    </div>
  );
}