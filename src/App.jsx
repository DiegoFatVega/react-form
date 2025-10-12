import { useState } from 'react'
import products from './data/products'

function App() {
  const [product, setCurrentProduct] = useState('')
  const [element, setNewElement] = useState(products)

  function handleSubmit(e) {
    e.preventDefault();
    console.log(product)

    setNewElement([product, ...element])
    setCurrentProduct('')

  }

  function handleDelete(i) {
    const filteredElement = element.filter((element, index) => index != i)

    setNewElement(filteredElement)

  }

  return (
    <>
      <div className='container d-flex col-6 mt-4'>
        <div className='card col-6'>
          <div className='card-body'>
            <form onSubmit={handleSubmit}>
              <div className='input-group mb-3'>
                <input type='text' placeholder="type" className='form-control rounded' value={product} onChange={(e) => setCurrentProduct(e.target.value)} />
                <button className='btn btn-primary mx-2 rounded' type='submit'>add product</button>
              </div>

            </form>
            <ul className='list-group'>
              {element.map((prod, i) =>
                <div className='container' key={i}>
                  <li className='mx-4 mt-2 list-group-item border border-primary d-flex justify-content-between align-items-center rounded'>{prod}
                    <button className="btn btn-danger" onClick={() => handleDelete(i)}>
                      <i className="bi bi-trash2"></i>
                    </button>
                  </li>

                </div>
              )}
            </ul>
          </div>
        </div>

        {/* <div>
          <form action="">
            <input> </input>
          </form>
        </div> */}
      </div>

    </>
  )
}

export default App