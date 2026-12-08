import React, { useState } from "react";
import "./Help.css";

function Help() {
  const [search, setSearch] = useState("");

  const faqs = [
    {
      question: "How can I contact you?",
      answer: "You can contact me through the Contact page of this portfolio."
    },
    {
      question: "Where can I see your projects?",
      answer: "Visit the Projects page to explore my development work."
    },
    {
      question: "How can I download your resume?",
      answer: "Visit the Resume page to view or download my resume."
    },
    {
      question: "What technologies do you use?",
      answer: "I work with web development technologies such as React, JavaScript, HTML, and CSS."
    }
  ];

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="help-container">
      <div className="help-content">
        <h1>Help Center</h1>
        <p className="help-subtitle">
          How can I help you?
        </p>

        <input
          type="text"
          className="help-search"
          placeholder="Search for help..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <h2>Frequently Asked Questions</h2>

        <div className="faq-list">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <div className="faq-item" key={index}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))
          ) : (
            <p>No matching questions found.</p>
          )}
        </div>

        <div className="help-contact">
          <h2>Still need help?</h2>
          <p>Feel free to contact me if you have any questions.</p>
          <a href="/my-second-portfolio/contact">
            Contact Me
          </a>
        </div>
      </div>
    </div>
  );
}

export default Help;