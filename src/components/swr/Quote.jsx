
import useSWR from "swr"
// const fetcher = async (...args) =>{
//         const res = await fetch(...args)
//         const data = await res.json()
//         return data
// }
const fetcher = async (...args) =>{
    const res =  await fetch(...args)
    const data =  await res.json()
    return data
}
export default function Axios() {

//   const {data, error} = useSWR(`https://jsonplaceholder.typicode.com/posts`, fetcher, {
//     suspense:true
//   })                                                           
  
//   if(error) {
//     return <h1> there was error !</h1>
//   }

const {data} = useSWR(`https://jsonplaceholder.typicode.com/posts`, fetcher, {
    suspense:true
})

  console.log(data)
  return (
       <div>
        <h1>Get quotes using fetch API</h1>

        <div>
            {data.map((post) =>(
                <div key ={post.id}>
                    <h1>{post.title}</h1>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>


    </div>
  )
}
