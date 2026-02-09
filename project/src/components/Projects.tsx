import { Database, Brain, Heart, Calendar } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Database Design & SQL Optimization',
      period: 'Sep 2025 - Dec 2025',
      icon: Database,
      color: 'from-blue-500 to-cyan-500',
      description: 'Comprehensive relational database design and optimization for MLB player analytics',
      highlights: [
        'Designed relational database for MLB players using SQL Server/Access',
        'Built E-R models, normalized to 3NF, and created 5 tables',
        'Developed 12+ advanced queries analyzing performance vs. contracts',
        'Created 8 forms and 5 reports for visualization of player/team stats',
        'Migrated Access DB to SQL Server, improving efficiency 30%',
      ],
      tags: ['SQL Server', 'Database Design', 'Data Modeling', 'Query Optimization'],
    },
    {
      title: 'Loan Default Prediction Model',
      period: 'Feb 2025 - May 2025',
      icon: Brain,
      color: 'from-cyan-500 to-blue-600',
      description: 'Machine learning model to predict loan defaults using Python and advanced analytics',
      highlights: [
        'Analyzed 45,000+ loan records and engineered key financial features',
        'Built Logistic Regression, Random Forest, and Neural Network models',
        'Achieved 92.55% prediction accuracy with Random Forest',
        'Identified critical predictors like previous defaults, interest rate, and DTI ratio',
        'Provided data-driven recommendations to reduce loan default risks',
      ],
      tags: ['Python', 'Machine Learning', 'Pandas', 'Random Forest', 'Neural Networks'],
    },
    {
      title: 'Healthcare Digital Strategy',
      period: 'Oct 2024 - Dec 2024',
      icon: Heart,
      color: 'from-blue-600 to-slate-600',
      description: 'Strategic digital transformation plan for Bowes Dental Care',
      highlights: [
        'Proposed AI chatbots, patient portal, and social media analytics to modernize engagement',
        'Identified workflow gaps like manual scheduling and paper records',
        'Designed HIPAA-compliant cloud infrastructure for digital tools',
        'Planned phased rollout with pilot chatbot, staff training, and campaigns',
      ],
      tags: ['Strategy', 'Healthcare IT', 'Cloud Infrastructure', 'Process Improvement'],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 hover:border-blue-300 hover:-translate-y-1"
              >
                <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
                <div className="p-8">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${project.color}`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                      <div className="flex items-center gap-2 text-slate-600 text-sm">
                        <Calendar size={14} />
                        <span>{project.period}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-700 mb-4">{project.description}</p>

                  <ul className="space-y-2 mb-6">
                    {project.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full border border-blue-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
