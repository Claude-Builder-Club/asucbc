'use client';

import { memo, useCallback } from 'react';
import { CalendarDay as CalendarDayType, CalendarEvent } from '@/types/calendar';

// Shared with the loading skeleton so the page doesn't jump when events load.
// On desktop the cells take whatever height the window has left.
export const DAY_CELL_HEIGHT =
  'h-12 sm:h-16 lg:h-[clamp(3.125rem,calc((100dvh-26rem)/6),5rem)] short:h-[clamp(3.125rem,calc((100dvh-20rem)/6),5rem)]';

interface CalendarDayProps {
  day: CalendarDayType;
  onSelectDate: (date: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
}

export default memo(function CalendarDay({ day, onSelectDate, onEventClick }: CalendarDayProps) {
  const dayNumber = day.date.getDate();
  const isCurrentMonth = day.isCurrentMonth;
  const isToday = day.isToday;
  const isSelected = day.isSelected;
  const hasEvents = day.hasEvents;

  const handleDayClick = useCallback(() => {
    if (hasEvents && day.events.length > 0 && onEventClick) {
      onEventClick(day.events[0]);
    } else {
      onSelectDate(day.date);
    }
  }, [hasEvents, day.events, day.date, onEventClick, onSelectDate]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleDayClick();
    }
  }, [handleDayClick]);

  const baseClasses = `
    ${DAY_CELL_HEIGHT} rounded-lg cursor-pointer transition-all duration-200
    flex flex-col justify-center sm:justify-start overflow-hidden sm:pl-2 sm:pr-0.5 sm:py-1 xshort:py-0.5
    ${hasEvents
      ? 'bg-[var(--theme-button-alternate-bg)] text-[var(--theme-button-alternate-text)] hover:bg-[var(--theme-button-alternate-hover-bg)] hover:text-[var(--theme-button-alternate-hover-text)]'
      : `hover:bg-[var(--theme-text-accent)]/10 ${isCurrentMonth ? 'text-[var(--theme-text-primary)]' : 'text-[var(--theme-text-primary)]/40'}`}
    ${isToday && !hasEvents ? 'ring-2 ring-[var(--theme-text-accent)] bg-[var(--theme-text-accent)]/10' : ''}
    ${isSelected && !hasEvents ? `${isToday ? '' : 'ring-2 ring-[var(--theme-text-accent)]/50'} bg-[var(--theme-text-accent)]/5` : ''}
  `;

  return (
    <div
      className={baseClasses}
      onClick={handleDayClick}
      role="button"
      tabIndex={0}
      aria-label={`${day.date.toLocaleDateString()}${hasEvents ? `, ${day.events.map((event) => event.summary).join(', ')} - click to view details` : ''}`}
      onKeyDown={handleKeyDown}
    >
      <div className={`text-sm xshort:leading-4 text-center sm:text-left ${hasEvents ? 'font-bold' : 'font-medium'}`}>
        {dayNumber}
      </div>

      {/* Phone columns are too narrow for names, so the filled cell opens the details there */}
      {hasEvents && (
        <div className="hidden sm:line-clamp-2 lg:[@media(min-height:54rem)]:line-clamp-3 text-xs font-medium leading-tight [overflow-wrap:anywhere] hyphens-auto">
          {day.events[0].summary}
        </div>
      )}
    </div>
  );
});
