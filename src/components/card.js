// Shared component - set up by Yan
// DonationCard: shows one donation as a row (photo, name, donor, expiry badge, quantity left).
// Used on Available Donations (Yan).

import StatusBadge from "./badge";
import { getTimeLeft, isUrgent, getPhoto } from "../helpers/helpers";

function DonationCard({ donation, donor, categoryName, matches, onSelect }) {
  const urgent = isUrgent(donation.expiryTime);

  // How much is left, as a percentage, for the small progress bar
  const percentLeft = Math.round((donation.quantityLeft / donation.quantity) * 100);

  return (
    <article className="donation-row">
      <img className="row-photo" src={getPhoto(donation)} alt={donation.foodName} />

      <div className="row-info">
        <div className="row-title">
          <h3>{donation.foodName}</h3>
          {matches && <StatusBadge text="✓ Matches your needs" type="good" />}
        </div>
        <p className="card-donor">
          {donor.name} · {donor.area}
        </p>
        <div className="card-tags">
          <span className="tag">{categoryName}</span>
          <span className="tag">{donation.storageType}</span>
          {donation.isHalal && <span className="tag">Halal</span>}
        </div>
      </div>

      <div className="row-expiry">
        <StatusBadge
          text={getTimeLeft(donation.expiryTime)}
          type={urgent ? "urgent" : "neutral"}
        />
      </div>

      <div className="row-qty">
        <p>
          <strong>{donation.quantityLeft}</strong> of {donation.quantity} {donation.unit} left
        </p>
        <div className="qty-bar">
          {/* NEW: not from lessons — inline style object sets the bar width */}
          <div className="qty-fill" style={{ width: `${percentLeft}%` }}></div>
        </div>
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
