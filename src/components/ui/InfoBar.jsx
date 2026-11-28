export default function InforBar(props) {
    return (
        <div className={`border-r border-grid-line px-3 py-4 sm:px-5 md:px-6 ${props.ultimo ? "border-r-0" : ""}`}>
            <span className="block text-xs font-bold text-accent sm:text-sm">
                {props.tipo}
            </span>
            <span className="text-sm font-medium text-text sm:text-base">
                {props.texto}
            </span>
        </div>
    )
}