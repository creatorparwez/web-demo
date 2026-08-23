import { FilmIcon, Star } from "lucide-react";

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
      <div className="flex gap-4 justify-center mt-6">
        {movies.map((item, index) => (
          <div className="bg-white border-2 border-black rounded-2xl p-15">
            <p className="font-bold">{item.title}</p>
            <div className="flex mt-2">
              <Star className="text-yellow-300 mr-1" />
              <p className="text-amber-300 text-center">{item.rating}</p>
            </div>
            <div className="bg-pink-400 border-2 border-green-100 rounded-3xl flex justify-center mt-2">
              <button className="text-white p-2 text-center">Details Page</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
