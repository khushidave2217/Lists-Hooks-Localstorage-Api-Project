import React, { useEffect, useState } from 'react'
import axios from "axios"
import Hooks from './Hooks'

const Hooks2 = () => {

    //api product store 
    const [productData, setproductData] = useState([])
    useEffect(() => {

        axios.get("https://fakestoreapi.com/products")
            //receive data store in state
            .then((res) => setproductData(res.data))
    }, [])
    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        productData.map((i) => {
                            return (
                                <tr>
                                    <td>{i.id}</td>
                                    <td><img src={i.image} height={'50px'} width={'40px'} alt="" /></td>
                                    <td>{i.title}</td>
                                    <td>{i.category}</td>
                                    <td>{i.price}</td>
                                </tr>
                            )
                        })

                    }
                </tbody>
            </table>
        </div>
    )
}
export default Hooks2