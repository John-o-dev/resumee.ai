import Image from "next/image"
import classNames from "classnames" // da lib classNames que serve para fazer umas animações

interface LogoProps {
    isLoading?: boolean
}

export default function Logo({ isLoading = false }: LogoProps) {
    return (
        <Image
            src="resumee.svg"
            alt="Resumee.ai"
            width={200}
            height={48}
            className={classNames({
                "animate-pulse": isLoading,
            })}
        />
    )
}