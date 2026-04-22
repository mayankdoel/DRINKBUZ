const tabs = ["Feed", "Sessions", "Leaderboard", "Safety"];

const feed = [
  {
    name: "Priya",
    handle: "@cocktailcomet",
    venue: "Neon Atlas Rooftop",
    drink: "Smoked Citrus Highball",
    stat: "+28 XP",
    mood: "Electric",
    time: "12m ago"
  },
  {
    name: "Rahul",
    handle: "@taptracker",
    venue: "Hop District",
    drink: "Belgian Tripel Flight",
    stat: "Beer Explorer",
    mood: "Competitive",
    time: "36m ago"
  },
  {
    name: "Ananya",
    handle: "@notesandnights",
    venue: "Juniper Table",
    drink: "Botanical Negroni",
    stat: "4.8 rating",
    mood: "Curious",
    time: "1h ago"
  }
];

const badges = [
  "First Sip",
  "Night Owl",
  "City Taster",
  "Budget Keeper"
];

const leaderboard = [
  { name: "Rahul", xp: "12,480", streak: "14 weeks" },
  { name: "Priya", xp: "11,920", streak: "9 weeks" },
  { name: "Arjun", xp: "10,105", streak: "6 weeks" }
];

const analytics = [
  { label: "Sessions this month", value: "18" },
  { label: "Spend tracked", value: "₹12,840" },
  { label: "New drinks tried", value: "27" },
  { label: "Avg. session length", value: "2h 10m" }
];

const safety = [
  "BAC estimator updates live as drinks are logged.",
  "Hydration and pace alerts appear after threshold drinks.",
  "Safe ride shortcut opens Ola or Uber late at night.",
  "Personal drink limits trigger warnings before overage."
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">DRINKBUZZ</p>
          <h1>The dark-theme social drinking app built for tracking, flexing, and safer nights out.</h1>
          <p className="hero-text">
            This prototype translates your PRD into a polished web/PWA foundation with feed-driven energy,
            gamified progress, analytics, and responsibility features designed right into the core flow.
          </p>
          <div className="hero-actions">
            <a href="#dashboard" className="primary-link">
              Explore the app
            </a>
            <a href="#safety" className="secondary-link">
              View safety systems
            </a>
          </div>
          <div className="hero-stats">
            <div>
              <span>500K</span>
              <p>12-month MAU target</p>
            </div>
            <div>
              <span>50+</span>
              <p>unlockable badges</p>
            </div>
            <div>
              <span>₹199</span>
              <p>monthly Pro plan</p>
            </div>
          </div>
        </div>

        <div className="phone-frame">
          <div className="phone-top">
            <span>9:41</span>
            <span>Live Session</span>
          </div>
          <div className="phone-card">
            <div className="phone-header">
              <div>
                <p className="panel-label">Tonight&apos;s Squad</p>
                <h2>Friday Frenzy</h2>
              </div>
              <span className="badge-pill">+120 XP</span>
            </div>
            <div className="session-grid">
              <article>
                <span>Drinks</span>
                <strong>06</strong>
              </article>
              <article>
                <span>Spend</span>
                <strong>₹3,240</strong>
              </article>
              <article>
                <span>Venue</span>
                <strong>Hop Haus</strong>
              </article>
              <article>
                <span>BAC</span>
                <strong>0.04%</strong>
              </article>
            </div>
            <div className="timeline-card">
              <p className="panel-label">Quick Log</p>
              <div className="quick-types">
                <span>Beer</span>
                <span>Cocktail</span>
                <span>Shot</span>
                <span>Custom</span>
              </div>
              <button type="button">Log another round</button>
            </div>
          </div>
        </div>
      </section>

      <section id="dashboard" className="dashboard">
        <div className="section-heading">
          <p className="eyebrow">Product Surface</p>
          <h2>Built around the MVP flows in your PRD</h2>
        </div>

        <div className="tab-row">
          {tabs.map((tab) => (
            <span key={tab} className={tab === "Feed" ? "tab active" : "tab"}>
              {tab}
            </span>
          ))}
        </div>

        <div className="content-grid">
          <article className="panel panel-feed">
            <div className="panel-header">
              <div>
                <p className="panel-label">Live Friend Feed</p>
                <h3>What your squad is drinking now</h3>
              </div>
              <span className="badge-pill subtle">Realtime</span>
            </div>
            <div className="feed-list">
              {feed.map((item) => (
                <div key={item.handle} className="feed-item">
                  <div className="avatar">{item.name[0]}</div>
                  <div className="feed-copy">
                    <div className="feed-topline">
                      <strong>{item.name}</strong>
                      <span>{item.time}</span>
                    </div>
                    <p>
                      {item.handle} checked in at {item.venue}
                    </p>
                    <h4>{item.drink}</h4>
                    <div className="feed-meta">
                      <span>{item.stat}</span>
                      <span>{item.mood}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="panel-label">Personal Dashboard</p>
                <h3>Insights, spend, and streaks</h3>
              </div>
            </div>
            <div className="metric-grid">
              {analytics.map((item) => (
                <div key={item.label} className="metric-card">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
            <div className="chart-card">
              <div className="bar bar-a" />
              <div className="bar bar-b" />
              <div className="bar bar-c" />
              <div className="bar bar-d" />
              <div className="bar bar-e" />
            </div>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="panel-label">Gamification</p>
                <h3>Badges and progression</h3>
              </div>
              <span className="badge-pill">Level 18</span>
            </div>
            <div className="badge-grid">
              {badges.map((badge) => (
                <div key={badge} className="badge-card">
                  <span className="badge-glow" />
                  <strong>{badge}</strong>
                </div>
              ))}
            </div>
            <div className="progress-card">
              <div>
                <span>Next unlock</span>
                <strong>Globe Trotter</strong>
              </div>
              <p>320 XP to go</p>
            </div>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="panel-label">Squad Rankings</p>
                <h3>Weekly leaderboard</h3>
              </div>
            </div>
            <div className="leaderboard-list">
              {leaderboard.map((item, index) => (
                <div key={item.name} className="leaderboard-item">
                  <span className="leader-rank">0{index + 1}</span>
                  <div>
                    <strong>{item.name}</strong>
                    <p>{item.streak}</p>
                  </div>
                  <strong>{item.xp} XP</strong>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section id="safety" className="safety-strip">
        <div className="section-heading">
          <p className="eyebrow">Required Safety</p>
          <h2>Responsibility is designed into the product, not added as an afterthought.</h2>
        </div>
        <div className="safety-grid">
          {safety.map((item) => (
            <article key={item} className="safety-card">
              <span className="safety-icon">+</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="roadmap">
        <div className="roadmap-card">
          <p className="eyebrow">Launch Arc</p>
          <h2>MVP-first build with room for Pro and Phase 2 expansion</h2>
          <div className="roadmap-points">
            <div>
              <strong>Phase 1</strong>
              <p>Drink logging, sessions, social feed, badges, leaderboard, safety stack</p>
            </div>
            <div>
              <strong>Phase 2</strong>
              <p>Venue discovery, bill splitting, group challenges, AI recommendations</p>
            </div>
            <div>
              <strong>Monetisation</strong>
              <p>DRINKBUZZ Pro themes, deeper analytics, unlimited history, premium challenges</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
