export const mockDashboard = {
  admin: {
    status: "success",
    data: {
      stats: {
        total_students: 1250,
        active_students: 1100,
        total_revenue: "₦ 4,500,000",
        pending_payments: 150
      },
      recent_activities: [
        { id: 1, description: "New student registration: CSC/23/012", time: "10 mins ago" },
        { id: 2, description: "Payment received: Departmental Dues", time: "1 hour ago" },
        { id: 3, description: "SIWES opportunity posted by Admin", time: "2 hours ago" },
      ]
    }
  },
  student: {
    status: "success",
    data: {
      stats: {
        cgpa: "4.2",
        completed_courses: 24,
        upcoming_events: 3,
        notifications: 5
      },
      notices: [
        { id: 1, title: "Course Registration Deadline", date: "2024-02-15", priority: "High" },
        { id: 2, title: "NACOS Week Commences", date: "2024-03-01", priority: "Medium" }
      ]
    }
  }
};
