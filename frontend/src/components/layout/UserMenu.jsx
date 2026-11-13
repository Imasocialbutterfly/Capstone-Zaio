import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Crown } from "lucide-react";
import * as S from "./UserMenu.styled";

const DEFAULT_AVATAR =
  "https://media.istockphoto.com/id/1495088043/vector/user-profile-icon-avatar-or-person-icon-profile-picture-portrait-symbol-default-portrait.jpg?s=612x612&w=0&k=20&c=dhV2p1JwmloBTOaGAtaA3AW1KSnjsdMt7-U_3EZElZ0=";

const UserMenu = ({
  user,
  variant = "light",
  onLoginClick,
  onSignupClick,
  onLogout,
  onBecomeHost,
}) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const close = () => setOpen(false);
  const go = (path) => {
    close();
    navigate(path);
  };

  return (
    <S.Wrapper ref={ref}>
      <S.Trigger $variant={variant} onClick={() => setOpen((v) => !v)}>
        <Menu size={18} />
        <S.Avatar src={user?.avatar || DEFAULT_AVATAR} alt="Profile" />
      </S.Trigger>

      {open && (
        <S.Menu>
          {user ? (
            <>
              <S.MenuItem $header>
                <strong>Welcome, {user.username}!</strong>
                {user.role === "host" && (
                  <S.RoleBadge>
                    <Crown size={12} /> Verified Host
                  </S.RoleBadge>
                )}
                {user.role === "admin" && (
                  <S.RoleBadge $admin>Admin</S.RoleBadge>
                )}
              </S.MenuItem>
              <S.Separator />

              {user.role === "host" && (
                <>
                  <S.MenuItem onClick={() => go("/manage-listings")}>
                    Manage Listings
                  </S.MenuItem>
                  <S.MenuItem onClick={() => go("/host-reservations")}>
                    Host Reservations
                  </S.MenuItem>
                  <S.MenuItem onClick={() => go("/host-calendar")}>
                    Host Calendar
                  </S.MenuItem>
                  <S.MenuItem onClick={() => go("/earnings")}>
                    Earnings
                  </S.MenuItem>
                </>
              )}

              {user.role === "admin" && (
                <S.MenuItem onClick={() => go("/admin")}>
                  Admin Dashboard
                </S.MenuItem>
              )}

              {user.role !== "host" &&
                user.role !== "admin" &&
                onBecomeHost && (
                  <S.MenuItem
                    $primary
                    onClick={() => {
                      close();
                      onBecomeHost();
                    }}
                  >
                    <Crown size={16} style={{ marginRight: 8 }} />
                    Become a Host
                  </S.MenuItem>
                )}

              <S.MenuItem onClick={() => go("/my-reservations")}>
                My Trips
              </S.MenuItem>
              <S.Separator />
              <S.MenuItem
                onClick={() => {
                  close();
                  onLogout();
                }}
              >
                Log out
              </S.MenuItem>
            </>
          ) : (
            <>
              <S.MenuItem
                onClick={() => {
                  close();
                  onLoginClick?.();
                }}
              >
                Log in
              </S.MenuItem>
              <S.MenuItem
                onClick={() => {
                  close();
                  onSignupClick?.();
                }}
              >
                Sign up
              </S.MenuItem>
            </>
          )}
          <S.Separator />
          <S.MenuItem onClick={() => go("/help")}>Help Center</S.MenuItem>
        </S.Menu>
      )}
    </S.Wrapper>
  );
};

export default UserMenu;
