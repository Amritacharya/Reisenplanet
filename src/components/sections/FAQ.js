"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { faqs } from "@/data/faqs";

function FAQItem({ question, answer, isOpen, toggleOpen }) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      <button
        onClick={toggleOpen}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-semibold text-gray-900 pr-6">{question}</span>
        <span className="text-green-800 flex-shrink-0">
          {isOpen ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
        </span>
      </button>

      {isOpen && (
        <div className="px-6 pb-6 pt-1 border-t border-gray-100">
          <p className="text-gray-700 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm text-gray-600 mb-2 font-adamina">(FAQs)</p>
          <h2 className="font-adamina text-4xl md:text-5xl text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Everything you need to know before booking a trek or tour in Nepal.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              toggleOpen={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
