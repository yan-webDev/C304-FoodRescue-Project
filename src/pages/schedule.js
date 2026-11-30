// Linn - Admin and Coordination module
// Collection Schedule page (shared by all roles): approved pickups sorted by time.
// Charity marks pickups as Collected, then Distributed.

import { useState } from "react";
import StatusBadge from "../components/badge";
import EmptyState from "../components/empty";
import { findById, formatDateTime, getPhoto } from "../helpers/helpers";

const STATUS_TABS = ["All", "Scheduled", "Collected", "Distributed"];

// Green only for the finished, good result (Distributed). Everything else is grey.
function badgeType(collectionStatus) {
  return collectionStatus === "Distributed" ? "good" : "neutral";
}

// true if the pickup time has passed but the food is still not collected
function isLate(request) {
  // NEW: not from lessons — compare two dates (earlier date is smaller)
  return request.collectionStatus === "Scheduled" && new Date(request.pickupTime) < new Date();
}

// ----- One pickup (only used on this page) -----
function PickupCard({ request, donation, donor, charity, canUpdate, onCollected, onDistributed }) {
  // Form state for "people served" (controlled input, L10)
  const [peopleServed, setPeopleServed] = useState("");

  // Only accept digits, so it is always a whole number. Empty is allowed. (same as L08 phone input)
  function handlePeopleChange(e) {
    const newValue = e.target.value;
    if (/^\d*$/.test(newValue)) setPeopleServed(newValue);
  }

  function handleDistributed(e) {
    e.preventDefault(); // stop the page from reloading (L10)

    // People served is optional: empty → null, otherwise turn "20" into 20
    if (peopleServed === "") {
      onDistributed(request.id, null);
    } else {
      onDistributed(request.id, Number(peopleServed));
    }
  }

  return (
    <article className="card">
      <img className="card-photo" src={getPhoto(donation)} alt={donation.foodName} />

      <div className="card-badges">
        <StatusBadge text={request.collectionStatus} type={badgeType(request.collectionStatus)} />
        {isLate(request) && <StatusBadge text="Pickup time passed" type="urgent" />}
      </div>

      <h3>
        {request.quantity} {donation.unit} of {donation.foodName}
      </h3>

      <p>
        <strong>Pickup:</strong> {formatDateTime(request.pickupTime)}
      </p>

      {/* Who gives and who collects. Address is fine here: the request is already Approved. */}
      <div className="pickup-box">
        <p>
          <strong>From:</strong> {donor.name}
        </p>
        <p>{donor.address}</p>
        <p>Contact: {donor.contactNumber}</p>
      </div>

      <p className="card-donor">
        Collected by <strong>{charity.name}</strong> · {charity.contactNumber}
      </p>

      {request.collectionStatus === "Distributed" && request.peopleServed !== null && (
        <p className="card-donor">Served {request.peopleServed} people</p>
      )}

      {/* ----- Only the collecting charity can move the status forward ----- */}
      {canUpdate && request.collectionStatus === "Scheduled" && (
        <button className="btn btn-primary" onClick={() => onCollected(request.id)}>
          Mark as Collected
        </button>
      )}

      {canUpdate && request.collectionStatus === "Collected" && (
        <form className="distribute-form" onSubmit={handleDistributed} noValidate>
          <div className="form-field">
            <label htmlFor={`people-${request.id}`}>People served (optional)</label>
            <input
              id={`people-${request.id}`}
              type="text"
              placeholder="e.g. 20"
              value={peopleServed}
              onChange={handlePeopleChange}
            />
          </div>
          <button className="btn btn-primary">Mark as Distributed</button>
        </form>
      )}
    </article>
  );
}

// ----- The page -----
function Schedule({ currentOrg, donations, requests, setRequests, organisations }) {
  const [statusFilter, setStatusFilter] = useState("All");
  const [success, setSuccess] = useState("");

  const role = currentOrg.role;

  // ----- 1. Only Approved requests become pickups -----
  const approvedRequests = requests.filter((request) => request.status === "Approved");

  // ----- 2. Only the pickups this user should see -----
  // Admin sees all, donor sees pickups of their food, charity sees their own pickups
  const myPickups = approvedRequests.filter((request) => {
    const donation = findById(donations, request.donationId);
    if (role === "donor") return donation.donorId === currentOrg.id;
    if (role === "charity") return request.charityId === currentOrg.id;
    return true;
  });

  function countStatus(status) {
    if (status === "All") return myPickups.length;
    return myPickups.filter((request) => request.collectionStatus === status).length;
  }

  // ----- 3. Apply the tab, then sort by pickup time (soonest first) -----
  const shownPickups = myPickups.filter(
    (request) => statusFilter === "All" || request.collectionStatus === statusFilter
  );
  // NEW: not from lessons — sort a copy, soonest pickup first
  const sortedPickups = [...shownPickups].sort(
    (a, b) => new Date(a.pickupTime) - new Date(b.pickupTime)
  );

  // ----- Event handlers: change only one request (L09 map + spread) -----
  function handleCollected(requestId) {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId ? { ...request, collectionStatus: "Collected" } : request
      )
    );
    setSuccess("Marked as Collected. Mark it as Distributed once the food is given out.");
  }

  function handleDistributed(requestId, peopleServed) {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId
          ? { ...request, collectionStatus: "Distributed", peopleServed: peopleServed }
          : request
      )
    );
    setSuccess("Marked as Distributed. Thank you for rescuing this food!");
  }

  let subtitle;
  if (role === "admin") {
    subtitle = "Every approved pickup in the app, soonest first.";
  } else if (role === "donor") {
    subtitle = "Charities coming to collect your food, soonest first.";
  } else {
    subtitle = "Your approved pickups, soonest first. Update the status after each step.";
  }

  return (
    <main className="page">
      <h1>Collection Schedule</h1>
      <p className="page-subtitle">{subtitle}</p>

      {success && <p className="message message-success schedule-message">{success}</p>}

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

      {/* ----- Pickup cards, or an empty state ----- */}
      {sortedPickups.length > 0 ? (
        <div className="card-grid">
          {sortedPickups.map((request) => {
            const donation = findById(donations, request.donationId);
            const donor = findById(organisations, donation.donorId);
            const charity = findById(organisations, request.charityId);
            return (
              <PickupCard
                key={request.id}
                request={request}
                donation={donation}
                donor={donor}
                charity={charity}
                canUpdate={role === "charity" && request.charityId === currentOrg.id}
                onCollected={handleCollected}
                onDistributed={handleDistributed}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          title={statusFilter === "All" ? "No pickups yet" : `No ${statusFilter.toLowerCase()} pickups`}
          message="A pickup shows here once a donor approves a charity's request."
        />
      )}
    </main>
  );
}

export default Schedule;