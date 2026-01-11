import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${movie.id}`)}>
      <div className="image-container">
        <img src={movie.posterURL} alt={movie.title} />
      </div>
      <div className="card-info">
        <h3>{movie.title}</h3>
        <strong>⭐ {movie.rating}</strong>
      </div>
    </div>
  );
}
