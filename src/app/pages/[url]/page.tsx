"use client"

import React from "react"
import Link from "next/link"    // pra quando é uma rota interna, quando for externa use <a>
import { useEffect, useState } from "react"
import { HiOutlineCheckCircle } from "react-icons/hi"

import Logo from "@/app/components/Logo"
import YoutubeVideo from "@/app/components/YoutubeVideo"

interface SummaryData {
    summary: string
    topics: string[]
}

export default function Summary({ params }: { params: { url: string } }) {
    const [data, setData] = useState<SummaryData>()
    const [isLoading, setLoading] = useState(true)
    const [isError, setError] = useState(false)

    // dados estáticos usados para exemplo
    // const [data, setData] = useState<SummaryData>({
    //     summary: 
    //         "EXEMPLO DE RESUMO: Marcelo fala sobre o avanço acelerado da ciência e o impacto profundo da tecnologia em nossas vidas, abordando questões como inteligência artificial, transhumanismo e a importância de refletir sobre as consequências do progresso tecnológico.",
    // 	topics: [
	// 	    "Impacto da ciência e tecnologia na sociedade",
	// 	    "Preocupações relacionadas à inteligência artificial e transhumanismo",
    // 		"Importância da reflexão ética e filosófica diante do avanço científico"
    //     ]
    // })

    useEffect(() => {
        console.log(params.url)
        fetch(
            `http://localhost:5001/summarize?url=${params.url}`, {
                method: "POST",
            }
         ).then((res) => res.json())
            .then((data: SummaryData) => {
                setData(data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setError(true);
                setLoading(false)
            });
    }, [params.url])

    if (isLoading)
        return (
            <main
                className={`flex min-h-screen flex-col items-center justify-center text-white`}
            >
                <Logo isLoading={isLoading} />
                <p className="mt-10">Resumindo o conteúdo, por favor aguarde...</p>
            </main>
        )

    return (
        <main className="flex min-h-screen flex-col items-center p-24 md:p-24">
            <Link href="/" className="pb-8 md:pb-14">
                <Logo />
            </Link>

            <div className="flex w-full flex-col gap-4 md:flex-row text-white">
                <div className="basis-1/2">
                    <YoutubeVideo videoUrl={params.url as string}/>
                </div>
                <div className="basis-1/2">
                    <h1 className="text-lg font-semibold text-dim-gray">
                        Resumo do vídeo
                    </h1>
                    <div className="my-2 text-quick-silver">{data.summary}</div>

                    <ul className="text-white">
                        {data.topics.map((topic, index) => (
                            <li key={`topic-${index}`} className="flex items-start gap-2">
                                <span>
                                    <HiOutlineCheckCircle className="h-6 w-6 stroke-medium-purple"/>
                                </span>
                                <span>{topic}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </main>
    )
}