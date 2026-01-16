import { useEffect } from "react";
import { useSearchParams } from "react-router-dom"
import api from "../../utils/api";


const Detail = () => {
//arama parametrelerine erişim için kurulum

const [params] = useSearchParams();


//url'deki "v" isimli parametreye eriş
 const id = params.get("v")

//id'si bilinen videonun bilgilerini apiden al
useEffect(()=>{
  const params ={id, extend: 1, geo: "TR", lang:"tr"};

api.get("https://yt-api.p.rapidapi.com/video/info", {params}).then((res)=> console.log(res.data)).catch(err => console.log(err))

},[])

  return (
    <div>{id}</div>
  )
}

export default Detail