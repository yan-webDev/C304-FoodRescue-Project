// Shared helpers - set up by Yan
// Small functions used by many pages.
// Example: turning an expiry time into "Expires in 1h 40m".


// Food is "urgent" (red badge) when it expires within this many hours.
export const URGENT_HOURS = 3;

// NEW: not from lessons — how many milliseconds until a date.
// Positive = still in the future, 0 or negative = already passed.
function msUntil(dateText) {
  return new Date(dateText).getTime() - Date.now();
}

// "Expires in 1h 30m", "Expires in 45m", "Expires in 2 days" or "Expired"
export function getTimeLeft(expiryTime) {
  const msLeft = msUntil(expiryTime);

  if (msLeft <= 0) {
    return "Expired";
  }

  const totalMinutes = Math.floor(msLeft / (60 * 1000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours >= 24) {
    const days = Math.floor(hours / 24);
    return `Expires in ${days} ${days === 1 ? "day" : "days"}`;
  }

  if (hours === 0) {
    return `Expires in ${minutes}m`;
  }

  return `Expires in ${hours}h ${minutes}m`;
}

// true if the food expires within URGENT_HOURS (and is not expired yet)
export function isUrgent(expiryTime) {
  const msLeft = msUntil(expiryTime);
  return msLeft > 0 && msLeft <= URGENT_HOURS * 60 * 60 * 1000;
}

// NEW: not from lessons — "25 Nov, 3:30 pm"
export function formatDateTime(dateText) {
  return new Date(dateText).toLocaleString("en-SG", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

// Find one item in a list by its id (L09 .find)
export function findById(list, id) {
  return list.find((item) => item.id === id);
}
// Photo for a donation (files are in public/images).
// New donations from the form have no photo yet, so use one that matches their category.
const photoByCategory = {
  1: "images/bread.jpg", // Bakery
  2: "images/nasi-lemak.jpg", // Cooked Food
  3: "images/bananas.jpg", // Fruits & Vegetables
  4: "images/yoghurt.jpg", // Dairy
  5: "images/kaya-buns.jpg", // Packaged Food
};

export function getPhoto(donation) {
  return "/" + (donation.imageUrl || photoByCategory[donation.categoryId]);
}