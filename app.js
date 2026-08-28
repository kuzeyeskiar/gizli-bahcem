/**
 * Gizli Bahçem Davet Evi — Application Script
 * Ambient Three.js 3D Background, GSAP 3 Animations & Dynamic Family Event Quote Calculator
 */

document.addEventListener("DOMContentLoaded", () => {
  initAmbientThreeHero();
  initGSAPEntrance();
  initEventCalculator();
});

/* ==========================================================================
   1. Three.js: Soft Ambient Golden Ring & Stardust Background (Zero Text Clash)
   ========================================================================== */
function initAmbientThreeHero() {
  const container = document.getElementById("heroCanvasWrap");
  const canvas = document.getElementById("threeCanvas");
  if (!container || !canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    55,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 7.5);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Ambient Lighting
  const ambientLight = new THREE.AmbientLight(0xfff7e6, 0.7);
  scene.add(ambientLight);

  const goldLight = new THREE.DirectionalLight(0xd4af37, 2.0);
  goldLight.position.set(4, 5, 5);
  scene.add(goldLight);

  const softEmeraldLight = new THREE.PointLight(0x10b981, 1.2, 20);
  softEmeraldLight.position.set(-5, -4, 2);
  scene.add(softEmeraldLight);

  // Group for Gentle Floating Objects
  const floatGroup = new THREE.Group();
  scene.add(floatGroup);

  // Material: Refined Satin Gold
  const goldMaterial = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.85,
    roughness: 0.28,
    transparent: true,
    opacity: 0.45
  });

  // Large Elegant Torus (Wedding Arch Motif)
  const ringGeo = new THREE.TorusGeometry(3.6, 0.06, 24, 120);
  const ringMesh = new THREE.Mesh(ringGeo, goldMaterial);
  ringMesh.rotation.x = Math.PI / 4;
  floatGroup.add(ringMesh);

  // Second Interlocking Ring
  const ringGeo2 = new THREE.TorusGeometry(3.6, 0.06, 24, 120);
  const ringMesh2 = new THREE.Mesh(ringGeo2, goldMaterial);
  ringMesh2.rotation.x = -Math.PI / 4;
  ringMesh2.rotation.y = Math.PI / 6;
  floatGroup.add(ringMesh2);

  // Floating Golden Particles
  const particleCount = 140;
  const particleGeo = new THREE.BufferGeometry();
  const particlePos = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    particlePos[i] = (Math.random() - 0.5) * 16;
    particlePos[i + 1] = (Math.random() - 0.5) * 12;
    particlePos[i + 2] = (Math.random() - 0.5) * 8;
  }

  particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));

  const particleMat = new THREE.PointsMaterial({
    color: 0xf5e6b3,
    size: 0.045,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending
  });

  const particleMesh = new THREE.Points(particleGeo, particleMat);
  floatGroup.add(particleMesh);

  // Gentle Mouse Parallax
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.8;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.8;
  });

  function onResize() {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  }
  window.addEventListener("resize", onResize);

  // Visibility Check
  let isVisible = true;
  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
  });
  observer.observe(container);

  // Animation Loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible || document.hidden) return;

    const elapsedTime = clock.getElapsedTime();

    targetX += (mouseX - targetX) * 0.04;
    targetY += (mouseY - targetY) * 0.04;

    floatGroup.rotation.y = elapsedTime * 0.08 + targetX;
    floatGroup.rotation.x = Math.sin(elapsedTime * 0.15) * 0.1 + targetY;

    renderer.render(scene, camera);
  }

  animate();
}

/* ==========================================================================
   2. GSAP: Smooth Hero Entrance Only (Cards stay 100% visible at all times!)
   ========================================================================== */
function initGSAPEntrance() {
  if (typeof gsap === "undefined") return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  // Hero Entrance (Snappy ≤ 400ms)
  const heroTL = gsap.timeline({ defaults: { duration: 0.4, ease: "power2.out" } });

  heroTL
    .from(".eyebrow-pill", { opacity: 0, y: -12 })
    .from(".hero-title", { opacity: 0, y: 20 }, "-=0.2")
    .from(".hero-desc", { opacity: 0, y: 12 }, "-=0.2")
    .from(".hero-cta-buttons .btn", { opacity: 0, y: 12, stagger: 0.08 }, "-=0.15")
    .from(".hero-features-bar", { opacity: 0, scale: 0.97 }, "-=0.1");

  // NOTE: All content sections (.service-card, .f-box, .g-card) are KEPT VISIBLE
  // without any opacity:0 ScrollTrigger locks to prevent blank space bugs!
}

/* ==========================================================================
   3. Interactive Quote Calculator
   ========================================================================== */
