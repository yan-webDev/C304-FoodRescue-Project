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

          <dl className="details-list">
            <dt>Quantity left</dt>
            <dd>
              {donation.quantityLeft} of {donation.quantity} {donation.unit}
            </dd>

            <dt>Category</dt>
            <dd>{category.name}</dd>

            <dt>Storage</dt>
            <dd>{donation.storageType}</dd>

            <dt>Halal</dt>
            <dd>{donation.isHalal ? "Yes" : "No"}</dd>

            <dt>Expires</dt>
            <dd>{formatDateTime(donation.expiryTime)}</dd>

            <dt>Pickup window</dt>
            <dd>
              {formatDateTime(donation.pickupStart)} – {formatDateTime(donation.pickupEnd)}
            </dd>

            <dt>Pickup address</dt>
            <dd className="muted">Shown after the donor approves your request</dd>
          </dl>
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