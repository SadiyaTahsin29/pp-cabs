let isLoaded = false;
let isLoading = false;

export const loadGoogleMaps = (callback) => {
  const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!API_KEY) {
    console.error("❌ API KEY MISSING");
    return;
  }

  if (window.google && window.google.maps && isLoaded) {
    return callback();
  }

  if (isLoading) return;

  isLoading = true;

  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&libraries=places`;
  script.async = true;
  script.defer = true;

  script.onload = () => {
    isLoaded = true;
    callback();
  };

  document.body.appendChild(script);
};