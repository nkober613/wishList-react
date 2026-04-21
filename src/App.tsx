import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import './App.css'
import List from './List';

function App() {
  const wishList = [
  { id: 1, value: "Tickets to Eretz Yisrael" },
  { id: 2, value: "Fluffy Pillow" },
  { id: 3, value: "Gold Necklace" },
  { id: 4, value: "New Sneakers" }
]

return(
  <>
    <h1>My Wish List</h1>
    <List wishList={wishList} />
</>
)
}
export default App
