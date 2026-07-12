import { ReactNode } from "react"

function Container({ children }: { children: ReactNode }) {
    return (
        <main className="grow sm:min-w-160 sm:w-2/5 not-sm:w-full m-auto">{children}</main>
    )
}

export default Container