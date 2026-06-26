import React, { useCallback, useState } from 'react'

function App() {
  const [length, setLength] = useState(8);
  const [uppercase, setUppercase] = useState(false)
  const [lowercase, setLowercase] = useState(false)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [symbols, setSymbols] = useState(false);
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState(false);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "";

    if (uppercase) str += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lowercase) str += "abcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += '0123456789'
    if (symbols) str += '@#$%^&*(){}[]+=-!~./'

    // ab yahan par ek random password generate karo using for loop

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);

      pass += str.charAt(char);
    }

    if(str.length === 0){
      alert("Choose a option first") 
      return; 
    }

    setPassword(pass);

  }, [length, numberAllowed, symbols, uppercase, lowercase])



  const copyPassword = useCallback(() => {
    window.navigator.clipboard.writeText(password)

    if (!password) return; 

    setCopied(true);
    
    // 1 sec ke baad apne aap state ko false kardo
    setTimeout(() => {
      setCopied(false);
    }, 1000);

  }, [password])


  return (
    <div className='font-oswald main min-h-screen flex flex-col justify-center items-center px-4 bg-[#17161e]'>
      <h1 className='text-[#817d92] mb-6 text-xl md:text-2xl'>Password Generator</h1>

      <div className="w-full max-w-md relative p-4 bg-[#24232b] mb-5 flex justify-between items-center">

        <input placeholder='P4$WOrD!' value={password} className='placeholder-[#55545c] bg-transparent text-white text-2xl w-full outline-none' type="text" readOnly />


        {/* COPY BUTTON HERE */}
        <button onClick={copyPassword} className='text-[#a4ffaf] hover:text-white transition-colors'>

          {/* conditonal rendering-> state true show Copied text else show svg button */}

          {copied ? "Copied!" : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
          </svg>}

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
          min="8"
          max="50"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full h-1.5 bg-[#17161e] rounded-lg appearance-none cursor-pointer mb-8
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full 
          [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:rounded-full"
        />

        {/*Boxes */}

        <div className="flex flex-col space-y-4 mb-8">

          <label className="flex items-center space-x-4 cursor-pointer text-gray-200">
            <input
              type="checkbox"

              onChange={() => setUppercase((prev) => !prev)} // switch state
              className="appearance-none w-5 h-5 border-2 border-white checked:bg-[#A3FFAA] checked:border-[#A3FFAA] cursor-pointer relative flex items-center justify-center after:content-[''] after:hidden checked:after:block after:w-1.5 after:h-2.5 after:border-black after:border-b-2 after:border-r-2 after:rotate-45 after:-mt-1"
            />
            <span className="text-sm md:text-base">Include Uppercase Letters</span>
          </label>



          <label className="flex items-center space-x-4 cursor-pointer text-gray-200">
            <input
              type="checkbox"
              onChange={() => setLowercase((prev) => !prev)} // switch state
              className="appearance-none w-5 h-5 border-2 border-white checked:bg-[#A3FFAA] checked:border-[#A3FFAA] cursor-pointer relative flex items-center justify-center after:content-[''] after:hidden checked:after:block after:w-1.5 after:h-2.5 after:border-black after:border-b-2 after:border-r-2 after:rotate-45 after:-mt-1"
            />
            <span className="text-sm md:text-base">Include Lowercase Letters</span>
          </label>




          <label className="flex items-center space-x-4 cursor-pointer text-gray-200">
            <input
              type="checkbox"
              onChange={() => setNumberAllowed((prev) => !prev)} // switch state
              className="appearance-none w-5 h-5 border-2 border-white checked:bg-[#A3FFAA] checked:border-[#A3FFAA] cursor-pointer relative flex items-center justify-center after:content-[''] after:hidden checked:after:block after:w-1.5 after:h-2.5 after:border-black after:border-b-2 after:border-r-2 after:rotate-45 after:-mt-1"
            />
            <span className="text-sm md:text-base">Include Numbers</span>
          </label>



          <label className="flex items-center space-x-4 cursor-pointer text-gray-200">
            <input
              type="checkbox"
              onChange={() => setSymbols((prev) => !prev)} // switch state
              className="appearance-none w-5 h-5 border-2 border-white checked:bg-[#A3FFAA] checked:border-[#A3FFAA] cursor-pointer relative flex items-center justify-center after:content-[''] after:hidden checked:after:block after:w-1.5 after:h-2.5 after:border-black after:border-b-2 after:border-r-2 after:rotate-45 after:-mt-1"
            />
            <span className="text-sm md:text-base">Include Symbols</span>
          </label>
        </div>



        <button onClick={passwordGenerator} className='bg-[#a4ffaf] text-[#24232b] w-full py-4 text-lg font-bold cursor-pointer hover:bg-transparent hover:text-[#a4ffaf] border-2 border-[#a4ffaf] transition-all'>
          GENERATE
        </button>
      </div>
    </div>
  )
}

export default App