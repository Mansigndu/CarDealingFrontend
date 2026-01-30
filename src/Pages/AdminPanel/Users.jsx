import axios from "axios";
import { useEffect, useState } from "react";

function Users() {

  const [data, setData] = useState([])

  async function GetData() {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER}/user/all`
      )
      console.log(response.data)
      setData(response?.data?.data)
    } catch (error) {
      console.log(error)

    }
  }

  useEffect(() => {

    GetData()
  }, [])
  return (
    <div className="p-6 bg-white/60 flex flex-col items-center justify-evenly">
      <h2 className="text-2xl font-semibold mb-6">
        User Management
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg overflow-hidden">

          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left border">Name</th>
              <th className="px-4 py-3 text-left border">Email</th>
              <th className="px-4 py-3 text-left border">User Type</th>
              <th className="px-4 py-3 text-left border">Status</th>
              <th className="px-4 py-3 text-left border">Action</th>
            </tr>
          </thead>

          <tbody className="bg-white">
            {
              data.map((value, index) => (
                <tr className="hover:bg-gray-50">

                  <td className="px-4 py-3 border font-medium">
                    {value.name}
                  </td>

                  <td className="px-4 py-3 border">
                    {value.email}
                  </td>

                  <td className="px-4 py-3 border">
                    {value?.userType || 'user'}
                  </td>

                  <td className="px-4 py-3 border">
                    <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
                      Active
                    </span>
                  </td>

                  <td className="px-4 py-3 border space-x-2">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded">
                      View
                    </button>

                    <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
                      Block
                    </button>
                  </td>

                </tr>
              ))
            }
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default Users;