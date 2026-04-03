import React, { createContext, useContext, useState } from "react";

type LocationContextType = {
  location: string;
  setLocation: (value: string) => void;
};

const LocationContext = createContext<LocationContextType>({
  location: "",
  setLocation: () => {},
});

export const LocationProvider = ({ children }: any) => {
  const [location, setLocation] = useState("");

  return (
    <LocationContext.Provider value={{ location, setLocation }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);