import { IoLocationOutline } from "react-icons/io5";
import { LuTag } from "react-icons/lu";
import { Link } from "react-router-dom";

export default function CardComponent({ meal }) {
    return (
        <Link to={`/recipe/${meal.idMeal}`}>
            <div className="group bg-white flex flex-col h-full rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer">
                <div className="bg-white block max-w-sm rounded-lg shadow-md overflow-hidden border border-gray-100">
                    <img
                        className="w-full h-50 object-cover"
                        src={meal.strMealThumb}
                        alt={meal.strMeal} />

                    <div className="p-5">
                        <h5 className="text-lg font-bold text-gray-900 leading-tight line-clamp-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                            {meal.strMeal}
                        </h5>

                        <div className="flex items-center mt-2 justify-between" style={{ fontFamily: "'DM Sans', serif" }}>
                            <div className="flex items-center"> 
                                <IoLocationOutline className="w-4 h-4 text-gray-500 mr-1" />
                                <p className="text-sm font-medium text-gray-500">
                                    {meal.strArea}
                                </p>
                            </div>
                            <div className="flex items-center">
                                <LuTag className="w-4 h-4 text-gray-500 mr-1" />
                                <p className="text-sm font-medium text-gray-500">
                                    {meal.strCategory}
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </Link>

    )
}