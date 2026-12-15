import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export function mountScene(host: HTMLDivElement) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance", alpha: false });
  } catch {
    host.dataset.unavailable = "true";
    return () => {};
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x00141c);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x001820, 0.022);
  const camera = new THREE.PerspectiveCamera(43, window.innerWidth / window.innerHeight, 0.1, 130);
  scene.add(new THREE.HemisphereLight(0x92bcc3, 0x021219, 1.3));
  const sun = new THREE.DirectionalLight(0xc5dce0, 2.1);
  sun.position.set(9, 15, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -17; sun.shadow.camera.right = 17; sun.shadow.camera.top = 17; sun.shadow.camera.bottom = -17;
  sun.shadow.camera.far = 50; sun.shadow.bias = -0.0008;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x247f93, 1.6);
  rim.position.set(-10, 5, -9);
  scene.add(rim);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.innerWidth < 700;
  let seed = 76491;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const box = new RoundedBoxGeometry(1, 1, 1, 1, 0.075);
  const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x36505a, roughness: 0.84, metalness: 0.18 });
  const groundCount = mobile ? 100 : 180;
  const ground = new THREE.InstancedMesh(box, groundMaterial, groundCount * groundCount);
  const dummy = new THREE.Object3D();
  let k = 0;
  for (let x = 0; x < groundCount; x++) {
    for (let z = 0; z < groundCount; z++) {
      const px = (x / groundCount - 0.5) * 65;
      const pz = (z / groundCount - 0.5) * 65;
      const hills = 2.8 * Math.exp(-((px - 7) ** 2 + (pz + 5) ** 2) / 13) + 1.7 * Math.exp(-((px + 9) ** 2 + (pz + 2) ** 2) / 17);
      const wave = Math.sin(px * 0.35 + Math.sin(pz * 0.2)) * 0.27 + Math.cos(pz * 0.47) * 0.24;
      const h = 0.3 + Math.floor(Math.max(0, hills + wave + 0.35) / 0.24) * 0.24;
      dummy.position.set(px, h / 2 - 0.65, pz);
      dummy.scale.set((65 / groundCount) * 0.9, h, (65 / groundCount) * 0.9);
      dummy.updateMatrix();
      ground.setMatrixAt(k++, dummy.matrix);
    }
  }
  ground.receiveShadow = true;
  scene.add(ground);

  const voxels: number[][] = [];
  const step = mobile ? 0.14 : 0.085;
  const used = new Set<string>();
  function voxel(x: number, y: number, z: number, s = 0.105) {
    x = Math.round(x / step) * step; y = Math.round(y / step) * step; z = Math.round(z / step) * step;
    const key = `${x},${y},${z}`;
    if (!used.has(key)) { used.add(key); voxels.push([x, y, z, s]); }
  }
  for (let y = 0; y < 5.6; y += step) {
    const radius = 0.44 - y * 0.018;
    for (let x = -radius; x <= radius; x += step) for (let z = -radius; z <= radius; z += step) {
      if (x * x + z * z < radius * radius) voxel(x + Math.sin(y * 0.43) * 0.13, y, z, step * 0.83);
    }
  }
  for (let f = 0; f < 32; f++) {
    const a = f * 2.39996;
    const layer = f % 3;
    const length = layer === 0 ? 1.6 + rand() * 1.6 : 3 + rand() * 1.7;
    const rise = (layer === 0 ? 4 : layer === 1 ? 3 : 1.8) * (0.85 + rand() * 0.3);
    const drop = layer === 0 ? 0.7 : layer === 1 ? 1.5 : 2.3;
    for (let t = 0.015; t <= 1; t += 0.018) {
      const r = t * length;
      const y = 5.5 + (layer === 0 ? t : Math.sin(t * Math.PI * 0.85)) * rise - t * t * drop;
      const x = Math.cos(a) * r; const z = Math.sin(a) * r;
      voxel(x, y, z, step * 0.8);
      const leafLength = Math.sin(t * Math.PI) * (0.6 + rand() * 0.4);
      for (const side of [-1, 1]) for (let l = step; l < leafLength; l += step * 0.95) {
        voxel(x + Math.cos(a + side * 1.08) * l, y - l * 0.38 - l * l * 0.23, z + Math.sin(a + side * 1.08) * l, step * (0.7 + rand() * 0.15));
      }
    }
  }

  const uniforms = { uTime: { value: 0 }, uEnergy: { value: 0 }, uBand: { value: 0 } };
  const glowGeometry = new THREE.PlaneGeometry(3.2, 3.2);
  const glowMaterial = new THREE.ShaderMaterial({
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false,
    uniforms: { uEnergy: uniforms.uEnergy },
    vertexShader: "varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader: "varying vec2 vUv; uniform float uEnergy; void main(){float d=length((vUv-.5)*2.0);float halo=exp(-d*d*7.0)*(1.0-smoothstep(.6,1.0,d));gl_FragColor=vec4(.12,.7,.8,halo*uEnergy*.42);}",
  });
  const glow = new THREE.Mesh(glowGeometry, glowMaterial);
  glow.renderOrder = 3;
  scene.add(glow);
  const treeMaterial = new THREE.MeshStandardMaterial({ color: 0x52727c, roughness: 0.65, metalness: 0.32 });
  treeMaterial.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = "varying vec3 vVoxelWorld; varying vec3 vBoxPos; uniform float uTime; uniform float uEnergy;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vBoxPos = position;");
    shader.vertexShader = shader.vertexShader.replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\n vVoxelWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;");
    shader.fragmentShader = "varying vec3 vVoxelWorld; varying vec3 vBoxPos; uniform float uTime; uniform float uEnergy; uniform float uBand;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
      vec3 edgeAxis = smoothstep(vec3(0.40), vec3(0.48), abs(vBoxPos));
      float edge = max(edgeAxis.x*edgeAxis.y, max(edgeAxis.y*edgeAxis.z,edgeAxis.x*edgeAxis.z));
      float band = exp(-pow((vVoxelWorld.y-uBand)*1.1,2.0));
      float pulse = 0.65 + 0.35*sin(vVoxelWorld.x*2.0 + vVoxelWorld.z*2.0 + uTime);
      totalEmissiveRadiance += vec3(0.12,0.76,0.88)*uEnergy*(edge*1.8 + band*1.4*pulse);`);
  };
  const treeBox = new THREE.BoxGeometry(1, 1, 1);
  const palm = new THREE.InstancedMesh(treeBox, treeMaterial, voxels.length);
  const color = new THREE.Color();
  voxels.forEach(([x, y, z, s], i) => {
    dummy.position.set(x, y, z); dummy.scale.setScalar(s); dummy.updateMatrix(); palm.setMatrixAt(i, dummy.matrix);
    color.setScalar(0.62 + rand() * 0.38); palm.setColorAt(i, color);
  });
  palm.castShadow = true; palm.receiveShadow = true; scene.add(palm);

  const starGeometry = new THREE.BufferGeometry();
  const stars = new Float32Array((mobile ? 350 : 900) * 3);
  for (let i = 0; i < stars.length; i += 3) { stars[i] = (rand() - 0.5) * 95; stars[i + 1] = rand() * 36; stars[i + 2] = (rand() - 0.5) * 85; }
  starGeometry.setAttribute("position", new THREE.BufferAttribute(stars, 3));
  const starMaterial = new THREE.PointsMaterial({ color: 0x69b3c5, size: 0.025, transparent: true, opacity: 0.7, depthWrite: false });
  const particles = new THREE.Points(starGeometry, starMaterial);
  scene.add(particles);
  const skyGeo = new THREE.PlaneGeometry(150, 80);
  const skyMat = new THREE.ShaderMaterial({
    depthWrite: false, uniforms: {},
    vertexShader: "varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "varying vec2 vUv; void main(){float glow=exp(-length((vUv-vec2(.5,.2))*vec2(3.,4.)));gl_FragColor=vec4(mix(vec3(.001,.012,.019),vec3(.016,.17,.21),glow),1.);}",
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.position.set(0, 20, -45);
  scene.add(sky);

  const keyframes = [[0,5.5,20,4,0,0],[0.8,5.8,14,4.7,0,0],[-0.8,6,9.2,5.5,0.08,3],[1.1,2.6,8,2.6,0.65,2.5],[-0.4,4.2,9,4.2,0.85,4.2],[0.4,6.1,10,6.2,1.1,7],[0,5.5,20,4,0.6,6.5],[0,5.5,20,4,0.5,7]];
  const pointer = { x: 0, y: 0 };
  let scroll = window.scrollY, frame = 0, last = 0, active = true;
  const onPointer = (e: PointerEvent) => { pointer.x = e.clientX / window.innerWidth - 0.5; pointer.y = e.clientY / window.innerHeight - 0.5; };
  const onScroll = () => { scroll = window.scrollY; };
  const resize = () => {
    camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 700 ? 1.25 : 1.5));
  };
  const visibility = () => { active = !document.hidden; };
  window.addEventListener("pointermove", onPointer, { passive: true }); window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", resize); document.addEventListener("visibilitychange", visibility);
  const target = new THREE.Vector3();
  let initialized = false;
  function animate(time: number) {
    frame = requestAnimationFrame(animate);
    if (!active || scroll > window.innerHeight * 7.2 || (reduced.matches && initialized && time - last < 180)) return;
    const dt = Math.min((time - last) / 1000, 0.05); last = time;
    const p = reduced.matches ? 0 : THREE.MathUtils.clamp(scroll / window.innerHeight, 0, 6.999);
    const index = Math.floor(p); const t = THREE.MathUtils.smoothstep(p - index, 0, 1);
    const a = keyframes[index]; const b = keyframes[index + 1];
    const state = a.map((v, i) => THREE.MathUtils.lerp(v, b[i], t));
    const narrow = window.innerWidth < 700; const distance = narrow ? state[2] * 1.04 : state[2];
    target.set(state[0] + (reduced.matches ? 0 : pointer.x * 0.65), state[1] + (reduced.matches ? 0 : pointer.y * 0.22), distance);
    camera.position.lerp(target, initialized ? 1 - Math.exp(-dt * 5) : 1);
    camera.lookAt(0, narrow ? state[3] + 0.6 : state[3], 0);
    uniforms.uTime.value = reduced.matches ? 0 : time * 0.0007; uniforms.uEnergy.value = state[4]; uniforms.uBand.value = state[5];
    glow.position.set(0, state[5], 0.4); glow.quaternion.copy(camera.quaternion); glow.scale.setScalar(state[5] > 5 ? 2.2 : 1);
    if (!reduced.matches) particles.rotation.y = time * 0.000006;
    renderer.render(scene, camera); initialized = true;
  }
  frame = requestAnimationFrame(animate);
  return () => {
    cancelAnimationFrame(frame); window.removeEventListener("pointermove", onPointer); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", resize); document.removeEventListener("visibilitychange", visibility);
    box.dispose(); ground.dispose(); palm.dispose(); treeBox.dispose(); groundMaterial.dispose(); treeMaterial.dispose(); starGeometry.dispose(); starMaterial.dispose(); skyGeo.dispose(); skyMat.dispose(); glowGeometry.dispose(); glowMaterial.dispose(); sun.shadow.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
  };
}
