import React, { useEffect, useState } from "react";
import { format } from "date-fns";
import { Link, useNavigate } from "react-router-dom";
import api from "../../utils/axiosInstance";
import Header from "../../components/layout/Header";
import { useAuth } from "../../hooks/useAuth";
import * as S from "./MyReservationsPage.styled";

const MyReservationsPage = () => {
  const navigate = useNavigate();
  const { user: currentUser, logout, becomeHost } = useAuth();

  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      // axiosInstance interceptor adds the Authorization header — no need here.
      const { data } = await api.get("/reservations/my-reservations");
      setReservations(data);
    } catch (err) {
      console.error("Failed to load reservations:", err);
    } finally {
      setLoading(false);
    }
  };

  const cancelReservation = async (id) => {
    if (!window.confirm("Cancel this reservation?")) return;
    try {
      // Backend soft-cancels and returns the updated reservation.
      const { data } = await api.delete(`/reservations/${id}`);
      const updated = data?.reservation || { _id: id, status: "cancelled" };

      setReservations((prev) =>
        prev.map((r) => (r._id === id ? { ...r, ...updated } : r)),
      );
    } catch (err) {
      alert(err.response?.data?.error || "Failed to cancel reservation");
    }
  };

  const handleBecomeHost = async () => {
    try {
      await becomeHost();
      alert("Congratulations! You are now a host! 🎉");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleCreateListingClick = () => {
    if (currentUser?.role === "host") {
      navigate("/manage-listings");
    } else {
      handleBecomeHost();
    }
  };

  return (
    <S.Page>
      <Header
        user={currentUser}
        onLogout={handleLogout}
        onBecomeHost={handleBecomeHost}
      />

      <S.Nav>
        <Link to="/">
          <S.NavButton>View Reservations</S.NavButton>
        </Link>
        <Link to="/locations">
          <S.NavButton>View Listings</S.NavButton>
        </Link>
        <S.NavButton onClick={handleCreateListingClick}>
          {currentUser?.role === "host"
            ? "Create Listing"
            : "Become a Host to Create Listing"}
        </S.NavButton>
      </S.Nav>

      <S.Content>
        <S.Title>My Reservations</S.Title>

        {currentUser && currentUser?.role !== "host" && (
          <S.BecomeHostCard>
            <S.BecomeHostContent>
              <S.BecomeHostText>
                <h3>Become a Host</h3>
                <p>
                  Turn your extra space into extra income. Share your place,
                  welcome guests, and start earning.
                </p>
              </S.BecomeHostText>

              <S.BecomeHostButton onClick={handleBecomeHost}>
                Get started
              </S.BecomeHostButton>
            </S.BecomeHostContent>
          </S.BecomeHostCard>
        )}

        {loading ? (
          <p>Loading...</p>
        ) : reservations.length === 0 ? (
          <p style={{ color: "#717171" }}>
            You have no reservations yet.{" "}
            <Link to="/locations" style={{ color: "#FF385C" }}>
              Browse stays
            </Link>
            .
          </p>
        ) : (
          <S.Table>
            <thead>
              <tr>
                <th>Property</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => {
                const isCancelled = reservation.status === "cancelled";
                return (
                  <tr key={reservation._id}>
                    <td>{reservation.listingId?.title}</td>
                    <td>
                      {format(new Date(reservation.startDate), "dd/MM/yyyy")}
                    </td>
                    <td>
                      {format(new Date(reservation.endDate), "dd/MM/yyyy")}
                    </td>
                    <td>R{reservation.totalPrice}</td>
                    <td style={{ textTransform: "capitalize" }}>
                      {reservation.status}
                    </td>
                    <td>
                      {!isCancelled ? (
                        <S.DeleteButton
                          onClick={() => cancelReservation(reservation._id)}
                        >
                          Cancel
                        </S.DeleteButton>
                      ) : (
                        <span style={{ color: "#999", fontSize: 13 }}>—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </S.Table>
        )}
      </S.Content>

      <S.Footer>
        <S.FooterGrid>
          <div>
            <h4>Support</h4>
            <p>Help Center</p>
            <p>Safety information</p>
            <p>Cancellation options</p>
          </div>
          <div>
            <h4>Community</h4>
            <p>Airbnb.org</p>
            <p>Diversity & belonging</p>
          </div>
          <div>
            <h4>Hosting</h4>
            <p>Try hosting</p>
            <p>Host resources</p>
          </div>
          <div>
            <h4>About</h4>
            <p>Newsroom</p>
            <p>Careers</p>
          </div>
        </S.FooterGrid>
      </S.Footer>
    </S.Page>
  );
};

export default MyReservationsPage;