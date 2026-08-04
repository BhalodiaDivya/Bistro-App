import { Badge } from "@/components/ui/badge"
import FoodCard from "@/components/FoodCard";
import { foodcards } from "@/data/food-card";

const PopularDishes = () => {
  return (
    <section className="mb-12 md:mb-16 lg:mb-20">
        <div className="max-w-7xl mx-auto px-6  flex flex-col gap-1 justify-center items-center text-center mb-12">
            <div className="mb-24 max-w-2xl">
                <Badge variant="outline" className="text-foreground font-normal rounded-xl mb-5 text-sm px-2 py-0.5">Popular Dishes</Badge>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3">Favorite Meals</h2>
                <p className="text-xl text-muted-foreground">Discover our most loved creations crafted with passion, fresh ingredients, and bold flavours that keep guests coming back for more.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {
                    foodcards.map((food) => (
                        <FoodCard key={food.id} food={food}/>
                    ))
                }
            </div>
        </div>
    </section>
  )
}

export default PopularDishes;