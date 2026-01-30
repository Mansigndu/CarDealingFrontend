function Cars() {
  return (
    <div className="p-6 bg-white/60 flex flex-col items-center justify-evenly">
      <h2 className="text-2xl font-semibold mb-6">
        Car Management
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg overflow-hidden">

          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left border">Car Name</th>
              <th className="px-4 py-3 text-left border">Brand</th>
              <th className="px-4 py-3 text-left border">Model</th>
              <th className="px-4 py-3 text-left border">Year</th>
              <th className="px-4 py-3 text-left border">Price</th>
              <th className="px-4 py-3 text-left border">Fuel</th>
              <th className="px-4 py-3 text-left border">Transmission</th>
              <th className="px-4 py-3 text-left border">Status</th>
              <th className="px-4 py-3 text-left border">Action</th>
            </tr>
          </thead>

          <tbody className="bg-white">
            <tr className="hover:bg-gray-50">

              <td className="px-4 py-3 border font-medium">
                BMW X5
              </td>

              <td className="px-4 py-3 border">
                BMW
              </td>

              <td className="px-4 py-3 border">
                X5
              </td>

              <td className="px-4 py-3 border">
                2024
              </td>

              <td className="px-4 py-3 border">
                ₹75,00,000
              </td>

              <td className="px-4 py-3 border">
                Petrol
              </td>

              <td className="px-4 py-3 border">
                Automatic
              </td>

              <td className="px-4 py-3 border">
                <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
                  Available
                </span>
              </td>

              <td className="px-4 py-3 border space-x-2">
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded">
                  Edit
                </button>

                <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
                  Delete
                </button>
              </td>

            </tr>
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default Cars;