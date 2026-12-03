"use client";

import { useEffect } from "react";

const projects = [
  {
    n: "Vartmannirnay",
    t: "Online test series platform, live on Google Play",
    k: "project",
    c: "linear-gradient(135deg,#1d4e89,#79b4e8)",
    meta: [
      ["Status", "Live on Google Play Store"],
      ["Role", "Backend services, REST APIs, auth"],
      [
        "Stack",
        "Java, Spring Boot, React.js, MySQL, Hibernate, JWT, Redis, HikariCP, Razorpay",
      ],
    ],
    b: [
      "Built backend services and REST APIs for test management and app workflows.",
      "Worked on test modules, user access, performance analytics and ranking.",
      "Implemented JWT authentication and role-based access control.",
      "Integrated Razorpay for online payments.",
      "Used Redis caching and HikariCP connection pooling to speed up responses.",
    ],
  },
  {
    n: "Super Admin Platform",
    t: "One place to manage many applications and microservices",
    k: "project",
    c: "linear-gradient(135deg,#3a2a5c,#c43d22)",
    meta: [
      ["Role", "Backend and frontend modules"],
      ["Stack", "Java, Spring Boot, React.js, MySQL, Microservices, REST APIs, JWT"],
    ],
    b: [
      "Centralized user, role and application management.",
      "Connected multiple applications through REST APIs.",
      "Validated role permissions before GET, POST and PUT operations.",
      "Built backend services in Spring Boot and frontend modules in React.js.",
    ],
  },
  {
    n: "Potential IT Hub",
    t: "Full Stack Java Developer, Bengaluru",
    k: "work",
    c: "linear-gradient(135deg,#2f5a2a,#8fbf3a)",
    meta: [
      ["Period", "Apr 2023 – Nov 2026"],
      ["Stack", "Java, Spring Boot, React.js, MySQL, Redis, JWT"],
    ],
    b: [
      "Built features and RESTful APIs with Spring Boot, React.js and MySQL.",
      "Created reusable React components wired to backend APIs.",
      "Implemented JWT authentication and role-based access control.",
      "Worked on microservices architecture and inter-service communication.",
      "Added Redis caching and integrated payment gateways.",
      "Debugged and tuned MySQL queries and application performance.",
    ],
  },
  {
    n: "Helixpro Solutions",
    t: "Java Developer, Pune",
    k: "work",
    c: "linear-gradient(135deg,#7a4a2a,#e8b24a)",
    meta: [
      ["Period", "Jun 2021 – Nov 2022"],
      ["Stack", "Java, Spring Boot, MySQL, REST APIs"],
    ],
    b: [
      "Developed backend functionality with Java and Spring Boot.",
      "Designed REST APIs used by frontend modules.",
      "Implemented business logic, validation and exception handling.",
      "Managed data storage and queries in MySQL.",
      "Debugged, tested and fixed application issues.",
    ],
  },
];

const skills = [
  "Java 8",
  "Spring Boot",
  "Spring Security",
  "Spring Data JPA",
  "Hibernate",
  "Microservices",
  "REST APIs",
  "React.js",
  "JavaScript",
  "MySQL",
  "Redis",
  "HikariCP",
  "JWT",
  "Razorpay",
  "Cashfree",
  "Docker",
  "Kubernetes",
  "Git",
  "Maven",
  "Postman",
  "Swagger",
];

