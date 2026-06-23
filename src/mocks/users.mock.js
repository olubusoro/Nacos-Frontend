export const mockUsers = [
  {
    id: 1,
    name: "System Admin",
    email: "admin@nacos.org",
    role: "admin",
    avatar: "https://ui-avatars.com/api/?name=System+Admin&background=0D8ABC&color=fff",
    status: "Active",
    department: "Computer Science",
    matric_number: "ADM-001",
    created_at: "2024-01-01 10:00:00",
  },
  {
    id: 2,
    name: "John Doe",
    email: "student@nacos.org",
    role: "student",
    avatar: "https://ui-avatars.com/api/?name=John+Doe&background=random&color=fff",
    status: "Active",
    department: "Computer Science",
    matric_number: "CSC/20/0001",
    level: 400,
    created_at: "2024-01-15 09:30:00",
  },
  {
    id: 3,
    name: "Super Administrator",
    email: "superadmin@nacos.org",
    role: "superadmin",
    avatar: "https://ui-avatars.com/api/?name=Super+Admin&background=D32F2F&color=fff",
    status: "Active",
    department: "System Administration",
    matric_number: "SUP-001",
    created_at: "2023-12-01 08:00:00",
  }
];

export const getUserById = (id) => mockUsers.find(u => u.id === id);
export const getUserByEmail = (email) => mockUsers.find(u => u.email === email);
