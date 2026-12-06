// Linn - Admin and Coordination module
// Dashboard page (shared by all roles): food rescued (kg), food expiring soon, donor impact.
// Admin sees totals for the whole app.

import StatusBadge from "../components/badge";
import EmptyState from "../components/empty";
import { findById, getTimeLeft, isUrgent, formatDateTime } from "../helpers/helpers";

// Food counts as "rescued" once the charity has picked it up
function isRescued(request) {
  return request.collectionStatus === "Collected" || request.collectionStatus === "Distributed";
}

// How many kg one request is worth.
// Example: 20 of 30 loaves, donation weighs 15 kg → 20 / 30 × 15 = 10 kg
function requestWeightKg(request, donations) {
  const donation = findById(donations, request.donationId);
  return (request.quantity / donation.quantity) * donation.weightKg;
}

// Add up the kg of many requests (L09 reduce)
function totalKg(requestList, donations) {
  const total = requestList.reduce((sum, request) => sum + requestWeightKg(request, donations), 0);
  return Math.round(total * 10) / 10; // 1 decimal place, e.g. 4.5
}

// Add up people served (L09 reduce). Requests not distributed yet have null, so count them as 0.
function totalPeopleServed(requestList) {
  return requestList.reduce(
    (sum, request) => sum + (request.peopleServed !== null ? request.peopleServed : 0),
    0
  );
}

// How many charities appear in this list of requests (each charity counted once)
function countCharities(requestList, organisations) {
  return organisations.filter(
    (org) =>
      org.role === "charity" &&
      requestList.filter((request) => request.charityId === org.id).length > 0
  ).length;
}

// ----- One number box (only used on this page) -----
function StatCard({ label, value, note }) {
  return (
    <div className="stat-card">
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      <p className="stat-note">{note}</p>
    </div>
  );
}

// ----- One row of the donor impact table (only used on this page) -----
function DonorImpactRow({ donor, donations, approvedRequests, organisations }) {
  const listed = donations.filter((donation) => donation.donorId === donor.id);

  // Approved requests for this donor's food
  const donorRequests = approvedRequests.filter(
    (request) => findById(donations, request.donationId).donorId === donor.id
  );
  const rescued = donorRequests.filter((request) => isRescued(request));

  return (
    <tr>
      <td>{donor.name}</td>
      <td>{donor.area}</td>
      <td>{listed.length}</td>
      <td>{totalKg(rescued, donations)} kg</td>
      <td>{countCharities(donorRequests, organisations)}</td>
    </tr>
  );
}

