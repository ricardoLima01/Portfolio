const contatos = [
    {
        id: "email",
        rotulo: "EMAIL",
        texto: "ricardolima.silva09@gmail.com",
        href: "mailto:ricardolima.silva09@gmail.com",
    },
    {
        id: "telefone",
        rotulo: "TELEFONE",
        texto: "(11) 94079-7447",
        href: "tel:+5511940797447",
    },
    {
        id: "linkedin",
        rotulo: "LINKEDIN",
        texto: "linkedin.com/in/ricardo-lima",
        href: "https://www.linkedin.com/in/ricardo-lima-5720a4336/",
        externo: true,
    },
    {
        id: "github",
        rotulo: "GITHUB",
        texto: "github.com/RicardoLima01",
        href: "https://github.com/ricardoLima01",
        externo: true,
    },
]

export default function Contact() {
    return (
        <section id="contato" className="scroll-mt-24 border-t border-grid-line bg-gradient-to-b from-page-bg to-accent-bg py-16 md:py-28">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-10">
                <h2 className="pt-2 text-sm font-bold text-accent">05 — CONTATO</h2>

                <div className="min-w-0">
                    <h3 className="font-primary text-3xl font-black leading-tight text-text sm:text-5xl md:text-6xl">
                        Vamos
                        <br />
                        <strong className="italic text-accent">conversar?</strong>
                    </h3>
                    <p className="mt-5 max-w-md text-sm leading-relaxed">
                        Estou em busca de oportunidades em desenvolvimento de software. Fique à vontade para entrar em contato.
                    </p>

                    <div className="mt-8">
                        {contatos.map((contato) => (
                            <a
                                key={contato.id}
                                href={contato.href}
                                target={contato.externo ? "_blank" : undefined}
                                rel={contato.externo ? "noreferrer" : undefined}
                                className="flex min-w-0 flex-col gap-2 border-b border-grid-line px-3 py-4 transition-colors hover:bg-card-bg-soft sm:flex-row sm:items-center sm:justify-between sm:gap-5"
                            >
                                <span className="text-xs font-bold tracking-wider text-text-muted">
                                    {contato.rotulo}
                                </span>
                                <span className="break-all text-left text-sm text-text sm:[overflow-wrap:anywhere] sm:text-right">
                                    {contato.texto}
                                </span>
                            </a>
                        ))}
                    </div>

                    <a
                        href="mailto:ricardolima.silva09@gmail.com"
                        className="mt-8 inline-flex w-full min-h-12 sm:w-auto items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-bold text-page-bg transition-colors hover:bg-text"
                    >
                        Enviar mensagem <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </section>
    )
}
