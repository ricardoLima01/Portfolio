import ExperiencesButtons from "../../components/ui/ExperiencesButtons"
import ExperiencesInfo  from "../../components/ui/ExperiencesInfo"
import { useState } from "react"

export default function Experience() {

    const [experienciaAtiva, setExperienciaAtiva] = useState("ajeitai")
    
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
    
    const experienciaSelecionada = trajetorias.find((trajetoria) => {
        return trajetoria.id === experienciaAtiva
    })

    return (
        <div id="experiência" className=" border-y border-grid-line py-30 scroll-mt-20 ">
            <div className="flex pl-96 gap-30">
                <h2 className="text-accent font-secondary font-bold text-sm">02 - EXPERIÊNCIAS</h2>
                <div className="flex flex-col">
                    <h3 className="font-primary text-6xl font-black text-text">Trajetória<br /><strong className="text-accent font-black italic">profissional.</strong></h3>
                    <div className="flex gap-1"> 
                        {trajetorias.map((trajetoria, index) => (
                            <ExperiencesButtons
                                key={trajetoria.id}
                                empresa={trajetoria.empresa}
                                onClick={() => setExperienciaAtiva(trajetoria.id)}
                                ativo={experienciaAtiva === trajetoria.id}
                                indice ={index}
                                trajetorias = {trajetorias}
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
        </div>
    )
}
