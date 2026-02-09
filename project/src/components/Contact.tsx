import { Mail, Phone, Linkedin, MapPin, Github } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'vamsinelaturi3@gmail.com',
      link: 'mailto:vamsinelaturi3@gmail.com',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (815) 909-1865',
      link: 'tel:+18159091865',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/vamsinelaturi3',
      link: 'https://www.linkedin.com/in/vamsinelaturi3',
      color: 'from-blue-600 to-slate-600',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Chicago, IL',
      link: null,
      color: 'from-slate-500 to-blue-500',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-lg text-slate-700 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, projects, or just connecting.
            Feel free to reach out through any of the channels below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200 h-full">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${item.color} w-fit mb-4`}>
                  <Icon className="text-white" size={24} />
                </div>
                <p className="text-sm text-slate-600 mb-1">{item.label}</p>
                <p className="text-slate-900 font-medium break-words">{item.value}</p>
              </div>
            );

            return item.link ? (
              <a
                key={index}
                href={item.link}
                target={item.link.startsWith('http') ? '_blank' : undefined}
                rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="block"
              >
                {content}
              </a>
            ) : (
              <div key={index}>{content}</div>
            );
          })}
        </div>

        <div className="bg-white rounded-xl p-8 shadow-md border border-slate-200">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Let's Work Together</h3>
            <p className="text-slate-700 mb-6 max-w-2xl mx-auto">
              Whether you're looking for a Business Analyst, Data Analytics professional, or just want to chat
              about data-driven solutions, I'd love to hear from you.
            </p>
            <a
              href="mailto:vamsinelaturi3@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 font-medium"
            >
              <Mail size={20} />
              Send me an email
            </a>
          </div>
        </div>

        <div className="mt-12 text-center text-slate-600">
          <p>© 2026 Vamsi Nelaturi. Built with React & Tailwind CSS.</p>
        </div>
      </div>
    </section>
  );
}
