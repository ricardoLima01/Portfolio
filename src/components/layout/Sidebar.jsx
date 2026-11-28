export default function Sidebar() {
    return (
        <footer className="w-full border-t border-grid-line bg-card-bg-hover px-5 py-6 text-text sm:px-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 sm:flex-row">
                <a className="font-black" href="#home"><strong className="text-accent">R</strong>L</a>
                <p className="text-center text-xs sm:flex-1">© {new Date().getFullYear()} Ricardo Lima da Silva · Itapevi, SP</p>
                <span className="flex items-center gap-2 text-xs">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-success" />
                    Aberto a oportunidades
                </span>
            </div>
        </footer>
    )
}