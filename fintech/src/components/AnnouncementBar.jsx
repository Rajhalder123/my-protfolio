import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function AnnouncementBar({ onOpenCheckout }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <aside className="announcement-bar" aria-label="Professional Status Announcement">
      <div className="announcement-content">
        <span className="announcement-badge">PRODUCTION ACTIVE</span>
        <span>
          Full-Stack Engineer &amp; Acting CTO Responsibilities at <strong>YoForex</strong> · Open for FinTech &amp; CRM engineering roles
        </span>
        <button
          onClick={onOpenCheckout}
          className="btn btn-brand btn-sm"
          style={{ padding: '4px 14px', fontSize: '0.78rem' }}
        >
          Let's Connect
        </button>
      </div>

      <button
        onClick={() => setIsOpen(false)}
        className="announcement-close-btn"
        aria-label="Close announcement bar"
        title="Close announcement"
        type="button"
      >
        <X size={15} />
      </button>
    </aside>
  );
}
