export const mockPortfolio = {
  me: {
    status: "success",
    data: {
      bio: "Passionate computer science student specializing in Full-stack development.",
      public_visibility: 1,
      socials: {
        github: "https://github.com/johndoe",
        linkedin: "https://linkedin.com/in/johndoe",
        portfolio: "https://johndoe.dev"
      },
      skills: [
        { id: 1, name: "JavaScript" },
        { id: 2, name: "React" },
        { id: 3, name: "Node.js" }
      ],
      projects: [
        {
          id: 1,
          title: "Student Management System",
          description: "A comprehensive system for managing student records.",
          image_url: "https://via.placeholder.com/300x200?text=Project+1",
          github_link: "https://github.com/johndoe/sms",
          live_link: "https://sms-demo.com"
        }
      ],
      resume_url: "https://example.com/resume.pdf"
    }
  }
};
