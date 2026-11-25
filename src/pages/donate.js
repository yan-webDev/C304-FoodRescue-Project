// WX - Donor module
// Create Donation page: form to list surplus food.
// Features: name, category, quantity, Halal tag, storage type, expiry and pickup time, validation.

import { useState } from "react";

function Donate({ currentOrg, foodCategories, setDonations }) {
  const [foodName, setFoodName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [isHalal, setIsHalal] = useState(false);
  const [storageType, setStorageType] = useState("Room temperature");
  const [expiryTime, setExpiryTime] = useState("");
  const [pickupStart, setPickupStart] = useState("");
  const [pickupEnd, setPickupEnd] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState({});

  return (
    <main className="page">
      <h1>Create Donation</h1>
      <p className="page-subtitle">
        List your surplus food so charities can request it{" "}
      </p>

      {/* Success message: only shows when success is not "" */}
      {success && <p className="message message-success">{success}</p>}
    </main>
  );
}

export default Donate;
