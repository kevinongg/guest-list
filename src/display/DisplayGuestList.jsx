import { useState } from "react";
import useGetDataHooks from "../hooks/useGetDataHooks";
import GuestDetails from "../components/GuestDetails";
import "./Guests.css";

const DisplayGuestList = () => {
  const { guests, isLoading } = useGetDataHooks();
  const [selectedID, setSelectedID] = useState(null);
  const selectedGuest = guests.find((guest) => guest.id === selectedID);

  if (isLoading) return <p>Loading...</p>;

  let detailsComponent;
  if (!selectedGuest) {
    detailsComponent = (
      <p className="details-sentence">Select a guest to see more details</p>
    );
  } else {
    detailsComponent = (
      <GuestDetails
        guest={selectedGuest}
        renderGL={() => setSelectedID(null)}
      />
    );
  }

  return (
    <div className="container guest-page">
      <h1>Guest List</h1>

      <div className="guest-header row">
        <div className="guest-info">Name</div>
        <div className="guest-info">Email</div>
        <div className="guest-info">Phone</div>
      </div>

      <div>
        {guests.map((guest) => (
          <div
            key={guest.id}
            className="row"
            onClick={() => setSelectedID(guest.id)}
          >
            <p className="guest-info">{guest.name}</p>
            <p className="guest-info">{guest.email}</p>
            <p className="guest-info">{guest.phone}</p>
          </div>
        ))}
      </div>

      {detailsComponent}
    </div>
  );
};

export default DisplayGuestList;
