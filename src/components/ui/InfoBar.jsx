export default function InforBar(props) {
    return (
        <div className={`px-10 py-5 border-r border-grid-line ${props.ultimo ? "border-r-0" : ""}`}>
            <span className="block text-accent text-sm font-bold">
                {props.tipo}
            </span>
            <span className="text-text font-medium">
                {props.texto}
            </span>
        </div>
    )
}