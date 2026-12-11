"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export function FaqAccordion({ questions }: { questions: string[][] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="editorial-faq-list">
      {questions.map(([question, answer], index) => {
        const open = openIndex === index;
        return (
          <div className="editorial-faq-item" key={question}>
            <button
              type="button"
              className="editorial-faq-trigger"
              id={`faq-question-${index}`}
              aria-expanded={open}
              aria-controls={`faq-answer-${index}`}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="editorial-faq-number">0{index + 1}</span>
              <span className="editorial-faq-question">{question}</span>
              <span className="editorial-faq-toggle"><Plus size={19} strokeWidth={1.7} aria-hidden="true" /></span>
            </button>
            <div className="editorial-faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} inert={!open}>
              <div className="editorial-faq-answer-inner"><p>{answer}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
