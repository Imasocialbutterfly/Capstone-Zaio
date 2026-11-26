import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AuthModal from "../auth/AuthModal";
import airbnbLogo from "../../assets/airbnb-logo.png";
import CreateListingSuccessModal from "../../components/host/CreateListingSuccessModal";
import HostSidebar from "../../components/host/HostSidebar";
import HostListingsGrid from "../../components/host/HostListingsGrid";
import CreateListingForm from "../../components/host/CreateListingForm";
import UserMenu from "../../components/layout/UserMenu";
import { useAuth } from "../../hooks/useAuth";
import { API_ROOT } from "../../utils/apiConfig";
import {
  HostDashboardContainer,
  Header,
  Logo,
  WelcomeSection,
  WelcomeText,
  MainContent,
  ContentArea,
  SectionTitle,
} from "./HostDashboard.styled";

const HostDashboard = () => {
  const navigate = useNavigate();
  const { user: currentUser, login, logout } = useAuth();

  const [activeSection, setActiveSection] = useState("listings");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [newListingData, setNewListingData] = useState(null);
  const [listings, setListings] = useState([]);

  useEffect(() => {
    if (currentUser) {
      if (currentUser.role !== "host") {
        navigate("/");
        return;
      }
      fetchHostListings();
    } else {
      setAuthMode("login");
      setShowAuthModal(true);
    }
  }, [currentUser, navigate]);

  const fetchHostListings = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_ROOT}/listings, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        const listingsData = data.listings || data;
        const hostListings = listingsData.filter(
          (listing) =>
            listing.host === currentUser._id ||
            listing.host?._id === currentUser._id,
        );
        setListings(hostListings);
      }
    } catch (error) {
      console.error("Error fetching listings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAuthSubmit = async (credentials) => {
    try {
      const user = await login(credentials, authMode);
      if (user.role !== "host") navigate("/");
      setShowAuthModal(false);
    } catch (error) {
      console.error("Auth error:", error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleDeleteListing = async (listingId) => {
    if (!window.confirm("Are you sure you want to delete this listing?")) {
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${API_ROOT}/listings/${listingId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.ok) {
        setListings((prev) => prev.filter((l) => l._id !== listingId));
        alert("Listing deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting listing:", error);
    }
  };

  const handleListingCreated = (createdListing) => {
    setListings((prev) => [...prev, createdListing]);
    setNewListingData(createdListing);
    setShowSuccessModal(true);
  };

  return (
    <HostDashboardContainer>
      <Header>
        <Logo
          src={airbnbLogo}
          onClick={() => navigate("/")}
          alt="Airbnb Logo"
        />

        <WelcomeSection>
          <WelcomeText>Welcome, {currentUser?.username}</WelcomeText>
          <UserMenu user={currentUser} onLogout={handleLogout} />
        </WelcomeSection>
      </Header>

      <MainContent>
        <HostSidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />

        <ContentArea>
          <SectionTitle>
            {activeSection === "listings"
              ? "My Listings"
              : "Create New Listing"}
          </SectionTitle>

          {activeSection === "listings" ? (
            <HostListingsGrid
              listings={listings}
              isLoading={isLoading}
              onDelete={handleDeleteListing}
              onCreateFirst={() => setActiveSection("create")}
            />
          ) : (
            <CreateListingForm
              currentUserId={currentUser?._id}
              onSuccess={handleListingCreated}
              onCancel={() => setActiveSection("listings")}
            />
          )}
        </ContentArea>
      </MainContent>

      <CreateListingSuccessModal
        listing={showSuccessModal ? newListingData : null}
        onViewListings={() => {
          setActiveSection("listings");
          setShowSuccessModal(false);
        }}
        onClose={() => setShowSuccessModal(false)}
      />

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSubmit={handleAuthSubmit}
        mode={authMode}
        setMode={setAuthMode}
        error=""
      />
    </HostDashboardContainer>
  );
};

export default HostDashboard;