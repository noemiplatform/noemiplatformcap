"use client";

import { useState } from "react";

type IconName =
  | "grid"
  | "card"
  | "payments"
  | "transactions"
  | "analytics"
  | "settings"
  | "support"
  | "bell"
  | "search"
  | "chevron"
  | "send"
  | "request"
  | "pay"
  | "more"
  | "shopping"
  | "transfer"
  | "coffee"
  | "plus";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/></>,
    payments: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 9h10M7 13h6"/></>,
    transactions: <><path d="M7 7h13l-3-3M17 17H4l3 3M20 7l-3 3M4 17l3-3"/></>,
    analytics: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2H12V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L7.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 6 14H5.8v-2H6a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L7.2 9 9 7.2l.1.1A1.7 1.7 0 0 0 11 7.6a1.7 1.7 0 0 0 1-1.6v-.2h2V6a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v2H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
    support: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    send: <><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></>,
    request: <><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>,
    pay: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m8 12 3 3 5-6"/></>,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></>,
    shopping: <><path d="M6 7h15l-2 8H8L6 3H2"/><circle cx="9" cy="19" r="1"/><circle cx="18" cy="19" r="1"/></>,
    transfer: <><path d="M3 7h17l-4-4M21 17H4l4 4"/></>,
    coffee: <><path d="M4 8h12v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M16 10h2a3 3 0 0 1 0 6h-2M7 3v2M11 3v2"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const transactions = [
  { name: "Whole Foods Market", detail: "Groceries · Today", amount: "-$84.32", icon: "shopping" as IconName, tone: "green" },
  { name: "Salary deposit", detail: "Income · Jan 31", amount: "+$4,850.00", icon: "transfer" as IconName, tone: "blue" },
  { name: "Blue Bottle Coffee", detail: "Dining · Jan 30", amount: "-$12.40", icon: "coffee" as IconName, tone: "orange" },
];

export default function Home() {
  const [hidden, setHidden] = useState(false);

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand" aria-label="Noemi">
          <div className="brand-mark"><span>N</span></div>
          <span>Noemi</span>
        </div>

        <nav className="nav" aria-label="Main navigation">
          <a className="nav-item active" href="#"><Icon name="grid" /><span>Overview</span></a>
          <a className="nav-item" href="#"><Icon name="card" /><span>Accounts</span></a>
          <a className="nav-item" href="#"><Icon name="payments" /><span>Payments</span></a>
          <a className="nav-item" href="#"><Icon name="transactions" /><span>Transactions</span></a>
          <a className="nav-item" href="#"><Icon name="analytics" /><span>Analytics</span></a>
        </nav>

        <div className="nav-bottom">
          <a className="nav-item" href="#"><Icon name="settings" /><span>Settings</span></a>
          <a className="nav-item" href="#"><Icon name="support" /><span>Help & support</span></a>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Thursday, January 31</p>
            <h1>Good morning, Maya</h1>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Search"><Icon name="search" /></button>
            <button className="icon-button notification" aria-label="Notifications"><Icon name="bell" /><span /></button>
            <button className="profile" aria-label="Open profile">
              <div className="avatar">MK</div>
              <div className="profile-copy"><strong>Maya Kim</strong><span>Personal</span></div>
              <Icon name="chevron" size={16} />
            </button>
          </div>
        </header>

        <div className="content">
          <section className="main-column">
            <div className="section-heading">
              <h2>Your accounts</h2>
              <button className="text-button" onClick={() => setHidden((value) => !value)}>
                {hidden ? "Show balances" : "Hide balances"}
              </button>
            </div>

            <div className="account-grid">
              <article className="balance-card">
                <div className="card-top">
                  <div><p>Everyday Checking</p><span>•• 4821</span></div>
                  <button className="card-menu" aria-label="Account options"><Icon name="more" /></button>
                </div>
                <div className="balance">{hidden ? "••••••" : "$12,842.30"}</div>
                <p className="available">{hidden ? "••••••" : "$12,842.30"} available</p>
              </article>

              <article className="balance-card savings">
                <div className="card-top">
                  <div><p>High Yield Savings</p><span>•• 9136</span></div>
                  <button className="card-menu" aria-label="Account options"><Icon name="more" /></button>
                </div>
                <div className="balance">{hidden ? "••••••" : "$28,514.68"}</div>
                <p className="available">4.25% APY</p>
              </article>
            </div>

            <section className="quick-actions" aria-label="Quick actions">
              <button><span><Icon name="send" /></span>Send money</button>
              <button><span><Icon name="request" /></span>Request</button>
              <button><span><Icon name="pay" /></span>Pay a bill</button>
              <button><span><Icon name="plus" /></span>More</button>
            </section>

            <section className="activity">
              <div className="section-heading">
                <h2>Recent activity</h2>
                <button className="text-button">View all <Icon name="chevron" size={15} /></button>
              </div>
              <div className="transaction-list">
                {transactions.map((item) => (
                  <button className="transaction" key={item.name}>
                    <span className={`transaction-icon ${item.tone}`}><Icon name={item.icon} size={19} /></span>
                    <span className="transaction-copy"><strong>{item.name}</strong><small>{item.detail}</small></span>
                    <strong className={item.amount.startsWith("+") ? "positive" : ""}>{hidden ? "••••" : item.amount}</strong>
                  </button>
                ))}
              </div>
            </section>
          </section>

          <aside className="right-column">
            <section className="card-panel">
              <div className="section-heading"><h2>My cards</h2><button className="text-button">Manage</button></div>
              <article className="debit-card">
                <div className="debit-card-top">
                  <div className="mini-brand">N</div>
                  <span>DEBIT</span>
                </div>
                <div className="chip" />
                <div className="card-number">•••• &nbsp;•••• &nbsp;•••• &nbsp;4821</div>
                <div className="debit-card-bottom"><span>MAYA KIM</span><strong>VISA</strong></div>
              </article>
              <div className="card-status">
                <span><i /> Card active</span>
                <button>View PIN</button>
              </div>
            </section>

            <section className="spending-panel">
              <div className="section-heading"><h2>January spending</h2><button className="text-button">Details</button></div>
              <div className="spending-total"><strong>{hidden ? "••••" : "$2,148.20"}</strong><span>of $3,500 budget</span></div>
              <div className="progress"><span /></div>
              <div className="spending-labels"><span>61% used</span><span>{hidden ? "••••" : "$1,351.80"} left</span></div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}
