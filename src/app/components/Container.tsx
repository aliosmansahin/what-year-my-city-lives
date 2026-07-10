import { ReactNode } from "react"

function Container({ children }: { children: ReactNode }) {
    return (
        <main>{children}</main>
    )
}

export default Container