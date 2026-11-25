// Shared component - set up by Yan
// Navbar: top bar with page links and the "Viewing as" menu.
// Links change depending on the current user role (donor, charity, admin).

// Which links each role sees
const linksByRole = {
  donor: [
    { page: "dashboard", label: "Dashboard" },
    { page: "donate", label: "Create Donation" },
    { page: "myDonations", label: "My Donations" },
    { page: "schedule", label: "Collection Schedule" },
  ],
  charity: [
    { page: "dashboard", label: "Dashboard" },
    { page: "available", label: "Available Donations" },
    { page: "myRequests", label: "My Requests" },
    { page: "schedule", label: "Collection Schedule" },
  ],
  admin: [
    { page: "dashboard", label: "Dashboard" },
    { page: "orgs", label: "Manage Organisations" },
    { page: "schedule", label: "Collection Schedule" },
  ],
};

function Navbar({ users, organisations, currentUserId, currentOrg, page, onNavigate, onChangeUser }) {
  const links = linksByRole[currentOrg.role];

  function handleUserChange(e) {
    onChangeUser(Number(e.target.value));
  }

  return (
    <header className="navbar">
      <span className="logo">FoodRescue</span>

      <nav className="nav-links">
        {links.map((link) => (
          <button
            key={link.page}
            className={page === link.page ? "nav-link active" : "nav-link"}
            onClick={() => onNavigate(link.page)}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <div className="viewing-as">
        <label htmlFor="viewing-as">Viewing as</label>
        <select id="viewing-as" value={currentUserId} onChange={handleUserChange}>
          {users.map((user) => {
            const org = organisations.find((o) => o.id === user.organisationId);
            return (
              <option key={user.id} value={user.id}>
                {org.name} ({org.role})
              </option>
            );
          })}
        </select>
      </div>
    </header>
  );
}

export default Navbar;