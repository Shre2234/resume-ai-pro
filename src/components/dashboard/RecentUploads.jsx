export default function RecentUploads() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-md">

      <h2 className="mb-6 text-2xl font-bold">
        Recent Uploads
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="py-3 text-left">
              Resume
            </th>

            <th>Score</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          <tr>

            <td className="py-4">
              Resume_v3.pdf
            </td>

            <td>94%</td>

            <td className="text-green-600">
              Analyzed
            </td>

          </tr>

        </tbody>

      </table>

    </div>
  );
}