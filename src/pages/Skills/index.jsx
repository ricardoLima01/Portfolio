const competencias = [
    {
        id: "back-end",
        simbolo: "⬡",
        titulo: "BACK-END",
        tecnologias: ["Node.js", "TypeScript", "Express", "Golang", "Prisma", "TypeORM", "JWT", "bcrypt"],
    },
    {
        id: "front-end",
        simbolo: "◇",
        titulo: "FRONT-END",
        tecnologias: ["React", "TypeScript", "HTML", "CSS", "Tailwind CSS", "Vite"],
    },
    {
        id: "banco-de-dados",
        simbolo: "◎",
        titulo: "BANCO DE DADOS",
        tecnologias: ["PostgreSQL", "MongoDB"],
    },
    {
        id: "ferramentas",
        simbolo: "◉",
        titulo: "FERRAMENTAS",
        tecnologias: ["Git", "GitHub", "Docker", "Docker Compose", "Postman"],
    },
    {
        id: "conceitos",
        simbolo: "◇",
        titulo: "CONCEITOS",
        tecnologias: ["APIs REST", "POO", "MVC", "SOLID", "Estrutura de Dados"],
    },
    {
        id: "formacao",
        simbolo: "◇",
        titulo: "FORMAÇÃO",
        formacao: true,
        curso: "Engenharia de Software",
        detalhes: "UTFPR · 2023–2027",
    },
]

export default function Skills() {
    return (
        <section id="skills" className="scroll-mt-24 border-y border-grid-line py-16 md:py-28">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-10">
                <h2 className="pt-2 text-sm font-bold text-accent">04 — SKILLS</h2>

                <div className="min-w-0">
                    <h3 className="font-primary text-3xl font-black leading-tight text-text sm:text-5xl md:text-6xl">
                        Competências
                        <br />
                        <strong className="italic text-accent">técnicas.</strong>
                    </h3>

                    <div className="mt-10 grid grid-cols-1 gap-px border border-grid-line bg-grid-line sm:grid-cols-2 lg:grid-cols-3">
                        {competencias.map((competencia) => (
                            <article
                                key={competencia.id}
                                className={`min-h-44 bg-page-bg p-5 sm:p-6 ${competencia.formacao ? "border-l border-accent bg-card-bg-featured" : ""}`}
                            >
                                <span aria-hidden="true" className="mb-4 block text-xl text-accent">
                                    {competencia.simbolo}
                                </span>
                                <h4 className="mb-4 text-xs font-bold tracking-wider text-accent">
                                    {competencia.titulo}
                                </h4>

                                {competencia.formacao ? (
                                    <div>
                                        <p className="font-bold text-text">{competencia.curso}</p>
                                        <p className="mt-2 text-sm">{competencia.detalhes}</p>
                                    </div>
                                ) : (
                                    <ul className="flex flex-wrap gap-2">
                                        {competencia.tecnologias.map((tecnologia) => (
                                            <li
                                                key={tecnologia}
                                                className="border border-grid-line bg-tag-bg px-2.5 py-1 text-xs text-text-muted"
                                            >
                                                {tecnologia}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
