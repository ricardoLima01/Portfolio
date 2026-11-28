import ExperiencesButtons from "../../components/ui/ExperiencesButtons"
import ExperiencesInfo  from "../../components/ui/ExperiencesInfo"
import { useState } from "react"

export default function Experience() {
    const trajetorias = [
        {
            id: "ajeitai",
            empresa: "Ajeitaí",
            cargo: "Cofundador",
            nome: "Ajeitaí · Startup incubada",
            status: "Experiência acadêmica",
            textos: [
                "Mapeamento das regras de negócio da solução",
                "Pesquisas com usuários para identificar necessidades e compreender o público-alvo",
                "Levantamento e organização de requisitos para definição das funcionalidades",
                "Participação nas etapas iniciais de análise e planejamento do produto"
            ]
        },
        {
            id: "portas-abertas",
            empresa: "Portas Abertas",
            cargo: "Desenvolvedor Web",
            nome: "Portas Abertas · Projeto de Extensão",
            status: "Experiência acadêmica",
            textos : [
                "Atuação no desenvolvimento do projeto e apoio na manutenção",
                "Administração de páginas do projeto no Instagram e Facebook"
            ]
        },
        
        {
            id: "cnt-solucoes",
            empresa: "CNT Soluções",
            cargo: "Assistente de Logística",
            nome: "CNT Soluções · Empresa",
            status: "Experiência anterior",
            textos: [
                "Recebimento, conferência e triagem de produtos no processo de logística reversa",
                "Registro de informações em sistema e organização do fluxo de materiais"
            ]
        }
    ]

    const [experienciaAtiva, setExperienciaAtiva] = useState("ajeitai")
    
    const experienciaSelecionada = trajetorias.find((trajetoria) => {
        return trajetoria.id === experienciaAtiva
    })

    return (
        <section id="experiência" className="scroll-mt-24 border-y border-grid-line py-16 md:py-28">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-10">
                <h2 className="text-accent font-secondary font-bold text-sm">02 - EXPERIÊNCIAS</h2>
                <div className="flex min-w-0 flex-col">
                    <h3 className="font-primary text-3xl font-black leading-tight text-text sm:text-5xl md:text-6xl">Trajetória<br /><strong className="text-accent font-black italic">profissional.</strong></h3>
                    <div className="my-7 grid grid-cols-1 gap-2 sm:grid-cols-3 md:my-10"> 
                        {trajetorias.map((trajetoria) => (
                            <ExperiencesButtons
                                key={trajetoria.id}
                                empresa={trajetoria.empresa}
                                onClick={() => setExperienciaAtiva(trajetoria.id)}
                                ativo={experienciaAtiva === trajetoria.id}
                            />
                        ))}
                    </div>
                        
                    <div className="transition-discrete">
                        <ExperiencesInfo
                            key={experienciaSelecionada.nome}
                            nome={experienciaSelecionada.nome}
                            cargo={experienciaSelecionada.cargo}
                            status={experienciaSelecionada.status}
                            textos={experienciaSelecionada.textos}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
