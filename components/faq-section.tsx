'use client';

import { useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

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
    <section className="bg-neutral-950 py-24">
      <div 
        className="mx-auto"
        style={{
          width: '1746px',
          minHeight: '978px'
        }}
      >
        {/* Heading */}
        <h2 
          className="text-white text-center mx-auto"
          style={{
            fontFamily: 'Arial',
            fontWeight: 400,
            fontSize: '52px',
            lineHeight: '60px',
            letterSpacing: '-3.12px',
            width: '435.45px',
            marginTop: '96px',
            marginLeft: '655.38px'
          }}
        >
          Frequently Asked Questions
        </h2>

        {/* Questions Container */}
        <div 
          style={{
            width: '980px',
            marginTop: '50px',
            marginLeft: '383px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          {faqs.map((faq, index) => {
            const isExpanded = expandedIndex === index;
            
            return (
              <div 
                key={index}
                onClick={() => toggleExpand(index)}
                className="cursor-pointer transition-all duration-300"
                style={{
                  width: '980px',
                  height: isExpanded ? '170px' : '82px',
                  borderRadius: '7px',
                  border: '1px solid #FFFFFF1A',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Question */}
                <h3 
                  className="text-white"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '24px',
                    lineHeight: '36px',
                    letterSpacing: '-0.16px',
                    position: 'absolute',
                    top: '23px',
                    left: '41px',
                    paddingRight: '80px'
                  }}
                >
                  {faq.question}
                </h3>

                {/* Chevron Icon - Top Right */}
                <div 
                  className="absolute"
                  style={{
                    top: '28.5px',
                    left: '925px',
                    width: '24px',
                    height: '25px',
                    transform: isExpanded ? 'rotate(-180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease'
                  }}
                >
                  <ChevronDown className="text-white" size={24} />
                </div>

                {/* Answer */}
                {isExpanded && (
                  <p 
                    className="text-white/70"
                    style={{
                      fontFamily: 'Arial',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      letterSpacing: '-0.16px',
                      position: 'absolute',
                      top: '75px',
                      left: '111px',
                      right: '40px'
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
