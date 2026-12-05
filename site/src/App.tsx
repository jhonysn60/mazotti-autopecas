import { useState, type FormEvent } from "react"
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  CircleDot,
  Clipboard,
  Disc3,
  Menu,
  Settings2,
  X,
} from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type RequestDetails = {
  make: string
  model: string
  year: string
  part: string
}

const categories = [
  {
    number: "01",
    name: "Motor",
    detail: "Filtros, correias e componentes",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=85",
    alt: "Detalhes de um motor automotivo em uma oficina",
    icon: Settings2,
    className: "category-engine",
  },
  {
    number: "02",
    name: "Freios",
    detail: "Discos, pastilhas e componentes",
    image:
      "https://images.unsplash.com/photo-1656232976683-7b688560e427?auto=format&fit=crop&w=1000&q=85",
    alt: "Disco de freio automotivo",
    icon: Disc3,
    className: "category-brakes",
  },
  {
    number: "03",
    name: "Rodas e pneus",
    detail: "Rodas, pneus e componentes",
    image:
      "https://images.unsplash.com/photo-1640621240952-b1131b0cb14d?auto=format&fit=crop&w=1000&q=85",
    alt: "Roda e pneu de automóvel",
    icon: CircleDot,
    className: "category-wheels",
  },
]

const emptyRequest: RequestDetails = { make: "", model: "", year: "", part: "" }

