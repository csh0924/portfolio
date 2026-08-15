const projects = [
  {
    id: "server-itinera",
    category: "backend",
    title: "Itinera",
    cardTitle: "DB-first 검색과 외부 API를 연결한 여행 추천 Backend",
    focus: "Domain Modeling · REST API · Search · External Integration",
    summary: "Spring Boot MVC 기반 Place·Trip Domain과 REST API, JPA Entity 관계 및 예외 처리 구조를 설계했습니다.<br>자체 DB와 Elasticsearch를 먼저 조회하고 장소가 부족할 때만 Google Places를 호출·저장해 반복 요청의 Latency와 비용을 줄였습니다.",
    role: "Backend Architecture · Place/Trip Domain · REST API · Database · External API",
    tags: ["Spring Boot", "Spring Data JPA", "MySQL", "Elasticsearch", "Google Places API", "Gemini API"],
    period: "2025",
    link: "../projects/itinera.html?from=server",
    image: "../assets/projects/itinera/itinera-cover.jpg",
    imageAlt: "추천 여행지와 일정 편집 기능을 제공하는 Itinera 화면",
  },
  {
    id: "server-emuda",
    category: "backend",
    title: "EMUDA",
    cardTitle: "감정 분석부터 실제 음악 정보까지 연결한 Backend Pipeline",
    focus: "REST API · DTO Contract · API Orchestration · AWS EC2",
    summary: "Spring Boot REST API와 DTO를 설계하고 일기 저장, BERT 감정 분석, ChatGPT 추천, Spotify 곡 조회를 순차적인 서비스 흐름으로 연결했습니다.<br>외부 API 응답을 정규화해 MySQL에 저장하고 환경 변수·Log를 관리하며 AWS EC2에 배포했습니다.",
    role: "Backend Architecture · REST API · DTO · MySQL · External API · Deployment",
    tags: ["Spring Boot", "REST API", "MySQL", "BERT API", "ChatGPT API", "Spotify API", "AWS EC2"],
    period: "2024",
    link: "../projects/emuda.html?from=server",
    image: "../assets/projects/emuda/emuda-logo.jpg",
    imageAlt: "EMUDA Emotion Music Diary 로고",
  },
  {
    id: "server-burinake",
    category: "platform",
    title: "Burinake",
    cardTitle: "조건부 AI 호출과 사건 단위 흐름을 설계한 화재 관제 서비스",
    focus: "Inference API · Conditional Routing · Structured Output · Azure AKS",
    summary: "YOLO의 탐지 결과를 사건 단위로 병합하고 상황 변화가 있을 때만 VLM을 호출하는 조건부 Cascade로 고비용 추론의 호출 범위를 제한했습니다.<br>VLM의 JSON 응답 계약과 Inference API를 구현하고 Backend·Azure Container 환경에 연결했습니다.",
    role: "Team Leader · Service Flow · Inference API · VLM Contract · Cloud Integration",
    tags: ["Python", "REST API", "Docker", "Azure AKS", "VLM", "Structured Output"],
    period: "2026",
    link: "../projects/burinake.html?from=server",
    image: "../assets/projects/burinake/burinake-cover.png",
    imageAlt: "화재와 연기 후보를 탐지하고 관제하는 Burinake 화면",
  },
  {
    id: "server-csas",
    category: "platform",
    title: "CSAS",
    cardTitle: "AI 서버를 Container와 Kubernetes 환경에 연결한 결함 분석 서비스",
    focus: "AI Server · Docker · AWS ECR/EKS · Search / Vector DB",
    summary: "시설물 결함 분석 Pipeline을 AI Server로 구성하고 Docker 이미지와 AWS ECR·EKS 배포 흐름에 연결했습니다.<br>S3에 이미지와 Model Artifact를 저장하고 Weaviate·OpenSearch를 서비스 데이터 흐름에 연동했습니다.",
    role: "Team Leader · AI Server · Containerization · AWS Deployment · Data Integration",
    tags: ["Python", "Docker", "AWS EKS", "OpenSearch", "Weaviate", "S3"],
    period: "2026",
    link: "../projects/csas.html?from=server",
    image: "../assets/projects/csas/csas-cover-v2.png",
    imageAlt: "시설물 결함 후보를 분석하는 CSAS 화면",
  },
  {
    id: "server-baram",
    category: "platform",
    title: "바른글씨: 바람",
    cardTitle: "분석 Pipeline과 서비스 피드백을 연결한 손글씨 교정 서비스",
    focus: "Python Analysis Server · JSON Contract · Gemini Integration",
    summary: "손글씨 분석 Pipeline을 Python Server에서 실행하고 정량 분석 결과를 JSON으로 Backend에 전달하는 Interface를 구성했습니다.<br>분석 데이터를 Gemini API의 구조화된 입력으로 변환해 자형·위치·자간·기울기·크기 피드백을 생성했습니다.",
    role: "AI Pipeline · Python Analysis Server · Result Contract · LLM Integration",
    tags: ["Python", "PyTorch", "OpenCV", "Gemini API", "JSON"],
    period: "2025",
    link: "../projects/baram.html?from=server",
    image: "../assets/projects/baram/baram-segmentation-refinement.png",
    imageAlt: "손글씨 분석 결과를 서비스 피드백으로 연결하는 바른글씨 바람 화면",
  },
];

