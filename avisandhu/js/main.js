// ============================================================
// LegalEdge — Immigration & Global Mobility — shared site behaviour
// ============================================================

// ---- Site contact config (EDIT THESE with your real details) ----
const SITE = {
  whatsappNumber: "919815003740",
  email: "advsidhu.legal@gmail.com",
  phone: "+91 9815003740",
  facebook: "#",
  instagram: "https://www.instagram.com/legaledge_consultation/"
};

const initSite = () => {
  // Footer year
  document.querySelectorAll(".js-year").forEach(el => el.textContent = new Date().getFullYear());

  // Highlight the current page in the nav so people always know where they are
  const currentPage = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("nav.main-nav a.nav-link").forEach(link => {
    const href = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
    if (href && href === currentPage) link.classList.add("active");
    if (currentPage === "" && href === "index.html") link.classList.add("active");
  });

  // Hero slider (home page) — smooth sliding track, auto-rotating, arrows only (no dots)
  const heroSlider = document.querySelector(".hero-slider");
  if (heroSlider) {
    const track = heroSlider.querySelector(".hero-slides-track");
    const slides = Array.from(heroSlider.querySelectorAll(".hero-slide"));
    let active = slides.findIndex(s => s.classList.contains("active"));
    if (active === -1) active = 0;
    let timer = null;
    const copies = Array.from(document.querySelectorAll(".le-copy-slide"));

    const show = (idx) => {
      idx = (idx + slides.length) % slides.length;
      slides[active]?.classList.remove("active");
      active = idx;
      slides[active]?.classList.add("active");
      if (track) track.style.transform = `translateX(-${active * 100}%)`;
      copies.forEach((c, i) => c.classList.toggle("active", i === active));
    };
    const next = () => show(active + 1);
    const prev = () => show(active - 1);
    const restart = () => {
      if (timer) clearInterval(timer);
      timer = setInterval(next, 4000);
    };

    heroSlider.querySelector(".hero-arrow.next")?.addEventListener("click", () => { next(); restart(); });
    heroSlider.querySelector(".hero-arrow.prev")?.addEventListener("click", () => { prev(); restart(); });
    heroSlider.addEventListener("mouseenter", () => timer && clearInterval(timer));
    heroSlider.addEventListener("mouseleave", restart);

    if (slides.length > 1) restart();
  }

  // Blog category filter (blog listing page)
  const blogFilter = document.querySelector(".blog-filter");
  if (blogFilter) {
    const pills = Array.from(blogFilter.querySelectorAll(".blog-filter-pill"));
    const cards = Array.from(document.querySelectorAll("[data-blog-category]"));
    pills.forEach(pill => {
      pill.addEventListener("click", () => {
        pills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        const cat = pill.getAttribute("data-filter");
        cards.forEach(card => {
          card.style.display = (cat === "all" || card.getAttribute("data-blog-category") === cat) ? "" : "none";
        });
      });
    });
  }

  // ---- Image fallback: if any photo fails to load (slow connection, a
  // blocked/rate-limited image host, offline preview, etc.) swap the empty
  // box for a branded icon tile instead of leaving a blank rectangle. ----
  document.querySelectorAll(".photo img").forEach(img => {
    const markFallback = () => {
      const wrap = img.closest(".photo");
      if (wrap) wrap.classList.add("img-fallback");
    };
    if (img.complete && img.naturalWidth === 0) {
      markFallback();
    } else {
      img.addEventListener("error", markFallback, { once: true });
    }
  });

  // Hide any photo that fails to load so the navy background shows instead of a broken icon
  document.querySelectorAll('img:not(.logo-mark)').forEach(img => img.addEventListener('error', () => { img.style.visibility = 'hidden'; }, { once: true }));

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  const scrim = document.querySelector(".nav-scrim");
  if (toggle && nav && scrim) {
    const closeNav = () => { nav.classList.remove("open"); scrim.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); };
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      scrim.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    scrim.addEventListener("click", closeNav);
  }

  // Desktop dropdown positioning — anchor each dropdown to its trigger link
  // in viewport coordinates so it always renders outside the nav bar instead
  // of getting clipped by the nav's horizontal-scroll safety net.
  document.querySelectorAll("li.has-drop").forEach(li => {
    const link = li.querySelector(":scope > a.nav-link");
    const dropdown = li.querySelector(":scope > .dropdown");
    if (!link || !dropdown) return;
    dropdown.removeAttribute("style");
  });

  // Mobile dropdown expand (tap to open submenu instead of hover)
  document.querySelectorAll("li.has-drop > a.nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth <= 980) {
        e.preventDefault();
        link.parentElement.classList.toggle("open");
      }
    });
  });

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(item => {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      item.closest(".faq-list")?.querySelectorAll(".faq-item.open").forEach(other => {
        if (other !== item) { other.classList.remove("open"); other.querySelector(".faq-a").style.maxHeight = null; }
      });
      item.classList.toggle("open", !isOpen);
      q.setAttribute("aria-expanded", String(!isOpen));
      a.style.maxHeight = !isOpen ? a.scrollHeight + "px" : null;
    });
  });

  // FAQ search filter (if present on page)
  const faqSearch = document.querySelector(".js-faq-search");
  if (faqSearch) {
    faqSearch.addEventListener("input", () => {
      const term = faqSearch.value.trim().toLowerCase();
      document.querySelectorAll(".faq-item").forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(term) ? "" : "none";
      });
    });
  }

  // Populate WhatsApp / email / phone links site-wide
  document.querySelectorAll(".js-wa-link").forEach(a => {
    const msg = a.getAttribute("data-msg") || "Hi LegalEdge, I'd like free guidance for my study/visa plans.";
    a.href = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll(".js-email-link").forEach(a => {
    a.href = `mailto:${SITE.email}`;
  });
  document.querySelectorAll(".js-phone-link").forEach(a => {
    a.href = `tel:${SITE.phone.replace(/\s+/g,"")}`;
  });
  document.querySelectorAll(".js-phone-text").forEach(el => el.textContent = SITE.phone);
  document.querySelectorAll(".js-email-text").forEach(el => el.textContent = SITE.email);

  // Enquiry form: Legal / Visa switch shows only the fields that apply
  document.querySelectorAll(".js-enquiry-form").forEach(form => {
    const groups = form.querySelectorAll("[data-practice]");
    const sync = () => {
      const v = form.querySelector('input[name="practice"]:checked')?.value;
      groups.forEach(g => {
        const on = g.dataset.practice === v;
        g.hidden = !on;
        g.querySelectorAll("input,select,textarea").forEach(i => { i.disabled = !on; });
      });
    };
    form.querySelectorAll('input[name="practice"]').forEach(r => r.addEventListener("change", sync));
    const pre = new URLSearchParams(location.search).get("practice");
    const want = pre === "legal" ? "Legal Services" : pre === "visa" ? "Visa Services" : null;
    if (want) { const r = form.querySelector(`input[name="practice"][value="${want}"]`); if (r) r.checked = true; }
    sync();
  });

  // Build the same formatted enquiry for email and WhatsApp.
  document.querySelectorAll(".js-enquiry-form").forEach(form => {
    const getEnquiry = () => {
      const data = Object.fromEntries(new FormData(form).entries());
      const subjectName = `${data.first_name || ""} ${data.last_name || ""}`.replace(/[\r\n]+/g, " ").trim();
      const subject = `Enquiry${data.practice ? ` - ${data.practice}` : ""}${subjectName ? ` from ${subjectName}` : ""}`;
      const labels = {
        email: "Email",
        mobile: "Mobile",
        legal_service: "Legal service needed",
        legal_country: "Country concerned",
        has_refusal_letter: "Refusal letter",
        visa_type: "Visa type",
        preferred_country: "Preferred country"
      };
      const details = Object.entries(data)
        .filter(([key, value]) => value && !["consent", "first_name", "last_name", "message", "practice"].includes(key))
        .map(([key, value]) => `${labels[key] || key.replace(/_/g, " ")}: ${value}`);
      const body = [
        "Hello LegalEdge Team,",
        "",
        "I would like to enquire about your services.",
        "",
        `Name: ${[data.first_name, data.last_name].filter(Boolean).join(" ")}`,
        ...details,
        "",
        "Message:",
        data.message?.trim() || "No additional message provided.",
        "",
        "Thank you."
      ].join("\n");
      return { subject, body };
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { subject, body } = getEnquiry();
      const status = form.querySelector(".js-form-status");
      if (status) status.textContent = "Opening your email app with your enquiry and message. Press Send there to email our team.";
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    form.querySelector(".js-whatsapp-submit")?.addEventListener("click", () => {
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const { body } = getEnquiry();
      const status = form.querySelector(".js-form-status");
      if (status) status.textContent = "Opening WhatsApp with your enquiry message.";
      window.open(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    });
  });

  // Floating social stack: always visible with direct platform links
  const stack = document.querySelector(".float-stack");
  if (stack) {
    document.querySelectorAll(".social-float.fb").forEach(a => a.href = SITE.facebook);
    document.querySelectorAll(".social-float.ig").forEach(a => a.href = SITE.instagram);
  }
  const formMessage = document.querySelector("#form-float-message");
  const dismissFormMessage = document.querySelector(".js-dismiss-form-message");
  const formIcon = document.querySelector(".form-float-icon");
  if (formMessage && dismissFormMessage && formIcon) {
    dismissFormMessage.addEventListener("click", () => {
      formMessage.hidden = true;
      formIcon.removeAttribute("aria-describedby");
      formIcon.focus();
    });
  }
  // Footer social icons
  document.querySelectorAll(".js-social-fb").forEach(a => { a.href = SITE.facebook; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll(".js-social-ig").forEach(a => { a.href = SITE.instagram; a.target = "_blank"; a.rel = "noopener"; });

  // Reveal sections as they enter the viewport so the page feels lighter and more intentional.
  const revealItems = document.querySelectorAll(".reveal, .reveal-stagger");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });
    revealItems.forEach(el => revealObserver.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add("in-view"));
  }

  // Process route: when the visitor reaches the section, a plane flies the route and each stop "lands" as it arrives
  const rmWrap = document.querySelector(".rm-wrap");
  if (rmWrap) {
    const draw = rmWrap.querySelector(".rm-draw");
    const plane = rmWrap.querySelector(".rm-plane");
    const nodes = Array.from(rmWrap.querySelectorAll(".rm-node"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = () => window.matchMedia("(min-width: 901px)").matches;

    const showAll = () => {
      rmWrap.classList.add("in-view", "rm-done", "rm-end-on");
      nodes.forEach(n => n.classList.add("reached"));
    };

    const fly = () => {
      if (!isDesktop() || reducedMotion || !draw || !draw.getTotalLength) { showAll(); return; }
      const len = draw.getTotalLength();
      const rect = rmWrap.getBoundingClientRect();
      const sx = rect.width / 1000, sy = rect.height / 520;
      // path length at which each stop sits (path x only moves forward)
      const stops = nodes.map(n => {
        const xTarget = parseFloat(getComputedStyle(n).getPropertyValue("--x")) * 10;
        let lo = 0, hi = len;
        for (let i = 0; i < 28; i++) { const mid = (lo + hi) / 2; if (draw.getPointAtLength(mid).x < xTarget) lo = mid; else hi = mid; }
        return hi;
      });
      rmWrap.classList.add("rm-go");
      if (plane) plane.classList.add("fly");
      const D = 4200, t0 = performance.now();
      const ease = x => 0.5 - Math.cos(Math.PI * x) / 2;
      const step = now => {
        const k = Math.min(1, (now - t0) / D), p = ease(k), L = p * len;
        draw.style.strokeDashoffset = String(1 - p);
        if (plane) {
          const pt = draw.getPointAtLength(L), pt2 = draw.getPointAtLength(Math.min(len, L + 1));
          const ang = Math.atan2((pt2.y - pt.y) * sy, (pt2.x - pt.x) * sx);
          plane.style.transform = `translate(${pt.x * sx - 17}px, ${pt.y * sy - 17}px) rotate(${ang + Math.PI / 2}rad)`;
        }
        nodes.forEach((n, i) => { if (L >= stops[i] - 4) n.classList.add("reached"); });
        if (k < 1) requestAnimationFrame(step);
        else {
          rmWrap.classList.add("rm-end-on");
          if (plane) plane.classList.remove("fly");
        }
      };
      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const rmObs = new IntersectionObserver((entries, o) => {
        entries.forEach(en => {
          // tall (mobile) layouts can never reach 50% visible, so also accept 40% of the screen height
          if (!en.isIntersecting || (en.intersectionRatio < 0.5 && en.intersectionRect.height < window.innerHeight * 0.4)) return;
          o.disconnect();
          if (isDesktop() && !reducedMotion) fly(); else showAll();
        });
      }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5] });
      rmObs.observe(rmWrap);
    } else {
      showAll();
    }
  }

  const animateCounters = () => {
    document.querySelectorAll("[data-count]").forEach(el => {
      if (el.dataset.countStarted === "true") return;
      const raw = el.getAttribute("data-count");
      if (!raw) return;

      el.dataset.countStarted = "true";
      const target = Number(raw);
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 1800;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-IN") + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    });
  };

  const impactStrip = document.querySelector(".impact-strip");
  if (impactStrip && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      animateCounters();
      observer.disconnect();
    }, { threshold: 0.25 });
    counterObserver.observe(impactStrip);
  } else if (!impactStrip) {
    animateCounters();
  }

  // ---------- Extra effects ----------
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Auto-reveal: add reveal classes to common blocks so every page animates on scroll
  const autoSel = ".card,.pic,.dest-card,.blog-card,.testi-card,.office-card,.feature-card,.stat-mini,.why-row,.faq-item,.form-card,.cta-banner,.blog-featured,.about-values article,.about-timeline article,.about-principles > div,.step-simple,.gallery-strip .photo,.legal-why-list li,.service-proof-card,.rv-card,.route-map li,.journey li,.process-step";
  const motionCards = new Set(document.querySelectorAll(autoSel));
  document.querySelectorAll("[class]").forEach(el => {
    if (Array.from(el.classList).some(name => name.endsWith("-card") && name !== "rm-card")) motionCards.add(el);
  });
  motionCards.forEach(el => {
    el.classList.add("fx-motion-card");
    if (el.closest(".reveal-stagger") || el.classList.contains("fx-reveal")) return;
    el.classList.add("fx-reveal");
  });
  const fxItems = document.querySelectorAll(".fx-reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const fxObs = new IntersectionObserver((entries, o) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const sibs = en.target.parentElement ? Array.from(en.target.parentElement.children).filter(c => c.classList.contains("fx-reveal")) : [];
        const idx = Math.max(0, sibs.indexOf(en.target));
        en.target.style.transitionDelay = Math.min(idx, 6) * 70 + "ms";
        en.target.classList.add("fx-in");
        o.unobserve(en.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px" });
    fxItems.forEach(el => fxObs.observe(el));
  } else {
    fxItems.forEach(el => el.classList.add("fx-in"));
  }

  // Header shadow on scroll + hero parallax
  const header = document.querySelector(".site-header");
  const heroBg = document.querySelector(".hero-bg img");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header && header.classList.toggle("scrolled", y > 20);
      if (heroBg && !reduce && y < 900) heroBg.style.transform = `translate3d(0,${y * 0.18}px,0) scale(1.06)`;
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

};

// Scroll progress bar + header state
(function(){
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(bar));
  const upd = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ")";
  };
  window.addEventListener("scroll", upd, { passive: true });
})();

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSite, { once: true });
} else {
  initSite();
}

;(function(){
  var s=document.querySelectorAll('.hr-slide'),i=0;
  for(var j=0;j<s.length;j++){if(s[j].classList.contains('on')){i=j;break;}}
  if(s.length<2||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  setInterval(function(){
    s[i].classList.remove('on');i=(i+1)%s.length;s[i].classList.add('on');
  },5000);
})();

;(function(){
  var t=document.querySelectorAll('.hr-slide'),b=document.querySelectorAll('.hr-bg');
  if(!t.length)return;
  new MutationObserver(function(){t.forEach(function(x,i){if(b[i])b[i].classList.toggle('on',x.classList.contains('on'));});})
    .observe(document.querySelector('.hr-stack'),{subtree:true,attributes:true,attributeFilter:['class']});
})();
