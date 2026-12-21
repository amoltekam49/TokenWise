
import './App.css'
import WorkloadForm from './components/WorkloadForm'
import LeadCapture from './components/LeadCapture'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <a href="/" className="brand">
          <span className="brand-icon">T</span>
          <span>TokenWise</span>
        </a>

        <div className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#why-tokenwise">Why TokenWise</a>
        </div>

        <a href="#analyze" className="nav-button">
          Analyze costs <span>&#8599;</span>
        </a>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span>
              A smarter way to manage AI costs
            </div>

            <h1>
              Your AI shouldn't cost
              <span> more than it needs to.</span>
            </h1>

            <p className="hero-description">
              Find out where your LLM budget is going.
              Compare models, discover cheaper alternatives,
              and see how much you could save.
            </p>

            <div className="hero-actions">
              <a href="#analyze" className="primary-button">
                Analyze my AI costs <span>&#8594;</span>
              </a>

              <a href="#how-it-works" className="secondary-button">
                See how it works
              </a>
            </div>

            <div className="trust-note">
              <span>&#10003;</span> Free to use
              <span>&#10003;</span> No login required
              <span>&#10003;</span> No API key needed
            </div>
          </div>

          <div className="preview-card">
            <div className="preview-header">
              <div>
                <span className="preview-label">
                  COST ANALYSIS PREVIEW
                </span>
                <h3>Your monthly AI spend</h3>
              </div>

              <span className="preview-menu">&#8226;&#8226;&#8226;</span>
            </div>

            <div className="spend-row">
              <div>
                <span className="muted-label">
                  Current estimated spend
                </span>
                <h2>$2,400.00</h2>
              </div>

              <span className="spend-period">/ month</span>
            </div>

            <div className="savings-panel">
              <span className="muted-label">
                Potential monthly savings
              </span>

              <div className="savings-value">$1,040</div>

              <span className="savings-caption">
                Illustrative example &#183; 43.3% reduction
              </span>
            </div>

            <div className="preview-footer">
              <div>
                <span className="muted-label">Current spend</span>
                <strong>$2,400</strong>
              </div>

              <div>
                <span className="muted-label">Optimized spend</span>
                <strong>$1,360</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <span className="section-eyebrow">HOW IT WORKS</span>

          <h2>Make your AI budget work harder.</h2>

          <p>
            Understand your usage, compare your options,
            and make informed decisions about your AI costs.
          </p>
        </section>

        <section className="features" id="why-tokenwise">
          <article className="feature-card">
            <span className="feature-number">01</span>
            <h3>Understand your usage</h3>
            <p>
              Describe your workload and estimate your current API spending.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-number">02</span>
            <h3>Find better options</h3>
            <p>
              Compare model prices and discover practical cost-saving opportunities.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-number">03</span>
            <h3>See your savings</h3>
            <p>
              Get a clear breakdown of your potential monthly and annual savings.
            </p>
          </article>
        </section>

        <WorkloadForm />

        <LeadCapture />

        <section className="bottom-cta">
          <h2>Ready to understand your AI costs?</h2>
          <p>Start with your current workload. No account required.</p>

          <a href="#analyze" className="primary-button">
            Start your analysis &#8594;
          </a>
        </section>
      </main>

      <footer>
        <a href="/" className="brand">
          <span className="brand-icon">T</span>
          <span>TokenWise</span>
        </a>

        <span>Independent LLM cost analysis.</span>
      </footer>
    </div>
  )
}

export default App
