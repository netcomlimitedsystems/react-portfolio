import { Shield, Code, Lock, Users, BookOpen, Award } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-20">
          <div className="flex justify-center mb-6">
            <Shield className="h-20 w-20 text-cyan-400" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            NetCom School of Computing
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Master Cybersecurity & Software Development with Industry Experts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('courses')}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Explore Courses
            </button>
            <button
              onClick={() => onNavigate('blog')}
              className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Read Our Blog
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-slate-800 p-8 rounded-xl shadow-xl border border-slate-700 hover:border-cyan-500 transition-all">
            <div className="flex items-center space-x-4 mb-4">
              <Lock className="h-12 w-12 text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">Cybersecurity</h2>
            </div>
            <p className="text-gray-300 mb-4">
              Learn ethical hacking, penetration testing, network security, cryptography, and cloud security from industry professionals.
            </p>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center">
                <span className="h-2 w-2 bg-cyan-400 rounded-full mr-3"></span>
                Ethical Hacking & Penetration Testing
              </li>
              <li className="flex items-center">
                <span className="h-2 w-2 bg-cyan-400 rounded-full mr-3"></span>
                Network Security & Firewalls
              </li>
              <li className="flex items-center">
                <span className="h-2 w-2 bg-cyan-400 rounded-full mr-3"></span>
                Cryptography & Secure Communications
              </li>
              <li className="flex items-center">
                <span className="h-2 w-2 bg-cyan-400 rounded-full mr-3"></span>
                Cloud Security Architecture
              </li>
            </ul>
          </div>

          <div className="bg-slate-800 p-8 rounded-xl shadow-xl border border-slate-700 hover:border-green-500 transition-all">
            <div className="flex items-center space-x-4 mb-4">
              <Code className="h-12 w-12 text-green-400" />
              <h2 className="text-2xl font-bold text-white">Software Development</h2>
            </div>
            <p className="text-gray-300 mb-4">
              Build modern applications with cutting-edge technologies. Master full-stack development, APIs, and programming languages.
            </p>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center">
                <span className="h-2 w-2 bg-green-400 rounded-full mr-3"></span>
                Full Stack Web Development
              </li>
              <li className="flex items-center">
                <span className="h-2 w-2 bg-green-400 rounded-full mr-3"></span>
                Python Programming Masterclass
              </li>
              <li className="flex items-center">
                <span className="h-2 w-2 bg-green-400 rounded-full mr-3"></span>
                RESTful API Design & Development
              </li>
              <li className="flex items-center">
                <span className="h-2 w-2 bg-green-400 rounded-full mr-3"></span>
                Modern JavaScript & React
              </li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="text-center">
            <div className="bg-slate-800 p-6 rounded-full inline-block mb-4">
              <Users className="h-12 w-12 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Expert Instructors</h3>
            <p className="text-gray-400">
              Learn from industry professionals with years of real-world experience
            </p>
          </div>

          <div className="text-center">
            <div className="bg-slate-800 p-6 rounded-full inline-block mb-4">
              <BookOpen className="h-12 w-12 text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Hands-On Projects</h3>
            <p className="text-gray-400">
              Build real-world projects and gain practical skills you can use immediately
            </p>
          </div>

          <div className="text-center">
            <div className="bg-slate-800 p-6 rounded-full inline-block mb-4">
              <Award className="h-12 w-12 text-yellow-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Career Support</h3>
            <p className="text-gray-400">
              Get career guidance and certification to advance your professional journey
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-cyan-50 mb-8">
            Join thousands of students already learning with NetCom School
          </p>
          <button
            onClick={() => onNavigate('courses')}
            className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            Browse All Courses
          </button>
        </div>
      </div>
    </div>
  );
}
