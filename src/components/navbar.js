// Shared component - set up by Yan
// Navbar: top bar (logo, notification bell, profile menu) + left sidebar (page links).
// Links and notifications change depending on the current user role (donor, charity, admin).
// "Viewing as" (switch user for the demo) is inside the profile menu.

import { useState } from "react";
import { findById } from "../helpers/helpers";

// Icons for the sidebar links (SVG path shapes)
const icons = {
  home: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  calendar: "M3 5h18v16H3zM16 3v4M8 3v4M3 10h18",
  plus: "M12 5v14M5 12h14",
  box: "M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
};

// Which links each role sees
const linksByRole = {
  donor: [
    { page: "dashboard", label: "Dashboard", icon: icons.home },
    { page: "donate", label: "Create Donation", icon: icons.plus },
    { page: "myDonations", label: "My Donations", icon: icons.box },
    { page: "schedule", label: "Collection Schedule", icon: icons.calendar },
  ],
  charity: [
    { page: "dashboard", label: "Dashboard", icon: icons.home },
    { page: "available", label: "Available Donations", icon: icons.search },
    { page: "myRequests", label: "My Requests", icon: icons.list },
    { page: "schedule", label: "Collection Schedule", icon: icons.calendar },
  ],
  admin: [
    { page: "dashboard", label: "Dashboard", icon: icons.home },
    { page: "orgs", label: "Manage Organisations", icon: icons.users },
    { page: "schedule", label: "Collection Schedule", icon: icons.calendar },
  ],
};

