import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import products from './data/products'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <input type='text' placeholder="type" className='mx-5 mt-5'></input>
        <button className='btn btn-primary mx-2'>add</button>
      </div>
      <ul>
        {products.map(prod => (
          <li className='mx-4 mt-1'>{prod.name}</li>
        ))}
      </ul>


    </>
  )
}

export default App
