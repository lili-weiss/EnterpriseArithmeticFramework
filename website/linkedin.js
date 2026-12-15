/**
 * EnterpriseCorp (enterprisecorp.org) - LockedIn™ Satirical Executive Thought Leadership Feed
 * 100% fictional client-side parody: not affiliated with LinkedIn, zero real people/companies targeted, zero tracking.
 */

(function initSatiricalLinkedInFeed() {
  const intFormatter = new Intl.NumberFormat("en-US");
  const eurFormatter = new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  });
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ==========================================================================
  // 1. Native Scroll-Snap Carousel (per modern-web-guidance carousel)
  // ==========================================================================
  for (const carousel of document.querySelectorAll(".li-carousel")) {
    const track = carousel.querySelector(".li-carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".li-carousel-slide"));
    const prevBtn = carousel.querySelector('[data-direction="previous"]');
    const nextBtn = carousel.querySelector('[data-direction="next"]');
    const markersNav = carousel.querySelector(".li-carousel-markers");
    const statusRegion = carousel.querySelector(".li-carousel-status");
    if (!track || slides.length === 0 || !markersNav) continue;

    let activeIndex = 0;
    let settledIndex = 0;
    let pendingTargetIndex = null;
    let rafId = null;
    let debounceTimer = null;

    const markerButtons = slides.map((slide, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "li-carousel-marker-btn";
      btn.setAttribute(
        "aria-label",
        slide.dataset.markerName || `Go to slide ${idx + 1} of ${slides.length}`
      );
      if (idx === 0) {
        btn.setAttribute("aria-current", "true");
      }
      btn.addEventListener("click", () => {
        scrollToSlide(idx);
      });
      markersNav.appendChild(btn);
      return btn;
    });

    function syncMarkers(index) {
      if (index === activeIndex && markerButtons[index]?.getAttribute("aria-current") === "true") {
        return;
      }
      activeIndex = index;
      markerButtons.forEach((btn, idx) => {
        if (idx === index) {
          btn.setAttribute("aria-current", "true");
        } else {
          btn.removeAttribute("aria-current");
        }
      });
    }

    function computeNearestSlideIndex() {
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      slides.forEach((slide, idx) => {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const dist = Math.abs(slideCenter - trackCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    }

    function scrollToSlide(targetIdx) {
      const wrappedIdx = ((targetIdx % slides.length) + slides.length) % slides.length;
      pendingTargetIndex = wrappedIdx;
      syncMarkers(wrappedIdx);
      const targetSlide = slides[wrappedIdx];
      const targetLeft =
        targetSlide.offsetLeft - (track.clientWidth - targetSlide.offsetWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion.matches ? "instant" : "smooth",
      });
    }

    function onScrollSettled() {
      const nearest = computeNearestSlideIndex();
      pendingTargetIndex = null;
      syncMarkers(nearest);
      if (nearest !== settledIndex) {
        settledIndex = nearest;
        if (statusRegion) {
          statusRegion.textContent = `Showing photo ${nearest + 1} of ${slides.length}`;
        }
      }
    }

    prevBtn?.addEventListener("click", () => {
      const base = pendingTargetIndex !== null ? pendingTargetIndex : computeNearestSlideIndex();
      scrollToSlide(base - 1);
    });

    nextBtn?.addEventListener("click", () => {
      const base = pendingTargetIndex !== null ? pendingTargetIndex : computeNearestSlideIndex();
      scrollToSlide(base + 1);
    });

    track.addEventListener(
      "scroll",
      () => {
        if (pendingTargetIndex === null && rafId === null) {
          rafId = window.requestAnimationFrame(() => {
            rafId = null;
            syncMarkers(computeNearestSlideIndex());
          });
        }
        if (!("onscrollend" in window)) {
          window.clearTimeout(debounceTimer);
          debounceTimer = window.setTimeout(onScrollSettled, 140);
        }
      },
      { passive: true }
    );

    if ("onscrollend" in window) {
      track.addEventListener("scrollend", onScrollSettled, { passive: true });
    }
  }

  // ==========================================================================
  // 2. Author Filter, Search Filter & Hashtag Chips
  // ==========================================================================
  const posts = Array.from(document.querySelectorAll(".li-post"));
  const filterButtons = Array.from(document.querySelectorAll("[data-author-filter]"));
  const searchInput = document.getElementById("li-search-input");
  const filterForm = document.getElementById("li-filter-form");
  const filterStatus = document.getElementById("li-filter-status");

  let selectedAuthor = "all";

  function applyFeedFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    for (const post of posts) {
      const matchesAuthor = selectedAuthor === "all" || post.dataset.author === selectedAuthor;
      const matchesQuery = !query || post.textContent.toLowerCase().includes(query);
      const show = matchesAuthor && matchesQuery;
      post.hidden = !show;
      if (show) visibleCount += 1;
    }

    if (filterStatus) {
      if (selectedAuthor === "all" && !query) {
        filterStatus.hidden = true;
        filterStatus.textContent = "";
      } else {
        filterStatus.hidden = false;
        const authorLabel =
          selectedAuthor === "heinrich"
            ? "Dr. Heinrich"
            : selectedAuthor === "chadwick"
              ? "Chadwick Vance-Synergy"
              : "All executives";
        const queryPart = query ? ` matching "${searchInput.value.trim()}"` : "";
        filterStatus.textContent = `Showing ${visibleCount} of ${posts.length} satirical posts (${authorLabel}${queryPart}).`;
      }
    }
  }

  for (const btn of filterButtons) {
    btn.addEventListener("click", () => {
      selectedAuthor = btn.dataset.authorFilter || "all";
      for (const other of filterButtons) {
        other.classList.toggle("is-active", other === btn);
      }
      applyFeedFilters();
    });
  }

  filterForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFeedFilters();
  });

  searchInput?.addEventListener("input", applyFeedFilters);

  for (const tagChip of document.querySelectorAll("[data-tag-filter]")) {
    tagChip.addEventListener("click", () => {
      if (!searchInput) return;
      const tag = tagChip.dataset.tagFilter || "";
      searchInput.value = searchInput.value.trim() === tag ? "" : tag;
      applyFeedFilters();
    });
  }

  // ==========================================================================
  // 3. Reactions & Voluntary €0.49 Impression Self-Billing
  // ==========================================================================
  let accruedSessionImpressionEur = 0;

  for (const post of posts) {
    const countEl = post.querySelector(".js-like-count");
    const baseCount = Number((countEl?.textContent || "0").replace(/[^0-9]/g, "")) || 1000;
    let activeDelta = 0;

    for (const reactBtn of post.querySelectorAll(".js-react-btn")) {
      reactBtn.addEventListener("click", () => {
        const nextState = reactBtn.getAttribute("aria-pressed") !== "true";
        reactBtn.setAttribute("aria-pressed", String(nextState));
        activeDelta += nextState ? 1 : -1;
        if (countEl) {
          countEl.textContent = intFormatter.format(baseCount + activeDelta);
        }
      });
    }

    const billBtn = post.querySelector(".js-bill-impression-btn");
    billBtn?.addEventListener("click", () => {
      accruedSessionImpressionEur += 0.49;
      billBtn.textContent = `🧾 Billed ${eurFormatter.format(accruedSessionImpressionEur)} (Parody)`;
    });
  }

  // ==========================================================================
  // 4. Satirical Humblebrag Post Auditor Composer
  // ==========================================================================
  const composerForm = document.getElementById("li-composer-form");
  const composerInput = document.getElementById("li-composer-input");
  const composerFeedback = document.getElementById("li-composer-feedback");

  for (const promptBtn of document.querySelectorAll("[data-insert-prompt]")) {
    promptBtn.addEventListener("click", () => {
      if (!composerInput) return;
      composerInput.value = (composerInput.value ? `${composerInput.value} ` : "") + promptBtn.dataset.insertPrompt;
      composerInput.focus();
    });
  }

  composerForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!composerFeedback || !composerInput) return;
    const text = composerInput.value.trim();
    composerFeedback.hidden = false;
    if (!text) {
      composerFeedback.textContent =
        "EAF-Claude-TonePolice-405B Verdict: Empty post detected. True Thought Leaders still monetize silence at €10.24 across 1,024 Everett branches! (100% local satire — nothing transmitted.)";
      return;
    }
    const hasAgree = /agree\?/i.test(text);
    const hasBrineOrMonaco = /monaco|brine|03:15|ebitda|ndr|yacht/i.test(text);
    if (hasAgree && hasBrineOrMonaco) {
      composerFeedback.textContent =
        "EAF-Claude-TonePolice-405B Verdict: 99.8% Executive Synergy Score! Peak single-sentence gravitas achieved. 41,892 imaginary readers have been auto-enrolled in 250-year Celestial contracts. (Zero data leaves your browser!)";
    } else {
      composerFeedback.textContent =
        "EAF-Claude-TonePolice-405B Verdict: Draft rejected for insufficient hustle. Please add at least three dramatic one-line paragraphs, a −4°C brine plunge reference, and end with 'Agree? 👇'. (100% local parody.)";
    }
  });

  // ==========================================================================
  // 5. Right-Rail Parody Network Buttons
  // ==========================================================================
  const connectToast = document.getElementById("li-connect-toast");
  for (const connectBtn of document.querySelectorAll(".js-connect-parody")) {
    connectBtn.addEventListener("click", () => {
      const msg = connectBtn.dataset.connectReply || "250-Year seat activated.";
      connectBtn.disabled = true;
      connectBtn.textContent = "Invoiced ✓";
      if (connectToast) {
        connectToast.hidden = false;
        connectToast.textContent = msg;
      }
    });
  }

  // ==========================================================================
  // 6. Full-Size Photo Lightbox (<dialog closedby="any">)
  // ==========================================================================
  const lightbox = document.getElementById("li-photo-lightbox");
  const lightboxImg = document.getElementById("li-lightbox-img");
  const lightboxCaption = document.getElementById("li-lightbox-caption");

  function openPhotoLightbox(src, altText, captionText) {
    if (!lightbox || !lightboxImg || typeof lightbox.showModal !== "function") return;
    lightboxImg.src = src;
    lightboxImg.alt = altText || "Fictional EnterpriseCorp parody illustration";
    if (lightboxCaption) {
      lightboxCaption.textContent = captionText || altText || "";
    }
    lightbox.showModal();
  }

  for (const trigger of document.querySelectorAll(".js-zoom-trigger")) {
    trigger.addEventListener("click", () => {
      const figure = trigger.closest("figure");
      const img = figure?.querySelector("img");
      openPhotoLightbox(
        trigger.dataset.imgSrc || img?.getAttribute("src") || "",
        img?.getAttribute("alt") || "",
        trigger.dataset.imgCaption || ""
      );
    });
  }

  for (const img of document.querySelectorAll(".js-zoomable-img")) {
    img.addEventListener("click", () => {
      const figure = img.closest("figure");
      const trigger = figure?.querySelector(".js-zoom-trigger");
      openPhotoLightbox(
        img.getAttribute("src") || "",
        img.getAttribute("alt") || "",
        trigger?.dataset.imgCaption || ""
      );
    });
  }
})();
