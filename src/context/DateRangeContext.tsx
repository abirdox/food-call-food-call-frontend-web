import { addDays, addMonths, addWeeks, addYears, endOfDay, endOfMonth, endOfWeek, endOfYear, startOfDay, startOfMonth, startOfWeek, startOfYear } from 'date-fns';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { DateRange } from '../components/DateRangeSelector';

export type Range = "Day" | "Week" | "Month" | "Year";
export const ranges: Range[] = ["Day", "Week", "Month", "Year"];

interface DateRangeContextType {
  selectedRange: Range
  setSelectedRange: React.Dispatch<React.SetStateAction<Range>>
  counter: number
  setCounter: React.Dispatch<React.SetStateAction<number>>
  dateRange: DateRange
  setDateRange: React.Dispatch<React.SetStateAction<DateRange>>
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
    const [dateRange, setDateRange] = useState({
      start: startOfDay(new Date()),
      end: endOfDay(new Date())
    });
  
    useEffect(() => {
      if (selectedRange == 'Day') {
        setDateRange({
          start: startOfDay(addDays(new Date(), counter)),
          end: endOfDay(addDays(new Date(), counter))
        })
      }
      else if (selectedRange == 'Week') {
        setDateRange({
          start: startOfWeek(addWeeks(new Date(), counter)),
          end: endOfWeek(addWeeks(new Date(), counter))
        })
      }
      else if (selectedRange == 'Month') {
        setDateRange({
          start: startOfMonth(addMonths(new Date(), counter)),
          end: endOfMonth(addMonths(new Date(), counter))
        })
      }
      else if (selectedRange == 'Year') {
        setDateRange({
          start: startOfYear(addYears(new Date(), counter)),
          end: endOfYear(addYears(new Date(), counter))
        })
      }
    }, [selectedRange, counter])

  const value = {
    selectedRange,
    setSelectedRange,
    counter,
    setCounter,
    dateRange, 
    setDateRange
  };

  return (
    <DateRangeContext.Provider value={value}>
      {children}
    </DateRangeContext.Provider>
  );
};