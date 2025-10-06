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

  function handleDelete(i) {
    const filteredElement = element.filter((element, index) => index != i)

    setNewElement(filteredElement)
  }

  return (
    <>
      <div className='card col-6 m-auto'>
        <div className='card-body'>
          <form onSubmit={handleSubmit}>
            <input type='text' placeholder="type" className='mx-5 mt-5' value={product} onChange={(e) => setCurrentProduct(e.target.value)} />
            <button className='btn btn-primary mx-2' type='submit'>add product</button>
          </form>
          <ul className='list-group'>
            {element.map((prod, i) =>
              <li className='mx-4 mt-1 list-group-item d-flex justify-content-between' key={i}>{prod}
                <button className="btn btn-danger" onClick={() => handleDelete(i)}>
                  <i className="bi bi-trash2"></i>
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </>
  )
}

export default App