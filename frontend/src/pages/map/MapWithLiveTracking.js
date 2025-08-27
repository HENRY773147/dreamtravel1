import React, { useEffect, useState, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

// Fix leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

// Fly map to a location
function FlyToLocation({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo(position, 13);
  }, [position, map]);
  return null;
}

// Robust Routing control to avoid removeLayer errors
const RoutingControl = ({ from, to, setRouteInfo }) => {
  const map = useMap();
  const routingControlRef = useRef(null);

  useEffect(() => {
    if (!from || !to || !map) return;

    // Remove previous routing control if exists
    if (routingControlRef.current) {
      try {
        routingControlRef.current.getPlan().setWaypoints([]);
        map.removeControl(routingControlRef.current);
        routingControlRef.current = null;
      } catch (err) {
        console.warn("Failed to remove previous routing control:", err);
      }
    }

    // Create new routing control
    const control = L.Routing.control({
      waypoints: [L.latLng(from[0], from[1]), L.latLng(to[0], to[1])],
      routeWhileDragging: false,
      showAlternatives: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      createMarker: () => null,
    })
      .on("routesfound", (e) => {
        const route = e.routes[0];
        if (route && setRouteInfo) {
          setRouteInfo({
            distance: route.summary.totalDistance,
            time: route.summary.totalTime,
          });
        }
      })
      .addTo(map);

    routingControlRef.current = control;

    return () => {
      if (routingControlRef.current) {
        try {
          routingControlRef.current.getPlan().setWaypoints([]);
          map.removeControl(routingControlRef.current);
          routingControlRef.current = null;
        } catch (err) {
          console.warn("Routing control cleanup failed:", err);
        }
      }
    };
  }, [from, to, map, setRouteInfo]);

  return null;
};

export default function MapWithLiveTracking() {
  const [userLocation, setUserLocation] = useState(null);
  const [destination, setDestination] = useState(null);
  const [pois, setPois] = useState([]);
  const [routeInfo, setRouteInfo] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Track live user location
  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setUserLocation([pos.coords.latitude, pos.coords.longitude]);
      },
      (err) => {
        alert("Please enable location services");
        console.error(err);
      },
      { enableHighAccuracy: true }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // Fetch nearby POIs
  useEffect(() => {
    if (!userLocation) return;

    const query = `
      [out:json][timeout:25];
      (
        node["amenity"="police"](around:3000,${userLocation[0]},${userLocation[1]});
        node["amenity"="hospital"](around:3000,${userLocation[0]},${userLocation[1]});
        node["amenity"="fuel"](around:3000,${userLocation[0]},${userLocation[1]});
      );
      out body;
    `;
    const url =
      "https://overpass-api.de/api/interpreter?data=" +
      encodeURIComponent(query);

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (!data.elements) {
          setPois([]);
          return;
        }
        const points = data.elements.map((el) => ({
          id: el.id,
          lat: el.lat,
          lon: el.lon,
          type: el.tags.amenity,
          name: el.tags.name || el.tags.operator || "Unknown",
        }));
        setPois(points);
      })
      .catch((err) => {
        console.error("Error fetching POIs:", err);
        setPois([]);
      });
  }, [userLocation]);

  // Map click to set destination
  const handleMapClick = (e) => {
    setDestination([e.latlng.lat, e.latlng.lng]);
  };

  // Search location
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery
        )}`
      );
      const data = await res.json();
      if (data && data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);
        setDestination([lat, lon]);
      } else {
        alert("Location not found");
      }
    } catch (err) {
      console.error("Error searching location:", err);
    }
  };

  const formatDistance = (meters) => (meters / 1000).toFixed(2);
  const formatTime = (seconds) => Math.ceil(seconds / 60);

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer
        center={userLocation || [7.8731, 80.7718]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        whenCreated={(map) => {
          map.on("click", handleMapClick);
        }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {userLocation && (
          <>
            <Marker position={userLocation}>
              <Popup>Your Location</Popup>
            </Marker>
            <FlyToLocation position={userLocation} />
          </>
        )}

        {pois.map((poi) => (
          <Marker key={poi.id} position={[poi.lat, poi.lon]}>
            <Popup>
              <b>{poi.name}</b> <br />
              Type: {poi.type}
            </Popup>
          </Marker>
        ))}

        {destination && (
          <Marker position={destination}>
            <Popup>Destination</Popup>
          </Marker>
        )}

        {userLocation && destination && (
          <RoutingControl
            from={userLocation}
            to={destination}
            setRouteInfo={setRouteInfo}
          />
        )}
      </MapContainer>

      {/* Search Bar at bottom */}
      <form
        onSubmit={handleSearch}
        style={{
          position: "fixed",
          bottom: 10,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1000,
          background: "white",
          padding: "8px",
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            padding: "6px 10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            width: "200px",
          }}
        />
        <button
          type="submit"
          style={{
            marginLeft: "6px",
            padding: "6px 12px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Go
        </button>
      </form>

      {/* Route info above search bar */}
      {routeInfo && (
        <div
          style={{
            position: "fixed",
            bottom: 70,
            left: 10,
            padding: "10px 15px",
            background: "white",
            borderRadius: "8px",
            boxShadow: "0 0 5px rgba(0,0,0,0.3)",
            fontSize: "14px",
            zIndex: 1000,
          }}
        >
          <div>
            <strong>Distance:</strong> {formatDistance(routeInfo.distance)} km
          </div>
          <div>
            <strong>Estimated time:</strong> {formatTime(routeInfo.time)} min
          </div>
        </div>
      )}
    </div>
  );
}
