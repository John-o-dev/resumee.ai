import React from "react"
import { youtubeRegex } from "../utils/youtubeRegex"

interface YoutubeVideoProps {
    videoUrl: string
}

export default function YoutubeVideo({videoUrl}: YoutubeVideoProps) {
    // fazendo o processo inverso de: const url = encodeURIComponent(data.url) em onSubmit
    const decodedUrl = decodeURIComponent(videoUrl)
    const match = new RegExp(youtubeRegex).exec(decodedUrl)

    if (!match || !match[6]) return <>Ops algo deu errado! Vídeo não reconhecido.</>

    return (
        <iframe 
            width="560" 
            height="315" 
            src={`https://www.youtube.com/embed/${match[6]}`} 
            title="YouTube video player" 
            //frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen={true}>
        </iframe>
    )
}