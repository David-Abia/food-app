import { Link } from "react-router-dom"
import { motion } from "framer-motion"

export default function Home(){
  return(
    <div className="space-y-12">

      <section className="text-center space-y-6">
        <motion.h1
          initial={{opacity:0,y:20}}
          animate={{opacity:1,y:0}}
          className="text-4xl md:text-5xl font-bold">
          Nigerian Food Delivered Fast 🇳🇬
        </motion.h1>

        <p className="text-gray-600 max-w-xl mx-auto">
          Order authentic Nigerian meals prepared with love and delivered hot.
        </p>

        <Link to="/meals" className="btn-primary text-lg">
          Explore Meals
        </Link>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {["Soups","Rice Dishes","Street Food"].map(cat=>(
          <motion.div
            key={cat}
            whileHover={{scale:1.05}}
            className="p-8 bg-white shadow rounded text-center font-semibold">
            {cat}
          </motion.div>
        ))}
      </section>

    </div>
  )
}