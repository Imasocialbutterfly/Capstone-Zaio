import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Star,
  MapPin,
  Users,
  Bed,
  Bath,
  Menu,
  User,
  Globe,
  Search,
} from "lucide-react";
import airbnbLogo from "../../assets/airbnb-logo.png";
import * as S from "./LocationsPage.styled";
import AuthModal from "../auth/AuthModal";

const PROPERTY_TYPES = ["All", "Apartment", "House", "Condo", "Villa", "Cabin"];
const PRICE_RANGES = [
  { label: "All",           value: "all",     min: null, max: null },
  { label: "Under R1500",   value: "0-1500",  min: 0,    max: 1500 },
  { label: "R1500 - R3000", value: "1500-3000", min: 1500, max: 3000 },
  { label: "R3000 - R5000", value: "3000-5000", min: 3000, max: 5000 },
  { label: "Over R5000",    value: "5000+",   min: 5000, max: null },
];
const BEDROOM_OPTIONS = ["All", "1", "2", "3", "4+"];

const LocationsPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchInput, setSearchInput] = useState(searchParams.get("q") || "");

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authError, setAuthError] = useState("");

  const dropdownRef = useRef(null);
  const searchDebounceRef = useRef(null);

  const paramsString = searchParams.toString();

  // ── Keep the search input in sync with URL ─────────────────────
  useEffect(() => {
    setSearchInput(searchParams.get("q") || "");
  }, [paramsString]);

  // ── Fetch listings whenever the URL changes ────────────────────
  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const qs = new URLSearchParams();
        searchParams.forEach((v, k) => {
          if (v) qs.set(k, v);
        });
        if (!qs.has("limit")) qs.set("limit", "24");

        const res = await fetch(
          `http://localhost:4000/api/listings?${qs.toString()}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Failed to fetch listings");
        const data = await res.json();
        setListings(data.listings || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          console.error("Error fetching listings:", err);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, [paramsString]);

  // ── Click-outside for the profile dropdown ─────────────────────
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ── URL helpers ────────────────────────────────────────────────
  const updateParams = useCallback(
    (updates, opts = {}) => {
      const next = new URLSearchParams(searchParams);
      Object.entries(updates).forEach(([k, v]) => {
        if (v === null || v === undefined || v === "" || v === "all") {
          next.delete(k);
        } else {
          next.set(k, String(v));
        }
      });
      setSearchParams(next, { replace: opts.replace ?? false });
    },
    [searchParams, setSearchParams]
  );

  const removeParams = useCallback(
    (keys) => {
      const next = new URLSearchParams(searchParams);
      keys.forEach((k) => next.delete(k));
      setSearchParams(next);
    },
    [searchParams, setSearchParams]
  );

  const clearAll = useCallback(() => {
    setSearchInput("");
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = setTimeout(() => {
      const next = new URLSearchParams(searchParams);
      if (value) next.set("q", value);
      else next.delete("q");
      setSearchParams(next, { replace: true });
    }, 350);
  };

  const resetAuthForm = () => {
    setAuthError("");
    setAuthMode("login");
  };

  const handleAuthSubmit = async (credentials) => {
    try {
      setAuthError("");
      const endpoint = authMode === "login" ? "login" : "signup";
      const response = await fetch(
        `http://localhost:4000/api/users/${endpoint}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(credentials),
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Authentication failed");
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);
      setCurrentUser(data.user);
      setShowAuthModal(false);
    } catch (err) {
      setAuthError(err.message || "An error occurred");
      console.error("Auth error:", err);
    }
  };

  const handleProtectedAction = (action) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }
    action();
  };

  const handleListingClick = (id) => {
    navigate(`/listing/${id}`);
  };

  const handleBookClick = (e, listingId) => {
  e.stopPropagation();
  handleProtectedAction(() => {
    navigate(`/listing/${listingId}`);
  });
};

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setCurrentUser(null);
    setShowDropdown(false);
  };

  // ── Derived filter state from URL ──────────────────────────────
  const currentPropertyType = searchParams.get("propertyType") || "all";
  const currentBedrooms =
    searchParams.get("bedrooms") ||
    (searchParams.get("bedroomsMin") ? "4+" : "all");
  const currentPriceRange = (() => {
    const min = searchParams.get("minPrice");
    const max = searchParams.get("maxPrice");
    if (min === null && max === null) return "all";
    const match = PRICE_RANGES.find(
      (r) =>
        r.value !== "all" &&
        String(r.min ?? "") === String(min ?? "") &&
        String(r.max ?? "") === String(max ?? "")
    );
    return match ? match.value : "all";
  })();

  const setPropertyType = (type) => {
    updateParams({
      propertyType: type === "All" ? "" : type.toLowerCase(),
    });
  };

  const setBedrooms = (beds) => {
    if (beds === "All") {
      updateParams({ bedrooms: "", bedroomsMin: "" });
    } else if (beds === "4+") {
      updateParams({ bedrooms: "", bedroomsMin: "4" });
    } else {
      updateParams({ bedrooms: beds, bedroomsMin: "" });
    }
  };

  const setPriceRange = (range) => {
    if (range.value === "all") {
      updateParams({ minPrice: "", maxPrice: "" });
    } else {
      updateParams({
        minPrice: range.min ?? "",
        maxPrice: range.max ?? "",
      });
    }
  };

  // ── Describe the empty-state query ─────────────────────────────
  const describeQuery = () => {
    const city = searchParams.get("city");
    const q = searchParams.get("q");
    const adults = parseInt(searchParams.get("adults") || "0");
    const children = parseInt(searchParams.get("children") || "0");
    const guestTotal = adults + children;
    const location = city || q || "this area";
    const guestPart =
      guestTotal > 0
        ? ` for ${guestTotal} guest${guestTotal !== 1 ? "s" : ""}`
        : "";
    return `No exact matches in ${location}${guestPart}`;
  };

  const hasDates = searchParams.get("checkIn") || searchParams.get("checkOut");
  const hasGuests = searchParams.get("adults") || searchParams.get("children");
  const hasPrice = searchParams.get("minPrice") || searchParams.get("maxPrice");
  const hasLocation = searchParams.get("city") || searchParams.get("q");

  // ── Render ─────────────────────────────────────────────────────
  return (
    <div>
      <S.PageHeader>
        <S.HeaderContainer>
          <S.Logo src={airbnbLogo} alt="Airbnb" onClick={() => navigate("/")} />

          <S.HeaderRight>
            <S.IconButton>
              <Globe size={18} />
            </S.IconButton>

            <div style={{ position: "relative" }}>
              <S.ProfileMenu
                onClick={() =>
                  currentUser
                    ? setShowDropdown(!showDropdown)
                    : setShowAuthModal(true)
                }
              >
                <Menu size={18} />
                <User size={18} />
              </S.ProfileMenu>

              {showDropdown && currentUser && (
                <S.DropdownMenu ref={dropdownRef}>
                  <S.MenuItem onClick={() => navigate("/my-reservations")}>
                    Trips
                  </S.MenuItem>
                  <S.MenuItem onClick={() => navigate("/wishlist")}>
                    Wishlist
                  </S.MenuItem>
                  <S.MenuSeparator />
                  <S.MenuItem onClick={handleLogout}>Logout</S.MenuItem>
                </S.DropdownMenu>
              )}
            </div>
          </S.HeaderRight>
        </S.HeaderContainer>
      </S.PageHeader>

      <S.LocationsContainer>
        <S.LocationsHeader>
          <h1>Find your next stay</h1>
          <p>Search low prices on hotels, homes and much more...</p>
        </S.LocationsHeader>

        <S.StyledSearchBar>
          <input
            type="text"
            placeholder="Search by location, property type, or amenities..."
            value={searchInput}
            onChange={handleSearchInputChange}
          />
        </S.StyledSearchBar>

        <S.SearchFilters>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <strong style={{ alignSelf: "center" }}>Property Type:</strong>
            {PROPERTY_TYPES.map((type) => (
              <S.FilterButton
                key={type}
                className={
                  currentPropertyType ===
                  (type === "All" ? "all" : type.toLowerCase())
                    ? "active"
                    : ""
                }
                onClick={() => setPropertyType(type)}
              >
                {type}
              </S.FilterButton>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              marginTop: "0.5rem",
            }}
          >
            <strong style={{ alignSelf: "center" }}>Price Range:</strong>
            {PRICE_RANGES.map((range) => (
              <S.FilterButton
                key={range.value}
                className={currentPriceRange === range.value ? "active" : ""}
                onClick={() => setPriceRange(range)}
              >
                {range.label}
              </S.FilterButton>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              marginTop: "0.5rem",
            }}
          >
            <strong style={{ alignSelf: "center" }}>Bedrooms:</strong>
            {BEDROOM_OPTIONS.map((beds) => (
              <S.FilterButton
                key={beds}
                className={currentBedrooms === beds.toLowerCase() ? "active" : ""}
                onClick={() => setBedrooms(beds)}
              >
                {beds}
              </S.FilterButton>
            ))}
          </div>
        </S.SearchFilters>

        {loading ? (
          <S.LoadingSpinner />
        ) : error ? (
          <S.ErrorMessage>
            <p>Error loading listings: {error}</p>
            <button onClick={clearAll}>Try Again</button>
          </S.ErrorMessage>
        ) : listings.length === 0 ? (
          <S.NoResults>
            <S.NoResultsIcon>
              <Search size={44} />
            </S.NoResultsIcon>
            <S.NoResultsTitle>{describeQuery()}</S.NoResultsTitle>
            <S.NoResultsSubtitle>
              Try changing your dates, guests, or filters — you may find more
              options nearby.
            </S.NoResultsSubtitle>
            <S.NoResultsActions>
              {hasDates && (
                <S.FilterChip
                  onClick={() => removeParams(["checkIn", "checkOut"])}
                >
                  Remove dates
                </S.FilterChip>
              )}
              {hasGuests && (
                <S.FilterChip
                  onClick={() => removeParams(["adults", "children"])}
                >
                  Remove guests
                </S.FilterChip>
              )}
              {hasPrice && (
                <S.FilterChip
                  onClick={() => removeParams(["minPrice", "maxPrice"])}
                >
                  Remove price
                </S.FilterChip>
              )}
              {hasLocation && (
                <S.FilterChip
                  onClick={() => {
                    setSearchInput("");
                    removeParams(["city", "q"]);
                  }}
                >
                  Remove location
                </S.FilterChip>
              )}
              <S.FilterChip $primary onClick={clearAll}>
                See all stays
              </S.FilterChip>
            </S.NoResultsActions>
          </S.NoResults>
        ) : (
          <>
            <p style={{ marginBottom: "1.5rem", color: "#717171" }}>
              Showing {listings.length}{" "}
              {listings.length === 1 ? "stay" : "stays"}
            </p>

            <S.ListingsGrid>
              {listings.map((listing) => (
                <S.ListingCard
                  key={listing._id}
                  onClick={() => handleListingClick(listing._id)}
                >
                  <S.ListingImage
                    src={
                      listing.images?.[0]?.url ||
                      "https://via.placeholder.com/300x250"
                    }
                    alt={listing.title}
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/300x250";
                    }}
                  />
                  <S.ListingInfo>
                    <S.ListingTitleHeader>
                      <S.ListingTitle>{listing.title}</S.ListingTitle>
                      <S.ListingRating>
                        <Star size={16} />
                        <span>4.5</span>
                      </S.ListingRating>
                    </S.ListingTitleHeader>

                    <S.ListingLocation>
                      <MapPin size={14} style={{ marginRight: "0.25rem" }} />
                      {listing.address?.city}, {listing.address?.country}
                    </S.ListingLocation>

                    <S.ListingDetails>
                      <div
                        style={{
                          display: "flex",
                          gap: "1rem",
                          marginBottom: "0.5rem",
                        }}
                      >
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.25rem",
                          }}
                        >
                          <Users size={14} />
                          {listing.maxGuests} guests
                        </span>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.25rem",
                          }}
                        >
                          <Bed size={14} />
                          {listing.bedrooms} bedrooms
                        </span>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.25rem",
                          }}
                        >
                          <Bath size={14} />
                          {listing.bathrooms} bathrooms
                        </span>
                      </div>
                      {listing.propertyType && (
                        <div style={{ textTransform: "capitalize" }}>
                          {listing.propertyType}
                        </div>
                      )}
                    </S.ListingDetails>

                    {listing.amenities && listing.amenities.length > 0 && (
                      <S.ListingAmenities>
                        {listing.amenities.slice(0, 3).map((amenity, i) => (
                          <S.AmenityTag key={i}>{amenity}</S.AmenityTag>
                        ))}
                        {listing.amenities.length > 3 && (
                          <S.AmenityTag>
                            +{listing.amenities.length - 3} more
                          </S.AmenityTag>
                        )}
                      </S.ListingAmenities>
                    )}

                    <S.ListingFooter>
                      <S.Price>
                        R{listing.price} <span>/ night</span>
                      </S.Price>
                      <S.BookButton
                        onClick={(e) => handleBookClick(e, listing._id)}
                      >
                        Book
                      </S.BookButton>
                    </S.ListingFooter>
                  </S.ListingInfo>
                </S.ListingCard>
              ))}
            </S.ListingsGrid>
          </>
        )}
      </S.LocationsContainer>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => {
          setShowAuthModal(false);
          resetAuthForm();
        }}
        onAuthSubmit={handleAuthSubmit}
        mode={authMode}
        setMode={setAuthMode}
        error={authError}
        setAuthError={setAuthError}
      />
    </div>
  );
};

export default LocationsPage;