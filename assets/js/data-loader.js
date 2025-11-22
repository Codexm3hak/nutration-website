let data = null;
const dataUrl = "data.json";

// Load JSON data (only once)
async function loadData() {
  if (data) return data;
  try {
    const response = await fetch(dataUrl);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    data = await response.json();
    return data;
  } catch (error) {
    console.error("Error loading data:", error);
    return null;
  }
}

// ---------------- Juices ----------------
async function loadJuices() {
  const data = await loadData();
  if (!data) return;

  const container = document.querySelector(".cards");
  if (!container) return;

  container.innerHTML = "";
  data.juices.forEach((juice) => {
    container.appendChild(createJuiceCard(juice));
  });
}

function createJuiceCard(juice) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${juice.image}" alt="${juice.name}" class="img-fluid rounded" />
    <div class="card-content">
      <h3>${juice.name}</h3>
      <p class="meta">
        <span>Vitamins: ${juice.vitamins}</span>
        <span>${juice.calories}</span>
      </p>
      <ul>
        ${juice.benefits.map(b => `<li><i class="fa-solid fa-circle-check"></i>${b}</li>`).join("")}
      </ul>
    </div>
  `;
  return card;
}


// ---------------- Foods ----------------
async function loadFoods() {
  const data = await loadData();
  if (!data) return;

  const container = document.querySelector("#foods .row.g-4");
  if (!container) return;

  container.innerHTML = "";
  data.foods.forEach((food) => {
    container.appendChild(createFoodCard(food));
  });
}

function createFoodCard(food) {
  const col = document.createElement("div");
  col.className = "col-12 col-sm-6 col-lg-3";
  col.innerHTML = `
    <div class="card glass h-100 card-lift">
      <img src="${food.image}" class="card-img-top img-fluid rounded" alt="${food.name}" loading="lazy">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-0">
          <h6 class="mb-0">${food.name}</h6>
          <span class="tag">${food.calories}</span>
        </div>
        <p class="small text-black-50 mb-3">${food.description}</p>
        <div class="d-flex flex-wrap gap-2">
          ${food.nutrients.map(n => `<span class="nutri-badge">${n}</span>`).join("")}
        </div>
      </div>
    </div>
  `;
  return col;
}

// ---------------- Exercises ----------------
async function loadExercises() {
  const data = await loadData();
  if (!data) return;

  const container = document.querySelector(".ex-card-container");
  if (!container) return;

  container.innerHTML = "";
  data.exercises.forEach((ex) => {
    container.appendChild(createExerciseCard(ex));
  });
}

function createExerciseCard(ex) {
  const card = document.createElement("div");
  card.className = "ex-card";
  card.innerHTML = `
    <img src="${ex.image}" alt="${ex.name}" class="img-fluid rounded">
    <p>${ex.name}</p>
    <div class="label">
      <span class="name">${ex.name}</span>
      <span class="tag">${ex.category}</span>
    </div>
  `;
  return card;
}

// ---------------- Fitness Videos ----------------
async function loadFitnessVideos() {
  const data = await loadData();
  if (!data) return;

  const container = document.querySelector(".video-container");
  if (!container) return;

  container.innerHTML = "";
  data.videos.fitness.forEach((video) => {
    container.appendChild(createVideoCard(video, "reel"));
  });
}

// ---------------- Yoga Videos ----------------
async function loadYogaVideos() {
  const data = await loadData();
  if (!data) return;

  const container = document.querySelector(".video-section");
  if (!container) return;

  container.innerHTML = "";
  data.videos.yoga.forEach((video) => {
    container.appendChild(createYogaVideoCard(video));
  });
}

function createVideoCard(video, className = "") {
  const card = document.createElement("div");
  card.className = `video-card ${className}`.trim();
  const videoId = `video-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  card.innerHTML = `
    <div class="video-wrapper">
      <video
        id="${videoId}"
        class="video-js vjs-default-skin video-player"
        controls
        preload="metadata"
        poster="${video.thumbnail}"
        data-setup='{"fluid": true, "responsive": true}'
        playsinline
        width="100%"
        height="240"
      >
        <source src="${video.src}" type="video/mp4" />
        <p class="vjs-no-js">To view this video please enable JavaScript.</p>
      </video>
      <p class="video-title">${video.title || ""}</p>
    </div>
  `;
  setTimeout(() => {
    const el = card.querySelector('.video-player');
    if (el && typeof videojs !== "undefined") initializePlayer(el);
  }, 100);
  return card;
}

function createYogaVideoCard(video) {
  const card = document.createElement("div");
  card.className = "video-card";
  const videoId = `yoga-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  card.innerHTML = `
    <div class="video-wrapper">
      <video
        id="${videoId}"
        class="video-js vjs-default-skin video-player"
        controls
        preload="metadata"
        poster="assets/img/exercise/yoga img.jpg"
        data-setup='{"fluid": true, "responsive": true}'
        playsinline
        width="100%"
        height="240"
      >
        <source src="${video.src}" type="video/mp4" />
        <p class="vjs-no-js">To view this video please enable JavaScript.</p>
      </video>
      <p class="video-title">${video.title || ""}</p>
    </div>
  `;
  setTimeout(() => {
    const el = card.querySelector('.video-player');
    if (el && typeof videojs !== "undefined") initializePlayer(el);
  }, 100);
  return card;
}

// ---------------- Yoga Tutorials ----------------
async function loadYogaTutorials() {
  const data = await loadData();
  if (!data) return;

  const sections = document.querySelectorAll(".video-section");
  if (sections.length < 2) return;

  const container = sections[1];
  container.innerHTML = "";
  data.yogaTutorials.forEach((tutorial) => {
    container.appendChild(createTutorialCard(tutorial));
  });
}

function createTutorialCard(tutorial) {
  const card = document.createElement("div");
  card.className = "video-card";
  card.innerHTML = `
    <img src="${tutorial.image}" alt="${tutorial.title}" class="img-fluid">
    <p>${tutorial.title}</p>
  `;
  return card;
}

// ---------------- Initialize All ----------------
async function initializeAll() {
  await loadData();

  if (document.querySelector(".cards")) await loadJuices();
  if (document.querySelector("#foods")) await loadFoods();
  if (document.querySelector(".ex-card-container")) await loadExercises();
  if (document.querySelector(".video-container")) await loadFitnessVideos();
  if (document.querySelectorAll(".video-section").length > 0) await loadYogaVideos();
  if (document.querySelectorAll(".video-section").length > 1) await loadYogaTutorials();
}

document.addEventListener("DOMContentLoaded", initializeAll);


