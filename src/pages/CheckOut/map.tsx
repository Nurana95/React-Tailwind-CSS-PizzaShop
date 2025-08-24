import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "700px",
};

const center = {
  lat: 40.885147,
  lng: -73.922046,
};

export default function AddressBlock() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyB_FUJTOdYFgJQup4DRxGJ6Z0ZvNXxawqw",
  });

  return (
    <div>
      <div className=" overflow-hidden">
        {isLoaded ? (
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={15}
          >
            <Marker position={center} />
          </GoogleMap>
        ) : (
          <p>Loading map...</p>
        )}
      </div>
    </div>
  );
}
