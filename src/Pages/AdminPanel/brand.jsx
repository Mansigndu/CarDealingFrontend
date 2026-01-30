function Brands() {
  return (
    <div className="p-6 bg-white/60 flex flex-col items-center justify-evenly">
      <h2 className="text-2xl font-semibold mb-6">
        Brand Management
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg overflow-hidden">

          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left border">Logo</th>
              <th className="px-4 py-3 text-left border">Brand Name</th>
              <th className="px-4 py-3 text-left border">Description</th>
              <th className="px-4 py-3 text-left border">Created Date</th>
              <th className="px-4 py-3 text-left border">Action</th>
            </tr>
          </thead>

          <tbody className="bg-white">
            <tr className="hover:bg-gray-50">

              <td className="px-4 py-3 border">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg"
                  alt="BMW"
                  className="w-12 h-12 object-contain"
                />
              </td>

              <td className="px-4 py-3 border font-medium">
                BMW
              </td>

              <td className="px-4 py-3 border text-gray-600">
                Luxury German car manufacturer
              </td>

              <td className="px-4 py-3 border">
                20 Jan 2026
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

export default Brands;