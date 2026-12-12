"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownUp, ArrowRight, Bell, ChevronDown, CircleHelp, Flame,
  Gamepad2, Grid2X2, History, Home, Search, ShieldCheck, Sparkles,
  Swords, UserRound, Wallet, Zap
} from "lucide-react";

type Skin = {
  id: number; name: string; weapon: string; rarity: string;
  price: number; image: string; color: string;
};

const skins: Skin[] = [
  { id: 1, name: "Dragon Lore", weapon: "AWP", rarity: "Covert", price: 1280, image: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=800&q=85", color: "gold" },
  { id: 2, name: "Fade", weapon: "Glock-18", rarity: "Covert", price: 420, image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800&q=85", color: "pink" },
  { id: 3, name: "Printstream", weapon: "M4A1-S", rarity: "Covert", price: 185, image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=85", color: "silver" },
  { id: 4, name: "Doppler", weapon: "Karambit", rarity: "Covert", price: 960, image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=800&q=85", color: "purple" },
  { id: 5, name: "Asiimov", weapon: "AWP", rarity: "Classified", price: 95, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=85", color: "orange" },
  { id: 6, name: "Vulcan", weapon: "AK-47", rarity: "Covert", price: 310, image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&q=85", color: "blue" }
];

const money = (value: number) => `${value.toLocaleString("ru-RU")} MC`;

export default function HomePage() {
  const [active, setActive] = useState("Upgrade");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(2);
  const [target, setTarget] = useState(4);
  const [notice, setNotice] = useState("");
  const [filter, setFilter] = useState("Все предметы");

  const filtered = useMemo(() => skins.filter((skin) => {
    const matches = `${skin.name} ${skin.weapon}`.toLowerCase().includes(query.toLowerCase());
    const category = filter === "Все предметы" || skin.rarity === filter;
    return matches && category;
  }), [query, filter]);

  const source = skins.find((skin) => skin.id === selected)!;
  const destination = skins.find((skin) => skin.id === target)!;

  const nav = [
    { label: "Главная", icon: Home },
    { label: "Upgrade", icon: ArrowDownUp },
    { label: "Каталог", icon: Grid2X2 },
    { label: "История", icon: History }
  ];

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark">M</span><span>monc<span className="accent">up</span></span></a>
        <div className="side-label">ПЛАТФОРМА</div>
        <nav className="nav-list">
          {nav.map(({ label, icon: Icon }) => (
            <button key={label} onClick={() => setActive(label)} className={`nav-item ${active === label ? "active" : ""}`}>
              <Icon size={18}/><span>{label}</span>{label === "Upgrade" && <span className="nav-dot"/>}
            </button>
          ))}
        </nav>
        <div className="side-label second">АККАУНТ</div>
        <button className="nav-item"><UserRound size={18}/><span>Профиль</span></button>
        <button className="nav-item"><Wallet size={18}/><span>Мои очки</span></button>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Нужна помощь?</b><p>Ответы на вопросы о MoncUp</p><button>Центр поддержки <ArrowRight size={14}/></button></div>
          <div className="user-mini"><div className="avatar">G</div><div><b>Guest user</b><span>Демо-профиль</span></div><ChevronDown size={16}/></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumbs">MoncUp <span>/</span> {active}</div>
          <div className="top-actions"><div className="points"><span className="coin">M</span><b>2 500</b><span>MC</span></div><button className="icon-btn"><Bell size={18}/></button><div className="top-avatar">G</div><button className="login-btn">Войти <ArrowRight size={15}/></button></div>
        </header>

        <div className="content">
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="pulse"/> CS2 SKIN PLATFORM</div>
              <h1>Твой следующий<br/><span>уровень.</span></h1>
              <p>Открывай новые возможности для своей коллекции. Исследуй предметы CS2 и тестируй механику апгрейда.</p>
              <div className="hero-buttons"><button className="primary-btn" onClick={() => setActive("Upgrade")}>Начать апгрейд <ArrowRight size={17}/></button><button className="secondary-btn" onClick={() => setActive("Каталог")}>Открыть каталог</button></div>
              <div className="hero-stats"><div><b>1 240+</b><span>предметов в каталоге</span></div><i/><div><b>24/7</b><span>доступ к платформе</span></div></div>
            </div>
            <div className="hero-art">
              <div className="art-glow"/><div className="art-tag"><Sparkles size={14}/> FEATURED SKIN</div>
              <img src={skins[0].image} alt="Featured CS2 skin" />
              <div className="art-caption"><span>AWP</span><b>Dragon Lore</b><small>Covert · Sniper Rifle</small></div>
              <div className="float-chip"><Flame size={15}/> HOT ITEM</div>
            </div>
          </section>

          <section className="section-head">
            <div><div className="eyebrow">TRY YOUR LUCK</div><h2>Upgrade simulator</h2><p>Выбери предмет и посмотри, как устроена механика апгрейда.</p></div>
            <span className="demo-label"><span/> ДЕМО-РЕЖИМ</span>
          </section>

          <section className="upgrade-panel">
            <div className="upgrade-topline"><span><Zap size={15}/> UPGRADE WORKSPACE</span><span className="muted">Виртуальные предметы · Без реальных транзакций</span></div>
            <div className="upgrade-grid">
              <div className="select-card">
                <div className="card-overline">01 / ТВОЙ ПРЕДМЕТ</div>
                <div className="skin-visual"><img src={source.image} alt={source.name}/></div>
                <b>{source.name}</b><span className="skin-sub">{source.weapon} · {source.rarity}</span>
                <div className="item-price">{money(source.price)}</div>
                <select value={selected} onChange={(e) => setSelected(Number(e.target.value))}>{skins.map(s => <option key={s.id} value={s.id}>{s.weapon} | {s.name}</option>)}</select>
              </div>
              <div className="chance-column"><div className="chance-ring"><div><b>35<span>%</span></b><small>ШАНС УСПЕХА</small></div></div><div className="arrow-line"><span/><ArrowRight size={20}/></div><span className="chance-note">Вероятность показана<br/>для демонстрации</span></div>
              <div className="select-card target-card">
                <div className="card-overline">02 / ЖЕЛАЕМЫЙ ПРЕДМЕТ</div>
                <div className="skin-visual"><img src={destination.image} alt={destination.name}/></div>
                <b>{destination.name}</b><span className="skin-sub">{destination.weapon} · {destination.rarity}</span>
                <div className="item-price">{money(destination.price)}</div>
                <select value={target} onChange={(e) => setTarget(Number(e.target.value))}>{skins.map(s => <option key={s.id} value={s.id}>{s.weapon} | {s.name}</option>)}</select>
              </div>
            </div>
            <div className="upgrade-footer"><div><span className="tiny-label">ТВОЙ БАЛАНС</span><b>2 500 MC</b></div><button className="primary-btn" onClick={() => setNotice("Это визуальный прототип. Серверный расчёт вероятности и операции с инвентарём ещё не подключены.")}>Попробовать апгрейд <ArrowRight size={17}/></button><span className="secure"><ShieldCheck size={15}/> Серверная логика будет подключена позже</span></div>
            {notice && <div className="notice">{notice}<button onClick={() => setNotice("")}>×</button></div>}
          </section>

          <section className="catalog-section">
            <div className="section-head catalog-heading"><div><div className="eyebrow">EXPLORE ITEMS</div><h2>Популярные предметы</h2></div><button className="text-link" onClick={() => setActive("Каталог")}>Весь каталог <ArrowRight size={16}/></button></div>
            <div className="catalog-tools"><div className="searchbox"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск предметов..."/></div><select value={filter} onChange={(e) => setFilter(e.target.value)}><option>Все предметы</option><option>Covert</option><option>Classified</option></select></div>
            <div className="skin-grid">{filtered.map(s => <button key={s.id} className="skin-tile" onClick={() => {setTarget(s.id);setNotice(`${s.weapon} | ${s.name} выбран как целевой предмет.`);}}><div className={`tile-image ${s.color}`}><img src={s.image} alt={s.name}/><span>{s.rarity}</span></div><div className="tile-info"><div><b>{s.name}</b><small>{s.weapon}</small></div><strong>{money(s.price)}</strong></div></button>)}</div>
          </section>

          <footer><span>© 2026 MONCUP</span><span>DEMO BUILD 0.1.0</span><span>Виртуальная симуляция · Предметы не имеют денежной стоимости</span></footer>
        </div>
      </section>
    </main>
  );
}
