import { useState, useEffect } from 'react';
import { dataService } from '@/lib/data-service';

export const useData = () => {
  const [cars, setCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshCars = async () => {
    try {
      const data = await dataService.fetchCars();
      setCars(data || []);
    } catch (e) {
      console.error("Error fetching cars:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshCars();
  }, []);

  return { cars, loading, refreshCars };
};
