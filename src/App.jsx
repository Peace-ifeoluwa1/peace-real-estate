import { useState, useEffect } from "react";
import properties from "./data";
import "./App.css";

function formatPrice(price) {
  return "₦" + price.toLocaleString("en-NG");
}

function PropertyCard({
  property,
  favorites,
  toggleFavorite,
  viewProperty,
}) {
  return (
    <div className="property-card">
      <div className="property-image">
        <img src={property.image} alt={property.title} />

        <span className="badge">{property.purpose}</span>

        <button
          type="button"
          className="heart"
          onClick={() => toggleFavorite(property.id)}
        >
          {favorites.includes(property.id) ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="property-info">
        <h3>{property.title}</h3>

        <p className="location">📍 {property.location}</p>

        <h2>{formatPrice(property.price)}</h2>

        <div className="property-features">
          <span>🛏 {property.bedrooms} Beds</span>
          <span>🚿 {property.bathrooms} Baths</span>
          <span>📐 {property.size}</span>
        </div>

        <button
          type="button"
          className="details-btn"
          onClick={() => viewProperty(property)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("home");

  const [selectedProperty, setSelectedProperty] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("favorites"));
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.error("Failed to parse favorites from localStorage:", error);
      return [];
    }
  });

  const [location, setLocation] = useState("");
  const [purpose, setPurpose] = useState("All");
  const [propertyType, setPropertyType] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("All");
  const [bathrooms, setBathrooms] = useState("All");
  const [sort, setSort] = useState("newest");

  // Save favourites
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add or remove favourite
  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((item) => item !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

  // Filter properties
  const filteredProperties = properties.filter((property) => {
    const matchesLocation = property.location
      .toLowerCase()
      .includes(location.trim().toLowerCase());

    const matchesPurpose = purpose === "All" || property.purpose === purpose;

    const matchesType =
      propertyType === "All" || property.type === propertyType;

    const parsedMaxPrice = Number(maxPrice);
    const matchesPrice =
      maxPrice === "" ||
      (!isNaN(parsedMaxPrice) &&
        parsedMaxPrice >= 0 &&
        property.price <= parsedMaxPrice);

    const matchesBedrooms =
      bedrooms === "All" || property.bedrooms >= Number(bedrooms);

    const matchesBathrooms =
      bathrooms === "All" || property.bathrooms >= Number(bathrooms);

    return (
      matchesLocation &&
      matchesPurpose &&
      matchesType &&
      matchesPrice &&
      matchesBedrooms &&
      matchesBathrooms
    );
  });

  // Sort a shallow copy so original array order isn't mutated in place
  const sortedProperties = [...filteredProperties];

  if (sort === "low") {
    sortedProperties.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    sortedProperties.sort((a, b) => b.price - a.price);
  }

  if (sort === "newest") {
    sortedProperties.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  // Open property details
  function viewProperty(property) {
    setSelectedProperty(property);
    setPage("details");
    window.scrollTo(0, 0);
  }

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 onClick={() => setPage("home")}>
          Dream<span>Homes.</span>
        </h2>

        <div className="nav-links">
          <button type="button" onClick={() => setPage("home")}>
            Home
          </button>

          <button type="button" onClick={() => setPage("listings")}>
            Properties
          </button>

          <button type="button" onClick={() => setPage("favorites")}>
            Favorites ({favorites.length})
          </button>
        </div>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="small-title">FIND YOUR PERFECT HOME</p>

              <h1>
                Find a Place <br />
                You Can Call <span>Home.</span>
              </h1>

              <p>
                Discover beautiful properties for sale and rent. Your dream home
                is just a search away.
              </p>

              <button
                type="button"
                className="hero-btn"
                onClick={() => setPage("listings")}
              >
                Explore Properties
              </button>
            </div>
          </section>

          {/* SEARCH SECTION */}
          <section className="search-section">
            <h2>Find Your Property</h2>

            <div className="search-box">
              <input
                type="text"
                placeholder="Enter location..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />

              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
              >
                <option value="All">Buy or Rent</option>
                <option value="Buy">Buy</option>
                <option value="Rent">Rent</option>
              </select>

              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
              >
                <option value="All">Property Type</option>
                <option value="House">House</option>
                <option value="Apartment">Apartment</option>
                <option value="Land">Land</option>
                <option value="Commercial">Commercial</option>
              </select>

              <button type="button" onClick={() => setPage("listings")}>
                Search
              </button>
            </div>
          </section>

          {/* FEATURED PROPERTIES */}
          <section className="properties-section">
            <div className="section-heading">
              <div>
                <p>OUR COLLECTION</p>
                <h2>Featured Properties</h2>
              </div>

              <button type="button" onClick={() => setPage("listings")}>
                View All →
              </button>
            </div>

            <div className="property-grid">
              {properties.slice(0, 3).map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  viewProperty={viewProperty}
                />
              ))}
            </div>
          </section>
        </>
      )}

      {/* LISTINGS PAGE */}
      {page === "listings" && (
        <section className="properties-section">
          <div className="section-heading">
            <div>
              <p>EXPLORE OUR COLLECTION</p>
              <h2>Available Properties</h2>
            </div>
          </div>

          <div className="filters">
            <input
              type="text"
              placeholder="Search location..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
            >
              <option value="All">Buy or Rent</option>
              <option value="Buy">Buy</option>
              <option value="Rent">Rent</option>
            </select>

            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="House">House</option>
              <option value="Apartment">Apartment</option>
              <option value="Land">Land</option>
              <option value="Commercial">Commercial</option>
            </select>

            <input
              type="number"
              min="0"
              placeholder="Maximum price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />

            <select
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
            >
              <option value="All">Bedrooms</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
            </select>

            <select
              value={bathrooms}
              onChange={(e) => setBathrooms(e.target.value)}
            >
              <option value="All">Bathrooms</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
            </select>

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          <p className="result-count">
            {sortedProperties.length} properties found
          </p>

          <div className="property-grid">
            {sortedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                viewProperty={viewProperty}
              />
            ))}
          </div>

          {sortedProperties.length === 0 && (
            <h3 className="empty">No properties found. Try another search.</h3>
          )}
        </section>
      )}

      {/* PROPERTY DETAILS PAGE */}
      {page === "details" && selectedProperty && (
        <section className="details-page">
          <button
            type="button"
            className="back-btn"
            onClick={() => setPage("listings")}
          >
            ← Back to Properties
          </button>

          <h1>{selectedProperty.title}</h1>

          <p className="location">📍 {selectedProperty.location}</p>

          <div className="gallery">
            {selectedProperty.images.map((image, index) => (
              <img key={index} src={image} alt={selectedProperty.title} />
            ))}
          </div>

          <div className="details-layout">
            <div className="details-info">
              <h2>{formatPrice(selectedProperty.price)}</h2>

              <p>{selectedProperty.description}</p>

              <h3>Property Information</h3>

              <div className="property-features">
                <span>🛏 {selectedProperty.bedrooms} Bedrooms</span>
                <span>🚿 {selectedProperty.bathrooms} Bathrooms</span>
                <span>📐 {selectedProperty.size}</span>
              </div>

              <h3>Property Features</h3>

              <div className="features-list">
                {selectedProperty.features.map((feature, index) => (
                  <p key={index}>✓ {feature}</p>
                ))}
              </div>

              <button
                type="button"
                className="details-btn"
                onClick={() => toggleFavorite(selectedProperty.id)}
              >
                {favorites.includes(selectedProperty.id)
                  ? "❤️ Remove from Favorites"
                  : "🤍 Add to Favorites"}
              </button>
            </div>

            {/* CONTACT AGENT FORM */}
            <div className="contact-card">
              <h2>Contact Agent</h2>

              <p>Interested in this property? Send us a message.</p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Your message has been submitted successfully!");
                  e.target.reset();
                }}
              >
                <input type="text" placeholder="Your Name" required />

                <input type="email" placeholder="Email Address" required />

                <input type="tel" placeholder="Phone Number" required />

                <textarea placeholder="Your Message" required />

                <button type="submit">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* FAVORITES PAGE */}
      {page === "favorites" && (
        <section className="properties-section">
          <p>YOUR SAVED COLLECTION</p>

          <h2>My Favorite Properties</h2>

          <div className="property-grid">
            {properties
              .filter((property) => favorites.includes(property.id))
              .map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  viewProperty={viewProperty}
                />
              ))}
          </div>

          {favorites.length === 0 && (
            <h3 className="empty">
              You have not saved any properties yet.
            </h3>
          )}
        </section>
      )}

      {/* FOOTER */}
      <footer>
        <h2>
          Dream<span>Homes.</span>
        </h2>

        <p>Helping you find the perfect place to call home.</p>

        <p>© 2026 DreamHomes. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;