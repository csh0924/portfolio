const projects = [
  {
    id: "commerce-burinake",
    category: "modeling",
    title: "Burinake",
    cardTitle: "YOLO · VLM 기반 화재 탐지 · 관제 지원 서비스",
    focus: "Multimodal · Conditional Cascade · Structured Decision",
    summary: "화재·연기 이미지 64,369장으로 YOLOv11·YOLOv12·DETR을 학습하고 탐지 지표와 Docker Latency를 비교해 YOLOv12를 선택했습니다.<br>YOLO가 준실시간으로 후보를 탐지하고 상황 변화가 확인된 경우에만 VLM이 연속 프레임과 CCTV Metadata를 분석하도록 설계했습니다.",
    role: "Team Leader · Detection Benchmark · VLM Pipeline · Inference API",
    tags: ["YOLOv12", "DETR", "VLM", "Prompt Engineering", "Structured Output", "Azure AKS"],
    period: "2026",
    link: "../projects/burinake.html?from=commerce",
    image: "../assets/projects/burinake/burinake-cover.png",
    imageAlt: "실제 화재 영상에서 불과 연기를 탐지한 Burinake YOLO 결과",
  },
  {
    id: "commerce-baram",
    category: "modeling",
    title: "바른글씨: 바람",
    cardTitle: "한글 손글씨 분석 · 교정 AI 서비스",
    focus: "Synthetic Dataset · Geometry · Segmentation · LLM Feedback",
    summary: "한글 조합 규칙과 글꼴 변형으로 합성 Dataset을 구축하고, 문자 분리·자소 Segmentation·후처리·LLM Feedback까지 총 14단계의 AI Pipeline을 설계했습니다.<br>CRAFT 중심, Voronoi와 연결 성분 Reclaim, 유형별 FPN을 결합해 손글씨를 문자·자소 단위로 분석했습니다.",
    role: "Dataset Engineering · Computer Vision Pipeline · Python Analysis Server",
    tags: ["PyTorch", "CRAFT", "FPN", "OpenCV", "Gemini API"],
    period: "2025",
    link: "../projects/baram.html?from=commerce",
    image: "../assets/projects/baram/baram-segmentation-refinement.png",
    imageAlt: "초성 중성 종성 Segmentation을 보강한 바른글씨 바람 후처리 결과",
  },
  {
    id: "commerce-csas",
    category: "modeling",
    title: "CSAS",
    cardTitle: "불완전한 Ground Truth를 고려한 시설물 결함 분석",
    focus: "Incomplete Label · Logit Hint · Custom Loss · Model Serving",
    summary: "Classification Logit을 단순 판정 결과가 아닌 이미지 수준의 전역 의미 정보로 활용해 SegFormer Hint로 전달하는 Cascade를 설계했습니다.<br>누락 Label이 있는 후보의 억제를 선택적으로 완화하는 Custom Loss를 구현하고 Docker 기반 AI 서버를 AWS EKS에 연결했습니다.",
    role: "Team Leader · EDA · Classification/Segmentation · Custom Loss · Serving",
    tags: ["EfficientNet", "SegFormer", "Custom Loss", "Docker", "AWS EKS", "Weaviate"],
    period: "2026",
    link: "../projects/csas.html?from=commerce",
    image: "../assets/projects/csas/csas-cover-v2.png",
    imageAlt: "콘크리트 균열과 컴퓨터비전 분석 Overlay를 표현한 CSAS 대표 이미지",
  },
  {
    id: "commerce-itinera",
    category: "integration",
    title: "Itinera",
    cardTitle: "취향 기반 여행지 추천 · 일정 편집 서비스",
    focus: "Text · Place Data · LLM Tagging · Search Pipeline",
    summary: "Google Places의 위치·업종 정보와 리뷰에서 생성한 분위기 태그를 자체 DB·Elasticsearch에 축적했습니다.<br>DB를 먼저 검색하고 장소가 부족할 때만 외부 API를 호출하는 수집·저장 Pipeline으로 응답 지연과 반복 호출을 줄였습니다.",
    role: "Spring Boot Architecture · Place/Trip Domain · REST API · External Integration",
    tags: ["Spring Boot", "MySQL", "Elasticsearch", "Google Places API", "Gemini API"],
    period: "2025",
    link: "../projects/itinera.html?from=commerce",
    image: "../assets/projects/itinera/itinera-cover.jpg",
    imageAlt: "추천 여행지와 일정 생성 기능을 제공하는 Itinera 메인 화면",
  },
  {
    id: "commerce-emuda",
    category: "integration",
    title: "EMUDA",
    cardTitle: "감정 일기 분석 · 개인화 음악 추천 서비스",
    focus: "Text Emotion · LLM Recommendation · Music Metadata",
    summary: "BERT 감정 분석 결과와 사용자 선호 장르를 ChatGPT의 음악 추천 후보로 연결하고, Spotify의 실제 곡 정보로 보완하는 Backend Pipeline을 구축했습니다.<br>외부 API 응답을 정규화·Parsing해 MySQL에 저장하고 AWS EC2 환경에 배포했습니다.",
    role: "Spring Boot REST API · DTO · MySQL · AI/API Integration · AWS EC2",
    tags: ["Spring Boot", "BERT API", "ChatGPT API", "Spotify API", "MySQL", "AWS EC2"],
    period: "2024",
    link: "../projects/emuda.html?from=commerce",
    image: "../assets/projects/emuda/emuda-logo.jpg",
    imageAlt: "EMUDA Emotion Music Diary 로고",
  },
];

