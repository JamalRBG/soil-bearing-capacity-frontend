import { useState, useEffect, useCallback, useRef } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Boogaloo&family=Nunito:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #080d1a;
    --bg2: #0d1528;
    --navy: #0f1e3d;
    --navy2: #162444;
    --sand: #f5c842;
    --sand2: #e8a020;
    --rust: #d94f1e;
    --rust2: #ff6b35;
    --cream: #fff8e7;
    --teal: #00c9a7;
    --sky: #38bdf8;
    --blue-glow: rgba(56,189,248,0.25);
    --gold-glow: rgba(245,200,66,0.3);
    --font-display: 'Boogaloo', cursive;
    --font-body: 'Nunito', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
  }

  html, body, #root {
    height: 100%;
    background: var(--bg);
    color: var(--cream);
    font-family: var(--font-body);
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--sand2); border-radius: 4px; }

  /* ═══════════════════════════════
     ANIMATED BACKGROUND
  ═══════════════════════════════ */
  .bg-scene {
    position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none;
    background:
      radial-gradient(ellipse at 15% 40%, rgba(56,189,248,0.12) 0%, transparent 55%),
      radial-gradient(ellipse at 85% 20%, rgba(245,200,66,0.1) 0%, transparent 50%),
      radial-gradient(ellipse at 50% 85%, rgba(217,79,30,0.1) 0%, transparent 50%),
      radial-gradient(ellipse at 70% 60%, rgba(15,30,61,0.8) 0%, transparent 60%),
      linear-gradient(160deg, #080d1a 0%, #0d1528 50%, #080d1a 100%);
  }

  /* ── Floating icons ── */
  .float-icon {
    position: absolute;
    animation: floatUp linear infinite;
    will-change: transform, opacity;
    user-select: none;
    filter: drop-shadow(0 0 6px rgba(56,189,248,0.4));
  }

  /* Each icon: left%, size, duration, delay */
  .fi-1  { left:4%;   font-size:2.2rem; animation-duration:16s; animation-delay:0s;    }
  .fi-2  { left:10%;  font-size:1.6rem; animation-duration:22s; animation-delay:-4s;   }
  .fi-3  { left:17%;  font-size:2.8rem; animation-duration:14s; animation-delay:-8s;   filter: drop-shadow(0 0 8px rgba(245,200,66,0.5)); }
  .fi-4  { left:25%;  font-size:1.8rem; animation-duration:18s; animation-delay:-2s;   }
  .fi-5  { left:33%;  font-size:3.0rem; animation-duration:12s; animation-delay:-11s;  filter: drop-shadow(0 0 10px rgba(217,79,30,0.6)); }
  .fi-6  { left:41%;  font-size:1.5rem; animation-duration:20s; animation-delay:-6s;   }
  .fi-7  { left:49%;  font-size:2.5rem; animation-duration:15s; animation-delay:-1s;   filter: drop-shadow(0 0 8px rgba(56,189,248,0.5)); }
  .fi-8  { left:57%;  font-size:2.0rem; animation-duration:24s; animation-delay:-9s;   }
  .fi-9  { left:65%;  font-size:3.2rem; animation-duration:13s; animation-delay:-5s;   filter: drop-shadow(0 0 10px rgba(245,200,66,0.6)); }
  .fi-10 { left:73%;  font-size:1.7rem; animation-duration:19s; animation-delay:-7s;   }
  .fi-11 { left:81%;  font-size:2.6rem; animation-duration:11s; animation-delay:-13s;  filter: drop-shadow(0 0 8px rgba(217,79,30,0.5)); }
  .fi-12 { left:89%;  font-size:1.9rem; animation-duration:21s; animation-delay:-3s;   }
  .fi-13 { left:94%;  font-size:2.3rem; animation-duration:17s; animation-delay:-10s;  filter: drop-shadow(0 0 8px rgba(56,189,248,0.4)); }
  .fi-14 { left:7%;   font-size:1.4rem; animation-duration:25s; animation-delay:-15s;  }
  .fi-15 { left:55%;  font-size:2.1rem; animation-duration:10s; animation-delay:-12s;  filter: drop-shadow(0 0 6px rgba(245,200,66,0.4)); }

  @keyframes floatUp {
    0%   { transform: translateY(110vh) rotate(0deg)   scale(0.8); opacity: 0; }
    5%   { opacity: 0.7; }
    40%  { transform: translateY(55vh)  rotate(180deg) scale(1.1); opacity: 0.8; }
    /* flipflop effect — bounce sideways at midpoint */
    50%  { transform: translateY(45vh)  rotate(200deg) scale(1.15) translateX(18px); }
    60%  { transform: translateY(35vh)  rotate(240deg) scale(1.0)  translateX(-12px); }
    90%  { opacity: 0.5; }
    100% { transform: translateY(-10vh) rotate(380deg) scale(0.7); opacity: 0; }
  }

  /* ── Pulsing rings (navy + gold) ── */
  .pulse-ring {
    position: absolute; border-radius: 50%;
    animation: pulseRing 5s ease-out infinite; opacity: 0;
  }
  .pr-1 { width:380px; height:380px; top:-80px;  left:-80px;   border:2px solid var(--sky);   animation-delay:0s;   }
  .pr-2 { width:260px; height:260px; bottom:5%;  right:-40px;  border:2px solid var(--sand);  animation-delay:1.8s; }
  .pr-3 { width:180px; height:180px; top:35%;    right:12%;    border:2px solid var(--rust2); animation-delay:3.4s; }
  .pr-4 { width:300px; height:300px; bottom:20%; left:5%;      border:2px solid var(--teal);  animation-delay:2.6s; }
  @keyframes pulseRing {
    0%   { transform: scale(0.7); opacity: 0.5; }
    100% { transform: scale(2.2); opacity: 0; }
  }

  /* ── Animated SVG strata ── */
  .strata-svg { position: absolute; bottom:0; left:0; right:0; width:100%; height:55%; opacity:0.12; }

  /* ── Grid ── */
  .bg-grid {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image:
      linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px);
    background-size: 52px 52px;
  }

  /* ── Scanlines ── */
  .scanlines {
    position: fixed; inset: 0; z-index: 1; pointer-events: none;
    background: repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.025) 3px, rgba(0,0,0,0.025) 4px);
  }

  /* ═══════════════════════════════
     LAYOUT
  ═══════════════════════════════ */
  .app { display: flex; min-height: 100vh; position: relative; z-index: 2; }

  /* ═══════════════════════════════
     SIDEBAR
  ═══════════════════════════════ */
  .sidebar {
    width: 262px; flex-shrink: 0;
    background: linear-gradient(180deg, rgba(8,13,26,0.97) 0%, rgba(12,19,38,0.99) 100%);
    border-right: 2px solid rgba(56,189,248,0.2);
    display: flex; flex-direction: column;
    position: sticky; top: 0; height: 100vh; overflow-y: auto;
    backdrop-filter: blur(24px);
    box-shadow: 4px 0 40px rgba(56,189,248,0.06);
  }
  .sidebar-logo {
    padding: 26px 20px 20px;
    border-bottom: 2px solid rgba(245,200,66,0.2);
    position: relative;
    background: linear-gradient(135deg, rgba(56,189,248,0.07), rgba(245,200,66,0.04));
  }
  .sidebar-logo::after {
    content: ''; position: absolute; bottom: -1px; left: 20px; right: 20px; height: 1px;
    background: linear-gradient(90deg, transparent, var(--sky), var(--sand), transparent);
    opacity: 0.4;
  }

  /* Calculator logo with flip animation */
  .logo-calc {
    font-size: 2.8rem; display: block; margin-bottom: 10px;
    animation: calcFlip 4s ease-in-out infinite;
    filter: drop-shadow(0 0 14px rgba(56,189,248,0.7));
    transform-style: preserve-3d;
  }
  @keyframes calcFlip {
    0%,100% { transform: rotateY(0deg) scale(1); filter: drop-shadow(0 0 14px rgba(56,189,248,0.7)); }
    30%     { transform: rotateY(180deg) scale(1.1); filter: drop-shadow(0 0 20px rgba(245,200,66,0.9)); }
    60%     { transform: rotateY(360deg) scale(1); filter: drop-shadow(0 0 14px rgba(56,189,248,0.7)); }
  }

  .sidebar-logo h1 {
    font-family: var(--font-display);
    font-size: 20px; line-height: 1.25; color: var(--sand);
    text-shadow: 3px 3px 0 var(--navy), 4px 4px 0 rgba(56,189,248,0.4);
    letter-spacing: 1px;
  }
  .sidebar-logo p { font-size: 10px; color: var(--sky); margin-top: 6px; font-family: var(--font-mono); letter-spacing: 1.5px; text-transform: uppercase; opacity: 0.8; }
  .version-badge {
    display: inline-block; background: linear-gradient(90deg, var(--navy), #1e3a6e);
    color: var(--sky); border: 1px solid rgba(56,189,248,0.4);
    font-size: 9px; font-weight: 800; padding: 2px 8px; border-radius: 20px;
    margin-top: 7px; font-family: var(--font-mono); letter-spacing: 1px;
    animation: badgePulse 2.5s ease-in-out infinite;
    box-shadow: 0 0 10px rgba(56,189,248,0.2);
  }
  @keyframes badgePulse {
    0%,100% { box-shadow: 0 0 8px rgba(56,189,248,0.2); }
    50%     { box-shadow: 0 0 18px rgba(56,189,248,0.5); }
  }

  .nav-section { padding: 18px 12px 8px; }
  .nav-label {
    font-size: 9px; letter-spacing: 2px; text-transform: uppercase;
    color: rgba(56,189,248,0.5); font-weight: 900; padding: 0 10px; margin-bottom: 10px;
    display: flex; align-items: center; gap: 6px;
  }
  .nav-label::before, .nav-label::after { content: ''; flex: 1; height: 1px; background: rgba(56,189,248,0.2); }

  .nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 11px 14px; border-radius: 10px;
    cursor: pointer; font-size: 14px; font-weight: 800;
    color: rgba(255,248,231,0.5); transition: all 0.2s;
    border: 2px solid transparent; background: none; width: 100%; text-align: left;
    font-family: var(--font-body); position: relative; overflow: hidden;
  }
  .nav-item::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 0;
    background: linear-gradient(90deg, rgba(56,189,248,0.1), transparent);
    transition: width 0.25s;
  }
  .nav-item:hover::before { width: 100%; }
  .nav-item:hover { color: var(--sky); border-color: rgba(56,189,248,0.2); transform: translateX(3px); }
  .nav-item.active {
    color: var(--navy); background: linear-gradient(135deg, var(--sand), var(--sand2));
    border-color: var(--sand2); font-weight: 900;
    box-shadow: 0 4px 20px rgba(245,200,66,0.35), 4px 4px 0 rgba(56,189,248,0.3);
    transform: translateX(3px);
  }
  .nav-item.active::before { display: none; }
  .nav-emoji { font-size: 18px; flex-shrink: 0; }
  .nav-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--sky); box-shadow: 0 0 8px var(--sky); opacity: 0; transition: opacity 0.2s; margin-left: auto; flex-shrink: 0; }
  .nav-item.active .nav-dot { opacity: 0; }
  .nav-item:not(.active):hover .nav-dot { opacity: 1; }

  .sidebar-footer { margin-top: auto; padding: 16px; border-top: 2px solid rgba(56,189,248,0.15); }
  .user-chip {
    display: flex; align-items: center; gap: 10px;
    padding: 12px 14px; border-radius: 12px;
    background: rgba(56,189,248,0.06);
    border: 2px solid rgba(56,189,248,0.18);
    transition: all 0.2s;
  }
  .user-chip:hover { border-color: rgba(56,189,248,0.4); background: rgba(56,189,248,0.1); }
  .user-avatar {
    width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0;
    background: linear-gradient(135deg, var(--sky), var(--navy));
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; font-weight: 900; color: var(--cream);
    font-family: var(--font-display);
    border: 2px solid var(--sky);
    animation: avatarGlow 3s ease-in-out infinite;
  }
  @keyframes avatarGlow {
    0%,100% { box-shadow: 0 0 0 0 rgba(56,189,248,0.4); }
    50%     { box-shadow: 0 0 0 5px rgba(56,189,248,0.0); }
  }
  .user-name { font-size: 13px; font-weight: 900; color: var(--sand); font-family: var(--font-display); letter-spacing: 0.5px; }
  .logout-btn { font-size: 11px; color: rgba(56,189,248,0.5); background: none; border: none; cursor: pointer; padding: 0; font-family: var(--font-body); font-weight: 700; transition: color 0.2s; }
  .logout-btn:hover { color: var(--rust2); }

  /* ═══════════════════════════════
     MAIN
  ═══════════════════════════════ */
  .main { flex: 1; padding: 32px 40px; overflow-y: auto; min-width: 0; }

  /* ═══════════════════════════════
     AUTH
  ═══════════════════════════════ */
  .auth-wrap { display: flex; align-items: center; justify-content: center; min-height: 100vh; position: relative; z-index: 2; padding: 24px; }
  .auth-card {
    background: rgba(8,13,26,0.93);
    border: 2px solid rgba(56,189,248,0.3);
    border-radius: 20px; padding: 44px 40px; width: 100%; max-width: 440px;
    backdrop-filter: blur(32px);
    box-shadow: 0 0 0 1px rgba(245,200,66,0.1), 8px 8px 0 rgba(56,189,248,0.15), 0 30px 60px rgba(0,0,0,0.7);
    animation: cardBounceIn 0.6s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes cardBounceIn { from { opacity:0; transform: translateY(40px) scale(0.92) rotate(-1deg); } to { opacity:1; transform: translateY(0) scale(1) rotate(0deg); } }

  .auth-header { text-align: center; margin-bottom: 32px; }
  /* Calculator icon with flip-flop in auth */
  .auth-logo-emoji {
    font-size: 4rem; display: block; margin-bottom: 12px;
    animation: authCalcFlipFlop 3s ease-in-out infinite;
    filter: drop-shadow(0 0 18px rgba(56,189,248,0.8));
  }
  @keyframes authCalcFlipFlop {
    0%,100% { transform: rotateY(0deg)   translateY(0px)   scale(1);    filter: drop-shadow(0 0 18px rgba(56,189,248,0.8)); }
    20%     { transform: rotateY(90deg)  translateY(-6px)  scale(1.1);  }
    40%     { transform: rotateY(180deg) translateY(-10px) scale(1.15); filter: drop-shadow(0 0 24px rgba(245,200,66,1)); }
    60%     { transform: rotateY(270deg) translateY(-6px)  scale(1.1);  }
    80%     { transform: rotateY(360deg) translateY(0px)   scale(1);    filter: drop-shadow(0 0 18px rgba(56,189,248,0.8)); }
  }

  .auth-header h2 {
    font-family: var(--font-display); font-size: 34px; letter-spacing: 2px;
    background: linear-gradient(135deg, var(--sand) 0%, var(--sky) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    filter: drop-shadow(3px 3px 0 rgba(217,79,30,0.4));
  }
  .auth-header p { font-size: 12px; color: var(--sky); margin-top: 7px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; opacity: 0.8; }

  .auth-tabs { display: flex; border: 2px solid rgba(56,189,248,0.25); border-radius: 12px; overflow: hidden; margin-bottom: 28px; background: rgba(15,30,61,0.5); }
  .auth-tab { flex: 1; padding: 10px; border: none; background: none; color: rgba(255,248,231,0.4); font-family: var(--font-body); font-size: 14px; font-weight: 800; cursor: pointer; transition: all 0.2s; text-transform: uppercase; letter-spacing: 1px; }
  .auth-tab.active { background: linear-gradient(135deg, var(--sand), var(--sand2)); color: var(--navy); }

  /* ═══════════════════════════════
     FIELDS
  ═══════════════════════════════ */
  .field { margin-bottom: 16px; }
  .field label { display: block; font-size: 10px; font-weight: 900; color: var(--sky); margin-bottom: 7px; letter-spacing: 1.5px; text-transform: uppercase; opacity: 0.9; }
  .field input, .field select {
    width: 100%; background: rgba(15,30,61,0.6); border: 2px solid rgba(56,189,248,0.2);
    border-radius: 10px; color: var(--cream); font-family: var(--font-mono); font-size: 13px;
    padding: 10px 14px; outline: none; transition: all 0.2s;
  }
  .field input:focus, .field select:focus {
    border-color: var(--sky); background: rgba(15,30,61,0.8);
    box-shadow: 0 0 0 3px rgba(56,189,248,0.12), 3px 3px 0 rgba(245,200,66,0.2);
  }
  .field input::placeholder { color: rgba(255,248,231,0.15); }
  .field select option { background: #080d1a; }

  /* ═══════════════════════════════
     BUTTONS
  ═══════════════════════════════ */
  .btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 10px 20px; border-radius: 12px;
    font-family: var(--font-body); font-size: 14px; font-weight: 900;
    cursor: pointer; border: none; transition: all 0.15s;
    text-transform: uppercase; letter-spacing: 1px; position: relative;
  }
  .btn:active { transform: translate(3px, 3px) !important; box-shadow: none !important; }

  .btn-primary {
    background: linear-gradient(135deg, var(--sand), var(--sand2));
    color: var(--navy);
    box-shadow: 4px 4px 0 rgba(56,189,248,0.4), 0 0 20px rgba(245,200,66,0.25);
  }
  .btn-primary:hover { filter: brightness(1.08); transform: translate(-2px,-2px); box-shadow: 6px 6px 0 rgba(56,189,248,0.5), 0 0 30px rgba(245,200,66,0.4); }
  .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; transform: none !important; box-shadow: 4px 4px 0 rgba(56,189,248,0.2) !important; }

  .btn-ghost { background: rgba(15,30,61,0.6); color: var(--sky); border: 2px solid rgba(56,189,248,0.25); box-shadow: 3px 3px 0 rgba(56,189,248,0.1); }
  .btn-ghost:hover { color: var(--sand); border-color: var(--sand2); transform: translate(-2px,-2px); box-shadow: 5px 5px 0 rgba(245,200,66,0.2); }

  .btn-danger { background: transparent; color: var(--rust2); border: 2px solid rgba(217,79,30,0.35); box-shadow: 3px 3px 0 rgba(217,79,30,0.15); }
  .btn-danger:hover { background: rgba(217,79,30,0.1); transform: translate(-2px,-2px); box-shadow: 5px 5px 0 rgba(217,79,30,0.25); }

  .btn-full { width: 100%; justify-content: center; padding: 14px; font-size: 16px; }
  .btn-sm { padding: 6px 13px; font-size: 12px; border-radius: 8px; }

  /* ═══════════════════════════════
     PAGE HEADER
  ═══════════════════════════════ */
  .page-header { margin-bottom: 28px; }
  .page-header h2 {
    font-family: var(--font-display); font-size: 44px; letter-spacing: 2px; line-height: 1;
    background: linear-gradient(135deg, var(--sand) 0%, var(--sky) 60%, var(--sand) 100%);
    background-size: 200% auto;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    animation: shimmerText 4s linear infinite;
    filter: drop-shadow(3px 3px 0 rgba(217,79,30,0.35));
  }
  @keyframes shimmerText { 0% { background-position: 0% center; } 100% { background-position: 200% center; } }
  .page-header p { color: var(--sky); font-size: 12px; margin-top: 8px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; opacity: 0.7; }

  /* ═══════════════════════════════
     CARDS
  ═══════════════════════════════ */
  .card {
    background: rgba(8,13,26,0.88);
    border: 2px solid rgba(56,189,248,0.15);
    border-radius: 16px; padding: 24px; margin-bottom: 20px;
    backdrop-filter: blur(16px);
    transition: all 0.2s;
    animation: fadeUp 0.4s ease both;
    box-shadow: 5px 5px 0 rgba(56,189,248,0.08), 0 0 40px rgba(8,13,26,0.5);
    position: relative; overflow: hidden;
  }
  .card::before {
    content: ''; position: absolute;
    top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--sky), var(--sand), transparent);
    opacity: 0.25;
  }
  .card:hover { border-color: rgba(56,189,248,0.3); box-shadow: 6px 6px 0 rgba(56,189,248,0.15), 0 0 40px rgba(56,189,248,0.04); transform: translate(-1px,-1px); }
  @keyframes fadeUp { from { opacity:0; transform: translateY(16px); } to { opacity:1; transform: translateY(0); } }
  .card:nth-child(2) { animation-delay: 0.08s; }
  .card:nth-child(3) { animation-delay: 0.16s; }

  .card-title {
    font-family: var(--font-display); font-size: 18px; letter-spacing: 1.5px;
    color: var(--sand); margin-bottom: 20px;
    display: flex; align-items: center; justify-content: space-between;
    text-shadow: 2px 2px 0 rgba(56,189,248,0.3);
  }
  .card-num {
    width: 28px; height: 28px; border-radius: 8px;
    background: linear-gradient(135deg, var(--navy), #1e3a6e);
    border: 2px solid rgba(56,189,248,0.4);
    color: var(--sky); display: inline-flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 900; font-family: var(--font-mono);
    box-shadow: 2px 2px 0 rgba(56,189,248,0.2);
    flex-shrink: 0;
  }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .col-span-2 { grid-column: span 2; }

  /* ═══════════════════════════════
     LAYER ROWS
  ═══════════════════════════════ */
  .layer-row {
    background: rgba(15,30,61,0.5); border: 2px solid rgba(56,189,248,0.12);
    border-radius: 12px; padding: 16px; margin-bottom: 10px;
    transition: all 0.2s; animation: fadeUp 0.25s ease both;
  }
  .layer-row:hover { border-color: rgba(56,189,248,0.3); background: rgba(15,30,61,0.65); }
  .layer-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
  .layer-badge {
    font-family: var(--font-display); font-size: 15px; letter-spacing: 1px;
    background: linear-gradient(135deg, var(--navy), #1e3a6e);
    border: 2px solid rgba(56,189,248,0.35);
    color: var(--sky); padding: 4px 14px; border-radius: 20px;
    box-shadow: 2px 2px 0 rgba(56,189,248,0.15);
  }
  .layer-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }

  /* ═══════════════════════════════
     RESULTS
  ═══════════════════════════════ */
  .result-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 20px; }
  .result-card {
    border-radius: 16px; padding: 20px; text-align: center;
    background: rgba(8,13,26,0.88); border: 2px solid rgba(56,189,248,0.15);
    transition: all 0.2s;
    animation: resultBounce 0.5s cubic-bezier(0.34,1.56,0.64,1) both;
    box-shadow: 4px 4px 0 rgba(56,189,248,0.08);
  }
  .result-card:hover { transform: translate(-2px,-2px) rotate(-0.5deg); }
  .result-card:nth-child(2) { animation-delay: 0.08s; }
  .result-card:nth-child(3) { animation-delay: 0.16s; }
  @keyframes resultBounce { from { opacity:0; transform: scale(0.85) translateY(12px); } to { opacity:1; transform: scale(1) translateY(0); } }
  .result-card.highlight {
    border-color: var(--sand);
    background: linear-gradient(135deg, rgba(245,200,66,0.1), rgba(15,30,61,0.6));
    box-shadow: 4px 4px 0 rgba(56,189,248,0.2), 0 0 30px rgba(245,200,66,0.1);
  }
  .result-card.good {
    border-color: var(--teal);
    background: linear-gradient(135deg, rgba(0,201,167,0.09), rgba(15,30,61,0.6));
    box-shadow: 4px 4px 0 rgba(0,150,120,0.3);
  }
  .result-card.bad {
    border-color: var(--rust2);
    background: linear-gradient(135deg, rgba(255,107,53,0.09), rgba(15,30,61,0.6));
    box-shadow: 4px 4px 0 rgba(180,50,0,0.3);
  }
  .result-label { font-size: 9px; font-weight: 900; letter-spacing: 1.5px; text-transform: uppercase; color: var(--sky); margin-bottom: 10px; opacity: 0.8; }
  .result-value { font-size: 26px; font-weight: 900; font-family: var(--font-mono); color: var(--cream); }
  .result-value small { font-size: 13px; font-weight: 400; color: rgba(255,248,231,0.35); margin-left: 3px; }
  .result-card.highlight .result-value { color: var(--sand); text-shadow: 0 0 20px rgba(245,200,66,0.5); }
  .result-card.good .result-value { color: var(--teal); text-shadow: 0 0 16px rgba(0,201,167,0.5); }
  .result-card.bad .result-value { color: var(--rust2); text-shadow: 0 0 16px rgba(255,107,53,0.5); }

  /* ═══════════════════════════════
     DECISION BANNER
  ═══════════════════════════════ */
  .decision-banner {
    display: flex; align-items: center; gap: 14px;
    padding: 18px 22px; border-radius: 16px;
    font-weight: 900; font-family: var(--font-display); font-size: 22px; letter-spacing: 2px;
    margin-bottom: 20px;
    animation: bannerSlam 0.4s cubic-bezier(0.34,1.56,0.64,1) both;
  }
  @keyframes bannerSlam { from { opacity:0; transform: scale(1.06) rotate(-1deg); } to { opacity:1; transform: scale(1) rotate(0deg); } }
  .decision-banner.safe {
    background: linear-gradient(135deg, rgba(0,201,167,0.1), rgba(15,30,61,0.5));
    border: 3px solid var(--teal); color: var(--teal);
    box-shadow: 5px 5px 0 rgba(0,120,100,0.3), 0 0 30px rgba(0,201,167,0.08);
  }
  .decision-banner.unsafe {
    background: linear-gradient(135deg, rgba(255,107,53,0.1), rgba(15,30,61,0.5));
    border: 3px solid var(--rust2); color: var(--rust2);
    box-shadow: 5px 5px 0 rgba(140,30,0,0.3), 0 0 30px rgba(255,107,53,0.08);
  }
  .decision-icon { font-size: 28px; animation: iconPop 1.2s ease-in-out infinite; }
  @keyframes iconPop { 0%,100% { transform: scale(1) rotate(0deg); } 50% { transform: scale(1.2) rotate(8deg); } }

  /* ═══════════════════════════════
     TABLE
  ═══════════════════════════════ */
  .table-wrap {
    border-radius: 16px; overflow: hidden;
    border: 2px solid rgba(56,189,248,0.18);
    background: rgba(8,13,26,0.88);
    box-shadow: 5px 5px 0 rgba(56,189,248,0.08);
  }
  .history-table { width: 100%; border-collapse: collapse; }
  .history-table th {
    font-size: 11px; font-weight: 900; letter-spacing: 1.5px; text-transform: uppercase;
    color: var(--sand); padding: 12px 14px; text-align: left;
    border-bottom: 2px solid rgba(56,189,248,0.15);
    background: rgba(15,30,61,0.7);
    font-family: var(--font-display); font-size: 13px;
  }
  .history-table td { padding: 13px 14px; font-size: 13px; border-bottom: 1px solid rgba(56,189,248,0.06); color: var(--cream); vertical-align: middle; transition: background 0.15s; }
  .history-table tr:last-child td { border-bottom: none; }
  .history-table tbody tr:hover td { background: rgba(56,189,248,0.04); }

  .mono { font-family: var(--font-mono); font-size: 12px; }
  .badge { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.5px; border: 1px solid; }
  .badge-sky  { background: rgba(56,189,248,0.1);  color: var(--sky);   border-color: rgba(56,189,248,0.25); }
  .badge-teal { background: rgba(0,201,167,0.1);   color: var(--teal);  border-color: rgba(0,201,167,0.25); }
  .badge-rust { background: rgba(255,107,53,0.1);  color: var(--rust2); border-color: rgba(255,107,53,0.25); }
  .badge-sand { background: rgba(245,200,66,0.1);  color: var(--sand);  border-color: rgba(245,200,66,0.25); }

  .info-row { display: flex; justify-content: space-between; align-items: center; padding: 9px 0; border-bottom: 1px solid rgba(56,189,248,0.07); font-size: 13px; }
  .info-row:last-child { border-bottom: none; }
  .info-row .key { color: var(--sky); font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; opacity: 0.7; }
  .info-row .val { font-family: var(--font-mono); font-size: 12px; color: var(--cream); }

  /* ═══════════════════════════════
     TOAST
  ═══════════════════════════════ */
  .toast-container { position: fixed; top: 20px; right: 20px; z-index: 9999; display: flex; flex-direction: column; gap: 8px; }
  .toast {
    background: rgba(8,13,26,0.96); border: 2px solid rgba(56,189,248,0.4);
    border-radius: 12px; padding: 12px 18px; font-size: 13px; font-weight: 900;
    min-width: 260px; display: flex; align-items: center; gap: 10px;
    box-shadow: 4px 4px 0 rgba(56,189,248,0.2);
    animation: toastIn 0.35s cubic-bezier(0.34,1.56,0.64,1);
    font-family: var(--font-body); text-transform: uppercase; letter-spacing: 0.5px;
  }
  @keyframes toastIn { from { transform: translateX(80px) rotate(3deg); opacity:0; } to { transform: translateX(0) rotate(0deg); opacity:1; } }
  .toast.success { border-color: var(--teal); box-shadow: 4px 4px 0 rgba(0,150,120,0.3); }
  .toast.error   { border-color: var(--rust2); box-shadow: 4px 4px 0 rgba(180,50,0,0.3); }
  .toast-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
  .toast.success .toast-dot { background: var(--teal);  box-shadow: 0 0 10px var(--teal); }
  .toast.error   .toast-dot { background: var(--rust2); box-shadow: 0 0 10px var(--rust2); }

  .empty { text-align: center; padding: 70px 20px; }
  .empty-icon { font-size: 56px; margin-bottom: 16px; animation: calcFlip 4s ease-in-out infinite; filter: drop-shadow(0 0 14px rgba(56,189,248,0.6)); }
  .empty h3 { font-family: var(--font-display); font-size: 24px; color: var(--sand); text-shadow: 3px 3px 0 rgba(56,189,248,0.3); margin-bottom: 8px; }
  .empty p { font-size: 13px; color: var(--sky); font-weight: 700; text-transform: uppercase; letter-spacing: 1px; opacity: 0.7; }

  .spinner { width: 16px; height: 16px; border: 2.5px solid rgba(8,13,26,0.4); border-top-color: var(--navy); border-radius: 50%; animation: spin 0.5s linear infinite; flex-shrink: 0; }
  @keyframes spin { to { transform: rotate(360deg); } }

  .flex { display: flex; }
  .items-center { align-items: center; }
  .justify-between { justify-content: space-between; }
  .gap-2 { gap: 8px; }
  .gap-3 { gap: 12px; }

  .err-text { color: var(--rust2); font-size: 12px; font-weight: 800; margin-bottom: 14px; text-transform: uppercase; letter-spacing: 0.5px; padding: 8px 12px; background: rgba(255,107,53,0.08); border: 1px solid rgba(255,107,53,0.25); border-radius: 8px; }
