import { CheckCircle, Calendar, MapPin, FileText, Users } from 'lucide-react';

export default function VoterGuidePage() {
  const registrationSteps = [
    {
      number: 1,
      title: 'Check Your Eligibility',
      description: 'You must be a U.S. citizen, at least 18 years old, and a resident of your state.',
      icon: Users,
    },
    {
      number: 2,
      title: 'Gather Required Documents',
      description: 'Have your driver\'s license, state ID, or Social Security number ready.',
      icon: FileText,
    },
    {
      number: 3,
      title: 'Register Online or In-Person',
      description: 'Visit your state\'s election website or register at your local DMV.',
      icon: MapPin,
    },
    {
      number: 4,
      title: 'Confirm Registration',
      description: 'Verify your registration status before election day.',
      icon: CheckCircle,
    },
  ];

  const votingMethods = [
    {
      title: 'Election Day Voting',
      description: 'Vote in person at your assigned polling location on election day.',
      details: [
        'Bring a valid ID',
        'Arrive early to avoid lines',
        'Polls open at 7 AM, close at 8 PM',
        'Find your polling location online',
      ],
    },
    {
      title: 'Early Voting',
      description: 'Vote in person before election day at designated locations.',
      details: [
        'Available 2 weeks before election',
        'No excuse needed in most states',
        'Longer hours than election day',
        'Check your state\'s schedule',
      ],
    },
    {
      title: 'Mail-in/Absentee Voting',
      description: 'Request a ballot to be mailed to your home.',
      details: [
        'Request by specific deadline',
        'Return by mail or in person',
        'Track your ballot online',
        'Sign your envelope correctly',
      ],
    },
    {
      title: 'Provisional Voting',
      description: 'Vote if there\'s a question about your registration.',
      details: [
        'Available at all polling places',
        'Ballot counted after verification',
        'No additional ID needed',
        'Get a receipt for tracking',
      ],
    },
  ];

  const importantDates = [
    { date: 'October 10, 2024', event: 'Voter Registration Deadline' },
    { date: 'October 18, 2024', event: 'Early Voting Begins' },
    { date: 'October 28, 2024', event: 'Last Day for Early Voting' },
    { date: 'November 5, 2024', event: 'Election Day' },
    { date: 'November 15, 2024', event: 'Results Certification' },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Voter Guide</h1>
          <p className="text-xl text-gray-300">
            Everything you need to know about registering and voting.
          </p>
        </div>
      </section>

      {/* Voter Registration Steps */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            How to Register to Vote
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {registrationSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-green-500 hover:shadow-lg transition-all duration-300 text-center"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-green-500" />
                  </div>
                  <div className="inline-block w-8 h-8 bg-green-500 text-white rounded-full font-bold mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-700">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Important Dates
          </h2>

          <div className="max-w-3xl mx-auto space-y-4">
            {importantDates.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border-l-4 border-green-500 hover:shadow-lg transition-all duration-300 flex items-center"
              >
                <Calendar className="w-8 h-8 text-green-500 mr-6 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-gray-600 text-sm font-semibold">
                    {item.date}
                  </p>
                  <p className="text-gray-900 text-lg font-bold">
                    {item.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voting Methods */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Ways to Vote
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {votingMethods.map((method, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-green-500 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {method.title}
                </h3>
                <p className="text-gray-700 mb-4">
                  {method.description}
                </p>
                <ul className="space-y-2">
                  {method.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voting Requirements */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Voter Requirements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                To Register
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  Be a U.S. citizen
                </li>
                <li className="flex items-start text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  Be at least 18 years old
                </li>
                <li className="flex items-start text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  Be a resident of your state
                </li>
                <li className="flex items-start text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  Not be a convicted felon (in some states)
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                To Vote
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  Be registered to vote
                </li>
                <li className="flex items-start text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  Bring a valid ID (in most states)
                </li>
                <li className="flex items-start text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  Vote in your designated precinct
                </li>
                <li className="flex items-start text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  Vote only once per election
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-500 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Register?
          </h2>
          <p className="text-xl mb-8 text-green-50">
            Visit your state's election website to register today. Don't miss your chance to vote!
          </p>
          <button className="px-8 py-4 bg-black text-white font-bold rounded-lg hover:bg-gray-900 transition-all duration-300 transform hover:scale-105">
            Find Your Election Office
          </button>
        </div>
      </section>
    </div>
  );
}