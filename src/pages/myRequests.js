// Yan - Charity module
// My Requests page: the charity's own requests.
// Features: Pending / Approved / Rejected status, cancel pending requests,
// donor address shown only after approval.

import { useState } from "react";
import StatusBadge from "../components/badge";
import EmptyState from "../components/empty";
import { findById, formatDateTime, getPhoto } from "../helpers/helpers";

const STATUS_TABS = ["All", "Pending", "Approved", "Rejected", "Cancelled"];

// Badge colour for each status: Approved green, Pending yellow, Rejected orange, Cancelled grey
function badgeType(status) {
  if (status === "Approved") return "good";
  if (status === "Pending") return "pending";
  if (status === "Rejected") return "rejected";
  return "neutral";
}

// ----- One request (only used on this page) -----
function RequestCard({ request, donation, donor, onCancel }) {
  const isApproved = request.status === "Approved";
  const isPending = request.status === "Pending";

  return (
    <article className="request-row-card">
      <img className="row-photo" src={getPhoto(donation)} alt={donation.foodName} />

      {/* ----- Food and request information ----- */}
      <div className="row-info">
        <div className="row-title">
          <h3>{donation.foodName}</h3>
          <StatusBadge text={request.status} type={badgeType(request.status)} />
          {isApproved && request.collectionStatus && (
            <StatusBadge text={request.collectionStatus} type="neutral" />
          )}
        </div>
        <p className="card-donor">
          From {donor.name} · Requested {formatDateTime(request.createdAt)}
        </p>
        <p>
          You requested <strong>{request.quantity}</strong> {donation.unit}
        </p>
        {request.note && <p className="request-note">“{request.note}”</p>}
      </div>

      {/* ----- Right side: pickup details, or what happens next ----- */}
      <div className={isApproved ? "request-side pickup-box" : "request-side"}>
        {/* Privacy: pickup details only after the donor approves */}
        {isApproved && (
          <>
            <p className="side-label">Pickup details</p>
            <p>
              <strong>Pickup:</strong> {formatDateTime(request.pickupTime)}
            </p>
            <p>
              <strong>Address:</strong> {donor.address}
            </p>
            <p>
              <strong>Contact:</strong> {donor.contactNumber}
            </p>
          </>
        )}

        {isPending && (
          <>
            <p className="muted">Pickup address will show after the donor approves.</p>
            <button className="btn btn-secondary btn-small" onClick={() => onCancel(request.id)}>
              Cancel request
            </button>
          </>
        )}

        {request.status === "Rejected" && (
          <p className="muted">The donor could not approve this request.</p>
        )}
        {request.status === "Cancelled" && <p className="muted">You cancelled this request.</p>}
      </div>
    </article>
  );
}

// ----- The page -----
function MyRequests({ currentOrg, requests, setRequests, donations, organisations }) {
  const [statusFilter, setStatusFilter] = useState("All");

  // Only this charity's requests
  const myRequests = requests.filter((request) => request.charityId === currentOrg.id);

  // Count how many requests have each status, e.g. { Pending: 2, Approved: 3 }
  function countStatus(status) {
    if (status === "All") return myRequests.length;
    return myRequests.filter((request) => request.status === status).length;
  }

  // Apply the status tab, then sort newest first
  const shownRequests = myRequests.filter(
    (request) => statusFilter === "All" || request.status === statusFilter
  );
  // NEW: not from lessons — sort a copy, newest request first
  const sortedRequests = [...shownRequests].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  // Cancel a Pending request: change only its status (L09 map + spread)
  function handleCancel(requestId) {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId ? { ...request, status: "Cancelled" } : request
      )
    );
  }

  return (
    <main className="page">
      <h1>My Requests</h1>
      <p className="page-subtitle">Track the food you have asked for.</p>

      {/* ----- Status tabs ----- */}
      <div className="tabs">
        {STATUS_TABS.map((status) => (
          <button
            key={status}
            className={statusFilter === status ? "tab active" : "tab"}
            onClick={() => setStatusFilter(status)}
          >
            {status} <span className="tab-count">{countStatus(status)}</span>
          </button>
        ))}
      </div>

      {/* ----- Request rows, or an empty state ----- */}
      {sortedRequests.length > 0 ? (
        <div className="my-request-list">
          {sortedRequests.map((request) => {
            const donation = findById(donations, request.donationId);
            const donor = findById(organisations, donation.donorId);
            return (
              <RequestCard
                key={request.id}
                request={request}
                donation={donation}
                donor={donor}
                onCancel={handleCancel}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          title={statusFilter === "All" ? "No requests yet" : `No ${statusFilter.toLowerCase()} requests`}
          message="Browse Available Donations to request food for your community."
        />
      )}
    </main>
  );
}

export default MyRequests;