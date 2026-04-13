import { useEffect, useMemo, useRef, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUsers,
  FaLocationArrow,
  FaRoad,
  FaRupeeSign,
  FaCarSide,
} from "react-icons/fa";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./Booking.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const pickupIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const destinationIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const vehicleOptions = {
  sedan: {
    label: "Sedan Car",
    rate: 14,
    capacity: 4,
  },
  suv: {
    label: "SUV",
    rate: 18,
    capacity: 6,
  },
  van: {
    label: "Van",
    rate: 20,
    capacity: 8,
  },
  bus: {
    label: "Bus",
    rate: 32,
    capacity: 24,
  },
};

function MapClickHandler({ selectionMode, onPickupSelect, onDestinationSelect }) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      if (selectionMode === "pickup") {
        onPickupSelect(lat, lng);
      } else {
        onDestinationSelect(lat, lng);
      }
    },
  });

  return null;
}

function MapFlyTo({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 11, { duration: 1.2 });
    }
  }, [position, map]);

  return null;
}

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pickup: "",
    destination: "",
    date: "",
    vehicle: "sedan",
    passengers: "",
  });

  const [selectionMode, setSelectionMode] = useState("pickup");
  const [pickupCoords, setPickupCoords] = useState(null);
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [activeMapCenter, setActiveMapCenter] = useState([21.1458, 79.0882]);

  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);

  const [mustVisitPlaces, setMustVisitPlaces] = useState([]);
  const [loadingPlaces, setLoadingPlaces] = useState(false);

  const pickupDebounceRef = useRef(null);
  const destinationDebounceRef = useRef(null);

  const mapCenter = useMemo(() => [21.1458, 79.0882], []);

  const selectedVehicle = vehicleOptions[formData.vehicle] || vehicleOptions.sedan;
  const selectedRate = selectedVehicle.rate;
  const selectedCapacity = selectedVehicle.capacity;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      if (name === "vehicle") {
        updated.passengers = "";
      }

      return updated;
    });
  };

  const reverseGeocode = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
      );
      const data = await res.json();

      const address = data.address || {};
      const city =
        address.city ||
        address.town ||
        address.village ||
        address.county ||
        address.state_district ||
        "";
      const state = address.state || "";
      const country = address.country || "";

      return (
        [city, state, country].filter(Boolean).join(", ") ||
        data.display_name ||
        `${lat.toFixed(5)}, ${lng.toFixed(5)}`
      );
    } catch {
      return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    }
  };

  const forwardGeocode = async (query) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
          query
        )}&limit=1`
      );
      const data = await res.json();

      if (data?.length) {
        return {
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon),
          label: data[0].display_name,
        };
      }

      return null;
    } catch {
      return null;
    }
  };

  const fetchSuggestions = async (query) => {
    if (!query.trim() || query.trim().length < 3) return [];

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
          query
        )}&limit=5`
      );
      const data = await res.json();

      return (data || []).map((item) => ({
        label: item.display_name,
        lat: parseFloat(item.lat),
        lon: parseFloat(item.lon),
      }));
    } catch {
      return [];
    }
  };

  const toRadians = (value) => (value * Math.PI) / 180;

  const calculateDistanceKm = (start, end) => {
    if (!start || !end) return 0;

    const [lat1, lon1] = start;
    const [lat2, lon2] = end;

    const R = 6371;
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const distanceKm = calculateDistanceKm(pickupCoords, destinationCoords);
  const estimatedFare =
    distanceKm > 0 ? Math.round(80 + distanceKm * selectedRate) : 0;

  const fetchMustVisitPlaces = async (destinationName) => {
    setLoadingPlaces(true);
    setMustVisitPlaces([]);

    try {
      const coords = await forwardGeocode(destinationName);
      if (!coords) {
        setMustVisitPlaces([]);
        setLoadingPlaces(false);
        return;
      }

      const radius = 12000;
      const overpassQuery = `
        [out:json];
        (
          node["tourism"~"attraction|museum|viewpoint|gallery|zoo|theme_park"](around:${radius},${coords.lat},${coords.lon});
          way["tourism"~"attraction|museum|viewpoint|gallery|zoo|theme_park"](around:${radius},${coords.lat},${coords.lon});
          relation["tourism"~"attraction|museum|viewpoint|gallery|zoo|theme_park"](around:${radius},${coords.lat},${coords.lon});
        );
        out center 20;
      `;

      const overpassRes = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: overpassQuery,
      });

      const overpassData = await overpassRes.json();

      const uniquePlaces = [];
      const seen = new Set();

      for (const item of overpassData.elements || []) {
        const name = item.tags?.name;
        if (!name) continue;

        const key = name.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);

        uniquePlaces.push({
          name,
          type: item.tags?.tourism || "Place",
          image: `https://source.unsplash.com/600x400/?${encodeURIComponent(
            `${name} ${destinationName}`
          )}`,
        });

        if (uniquePlaces.length >= 5) break;
      }

      setMustVisitPlaces(uniquePlaces);
    } catch {
      setMustVisitPlaces([]);
    } finally {
      setLoadingPlaces(false);
    }
  };

  const onPickupSelectFromMap = async (lat, lng) => {
    setPickupCoords([lat, lng]);
    setActiveMapCenter([lat, lng]);

    const label = await reverseGeocode(lat, lng);
    setFormData((prev) => ({
      ...prev,
      pickup: label,
    }));

    setPickupSuggestions([]);
    setShowPickupSuggestions(false);
    setSelectionMode("destination");
  };

  const onDestinationSelectFromMap = async (lat, lng) => {
    setDestinationCoords([lat, lng]);
    setActiveMapCenter([lat, lng]);

    const label = await reverseGeocode(lat, lng);
    setFormData((prev) => ({
      ...prev,
      destination: label,
    }));

    setDestinationSuggestions([]);
    setShowDestinationSuggestions(false);
    fetchMustVisitPlaces(label);
    setSelectionMode("pickup");
  };

  const selectPickupSuggestion = (item) => {
    const coords = [item.lat, item.lon];
    setPickupCoords(coords);
    setActiveMapCenter(coords);
    setFormData((prev) => ({
      ...prev,
      pickup: item.label,
    }));
    setPickupSuggestions([]);
    setShowPickupSuggestions(false);
  };

  const selectDestinationSuggestion = (item) => {
    const coords = [item.lat, item.lon];
    setDestinationCoords(coords);
    setActiveMapCenter(coords);
    setFormData((prev) => ({
      ...prev,
      destination: item.label,
    }));
    setDestinationSuggestions([]);
    setShowDestinationSuggestions(false);
    fetchMustVisitPlaces(item.label);
  };

  useEffect(() => {
    clearTimeout(pickupDebounceRef.current);

    if (!formData.pickup.trim() || formData.pickup.trim().length < 3) {
      setPickupSuggestions([]);
      return;
    }

    pickupDebounceRef.current = setTimeout(async () => {
      const results = await fetchSuggestions(formData.pickup);
      setPickupSuggestions(results);
      setShowPickupSuggestions(true);
    }, 500);

    return () => clearTimeout(pickupDebounceRef.current);
  }, [formData.pickup]);

  useEffect(() => {
    clearTimeout(destinationDebounceRef.current);

    if (!formData.destination.trim() || formData.destination.trim().length < 3) {
      setDestinationSuggestions([]);
      return;
    }

    destinationDebounceRef.current = setTimeout(async () => {
      const results = await fetchSuggestions(formData.destination);
      setDestinationSuggestions(results);
      setShowDestinationSuggestions(true);
    }, 500);

    return () => clearTimeout(destinationDebounceRef.current);
  }, [formData.destination]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const numericPassengers = parseInt(formData.passengers, 10);

    if (numericPassengers > selectedCapacity) {
      alert(
        `${selectedVehicle.label} supports up to ${selectedCapacity} passengers only.`
      );
      return;
    }

    console.log("Booking Submitted:", {
      ...formData,
      vehicleLabel: selectedVehicle.label,
      ratePerKm: selectedRate,
      pickupCoords,
      destinationCoords,
      distanceKm,
      estimatedFare,
    });

    alert("Booking submitted successfully!");
  };

  return (
    <section className="booking section" id="booking">
      <div className="container">
        <div className="booking-top">
          <span className="section-tag">Book Your Ride</span>
          <h2 className="section-title">Plan your journey with ease</h2>
          <p className="section-subtitle">
            Search manually or click on the map. Pickup and destination stay synced
            both ways with route, vehicle-based fare and seat capacity.
          </p>
        </div>

        <div className="booking-layout">
          <div className="booking-form-wrapper card-dark">
            <h3 className="booking-form-title">Booking Your Tour</h3>

            <div className="map-mode-toggle">
              <button
                type="button"
                className={selectionMode === "pickup" ? "mode-btn active" : "mode-btn"}
                onClick={() => setSelectionMode("pickup")}
              >
                <FaLocationArrow /> Select Pickup
              </button>

              <button
                type="button"
                className={selectionMode === "destination" ? "mode-btn active" : "mode-btn"}
                onClick={() => setSelectionMode("destination")}
              >
                <FaMapMarkerAlt /> Select Destination
              </button>
            </div>

            <div className="route-summary">
              <div className="route-chip">
                <FaRoad />
                <span>{distanceKm > 0 ? `${distanceKm.toFixed(1)} km` : "Distance: --"}</span>
              </div>

              <div className="route-chip">
                <FaRupeeSign />
                <span>{estimatedFare > 0 ? `₹${estimatedFare}` : "Fare: --"}</span>
              </div>

              <div className="route-chip">
                <FaCarSide />
                <span>{selectedVehicle.label} · ₹{selectedRate}/km</span>
              </div>

              <div className="route-chip">
                <FaUsers />
                <span>Up to {selectedCapacity} seats</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="booking-form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <div className="input-box">
                    <FaUser />
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <div className="input-box">
                    <FaEnvelope />
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group location-group">
                  <label>Pickup Location</label>
                  <div className="input-box">
                    <FaMapMarkerAlt />
                    <input
                      type="text"
                      name="pickup"
                      placeholder="Type pickup or click map"
                      value={formData.pickup}
                      onChange={handleChange}
                      onFocus={() => setShowPickupSuggestions(true)}
                      autoComplete="off"
                      required
                    />
                  </div>

                  {showPickupSuggestions && pickupSuggestions.length > 0 && (
                    <div className="suggestions-dropdown">
                      {pickupSuggestions.map((item, index) => (
                        <button
                          type="button"
                          key={`${item.label}-${index}`}
                          className="suggestion-item"
                          onClick={() => selectPickupSuggestion(item)}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="form-group location-group">
                  <label>Destination</label>
                  <div className="input-box">
                    <FaMapMarkerAlt />
                    <input
                      type="text"
                      name="destination"
                      placeholder="Type destination or click map"
                      value={formData.destination}
                      onChange={handleChange}
                      onFocus={() => setShowDestinationSuggestions(true)}
                      autoComplete="off"
                      required
                    />
                  </div>

                  {showDestinationSuggestions && destinationSuggestions.length > 0 && (
                    <div className="suggestions-dropdown">
                      {destinationSuggestions.map((item, index) => (
                        <button
                          type="button"
                          key={`${item.label}-${index}`}
                          className="suggestion-item"
                          onClick={() => selectDestinationSuggestion(item)}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <div className="input-box">
                    <FaPhone />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Travel Date</label>
                  <div className="input-box">
                    <FaCalendarAlt />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Select Vehicle</label>
                  <div className="input-box">
                    <FaCarSide />
                    <select
                      name="vehicle"
                      value={formData.vehicle}
                      onChange={handleChange}
                      required
                    >
                      <option value="sedan">Sedan Car - ₹14/km - 4 seats</option>
                      <option value="suv">SUV - ₹18/km - 6 seats</option>
                      <option value="van">Van - ₹20/km - 8 seats</option>
                      <option value="bus">Bus - ₹32/km - 24 seats</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Passengers</label>
                  <div className="input-box">
                    <FaUsers />
                    <input
                      type="number"
                      name="passengers"
                      min="1"
                      max={selectedCapacity}
                      placeholder={`Max ${selectedCapacity}`}
                      value={formData.passengers}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <small className="capacity-note">
                    {selectedVehicle.label} supports up to {selectedCapacity} passengers.
                  </small>
                </div>
              </div>

              <button type="submit" className="booking-btn">
                Book Now
              </button>
            </form>
          </div>

          <div className="booking-map-wrapper card-dark">
            <div className="booking-map-title-row">
              <h3 className="booking-map-title">Interactive Map</h3>
              <span className="map-status">
                Now selecting: {selectionMode === "pickup" ? "Pickup" : "Destination"}
              </span>
            </div>

            <div className="booking-map leaflet-map">
              <MapContainer
                center={mapCenter}
                zoom={6}
                scrollWheelZoom={true}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapFlyTo position={activeMapCenter} />

                <MapClickHandler
                  selectionMode={selectionMode}
                  onPickupSelect={onPickupSelectFromMap}
                  onDestinationSelect={onDestinationSelectFromMap}
                />

                {pickupCoords && (
                  <Marker position={pickupCoords} icon={pickupIcon}>
                    <Popup>{formData.pickup || "Pickup"}</Popup>
                  </Marker>
                )}

                {destinationCoords && (
                  <Marker position={destinationCoords} icon={destinationIcon}>
                    <Popup>{formData.destination || "Destination"}</Popup>
                  </Marker>
                )}

                {pickupCoords && destinationCoords && (
                  <Polyline
                    positions={[pickupCoords, destinationCoords]}
                    pathOptions={{ color: "#22c55e", weight: 5, opacity: 0.8 }}
                  />
                )}
              </MapContainer>
            </div>
          </div>
        </div>

        <div className="must-visit-section">
          <div className="must-visit-header">
            <h3>Top 5 Must Visit Places</h3>
            <p>
              {formData.destination
                ? `Best places around ${formData.destination}`
                : "Set a destination from map or input to see nearby attractions"}
            </p>
          </div>

          {loadingPlaces ? (
            <div className="must-visit-loading">Loading destination highlights...</div>
          ) : mustVisitPlaces.length > 0 ? (
            <div className="must-visit-grid">
              {mustVisitPlaces.map((place, index) => (
                <div className="must-visit-card card-dark" key={`${place.name}-${index}`}>
                  <div className="must-visit-image-wrap">
                    <img src={place.image} alt={place.name} />
                  </div>
                  <div className="must-visit-content">
                    <span>{place.type}</span>
                    <h4>{place.name}</h4>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="must-visit-empty">
              No destination selected yet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Booking;