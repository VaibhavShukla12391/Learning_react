import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Profile from './compo/Profile.jsx'

function App() {
  const val = [
  {
    pic: "https://e0.365dm.com/25/02/1600x900/skysports-virat-kohli-india_6837817.jpg?20250223171250",
    name: "Virat Kohli",
    desc: "Indian Cricketer",
  },
  {
    pic: "https://tse3.mm.bing.net/th/id/OIP.n6A3VXBh1NYoaqc-qdUs8wHaEK?pid=Api&P=0&h=180",
    name: "Sunil Chhetri",
    desc: "Indian Footballer",
  },
  {
    pic: "https://tse2.mm.bing.net/th/id/OIP.lLtr9OtbvEbEJKAkFpZ-RwHaEH?pid=Api&P=0&h=180",
    name: "P.V. Sindhu",
    desc: "Indian Shuttler",
  },
]

  return (
    <>
      {
        val.map((per,ind) =>(
          <Profile 
          key={ind}
          pic={per.pic}
          name={per.name}
          desc={per.desc}
      />
        ))
      }
    </>
  )
}

export default App
