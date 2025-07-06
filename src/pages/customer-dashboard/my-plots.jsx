import React, { useEffect } from "react";
import { Typography, Button } from "@material-tailwind/react";

const MAP_CENTER = { lat: 14.5995, lng: 120.9842 }; // Example coordinates (Manila)

export function MyPlots(props) {
  useEffect(() => {
    // Load the Google Maps API script
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initCustomerMap`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    window.initCustomerMap = () => {
      const map = new window.google.maps.Map(document.getElementById("customer-map"), {
        center: MAP_CENTER,
        zoom: 17,
      });
      // Add a marker for the customer's lot
      new window.google.maps.Marker({
        position: MAP_CENTER,
        map: map,
        title: "My Lot Location",
      });
    };

    return () => {
      document.head.removeChild(script);
      delete window.initCustomerMap;
    };
  }, []);

  return (
    <div className="relative w-full h-[calc(100vh-64px-32px)] min-h-[500px] mt-4" style={{ minHeight: 'calc(100vh - 64px - 32px)' }}>
      {/* Map container fills the parent */}
      <div id="customer-map" className="w-full h-full rounded-xl" style={{ minHeight: 500 }}></div>
      {/* Overlay title in top-left */}
      <div className="absolute top-6 left-6 bg-white/80 rounded-lg px-4 py-2 shadow z-10">
        <Typography variant="h5" color="blue-gray">
          My Lot
        </Typography>
      </div>
      {/* Overlay buttons in bottom-left */}
      <div className="absolute bottom-6 left-6 bg-white/80 rounded-lg shadow-lg p-4 flex flex-col gap-2 z-10 w-56">
        <Button color="blue" className="w-full mb-2">Get Direction</Button>
        <Button color="green" className="w-full">Make Payment</Button>
      </div>
    </div>
  );
} 