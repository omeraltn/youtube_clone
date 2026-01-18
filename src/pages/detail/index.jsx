import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom"
import api from "../../utils/api";
import ReactPlayer from 'react-player';
import Error from "../../components/error";
import Chanel from "./chanel";
import Description from "./description";
import Comments from "./comments";
import Card from "../../components/card";
import BasicLoader from "../../components/basic-loader";


const Detail = () => {

  const [video, setVideo] =useState(null);
  const [error, setError] = useState(null);

//arama parametrelerine erişim için kurulum

const [params] = useSearchParams();


//url'deki "v" isimli parametreye eriş
 const id = params.get("v")

//id'si bilinen videonun bilgilerini apiden al
useEffect(()=>{
  const params ={id, extend: 1, geo: "TR", lang:"tr"};

api.get("https://yt-api.p.rapidapi.com/video/info", {params}).then((res)=> setVideo(res.data)).catch(err => setError(err.message))

},[id])

  return (
    <div className="detail-page h-screen overflow-y-auto">
      <div className="page-contant">
        {/* video içeriği */}
        <div className="">
          {/* oynatıcı */}
          <div className="h-[30vh] md:h-[50vh] lg:h-[60vh] rounded overflow-hidden">
            <ReactPlayer src={`https://www.youtube.com/watch?v=${id}`} 
            width={"100%"} 
            height={"100%"}
             controls 
            //  playing
              />
          </div> 
         {error ? <Error msg={error}/> : !video ?   <BasicLoader/> : <div>
           {/* başlık */}
            <h1 className="my-3 text-xl font-bold">{video.title}</h1>
           {/* kanal bilgileri */}
           <Chanel video={video}/>
           {/* açıklama  bilgileri */}
           <Description video={video} />
           {/* yorumlar bilgileri */}
           <Comments videoId = {id}/>
          </div>}
        </div>
        {/* önerilen videolar */}
        <div  className="flex flex-col gap-5 p-1">
          { video?.relatedVideos.data.map((item,key)=>(
            <Card  key={key} item={item} isRow={true}/>
          ))}
          
        </div>
        
      </div>
    </div>
  )
}

export default Detail