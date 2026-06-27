const feedbackData = [
  {
    id: 1,
    student: "Anonymous",
    faculty: "Dr. Sharma",
    subject: "DBMS",
    rating: 4.8,
  },
  {
    id: 2,
    student: "Anonymous",
    faculty: "Prof. Singh",
    subject: "Operating System",
    rating: 4.5,
  },
  {
    id: 3,
    student: "Anonymous",
    faculty: "Dr. Verma",
    subject: "Computer Networks",
    rating: 4.9,
  },
  {
    id: 4,
    student: "Anonymous",
    faculty: "Dr. Mehta",
    subject: "Java Programming",
    rating: 4.7,
  },
];

function RecentFeedback() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Recent Feedback
        </h2>

        <button className="text-sm font-medium text-blue-600 hover:underline">
          View All
        </button>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 text-left text-sm text-slate-500">
            <th className="pb-3">Faculty</th>
            <th className="pb-3">Subject</th>
            <th className="pb-3">Rating</th>
          </tr>
        </thead>

        <tbody>
          {feedbackData.map((item) => (
            <tr
              key={item.id}
              className="border-b border-slate-100 last:border-none"
            >
              <td className="py-4 font-medium">
                {item.faculty}
              </td>

              <td>{item.subject}</td>

              <td className="font-semibold text-green-600">
                ⭐ {item.rating}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentFeedback;