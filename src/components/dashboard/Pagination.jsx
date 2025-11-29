import React from 'react';
import { PAGE_SIZE } from '../../utils/constants';

const Pagination = ({ total, page, onPageChange }) => {
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const start = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(total, page * PAGE_SIZE);

  const pages = [];
  for (let p = 1; p <= totalPages; p += 1) {
    pages.push(p);
  }

  return (
    <div className="pagination-root">
      <div className="pagination-info">
        <span>Showing</span>
        <span>
          {start} - {end}
        </span>
        <span>of {total}</span>
      </div>
      <div className="pagination-controls">
        <button
          type="button"
          className="pagination-button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          Prev
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            className={`pagination-page ${p === page ? 'active' : ''}`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          className="pagination-button"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
