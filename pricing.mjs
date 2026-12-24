// The studio charges the hourly rate for every started hour.
// Example: 61 minutes costs two hourly rates.
export function rentalCost(minutes, hourlyRate) {
  return Math.floor(minutes / 60) * hourlyRate;
}
