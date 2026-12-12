# Movie App

Responsive movie discovery application developed with React. Features include browsing of popular movies, searching through the movies using their names, popping up movie details, and trending movies depending on user searches and clicks.

## Features

- **Browse movies:** popular movies obtained using the TMDB API
- **Search:** debounced search so that calls will be made when the user stops typing
- **Details pop-up:** rating, release date, duration, director, key actors, and a brief description of the movie
- **Trending movies:** the most searched and clicked-on movies, saved in Appwrite
- **Dynamic hero banner:** displays the top three posters of trending movies
- **Responsive design:** it is compatible with mobile, tablet, and desktop

## Tech Stack

- React (Vite)
- Tailwind CSS
- TMDB API (movie data)
- Appwrite (database for trending counts)
- react-use (debounce hook)

## Getting Started

1. Clone the repository and install packages:

   ```bash
   git clone https://github.com/YOUR_USERNAME/react-movies.git
   cd react-movies
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```env
   VITE_TMDB_API_KEY=your_tmdb_read_access_token
   VITE_APPWRITE_ENDPOINT=your_appwrite_endpoint
   VITE_APPWRITE_PROJECT_ID=your_project_id
   VITE_APPWRITE_DATABASE_ID=your_database_id
   VITE_APPWRITE_COLLECTION_ID=your_table_id
   ```

3. Create an Appwrite table with the columns `searchTerm` (text), `count` (integer), `movie_id` (integer) and `poster_url` (URL).

4. Start the app:

   ```bash
   npm run dev
   ```

## Credits

Based on the JavaScript Mastery React movie app tutorial, with my own additions: the movie details popup, click-based trending counts and the dynamic hero banner.
