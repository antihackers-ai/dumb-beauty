export default function Stars({ rating, count }: { rating: number; count?: number }) {
  const width = `${(rating / 5) * 100}%`;
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      <span className="stars-track">
        ★★★★★
        <span className="stars-fill" style={{ width }}>
          ★★★★★
        </span>
      </span>
      {count !== undefined && <span className="stars-count">{count >= 1000 ? `${(count / 1000).toFixed(1)}K` : count}</span>}
    </span>
  );
}
