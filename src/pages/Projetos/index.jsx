import { useState, useSyncExternalStore } from "react"
import github from "../../assets/github.svg"

const projetos = [
    {
        id: "controle-financeiro",
        categoria: "FULL-STACK",
        status: "Concluído",
        nome: "Sistema de Controle Financeiro",
        descricao: "Aplicação desenvolvida em equipe para gerenciamento de finanças pessoais, com autenticação, registro de receitas e despesas, compras parceladas, relatórios e previsão de faturas de cartão de crédito.",
        tecnologias: ["React", "Node.js", "Express", "MySQL", "JWT", "Recharts"],
        githubUrl: "https://github.com/LunnaFM/fullstack2-app-controle-financeiro",
    },
    {
        id: "portas-abertas",
        categoria: "BACK-END",
        status: "Concluído",
        nome: "Plataforma Portas Abertas",
        descricao: "Desenvolvimento colaborativo de uma API REST para centralizar informações sobre instituições e serviços de atendimento a pessoas neurodivergentes e pessoas com deficiência.",
        tecnologias: ["Node.js", "TypeScript", "Express", "PostgreSQL", "TypeORM", "Docker", "JWT"],
        githubUrl: "https://github.com/pauloandre7/portas-abertas-platform",
    },
    {
        id: "bookhub-api",
        categoria: "BACK-END",
        status: "Concluído",
        nome: "BookHub API",
        descricao: "API REST para gerenciamento de livros e autores, com operações de cadastro, consulta, atualização e exclusão, além de filtros, paginação e tratamento de erros.",
        tecnologias: ["Node.js", "JavaScript", "Express", "MongoDB", "Mongoose"],
        githubUrl: "https://github.com/ricardoLima01/bookhub-api",
    },
    {
        id: "login-api",
        categoria: "BACK-END",
        status: "Concluído",
        nome: "Login API",
        descricao: "API REST para cadastro e autenticação de usuários, utilizando JWT para autenticação, bcrypt para proteção de senhas e MongoDB para persistência dos dados.",
        tecnologias: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "bcrypt"],
        githubUrl: "https://github.com/ricardoLima01/login-api",
    },
    {
        id: "conta-palavras",
        categoria: "FERRAMENTAS",
        status: "Concluído",
        nome: "Conta Palavras Lib JS",
        descricao: "Ferramenta de linha de comando (CLI) para processamento de arquivos de texto, contagem de ocorrências de palavras e geração automatizada de relatórios.",
        tecnologias: ["Node.js", "JavaScript", "Commander", "Chalk", "CLI"],
        githubUrl: "https://github.com/ricardoLima01/conta-palavras-lib-js",
    },
    {
        id: "sistema-hotel",
        categoria: "FULL-STACK",
        status: "Concluído",
        nome: "Sistema de Hotel",
        descricao: "Aplicação web voltada ao contexto hoteleiro, com estrutura separada entre front-end e back-end, desenvolvida para praticar a integração entre as camadas de uma aplicação.",
        tecnologias: ["JavaScript", "HTML", "CSS"],
        githubUrl: "https://github.com/ricardoLima01/Sistema-Hotel",
    },
    {
        id: "loja-roupas",
        categoria: "FRONT-END",
        status: "Concluído",
        nome: "Loja de Roupas",
        descricao: "Desenvolvimento de um site para uma loja de roupas, com apresentação de produtos, lançamentos, páginas institucionais e estilização de interfaces web.",
        tecnologias: ["HTML", "CSS"],
        githubUrl: "https://github.com/ricardoLima01/Loja-de-Roupa",
    },
    {
        id: "jogo-numero-secreto",
        categoria: "FRONT-END",
        status: "Concluído",
        nome: "Jogo do Número Secreto",
        descricao: "Jogo interativo de adivinhação desenvolvido para praticar lógica de programação, manipulação do DOM e interação com o usuário utilizando JavaScript.",
        tecnologias: ["JavaScript", "HTML", "CSS"],
        githubUrl: "https://github.com/ricardoLima01/JogoDoNumeroSecreto",
    },
]