`;

// ── Animated Background ───────────────────────────────────────────────────────
function BgScene() {
  // Icons: stone, hammer, calculator, plus, pickaxe, ruler, wrench, gear, house, chart, rock, shovel
  const icons = [
    "🪨","⚒️","🧮","➕","⛏️","📐","🔧","⚙️","🏗️","📊","🪨","⚒️","🧮","➕","⚙️"
  ];
  return (
    <div className="bg-scene">
      {icons.map((icon, i) => (
        <div key={i} className={`float-icon fi-${i+1}`}>{icon}</div>
      ))}
      <div className="pr-1 pulse-ring" />
      <div className="pr-2 pulse-ring" />
      <div className="pr-3 pulse-ring" />
      <div className="pr-4 pulse-ring" />
      <svg className="strata-svg" viewBox="0 0 1440 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,80 C360,120 720,50 1440,90 L1440,600 L0,600 Z" fill="#0f1e3d" opacity="0.9">
          <animate attributeName="d" dur="9s" repeatCount="indefinite"
            values="M0,80 C360,120 720,50 1440,90 L1440,600 L0,600 Z;
                    M0,100 C360,60 720,120 1440,80 L1440,600 L0,600 Z;
                    M0,80 C360,120 720,50 1440,90 L1440,600 L0,600 Z"/>
        </path>
        <path d="M0,190 C480,230 960,160 1440,200 L1440,600 L0,600 Z" fill="#0a1528" opacity="0.9">
          <animate attributeName="d" dur="11s" repeatCount="indefinite"
            values="M0,190 C480,230 960,160 1440,200 L1440,600 L0,600 Z;
                    M0,210 C480,170 960,230 1440,190 L1440,600 L0,600 Z;
                    M0,190 C480,230 960,160 1440,200 L1440,600 L0,600 Z"/>
        </path>
        <path d="M0,310 C360,350 720,280 1440,320 L1440,600 L0,600 Z" fill="#060d1a" opacity="1">
          <animate attributeName="d" dur="13s" repeatCount="indefinite"
            values="M0,310 C360,350 720,280 1440,320 L1440,600 L0,600 Z;
                    M0,330 C360,290 720,350 1440,310 L1440,600 L0,600 Z;
                    M0,310 C360,350 720,280 1440,320 L1440,600 L0,600 Z"/>
        </path>
      </svg>
    </div>
  );
}

// ── API ────────────────────────────────────────────────────────────────────────
const API_BASE = "/api";
function apiCall(endpoint, method = "GET", body = null, token = null) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Token ${token}`;
  return fetch(`${API_BASE}${endpoint}`, { method, headers, body: body ? JSON.stringify(body) : undefined })
    .then(async r => { const d = await r.json().catch(() => ({})); if (!r.ok) throw d; return d; });
}

