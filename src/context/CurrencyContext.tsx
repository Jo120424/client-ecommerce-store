import React, { createContext, useContext, useState, useEffect } from "react";
import { BRAND_CONFIG, CurrencyConfig } from "../config/brand";

interface CurrencyContextType {
  currentCurrency: CurrencyConfig;
  setCurrencyByCode: (code: string) => void;
  formatPrice: (amountInINR: number) => string;
  currencies: CurrencyConfig[];
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentCurrency, setCurrentCurrency] = useState<CurrencyConfig>(() => {
    const saved = localStorage.getItem("vanya_currency");
    if (saved) {
      const found = BRAND_CONFIG.currencies.find((c) => c.code === saved);
      if (found) return found;
    }
    return BRAND_CONFIG.currencies[0]; // Default INR
  });

  useEffect(() => {
    localStorage.setItem("vanya_currency", currentCurrency.code);
  }, [currentCurrency]);

  const setCurrencyByCode = (code: string) => {
    const found = BRAND_CONFIG.currencies.find((c) => c.code === code);
    if (found) {
      setCurrentCurrency(found);
    }
  };

  const formatPrice = (amountInINR: number): string => {
    if (currentCurrency.code === "INR") {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
      }).format(amountInINR);
    }

    const converted = amountInINR * currentCurrency.rate;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currentCurrency.code,
      maximumFractionDigits: 0
    }).format(converted);
  };

  return (
    <CurrencyContext.Provider
      value={{
        currentCurrency,
        setCurrencyByCode,
        formatPrice,
        currencies: BRAND_CONFIG.currencies
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
};
