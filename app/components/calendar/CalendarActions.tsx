'use client';

import React from 'react';
import { getCalendarSubscriptionUrl } from '@/lib/calendar/google';
import { NEXT_MEETING_LABEL } from '@/lib/club-info';
import { Button, Text } from '../ui';

interface CalendarActionsProps {
  selectedDate?: Date | null;
}

export default function CalendarActions({ selectedDate }: CalendarActionsProps) {
  const subscriptionUrl = getCalendarSubscriptionUrl();

  const handleAddToCalendar = () => {
    if (subscriptionUrl) {
      window.open(subscriptionUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4 short:mt-2 text-center sm:text-left">
      <Text size="sm" className="!leading-snug">
        <span className="font-semibold">Next meeting:</span> {NEXT_MEETING_LABEL}
      </Text>
      {subscriptionUrl && (
        <Button
          onClick={handleAddToCalendar}
          variant="primary"
          size="sm"
          className="shrink-0 whitespace-nowrap max-lg:!min-h-11"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          Add to Calendar
        </Button>
      )}
    </div>
  );
}
