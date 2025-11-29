import React, { useMemo, useState } from 'react';
import useDealers from '../../hooks/useDealers';
import DealerFilters from './DealerFilters';
import DealerTable from './DealerTable';
import Pagination from './Pagination';
import DealerForm from '../dealers/DealerForm';
import DealerPreviewCard from '../dealers/DealerPreviewCard';
import Modal from '../ui/Modal';
import { PAGE_SIZE } from '../../utils/constants';

const DealerDashboard = () => {
  const { dealers, loading, apiError, addDealer, updateDealerById } = useDealers();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);
  const [previewData, setPreviewData] = useState(null);

  const [viewModalDealer, setViewModalDealer] = useState(null);
  const [editModalDealer, setEditModalDealer] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [editErrors, setEditErrors] = useState({});

  const filteredAndSorted = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    let list = dealers;

    if (query) {
      list = list.filter((d) => {
        return (
          d.name.toLowerCase().includes(query) ||
          (d.location && d.location.toLowerCase().includes(query))
        );
      });
    }

    if (statusFilter) {
      list = list.filter((d) => d.status === statusFilter);
    }

    list = [...list].sort((a, b) => {
      const na = a.name.toLowerCase();
      const nb = b.name.toLowerCase();
      if (na < nb) return sortAsc ? -1 : 1;
      if (na > nb) return sortAsc ? 1 : -1;
      return 0;
    });

    return list;
  }, [dealers, searchTerm, statusFilter, sortAsc]);

  const total = filteredAndSorted.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const paged = useMemo(() => {
    const startIndex = (page - 1) * PAGE_SIZE;
    return filteredAndSorted.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredAndSorted, page]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setPage(1);
  };

  const handleToggleSort = () => {
    setSortAsc((prev) => !prev);
  };

  const handlePageChange = (next) => {
    setPage(next);
  };

  const handleAddDealerSubmit = async (data) => {
    const payload = {
      name: data.name,
      address: data.address,
      email: data.email,
      phone: data.phone,
      hours: data.hours,
      status: 'active',
      location: data.address.split(',').slice(-2).join(',').trim() || 'N/A',
      contact: data.phone
    };
    const created = await addDealer(payload);
    setPreviewData(created);
  };

  const openViewModal = (dealer) => {
    setViewModalDealer(dealer);
  };

  const openEditModal = (dealer) => {
    setEditModalDealer(dealer);
    setEditForm({
      name: dealer.name || '',
      address: dealer.address || '',
      email: dealer.email || '',
      phone: dealer.phone || '',
      hours: dealer.hours || ''
    });
    setEditErrors({});
  };

  const closeViewModal = () => setViewModalDealer(null);
  const closeEditModal = () => {
    setEditModalDealer(null);
    setEditForm(null);
    setEditErrors({});
  };

  const validateEdit = () => {
    const errors = {};
    if (!editForm.name.trim()) errors.name = 'Required';
    if (!editForm.address.trim()) errors.address = 'Required';
    if (!editForm.email.trim()) errors.email = 'Required';
    if (!editForm.phone.trim()) errors.phone = 'Required';
    if (!editForm.hours.trim()) errors.hours = 'Required';
    setEditErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleEditChange = (field) => (e) => {
    const value = e.target.value;
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleEditSubmit = async () => {
    if (!validateEdit()) return;
    const updatedPayload = {
      ...editModalDealer,
      ...editForm,
      contact: editForm.phone
    };
    await updateDealerById(editModalDealer.id, updatedPayload);
    setPreviewData(updatedPayload);
    closeEditModal();
  };

  return (
    <>
      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Dealer List</h2>
            <p className="card-subtitle">
              Search, filter, sort, and manage dealer records with inline actions.
            </p>
          </div>
          {apiError && (
            <span
              style={{
                fontSize: '0.72rem',
                color: '#fbbf24',
                maxWidth: 260,
                textAlign: 'right'
              }}
            >
              {apiError}
            </span>
          )}
        </div>

        <DealerFilters
          searchTerm={searchTerm}
          statusFilter={statusFilter}
          onSearchChange={handleSearchChange}
          onStatusChange={handleStatusChange}
          onAddDealerClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
        />

        {loading ? (
          <div style={{ padding: '1rem 0.75rem', fontSize: '0.85rem' }}>
            Loading dealers...
          </div>
        ) : (
          <>
            <DealerTable
              dealers={paged}
              sortAsc={sortAsc}
              onToggleSort={handleToggleSort}
              onViewDealer={openViewModal}
              onEditDealer={openEditModal}
            />
            <Pagination total={total} page={page} onPageChange={handlePageChange} />
          </>
        )}
      </section>

      <section className="cards-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Dealer Profile Form</h2>
              <p className="card-subtitle">
                Capture dealer profile details with validation and live preview.
              </p>
            </div>
          </div>
          <DealerForm onSubmit={handleAddDealerSubmit} />
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Profile Preview</h2>
              <p className="card-subtitle">
                Submitted dealer details appear here as a preview card.
              </p>
            </div>
          </div>
          <DealerPreviewCard dealer={previewData} />
        </div>
      </section>

      <Modal
        isOpen={Boolean(viewModalDealer)}
        title="Dealer Details"
        onClose={closeViewModal}
        primaryAction={{
          label: 'Close',
          onClick: closeViewModal
        }}
      >
        {viewModalDealer && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0,1fr))',
              gap: '0.4rem'
            }}
          >
            <div>
              <div className="form-label">Dealer Name</div>
              <div style={{ fontSize: '0.85rem' }}>{viewModalDealer.name}</div>
            </div>
            <div>
              <div className="form-label">Location</div>
              <div style={{ fontSize: '0.85rem' }}>{viewModalDealer.location}</div>
            </div>
            <div>
              <div className="form-label">Contact</div>
              <div style={{ fontSize: '0.85rem' }}>{viewModalDealer.contact}</div>
            </div>
            <div>
              <div className="form-label">Status</div>
              <div style={{ fontSize: '0.85rem' }}>{viewModalDealer.status}</div>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <div className="form-label">Address</div>
              <div style={{ fontSize: '0.85rem' }}>{viewModalDealer.address}</div>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(editModalDealer)}
        title="Edit Dealer"
        onClose={closeEditModal}
        primaryAction={{
          label: 'Save changes',
          onClick: handleEditSubmit
        }}
        secondaryAction={{
          label: 'Cancel',
          onClick: closeEditModal
        }}
      >
        {editForm && (
          <div className="form-grid">
            <div className="form-field">
              <label className="form-label">Dealer Name *</label>
              <input
                value={editForm.name}
                onChange={handleEditChange('name')}
                style={{
                  width: '100%',
                  padding: '0.45rem 0.6rem',
                  fontSize: '0.8rem',
                  borderRadius: 999,
                  border: '1px solid rgba(55,65,81,0.9)',
                  background: 'rgba(15,23,42,0.96)',
                  color: '#e5e7eb',
                  outline: 'none'
                }}
              />
              {editErrors.name && <span className="form-error">{editErrors.name}</span>}
            </div>
            <div className="form-field">
              <label className="form-label">Email *</label>
              <input
                type="email"
                value={editForm.email}
                onChange={handleEditChange('email')}
                style={{
                  width: '100%',
                  padding: '0.45rem 0.6rem',
                  fontSize: '0.8rem',
                  borderRadius: 999,
                  border: '1px solid rgba(55,65,81,0.9)',
                  background: 'rgba(15,23,42,0.96)',
                  color: '#e5e7eb',
                  outline: 'none'
                }}
              />
              {editErrors.email && <span className="form-error">{editErrors.email}</span>}
            </div>
            <div className="form-field">
              <label className="form-label">Phone *</label>
              <input
                value={editForm.phone}
                onChange={handleEditChange('phone')}
                style={{
                  width: '100%',
                  padding: '0.45rem 0.6rem',
                  fontSize: '0.8rem',
                  borderRadius: 999,
                  border: '1px solid rgba(55,65,81,0.9)',
                  background: 'rgba(15,23,42,0.96)',
                  color: '#e5e7eb',
                  outline: 'none'
                }}
              />
              {editErrors.phone && <span className="form-error">{editErrors.phone}</span>}
            </div>
            <div className="form-field">
              <label className="form-label">Operating Hours *</label>
              <input
                value={editForm.hours}
                onChange={handleEditChange('hours')}
                style={{
                  width: '100%',
                  padding: '0.45rem 0.6rem',
                  fontSize: '0.8rem',
                  borderRadius: 999,
                  border: '1px solid rgba(55,65,81,0.9)',
                  background: 'rgba(15,23,42,0.96)',
                  color: '#e5e7eb',
                  outline: 'none'
                }}
              />
              {editErrors.hours && <span className="form-error">{editErrors.hours}</span>}
            </div>
            <div className="form-field" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Address *</label>
              <textarea
                value={editForm.address}
                onChange={handleEditChange('address')}
                rows={3}
                style={{
                  width: '100%',
                  padding: '0.55rem 0.6rem',
                  fontSize: '0.8rem',
                  borderRadius: 12,
                  border: '1px solid rgba(55,65,81,0.9)',
                  background: 'rgba(15,23,42,0.96)',
                  color: '#e5e7eb',
                  resize: 'vertical',
                  outline: 'none'
                }}
              />
              {editErrors.address && <span className="form-error">{editErrors.address}</span>}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};

export default DealerDashboard;
