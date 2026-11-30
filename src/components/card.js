// Shared component - set up by Yan
// DonationCard: shows one donation (photo, donor, quantity left, expiry badge).
// Used on Available Donations (Yan).

import StatusBadge from "./badge";
import { getTimeLeft, isUrgent, getPhoto } from "../helpers/helpers";

function DonationCard({ donation, donor, categoryName, matches, onSelect }) {
  const urgent = isUrgent(donation.expiryTime);

  return (
    <article className={urgent ? "card card-urgent" : "card"}>
      <img className="card-photo" src={getPhoto(donation)} alt={donation.foodName} />

      <div className="card-badges">
        <StatusBadge
          text={getTimeLeft(donation.expiryTime)}
          type={urgent ? "urgent" : "neutral"}
        />
        {matches && <StatusBadge text="✓ Matches your needs" type="good" />}
      </div>

      <h3>{donation.foodName}</h3>
      <p className="card-donor">
        {donor.name} · {donor.area}
      </p>

      <p className="card-quantity">
        <strong>{donation.quantityLeft}</strong> of {donation.quantity} {donation.unit} left
      </p>

      <div className="card-tags">
        <span className="tag">{categoryName}</span>
        <span className="tag">{donation.storageType}</span>
        {donation.isHalal && <span className="tag">Halal</span>}
      </div>

      {onSelect && (
        <button className="btn btn-primary" onClick={() => onSelect(donation.id)}>
          View details
        </button>
      )}
    </article>
  );
}

export default DonationCard;