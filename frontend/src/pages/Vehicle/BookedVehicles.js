import { useEffect, useState } from "react";
import axios from "axios";
import "./BookedVehicles.css";

export default function BookedVehicles() {
  const [rows, setRows] = useState([]);

  /*Fetch bookings once on mount*/
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/bookings");

        /*  Convert ISO strings → nice local strings */
        const formatted = res.data.map((r) => {
          const start = new Date(r.bookedFrom);
          const end   = new Date(r.returnAt);

          return {
            ...r,
            bookDate : start.toLocaleDateString("en-GB"),          
            bookTime : start.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),                                                   
            retDate  : end.toLocaleDateString("en-GB"),
            retTime  : end.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
        });

        setRows(formatted);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  /*PUT /return  → mark one booking as returned*/
  const giveBack = async (rowIdx, id) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}/return`);
      setRows((prev) =>
        prev.map((r, i) =>
          i === rowIdx ? { ...r, status: "returned" } : r
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  /* RENDER */
  return (
    <div className="booked-container">
      <h2>Booked Vehicles</h2>

      <div className="table-responsive">
        
        <table className="booked-table">
          <thead>
            <tr>
              <th>User&nbsp;Name</th>
              <th>Email</th>
              <th>Book&nbsp;Date</th>
              <th>Book&nbsp;Time</th>
              <th>Return&nbsp;Date</th>
              <th>Return&nbsp;Time</th>
              <th>Vehicle&nbsp;ID</th>
              <th>Number</th>
              <th>Vehicle&nbsp;Name</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r, idx) => (
              <tr
                key={r._id}
                className={r.status === "returned" ? "row-returned" : ""}
              >
                <td>{r.user_name}</td>
                <td>{r.user_email}</td>
                <td>{r.bookDate}</td>
                <td>{r.bookTime}</td>
                <td>{r.retDate}</td>
                <td>{r.retTime}</td>
                <td>{r.vehicle_id}</td>
                <td>{r.vehicle_no ?? "-"}</td>
                <td>{r.vehicle_name}</td>
                <td>
                  <button
                    className="btn-return"
                    disabled={r.status === "returned"}
                    onClick={() => giveBack(idx, r._id)}
                  >
                    {r.status === "returned" ? "Returned" : "Booked"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
   
  );
}

