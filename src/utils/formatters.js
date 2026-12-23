export function formatINR(amount) {
  if (amount === 0) return 'Free';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num) {
  return new Intl.NumberFormat('en-IN').format(num);
}

export function formatDateRange(start, end) {
  const s = new Date(start);
  const e = new Date(end);
  const sDay = s.getDate();
  const eDay = e.getDate();
  const sMonth = s.toLocaleString('en-IN', { month: 'short' });
  const eMonth = e.toLocaleString('en-IN', { month: 'short' });
  const year = e.getFullYear();

  if (sMonth === eMonth) {
    return `${sDay}–${eDay} ${sMonth} ${year}`;
  }
  return `${sDay} ${sMonth} – ${eDay} ${eMonth} ${year}`;
}

export function getFillPercent(registered, capacity) {
  if (!capacity) return 0;
  return Math.min(100, Math.round((registered / capacity) * 100));
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}
