/*import { useEffect, useState } from "react";
import axios from "axios";
import "./Notification.css";               
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHotel, faUserTie, faCar } from "@fortawesome/free-solid-svg-icons";

const squares = [
  { key: "hotels", icon: faHotel, label: "Booked Hotels" },
  { key: "guiders", icon: faUserTie, label: "Booked Guiders" },
  { key: "vehicles", icon: faCar, label: "Rented Vehicles" },
];

export default function Notification() {
  const [summary, setSummary] = useState({});
  const [active, setActive] = useState(null);
  const [items, setItems] = useState([]);
  const [unviewedCategories, setUnviewedCategories] = useState(new Set());

  // load badge counts
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/notifications/summary");
        setSummary(response.data);
        
        // Track which categories have unviewed notifications
        const newUnviewed = new Set();
        squares.forEach(sq => {
          if (response.data[sq.key] > 0) {
            newUnviewed.add(sq.key);
          }
        });
        setUnviewedCategories(newUnviewed);
      } catch (err) {
        console.error("Summary error:", err);
      }
    };
    
    fetchSummary();
  }, []);

  const openSquare = async (cat) => {
    setActive(cat);
    try {
      const response = await axios.get(`http://localhost:5000/api/notifications/${cat}`);
      let formattedItems = response.data;

      // Format data for display
      formattedItems = formattedItems.map((item) => {
        if (cat === "vehicles") {
          const start = new Date(item.bookedFrom);
          const end = new Date(item.returnAt);
          return {
            ...item,
            bookDate: start.toLocaleDateString("en-GB"),
            bookTime: start.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            retDate: end.toLocaleDateString("en-GB"),
            retTime: end.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
        } else if (cat === "guiders") {
          const start = new Date(item.bookedFrom);
          const end = new Date(item.returnAt);
          return {
            ...item,
            bookDate: start.toLocaleDateString("en-GB"),
            bookTime: start.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            retDate: end.toLocaleDateString("en-GB"),
            retTime: end.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
        } else if (cat === "hotels") {
          const checkIn = new Date(item.check_in);
          const checkOut = new Date(item.check_out);
          return {
            ...item,
            bookDate: checkIn.toLocaleDateString("en-GB"),
            bookTime: checkIn.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            retDate: checkOut.toLocaleDateString("en-GB"),
            retTime: checkOut.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            userName: item.user_name,
            userEmail: item.user_email,
            hotelName: item.hotel_name,
            roomType: item.room_type,
            days_count: item.days_count,
          };
        }
        return item;
      });

      setItems(formattedItems);

      // Mark category as viewed when clicked
      if (unviewedCategories.has(cat)) {
        setUnviewedCategories(prev => {
          const newSet = new Set(prev);
          newSet.delete(cat);
          return newSet;
        });
        
        await axios.put(`http://localhost:5000/api/notifications/mark-viewed/${cat}`);
        setSummary(prev => ({ ...prev, [cat]: 0 }));
      }

    } catch (err) {
      console.error("Notification load error:", err);
      setItems([]);
    }
  };

  return (
    <div className="notif-wrapper">
      <h1>Notifications</h1>

      <div className="square-row">
        {squares.map((sq) => (
          <div
            key={sq.key}
            className={`square ${unviewedCategories.has(sq.key) ? "new" : ""}`}
            onClick={() => openSquare(sq.key)}
          >
            <FontAwesomeIcon icon={sq.icon} size="2x" />
            <span>{sq.label}</span>
            {summary[sq.key] > 0 && <b className="count">{summary[sq.key]}</b>}
          </div>
        ))}
      </div>

      {active && (
        <div className="list-panel">
          <h2>{squares.find((s) => s.key === active).label}</h2>
          {items.length === 0 ? (
            <p>No records.</p>
          ) : (
            <table className="notif-table">
              <thead>
                <tr>
                  {active === "vehicles" && (
                    <>
                      <th>Customer Name</th>
                      <th>Vehicle ID</th>
                      <th>Vehicle No</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Duration</th>
                      <th>Total Price</th>
                    </>
                  )}
                  {active === "guiders" && (
                    <>
                      <th>Guider Name</th>
                      <th>Customer Name</th>
                      <th>Email</th>
                      <th>Destination</th>
                      <th>Date</th>
                      <th>Phone No</th>
                    </>
                  )}
                  {active === "hotels" && (
                    <>
                      <th>Customer Name</th>
                      <th>Email</th>
                      <th>Hotel Name</th>
                      <th>Room Type</th>
                      <th>Check-In</th>
                      <th>Check-Out</th>
                      <th>Days</th>
                      <th>Price</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {items.map((it) => (
                  <tr key={it._id}>
                    {active === "vehicles" && (
                      <>
                        <td>{it.user_name}</td>
                        <td>{it.vehicle_id}</td>
                        <td>{it.vehicle_no}</td>
                        <td>{it.bookDate} {it.bookTime}</td>
                        <td>{it.retDate} {it.retTime}</td>
                        <td>{it.duration}</td>
                        <td>$ {it.price}</td>
                      </>
                    )}
                    {active === "guiders" && (
                      <>
                        <td>{it.guideName}</td>
                        <td>{it.customerName}</td>
                        <td>{it.email}</td>
                        <td>{it.destination}</td>
                        <td>{it.date}</td>
                        <td>{it.phone}</td>
                      </>
                    )}
                    {active === "hotels" && (
                      <>
                        <td>{it.user_name || "Unknown"}</td>
                        <td>{it.user_email || "Unknown"}</td>
                        <td>{it.hotel_name || "Unknown"}</td>
                        <td>{it.room_type || "Unknown"}</td>
                        <td>{it.bookDate} {it.bookTime}</td>
                        <td>{it.retDate} {it.retTime}</td>
                        <td>{it.days_count}</td>
                        <td>Rs. {it.price}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}*/

