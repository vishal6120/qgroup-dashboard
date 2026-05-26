import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Building2, Users, ArrowRight, Quote, Briefcase, MapPin, Award, Menu, X } from 'lucide-react';
import AudioReader from './AudioReader';

// HERO IMAGES
const heroImages = [
  '/A.png',
  '/B.png', 
  '/C.jpg',
  '/1-Staffing-Revised.jpg'
];

// SERVICES DATA
const servicesData = [
  { id: 3, titleKey: 'Staffing Solutions', descKey: 'Q Group has been a leading force in the staffing and recruitment industry along with payroll outsourcing for over a decade. We specialize in Recruitment & Payrolling with E Com & Non-E Com into IT & Non-IT with a wealth of expertise in connecting top talent with dynamic organizations.', img: '/staffing-solutions.jpg', shortName: 'STAFFING SOLUTIONS' },
  { id: 2, titleKey: 'Facility Managment', descKey: 'Our profound expertise in Integrated Facility Management is your assurance of a flawlessly operating physical infrastructure and comprehensive support services. From meticulous ATM repair and maintenance to space optimization, our commitment is to guarantee the peak performance.', img: '/Facility.jpeg', shortName: 'FACILITY MANAGEMENT' },
  { id: 1, titleKey: 'Security Services', descKey: 'We at Q Group are leading provider of cutting-edge security solutions tailored to meet the evolving needs of our clients. Our dedicated team of over 15,000+ highly trained security professionals’ safeguards assets valued at trillions of rupees along with IPR Solutions & Detective Services.', img: '/Security.jpg', shortName: 'SECURITY SERVICES' },
  { id: 4, titleKey: 'Training & Development', descKey: 'Q Group’s Training & Development vertical is dedicated to enhancing the skills of individuals across India. By providing comprehensive training programs, we aim to contribute significantly to increasing the employment ratio in the country through Government Schemes & Corporate relevant Training. ', img: '/Training-and-Development.webp', shortName: 'TRAINING & DEVELOPMENT' },
];

// BUSINESS VERTICALS
const businessVerticals = [
  { id: 1, name: 'PAYROLL MANAGEMENT', img: '/payroll_08-150x150-1.jpg' },
  { id: 2, name: 'STAFFING & RECRUITMENT', img: '/staffing-solutions.jpg' },
  { id: 3, name: 'E-COM PAYROLL', img: '/e-com_06-150x150-1.jpg' },
  { id: 4, name: 'EVENT MANAGEMENT', img: '/event.jpg' }, 
  { id: 5, name: 'MAN & TECH SECURITY', img: '/tech.jpg' },
  { id: 6, name: 'IPR SOLUTIONS', img: '/IPR.jpg' },
  { id: 7, name: 'GOVERNMENT', img: '/GOVERNMENT.jpg' },
  { id: 8, name: 'CORPORATE', img: '/Corporate.jpg' },
];

// TESTIMONIALS
const testimonialsData = [
  { id: 1, client: 'INDUSIND BANK', logo: '/IndusInd-Bank.png', text: 'We have been associated with QGroup for security services across our Tamil Nadu locations. The security personnel deployed by QGroup have consistently demonstrated professionalism, discipline, and reliability in their duties.' },
  { id: 2, client: 'SAHARA HOSPITAL', logo: '/sahara.jpg', text: 'Q Group Security Services is a very good and reliable security company. All the guards are very responsible and respectful.' },
  { id: 3, client: 'BHEL', logo: '/bhel_01.png', text: 'Thanks to their timely service we were able to accomplish a very critical project on time. I wish Q Group all the very best.' },
];

const premiumLogos = ['ICON.png', 'ICON.png', 'ICON.png', 'icar_01.png', 'QSS.jpg', 'QpsS.png', 'fgf.png'];

