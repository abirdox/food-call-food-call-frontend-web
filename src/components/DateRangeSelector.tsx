import React from 'react';
import { Calendar } from 'lucide-react';
import { format, startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, addWeeks, addMonths, addYears, addDays } from 'date-fns';
import { Range, ranges, useDateRange } from '../context/DateRangeContext';


export type DateRange = {
  start: Date;
  end: Date;
};

export type DateRangeOption = {
  label: string;
  value: string;
  getRange: () => DateRange;
};

interface DateRangeSelectorProps {
  onChange: (range: DateRange) => void;
  className?: string;
  dateRange: DateRange
}

const DateRangeSelector: React.FC<DateRangeSelectorProps> = ({ onChange, dateRange }) => {

  const { selectedRange, setSelectedRange, counter, setCounter } = useDateRange();

  const previous = () => {
    let count = counter - 1
    setCounter(count)

    if (selectedRange == 'Day') {
      onChange({
        start: startOfDay(addDays(new Date(), count)),
        end: endOfDay(addDays(new Date(), count))
      })
    }
    else if (selectedRange == 'Week') {
      onChange({
        start: startOfWeek(addWeeks(new Date(), count)),
        end: endOfWeek(addWeeks(new Date(), count))
      })
    }
    else if (selectedRange == 'Month') {
      onChange({
        start: startOfMonth(addMonths(new Date(), count)),
        end: endOfMonth(addMonths(new Date(), count))
      })
    }
    else if (selectedRange == 'Year') {
      onChange({
        start: startOfYear(addYears(new Date(), count)),
        end: endOfYear(addYears(new Date(), count))
      })
    }
  }

  const current = () => {
    let count = 0
    setCounter(count)

    if (selectedRange == 'Day') {
      onChange({
        start: startOfDay(new Date()),
        end: endOfDay(new Date())
      })
    }
    else if (selectedRange == 'Week') {
      onChange({
        start: startOfWeek(new Date()),
        end: endOfWeek(new Date())
      })
    }
    else if (selectedRange == 'Month') {
      onChange({
        start: startOfMonth(new Date()),
        end: endOfMonth(new Date())
      })
    }
    else if (selectedRange == 'Year') {
      onChange({
        start: startOfYear(new Date()),
        end: endOfYear(new Date())
      })
    }
  }

  const next = () => {
    let count = counter + 1
    setCounter(count)

    if (selectedRange == 'Day') {
      onChange({
        start: startOfDay(addDays(new Date(), count)),
        end: endOfDay(addDays(new Date(), count))
      })
    }
    else if (selectedRange == 'Week') {
      onChange({
        start: startOfWeek(addWeeks(new Date(), count)),
        end: endOfWeek(addWeeks(new Date(), count))
      })
    }
    else if (selectedRange == 'Month') {
      onChange({
        start: startOfMonth(addMonths(new Date(), count)),
        end: endOfMonth(addMonths(new Date(), count))
      })
    }
    else if (selectedRange == 'Year') {
      onChange({
        start: startOfYear(addYears(new Date(), count)),
        end: endOfYear(addYears(new Date(), count))
      })
    }
  }

  const changeRangeType = (range_type: Range) => {

    let count = 0
    setCounter(count)
    setSelectedRange(range_type)

    if (range_type == 'Day') {
      onChange({
        start: startOfDay(new Date()),
        end: endOfDay(new Date())
      })
    }
    else if (range_type == 'Week') {
      onChange({
        start: startOfWeek(new Date()),
        end: endOfWeek(new Date())
      })
    }
    else if (range_type == 'Month') {
      onChange({
        start: startOfMonth(new Date()),
        end: endOfMonth(new Date())
      })
    }
    else if (range_type == 'Year') {
      onChange({
        start: startOfYear(new Date()),
        end: endOfYear(new Date())
      })
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-white rounded-lg shadow-md">

      <div className="relative">
        <select
          className="appearance-none bg-gray-100 border border-gray-300 text-gray-700 py-2 px-4 pr-8 rounded leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={selectedRange}
          onChange={(e) => {
            const value = e.target.value as Range;
            changeRangeType(value)
          }}
        >
          {ranges.map(option => (
            <option key={option} value={option} >
              {option}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="px-3 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm"
          onClick={() => {
            previous()
          }
          }
        >
          Previous
        </button>
        <button
          disabled={counter === 0}
          className={`px-3 py-2  text-white rounded-lg text-sm ${counter === 0 ? 'bg-gray-400 hover:bg-gray-400 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600'}`}
          onClick={current}
        >
          Current
        </button>
        <button
          disabled={counter === 0}
          className={`px-3 py-2  text-white rounded-lg text-sm ${counter === 0 ? 'bg-gray-400 hover:bg-gray-400 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600'}`}
          onClick={next}
        >
          Next
        </button>
      </div>

      <div className="px-3 py-2 text-gray-800 rounded-lg text-sm flex flex-col items-center justify-center cursor-pointer">
        <span className="text-xs opacity-80">{format(dateRange.start, 'dd MMMM, yyyy')}</span>
        <span className="text-xs opacity-80">{format(dateRange.end, 'dd MMMM, yyyy')}</span>
      </div>

      <button className="flex items-center gap-2 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white border-blue-600 rounded-lg text-sm">
        <Calendar className="h-5 w-5 text-white" />
      </button>
    </div>

  );
};

export default DateRangeSelector;