// "Hope Community Pantry" → "HC"
function getInitials(name) {
  const words = name.split(" ");
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

// Build the notification list for the current organisation (newest first)
function getNotifications(currentOrg, organisations, donations, requests) {
  const notes = [];

  if (currentOrg.role === "charity") {
    // Replies to this charity's requests
    requests
      .filter((request) => request.charityId === currentOrg.id)
      .forEach((request) => {
        const donation = findById(donations, request.donationId);
        const donor = findById(organisations, donation.donorId);
        if (request.status === "Approved") {
          notes.push({
            id: `req-${request.id}-approved`,
            type: "good",
            text: `${donor.name} approved your request for ${request.quantity} ${donation.unit} of ${donation.foodName}.`,
            page: "myRequests",
          });
        }
        if (request.status === "Rejected") {
          notes.push({
            id: `req-${request.id}-rejected`,
            type: "neutral",
            text: `${donor.name} could not approve your request for ${donation.foodName}.`,
            page: "myRequests",
          });
        }
      });
  }

  if (currentOrg.role === "donor") {
    // New requests on this donor's food
    requests
      .filter((request) => request.status === "Pending")
      .forEach((request) => {
        const donation = findById(donations, request.donationId);
        if (donation.donorId !== currentOrg.id) return;
        const charity = findById(organisations, request.charityId);
        notes.push({
          id: `req-${request.id}-pending`,
          type: "urgent",
          text: `${charity.name} requested ${request.quantity} ${donation.unit} of ${donation.foodName}.`,
          page: "myDonations",
        });
      });
  }

  if (currentOrg.role === "admin") {
    // Organisations waiting for verification
    organisations
      .filter((org) => org.role !== "admin" && !org.verified)
      .forEach((org) => {
        notes.push({
          id: `org-${org.id}-unverified`,
          type: "urgent",
          text: `${org.name} is waiting for verification.`,
          page: "orgs",
        });
      });
  }

  return notes.reverse();
}

function Navbar({
  users,
  organisations,
  donations,
  requests,
  currentUserId,
  currentOrg,
  page,
  onNavigate,
  onChangeUser,
}) {
  // Which menu is open: "none", "bell" or "profile"
  const [openMenu, setOpenMenu] = useState("none");
  // Notification ids the user has already read
  const [readIds, setReadIds] = useState([]);

  const links = linksByRole[currentOrg.role];
  // Donation Details is part of "Available Donations", so keep that link highlighted
  const activePage = page === "details" ? "available" : page;
  const notifications = getNotifications(currentOrg, organisations, donations, requests);
  const unreadCount = notifications.filter((note) => !readIds.includes(note.id)).length;

  function toggleMenu(menu) {
    setOpenMenu((prev) => (prev === menu ? "none" : menu));
  }

  function handleOpenNote(note) {
    setReadIds((prev) => (prev.includes(note.id) ? prev : [...prev, note.id]));
    setOpenMenu("none");
    onNavigate(note.page);
  }

  function handleMarkAllRead() {
    setReadIds((prev) => [...prev, ...notifications.map((note) => note.id)]);
  }

  function handlePickUser(userId) {
    setOpenMenu("none");
    onChangeUser(userId);
  }

  function handleNavigate(newPage) {
    setOpenMenu("none");
    onNavigate(newPage);
  }

  return (
    <>
      {/* ----- Top bar: logo, bell and profile menu ----- */}
      <header className="topbar">
        <span className="logo">
          Food<span className="logo-accent">Rescue</span>
        </span>

        <div className="nav-actions">
          {/* ----- Notification bell ----- */}
          <div className="nav-menu-wrap">
            <button
              className={openMenu === "bell" ? "icon-btn open" : "icon-btn"}
              onClick={() => toggleMenu("bell")}
              aria-label={`Notifications, ${unreadCount} unread`}
              aria-expanded={openMenu === "bell"}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              {unreadCount > 0 && <span className="bell-badge">{unreadCount}</span>}
            </button>

            {openMenu === "bell" && (
              <div className="dropdown notif-panel">
                <div className="dropdown-header">
                  <h2>Notifications</h2>
                  {unreadCount > 0 && (
                    <button className="text-btn" onClick={handleMarkAllRead}>
                      Mark all as read
                    </button>
                  )}
                </div>

                {notifications.length === 0 ? (
                  <p className="dropdown-empty">You're all caught up.</p>
                ) : (
                  <ul className="notif-list">
                    {notifications.map((note) => {
                      const unread = !readIds.includes(note.id);
                      return (
                        <li key={note.id}>
                          <button
                            className={unread ? "notif-row unread" : "notif-row"}
                            onClick={() => handleOpenNote(note)}
                          >
                            <span className={`notif-dot notif-${note.type}`} aria-hidden="true"></span>
                            <span className="notif-text">{note.text}</span>
                            {unread && <span className="visually-hidden">(unread)</span>}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* ----- Profile menu ----- */}
          <div className="nav-menu-wrap">
            <button
              className={openMenu === "profile" ? "profile-btn open" : "profile-btn"}
              onClick={() => toggleMenu("profile")}
              aria-label="Account menu"
              aria-expanded={openMenu === "profile"}
            >
              <span className={`avatar avatar-${currentOrg.role}`}>{getInitials(currentOrg.name)}</span>
              <span className="profile-short">{currentOrg.name}</span>
              <span className="caret" aria-hidden="true">▾</span>
            </button>

            {openMenu === "profile" && (
              <div className="dropdown profile-panel">
                <div className="profile-head">
                  <span className={`avatar avatar-lg avatar-${currentOrg.role}`}>
                    {getInitials(currentOrg.name)}
                  </span>
                  <div>
                    <p className="profile-name">{currentOrg.name}</p>
                    <p className="profile-role">
                      {currentOrg.role} · {currentOrg.area}
                    </p>
                  </div>
                </div>

                <p className="dropdown-label">Viewing as (demo)</p>
                <ul className="account-list">
                  {users.map((user) => {
                    const org = findById(organisations, user.organisationId);
                    const current = user.id === currentUserId;
                    return (
                      <li key={user.id}>
                        <button
                          className={current ? "account-row current" : "account-row"}
                          onClick={() => handlePickUser(user.id)}
                        >
                          <span className={`avatar avatar-sm avatar-${org.role}`}>{getInitials(org.name)}</span>
                          <span className="account-text">
                            <span className="account-name">{org.name}</span>
                            <span className="account-role">{org.role}</span>
                          </span>
                          {current && <span className="account-check" aria-label="Current account">✓</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ----- Sidebar: page links for this role ----- */}
      <aside className="sidebar">
        <nav className="side-links" aria-label="Main">
          {links.map((link) => (
            <button
              key={link.page}
              className={activePage === link.page ? "side-link active" : "side-link"}
              onClick={() => handleNavigate(link.page)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={link.icon} />
              </svg>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="side-org">
          <p className="side-label">Viewing as (demo)</p>
          <p className="side-org-name">{currentOrg.name}</p>
          <p className="side-org-role">
            {currentOrg.role} · {currentOrg.area}
          </p>
        </div>
      </aside>
    </>
  );
}

export default Navbar;