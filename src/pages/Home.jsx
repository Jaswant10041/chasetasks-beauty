import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HiOutlineClipboardCheck,
  HiOutlineUserGroup,
  HiOutlineCurrencyDollar,
  HiOutlineShieldCheck,
  HiArrowRight,
} from 'react-icons/hi';

/**
 * Home Page (Landing Page)
 * Public page shown to non-authenticated users
 */
function Home() {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: HiOutlineClipboardCheck,
      title: 'Post Tasks',
      description: 'Need help? Post a task with details and reward amount. Get it done by your community.',
    },
    {
      icon: HiOutlineUserGroup,
      title: 'Accept Tasks',
      description: 'Browse available tasks in your area. Accept ones that match your skills and schedule.',
    },
    {
      icon: HiOutlineCurrencyDollar,
      title: 'Earn Rewards',
      description: 'Complete tasks and earn rewards. Payments are arranged directly between users.',
    },
    {
      icon: HiOutlineShieldCheck,
      title: 'Safe & Simple',
      description: 'Transparent task flow with status tracking. Know exactly where your task stands.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-bold text-gray-900">TaskFlow</span>
            </div>
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn-primary">
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-gray-900 font-medium"
                  >
                    Login
                  </Link>
                  <Link to="/register" className="btn-primary">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Get Things Done with
            <span className="text-primary-600"> TaskFlow</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Connect with people in your community. Post tasks you need help with 
            or accept tasks to earn rewards. Simple, transparent, and community-driven.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="btn-primary px-8 py-3 text-lg">
              Start Posting Tasks
              <HiArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link to="/login" className="btn-secondary px-8 py-3 text-lg">
              Browse Available Tasks
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How TaskFlow Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A simple, transparent way to get help or earn by helping others
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Task Flow Process
            </h2>
          </div>

          <div className="grid md:grid-cols-5 gap-4 items-center">
            {[
              { step: 1, title: 'Create Task', desc: 'Post your task with details' },
              { step: 2, title: 'Someone Accepts', desc: 'A helper accepts your task' },
              { step: 3, title: 'Work Gets Done', desc: 'Helper completes the task' },
              { step: 4, title: 'You Confirm', desc: 'Verify the work is done' },
              { step: 5, title: 'Pay Offline', desc: 'Arrange payment directly' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  {item.step}
                </div>
                <h4 className="font-semibold text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join TaskFlow today and start connecting with your community.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
          >
            Create Your Account
            <HiArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-bold text-white">TaskFlow</span>
            </div>
            <p className="text-sm">
              © 2026 TaskFlow. All payments handled offline.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
