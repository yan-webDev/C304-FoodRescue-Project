// Linn - Admin and Coordination module
// Manage Organisations page (admin only): list of all donors and charities.
// Features: verify or deactivate accounts.

import { useState } from "react";
import StatusBadge from "../components/badge";
import EmptyState from "../components/empty";
import { findById } from "../helpers/helpers";

// Tabs: [label, which role it shows]
const ROLE_TABS = [
  { label: "All", role: "All" },
  { label: "Donors", role: "donor" },
  { label: "Charities", role: "charity" },
  { label: "Not verified", role: "unverified" },
];

// Official list of registered charities in Singapore (admin checks charities here)
const CHARITY_PORTAL_URL = "https://www.charities.gov.sg";

// ----- One organisation (only used on this page) -----
function OrgCard({ org, onVerify, onDeactivate }) {
  return (
    <article className="card">
      <div className="card-badges">
        <StatusBadge
          text={org.verified ? "Verified" : "Not verified"}
          type={org.verified ? "good" : "neutral"}
        />
      </div>

      <h3>{org.name}</h3>
      <p className="card-donor">
        {org.role === "donor" ? "Donor" : "Charity"} · {org.area}
      </p>

      <dl className="details-list org-details">
        <dt>Address</dt>
        <dd>{org.address}</dd>

        <dt>Contact</dt>
        <dd>{org.contactNumber}</dd>
      </dl>

      {org.halalOnly && (
        <div className="card-tags">
          <span className="tag">Halal food only</span>
        </div>
      )}

      {/* Admin checks charities on the official Charity Portal before verifying.
          target="_blank" opens the link in a new tab. */}
      {org.role === "charity" && !org.verified && (
        <a className="btn-link" href={CHARITY_PORTAL_URL} target="_blank" rel="noreferrer">
          Check on Charity Portal ↗
        </a>
      )}

      {org.verified ? (
        <button className="btn btn-secondary" onClick={() => onDeactivate(org.id)}>
          Deactivate
        </button>
      ) : (
        <button className="btn btn-primary" onClick={() => onVerify(org.id)}>
          Verify
        </button>
      )}
    </article>
  );
}

// ----- The page -----
function Orgs({ organisations, setOrganisations }) {
  const [roleFilter, setRoleFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [success, setSuccess] = useState("");

  // The admin account is not managed here
  const members = organisations.filter((org) => org.role !== "admin");

  // Does this organisation belong in the tab?
  function inTab(org, tabRole) {
    if (tabRole === "All") return true;
    if (tabRole === "unverified") return !org.verified;
    return org.role === tabRole;
  }

  function countTab(tabRole) {
    return members.filter((org) => inTab(org, tabRole)).length;
  }

  // ----- Apply tab and search, then show "Not verified" first -----
  const searchText = search.trim().toLowerCase();

  const shownOrgs = members.filter(
    (org) => inTab(org, roleFilter) && org.name.toLowerCase().includes(searchText)
  );

  // Organisations waiting for checks first, then verified ones (L09 spread)
  const notVerifiedOrgs = shownOrgs.filter((org) => !org.verified);
  const verifiedOrgs = shownOrgs.filter((org) => org.verified);
  const sortedOrgs = [...notVerifiedOrgs, ...verifiedOrgs];

  // ----- Event handlers: change only one organisation (L09 map + spread) -----
  function setVerified(orgId, verified) {
    setOrganisations((prev) =>
      prev.map((org) => (org.id === orgId ? { ...org, verified: verified } : org))
    );
  }

  function handleVerify(orgId) {
    const org = findById(organisations, orgId);
    setVerified(orgId, true);
    setSuccess(`${org.name} is now verified and can use FoodRescue.`);
  }

  function handleDeactivate(orgId) {
    const org = findById(organisations, orgId);
    const action = org.role === "donor" ? "list" : "request";
    setVerified(orgId, false);
    setSuccess(`${org.name} has been deactivated. It can no longer ${action} food until verified again.`);
  }

  return (
    <main className="page">
      <h1>Manage Organisations</h1>
      <p className="page-subtitle">
        Check each organisation, then verify it. Only verified organisations can list or request
        food.
      </p>

      {success && <p className="message message-success schedule-message">{success}</p>}

      {/* ----- Role tabs ----- */}
      <div className="tabs">
        {ROLE_TABS.map((tab) => (
          <button
            key={tab.role}
            className={roleFilter === tab.role ? "tab active" : "tab"}
            onClick={() => setRoleFilter(tab.role)}
          >
            {tab.label} ({countTab(tab.role)})
          </button>
        ))}
      </div>

      {/* ----- Search ----- */}
      <section className="filters orgs-search">
        <label htmlFor="org-search" className="visually-hidden">
          Search organisations
        </label>
        <input
          id="org-search"
          type="search"
          placeholder="Search organisation name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <p className="results-count">
        Showing {sortedOrgs.length} of {members.length} organisations
      </p>

      {/* ----- Organisation cards, or an empty state ----- */}
      {sortedOrgs.length > 0 ? (
        <div className="card-grid">
          {sortedOrgs.map((org) => (
            <OrgCard
              key={org.id}
              org={org}
              onVerify={handleVerify}
              onDeactivate={handleDeactivate}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="No organisations match" message="Try another search or tab.">
          <button
            className="btn btn-secondary"
            onClick={() => {
              setSearch("");
              setRoleFilter("All");
            }}
          >
            Show all
          </button>
        </EmptyState>
      )}
    </main>
  );
}

export default Orgs;