const METHODS = [
  { value: "terzaghi", label: "Terzaghi" },
  { value: "meyerhof", label: "Meyerhof" },
  { value: "hansen", label: "Hansen" },
  { value: "vesic", label: "Vesic" },
  { value: "general_bearing_capacity", label: "General Bearing Capacity" },
];
const FOOTING_TYPES = [
  { value: "strip", label: "Strip", dims: ["width"] },
  { value: "square", label: "Square", dims: ["width", "length"] },
  { value: "rectangular", label: "Rectangular", dims: ["width", "length"] },
  { value: "circular", label: "Circular", dims: ["diameter"] },
  { value: "mat_foundation", label: "Mat Foundation", dims: ["width", "length"] },
];
const UNIT_WEIGHT_TYPES = ["dry", "saturated", "bulk"];

function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span className="toast-dot" />{t.msg}
        </div>
      ))}
    </div>
  );
}

function AuthScreen({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ username: "", password: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const up = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const submit = async () => {
    setLoading(true); setError("");
    try {
      if (tab === "login") {
        const d = await apiCall("/users/login/", "POST", { username: form.username, password: form.password });
        onLogin(d.token, d.username);
      } else {
        await apiCall("/users/register/", "POST", { username: form.username, password: form.password, email: form.email });
        const d = await apiCall("/users/login/", "POST", { username: form.username, password: form.password });
        onLogin(d.token, d.username);
      }
    } catch (e) { setError(e?.error || e?.username?.[0] || JSON.stringify(e)); }
    finally { setLoading(false); }
  };
  return (
    <div className="auth-wrap">
      <style>{STYLES}</style>
      <BgScene />
      <div className="bg-grid" />
      <div className="scanlines" />
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo-emoji">🧮</span>
          <h2>SOIL BEARING</h2>
          <p>Foundation Analysis System</p>
        </div>
        <div className="auth-tabs">
          <button className={`auth-tab ${tab==="login"?"active":""}`} onClick={()=>setTab("login")}>Sign In</button>
          <button className={`auth-tab ${tab==="register"?"active":""}`} onClick={()=>setTab("register")}>Register</button>
        </div>
        <div className="field"><label>Username</label><input value={form.username} onChange={up("username")} placeholder="username" onKeyDown={e=>e.key==="Enter"&&submit()} /></div>
        {tab==="register" && <div className="field"><label>Email</label><input type="email" value={form.email} onChange={up("email")} placeholder="you@example.com" /></div>}
        <div className="field"><label>Password</label><input type="password" value={form.password} onChange={up("password")} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&submit()} /></div>
        {error && <div className="err-text">⚠ {error}</div>}
        <button className="btn btn-primary btn-full" onClick={submit} disabled={loading}>
          {loading && <span className="spinner" />}
          {tab==="login" ? "🧮 Let's Calculate!" : "✨ Create Account!"}
        </button>
      </div>
    </div>
  );
}

