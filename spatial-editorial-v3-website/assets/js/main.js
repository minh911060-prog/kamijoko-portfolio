(() => {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const spatial = document.querySelector("#spatial-grid");
  const experiments = document.querySelector("#experiments-grid");
  const dialog = document.querySelector("#project-dialog");

  function card(project) {
    const article = document.createElement("article");
    article.className = "project-card";
    const visual = document.createElement("div");
    visual.className = "project-image";
    if (project.image) {
      const img = document.createElement("img");
      img.src = project.image; img.alt = project.title;
      visual.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "image-placeholder";
      placeholder.innerHTML = `<span>ADD IMAGE<br>${project.id}</span>`;
      visual.appendChild(placeholder);
    }
    const content = document.createElement("div");
    content.className = "card-content";
    content.innerHTML = `<div class="card-index">${project.index}</div>
      <h3>${project.title}</h3><p>${project.description}</p>
      <div class="card-bottom"><div class="tags"><span>${project.category}</span></div>
      <button class="view-link" type="button">OPEN ↗</button></div>`;
    content.querySelector("button").addEventListener("click", () => openProject(project));
    article.append(visual, content);
    return article;
  }

  projects.filter(p => p.group === "spatial").forEach(p => spatial.appendChild(card(p)));
  projects.filter(p => p.group === "experiment").forEach(p => experiments.appendChild(card(p)));

  function openProject(p) {
    document.querySelector("#dialog-category").textContent = p.index;
    document.querySelector("#dialog-title").textContent = p.title;
    document.querySelector("#dialog-intro").textContent = p.description;
    document.querySelector("#dialog-meta").innerHTML = (p.meta || []).map(x => `<div>${x}</div>`).join("");
    const media = document.querySelector("#dialog-media");
    media.innerHTML = "";
    (p.gallery && p.gallery.length ? p.gallery : (p.image ? [p.image] : [])).forEach(src => {
      const img = document.createElement("img"); img.src = src; img.alt = p.title; media.appendChild(img);
    });
    // Project-specific process media: images and MP4 recordings.
    (p.processMedia || []).forEach(item => {
      const block = document.createElement("section");
      block.className = "process-media-block";
      const heading = document.createElement("h3");
      heading.textContent = item.heading || "PROCESS";
      block.appendChild(heading);
      if (item.src) {
        if (item.type === "video") {
          const video = document.createElement("video");
          video.src = item.src;
          video.controls = true;
          video.playsInline = true;
          video.preload = "metadata";
          video.setAttribute("aria-label", item.heading || p.title);
          block.appendChild(video);
        } else {
          const img = document.createElement("img");
          img.src = item.src;
          img.alt = item.heading || p.title;
          block.appendChild(img);
        }
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "process-media-placeholder";
        placeholder.innerHTML = `<span>${item.type === "video" ? "ADD MP4 VIDEO" : "ADD IMAGE"}</span><code>${item.filename || "Add a file path in projects.js"}</code>`;
        block.appendChild(placeholder);
      }
      if (item.caption) {
        const caption = document.createElement("p");
        caption.className = "process-caption";
        caption.textContent = item.caption;
        block.appendChild(caption);
      }
      media.appendChild(block);
    });
    if (p.model) {
      const viewer = document.createElement("model-viewer");
      viewer.setAttribute("src", p.model);
      viewer.setAttribute("camera-controls", "");
      viewer.setAttribute("auto-rotate", "");
      viewer.setAttribute("shadow-intensity", "1");
      media.appendChild(viewer);
    }
    if (!media.children.length) media.innerHTML = '<div class="image-placeholder"><span>ADD PROJECT IMAGES IN assets/images/</span></div>';
    const sections = document.querySelector("#dialog-sections");
    sections.innerHTML = "";
    (p.sections || []).forEach(([heading, body]) => {
      const section = document.createElement("div"); section.className = "case-section";
      const h = document.createElement("h4"); h.textContent = heading;
      const para = document.createElement("p"); para.textContent = body;
      section.append(h, para); sections.appendChild(section);
    });
    dialog.showModal();
  }
  document.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
})();

/* INTERACTIVE PLANET */
const hero = document.querySelector(".hero");
const planet = document.querySelector(".hero-planet");

if (hero && planet) {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    targetY = (x - 0.5) * 60;
    targetX = (0.5 - y) * 45;
  });

  hero.addEventListener("mouseleave", () => {
    targetX = 0;
    targetY = 0;
  });

  function animatePlanet() {
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;

    planet.style.transform =
      `rotateX(${currentX}deg) rotateY(${currentY}deg)`;

    requestAnimationFrame(animatePlanet);
  }

  animatePlanet();
}
