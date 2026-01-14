import { Link } from "react-router-dom"


const Header = () => {
  return <header className="px-2 py-4.25 sm:px-4 flex justify-between items-center ">
   <Link className="flex gap-1.5">
   <img className="w-10 sm:w-12" src="/youtube.png" alt="youtube logo" />
   <h1 className="text-xl sm:text-2xl font-mono    ">Youtube</h1>
   </Link>
   <form className="flex border border-gray-400 rounded-[20px] overflow-hidden" >
    <input type="text" className="bg-black" name="input23" />
    <button className="px-3 bg-zinc-800 sm:px-4 sm:text-2xl hover:bg-zinc-600 cursor-pointer transition  duration-700">a</button>
   </form> 
  </header>
  
  
}

export default Header