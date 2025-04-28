import React from 'react';
import { Calendar } from 'lucide-react';
import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, subWeeks, subMonths, subYears, addWeeks, addMonths, addYears } from 'date-fns';

export type DateRange = {
  start: Date;
  end: Date;
};

export type DateRangeOption = {
  label: string;
  value: string;
  getRange: () => DateRange;
};

const dateRangeOptions: DateRangeOption[] = [
  {
    label: 'Today',
    value: 'today',
    getRange: () => ({
      start: startOfDay(new Date()),
      end: endOfDay(new Date())
    })
  },
  {
    label: 'This Week',
    value: 'this-week',
    getRange: () => ({
      start: startOfWeek(new Date()),
      end: endOfWeek(new Date())
    })
  },
  {
    label: 'Previous Week',
    value: 'prev-week',
    getRange: () => ({
      start: startOfWeek(subWeeks(new Date(), 1)),
      end: endOfWeek(subWeeks(new Date(), 1))
    })
  },
  {
    label: 'Next Week',
    value: 'next-week',
    getRange: () => ({
      start: startOfWeek(addWeeks(new Date(), 1)),
      end: endOfWeek(addWeeks(new Date(), 1))
    })
  },
  {
    label: 'This Month',
    value: 'this-month',
    getRange: () => ({
      start: startOfMonth(new Date()),
      end: endOfMonth(new Date())
    })
  },
  {
    label: 'Last Month',
    value: 'last-month',
    getRange: () => ({
      start: startOfMonth(subMonths(new Date(), 1)),
      end: endOfMonth(subMonths(new Date(), 1))
    })
  },
  {
    label: 'Previous Month',
    value: 'prev-month',
    getRange: () => ({
      start: startOfMonth(subMonths(new Date(), 2)),
      end: endOfMonth(subMonths(new Date(), 2))
    })
  },
  {
    label: 'This Year',
    value: 'this-year',
    getRange: () => ({
      start: startOfYear(new Date()),
      end: endOfYear(new Date())
    })
  },
  {
    label: 'Last Year',
    value: 'last-year',
    getRange: () => ({
      start: startOfYear(subYears(new Date(), 1)),
      end: endOfYear(subYears(new Date(), 1))
    })
  },
  {
    label: 'Previous Year',
    value: 'prev-year',
    getRange: () => ({
      start: startOfYear(subYears(new Date(), 2)),
      end: endOfYear(subYears(new Date(), 2))
    })
  },
  {
    label: 'Next Year',
    value: 'next-year',
    getRange: () => ({
      start: startOfYear(addYears(new Date(), 1)),
      end: endOfYear(addYears(new Date(), 1))
    })
  }
];

interface DateRangeSelectorProps {
  value: string;
  onChange: (value: string,range: DateRange) => void;
  className?: string;
}

const DateRangeSelector: React.FC<DateRangeSelectorProps> = ({ value, onChange, className = '' }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = dateRangeOptions.find(option => option.value === e.target.value);
    if (selectedOption) {
      onChange(e.target.value, selectedOption.getRange());
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Calendar className="h-5 w-5 text-gray-400" />
      </div>
      <select
        value={value}
        onChange={handleChange}
        className="block w-full pl-10 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md"
      >
        {dateRangeOptions.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DateRangeSelector;