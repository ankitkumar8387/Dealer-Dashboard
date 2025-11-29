import React from 'react';

const DealerPreviewCard = ({ dealer }) => {
  if (!dealer) {
    return (
      <div className="preview-card">
        <div className="preview-header">
          <div>
            <div className="preview-title">Dealer preview</div>
            <div className="preview-meta">Submit the form to see a live preview.</div>
          </div>
        </div>
      </div>
    );
  }

  const initials =
    dealer.name && dealer.name.trim().length
      ? dealer.name
          .split(' ')
          .slice(0, 2)
          .map((p) => p[0])
          .join('')
          .toUpperCase()
      : 'DL';

  return (
    <div className="preview-card">
      <div className="preview-header">
        <div>
          <div className="preview-title">{dealer.name}</div>
          <div className="preview-meta">{dealer.email}</div>
        </div>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            background:
              'radial-gradient(circle at 20% 20%, rgba(59,130,246,1), rgba(22,163,74,1))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: '#0b1120'
          }}
        >
          {initials}
        </div>
      </div>
      <div
        style={{
          marginTop: 8,
          borderRadius: 10,
          padding: '0.55rem 0.6rem',
          background: 'rgba(15,23,42,0.9)',
          border: '1px dashed rgba(55,65,81,0.9)',
          display: 'flex',
          flexDirection: 'column',
          gap: 4
        }}
      >
        <div className="preview-row">
          <span className="preview-label">Address</span>
          <span className="preview-value">{dealer.address}</span>
        </div>
        <div className="preview-row">
          <span className="preview-label">Phone</span>
          <span className="preview-value">{dealer.phone}</span>
        </div>
        <div className="preview-row">
          <span className="preview-label">Hours</span>
          <span className="preview-value">{dealer.hours}</span>
        </div>
      </div>
    </div>
  );
};

export default DealerPreviewCard;
