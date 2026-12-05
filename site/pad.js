(() => {
  const root = document.documentElement;
  root.classList.add("js");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Header shadow once the page scrolls under it.
  const header = document.querySelector(".pad-header");
  const updateStuck = () => header.classList.toggle("is-stuck", window.scrollY > 4);
  window.addEventListener("scroll", updateStuck, { passive: true });
  updateStuck();

  // Live sheet number and the current tab.
  const sheetNow = document.querySelector("[data-sheet-now]");
  const tabs = [...document.querySelectorAll(".sheet-tabs a")];
  const sheets = [...document.querySelectorAll("[data-sheet]")];
  const sheetObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const sheet = entry.target;
      sheetNow.textContent = sheet.dataset.sheet;
      for (const tab of tabs) {
        if (tab.getAttribute("href") === `#${sheet.id}`) tab.setAttribute("aria-current", "true");
        else tab.removeAttribute("aria-current");
      }
    }
  }, { rootMargin: "-40% 0px -55% 0px" });
  sheets.forEach((sheet) => sheetObserver.observe(sheet));

  // Hero: the tour's muted opening, played only while visible and only when motion is welcome.
  const video = document.querySelector(".hero-video");
  let fullTour = false;
  const playLoop = () => { if (!fullTour) video.play().catch(() => { video.controls = true; }); };
  if (reducedMotion.matches) {
    video.controls = true;
  } else {
    new IntersectionObserver(([entry]) => {
      if (fullTour) return;
      if (entry.isIntersecting) playLoop();
      else video.pause();
    }, { threshold: 0.25 }).observe(video);
  }

  // The full tour plays in the same print, with sound.
  const tourLink = document.querySelector("[data-play-tour]");
  tourLink.addEventListener("click", (event) => {
    event.preventDefault();
    if (!fullTour) {
      fullTour = true;
      video.pause();
      video.replaceChildren();
      const sources = [
        ["./video/ctrl-tour-1080.webm", 'video/webm; codecs="av01.0.08M.08, opus"', "(min-width: 761px)"],
        ["./video/ctrl-tour.webm", 'video/webm; codecs="av01.0.05M.08, opus"'],
        ["./video/ctrl-tour.mp4", 'video/mp4; codecs="avc1.640028, mp4a.40.2"'],
      ];
      for (const [src, type, media] of sources) {
        const source = document.createElement("source");
        source.src = src;
        source.type = type;
        if (media) source.media = media;
        video.append(source);
      }
      video.poster = "./video/ctrl-tour-poster.jpg";
      video.loop = false;
      video.muted = false;
      video.controls = true;
      video.load();
      document.querySelector("[data-caption-loop]").hidden = true;
      document.querySelector("[data-caption-tour]").hidden = false;
    } else {
      video.currentTime = 0;
    }
    video.play().catch(() => {});
    video.scrollIntoView({ block: "center", behavior: reducedMotion.matches ? "auto" : "smooth" });
    video.focus({ preventScroll: true });
  });

  // Deciders: answer the example file with one key.
  const deciders = document.querySelector("#deciders");
  const options = [...deciders.querySelectorAll("[data-answer]")];
  const answerValue = deciders.querySelector("[data-answer-value]");
  const answerTime = deciders.querySelector("[data-answer-time]");
  const status = deciders.querySelector("[data-answer-status]");
  const check = deciders.querySelector("[data-red-check]");
  const pose = deciders.querySelector(".pose");
  const poseInView = () => {
    const box = pose.getBoundingClientRect();
    return box.top < window.innerHeight * 0.8 && box.bottom > window.innerHeight * 0.2;
  };

  const answerLine = deciders.querySelector("[data-answer-line]");
  const filePrint = check.closest(".file-print");
  const placeCheck = () => {
    const line = answerLine.getBoundingClientRect();
    const print = filePrint.getBoundingClientRect();
    check.style.top = `${line.top - print.top + line.height / 2}px`;
  };
  window.addEventListener("resize", () => { if (check.classList.contains("is-checked")) placeCheck(); });

  const answer = (option) => {
    const stamp = new Date().toISOString().replace(/\.\d+Z$/, "Z");
    answerValue.textContent = `"${option.dataset.answer}"`;
    answerTime.textContent = `"${stamp}"`;
    answerValue.classList.add("is-written");
    answerTime.classList.add("is-written");
    options.forEach((item) => item.setAttribute("aria-pressed", String(item === option)));
    status.textContent = "Written into the example file. In CTRL, the agent reads your answer from the repository.";
    placeCheck();
    check.classList.remove("is-checked");
    void check.getBoundingClientRect();
    check.classList.add("is-checked");
  };

  options.forEach((option) => {
    option.setAttribute("aria-pressed", "false");
    option.addEventListener("click", () => answer(option));
  });

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
    const target = event.target;
    if (target instanceof Element && target.closest("input, textarea, select, [contenteditable]")) return;
    const index = ["1", "2"].indexOf(event.key);
    if (index === -1 || !poseInView()) return;
    event.preventDefault();
    answer(options[index]);
  });
})();
