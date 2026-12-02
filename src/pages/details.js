// Yan - Charity module
// Donation Details page: full info about one donation.
// Features: breadcrumb back to the list, request form with quantity + note, validation, success message.

import { useState } from "react";
import StatusBadge from "../components/badge";
import EmptyState from "../components/empty";
import { findById, getTimeLeft, isUrgent, formatDateTime, getPhoto } from "../helpers/helpers";

function Details({
  donationId,
  currentOrg,
  donations,
  organisations,
  foodCategories,
  requests,
  setRequests,
  onBack,
}) {
  // ----- Form state (controlled inputs) -----
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ----- Find the donation and its linked data -----
  const donation = findById(donations, donationId);

  // Safety check: donation not found (e.g. page opened without clicking a card)
  if (!donation) {
    return (
      <main className="page">
        <EmptyState title="Donation not found" message="Please go back and choose a donation.">
          <button className="btn btn-secondary" onClick={onBack}>
            Go to Available Donations
          </button>
        </EmptyState>
      </main>
    );
  }

  const donor = findById(organisations, donation.donorId);
  const category = findById(foodCategories, donation.categoryId);
  const urgent = isUrgent(donation.expiryTime);

  // How much is left, as a percentage, for the small progress bar
  const percentLeft = Math.round((donation.quantityLeft / donation.quantity) * 100);

  // Has this charity already asked for this food? (Pending or Approved)
  const existingRequest = requests.find(
    (request) =>
      request.donationId === donation.id &&
      request.charityId === currentOrg.id &&
      (request.status === "Pending" || request.status === "Approved")
  );

  const canRequest =
    donation.status === "Available" &&
    donation.quantityLeft > 0 &&
    currentOrg.verified &&
    !existingRequest;

  // ----- Event handlers -----
  function handleQuantityChange(e) {
    setQuantity(e.target.value);
    setError(""); // hide the old error once the user starts fixing it
    setSuccess("");
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading (L11)

    const amount = Number(quantity);

    // ----- Validation -----
    if (quantity === "") {
      setError("Please enter how many you need.");
      return;
    }
    if (!Number.isInteger(amount) || amount < 1) {
      setError("Quantity must be a whole number of at least 1.");
      return;
    }
    if (amount > donation.quantityLeft) {
      setError(`Only ${donation.quantityLeft} ${donation.unit} left. Please request ${donation.quantityLeft} or less.`);
      return;
    }

    // ----- Create the new request -----
    const newRequest = {
      id: Date.now(), // NEW: not from lessons — simple unique id from the current time
      donationId: donation.id,
      charityId: currentOrg.id,
      quantity: amount,
      note: note.trim(),
      status: "Pending",
      pickupTime: null,
      collectionStatus: null,
      peopleServed: null,
      createdAt: new Date().toISOString(),
    };

    setRequests((prev) => [...prev, newRequest]);

    // Reset the form and show success feedback
    setQuantity("");
    setNote("");
    setError("");
    setSuccess(`Request sent! ${donor.name} will review your request for ${amount} ${donation.unit}.`);
  }

  return (
    <main className="page details">
      {/* Breadcrumb: click "Available Donations" to go back */}
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <button className="breadcrumb-link" onClick={onBack}>
          Available Donations
        </button>
        <span className="breadcrumb-sep" aria-hidden="true">›</span>
        <span className="breadcrumb-current" aria-current="page">
          {donation.foodName}
        </span>
      </nav>

      <div className="details-layout">
        {/* ----- Donation information ----- */}
        <section className="details-info">
          <img className="details-photo" src={getPhoto(donation)} alt={donation.foodName} />

          <StatusBadge
            text={getTimeLeft(donation.expiryTime)}
            type={urgent ? "urgent" : "neutral"}
          />
          <h1>{donation.foodName}</h1>
          <p className="card-donor">
            {donor.name} · {donor.area}
          </p>

          {/* Quantity left, with a small progress bar */}
          <div className="row-qty">
            <p>
              <strong>{donation.quantityLeft}</strong> of {donation.quantity} {donation.unit} left
            </p>
            <div className="qty-bar">
              {/* NEW: not from lessons — inline style object sets the bar width */}
              <div className="qty-fill" style={{ width: `${percentLeft}%` }}></div>
            </div>
          </div>

          {/* Key facts as small tiles */}
          <div className="facts">
            <div className="fact">
              <span className="fact-label">Category</span>
              <span className="fact-value">{category.name}</span>
            </div>
            <div className="fact">
              <span className="fact-label">Storage</span>
              <span className="fact-value">{donation.storageType}</span>
            </div>
            <div className="fact">
              <span className="fact-label">Halal</span>
              <span className="fact-value">{donation.isHalal ? "Yes" : "No"}</span>
            </div>
            <div className="fact">
              <span className="fact-label">Expires</span>
              <span className="fact-value">{formatDateTime(donation.expiryTime)}</span>
            </div>
            <div className="fact fact-wide">
              <span className="fact-label">Pickup window</span>
              <span className="fact-value">
                {formatDateTime(donation.pickupStart)} – {formatDateTime(donation.pickupEnd)}
              </span>
            </div>
          </div>

          {/* Privacy: the address is only shown after approval (on My Requests) */}
          <p className="lock-note">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            Pickup address and contact are shown after the donor approves your request.
          </p>
        </section>

        {/* ----- Request form, or a message explaining why not ----- */}
        <section className="details-form">
          <h2>Request this food</h2>

          {success && <p className="message message-success">{success}</p>}

          {!currentOrg.verified && (
            <p className="message message-info">
              Your organisation is not verified yet. An admin must verify you before you can request food.
            </p>
          )}

          {existingRequest && !success && (
            <p className="message message-info">
              You already requested {existingRequest.quantity} {donation.unit} (status:{" "}
              {existingRequest.status}). Check it in My Requests.
            </p>
          )}

          {canRequest && (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="request-quantity">
                  How many {donation.unit} do you need?
                </label>
                <input
                  id="request-quantity"
                  type="number"
                  min="1"
                  max={donation.quantityLeft}
                  placeholder={`1 to ${donation.quantityLeft}`}
                  value={quantity}
                  onChange={handleQuantityChange}
                  className={error ? "input-error" : ""}
                />
                {error && <p className="error-text">{error}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="request-note">Note to donor (optional)</label>
                <textarea
                  id="request-note"
                  rows="3"
                  placeholder="e.g. For elderly residents at our centre"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <button className="btn btn-primary">Send request</button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}

export default Details;