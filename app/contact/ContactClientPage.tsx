'use client';

import { useState } from 'react';

export default function ContactClientPage() {
  const [reservationForm, setReservationForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    partySize: '',
    specialRequests: '',
  });

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [reservationStatus, setReservationStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');
  const [contactStatus, setContactStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  const [reservationErrors, setReservationErrors] = useState<
    Record<string, string>
  >({});
  const [contactErrors, setContactErrors] = useState<Record<string, string>>(
    {}
  );

  function validateReservation() {
    const errors: Record<string, string> = {};
    if (!reservationForm.name.trim()) errors.name = 'Name is required.';
    if (!reservationForm.email.trim()) {
      errors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reservationForm.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!reservationForm.phone.trim()) errors.phone = 'Phone number is required.';
    if (!reservationForm.date) errors.date = 'Please select a date.';
    if (!reservationForm.time) errors.time = 'Please select a time.';
    if (!reservationForm.partySize) errors.partySize = 'Party size is required.';
    return errors;
  }

  function validateContact() {
    const errors: Record<string, string> = {};
    if (!contactForm.name.trim()) errors.name = 'Name is required.';
    if (!contactForm.email.trim()) {
      errors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!contactForm.message.trim() || contactForm.message.trim().length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }
    return errors;
  }

  function handleReservationSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors = validateReservation();
    setReservationErrors(errors);
    if (Object.keys(errors).length > 0) return;
    setReservationStatus('success');
  }

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors = validateContact();
    setContactErrors(errors);
    if (Object.keys(errors).length > 0) return;
    // No mail backend yet: hand the message to the visitor's email app
    const subject = `Website enquiry from ${contactForm.name}`;
    const body = `${contactForm.message}\n\n— ${contactForm.name} (${contactForm.email})`;
    window.location.href = `mailto:kabsatlaunion@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setContactStatus('success');
  }

  const inputClass =
    'w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-ocean focus:border-transparent text-gray-800 placeholder-gray-400 transition-all';
  const errorClass = 'text-red-500 text-xs mt-1';
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1';

  return (
    <div className="min-h-screen bg-tide">
      {/* Header */}
      <section className="bg-gradient-to-br from-ocean to-blue-900 text-white py-20 px-4 text-center">
        <p className="text-sand font-inter text-sm uppercase tracking-widest mb-3">
          Get In Touch
        </p>
        <h1 className="font-playfair text-4xl sm:text-5xl font-bold mb-4">
          Contact & Reservations
        </h1>
        <p className="text-blue-100 text-lg max-w-xl mx-auto">
          Reserve your table by the beach, ask us anything, or just say hello. We&apos;d love to hear from you.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Reservation Form — DISABLED, maintenance notice */}
          <div
            id="reservation"
            className="bg-white rounded-2xl p-8 shadow-sm scroll-mt-24"
          >
            <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-2">
              Reserve a Table
            </h2>
            <p className="text-gray-600 text-sm mb-6">
              For groups of 10 or more, please message us on Facebook or call us directly for group booking assistance.
            </p>

            <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl px-6 mb-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">
                Under Maintenance
              </h3>
              <p className="text-gray-600 text-sm mb-5">
                Our online reservation system is temporarily unavailable.
                <br />
                Please call or message us on WhatsApp to book your table.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mb-5">
                <a
                  href="tel:+639175565116"
                  className="inline-flex items-center justify-center gap-2 bg-coral hover:bg-sunset text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Us
                </a>
                <a
                  href="https://wa.me/639175565116"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
              <div className="inline-block bg-amber-50 border border-amber-200 rounded-lg px-4 py-2">
                <p className="text-amber-800 text-xs font-medium">
                  No reservations for Fri–Sun &amp; holidays — walk-ins only.
                </p>
              </div>
            </div>

            {false && (
              <form onSubmit={handleReservationSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="res-name" className={labelClass}>Full Name *</label>
                    <input
                      id="res-name"
                      type="text"
                      placeholder="Juan dela Cruz"
                      className={`${inputClass} ${reservationErrors.name ? 'border-red-400' : ''}`}
                      value={reservationForm.name}
                      onChange={(e) => setReservationForm({ ...reservationForm, name: e.target.value })}
                    />
                    {reservationErrors.name && <p className={errorClass}>{reservationErrors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="res-email" className={labelClass}>Email Address *</label>
                    <input
                      id="res-email"
                      type="email"
                      placeholder="juan@email.com"
                      className={`${inputClass} ${reservationErrors.email ? 'border-red-400' : ''}`}
                      value={reservationForm.email}
                      onChange={(e) => setReservationForm({ ...reservationForm, email: e.target.value })}
                    />
                    {reservationErrors.email && <p className={errorClass}>{reservationErrors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="res-phone" className={labelClass}>Phone Number *</label>
                  <input
                    id="res-phone"
                    type="tel"
                    placeholder="+63 917 556 5116"
                    className={`${inputClass} ${reservationErrors.phone ? 'border-red-400' : ''}`}
                    value={reservationForm.phone}
                    onChange={(e) => setReservationForm({ ...reservationForm, phone: e.target.value })}
                  />
                  {reservationErrors.phone && <p className={errorClass}>{reservationErrors.phone}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="res-date" className={labelClass}>Date *</label>
                    <input
                      id="res-date"
                      type="date"
                      className={`${inputClass} ${reservationErrors.date ? 'border-red-400' : ''}`}
                      value={reservationForm.date}
                      onChange={(e) => setReservationForm({ ...reservationForm, date: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                    />
                    {reservationErrors.date && <p className={errorClass}>{reservationErrors.date}</p>}
                  </div>
                  <div>
                    <label htmlFor="res-time" className={labelClass}>Preferred Time *</label>
                    <select
                      id="res-time"
                      className={`${inputClass} ${reservationErrors.time ? 'border-red-400' : ''}`}
                      value={reservationForm.time}
                      onChange={(e) => setReservationForm({ ...reservationForm, time: e.target.value })}
                    >
                      <option value="">Select a time</option>
                      {['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {reservationErrors.time && <p className={errorClass}>{reservationErrors.time}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="res-party" className={labelClass}>Party Size *</label>
                  <select
                    id="res-party"
                    className={`${inputClass} ${reservationErrors.partySize ? 'border-red-400' : ''}`}
                    value={reservationForm.partySize}
                    onChange={(e) => setReservationForm({ ...reservationForm, partySize: e.target.value })}
                  >
                    <option value="">Select party size</option>
                    {['1 person', '2 people', '3 people', '4 people', '5 people', '6 people', '7 people', '8 people', '9 people'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {reservationErrors.partySize && <p className={errorClass}>{reservationErrors.partySize}</p>}
                </div>

                <div>
                  <label htmlFor="res-requests" className={labelClass}>Special Requests</label>
                  <textarea
                    id="res-requests"
                    rows={3}
                    placeholder="Dietary restrictions, seating preferences, special occasions..."
                    className={inputClass}
                    value={reservationForm.specialRequests}
                    onChange={(e) => setReservationForm({ ...reservationForm, specialRequests: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-coral hover:bg-sunset text-white font-semibold py-4 rounded-xl transition-colors duration-200"
                >
                  Reserve a Table
                </button>
              </form>
            )}
          </div>

          {/* Right column */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-6">Find Us</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-tide rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Address</p>
                    <p className="text-gray-600 text-sm">North Shore, Barangay Urbiztondo</p>
                    <p className="text-gray-600 text-sm">San Juan, La Union, Philippines</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-tide rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Opening Hours</p>
                    <p className="text-gray-600 text-sm">Monday – Sunday</p>
                    <p className="text-gray-600 text-sm">10:00 AM – 10:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-tide rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <a href="tel:+639175565116" className="text-ocean hover:text-coral transition-colors text-sm">+63 917 556 5116</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-tide rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a href="mailto:kabsatlaunion@gmail.com" className="text-ocean hover:text-coral transition-colors text-sm">kabsatlaunion@gmail.com</a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="font-semibold text-gray-900 mb-3">Connect with us</p>
                <div className="flex gap-3 flex-wrap">
                  <a href="https://www.facebook.com/kabsatlaunion" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                    Facebook
                  </a>
                  <a href="https://instagram.com/kabsatlaunion" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3829.4!2d120.3244!3d16.6754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQwJzMxLjQiTiAxMjDCsDE5JzI3LjgiRQ!5e0!3m2!1sen!2sph!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kabsat La Union location map"
              />
              <div className="p-4">
                <p className="text-gray-700 text-sm">
                  <strong>Getting here:</strong> Located on the beachfront road in Barangay Urbiztondo, San Juan, La Union — 5 minutes from the main surf area and 3 hours from Manila via TPLEX.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-2">Send a Message</h2>
              <p className="text-gray-600 text-sm mb-6">General inquiries, event bookings, media requests — we read every message.</p>
              {contactStatus === 'success' ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Almost there!</h3>
                  <p className="text-gray-600">
                    Your email app should open with your message ready — just press send. If it didn&apos;t open, email us at{' '}
                    <a href="mailto:kabsatlaunion@gmail.com" className="text-ocean underline">kabsatlaunion@gmail.com</a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                  <div>
                    <label htmlFor="ct-name" className={labelClass}>Name *</label>
                    <input
                      id="ct-name"
                      type="text"
                      placeholder="Your name"
                      className={`${inputClass} ${contactErrors.name ? 'border-red-400' : ''}`}
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    />
                    {contactErrors.name && <p className={errorClass}>{contactErrors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="ct-email" className={labelClass}>Email *</label>
                    <input
                      id="ct-email"
                      type="email"
                      placeholder="your@email.com"
                      className={`${inputClass} ${contactErrors.email ? 'border-red-400' : ''}`}
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    />
                    {contactErrors.email && <p className={errorClass}>{contactErrors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="ct-message" className={labelClass}>Message *</label>
                    <textarea
                      id="ct-message"
                      rows={5}
                      placeholder="How can we help you?"
                      className={`${inputClass} ${contactErrors.message ? 'border-red-400' : ''}`}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    />
                    {contactErrors.message && <p className={errorClass}>{contactErrors.message}</p>}
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-ocean hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-colors duration-200"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
