import styled from "styled-components";

export const Wrapper = styled.div`
  position: relative;
`;

export const Trigger = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 4px 4px 12px;
  border-radius: 999px;
  cursor: pointer;
  border: 1px solid ${(p) => (p.$variant === "dark" ? "rgba(255,255,255,0.25)" : "#dddddd")};
  background: ${(p) => (p.$variant === "dark" ? "rgba(255,255,255,0.08)" : "white")};
  color: ${(p) => (p.$variant === "dark" ? "white" : "#222")};
  transition: box-shadow 0.2s ease, background 0.2s ease;

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    background: ${(p) => (p.$variant === "dark" ? "rgba(255,255,255,0.16)" : "#f7f7f7")};
  }
`;

export const Avatar = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  background: #ddd;
`;

export const Menu = styled.div`
  position: absolute;
  top: calc(100% + 12px);
  right: 0;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.15);
  width: 240px;
  padding: 8px 0;
  z-index: 1000;
  overflow: hidden;
  text-align: left;
`;

export const MenuItem = styled.div`
  padding: 12px 16px;
  font-size: 14px;
  cursor: pointer;
  color: ${(p) => (p.$primary ? "#FF385C" : "#222")};
  font-weight: ${(p) => (p.$primary ? 600 : 400)};
  transition: background 0.15s ease;

  &:hover {
    background: #f7f7f7;
  }

  ${(p) =>
        p.$header &&
        `
    cursor: default;
    &:hover { background: transparent; }
  `}
`;

export const Separator = styled.div`
  height: 1px;
  background: #ebebeb;
  margin: 8px 0;
`;

export const RoleBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 4px;
  font-size: 12px;
  color: ${(p) => (p.$admin ? "#7C3AED" : "#FF385C")};
`;