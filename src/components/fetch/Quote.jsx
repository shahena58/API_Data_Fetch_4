import React, { useEffect, useState } from 'react'

export default function Quote() {
    const [quote, setQuote] = useState([])

    useEffect(() =>{
       const fetchQuote = async () => {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts`)
        const data = await res.json()
        // return data
        setQuote(data)
       }
       fetchQuote()

    }, [])

  return (
    <div>
        <h1>Get quotes using fetch API</h1>

        <div>
            {quote.map((post) =>(
                <div key ={post.id}>
                    <h1>{post.title}</h1>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>


    </div>
  )
}
