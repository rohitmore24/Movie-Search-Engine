const HeroBanner = ({ movies }) => {
  // Keep movies that have a poster, and show each movie only once
  const topThree = movies.filter((movie, index) => !movie.poster_url.endsWith("null") && movies.findIndex((m) => m.movie_id === movie.movie_id) === index).slice(0, 3);

  // Not enough data yet: show the original picture
  if (topThree.length < 3) {
    return <img src="./hero.png" alt="Hero Banner" />;
  }

  const [first, second, third] = topThree;

  return (
    <div className="flex items-center justify-center max-w-lg mx-auto py-6">
      <img src={second.poster_url} alt={second.searchTerm} className="w-[30%] aspect-2/3 object-cover rounded-xl -rotate-6 ml-0 -mr-3" />
      <img src={first.poster_url} alt={first.searchTerm} className="relative z-10 w-[38%] aspect-2/3 object-cover rounded-xl mx-0" />
      <img src={third.poster_url} alt={third.searchTerm} className="w-[30%] aspect-2/3 object-cover rounded-xl rotate-6 -ml-3 mr-0" />
    </div>
  );
};

export default HeroBanner;
