import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userdata, setuserdata] = useState([]);
  const[index ,setindex]=useState(1)

  const getdata = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=30`
    );
    setuserdata(response.data);
  };

  useEffect(function(){
    getdata()
  }
  , [index])
  

  let printUserData = <h3 className="text-gray-400 font-semibold text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">loading...</h3>;

  if (userdata.length > 0) {
    printUserData = userdata.map((ele, idx) => {
      return (
        <div key={idx}>
          <a href={ele.url} target="_blank" rel="noopener noreferrer">
            <div className="h-40 w-44 bg-white rounded-xl overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src={ele.download_url}
                alt={ele.author}
              />
            </div>
            <h2 className="text-center mt-2">{ele.author}</h2>
          </a>
        </div>
      );
    });
  }

  return (
    <div className="bg-black min-h-screen flex flex-col items-center p-4 text-white">
      
      
      <div className=" h-[82%] flex flex-wrap items-center justify-center gap-4">
        {printUserData}
      </div>
      <div className="flex justify-center items-center gap-6 p-5">
        <button onClick={()=>{
         if(index>1){
           setindex(index-1)
          setuserdata([])
         }
        }} className="bg-amber-400 cursor-pointer text-black rounded px-4 py-3 font-semibold active:scale-95 text-sm">Prev</button>
        <h4>page:{index}</h4>
        <button onClick={()=>{
          setindex(index+1)
          setuserdata([])
        }} className="bg-amber-400 text-black rounded px-4 py-3 font-semibold active:scale-95 text-sm">Next</button>
      </div>
    </div>
  );
};

export default App;