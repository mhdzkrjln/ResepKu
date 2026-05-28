import CardComponent from "./CardComponent";

export default function WrapperComponent({ datameals, type }) {

    if (type === "meals") {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {datameals.map((meal) => (
                    <CardComponent
                        key={meal.idMeal}
                        meal={meal}
                    />
                ))}
            </div>
        );
    }

    return null;
}