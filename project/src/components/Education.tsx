import { GraduationCap, Calendar, MapPin } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'Master of Science, Management Information Systems',
      school: 'Northern Illinois University',
      location: 'DeKalb, IL',
      period: 'Aug 2024 - May 2026',
      color: 'from-blue-500 to-cyan-500',
      status: 'In Progress',
    },
    {
      degree: 'Bachelor of Business Administration (BBA)',
      school: 'TJPS College (Acharya Nagarjuna University)',
      location: 'Guntur, India',
      period: 'Feb 2020 - July 2023',
      color: 'from-cyan-500 to-blue-600',
      status: 'Completed',
    },
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Education</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-blue-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className={`p-4 rounded-xl bg-gradient-to-br ${edu.color}`}>
                  <GraduationCap className="text-white" size={32} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        edu.status === 'In Progress'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>
                  <p className="text-lg text-blue-600 font-semibold mb-4">{edu.school}</p>
                  <div className="space-y-2 text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{edu.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
