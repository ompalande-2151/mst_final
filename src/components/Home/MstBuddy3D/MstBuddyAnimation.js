import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const chatbotUrl = "/mstbuddyrobo.glb";

export default function MstBuddyAnimation(container) {
  const width = container.clientWidth || 160;
  const height = container.clientHeight || 160;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.z = 6;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: false,
    powerPreference: "high-performance",
  });

  renderer.setSize(width, height);

  // GPU_OPTAMIZATION
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  renderer.setClearColor(0x000000, 0);

  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
  directionalLight.position.set(2, 5, 5);
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0x66fcf1, 1, 100);
  pointLight.position.set(-2, -2, 2);
  scene.add(pointLight);

  const loader = new GLTFLoader();

  let botGroup = new THREE.Group();
  scene.add(botGroup);

  let modelReady = false;

  loader.load(chatbotUrl, (gltf) => {
    const model = gltf.scene;

    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const maxAxis = Math.max(size.x, size.y, size.z);
    model.scale.multiplyScalar(4.0 / maxAxis);

    box.setFromObject(model);
    box.getCenter(center);

    model.position.sub(center);

    botGroup.add(model);
    botGroup.position.y = -0.2;

    modelReady = true;
  });

  let targetRotationX = 0;
  let targetRotationY = 0;

  let isDragging = false;
  let previousX = 0;
  let previousY = 0;

  function updateRotation(clientX, clientY) {
    const rect = container.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = (clientX - centerX) / rect.width;
    const dy = (clientY - centerY) / rect.height;

    targetRotationY = THREE.MathUtils.clamp(dx * 1.2, -0.8, 0.8);
    targetRotationX = THREE.MathUtils.clamp(dy * 0.8, -0.5, 0.5);
  }

  function handleMouseMove(e) {
    if (!isDragging) {
      updateRotation(e.clientX, e.clientY);
    } else {
      const deltaX = e.clientX - previousX;
      const deltaY = e.clientY - previousY;

      targetRotationY += deltaX * 0.005;
      targetRotationX += deltaY * 0.005;

      previousX = e.clientX;
      previousY = e.clientY;
    }
  }

  function handleTouchMove(e) {
    const touch = e.touches[0];

    if (!isDragging) {
      updateRotation(touch.clientX, touch.clientY);
      return;
    }

    const deltaX = touch.clientX - previousX;
    const deltaY = touch.clientY - previousY;

    targetRotationY += deltaX * 0.01;
    targetRotationX += deltaY * 0.01;

    previousX = touch.clientX;
    previousY = touch.clientY;
  }

  function startDrag(x, y) {
    isDragging = true;
    previousX = x;
    previousY = y;
  }

  function stopDrag() {
    isDragging = false;
  }

  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("touchmove", handleTouchMove, { passive: true });

  container.addEventListener("mousedown", (e) => {
    startDrag(e.clientX, e.clientY);
  });

  container.addEventListener("mouseup", stopDrag);
  container.addEventListener("mouseleave", stopDrag);

  container.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    startDrag(t.clientX, t.clientY);
  });

  container.addEventListener("touchend", stopDrag);

  const clock = new THREE.Clock();
  let timeCounter = 0;
  let animationId;

  function animate() {
    animationId = requestAnimationFrame(animate);

    const delta = clock.getDelta();
    timeCounter += delta;

    if (modelReady) {
      botGroup.rotation.y +=
        (targetRotationY - botGroup.rotation.y) * 4 * delta;

      botGroup.rotation.x +=
        (targetRotationX - botGroup.rotation.x) * 4 * delta;

      // floating animation
      botGroup.position.y = Math.sin(timeCounter * 2) * 0.1;
    }

    renderer.render(scene, camera);
  }

  animate();

  return function destroy() {
    cancelAnimationFrame(animationId);

    renderer.dispose();

    if (container.contains(renderer.domElement)) {
      container.removeChild(renderer.domElement);
    }
  };
}
