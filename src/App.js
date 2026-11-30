import { useState } from "react";

import {
  users,
  organisations as initialOrganisations,
  donations as initialDonations,
  requests as initialRequests,
  foodCategories,
} from "./data/mockData";
import { findById } from "./helpers/helpers";

import Navbar from "./components/navbar";
import Dashboard from "./pages/dashboard";
import Donate from "./pages/donate";
import MyDonations from "./pages/myDonations";
import Available from "./pages/available";
import Details from "./pages/details";
import MyRequests from "./pages/myRequests";
import Schedule from "./pages/schedule";
import Orgs from "./pages/orgs";

function App() {
  // ----- State -----
  const [currentUserId, setCurrentUserId] = useState(5); // start as Hope Community Pantry (charity)
  const [page, setPage] = useState("dashboard");
  const [selectedDonationId, setSelectedDonationId] = useState(null);

  const [organisations, setOrganisations] = useState(initialOrganisations);
  const [donations, setDonations] = useState(initialDonations);
  const [requests, setRequests] = useState(initialRequests);

  // ----- Who is using the app right now -----
  const currentUser = findById(users, currentUserId);
  const currentOrg = findById(organisations, currentUser.organisationId);

  // ----- Event handlers -----
  function handleChangeUser(userId) {
    setCurrentUserId(userId);
    setPage("dashboard"); // new user starts on the Dashboard
    setSelectedDonationId(null);
  }

  function handleNavigate(newPage) {
    setPage(newPage);
    window.scrollTo(0, 0); // NEW: not from lessons — start each page at the top
  }

  // Charity clicks a donation card → open Donation Details
  function handleSelectDonation(donationId) {
    setSelectedDonationId(donationId);
    setPage("details");
    window.scrollTo(0, 0); // NEW: not from lessons — show the breadcrumb and photo first
  }

  // Breadcrumb on Donation Details → go back to the list
  function handleBackToList() {
    setSelectedDonationId(null);
    setPage("available");
    window.scrollTo(0, 0); // NEW: not from lessons
  }

  return (
    <div className="app">
      <Navbar
        users={users}
        organisations={organisations}
        donations={donations}
        requests={requests}
        currentUserId={currentUserId}
        currentOrg={currentOrg}
        page={page}
        onNavigate={handleNavigate}
        onChangeUser={handleChangeUser}
      />

      {/* ----- Shared pages (Linn) ----- */}
      {page === "dashboard" && (
        <Dashboard
          currentOrg={currentOrg}
          donations={donations}
          requests={requests}
          organisations={organisations}
        />
      )}

      {page === "schedule" && (
        <Schedule
          currentOrg={currentOrg}
          donations={donations}
          requests={requests}
          setRequests={setRequests}
          organisations={organisations}
        />
      )}

      {/* ----- Donor pages (WX) ----- */}
      {page === "donate" && (
        <Donate
          currentOrg={currentOrg}
          foodCategories={foodCategories}
          setDonations={setDonations}
        />
      )}

      {page === "myDonations" && (
        <MyDonations
          currentOrg={currentOrg}
          donations={donations}
          setDonations={setDonations}
          requests={requests}
          setRequests={setRequests}
          organisations={organisations}
          foodCategories={foodCategories}
        />
      )}

      {/* ----- Charity pages (Yan) ----- */}
      {page === "available" && (
        <Available
          currentOrg={currentOrg}
          donations={donations}
          organisations={organisations}
          foodCategories={foodCategories}
          onSelectDonation={handleSelectDonation}
        />
      )}

      {page === "details" && (
        <Details
          donationId={selectedDonationId}
          currentOrg={currentOrg}
          donations={donations}
          organisations={organisations}
          foodCategories={foodCategories}
          requests={requests}
          setRequests={setRequests}
          onBack={handleBackToList}
        />
      )}

      {page === "myRequests" && (
        <MyRequests
          currentOrg={currentOrg}
          requests={requests}
          setRequests={setRequests}
          donations={donations}
          organisations={organisations}
        />
      )}

      {/* ----- Admin pages (Linn) ----- */}
      {page === "orgs" && (
        <Orgs
          organisations={organisations}
          setOrganisations={setOrganisations}
        />
      )}
    </div>
  );
}

export default App;