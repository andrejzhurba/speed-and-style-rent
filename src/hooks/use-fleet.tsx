import React, { createContext, useContext, useState, useEffect } from "react";
import { cars as initialCars, type Car } from "@/data/cars";

interface FleetContextType {
  cars: Car[];
  addCar: (car: Car) => void;
  updateCar: (car: Car) => void;
  deleteCar: (id: string) => void;
  reorderCars: (newCars: Car[]) => void;
}

const FleetContext = createContext<FleetContextType | undefined>(undefined);

export const FleetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cars, setCars] = useState<Car[]>(() => {
    const saved = localStorage.getItem("fleet_data");
    return saved ? JSON.parse(saved) : initialCars;
  });

  useEffect(() => {
    localStorage.setItem("fleet_data", JSON.stringify(cars));
  }, [cars]);

  const addCar = (car: Car) => {
    setCars((prev) => [...prev, car]);
  };

  const updateCar = (updatedCar: Car) => {
    setCars((prev) => prev.map((car) => (car.id === updatedCar.id ? updatedCar : car)));
  };

  const deleteCar = (id: string) => {
    setCars((prev) => prev.filter((car) => car.id !== id));
  };

  const reorderCars = (newCars: Car[]) => {
    setCars(newCars);
  };

  return (
    <FleetContext.Provider value={{ cars, addCar, updateCar, deleteCar, reorderCars }}>
      {children}
    </FleetContext.Provider>
  );
};

export const useFleet = () => {
  const context = useContext(FleetContext);
  if (context === undefined) {
    throw new Error("useFleet must be used within a FleetProvider");
  }
  return context;
};
