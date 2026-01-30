"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

function AccordionItem({ day, title, description, isOpen, toggleOpen }) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-4 last:mb-0">
      <button
        onClick={toggleOpen}
        className="w-full px-6 py-5 flex items-center justify-between bg-white hover:bg-gray-50 transition text-left"
        aria-expanded={isOpen}
      >
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {day} – {title}
          </h3>
        </div>
        <div className="text-green-800">
          {isOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </div>
      </button>

      {isOpen && (
        <div className="px-6 pb-6 pt-2 bg-gray-50 border-t border-gray-200">
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {description}
          </p>
        </div>
      )}
    </div>
  );
}

export default function ItineraryAccordion({ itinerary }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleOpen = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {itinerary.map((item, index) => (
        <AccordionItem
          key={index}
          day={item.day}
          title={item.title}
          description={item.description}
          isOpen={openIndex === index}
          toggleOpen={() => toggleOpen(index)}
        />
      ))}
    </div>
  );
}