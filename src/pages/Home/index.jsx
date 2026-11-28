import GridBackground from "../../components/ui/GridBackground"
import github from "../../assets/github.svg";
import linkedin from "../../assets/linkedin.svg";
import mail from "../../assets/mail.svg";
import map from "../../assets/map-pin.svg"

export default function Home() {
    return (
        <section id="home" className="relative min-h-[100svh] scroll-mt-24 overflow-hidden px-5 pb-20 pt-28 sm:px-8 md:pb-24 md:pt-40">
            <GridBackground />
            <div className="relative z-10 mx-auto max-w-6xl">

            <span className="border border-accent-border bg-accent-bg px-3 py-1 font-secondary text-xs font-bold text-accent sm:text-sm">Aberto a oportunidades · 2026</span>
            <div className="my-8 sm:my-10">
                <h1 className="font-primary text-[clamp(2.75rem,12vw,4.5rem)] font-black leading-[0.95] sm:text-8xl md:text-9xl">
                    <span className="text-text">Ricardo</span>
                    <br />
                    <span className="text-accent italic">Lima</span>
                    <br />
                    <span className="text-text-dim">Silva</span>
                </h1>
            </div>

            <div className="flex max-w-2xl flex-col gap-4 sm:gap-5">
                <span className="text-sm">Engenharia de Software · UTFPR · 2023–2027</span>
                <p className="text-base leading-relaxed sm:text-lg">Estudante de Engenharia de Software com foco em <strong className="font-medium text-text">desenvolvimento full-stack</strong>.
                    Experiência com Node.js, React, Go, APIs REST e bancos de dados relacionais e NoSQL.
                    Buscando aplicar conhecimentos em projetos reais.
                </p>
            </div>

            <div className="my-8 flex flex-col gap-3 sm:my-10 sm:flex-row sm:gap-4">
                <a href="#projetos" className="rounded-md bg-accent px-7 py-3 text-center font-semibold text-page-bg transition-shadow hover:text-text hover:shadow-[0_8px_28px_rgba(232,112,26,0.45),0_2px_8px_rgba(232,112,26,0.2)]">Ver projetos →</a>
                <a href="#contato" className="rounded-md border border-bord-button px-6 py-3 text-center text-[rgba(240,235,229,0.7)] hover:border-[#e8701a] hover:bg-[rgba(232,112,26,0.06)] hover:text-text">
                    Entre em contato
                </a>
            </div>

            <div className="flex items-center gap-3 mb-7">
                <a className="hover:scale-115" href="https://github.com/ricardoLima01">
                    <img className="w-7" src={github} alt="icone-github" />
                </a>
                <a className="hover:scale-115" href="https://www.linkedin.com/in/ricardo-lima-5720a4336/">
                    <img className="w-9" src={linkedin} alt="icone-linkedin" />
                </a>
                <a className="hover:scale-115" href="mailto:ricardolima.silva09@gmail.com">
                    <img className="w-9" src={mail} alt="icone-email" />
                </a>
            </div>
            <div className="flex gap-1 items-center">
                <img className="w-5" src={map} alt="icone-localização" />
                <p className="text-accent text-xs">Itapevi, São Paulo — Brasil</p>
            </div>
            </div>
        </section>

    )
}