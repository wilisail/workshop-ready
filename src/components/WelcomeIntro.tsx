const companionImage = new URL('../assets/field-review-companion.jpg', import.meta.url).href;

export default function WelcomeIntro({ onReview }: { onReview: () => void }) {
  return <section className="panel welcome-panel" aria-labelledby="welcome-title">
    <div className="welcome-art">
      <img src={companionImage} width="1098" height="960" decoding="async" alt="A robotic tiger and a curious tiger cub look at a tiny insect."/>
    </div>
    <div className="welcome-copy">
      <span className="eyebrow">A public-health learning prototype</span>
      <h2 id="welcome-title">An extra pair of eyes for field review</h2>
      <p>Wolbachia Field Review brings photo tests and release-container observations into one reviewable workspace. Keep original estimates alongside human notes and corrections.</p>
      <p>Use cloud-first counting, with local fallback after preparing your browser for offline use. Original photos and review records stay in this browser.</p>
      <p>Today we test counting with proxies and explore container-QA machine learning using synthetic data. Scientific and field-user feedback will guide future validation.</p>
      <div className="button-row">
        <button type="button" className="button primary" onClick={onReview}>Try image review</button>
        <a className="button secondary" href="#guide">Read the walkthrough</a>
      </div>
    </div>
  </section>;
}
