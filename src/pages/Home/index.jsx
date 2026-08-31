import githubIcon from "../../assets/githubIcon.svg";
import linkedinIcon from "../../assets/linkedin-svgrepo-com.svg";
import emailIcon from "../../assets/email-svgrepo-com.svg";
import GridBackground from "../../components/ui/GridBackground"

export function Home() {
    return (
        <div className="pl-96 py-20 relative min-h-screen overflow-hidden">
            <GridBackground />
            <div className="relative z-10 pl-96 pt-9"></div>

            <span className="text-accent bg-accent-bg border border-accent-border font-bold font-secondary px-3 py-1 text-sm">Aberto a oportunidades · 2026</span>
            <div className="my-10">
                <h1 className="font-primary text-9xl font-black">
                    <span className="text-text">Ricardo</span>
                    <br />
                    <span className="text-accent italic">Lima</span>
                    <br />
                    <span className="text-text-dim">Silva</span>
                </h1>
            </div>

            <div className="flex flex-col gap-5">
                <span className="text-sm">Engenharia de Software · UTFPR · 2023–2027</span>
                <p className="text-lg max-w-2/5 min-w-2/4 text-justify">Estudante de Engenharia de Software com foco em <strong className="font-medium text-text">desenvolvimento full-stack</strong>.
                    Experiência com Node.js, React, Go, APIs REST e bancos de dados relacionais e NoSQL.
                    Buscando aplicar conhecimentos em projetos reais.
                </p>
            </div>

            <div className="flex gap-4 my-10">
                <a href="#experiência" className="text-page-bg font-semibold bg-accent px-7 py-3 rounded-md hover:bg-[#f07820]">Ver projetos →</a>
                <a href="#skills" className="border border-bord-button px-6 py-3 rounded-md text-[rgba(240,235,229,0.7)] hover:bg-[rgba(232,112,26,0.06)] hover:text-text hover:border-[#e8701a]">
                    Entre em contato
                </a>
            </div>

            <div className="flex items-center gap-3 mb-7">
                <a href="">
                    <img className="w-8" src={githubIcon} alt="" />
                </a>
                <a href="">
                    <img className="w-10" src={linkedinIcon} alt="" />
                </a>
                <a href="">
                    <img className="w-10" src={emailIcon} alt="" />
                </a>
            </div>

            <p className="text-text-subtle text-xs">Itapevi, São Paulo — Brasil</p>
        </div>

    )
}