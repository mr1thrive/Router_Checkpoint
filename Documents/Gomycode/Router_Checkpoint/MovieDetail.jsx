import { useParams, useNavigate } from "react-router-dom";
import moviesData from "./movies.js";

export default function MovieDetail() {
  const { id } = useParams();          // get movie id from URL
  const navigate = useNavigate();

  // Find the movie by id
  const movie = moviesData.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="movie-detail">
        <h2>Movie not found</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="movie-detail">
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <strong>Rating: ⭐ {movie.rating}</strong>
      <div style={{ marginTop: "1rem" }}>
        <iframe
            width="560"
            height="315"
            src={`https://www.youtube.com/embed/${movie.trailerId}`}
            title={movie.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
        ></iframe>

      </div>
      <div style={{ marginTop: "1rem" }}>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    </div>
  );
}
