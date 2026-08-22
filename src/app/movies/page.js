import { FilmIcon } from "lucide-react";

export default function MoviesPage() {
  const movies = [
    { id: 1, title: "Interstellar", rating: 8.7 },
    { id: 2, title: "Inception", rating: 8.8 },
    { id: 3, title: "The Dark Knight", rating: 9.0 },
    { id: 4, title: "Avengers", rating: 8.0 },
  ];

  return (
    <div>
      <div className="flex justify-center mt-6">
        <FilmIcon />
        <h2 className="ml-4 font-black">Movie Explorer</h2>
      </div>
      <div></div>
    </div>
  );
}
