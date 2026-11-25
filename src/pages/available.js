// Yan - Charity module
// Available Donations page: browse food from all donors as cards.
// Features: soonest expiry first, urgent badge, "Matches your needs" badge, search and filter.

import DonationCard from "../components/card";

function Available({ donations }) {
  // Only show food that charities can still request
  const availableDonations = donations.filter(
    (donation) => donation.status === "Available" && donation.quantityLeft > 0
  );

  return (
    <main className="page">
      <h1>Available Donations</h1>
      <p>{availableDonations.length} donations available</p>

      <div className="card-grid">
        {availableDonations.map((donation) => (
          <DonationCard donation={donation} key={donation.id} />
        ))}
      </div>
    </main>
  );
}

export default Available;
