
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import './LeadCapture.css'

function LeadCapture() {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [monthlySpend, setMonthlySpend] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')

    if (!email.trim()) {
      setMessage('Please enter your email address.')
      return
    }

    setLoading(true)

    const lead = {
      email: email.trim(),
      company: company.trim() || null,
      role: role.trim() || null,
      monthly_spend_band: monthlySpend || null,
    }

    try {
      const { error: insertError } = await supabase
        .from('leads')
        .insert(lead)

      if (insertError) throw insertError

      const { error: notificationError } =
        await supabase.functions.invoke('dynamic-endpoint', {
          body: lead,
        })

      if (notificationError) {
        console.error('Email notification failed:', notificationError)
        setMessage(
          'Your details were saved, but the email notification could not be sent.'
        )
      } else {
        setMessage(
          'Thank you! Your details have been submitted successfully.'
        )
      }

      setEmail('')
      setCompany('')
      setRole('')
      setMonthlySpend('')
    } catch (error) {
      console.error('Lead submission failed:', error)
      setMessage('Unable to submit right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="lead-section" id="contact">
      <div className="lead-container">
        <span className="section-eyebrow">STAY CONNECTED</span>

        <h2>Get more value from your AI budget.</h2>

        <p>
          Share your details if you would like to hear more about
          practical AI cost optimization.
        </p>

        <form className="lead-form" onSubmit={handleSubmit}>
          <div className="lead-field">
            <label htmlFor="lead-email">Email address *</label>
            <input
              id="lead-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              maxLength={254}
              required
            />
          </div>

          <div className="lead-field">
            <label htmlFor="lead-company">Company (optional)</label>
            <input
              id="lead-company"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              placeholder="Your company"
              maxLength={150}
            />
          </div>

          <div className="lead-field">
            <label htmlFor="lead-role">Your role (optional)</label>
            <input
              id="lead-role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              placeholder="e.g. Developer, Founder"
              maxLength={100}
            />
          </div>

          <div className="lead-field">
            <label htmlFor="lead-spend">Monthly AI spend (optional)</label>
            <select
              id="lead-spend"
              value={monthlySpend}
              onChange={(event) => setMonthlySpend(event.target.value)}
            >
              <option value="">Select a spend range</option>
              <option value="Under $50">Under $50</option>
              <option value="$50-$500">$50-$500</option>
              <option value="$500-$1,000">$500-$1,000</option>
              <option value="$1,000-$5,000">$1,000-$5,000</option>
              <option value="Above $5,000">Above $5,000</option>
            </select>
          </div>

          <button
            className="lead-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit details'}
          </button>

          {message && (
            <p className="lead-message" role="status" aria-live="polite">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default LeadCapture
