import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

export const formatToLocalTime = (date, tz, format = "ddd MMM DD, YYYY hh:mm A") => {
  if (!date) return "-";
  try {
    return dayjs.utc(date).tz(tz).format(format);
  } catch (err) {
    console.error("Time conversion error:", err);
    return date;
  }
};
export const combineDateAndTime = (date, time) => `${date}T${time}`;
export const formatForInput = (date) => {
  if (!date) return "";
  return dayjs(date).format("YYYY-MM-DDTHH:mm");
};
