// Shared data - set up by Yan
// Mock data for CA1 (pretend database).
// Matches the planned CA2 entities: User, Organisation, FoodDonation, DonationRequest, FoodCategory.

function hoursFromNow(hours) {
  return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}

// ---------- Food categories ----------
export const foodCategories = [
  { id: 1, name: "Bakery" },
  { id: 2, name: "Cooked Food" },
  { id: 3, name: "Fruits & Vegetables" },
  { id: 4, name: "Dairy" },
  { id: 5, name: "Packaged Food" },
];

// ---------- Organisations (donors, charities, admin) ----------
// All names, addresses and phone numbers are made up.
export const organisations = [
  // Donors
  { id: 1, name: "Sunrise Bakery", role: "donor", area: "East", address: "Blk 201 Tampines Street 21, #01-110", contactNumber: "6000 1001", halalOnly: false, verified: true },
  { id: 2, name: "Golden Leaf Café", role: "donor", area: "East", address: "15 Bedok North Road, #01-05", contactNumber: "6000 1002", halalOnly: false, verified: true },
  { id: 3, name: "Kampong Corner Stall", role: "donor", area: "West", address: "Blk 505 Jurong West Street 52, #01-22", contactNumber: "6000 1003", halalOnly: false, verified: true },
  { id: 4, name: "FreshMart Mini", role: "donor", area: "North", address: "30 Woodlands Avenue 1, #01-08", contactNumber: "6000 1004", halalOnly: false, verified: true },

  // Charities
  { id: 5, name: "Hope Community Pantry", role: "charity", area: "East", address: "Blk 120 Simei Street 1, #01-300", contactNumber: "6000 2001", halalOnly: false, verified: true },
  { id: 6, name: "Sejahtera Food Aid", role: "charity", area: "West", address: "Blk 650 Jurong West Street 61, #01-15", contactNumber: "6000 2002", halalOnly: true, verified: true },
  { id: 7, name: "Bright Hearts Soup Kitchen", role: "charity", area: "Central", address: "8 Jalan Bukit Merah, #01-02", contactNumber: "6000 2003", halalOnly: false, verified: false },

  // Admin
  { id: 8, name: "FoodRescue Admin", role: "admin", area: "Central", address: "-", contactNumber: "6000 9000", halalOnly: false, verified: true },
];

// ---------- Users (one account per organisation) ----------
// Used by the "Viewing as" menu in CA1. In CA2 this becomes the real login.
export const users = [
  { id: 1, name: "Sunrise Bakery staff", email: "sunrise@example.com", organisationId: 1 },
  { id: 2, name: "Golden Leaf Café staff", email: "goldenleaf@example.com", organisationId: 2 },
  { id: 3, name: "Kampong Corner staff", email: "kampong@example.com", organisationId: 3 },
  { id: 4, name: "FreshMart Mini staff", email: "freshmart@example.com", organisationId: 4 },
  { id: 5, name: "Hope Community Pantry coordinator", email: "hope@example.com", organisationId: 5 },
  { id: 6, name: "Sejahtera Food Aid coordinator", email: "sejahtera@example.com", organisationId: 6 },
  { id: 7, name: "Bright Hearts coordinator", email: "brighthearts@example.com", organisationId: 7 },
  { id: 8, name: "FoodRescue admin", email: "admin@example.com", organisationId: 8 },
];

