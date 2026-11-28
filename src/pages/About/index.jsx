import InforBar  from "../../components/ui/InfoBar"

export default function About() {
    return (
        <section id="sobre" className="scroll-mt-24 border-y border-grid-line py-16 md:py-28">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-10">
                <h2 className="pt-2 text-sm font-bold text-accent">01 — SOBRE</h2>
                <div className="flex min-w-0 flex-col gap-8 md:gap-10">
                    <h3 className="font-primary text-3xl font-black leading-tight text-text sm:text-5xl md:text-6xl">Construo sistemas <br /><strong className="font-black italic text-accent">fullstack</strong> que escalam.</h3>
                    <div className="flex flex-col gap-6 text-left text-sm leading-relaxed lg:flex-row lg:gap-10">
                        <p className="max-w-xl">Sou estudante de Engenharia de Software na UTFPR, com experiência prática adquirida por meio de projetos acadêmicos, projeto de extensão e atuação em startup incubada. Tenho foco em <strong className="text-text">desenvolvimento full-stack</strong>.</p>
                        <p className="max-w-xl">Trabalho com Node.js, React, Go, APIs REST, PostgreSQL e MongoDB. Busco uma oportunidade na área de desenvolvimento de software para aplicar meus conhecimentos, contribuir com projetos reais e continuar evoluindo profissionalmente.</p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4">
                        <InforBar tipo="FORMAÇÃO" texto="Eng.Software" />
                        <InforBar tipo="UNIVERSIDADE" texto="UTFPR" />
                        <InforBar tipo="PERÍODO" texto="2023-2027" />
                        <InforBar tipo="FOCO" texto="Fullstack" ultimo/>
                    </div>
                </div>
            </div>
        </section>
    )
}