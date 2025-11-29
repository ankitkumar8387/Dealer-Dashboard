import React from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { DEALER_STATUSES } from '../../utils/constants';

const DealerFilters = ({
  searchTerm,
  statusFilter,
  onSearchChange,
  onStatusChange,
  onAddDealerClick
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '0.65rem'
      }}
    >
      <div
        style={{
          display: 'flex',
          flex: '1 1 260px',
          gap: '0.5rem'
        }}
      >
        <div style={{ flex: 1 }}>
          <Input
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by dealer name or location..."
          />
        </div>
        <div style={{ width: 170 }}>
          <Select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            options={DEALER_STATUSES.filter((s) => s.value !== '')}
            placeholder="Filter by status"
          />
        </div>
      </div>
      <Button size="md" variant="primary" onClick={onAddDealerClick}>
        + Add Dealer
      </Button>
    </div>
  );
};

export default DealerFilters;
