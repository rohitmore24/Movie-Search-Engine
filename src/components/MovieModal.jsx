import { useEffect, useState } from "react";
import Spinner from "./Spinner.jsx";

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
  },
};

const MovieModal = ({ movieId, onClose }) => {
  const [details, setDetails] = useState(null);
  const [error, setError] = useState("");

  // Load the full details (with cast and crew) for this movie
  useEffect(() => {
    const loadDetails = async () => {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?append_to_response=credits`, API_OPTIONS);

        if (!response.ok) {
          throw new Error("Failed to fetch details");
        }

        setDetails(await response.json());
      } catch (err) {
        console.error(err);
        setError("Could not load movie details. Please try again.");
      }
    };

    loadDetails();
  }, [movieId]);

  // Close the popup when the Escape key is pressed
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const director = details?.credits?.crew?.find((p) => p.job === "Director")?.name || "N/A";
  const cast =
    details?.credits?.cast
      ?.slice(0, 5)
      .map((p) => p.name)
      .join(", ") || "N/A";
  const releaseDate = details?.release_date
    ? new Date(details.release_date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : "N/A";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={onClose}>
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-dark-100 p-6 text-white shadow-inner shadow-light-100/10" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-2 cursor-pointer text-3xl text-gray-100 hover:text-white">
          ×
        </button>

        {error ? (
          <p className="text-red-500">{error}</p>
        ) : !details ? (
          <Spinner />
        ) : (
          <div className="flex flex-col gap-6 sm:flex-row">
            <img src={details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : "/no-movie.png"} alt={details.title} className="w-48 self-center rounded-lg object-cover sm:w-56 sm:self-start" />

            <div className="space-y-3">
              <h2>{details.title}</h2>

              {details.tagline && <p className="italic text-light-200">{details.tagline}</p>}

              <p>
                <span className="text-gray-100">Rating: </span>⭐ {details.vote_average ? details.vote_average.toFixed(1) : "N/A"}
                <span className="text-gray-100"> ({details.vote_count} votes)</span>
              </p>
              <p>
                <span className="text-gray-100">Release date: </span>
                {releaseDate}
              </p>
              {details.runtime > 0 && (
                <p>
                  <span className="text-gray-100">Runtime: </span>
                  {details.runtime} min
                </p>
              )}
              <p>
                <span className="text-gray-100">Director: </span>
                {director}
              </p>
              <p>
                <span className="text-gray-100">Main cast: </span>
                {cast}
              </p>

              <p className="text-light-200 leading-relaxed">{details.overview || "No description available."}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
