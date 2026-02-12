import { MapPin, Mail, Globe, Award } from 'lucide-react';

export default function CandidatesPage() {
  const candidates = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Presidential Candidate',
      party: 'Democratic Party',
      image: '👩‍💼',
      experience: '20 years in public service',
      location: 'California',
      email: 'sarah.johnson@campaign.com',
      website: 'www.sarahjohnson2024.com',
      bio: 'Sarah Johnson has dedicated her career to education reform and environmental protection. She served as Governor for 8 years and has worked on numerous bipartisan initiatives.',
      platform: [
        'Healthcare expansion and affordability',
        'Climate change action plan',
        'Education funding increase',
        'Economic growth through innovation',
      ],
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Presidential Candidate',
      party: 'Republican Party',
      image: '👨‍💼',
      experience: '18 years in business and politics',
      location: 'Texas',
      email: 'michael.chen@campaign.com',
      website: 'www.michaelchen2024.com',
      bio: 'Michael Chen is a successful entrepreneur and former Senator. He focuses on economic growth, fiscal responsibility, and national security.',
      platform: [
        'Tax reform and simplification',
        'Border security strengthening',
        'Military investment',
        'Small business support',
      ],
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      position: 'Vice Presidential Candidate',
      party: 'Democratic Party',
      image: '👩‍⚕️',
      experience: '25 years in healthcare',
      location: 'New York',
      email: 'emily.rodriguez@campaign.com',
      website: 'www.emilyrodriguez2024.com',
      bio: 'Dr. Rodriguez is a renowned physician and public health expert. She has led major healthcare initiatives and fought for affordable medicine.',
      platform: [
        'Universal healthcare access',
        'Pandemic preparedness',
        'Mental health initiatives',
        'Medical research funding',
      ],
    },
    {
      id: 4,
      name: 'James Wilson',
      position: 'Vice Presidential Candidate',
      party: 'Republican Party',
      image: '👨‍⚖️',
      experience: '22 years in law and government',
      location: 'Florida',
      email: 'james.wilson@campaign.com',
      website: 'www.jameswilson2024.com',
      bio: 'James Wilson is a respected attorney and former judge. He advocates for constitutional governance and strong law enforcement.',
      platform: [
        'Constitutional rights protection',
        'Crime reduction initiatives',
        'Judicial reform',
        'Veterans support programs',
      ],
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      position: 'Senate Candidate',
      party: 'Democratic Party',
      image: '👩‍🏫',
      experience: '15 years in education and advocacy',
      location: 'Washington',
      email: 'lisa.anderson@campaign.com',
      website: 'www.lisaanderson2024.com',
      bio: 'Lisa Anderson is an educator and community organizer. She focuses on education equity and social justice issues.',
      platform: [
        'Student debt relief',
        'Education equity',
        'Community development',
        'Social justice reform',
      ],
    },
    {
      id: 6,
      name: 'Robert Thompson',
      position: 'Senate Candidate',
      party: 'Republican Party',
      image: '👨‍🌾',
      experience: '20 years in agriculture and business',
      location: 'Iowa',
      email: 'robert.thompson@campaign.com',
      website: 'www.robertthompson2024.com',
      bio: 'Robert Thompson is a successful farmer and businessman. He advocates for agricultural support and rural development.',
      platform: [
        'Farm subsidy programs',
        'Rural broadband expansion',
        'Agricultural innovation',
        'Trade agreement fairness',
      ],
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Meet the Candidates</h1>
          <p className="text-xl text-gray-300">
            Learn about the candidates running for office and their policy positions.
          </p>
        </div>
      </section>

      {/* Candidates Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {candidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-green-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Candidate Image Area */}
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-32 flex items-center justify-center text-6xl border-b-2 border-gray-200">
                  {candidate.image}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {candidate.name}
                  </h3>
                  <p className="text-green-500 font-semibold mb-1">
                    {candidate.position}
                  </p>
                  <p className="text-gray-600 text-sm mb-4">
                    {candidate.party}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-gray-600 text-sm">
                      <Award size={16} className="mr-2 text-green-500" />
                      {candidate.experience}
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <MapPin size={16} className="mr-2 text-green-500" />
                      {candidate.location}
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                    {candidate.bio}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-2 text-sm">
                      Key Policy Areas:
                    </h4>
                    <ul className="space-y-1">
                      {candidate.platform.slice(0, 3).map((item, index) => (
                        <li key={index} className="text-gray-600 text-sm flex items-start">
                          <span className="text-green-500 mr-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-gray-200 pt-4 space-y-2">
                    <a
                      href={`mailto:${candidate.email}`}
                      className="flex items-center text-green-500 hover:text-green-600 transition-colors text-sm font-semibold"
                    >
                      <Mail size={16} className="mr-2" />
                      Contact
                    </a>
                    <a
                      href={`https://${candidate.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-green-500 hover:text-green-600 transition-colors text-sm font-semibold"
                    >
                      <Globe size={16} className="mr-2" />
                      Campaign Website
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">About the Candidates</h2>
          <div className="bg-white rounded-xl p-8 border-2 border-gray-200">
            <p className="text-gray-700 leading-relaxed mb-4">
              All candidates listed on VoteInfo have met the official requirements for ballot access and have submitted their information for public review. The information provided includes their background, experience, and stated policy positions.
            </p>
            <p className="text-gray-700 leading-relaxed">
              To learn more about each candidate's complete platform, visit their official campaign websites or attend public debates and town halls. Make sure to research candidates thoroughly before voting.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}