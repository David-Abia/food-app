import { meals } from "../data/meals"

export const getMeals = () =>
  new Promise(res => setTimeout(() => res(meals), 500))

export const getMeal = (id) =>
  new Promise(res => setTimeout(() => res(meals.find(m => m.id == id)), 500))