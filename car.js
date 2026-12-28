// Check if model-viewer is loaded
console.log('Model Viewer library loaded:', window.ModelViewerElement !== undefined);

// Car models data
const carModels = [
  {
    name: " Lamborghini Centenario ",
    model: "./assets/car5.glb",
    specs: {
      power: "630 hp",
      accel: "3.1s",
      chassis: "Carbon Fiber",
      torque: "600 Nm",
      speed: "325 km/h",
      weight: "1422 kg"
    }
  },
  {
    name: "Aventador SVJ",
    model: "./assets/car4.glb",
    specs: {
      power: "770 hp",
      accel: "2.8s",
      chassis: "Carbon Monocoque",
      torque: "720 Nm",
      speed: "350+ km/h",
      weight: "1525 kg"
    }
  },
  
  {
    name: " Lamborghini Sián FKP 37",
    model: "./assets/car3.glb",
    specs: {
      power: "1015 hp",
      accel: "2.5s",
      chassis: "Carbon Hybrid",
      torque: "725 Nm",
      speed: "350+ km/h",
      weight: "1772 kg"
    }
  }
];

let currentModelIndex = 0;

// Elements
const video = document.getElementById('scrollVideo');
const carSection = document.getElementById('car3D');
const mv = document.getElementById('mv');
const mvFullscreen = document.getElementById('mv-fullscreen');
const groundLight = document.getElementById('groundLight');
const groundSpot = document.getElementById('groundSpot');
const reflection = document.getElementById('reflection');
const title = document.querySelector('.car-title');
const specLeft = document.getElementById('specLeft');
const specRight = document.getElementById('specRight');
const hint = document.getElementById('hint');
const overlay = document.querySelector('.overlay');
const sceneWrap = document.getElementById('sceneWrap');
const cineKey = document.getElementById('cineKey');
const cineRim = document.getElementById('cineRim');
const cine3Title = document.getElementById('cine3Title');
const cine3InfoRight = document.getElementById('cine3InfoRight');
const cine3InfoLeft = document.getElementById('cine3InfoLeft');
const video2 = document.getElementById('scrollVideo2');
const cinSection = document.getElementById('cinematic3');

// Model navigation elements
const prevBtn = document.getElementById('prevModel');
const nextBtn = document.getElementById('nextModel');
const modelDots = document.getElementById('modelIndicators');
const viewModelBtn = document.getElementById('viewModelBtn');
const fullscreenModal = document.getElementById('fullscreenModal');
const closeFullscreen = document.getElementById('closeFullscreen');

// Spec value elements
const powerValue = document.getElementById('powerValue');
const accelValue = document.getElementById('accelValue');
const chassisValue = document.getElementById('chassisValue');
const torqueValue = document.getElementById('torqueValue');
const speedValue = document.getElementById('speedValue');
const weightValue = document.getElementById('weightValue');

video.pause();
video2.pause();

function clamp(v,a=0,b=1){ return Math.max(a,Math.min(b,v)); }
function lerp(a,b,t){ return a + (b-a)*t; }
function easeInOut(t){ return t<0.5 ? 2*t*t : 1 - Math.pow(-2*t+2,2)/2; }