// Quantidade de projetos exibidos por página
function quantidadePorTela() {
    if (window.matchMedia("(min-width: 1024px)").matches) return 6
    if (window.matchMedia("(min-width: 640px)").matches) return 4
    return 2
}

function observarTela(callback) {
    const consultas = [window.matchMedia("(min-width: 1024px)"), window.matchMedia("(min-width: 640px)")]
    consultas.forEach((consulta) => consulta.addEventListener("change", callback))
    return () => consultas.forEach((consulta) => consulta.removeEventListener("change", callback))
}

// Nomes apresentados nos filtros
const nomesCategorias = {
    "BACK-END": "Back-end",
    "FULL-STACK": "Full-stack",
    "FERRAMENTAS": "Ferramentas",
    "PRODUTO": "Produto",
    "ACADÊMICO": "Acadêmico",
    "FRONT-END": "Front-end",
}

// Identidade visual de cada categoria
const estilosCategoria = {
    "BACK-END": {
        texto: "text-sky-400",
        borda: "border-sky-500/20",
        fundo: "bg-[#141920]",
        faixa: "bg-sky-500",
        hover: "hover:border-sky-500/60",
    },
    "FERRAMENTAS": {
        texto: "text-amber-400",
        borda: "border-amber-500/20",
        fundo: "bg-[#1c1913]",
        faixa: "bg-amber-500",
        hover: "hover:border-amber-500/60",
    },
    "FULL-STACK": {
        texto: "text-emerald-400",
        borda: "border-emerald-500/20",
        fundo: "bg-[#141c18]",
        faixa: "bg-emerald-500",
        hover: "hover:border-emerald-500/60",
    },
    "PRODUTO": {
        texto: "text-orange-400",
        borda: "border-orange-500/20",
        fundo: "bg-[#201913]",
        faixa: "bg-orange-500",
        hover: "hover:border-orange-500/60",
    },
    "ACADÊMICO": {
        texto: "text-violet-400",
        borda: "border-violet-500/20",
        fundo: "bg-[#1b1721]",
        faixa: "bg-violet-500",
        hover: "hover:border-violet-500/60",
    },
    "FRONT-END": {
        texto: "text-pink-400",
        borda: "border-pink-500/20",
        fundo: "bg-[#20171d]",
        faixa: "bg-pink-500",
        hover: "hover:border-pink-500/60",
    },
}

// Estilo utilizado caso uma nova categoria seja cadastrada
const estiloPadrao = {
    texto: "text-accent",
    borda: "border-grid-line",
    fundo: "bg-card-bg-soft",
    faixa: "bg-accent",
    hover: "hover:border-accent",
}

// Identifica automaticamente as categorias dos projetos
const categoriasDisponiveis = [
    ...new Set(projetos.map((projeto) => projeto.categoria)),
]

const categorias = [
    "Todos",
    ...Object.keys(nomesCategorias).filter((categoria) =>
        categoriasDisponiveis.includes(categoria)
    ),
    ...categoriasDisponiveis.filter(
        (categoria) => !Object.keys(nomesCategorias).includes(categoria)
    ),
]

