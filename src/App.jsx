import { useState } from 'react'
import products from './data/products'

function App() {
  const [product, setCurrentProduct] = useState('')
  const [element, setNewElement] = useState(products)

  function handleSubmit(e) {
    e.preventDefault();
    console.log(product)

    setNewElement([product, ...element])

  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type='text' placeholder="type" className='mx-5 mt-5' value={product} onChange={(e) => setCurrentProduct(e.target.value)} />
        <button className='btn btn-primary mx-2' type='submit'>add product</button>
      </form>
      <ul>
        {element.map((prod, i) =>
          <li className='mx-4 mt-1' key={i}>{prod}</li>
        )}
      </ul>


    </>
  )
}

export default App
