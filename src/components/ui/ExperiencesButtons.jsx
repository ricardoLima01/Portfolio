export default function ExperiencesButtons({ titulo, onClick, ativo }) {
    return (
        <button
            onClick={onClick}
            className={`text-xs font-bold border px-25 py-2 ${
                ativo
                    ? "text-page-bg bg-accent border-accent"
                    : "text-text border-grid-line"
            }`}
        >
            {titulo}
        </button>
    )
}