export const mockEvents = {
  dashboard: {
    status: "success",
    data: {
      total_events: 15,
      upcoming_events: 3,
      past_events: 10,
      draft_events: 2
    }
  },
  list: {
    status: "success",
    data: [
      {
        id: 1,
        title: "NACOS Tech Summit 2024",
        category: "Conference",
        image_url: "https://via.placeholder.com/600x400?text=Tech+Summit",
        event_date: "2024-05-15",
        time_range: "09:00 AM - 04:00 PM",
        location: "Main Auditorium",
        description: "Annual technology summit bringing together the brightest minds in tech.",
        button_text: "Register Now",
        registration_link: "#",
        is_sold_out: 0
      },
      {
        id: 2,
        title: "Web3 Hackathon",
        category: "Hackathon",
        image_url: "https://via.placeholder.com/600x400?text=Web3+Hackathon",
        event_date: "2024-06-20",
        time_range: "10:00 AM - 06:00 PM",
        location: "ICT Lab 1",
        description: "Build the future of the decentralized web.",
        button_text: "Join Waitlist",
        registration_link: "#",
        is_sold_out: 1
      }
    ]
  }
};