const stages = [
  {
    order: "01", period: "REQUIREMENT", category: "backend", label: "REQUIREMENT DECOMPOSITION",
    title: "서비스 흐름을 기능과 데이터 요구사항으로 분해",
    description: "사용자 행동과 화면 흐름에서 필요한 기능, 저장할 데이터, 외부 서비스 의존성과 실패 조건을 구분합니다.",
    reference: "ITINERA · EMUDA",
  },
  {
    order: "02", period: "DOMAIN", category: "backend", label: "DOMAIN & DATA MODEL",
    title: "요구사항을 Domain과 관계형 Schema로 구체화",
    description: "Place·Trip·Diary·Music의 책임과 관계를 JPA Entity로 표현하고 조회 우선순위와 Transaction 경계를 설계합니다.",
    reference: "ITINERA · EMUDA",
  },
  {
    order: "03", period: "CONTRACT", category: "backend", label: "API CONTRACT",
    title: "독립적인 개발을 위한 Interface를 먼저 정의",
    description: "DTO·JSON·Endpoint, HTTP 상태와 실패 응답을 조율해 Client·Backend·AI Server 사이의 결합도를 낮춥니다.",
    reference: "ALL PROJECTS",
  },
  {
    order: "04", period: "INTEGRATE", category: "backend", label: "DATA & API ORCHESTRATION",
    title: "외부 응답을 검증·정규화·저장 흐름으로 연결",
    description: "Google Places·LLM·BERT·Spotify의 서로 다른 응답을 서비스 Domain에 맞게 변환하고 호출 순서와 저장 책임을 구분합니다.",
    reference: "ITINERA · EMUDA",
  },
  {
    order: "05", period: "OPTIMIZE", category: "platform", label: "COST & FAILURE AWARENESS",
    title: "Latency·비용·실패 지점을 Architecture에 반영",
    description: "DB-first 검색과 조건부 VLM 호출처럼 반복되거나 비용이 큰 요청의 범위를 줄이고 실패가 전파되는 구간을 분리합니다.",
    reference: "ITINERA · BURINAKE",
  },
  {
    order: "06", period: "OPERATE", category: "platform", label: "DEPLOY & OBSERVE",
    title: "실행 환경을 재현하고 Log로 동작을 확인",
    description: "환경 변수와 실행 설정을 분리하고 EC2·Docker·Container Registry·Kubernetes 배포 및 Log 확인까지 연결합니다.",
    reference: "EMUDA · CSAS · BURINAKE",
  },
];

const tagDescriptions = Object.freeze({
  YOLOv12: "이미지에서 객체의 위치와 종류를 빠르게 예측하는 Object Detection 모델입니다.",
  DETR: "Transformer를 이용해 객체의 위치와 종류를 한 번에 예측하는 Object Detection 모델입니다.",
  EfficientNet: "효율적인 연산 구조로 이미지 분류 특징을 추출하는 Convolutional Neural Network입니다.",
  SegFormer: "이미지의 각 Pixel을 Class로 구분하는 Transformer 기반 Semantic Segmentation 모델입니다.",
  CRAFT: "문자 영역과 문자 사이의 연결 관계를 탐지하는 Text Detection 모델입니다.",
  FPN: "서로 다른 해상도의 특징을 결합해 다양한 크기의 대상을 분석하는 구조입니다.",
  Elasticsearch: "구조화·비정형 데이터를 색인하고 빠르게 검색하는 분산 Search Engine입니다.",
  Docker: "애플리케이션과 실행 환경을 하나의 재현 가능한 Container 이미지로 패키징합니다.",
  "Azure AKS": "Azure에서 Kubernetes Cluster의 배포와 운영을 관리하는 서비스입니다.",
  "AWS EKS": "AWS에서 Kubernetes Cluster의 배포와 운영을 관리하는 서비스입니다.",
});

function projectTag(tag) {
  const description = tagDescriptions[tag];
  if (!description) return `<span>${tag}</span>`;
  return `<span class="has-tooltip" tabindex="0" data-tooltip="${description}" aria-label="${tag}. ${description}">${tag}</span>`;
}

