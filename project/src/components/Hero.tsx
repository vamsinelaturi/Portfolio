import { Mail, Phone, Linkedin, MapPin, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-slate-100 opacity-70"></div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-slate-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6 animate-fade-in">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Vamsi Nelaturi
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-slate-700 max-w-3xl mx-auto font-medium">
            Business Analyst & Data Analytics Enthusiast
          </p>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            I’m an aspiring analyst driven by curiosity and a passion for transforming complex data into meaningful, decision-ready insights.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="mailto:vamsinelaturi3@gmail.com"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <Mail size={20} />
              Contact Me
            </a>
            <a
              href="https://www.linkedin.com/in/vamsinelaturi3"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 border-2 border-slate-300 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300 hover:scale-105"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-slate-600">
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Chicago, IL</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>+1 (815) 909-1865</span>
            </div>
          </div>
        </div>

        <button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <ChevronDown size={32} className="text-slate-600" />
        </button>
      </div>
    </section>
  );
}
