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
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setSuccess("");

    const newErrors = {};

    // --- Food name ---
    if (foodName.trim() === "") {
      newErrors.foodName = "Please enter the food name.";
    }

    // --- Category ---
    if (categoryId === "") {
      newErrors.categoryId = "Please choose a category.";
    }

    // --- Quantity: whole number above 0 ---
    const qty = Number(quantity);
    if (quantity === "" || !Number.isInteger(qty) || qty <= 0) {
      newErrors.quantity = "Quantity must be a whole number above 0.";
    }

    // --- Unit ---
    if (unit.trim() === "") {
      newErrors.unit = "Please enter a unit, e.g. loaves or packs.";
    }

    // --- Weight: number above 0 (decimals OK) ---
    // TODO: weightKg is empty OR Number(weightKg) <= 0
    if (weightKg === "" || Number(weightKg) <= 0) {
      newErrors.weightKg = "Weight must be more than 0 kg.";
    }

    // --- Expiry: filled in and in the future ---
    if (expiryTime === "") {
      newErrors.expiryTime = "Please choose when the food expires.";
    } else if (new Date(expiryTime) <= new Date()) {
      newErrors.expiryTime = "Expiry time must be in the future.";
    }

    // --- Pickup start / end filled in ---

    if (pickupStart === "") {
      newErrors.pickupStart = "Please choose when pickup starts.";
    }
    if (pickupEnd === "") {
      newErrors.pickupEnd = "Please choose when pickup ends.";
    }

    // --- Pickup window makes sense (only check if both are filled) ---
    if (pickupStart !== "" && pickupEnd !== "") {
      if (new Date(pickupEnd) <= new Date(pickupStart)) {
        newErrors.pickupEnd = "Pickup end must be after pickup start.";
      } else if (
        expiryTime !== "" &&
        new Date(pickupEnd) > new Date(expiryTime)
      ) {
        newErrors.pickupEnd = "Pickup must end before the food expires.";
      }
    }

    // --- Stop if anything is wrong ---
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return; // nothing below this runs
    }

    const newDonation = {
      id: Date.now(), // unique number based on the current time
      donorId: currentOrg.id, // who is logged in ("Viewing as")
      foodName: foodName.trim(),
      categoryId: Number(categoryId), // "1" → 1
      quantity: Number(quantity),
      quantityLeft: Number(quantity),
      unit: unit.trim(),
      weightKg: Number(weightKg),
      isHalal: isHalal,
      storageType: storageType,
      expiryTime: new Date(expiryTime).toISOString(),
      pickupStart: new Date(pickupStart).toISOString(),
      pickupEnd: new Date(pickupEnd).toISOString(),
      status: "Available",
      imageUrl: "",
      createdAt: new Date().toISOString(),
    };

    setDonations((prev) => [...prev, newDonation]);

    // Feedback
    setErrors({});
    setSuccess(
      `"${newDonation.foodName}" has been listed! Charities can now request it.`,
    );

    // Clear the form
    setFoodName("");
    setCategoryId("");
    setQuantity("");
    setUnit("");
    setWeightKg("");
    setIsHalal(false);
    setStorageType("Room temperature");
    setExpiryTime("");
    setPickupStart("");
    setPickupEnd("");
  }

  if (!currentOrg.verified) {
    return (
      <main className="page">
        <h1>Create Donation</h1>
        <p className="message message-info">
          Your organisation is waiting to be verified by the FoodRescue admin.
          You can list food once your account has been verified.
        </p>
      </main>
    );
  }

  return (
    <main className="page">
      <h1>Create Donation</h1>
      <p className="page-subtitle">
        List your surplus food so charities can request it{" "}
      </p>

      {/* Success message: only shows when success is not "" */}
      {success && <p className="message message-success">{success}</p>}

      <form onSubmit={handleSubmit} noValidate>
        {/* ----- Food name (text input example) ----- */}
        <div className="form-field">
          <label htmlFor="food-name">Food name</label>
          <input
            id="food-name"
            type="text"
            placeholder="e.g. Wholemeal Bread Loaves"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
            className={errors.foodName ? "input-error" : ""}
          />
          {errors.foodName && <p className="error-text">{errors.foodName}</p>}
        </div>

        {/* ----- Category ----- */}
        <div className="form-field">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">-- Choose a category --</option>
            {/* loop through foodcategory */}
            {foodCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {errors.categoryId && (
            <p className="error-text">{errors.categoryId}</p>
          )}
        </div>

        {/* ----- Quantity ----- */}
        <div className="form-field">
          <label htmlFor="quantity">Quantity</label>

          <input
            id="quantity" // 2. id (must match htmlFor)
            type="number" // 3. type
            min="1"
            placeholder="e.g. 30"
            value={quantity} // 4. state variable
            onChange={(e) => setQuantity(e.target.value)} // 5. setter
            className={errors.quantity ? "input-error" : ""} // 6. error key
          />
          {errors.quantity && <p className="error-text">{errors.quantity}</p>}
        </div>

        {/* ----- Unit ----- */}
        <div className="form-field">
          <label htmlFor="unit">Unit</label>

          <input
            id="unit"
            type="text"
            placeholder="e.g. loaves, packs"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className={errors.unit ? "input-error" : ""}
          />
          {errors.unit && <p className="error-text">{errors.unit}</p>}
        </div>

        {/* ----- Weight ----- */}
        <div className="form-field">
          <label htmlFor="weight">Total weight (kg)</label>
          <input
            id="weight"
            type="number"
            min="0"
            step="0.1"
            placeholder="e.g. 15"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className={errors.weightKg ? "input-error" : ""}
          />
          {errors.weightKg && <p className="error-text">{errors.weightKg}</p>}
        </div>

        {/* ----- Halal (checkbox example: uses checked, not value) ----- */}
        <div className="checkbox" style={{ marginBottom: "1.6rem" }}>
          <input
            id="halal"
            type="checkbox"
            checked={isHalal}
            onChange={(e) => setIsHalal(e.target.checked)}
          />
          <label htmlFor="halal">This food is Halal</label>
        </div>

        {/* -------Storage------- */}
        <div className="form-field">
          <label htmlFor="storage">Storage type</label>
          <select
            id="storage"
            value={storageType}
            onChange={(e) => setStorageType(e.target.value)}
          >
            <option value="Room temperature">Room temperature</option>
            <option value="Chilled">Chilled</option>
            <option value="Frozen">Frozen</option>
          </select>
        </div>

        {/* ----- Expiry time ----- */}
        <div className="form-field">
          <label htmlFor="expiry">Expiry time</label>
          <input
            id="expiry"
            type="datetime-local"
            value={expiryTime}
            onChange={(e) => setExpiryTime(e.target.value)}
            className={errors.expiryTime ? "input-error" : ""}
          />
          {errors.expiryTime && (
            <p className="error-text">{errors.expiryTime}</p>
          )}
        </div>

        {/* ----- PickupStart  ----- */}
        <div className="form-field">
          <label htmlFor="start">Pickup Start</label>
          <input
            id="start"
            type="datetime-local"
            value={pickupStart}
            onChange={(e) => setPickupStart(e.target.value)}
            className={errors.pickupStart ? "input-error" : ""}
          />
          {errors.pickupStart && (
            <p className="error-text">{errors.pickupStart}</p>
          )}
        </div>

        {/* ----- PickupEnd ----- */}
        <div className="form-field">
          <label htmlFor="end">Pick Up End</label>
          <input
            id="end"
            type="datetime-local"
            value={pickupEnd}
            onChange={(e) => setPickupEnd(e.target.value)}
            className={errors.pickupEnd ? "input-error" : ""}
          />
          {errors.pickupEnd && <p className="error-text">{errors.pickupEnd}</p>}
        </div>

        <button type="submit" className="btn btn-primary">
          List donation
        </button>
      </form>
    </main>
  );
}

export default Donate;
