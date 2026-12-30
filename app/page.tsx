'use client';
import React, { useState, useEffect, useRef } from 'react';
function useSaved<T>(key: string, initial: T) {
    const [data, set] = useState(initial);
    const [ready, mark] = useState(false);
    useEffect(() => { try {
        const raw = localStorage.getItem(key);
        if (raw)
            set(JSON.parse(raw));
    }
    catch { } mark(true); }, [key]);
    useEffect(() => { if (ready)
        try {
            localStorage.setItem(key, JSON.stringify(data));
        }
        catch { } }, [ready, key, data]);
    return [data, set] as const;
}
const cash = (n: number) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
const prints = ['Afterglow', 'Bauhaus study', 'Low tide', 'Night train', 'Aperture', 'Alpine sun'].map((name, i) => ({ name, id: i, price: [48, 65, 42, 55, 38, 60][i], style: ['Landscape', 'Abstract', 'Coastal'][i % 3], paint: ['radial-gradient(circle at 68% 27%,#ffda70 0 12%,transparent 13%),linear-gradient(155deg,#ea693b 50%,#682941 50% 63%,#162941 63%)', 'repeating-radial-gradient(circle at 0% 55%,#1b473d 0 10px,#f0c99d 11px 20px)', 'repeating-linear-gradient(170deg,#d4e2dd 0 10px,#1d537a 11px 25px)', 'linear-gradient(40deg,#161849 40%,#d67d57 40% 52%,#bcb6eb 52%)', 'repeating-conic-gradient(from 12deg at 50% 50%,#ad341f 0 10deg,#efd7bc 11deg 21deg)', 'radial-gradient(circle at 54% 38%,#ec7631 0 15%,transparent 16%),linear-gradient(32deg,#1d5345 45%,#f3d8ab 45%)'][i] }));
export default function App() {
    const [cart, save] = useSaved<Record<number, number>>('folio-v1', {});
    const [q, search] = useState(''), [style, filter] = useState('All'), [sort, order] = useState(false), [done, finish] = useState(false);
    const results = prints.filter(p => (style === 'All' || p.style === style) && p.name.toLowerCase().includes(q.toLowerCase().trim())).sort((a, b) => sort ? a.price - b.price : a.id - b.id);
    const total = prints.reduce((s, p) => s + p.price * (cart[p.id] || 0), 0);
    function add(id: number, n: number) { save(prev => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + n) })); finish(false); }
    return <main>
<header>
<strong>Folio Press</strong>
<a href="#basket">Bag · {cash(total)}</a>
</header>
<h1>Print editions</h1>
<p>Archival art prints · 30 × 40 cm · Unframed</p>
<div className="tools">
<input aria-label="Search" placeholder="Search prints" value={q} onChange={e => search(e.target.value)}/>{['All', 'Landscape', 'Abstract', 'Coastal'].map(x => <button key={x} className={style === x ? 'on' : ''} onClick={() => filter(x)}>{x}</button>)}<button onClick={() => order(!sort)}>{sort ? 'Price ↑' : 'Sort by price'}</button>
</div>
    <div className="split">
<section className="cards">{results.map(p => <article key={p.id}>
<div className="art" style={{ background: ['#eee6d9', '#e2ddd4', '#d4e3e7'][p.id % 3] }}>
<i style={{ background: p.paint }}/>
</div>
<div className="row">
<h2>{p.name}</h2>
<b>{cash(p.price)}</b>
</div>
<button className="full" onClick={() => add(p.id, 1)}>Add to bag</button>
</article>)}{!results.length && <p>No prints match. Try a different title or category.</p>}</section>
    <aside id="basket">
<h2>Your bag</h2>{prints.filter(p => cart[p.id]).map(p => <div className="line" key={p.id}>
<b>{p.name}</b>
<div className="row">
<button aria-label={'Remove ' + p.name} onClick={() => add(p.id, -1)}>−</button>{cart[p.id]}<button aria-label={'Add ' + p.name} onClick={() => add(p.id, 1)}>+</button>{cash(cart[p.id] * p.price)}</div>
</div>)}<div className="row line">Subtotal <b>{cash(total)}</b>
</div>
<p>Standard delivery included.</p>
<button disabled={!total} className="primary full" onClick={() => { save({}); finish(true); }}>Place demo order</button>{done && <div role="status" className="hint">Order preview complete. No payment taken.</div>}</aside>
</div>
</main>;
}
