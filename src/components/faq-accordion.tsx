"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FAQ = { question: string; answer: string };

function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (faqs.length === 0) return null;

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border-b border-white/10 pb-4 last:border-b-0"
        >
          <button
            onClick={() => toggle(index)}
            aria-expanded={openIndex === index}
            className="flex justify-between items-center w-full text-left font-medium text-white hover:text-white/80 transition-colors py-2 cursor-pointer"
          >
            <span>{faq.question}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === index && (
            <p className="mt-2 text-white/75 leading-relaxed">{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default FAQAccordion;
