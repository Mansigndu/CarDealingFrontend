import axios from "axios";
import { useEffect, useState } from "react";

function Reviews() {
  const [data, setData] = useState([])
  async function GetData() {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER}/review/all`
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
    <div className=" w-full  bg-white/60 flex flex-col items-center justify-evenly">
      <h2 className="text-2xl font-semibold mb-6">
        Review Management
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg overflow-hidden">

          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left border">User</th>
              <th className="px-4 py-3 text-left border">Car</th>
              <th className="px-4 py-3 text-left border">Rating</th>
              <th className="px-4 py-3 text-left border">Comment</th>
              {/* <th className="px-4 py-3 text-left border">Date</th> */}
              <th className="px-4 py-3 text-left border">Action</th>
            </tr>
          </thead>

          <tbody className="bg-white">
            {
              data.map((value, index) => (
                <tr className="hover:bg-gray-50">

                  <td className="px-4 py-3 border font-medium">
                    {value.userId.name}
                  </td>

                  <td className="px-4 py-3 border">
                    {value.carId.carName}
                  </td>

                  <td className="px-4 py-3 border">
                    {[...Array(5)].map((_, index) => (
                      <span key={index} className={index < value.rating ? "text-yellow-400" : "text-gray-300"}>
                        ★
                      </span>
                    ))}
                  </td>


                  <td className="px-4 py-3 border text-gray-600">
                    {value.comment}
                  </td>

                  {/* <td className="px-4 py-3 border">
                22 Jan 2026
              </td> */}

                  <td className="px-2 py-4 border space-x-2">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded">
                      View
                    </button>

                    <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
                      Delete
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

export default Reviews;