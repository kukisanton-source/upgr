"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDownUp, ArrowRight, Bell, ChevronDown, CircleHelp, Flame, Grid2X2, History, Home, Search, ShieldCheck, Sparkles, UserRound, Wallet, Zap, X } from "lucide-react";

type Skin = { id: number; name: string; weapon: string; rarity: string; price: number; tone: string };
const skins: Skin[] = [
  { id: 1, name: "Dragon Lore", weapon: "AWP", rarity: "Тайное", price: 1280, tone: "gold" },
  { id: 2, name: "Fade", weapon: "Glock-18", rarity: "Тайное", price: 420, tone: "pink" },
  { id: 3, name: "Printstream", weapon: "M4A1-S", rarity: "Тайное", price: 185, tone: "silver" },
  { id: 4, name: "Doppler", weapon: "Karambit", rarity: "Тайное", price: 960, tone: "purple" },
  { id: 5, name: "Asiimov", weapon: "AWP", rarity: "Засекреченное", price: 95, tone: "orange" },
  { id: 6, name: "Vulcan", weapon: "AK-47", rarity: "Тайное", price: 310, tone: "blue" },
  { id: 7, name: "Redline", weapon: "AK-47", rarity: "Засекреченное", price: 68, tone: "red" },
  { id: 8, name: "Neo-Noir", weapon: "AWP", rarity: "Тайное", price: 112, tone: "violet" },
  { id: 9, name: "Mecha Industries", weapon: "M4A1-S", rarity: "Засекреченное", price: 54, tone: "white" },
  { id: 10, name: "Nightwish", weapon: "AK-47", rarity: "Тайное", price: 145, tone: "teal" },
  { id: 11, name: "Hyper Beast", weapon: "AWP", rarity: "Тайное", price: 225, tone: "beast" },
  { id: 12, name: "Tiger Tooth", weapon: "Karambit", rarity: "Тайное", price: 740, tone: "tiger" }
];
const money = (n: number) => `${n.toLocaleString("ru-RU")} MC`;

function Artwork({ skin, large = false }: { skin: Skin; large?: boolean }) {
  return <div className={`skin-art ${skin.tone} ${large ? "large" : ""}`} aria-label={`${skin.weapon} ${skin.name}`}>
    <div className="art-orbit"/><div className="art-orbit second"/>
    <div className="weapon-shape"><i/><b/></div><span className="art-watermark">CS2</span>
    <small>{skin.weapon}</small>
  </div>;
}

