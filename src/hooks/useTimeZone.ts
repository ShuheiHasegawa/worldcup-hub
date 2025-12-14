
import { useState, useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import { toZonedTime, fromZonedTime } from 'date-fns-tz';

export type TimeZone = 'local' | 'japan' | 'utc';

interface TimeZoneConfig {
  zone: TimeZone;
  name: string;
  identifier: string;
}

const timeZones: Record<TimeZone, TimeZoneConfig> = {
  local: { zone: 'local', name: 'Local Time', identifier: Intl.DateTimeFormat().resolvedOptions().timeZone },
  japan: { zone: 'japan', name: 'Japan Time (JST)', identifier: 'Asia/Tokyo' },
  utc: { zone: 'utc', name: 'UTC', identifier: 'UTC' }
};

export const useTimeZone = () => {
  const [currentTimeZone, setCurrentTimeZone] = useState<TimeZone>('local');

  useEffect(() => {
    const saved = localStorage.getItem('worldcup-timezone') as TimeZone;
    if (saved && timeZones[saved]) {
      setCurrentTimeZone(saved);
    }
  }, []);

  const changeTimeZone = (zone: TimeZone) => {
    setCurrentTimeZone(zone);
    localStorage.setItem('worldcup-timezone', zone);
  };

  const formatDateTime = (dateString: string, timeString: string): string => {
    try {
      const dateTime = parseISO(`${dateString}T${timeString}`);
      const targetTimeZone = timeZones[currentTimeZone].identifier;
      
      if (currentTimeZone === 'local') {
        return format(dateTime, 'MMM dd, yyyy HH:mm');
      }
      
      const zonedDate = toZonedTime(dateTime, targetTimeZone);
      return format(zonedDate, 'MMM dd, yyyy HH:mm');
    } catch {
      return `${dateString} ${timeString}`;
    }
  };

  const getTimeZoneInfo = () => timeZones[currentTimeZone];

  return {
    currentTimeZone,
    changeTimeZone,
    formatDateTime,
    getTimeZoneInfo,
    availableTimeZones: Object.values(timeZones)
  };
};