// Model switching functions
function updateCarModel(index) {
  const model = carModels[index];
  currentModelIndex = index;
  sceneWrap.classList.remove('model-error', 'model-ready');
  document.getElementById('modelFallback').innerHTML = 'LOADING VEHICLE<span>Loading model file…</span>';
  
  console.log('Loading model:', model.model); // Debug log
  
  // Update 3D model
  mv.setAttribute('src', model.model);
  mvFullscreen.setAttribute('src', model.model);
  
  // Update title with animation
  title.style.opacity = '0';
  setTimeout(() => {
    title.textContent = model.name;
    title.style.opacity = '1';
  }, 200);
  
  // Update specs with stagger animation
  const specs = [powerValue, accelValue, chassisValue, torqueValue, speedValue, weightValue];
  const values = [model.specs.power, model.specs.accel, model.specs.chassis, 
                 model.specs.torque, model.specs.speed, model.specs.weight];
  
  specs.forEach((elem, i) => {
    elem.style.opacity = '0';
    elem.style.transform = 'translateY(10px)';
    setTimeout(() => {
      elem.textContent = values[i];
      elem.style.opacity = '1';
      elem.style.transform = 'translateY(0)';
      elem.style.transition = 'all 0.3s ease';
    }, 150 + i * 50);
  });
  
  // Update indicators
  document.querySelectorAll('.model-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

function nextModel() {
  const nextIndex = (currentModelIndex + 1) % carModels.length;
  updateCarModel(nextIndex);
}

function prevModel() {
  const prevIndex = (currentModelIndex - 1 + carModels.length) % carModels.length;
  updateCarModel(prevIndex);
}

// Event listeners for model navigation
prevBtn.addEventListener('click', prevModel);
nextBtn.addEventListener('click', nextModel);

// Model dot navigation
document.querySelectorAll('.model-dot').forEach((dot, index) => {
  dot.addEventListener('click', () => updateCarModel(index));
});

// Fullscreen functionality
viewModelBtn.addEventListener('click', () => {
  fullscreenModal.classList.add('active');
  mvFullscreen.setAttribute('src', carModels[currentModelIndex].model);
});

closeFullscreen.addEventListener('click', () => {
  fullscreenModal.classList.remove('active');
});

fullscreenModal.addEventListener('click', (e) => {
  if (e.target === fullscreenModal) {
    fullscreenModal.classList.remove('active');
  }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') prevModel();
  if (e.key === 'ArrowRight') nextModel();
  if (e.key === 'Escape' && fullscreenModal.classList.contains('active')) {
    fullscreenModal.classList.remove('active');
  }
  if (e.key === 'Enter' || e.key === ' ') {
    if (e.target === viewModelBtn) {
      fullscreenModal.classList.add('active');
    }
  }
});

// Keep the selected model stable; users can change it with arrows or dots.

// Scroll animations for feature cards and gallery
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
    }
  });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});

const storyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
    else entry.target.classList.remove('in-view');
  });
}, { threshold: 0.28 });
document.querySelectorAll('.story-card').forEach(card => storyObserver.observe(card));

const partDetail = document.getElementById('partDetail');
let partDetailOpen = false;
function openPartCard(card) {
  if (!card || !card.dataset.part) return;
  document.getElementById('partDetailTitle').textContent = card.dataset.part;
  document.getElementById('partDetailKicker').textContent = card.dataset.kicker || 'COMPONENT SPOTLIGHT';
  document.getElementById('partDetailText').textContent = card.dataset.copy || '';
  const detailImage = document.getElementById('partDetailImage');
  detailImage.removeAttribute('src');
  detailImage.src = card.dataset.image || '';
  detailImage.alt = `${card.dataset.part} component visual`;
  partDetail.classList.add('active');
  partDetail.style.display = 'grid';
  partDetail.setAttribute('aria-hidden', 'false');
  partDetailOpen = true;
}
const closePartDetail = () => {
  partDetail.classList.remove('active');
  partDetail.setAttribute('aria-hidden', 'true');
  partDetailOpen = false;
  partDetail.style.display = 'none';
  requestAnimationFrame(() => { partDetail.style.display = ''; });
};
document.addEventListener('click', e => {
  const card = e.target.closest('.part-card');
  if (card) openPartCard(card);
});
document.addEventListener('click', e => {
  if (e.target.closest('#partClose, #detailBack')) {
    e.preventDefault();
    closePartDetail();
    document.getElementById('featuresSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePartDetail(); });
window.addEventListener('keydown', e => { if (e.key === 'Escape' && partDetailOpen) closePartDetail(); });

// Staggered animation for feature cards
setTimeout(() => {
  document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.style.animation = 'fadeInUp 0.6s cubic-bezier(0.25,0.46,0.45,0.94) forwards';
  });
}, 500);

// Gallery items staggered animation
setTimeout(() => {
  document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.style.animationDelay = `${index * 0.15}s`;
    item.style.animation = 'fadeInUp 0.8s cubic-bezier(0.25,0.46,0.45,0.94) forwards';
  });
}, 1000);

let userInteracting = false;
let isLeftDown = false;

// pointer tracking: pause auto-rotate while interacting
mv.addEventListener('pointerdown', (e) => {
  if (e.button === 0) {
    isLeftDown = true;
    userInteracting = true;
    mv.removeAttribute('auto-rotate');
    hint.style.opacity = '1';
    e.stopPropagation();
  }
});

window.addEventListener('pointerup', (e) => {
  if (isLeftDown && e.button === 0) {
    isLeftDown = false;
    userInteracting = false;
    const baselineTheta = currentBaselineTheta;
    mv.setAttribute('camera-orbit', `${baselineTheta.toFixed(2)}deg 75deg auto`);
    mv.setAttribute('auto-rotate', '');
    hint.style.opacity = '0.86';
  }
});

