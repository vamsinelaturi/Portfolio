import { Target, Zap, TrendingUp } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              Business Analyst & Data Analytics enthusiast with strengths in SQL, Python, data modeling, and process analysis.
              Skilled at turning loosely defined business needs into structured requirements and analytical solutions.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Experienced in building dashboards, improving workflows, and synthesizing large datasets into insights that guide
              engineering and business decisions. Passionate about problem-solving, operational efficiency, and supporting
              organizations through data-driven strategy.
            </p>
            <div className="pt-4">
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Current Focus</h3>
              <p className="text-slate-700">
                Pursuing Master of Science in Management Information Systems at Northern Illinois University,
                while gaining hands-on experience in data analytics, business intelligence, and process optimization.
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border border-blue-100 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <Target className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Problem Solver</h3>
                  <p className="text-slate-700">
                    Expert at analyzing complex business challenges and delivering data-driven solutions
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-slate-50 p-6 rounded-xl border border-cyan-100 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-600 rounded-lg">
                  <Zap className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Process Optimizer</h3>
                  <p className="text-slate-700">
                    Proven track record of improving operational efficiency and automating workflows
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-blue-50 p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-700 rounded-lg">
                  <TrendingUp className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Growth Mindset</h3>
                  <p className="text-slate-700">
                    Continuously learning new technologies and methodologies to stay ahead in the field
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
