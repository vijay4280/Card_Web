import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT_DETAILS, PRODUCT_CATEGORIES } from '../data/siteData';
import './ContactSection.css';

const INITIAL_VALUES = {
  name: '',
  phone: '',
  email: '',
  category: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone number.';
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.category) {
    errors.category = 'Please choose an interest or product category.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please tell us a little about your custom deck requirements.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please include at least 10 characters in your message.';
  }

  return errors;
}

export function ContactSection() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const paramCategory = searchParams.get('category') || '';
  const paramBrand = searchParams.get('brand') || '';

  useEffect(() => {
    if (!paramCategory) return;
    setSubmittedData(null);
    setValues((prev) => ({
      ...prev,
      category: paramCategory,
      message:
        !prev.message.trim() && paramBrand
          ? `Interested in a custom deck similar to the ${paramBrand} showcase.`
          : prev.message,
    }));
    setErrors((prev) => ({ ...prev, category: undefined }));
  }, [paramCategory, paramBrand]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      const nextErrors = validateFields(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateFields(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateFields(values);
    setTouched({
      name: true,
      phone: true,
      email: true,
      category: true,
      message: true,
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedData({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      category: values.category,
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
    setTouched({});
    setErrors({});
  };

  const handleReset = () => {
    setSubmittedData(null);
    setValues(INITIAL_VALUES);
    setTouched({});
    setErrors({});
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-info">
          <p className="section-eyebrow">Contact &amp; Enquiry</p>
          <h2 className="section-title">
            Start a Conversation About Your Custom Deck.
          </h2>
          <p className="contact-intro">
            Share your deck concept, target category, or packaging idea. Our team at{' '}
            {CONTACT_DETAILS.company} will review your enquiry and follow up with next
            steps.
          </p>

          <dl className="contact-details">
            <div className="contact-detail-item">
              <dt className="contact-detail-label">
                <MapPin size={18} aria-hidden="true" />
                <span>Manufacturing Facility</span>
              </dt>
              <dd className="contact-detail-value">{CONTACT_DETAILS.address}</dd>
            </div>

            <div className="contact-detail-item">
              <dt className="contact-detail-label">
                <Mail size={18} aria-hidden="true" />
                <span>Email</span>
              </dt>
              <dd className="contact-detail-value">
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="contact-link">
                  {CONTACT_DETAILS.email}
                </a>
              </dd>
            </div>

            <div className="contact-detail-item">
              <dt className="contact-detail-label">
                <Phone size={18} aria-hidden="true" />
                <span>Phone</span>
              </dt>
              <dd className="contact-detail-value contact-phones">
                {CONTACT_DETAILS.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                    className="contact-link"
                  >
                    {phone}
                  </a>
                ))}
              </dd>
            </div>

            <div className="contact-detail-item">
              <dt className="contact-detail-label">
                <Clock size={18} aria-hidden="true" />
                <span>Working Hours</span>
              </dt>
              <dd className="contact-detail-value">{CONTACT_DETAILS.hours}</dd>
            </div>
          </dl>
        </div>

        <div className="contact-card">
          {submittedData ? (
            <div className="enquiry-success" role="status" aria-live="polite">
              <div className="enquiry-success__icon" aria-hidden="true">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="enquiry-success__title">Enquiry Received</h3>
              <p className="enquiry-success__text">
                Thank you, <strong>{submittedData.name}</strong>. Your custom card
                enquiry for <strong>{submittedData.category}</strong> has been validated
                and recorded in this preview.
              </p>

              <dl className="enquiry-summary">
                <div>
                  <dt>Email</dt>
                  <dd>{submittedData.email}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{submittedData.phone}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{submittedData.category}</dd>
                </div>
              </dl>

              <p className="enquiry-success__note">
                This static demo validates and confirms enquiries locally. For direct
                production quotes, reach out via {CONTACT_DETAILS.email}.
              </p>

              <button
                type="button"
                className="btn btn-outline"
                onClick={handleReset}
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <h3 className="enquiry-form__title">Send an Enquiry</h3>
              <p className="enquiry-form__subtitle">
                All fields marked with <span aria-hidden="true">*</span> are required.
              </p>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="enquiry-name" className="form-label">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Aarav Sharma"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                    required
                  />
                  {errors.name && (
                    <p id="error-name" className="form-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-phone" className="form-label">
                    Phone Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="e.g. +91 98100 00000"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                    required
                  />
                  {errors.phone && (
                    <p id="error-phone" className="form-error" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="enquiry-email" className="form-label">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    required
                  />
                  {errors.email && (
                    <p id="error-email" className="form-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-category" className="form-label">
                    Interest / Category <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="enquiry-category"
                    name="category"
                    value={values.category}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={errors.category ? 'error-category' : undefined}
                    className={`form-input form-select ${errors.category ? 'form-input--error' : ''}`}
                    required
                  >
                    <option value="">Select a category</option>
                    {PRODUCT_CATEGORIES.map((category) => (
                      <option key={category.id} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                    <option value="Custom / Other Enquiry">Custom / Other Enquiry</option>
                  </select>
                  {errors.category && (
                    <p id="error-category" className="form-error" role="alert">
                      {errors.category}
                    </p>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-message" className="form-label">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  placeholder="Share your preferred card category, custom box or artwork ideas, and project timeline..."
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`form-input form-textarea ${errors.message ? 'form-input--error' : ''}`}
                  required
                />
                {errors.message && (
                  <p id="error-message" className="form-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-primary enquiry-submit">
                <Send size={17} aria-hidden="true" />
                <span>Submit Enquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