// touch start/end also respect user interaction
mv.addEventListener('touchstart', ()=> { 
  userInteracting = true; 
  mv.removeAttribute('auto-rotate'); 
  hint.style.opacity='1'; 
}, {passive:true});

window.addEventListener('touchend', ()=> {
  userInteracting = false;
  const baselineTheta = currentBaselineTheta;
  mv.setAttribute('camera-orbit', `${baselineTheta.toFixed(2)}deg 75deg auto`);
  mv.setAttribute('auto-rotate','');
  hint.style.opacity='0.86';
});

let rafId = null;
let currentBaselineTheta = 70;
let lastFrameTime = 0;
function scrubVideo(element, target, now) {
  if (element.readyState < 2 || !Number.isFinite(element.duration)) return;
  const delta = Math.abs(element.currentTime - target);
  if (delta < 0.035) return;
  const dt = lastFrameTime ? Math.min(50, now - lastFrameTime) : 16.7;
  const blend = 1 - Math.exp(-dt / 105);
  const nextTime = element.currentTime + (target - element.currentTime) * blend;
  try { element.currentTime = nextTime; } catch {}
}

function update(now = performance.now()){
  const vh = window.innerHeight;
  const scrollTop = window.scrollY;
  const sectionHeight = vh;
  const totalVideoSections = 4; // hero panels scrubbed before 3D

  // HERO video scrubbing
  if(video.readyState >= 2 && video.duration && totalVideoSections > 0){
    const currentSection = Math.min(Math.floor(scrollTop / sectionHeight), totalVideoSections - 1);
    const sectionScroll = scrollTop - currentSection * sectionHeight;
    const sectionProgress = clamp(sectionScroll / sectionHeight);
    const sectionDuration = video.duration / totalVideoSections;
    const targetTime = sectionDuration * currentSection + sectionDuration * sectionProgress;
    scrubVideo(video, targetTime, now);
  }

  // 3D takeover progress t (0..1)
  const rect = carSection.getBoundingClientRect();
  const start = vh * 0.92;
  const end = vh * 0.28;
  let t = 1 - ((rect.top - end) / (start - end));
  t = clamp(t, 0, 1);

  // Blend hero video & overlay into 3D
  video.style.opacity = String(1 - t);
  video.style.transform = `scale(${1 - 0.06 * t})`;
  overlay.style.opacity = String(0.55 + 0.45 * t);

  // 3D transforms (bigger baseline scale)
  const baseTranslateY = 140 * (1 - t);
  const baseScale = (1.04 + (0.22 * t));
  mv.style.setProperty('--ty', `${baseTranslateY}px`);
  mv.style.setProperty('--s', String(baseScale));

  // Guided camera baseline (no zoom, only orbit)
  const baseTheta = 78;
  const targetTheta = 56;
  const theta = baseTheta - (baseTheta - targetTheta) * t;
  currentBaselineTheta = theta;

  if (!userInteracting) {
    mv.setAttribute('camera-orbit', `${theta.toFixed(2)}deg 75deg auto`);
  }

  const floorScale = 0.64 + 0.86 * t;
  groundSpot.style.transform = `scaleX(${floorScale})`;
  groundSpot.style.opacity = String(0.5 + 0.45 * t);
  groundLight.style.transform = `scaleX(${0.72 + 0.72 * t}) translateY(${-(8 * t)}px)`;
  groundLight.style.opacity = String(0.06 + 0.7 * t);
  reflection.style.opacity = String(0.02 + 0.26 * t);
  reflection.style.transform = `scaleY(${0.85 + 0.24 * t}) translateY(${8 * (1 - t)}px)`;

  // Title/specs with enhanced animations
  title.style.opacity = String(t);
  title.style.transform = `translateY(${(1 - t) * -10}px)`;
  specLeft.style.opacity = String(t);
  specLeft.style.transform = `translateX(${(1 - t) * -36}px)`;
  specRight.style.opacity = String(t);
  specRight.style.transform = `translateX(${(1 - t) * 36}px)`;

  // Navigation controls fade in
  const navOpacity = Math.min(t * 1.5, 1);
  prevBtn.style.opacity = String(navOpacity);
  nextBtn.style.opacity = String(navOpacity);
  modelDots.style.opacity = String(navOpacity);

  // Cinematic backlights grow with t
  cineKey.style.opacity = String(0.15 + 0.65 * t);
  cineRim.style.opacity = String(0.10 + 0.60 * t);

  // THIRD video section progress p (0..1)
  const cinStart = cinSection.offsetTop;
  const cinEnd = cinStart + cinSection.offsetHeight - vh;
  let p = clamp((scrollTop - cinStart) / Math.max(1, (cinEnd - cinStart)), 0, 1);
  const pe = easeInOut(p);

  // Smooth crossfade 3D -> Video2 over first ~28% with ease
  const crossWindow = 0.28;
  const out3D = clamp(1 - (pe / crossWindow), 0, 1);
  const inVid2 = clamp(pe / crossWindow, 0, 1);
  sceneWrap.style.opacity = String(out3D);
  sceneWrap.style.transform = `scale(${lerp(1, 0.97, 1 - out3D)})`;
  video2.style.opacity = String(inVid2);

  // Fade / slide-in cinematic overlays when video2 becomes visible
  const titleFade = clamp(inVid2 / 0.65, 0, 1);
  const infoFade = clamp(inVid2 / 0.5, 0, 1);

  if (cine3Title) {
    cine3Title.style.opacity = String(titleFade);
    cine3Title.style.transform = `translateX(-50%) translateY(${lerp(14, 0, titleFade)}px)`;
    cine3Title.style.filter = `saturate(${lerp(0.8,1.05,titleFade)})`;
  }
  if (cine3InfoRight) {
    cine3InfoRight.style.opacity = String(infoFade);
    cine3InfoRight.style.transform = `translateY(${lerp(28, 0, infoFade)}px) translateX(${lerp(24, 0, infoFade)}px)`;
  }
  if (cine3InfoLeft) {
    cine3InfoLeft.style.opacity = String(infoFade);
    cine3InfoLeft.style.transform = `translateY(${lerp(28, 0, infoFade)}px) translateX(${lerp(-24, 0, infoFade)}px)`;
  }

  // Scrub SECOND video by eased section progress
  if (video2.readyState >= 2 && video2.duration) {
    const target2 = video2.duration * pe;
    scrubVideo(video2, target2, now);
  }

  lastFrameTime = now;
  rafId = requestAnimationFrame(update);
}

