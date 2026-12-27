//  1. fetch use data call
// import Quote from "./components/fetch/Quote" 

// 2.axios use data call
// import Axios from "./components/axios/Axios"

// 3. swr use data call
import { Suspense } from "react"
import Quote from "./components/swr/Quote"


function App() {

  return (
    <>
   <div className="App">
    <div> 4 ways to fetch in REACT APP </div>

    {/* 1. fetch use data call */}
    {/* <Quote /> */}

    {/* 2.axios use data call */}
    {/* <Axios /> */}

    {/* 3. swr use data call */}
     <Suspense fallback = {<h1>data loading ...</h1>}>
      <Quote />
    </Suspense> 
        

   </div>
    </>
  )
}

export default App
