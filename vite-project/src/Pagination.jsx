import React, { useState, useEffect } from "react";

function Pagination() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1); 

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_limit=5&_page=${page}`
      );
      const result = await res.json();
      setData(result);
    };

    fetchData();
  }, [page]);

  return (
<>
      <h2>Simple Pagination</h2>

    
      <h3>Current Page: {page}</h3>

 
      {data.map((item) => (
        <p key={item.id}>{item.title}</p>
      ))}

   
      <button onClick={() => setPage(page + 1)}>Next</button>
      </>
    
  );
}

export default Pagination;
