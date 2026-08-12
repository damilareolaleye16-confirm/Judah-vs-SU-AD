/* ============================================================
   GRACE — MAIN JAVASCRIPT
   Built for the existing index.html + style.css
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================
     BASIC SETUP
     ========================================================== */

  const $ = (selector, parent = document) => parent.querySelector(selector);

  const $$ = (selector, parent = document) => [
    ...parent.querySelectorAll(selector),
  ];

  /* ==========================================================
     REGISTER GSAP
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ==========================================================
     LENIS — SMOOTH SCROLL
     ========================================================== */

  let lenis = null;

  if (typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    if (typeof ScrollTrigger !== "undefined") {
      lenis.on("scroll", ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);
    }
  }

  /* ==========================================================
     LOADER
     ========================================================== */

  const loader = $("#loader");
  const loaderFill = $("#loaderFill");
  const loaderLines = $$(".loader-line");

  function startLoader() {
    if (!loader) return;

    if (typeof gsap === "undefined") {
      loader.style.display = "none";
      revealIntro();
      return;
    }

    const tl = gsap.timeline();

    loaderLines.forEach((line, index) => {
      tl.to(line, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
      });

      tl.to(
        line,
        {
          opacity: 0,
          y: -12,
          duration: 0.45,
          ease: "power2.in",
        },
        "+=0.8",
      );
    });

    tl.to(
      loaderFill,
      {
        width: "100%",
        duration: 0.8,
        ease: "power2.inOut",
      },
      "-=0.5",
    );

    tl.to(loader, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        loader.style.display = "none";
        revealIntro();
      },
    });
  }

  /* ==========================================================
     INTRO
     ========================================================== */

  function revealIntro() {
    const intro = $("#intro");

    if (!intro) return;

    const eyebrow = $(".eyebrow", intro);
    const title = $(".intro-title", intro);
    const sub = $(".intro-sub", intro);
    const note = $(".intro-note", intro);
    const button = $(".enter-btn", intro);

    if (typeof gsap === "undefined") {
      if (eyebrow) eyebrow.style.opacity = 1;
      if (title) title.style.opacity = 1;
      if (sub) sub.style.opacity = 1;
      if (note) note.style.opacity = 1;
      if (button) button.style.opacity = 1;

      return;
    }

    /* Split Grace into individual letters */

    if (title && !title.dataset.splitDone) {
      const text = title.textContent.trim();

      title.innerHTML = [...text]
        .map((char) => `<span class="char">${char}</span>`)
        .join("");

      title.dataset.splitDone = "true";
    }

    const chars = title ? $$(".char", title) : [];

    const tl = gsap.timeline();

    tl.to(eyebrow, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    tl.to(
      chars,
      {
        opacity: 1,
        y: 0,
        rotate: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power4.out",
      },
      "-=0.3",
    );

    tl.to(
      sub,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
      },
      "-=0.55",
    );

    tl.to(
      note,
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
      },
      "-=0.35",
    );

    tl.to(
      button,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "back.out(1.5)",
      },
      "-=0.2",
    );
  }

  /* ==========================================================
     ENTER BUTTON
     ========================================================== */

  const enterBtn = $("#enterBtn");

  if (enterBtn) {
    enterBtn.addEventListener("click", () => {
      const intro = $("#intro");

      if (!intro) return;

      if (typeof gsap === "undefined") {
        intro.style.display = "none";
        return;
      }

      gsap.to(intro, {
        opacity: 0,
        scale: 1.04,
        duration: 1.2,
        ease: "power3.inOut",
        onComplete: () => {
          intro.style.display = "none";

          const hero = $("#hero");

          if (hero) {
            hero.scrollIntoView({
              behavior: "smooth",
            });
          }

          playHeroVideos();
        },
      });
    });
  }

  /* ==========================================================
     NAVIGATION
     ========================================================== */

  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");

      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  $$(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navLinks) {
        navLinks.classList.remove("is-open");
      }
    });
  });

  /* ==========================================================
     CUSTOM CURSOR
     ========================================================== */

  const cursor = $("#cursor");
  const cursorLabel = $("#cursorLabel");

  if (cursor && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.25,
        ease: "power3.out",
      });
    });

    $$("[data-cursor]").forEach((element) => {
      element.addEventListener("mouseenter", () => {
        cursor.classList.add("is-active");

        if (cursorLabel) {
          cursorLabel.textContent = element.dataset.cursor || "";
        }
      });

      element.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-active");

        if (cursorLabel) {
          cursorLabel.textContent = "";
        }
      });
    });
  }

  /* ==========================================================
     SCROLL PROGRESS
     ========================================================== */

  const progressFill = $("#progressFill");

  function updateProgress() {
    if (!progressFill) return;

    const scrollTop = window.scrollY || document.documentElement.scrollTop;

    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    progressFill.style.height = `${Math.min(progress, 100)}%`;
  }

  window.addEventListener("scroll", updateProgress, {
    passive: true,
  });

  updateProgress();

  /* ==========================================================
     MUSIC PLAYER
     ========================================================== */

  const musicPlayer = $("#musicPlayer");
  const musicToggle = $("#musicToggle");
  const bgMusic = $("#bgMusic");

  if (musicToggle && bgMusic) {
    musicToggle.addEventListener("click", async () => {
      try {
        if (bgMusic.paused) {
          await bgMusic.play();

          if (musicPlayer) {
            musicPlayer.classList.add("is-playing");
          }
        } else {
          bgMusic.pause();

          if (musicPlayer) {
            musicPlayer.classList.remove("is-playing");
          }
        }
      } catch (error) {
        console.log("Music could not play:", error);
      }
    });
  }

  /* ==========================================================
     HERO VIDEOS
     ========================================================== */

  const heroVideos = $$(".hero-video");

  function playHeroVideos() {
    heroVideos.forEach((video) => {
      video.muted = true;

      const promise = video.play();

      if (promise) {
        promise.catch(() => {});
      }
    });
  }

  /* ==========================================================
     HERO SCROLL ANIMATION
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    const hero = $("#hero");
    const heroVideosList = heroVideos;
    const heroLines = $$(".hero-line");

    if (hero) {
      const heroTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          pin: false,
          onUpdate: (self) => {
            const progress = self.progress;

            const index = Math.min(
              heroVideosList.length - 1,
              Math.floor(progress * heroVideosList.length),
            );

            heroVideosList.forEach((video, i) => {
              video.classList.toggle("is-active", i === index);

              gsap.to(video, {
                opacity: i === index ? 1 : 0,
                scale: i === index ? 1 : 1.15,
                filter: i === index ? "blur(0px)" : "blur(6px)",
                duration: 0.5,
                overwrite: true,
              });
            });

            heroLines.forEach((line, i) => {
              const sectionStart = i / heroLines.length;

              const sectionEnd = (i + 1) / heroLines.length;

              let opacity = 0;

              if (progress >= sectionStart && progress <= sectionEnd) {
                const local =
                  (progress - sectionStart) / (sectionEnd - sectionStart);

                opacity = local < 0.5 ? local * 2 : (1 - local) * 2;
              }

              gsap.set(line, {
                opacity,
              });
            });
          },
        },
      });
    }
  }

  /* ==========================================================
     GENERIC SCROLL REVEALS
     ========================================================== */

  function setupReveals() {
    const revealElements = $$("[data-reveal]");

    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
      revealElements.forEach((el) => {
        el.classList.add("is-visible");
      });

      return;
    }

    revealElements.forEach((element) => {
      gsap.to(element, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true,
        },
      });
    });
  }

  /* ==========================================================
     GALLERY REVEALS
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    $$("[data-reveal-img]").forEach((item, index) => {
      gsap.to(item, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: index * 0.04,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 88%",
          once: true,
        },
      });
    });
  }

  /* ==========================================================
     LOOK AT YOU — PHOTO ANIMATION
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    const photos = $$(".lay-photo");

    photos.forEach((photo, index) => {
      gsap.to(photo, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: index * 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: photo,
          start: "top 85%",
          once: true,
        },
      });
    });
  }

  /* ==========================================================
     PERSONALITY TRAITS
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    $$("[data-trait]").forEach((trait, index) => {
      gsap.to(trait, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: index * 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: trait,
          start: "top 88%",
          once: true,
        },
      });
    });
  }

  /* ==========================================================
     WHY I LIKE YOU
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    $$("[data-why]").forEach((reason, index) => {
      gsap.to(reason, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: index * 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: reason,
          start: "top 88%",
          once: true,
        },
      });
    });
  }

  /* ==========================================================
     REASONS — 30 CARDS
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    $$("[data-reason]").forEach((reason, index) => {
      gsap.to(reason, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: reason,
          start: "top 90%",
          once: true,
        },
      });
    });
  }

  /* ==========================================================
     SCRAPBOOK
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    $$("[data-scrap]").forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 50,
          rotate: index % 2 === 0 ? -2 : 2,
        },
        {
          opacity: 1,
          y: 0,
          rotate: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            once: true,
          },
        },
      );
    });
  }

  /* ==========================================================
     SCRAPBOOK VIDEOS
     ========================================================== */

  $$("[data-scrap-video]").forEach((video) => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.25,
      },
    );

    observer.observe(video);
  });

  /* ==========================================================
     VOICE NOTE
     ========================================================== */

  const voiceAudio = $("#voiceAudio");
  const voicePlayBtn = $("#voicePlayBtn");
  const voicePlayIcon = $("#voicePlayIcon");
  const voiceTime = $("#voiceTime");
  const voiceWave = $("#voiceWave");
  const voicePlayer = $("#voicePlayer");

  if (voiceWave) {
    for (let i = 0; i < 45; i++) {
      const bar = document.createElement("span");

      const height = Math.floor(Math.random() * 25) + 6;

      bar.style.height = `${height}px`;

      voiceWave.appendChild(bar);
    }
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) {
      return "0:00";
    }

    const minutes = Math.floor(seconds / 60);

    const remaining = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");

    return `${minutes}:${remaining}`;
  }

  if (voicePlayBtn && voiceAudio) {
    voicePlayBtn.addEventListener("click", async () => {
      try {
        if (voiceAudio.paused) {
          await voiceAudio.play();

          voicePlayIcon.textContent = "❚❚";

          if (voiceWave) {
            voiceWave.classList.add("is-playing");
          }

          if (voicePlayer) {
            voicePlayer.classList.add("is-playing");
          }
        } else {
          voiceAudio.pause();

          voicePlayIcon.textContent = "▶";

          if (voiceWave) {
            voiceWave.classList.remove("is-playing");
          }

          if (voicePlayer) {
            voicePlayer.classList.remove("is-playing");
          }
        }
      } catch (error) {
        console.log("Voice note could not play:", error);
      }
    });

    voiceAudio.addEventListener("timeupdate", () => {
      if (voiceTime) {
        voiceTime.textContent = formatTime(voiceAudio.currentTime);
      }
    });

    voiceAudio.addEventListener("ended", () => {
      voicePlayIcon.textContent = "▶";

      if (voiceWave) {
        voiceWave.classList.remove("is-playing");
      }
    });
  }

  /* ==========================================================
     RELATIONSHIP COUNTER
     
     IMPORTANT:
     Change this date to your actual relationship start date.
     Format: YYYY-MM-DD
     ========================================================== */

  const relationshipStart = new Date("2026-06-23T00:00:00");

  function updateCounter() {
    const now = new Date();

    let difference = now.getTime() - relationshipStart.getTime();

    if (difference < 0) {
      difference = 0;
    }

    const totalSeconds = Math.floor(difference / 1000);

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor((totalSeconds % 86400) / 3600);

    const minutes = Math.floor((totalSeconds % 3600) / 60);

    const seconds = totalSeconds % 60;

    const cDays = $("#cDays");
    const cHours = $("#cHours");
    const cMinutes = $("#cMinutes");
    const cSeconds = $("#cSeconds");

    if (cDays) cDays.textContent = days;
    if (cHours) cHours.textContent = hours;
    if (cMinutes) cMinutes.textContent = minutes;
    if (cSeconds) cSeconds.textContent = seconds;
  }

  updateCounter();

  setInterval(updateCounter, 1000);

  /* ==========================================================
     SURPRISE
     ========================================================== */

  const surprise = $("#surprise");
  const surpriseBtn = $("#surpriseBtn");

  if (surpriseBtn && surprise) {
    surpriseBtn.addEventListener("click", () => {
      surprise.classList.add("is-open");

      createHeartBurst();
    });
  }

  /* ==========================================================
     AMBIENT HEARTS
     ========================================================== */

  const ambientLayer = $("#ambientLayer");

  function createHeart() {
    if (!ambientLayer) return;

    const heart = document.createElement("span");

    heart.className = "ambient-heart";

    heart.textContent = Math.random() > 0.5 ? "❤" : "♡";

    heart.style.left = `${Math.random() * 100}%`;

    heart.style.fontSize = `${10 + Math.random() * 16}px`;

    heart.style.animationDuration = `${9 + Math.random() * 9}s`;

    heart.style.animationDelay = `${Math.random() * 3}s`;

    heart.addEventListener("click", () => {
      heart.classList.add("is-secret");

      showSecretMessage(heart.getBoundingClientRect());
    });

    ambientLayer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 20000);
  }

  function showSecretMessage(rect) {
    const message = document.createElement("div");

    message.className = "secret-msg";

    message.textContent = "You're my favorite person. ❤";

    message.style.left = `${Math.max(20, rect.left)}px`;

    message.style.top = `${Math.max(20, rect.top - 45)}px`;

    document.body.appendChild(message);

    if (typeof gsap !== "undefined") {
      gsap.fromTo(
        message,
        {
          opacity: 0,
          y: 8,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: "back.out(1.5)",
          onComplete: () => {
            gsap.to(message, {
              opacity: 0,
              y: -8,
              duration: 0.5,
              delay: 1.2,
              onComplete: () => {
                message.remove();
              },
            });
          },
        },
      );
    } else {
      message.style.opacity = "1";

      setTimeout(() => {
        message.remove();
      }, 1500);
    }
  }

  /* Create hearts slowly */

  for (let i = 0; i < 8; i++) {
    setTimeout(createHeart, i * 1200);
  }

  setInterval(createHeart, 3500);

  /* ==========================================================
     HEART BURST
     ========================================================== */

  function createHeartBurst() {
    const container = document.createElement("div");

    container.style.position = "fixed";
    container.style.inset = "0";
    container.style.pointerEvents = "none";
    container.style.zIndex = "9997";

    document.body.appendChild(container);

    for (let i = 0; i < 35; i++) {
      const heart = document.createElement("span");

      heart.textContent = Math.random() > 0.25 ? "❤" : "♡";

      heart.style.position = "absolute";
      heart.style.left = "50%";
      heart.style.top = "50%";
      heart.style.fontSize = `${12 + Math.random() * 22}px`;

      heart.style.color = i % 2 === 0 ? "#D8A4AC" : "#A9707D";

      container.appendChild(heart);

      const angle = Math.random() * Math.PI * 2;

      const distance = 120 + Math.random() * 500;

      const x = Math.cos(angle) * distance;

      const y = Math.sin(angle) * distance;

      if (typeof gsap !== "undefined") {
        gsap.fromTo(
          heart,
          {
            x: 0,
            y: 0,
            scale: 0,
            opacity: 1,
          },
          {
            x,
            y,
            scale: 1,
            opacity: 0,
            duration: 1.5 + Math.random(),
            ease: "power2.out",
          },
        );
      }
    }

    setTimeout(() => {
      container.remove();
    }, 3000);
  }

  /* ==========================================================
     FINALE ANIMATION
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    const finale = $("#finale");

    if (finale) {
      const finaleImg = $(".finale-media", finale);

      const finaleTexts = $$(".finale-text [data-reveal]", finale);

      const finaleILY = $("#finaleILY");

      gsap.to(finaleImg, {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: finale,
          start: "top 75%",
          once: true,
        },
      });

      gsap.to(finaleTexts, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: finale,
          start: "top 65%",
          once: true,
        },
      });

      gsap.to(finaleILY, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: finale,
          start: "top 45%",
          once: true,
        },
      });
    }
  }

  /* ==========================================================
     FUTURE SECTION
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    $$(".future-lines p").forEach((line, index) => {
      gsap.to(line, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: index * 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: line,
          start: "top 90%",
          once: true,
        },
      });
    });
  }

  /* ==========================================================
     STORY — HORIZONTAL SCROLL
     ========================================================== */

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    const story = $("#story");

    const storyTrack = $("#storyTrack");

    if (story && storyTrack && window.innerWidth > 720) {
      const getDistance = () =>
        Math.max(0, storyTrack.scrollWidth - window.innerWidth);

      gsap.to(storyTrack, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }
  }

  /* ==========================================================
     MOBILE STORY
     ========================================================== */

  //   if (window.innerWidth <= 720) {

  //     const story =
  //       $("#story");

  //     if (story) {
  //       story.style.height = "auto";
  //     }

  //   }

  /* ==========================================================
     FINAL CANVAS HEARTS
     ========================================================== */

  const canvas = $("#fxCanvas");

  if (canvas) {
    const ctx = canvas.getContext("2d");

    let particles = [];

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;

      canvas.height = canvas.offsetHeight * window.devicePixelRatio;

      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    function createCanvasHeart() {
      particles.push({
        x: Math.random() * canvas.offsetWidth,
        y: canvas.offsetHeight + 20,
        size: 5 + Math.random() * 10,
        speed: 0.4 + Math.random() * 1,
        drift: (Math.random() - 0.5) * 0.5,
        opacity: 0.2 + Math.random() * 0.5,
      });
    }

    function drawHeart(x, y, size, opacity) {
      ctx.save();

      ctx.globalAlpha = opacity;

      ctx.fillStyle = "#A9707D";

      ctx.beginPath();

      const topCurveHeight = size * 0.3;

      ctx.moveTo(x, y + topCurveHeight);

      ctx.bezierCurveTo(
        x - size,
        y - size * 0.3,
        x - size,
        y - size,
        x,
        y - size * 0.25,
      );

      ctx.bezierCurveTo(
        x + size,
        y - size,
        x + size,
        y - size * 0.3,
        x,
        y + topCurveHeight,
      );

      ctx.fill();

      ctx.restore();
    }

    function animateCanvas() {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      particles.forEach((particle, index) => {
        particle.y -= particle.speed;
        particle.x += particle.drift;

        particle.opacity -= 0.0007;

        drawHeart(particle.x, particle.y, particle.size, particle.opacity);

        if (particle.y < -30 || particle.opacity <= 0) {
          particles.splice(index, 1);
        }
      });

      requestAnimationFrame(animateCanvas);
    }

    for (let i = 0; i < 12; i++) {
      createCanvasHeart();
    }

    setInterval(createCanvasHeart, 700);

    animateCanvas();
  }

  /* ==========================================================
     REFRESH SCROLLTRIGGER
     ========================================================== */

  if (typeof ScrollTrigger !== "undefined") {
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);
  }

  /* ==========================================================
     START
     ========================================================== */

  setupReveals();

  window.addEventListener("load", () => {
    setTimeout(() => {
      startLoader();
    }, 500);
  });
});
