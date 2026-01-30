function Bookings() {
  return (
    <div className="p-6 bg-white/60 flex flex-col items-center justify-evenly">
      <h2 className="text-2xl font-semibold mb-6">
        Booking Management
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
          
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left border">User</th>
              <th className="px-4 py-3 text-left border">Car</th>
              <th className="px-4 py-3 text-left border">Message</th>
              <th className="px-4 py-3 text-left border">Booking Date</th>
              <th className="px-4 py-3 text-left border">Status</th>
              <th className="px-4 py-3 text-left border">Action</th>
            </tr>
          </thead>

          <tbody className="bg-white">
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-3 border">Mansi Saini</td>
              <td className="px-4 py-3 border">BMW X5</td>
              <td className="px-4 py-3 border">I want test drive</td>
              <td className="px-4 py-3 border">20 Jan 2026</td>

              <td className="px-4 py-3 border">
                <span className="px-3 py-1 text-sm rounded-full bg-yellow-100 text-yellow-700">
                  Pending
                </span>
              </td>

              <td className="px-4 py-3 border space-x-2">
                <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded">
                  Approve
                </button>

                <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
                  Cancel
                </button>
              </td>
            </tr>
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default Bookings;