import { Code, Database, BarChart, Cloud, Terminal, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming & Data Engineering',
      icon: Code,
      color: 'from-blue-500 to-blue-600',
      skills: ['Python', 'SQL', 'ETL Pipelines', 'Data Modeling', 'Data Cleaning', 'Automation', 'Git'],
    },
    {
      title: 'Data Science & Analysis',
      icon: BarChart,
      color: 'from-cyan-500 to-cyan-600',
      skills: ['Pandas', 'NumPy', 'Data Visualization', 'Statistical Analysis', 'Regression', 'Hypothesis Testing', 'Time Series'],
    },
    {
      title: 'Cloud & Big Data',
      icon: Cloud,
      color: 'from-blue-600 to-cyan-600',
      skills: ['AWS (S3, EC2, Lambda)', 'BigQuery SQL', 'Distributed Data Concepts', 'S3/Spark/Trino'],
    },
    {
      title: 'Business Intelligence',
      icon: Terminal,
      color: 'from-slate-500 to-slate-600',
      skills: ['Power BI', 'Tableau', 'KPI Design', 'Dashboard Development', 'Reporting Optimization'],
    },
    {
      title: 'Databases',
      icon: Database,
      color: 'from-cyan-600 to-blue-700',
      skills: ['SQL Server', 'Access', 'Relational Databases', 'Query Optimization'],
    },
    {
      title: 'Tools & Workflow',
      icon: Wrench,
      color: 'from-blue-700 to-slate-600',
      skills: ['JIRA', 'GitHub', 'Jupyter Notebook', 'Excel (Advanced)', 'UAT Testing'],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color}`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 border border-blue-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-600 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900">Certifications</h3>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <p className="text-slate-900 font-medium mb-2">CompTIA Security+</p>
            <p className="text-slate-600 text-sm">
              Cybersecurity Fundamentals | Risk Management | Network Security
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
