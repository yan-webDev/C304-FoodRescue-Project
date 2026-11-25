// Shared component - set up by Yan
// DonationCard: shows one donation (food, donor, quantity left, expiry badge).
// Used on Available Donations (Yan) and My Donations (WX).

function DonationCard({ donation, donor }) {
  return (
    <article className="card">
      <h3>{donation.foodName}</h3>
      <p className="card-donor">
        {donor.name} · {donor.area}
      </p>
      <p>
        {donation.quantityLeft} of {donation.quantity} {donation.unit} left
      </p>
    </article>
  );
}

export default DonationCard;