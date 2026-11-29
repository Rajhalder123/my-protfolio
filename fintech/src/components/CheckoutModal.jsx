import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Mail,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  FileText,
  Building,
  User,
  MessageSquare,
  Link2,
  Edit3
} from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('direct'); // 'direct' | 'google-form'

  // Persistent Google Form URL from localStorage
  const [googleFormUrl, setGoogleFormUrl] = useState(() => {
    try {
      return localStorage.getItem('raj_google_form_url') || '';
    } catch {
      return '';
    }
  });

  const [inputUrl, setInputUrl] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    roleType: 'Full-Time FinTech / CRM Engineering Role',
    message: ''
  });

  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const officialEmail = 'rajhalder.dev@gmail.com';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const constructEmailBody = () => {
    return `Name: ${formData.name || 'Not specified'}
Company: ${formData.company || 'Not specified'}
Work Email: ${formData.email || 'Not specified'}
Inquiry Focus: ${formData.roleType}

Project Scope & Requirements:
${formData.message || 'Architecture review & technical discussion'}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `[Engineering Inquiry] ${formData.name} - ${formData.company} (${formData.roleType})`
    );
    const body = encodeURIComponent(constructEmailBody());

    // Copy formatted details to clipboard
    try {
      navigator.clipboard.writeText(constructEmailBody());
    } catch {
      // Fallback gracefully
    }

    // Open user's email client directly targeted at official email
    window.location.href = `mailto:${officialEmail}?subject=${subject}&body=${body}`;

    setIsSubmitted(true);
  };

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(officialEmail);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2400);
    } catch {
      // Fallback
    }
  };

  const handleSaveGoogleFormUrl = (e) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;

    let cleanUrl = inputUrl.trim();
    // Ensure embedded mode parameter
    if (!cleanUrl.includes('embedded=true')) {
      cleanUrl += cleanUrl.includes('?') ? '&embedded=true' : '?embedded=true';
    }

    try {
      localStorage.setItem('raj_google_form_url', cleanUrl);
    } catch {
      // Ignore localStorage errors
    }
    setGoogleFormUrl(cleanUrl);
  };

  const handleClearGoogleFormUrl = () => {
    try {
      localStorage.removeItem('raj_google_form_url');
    } catch {
      // Ignore
    }
    setGoogleFormUrl('');
    setInputUrl('');
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleResetAndClose}>
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: activeTab === 'google-form' && googleFormUrl ? '740px' : '620px', transition: 'max-width 0.3s ease' }}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Mail size={20} style={{ color: 'var(--brand)' }} />
            <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>
              Engineering Inquiry &amp; Architecture Request
            </h3>
          </div>
          <button className="modal-close-btn" onClick={handleResetAndClose} aria-label="Close modal">
            <X size={22} />
          </button>
        </div>

        {/* Tab Switcher: Direct Intake vs Live Google Form */}
        <div
          style={{
            display: 'flex',
            background: 'var(--light-accent)',
            borderBottom: '1px solid var(--border-color)',
            padding: '4px 20px 0 20px',
            gap: '8px'
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('direct')}
            style={{
              padding: '10px 16px',
              border: 'none',
              background: 'transparent',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.86rem',
              fontWeight: 700,
              color: activeTab === 'direct' ? 'var(--brand)' : 'var(--text-muted)',
              borderBottom: activeTab === 'direct' ? '2px solid var(--brand)' : '2px solid transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Mail size={14} />
            <span>Direct Intake Form</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('google-form')}
            style={{
              padding: '10px 16px',
              border: 'none',
              background: 'transparent',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.86rem',
              fontWeight: 700,
              color: activeTab === 'google-form' ? 'var(--brand)' : 'var(--text-muted)',
              borderBottom: activeTab === 'google-form' ? '2px solid var(--brand)' : '2px solid transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <FileText size={14} />
            <span>Live Google Form</span>
          </button>
        </div>

        <div className="modal-body" style={{ padding: '24px 28px' }}>
          {/* TAB 1: DIRECT EMAIL INTAKE */}
          {activeTab === 'direct' && (
            <div>
              {!isSubmitted ? (
                <div>
                  {/* Direct Channel Banner */}
                  <div
                    style={{
                      background: 'var(--light-accent)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '14px 18px',
                      marginBottom: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '10px'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.86rem', fontWeight: 700, color: 'var(--ink)' }}>
                        <ShieldCheck size={15} style={{ color: 'var(--brand)' }} />
                        <span>Direct Channel · Raj Halder</span>
                      </div>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
                        Official Email: <strong style={{ color: 'var(--ink)' }}>{officialEmail}</strong> · 15-Day Notice
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="btn btn-outline btn-sm"
                      style={{ padding: '4px 12px', fontSize: '0.76rem', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                    >
                      {isCopied ? <Check size={13} /> : <Copy size={13} />}
                      <span>{isCopied ? 'Copied' : 'Copy Email'}</span>
                    </button>
                  </div>

                  {/* Inquiry Intake Form */}
                  <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <User size={13} style={{ color: 'var(--brand)' }} />
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="e.g. David Chen"
                          value={formData.name}
                          onChange={handleChange}
                          className="form-input"
                        />
                      </div>

                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Mail size={13} style={{ color: 'var(--brand)' }} />
                          Work Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="e.g. david@brokerage.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '14px' }}>
                      <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Building size={13} style={{ color: 'var(--brand)' }} />
                        Organization / Brokerage / Firm *
                      </label>
                      <input
                        type="text"
                        name="company"
                        required
                        placeholder="e.g. Apex Liquidity / YoForex Partner"
                        value={formData.company}
                        onChange={handleChange}
                        className="form-input"
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: '14px' }}>
                      <label className="form-label">Engagement Focus *</label>
                      <select
                        name="roleType"
                        value={formData.roleType}
                        onChange={handleChange}
                        className="form-select"
                      >
                        <option value="Full-Time FinTech / CRM Engineering Role">Full-Time FinTech / CRM Engineering Role</option>
                        <option value="MetaTrader 5 (MT5) Bridge & Liquidity Gateway">MetaTrader 5 (MT5) Bridge &amp; Liquidity Gateway</option>
                        <option value="Multi-Tenant Broker CRM Platform Architecture">Multi-Tenant Broker CRM Platform Architecture</option>
                        <option value="Prop-Firm Evaluation Engine & Risk Platform">Prop-Firm Evaluation Engine &amp; Risk Platform</option>
                        <option value="Technical Leadership / Acting CTO Consultation">Technical Leadership / Acting CTO Consultation</option>
                      </select>
                    </div>

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                      <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <MessageSquare size={13} style={{ color: 'var(--brand)' }} />
                        Project Scope &amp; Technical Requirements *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="Briefly describe your requirements, infrastructure stack, hiring timeline, or architecture blueprint request..."
                        value={formData.message}
                        onChange={handleChange}
                        className="form-textarea"
                        style={{ resize: 'vertical' }}
                      />
                    </div>

                    {/* Primary Submit Button */}
                    <button
                      type="submit"
                      className="btn btn-brand btn-lg"
                      style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '1rem', padding: '14px 20px' }}
                    >
                      <Send size={16} />
                      <span>Send Inquiry to {officialEmail}</span>
                    </button>

                    {/* Quick Gmail compose link */}
                    <div style={{ marginTop: '14px', textAlign: 'center' }}>
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${officialEmail}&su=${encodeURIComponent('[Engineering Inquiry] FinTech Architecture Consultation')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '5px', textDecoration: 'none' }}
                      >
                        <FileText size={13} />
                        <span>Prefer direct Gmail? <strong>Open compose in Gmail</strong></span>
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  </form>
                </div>
              ) : (
                /* Confirmation View */
                <div style={{ textAlign: 'center', padding: '16px 0' }}>
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      background: 'rgba(154, 168, 58, 0.15)',
                      color: 'var(--brand)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px auto'
                    }}
                  >
                    <CheckCircle2 size={38} />
                  </div>

                  <h3 style={{ fontSize: '1.35rem', color: 'var(--ink)', fontWeight: 800, marginBottom: '6px' }}>
                    Inquiry Formatted &amp; Prepared
                  </h3>

                  <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', marginBottom: '20px', lineHeight: 1.5 }}>
                    Your engineering inquiry has been addressed to <strong>{officialEmail}</strong>. A copy of the details has also been saved to your clipboard.
                  </p>

                  <div
                    style={{
                      background: 'var(--light-accent)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '16px',
                      textAlign: 'left',
                      marginBottom: '22px',
                      fontSize: '0.85rem'
                    }}
                  >
                    <div style={{ marginBottom: '6px' }}><strong>Contact:</strong> {formData.name} ({formData.email})</div>
                    <div style={{ marginBottom: '6px' }}><strong>Organization:</strong> {formData.company}</div>
                    <div style={{ marginBottom: '6px' }}><strong>Focus:</strong> {formData.roleType}</div>
                    <div style={{ marginBottom: '6px' }}><strong>Destination:</strong> {officialEmail}</div>
                    <div><strong>SLA:</strong> Direct reply within 24 hours</div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <a
                      href={`mailto:${officialEmail}?subject=${encodeURIComponent(`[Engineering Inquiry] ${formData.name} - ${formData.company}`)}&body=${encodeURIComponent(constructEmailBody())}`}
                      className="btn btn-brand"
                      style={{ flex: 1, minWidth: '180px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                    >
                      <Mail size={15} />
                      <span>Open in Mail Client</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="btn btn-outline"
                      style={{ flex: 1, minWidth: '140px' }}
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: LIVE GOOGLE FORM */}
          {activeTab === 'google-form' && (
            <div>
              {googleFormUrl ? (
                <div>
                  <div
                    style={{
                      background: 'var(--light-accent)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '8px 14px',
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.78rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--ink)' }}>
                      <CheckCircle2 size={13} style={{ color: 'var(--brand)' }} />
                      <span>Live Embedded Google Form Connected</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleClearGoogleFormUrl}
                      className="btn btn-outline btn-sm"
                      style={{ padding: '2px 8px', fontSize: '0.72rem' }}
                    >
                      Change Link
                    </button>
                  </div>

                  <div
                    style={{
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      border: '1px solid var(--border-color)',
                      background: '#ffffff'
                    }}
                  >
                    <iframe
                      src={googleFormUrl}
                      width="100%"
                      height="520"
                      frameBorder="0"
                      marginHeight="0"
                      marginWidth="0"
                      title="Google Form Real-Time Intake"
                      style={{ border: 'none', display: 'block' }}
                    >
                      Loading Google Form...
                    </iframe>
                  </div>
                </div>
              ) : (
                /* Google Form Connection & Setup */
                <div style={{ textAlign: 'center', padding: '20px 10px' }}>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      background: 'rgba(154, 168, 58, 0.12)',
                      color: 'var(--brand)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 14px auto'
                    }}
                  >
                    <FileText size={28} />
                  </div>

                  <h4 style={{ color: 'var(--ink)', fontSize: '1.2rem', fontWeight: 800, marginBottom: '6px' }}>
                    Connect Your Real Live Google Form
                  </h4>

                  <p style={{ fontSize: '0.86rem', color: 'var(--text-body)', maxWidth: '460px', margin: '0 auto 20px auto', lineHeight: 1.55 }}>
                    Paste your Google Form link below to embed it live inside this modal. Submissions will automatically log directly into your Google Sheets and notify <strong>{officialEmail}</strong>.
                  </p>

                  <form onSubmit={handleSaveGoogleFormUrl} style={{ maxWidth: '500px', margin: '0 auto 22px auto' }}>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                      <input
                        type="url"
                        required
                        placeholder="https://docs.google.com/forms/d/e/.../viewform"
                        value={inputUrl}
                        onChange={(e) => setInputUrl(e.target.value)}
                        className="form-input"
                        style={{ flex: 1, fontSize: '0.84rem' }}
                      />
                      <button
                        type="submit"
                        className="btn btn-brand btn-sm"
                        style={{ padding: '8px 18px', whiteSpace: 'nowrap' }}
                      >
                        Embed Live
                      </button>
                    </div>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Supports standard Google Forms viewform and forms.gle links.
                    </span>
                  </form>

                  <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                    <a
                      href="https://docs.google.com/forms/create"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}
                    >
                      <Edit3 size={13} />
                      <span>Create Form in Google Drive ({officialEmail})</span>
                      <ExternalLink size={11} />
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveTab('direct')}
                      className="btn btn-brand btn-sm"
                      style={{ fontSize: '0.8rem' }}
                    >
                      <span>Use Direct Email Intake</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
