import React, { useEffect } from "react";
import { Typography, Button } from "@material-tailwind/react";

export function LotMapView() {
  useEffect(() => {
    // Load the Google Maps API script
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    window.initMap = () => {
      const map = new window.google.maps.Map(document.getElementById("map"), {
        center: { lat: 14.5995, lng: 120.9842 }, // Example coordinates (Manila, Philippines)
        zoom: 15,
      });

      // Add a marker for the center point
      new window.google.maps.Marker({
        position: { lat: 14.5995, lng: 120.9842 },
        map: map,
        title: "Lot Location",
      });
    };

    return () => {
      // Clean up the script when the component unmounts
      document.head.removeChild(script);
      delete window.initMap;
    };
  }, []);

  // Calculate map height: full viewport minus navbar (assume 64px) and padding
  // Adjust as needed for your actual navbar height
  return (
    <div className="relative w-full h-[calc(100vh-64px-32px)] min-h-[500px] mt-4 rounded-xl overflow-hidden">
      {/* Map image fills the container */}
      <img
        src="/img/MAP WITH LABEL.png"
        alt="Cemetery Map"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay title in top-left */}
      <div className="absolute top-6 left-6 bg-white/80 rounded-lg px-4 py-2 shadow z-10">
        <Typography variant="h5" color="blue-gray">
          Lot Map View
        </Typography>
      </div>
      {/* Overlay legend in bottom-left */}
      <div className="absolute bottom-6 left-6 bg-white/80 rounded-lg shadow-lg p-4 flex flex-col gap-2 z-10">
        <Typography variant="h6" color="blue-gray" className="mb-2 font-bold">
          Lot Status Legend
        </Typography>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" color="green" className="pointer-events-none">Available</Button>
          <Button size="sm" color="blue" className="pointer-events-none">Sold / Active</Button>
          <Button size="sm" color="yellow" className="pointer-events-none">Reserved</Button>
          <Button size="sm" color="gray" className="pointer-events-none">Occupied</Button>
        </div>
      </div>
    </div>
  );
}

export default LotMapView; 