// ----- The page -----
function Dashboard({ currentOrg, donations, requests, organisations }) {
  const role = currentOrg.role;

  // ----- 1. Every approved request is a pickup -----
  const approvedRequests = requests.filter((request) => request.status === "Approved");

  // ----- 2. Only the pickups this user should see -----
  // Admin sees everything, donor sees their own food, charity sees their own requests
  const myRequests = approvedRequests.filter((request) => {
    if (role === "donor") {
      return findById(donations, request.donationId).donorId === currentOrg.id;
    }
    if (role === "charity") {
      return request.charityId === currentOrg.id;
    }
    return true;
  });

  const rescuedRequests = myRequests.filter(
    (request) => isRescued(request)
  );
  const scheduledRequests = myRequests.filter(
    (request) => request.collectionStatus === "Scheduled"
  );

  // ----- 3. Food expiring soon (still available, within 3 hours) -----
  const expiringSoon = donations.filter((donation) => {
    const stillAvailable =
      donation.status === "Available" && donation.quantityLeft > 0;
    const mine = role !== "donor" || donation.donorId === currentOrg.id; // donors see only their own
    return stillAvailable && mine && isUrgent(donation.expiryTime);
  });
  // NEW: not from lessons — sort a copy, soonest expiry first
  const sortedExpiring = [...expiringSoon].sort(
    (a, b) => new Date(a.expiryTime) - new Date(b.expiryTime)
  );

  // ----- 4. Charity: next pickups -----
  // NEW: not from lessons — sort a copy, soonest pickup first
  const nextPickups = [...scheduledRequests].sort(
    (a, b) => new Date(a.pickupTime) - new Date(b.pickupTime)
  );

  // ----- 5. Fourth number box changes with the role -----
  let extraLabel;
  let extraValue;
  let extraNote;

  if (role === "admin") {
    const members = organisations.filter((org) => org.role !== "admin");
    const verifiedCount = members.filter((org) => org.verified).length;
    extraLabel = "Verified organisations";
    extraValue = `${verifiedCount} of ${members.length}`;
    extraNote = `${members.length - verifiedCount} waiting for checks`;
  } else if (role === "donor") {
    extraLabel = "Charities helped";
    extraValue = countCharities(myRequests, organisations);
    extraNote = "Approved requests for your food";
  } else {
    extraLabel = "Requests waiting";
    extraValue = requests.filter(
      (request) => request.charityId === currentOrg.id &&
        request.status === "Pending"
    ).length;
    extraNote = "Waiting for the donor to approve";
  }

  // ----- 6. Donor impact table: admin sees every donor, donor sees only themselves -----
  let donorsToShow;
  if (role === "admin") {
    donorsToShow = organisations.filter((org) => org.role === "donor");
  } else if (role === "donor") {
    donorsToShow = [currentOrg];
  } else {
    donorsToShow = [];
  }

  // ----- Text that changes with the role -----
  let subtitle;
  if (role === "admin") {
    subtitle = "Totals for the whole FoodRescue app.";
  } else if (role === "donor") {
    subtitle = `How much food ${currentOrg.name} has saved from the bin.`;
  } else {
    subtitle = `Food collected by ${currentOrg.name}.`;
  }

  return (
    <main className="page">
      <h1>Dashboard</h1>
      <p className="page-subtitle">{subtitle}</p>

      {/* ----- Number boxes ----- */}
      <section className="stat-grid">
        <StatCard
          label="Food rescued"
          value={`${totalKg(rescuedRequests, donations)} kg`}
          note={`${rescuedRequests.length} pickups collected`}
        />
        <StatCard
          label="Pickups scheduled"
          value={scheduledRequests.length}
          note="Approved, not collected yet"
        />
        <StatCard
          label="People served"
          value={totalPeopleServed(myRequests)}
          note="From distributed food"
        />
        <StatCard label={extraLabel} value={extraValue} note={extraNote} />
      </section>

      {/* ----- Food expiring soon ----- */}
      <section className="dashboard-section">
        <h2>Food expiring soon</h2>
        <p className="page-subtitle">
          {role === "charity"
            ? "Request these first on the Available Donations page."
            : "Still available and expiring within 3 hours."}
        </p>

        {sortedExpiring.length > 0 ? (
          <ul className="simple-list">
            {sortedExpiring.map((donation) => {
              const donor = findById(organisations, donation.donorId);
              return (
                <li key={donation.id} className="simple-row">
                  <div>
                    <h3>{donation.foodName}</h3>
                    <p className="card-donor">
                      {donor.name} · {donor.area} · {donation.quantityLeft} {donation.unit} left
                    </p>
                  </div>
                  <StatusBadge text={getTimeLeft(donation.expiryTime)} type="urgent" />
                </li>
              );
            })}
          </ul>
        ) : (
          <EmptyState title="Nothing urgent" message="No available food expires within 3 hours." />
        )}
      </section>

      {/* ----- Charity: next pickups ----- */}
      {role === "charity" && (
        <section className="dashboard-section">
          <h2>Your next pickups</h2>
          {nextPickups.length > 0 ? (
            <ul className="simple-list">
              {nextPickups.map((request) => {
                const donation = findById(donations, request.donationId);
                const donor = findById(organisations, donation.donorId);
                return (
                  <li key={request.id} className="simple-row">
                    <div>
                      <h3>
                        {request.quantity} {donation.unit} of {donation.foodName}
                      </h3>
                      <p className="card-donor">
                        {donor.name} · {formatDateTime(request.pickupTime)}
                      </p>
                    </div>
                    <StatusBadge text="Scheduled" type="neutral" />
                  </li>
                );
              })}
            </ul>
          ) : (
            <EmptyState title="No pickups scheduled" message="Approved requests will show here." />
          )}
        </section>
      )}

      {/* ----- Donor impact (admin and donor only) ----- */}
      {donorsToShow.length > 0 && (
        <section className="dashboard-section">
          <h2>{role === "admin" ? "Donor impact" : "Your impact"}</h2>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Donor</th>
                  <th>Area</th>
                  <th>Donations listed</th>
                  <th>Food rescued</th>
                  <th>Charities helped</th>
                </tr>
              </thead>
              <tbody>
                {donorsToShow.map((donor) => (
                  <DonorImpactRow
                    key={donor.id}
                    donor={donor}
                    donations={donations}
                    approvedRequests={approvedRequests}
                    organisations={organisations}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  );
}

export default Dashboard;
