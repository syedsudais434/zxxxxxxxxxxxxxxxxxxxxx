import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

const FAQS = [
  {
    question: "What sizes are available?",
    answer: "This item is available in Small, Medium, Large, and X-Large.",
  },
  {
    question: "How long does shipping take?",
    answer: "Standard delivery takes 3-5 business days depending on your location.",
  },
  {
    question: "What is your return policy?",
    answer: "Unworn items can be returned within 30 days of delivery for a full refund.",
  },
  {
    question: "Is this item true to size?",
    answer: "Yes, most customers find this runs true to size. Check the size guide for exact measurements.",
  },
];

export default function FAQsPanel() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faqs-panel">
      {FAQS.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div className="faqs-panel__item" key={faq.question}>
            <button
              className="faqs-panel__question"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              {faq.question}
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`faqs-panel__chevron ${isOpen ? "faqs-panel__chevron--open" : ""}`}
              />
            </button>
            {isOpen && <p className="faqs-panel__answer">{faq.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}