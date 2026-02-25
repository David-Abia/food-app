import { useParams } from "react-router-dom"
import { useEffect,useState } from "react"
import { getMeal } from "../services/mealService"
import { useCart } from "../hooks/useCart"
import toast from "react-hot-toast"
import { motion } from "framer-motion"

export default function Details(){

  const { id } = useParams()
  const [meal,setMeal]=useState(null)
  const { add } = useCart()

  useEffect(()=>{
    getMeal(id).then(setMeal)
  },[id])

  if(!meal) return <p className="text-center">Loading meal...</p>

  return(
    <motion.div
      initial={{opacity:0}}
      animate={{opacity:1}}
      className="grid md:grid-cols-2 gap-8">

      <img src={meal.image} className="rounded shadow"/>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{meal.title}</h1>
        <p className="text-gray-600">{meal.description}</p>

        <p className="text-xl font-semibold">₦{meal.price}</p>

        <button
          className="btn-primary"
          onClick={()=>{
            add(meal)
            toast.success("Added to cart")
          }}>
          Add to Cart
        </button>
      </div>

    </motion.div>
  )
}