function Rating({ rate, count }) {
  return (
    <div className="rating" aria-label={`Rated ${rate} out of 5 from ${count} reviews`}>
      <span className="rating-star" aria-hidden="true">
        ★
      </span>
      <span className="rating-value">{rate}</span>
      <span className="rating-count">({count})</span>
    </div>
  );
}

export default Rating;
