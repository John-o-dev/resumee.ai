"use client"

import { useForm, SubmitHandler } from "react-hook-form";
import { HiArrowNarrowRight } from "react-icons/hi";

import Logo from "./components/Logo";

import { youtubeRegex } from "./utils/youtubeRegex";
import { useRouter, usePathname, useSearchParams } from 'next/navigation'

interface Inputs {
  url: string
}

export default function Home() {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    const url = encodeURIComponent(data.url)
    router.push(`/pages/${url}`)
  }

  return (
    <main className="m-auto flex min-h-screen w-max flex-col items-center p-24">
      <div className="pb-24">
        <Logo />
      </div>

      <form className="mb-10 w-full" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex w-full rounded-full bg-dark-gun-metal">
          <input 
            type="text"
            id="url"
            className="h-20 w-full rounded-full bg-dark-gun-metal px-6 text-2xl text-white focus:outline-none"
            placeholder="Cole o link do video..."
            {...register("url", { 
              required: "O link do vídeo é obrigatório.",
              pattern: {    // pra quando se quer passar uma regex
                value: youtubeRegex,
                message: "O endereço do vídeo é inválido."
              }
            })}
          />

          <button 
            type="submit"
            role="button"
            className="flex h-20 w-20 shrink-0 grow-0 items-center justify-center rounded-full bg-light-purple"
          >
            <HiArrowNarrowRight className="h-10 w-10 fill-black"/>
          </button>
        </div>

        {errors.url && (
          <p className="mt-2 text-center text-white">{errors.url.message}</p>
        )}
      </form>
    </main>
  )
}
