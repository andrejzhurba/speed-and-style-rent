import { useState, useEffect } from 'react';
import { dataService } from '@/lib/data-service';

export const useData = () => {
  const [cars, setCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshCars = async () => {
    try {
      const data = await dataService.fetchCars();
      console.log("Данные из Supabase (все машины):", data);
      setCars(data || []);
    } catch (e) {
      console.error("Ошибка загрузки из БД:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshCars();
  }, []);

  return { cars, loading, refreshCars };
};
