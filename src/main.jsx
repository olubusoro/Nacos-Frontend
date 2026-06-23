import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css"; // Make sure your CSS is imported if you have it
import { BrowserRouter } from "react-router-dom";
import mockApi from "./services/mockApi";

// Global fetch interceptor to hijack all raw fetch calls and route to mockApi
const originalFetch = window.fetch;
window.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input.url;
  if (url.includes("/api/") || url.includes("nacos.nextgenerationones.org")) {
    const method = init?.method?.toLowerCase() || "get";
    const body = init?.body ? JSON.parse(init.body) : undefined;
    
    // Call mockApi
    const mockMethod = method === "delete" ? "delete" : method;
    const mockResponse = await mockApi[mockMethod](url, body);
    
    return new Response(JSON.stringify(mockResponse.data), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }
  return originalFetch(input, init);
};
// 1. Import React Query
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// 2. Create a Client instance
const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* 3. Wrap everything with QueryClientProvider */}
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);

