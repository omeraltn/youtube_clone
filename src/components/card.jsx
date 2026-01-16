import millify from 'millify';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';


const Card = ({item}) => {

     const  [isHover, setIshover] = useState(false);

    if((item.type !== "video")) return null;
console.log(item);
    
// kapak fotoğrafı 
const thumbnail = item.thumbnail[item.thumbnail.length - 1].url;
const channelPic = item.thumbnail[0].url

//gifli kapak fotoğrafı
const gif = item.richThumbnail && item.richThumbnail[0].url;

  return ( <Link  to={`/watch?v=${item.videoId}`} className='flex flex-col gap-5'
     onMouseEnter={()=> setIshover(true) }
     onMouseLeave={()=> setIshover(false)}>

        <div >
         <img src={isHover && gif ? gif : thumbnail} className='rounded-lg w-full h-full'/>
        </div>

       <div className='flex gap-4'>
       <img  className = "size-14 rounded-full " src={channelPic} alt="" />
       <div>
        <h4 className='font-bold line-clamp-2'>{item.title}</h4>
        <p>{item.channelTitle}</p>
        <div className='flex gap-3 items-center'>
            <p>
                <span>{millify(item.viewCount)}</span>
                <span className='text-sm ms-1'> Görüntülenme</span>
            </p>
            {item.isLive ? (<p className='bg-red-500 py-0.5 px-2 rounded-lg'> * Canlı</p>) : (<p> * {item.publishedTimeText}</p>)} 
        </div>
       </div>
       </div>
    </Link>
  )
}

export default Card