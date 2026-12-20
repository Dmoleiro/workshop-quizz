import './App.css'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

const steps = [
  {
    n: '01',
    title: 'Acolher',
    text: 'Conhecer o espaço, o site da clínica e o que vamos construir hoje.',
  },
  {
    n: '02',
    title: 'Conversar com a IA',
    text: 'Pedir, ajustar e ver o site a nascer — em linguagem de todos os dias.',
  },
  {
    n: '03',
    title: 'Mãos na massa',
    text: 'Criar páginas, escolher cores e deixar a nossa versão no ecrã.',
  },
]

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Daniela Santos Psicologia">
            <img src={asset('logo-icon.png')} alt="" className="logo-icon" width={44} height={40} />
            <span className="brand-name">Daniela Santos Psicologia</span>
          </a>
          <span className="header-tag">Workshop</span>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero" aria-label="Boas-vindas">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Bem-vindos à clínica</p>
              <h1 className="title">
                Vamos criar um site
                <span className="title-break"> com inteligência artificial</span>
              </h1>
              <p className="lead">
                Um workshop prático na Clínica Daniela Santos — para perceber como a
                IA nos ajuda a imaginar, escrever e construir um site, mesmo sem
                saber programar.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#programa">
                  Começar
                </a>
                <a className="btn btn-outline" href="https://danielasantos.work" target="_blank" rel="noreferrer">
                  Ver o site da clínica
                </a>
              </div>
              <p className="meta">
                <span>Clínica Daniela Santos</span>
                <span className="dot" aria-hidden="true" />
                <span>Azambuja</span>
              </p>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="blob blob-heart" />
              <div className="blob blob-leaf" />
              <div className="preview">
                <div className="preview-bar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="preview-body">
                  <img src={asset('logo-icon.png')} alt="" width={72} height={65} />
                  <p className="preview-script">Psicóloga Educacional</p>
                  <p className="preview-title">Daniela Santos</p>
                  <p className="preview-line" />
                  <p className="preview-line short" />
                  <div className="preview-pills">
                    <span>Site</span>
                    <span>IA</span>
                    <span>Clínica</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="programa" className="programa" aria-labelledby="programa-heading">
          <header className="section-header">
            <p className="eyebrow">O workshop</p>
            <h2 id="programa-heading">Como vamos trabalhar</h2>
            <p className="section-lead">
              Três momentos, sem pressa — para experimentar, perguntar e ver o
              resultado a acontecer à nossa frente.
            </p>
          </header>

          <ol className="cards">
            {steps.map((step) => (
              <li key={step.n} className="card">
                <span className="card-n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="footer">
        <img src={asset('logo-icon.png')} alt="" width={36} height={32} />
        <p>Daniela Santos Psicologia · Azambuja</p>
      </footer>
    </div>
  )
}

export default App
