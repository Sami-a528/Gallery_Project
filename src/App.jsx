import React, { useEffect, useState } from 'react'
import axios from "axios"
import Card from './Component/Card';

const App = () => {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async() => {
    const res = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=24`)
    setData(res.data)
  }

  useEffect(() => {
    getData()
  }, [index])
  
  const handlePrve = () => {
    if (index > 1) {
      setIndex(index - 1);
      setData([])
    }
  }

  const handleNext = () => {
    setIndex(index + 1);
    setData([])
  }

  let printUserData = <h3 className='text-gray-500 text-xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold'>loading...</h3>;

  if (data.length > 0) {
    printUserData = data.map((el, idx) => {
      return (
        <Card el={el} idx={idx} key={idx}/>
      )
    })
  }
  return (
    <div className=' h-screen p-4 bg-black text-white overflow-auto flex items-center flex-col'>
      {/* <h1 className='text-amber-500'>Slide No. {index}</h1> */}
      {/* <button onClick={getData} className='bg-green-600 p-5 m-4 rounded-2xl text-white mb-3 active:scale-95 cursor-pointer'>Get Data</button> */}
      <div className='flex h-[82%] flex-wrap gap-2 p-2'>
        {printUserData}
      </div>
      <div className='flex items-center justify-between p-4 gap-6 mt-10'>
        <button style={{ opacity: index == 1 ? 0.7 : 1 }} onClick={handlePrve} className='bg-green-500 text-sm text-white cursor-pointer active:scale-95 rounded-2xl px-4 py-2 font-semibold'>Previous</button>
        <h3>Page {index}</h3>
        <button onClick={handleNext} className='bg-green-500 text-sm text-white cursor-pointer active:scale-95 rounded-2xl px-4 py-2 font-semibold'>Next</button>
      </div>
    </div>
  )
}

export default App