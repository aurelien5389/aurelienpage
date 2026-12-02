/* aurelienpage.fr - Widget chatbot
 * Bulle de chat + panneau, branché sur la route /api/chat du site (Claude, consignes dans lib/chatbot-consignes.ts).
 * Historique de la conversation gardé le temps de la session du navigateur.
 * Inclus via next/script dans app/layout.tsx (src="/chatbot.js").
 */
(function () {
  'use strict';

  var API_URL = '/api/chat';
  var ACCUEIL = "Bonjour ! Je suis l'assistant d'Aurélien Page, consultant SEO, GEO et SEA à Laval et Rennes. Une question sur Google, sur la visibilité dans ChatGPT ou sur Google Ads ? Je vous réponds.";

  var historique = [];
  try { historique = JSON.parse(sessionStorage.getItem('ap-chat-historique') || '[]'); } catch (e) { historique = []; }
  function memoriser() {
    historique = historique.slice(-20);
    try { sessionStorage.setItem('ap-chat-historique', JSON.stringify(historique)); } catch (e) { /* stockage indisponible */ }
  }

  // --- Styles (charte aurelienpage : navy #14263A, cyan #0B6E8C, off-white) ---
  // Bulle réduite (48 px) près du bord. Sous 1 024 px, elle remonte au-dessus de la barre d'action mobile
  // quand celle-ci est visible (<html data-barre-mobile="visible">, posé par components/MobileCta.tsx).
  // Partout, elle s'efface tant qu'un lien, un bouton ou un champ se trouve dessous (voir eviterBoutons).
  // Sous 480 px, elle reste masquée tant que le premier écran est à l'écran (même déclencheur que la barre mobile :
  // bouton [data-cta-principal] pas encore dépassé, ou 400 px de défilement sans lui) : elle ne cache jamais
  // la ligne de réassurance ni les boutons du héros. Elle y est aussi un peu plus petite (44 px).
  var css = ''
    + '.ap-chat-bulle{position:fixed;bottom:16px;right:16px;width:48px;height:48px;border-radius:50%;background:#14263A;border:2px solid #FFCF3F;cursor:pointer;box-shadow:0 6px 18px rgba(20,38,58,.3);display:flex;align-items:center;justify-content:center;z-index:9998;transition:transform .15s ease,bottom .3s cubic-bezier(.22,1,.36,1),opacity .2s ease,visibility .2s}'
    + '.ap-chat-bulle:hover{transform:translateY(-2px)}'
    + '.ap-chat-bulle svg{width:24px;height:24px;fill:#FFCF3F}'
    + '.ap-chat-bulle.ap-chat-efface{opacity:0;visibility:hidden;pointer-events:none}'
    + '@media(max-width:479px){.ap-chat-bulle{width:44px;height:44px;right:12px;bottom:12px}.ap-chat-bulle svg{width:22px;height:22px}}'
    + '@media(max-width:1023px){html[data-barre-mobile="visible"] .ap-chat-bulle{bottom:calc(84px + env(safe-area-inset-bottom))}html[data-barre-mobile="visible"] .ap-chat-panneau{bottom:calc(144px + env(safe-area-inset-bottom))}}'
    + '.ap-chat-panneau{position:fixed;bottom:76px;right:16px;width:360px;max-width:calc(100vw - 32px);height:520px;max-height:calc(100vh - 170px);background:#fff;border-radius:16px;box-shadow:0 20px 50px rgba(15,27,45,.3);display:none;flex-direction:column;overflow:hidden;z-index:9999;font-family:Inter,system-ui,sans-serif}'
    + '.ap-chat-panneau.est-ouvert{display:flex}'
    + '.ap-chat-entete{background:#14263A;color:#F5F8FA;padding:16px 18px;font-family:"Space Grotesk",Inter,sans-serif}'
    + '.ap-chat-entete strong{display:block;font-size:15px;font-weight:600}'
    + '.ap-chat-entete span{font-size:12px;color:#9BE0EF}'
    + '.ap-chat-fil{flex:1;overflow-y:auto;padding:16px;background:#F5F8FA;display:flex;flex-direction:column;gap:10px}'
    + '.ap-msg{max-width:80%;padding:10px 13px;border-radius:14px;font-size:13.5px;line-height:1.45;white-space:pre-wrap;word-wrap:break-word}'
    + '.ap-msg a{text-decoration:underline}'
    + '.ap-msg-bot{align-self:flex-start;background:#fff;color:#14263A;border:1px solid #d7e0ea;border-bottom-left-radius:4px}'
    + '.ap-msg-bot a{color:#0077a3}'
    + '.ap-msg-user{align-self:flex-end;background:#14263A;color:#F5F8FA;border-bottom-right-radius:4px}'
    + '.ap-msg-user a{color:#7ad8ee}'
    + '.ap-chat-pied{display:flex;gap:8px;padding:12px;border-top:1px solid #d7e0ea;background:#fff}'
    + '.ap-chat-pied input{flex:1;border:1px solid #d7e0ea;border-radius:10px;padding:10px 12px;font-size:13.5px;font-family:inherit;outline:none;color:#14263A}'
    + '.ap-chat-pied input:focus{border-color:#0B6E8C}'
    + '.ap-chat-pied button{background:#FFCF3F;color:#14263A;border:none;border-radius:10px;width:42px;cursor:pointer;display:flex;align-items:center;justify-content:center}'
    + '.ap-chat-pied button:disabled{opacity:.5;cursor:default}'
    + '.ap-chat-pied button svg{width:18px;height:18px;fill:#14263A}'
    + '.ap-points{align-self:flex-start;background:#fff;border:1px solid #d7e0ea;border-radius:14px;padding:12px 14px}'
    + '.ap-points span{display:inline-block;width:6px;height:6px;margin:0 2px;background:#415468;border-radius:50%;animation:ap-pulse 1.2s infinite}'
    + '.ap-points span:nth-child(2){animation-delay:.2s}.ap-points span:nth-child(3){animation-delay:.4s}'
    + '@keyframes ap-pulse{0%,60%,100%{opacity:.3}30%{opacity:1}}';

  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var bulle = document.createElement('button');
  bulle.className = 'ap-chat-bulle';
  bulle.setAttribute('aria-label', 'Ouvrir le chat');
  bulle.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/></svg>';

  var panneau = document.createElement('div');
  panneau.className = 'ap-chat-panneau';
  panneau.innerHTML = ''
    + '<div class="ap-chat-entete"><strong>Assistant · Aurélien Page</strong><span>SEO · GEO · SEA · Laval et Rennes</span></div>'
    + '<div class="ap-chat-fil" id="ap-fil"></div>'
    + '<form class="ap-chat-pied" id="ap-form">'
    + '<input id="ap-input" type="text" placeholder="Votre message..." autocomplete="off" />'
    + '<button type="submit" id="ap-send" aria-label="Envoyer"><svg viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button>'
    + '</form>';

  document.body.appendChild(bulle);
  document.body.appendChild(panneau);

  var fil = panneau.querySelector('#ap-fil');
  var form = panneau.querySelector('#ap-form');
  var input = panneau.querySelector('#ap-input');
  var sendBtn = panneau.querySelector('#ap-send');
  var accueilAffiche = false;

  function escapeHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function liens(s) { return s.replace(/(https?:\/\/[^\s<]*[^\s<.,;:!?)»])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>'); }
  function ajouterMessage(texte, qui) {
    var div = document.createElement('div');
    div.className = 'ap-msg ap-msg-' + qui;
    div.innerHTML = liens(escapeHtml(texte));
    fil.appendChild(div);
    fil.scrollTop = fil.scrollHeight;
  }
  function pointsAttente(actif) {
    var existant = fil.querySelector('.ap-points');
    if (actif && !existant) {
      var p = document.createElement('div');
      p.className = 'ap-points';
      p.innerHTML = '<span></span><span></span><span></span>';
      fil.appendChild(p);
      fil.scrollTop = fil.scrollHeight;
    } else if (!actif && existant) { existant.remove(); }
  }

  bulle.addEventListener('click', function () {
    panneau.classList.toggle('est-ouvert');
    if (panneau.classList.contains('est-ouvert')) {
      if (!accueilAffiche) {
        ajouterMessage(ACCUEIL, 'bot');
        historique.forEach(function (m) { ajouterMessage(m.content, m.role === 'user' ? 'user' : 'bot'); });
        accueilAffiche = true;
      }
      input.focus();
    }
  });

  // La bulle ne recouvre jamais un élément cliquable : si un lien, un bouton ou un champ passe dessous
  // (défilement, redimensionnement, barre mobile), elle s'efface jusqu'à ce que la place soit libre.
  var INTERACTIFS = 'a[href],button,input,select,textarea,label,summary,[role="button"],[tabindex]:not([tabindex="-1"])';
  var verifPrevue = false;
  // Premier écran encore visible sur petit écran (moins de 480 px de large)
  function herosVisible() {
    if (window.innerWidth >= 480) return false;
    var principal = document.querySelector('[data-cta-principal]');
    if (principal) return principal.getBoundingClientRect().bottom >= 0;
    return window.scrollY <= 400;
  }
  function eviterBoutons() {
    verifPrevue = false;
    if (panneau.classList.contains('est-ouvert') || document.activeElement === bulle) {
      bulle.classList.remove('ap-chat-efface');
      return;
    }
    if (herosVisible()) {
      bulle.classList.add('ap-chat-efface');
      return;
    }
    var r = bulle.getBoundingClientRect();
    if (!r.width) return;
    var points = [
      [r.left + r.width / 2, r.top + r.height / 2],
      [r.left + 4, r.top + 4], [r.right - 4, r.top + 4],
      [r.left + 4, r.bottom - 4], [r.right - 4, r.bottom - 4]
    ];
    var gene = points.some(function (pt) {
      var pile = document.elementsFromPoint(pt[0], pt[1]);
      for (var i = 0; i < pile.length; i++) {
        var el = pile[i];
        if (el === bulle || bulle.contains(el) || panneau.contains(el)) continue;
        return !!(el.closest && el.closest(INTERACTIFS));
      }
      return false;
    });
    bulle.classList.toggle('ap-chat-efface', gene);
  }
  function prevoirVerif() {
    if (verifPrevue) return;
    verifPrevue = true;
    requestAnimationFrame(eviterBoutons);
  }
  window.addEventListener('scroll', prevoirVerif, { passive: true });
  window.addEventListener('resize', prevoirVerif);
  // La barre mobile apparaît ou disparaît : nouvelle vérification une fois la bulle déplacée
  if ('MutationObserver' in window) {
    new MutationObserver(function () { setTimeout(prevoirVerif, 350); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-barre-mobile'] });
  }
  // Navigation côté client (Next.js) : le titre de la page change, on revérifie une fois la nouvelle page affichée
  if ('MutationObserver' in window) {
    new MutationObserver(function () { setTimeout(prevoirVerif, 350); })
      .observe(document.head, { childList: true, subtree: true, characterData: true });
  }
  bulle.addEventListener('blur', prevoirVerif);
  bulle.addEventListener('click', prevoirVerif);
  setTimeout(prevoirVerif, 500);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var message = input.value.trim();
    if (!message) return;
    ajouterMessage(message, 'user');
    historique.push({ role: 'user', content: message.slice(0, 1500) });
    memoriser();
    input.value = '';
    sendBtn.disabled = true;
    pointsAttente(true);

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: historique })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        pointsAttente(false);
        var reply = (data && data.reply) || "Désolé, je n'ai pas pu répondre. Écrivez-moi via https://aurelienpage.fr/contact";
        ajouterMessage(reply, 'bot');
        historique.push({ role: 'assistant', content: reply.slice(0, 1500) });
        memoriser();
      })
      .catch(function () {
        pointsAttente(false);
        historique.pop();
        memoriser();
        ajouterMessage("Petit souci technique. Écrivez-moi via https://aurelienpage.fr/contact, je reviens vers vous vite.", 'bot');
      })
      .finally(function () { sendBtn.disabled = false; input.focus(); });
  });
})();
