import { useEffect, useState } from 'react';
import { fetchDealers, updateDealer, createDealer } from '../api/dealerApi';

const fallbackSeed = [
  {
    id: 'D-1001',
    name: 'Metro Auto Hub',
    location: 'Mumbai, MH',
    contact: '+91-98765-00001',
    status: 'active',
    address: 'Plot 21, Andheri MIDC, Mumbai, MH',
    email: 'metrohub@example.com',
    phone: '+91-98765-00001',
    hours: '09:30 - 19:00'
  },
  {
    id: 'D-1002',
    name: 'Coastal Motors',
    location: 'Chennai, TN',
    contact: '+91-98765-00002',
    status: 'pending',
    address: 'OMR, Sholinganallur, Chennai, TN',
    email: 'coastal@example.com',
    phone: '+91-98765-00002',
    hours: '10:00 - 18:30'
  },
  {
    id: 'D-1003',
    name: 'Highway Wheels',
    location: 'Pune, MH',
    contact: '+91-98765-00003',
    status: 'inactive',
    address: 'NH-48, Wakad, Pune, MH',
    email: 'highway@example.com',
    phone: '+91-98765-00003',
    hours: '09:00 - 18:00'
  }
];

const useDealers = () => {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoading(true);
        setApiError(null);
        const data = await fetchDealers();
        if (!cancelled) {
          setDealers(data || []);
        }
      } catch (error) {
        if (!cancelled) {
          setApiError('Unable to reach dealer API, showing local sample data.');
          setDealers(fallbackSeed);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const addDealer = async (payload) => {
    try {
      const created = await createDealer(payload);
      setDealers((prev) => [...prev, created]);
      return created;
    } catch (error) {
      const local = {
        id: `D-${Date.now()}`,
        status: 'active',
        ...payload
      };
      setDealers((prev) => [...prev, local]);
      return local;
    }
  };

  const updateDealerById = async (id, partial) => {
    try {
      const updated = await updateDealer(id, partial);
      setDealers((prev) => prev.map((d) => (d.id === id ? updated : d)));
      return updated;
    } catch (error) {
      setDealers((prev) => prev.map((d) => (d.id === id ? { ...d, ...partial } : d)));
      return null;
    }
  };

  return {
    dealers,
    loading,
    apiError,
    addDealer,
    updateDealerById
  };
};

export default useDealers;
