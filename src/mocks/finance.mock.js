export const mockFinance = {
  dashboard: {
    status: "success",
    data: {
      overview: {
        total_paid: "25,000",
        outstanding: "5,000",
        wallet_balance: "2,000",
        currency: "₦"
      },
      pending_fees: [
        {
          id: 1,
          title: "Departmental Dues",
          description: "Annual departmental levy for 2024/2025 academic session.",
          amount: "5000.00",
          type: "Compulsory",
          button_text: "Pay Now",
          status_badge: "PENDING",
          created_at: "2024-01-03 08:42:35"
        }
      ],
      history: [
        {
          id: 1,
          reference_id: "REF-8839210",
          user_id: 1,
          description: "Fresher's Dues",
          amount: "20000.00",
          status: "Successful",
          date_paid: "2023-10-24",
          receipt_link: "#",
          formatted_date: "Oct 24, 2023"
        },
        {
          id: 2,
          reference_id: "REF-8839211",
          user_id: 1,
          description: "ID Card Fee",
          amount: "5000.00",
          status: "Successful",
          date_paid: "2023-11-05",
          receipt_link: "#",
          formatted_date: "Nov 05, 2023"
        }
      ]
    }
  },
  transactions: {
    status: "success",
    data: [
      { id: 1, student_name: "John Doe", matric_no: "CSC/20/0001", amount: "5000", purpose: "Departmental Dues", status: "Successful", date: "2024-01-10" },
      { id: 2, student_name: "Jane Smith", matric_no: "CSC/20/0002", amount: "5000", purpose: "Departmental Dues", status: "Pending", date: "2024-01-12" },
    ]
  }
};
