import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { isOwner, isCustomer } from "../utils/roles";
import { getAllProperties } from "../api/propertyApi";
import "./PropertyList.css";

export default function PropertyList() {
  const [properties, setProperties] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllProperties()
      .then((res) => setProperties(res.data))
      .catch(() => alert("Failed to load properties"));
  }, []);




  return (
    <div className="page-container app-container">
      <h2 className="page-title">Property List</h2>

      {/* Role actions */}
      <div className="action-bar">
        {isOwner() && (
          <>
            <button
              className="primary-btn"
              onClick={() => navigate("/properties/create")}
            >
              Add Property
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/owner/offers")}
            >
              View Offers
            </button>
          </>
        )}

        {isCustomer() && (
          <>
            <span className="info-text">
              You can browse and book properties
            </span>

            <button
              className="secondary-btn"
              onClick={() => navigate("/favorites")}
            >
              My Favorites
            </button>
          </>
        )}
      </div>

      {/* Property grid */}

        {properties.length === 0 && (
          <p className="info-text">
            No properties available yet.
          </p>
        )}
      <div className="property-grid">
        {properties.map((p) => (
          <div key={p.id} className="property-card">
            {p.imageUrl && (
              <img
                src={`http://localhost:8080${p.imageUrl}`}
                alt={p.title}
                className="property-image"
              />
            )}

            <div className="property-content">
              <h3 className="property-title">{p.title}</h3>
              <p className="property-city">City: {p.city}</p>
              <p className="property-price">₹{p.price}</p>
              <p className="property-type">{p.listingType}</p>

              <button
                className="primary-btn full-width"
                onClick={() => navigate(`/properties/${p.id}`)}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
