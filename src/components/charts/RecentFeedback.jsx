const feedback = [
  {
    id: 1,
    faculty: "Dr. Sharma",
    subject: "DBMS",
    rating: 4.8,
  },
  {
    id: 2,
    faculty: "Prof. Singh",
    subject: "Operating System",
    rating: 4.5,
  },
  {
    id: 3,
    faculty: "Dr. Verma",
    subject: "Computer Networks",
    rating: 4.9,
  },
];

function RecentFeedback() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-semibold">
        Recent Feedback
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="py-3 text-left">Faculty</th>
            <th className="text-left">Subject</th>
            <th className="text-left">Rating</th>
          </tr>
        </thead>

        <tbody>
          {feedback.map((item) => (
            <tr
              key={item.id}
              className="border-b last:border-none"
            >
              <td className="py-4">{item.faculty}</td>
              <td>{item.subject}</td>
              <td>{item.rating} ⭐</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentFeedback;