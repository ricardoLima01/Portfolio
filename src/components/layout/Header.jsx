import { useState } from "react"

const links = [
    ["#sobre", "Sobre"],
    ["#experiência", "Experiência"],
    ["#projetos", "Projetos"],
    ["#skills", "Skills"],
    ["#contato", "Contato"],
]

export default function Header() {
    const [menuAberto, setMenuAberto] = useState(false)

    return (
        <header className="fixed left-0 top-0 z-50 w-full border-b border-grid-line bg-page-bg/95 backdrop-blur" onKeyDown={(event) => { if (event.key === "Escape") setMenuAberto(false) }}>
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8 md:py-4">
                <a href="#home" onClick={() => setMenuAberto(false)} className="text-xl font-black text-text transition-transform hover:scale-110"><strong className="text-accent">R</strong>L</a>
                <nav aria-label="Navegação principal" className="hidden items-center gap-6 text-sm md:flex lg:gap-8">
                    {links.map(([href, texto]) => <a key={href} href={href} className="transition-colors hover:text-accent">{texto}</a>)}
                </nav>
                <a href="#contato" className="hidden rounded-sm border border-accent-border bg-accent-bg px-4 py-1.5 text-xs font-medium tracking-widest text-accent transition-colors hover:border-accent hover:text-text md:inline-flex">CONTATO</a>
                <button type="button" aria-label={menuAberto ? "Fechar menu" : "Abrir menu"} aria-expanded={menuAberto} aria-controls="menu-mobile" onClick={() => setMenuAberto(!menuAberto)} className="flex size-11 items-center justify-center rounded-md border border-grid-line text-accent md:hidden">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                        {menuAberto ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
                    </svg>
                </button>
            </div>
            <nav id="menu-mobile" aria-label="Navegação mobile" hidden={!menuAberto} className="max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-grid-line bg-page-bg px-5 py-2 md:hidden">
                {links.map(([href, texto]) => <a key={href} href={href} onClick={() => setMenuAberto(false)} className="block border-b border-grid-line py-4 text-sm text-text hover:text-accent">{texto}</a>)}
            </nav>
        </header>
    )
}