export default function Home() {
  useEffect(() => {
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups = [];
    const listen = (target, type, handler, options) => {
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };

    $("#lnk").href = "https://www.linkedin.com/in/vatanwaikar/";
    $("#gh").href = "https://github.com/vatanwaikar";

    function stagger(root) {
      $$(".rise", root).forEach((el, index) => el.style.setProperty("--i", index));
    }
    function splitWords(el) {
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words
        .map((word, index) => `<span class="w"><span style="--i:${index}">${word}</span></span>`)
        .join(" ");
    }
    function splitChars(el) {
      let index = 0;
      el.innerHTML = el.textContent
        .split("")
        .map((character) => `<span class="c" style="--i:${index++}">${character}</span>`)
        .join("");
    }
    $$(".view").forEach(stagger);
    $$(".split").forEach(splitWords);
    $$("#title .wd").forEach(splitChars);

    const grain = document.createElement("canvas");
    grain.width = grain.height = 170;
    const grainContext = grain.getContext("2d");
    const grainData = grainContext.createImageData(170, 170);
    for (let index = 0; index < grainData.data.length; index += 4) {
      const value = Math.random() * 255;
      grainData.data[index] = value;
      grainData.data[index + 1] = value;
      grainData.data[index + 2] = value;
      grainData.data[index + 3] = 255;
    }
    grainContext.putImageData(grainData, 0, 0);
    $(".grain").style.backgroundImage = `url(${grain.toDataURL()})`;

    const viewIds = new Set(["home", "portfolio", "project", "about", "contacts"]);
    const filterIds = new Set(["all", "project", "work"]);
    let currentView = "home";
    let enter = 0;
    let currentProjectName = null;

    function showView(id) {
      currentView = id;
      if (id === "portfolio") enter = performance.now();
      $$(".view").forEach((view) => view.classList.toggle("on", view.id === id));
      $$("nav a").forEach((link) =>
        link.classList.toggle(
          "on",
          link.dataset.go === id || (id === "project" && link.dataset.go === "portfolio"),
        ),
      );
    }

    function go(id, options = {}) {
      if (!viewIds.has(id)) return;

      const projectName = id === "project"
        ? options.projectName || currentProjectName
        : null;
      const filterName = options.filterName ?? (id === "portfolio" ? filter : null);
      const sameDestination =
        id === currentView &&
        (id !== "project" || projectName === currentProjectName) &&
        (filterName === null || filterName === filter);
      if (sameDestination && !options.force) return;

      if (id === "project" && projectName) {
        const project = projects.find((item) => item.n === projectName);
        if (project) setProjectContent(project);
      }

      if (options.pushHistory !== false) {
        const existingState = window.history.state;
        const historyState = existingState && typeof existingState === "object"
          ? existingState
          : {};
        window.history.pushState(
          {
            ...historyState,
            __portfolioView: id,
            __portfolioProject: projectName,
            __portfolioFilter: filterName,
          },
          "",
          window.location.href,
        );
      }

      if (filterName !== null) {
        filter = filterName;
        $$(".filters b").forEach((button) =>
          button.classList.toggle("on", button.dataset.f === filter),
        );
        buildCards();
      }
      showView(id);
    }

    const initialHistoryState = window.history.state;
    const preservedHistoryState =
      initialHistoryState && typeof initialHistoryState === "object"
        ? initialHistoryState
        : {};
    window.history.replaceState(
      {
        ...preservedHistoryState,
        __portfolioView: "home",
        __portfolioProject: null,
        __portfolioFilter: "all",
      },
      "",
      window.location.href,
    );
    showView("home");

    listen(document, "click", (event) => {
      const trigger = event.target.closest("[data-go]");
      if (trigger) go(trigger.dataset.go);
    });
    listen(window, "popstate", (event) => {
      const state = event.state;
      const id = viewIds.has(state?.__portfolioView) ? state.__portfolioView : "home";
      const projectName = id === "project" ? state?.__portfolioProject : null;
      const filterName =
        id === "portfolio" && filterIds.has(state?.__portfolioFilter)
          ? state.__portfolioFilter
          : null;
      go(id, {
        pushHistory: false,
        projectName,
        filterName,
        force: filterName !== null && filterName !== filter,
      });
    });
    listen(window, "wheel", (event) => {
      if (currentView === "home" && event.deltaY > 20) go("portfolio");
    });
    listen(window, "keydown", (event) => {
      if (currentView === "home" && ["ArrowDown", " ", "Enter"].includes(event.key)) {
        go("portfolio");
      }
      if (event.key === "Escape" && currentView !== "home") {
        go(currentView === "project" ? "portfolio" : "home");
      }
    });
    let touchStartY = null;
    listen(window, "touchstart", (event) => {
      touchStartY = event.touches[0].clientY;
    }, { passive: true });
    listen(window, "touchend", (event) => {
      if (
        currentView === "home" &&
        touchStartY !== null &&
        touchStartY - event.changedTouches[0].clientY > 40
      ) {
        go("portfolio");
      }
      touchStartY = null;
    });

    const stage = $("#stage");
    let filter = "all";
    let position = 0;
    let target = 0;
    let cards = [];
    let list = [];

    function setProjectContent(project) {
      currentProjectName = project.n;
      $("#pArt").style.background = project.c;
      $("#pArt").textContent = project.n;
      $("#pName").textContent = project.n;
      $("#pTag").textContent = project.t;
      $("#pList").innerHTML = project.b.map((item) => `<li>${item}</li>`).join("");
      $("#pMeta").innerHTML = project.meta
        .map(([term, value]) => `<dt>${term}</dt><dd>${value}</dd>`)
        .join("");
    }

    function openProject(project) {
      go("project", { projectName: project.n });
    }

    function buildCards() {
      stage.innerHTML = "";
      list = projects.filter((project) => filter === "all" || project.k === filter);
      cards = list.map((project, index) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<i style="background:${project.c}">${project.n}</i><div class="fr"></div><b class="plus tl">+</b><b class="plus tr">+</b><b class="plus bl">+</b><b class="plus br">+</b><em>${project.n}<br><small style="opacity:.6">${project.t}</small></em>`;
        card.addEventListener("click", () => {
          if (Math.abs(index - position) > 0.5) target = index;
          else openProject(project);
        });
        stage.append(card);
        return card;
      });
      position = target = 0;
      enter = performance.now();
    }

    buildCards();
    $$(".filters b").forEach((button) => {
      listen(button, "click", () => {
        if (button.dataset.f !== filter) {
          go("portfolio", { force: true, filterName: button.dataset.f });
        }
      });
    });
    const clamp = (value) => Math.max(0, Math.min(cards.length - 1, value));
    listen(stage, "wheel", (event) => {
      if (target === 0 && event.deltaY < -60 && position < 0.05) return go("home");
      target = clamp(target + event.deltaY / 400);
    });
    let drag = null;
    listen(stage, "pointerdown", (event) => {
      drag = event.clientX;
    });
    listen(window, "pointerup", () => {
      drag = null;
    });
    listen(window, "pointermove", (event) => {
      if (drag !== null) {
        target = clamp(target - (event.clientX - drag) / 300);
        drag = event.clientX;
      }
    });

    const me = $("#me");
    const brush = $("#brush");
    const brushContext = brush.getContext("2d");
    const grainLayer = document.createElement("canvas");
    let width = 0;
    let height = 0;

    function buildGrainLayer() {
      const layerWidth = width >> 1;
      const layerHeight = height >> 1;
      if (!layerWidth || !layerHeight || !me.naturalWidth) return;
      grainLayer.width = layerWidth;
      grainLayer.height = layerHeight;
      const context = grainLayer.getContext("2d", { willReadFrequently: true });
      const imageWidth = me.naturalWidth;
      const imageHeight = me.naturalHeight;
      const scale = Math.max(layerWidth / imageWidth, layerHeight / imageHeight);
      context.fillStyle = "#1a1a1a";
      context.fillRect(0, 0, layerWidth, layerHeight);
      context.drawImage(
        me,
        (layerWidth - imageWidth * scale) / 2,
        (layerHeight - imageHeight * scale) / 2,
        imageWidth * scale,
        imageHeight * scale,
      );
      const foregroundHeight = layerHeight * 1.22;
      const foregroundWidth = foregroundHeight * imageWidth / imageHeight;
      context.drawImage(
        me,
        0.52 * layerWidth - 0.55 * foregroundWidth,
        -0.06 * layerHeight,
        foregroundWidth,
        foregroundHeight,
      );
      const image = context.getImageData(0, 0, layerWidth, layerHeight);
      const pixels = image.data;
      for (let index = 0; index < pixels.length; index += 4) {
        const value = (0.3 * pixels[index] + 0.59 * pixels[index + 1] + 0.11 * pixels[index + 2]) * 1.35;
        const on = value > Math.random() * 255;
        pixels[index] = on ? 120 : 34;
        pixels[index + 1] = on ? 128 : 41;
        pixels[index + 2] = on ? 134 : 47;
        pixels[index + 3] = 255;
      }
      context.putImageData(image, 0, 0);
    }

    function sizeHero() {
      width = brush.width = window.innerWidth;
      height = brush.height = window.innerHeight;
      buildGrainLayer();
    }

    const brushLife = 900;
    const points = [];
    let targetX = 0;
    let targetY = 0;
    let brushX = 0;
    let brushY = 0;
    let hasBrush = false;
    let userMoved = false;
    let heroStart = 0;
    listen($("#home"), "pointermove", (event) => {
      userMoved = true;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasBrush) {
        brushX = targetX;
        brushY = targetY;
        hasBrush = true;
      }
    });
    function introPath(time) {
      const progress = (time - heroStart - 1500) / 2600;
      if (progress < 0 || progress > 1 || userMoved || reducedMotion) return;
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      targetX = width * (0.08 + 0.84 * eased);
      targetY = height * (0.8 - 0.5 * eased) + Math.sin(eased * Math.PI * 3.2) * height * 0.11;
      if (!hasBrush) {
        brushX = targetX;
        brushY = targetY;
        hasBrush = true;
      }
    }
    function feed(time) {
      if (!hasBrush) return;
      const previousX = brushX;
      const previousY = brushY;
      brushX += (targetX - brushX) * 0.2;
      brushY += (targetY - brushY) * 0.2;
      const speed = Math.hypot(brushX - previousX, brushY - previousY);
      if (speed > 1.1) {
        points.push({
          x: brushX,
          y: brushY,
          w: Math.min(42, 10 + speed * 1.6),
          t: time,
          jitter: Array.from({ length: 5 }, () => [
            (Math.random() - 0.5) * 1.5,
            (Math.random() - 0.5) * 1.5,
            1 + Math.random() * 5,
          ]),
        });
      }
    }
    function drawBrush(time) {
      brushContext.clearRect(0, 0, width, height);
      while (points.length && time - points[0].t > brushLife) points.shift();
      if (!points.length) return;
      brushContext.fillStyle = brushContext.strokeStyle = "#fff";
      brushContext.lineCap = brushContext.lineJoin = "round";
      for (let index = 0; index < points.length; index++) {
        const point = points[index];
        const age = (time - point.t) / brushLife;
        const fade = Math.max(0, 1 - age * age * age);
        const strokeWidth = point.w * fade;
        if (index) {
          const previous = points[index - 1];
          brushContext.lineWidth = strokeWidth;
          brushContext.beginPath();
          brushContext.moveTo(previous.x, previous.y);
          brushContext.lineTo(point.x, point.y);
          brushContext.stroke();
        }
        for (const [jitterX, jitterY, radius] of point.jitter) {
          brushContext.beginPath();
          brushContext.arc(
            point.x + jitterX * strokeWidth * 0.72,
            point.y + jitterY * strokeWidth * 0.72,
            radius * fade,
            0,
            7,
          );
          brushContext.fill();
        }
      }
      brushContext.globalCompositeOperation = "source-in";
      brushContext.imageSmoothingEnabled = false;
      brushContext.drawImage(grainLayer, 0, 0, width, height);
      brushContext.globalCompositeOperation = "source-over";
    }

    let mouseX = 0;
    let mouseY = 0;
    let parallaxX = 0;
    let parallaxY = 0;
    listen(window, "pointermove", (event) => {
      mouseX = event.clientX / window.innerWidth * 2 - 1;
      mouseY = event.clientY / window.innerHeight * 2 - 1;
    });
    function parallax() {
      parallaxX += (mouseX - parallaxX) * 0.06;
      parallaxY += (mouseY - parallaxY) * 0.06;
      $("#bd").style.transform = `translate(${-parallaxX * 12}px,${-parallaxY * 8}px)`;
      me.style.transform = `translate(${parallaxX * -15}px,${parallaxY * -8}px)`;
      $("#title").style.transform = `translate(${parallaxX * 10}px,${parallaxY * 6}px)`;
    }

    function rail(time) {
      position += (target - position) * 0.085;
      const gap = Math.min(window.innerWidth * 0.27, 340);
      const progress = (time - enter) / 1400;
      cards.forEach((card, index) => {
        let reveal = Math.min(1, Math.max(0, progress * 1.5 - index * 0.16));
        reveal = 1 - Math.pow(1 - reveal, 4);
        const distance = index - position;
        const absoluteDistance = Math.abs(distance);
        const offset = (1 - reveal) * window.innerWidth * 0.75;
        card.style.transform = `translate3d(${distance * gap + offset}px,${absoluteDistance * absoluteDistance * 14}px,${-absoluteDistance * 120}px) rotateY(${-distance * 18 - (1 - reveal) * 25}deg) scale(${1 - Math.min(absoluteDistance, 2) * 0.08})`;
        card.style.opacity = reveal;
        card.style.zIndex = 100 - Math.round(absoluteDistance * 10);
        card.classList.toggle("focus", absoluteDistance < 0.5 && reveal > 0.9);
      });
    }

    function dither(canvas, crop) {
      const canvasWidth = canvas.width = canvas.clientWidth || 400;
      const canvasHeight = canvas.height = canvas.clientHeight || 400;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      const imageWidth = me.naturalWidth;
      const imageHeight = me.naturalHeight;
      if (!imageWidth) return;
      if (crop) {
        const [startX, centerY, cropWidth] = crop;
        const sourceWidth = cropWidth * imageWidth;
        const sourceHeight = sourceWidth * canvasHeight / canvasWidth;
        context.drawImage(
          me,
          startX * imageWidth,
          centerY * imageHeight - sourceHeight / 2,
          sourceWidth,
          sourceHeight,
          0,
          0,
          canvasWidth,
          canvasHeight,
        );
      } else {
        const doubledWidth = canvasWidth * 2;
        const scale = Math.max(doubledWidth / imageWidth, canvasHeight / imageHeight);
        context.drawImage(
          me,
          -(imageWidth * scale - doubledWidth) / 2 - canvasWidth,
          -(imageHeight * scale - canvasHeight) * 0.3,
          imageWidth * scale,
          imageHeight * scale,
        );
      }
      const image = context.getImageData(0, 0, canvasWidth, canvasHeight);
      const pixels = image.data;
      for (let index = 0; index < pixels.length; index += 4) {
        const value = Math.min(
          255,
          (0.3 * pixels[index] + 0.59 * pixels[index + 1] + 0.11 * pixels[index + 2]) * 1.15,
        );
        const color = value < Math.random() * 255 ? [40, 32, 26] : [217, 204, 171];
        pixels[index] = color[0];
        pixels[index + 1] = color[1];
        pixels[index + 2] = color[2];
        pixels[index + 3] = 255;
      }
      context.putImageData(image, 0, 0);
    }

    const eyes = [0.34, 0.352, 0.5];
    const grainInterval = window.setInterval(() => {
      if (currentView === "contacts") dither($("#dither2"), eyes);
    }, 140);
    let animationFrame = 0;
    function frame(time) {
      if (currentView === "home") {
        introPath(time);
        feed(time);
        drawBrush(time);
        parallax();
      } else if (currentView === "portfolio") {
        rail(time);
      }
      animationFrame = window.requestAnimationFrame(frame);
    }
    function init() {
      if (cancelled) return;
      $("#bd").src = $("#aImg").src = $("#pbg").src = me.src;
      sizeHero();
      dither($("#dither1"));
      heroStart = performance.now();
      animationFrame = window.requestAnimationFrame(frame);
    }
    let cancelled = false;
    const resize = () => {
      sizeHero();
      dither($("#dither1"));
    };
    listen(window, "resize", resize);
    const imageReady = me.decode ? me.decode() : Promise.resolve();
    imageReady.then(init, init);

    const clockInterval = window.setInterval(() => {
      $("#clock").textContent = `● ${new Date().toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
      })}`;
    }, 1000);
    listen($("#contactForm"), "submit", async (event) => {
      event.preventDefault();
      const form = $("#contactForm");
      const sendButton = $("#send");
      const status = $("#contactStatus");
      const label = sendButton.textContent;

      sendButton.disabled = true;
      sendButton.textContent = "Sending...";
      status.textContent = "";
      status.dataset.state = "";

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: $("#fn").value.trim(),
            email: $("#fe").value.trim(),
            message: $("#fm").value.trim(),
          }),
        });
        const result = await response.json();
        if (!response.ok) {
          status.dataset.state = "error";
          status.textContent =
            typeof result.error === "string"
              ? result.error
              : "Your message could not be sent. Please try again.";
          return;
        }

        status.dataset.state = "success";
        status.textContent = "Thanks — your message has been sent.";
        form.reset();
      } catch (error) {
        console.error("Contact form submission failed:", error);
        status.dataset.state = "error";
        status.textContent = "Could not send right now. Please try again or email directly.";
      } finally {
        sendButton.disabled = false;
        sendButton.textContent = label;
      }
    });

    cleanups.push(() => {
      cancelled = true;
      window.cancelAnimationFrame(animationFrame);
      window.clearInterval(grainInterval);
      window.clearInterval(clockInterval);
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <>
      <div className="grain" />
      <header>
        <span className="logo" data-go="home">Vatan Waikar</span>
        <nav>
          <a data-go="portfolio">Work,</a>
          <a data-go="about">About,</a>
          <a data-go="contacts">Contacts</a>
        </nav>
      </header>
      <div className="badge"><b>V.</b><span>Open to work</span></div>

      <section className="view on" id="home">
        <div id="h3d">
          <img className="bd" id="bd" alt="" />
          <img className="fg" id="me" alt="Vatan Waikar" src="/vatan.jpg" />
        </div>
        <div className="tint" />
        <canvas id="brush" />
        <h1 id="title" aria-label="Java and React Developer">
          <div className="l">
            <span className="wd">Java</span>
            <span className="wd amp">&amp;</span>
            <span className="wd">React</span>
          </div>
          <span className="wd">Developer</span>
        </h1>
        <small>Scroll to see my work</small>
      </section>

      <section className="view" id="portfolio">
        <img id="pbg" alt="" />
        <div className="filters">
          <b className="on" data-f="all">All</b>
          <b data-f="project">Projects</b>
          <b data-f="work">Experience</b>
        </div>
        <div className="stage" id="stage" />
      </section>

      <section className="view" id="project">
        <div className="art" id="pArt" />
        <aside>
          <span className="back rise" data-go="portfolio">← All work</span>
          <h2 id="pName" className="rise" />
          <h3 id="pTag" className="rise" />
          <ul id="pList" className="rise" />
          <dl id="pMeta" className="rise" />
        </aside>
      </section>

      <section className="view" id="about">
        <div className="photo">
          <img id="aImg" alt="" />
          <canvas id="dither1" />
        </div>
        <div className="txt">
          <h2 className="split">Clean backends, clear interfaces</h2>
          <p className="rise" style={{ marginTop: 34 }}>
            Full Stack Java Developer with 5+ years of experience building scalable web applications
            with Java, Spring Boot, React.js, Microservices and MySQL. I work across REST API design,
            JWT authentication and role-based access, payment gateways, Redis caching and performance
            tuning.
          </p>
          <h4 className="rise">Skills</h4>
          <div className="chips rise">
            {skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
          <h4 className="rise">Education</h4>
          <p className="rise">
            B.E. Mechanical Engineering, PDEA&apos;s College of Engineering, SPPU (2018–2021), CGPA
            8.08<br />
            Diploma in Mechanical Engineering, Shree Ramchandra College of Engineering (2016–2018),
            CGPA 7.34
          </p>
          <h4 className="rise" style={{ marginTop: 60 }}>
            Have a product to build?<br />Let&apos;s talk.
          </h4>
          <button className="cta rise" data-go="contacts">Get in touch</button>
        </div>
      </section>

      <section className="view" id="contacts">
        <div className="wrap">
          <div className="meta rise">
            <span>Pune, Maharashtra, India</span>
            <b id="clock">●</b>
          </div>
          <div className="frame">
            <canvas id="dither2" />
            <b className="plus tl">+</b>
            <b className="plus tr">+</b>
            <b className="plus bl">+</b>
            <b className="plus br">+</b>
          </div>
          <div className="links">
            <a className="rise" href="tel:+917350200022">Call</a>
            <a className="rise" href="https://www.linkedin.com/" target="_blank" rel="noopener" id="lnk">LinkedIn</a>
            <a className="rise" href="https://github.com/" target="_blank" rel="noopener" id="gh">GitHub</a>
            <a className="rise" href="mailto:vatanwaikar@gmail.com">Email</a>
          </div>
          <form id="contactForm">
            <div className="row rise">
              <input id="fn" name="name" autoComplete="name" aria-label="Name" placeholder="Name" maxLength={120} required />
              <input id="fe" name="email" type="email" autoComplete="email" aria-label="Your email address" placeholder="Reply to: name@mail.com" maxLength={254} required />
            </div>
            <textarea className="rise" id="fm" name="message" aria-label="Project message" placeholder="Tell me about your project" maxLength={5000} required />
            <button className="cta rise" style={{ width: "100%" }} id="send" type="submit">Send by email</button>
            <p className="contact-status" id="contactStatus" role="status" aria-live="polite" />
          </form>
        </div>
      </section>
    </>
  );
}