function NewCalculationPage({ token, toast, onDone }) {
  const [form, setForm] = useState({ location:"", depth:"", width:"", length:"", diameter:"", footingType:"strip", method:"terzaghi", safetyFactor:"3", appliedFoundationPressure:"" });
  const [layers, setLayers] = useState([{ layer_number:1, start_depth:"0", end_depth:"2", gamma:"18", cohesion:"0", phi:"30", unit_weight_type:"bulk" }]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const sf = k => e => setForm(f=>({...f,[k]:e.target.value}));
  const footing = FOOTING_TYPES.find(f=>f.value===form.footingType);
  const addLayer = () => { const last=layers[layers.length-1]; setLayers(l=>[...l,{layer_number:l.length+1,start_depth:last?.end_depth||"0",end_depth:"",gamma:"18",cohesion:"0",phi:"30",unit_weight_type:"bulk"}]); };
  const removeLayer = i => setLayers(l=>l.filter((_,idx)=>idx!==i).map((x,idx)=>({...x,layer_number:idx+1})));
  const updateLayer = (i,k,v) => setLayers(l=>l.map((x,idx)=>idx===i?{...x,[k]:v}:x));
  const submit = async () => {
    setLoading(true);
    try {
      const payload = { location:form.location, depth:parseFloat(form.depth), footingType:form.footingType, method:form.method, safetyFactor:parseFloat(form.safetyFactor), soil_layers:layers.map(l=>({ layer_number:l.layer_number, start_depth:parseFloat(l.start_depth), end_depth:parseFloat(l.end_depth), gamma:parseFloat(l.gamma), cohesion:parseFloat(l.cohesion), phi:parseFloat(l.phi), unit_weight_type:l.unit_weight_type })) };
      if (form.appliedFoundationPressure) payload.appliedFoundationPressure = parseFloat(form.appliedFoundationPressure);
      if (footing.dims.includes("width")    && form.width)    payload.width    = parseFloat(form.width);
      if (footing.dims.includes("length")   && form.length)   payload.length   = parseFloat(form.length);
      if (footing.dims.includes("diameter") && form.diameter) payload.diameter = parseFloat(form.diameter);
      const data = await apiCall("/calculations/calculate/", "POST", payload, token);
      setResult(data); toast("🧮 Calculation complete!", "success");
    } catch(e) { toast("⚠ "+(Object.values(e).flat().join("; ")||"Calculation failed"), "error"); }
    finally { setLoading(false); }
  };

  if (result) return <ResultView result={result} token={token} onNew={()=>setResult(null)} onHistory={onDone} />;

  return (
    <div>
      <div className="page-header">
        <h2>⚡ NEW CALC</h2>
        <p>Configure foundation parameters &amp; soil profile</p>
      </div>
      <div className="card">
        <div className="card-title">
          <span style={{display:"flex",alignItems:"center",gap:10}}><span className="card-num">01</span>🏗️ SITE &amp; FOUNDATION</span>
        </div>
        <div className="grid-2">
          <div className="field col-span-2"><label>Location / Site Name</label><input value={form.location} onChange={sf("location")} placeholder="e.g. Site A – North Corner" /></div>
          <div className="field"><label>Footing Type</label><select value={form.footingType} onChange={sf("footingType")}>{FOOTING_TYPES.map(f=><option key={f.value} value={f.value}>{f.label}</option>)}</select></div>
          <div className="field"><label>Method</label><select value={form.method} onChange={sf("method")}>{METHODS.map(m=><option key={m.value} value={m.value}>{m.label}</option>)}</select></div>
          <div className="field"><label>Foundation Depth (m)</label><input type="number" value={form.depth} onChange={sf("depth")} placeholder="1.5" /></div>
          <div className="field"><label>Safety Factor</label><input type="number" value={form.safetyFactor} onChange={sf("safetyFactor")} placeholder="3" /></div>
          {footing?.dims.includes("width")    && <div className="field"><label>Width B (m)</label><input type="number" value={form.width}    onChange={sf("width")}    placeholder="2.0" /></div>}
          {footing?.dims.includes("length")   && <div className="field"><label>Length L (m)</label><input type="number" value={form.length}   onChange={sf("length")}   placeholder="3.0" /></div>}
          {footing?.dims.includes("diameter") && <div className="field"><label>Diameter (m)</label><input type="number" value={form.diameter} onChange={sf("diameter")} placeholder="1.5" /></div>}
          <div className="field"><label>Applied Pressure (kPa) — optional</label><input type="number" value={form.appliedFoundationPressure} onChange={sf("appliedFoundationPressure")} placeholder="leave blank to skip" /></div>
        </div>
      </div>
      <div className="card">
        <div className="card-title">
          <span style={{display:"flex",alignItems:"center",gap:10}}><span className="card-num">02</span>🪨 SOIL LAYERS</span>
          <button className="btn btn-ghost btn-sm" onClick={addLayer}>➕ Add Layer</button>
        </div>
        {layers.map((layer,i)=>(
          <div className="layer-row" key={i}>
            <div className="layer-header">
              <span className="layer-badge">🪨 LAYER {layer.layer_number}</span>
              {layers.length>1 && <button className="btn btn-danger btn-sm" onClick={()=>removeLayer(i)}>✕ Remove</button>}
            </div>
            <div className="layer-grid">
              <div className="field"><label>Start Depth (m)</label><input type="number" value={layer.start_depth} onChange={e=>updateLayer(i,"start_depth",e.target.value)} /></div>
              <div className="field"><label>End Depth (m)</label><input type="number" value={layer.end_depth} onChange={e=>updateLayer(i,"end_depth",e.target.value)} /></div>
              <div className="field"><label>Unit Weight Type</label><select value={layer.unit_weight_type} onChange={e=>updateLayer(i,"unit_weight_type",e.target.value)}>{UNIT_WEIGHT_TYPES.map(t=><option key={t} value={t}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}</select></div>
              <div className="field"><label>γ Gamma (kN/m³)</label><input type="number" value={layer.gamma} onChange={e=>updateLayer(i,"gamma",e.target.value)} /></div>
              <div className="field"><label>c Cohesion (kPa)</label><input type="number" value={layer.cohesion} onChange={e=>updateLayer(i,"cohesion",e.target.value)} /></div>
              <div className="field"><label>φ Friction Angle (°)</label><input type="number" value={layer.phi} onChange={e=>updateLayer(i,"phi",e.target.value)} /></div>
            </div>
          </div>
        ))}
      </div>
      <button className="btn btn-primary btn-full" style={{fontSize:18,padding:16}} onClick={submit} disabled={loading}>
        {loading && <span className="spinner" />}
        {loading ? "CALCULATING..." : "🧮 RUN CALCULATION!"}
      </button>
    </div>
  );
}

function ResultView({ result, token, onNew, onHistory }) {
  const safe = result.builtDecision?.toLowerCase().includes("safe");
  const downloadPDF = () => window.open(`${API_BASE}/calculations/my-calculations/${result.id}/pdf/`, "_blank");
  return (
    <div>
      <div className="page-header flex items-center justify-between">
        <div><h2>📊 RESULTS!</h2><p style={{fontFamily:"var(--font-mono)",fontSize:11,marginTop:4,color:"var(--sky)"}}>{result.location} · {result.method} · SF={result.safetyFactor}</p></div>
        <div className="flex gap-2">
          <button className="btn btn-ghost btn-sm" onClick={onHistory}>📋 History</button>
          <button className="btn btn-ghost btn-sm" onClick={downloadPDF}>⬇ PDF</button>
          <button className="btn btn-primary btn-sm" onClick={onNew}>➕ New</button>
        </div>
      </div>
      {result.builtDecision && (
        <div className={`decision-banner ${safe?"safe":"unsafe"}`}>
          <span className="decision-icon">{safe?"✅":"⚠️"}</span>
          <span>{result.builtDecision}</span>
        </div>
      )}
      <div className="result-grid">
        <div className="result-card highlight"><div className="result-label">🧮 Ultimate Bearing Cap.</div><div className="result-value">{result.ultimate_bearing_capacity?.toFixed(2)}<small>kPa</small></div></div>
        <div className={`result-card ${safe?"good":"bad"}`}><div className="result-label">{safe?"✅":"⚠️"} Safe Bearing Cap.</div><div className="result-value">{result.safe_bearing_capacity?.toFixed(2)}<small>kPa</small></div></div>
        <div className="result-card"><div className="result-label">🛡 Safety Factor</div><div className="result-value">{result.safetyFactor}</div></div>
      </div>
      {(result.Nc||result.Nq||result.Ngamma) && (
        <div className="result-grid">
          <div className="result-card"><div className="result-label">Nc Factor</div><div className="result-value">{result.Nc?.toFixed(3)}</div></div>
          <div className="result-card"><div className="result-label">Nq Factor</div><div className="result-value">{result.Nq?.toFixed(3)}</div></div>
          <div className="result-card"><div className="result-label">Nγ Factor</div><div className="result-value">{result.Ngamma?.toFixed(3)}</div></div>
        </div>
      )}
      <div className="card">
        <div className="card-title"><span style={{display:"flex",alignItems:"center",gap:10}}><span className="card-num">📐</span>PARAMETERS</span></div>
        {[["Footing Type",result.footingType],["Method",result.method],["Depth",result.depth!=null?`${result.depth} m`:null],["Width",result.width!=null?`${result.width} m`:null],["Length",result.length!=null?`${result.length} m`:null],["Diameter",result.diameter!=null?`${result.diameter} m`:null],["Applied Pressure",result.appliedFoundationPressure!=null?`${result.appliedFoundationPressure} kPa`:null],["Selected Layer",result.selected_layer_number!=null?`#${result.selected_layer_number}`:null],["Recommended Depth",result.recommended_foundation_depth!=null?`${result.recommended_foundation_depth} m`:null],["Layer Arrangement",result.layer_arrangement],["Affected Layers",result.affected_layers_count]].filter(([,v])=>v!=null).map(([k,v])=>(
          <div className="info-row" key={k}><span className="key">{k}</span><span className="val">{v}</span></div>
        ))}
      </div>
      {result.soil_layers?.length>0 && (
        <div className="card">
          <div className="card-title"><span style={{display:"flex",alignItems:"center",gap:10}}><span className="card-num">🪨</span>SOIL PROFILE</span></div>
          {result.soil_layers.map(l=>(
            <div className="info-row" key={l.layer_number}>
              <span className="key">Layer {l.layer_number} ({l.start_depth}m→{l.end_depth}m)</span>
              <span className="val mono">γ={l.gamma} · c={l.cohesion} · φ={l.phi}° · {l.unit_weight_type}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function HistoryPage({ token, toast }) {
  const [calcs, setCalcs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  useEffect(()=>{ apiCall("/calculations/my-calculations/","GET",null,token).then(setCalcs).catch(()=>toast("Failed to load history","error")).finally(()=>setLoading(false)); },[]);
  const downloadPDF = id => window.open(`${API_BASE}/calculations/my-calculations/${id}/pdf/`,"_blank");
  const viewDetail = id => apiCall(`/calculations/my-calculations/${id}/`,"GET",null,token).then(setSelected).catch(()=>toast("Failed to load details","error"));
  if (selected) return <ResultView result={selected} token={token} onNew={()=>setSelected(null)} onHistory={()=>setSelected(null)} />;
  return (
    <div>
      <div className="page-header">
        <h2>📋 HISTORY</h2>
        <p>{calcs.length} record{calcs.length!==1?"s":""} found</p>
      </div>
      <div className="table-wrap">
        {loading
          ? <div style={{padding:50,display:"flex",justifyContent:"center"}}><span className="spinner" style={{width:26,height:26,borderWidth:3}}/></div>
          : calcs.length===0
            ? <div className="empty"><div className="empty-icon">🧮</div><h3>Nothing here yet!</h3><p>Run your first analysis to see results</p></div>
            : (
              <table className="history-table">
                <thead><tr><th>📍 Location</th><th>⚙ Method</th><th>🏗 Footing</th><th>q_ult</th><th>q_safe</th><th>Decision</th><th>Date</th><th></th></tr></thead>
                <tbody>
                  {calcs.map(c=>{
                    const isSafe=c.builtDecision?.toLowerCase().includes("safe");
                    return (
                      <tr key={c.id}>
                        <td style={{fontWeight:800}}>{c.location}</td>
                        <td><span className="badge badge-sky">{c.method}</span></td>
                        <td><span className="mono">{c.footingType}</span></td>
                        <td className="mono">{c.ultimate_bearing_capacity?.toFixed(1)??"—"}</td>
                        <td className="mono">{c.safe_bearing_capacity?.toFixed(1)??"—"}</td>
                        <td>{c.builtDecision?<span className={`badge ${isSafe?"badge-teal":"badge-rust"}`}>{c.builtDecision}</span>:"—"}</td>
                        <td className="mono" style={{color:"var(--sky)",fontSize:11,opacity:0.7}}>{new Date(c.created_at).toLocaleDateString()}</td>
                        <td><div className="flex gap-2"><button className="btn btn-ghost btn-sm" onClick={()=>viewDetail(c.id)}>👁</button><button className="btn btn-ghost btn-sm" onClick={()=>downloadPDF(c.id)}>⬇</button></div></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )
        }
      </div>
    </div>
  );
}

export default function App() {
  const [token, setToken] = useState(()=>localStorage.getItem("sbcToken")||"");
  const [username, setUsername] = useState(()=>localStorage.getItem("sbcUser")||"");
  const [page, setPage] = useState("calc");
  const [calcKey, setCalcKey] = useState(0);
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((msg,type="success")=>{ const id=Date.now(); setToasts(t=>[...t,{id,msg,type}]); setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),3500); },[]);
  const handleLogin = (tok,user)=>{ localStorage.setItem("sbcToken",tok); localStorage.setItem("sbcUser",user); setToken(tok); setUsername(user); };
  const handleLogout = ()=>{ localStorage.removeItem("sbcToken"); localStorage.removeItem("sbcUser"); setToken(""); setUsername(""); };

  if (!token) return <><style>{STYLES}</style><AuthScreen onLogin={handleLogin} /></>;

  return (
    <>
      <style>{STYLES}</style>
      <BgScene />
      <div className="bg-grid" />
      <div className="scanlines" />
      <ToastContainer toasts={toasts} />
      <div className="app">
        <aside className="sidebar">
          <div className="sidebar-logo">
            <span className="logo-calc">🧮</span>
            <h1>SOIL BEARING CAPACITY</h1>
            <p>Foundation Analysis</p>
            <span className="version-badge">v1.0 LIVE</span>
          </div>
          <div className="nav-section">
            <div className="nav-label">Tools</div>
            <button className={`nav-item ${page==="calc"?"active":""}`} onClick={()=>{setPage("calc");setCalcKey(k=>k+1);}}>
              <span className="nav-emoji">🧮</span> New Calculation <span className="nav-dot"/>
            </button>
            <button className={`nav-item ${page==="history"?"active":""}`} onClick={()=>setPage("history")}>
              <span className="nav-emoji">📋</span> History <span className="nav-dot"/>
            </button>
          </div>
          <div className="sidebar-footer">
            <div className="user-chip">
              <div className="user-avatar">{username[0]?.toUpperCase()}</div>
              <div style={{flex:1,minWidth:0}}>
                <div className="user-name" style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{username}</div>
                <button className="logout-btn" onClick={handleLogout}>Sign out</button>
              </div>
            </div>
          </div>
        </aside>
        <main className="main">
          {page==="calc" && <NewCalculationPage key={calcKey} token={token} toast={toast} onDone={()=>setPage("history")} />}
          {page==="history" && <HistoryPage token={token} toast={toast} />}
        </main>
      </div>
    </>
  );
}
