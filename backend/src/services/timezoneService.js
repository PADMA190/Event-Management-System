import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';

dayjs.extend(utc);
dayjs.extend(timezone);

export function localToUTC(localISOorString, tz) {
    return dayjs.tz(localISOorString, tz).utc().toDate();
}

export function utcToLocal(utcDate, tz) {
    return dayjs(utcDate).tz(tz).format();
}
