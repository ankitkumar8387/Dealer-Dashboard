import React from 'react';
import Button from '../ui/Button';

const getStatusClass = (status) => {
  if (status === 'active') return 'status-pill status-active';
  if (status === 'pending') return 'status-pill status-pending';
  return 'status-pill status-inactive';
};

const DealerTable = ({ dealers, sortAsc, onToggleSort, onViewDealer, onEditDealer }) => {
  return (
    <div className="table-wrapper">
      <div className="table-scroll">
        <table className="dealer-table">
          <thead>
            <tr>
              <th>
                <button
                  type="button"
                  onClick={onToggleSort}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: '0.8rem',
                    padding: 0
                  }}
                >
                  Dealer Name
                  <span style={{ fontSize: '0.7rem', color: '#9ca3af' }}>
                    {sortAsc ? '▲' : '▼'}
                  </span>
                </button>
              </th>
              <th>Location</th>
              <th>Contact</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {dealers.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '0.9rem 0.75rem' }}>
                  No dealers found.
                </td>
              </tr>
            ) : (
              dealers.map((dealer) => (
                <tr key={dealer.id}>
                  <td>{dealer.name}</td>
                  <td>{dealer.location}</td>
                  <td>{dealer.contact}</td>
                  <td>
                    <span className={getStatusClass(dealer.status)}>{dealer.status}</span>
                  </td>
                  <td className="actions-cell">
                    <Button size="sm" variant="outline" onClick={() => onViewDealer(dealer)}>
                      View
                    </Button>
                    <Button size="sm" variant="subtle" onClick={() => onEditDealer(dealer)}>
                      Edit
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DealerTable;
