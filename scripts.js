/* ============================================
   BarberConnect Pro — Landing Page Scripts
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  // === CUSTOM SCISSORS CURSOR ===
  const cursorEl = document.getElementById("cursorScissors");
  const trailEl = document.getElementById("cursorTrail");

  if (
    cursorEl &&
    trailEl &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    let mouseX = -100,
      mouseY = -100;
    let trailX = -100,
      trailY = -100;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorEl.style.left = mouseX + "px";
      cursorEl.style.top = mouseY + "px";
      if (!cursorEl.classList.contains("visible")) {
        cursorEl.classList.add("visible");
        trailEl.classList.add("visible");
      }
    });

    // Smooth trail follower
    const animateTrail = () => {
      trailX += (mouseX - trailX) * 0.15;
      trailY += (mouseY - trailY) * 0.15;
      trailEl.style.left = trailX + "px";
      trailEl.style.top = trailY + "px";
      requestAnimationFrame(animateTrail);
    };
    requestAnimationFrame(animateTrail);

    // Click effect
    document.addEventListener("mousedown", () =>
      cursorEl.classList.add("clicking"),
    );
    document.addEventListener("mouseup", () =>
      cursorEl.classList.remove("clicking"),
    );

    // Hover effect on interactive elements
    const hoverTargets =
      "a, button, .btn, .faq__question, .navbar__toggle, .mobile-sidebar__link, input, textarea, select";
    document.querySelectorAll(hoverTargets).forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorEl.classList.add("hovering");
        trailEl.classList.add("hovering");
      });
      el.addEventListener("mouseleave", () => {
        cursorEl.classList.remove("hovering");
        trailEl.classList.remove("hovering");
      });
    });

    // Hide cursor when leaving window
    document.addEventListener("mouseleave", () => {
      cursorEl.classList.remove("visible");
      trailEl.classList.remove("visible");
    });
    document.addEventListener("mouseenter", () => {
      cursorEl.classList.add("visible");
      trailEl.classList.add("visible");
    });
  }

  // === NAVBAR SCROLL EFFECT ===
  const navbar = document.getElementById("navbar");
  let lastScroll = 0;

  const handleScroll = () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    lastScroll = currentScroll;
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // === MOBILE SIDEBAR ===
  const navToggle = document.getElementById("navToggle");
  const mobileSidebar = document.getElementById("mobileSidebar");
  const mobileOverlay = document.getElementById("mobileOverlay");
  const mobileSidebarClose = document.getElementById("mobileSidebarClose");

  const openSidebar = () => {
    navToggle.classList.add("active");
    mobileSidebar.classList.add("open");
    mobileOverlay.classList.add("active");
    document.body.classList.add("sidebar-open");
  };

  const closeSidebar = () => {
    navToggle.classList.remove("active");
    mobileSidebar.classList.remove("open");
    mobileOverlay.classList.remove("active");
    document.body.classList.remove("sidebar-open");
  };

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      if (mobileSidebar.classList.contains("open")) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (mobileSidebarClose) {
    mobileSidebarClose.addEventListener("click", closeSidebar);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener("click", closeSidebar);
  }

  // Close sidebar on link click
  document
    .querySelectorAll(".mobile-sidebar__link, .mobile-sidebar__cta")
    .forEach((link) => {
      link.addEventListener("click", closeSidebar);
    });

  // === SMOOTH SCROLL FOR ANCHOR LINKS ===
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition =
          target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // === SCROLL ANIMATIONS (Intersection Observer) ===
  const animatedElements = document.querySelectorAll("[data-animate]");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.getAttribute("data-delay");
            if (delay) {
              setTimeout(() => {
                el.classList.add("visible");
              }, parseInt(delay));
            } else {
              el.classList.add("visible");
            }
            observer.unobserve(el);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    animatedElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback for older browsers
    animatedElements.forEach((el) => el.classList.add("visible"));
  }

  // === FAQ ACCORDION ===
  const faqItems = document.querySelectorAll(".faq__item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq__question");

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all items
      faqItems.forEach((other) => {
        other.classList.remove("active");
        other
          .querySelector(".faq__question")
          .setAttribute("aria-expanded", "false");
      });

      // Open current if it wasn't active
      if (!isActive) {
        item.classList.add("active");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  // === COUNTER ANIMATION FOR MOCKUP STATS ===
  const animateCounters = () => {
    const counters = document.querySelectorAll(".mock-stat__number");
    counters.forEach((counter) => {
      const text = counter.textContent.trim();
      // Skip if already animated
      if (counter.dataset.animated) return;

      let target,
        prefix = "",
        suffix = "";

      if (text.includes("R$")) {
        target = parseInt(text.replace(/[^\d]/g, ""));
        prefix = "R$ ";
        suffix = "";
      } else if (text.includes("%")) {
        target = parseInt(text.replace("%", ""));
        suffix = "%";
      } else {
        target = parseInt(text);
      }

      if (isNaN(target)) return;

      counter.dataset.animated = "true";
      let current = 0;
      const increment = target / 40;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        const display =
          prefix + Math.round(current).toLocaleString("pt-BR") + suffix;
        counter.textContent = display;
      }, 30);
    });
  };

  // Trigger counter animation when hero is visible
  const heroVisual = document.querySelector(".hero__visual");
  if (heroVisual && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(animateCounters, 600);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    counterObserver.observe(heroVisual);
  }

  // === NAVBAR ACTIVE LINK HIGHLIGHT ===
  const sections = document.querySelectorAll("section[id]");
  const navLinksAll = document.querySelectorAll(".navbar__links a");

  const highlightNav = () => {
    const scrollPos = window.scrollY + navbar.offsetHeight + 100;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute("id");

      navLinksAll.forEach((link) => {
        if (link.getAttribute("href") === `#${id}`) {
          if (scrollPos >= top && scrollPos < bottom) {
            link.style.color = "var(--gold)";
          } else {
            link.style.color = "";
          }
        }
      });
    });
  };

  window.addEventListener("scroll", highlightNav, { passive: true });

  // === SCROLL PROGRESS BAR ===
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = progress + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // === ANIMATED BACKGROUND (Orbs + Canvas Particles) ===
  const bgOrbs = document.querySelectorAll(".bg-orb");
  const bgCanvas = document.getElementById("bgParticlesCanvas");

  if (bgOrbs.length) {
    const orbSpeeds = [0.03, -0.02, 0.025, -0.015, 0.02];
    const orbDriftX = [15, -20, 25, -15, 20];
    let ticking = false;

    const updateOrbs = () => {
      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const scrollRatio = docH > 0 ? scrollY / docH : 0;

      bgOrbs.forEach((orb, i) => {
        const speed = orbSpeeds[i] || 0.02;
        const driftX = orbDriftX[i] || 0;
        const yOffset = scrollY * speed;
        const xOffset = Math.sin(scrollRatio * Math.PI * 2 + i) * driftX;
        orb.style.transform = `translate3d(${xOffset}px, ${yOffset}px, 0)`;
      });
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateOrbs);
          ticking = true;
        }
      },
      { passive: true },
    );
    updateOrbs();
  }

  // Canvas floating particles
  if (bgCanvas) {
    const ctx = bgCanvas.getContext("2d");
    let w, h;
    const particles = [];
    const PARTICLE_COUNT = 50;

    const resize = () => {
      w = bgCanvas.width = window.innerWidth;
      h = bgCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.15 - 0.1,
        opacity: Math.random() * 0.3 + 0.05,
      });
    }

    let scrollDelta = 0;
    let lastScrollY = window.scrollY;
    window.addEventListener(
      "scroll",
      () => {
        scrollDelta = window.scrollY - lastScrollY;
        lastScrollY = window.scrollY;
      },
      { passive: true },
    );

    const drawParticles = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY - scrollDelta * 0.02;

        // Wrap around
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(225, 175, 101, ${p.opacity})`;
        ctx.fill();
      });

      scrollDelta *= 0.9; // decay
      requestAnimationFrame(drawParticles);
    };
    drawParticles();
  }

  // === HERO PARTICLES ===
  const particlesContainer = document.querySelector(".particles-container");
  if (particlesContainer) {
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
      const p = document.createElement("span");
      p.classList.add("particle");
      p.style.left = Math.random() * 100 + "%";
      p.style.top = Math.random() * 100 + "%";
      p.style.width = p.style.height = Math.random() * 4 + 1 + "px";
      p.style.animationDelay = Math.random() * 6 + "s";
      p.style.animationDuration = Math.random() * 4 + 4 + "s";
      p.style.opacity = Math.random() * 0.5 + 0.1;
      particlesContainer.appendChild(p);
    }
  }

  // === TILT CARD 3D HOVER EFFECT ===
  const tiltCards = document.querySelectorAll(".tilt-card");
  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.transition = "transform 0.5s ease";
    });

    card.addEventListener("mouseenter", () => {
      card.style.transition = "transform 0.15s ease";
    });
  });

  // === STAGGER CHILDREN OBSERVER ===
  const staggerContainers = document.querySelectorAll("[data-stagger]");
  if (staggerContainers.length && "IntersectionObserver" in window) {
    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("stagger-visible");
            staggerObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -30px 0px" },
    );

    staggerContainers.forEach((el) => staggerObserver.observe(el));
  }

  // === GLOW LINE OBSERVER (fade in on scroll) ===
  const glowLines = document.querySelectorAll(".glow-line");
  if (glowLines.length && "IntersectionObserver" in window) {
    const glowObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("glow-visible");
            glowObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );
    glowLines.forEach((el) => glowObserver.observe(el));
  }

  // === PRICING CARD ENTRANCE ===
  const pricingCard = document.querySelector(".pricing__card--featured");
  if (pricingCard && "IntersectionObserver" in window) {
    const pricingObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            pricingCard.classList.add("animate-in");
            pricingObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );
    pricingObserver.observe(pricingCard);
  }

  // === PARALLAX SUBTLE ON SCROLL ===
  const parallaxBgs = document.querySelectorAll(".parallax-bg");
  if (parallaxBgs.length) {
    window.addEventListener(
      "scroll",
      () => {
        const scrollY = window.scrollY;
        parallaxBgs.forEach((bg) => {
          const speed = parseFloat(bg.dataset.speed || 0.3);
          bg.style.transform = `translateY(${scrollY * speed}px)`;
        });
      },
      { passive: true },
    );
  }

  // === TYPING EFFECT FOR CTA TITLE ===
  const ctaTitle = document.querySelector(".cta-final__title");
  if (ctaTitle && "IntersectionObserver" in window) {
    const ctaObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ctaTitle.classList.add("cta-animate");
            ctaObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    ctaObserver.observe(ctaTitle);
  }

  // === FAQ ITEMS STAGGER ENTRANCE ===
  const faqItemsAll = document.querySelectorAll(".faq__item");
  if (faqItemsAll.length && "IntersectionObserver" in window) {
    const faqObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("faq-visible");
            faqObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" },
    );

    faqItemsAll.forEach((item, i) => {
      item.style.transitionDelay = i * 0.08 + "s";
      faqObserver.observe(item);
    });
  }

  // === CARD HOVER GLOW TRACKING ===
  document.querySelectorAll(".problem__card, .diff__card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
      const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
      card.style.setProperty("--mouse-x", x + "%");
      card.style.setProperty("--mouse-y", y + "%");
    });
  });

  // === SMOOTH REVEAL FOR ELEMENTS (enhanced observer) ===
  const revealElements = document.querySelectorAll(
    ".solution__card, .flow__step, .features__block, .security__feature",
  );
  if (revealElements.length && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );
    revealElements.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${(i % 3) * 0.12}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${(i % 3) * 0.12}s`;
      revealObserver.observe(el);
    });
  }

  // Mark visible elements — opacity & transform reset
  const originalAddVisible = (el) => {
    el.style.opacity = "1";
    el.style.transform = "translateY(0)";
  };

  document
    .querySelectorAll(
      ".solution__card.visible, .flow__step.visible, .features__block.visible, .security__feature.visible",
    )
    .forEach(originalAddVisible);

  // MutationObserver to handle visible class additions for the above
  if ("MutationObserver" in window) {
    const mutObs = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "class"
        ) {
          const el = mutation.target;
          if (el.classList.contains("visible")) {
            originalAddVisible(el);
          }
        }
      });
    });
    revealElements.forEach((el) => {
      mutObs.observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  }

  // === MOBILE SIDEBAR ACTIVE LINK HIGHLIGHT ===
  const sidebarLinks = document.querySelectorAll(".mobile-sidebar__link");
  const highlightSidebarNav = () => {
    const scrollPos = window.scrollY + navbar.offsetHeight + 100;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute("id");
      sidebarLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${id}`) {
          if (scrollPos >= top && scrollPos < bottom) {
            link.classList.add("active-link");
          } else {
            link.classList.remove("active-link");
          }
        }
      });
    });
  };
  window.addEventListener("scroll", highlightSidebarNav, { passive: true });

  // === CLOSE SIDEBAR ON ESC KEY ===
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      mobileSidebar &&
      mobileSidebar.classList.contains("open")
    ) {
      closeSidebar();
    }
  });
});
