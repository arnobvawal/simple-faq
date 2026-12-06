import './App.css'
import { Link, Route, Routes } from 'react-router'

function FaqPage() {
  return (
    <main className="faq-page">
      <header className="faq-header">
        <h1>Frequently Asked Questions</h1>
        <p>Browse through the most frequently asked questions</p>
      </header>

      <section className="faq-content" aria-label="Frequently asked questions">
        <article className="faq-item">
          <h2>How can I track my order?</h2>
          <p>You can track your order using the following steps:</p>
          <ol>
            <li>
              Go to the Order <a href="#tracking">Tracking page</a>.
            </li>
            <li>Enter your order number and email address.</li>
            <li>Click on the Track Order button to view the current status of your shipment.</li>
          </ol>
          <p>
            If you encounter any issues, please visit our <a href="#help">Help Center</a>.
          </p>
        </article>

        <article className="faq-item">
          <h2>What is your return policy?</h2>
          <p>We offer a 30-day return policy on most items. Here are some key points:</p>
          <ul>
            <li>
              <strong>Items must be in original condition:</strong> Unworn, unused, and unwashed.
            </li>
            <li>
              <strong>Include original packaging and tags:</strong> All items should be returned with
              their original packaging and tags.
            </li>
            <li>
              <strong>Proof of purchase:</strong> A receipt or proof of purchase is required.
            </li>
          </ul>
          <p>
            For more detailed information, read our full <a href="#returns">Return Policy</a>.
          </p>
        </article>
      </section>
    </main>
  )
}

function NotFoundPage() {
  return (
    <main className="faq-page not-found-page">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Back to frequently asked questions</Link>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<FaqPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
