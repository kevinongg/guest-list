const GuestDetails = ({ guest, renderGL }) => {
  return (
    <div className="container guest-details">
      <h2 className="details-title">{guest.name}</h2>
      <p>
        <strong>Email: </strong> {guest.email}
      </p>
      <p>
        <strong>Phone: </strong>
        {guest.phone}
      </p>
      <p>
        <strong>Bio: </strong>
        {guest.bio}
      </p>
      <p>
        <strong>Job: </strong>
        {guest.job}
      </p>

      <button type="button" onClick={renderGL}>
        Back
      </button>
    </div>
  );
};

export default GuestDetails;
