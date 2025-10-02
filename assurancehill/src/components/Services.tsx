import { Shield, BookOpen, Award, Brain, CheckCircle } from 'lucide-react';

export default function Services() {
  const courses = [
    {
      icon: Shield,
      title: 'Security+ (SEC+)',
      description: 'CompTIA Security+ certification preparation covering essential cybersecurity principles and practices.',
      features: ['Network Security', 'Threat Management', 'Risk Mitigation', 'Cryptography'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: BookOpen,
      title: 'ITIL/ITSM',
      description: 'IT Service Management best practices and ITIL framework training for operational excellence.',
      features: ['Service Strategy', 'Service Design', 'Service Operation', 'Continual Improvement'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Award,
      title: 'CGRC/CAP',
      description: 'Certified in Governance, Risk and Compliance (CGRC) and Certified Authorization Professional (CAP) training.',
      features: ['Risk Management', 'Compliance Frameworks', 'Authorization Process', 'Security Controls'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: BookOpen,
      title: 'SCRUM',
      description: 'Agile project management and SCRUM methodology training for effective team collaboration.',
      features: ['Agile Principles', 'Sprint Planning', 'Team Collaboration', 'Product Development'],
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: Brain,
      title: 'AI-GRC Masterclass',
      description: 'Cutting-edge training bridging AI and Governance, Risk, and Compliance for the modern cybersecurity landscape.',
      features: ['AI Risk Assessment', 'AI Governance', 'Compliance Automation', 'Emerging Technologies'],
      color: 'from-violet-500 to-violet-600',
      badge: 'NEW'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Training Programs</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive cybersecurity and IT training courses designed to advance your career
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow overflow-hidden group">
              {course.badge && (
                <div className="bg-gradient-to-r from-violet-500 to-violet-600 text-white text-center py-2 font-semibold text-sm">
                  {course.badge}
                </div>
              )}
              <div className="p-8">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${course.color} mb-6 group-hover:scale-110 transition-transform`}>
                  <course.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{course.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{course.description}</p>
                <div className="space-y-3">
                  {course.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircle className="text-green-500 mr-2 flex-shrink-0 mt-0.5" size={18} />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium inline-flex items-center group">
            Enroll Now
            <Shield className="ml-2 group-hover:scale-110 transition-transform" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
