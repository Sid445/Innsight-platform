import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getOwnerOffers,
  acceptOffer,
  rejectOffer
} from "../api/offerApi";

export default function OwnerOffers() {
  const [offers, setOffers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getOwnerOffers()
      .then((res) => setOffers(res.data))
      .catch(() => alert("Failed to load offers"));
  }, []);

  const handleDecision = async (offerId, action) => {
    try {
      if (action === "accept") {
        await acceptOffer(offerId);
        alert("Offer Accepted");
      } else {
        await rejectOffer(offerId);
        alert("Offer Rejected");
      }

      // Update UI locally
      setOffers((prev) =>
        prev.map((o) =>
          o.id === offerId
            ? { ...o, status: action === "accept" ? "ACCEPTED" : "REJECTED" }
            : o
        )
      );
    } catch {
      alert("Action failed");
    }
  };

  return (
    <div>
      <h2>Offers on My Properties</h2>

      <button onClick={() => navigate("/")}>Back</button>

      {offers.length === 0 && <p>No offers yet</p>}

      <ul>
  {offers.map((offer) => (
    <li key={offer.offerId} style={{ marginBottom: "20px" }}>
      <p><b>Property ID:</b> {offer.propertyId}</p>
      <p><b>Customer:</b> {offer.customerName}</p>
      <p><b>Amount:</b> ₹{offer.offeredAmount}</p>
      <p><b>Remarks:</b> {offer.remarks || "—"}</p>
      <p><b>Status:</b> {offer.status}</p>
      <p><b>Created:</b> {new Date(offer.createdAt).toLocaleString()}</p>

      {offer.status === "PENDING" && (
        <>
          <button onClick={() => handleDecision(offer.offerId, "accept")}>
            Accept
          </button>
          <button onClick={() => handleDecision(offer.offerId, "reject")}>
            Reject
          </button>
        </>
      )}
    </li>
  ))}
</ul>

    </div>
  );
}
