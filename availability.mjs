// Adjacent bookings (09:00-10:00 and 10:00-11:00) are allowed.
export function overlaps(start, end, reservedStart, reservedEnd) {
  return start <= reservedEnd && end >= reservedStart;
}
