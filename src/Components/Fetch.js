import React, { useEffect ,useState } from 'react'


function Fetch() {
    const [quotes,setQuotes]=useState([]);

    useEffect(()=>{
        fetch('https://dummyjson.com/quotes')
        .then(res => res.json())
        .then(data=>setQuotes(data.quotes.slice(0,10))); 
    },[]);
  return (
    <>
    <h1 style={{backgroundColor:"green"}}>Fetching Quotes</h1>
    {quotes.map(q=>
        <h1 key={q.id} ><br></br>{q.quote}</h1>
    )}
    </>
  )
}

export default Fetch