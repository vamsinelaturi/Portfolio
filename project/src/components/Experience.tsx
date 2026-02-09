import { Calendar, MapPin, Briefcase } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Intern',
      company: 'NIU Adventures',
      location: 'Northern Illinois University',
      period: 'June 2025 - Aug 2025',
      achievements: [
        'Managed and analyzed datasets for 500+ participants to optimize event planning and resource allocation',
        'Created Power BI dashboards integrating SQL and Excel data for management reporting',
        'Improved data accuracy 27.2% through query refinement and process automation',
        'Presented findings to directors to guide budgeting and strategic decisions',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      role: 'Digital Marketing Intern',
      company: 'Red Carpet',
      location: 'India',
      period: 'March 2023 - July 2023',
      achievements: [
        'Utilized data-driven insights to boost brand engagement by 22.1% and campaign efficiency by 16.3%',
        'Built Excel dashboards and automated multi-channel reporting processes',
        'Conducted A/B testing to optimize digital marketing strategies and reduce execution time 10.3%',
        'Managed social media content calendars and analytics to boost audience reach and content performance',
        'Collaborated with cross-functional teams to streamline workflows, improving overall campaign ROI',
      ],
      color: 'from-cyan-500 to-blue-600',
    },
    {
      role: 'IoT & Data Analytics Intern',
      company: 'Elite Technology',
      location: 'India',
      period: 'Dec 2021 - April 2022',
      achievements: [
        'Processed 5000+ IoT sensor records and developed predictive models using Python',
        'Automated Access-based reporting systems, reducing manual data analysis time by 27.2%',
        'Delivered internal workshops on data visualization tools (Tableau, Power BI)',
        'Designed real-time alert system to monitor sensor data anomalies, improving response time by 23.1%',
        'Integrated predictive insights into dashboards to support data-driven decisions',
      ],
      color: 'from-blue-600 to-slate-600',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-blue-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${exp.color}`}>
                      <Briefcase className="text-white" size={20} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">{exp.role}</h3>
                  </div>
                  <p className="text-xl text-blue-600 font-semibold mb-2">{exp.company}</p>
                  <div className="flex flex-wrap gap-4 text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
              </div>
              <ul className="space-y-3">
                {exp.achievements.map((achievement, achIndex) => (
                  <li key={achIndex} className="flex items-start gap-3 text-slate-700">
                    <span className="text-blue-600 mt-1">▹</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 border border-blue-100">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Volunteer Work
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="font-semibold text-slate-900 mb-1">Sports Chair</p>
              <p className="text-sm text-slate-600">Indian Student Association (ISA), NIU</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="font-semibold text-slate-900 mb-1">E-Board Member</p>
              <p className="text-sm text-slate-600">Asian American Association (AAA), NIU</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="font-semibold text-slate-900 mb-1">Volunteer</p>
              <p className="text-sm text-slate-600">Indian Red Cross, TJPS College</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