rafId = requestAnimationFrame(update);

// model ready
mv.addEventListener('load', ()=> {
  document.getElementById('sceneWrap').classList.add('model-ready');
  mv.setAttribute('environment-image', 'neutral');
  mv.setAttribute('shadow-intensity', '0.95');
  mv.setAttribute('shadow-softness', '0.9');
  setTimeout(()=> hint.style.opacity = '0.86', 600);
});

// model ready
mv.addEventListener('load', ()=> {
  document.getElementById('sceneWrap').classList.add('model-ready');
  mv.setAttribute('environment-image', 'neutral');
  mv.setAttribute('shadow-intensity', '0.95');
  mv.setAttribute('shadow-softness', '0.9');
  mv.setAttribute('exposure', '1.4');
  setTimeout(()=> hint.style.opacity = '0.86', 600);
  console.log('Model loaded successfully');
});

mv.addEventListener('error', (e) => {
  console.error('Model Viewer Error:', e);
  document.getElementById('sceneWrap').classList.add('model-error');
  const fallback = document.getElementById('modelFallback');
  fallback.innerHTML = '3D MODEL UNAVAILABLE<span>Check the model file path or serve this page from a local web server.</span>';
  console.error('Failed to load model:', carModels[currentModelIndex].model);
});

// Better error tracking for model switching
mv.addEventListener('before-render', () => {
  console.log('Model viewer rendering...');
});

// Initialize first model
updateCarModel(1);

// Ensure model-viewer renders after a brief delay
setTimeout(() => {
  mv.setAttribute('camera-orbit', '78deg 75deg auto');
  mv.setAttribute('auto-rotate', '');
  console.log('Initial model setup complete');
}, 100);

// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Focus shortcut
window.addEventListener('keydown', (e) => { 
  if (e.key === 'm') mv && mv.focus(); 
});

// Cleanup
window.addEventListener('beforeunload', ()=> { 
  if (rafId) cancelAnimationFrame(rafId); 
});

// Add parallax effect to gallery images
window.addEventListener('scroll', () => {
  const galleryItems = document.querySelectorAll('.gallery-item img');
  galleryItems.forEach(img => {
    const rect = img.getBoundingClientRect();
    const speed = 0.5;
    const yPos = -(rect.top * speed);
    img.style.transform = `translateY(${yPos}px)`;
  });
});