export default function HomePage() {
  const [active, setActive] = useState("Главная");
  const [query, setQuery] = useState("");
  const [rarity, setRarity] = useState("Все редкости");
  const [weapon, setWeapon] = useState("Все оружие");
  const [sort, setSort] = useState("Популярные");
  const [sourceId, setSourceId] = useState(2);
  const [targetId, setTargetId] = useState(4);
  const [notice, setNotice] = useState("");
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);
  const [online, setOnline] = useState(0);
  const [feedIndex, setFeedIndex] = useState(0);

  useEffect(() => {
    const range = () => {
      const hour = new Date().getHours();
      return hour >= 8 && hour < 23 ? [1500, 2700] : [700, 1500];
    };
    const [min, max] = range();
    setOnline(Math.floor(min + Math.random() * (max - min + 1)));
    const timer = window.setInterval(() => {
      const [low, high] = range();
      setOnline(previous => {
        const delta = Math.floor(Math.random() * 31) - 15;
        return Math.max(low, Math.min(high, previous + delta));
      });
    }, 10000);
    const feedTimer = window.setInterval(() => setFeedIndex(value => value + 1), 9000);
    return () => { window.clearInterval(timer); window.clearInterval(feedTimer); };
  }, []);

  const source = skins.find(x => x.id === sourceId) ?? skins[0];
  const target = skins.find(x => x.id === targetId) ?? skins[1];
  const chance = Math.max(1, Math.min(95, Math.floor(source.price / target.price * 90)));
  const items = useMemo(() => {
    const found = skins.filter(x =>
      `${x.name} ${x.weapon}`.toLowerCase().includes(query.toLowerCase()) &&
      (rarity === "Все редкости" || x.rarity === rarity) &&
      (weapon === "Все оружие" || x.weapon === weapon)
    );
    if (sort === "Сначала дороже") found.sort((a,b) => b.price-a.price);
    if (sort === "Сначала дешевле") found.sort((a,b) => a.price-b.price);
    if (sort === "По названию") found.sort((a,b) => a.name.localeCompare(b.name));
    return found;
  }, [query, rarity, weapon, sort]);

  const activity = [
    { n: "ShadowFox", from: "AK-47 | Redline", to: "M4A1-S | Printstream", ago: "только что", tone: "silver" },
    { n: "NightWolf", from: "USP-S | Cortex", to: "AWP | Neo-Noir", ago: "12 сек. назад", tone: "violet" },
    { n: "KillerX", from: "Glock-18 | Vogue", to: "Karambit | Doppler", ago: "28 сек. назад", tone: "purple" },
    { n: "Ghost", from: "Desert Eagle | Printstream", to: "AK-47 | Asiimov", ago: "41 сек. назад", tone: "orange" },
    { n: "ZeroCool", from: "AWP | Asiimov", to: "AK-47 | Vulcan", ago: "1 мин. назад", tone: "blue" },
  ];
  const visibleActivity = [...activity.slice(feedIndex % activity.length), ...activity.slice(0, feedIndex % activity.length)];
  const nav = [{label:"Главная",icon:Home},{label:"Upgrade",icon:ArrowDownUp},{label:"Каталог",icon:Grid2X2},{label:"История",icon:History}];

  function demoUpgrade() {
    if (busy || sourceId === targetId) return;
    setBusy(true); setResult(""); setNotice("Идёт локальная демонстрация. Результат не сохраняется.");
    window.setTimeout(() => {
      const won = Math.random() * 100 < chance;
      setResult(won ? "success" : "fail");
      setNotice(won ? `Результат локального теста: ${target.weapon} | ${target.name}` : "Тестовый результат. Для реальных операций требуется серверная проверка.");
      setBusy(false);
    }, 850);
  }

  const upgrade = <section className="upgrade-panel">
    <div className="upgrade-topline"><span><Zap size={15}/> UPGRADE WORKSPACE</span><span className="muted">Виртуальные предметы · Демо-режим</span></div>
    <div className="upgrade-grid">
      <div className="select-card"><div className="card-overline">01 / ТВОЙ ПРЕДМЕТ</div><Artwork skin={source}/><b>{source.name}</b><span className="skin-sub">{source.weapon} · {source.rarity}</span><div className="item-price">{money(source.price)}</div><select value={sourceId} onChange={e=>{setSourceId(+e.target.value);setNotice("");}}>{skins.map(x=><option key={x.id} value={x.id}>{x.weapon} | {x.name}</option>)}</select></div>
      <div className="chance-column"><div className={`chance-ring ${busy?"spinning":""}`} style={{background:`conic-gradient(var(--green) 0 ${chance}%,#28342a ${chance}% 100%)`}}><div><b>{chance}<span>%</span></b><small>ШАНС УСПЕХА</small></div></div><div className="arrow-line"><span/><ArrowRight size={20}/></div><span className="chance-note">Расчёт по соотношению<br/>демо-стоимости</span></div>
      <div className="select-card"><div className="card-overline">02 / ЖЕЛАЕМЫЙ ПРЕДМЕТ</div><Artwork skin={target}/><b>{target.name}</b><span className="skin-sub">{target.weapon} · {target.rarity}</span><div className="item-price">{money(target.price)}</div><select value={targetId} onChange={e=>{setTargetId(+e.target.value);setNotice("");}}>{skins.map(x=><option key={x.id} value={x.id}>{x.weapon} | {x.name}</option>)}</select></div>
    </div>
    <div className="upgrade-footer"><div><span className="tiny-label">ТВОЙ БАЛАНС</span><b>2 500 MC</b></div><button className="primary-btn" disabled={busy||sourceId===targetId} onClick={demoUpgrade}>{busy?"Выполняем...":"Попробовать апгрейд"} <ArrowRight size={17}/></button><span className="secure"><ShieldCheck size={15}/> Только демонстрация</span></div>
    {notice && <div className={`notice ${result==="success"?"success":""}`}>{notice}<button onClick={()=>setNotice("")}>×</button></div>}
  </section>;

  const card = (skin: Skin) => <button className="skin-tile" key={skin.id} onClick={()=>{setTargetId(skin.id);setActive("Upgrade");setNotice(`${skin.weapon} | ${skin.name} выбран как цель.`);}}>
    <Artwork skin={skin}/><div className="tile-info"><div><b>{skin.name}</b><small>{skin.weapon} · {skin.rarity}</small></div><strong>{money(skin.price)}</strong></div><div className="tile-bottom"><span>{skin.rarity}</span><span>Выбрать <ArrowRight size={13}/></span></div>
  </button>;

  return <main className="shell">
    <aside className="sidebar">
      <a className="brand" href="#" onClick={()=>setActive("Главная")}><span className="brand-mark">M</span><span>monc<span className="accent">up</span></span></a>
      <div className="side-label">ПЛАТФОРМА</div><nav className="nav-list">{nav.map(({label,icon:Icon})=><button key={label} onClick={()=>{setActive(label);setNotice("");}} className={`nav-item ${active===label?"active":""}`}><Icon size={18}/><span>{label}</span>{label==="Upgrade"&&<span className="nav-dot"/>}</button>)}</nav>
      <div className="side-label second">АККАУНТ</div>
      <button className={`nav-item ${active==="Профиль"?"active":""}`} onClick={()=>setActive("Профиль")}><UserRound size={18}/><span>Профиль</span></button>
      <button className="nav-item" onClick={()=>setNotice("Баланс MC пока демонстрационный.")}><Wallet size={18}/><span>Мои очки</span></button>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Нужна помощь?</b><p>Ответы на вопросы о MoncUp</p><button onClick={()=>setNotice("Центр поддержки появится позже.")}>Центр поддержки <ArrowRight size={14}/></button></div><div className="user-mini"><div className="avatar">G</div><div><b>Guest user</b><span>Демо-профиль</span></div><ChevronDown size={16}/></div></div>
    </aside>
    <section className="main-area">
      <header className="topbar"><div className="breadcrumbs">MoncUp <span>/</span> {active}</div><div className="top-actions"><div className="online-widget"><span className="online-indicator"/><div className="online-info"><b>{online.toLocaleString("ru-RU")}</b><span>ОНЛАЙН</span></div></div><div className="points"><span className="coin">M</span><b>2 500</b><span>MC</span></div><button className="icon-btn" onClick={()=>setNotice("Новых уведомлений нет.")}><Bell size={18}/></button><div className="top-avatar">G</div><button className="login-btn" onClick={()=>setNotice("Email и Google авторизация будут подключены на backend-этапе.")}>Войти <ArrowRight size={15}/></button></div></header>
      <div className="content">
        {active==="Главная" && <>
          <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="pulse"/> CS2 SKIN PLATFORM</div><h1>Твой следующий<br/><span>уровень.</span></h1><p>Исследуй коллекции CS2, находи любимые скины и тестируй механику апгрейда в безопасном демо-режиме.</p><div className="hero-buttons"><button className="primary-btn" onClick={()=>setActive("Upgrade")}>Начать апгрейд <ArrowRight size={17}/></button><button className="secondary-btn" onClick={()=>setActive("Каталог")}>Открыть каталог</button></div><div className="hero-stats"><div><b>12</b><span>предметов в демо-каталоге</span></div><i/><div><b>24/7</b><span>доступ к платформе</span></div></div></div><div className="hero-art"><div className="art-glow"/><div className="art-tag"><Sparkles size={14}/> FEATURED SKIN</div><Artwork skin={skins[0]} large/><div className="art-caption"><span>AWP</span><b>Dragon Lore</b><small>Тайное · Снайперская винтовка</small></div><div className="float-chip"><Flame size={15}/> FEATURED</div></div></section>
          <section className="section-head"><div><div className="eyebrow">TRY YOUR LUCK</div><h2>Upgrade simulator</h2><p>Выбери предмет и посмотри, как устроена механика апгрейда.</p></div><span className="demo-label"><span/> ДЕМО-РЕЖИМ</span></section>{upgrade}
          <section className="activity-section">
            <div className="section-head catalog-heading"><div><div className="eyebrow">LIVE ACTIVITY</div><h2>Последние события</h2><p>Автоматически обновляемая демонстрационная лента активности.</p></div><span className="activity-live"><i/> LIVE</span></div>
            <div className="activity-list">{visibleActivity.map((event, index) => <div className="activity-row" key={`${event.n}-${index}`}><div className="activity-avatar">{event.n.slice(0,1)}</div><div className="activity-user"><b>{event.n}</b><span>{event.ago}</span></div><div className="activity-items"><span>{event.from}</span><ArrowRight size={14}/><strong>{event.to}</strong></div><span className="activity-status">Событие</span></div>)}</div>
          </section>
          <section className="catalog-section"><div className="section-head catalog-heading"><div><div className="eyebrow">EXPLORE ITEMS</div><h2>Популярные предметы</h2></div><button className="text-link" onClick={()=>setActive("Каталог")}>Весь каталог <ArrowRight size={16}/></button></div><div className="skin-grid">{skins.slice(0,4).map(card)}</div></section>
        </>}
        {active==="Upgrade" && <><div className="page-intro"><div className="eyebrow">UPGRADE WORKSPACE</div><h1>Апгрейд предметов</h1><p>Выбери исходный и целевой предмет. Вероятность зависит от их демонстрационной стоимости.</p></div>{upgrade}<div className="info-strip"><ShieldCheck size={17}/>Демо-режим: результат работает только в браузере и не влияет на аккаунт или реальные предметы.</div></>}
        {active==="Каталог" && <><div className="page-intro"><div className="eyebrow">CS2 COLLECTION</div><h1>Каталог предметов</h1><p>Ищи предметы, фильтруй коллекцию и выбирай цель для симуляции апгрейда.</p></div><div className="catalog-toolbar"><label className="searchbox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Название или тип оружия..."/>{query&&<button onClick={()=>setQuery("")}><X size={14}/></button>}</label><select className="sort-select" value={rarity} onChange={e=>setRarity(e.target.value)}><option>Все редкости</option><option>Тайное</option><option>Засекреченное</option></select><select className="sort-select" value={weapon} onChange={e=>setWeapon(e.target.value)}><option>Все оружие</option><option>AK-47</option><option>AWP</option><option>M4A1-S</option><option>Glock-18</option><option>Karambit</option></select><select className="sort-select" value={sort} onChange={e=>setSort(e.target.value)}><option>Популярные</option><option>Сначала дороже</option><option>Сначала дешевле</option><option>По названию</option></select></div><div className="catalog-count"><span>Найдено предметов: <b>{items.length}</b></span><span>ДЕМО-ДАННЫЕ · ЦЕНЫ В MC</span></div><div className="skin-grid full-grid">{items.map(card)}</div>{items.length===0&&<div className="empty-state"><b>Ничего не найдено</b><span>Измени запрос или фильтры.</span><button className="secondary-btn" onClick={()=>{setQuery("");setRarity("Все редкости");setWeapon("Все оружие");}}>Сбросить фильтры</button></div>}</>}
        {active==="История" && <><div className="page-intro"><div className="eyebrow">ACTIVITY</div><h1>История операций</h1><p>Здесь появится история апгрейдов после подключения базы данных.</p></div><div className="empty-state"><History size={30}/><b>История пока пуста</b><span>Демо-операции не сохраняются после обновления страницы.</span><button className="primary-btn" onClick={()=>setActive("Upgrade")}>Перейти к апгрейду <ArrowRight size={15}/></button></div></>}
        {active==="Профиль" && <><div className="page-intro"><div className="eyebrow">ACCOUNT</div><h1>Профиль пользователя</h1><p>Гостевой профиль. Регистрация и синхронизация данных появятся после подключения backend.</p></div><div className="profile-card"><div className="profile-avatar">G</div><div><b>Guest user</b><span>Демо-профиль</span></div><strong>2 500 MC</strong></div></>}
        <footer><span>© 2026 MONCUP</span><span>DEMO BUILD 0.2.0</span><span>Виртуальная симуляция · Нет реальных транзакций</span></footer>
      </div>
    </section>
  </main>;
}
