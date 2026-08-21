"use client"

import { useState } from "react";
import { Star, Heart } from "lucide-react";

export default function FavouriteButton(){
    const [isFavorite, setIsFavorite] = useState(false);

    return(
       <button onClick={()=>setIsFavorite(!isFavorite)}>{isFavorite ? <Star/> : <Heart/>}</button>
    )
}