export default function ExperiencesButtons({ empresa, onClick, ativo }) {
    return (
        <button type="button" onClick={onClick} aria-pressed={ativo}
            className={`min-h-11 w-full rounded-sm border px-3 py-3 text-xs font-bold transition-colors hover:border-accent ${ativo ? "border-accent bg-accent text-page-bg" : "border-grid-line text-text-muted"}`}>
            {empresa}
        </button>
    )
}