export default function App() {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeService, setActiveService] = useState(servicesData[0]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1);
    }, 5000); 
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setIsScrolled(true);
      else setIsScrolled(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (e) => i18n.changeLanguage(e.target.value);
  const pageText = `${t('title')}. ${t('subtitle')}. ${t('services', 'Our Services')}: ${t('security', 'Security')}, ${t('facility', 'Facility')}, ${t('staffing', 'Staffing')}.`;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* 1. NAVBAR */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        /* LOGIC UPDATE: Agar menu khula hai toh navbar humesha transparent rahega */
        (isScrolled && !isMobileMenuOpen) ? "bg-white shadow-md py-2 md:py-2" : "bg-transparent py-4 md:py-6"
      }`}>
        <div className="px-4 lg:px-20 flex justify-between items-center">
          
          <div className="flex items-center gap-4 relative z-50">
            <img 
               onClick={() => { window.history.scrollRestoration = 'manual'; window.scrollTo(0, 0); window.location.reload(); }}
               src="/logo.png" 
               alt="Q Group Logo" 
               className={`w-auto cursor-pointer transition-all duration-500 ease-in-out ${
                /* LOGIC UPDATE: Agar menu khula hai toh logo humesha safed (invert) rahega */
                (isScrolled && !isMobileMenuOpen) ? "h-10 md:h-20" : "h-12 md:h-24 brightness-0 invert drop-shadow-md" 
               }`} 
            />
          </div>
          
          {/* DESKTOP NAVBAR (Hidden on Mobile) */}
          <div className={`hidden lg:flex items-center gap-8 text-sm font-semibold tracking-wide transition-colors duration-300 ${isScrolled ? "text-gray-800" : "text-white drop-shadow-md"}`}>
            <div className="relative group py-6">
              <a href="#" className="flex items-center gap-1 uppercase tracking-widest text-xs pb-1 border-b-2 border-transparent group-hover:border-yellow-500 transition-all hover:text-blue-500">
                {t('nav_about', 'About Us')} <span className="text-[10px]">▼</span>
              </a>
              <div className="absolute top-[80%] left-0 hidden group-hover:flex flex-col bg-white shadow-xl min-w-[220px] w-max text-gray-800 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {['Who We Are', 'Leadership Board', 'Why Choose Us', 'Industries We Serve', 'Our Decade Journey', 'CSR', 'Our Clients'].map((item, idx) => (
                  <a key={idx} href="#" className="px-5 py-3 hover:bg-gray-50 hover:text-blue-600 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap border-b border-gray-100 last:border-0 transition-colors">{t(item, item)}</a>
                ))}
              </div>
            </div>

            <div className="relative group py-6">
              <a href="#" className="flex items-center gap-1 uppercase tracking-widest text-xs pb-1 border-b-2 border-transparent group-hover:border-yellow-500 transition-all hover:text-blue-500">
                {t('nav_group', 'Group of Companies')} <span className="text-[10px]">▼</span>
              </a>
              <div className="absolute top-[80%] left-0 hidden group-hover:flex flex-col bg-white shadow-xl min-w-[280px] w-max text-gray-800 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {['QGroup Colleges', 'Q Security Services (QSS)', 'QPlus Security Services (QPSS)', 'QPlus Education & Training (QPET)', 'QPlus Facility & Mall Management', 'Qdhanvine Hotels', 'QPlus Staffing Globe'].map((item, idx) => (
                  <a key={idx} href="#" className="px-5 py-3 hover:bg-gray-50 hover:text-blue-600 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap border-b border-gray-100 last:border-0 transition-colors">{t(item, item)}</a>
                ))}
              </div>
            </div>

            <div className="relative group py-6">
              <a href="#" className="flex items-center gap-1 uppercase tracking-widest text-xs pb-1 border-b-2 border-transparent group-hover:border-yellow-500 transition-all hover:text-blue-500">
                {t('nav_services', 'Our Services')} <span className="text-[10px]">▼</span>
              </a>
              <div className="absolute top-[80%] left-0 hidden group-hover:flex flex-col bg-white shadow-xl min-w-[240px] w-max text-gray-800 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {['Staffing Solutions', 'Facility Management', 'Security Services', 'Training & Development'].map((item, idx) => (
                  <a key={idx} href="#" className="px-5 py-3 hover:bg-gray-50 hover:text-blue-600 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap border-b border-gray-100 last:border-0 transition-colors">{t(item, item)}</a>
                ))}
              </div>
            </div>

            <div className="relative group py-6">
              <a href="#" className="flex items-center gap-1 uppercase tracking-widest text-xs pb-1 border-b-2 border-transparent group-hover:border-yellow-500 transition-all hover:text-blue-500">
                {t('nav_presence', 'Our Presence')} <span className="text-[10px]">▼</span>
              </a>
              <div className="absolute top-[80%] left-0 hidden group-hover:flex flex-col bg-white shadow-xl min-w-[200px] w-max text-gray-800 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {['East Zone', 'West Zone', 'North Zone', 'South Zone'].map((item, idx) => (
                  <a key={idx} href="#" className="px-5 py-3 hover:bg-gray-50 hover:text-blue-600 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap border-b border-gray-100 last:border-0 transition-colors">{t(item, item)}</a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE TOOLS */}
          <div className="flex items-center gap-2 md:gap-6 relative z-50">
            <select onChange={changeLanguage} className={`bg-transparent border rounded-md text-xs md:text-sm py-1 px-1 md:py-1.5 md:px-3 font-medium focus:outline-none transition-colors duration-300 cursor-pointer ${
              /* LOGIC UPDATE: Dropdown safed rahega agar menu khula hai */
              (isScrolled && !isMobileMenuOpen) ? "border-gray-300 text-gray-800" : "border-white/80 text-white"
            } [&>option]:text-black`}>
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="ta">தமிழ்</option>
              <option value="bn">বাংলা</option>
            </select>
            
            {/* LOGIC UPDATE: Audio reader ko tabhi dark karna jab scroll ho aur menu BAND ho */}
            <AudioReader textToRead={pageText} isScrolled={isScrolled && !isMobileMenuOpen} />

            <button className="lg:hidden block ml-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? (
                /* LOGIC UPDATE: X icon humesha safed rahega kyunki peeche kaala background hai */
                <X size={28} className="text-white" />
              ) : (
                <Menu size={28} className={isScrolled ? "text-gray-800" : "text-white"} />
              )}
            </button>
          </div>
        </div>

        {/* FULL-SCREEN MOBILE MENU OVERLAY */}
        <div className={`fixed inset-0 bg-black/95 backdrop-blur-md z-40 transition-transform duration-500 lg:hidden flex flex-col justify-center items-center gap-8 ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
            <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-xl font-bold tracking-widest uppercase hover:text-yellow-500 transition-colors">{t('nav_about', 'About Us')}</a>
            <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-xl font-bold tracking-widest uppercase hover:text-yellow-500 transition-colors">{t('nav_group', 'Group of Companies')}</a>
            <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-xl font-bold tracking-widest uppercase hover:text-yellow-500 transition-colors">{t('nav_services', 'Our Services')}</a>
            <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-xl font-bold tracking-widest uppercase hover:text-yellow-500 transition-colors">{t('nav_presence', 'Our Presence')}</a>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header className="relative h-screen flex flex-col justify-center items-start px-6 md:px-24 overflow-hidden bg-black">
        {heroImages.map((img, index) => (
          <div key={index} className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[2000ms] ease-in-out ${index === currentImageIndex ? "opacity-100" : "opacity-0"}`} style={{ backgroundImage: `url('${img}')` }}></div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent z-0"></div>
        <div className="relative z-10 w-full max-w-3xl mt-24 md:mt-16">
          <h2 className="text-5xl md:text-7xl font-serif text-white mb-4 drop-shadow-lg leading-tight tracking-wide">
            {t('title')}
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 drop-shadow-md font-light max-w-2xl">
            {t('subtitle')}
          </p>
          <div className="flex flex-wrap gap-5">
            <button className="flex items-center gap-2 border border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest text-xs font-semibold">
              {t('hero_about', 'about us')} <ArrowRight size={16} />
            </button>
            <button className="flex items-center gap-2 border border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest text-xs font-semibold">
              {t('hero_history', 'our history')} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* 3. RIBBON SECTION */}
      <section className="bg-[#fcf8ef] w-full py-24 px-6 flex justify-center items-center relative z-10 border-t border-gray-200 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col items-center text-center max-w-5xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-4 bg-yellow-500 rounded-sm"></div>
            <span className="text-sm font-bold tracking-[0.2em] text-gray-500 uppercase">{t('our_vision', 'Our Vision')}</span>
            <div className="w-2 h-4 bg-yellow-500 rounded-sm"></div>
          </div>
          <h3 className="text-3xl md:text-5xl font-serif text-gray-900 leading-tight font-medium" dangerouslySetInnerHTML={{ __html: t('vision', 'Working on a <span class="font-bold text-blue-900">"War Footing"</span> to establish India as a <span class="font-bold text-yellow-600">Developed Nation.</span>') }}>
          </h3>
        </div>
      </section>

      {/* 4. LOGO MARQUEE */}
      <section className="bg-white py-24 px-6 overflow-hidden border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto mb-16">
          <div className="flex items-center gap-3 mb-6 justify-center">
            <div className="w-2 h-4 bg-yellow-500 rounded-sm"></div>
            <span className="text-sm font-bold tracking-[0.2em] text-gray-500 uppercase">{t('units', 'Q GROUP UNITS & PARTNERS')}</span>
          </div>
          <h3 className="text-4xl font-serif text-center text-gray-900 leading-tight">{t('trusted', 'Trusted across Bharat')}</h3>
        </div>
        
        <div className="w-full relative group mt-10">
          <div className="flex w-[200%] animate-marquee gap-20 items-center justify-around">
            {premiumLogos.map((imgName, index) => (
              <div key={`unit-${index}`} className="h-28 w-56 flex-shrink-0 flex justify-center items-center">
                <img src={`/${imgName}`} alt={`Partner ${index + 1}`} className="max-h-full max-w-full object-contain scale-125 md:scale-150 transition-transform duration-500 hover:scale-[1.7]" />
              </div>
            ))}
            {premiumLogos.map((imgName, index) => (
              <div key={`unit-dup-${index}`} className="h-28 w-56 flex-shrink-0 flex justify-center items-center">
                <img src={`/${imgName}`} alt={`Partner ${index + 1}`} className="max-h-full max-w-full object-contain scale-125 md:scale-150 transition-transform duration-500 hover:scale-[1.7]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CHAIRMAN'S MESSAGE */}
      <section className="bg-white py-24 px-6 lg:px-20 border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-5/12">
            <div className="relative rounded-xl overflow-hidden shadow-2xl aspect-[4/5] group">
              <img src="/Chairman.png" alt="Chairman Q Group" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h4 className="text-2xl font-bold tracking-wide">{t('chair_role', 'Chairman & MD')}</h4>
                <p className="text-sm font-medium text-yellow-500 tracking-widest uppercase mt-1">{t('chair_comp', 'Q Group of Companies')}</p>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-7/12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-4 bg-yellow-500 rounded-sm"></div>
              <span className="text-sm font-bold tracking-[0.2em] text-gray-500 uppercase">{t('chair_tag', 'Leadership')}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-8 leading-tight">{t('chair_head', '"Infinite Karma and Infinite Knowledge"')}</h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>{t('chair_p1', 'In the pursuit of a grand vision, I aspire to cater to the needs of 25 million businesses through a spectrum of comprehensive services along with Training & Development. Grounded in the profound philosophy of "Infinite Karma and Infinite Knowledge", my belief is that the positive actions we take today reverberate infinitely. This strengthens my commitment to contribute significantly to the elevation of Bharat\'s per capita income.')}</p>
              <p>{t('chair_p2', 'At the helm of Q Group, we operate on a "War Footing" channelling unwavering determination and strategic focus to propel Bharat into the echelons of a developed nation. One pivotal aspect of our strategy involves a dedicated emphasis on youth skill development. We proudly contribute towards gender equality by promoting 50% women employment across our initiatives.')}</p>
              <p className="font-semibold text-gray-900 text-xl italic border-l-4 border-yellow-500 pl-4 mt-8">{t('chair_quote', '"Join us on this transformative journey, where each endeavour contributes to the realization of a brighter, more prosperous future for Bharat and its citizens."')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE SERVICES TABS */}
      <main className="relative w-full h-[90vh] min-h-[600px] flex items-center transition-all duration-700 ease-in-out bg-cover bg-center overflow-hidden" 
            style={{ backgroundImage: `url('${activeService.img}')` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/30 z-0"></div>
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-20 flex flex-col lg:flex-row justify-between items-start gap-16 py-20 lg:py-0">
          <div className="lg:w-1/2 text-white mt-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-4 bg-yellow-500 rounded-sm"></div>
              <span className="text-sm font-bold tracking-[0.2em] uppercase">{t('our_services', 'OUR SERVICES')}</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight transition-all duration-500">{t(activeService.titleKey, activeService.titleKey)}</h2>
            <p className="text-gray-300 text-lg mb-10 leading-relaxed max-w-lg transition-all duration-500 min-h-[120px]">{t(activeService.descKey, activeService.descKey)}</p>
            <button className="border border-white/60 rounded-full px-6 py-2.5 uppercase text-xs font-semibold tracking-widest hover:bg-white hover:text-black transition-colors flex items-center gap-2">
              {t('read_more', 'read more')} <ArrowRight size={14} />
            </button>
          </div>
          <div className="lg:w-1/3 w-full flex flex-col gap-0 mt-12">
            {servicesData.map((service) => (
              <button key={service.id} onMouseEnter={() => setActiveService(service)} onClick={() => setActiveService(service)} className={`text-left w-full uppercase tracking-widest text-sm font-semibold transition-all duration-300 ${activeService.id === service.id ? "border border-white/80 p-5 text-white shadow-[0_3px_0_0_#eab308] bg-white/5" : "border-b border-white/30 py-5 text-gray-400 hover:text-white"}`}>
                {t(service.shortName, service.shortName)}
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* 7. CORPORATE BUSINESS GRID */}
      <section className="bg-white py-32 px-6 lg:px-20 border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col items-center mb-20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-4 bg-yellow-500 rounded-sm"></div>
              <span className="text-sm font-bold tracking-[0.2em] text-gray-500 uppercase">{t('our_business', 'Our Business')}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 text-center leading-tight">{t('diversified_verticals', 'Diversified Verticals')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
            {businessVerticals.map((item) => (
              <div key={item.id} className="group cursor-pointer flex flex-col items-center">
                <div className="w-full aspect-square overflow-hidden rounded-xl bg-gray-100 shadow-md mb-6 relative">
                  <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110" />
                </div>
                <h3 className="text-center text-sm font-bold text-gray-800 tracking-wider uppercase group-hover:text-blue-600 transition-colors duration-300">{t(item.name, item.name)}</h3>
                <div className="w-0 h-0.5 bg-yellow-500 mt-3 transition-all duration-500 group-hover:w-12"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* 8. TESTIMONIALS */}
      <section className="bg-gray-50 py-32 px-6 overflow-hidden relative border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-center text-gray-900 tracking-wide">{t('happy_clients', 'Our Happy Clients')}</h2>
        </div>
        <div className="w-full relative group">
          <div className="flex w-[200%] animate-marquee gap-8 items-stretch hover:[animation-play-state:paused] px-4 py-8">
            {[...testimonialsData, ...testimonialsData].map((testimonial, idx) => (
              <div key={`test1-${idx}`} className="relative bg-white pt-16 pb-8 px-8 shadow-sm border border-gray-100 flex flex-col justify-between items-center text-center w-[350px] md:w-[420px] flex-shrink-0 mt-8">
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-white rounded-full border border-gray-200 flex items-center justify-center p-3 shadow-sm">
                  <img src={testimonial.logo} alt={testimonial.client} className="max-w-full max-h-full object-contain" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white shadow-md border-2 border-white">
                    <Quote size={14} fill="currentColor" />
                  </div>
                </div>
                <p className="text-[#3a8b9f] text-[15px] md:text-base leading-relaxed font-medium mb-10">{t(testimonial.text, testimonial.text)}</p>
                <div className="w-full pt-6 border-t border-gray-100">
                  <h4 className="font-black text-gray-900 text-2xl md:text-3xl tracking-widest uppercase">{testimonial.client}</h4>
                </div>
              </div>
            ))}
            {[...testimonialsData, ...testimonialsData].map((testimonial, idx) => (
              <div key={`test2-${idx}`} className="relative bg-white pt-16 pb-8 px-8 shadow-sm border border-gray-100 flex flex-col justify-between items-center text-center w-[350px] md:w-[420px] flex-shrink-0 mt-8">
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-white rounded-full border border-gray-200 flex items-center justify-center p-3 shadow-sm">
                  <img src={testimonial.logo} alt={testimonial.client} className="max-w-full max-h-full object-contain" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white shadow-md border-2 border-white">
                    <Quote size={14} fill="currentColor" />
                  </div>
                </div>
                <p className="text-[#3a8b9f] text-[15px] md:text-base leading-relaxed font-medium mb-10">{t(testimonial.text, testimonial.text)}</p>
                <div className="w-full pt-6 border-t border-gray-100">
                  <h4 className="font-black text-gray-900 text-2xl md:text-3xl tracking-widest uppercase">{testimonial.client}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. STATS */}
      <section className="bg-gray-900 py-24 px-6 lg:px-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black z-0"></div>
        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-0 md:divide-x md:divide-gray-700">
            <div className="flex flex-col items-center text-center px-4 group">
              <Users className="text-yellow-500 mb-6 transition-transform duration-500 group-hover:-translate-y-2" size={48} strokeWidth={1} />
              <h3 className="text-4xl md:text-5xl font-serif text-white mb-3 tracking-wide">25,000+</h3>
              <p className="text-gray-400 text-xs font-bold tracking-[0.2em] uppercase">{t('stats_emp', 'Employees')}</p>
            </div>
            <div className="flex flex-col items-center text-center px-4 group">
              <Briefcase className="text-yellow-500 mb-6 transition-transform duration-500 group-hover:-translate-y-2" size={48} strokeWidth={1} />
              <h3 className="text-4xl md:text-5xl font-serif text-white mb-3 tracking-wide">500+</h3>
              <p className="text-gray-400 text-xs font-bold tracking-[0.2em] uppercase">{t('stats_clients', 'Trusted Clients')}</p>
            </div>
            <div className="flex flex-col items-center text-center px-4 group">
              <MapPin className="text-yellow-500 mb-6 transition-transform duration-500 group-hover:-translate-y-2" size={48} strokeWidth={1} />
              <h3 className="text-4xl md:text-5xl font-serif text-white mb-3 tracking-wide">150+</h3>
              <p className="text-gray-400 text-xs font-bold tracking-[0.2em] uppercase">{t('stats_cities', 'Cities Presence')}</p>
            </div>
            <div className="flex flex-col items-center text-center px-4 group">
              <Award className="text-yellow-500 mb-6 transition-transform duration-500 group-hover:-translate-y-2" size={48} strokeWidth={1} />
              <h3 className="text-4xl md:text-5xl font-serif text-white mb-3 tracking-wide">12+</h3>
              <p className="text-gray-400 text-xs font-bold tracking-[0.2em] uppercase">{t('stats_exp', 'Years Experience')}</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* 9.5 OUR PRESENCE MAP */}
      <section className="bg-white py-24 px-6 lg:px-20 border-t border-gray-100 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-5/12 z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-4 bg-yellow-500 rounded-sm"></div>
              <span className="text-sm font-bold tracking-[0.2em] text-gray-500 uppercase">{t('map_tag', 'Pan-India Network')}</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight uppercase tracking-tight">
              {t('map_head1', 'Your Nearest')} <br />
              <span className="text-blue-900 font-serif">Q Group</span> {t('map_head2', 'Office!')}
            </h2>
            <p className="text-gray-500 text-sm font-bold tracking-[0.1em] uppercase border-l-2 border-yellow-500 pl-4">{t('map_desc', 'Search for a local Q Group branch near you...')}</p>
            <button className="mt-10 border-2 border-gray-900 text-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2">
              {t('map_btn', 'Locate Branch')} <ArrowRight size={16} />
            </button>
          </div>
          <div className="w-full lg:w-7/12 relative">
            <div className="w-full aspect-[4/3] bg-gray-50 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.05)] border border-gray-100 relative group">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14349.334057849692!2d79.0!3d22.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1610000000000!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 grayscale-[30%] contrast-125 transition-all duration-500 group-hover:grayscale-0"></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-[#0a0a0a] text-gray-400 pt-20 pb-8 px-6 lg:px-20 border-t-4 border-yellow-500 relative">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 mb-16 relative z-10">
          <div className="lg:col-span-4">
            <h4 className="text-white text-lg font-serif mb-6 flex items-center gap-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              Q GROUP
            </h4>
            <p className="text-sm font-light leading-relaxed mb-8">{t('subtitle', 'Delivering world-class security, integrated facility management, and dynamic staffing solutions to build a stronger, secure tomorrow.')}</p>
            <div className="grid grid-cols-2 gap-3 text-sm font-medium">
              <a href="#" className="hover:text-yellow-500 transition-colors">{t('quick_links_who_we_are', 'Who We Are')}</a>
              <a href="#" className="hover:text-yellow-500 transition-colors">{t('quick_links_our_clients', 'Our Clients')}</a>
              <a href="#" className="hover:text-yellow-500 transition-colors">{t('quick_links_gallery', 'Gallery')}</a>
              <a href="#" className="hover:text-yellow-500 transition-colors">{t('quick_links_careers', 'Careers')}</a>
            </div>
          </div>
          <div className="lg:col-span-4">
            <h4 className="text-white text-sm font-bold tracking-[0.2em] uppercase mb-8">{t('head_office', 'HEAD OFFICE')}</h4>
            <div className="space-y-6 text-sm font-light leading-relaxed">
              <div>
                <p className="text-gray-200 font-medium text-base mb-1">Q Group of Companies</p>
                <p>CS-10, Sector M, Ashiyana<br/>Kanpur Road, Lucknow - 226012</p>
              </div>
              <div className="space-y-2">
                <p><span className="text-yellow-500 font-medium">Business:</span> crm@qgroup.co.in</p>
                <p><span className="text-yellow-500 font-medium">HR:</span> hr@qgroup.co.in</p>
                <p><span className="text-yellow-500 font-medium">Phone:</span> +91-9151777326</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4">
            <h4 className="text-white text-sm font-bold tracking-[0.2em] uppercase mb-8">{t('quick_enquiry', 'QUICK ENQUIRY')}</h4>
            <form className="space-y-6">
              <div className="border-b border-gray-700 pb-2">
                <input type="text" placeholder={t('form_name', 'Your Name')} className="w-full bg-transparent text-white focus:outline-none placeholder-gray-600 text-sm" />
              </div>
              <div className="border-b border-gray-700 pb-2">
                <input type="email" placeholder={t('form_email', 'Your Email')} className="w-full bg-transparent text-white focus:outline-none placeholder-gray-600 text-sm" />
              </div>
              <div className="border-b border-gray-700 pb-2">
                <input type="text" placeholder={t('form_message', 'Your Message')} className="w-full bg-transparent text-white focus:outline-none placeholder-gray-600 text-sm" />
              </div>
              <button type="button" className="text-xs font-bold tracking-widest uppercase text-black bg-yellow-500 px-8 py-3 rounded-sm hover:bg-white transition-colors duration-300 w-full md:w-auto mt-2">
                {t('submit', 'SUBMIT')}
              </button>
            </form>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-wider">
          <p>© 2026 Q Group. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}