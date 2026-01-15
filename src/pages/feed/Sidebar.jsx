import React from "react";
import { categories } from "../../utils/constants";
import { Link, useSearchParams } from "react-router-dom";

const Sidebar = () => {
    const [params] = useSearchParams();
    const selected = params.get("category");
    
  return (
    <aside className="p-1 md:p-4">
      {categories.map((i, index) => (
        <Link key={index} to={i.path == "/" ? "/" : `/?category=${i.path}`}>
          <div className="flex items-center gap-2 py-4 px-2 md:px-3 md:text-lg cursor-pointer rounded-md hover:bg-[#242424] transition duration-300 " style={{background: (selected == i.path || i.name === "Anasayfa" && !selected) &&  "#242424"} }>
            <span className="max-md:text-3xl text-lg">{i.icon}</span>
            <span className="max-md:hidden ">{i.name}</span>
          </div>

          {i.divider && <hr className="text-gray-500"/>}
        </Link>
      ))}
    </aside>
  );
};

export default Sidebar;
