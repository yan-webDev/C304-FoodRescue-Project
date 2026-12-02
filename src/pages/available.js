// Yan - Charity module
// Available Donations page: browse food from all donors as cards.
// Features: soonest expiry first, urgent badge, "Matches your needs" badge, search and filter.

import { useState } from "react";
import DonationCard from "../components/card";
import EmptyState from "../components/empty";
import { findById, isUrgent } from "../helpers/helpers";

// Options for the filter dropdowns (they never change)
const AREAS = ["Central", "East", "North", "North-East", "West"];
const STORAGE_TYPES = ["Room temperature", "Chilled", "Frozen"];

// Does this donation suit the charity? (Halal rule + same area)
function matchesNeeds(donation, donor, charity) {
  const halalOk = !charity.halalOnly || donation.isHalal;
  const sameArea = donor.area === charity.area;
  return halalOk && sameArea;
}

function Available({ donations, organisations, foodCategories, currentOrg, onSelectDonation }) {
  // ----- Search and filter state (controlled inputs) -----
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState(0); // 0 = all categories
  const [area, setArea] = useState("All");
  const [storage, setStorage] = useState("All");
  const [halalOnly, setHalalOnly] = useState(false);
  const [expiringSoon, setExpiringSoon] = useState(false);

  function handleClearFilters() {
    setSearch("");
    setCategoryId(0);
    setArea("All");
    setStorage("All");
    setHalalOnly(false);
    setExpiringSoon(false);
  }

  // ----- 1. Only food that charities can still request -----
  // Hide food from donors the admin has deactivated
  const availableDonations = donations.filter((donation) => {
    const donor = findById(organisations, donation.donorId);
    return donation.status === "Available" && donation.quantityLeft > 0 && donor.verified;
  });

  // ----- 2. Apply search and filters -----
  const searchText = search.trim().toLowerCase();

  const filteredDonations = availableDonations.filter((donation) => {
    const donor = findById(organisations, donation.donorId);

    const matchesSearch = donation.foodName.toLowerCase().includes(searchText);
    const matchesCategory = categoryId === 0 || donation.categoryId === categoryId;
    const matchesArea = area === "All" || donor.area === area;
    const matchesStorage = storage === "All" || donation.storageType === storage;
    const matchesHalal = !halalOnly || donation.isHalal;
    const matchesExpiring = !expiringSoon || isUrgent(donation.expiryTime);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesArea &&
      matchesStorage &&
      matchesHalal &&
      matchesExpiring
    );
  });

  // ----- 3. NEW: not from lessons — sort a copy, soonest expiry first -----
  const sortedDonations = [...filteredDonations].sort(
    (a, b) => new Date(a.expiryTime) - new Date(b.expiryTime)
  );

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <h1>Available Donations</h1>
          <p className="page-subtitle">
            Food from donors near you. Soonest to expire is shown first.
          </p>
        </div>
        <p className="results-count">
          Showing {sortedDonations.length} of {availableDonations.length} donations
        </p>
      </div>

      <section className="list-panel">
        {/* ----- Search and filter bar ----- */}
        <div className="filters">
          <label htmlFor="search" className="visually-hidden">
            Search food
          </label>
          <input
            id="search"
            type="search"
            placeholder="Search food name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <label htmlFor="area" className="visually-hidden">
            Area
          </label>
          <select id="area" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="All">All areas</option>
            {AREAS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>

          <label htmlFor="storage" className="visually-hidden">
            Storage type
          </label>
          <select id="storage" value={storage} onChange={(e) => setStorage(e.target.value)}>
            <option value="All">All storage</option>
            {STORAGE_TYPES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={halalOnly}
              onChange={(e) => setHalalOnly(e.target.checked)}
            />
            Halal only
          </label>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={expiringSoon}
              onChange={(e) => setExpiringSoon(e.target.checked)}
            />
            Expiring soon
          </label>
        </div>

        {/* ----- Category chips: click one to filter ----- */}
        <div className="chips" role="group" aria-label="Category">
          <button
            className={categoryId === 0 ? "chip active" : "chip"}
            onClick={() => setCategoryId(0)}
          >
            All
          </button>
          {foodCategories.map((category) => (
            <button
              key={category.id}
              className={categoryId === category.id ? "chip active" : "chip"}
              onClick={() => setCategoryId(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* ----- Donation rows, or an empty state if nothing matches ----- */}
        {sortedDonations.length > 0 ? (
          <div className="donation-list">
            {sortedDonations.map((donation) => {
              const donor = findById(organisations, donation.donorId);
              const category = findById(foodCategories, donation.categoryId);
              return (
                <DonationCard
                  key={donation.id}
                  donation={donation}
                  donor={donor}
                  categoryName={category.name}
                  matches={matchesNeeds(donation, donor, currentOrg)}
                  onSelect={onSelectDonation}
                />
              );
            })}
          </div>
        ) : (
          <EmptyState
            title="No donations match"
            message="Try another search or clear the filters."
          >
            <button className="btn btn-secondary" onClick={handleClearFilters}>
              Clear filters
            </button>
          </EmptyState>
        )}
      </section>
    </main>
  );
}

export default Available;