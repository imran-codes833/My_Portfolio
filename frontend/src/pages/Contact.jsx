import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sendContact } from '../api/api';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ message: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    sendContact(formData)
      .then((response) => {
        if (response.data?.email_sent === false) {
          setStatus({
            message: response.data.email_message || 'Message saved, but email delivery is not configured.',
            type: 'warning',
          });
        } else {
          setStatus({
            message: 'Message sent successfully! I will get back to you soon.',
            type: 'success',
          });
        }
        setFormData({ name: '', email: '', subject: '', message: '' });
      })
      .catch(() => setStatus({
        message: 'Error sending message. Please try again.',
        type: 'error',
      }))
      .finally(() => setLoading(false));
  };

  return (
    <div className="container">
      <motion.div 
        className="contact-wrapper"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.section 
          className="contact-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1>Get In Touch</h1>
          <p>Have a question or want to work together? Send me a message!</p>
        </motion.section>

        {status.message && (
          <motion.div 
            className={`status-message ${status.type}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
          >
            {status.message}
          </motion.div>
        )}

        <motion.form 
          onSubmit={handleSubmit} 
          className="contact-form"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Your Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Your Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Subject</label>
            <input type="text" placeholder="What is this about?" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea placeholder="Your Message..." rows="6" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} required />
          </div>
          <motion.button 
            type="submit" 
            className="submit-btn" 
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </motion.button>
        </motion.form>
      </motion.div>
    </div>
  );
};

export default Contact;
