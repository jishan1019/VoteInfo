import { TrendingUp, Calendar, Users } from 'lucide-react';

export default function PollsPage() {
  const polls = [
    {
      id: 1,
      title: 'Presidential Election Preference',
      date: 'October 15, 2024',
      sampleSize: '1,200 voters',
      candidates: [
        { name: 'Sarah Johnson', percentage: 48, votes: 576 },
        { name: 'Michael Chen', percentage: 42, votes: 504 },
        { name: 'Undecided', percentage: 10, votes: 120 },
      ],
      pollster: 'National Polling Institute',
      marginOfError: '±3%',
    },
    {
      id: 2,
      title: 'Senate Race - State A',
      date: 'October 18, 2024',
      sampleSize: '800 voters',
      candidates: [
        { name: 'Lisa Anderson', percentage: 52, votes: 416 },
        { name: 'Robert Thompson', percentage: 45, votes: 360 },
        { name: 'Undecided', percentage: 3, votes: 24 },
      ],
      pollster: 'State Polling Center',
      marginOfError: '±3.5%',
    },
    {
      id: 3,
      title: 'Healthcare Policy Approval',
      date: 'October 20, 2024',
      sampleSize: '1,500 voters',
      candidates: [
        { name: 'Approve', percentage: 55, votes: 825 },
        { name: 'Disapprove', percentage: 35, votes: 525 },
        { name: 'No Opinion', percentage: 10, votes: 150 },
      ],
      pollster: 'Public Opinion Research Group',
      marginOfError: '±2.5%',
    },
    {
      id: 4,
      title: 'Economic Policy Direction',
      date: 'October 22, 2024',
      sampleSize: '950 voters',
      candidates: [
        { name: 'Current Direction', percentage: 38, votes: 361 },
        { name: 'Different Direction', percentage: 58, votes: 551 },
        { name: 'Undecided', percentage: 4, votes: 38 },
      ],
      pollster: 'National Polling Institute',
      marginOfError: '±3.2%',
    },
    {
      id: 5,
      title: 'Climate Change Action Support',
      date: 'October 24, 2024',
      sampleSize: '1,100 voters',
      candidates: [
        { name: 'Strong Action Needed', percentage: 62, votes: 682 },
        { name: 'Moderate Action', percentage: 25, votes: 275 },
        { name: 'Minimal Action', percentage: 13, votes: 143 },
      ],
      pollster: 'Environmental Research Institute',
      marginOfError: '±3%',
    },
    {
      id: 6,
      title: 'Education Funding Support',
      date: 'October 25, 2024',
      sampleSize: '1,300 voters',
      candidates: [
        { name: 'Increase Funding', percentage: 71, votes: 923 },
        { name: 'Keep Current Level', percentage: 20, votes: 260 },
        { name: 'Decrease Funding', percentage: 9, votes: 117 },
      ],
      pollster: 'Education Policy Center',
      marginOfError: '±2.7%',
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Latest Polls</h1>
          <p className="text-xl text-gray-300">
            Real-time polling data and voting trends from across the nation.
          </p>
        </div>
      </section>

      {/* Polls Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {polls.map((poll) => (
              <div
                key={poll.id}
                className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-green-500 hover:shadow-lg transition-all duration-300"
              >
                {/* Poll Header */}
                <div className="mb-6">
                  <h3 className="text-3xl font-bold text-gray-900 mb-3">
                    {poll.title}
                  </h3>
                  <div className="flex flex-col md:flex-row md:items-center md:space-x-6 text-gray-600 text-sm">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-2 text-green-500" />
                      {poll.date}
                    </div>
                    <div className="flex items-center">
                      <Users size={16} className="mr-2 text-green-500" />
                      Sample Size: {poll.sampleSize}
                    </div>
                    <div className="flex items-center">
                      <TrendingUp size={16} className="mr-2 text-green-500" />
                      Margin of Error: {poll.marginOfError}
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mt-2">
                    Pollster: {poll.pollster}
                  </p>
                </div>

                {/* Poll Results */}
                <div className="space-y-4">
                  {poll.candidates.map((candidate, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-gray-900">
                          {candidate.name}
                        </span>
                        <div className="text-right">
                          <span className="text-2xl font-bold text-green-500">
                            {candidate.percentage}%
                          </span>
                          <span className="text-gray-600 text-sm ml-2">
                            ({candidate.votes} voters)
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-green-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${candidate.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Understanding Polls</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sample Size</h3>
              <p className="text-gray-700">
                The number of people surveyed. Larger sample sizes generally provide more reliable results.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Margin of Error</h3>
              <p className="text-gray-700">
                The range within which the true value likely falls. A ±3% margin means results could vary by 3 points.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Polling Methodology</h3>
              <p className="text-gray-700">
                Different polling methods (phone, online, in-person) may produce slightly different results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-yellow-50 border-t-4 border-yellow-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gray-800">
            <strong>Disclaimer:</strong> Polls are snapshots of public opinion at specific moments in time. Results can vary based on methodology, sample size, and timing. Actual election results may differ from poll predictions.
          </p>
        </div>
      </section>
    </div>
  );
}