function initEventCalculator() {
  const state = {
    eventType: {
      id: "nisan",
      name: "Söz & Nişan",
      basePrice: 15000
    },
    guestCount: 80,
    timing: {
      id: "haftasonu_aksam",
      name: "Hafta Sonu Akşam",
      multiplier: 1.0
    },
    package: {
      id: "kokteyl",
      name: "Hafif İkramlıklar Menüsü",
      perPersonPrice: 320
    },
    addons: [
      { name: "Fotoğraf & 4K Video Çekimi", price: 6000 }
    ],
    totalPrice: 46600
  };

  // DOM Elements
  const guestSlider = document.getElementById("guestSlider");
  const guestCountDisplay = document.getElementById("guestCountDisplay");
  const totalPriceCounter = document.getElementById("totalPriceCounter");
  const perPersonDisplay = document.getElementById("perPersonDisplay");
  const summaryEventType = document.getElementById("summaryEventType");
  const summaryGuestCount = document.getElementById("summaryGuestCount");
  const summaryTiming = document.getElementById("summaryTiming");
  const summaryPackage = document.getElementById("summaryPackage");
  const whatsappQuoteBtn = document.getElementById("whatsappQuoteBtn");

  // 1. Merasim Türü
  const typeButtons = document.querySelectorAll("#eventTypeContainer .type-btn");
  typeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      typeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      state.eventType.id = btn.getAttribute("data-type");
      state.eventType.name = btn.querySelector("strong").innerText;
      state.eventType.basePrice = parseFloat(btn.getAttribute("data-base")) || 15000;

      calculateEstimate();
    });
  });

  // 2. Davetli Sayısı Slider
  if (guestSlider && guestCountDisplay) {
    guestSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      state.guestCount = val;
      guestCountDisplay.innerText = val;
      calculateEstimate();
    });
  }

  // 3. Zamanlama Seçenekleri
  const timingOptions = document.querySelectorAll(".timing-opt");
  timingOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      timingOptions.forEach((o) => o.classList.remove("active"));
      opt.classList.add("active");

      const radio = opt.querySelector("input");
      radio.checked = true;

      const val = radio.value;
      if (val === "haftasonu_aksam") {
        state.timing.id = "haftasonu_aksam";
        state.timing.name = "Hafta Sonu Akşam";
        state.timing.multiplier = 1.0;
      } else if (val === "haftasonu_gunduz") {
        state.timing.id = "haftasonu_gunduz";
        state.timing.name = "Hafta Sonu Gündüz";
        state.timing.multiplier = 0.9;
      } else {
        state.timing.id = "haftaici";
        state.timing.name = "Hafta İçi (Pzt-Prş)";
        state.timing.multiplier = 0.8;
      }

      calculateEstimate();
    });
  });

  // 4. İkram & Menü Paketleri
  const menuItems = document.querySelectorAll(".menu-item-box");
  menuItems.forEach((box) => {
    box.addEventListener("click", () => {
      menuItems.forEach((m) => m.classList.remove("active"));
      box.classList.add("active");

      state.package.id = box.getAttribute("data-pkg");
      state.package.name = box.querySelector("h5").innerText;
      state.package.perPersonPrice = parseFloat(box.getAttribute("data-pp-price")) || 320;

      calculateEstimate();
    });
  });

  // 5. İlave Hizmet Checkbox'ları
  const addonInputs = document.querySelectorAll(".addon-input");
  addonInputs.forEach((inp) => {
    inp.addEventListener("change", () => {
      syncSelectedAddons();
      calculateEstimate();
    });
  });

  function syncSelectedAddons() {
    state.addons = [];
    addonInputs.forEach((inp) => {
      if (inp.checked) {
        state.addons.push({
          name: inp.getAttribute("data-name"),
          price: parseFloat(inp.getAttribute("data-price")) || 0
        });
      }
    });
  }

  // 6. Hesaplama ve GSAP Sayaç
  let previousTotal = 46600;

  function calculateEstimate() {
    const adjustedPP = Math.round(state.package.perPersonPrice * state.timing.multiplier);
    const cateringTotal = state.guestCount * adjustedPP;

    let addonsTotal = 0;
    state.addons.forEach((a) => {
      addonsTotal += a.price;
    });

    const grandTotal = state.eventType.basePrice + cateringTotal + addonsTotal;
    state.totalPrice = grandTotal;

    // Metinleri Güncelle
    if (summaryEventType) summaryEventType.innerText = state.eventType.name;
    if (summaryGuestCount) summaryGuestCount.innerText = `${state.guestCount} Kişi`;
    if (summaryTiming) summaryTiming.innerText = state.timing.name;
    if (summaryPackage) summaryPackage.innerText = state.package.name;

    const perPerson = Math.round(grandTotal / state.guestCount);
    if (perPersonDisplay) {
      perPersonDisplay.innerText = `Kişi başı yaklaşık ~${formatNumber(perPerson)} ₺`;
    }

    // GSAP Yumuşak Sayı Hareketi
    if (typeof gsap !== "undefined" && totalPriceCounter) {
      const counterTarget = { val: previousTotal };
      gsap.to(counterTarget, {
        val: grandTotal,
        duration: 0.35,
        ease: "power2.out",
        onUpdate: () => {
          totalPriceCounter.innerText = formatNumber(Math.round(counterTarget.val));
        }
      });
      previousTotal = grandTotal;
    } else if (totalPriceCounter) {
      totalPriceCounter.innerText = formatNumber(grandTotal);
    }

    updateWhatsAppMessage();
  }

  function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  // 7. WhatsApp Teklif Mesajı (0542 324 52 03)
  function updateWhatsAppMessage() {
    if (!whatsappQuoteBtn) return;

    let addonsText = "Standart Salon Düzeni";
    if (state.addons.length > 0) {
      addonsText = state.addons.map((a) => a.name).join(", ");
    }

    const message = `Selamün aleyküm Yunus Bey,
Gizli Bahçem Davet Evi web siteniz üzerinden merasimimiz için detayları belirledik ve bir ön teklif hesapladık:

🌿 *Merasim Türü:* ${state.eventType.name}
👥 *Davetli Sayısı:* ${state.guestCount} Kişi
⏰ *Zamanlama:* ${state.timing.name}
🍽️ *İkram / Menü:* ${state.package.name}
✨ *İlave Hizmetler:* ${addonsText}
💰 *Tahmini Bütçe:* ~${formatNumber(state.totalPrice)} ₺

Müsaitlik durumunuzu öğrenmek ve salonunuzu yerinde ziyaret etmek için uygun bir gün görüşebilir miyiz?`;

    const encoded = encodeURIComponent(message);
    whatsappQuoteBtn.href = `https://wa.me/905423245203?text=${encoded}`;
  }

  // Başlangıç Çalıştırması
  syncSelectedAddons();
  calculateEstimate();
}
