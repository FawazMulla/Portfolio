import emailjs from '@emailjs/browser';
import { useState } from 'react';
import Icon from '../common/Icon';
import data from '../../data/contact.json';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Email submission using EmailJS
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Check if EmailJS is configured
      const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID || process.env.REACT_APP_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID || process.env.REACT_APP_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY || process.env.REACT_APP_PUBLIC_KEY;

      if (serviceId && templateId && publicKey && 
          serviceId !== 'your_service_id_here' && 
          templateId !== 'your_template_id_here' && 
          publicKey !== 'your_public_key_here') {
        
        // Use EmailJS to send email
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            company: formData.company,
            subject: formData.subject,
            message: formData.message,
          },
          publicKey
        );
        
        alert(form.success);
        
        // Clear form on success
        setFormData({
          name: '',
          email: '',
          company: '',
          subject: '',
          message: ''
        });
      } else {
        // EmailJS not configured - show helpful message
        alert(form.notConfigured);
      }
    } catch (error) {
      console.error('Contact form error:', error);
      alert(form.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = data.methods;
  const form = data.form;

  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{data.title}</h2>
          <p className="section-subtitle">{data.subtitle}</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-header">
              <h3>{data.infoTitle}</h3>
              <p>{data.infoText}</p>
            </div>

            <div className="contact-methods">
              {contactInfo.map((info, index) => (
                <a key={index} href={info.link} className="contact-method">
                  <div className="method-icon"><Icon name={info.icon} /></div>
                  <div className="method-info">
                    <div className="method-title">{info.title}</div>
                    <div className="method-value">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="availability-status">
              <div className="status-indicator">
                <div className="status-dot"></div>
                <span>{data.availability.label}</span>
              </div>
              <p>{data.availability.text}</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">{form.nameLabel}</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder={form.namePlaceholder}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">{form.emailLabel}</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder={form.emailPlaceholder}
              />
            </div>

            <div className="form-group">
              <label htmlFor="company">{form.companyLabel}</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder={form.companyPlaceholder}
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">{form.subjectLabel}</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="">{form.subjectPlaceholder}</option>
                {form.subjectOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">{form.messageLabel}</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder={form.messagePlaceholder}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="spinner"></div>
                  {form.sending}
                </>
              ) : (
                <>
                  {form.submit}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="22" y1="2" x2="11" y2="13" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polygon points="22,2 15,22 11,13 2,9 22,2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;