export const mockRoles = [
  {
    id: 1,
    name: "Admin",
    permissions: ["view_dashboard", "manage_users", "manage_events", "manage_siwes", "view_finance"]
  },
  {
    id: 2,
    name: "Student",
    permissions: ["view_dashboard", "view_events", "view_siwes", "manage_portfolio", "view_finance"]
  },
  {
    id: 3,
    name: "SuperAdmin",
    permissions: ["view_dashboard", "manage_users", "manage_events", "manage_siwes", "manage_finance", "system_settings"]
  }
];
