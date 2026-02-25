import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { fade } from "../animations/fade"
import { useCart } from "../hooks/useCart"
import toast from "react-hot-toast"

export default function Card({ meal }){
  const { add } = useCart()

  return(
    <motion.div variants={fade} initial="hidden" animate="show" whileHover={{scale:1.04}}
      className="shadow rounded overflow-hidden bg-white">

      <img src={meal.image} className="h-52 w-full object-cover" />

      <div className="p-4 space-y-2">
        <h2 className="font-bold text-lg">{meal.title}</h2>
        <p className="text-gray-500 text-sm">{meal.description}</p>

        <div className="flex justify-between items-center">
          <span className="font-semibold">₦{meal.price}</span>

          <button className="btn-primary"
            onClick={()=>{
              add(meal)
              toast.success("Added to cart!")
            }}>
            Add
          </button>
        </div>

        <Link to={`/meal/${meal.id}`} className="text-sm underline text-accent">
          View details
        </Link>
      </div>
    </motion.div>
  )
}