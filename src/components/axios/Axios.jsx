import React, { useEffect, useState } from 'react'
import axios from 'axios'
export default function Axios() {

    const [axiostor, setAxiostor] = useState([])
    useEffect(() =>{
        const AxiosFetch = async () =>{
            const res = await axios.get(`https://jsonplaceholder.typicode.com/posts`)
            setAxiostor(res.data)
        }

        AxiosFetch()
    })

    
  return (
       <div>
        <h1>Get quotes using fetch API</h1>

        <div>
            {axiostor.map((post) =>(
                <div key ={post.id}>
                    <h1>{post.title}</h1>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>


    </div>
  )
}
