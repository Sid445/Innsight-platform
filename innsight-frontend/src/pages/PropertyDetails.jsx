import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";



import {
  getPropertyById,
  deleteProperty,
  getMyPropertyById
} from "../api/propertyApi";

import {
  getMyFavorites,
  addFavorite,
  removeFavorite
} from "../api/favoriteApi";

import { createOffer,getMyOfferStatus } from "../api/offerApi";

import { isOwner, isCustomer } from "../utils/roles";


export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [offerStatus, setOfferStatus] = useState(null);


  // 🔹 Offer state (NEW)
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerAmount, setOfferAmount] = useState("");
  const [offerRemarks, setOfferRemarks] = useState("");
  const [submittingOffer, setSubmittingOffer] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1️⃣ Fetch property (role-based)
        const propertyRes = isOwner()
          ? await getMyPropertyById(id)
          : await getPropertyById(id);

        setProperty(propertyRes.data);

        // 2️⃣ Fetch favorites (customer only)
        if (isCustomer()) {
          const favRes = await getMyFavorites();
          setFavorites(favRes.data);
        }
      } catch (err) {
        alert("Property not found");
      }

      if (isCustomer()) {
          try {
            const statusRes = await getMyOfferStatus(id);
            setOfferStatus(statusRes.data); // PENDING / ACCEPTED / REJECTED
          } catch (err) {
            if (err.response?.status === 204) {
              setOfferStatus(null); // no offer
            }
          }
        }
    };


    fetchData();
  }, [id]);

  if (!property) return <p>Loading...</p>;

  // 3️⃣ Derived favorite state
  const isFavorited =
    isCustomer() && favorites.some((f) => f.id === property.id);

  return (
    <div>
      {/* OWNER ACTIONS */}
      {isOwner() && (
        <>
          <button onClick={() => navigate(`/properties/${property.id}/edit`)}>
            Edit Property
          </button>

          <button
            onClick={async () => {
              if (window.confirm("Delete this property?")) {
                await deleteProperty(property.id);
                navigate("/");
              }
            }}
          >
            Delete Property
          </button>
        </>
      )}

      {/* CUSTOMER FAVORITE TOGGLE */}
      {isCustomer() && (
        <button
          onClick={async () => {
            if (isFavorited) {
              await removeFavorite(property.id);
              setFavorites(favorites.filter(f => f.id !== property.id));
            } else {
              await addFavorite(property.id);
              setFavorites([...favorites, property]);
            }
          }}
        >
          {isFavorited ? "Remove from Favorites ❤️" : "Add to Favorites 🤍"}
        </button>
      )}

      {/* 🔹 CUSTOMER SEND OFFER BUTTON (NEW) */}
      {isCustomer() && (
      <>
        {offerStatus ? (
          <p>
            <b>Offer Status:</b> {offerStatus}
          </p>
          ) : (
          <button onClick={() => setShowOfferModal(true)}>
            Send Offer
          </button>
        )}
      </>
        )}


      {/* PROPERTY DETAILS */}
      {property.imageUrl && (
        <img
          src={`http://localhost:8080${property.imageUrl}`}
          alt={property.title}
          width="400"
        />
      )}

      <h2>{property.title}</h2>
      <p>{property.description}</p>

      <p><b>City:</b> {property.city}</p>
      <p><b>Price:</b> ₹{property.price}</p>
      <p><b>Listing Type:</b> {property.listingType}</p>

      <p>
        <b>Created On:</b>{" "}
        {property.createdOn
          ? new Date(property.createdOn).toLocaleString()
          : "N/A"}
      </p>

      {/* 🔹 OFFER MODAL (NEW) */}
      {showOfferModal && (
        <div style={{ border: "1px solid #ccc", padding: "16px", marginTop: "20px" }}>
          <h3>Send Offer</h3>

          <input
            type="number"
            placeholder="Offered Amount"
            value={offerAmount}
            onChange={(e) => setOfferAmount(e.target.value)}
          />

          <br /><br />

          <textarea
            placeholder="Remarks (optional)"
            value={offerRemarks}
            onChange={(e) => setOfferRemarks(e.target.value)}
          />

          <br /><br />

          <button
            disabled={submittingOffer}
            onClick={async () => {
              try {
                setSubmittingOffer(true);

                await createOffer({
                  propertyId: property.id,
                  offeredAmount: offerAmount,
                  remarks: offerRemarks
                });

                alert("Offer sent successfully");
                setOfferStatus("PENDING");
                setShowOfferModal(false);
                setOfferAmount("");
                setOfferRemarks("");
              } catch (err) {
                if (err.response?.status === 409) {
                  alert("You have already sent an offer for this property");
                } else {
                  alert("Failed to send offer");
                }
              } finally {
                setSubmittingOffer(false);
              }
            }}
          >
            Submit
          </button>

          <button onClick={() => setShowOfferModal(false)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
