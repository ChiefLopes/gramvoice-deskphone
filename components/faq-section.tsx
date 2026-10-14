'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is a DID number?',
    answer: 'A DID (Direct Inward Dialing) number is a virtual phone number that allows you to receive calls directly without a physical phone line. It routes calls over the internet to your device.'
  },
  {
    question: 'How quickly can I get started?',
    answer: "You can start immediately. Simply choose your number, complete payment, and you'll receive your SIP credentials instantly."
  },
  {
    question: 'What devices can I use?',
    answer: 'You can use any SIP-compatible device including IP deskphones, softphone apps on computers, or mobile apps on iOS and Android devices.'
  },
  {
    question: 'Can I port my existing number?',
    answer: 'Currently, we provide new Nigerian DID numbers. Number porting may be available in the future. Contact our support team for more information.'
  },
  {
    question: "What's included in the monthly fee?",
    answer: 'The monthly fee includes your DID number, SIP account access, call logs, dashboard access, and basic support. Call charges are separate and billed based on usage.'
  }
];

export default function FAQSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(1);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="bg-neutral-950 px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto w-full max-w-[980px]">
        {/* Heading */}
        <h2
          className="mx-auto max-w-[436px] text-center text-white"
          style={{
            fontFamily: 'Arial',
            fontWeight: 400,
            fontSize: 'clamp(28px, 4.5vw, 52px)',
            lineHeight: '1.15',
            letterSpacing: '-0.03em',
          }}
        >
          Frequently Asked Questions
        </h2>

        {/* Questions Container */}
        <div className="mt-10 flex flex-col gap-4 lg:mt-[50px]">
          {faqs.map((faq, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={index}
                onClick={() => toggleExpand(index)}
                className="w-full cursor-pointer rounded-[7px] border border-white/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 px-5 py-5 sm:px-10">
                  <h3
                    className="text-white"
                    style={{
                      fontFamily: 'Arial',
                      fontWeight: 400,
                      fontSize: 'clamp(17px, 2.2vw, 24px)',
                      lineHeight: '1.4',
                      letterSpacing: '-0.16px',
                    }}
                  >
                    {faq.question}
                  </h3>

                  <ChevronDown
                    className="mt-1 shrink-0 text-white transition-transform duration-300"
                    size={22}
                    style={{ transform: isExpanded ? 'rotate(-180deg)' : 'rotate(0deg)' }}
                  />
                </div>

                {isExpanded && (
                  <p
                    className="px-5 pb-6 text-white/70 sm:px-10"
                    style={{
                      fontFamily: 'Arial',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      letterSpacing: '-0.16px',
                    }}
                  >
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
