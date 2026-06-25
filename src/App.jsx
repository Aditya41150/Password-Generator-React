import React, { useState } from 'react'

function App() {
  const [length, setLength] = useState(0);

  return (
    <div className='font-oswald main min-h-screen flex flex-col justify-center items-center px-4 bg-[#17161e]'>
      <h1 className='text-[#817d92] mb-6 text-xl md:text-2xl'>Password Generator</h1>

      <div className="w-full max-w-md relative p-4 bg-[#24232b] mb-5 flex justify-between items-center">
        <input placeholder='P4$WOrD!' className='placeholder-[#55545c] bg-transparent text-white text-2xl w-full outline-none' type="text" readOnly />
        <button className='text-[#a4ffaf] hover:text-white transition-colors'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
          </svg>
        </button>
      </div>

      <div className="w-full max-w-md p-5 md:p-8 bg-[#24232b]">
        <div className='flex w-full items-center justify-between mb-6'>
          <h3 className='text-white md:text-lg'>Character Length</h3>
          <h3 className='text-[#a4ffaf] text-3xl'>{length}</h3>
        </div>

        {/* Range slider here */}
        <input
          type="range"
          min="0"
          max="50"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full h-1.5 bg-[#17161e] rounded-lg appearance-none cursor-pointer mb-8
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full 
          [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:rounded-full"
        />

        {/*Boxes */}
        <div className="flex flex-col space-y-4 mb-8"> 
          {['Uppercase Letters', 'Lowercase Letters', 'Numbers', 'Symbols'].map((label, index) => (
            <label key={index} className="flex items-center space-x-4 cursor-pointer text-gray-200">
              <input
                type="checkbox"
                className="appearance-none w-5 h-5 border-2 border-white 
                checked:bg-[#A3FFAA] checked:border-[#A3FFAA] cursor-pointer
                relative flex items-center justify-center
                after:content-[''] after:hidden checked:after:block after:w-1.5 after:h-2.5 
                after:border-black after:border-b-2 after:border-r-2 after:rotate-45 after:-mt-1"
              />
              <span className="text-sm md:text-base">Include {label}</span>
            </label>
          ))}
        </div>

        <button className='bg-[#a4ffaf] text-[#24232b] w-full py-4 text-lg font-bold cursor-pointer hover:bg-transparent hover:text-[#a4ffaf] border-2 border-[#a4ffaf] transition-all'>
          GENERATE
        </button>
      </div>
    </div>
  )
}

export default App