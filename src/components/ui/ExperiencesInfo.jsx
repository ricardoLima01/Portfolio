export default function ExperiencesInfo({ titulo, nome, status, textos }) {
    return (
        <div>
            <div>
                <div className="flex flex-col gap-1 mb-3.5">
                    <div className="flex justify-between">
                        <h4 className="text-text font-black text-2xl">{titulo}</h4>
                        <div className="inline-flex items-center px-2 text-xs border border-grid-line">{status}</div>
                    </div>
                    <p className="text-sm">{nome}</p>
                </div>

                <div className="flex flex-col gap-3">
                    {textos.map((texto) => {
                        return <p className="text-sm" key={texto}>• {texto}</p>
                    })}
                </div>
            </div>
        </div> 
    )
}
