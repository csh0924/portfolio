const projects = [
  {
    id: "ml-burinake",
    category: "modeling",
    title: "Burinake",
    cardTitle: "Object Detection Benchmark와 조건부 AI Serving",
    focus: "Model Training · Recall · Latency · Azure Serving",
    summary: "화재·연기 이미지 64,369장을 통합하고 YOLOv11·YOLOv12·DETR을 각각 학습했습니다.<br>탐지 도메인의 미탐 비용을 고려해 Recall을 핵심 지표로 두고 Docker Latency를 함께 비교하여 YOLOv12를 선택했습니다.",
    role: "Team Leader · Detection Pipeline · Model Benchmark · Inference API",
    tags: ["YOLOv12", "DETR", "Recall", "Docker", "Azure AKS"],
    period: "2026",
    link: "../projects/burinake.html?from=ml-backend",
    image: "../assets/projects/burinake/burinake-cover.png",
    imageAlt: "화재와 연기 후보를 탐지한 Burinake YOLO 결과",
  },
  {
    id: "ml-csas",
    category: "modeling",
    title: "CSAS",
    cardTitle: "불완전한 Ground Truth를 고려한 결함 분석 Pipeline",
    focus: "Logit Hint · Custom Loss · Docker · AWS EKS",
    summary: "EfficientNet의 Classification Logit을 이미지 수준의 전역 의미 정보로 활용해 SegFormer Hint로 전달하는 Cascade를 설계했습니다.<br>미표기 결함의 억제를 완화하는 Custom Loss와 AI 서버를 구현해 Docker·AWS EKS 환경에 연결했습니다.",
    role: "Team Leader · EDA · Classification/Segmentation · Custom Loss · Serving",
    tags: ["EfficientNet", "SegFormer", "Custom Loss", "Docker", "AWS EKS", "Weaviate"],
    period: "2026",
    link: "../projects/csas.html?from=ml-backend",
    image: "../assets/projects/csas/csas-cover-v2.png",
    imageAlt: "콘크리트 균열과 결함 후보를 분석한 CSAS 결과",
  },
  {
    id: "ml-baram",
    category: "modeling",
    title: "바른글씨: 바람",
    cardTitle: "Dataset부터 분석 서버까지 구축한 14단계 AI Pipeline",
    focus: "Synthetic Dataset · FPN · Geometry · Python Inference",
    summary: "한글 조합 규칙과 글꼴 변형으로 합성 Dataset을 구축하고 문자 분리·자소 Segmentation·후처리·분석 서버까지 총 14단계의 AI Pipeline을 설계했습니다.<br>CRAFT 중심, Voronoi와 연결 성분 Reclaim, 유형별 FPN을 결합해 손글씨를 문자·자소 단위로 분석했습니다.",
    role: "Dataset Engineering · CV Pipeline · Post-processing · Python Analysis Server",
    tags: ["PyTorch", "CRAFT", "FPN", "OpenCV", "Gemini API"],
    period: "2025",
    link: "../projects/baram.html?from=ml-backend",
    image: "../assets/projects/baram/baram-segmentation-refinement.png",
    imageAlt: "한글 자소 Segmentation 후처리 결과",
  },
  {
    id: "ml-itinera",
    category: "serving",
    title: "Itinera",
    cardTitle: "DB-first 검색과 외부 API를 연결한 추천 Backend",
    focus: "Spring Backend · Data Flow · Search · External API",
    summary: "Spring Boot MVC 기반 Place·Trip 도메인과 REST API를 설계하고, 자체 DB·Elasticsearch를 우선 조회하는 검색 흐름을 구현했습니다.<br>장소가 부족할 때만 Google Places를 호출해 저장하여 외부 API의 응답 지연과 반복 호출을 줄였습니다.",
    role: "Spring Boot Architecture · Place/Trip Domain · REST API · Data Pipeline",
    tags: ["Spring Boot", "MySQL", "Elasticsearch", "Google Places API", "Gemini API"],
    period: "2025",
    link: "../projects/itinera.html?from=ml-backend",
    image: "../assets/projects/itinera/itinera-cover.jpg",
    imageAlt: "추천 여행지와 일정 편집 기능을 제공하는 Itinera 화면",
  },
  {
    id: "ml-emuda",
    category: "serving",
    title: "EMUDA",
    cardTitle: "BERT·LLM·Spotify를 연결한 순차 Backend Pipeline",
    focus: "REST API · AI Integration · Response Parsing · AWS EC2",
    summary: "BERT 감정 분석 결과와 사용자 선호 장르를 ChatGPT 추천 후보로 연결하고 Spotify의 실제 곡 정보로 보완하는 Backend Pipeline을 구축했습니다.<br>외부 API 응답을 정규화·Parsing해 MySQL에 저장하고 AWS EC2 환경에 배포했습니다.",
    role: "REST API · DTO · MySQL · AI/API Integration · AWS EC2",
    tags: ["Spring Boot", "BERT API", "ChatGPT API", "Spotify API", "MySQL", "AWS EC2"],
    period: "2024",
    link: "../projects/emuda.html?from=ml-backend",
    image: "../assets/projects/emuda/emuda-logo.jpg",
    imageAlt: "EMUDA Emotion Music Diary 로고",
  },
];

const stages = [
  {
    order: "01", period: "DATA", category: "modeling", label: "DATA & MODELING",
    title: "학습 조건과 모델 Pipeline을 직접 구성",
    description: "EDA·불균형 처리·합성 Dataset을 통해 학습 조건을 구성하고, Pre-trained Model에 Loss·Cascade·후처리를 결합합니다.",
    reference: "바람 · CSAS · BURINAKE",
  },
  {
    order: "02", period: "EVALUATE", category: "modeling", label: "DOMAIN EVALUATION",
    title: "도메인의 실패 비용을 평가 기준으로 전환",
    description: "화재 탐지의 미탐 비용을 고려해 Recall을 핵심 지표로 두고 Precision·mAP와 Docker Latency를 함께 비교합니다.",
    reference: "BURINAKE",
  },
  {
    order: "03", period: "CONTRACT", category: "serving", label: "MODEL CONTRACT",
    title: "모델 입출력과 실패 조건을 서비스 계약으로",
    description: "전처리·입력 Shape·출력 값과 오류 범위를 명시하고 Backend가 안정적으로 사용할 수 있는 응답 구조로 변환합니다.",
    reference: "ALL PROJECTS",
  },
  {
    order: "04", period: "INFERENCE", category: "serving", label: "INFERENCE API",
    title: "모델 Pipeline을 Endpoint로 제공",
    description: "Python 분석 서버와 AI Inference API를 구현하고 Spring Backend·Database·Cloud 서비스 흐름에 연결합니다.",
    reference: "바람 · CSAS · BURINAKE",
  },
  {
    order: "05", period: "OPTIMIZE", category: "modeling", label: "TRADE-OFF & ROUTING",
    title: "정확도·Latency·호출 범위를 함께 설계",
    description: "가장 높은 점수만 선택하지 않고 실시간성, 미탐 비용과 고비용 모델의 호출 조건을 함께 비교해 Pipeline을 결정합니다.",
    reference: "BURINAKE",
  },
  {
    order: "06", period: "DEPLOY", category: "serving", label: "CONTAINER DEPLOY",
    title: "Docker 이미지에서 Kubernetes 환경까지",
    description: "AI 서버를 Docker 이미지로 구성하고 Registry와 AWS EKS·Azure AKS 환경에 연결해 Pod 단위 배포·확장이 가능한 구조를 만듭니다.",
    reference: "CSAS · BURINAKE",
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
