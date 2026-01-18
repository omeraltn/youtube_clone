import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { IoIosSearch, IoIosVideocam } from "react-icons/io";
import { FaBell } from "react-icons/fa";
import { MdVideoLibrary } from "react-icons/md";
import Results from "../pages/results";


const Header = (e) => {

  const [params] = useSearchParams();
  const query = params.get("search_query");

  //useNavigate kurulumu
   const navigate = useNavigate();

  //form gönderildiğinde 
  const handleSubmit = (e) =>{
    
     e.preventDefault();
     const text = e.target[0].value;
      //arama sayfasına yönlendir
      
      navigate(`/results?search_query=${text}`);
    

  }


  return <header className="px-2 py-4.25 sm:px-4 flex justify-between items-center ">
   <Link to="/" className="flex gap-1.5">
   <img className="w-10 sm:w-12" src="/youtube.png" alt="youtube logo" />
   <h1 className="text-xl sm:text-2xl font-mono    ">Youtube</h1>
   </Link>
   <form  onSubmit={handleSubmit} className="flex border border-gray-400 rounded-[20px] overflow-hidden" >
    <input type="text" className="bg-[#121212] px-2 sm:px-5 py-1 sm:py-2 border border-transparent  focus:border-blue-500 rounded-l-[20px]" defaultValue={query} />
    <button className="px-3 bg-zinc-800 sm:px-4 sm:text-2xl hover:bg-zinc-600 cursor-pointer transition  duration-700"><IoIosSearch />
   </button>
   </form> 
   <div className="flex gap-3 text-xl cursor-pointer max-sm:hidden"> 
    <FaBell className="hover:text-gray-400 transition"/>
   <IoIosVideocam className="hover:text-gray-400 transition" />
   <MdVideoLibrary className="hover:text-gray-400 transition" />
   </div>

  </header>
  
  
}

export default Header