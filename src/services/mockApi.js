import { mockAuth } from "../mocks/auth.mock";
import { mockDashboard } from "../mocks/dashboard.mock";
import { mockUsers } from "../mocks/users.mock";
import { mockFinance } from "../mocks/finance.mock";
import { mockSiwes } from "../mocks/siwes.mock";
import { mockEvents } from "../mocks/events.mock";
import { mockPortfolio } from "../mocks/portfolio.mock";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const handleMockRequest = async (method, url, data) => {
  await delay(500); // Simulate network latency

  console.log(`[Mock API] ${method.toUpperCase()} ${url}`, data || "");

  // Auth Routes
  if (url.includes("/auth/login") && method === "post") {
    return { data: mockAuth.login(data) };
  }
  if (url.includes("/auth/register") && method === "post") {
    return { data: mockAuth.register(data) };
  }

  // Dashboard Routes
  if (url.includes("/admin/dashboard") && method === "get") {
    return { data: mockDashboard.admin };
  }
  if (url.includes("/admin/users/dashboard") && method === "get") {
    return { data: { status: "success", data: { total_registration: 1500, class_representatives: 45, pending_approvals: 12 } } };
  }
  if (url.includes("/admin/users/list") && method === "get") {
    return { data: { status: "success", data: mockUsers, total_pages: 1 } };
  }
  if (url.includes("/admin/users/logs") && method === "get") {
    return { data: { status: "success", data: [{ id: 1, activity: "User Approved", admin: "System Admin", date: "2024-02-10", status: "Success", action: "View" }] } };
  }
  if (url.includes("/auth/me") && method === "get") {
    return { data: { status: "success", data: { user: mockUsers[0] } } };
  }
  
  // Admin SIWES
  if (url.includes("/admin/siwes") && method === "get") {
    return { data: mockSiwes.opportunities };
  }
  if (url.includes("/admin/opportunities") && method === "post") {
    return { data: { status: "success", message: "Opportunity created" } };
  }
  if (url.includes("/admin/opportunities") && method === "put") {
    return { data: { status: "success", message: "Opportunity updated" } };
  }
  if (url.includes("/admin/opportunities") && method === "delete") {
    return { data: { status: "success", message: "Opportunity deleted" } };
  }
  if (url.includes("/admin/moderation") && method === "put") {
    return { data: { status: "success", message: "Moderation successful" } };
  }

  // Admin Events
  if (url.includes("/admin/events/dashboard") && method === "get") {
    return { data: mockEvents.dashboard };
  }
  if (url.includes("/admin/events") && method === "get") {
    return { data: mockEvents.list };
  }
  if (url.includes("/admin/events") && method === "post") {
    return { data: { status: "success", message: "Event created" } };
  }
  if (url.includes("/admin/events/update") && method === "put") {
    return { data: { status: "success", message: "Event updated" } };
  }
  if (url.includes("/admin/events/delete") && method === "delete") {
    return { data: { status: "success", message: "Event deleted" } };
  }

  // Finance Routes
  if (url.includes("/finance/dashboard") && method === "get") {
    return { data: mockFinance.dashboard };
  }
  if (url.includes("/admin/finance/transactions") && method === "get") {
    return { data: mockFinance.transactions };
  }
  if (url.includes("/admin/verify-payment") && method === "post") {
    return { data: { status: "success", message: "Payment verified" } };
  }
  if (url.includes("/admin/record-payments") && method === "post") {
    return { data: { status: "success", message: "Payment recorded" } };
  }

  // Portfolio / Profile Routes
  if (url.includes("/portfolio/me") && method === "get") {
    return { data: mockPortfolio.me };
  }
  if (url.includes("/portfolio/about") && method === "put") {
    return { data: { status: "success", message: "Bio updated" } };
  }
  if (url.includes("/portfolio/visibility") && method === "put") {
    return { data: { status: "success", message: "Visibility updated" } };
  }
  if (url.includes("/portfolio/socials") && method === "put") {
    return { data: { status: "success", message: "Socials updated" } };
  }
  if (url.includes("/portfolio/skills") && method === "get") {
    return { data: { status: "success", data: mockPortfolio.me.data.skills } };
  }
  if (url.includes("/portfolio/skills") && method === "post") {
    return { data: { status: "success", message: "Skill added" } };
  }
  if (url.includes("/portfolio/skills") && method === "delete") {
    return { data: { status: "success", message: "Skill deleted" } };
  }
  if (url.includes("/portfolio/projects") && method === "get") {
    return { data: { status: "success", data: mockPortfolio.me.data.projects } };
  }
  if (url.includes("/portfolio/projects") && method === "post") {
    return { data: { status: "success", message: "Project added" } };
  }
  if (url.includes("/portfolio/projects") && method === "delete") {
    return { data: { status: "success", message: "Project deleted" } };
  }
  if (url.includes("/portfolio/resume") && method === "post") {
    return { data: { status: "success", message: "Resume uploaded" } };
  }
  if (url.includes("/settings/profile-picture") && method === "post") {
    return { data: { status: "success", message: "Profile picture updated" } };
  }

  // General SIWES
  if (url.includes("/siwes/list") || url.includes("/swies/list")) {
    return { data: mockSiwes.opportunities };
  }

  // Notifications
  if (url.includes("/notifications") && method === "get") {
    return { data: { status: "success", data: [] } };
  }
  if (url.includes("/notifications") && method === "patch") {
    return { data: { status: "success", message: "Notification read" } };
  }

  // Fallback for others
  console.warn(`[Mock API] Unhandled route: ${method.toUpperCase()} ${url}`);
  return { data: { status: "success", data: [] } };
};

export const mockApi = {
  get: (url, config) => handleMockRequest("get", url, config),
  post: (url, data, config) => handleMockRequest("post", url, data),
  put: (url, data, config) => handleMockRequest("put", url, data),
  delete: (url, config) => handleMockRequest("delete", url, config),
  patch: (url, data, config) => handleMockRequest("patch", url, data),
};

export default mockApi;