export default function Projetos() {
    const [categoriaAtiva, setCategoriaAtiva] = useState("Todos")
    const [primeiroProjeto, setPrimeiroProjeto] = useState(0)
    const projetosPorPagina = useSyncExternalStore(observarTela, quantidadePorTela, () => 6)

    // Filtra os projetos pela categoria selecionada
    const projetosFiltrados =
        categoriaAtiva === "Todos"
            ? projetos
            : projetos.filter(
                (projeto) => projeto.categoria === categoriaAtiva
            )

    // Calcula a quantidade de páginas
    const totalPaginas = Math.ceil(
        projetosFiltrados.length / projetosPorPagina
    )

    const paginaAtual = Math.min(Math.floor(primeiroProjeto / projetosPorPagina), Math.max(0, totalPaginas - 1))

    // Seleciona os projetos da página atual
    const projetosVisiveis = projetosFiltrados.slice(
        paginaAtual * projetosPorPagina,
        (paginaAtual + 1) * projetosPorPagina
    )

    function selecionarCategoria(categoria) {
        setCategoriaAtiva(categoria)
        setPrimeiroProjeto(0)
    }

    function paginaAnterior() {
        setPrimeiroProjeto(Math.max(paginaAtual - 1, 0) * projetosPorPagina)
    }

    function proximaPagina() {
        setPrimeiroProjeto(Math.min(paginaAtual + 1, totalPaginas - 1) * projetosPorPagina)
    }

    return (
        <section
            id="projetos"
            className="scroll-mt-24 border-y border-grid-line py-16 md:py-28"
        >
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-10">

                {/* Identificação da seção */}
                <h2 className="pt-2 text-sm font-bold tracking-widest text-accent">
                    03 — PROJETOS
                </h2>

                <div className="min-w-0">

                    {/* Cabeçalho */}
                    <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <h3 className="font-primary text-3xl font-black leading-tight text-text sm:text-5xl md:text-6xl">
                            O que já
                            <br />
                            <strong className="italic text-accent">
                                construí.
                            </strong>
                        </h3>

                        <p className="max-w-xs text-sm leading-relaxed text-text-muted">
                            Projetos acadêmicos, pessoais e profissionais que
                            desenvolvem minhas habilidades na prática.
                        </p>
                    </div>

                    {/* Filtros de categorias */}
                    <div className="mb-8 flex flex-wrap gap-2">
                        {categorias.map((categoria) => (
                            <button
                                key={categoria}
                                type="button"
                                aria-pressed={categoriaAtiva === categoria}
                                onClick={() => selecionarCategoria(categoria)}
                                className={`cursor-pointer rounded-md border min-h-11 px-3 py-2 sm:min-h-0 sm:px-4 text-xs font-semibold transition-all duration-200 ${
                                    categoriaAtiva === categoria
                                        ? "border-accent bg-accent text-black"
                                        : "border-grid-line text-text-muted hover:border-accent hover:text-accent"
                                }`}
                            >
                                {nomesCategorias[categoria] || categoria}
                            </button>
                        ))}
                    </div>

                    {/* Grade de projetos */}
                    <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {projetosVisiveis.map((projeto) => {

                            const estilo =
                                estilosCategoria[projeto.categoria] ||
                                estiloPadrao

                            return (
                                <article
                                    key={projeto.id}
                                    className={`
                                        group relative flex min-h-0 sm:min-h-[340px]
                                        flex-col overflow-hidden rounded-lg
                                        border p-5 sm:p-6
                                        transition-all duration-300
                                        hover:-translate-y-1
                                        hover:shadow-xl
                                        hover:shadow-black/20
                                        ${estilo.fundo}
                                        ${estilo.borda}
                                        ${estilo.hover}
                                    `}
                                >

                                    {/* Faixa superior */}
                                    <div
                                        className={`absolute left-0 top-0 h-[3px] w-full ${estilo.faixa}`}
                                    />

                                    {/* Categoria e status */}
                                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">

                                        <span
                                            className={`text-xs font-bold tracking-wider ${estilo.texto}`}
                                        >
                                            {projeto.categoria}
                                        </span>

                                        <span
                                            className={`rounded-sm px-2 py-1 text-[10px] font-semibold ${
                                                projeto.status === "Concluído"
                                                    ? "bg-success-soft text-success"
                                                    : "bg-accent-soft text-accent"
                                            }`}
                                        >
                                            {projeto.status}
                                        </span>

                                    </div>

                                    {/* Nome do projeto */}
                                    <h4 className="mb-3 text-lg font-bold leading-snug text-text">
                                        {projeto.nome}
                                    </h4>

                                    {/* Descrição */}
                                    <p className="mb-6 text-sm leading-relaxed text-text-muted">
                                        {projeto.descricao}
                                    </p>

                                    {/* Tecnologias utilizadas */}
                                    <ul className="mt-auto flex flex-wrap gap-1.5">
                                        {projeto.tecnologias.map((tecnologia) => (
                                            <li
                                                key={tecnologia}
                                                className="rounded border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-text-muted"
                                            >
                                                {tecnologia}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Link do GitHub */}
                                    <div className="mt-6 border-t border-white/10 pt-4">
                                        {projeto.githubUrl ? (
                                            <a
                                                href={projeto.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`inline-flex items-center gap-2 text-xs font-bold tracking-wide transition-opacity hover:opacity-70 ${estilo.texto}`}
                                            >
                                                <img
                                                    src={github}
                                                    alt=""
                                                    aria-hidden="true"
                                                    className="size-3.5"
                                                />

                                                VER NO GITHUB

                                                <span className="transition-transform duration-200 group-hover:translate-x-1">
                                                    →
                                                </span>
                                            </a>
                                        ) : (
                                            <button
                                                type="button"
                                                disabled
                                                aria-label={`Link do GitHub de ${projeto.nome} ainda não configurado`}
                                                className="inline-flex cursor-not-allowed items-center gap-2 text-xs font-bold tracking-wide text-text-subtle"
                                            >
                                                <img
                                                    src={github}
                                                    alt=""
                                                    aria-hidden="true"
                                                    className="size-3.5 grayscale opacity-60"
                                                />

                                                VER NO GITHUB →
                                            </button>
                                        )}
                                    </div>
                                </article>
                            )
                        })}
                    </div>

                    {/* Navegação do carrossel */}
                    {totalPaginas > 1 && (
                        <div className="mt-9 flex items-center justify-center gap-3 sm:gap-5">

                            {/* Seta anterior */}
                            <button
                                type="button"
                                onClick={paginaAnterior}
                                disabled={paginaAtual === 0}
                                aria-label="Projetos anteriores"
                                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-grid-line text-text-muted transition-all duration-200 hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="m15 18-6-6 6-6" />
                                </svg>
                            </button>

                            {/* Indicadores de página */}
                            <div className="flex flex-wrap items-center justify-center gap-1">
                                {Array.from(
                                    { length: totalPaginas },
                                    (_, indice) => (
                                        <button
                                            key={indice}
                                            type="button"
                                            onClick={() => setPrimeiroProjeto(indice * projetosPorPagina)}
                                            aria-label={`Ir para página ${indice + 1}`}
                                            aria-current={
                                                paginaAtual === indice
                                                    ? "page"
                                                    : undefined
                                            }
                                            className="flex h-6 min-w-6 cursor-pointer items-center justify-center"
                                        >
                                            <span
                                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                                    paginaAtual === indice
                                                        ? "w-6 bg-accent"
                                                        : "w-2 bg-text-subtle hover:bg-accent"
                                                }`}
                                            />
                                        </button>
                                    )
                                )}
                            </div>

                            {/* Próxima página */}
                            <button
                                type="button"
                                onClick={proximaPagina}
                                disabled={paginaAtual >= totalPaginas - 1}
                                aria-label="Próximos projetos"
                                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-grid-line text-text-muted transition-all duration-200 hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="m9 18 6-6-6-6" />
                                </svg>
                            </button>

                        </div>
                    )}

                    {/* Rodapé da seção */}
                    <div className="mt-10 flex flex-col gap-4 border-t border-grid-line pt-8 sm:flex-row sm:items-center sm:justify-between">

                        <p className="text-sm text-text-muted">
                            Mais projetos no GitHub
                        </p>

                        <a
                            href="https://github.com/ricardolima01"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold tracking-wider text-accent transition-opacity hover:opacity-70"
                        >
                            GITHUB.COM/RICARDOLIMA01 ↗
                        </a>

                    </div>
                </div>
            </div>
        </section>
    )
}