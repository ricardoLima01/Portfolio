import InforBar  from "../../components/ui/InfoBar"

export default function About() {
    return (
        <div id="sobre" className="border-y border-grid-line py-30 scroll-mt-20">
            <div className="flex pl-96 gap-30">
                <h2 className="text-accent font-secondary font-bold text-sm">01 - SOBRE</h2>
                <div className="flex flex-col gap-12">
                    <h3 className="font-primary text-6xl font-black text-text">Construo sistemas <br /><strong className="text-accent font-black italic">fullstack</strong> que escalam.</h3>
                    <div className="flex text-sm justify-center text-justify gap-12">
                        <p className="max-w-110">Sou estudante de Engenharia de Software na UTFPR, com experiência prática adquirida por meio de projetos acadêmicos, projeto de extensão e atuação em startup incubada. Tenho foco em <strong className="text-text">desenvolvimento full-stack</strong>.</p>
                        <p className="max-w-110">Trabalho com Node.js, React, Go, APIs REST, PostgreSQL e MongoDB. Busco uma oportunidade na área de desenvolvimento de software para aplicar meus conhecimentos, contribuir com projetos reais e continuar evoluindo profissionalmente.</p>
                    </div>
                    <div className="grid grid-cols-4">
                        <InforBar tipo="FORMAÇÃO" texto="Eng.Software" />
                        <InforBar tipo="UNIVERSIDADE" texto="UTFPR" />
                        <InforBar tipo="PERÍODO" texto="2023-2027" />
                        <InforBar tipo="FOCO" texto="Fullstack" ultimo/>
                    </div>
                </div>
            </div>
        </div>
    )
}