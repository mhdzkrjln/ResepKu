import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { RiArrowLeftLine } from "react-icons/ri";
import { LuTag, LuYoutube } from "react-icons/lu";
import { IoLocationOutline } from "react-icons/io5";


export default function Recipe() {
    const { id } = useParams()
    const [meal, setMeal] = useState(null)
    const [loading, setLoading] = useState(true)


    async function getDetail() {
        const url = "https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + id;
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();
            setMeal(result.meals[0])
            setLoading(false)
        } catch (error) {
            console.error(error.message);
        }
    } useEffect(() => {
        getDetail()
    })

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mb-4"></div>
                <p className="text-gray-600">Menyiapkan resep makanan yang dipilih</p>
                <p className="text-sm text-gray-400 mt-2">Mohon tunggu sebentar</p>
            </div>
        )
    }

    const ingredients = []

    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`]
        const measure = meal[`strMeasure${i}`]

        if (ingredient) {
            ingredients.push({ ingredient, measure })
        }
    }

    const youtubeId = meal.strYoutube?.split("v=")[1]

    return (
        <>
            <div className="container mx-auto max-w-4xl px-4 py-8">
                <Link
                    to="/"
                    className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground"
                >
                    <RiArrowLeftLine className="h-4 w-4" />
                    Kembali
                </Link>
                <div className="overflow-hidden rounded-lg">
                    <img
                        src={meal.strMealThumb}
                        alt={meal.strMeal}
                        className="w-full rounded-lg object-cover"
                    />
                </div>
                <div className="mt-6">
                    <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                        {meal.strMeal}
                    </h1>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1 text-sm text-secondary-foreground bg-gray-100">
                            <LuTag className="h-3.5 w-3.5" />
                            {meal.strCategory}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1 text-sm text-secondary-foreground bg-gray-100">
                            <IoLocationOutline className="h-3.5 w-3.5" />
                            {meal.strArea}
                        </span>
                    </div>
                </div>
                <section className="mt-8">
                    <h2 className="text-xl font-semibold text-foreground">Bahan-bahan</h2>
                    <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {ingredients.map((data, index) => (
                            <li
                                key={index}
                                className="flex items-center justify-between rounded-md bg-secondary/50 px-4 py-2.5 text-sm bg-gray-100"
                            >
                                <span className="font-medium text-foreground">{data.ingredient}</span>
                                <span className="text-muted-foreground">{data.measure}</span>
                            </li>
                        ))}
                    </ul>
                </section>
                <section className="mt-8">
                    <h2 className="text-xl font-semibold text-foreground">Instruksi</h2>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                        {meal.strInstructions.split("\n").map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </div>
                </section>
                {youtubeId && (
                    <section className="mt-8">
                        <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-foreground">
                            <LuYoutube className="h-5 w-5" />
                            Video
                        </h2>
                        <div className="aspect-video overflow-hidden rounded-lg">
                            <iframe
                                src={`https://www.youtube.com/embed/${youtubeId}`}
                                title={`Video ${meal.strMeal}`}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="h-full w-full"
                            />
                        </div>
                    </section>
                )}
            </div>
        </>
    )
}