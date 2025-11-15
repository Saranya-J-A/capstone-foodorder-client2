import { useEffect, useState } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";


const Restaurants = () => {
const [restaurants, setRestaurants] = useState([]);
useEffect(() => {
api.get("/user/restaurants")
.then((res) => setRestaurants(res.data.restaurants || []))
.catch(() => setRestaurants([]));
}, []);
return (
<div className="p-6 max-w-6xl mx-auto">
<h2 className="text-2xl font-bold mb-4 text-yellow-400">Restaurants</h2>
<div className="grid md:grid-cols-3 gap-6">
{restaurants.map((r) => (
<Link key={r._id} to={`/restaurant/${r._id}`} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
<img src={r.image} alt={r.name} className="h-36 w-full object-cover rounded" />
<h3 className="text-lg mt-3 font-semibold">{r.name}</h3>
<p className="text-sm text-gray-500">{r.location}</p>
</Link>
))}
</div>
</div>
);
};


export default Restaurants;