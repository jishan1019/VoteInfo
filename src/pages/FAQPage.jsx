import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'Registration',
      questions: [
        {
          q: 'How do I register to vote?',
          a: 'You can register to vote online through your state\'s election website, by mail, or in person at your local DMV or election office. Registration deadlines vary by state, typically 10-30 days before election day.',
        },
        {
          q: 'What documents do I need to register?',
          a: 'You\'ll need proof of citizenship (passport, birth certificate), a valid ID, and proof of residency. Your state may have specific requirements, so check your state\'s election website.',
        },
        {
          q: 'Can I register online?',
          a: 'Yes, most states offer online voter registration through their election websites. The process is quick and secure, typically taking just a few minutes.',
        },
        {
          q: 'What is the registration deadline?',
          a: 'Registration deadlines vary by state, but most require registration 10-30 days before election day. Some states allow same-day registration at polling places.',
        },
      ],
    },
    {
      category: 'Voting Methods',
      questions: [
        {
          q: 'Can I vote early?',
          a: 'Yes, most states offer early voting 2-4 weeks before election day. You can vote in person at designated locations without needing to provide a reason.',
        },
        {
          q: 'How do I request an absentee ballot?',
          a: 'Contact your local election office or visit your state\'s website to request an absentee ballot. You\'ll need to provide a valid reason in some states, while others allow no-excuse absentee voting.',
        },
        {
          q: 'What if I can\'t find my polling place?',
          a: 'You can find your polling location on your state\'s election website, through the Voter Information Portal, or by contacting your local election office.',
        },
        {
          q: 'Can I bring someone to help me vote?',
          a: 'Yes, you can bring a family member or friend to assist you. Some voters are entitled to bring an interpreter or assistant with disabilities.',
        },
      ],
    },
    {
      category: 'Election Day',
      questions: [
        {
          q: 'What time do polls open and close?',
          a: 'Polls typically open at 7 AM and close at 8 PM, but times vary by state. Check your state\'s election website for specific times in your area.',
        },
        {
          q: 'What ID do I need to bring?',
          a: 'ID requirements vary by state. Most accept driver\'s licenses, state IDs, passports, or military IDs. Some states accept student IDs or utility bills. Check your state\'s requirements.',
        },
        {
          q: 'What if I\'m not on the voter roll?',
          a: 'You can cast a provisional ballot, which will be counted after election officials verify your registration. You\'ll receive a receipt to track your ballot.',
        },
        {
          q: 'Can I vote if I have a criminal record?',
          a: 'Voting rights for people with criminal records vary by state. Some states restore rights after serving time, while others have different rules. Check your state\'s specific laws.',
        },
      ],
    },
    {
      category: 'Ballot Questions',
      questions: [
        {
          q: 'How do I know what\'s on my ballot?',
          a: 'You can find a sample ballot on your state\'s election website. Sample ballots are typically available 2-3 weeks before election day.',
        },
        {
          q: 'What if I make a mistake on my ballot?',
          a: 'You can request a replacement ballot from the poll worker. Don\'t use correction fluid or cross out answers - just ask for a new ballot.',
        },
        {
          q: 'Can I bring notes or a sample ballot to the polls?',
          a: 'Yes, you can bring notes, a sample ballot, or a voter guide to help you remember your choices. Campaign materials must be left outside the polling place.',
        },
        {
          q: 'What if I need help understanding the ballot?',
          a: 'Poll workers are available to answer questions. You can also use your state\'s voter guide or call your election office before voting day.',
        },
      ],
    },
    {
      category: 'After Voting',
      questions: [
        {
          q: 'When will I know the results?',
          a: 'Results are typically reported on election night, but some states take longer to count all ballots. Official results are usually certified within days or weeks.',
        },
        {
          q: 'How can I track my absentee ballot?',
          a: 'Most states offer ballot tracking services through their election websites. You can sign up for notifications to track when your ballot is mailed, received, and counted.',
        },
        {
          q: 'Can I request a recount?',
          a: 'Yes, candidates or voters can request recounts in close elections. Recount procedures and deadlines vary by state.',
        },
        {
          q: 'How do I report voting problems?',
          a: 'Contact your local election office, your state\'s election official, or the Election Assistance Commission. You can also report issues to poll monitors or election observers.',
        },
      ],
    },
  ];

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-300">
            Find answers to common voting questions.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-4 border-b-2 border-green-500">
                {category.category}
              </h2>

              <div className="space-y-4">
                {category.questions.map((item, itemIndex) => {
                  const globalIndex = categoryIndex * 100 + itemIndex;
                  const isOpen = openIndex === globalIndex;

                  return (
                    <div
                      key={itemIndex}
                      className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-green-500 transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleAnswer(globalIndex)}
                        className="w-full px-8 py-6 flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                      >
                        <h3 className="text-lg font-semibold text-gray-900 text-left">
                          {item.q}
                        </h3>
                        <ChevronDown
                          className={`w-6 h-6 text-green-500 flex-shrink-0 ml-4 transition-transform duration-300 ${
                            isOpen ? 'transform rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-8 py-6 bg-gray-50 border-t border-gray-200">
                          <p className="text-gray-700 leading-relaxed">
                            {item.a}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Can't find your answer?
          </h2>
          <p className="text-gray-700 mb-6">
            Contact your local election office or visit your state's election website for more information.
          </p>
          <button className="px-8 py-4 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-105">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
}