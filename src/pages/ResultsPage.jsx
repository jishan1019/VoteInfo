import { Award, BarChart3, MapPin } from 'lucide-react';

export default function ResultsPage() {
  const results = [
    {
      race: 'Presidential Election',
      status: 'Final Results',
      winner: 'Sarah Johnson',
      results: [
        { name: 'Sarah Johnson', party: 'Democratic Party', votes: 52000000, percentage: 52 },
        { name: 'Michael Chen', party: 'Republican Party', votes: 48000000, percentage: 48 },
      ],
    },
    {
      race: 'Senate - State A',
      status: 'Final Results',
      winner: 'Lisa Anderson',
      results: [
        { name: 'Lisa Anderson', party: 'Democratic Party', votes: 2500000, percentage: 53 },
        { name: 'Robert Thompson', party: 'Republican Party', votes: 2200000, percentage: 47 },
      ],
    },
    {
      race: 'Senate - State B',
      status: 'Final Results',
      winner: 'James Wilson',
      results: [
        { name: 'James Wilson', party: 'Republican Party', votes: 1800000, percentage: 51 },
        { name: 'Patricia Lee', party: 'Democratic Party', votes: 1700000, percentage: 49 },
      ],
    },
    {
      race: 'House - District 1',
      status: 'Final Results',
      winner: 'David Martinez',
      results: [
        { name: 'David Martinez', party: 'Democratic Party', votes: 180000, percentage: 55 },
        { name: 'Jennifer Brown', party: 'Republican Party', votes: 145000, percentage: 45 },
      ],
    },
    {
      race: 'House - District 2',
      status: 'Final Results',
      winner: 'Thomas Anderson',
      results: [
        { name: 'Thomas Anderson', party: 'Republican Party', votes: 165000, percentage: 52 },
        { name: 'Maria Garcia', party: 'Democratic Party', votes: 155000, percentage: 48 },
      ],
    },
    {
      race: 'State Governor',
      status: 'Final Results',
      winner: 'Rebecca Sullivan',
      results: [
        { name: 'Rebecca Sullivan', party: 'Democratic Party', votes: 3200000, percentage: 54 },
        { name: 'Christopher Davis', party: 'Republican Party', votes: 2800000, percentage: 46 },
      ],
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Election Results</h1>
          <p className="text-xl text-gray-300">
            Final election results and detailed outcome analysis.
          </p>
        </div>
      </section>

      {/* Results Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {results.map((result, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-green-500 hover:shadow-lg transition-all duration-300"
              >
                {/* Result Header */}
                <div className="bg-gradient-to-r from-gray-900 to-black text-white p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-3xl font-bold mb-2">
                        {result.race}
                      </h3>
                      <p className="text-green-400 font-semibold text-lg">
                        {result.status}
                      </p>
                    </div>
                    <div className="mt-4 md:mt-0 text-right">
                      <p className="text-gray-300 text-sm mb-1">Winner</p>
                      <p className="text-2xl font-bold text-green-400">
                        {result.winner}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Results Details */}
                <div className="p-8">
                  <div className="space-y-6">
                    {result.results.map((candidate, idx) => {
                      const isWinner = candidate.name === result.winner;
                      return (
                        <div key={idx}>
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className={`text-xl font-bold ${isWinner ? 'text-green-600' : 'text-gray-900'}`}>
                                {isWinner && <Award className="inline mr-2 text-green-500" size={24} />}
                                {candidate.name}
                              </h4>
                              <p className="text-gray-600">
                                {candidate.party}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-3xl font-bold text-green-500">
                                {candidate.percentage}%
                              </p>
                              <p className="text-gray-600 text-sm">
                                {(candidate.votes / 1000000).toFixed(1)}M votes
                              </p>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                            <div
                              className={`${isWinner ? 'bg-green-500' : 'bg-blue-500'} h-full rounded-full transition-all duration-500`}
                              style={{ width: `${candidate.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary Statistics */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Election Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200 text-center">
              <BarChart3 className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-gray-600 text-sm mb-2">Total Votes Cast</p>
              <p className="text-4xl font-bold text-gray-900">142M</p>
            </div>
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200 text-center">
              <MapPin className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-gray-600 text-sm mb-2">Voting Locations</p>
              <p className="text-4xl font-bold text-gray-900">8,500+</p>
            </div>
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200 text-center">
              <Award className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-gray-600 text-sm mb-2">Voter Turnout</p>
              <p className="text-4xl font-bold text-gray-900">62%</p>
            </div>
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200 text-center">
              <BarChart3 className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-gray-600 text-sm mb-2">Races Decided</p>
              <p className="text-4xl font-bold text-gray-900">435</p>
            </div>
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Understanding the Results</h2>
          <div className="bg-white rounded-xl p-8 border-2 border-gray-200 space-y-4">
            <p className="text-gray-700 leading-relaxed">
              <strong>Final Results:</strong> All races have been decided and certified by election officials. These results represent the official outcomes of the election.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong>Vote Count:</strong> The vote totals shown include all ballots cast, including early voting, mail-in ballots, and election day voting.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong>Certification:</strong> Results have been verified and certified by state election officials. Recounts and audits have been completed where applicable.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}