import { Award, Users, BookOpen, TrendingUp } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About AssuranceHill</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A decade of excellence in cybersecurity training and professional development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              For over 10 years, AssuranceHill Consulting has been at the forefront of cybersecurity education and training. Based in Maryland, USA, we've established ourselves as a premier training organization dedicated to developing the next generation of IT and cyber professionals.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Our mission is to bridge the skills gap in the cybersecurity industry by providing comprehensive, hands-on training that prepares professionals for real-world challenges.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With over 300 students trained and more than 1,000 professionals mentored, we continue to expand our offerings to meet the evolving needs of the industry, including our new AI-GRC Masterclass.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
              <Award className="text-blue-600 mb-4" size={40} />
              <div className="text-3xl font-bold text-gray-900 mb-2">10+</div>
              <div className="text-gray-700 font-medium">Years Experience</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
              <Users className="text-green-600 mb-4" size={40} />
              <div className="text-3xl font-bold text-gray-900 mb-2">300+</div>
              <div className="text-gray-700 font-medium">Students Trained</div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
              <BookOpen className="text-orange-600 mb-4" size={40} />
              <div className="text-3xl font-bold text-gray-900 mb-2">1000+</div>
              <div className="text-gray-700 font-medium">Professionals Mentored</div>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-xl">
              <TrendingUp className="text-cyan-600 mb-4" size={40} />
              <div className="text-3xl font-bold text-gray-900 mb-2">New</div>
              <div className="text-gray-700 font-medium">AI-GRC Masterclass</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-6">Our Commitment</h3>
            <p className="text-xl text-blue-100 leading-relaxed">
              We are committed to providing world-class cybersecurity training that equips professionals with the skills, knowledge, and confidence to excel in their careers and protect organizations from evolving cyber threats.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
