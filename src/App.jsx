import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Books from "./Book"
import BookByTitle from "./BookByTitle"
import BookByAuthor from "./BookByAuthor"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <main>
<Books />
<BookByTitle title="Shoe Dog"/>
<BookByAuthor author="Harper Lee"/>
         </main>
    </>
  )
}

export default App