function projectCard(project) {
  return `
    <article class="project-card reveal" data-category="${project.category}" data-project="${project.id}">
      <div class="project-image ${project.category} has-image">
        <img src="${project.image}" alt="${project.imageAlt}" loading="lazy">
      </div>
      <div class="project-info">
        <div class="project-heading">
          <h3><a href="${project.link}"><small>${project.title}</small><strong>${project.cardTitle} <span aria-hidden="true">↗</span></strong></a></h3>
          <div class="project-meta"><span>${project.period}</span></div>
        </div>
        <div class="commerce-focus">${project.focus}</div>
        <p>${project.summary}</p>
        <div class="project-role"><span>ROLE :</span><strong>${project.role}</strong></div>
        <div class="project-tags">${project.tags.map(projectTag).join("")}</div>
      </div>
    </article>`;
}

function timelineRow(stage) {
  return `
    <article class="timeline-row ${stage.category} reveal">
      <div class="timeline-stage"><span>STEP ${stage.order}</span><small>${stage.period}</small></div>
      <div class="timeline-detail">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-copy"><small>${stage.label}</small><h3>${stage.title}</h3><p>${stage.description}</p></div>
        <span class="evolution-reference">${stage.reference}</span>
      </div>
    </article>`;
}

const projectGrid = document.querySelector("#project-grid");
const timeline = document.querySelector("#timeline");
projectGrid.innerHTML = projects.map(projectCard).join("");
timeline.innerHTML = stages.map(timelineRow).join("");
document.querySelector("#year").textContent = new Date().getFullYear();

const tooltip = document.createElement("div");
tooltip.className = "tag-tooltip";
tooltip.setAttribute("role", "tooltip");
tooltip.hidden = true;
document.body.append(tooltip);
let activeTag = null;

function showTooltip(tag) {
  if (!tag.dataset.tooltip) return;
  activeTag = tag;
  tooltip.textContent = tag.dataset.tooltip;
  tooltip.hidden = false;
  tooltip.style.left = "0px";
  tooltip.style.top = "0px";
  const tagRect = tag.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();
  const padding = 16;
  const left = Math.min(Math.max(tagRect.left + (tagRect.width - tooltipRect.width) / 2, padding), window.innerWidth - tooltipRect.width - padding);
  const above = tagRect.top - tooltipRect.height - 10;
  tooltip.style.left = `${Math.max(padding, left)}px`;
  tooltip.style.top = `${above >= padding ? above : tagRect.bottom + 10}px`;
}

function hideTooltip(tag = activeTag) {
  if (tag !== activeTag) return;
  tooltip.hidden = true;
  activeTag = null;
}

document.querySelectorAll(".project-tags .has-tooltip").forEach((tag) => {
  tag.addEventListener("mouseenter", () => showTooltip(tag));
  tag.addEventListener("mouseleave", () => hideTooltip(tag));
  tag.addEventListener("focus", () => showTooltip(tag));
  tag.addEventListener("blur", () => hideTooltip(tag));
});
document.addEventListener("keydown", (event) => { if (event.key === "Escape") hideTooltip(); });
window.addEventListener("scroll", () => hideTooltip(), { passive: true });
window.addEventListener("resize", () => { if (activeTag) showTooltip(activeTag); });

document.querySelectorAll(".filter-button").forEach((button) => {
  const filter = button.dataset.filter;
  const count = filter === "all" ? projects.length : projects.filter((project) => project.category === filter).length;
  button.querySelector("span").textContent = String(count).padStart(2, "0");
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".project-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const tabBar = document.querySelector(".portfolio-tabbar");
const tabs = [...document.querySelectorAll("[data-tab-target]")];
const panels = [...document.querySelectorAll("[data-tab-panel]")];
const panelIds = new Set(panels.map((panel) => panel.id));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function activateTab(tabId, { updateHistory = false, scrollToTabs = false } = {}) {
  if (!panelIds.has(tabId)) return;
  panels.forEach((panel) => { panel.hidden = panel.id !== tabId; });
  tabs.forEach((tab) => {
    const active = tab.dataset.tabTarget === tabId;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  if (updateHistory && window.location.hash !== `#${tabId}`) history.pushState({ tabId }, "", `#${tabId}`);
  if (scrollToTabs) requestAnimationFrame(() => window.scrollTo({ top: tabBar.offsetTop, behavior: reducedMotion.matches ? "auto" : "smooth" }));
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab.dataset.tabTarget, { updateHistory: true, scrollToTabs: true }));
  tab.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  });
});

window.addEventListener("popstate", () => activateTab(panelIds.has(location.hash.slice(1)) ? location.hash.slice(1) : "work", { scrollToTabs: true }));
const initialTab = location.hash.slice(1);
activateTab(panelIds.has(initialTab) ? initialTab : "work");
if (panelIds.has(initialTab)) requestAnimationFrame(() => window.scrollTo({ top: tabBar.offsetTop }));

document.querySelector(".floating-top")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});
