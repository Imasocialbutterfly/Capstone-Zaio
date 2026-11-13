import styled from "styled-components";

export const Sidebar = styled.aside`
  width: 250px;
  background-color: white;
  padding: 2rem 0;
  box-shadow: 1px 0 2px rgba(0, 0, 0, 0.08);
`;

export const SidebarMenu = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const SidebarMenuItem = styled.li`
  padding: 1rem 2rem;
  cursor: pointer;
  transition: background-color 0.2s;
  border-left: 4px solid transparent;
  background-color: ${(p) => (p.$active ? "#f7f7f7" : "white")};
  border-left-color: ${(p) => (p.$active ? "#FF385C" : "transparent")};
  font-weight: ${(p) => (p.$active ? "600" : "400")};
  color: ${(p) => (p.$active ? "#FF385C" : "#333")};

  &:hover {
    background-color: #f7f7f7;
  }
`;