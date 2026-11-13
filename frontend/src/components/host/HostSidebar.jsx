import React from "react";
import { useNavigate } from "react-router-dom";
import * as S from "./HostSidebar.styled";

const HostSidebar = ({ activeSection, onSectionChange }) => {
  const navigate = useNavigate();

  return (
    <S.Sidebar>
      <S.SidebarMenu>
        <S.SidebarMenuItem onClick={() => navigate("/host-reservations")}>
          View Reservations
        </S.SidebarMenuItem>
        <S.SidebarMenuItem
          $active={activeSection === "listings"}
          onClick={() => onSectionChange("listings")}
        >
          View Listings
        </S.SidebarMenuItem>
        <S.SidebarMenuItem
          $active={activeSection === "create"}
          onClick={() => onSectionChange("create")}
        >
          Create Listing
        </S.SidebarMenuItem>
      </S.SidebarMenu>
    </S.Sidebar>
  );
};

export default HostSidebar;