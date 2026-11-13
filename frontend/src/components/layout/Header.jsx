import React from "react";
import { useNavigate } from "react-router-dom";
import { Globe } from "lucide-react";
import airbnbLogo from "../../assets/airbnb-logo.png";
import UserMenu from "./UserMenu";
import * as S from "./Header.styled";

/**
 * Light header used by Locations / MyReservations / HostReservations / Reservation.
 * Dashboard keeps its own complex dark header (search bar inside it) but reuses UserMenu.
 */
const Header = ({
  user,
  center = null,
  rightExtra = null,
  showGlobe = true,
  onLoginClick,
  onSignupClick,
  onLogout,
  onBecomeHost,
}) => {
  const navigate = useNavigate();
  return (
    <S.Header>
      <S.Container>
        <S.Logo src={airbnbLogo} alt="Airbnb" onClick={() => navigate("/")} />
        {center && <S.Center>{center}</S.Center>}
        <S.Right>
          {rightExtra}
          {showGlobe && (
            <S.GlobeButton aria-label="Language">
              <Globe size={18} />
            </S.GlobeButton>
          )}
          <UserMenu
            user={user}
            onLoginClick={onLoginClick}
            onSignupClick={onSignupClick}
            onLogout={onLogout}
            onBecomeHost={onBecomeHost}
          />
        </S.Right>
      </S.Container>
    </S.Header>
  );
};

export default Header;
