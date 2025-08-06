import React, { useState } from 'react';
import {
  EnvelopeIcon,
  UserIcon,
  ChatBubbleLeftEllipsisIcon,
  PhoneIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline';
import Footer from '../components/Footer';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');

      alert('Message sent successfully!');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      console.error('Request error:', err);
      alert(err.message);
    }
  };

  return (
    <>
      <section className="min-h-screen bg-gray-900 py-16 px-4 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Contact Form */}
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-8">
            <h2 className="text-3xl font-bold mb-8 text-white text-center">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <UserIcon className="h-5 w-5 absolute top-3 left-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-4/4.8 pl-10 pr-4 py-3 border border-gray-700 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                />
              </div>
              <div className="relative">
                <EnvelopeIcon className="h-5 w-5 absolute top-3 left-3 text-gray-400" />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-4/4.8 pl-10 pr-4 py-3 border border-gray-700 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                />
              </div>
              <div className="relative">
                <ChatBubbleLeftEllipsisIcon className="h-5 w-5 absolute top-3 left-3 text-gray-400" />
                <textarea
                  placeholder="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className="w-4/4.8 pl-10 pr-4 py-3 border border-gray-700 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all duration-200"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 transform hover:scale-105"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-white">Contact Information</h3>

              <div className="flex items-start gap-4 mb-4">
                <MapPinIcon className="h-6 w-6 text-blue-500" />
                <div>
                  <p className="font-semibold text-white">Our Office</p>
                  <p className="text-gray-300">Mogadishu, Somalia</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-4">
                <PhoneIcon className="h-6 w-6 text-blue-500" />
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <p className="text-gray-300">+252 619958215</p>
                  <p className="text-sm text-gray-400">Mon–Fri, 9am–5pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-4">
                <EnvelopeIcon className="h-6 w-6 text-blue-500" />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p className="text-gray-300">infomecombined.com@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-4">
                <img
                  src="https://img.icons8.com/color/48/whatsapp--v1.png"
                  alt="WhatsApp"
                  className="h-6 w-6"
                />
                <div>
                  <p className="font-semibold text-white">WhatsApp</p>
                  <p className="text-gray-300">+252 619958215</p>
                  <p className="text-sm text-gray-400">24/7 support</p>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <a
                href="https://wa.me/252619958215"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-6 py-2 rounded-lg transition duration-300 transform hover:scale-105 no-underline"
              >
                Chat Now
              </a>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="max-w-6xl mx-auto mt-10 rounded-2xl overflow-hidden shadow-xl">
          <iframe
            title="Mogadishu Location"
            className="w-full h-64 sm:h-80 lg:h-96"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63365.2408022632!2d45.29331940796085!3d2.0391465235060097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3d58a5b5dd3e3fcb%3A0x8103f5e4de5fc8b3!2sMogadishu%2C%20Somalia!5e0!3m2!1sen!2sso!4v1693589059076!5m2!1sen!2sso"
          ></iframe>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