import { useEffect, useState } from "react";
import axios from "axios";
import "./Notification.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHotel, faUserTie, faCar } from "@fortawesome/free-solid-svg-icons";

const squares = [
  { key: "hotels", icon: faHotel, label: "Booked Hotels" },
  { key: "guiders", icon: faUserTie, label: "Booked Guiders" },
  { key: "vehicles", icon: faCar, label: "Rented Vehicles" },
];

export default function Notification() {
  const [summary, setSummary] = useState({});
  const [active, setActive] = useState(null);
  const [items, setItems] = useState([]);
  const [unviewedCategories, setUnviewedCategories] = useState(new Set());

  // Load badge counts
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/notifications/summary");
        setSummary(response.data);

        // Track which categories have unviewed notifications
        const newUnviewed = new Set();
        squares.forEach((sq) => {
          if (response.data[sq.key] > 0) {
            newUnviewed.add(sq.key);
          }
        });
        setUnviewedCategories(newUnviewed);
      } catch (err) {
        console.error("Summary error:", err);
      }
    };

    fetchSummary();
  }, []);

  const openSquare = async (cat) => {
    setActive(cat);
    try {
      const response = await axios.get(`http://localhost:5000/api/notifications/${cat}`);
      let formattedItems = response.data;

      // Format dates for display
      formattedItems = formattedItems.map((item) => {
        if (cat === "vehicles") {
          const start = new Date(item.bookedFrom);
          const end = new Date(item.returnAt);
          return {
            ...item,
            bookDate: start.toLocaleDateString("en-GB"),
            bookTime: start.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            retDate: end.toLocaleDateString("en-GB"),
            retTime: end.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
        } else if (cat === "guiders") {
          const start = new Date(item.bookedFrom);
          const end = new Date(item.returnAt);
          return {
            ...item,
            bookDate: start.toLocaleDateString("en-GB"),
            bookTime: start.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            retDate: end.toLocaleDateString("en-GB"),
            retTime: end.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
        } else if (cat === "hotels") {
          const checkIn = new Date(item.check_in);
          const checkOut = new Date(item.check_out);
          return {
            ...item,
            bookDate: checkIn.toLocaleDateString("en-GB"),
            bookTime: checkIn.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            retDate: checkOut.toLocaleDateString("en-GB"),
            retTime: checkOut.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
        }
        return item;
      });

      setItems(formattedItems);

      // Mark category as viewed when clicked
      if (unviewedCategories.has(cat)) {
        setUnviewedCategories((prev) => {
          const newSet = new Set(prev);
          newSet.delete(cat);
          return newSet;
        });

        await axios.put(`http://localhost:5000/api/notifications/mark-viewed/${cat}`);
        setSummary((prev) => ({ ...prev, [cat]: 0 }));
      }
    } catch (err) {
      console.error("Notification load error:", err);
      setItems([]);
    }
  };

  return (
    <div className="notif-wrapper">
      <h1>Notifications</h1>

      <div className="square-row">
        {squares.map((sq) => (
          <div
            key={sq.key}
            className={`square ${unviewedCategories.has(sq.key) ? "new" : ""}`}
            onClick={() => openSquare(sq.key)}
          >
            <FontAwesomeIcon icon={sq.icon} size="2x" />
            <span>{sq.label}</span>
            {summary[sq.key] > 0 && <b className="count">{summary[sq.key]}</b>}
          </div>
        ))}
      </div>

      {active && (
        <div className="list-panel">
          <h2>{squares.find((s) => s.key === active).label}</h2>
          {items.length === 0 ? (
            <p>No records.</p>
          ) : (
            <table className="notif-table">
              <thead>
                <tr>
                  {active === "vehicles" && (
                    <>
                      <th>Customer Name</th>
                      <th>Vehicle ID</th>
                      <th>Vehicle No</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Duration</th>
                      <th>Total Price</th>
                    </>
                  )}
                  {active === "guiders" && (
                    <>
                      <th>Guider Name</th>
                      <th>Customer Name</th>
                      <th>Email</th>
                      <th>Destination</th>
                      <th>Date</th>
                      <th>Phone No</th>
                    </>
                  )}
                  {active === "hotels" && (
                    <>
                      <th>Customer Name</th>
                      <th>Email</th>
                      <th>Hotel Name</th>
                      <th>Room Type</th>
                      <th>Check-In</th>
                      <th>Check-Out</th>
                      <th>Days</th>
                      <th>Price</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {items.map((it) => (
                  <tr key={it._id} className={it.viewed === false ? "row-new" : "" }>
                    {active === "vehicles" && (
                      <>
                        <td>{it.user_name}</td>
                        <td>{it.vehicle_id}</td>
                        <td>{it.vehicle_no}</td>
                        <td>{it.bookDate} {it.bookTime}</td>
                        <td>{it.retDate} {it.retTime}</td>
                        <td>{it.duration}</td>
                        <td>$ {it.price}</td>
                      </>
                    )}
                    {active === "guiders" && (
                      <>
                        <td>{it.guideName}</td>
                        <td>{it.customerName}</td>
                        <td>{it.email}</td>
                        <td>{it.destination}</td>
                        <td>{it.date}</td>
                        <td>{it.phone}</td>
                      </>
                    )}
                    {active === "hotels" && (
                      <>
                        <td>{it.user_name || "Unknown"}</td>
                        <td>{it.user_email || "Unknown"}</td>
                        <td>{it.hotel_name || "Unknown"}</td>
                        <td>{it.room_type || "Unknown"}</td>
                        <td>{it.bookDate} {it.bookTime}</td>
                        <td>{it.retDate} {it.retTime}</td>
                        <td>{it.days_count}</td>
                        <td>Rs. {it.price}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
