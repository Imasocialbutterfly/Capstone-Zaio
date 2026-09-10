import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarCheck, DollarSign, Users } from "lucide-react";
import api from "../../utils/axiosInstance";
import airbnbLogo from "../../assets/airbnb-logo.png";
import * as S from "./HostReservationsPage.styled";

const HostReservationsPage = () => {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/reservations/host");
        setReservations(data);
      } catch (err) {
        console.error("Failed to load host reservations:", err);
        setError(
          err.response?.data?.error ||
            "Failed to load reservations. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-ZA", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const guestsCount = (g) => {
    if (!g) return 0;
    if (typeof g === "number") return g;
    return (g.adults || 0) + (g.children || 0) + (g.infants || 0);
  };

  const totalRevenue = reservations
    .filter((r) => r.status === "confirmed")
    .reduce((sum, r) => sum + (r.totalPrice || 0), 0);

  const upcoming = reservations.filter(
    (r) => r.status !== "cancelled" && new Date(r.startDate) >= new Date()
  ).length;

  return (
    <S.Page>
      <S.Header>
        <S.Logo
          src={airbnbLogo}
          alt="Airbnb"
          onClick={() => navigate("/")}
        />
        <S.HeaderRight>
          <S.BackButton onClick={() => navigate("/manage-listings")}>
            <ArrowLeft size={16} />
            Back to Dashboard
          </S.BackButton>
        </S.HeaderRight>
      </S.Header>

      <S.Content>
        <S.PageTitle>Reservations</S.PageTitle>
        <S.PageSubtitle>
          Every booking guests have made on your listings.
        </S.PageSubtitle>

        {!loading && !error && (
          <S.StatsGrid>
            <S.StatCard>
              <S.StatLabel>
                <CalendarCheck size={14} /> Total bookings
              </S.StatLabel>
              <S.StatValue>{reservations.length}</S.StatValue>
            </S.StatCard>

            <S.StatCard>
              <S.StatLabel>
                <Users size={14} /> Upcoming
              </S.StatLabel>
              <S.StatValue>{upcoming}</S.StatValue>
            </S.StatCard>

            <S.StatCard>
              <S.StatLabel>
                <DollarSign size={14} /> Confirmed revenue
              </S.StatLabel>
              <S.StatValue>
                R{totalRevenue.toLocaleString("en-ZA")}
              </S.StatValue>
            </S.StatCard>
          </S.StatsGrid>
        )}

        {error && <S.ErrorState>{error}</S.ErrorState>}

        {loading ? (
          <S.LoadingState>Loading reservations…</S.LoadingState>
        ) : !error && reservations.length === 0 ? (
          <S.EmptyState>
            <h3 style={{ marginTop: 0, color: "#222" }}>No bookings yet</h3>
            <p>
              When guests book your listings, their reservations will appear
              here.
            </p>
          </S.EmptyState>
        ) : (
          !error && (
            <S.Table>
              <S.Thead>
                <tr>
                  <S.Th>Property</S.Th>
                  <S.Th>Guest</S.Th>
                  <S.Th>Check-in</S.Th>
                  <S.Th>Check-out</S.Th>
                  <S.Th>Guests</S.Th>
                  <S.Th>Total</S.Th>
                  <S.Th>Status</S.Th>
                </tr>
              </S.Thead>
              <tbody>
                {reservations.map((r) => {
                  const guestName =
                    r.guestId?.profile?.firstName ||
                    r.guestId?.username ||
                    "Guest";

                  return (
                    <S.Tr key={r._id}>
                      <S.Td>
                        <S.PropertyCell>
                          {r.listingId?.images?.[0]?.url ? (
                            <S.PropertyThumb
                              src={r.listingId.images[0].url}
                              alt={r.listingId?.title}
                            />
                          ) : (
                            <S.PropertyThumb as="div" />
                          )}
                          <S.PropertyInfo>
                            <S.PropertyTitle>
                              {r.listingId?.title || "Listing removed"}
                            </S.PropertyTitle>
                            <S.PropertyMeta>
                              {r.listingId?.address?.city}
                              {r.listingId?.address?.city &&
                              r.listingId?.address?.country
                                ? ", "
                                : ""}
                              {r.listingId?.address?.country}
                            </S.PropertyMeta>
                          </S.PropertyInfo>
                        </S.PropertyCell>
                      </S.Td>

                      <S.Td>
                        <S.GuestCell>
                          <S.GuestName>{guestName}</S.GuestName>
                          <S.GuestEmail>
                            {r.guestId?.email || ""}
                          </S.GuestEmail>
                        </S.GuestCell>
                      </S.Td>

                      <S.Td>{formatDate(r.startDate)}</S.Td>
                      <S.Td>{formatDate(r.endDate)}</S.Td>
                      <S.Td>{guestsCount(r.guests)}</S.Td>
                      <S.Td>
                        <strong>
                          R{(r.totalPrice || 0).toLocaleString("en-ZA")}
                        </strong>
                      </S.Td>
                      <S.Td>
                        <S.StatusBadge $status={r.status}>
                          {r.status}
                        </S.StatusBadge>
                      </S.Td>
                    </S.Tr>
                  );
                })}
              </tbody>
            </S.Table>
          )
        )}
      </S.Content>
    </S.Page>
  );
};

export default HostReservationsPage;