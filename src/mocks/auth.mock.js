import { getUserByEmail, mockUsers } from "./users.mock";

export const mockAuth = {
  login: (credentials) => {
    const { email } = credentials;
    // Default to admin if email not found, just for demo robustness
    const user = getUserByEmail(email) || mockUsers[0];

    return {
      status: "success",
      message: "Login successful",
      data: {
        token: "mock-jwt-token-12345",
        user: user
      }
    };
  },
  
  register: (credentials) => {
    return {
      status: "success",
      message: "Registration successful. Please login.",
      data: null
    };
  }
};
