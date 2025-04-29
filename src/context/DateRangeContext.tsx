import React, { createContext, useContext, useState } from 'react';

export type Range = "Day" | "Week" | "Month" | "Year";
export const ranges: Range[] = ["Day", "Week", "Month", "Year"];

interface DateRangeContextType {
  selectedRange: Range
  setSelectedRange: React.Dispatch<React.SetStateAction<Range>>
  counter: number
  setCounter: React.Dispatch<React.SetStateAction<number>>
}

const DateRangeContext = createContext<DateRangeContextType | undefined>(undefined);

export const useDateRange = () => {
  const context = useContext(DateRangeContext);
  if (context === undefined) {
    throw new Error('useDateRange must be used within an DateRangeProvider');
  }
  return context;
};

interface DateRangeProviderProps {
  children: React.ReactNode;
}

export const DateRangeProvider: React.FC<DateRangeProviderProps> = ({ children }) => {

  const [selectedRange, setSelectedRange] = useState<Range>('Day');
  const [counter, setCounter] = useState<number>(0);

  const value = {
    selectedRange,
    setSelectedRange,
    counter,
    setCounter
  };

  return (
    <DateRangeContext.Provider value={value}>
      {children}
    </DateRangeContext.Provider>
  );
};