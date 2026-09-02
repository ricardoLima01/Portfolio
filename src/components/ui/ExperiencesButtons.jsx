export default function ExperiencesButtons({ empresa, onClick, ativo, indice }) {
    return (
        <button
            onClick={onClick}
            className={`mt-15 mb-8 text-xs font-bold px-25 py-3 transition-colors duration-150 hover:border-accent
                ${ativo ? "text-text bg-accent border-accent" : "text-text-subtle border-grid-line"}
                ${indice === 0 ? " border-l border-page-bg hover:border-l hover:border-accent" : "border-l"}`}
            >
            {empresa}
        </button>
    )
}