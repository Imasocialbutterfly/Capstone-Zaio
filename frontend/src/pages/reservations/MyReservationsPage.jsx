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
      const token = localStorage.getItem("token");
      const { data } = await api.get("/reservations/my-reservations", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReservations(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const cancelReservation = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/reservations/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReservations((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      console.log(err);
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
        ) : (
          <S.Table>
            <thead>
              <tr>
                <th>Property</th>
                <th>Checkin</th>
                <th>Checkout</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation._id}>
                  <td>{reservation.listingId?.title}</td>
                  <td>
                    {format(new Date(reservation.startDate), "dd/MM/yyyy")}
                  </td>
                  <td>{format(new Date(reservation.endDate), "dd/MM/yyyy")}</td>
                  <td>R{reservation.totalPrice}</td>
                  <td>{reservation.status}</td>
                  <td>
                    <S.DeleteButton
                      onClick={() => cancelReservation(reservation._id)}
                    >
                      Delete
                    </S.DeleteButton>
                  </td>
                </tr>
              ))}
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