// ---------- Food donations ----------
// status: "Available" | "Fully Reserved" | "Expired" | "Cancelled"
// quantityLeft = quantity minus all APPROVED requests (Pending ones don't count yet)
export const donations = [
  { id: 1, donorId: 1, foodName: "Wholemeal Bread Loaves", categoryId: 1, quantity: 30, quantityLeft: 20, unit: "loaves", weightKg: 15, isHalal: true, storageType: "Room temperature", expiryTime: hoursFromNow(1.5), pickupStart: hoursFromNow(0.5), pickupEnd: hoursFromNow(1.5), status: "Available", imageUrl: "images/bread.jpg", createdAt: hoursFromNow(-3) },
  { id: 2, donorId: 3, foodName: "Nasi Lemak Packs", categoryId: 2, quantity: 25, quantityLeft: 25, unit: "packs", weightKg: 10, isHalal: true, storageType: "Room temperature", expiryTime: hoursFromNow(2.5), pickupStart: hoursFromNow(1), pickupEnd: hoursFromNow(2), status: "Available", imageUrl: "images/nasi-lemak.jpg", createdAt: hoursFromNow(-1) },
  { id: 3, donorId: 2, foodName: "Chicken Curry Puffs", categoryId: 1, quantity: 40, quantityLeft: 15, unit: "pieces", weightKg: 4, isHalal: true, storageType: "Chilled", expiryTime: hoursFromNow(6), pickupStart: hoursFromNow(2), pickupEnd: hoursFromNow(4), status: "Available", imageUrl: "images/curry-puffs.jpg", createdAt: hoursFromNow(-5) },
  { id: 4, donorId: 4, foodName: "Mixed Vegetable Packs", categoryId: 3, quantity: 12, quantityLeft: 12, unit: "packs", weightKg: 6, isHalal: true, storageType: "Chilled", expiryTime: hoursFromNow(20), pickupStart: hoursFromNow(3), pickupEnd: hoursFromNow(6), status: "Available", imageUrl: "images/vegetables.jpg", createdAt: hoursFromNow(-2) },
  { id: 5, donorId: 4, foodName: "Fruit Yoghurt Cups", categoryId: 4, quantity: 48, quantityLeft: 48, unit: "cups", weightKg: 6, isHalal: false, storageType: "Chilled", expiryTime: hoursFromNow(48), pickupStart: hoursFromNow(4), pickupEnd: hoursFromNow(8), status: "Available", imageUrl: "images/yoghurt.jpg", createdAt: hoursFromNow(-4) },
  { id: 6, donorId: 1, foodName: "Butter Croissants", categoryId: 1, quantity: 20, quantityLeft: 0, unit: "pieces", weightKg: 2, isHalal: false, storageType: "Room temperature", expiryTime: hoursFromNow(5), pickupStart: hoursFromNow(1), pickupEnd: hoursFromNow(3), status: "Fully Reserved", imageUrl: "images/croissants.jpg", createdAt: hoursFromNow(-6) },
  { id: 7, donorId: 2, foodName: "Fried Bee Hoon Trays", categoryId: 2, quantity: 10, quantityLeft: 10, unit: "trays", weightKg: 8, isHalal: true, storageType: "Room temperature", expiryTime: hoursFromNow(-2), pickupStart: hoursFromNow(-5), pickupEnd: hoursFromNow(-3), status: "Expired", imageUrl: "images/bee-hoon.jpg", createdAt: hoursFromNow(-9) },
  { id: 8, donorId: 1, foodName: "Kaya Buns", categoryId: 1, quantity: 24, quantityLeft: 24, unit: "buns", weightKg: 3, isHalal: true, storageType: "Room temperature", expiryTime: hoursFromNow(4), pickupStart: hoursFromNow(1), pickupEnd: hoursFromNow(3), status: "Available", imageUrl: "images/kaya-buns.jpg", createdAt: hoursFromNow(-2.5) },
  { id: 9, donorId: 3, foodName: "Chicken Rice Packs", categoryId: 2, quantity: 20, quantityLeft: 20, unit: "packs", weightKg: 9, isHalal: true, storageType: "Room temperature", expiryTime: hoursFromNow(3.5), pickupStart: hoursFromNow(1), pickupEnd: hoursFromNow(2.5), status: "Available", imageUrl: "images/chicken-rice.jpg", createdAt: hoursFromNow(-0.5) },
  { id: 10, donorId: 4, foodName: "Bananas", categoryId: 3, quantity: 60, quantityLeft: 60, unit: "pieces", weightKg: 7, isHalal: true, storageType: "Room temperature", expiryTime: hoursFromNow(30), pickupStart: hoursFromNow(2), pickupEnd: hoursFromNow(8), status: "Available", imageUrl: "images/bananas.jpg", createdAt: hoursFromNow(-7) },
  { id: 11, donorId: 4, foodName: "Canned Baked Beans", categoryId: 5, quantity: 36, quantityLeft: 36, unit: "cans", weightKg: 15, isHalal: true, storageType: "Room temperature", expiryTime: hoursFromNow(720), pickupStart: hoursFromNow(24), pickupEnd: hoursFromNow(48), status: "Available", imageUrl: "images/baked-beans.jpg", createdAt: hoursFromNow(-20) },
  { id: 12, donorId: 1, foodName: "Egg Tarts", categoryId: 1, quantity: 15, quantityLeft: 15, unit: "pieces", weightKg: 1, isHalal: false, storageType: "Chilled", expiryTime: hoursFromNow(8), pickupStart: hoursFromNow(2), pickupEnd: hoursFromNow(4), status: "Cancelled", imageUrl: "images/egg-tarts.jpg", createdAt: hoursFromNow(-4) },
];

// ---------- Donation requests (charity asks for food) ----------
// status: "Pending" | "Approved" | "Rejected" | "Cancelled"
// collectionStatus (only when Approved): "Scheduled" | "Collected" | "Distributed"
export const requests = [
  { id: 1, donationId: 1, charityId: 5, quantity: 10, note: "For elderly residents at our Simei centre.", status: "Approved", pickupTime: hoursFromNow(1), collectionStatus: "Scheduled", peopleServed: null, createdAt: hoursFromNow(-2.5) },
  { id: 2, donationId: 3, charityId: 5, quantity: 25, note: "Snacks for our weekend food pack drive.", status: "Approved", pickupTime: hoursFromNow(3), collectionStatus: "Collected", peopleServed: null, createdAt: hoursFromNow(-4.5) },
  { id: 3, donationId: 2, charityId: 6, quantity: 15, note: "Dinner for families at our West centre.", status: "Pending", pickupTime: null, collectionStatus: null, peopleServed: null, createdAt: hoursFromNow(-0.5) },
  { id: 4, donationId: 5, charityId: 5, quantity: 18, note: "Breakfast for children at our tuition programme.", status: "Pending", pickupTime: null, collectionStatus: null, peopleServed: null, createdAt: hoursFromNow(-3) },
  { id: 5, donationId: 6, charityId: 6, quantity: 20, note: "Tea break for volunteers.", status: "Rejected", pickupTime: null, collectionStatus: null, peopleServed: null, createdAt: hoursFromNow(-5.5) },
  { id: 6, donationId: 6, charityId: 5, quantity: 20, note: "Morning snacks for elderly residents.", status: "Approved", pickupTime: hoursFromNow(2), collectionStatus: "Distributed", peopleServed: 20, createdAt: hoursFromNow(-5) },
  { id: 7, donationId: 8, charityId: 5, quantity: 12, note: "Tea time for our seniors' activity.", status: "Cancelled", pickupTime: null, collectionStatus: null, peopleServed: null, createdAt: hoursFromNow(-2) },
];