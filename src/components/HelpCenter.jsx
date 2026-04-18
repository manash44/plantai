import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown, ChevronUp, Mail, MessageSquare, Phone } from 'lucide-react';

const HelpCenter = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "How do I scan a crop for diseases?",
      answer: "Navigate to the 'Diagnosis' tab from the sidebar. You can either use your device's camera to take a live photo or upload an existing image. The AI will analyze it in seconds."
    },
    {
      question: "Are the AI recommendations 100% accurate?",
      answer: "While our AI models use state-of-the-art vision transformers and have been trained on vast datasets, it serves as an advisory tool. Always cross-reference with local agricultural experts if unsure."
    },
    {
      question: "Can I use PlantAI offline?",
      answer: "Yes, once you load the application, the core diagnosis models can run locally on your device for offline usage, allowing you to use it in the field with poor connectivity."
    },
    {
      question: "How do I connect IoT sensors?",
      answer: "In the Monitoring tab, click on 'Add Device'. Ensure your ESP32 or compatible sensor node is on the same network or configured to send data to your specific API key."
    }
  ];

  return (
    <motion.div 
      className="help-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="glass-panel help-hero">
        <h2>How can we help you today?</h2>
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input type="text" placeholder="Search for articles, guides, or FAQs..." />
        </div>
      </div>

      <div className="help-grid">
        <div className="glass-panel faq-section">
          <h3>Frequently Asked Questions</h3>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openFaq === index ? 'open' : ''}`}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <div className="faq-question">
                  <h4>{faq.question}</h4>
                  {openFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
                {openFaq === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="contact-section">
          <div className="glass-panel contact-card">
            <div className="contact-icon-wrapper">
              <MessageSquare size={24} />
            </div>
            <h4>Live Chat</h4>
            <p>Chat with our agricultural experts in real-time.</p>
            <button className="btn btn-primary">Start Chat</button>
          </div>
          <div className="glass-panel contact-card">
            <div className="contact-icon-wrapper">
              <Mail size={24} />
            </div>
            <h4>Email Support</h4>
            <p>Send us an email and we'll reply within 24 hours.</p>
            <button className="btn btn-outline">support@plantai.com</button>
          </div>
          <div className="glass-panel contact-card">
            <div className="contact-icon-wrapper">
              <Phone size={24} />
            </div>
            <h4>Phone Support</h4>
            <p>Available Monday to Friday, 9am - 5pm EST.</p>
            <button className="btn btn-outline">+1 (800) 123-4567</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HelpCenter;
