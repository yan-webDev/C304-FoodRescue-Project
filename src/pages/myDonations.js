// WX - Donor module
// My Donations page: the donor's own donations.
// Features: quantity left, cancel donation, approve or reject charity requests.
import { useState } from "react";
import StatusBadge from "../components/badge";
import EmptyState from "../components/empty";
import { findById, formatDateTime, getTimeLeft } from "../helpers/helpers";

const STATUS_TABS = [
  "All",
  "Available",
  "Fully Reserved",
  "Cancelled",
  "Expired",
];

// ----- One donation (only used on this page) -----
function DonorDonationCard({
  donation,
  categoryName,
  donationRequests,
  organisations,
  onCancel,
}) {
  // How many requests are already approved?
  const approvedCount = donationRequests.filter(
    (request) => request.status === "Approved",
  ).length;

  // Can only cancel if still Available AND nobody approved yet
  const canCancel = donation.status === "Available" && approvedCount === 0;

  return (
    <article className="card">
      <div className="card-badges">
        <StatusBadge
          text={donation.status}
          type={donation.status === "Available" ? "good" : "neutral"}
        />
        {donation.status === "Available" && (
          <StatusBadge text={getTimeLeft(donation.expiryTime)} type="neutral" />
        )}
      </div>

      <h3>{donation.foodName}</h3>

      <p className="card-quantity">
        <strong>{donation.quantityLeft}</strong> of {donation.quantity}{" "}
        {donation.unit} left
      </p>

      <p className="card-donor">
        Pickup: {formatDateTime(donation.pickupStart)} –{" "}
        {formatDateTime(donation.pickupEnd)}
      </p>

      <div className="card-tags">
        <span className="tag">{categoryName}</span>
        <span className="tag">{donation.storageType}</span>
        {donation.isHalal && <span className="tag">Halal</span>}
      </div>

      {/* ----- Requests from charities ----- */}
      <div className="request-list">
        <h4>Requests ({donationRequests.length})</h4>

        {donationRequests.length === 0 ? (
          <p className="muted">No requests yet.</p>
        ) : (
          donationRequests.map((request) => {
            const charity = findById(organisations, request.charityId);
            return (
              <div key={request.id} className="request-row">
                <p>
                  <strong>{charity.name}</strong> wants {request.quantity}{" "}
                  {donation.unit}
                </p>

                {request.note && (
                  <p className="request-note">“{request.note}”</p>
                )}
                <StatusBadge
                  text={request.status}
                  type={request.status === "Approved" ? "good" : "neutral"}
                />
              </div>
            );
          })
        )}
      </div>
      {canCancel && (
        <button
          className="btn btn-secondary"
          onClick={() => onCancel(donation.id)}
        >
          Cancel donation
        </button>
      )}
    </article>
  );
}

function MyDonations({
  currentOrg,
  donations,
  setDonations,
  requests,
  setRequests,
  organisations,
  foodCategories,
}) {
  const [statusFilter, setStatusFilter] = useState("All");

  // 1. Only THIS donor's donations
  const myDonations = donations.filter(
    (donation) => donation.donorId === currentOrg.id,
  );

  // 2. How many in each tab, e.g. "Available (3)"
  function countStatus(status) {
    if (status === "All") return myDonations.length;
    return myDonations.filter((donation) => donation.status === status).length;
  }

  // 3. Apply the selected tab
  const shownDonations = myDonations.filter(
    (donation) => statusFilter === "All" || donation.status === statusFilter,
  );

  // 4. Newest first
  const sortedDonations = [...shownDonations].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );

  // Cancel a donation (only allowed when nobody has been approved yet)
  function handleCancelDonation(donationId) {
    // 1. The donation → "Cancelled"  (same pattern as Yan's handleCancel)
    setDonations((prev) =>
      prev.map((donation) =>
        donation.id === donationId
          ? { ...donation, status: "Cancelled" }
          : donation,
      ),
    );
    // 2. Its PENDING requests → "Cancelled"
    setRequests((prev) =>
      prev.map((request) =>
        request.donationId === donationId && request.status === "Pending"
          ? { ...request, status: "Cancelled" }
          : request,
      ),
    );
  }

  return (
    <main className="page">
      <h1>My Donations</h1>
      <p className="page-subtitle">
        Track your listed food and respond to charity requests.
      </p>

      {/* ----- Status tabs ----- */}
      <div className="tabs">
        {STATUS_TABS.map((status) => (
          <button
            key={status}
            className={statusFilter === status ? "tab active" : "tab"}
            onClick={() => setStatusFilter(status)}
          >
            {status} ({countStatus(status)})
          </button>
        ))}
      </div>

      {/* ----- Cards, or an empty state ----- */}
      {sortedDonations.length > 0 ? (
        <div className="card-grid">
          {sortedDonations.map((donation) => {
            const category = findById(foodCategories, donation.categoryId);
            const donationRequests = requests.filter(
              (request) => request.donationId === donation.id,
            );

            return (
              <DonorDonationCard
                key={donation.id}
                donation={donation}
                categoryName={category.name}
                donationRequests={donationRequests}
                organisations={organisations}
                onCancel={handleCancelDonation}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No donations here yet"
          message="List your surplus food on the Create Donation page."
        />
      )}
    </main>
  );
}

export default MyDonations;
