import { Link } from 'react-router-dom';
import { CheckCircle, Users, BarChart3, HelpCircle, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Users,
      title: 'Candidate Profiles',
      description: 'Comprehensive information about all candidates running for office.',
    },
    {
      icon: BarChart3,
      title: 'Live Polls',
      description: 'Real-time polling data and voting statistics from across the nation.',
    },
    {
      icon: CheckCircle,
      title: 'Election Results',
      description: 'Up-to-date results and detailed analysis of election outcomes.',
    },
    {
      icon: HelpCircle,
      title: 'Voter Resources',
      description: 'Everything you need to know about voting and voter registration.',
    },
  ];

  const stats = [
    { number: '500K+', label: 'Registered Voters' },
    { number: '48', label: 'Candidates' },
    { number: '95%', label: 'Voter Turnout' },
    { number: '24/7', label: 'Support' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Your Voice Matters
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Stay informed about candidates, polls, and election results. Make informed voting decisions with VoteInfo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/candidates"
                className="px-8 py-4 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                Explore Candidates
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/voter-guide"
                className="px-8 py-4 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-600 transition-all duration-300 border border-gray-600"
              >
                Learn to Vote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-green-500 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Access comprehensive voting information all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-green-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-green-500 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Make Your Voice Heard?
          </h2>
          <p className="text-xl mb-8 text-green-50">
            Register to vote and stay informed about upcoming elections.
          </p>
          <Link
            to="/voter-guide"
            className="inline-block px-8 py-4 bg-black text-white font-bold rounded-lg hover:bg-gray-900 transition-all duration-300 transform hover:scale-105"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Info Cards Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
            Latest Updates
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-md p-8 border-l-4 border-green-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Election Day: November 5, 2024
              </h3>
              <p className="text-gray-600 mb-4">
                Mark your calendars! General election day is coming soon. Make sure you're registered and ready to vote.
              </p>
              <Link to="/voter-guide" className="text-green-500 font-semibold hover:text-green-600 transition-colors">
                Learn more →
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8 border-l-4 border-green-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                New Polling Data Available
              </h3>
              <p className="text-gray-600 mb-4">
                Check out the latest polling numbers and trends from our comprehensive database of recent surveys.
              </p>
              <Link to="/polls" className="text-green-500 font-semibold hover:text-green-600 transition-colors">
                View polls →
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8 border-l-4 border-green-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Candidate Debates Scheduled
              </h3>
              <p className="text-gray-600 mb-4">
                Don't miss the upcoming candidate debates. Learn where candidates stand on the issues that matter to you.
              </p>
              <Link to="/candidates" className="text-green-500 font-semibold hover:text-green-600 transition-colors">
                Meet candidates →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}