function App() {
  const [request, setRequest] = useState(emptyRequest)
  const [prepared, setPrepared] = useState("")
  const [copied, setCopied] = useState(false)
  const [formError, setFormError] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)

  function update(field: keyof RequestDetails, value: string) {
    setRequest((current) => ({ ...current, [field]: value }))
    setPrepared("")
    setFormError("")
  }

  async function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (Object.values(request).some((value) => !value.trim())) {
      setFormError("Preencha os quatro campos para preparar a consulta.")
      setPrepared("")
      return
    }
    setFormError("")
    const summary = [
      "Olá! Gostaria de consultar aplicação e disponibilidade de uma peça.",
      `Veículo: ${request.make} ${request.model}`,
      `Ano / versão: ${request.year}`,
      `Peça: ${request.part}`,
    ].join("\n")
    setPrepared(summary)
    setCopied(false)
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
    } catch {
      // The prepared request remains visible and can be selected and copied manually.
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#inicio" aria-label="Mazzoti, início">
            MAZZOTI<span className="wordmark-dot">.</span>
          </a>
          <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Navegação principal">
            <a href="#consulta" onClick={() => setMenuOpen(false)}>Consulta por veículo</a>
            <a href="#categorias" onClick={() => setMenuOpen(false)}>Peças</a>
            <a href="#passos" onClick={() => setMenuOpen(false)}>Como funciona</a>
          </nav>
          <a className="header-action" href="#consulta">
            Encontrar uma peça <ArrowDownRight aria-hidden="true" size={16} />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="inicio">
        <section className="opening" aria-labelledby="page-title">
          <div className="opening-heading">
            <div className="heading-copy">
              <h1 id="page-title">Primeiro, o carro.<br /><span>Depois, a peça.</span></h1>
            </div>
            <div className="heading-aside">
              <p>Identifique o veículo e conte o que procura. A consulta começa pelos dados certos.</p>
              <a href="#consulta" className="text-link">Começar consulta <ArrowDownRight size={17} aria-hidden="true" /></a>
            </div>
          </div>

          <div className="application-line" aria-hidden="true">
            <span className="line-node">VEÍCULO</span><span className="line-rule" /><span className="line-node line-node-last">PEÇA</span>
          </div>

          <Card className="request-card" id="consulta">
            <div className="request-intro">
              <CardTitle>Qual é o veículo?</CardTitle>
              <CardDescription>Preencha os dados e indique a peça que precisa.</CardDescription>
            </div>
            <form className="request-form" onSubmit={prepareRequest} noValidate>
              <div className="field field-make">
                <Label htmlFor="vehicle-make">Marca</Label>
                <Input id="vehicle-make" name="make" placeholder="Ex.: Volkswagen" autoComplete="off" required aria-invalid={!!formError} aria-describedby={formError ? "request-error" : undefined} value={request.make} onChange={(event) => update("make", event.target.value)} />
              </div>
              <div className="field field-model">
                <Label htmlFor="vehicle-model">Modelo</Label>
                <Input id="vehicle-model" name="model" placeholder="Ex.: Gol" autoComplete="off" required aria-invalid={!!formError} aria-describedby={formError ? "request-error" : undefined} value={request.model} onChange={(event) => update("model", event.target.value)} />
              </div>
              <div className="field field-year">
                <Label htmlFor="vehicle-year">Ano / versão</Label>
                <Input id="vehicle-year" name="year" placeholder="Ex.: 2020 1.6" autoComplete="off" required aria-invalid={!!formError} aria-describedby={formError ? "request-error" : undefined} value={request.year} onChange={(event) => update("year", event.target.value)} />
              </div>
              <div className="field field-part">
                <Label htmlFor="vehicle-part">Peça que procura</Label>
                <Input id="vehicle-part" name="part" placeholder="Ex.: kit de embreagem" autoComplete="off" required aria-invalid={!!formError} aria-describedby={formError ? "request-error" : undefined} value={request.part} onChange={(event) => update("part", event.target.value)} />
              </div>
              <Button type="submit" size="lg" className="request-submit">
                Preparar consulta <ArrowRight aria-hidden="true" size={18} />
              </Button>
            </form>
            {formError && <p className="form-error" id="request-error" role="alert">{formError}</p>}
            <p className="request-footnote">A aplicação e a disponibilidade precisam ser confirmadas pela loja.</p>
            {prepared && (
              <div className="prepared-request" role="status" aria-live="polite">
                <div>
                  <strong>{copied ? "Consulta copiada." : "Consulta preparada."}</strong>
                  <span>Agora é só encaminhar o resumo à Mazzoti.</span>
                </div>
                <Button type="button" variant="outline" size="sm" onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(prepared)
                    setCopied(true)
                  } catch {
                    setCopied(false)
                  }
                }}>
                  {copied ? <Check aria-hidden="true" /> : <Clipboard aria-hidden="true" />}
                  {copied ? "Copiado" : "Copiar consulta"}
                </Button>
                {!copied && <Textarea aria-label="Resumo da consulta para copiar" readOnly value={prepared} onFocus={(event) => event.currentTarget.select()} />}
              </div>
            )}
          </Card>

          <div className="vehicle-image-wrap">
            <img
              className="vehicle-image"
              src="https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=2000&q=88"
              alt="Automóvel vermelho visto de frente em uma estrada arborizada"
              fetchPriority="high"
            />
            <span className="image-label">MAZZOTI / AUTOPEÇAS</span>
          </div>
        </section>

        <section className="parts-section" id="categorias" aria-labelledby="parts-title">
          <div className="section-heading">
            <div>
              <h2 id="parts-title">O que seu carro<br />está pedindo?</h2>
            </div>
            <p>Comece por uma dessas áreas ou descreva a peça com suas próprias palavras na consulta.</p>
          </div>
          <div className="category-grid">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <a className={`category-card ${category.className}`} href="#consulta" key={category.number}>
                  <div className="category-image-wrap">
                    <img src={category.image} alt={category.alt} loading="lazy" />
                    <span className="category-icon"><Icon size={20} aria-hidden="true" /></span>
                  </div>
                  <div className="category-copy">
                    <div><h3>{category.name}</h3><p>{category.detail}</p></div>
                    <ArrowDownRight aria-hidden="true" size={20} />
                  </div>
                </a>
              )
            })}
          </div>
        </section>

        <section className="steps-section" id="passos" aria-labelledby="steps-title">
          <div className="steps-title-block">
            <h2 id="steps-title">Uma consulta<br />começa nos detalhes.</h2>
            <p>Marca, modelo, ano e nome da peça ajudam a equipe a conferir a aplicação.</p>
          </div>
          <div className="steps-list">
            <div className="step-row"><span>01</span><div><h3>Identifique o veículo</h3><p>Use marca, modelo, ano e versão sempre que souber.</p></div></div>
            <div className="step-row"><span>02</span><div><h3>Descreva a peça</h3><p>Inclua o nome, lado ou posição para dar mais contexto.</p></div></div>
            <div className="step-row"><span>03</span><div><h3>Encaminhe o resumo</h3><p>Copie os dados preparados e envie à loja pelo seu canal de atendimento.</p></div></div>
          </div>
        </section>

        <section className="closing-strip" aria-label="Iniciar consulta">
          <div><p>Seu próximo passo começa com os dados do carro.</p></div>
          <a href="#consulta" className={buttonVariants({ size: "lg", className: "closing-button" })}>Preparar consulta <ArrowRight size={18} aria-hidden="true" /></a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#inicio">MAZZOTI<span className="wordmark-dot">.</span></a>
        <p>Autopeças para o trabalho de todo dia.</p>
        <span>Imagens: Unsplash</span>
        <a href="#inicio" className="back-to-top">Voltar ao início <ArrowDownRight size={15} aria-hidden="true" /></a>
      </footer>
    </>
  )
}

export default App
