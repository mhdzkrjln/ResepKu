import { useState, useEffect } from "react";
import { LuUtensils } from "react-icons/lu";
import SearchComponent from "./component/SearchComponent";
import WrapperComponent from "./component/WrapperComponent";

export default function App() {
  const [randomMeals, setRandomMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("")
  function updateSearchValue(value) {
    setSearch(value)
  }

  async function getNameMeal(url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + search) {
    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`)
      }
      const result = await response.json()
      setRandomMeals(result.meals || [])
    } catch (error) {
      console.error(error.message)
    }
  }

  async function getRandomMeal() {
    const url = "https://www.themealdb.com/api/json/v1/1/random.php"
    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`)
      }
      const result = await response.json()
      return result.meals[0]
    } catch (error) {
      console.error(error.message)
    }
  }

  async function getAllRandomMeal() {
    try {
      const meals = await Promise.all(
        Array.from({ length: 12 }, () => getRandomMeal())
      )
      const uniqueMeals = meals.filter(
        (meal, index, self) =>
          index === self.findIndex(m => m.idMeal === meal.idMeal)
      );
      setRandomMeals(uniqueMeals)
      setLoading(false)
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    if (search) {
      getNameMeal();
    } else {
      getAllRandomMeal();
    }
  }, [search]);

  return (
    <div style={{ backgroundColor: "#F2F2F2" }}>
      <section >
        <div className="py-5 px-4 mx-auto text-center flex flex-col items-center">
          <h1 className="my-4 max-w-4xl text-7xl font-bold " style={{ fontFamily: "'Playfair Display', serif" }}>
            Temukan Resep Favoritmu
          </h1>

          <p className="my-2 max-w-2xl text-xl font-medium" style={{ fontFamily: "'DM Sans', serif" }}>
            Jelajahi ribuan resep dari berbagai belahan dunia. Dari masakan tradisional hingga kuliner modern.
          </p>
        </div>
      </section>

      <SearchComponent updateSearchValue={updateSearchValue} />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <div className="flex items-center gap-2">
              <LuUtensils className="text-2xl font-bold text-foreground" />
              <h1 className="text-3xl font-bold">Rekomendasi Makanan</h1>
            </div>
            <p className="text-gray-600 mt-2">
              Makanan rekomendasi dari berbagai kategori.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="min-h-screen flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mb-4"></div>
            <h5 className="font-bold text-gray-600">Menyiapkan makanan rekomendasi dari berbagai kategori...</h5>
            <p className="text-sm text-gray-400 mt-2">Mohon tunggu sebentar</p>
          </div>
        ) : (
          <WrapperComponent datameals={randomMeals} type={"meals"} />
        )}
      </div>
    </div >

  );

}