// WX - Donor module
// My Donations page: the donor's own donations.
// Features: quantity left, cancel donation, approve or reject charity requests.
import { useState } from "react";
import StatusBadge from "../components/badge";
import EmptyState from "../components/empty";
import { findById, formatDateTime, getTimeLeft, getPhoto } from "../helpers/helpers";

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
  pendingCount,
  isConfirmingCancel,
  onAskCancel,
  onKeep,
  onCancel,
  onApprove,
  onReject,
}) {
  // How many requests are already approved?
  const approvedCount = donationRequests.filter(
    (request) => request.status === "Approved",
  ).length;

  // Can only cancel if still Available AND nobody approved yet
  const canCancel = donation.status === "Available" && approvedCount === 0;

  return (
    <article className="card">
      <img className="card-photo" src={getPhoto(donation)} alt={donation.foodName} />

      <div className="card-badges">
        <StatusBadge
          text={donation.status}
          type={donation.status === "Available" ? "good" : "neutral"}
        />
        {donation.status === "Available" && (
          <StatusBadge text={getTimeLeft(donation.expiryTime)} type="neutral" />
        )}
        {donation.status === "Available" && pendingCount > 0 && (
          <StatusBadge text={`${pendingCount} pending`} type="neutral" />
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

                {/* Only Pending requests on Available food can be answered */}
                {request.status === "Pending" &&
                  donation.status === "Available" && (
                    <>
                      {/* Warn early if this request is too big */}
                      {request.quantity > donation.quantityLeft && (
                        <p className="muted">
                          Only {donation.quantityLeft} {donation.unit} left
                        </p>
                      )}

                      {/* Approve and Reject side by side */}
                      <div className="request-actions">
                        <button
                          className="btn btn-primary"
                          onClick={() => onApprove(request, donation)}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={() => onReject(request, donation)}
                        >
                          Reject
                        </button>
                      </div>
                    </>
                  )}
              </div>
            );
          })
        )}
      </div>
      {canCancel && !isConfirmingCancel && (
        <button className="btn btn-secondary" onClick={onAskCancel}>
          Cancel donation
        </button>
      )}

      {canCancel && isConfirmingCancel && (
        <div className="request-actions">
          <p className="muted">
            Cancel this donation? Pending requests will be cancelled too.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => onCancel(donation.id)}
          >
            Yes, cancel
          </button>
          <button className="btn btn-secondary" onClick={onKeep}>
            No, keep it
          </button>
        </div>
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
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  // Which donation is waiting for "Are you sure?" (null = none)
  const [confirmCancelId, setConfirmCancelId] = useState(null);

  // Only THIS donor's donations
  const myDonations = donations.filter(
    (donation) => donation.donorId === currentOrg.id,
  );

  // How many in each tab, e.g. "Available (3)"
  function countStatus(status) {
    if (status === "All") return myDonations.length;
    return myDonations.filter((donation) => donation.status === status).length;
  }

  // Apply the selected tab
  const shownDonations = myDonations.filter(
    (donation) => statusFilter === "All" || donation.status === statusFilter,
  );

  // How many Pending requests does one donation have?
  function countPending(donationId) {
    return requests.filter(
      (request) =>
        request.donationId === donationId && request.status === "Pending",
    ).length;
  }

  // Donations with more pending requests first, then newest first
  const sortedDonations = [...shownDonations].sort((a, b) => {
    const pendingDiff = countPending(b.id) - countPending(a.id);
    if (pendingDiff !== 0) return pendingDiff;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  // Cancel a donation (only allowed when nobody has been approved yet)
  function handleCancelDonation(donationId) {
    // The donation → "Cancelled" (same pattern as Yan's handleCancel)
    setDonations((prev) =>
      prev.map((donation) =>
        donation.id === donationId
          ? { ...donation, status: "Cancelled" }
          : donation,
      ),
    );
    // Its PENDING requests → "Cancelled"
    setRequests((prev) =>
      prev.map((request) =>
        request.donationId === donationId && request.status === "Pending"
          ? { ...request, status: "Cancelled" }
          : request,
      ),
    );
    setConfirmCancelId(null); // close the "Are you sure?" box
  }

  // Approve a charity's request (never more than what's left)
  function handleApprove(request, donation) {
    setSuccessMessage("");
    setErrorMessage("");

    // Check: enough food left?
    if (request.quantity > donation.quantityLeft) {
      const message = `Can't approve: only ${donation.quantityLeft} ${donation.unit} left, but ${request.quantity} were requested.`;
      setErrorMessage(message); // red box at the top of the page
      alert(message); // pop-up so the donor notices
      return; // stop here
    }

    // Work out what's left first, so we can use it below
    const newQuantityLeft = donation.quantityLeft - request.quantity;

    // Update the requests:
    // - this request → Approved
    // - if the food has run out, other Pending requests for it → Rejected
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id === request.id) {
          return {
            ...r,
            status: "Approved",
            collectionStatus: "Scheduled",
            pickupTime: donation.pickupStart,
          };
        }
        if (
          newQuantityLeft === 0 &&
          r.donationId === donation.id &&
          r.status === "Pending"
        ) {
          return { ...r, status: "Rejected" };
        }
        return r;
      }),
    );

    // Update the donation's quantity left
    setDonations((prev) =>
      prev.map((d) =>
        d.id === donation.id
          ? {
              ...d,
              quantityLeft: newQuantityLeft,
              status: newQuantityLeft === 0 ? "Fully Reserved" : d.status,
            }
          : d,
      ),
    );

    // Feedback
    setSuccessMessage(
      `Approved ${request.quantity} ${donation.unit} of ${donation.foodName}.`,
    );
  }

  // Reject a charity's request
  function handleReject(request, donation) {
    setSuccessMessage("");
    setErrorMessage("");

    setRequests((prev) =>
      prev.map((r) => (r.id === request.id ? { ...r, status: "Rejected" } : r)),
    );

    setSuccessMessage(`Request for ${donation.foodName} rejected.`);
  }

  return (
    <main className="page">
      <h1>My Donations</h1>
      <p className="page-subtitle">
        Track your listed food and respond to charity requests.
      </p>
      {successMessage && (
        <p className="message message-success">{successMessage}</p>
      )}
      {errorMessage && (
        <p
          className="message"
          style={{ color: "#b42318", backgroundColor: "#fee4e2" }}
        >
          {errorMessage}
        </p>
      )}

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
                pendingCount={countPending(donation.id)}
                isConfirmingCancel={confirmCancelId === donation.id}
                onAskCancel={() => setConfirmCancelId(donation.id)}
                onKeep={() => setConfirmCancelId(null)}
                onCancel={handleCancelDonation}
                onApprove={handleApprove}
                onReject={handleReject}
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