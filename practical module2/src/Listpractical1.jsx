import React from 'react'

const Listpractical1 = () => {
  const fruits = ["Apple","Banana","Mango","Orange","Grapes"]

  return (
    <div>
      <h2>Fruit List</h2>
      <ul>
        {fruits.map((fruit, index) => {
          return <li key={index}>{fruit}</li>
        })}
      </ul>
    </div>
  )
}

export default Listpractical1
