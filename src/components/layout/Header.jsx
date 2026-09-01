export function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 flex py-4.5 px-95 items-center justify-between border-b border-grid-line bg-page-bg">
            <a href="/" className="text-text font-black text-xl hover:scale-125">R<strong className="text-accent">L</strong></a>
                <nav className="flex gap-10">
                    <a href="#sobre" className="hover:text-accent">Sobre</a>
                    <a href="#experiência" className="hover:text-accent">Experiência</a>
                    <a href="#projetos" className="hover:text-accent">Projetos</a>
                    <a href="#skills" className="hover:text-accent">Skills</a>
                    <a href="#contato" className="hover:text-accent">Contato</a>
                </nav>  
                <a href="/" className="text-xs text-accent border border-accent-border rounded-sm bg-accent-bg py-1.5 px-4.5 font-medium hover:scale-105">CONTATO</a> 
        </header>
    )
}