const stages = [
  {
    order: "01", period: "PROBLEM", category: "integration", label: "PROBLEM & DATA DEFINITION",
    title: "서비스 문제를 데이터 단위로 분해",
    description: "사용자 입력, 외부 데이터, 모델 출력과 실패 비용을 구분하고 어떤 정보를 저장·검색·분석할지 먼저 정의합니다.",
    reference: "ITINERA · EMUDA",
  },
  {
    order: "02", period: "DATASET", category: "modeling", label: "DATASET ENGINEERING",
    title: "학습 조건을 직접 구축",
    description: "EDA와 불균형 처리뿐 아니라 한글 조합 규칙을 데이터 생성 알고리즘으로 전환해 Pixel Label을 포함하는 합성 Dataset을 구축했습니다.",
    reference: "바른글씨: 바람 · CSAS",
  },
  {
    order: "03", period: "MODELING", category: "modeling", label: "CONSTRAINT-AWARE MODELING",
    title: "현실적인 제약을 구조에 반영",
    description: "불완전한 Ground Truth와 연결된 손글씨처럼 단일 모델만으로 해결하기 어려운 조건을 Custom Loss·Cascade·기하학적 후처리로 보완합니다.",
    reference: "CSAS · 바른글씨: 바람",
  },
  {
    order: "04", period: "EVALUATION", category: "modeling", label: "EVALUATION & TRADE-OFF",
    title: "최고 점수보다 서비스 목적에 맞는 선택",
    description: "Precision·Recall·F1·mAP·IoU뿐 아니라 Docker 환경 Latency와 실패 사례를 함께 비교해 모델과 호출 정책을 결정합니다.",
    reference: "BURINAKE · CSAS",
  },
  {
    order: "05", period: "MULTIMODAL", category: "modeling", label: "MULTIMODAL PIPELINE",
    title: "이미지·Text·Metadata를 맥락으로 결합",
    description: "YOLO의 빠른 후보 탐지와 VLM의 상황 이해를 조건부 Cascade로 연결해 위험도·근거·권고 행동을 구조화합니다.",
    reference: "BURINAKE",
  },
  {
    order: "06", period: "PRODUCT", category: "integration", label: "AI SERVICE INTEGRATION",
    title: "모델 출력을 사용자 기능으로 연결",
    description: "Inference API, Structured Output, Backend·Database와 Docker·Kubernetes 환경을 통해 분석 결과를 서비스 흐름에 통합합니다.",
    reference: "ALL PROJECTS",
  },
];

const tagDescriptions = Object.freeze({
  YOLOv12: "이미지에서 객체의 위치와 종류를 빠르게 예측하는 Object Detection 모델입니다.",
  DETR: "Transformer를 이용해 객체의 위치와 종류를 한 번에 예측하는 Object Detection 모델입니다.",
  VLM: "이미지와 Text를 함께 이해해 장면의 의미와 맥락을 분석하는 Multimodal AI 모델입니다.",
  EfficientNet: "효율적인 연산량으로 이미지 분류 특징을 추출하는 Convolutional Neural Network입니다.",
  SegFormer: "이미지의 각 Pixel을 Class로 구분하는 Transformer 기반 Semantic Segmentation 모델입니다.",
  CRAFT: "문자 영역과 문자 사이의 연결 관계를 탐지하는 Text Detection 모델입니다.",
  FPN: "서로 다른 해상도의 특징을 결합해 다양한 크기의 대상을 분석하는 구조입니다.",
  Elasticsearch: "구조화·비정형 데이터를 색인하고 빠르게 검색하는 분산 Search Engine입니다.",
  "Structured Output": "AI 응답을 정해진 Field와 Type을 가진 형식으로 반환해 서비스가 안정적으로 처리하도록 하는 방식입니다.",
});

function projectTag(tag) {
  const description = tagDescriptions[tag];
  if (!description) return `<span>${tag}</span>`;
  return `<span class="has-tooltip" tabindex="0" data-tooltip="${description}" aria-label="${tag}. ${description}">${tag}</span>`;
}

function projectCard(project) {
  return `
    <article class="project-card reveal" data-category="${project.category}" data-project="${project.id}">
      <div class="project-image ${project.category} has-image" style="--visual-color:${project.category === "modeling" ? "#1c55ff" : "#77ddd1"}">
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
