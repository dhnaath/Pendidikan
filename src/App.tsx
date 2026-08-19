import React, { useState } from 'react';
import { GraduationCap, Award, Target, MapPin, ExternalLink, Calendar, ChevronRight, BookOpen, ArrowDown, ArrowRight, ChevronDown, ChevronUp, Globe, ShieldCheck, TrendingUp, AlertTriangle, FileCheck, Landmark, Calculator, ShieldAlert, ClipboardCheck, Umbrella, LineChart, Coins, BadgeDollarSign, BarChart4, PieChart, Activity, Truck, HeartPulse, Building2, PackageCheck, Briefcase, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DropdownCertification = ({ 
  title, 
  subtitle, 
  iconBgColor, 
  iconTextColor, 
  dotColor,
  delay,
  items,
  columns = "md:grid-cols-2",
  Icon = Target
}: { 
  title: string, 
  subtitle: string, 
  iconBgColor: string, 
  iconTextColor: string, 
  dotColor: string,
  delay: number,
  items: string[],
  columns?: string,
  Icon?: React.ElementType
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="p-5 rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 hover:bg-white transition-all group relative overflow-hidden sm:col-span-2"
    >
      <div className="relative z-10 flex flex-col gap-2">
        <div 
          className="flex items-start justify-between cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full ${iconBgColor} flex items-center justify-center ${iconTextColor} shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-md font-bold text-slate-900 leading-snug">{title}</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">{subtitle}</p>
            </div>
          </div>
          <div className={`p-2 rounded-full hover:bg-slate-100 transition-colors ${isOpen ? 'bg-slate-100' : ''}`}>
            {isOpen ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
          </div>
        </div>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className={`grid grid-cols-1 ${columns} gap-3 mt-4`}>
                {items.map((item, index) => (
                  <div key={index} className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full ${dotColor} mt-1.5 shrink-0`}></div>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};


const SHORT_COURSES = {
  "TICMIEDU": {
    subtitle: "TICMIEDU Online Courses",
    categories: [
      {
        title: "Analisis Teknikal & Trading",
        color: "blue",
        courses: [
          { id: "pw-tech-fibo", title: "Technical Analysis Fibonacci", price: 99000, url: "https://ticmiedu.co.id/course/PW/technical-analysis-fibonacci-20260409131826259" },
          { id: "pw-sec-candle", title: "The Secret of Candlestick", price: 120000, url: "https://ticmiedu.co.id/course/PW/the-secret-of-candlestick-strategi-kunci-20250424103313561" },
          { id: "pw-tech-101", title: "Technical Analysis 101", price: 350000, url: "https://ticmiedu.co.id/course/PW/technical-analysis-101-20250304144815604" },
          { id: "pw-comp-trade", title: "Complete Your Trading Skill Set", price: 350000, url: "https://ticmiedu.co.id/course/PW/complete-your-trading-skill-set-20250617093831074" },
          { id: "pw-set-plan", title: "How to Set Your Trading Plan", price: 99000, url: "https://ticmiedu.co.id/course/PW/how-to-set-your-trading-plan-20221104161130296" },
        ]
      },
      {
        title: "Perdagangan Futures",
        color: "blue",
        courses: [
          { id: "ppl-future-pm", title: "PPL WPPE: Produk Future di Pasar Modal", price: 300000, url: "https://ticmiedu.co.id/course/PPL-WPPE/ppl-wppe-kupas-tuntas-produk-future-di-pasar-modal-indonesia-20250710101443170" },
          { id: "pw-mek-future", title: "Mekanisme Perdagangan Futures", price: 120000, url: "https://ticmiedu.co.id/course/PW/mekanisme-perdagangan-futures-20221104155816729" },
          { id: "pw-prod-future", title: "Produk Futures di Pasar Modal", price: 120000, url: "https://ticmiedu.co.id/course/PW/produk-futures-di-pasar-modal-indonesia-20221104155533680" },
        ]
      },
      {
        title: "Investasi & Portofolio",
        color: "blue",
        courses: [
          { id: "risk-dari-nol", title: "Dari Nol Ke Ahli: Perencanaan Investasi", price: 180000, url: "https://ticmiedu.co.id/course/RISK%20MGT/dari-nol-ke-ahli-kursus-perencanaan-investasi-untuk-semua-kalangan-20250709101135211" },
          { id: "pwcf-man-porto", title: "Manajemen Portofolio Investasi", price: 149000, url: "https://ticmiedu.co.id/course/PWCF/manajemen-portofolio-investasi-20250304144753788" },
          { id: "fadv-prep-pens", title: "Mempersiapkan Pensiun", price: 120000, url: "https://ticmiedu.co.id/course/FADV/mempersiapkan-pensiun-20230818104128116" },
          { id: "pwcf-penil-efek", title: "Penilaian Efek Pendapatan Tetap", price: 99000, url: "https://ticmiedu.co.id/course/PWCF/penilaian-efek-pendapatan-tetap-20221106160404484" },
          { id: "pwcf-anal-ekon", title: "Analisis Ekonomi dan Penilaian Efek", price: 149400, url: "https://ticmiedu.co.id/course/PWCF/analisis-ekonomi-dan-penilaian-efek-untuk-investasi-20260113182637575" },
        ]
      },
      {
        title: "Keuangan Pribadi & Keluarga",
        color: "blue",
        courses: [
          { id: "fb-atur-kel", title: "Mengatur Keuangan Keluarga", price: 99000, url: "https://ticmiedu.co.id/course/FB/mengatur-keuangan-keluarga-20250828095722758" },
          { id: "fb-gaji-pertama", title: "Mengelola Gaji Pertama", price: 99000, url: "https://ticmiedu.co.id/course/FB/mengelola-gaji-pertama-kunci-keuangan-sehat-20250317132642907" },
          { id: "fb-bangun-ren", title: "Membangun Perencanaan Keuangan Pribadi", price: 350000, url: "https://ticmiedu.co.id/course/FB/membangun-perencanaan-keuangan-pribadi-20250506101925329" },
          { id: "pwcf-bangun-sehat", title: "Membangun Keuangan Yang Sehat", price: 250000, url: "https://ticmiedu.co.id/course/PWCF/membangun-keuangan-yang-sehat-20221106160726801" },
        ]
      },
      {
        title: "Keuangan & Analisis Fundamental",
        color: "blue",
        courses: [
          { id: "pw-rasio-sederhana", title: "Rasio Keuangan Sederhana", price: 120000, url: "https://ticmiedu.co.id/course/PW/rasio-keuangan-sederhana-20250317141049627" },
          { id: "fi-paham-laporan", title: "Memahami Laporan Keuangan", price: 99000, url: "https://ticmiedu.co.id/course/FI/memahami-laporan-keuangan-20250908151459655" },
          { id: "fb-mudah-laporan", title: "Cara Mudah Memahami Laporan Keuangan", price: 250000, url: "https://ticmiedu.co.id/course/FB/cara-mudah-memahami-laporan-keuangan-perusahaan-20250310142902764" },
        ]
      },
      {
        title: "Perpajakan (Tax Planning)",
        color: "blue",
        courses: [
          { id: "risk-kelola-pajak", title: "Mengelola Pajak Dengan Cerdas", price: 150000, url: "https://ticmiedu.co.id/course/RISK%20MGT/mengelola-pajak-dengan-cerdas-kursus-tax-planning-untuk-masa-depan-keuangan-yang-lebih-baik-20240702100121499" },
          { id: "perpajak-objek", title: "Objek Pajak Badan dan Pribadi", price: 99000, url: "https://ticmiedu.co.id/course/PERPAJAK/objek-pajak-badan-dan-orang-pribadi-20260513130858516" },
          { id: "perpajak-perorangan", title: "Pajak Perorangan", price: 200000, url: "https://ticmiedu.co.id/course/PERPAJAK/pajak-perorangan-20230808092414701" },
          { id: "perpajak-seluk", title: "Seluk Beluk Pajak Badan", price: 99000, url: "https://ticmiedu.co.id/course/PERPAJAK/seluk-beluk-pajak-badan-20250604172729767" },
        ]
      }
    ]
  },
  "BI INSPIRA INSTITUTE": {
    subtitle: "Webinar & Training",
    categories: [
      {
        title: "Perpajakan",
        color: "amber",
        courses: [
          { id: "bi-brevet", title: "Webinar Brevet Pajak A/B", price: 850000, url: "https://lp.biinspirainstitute.com/webinar/brevet-pajak-ab" },
        ]
      },
      {
        title: "Data & Excel",
        color: "amber",
        courses: [
          { id: "bi-excel", title: "Webinar Excel Live Zoom", price: 78000, url: "https://lp.biinspirainstitute.com/webinar/excel-live-zoom" },
        ]
      }
    ]
  },
  "IAI KNOWLEDGE": {
    subtitle: "Ikatan Akuntan Indonesia",
    categories: [
      {
        title: "Perpajakan",
        color: "indigo",
        courses: [
          { id: "iai-brevet-ab", title: "Pelatihan Pajak Terapan Brevet AB Terpadu", price: 3500000, url: "https://knowledge.iaiglobal.or.id/jadwal-kursus/brevet-ab?pyg=1" },
          { id: "iai-brevet-c", title: "Pelatihan Pajak Terapan Brevet C", price: 2900000, url: "https://knowledge.iaiglobal.or.id/jadwal-kursus/brevet-c" },
          { id: "iai-persiapan-uskp", title: "Kelas Persiapan USKP", price: 2100000, url: "https://knowledge.iaiglobal.or.id/jadwal-kursus/persiapan-uskp" },
        ]
      },
      {
        title: "Akuntansi",
        color: "indigo",
        courses: [
          { id: "iai-bfa", title: "Basic Financial Accounting", price: 3200000, url: "https://knowledge.iaiglobal.or.id/jadwal-kursus/basic-financial-accounting" }
        ]
      }
    ]
  },
  "MAPPI": {
    subtitle: "Masyarakat Profesi Penilai Indonesia",
    categories: [
      {
        title: "Keanggotaan",
        color: "cyan",
        courses: [
          { id: "mappi-anggota-a", title: "Pendaftaran Anggota (MAPPI-A)", price: 380000, url: "https://member.mappi.or.id/daftaranggota" }
        ]
      }
    ]
  },
  "UNIVERSITAS CIPUTRA": {
    subtitle: "Professional Development Program",
    categories: [
      {
        title: "Komunikasi Publik",
        color: "rose",
        courses: [
          { id: "uc-media-relations", title: "Media Relations & Public Communication", price: 150000, url: "https://pdp.uc.ac.id/product/media-relations-and-public-communication/" }
        ]
      },
      {
        title: "Manajemen & Bisnis",
        color: "rose",
        courses: [
          { id: "uc-management-short-course", title: "Management Short Course", price: 2000000, url: "https://pdp.uc.ac.id/management-short-course/" },
          { id: "uc-sertifikasi-internasional", title: "Sertifikasi Internasional", price: 12000000, url: "https://pdp.uc.ac.id/sertifikasi-internasional/" }
        ]
      }
    ]
  },
  "SIX SIGMA ONLINE": {
    subtitle: "Aveta Business Institute",
    categories: [
      {
        title: "Supply Chain",
        color: "emerald",
        courses: [
          { id: "sso-green-belt-scm", title: "Six Sigma Green Belt Certification in Supply Chain Management", price: 7920000, url: "https://www.sixsigmaonline.org/six-sigma-green-belt-certification-in-supply-chain-management/#Details" }
        ]
      }
    ]
  },
  "FINANCIAL PERSPECTIVES": {
    subtitle: "Financial Planning Education",
    categories: [
      {
        title: "Perencanaan Keuangan",
        color: "amber",
        courses: [
          { id: "fp-cfp", title: "CFP® Certification Education Programme", price: 31000000, url: "https://fp-edu.com/cfp/" }
        ]
      }
    ]
  },
  "TMC ACADEMY": {
    subtitle: "Higher Education in Singapore",
    categories: [
      {
        title: "Perencanaan Keuangan",
        color: "amber",
        courses: [
          { id: "tmc-cfp", title: "Certified Financial Planner (CFP™)", price: 32000000, url: "https://www.tmc.edu.sg/certified-financial-planner" }
        ]
      }
    ]
  },
  "FINERTY ACADEMY": {
    subtitle: "Financial Training Academy",
    categories: [
      {
        title: "Perencanaan Keuangan",
        color: "amber",
        courses: [
          { id: "finerty-cfp", title: "CFP® Programmes", price: 10500000, url: "https://www.finerty.com.sg/financial-planning-courses/cfp-programmes/" }
        ]
      }
    ]
  },
  "CYBERQUOTE": {
    subtitle: "Global Financial Training",
    categories: [
      {
        title: "Investasi & Saham",
        color: "sky",
        courses: [
          { id: "cq-mastering-stocks", title: "Mastering Super Stocks", price: 15300000, url: "https://cyberquote.com/sg/course/mastering-super-stocks/" },
          { id: "cq-fundamental-investing", title: "Fundamental of Investing", price: 4600000, url: "https://cyberquote.com/sg/course/fundamental-of-investing/" }
        ]
      }
    ]
  },
  "RISK WORKSHOP INTERNATIONAL": {
    subtitle: "Enterprise Risk Management Training",
    categories: [
      {
        title: "Manajemen Risiko",
        color: "indigo",
        courses: [
          { id: "rwi-cra", title: "Certified Risk Associate (CRA®)", price: 8500000, url: "https://rwi.co.id/certified-risk-associate/" },
          { id: "rwi-cmp", title: "Crisis Management Plan (CMP)", price: 5000000, url: "https://rwi.co.id/mengupas-implementasi-crisis-management-plan/" },
          { id: "rwi-bcp", title: "Business Continuity Plan (BCP)", price: 5000000, url: "https://rwi.co.id/business-continuity-plan-apa-dan-bagaimana-menyusunnya/" }
        ]
      }
    ]
  },
  "CAMBRIDGE INTERNATIONAL COLLEGE": {
    subtitle: "Professional British Distance-Learning",
    categories: [
      {
        title: "Manajemen & Bisnis",
        color: "rose",
        courses: [
          { id: "cic-modern-management", title: "Modern Management & Administration", price: 4000000, url: "https://www.cambridgecollege.co.uk/courses/management,-administration,-leadership/modern-management-administration/" }
        ]
      }
    ]
  }
};

export default function App() {
  const [selectedCourses, setSelectedCourses] = useState<Record<string, boolean>>({});

  const toggleCourse = (id: string) => {
    setSelectedCourses(prev => ({ ...prev, [id]: !prev[id] }));
  };
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans overflow-auto selection:bg-blue-200">
      {/* Header section */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 shrink-0 sticky top-0 z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 w-full"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">LR</div>
          <h1 className="font-bold text-slate-800 tracking-tight text-sm sm:text-base">LOGISTICS TRACKER</h1>
          <p className="text-slate-400 text-[10px] sm:text-xs font-medium ml-auto hidden sm:flex items-center gap-1 uppercase tracking-wider">
            <MapPin className="w-3 h-3" /> Logistics & Supply Chain Professional
          </p>
        </motion.div>
      </header>

      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-8">
        
        {/* Main Content Track */}
        <section className="flex-1 flex flex-col gap-8 min-h-0">
          
          {/* Education Timeline Section */}
          <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-3 mb-6"
            >
              <h2 className="text-lg font-bold text-slate-800">Academic & Career Timeline</h2>
            </motion.div>

            <div className="relative flex-1 ml-2 md:ml-0">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-100 hidden md:block"></div>
              <div className="space-y-8 relative">
                
                {/* Current/Past Education */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex gap-6 items-start"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-600 border-4 border-blue-100 shrink-0 z-10 hidden md:flex items-center justify-center text-white">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Completed
                    </span>
                    <h3 className="text-md font-bold text-slate-900 leading-tight mt-1">Sarjana Terapan (S.Tr) Logistik</h3>
                    <p className="text-sm text-slate-500">Universitas Logistik dan Bisnis Internasional (ULBI)</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-xl">
                      Lulus sebagai Sarjana Terapan di bidang Logistik. Mempelajari fundamental manajemen rantai pasok, operasional logistik, dan strategi bisnis internasional.
                    </p>
                  </div>
                </motion.div>

                {/* RPL UT */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                  className="flex gap-6 items-start opacity-80 hover:opacity-100 transition-opacity"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-200 border-4 border-white shrink-0 z-10 hidden md:flex items-center justify-center text-slate-500">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <BookOpen className="w-3 h-3" /> Concurrent Goal
                    </span>
                    <h3 className="text-md font-bold text-slate-900 leading-tight mt-1">S1 Manajemen (Jalur RPL)</h3>
                    <p className="text-sm text-slate-500">Universitas Terbuka (UT)</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-xl">
                      Program Rekognisi Pembelajaran Lampau (RPL) lintas jenjang untuk memperkuat landasan teoretis bisnis dan manajemen operasional.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://pustaka.ut.ac.id/lib/rbv/fe/manajemen-s1/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-blue-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> Ruang Baca Virtual UT (Manajemen)
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* The Intern Group */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.26 }}
                  className="flex gap-6 items-start opacity-80 hover:opacity-100 transition-opacity"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-200 border-4 border-white shrink-0 z-10 hidden md:flex items-center justify-center text-slate-500">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <Globe className="w-3 h-3" /> International Experience
                    </span>
                    <h3 className="text-md font-bold text-slate-900 leading-tight mt-1">International Internship Program</h3>
                    <p className="text-sm text-slate-500">The Intern Group</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-xl">
                      Program pengalaman kerja global untuk mengembangkan keterampilan profesional lintas budaya dan memperluas jaringan internasional.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://theinterngroup.com/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-blue-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Program Detail
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* Mini MBA */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.28 }}
                  className="flex gap-6 items-start opacity-80 hover:opacity-100 transition-opacity"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-200 border-4 border-white shrink-0 z-10 hidden md:flex items-center justify-center text-slate-500">
                    <Target className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <Target className="w-3 h-3" /> Next Milestone
                    </span>
                    <h3 className="text-md font-bold text-slate-900 leading-tight mt-1">Mini MBA in Supply Chain</h3>
                    <p className="text-sm text-slate-500">Operations Research Society of Indonesia (ORSI)</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-xl">
                      Program Mini MBA berskala internasional untuk meningkatkan pemahaman strategis dan taktis manajemen rantai pasok.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://www.orsi.web.id/Services/international-professional-certificafion-program/mmba-in-supply-chain-international-certification-program.html" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-blue-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Program Detail
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* Future Goal */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-6 items-start opacity-70 hover:opacity-100 transition-opacity"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-200 border-4 border-white shrink-0 z-10 hidden md:flex items-center justify-center text-slate-400">
                    <Target className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Target className="w-3 h-3" /> Next Milestone
                    </span>
                    <h3 className="text-md font-bold text-slate-900 leading-tight mt-1">MBA in Supply Chain Management</h3>
                    <p className="text-sm text-slate-500">Universiti Tun Razak (UNIRAZAK), Malaysia</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-xl">
                      Target pendidikan selanjutnya untuk memperdalam ilmu manajerial dan kepemimpinan strategis dalam skala global di bidang Supply Chain.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://www.unirazakpostgraduate.com/mbasupplychain" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-blue-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Program Detail
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* Future Goal 2 */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex gap-6 items-start opacity-70 hover:opacity-100 transition-opacity mt-8"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-200 border-4 border-white shrink-0 z-10 hidden md:flex items-center justify-center text-slate-400">
                    <Target className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Target className="w-3 h-3" /> Next Milestone
                    </span>
                    <h3 className="text-md font-bold text-slate-900 leading-tight mt-1">MSc in Financial Engineering</h3>
                    <p className="text-sm text-slate-500">WorldQuant University (WQU)</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-xl">
                      Target pendidikan selanjutnya untuk menguasai teknik kuantitatif dan analisis finansial tingkat lanjut.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://www.wqu.edu/mscfe" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-blue-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Program Detail
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Certifications Section */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-3 mb-6"
            >
              <h2 className="text-lg font-bold text-slate-800">Professional Certifications</h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="p-5 rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 hover:bg-white transition-all group relative overflow-hidden sm:col-span-2"
              >
                
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                  {/* White Belt (Faded) */}
                  <div className="flex-1 opacity-50 hover:opacity-100 transition-opacity">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                        <Award className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded">
                        Achieved
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-600">Certified Six Sigma White Belt (CSSWB)</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">The Council for Six Sigma Certification (CSSC)</p>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Pemahaman dasar mengenai metodologi Six Sigma, peningkatan proses (process improvement), dan pengurangan variasi produksi dalam rantai pasok.
                    </p>
                  </div>
                  
                  {/* Progression Connector */}
                  <div className="hidden md:flex flex-row items-center px-2 opacity-70">
                    <div className="w-8 h-px bg-gradient-to-r from-slate-300 to-green-400"></div>
                    <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center -mx-1 z-10 border border-green-100 shrink-0">
                      <ArrowRight className="w-3 h-3 text-green-500" />
                    </div>
                    <div className="w-8 h-px bg-green-400"></div>
                  </div>
                  
                  {/* Mobile Connector */}
                  <div className="flex md:hidden flex-col items-center py-2 opacity-70">
                    <div className="w-px h-6 bg-gradient-to-b from-slate-300 to-green-400"></div>
                    <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center -my-1 z-10 border border-green-100">
                      <ArrowDown className="w-3 h-3 text-green-500" />
                    </div>
                    <div className="w-px h-6 bg-green-400"></div>
                  </div>

                  {/* Green Belt (Target Upgrade) */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                        <Activity className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-green-700 uppercase tracking-widest bg-green-100 border border-green-200 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-green-800">Certified Six Sigma Green Belt (CSSGB)</h3>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">The Council for Six Sigma Certification (CSSC)</p>
                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      Target sertifikasi selanjutnya untuk mengelola proyek Six Sigma berskala penuh dan memimpin inisiatif peningkatan proses tingkat lanjut.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://www.sixsigmacouncil.org/six-sigma-green-belt-certification/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-green-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Certification
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Added Certifications */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="p-5 rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 hover:bg-white transition-all group relative overflow-hidden sm:col-span-2"
              >
                
                <div className="relative z-10 flex flex-col md:flex-row gap-8">
                  {/* LSPP 75491 */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500 shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900 leading-snug">Skema Sertifikasi KKNI Jenjang Kualifikasi 6 Bidang Anti Pencucian Uang Dan Pencegahan Pendanaan Terorisme (APU PPT)</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Lembaga Sertifikasi Profesi Perbankan (LSPP)</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi kompetensi di bidang perbankan untuk memastikan keahlian profesional yang bertaraf internasional.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://sertifikasi.lspp.or.id/skema-sertifikasi/75491" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-emerald-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Program Detail
                      </a>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="hidden md:block w-px bg-slate-200"></div>
                  <div className="block md:hidden h-px w-full bg-slate-200"></div>

                  {/* LSPP 61929 */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500 shrink-0">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900 leading-snug">Skema Sertifikasi Wealth Management Level III Khusus - Kualifikasi VI KKNI</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Lembaga Sertifikasi Profesi Perbankan (LSPP)</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi kompetensi di bidang perbankan untuk memastikan keahlian profesional yang bertaraf internasional.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://sertifikasi.lspp.or.id/skema-sertifikasi/61929" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-emerald-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Program Detail
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="p-5 rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 hover:bg-white transition-all group relative overflow-hidden sm:col-span-2"
              >
                
                <div className="relative z-10 flex flex-col md:flex-row gap-8">
                  {/* LSP PKAI */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-500 shrink-0">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900">Sertifikasi Penilai Kerugian Asuransi</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">LSP PKAI</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi kompetensi untuk jenjang kualifikasi bidang perasuransian (Penilai Kerugian Asuransi).
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://lsppkai.id/skema-kompetensi.html" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-indigo-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Program Detail
                      </a>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="hidden md:block w-px bg-slate-200"></div>
                  <div className="block md:hidden h-px w-full bg-slate-200"></div>

                  {/* LSP AAMAI */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-500 shrink-0">
                        <FileCheck className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900">Sertifikasi Profesi Asuransi</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">LSP AAMAI</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi profesi bidang perasuransian yang diakui secara nasional.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://lspaamai.co.id/index.php/skema-sertifikasi/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-indigo-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Program Detail
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="p-5 rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 hover:bg-white transition-all group relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 shrink-0">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">
                      Target Upgrade
                    </span>
                  </div>
                  <h3 className="text-md font-bold text-slate-900">Sertifikasi Penilai (MAPPI Cert)</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Masyarakat Profesi Penilai Indonesia</p>
                  <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                    Sertifikasi profesi untuk menjadi penilai publik atau penilai aset profesional di Indonesia.
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 }}
                className="p-5 rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 hover:bg-white transition-all group relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-500 shrink-0">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-2 py-1 rounded">
                      Target Upgrade
                    </span>
                  </div>
                  <h3 className="text-md font-bold text-slate-900">Ujian Sertifikasi Konsultan Pajak (USKP BKP)</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">KP3SKP</p>
                  <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                    Ujian Sertifikasi Konsultan Pajak untuk mendapatkan izin praktik sebagai Konsultan Pajak secara profesional.
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="p-5 rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 hover:bg-white transition-all group relative overflow-hidden sm:col-span-2"
              >
                <div className="relative z-10 flex flex-col md:flex-row gap-8">
                  {/* Sertifikasi Risiko */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 shrink-0">
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-rose-600 uppercase tracking-widest bg-rose-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900 leading-snug">Sertifikasi Manajemen Risiko</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Sertifikasi Profesi</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi kompetensi di bidang manajemen risiko untuk memvalidasi keahlian profesional dalam mengelola dan memitigasi risiko perusahaan.
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="hidden md:block w-px bg-slate-200"></div>
                  <div className="block md:hidden h-px w-full bg-slate-200"></div>

                  {/* Auditor */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 shrink-0">
                        <ClipboardCheck className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-rose-600 uppercase tracking-widest bg-rose-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900 leading-snug">Sertifikasi Auditor Profesional</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Sertifikasi Profesi</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi kompetensi untuk auditor profesional dalam memastikan kepatuhan, transparansi, dan tata kelola yang baik.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="p-5 rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 hover:bg-white transition-all group relative overflow-hidden sm:col-span-2"
              >
                <div className="relative z-10 flex flex-col md:flex-row gap-8">
                  {/* Pialang Asuransi */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-500 shrink-0">
                        <Umbrella className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-cyan-600 uppercase tracking-widest bg-cyan-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900 leading-snug">Sertifikasi Pialang Asuransi</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">APPARINDO</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi kompetensi di bidang pialang asuransi untuk memastikan standar kualifikasi profesional dalam memberikan jasa keperantaraan asuransi.
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="hidden md:block w-px bg-slate-200"></div>
                  <div className="block md:hidden h-px w-full bg-slate-200"></div>

                  {/* Pialang Berjangka */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-500 shrink-0">
                        <LineChart className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-cyan-600 uppercase tracking-widest bg-cyan-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900 leading-snug">Sertifikasi Wakil Pialang Berjangka</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">BAPPEBTI</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi resmi untuk menjadi Wakil Pialang Berjangka (WPB) yang berwenang melakukan transaksi kontrak berjangka di bursa.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 }}
                className="p-5 rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 hover:bg-white transition-all group relative overflow-hidden sm:col-span-2"
              >
                <div className="relative z-10 flex flex-col md:flex-row gap-8">
                  {/* CWM */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-fuchsia-100 flex items-center justify-center text-fuchsia-500 shrink-0">
                        <Coins className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-fuchsia-600 uppercase tracking-widest bg-fuchsia-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900 leading-snug">Chartered Wealth Manager (CWM)</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">CWMA</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi tertinggi di bidang wealth management, mempersiapkan profesional untuk memberikan advisory kekayaan komprehensif berstandar global.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://cwmai.org/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-fuchsia-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Program Detail
                      </a>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="hidden md:block w-px bg-slate-200"></div>
                  <div className="block md:hidden h-px w-full bg-slate-200"></div>

                  {/* QWP */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-fuchsia-100 flex items-center justify-center text-fuchsia-500 shrink-0">
                        <BadgeDollarSign className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-fuchsia-600 uppercase tracking-widest bg-fuchsia-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900 leading-snug">Qualified Wealth Planner (QWP)</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">QWP Academy</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi perencanaan keuangan untuk memberikan advisory finansial dasar hingga menengah secara praktis dan aplikatif.
                    </p>
                    <div className="mt-4">
                      <a 
                        href="https://qwpacademy.com/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-fuchsia-600 uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Program Detail
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.65 }}
                className="p-5 rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 hover:bg-white transition-all group relative overflow-hidden sm:col-span-2"
              >
                <div className="relative z-10 flex flex-col md:flex-row gap-8">
                  {/* WMI */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500 shrink-0">
                        <BarChart4 className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900 leading-snug">Wakil Manajer Investasi (WMI)</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">TICMI</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi profesi pasar modal untuk pengelola dana atau portofolio efek pada perusahaan manajer investasi.
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="hidden md:block w-px bg-slate-200"></div>
                  <div className="block md:hidden h-px w-full bg-slate-200"></div>

                  {/* WPPE */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500 shrink-0">
                        <PieChart className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded">
                        Target Upgrade
                      </span>
                    </div>
                    <h3 className="text-md font-bold text-slate-900 leading-snug">Wakil Perantara Pedagang Efek (WPPE)</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">TICMI</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed flex-grow">
                      Sertifikasi profesi pasar modal untuk melakukan kegiatan sebagai perantara pedagang efek.
                    </p>
                  </div>
                </div>
              </motion.div>

              <DropdownCertification 
                title="PPM Program Pelatihan Sertifikasi"
                subtitle="Supply Chain & Logistics"
                iconBgColor="bg-orange-100"
                iconTextColor="text-orange-500"
                dotColor="bg-orange-400"
                delay={1.7}
                Icon={Truck}
                items={[
                  "Certified Supply Chain Manager (CSCM)",
                  "Certified Warehouse Manager (CWM)",
                  "Certified Logistic Manager (CLM)",
                  "Certified Logistic Supervisor (CLS)"
                ]}
              />

              <DropdownCertification 
                title="LPMA-STMA Trisakti"
                subtitle="Qualified Risk Management"
                iconBgColor="bg-pink-100"
                iconTextColor="text-pink-500"
                dotColor="bg-pink-400"
                delay={1.8}
                Icon={HeartPulse}
                items={[
                  "QRMO (Qualified Risk Management Officer)",
                  "QRMA (Qualified Risk Management Analyst)",
                  "QRMP (Qualified Risk Management Professional)",
                  "QCRO (Qualified Chief Risk Officer)",
                  "RGP (Qualified Risk Governance Professional)"
                ]}
              />

              <DropdownCertification 
                title="LSPMR (Lembaga Sertifikasi Profesi Manajemen Risiko)"
                subtitle="Sertifikasi BNSP / GIRMA"
                iconBgColor="bg-violet-100"
                iconTextColor="text-violet-500"
                dotColor="bg-violet-400"
                delay={1.9}
                Icon={Building2}
                items={[
                  "ANAMROP (BNSP) atau CROP (GIRMA)",
                  "AMROP (BNSP) atau CRPP (GIRMA)",
                  "ANAMROT (BNSP) atau CRMO (GIRMA)",
                  "AMROT (BNSP) atau CRMP (GIRMA)",
                  "ATKRT (BNSP) ATAU CRGP (GIRMA)",
                  "AMKU (BNSP) ATAU BCMCP (GIRMA)",
                  "Ahli Manajemen Risiko Asuransi Terintegrasi (AMRAT)"
                ]}
              />

              <DropdownCertification 
                title="SCI (Supply Chain Indonesia)"
                subtitle="Pelatihan Sertifikasi & Eksekutif"
                iconBgColor="bg-blue-100"
                iconTextColor="text-blue-500"
                dotColor="bg-blue-400"
                delay={2.0}
                Icon={PackageCheck}
                items={[
                  "Basic Logistics",
                  "Supply Chain Management",
                  "Warehouse Management",
                  "Transportation Management",
                  "Cold Chain Logistics",
                  "Inventory Management",
                  "Procurement Management",
                  "Demand Forecast & Sales Operations Planning",
                  "Dangerous Goods for Multimode Transport",
                  "Ekspor Impor"
                ]}
              />

              <DropdownCertification 
                title="Skema Sertifikasi KAN"
                subtitle="Komite Akreditasi Nasional"
                iconBgColor="bg-teal-100"
                iconTextColor="text-teal-500"
                dotColor="bg-teal-400"
                delay={2.1}
                columns="md:grid-cols-2 lg:grid-cols-3"
                Icon={Briefcase}
                items={[
                  "Ahli Life Cycle Industry",
                  "Ahli Muda K3",
                  "Ahli Sistem Manufaktur",
                  "Analis Life Cycle Industry",
                  "Analis Manajemen Mutu",
                  "Analis Ops. Excellence",
                  "Analis PPIC",
                  "Analis Rantai Pasok",
                  "Analis Service Excellence",
                  "Analis Sistem Manufaktur",
                  "Analis Transportasi Logistik",
                  "Associate Project Manager",
                  "Ergonomy Analyst",
                  "Ergonomy Operator",
                  "Ergonomy Specialist",
                  "ERM Analyst",
                  "ERM Manager",
                  "Human Capital Manager",
                  "Human Capital Supervisor",
                  "Manajer K3",
                  "Manajer Proyek",
                  "Manajer Mutu",
                  "Manajer Aset",
                  "Manajer Energi",
                  "Manajer ERP",
                  "Manajer Industrial Engineering",
                  "Manajer Operational Excellence",
                  "Manajer PPIC",
                  "Manajer Produksi",
                  "Manajer Rantai Pasok",
                  "Manajer Service Excellence",
                  "Manajer Transportasi Logistik",
                  "Operator K3",
                  "Supervisor Industrial Engineering",
                  "Supervisor Produksi",
                  "Supervisor Sistem Manufaktur",
                  "Teknisi ERP",
                  "Teknisi Life Cycle Industry",
                  "Green Belt Lean Six Sigma",
                  "Yellow Belt Lean Six Sigma"
                ]}
              />

            </div>
          </div>

        </section>

        {/* Sidebar / Goals Resources */}
        <aside className="w-full md:w-72 space-y-6 shrink-0 flex flex-col">
          
          {/* Pelatihan & Workshop */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex-1 flex flex-col">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase mb-6 tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Pelatihan & Workshop
            </h3>
            
                        <div className="space-y-8 flex-1">
              {Object.entries(SHORT_COURSES).map(([providerName, providerData]) => (
                <div key={providerName}>
                  <div className="mb-4">
                    <h4 className="text-sm font-bold text-slate-800">{providerName}</h4>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">{providerData.subtitle}</p>
                  </div>
                  <div className="space-y-4 pr-3">
                    {providerData.categories.map((category) => (
                      <div key={category.title}>
                        <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3 border-b border-slate-100 pb-1.5">{category.title}</h5>
                        <div className="space-y-2">
                          {category.courses.map((course) => (
                            <div key={course.id} className="flex items-start gap-2 group cursor-pointer" onClick={() => toggleCourse(course.id)}>
                              <button 
                                className={`mt-0.5 shrink-0 w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                  selectedCourses[course.id] 
                                    ? (category.color === 'blue' ? 'bg-blue-500 border-blue-500 text-white' : category.color === 'indigo' ? 'bg-indigo-500 border-indigo-500 text-white' : 'bg-amber-500 border-amber-500 text-white') 
                                    : 'border-slate-300 text-transparent hover:border-slate-400'
                                }`}
                              >
                                <Check className="w-3 h-3" />
                              </button>
                              <div className={`flex-1 relative pl-3 border-l-2 ${
                                category.color === 'blue' ? 'border-blue-200 group-hover:border-blue-500' : category.color === 'indigo' ? 'border-indigo-200 group-hover:border-indigo-500' : 'border-amber-200 group-hover:border-amber-500'
                              } transition-colors`}>
                                <div className="flex justify-between items-start">
                                  <a href={course.url} target="_blank" rel="noopener noreferrer" className="block" onClick={(e) => e.stopPropagation()}>
                                    <h4 className={`text-[11px] font-bold text-slate-700 ${
                                      category.color === 'blue' ? 'hover:text-blue-600' : category.color === 'indigo' ? 'hover:text-indigo-600' : 'hover:text-amber-600'
                                    }`}>{course.title}</h4>
                                  </a>
                                </div>
                                <p className="text-[10px] text-green-600 font-mono mt-0.5">
                                  Rp {course.price.toLocaleString('id-ID')}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 mt-4 border-t border-slate-100 flex justify-between items-center bg-slate-50 p-3 rounded-lg border">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Investment</span>
              <span className="text-sm font-bold text-green-600 font-mono">
                Rp {Object.entries(selectedCourses)
                  .filter(([_, isSelected]) => isSelected)
                  .reduce((total, [id]) => {
                    // Find course
                    for (const provider of Object.values(SHORT_COURSES)) {
                      for (const category of provider.categories) {
                        const course = category.courses.find(c => c.id === id);
                        if (course) return total + course.price;
                      }
                    }
                    return total;
                  }, 0)
                  .toLocaleString('id-ID')
                }
              </span>
            </div>
          </div>

        </aside>

      </main>

      <footer className="h-12 bg-white border-t border-slate-200 flex items-center justify-between px-4 sm:px-8 text-[10px] text-slate-400 font-medium shrink-0 mt-auto">
        <p>© 2024 Study Record Tracker</p>
        <div className="flex gap-4 uppercase">
          <span>Version 1.0.0</span>
          <span className="text-blue-500 hidden sm:inline">Verified Credentials</span>
        </div>
      </footer>
    </div>
  );
}
