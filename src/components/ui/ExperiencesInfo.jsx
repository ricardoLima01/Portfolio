export default function ExperiencesInfo({ nome, status, textos, cargo }) {
    const nomeSeparado = nome.split(" · ")
    const [primeiroNome, segundoNome] = nomeSeparado

    return (
        <div>
            <div className="flex flex-col gap-1 mb-3.5">
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:justify-between">
                    <h4 className="text-text font-black text-xl sm:text-2xl">{cargo}</h4>
                    <div className="px-3 py-1.5 text-xs border border-grid-line">{status}</div>
                </div>
                <p className="text-sm text-text"><strong className="font-normal text-accent">{primeiroNome}</strong> · {segundoNome}</p>
            </div>

            <div className="flex flex-col gap-3">
                {textos.map((texto) => {
                    return <p className="text-sm leading-relaxed" key={texto}><strong className="text-accent">•</strong> {texto}</p>
                })}
            </div>
        </div>
    )
}
