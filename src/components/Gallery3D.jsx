import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { STORIES } from '../data/portfolio';

const SMALL_QUERY = '(max-width: 819px), (orientation: portrait) and (max-width: 1100px), (orientation: landscape) and (max-height: 500px)';
const R = 18;
const RIN = 12.2;
const H = 6.2;
const PW = 1.36;
const PH = (1.36 * 763) / 567;
const PY = 1.95;
const FRAME_ASPECT = PW / PH;
const STEP = (Math.PI * 2) / 36;

function makeGradTex(stops) {
  const cv = document.createElement('canvas');
  cv.width = 4;
  cv.height = 256;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  for (const [t, c] of stops) g.addColorStop(t, c);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowTex() {
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 512;
  const ctx = cv.getContext('2d');
  ctx.save();
  ctx.translate(128, 186);
  ctx.scale(1, 1.3);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 128);
  g.addColorStop(0, 'rgba(255,196,120,0.95)');
  g.addColorStop(0.32, 'rgba(255,196,120,0.59)');
  g.addColorStop(0.66, 'rgba(255,196,120,0.19)');
  g.addColorStop(1, 'rgba(255,196,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(-128, -256, 256, 512);
  ctx.restore();

  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createLinearGradient(0, 0, 0, 512);
  mask.addColorStop(0, 'rgba(255,255,255,1)');
  mask.addColorStop(0.4, 'rgba(255,255,255,1)');
  mask.addColorStop(0.7, 'rgba(255,255,255,0.16)');
  mask.addColorStop(0.9, 'rgba(255,255,255,0)');
  mask.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, 256, 512);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeShadowTex() {
  const cv = document.createElement('canvas');
  cv.width = 128;
  cv.height = 128;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,0,0,0.5)');
  g.addColorStop(0.25, 'rgba(0,0,0,0.5)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowGeo(rr, sign) {
  const geo = new THREE.PlaneGeometry(1.75 * PW, 1.6 * PH, 32, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    pos.setZ(i, sign * (rr - Math.sqrt(Math.max(0, rr * rr - x * x))));
  }
  pos.needsUpdate = true;
  return geo;
}

function nearestAngle(angle, ref) {
  const tau = Math.PI * 2;
  let diff = (angle - ref) % tau;
  if (diff > Math.PI) diff -= tau;
  if (diff < -Math.PI) diff += tau;
  return ref + diff;
}

export function Gallery3D({
  view,
  lastStoryIdx,
  focusTrigger,
  onIntroComplete,
  onOpenStory,
  onOpenPortfolio,
  onOpenBooking,
  onCloseTopModalOrDrawer,
}) {
  const mountRef = useRef(null);
  const veilRef = useRef(null);
  const pillRef = useRef(null);
  const guiRef = useRef(null);
  const headlineRef = useRef(null);
  const headlineRowRef = useRef(null);
  const actionsRef = useRef(null);

  const [isFocused, setIsFocused] = useState(false);
  const viewRef = useRef(view);
  viewRef.current = view;

  const callbacksRef = useRef({ onIntroComplete, onOpenStory, onCloseTopModalOrDrawer });
  callbacksRef.current = { onIntroComplete, onOpenStory, onCloseTopModalOrDrawer };

  const ctrlRef = useRef(null);

  useEffect(() => {
    const smallMQ = window.matchMedia(SMALL_QUERY);
    const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isSmall = () => smallMQ.matches;
    const isPortraitSmall = () => isSmall() && window.innerHeight > window.innerWidth;
    const isReduced = () => reducedMQ.matches;
    const isOverlayOpen = () => viewRef.current !== 'gallery';

    const getD = () => (isPortraitSmall() ? 0.14 + 0.9 * STEP : 0.14);
    const getWalkPose = () =>
      isPortraitSmall()
        ? { r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 }
        : { r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };

    const getFocusPose = (wall) => {
      if (isPortraitSmall()) {
        return wall === 'outer'
          ? { r: 18 - 5.2, yaw: Math.PI / 2, y: PY - 1.05, pitch: 0 }
          : { r: 12.2 + 5.2, yaw: -Math.PI / 2, y: PY - 1.05, pitch: 0 };
      }
      return wall === 'outer'
        ? { r: 18 - 4.26, yaw: Math.PI / 2, y: PY - 0.52, pitch: 0 }
        : { r: 12.2 + 4.26, yaw: -Math.PI / 2, y: PY - 0.52, pitch: 0 };
    };

    const mount = mountRef.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#26232C');
    scene.fog = new THREE.Fog('#26232C', 10, 46);

    const camera = new THREE.PerspectiveCamera(
      window.innerWidth >= window.innerHeight ? 56 : 70,
      window.innerWidth / window.innerHeight,
      0.05,
      100
    );

    scene.add(new THREE.HemisphereLight(0xfffdf6, 0xe9cfa6, 1.55));
    scene.add(new THREE.AmbientLight(0xfff6e6, 0.55));

    const outerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(R, R, H, 160, 1, true),
      new THREE.MeshBasicMaterial({
        map: makeGradTex([[0, '#1C1A21'], [0.2, '#2A2730'], [0.6, '#2A2730'], [0.86, '#25222B'], [1, '#18161C']]),
        side: THREE.BackSide,
      })
    );
    outerWall.position.y = 3.1;
    scene.add(outerWall);

    const innerPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true),
      new THREE.MeshBasicMaterial({
        map: makeGradTex([[0, '#1E1C23'], [0.3, '#2E2B35'], [0.8, '#2A2730'], [1, '#1A181F']]),
        side: THREE.FrontSide,
      })
    );
    innerPillar.position.y = 3.1;
    scene.add(innerPillar);

    const floorCv = document.createElement('canvas');
    floorCv.width = 1024;
    floorCv.height = 1024;
    const fCtx = floorCv.getContext('2d');
    const fGrad = fCtx.createRadialGradient(512, 512, (512 * RIN) / R, 512, 512, 512);
    fGrad.addColorStop(0, '#16141A');
    fGrad.addColorStop(0.55, '#1F1D24');
    fGrad.addColorStop(1, '#18161C');
    fCtx.fillStyle = fGrad;
    fCtx.fillRect(0, 0, 1024, 1024);
    const floorTex = new THREE.CanvasTexture(floorCv);
    floorTex.colorSpace = THREE.SRGBColorSpace;
    const floorMesh = new THREE.Mesh(new THREE.CircleGeometry(R, 160), new THREE.MeshBasicMaterial({ map: floorTex }));
    floorMesh.rotation.x = -Math.PI / 2;
    scene.add(floorMesh);

    const ceilMesh = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({ color: '#211E26', side: THREE.BackSide })
    );
    ceilMesh.rotation.x = -Math.PI / 2;
    ceilMesh.position.y = H;
    scene.add(ceilMesh);

    const outerGlowGeo = makeGlowGeo(17.98, 1);
    const innerGlowGeo = makeGlowGeo(12.22, -1);
    const shadowGeo = new THREE.PlaneGeometry(1.25 * PW, 1.18 * PH);
    const frameGeo = new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06);
    const printGeo = new THREE.PlaneGeometry(PW, PH);
    const labelGeo = new THREE.PlaneGeometry(0.92, (0.92 * 260) / 640);

    const frameMat = new THREE.MeshBasicMaterial({ color: '#B8893E' });
    const glowMat = new THREE.MeshBasicMaterial({ map: makeGlowTex(), transparent: true, depthWrite: false, fog: true });
    const shadowMat = new THREE.MeshBasicMaterial({ map: makeShadowTex(), transparent: true, depthWrite: false, fog: true });

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const printMaterials = STORIES.map(() => new THREE.MeshBasicMaterial({ color: '#2a2730' }));
    const labelMaterials = STORIES.map(() => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: true }));

    const drawLabels = () => {
      STORIES.forEach((s, idx) => {
        const cv = document.createElement('canvas');
        cv.width = 640;
        cv.height = 260;
        const ctx = cv.getContext('2d');
        ctx.clearRect(0, 0, 640, 260);
        ctx.fillStyle = '#F2ECE2';
        ctx.font = '500 54px "Newsreader", Georgia, serif';
        ctx.fillText(s.category, 30, 82);
        ctx.font = 'italic 400 50px "Newsreader", Georgia, serif';
        ctx.fillText(s.title, 30, 150);
        ctx.fillStyle = 'rgba(242,236,226,0.7)';
        ctx.font = '400 28px "DM Mono", ui-monospace, monospace';
        ctx.fillText(`${s.date.toUpperCase()} · A TO Z`, 30, 215);
        const tex = new THREE.CanvasTexture(cv);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        labelMaterials[idx].map = tex;
        labelMaterials[idx].needsUpdate = true;
      });
    };

    const printMeshes = [];
    const outerPlacements = [];

    const addPrintGroup = (wall, angle, idx) => {
      const g = new THREE.Group();
      const radius = wall === 'outer' ? 17.98 : 12.22;
      g.position.set(radius * Math.cos(angle), 0, radius * Math.sin(angle));
      if (wall === 'outer') g.lookAt(0, 0, 0);
      else g.lookAt(2 * g.position.x, 0, 2 * g.position.z);

      const glow = new THREE.Mesh(wall === 'outer' ? outerGlowGeo : innerGlowGeo, glowMat);
      glow.position.set(0, PY + 0.276 * PH, 0.005);
      g.add(glow);

      const shadow = new THREE.Mesh(shadowGeo, shadowMat);
      shadow.position.set(0.05, PY - 0.06, 0.01);
      g.add(shadow);

      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.set(0, PY, 0.045);
      g.add(frame);

      const printMesh = new THREE.Mesh(printGeo, printMaterials[idx]);
      printMesh.position.set(0, PY, 0.077);
      printMesh.userData = { idx, wall, angle, mesh: printMesh };
      g.add(printMesh);
      printMeshes.push(printMesh);

      const label = new THREE.Mesh(labelGeo, labelMaterials[idx]);
      label.position.set(-PW / 2 + 0.46, PY - PH / 2 - 0.42, 0.02);
      g.add(label);

      scene.add(g);
      if (wall === 'outer') outerPlacements.push(printMesh.userData);
    };

    for (let s = 0; s < 36; s++) addPrintGroup('outer', s * ((Math.PI * 2) / 36), s % STORIES.length);
    for (let k = 0; k < 24; k++) addPrintGroup('inner', (k + 0.5) * ((Math.PI * 2) / 24), (k + 4) % STORIES.length);

    let pose = { th: getD(), ...getWalkPose() };
    let targetTh = pose.th;
    let focusedItem = null;
    let activeGlide = null;
    let introAnim = null;
    let introStarted = false;

    const applyCamera = () => {
      const { th, r, yaw, y, pitch } = pose;
      const px = r * Math.cos(th);
      const pz = r * Math.sin(th);
      const tx = Math.sin(th);
      const tz = -Math.cos(th);
      const nx = Math.cos(th);
      const nz = Math.sin(th);
      const dx = Math.cos(yaw) * tx + Math.sin(yaw) * nx;
      const dz = Math.cos(yaw) * tz + Math.sin(yaw) * nz;
      camera.position.set(px, y, pz);
      camera.lookAt(px + dx, y + pitch, pz + dz);
    };

    const startGlide = (toPose, duration = 0.95) => {
      if (isReduced()) {
        pose = { ...toPose };
        targetTh = pose.th;
        activeGlide = null;
        applyCamera();
        return;
      }
      activeGlide = { from: { ...pose }, to: { ...toPose }, t: 0, dur: duration };
    };

    const projectMeshScreenBox = (mesh) => {
      const hw = PW / 2;
      const hh = PH / 2;
      const corners = [
        new THREE.Vector3(-hw, -hh, 0),
        new THREE.Vector3(hw, -hh, 0),
        new THREE.Vector3(-hw, hh, 0),
        new THREE.Vector3(hw, hh, 0),
      ];
      mesh.updateWorldMatrix(true, false);
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const c of corners) {
        c.applyMatrix4(mesh.matrixWorld).project(camera);
        const sx = (c.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-c.y * 0.5 + 0.5) * window.innerHeight;
        if (sx < minX) minX = sx;
        if (sx > maxX) maxX = sx;
        if (sy < minY) minY = sy;
        if (sy > maxY) maxY = sy;
      }
      return { left: minX, top: minY, width: maxX - minX, height: maxY - minY };
    };

    let lastPointer = { x: 0, y: 0 };
    const updatePill = (hitItem) => {
      const pill = pillRef.current;
      if (!pill) return;
      if (isSmall()) {
        if (focusedItem && !isOverlayOpen()) {
          const box = projectMeshScreenBox(focusedItem.mesh);
          pill.style.left = `${box.left + box.width / 2}px`;
          pill.style.top = `${box.top + box.height * 0.55}px`;
          pill.classList.add('visible');
        } else {
          pill.classList.remove('visible');
        }
        return;
      }
      if (focusedItem && hitItem === focusedItem && !isOverlayOpen()) {
        pill.style.left = `${lastPointer.x}px`;
        pill.style.top = `${lastPointer.y}px`;
        pill.classList.add('visible');
      } else {
        pill.classList.remove('visible');
      }
    };

    const focusPrint = (item) => {
      focusedItem = item;
      setIsFocused(true);
      const destTh = nearestAngle(item.angle, pose.th);
      const fp = getFocusPose(item.wall);
      targetTh = destTh;
      startGlide({ th: destTh, ...fp }, 0.95);
      updatePill(null);
    };

    const stepBack = () => {
      if (!focusedItem) return;
      focusedItem = null;
      setIsFocused(false);
      updatePill(null);
      const destTh = pose.th + getD();
      targetTh = destTh;
      startGlide({ th: destTh, ...getWalkPose() }, 0.95);
    };

    const snapStep = (d) => {
      if (isOverlayOpen()) return;
      if (focusedItem) stepBack();
      const D = getD();
      targetTh = (Math.round((targetTh - D) / STEP) - d) * STEP + D;
    };

    ctrlRef.current = {
      snapStep,
      focusNearestOuter: (idx) => {
        const matches = outerPlacements.filter((p) => p.idx === idx);
        if (!matches.length) return;
        let best = matches[0];
        let bestDist = Infinity;
        for (const m of matches) {
          const dist = Math.abs(nearestAngle(m.angle, pose.th) - pose.th);
          if (dist < bestDist) {
            bestDist = dist;
            best = m;
          }
        }
        focusPrint(best);
      },
      clearPill: () => updatePill(null),
    };

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const pickPrint = (clientX, clientY) => {
      pointerNDC.x = (clientX / window.innerWidth) * 2 - 1;
      pointerNDC.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(printMeshes, false);
      return hits.length ? hits[0].object.userData : null;
    };

    let dragState = null;

    const onWheel = (e) => {
      if (isOverlayOpen()) return;
      e.preventDefault();
      if (focusedItem) stepBack();
      const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      targetTh += -dy * 0.0016;
    };

    const onPointerDown = (e) => {
      if (isOverlayOpen() || e.button !== 0) return;
      dragState = { x0: e.clientX, y0: e.clientY, th0: targetTh, moved: false, id: e.pointerId };
      mount.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
      lastPointer.x = e.clientX;
      lastPointer.y = e.clientY;
      if (dragState && dragState.id === e.pointerId) {
        const dx = e.clientX - dragState.x0;
        const dy = e.clientY - dragState.y0;
        if (!dragState.moved && Math.hypot(dx, dy) > 6) {
          dragState.moved = true;
          mount.classList.add('grabbing');
          if (focusedItem) {
            stepBack();
            dragState.th0 = targetTh;
          }
        }
        if (dragState.moved) {
          const rate = isSmall() ? 0.0042 : 0.0022;
          const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
          targetTh = dragState.th0 + delta * rate;
        }
      } else if (!isOverlayOpen()) {
        const hit = pickPrint(e.clientX, e.clientY);
        mount.classList.toggle('over-print', !!hit);
        updatePill(hit);
      }
    };

    const onPointerUp = (e) => {
      if (!dragState || dragState.id !== e.pointerId) return;
      const wasMoved = dragState.moved;
      dragState = null;
      mount.classList.remove('grabbing');
      if (!wasMoved && !isOverlayOpen()) {
        const hit = pickPrint(e.clientX, e.clientY);
        if (hit) {
          if (focusedItem === hit) {
            callbacksRef.current.onOpenStory(hit.idx, projectMeshScreenBox(hit.mesh));
          } else {
            focusPrint(hit);
          }
        } else if (focusedItem) {
          stepBack();
        }
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (callbacksRef.current.onCloseTopModalOrDrawer()) return;
        if (focusedItem && !isOverlayOpen()) stepBack();
        return;
      }
      if (isOverlayOpen()) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') snapStep(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') snapStep(-1);
    };

    const positionEnterLink = () => {
      if (!actionsRef.current || !headlineRef.current || !headlineRowRef.current) return;
      if (isSmall()) {
        actionsRef.current.style.left = '';
        return;
      }
      const u = Math.min(window.innerWidth / 1440, window.innerHeight / 900);
      const hRect = headlineRef.current.getBoundingClientRect();
      const rRect = headlineRowRef.current.getBoundingClientRect();
      actionsRef.current.style.left = `${hRect.right - rRect.left + 26 * u}px`;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.fov = w >= h ? 56 : 70;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      positionEnterLink();
      if (!focusedItem && !activeGlide && !introAnim) {
        const wp = getWalkPose();
        pose.r = wp.r;
        pose.yaw = wp.yaw;
        pose.y = wp.y;
        pose.pitch = wp.pitch;
      }
    };

    const startOpening = () => {
      if (introStarted) return;
      introStarted = true;
      renderer.domElement.classList.add('ready');
      positionEnterLink();

      if (isReduced()) {
        if (veilRef.current) veilRef.current.style.display = 'none';
        guiRef.current?.querySelectorAll('.mask-in').forEach((el) => {
          el.style.transform = 'translateY(0)';
        });
        callbacksRef.current.onIntroComplete();
        return;
      }

      if (veilRef.current) {
        veilRef.current
          .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: 'ease-out', fill: 'forwards' })
          .onfinish = () => {
            if (veilRef.current) veilRef.current.style.display = 'none';
          };
      }

      const wp = getWalkPose();
      const D = getD();
      targetTh = D;
      introAnim = {
        from: { th: D + 0.16, r: wp.r - 0.35, yaw: wp.yaw, y: wp.y, pitch: wp.pitch },
        to: { th: D, ...wp },
        t: 0,
        dur: 1.4,
      };
      pose = { ...introAnim.from };

      const masked = Array.from(guiRef.current?.querySelectorAll('.mask-in') || []);
      masked.forEach((el, idx) => {
        el.animate([{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }], {
          duration: 1000,
          delay: 250 + idx * 60,
          easing: 'cubic-bezier(.2,.7,.2,1)',
          fill: 'both',
        });
      });

      const navItems = Array.from(document.querySelectorAll('.nav-item-anim'));
      navItems.forEach((el, i) => {
        el.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 1000,
          delay: 250 + (masked.length + i) * 60,
          easing: 'cubic-bezier(.2,.7,.2,1)',
          fill: 'both',
        });
      });
      callbacksRef.current.onIntroComplete();
    };

    let loadedCount = 0;
    let fontsReady = false;
    const checkStart = () => {
      if (loadedCount >= STORIES.length && fontsReady) startOpening();
    };

    Promise.all([
      document.fonts.load('500 54px "Newsreader"'),
      document.fonts.load('italic 400 50px "Newsreader"'),
      document.fonts.load('400 28px "DM Mono"'),
      document.fonts.ready,
    ]).then(() => {
      drawLabels();
      positionEnterLink();
      fontsReady = true;
      checkStart();
    });

    const loader = new THREE.TextureLoader();
    STORIES.forEach((s, i) => {
      loader.load(
        s.img,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = maxAniso;
          const imgAspect = tex.image.width / tex.image.height;
          if (imgAspect > FRAME_ASPECT) {
            const rx = FRAME_ASPECT / imgAspect;
            tex.repeat.set(rx, 1);
            tex.offset.set((1 - rx) / 2, 0);
          } else {
            const ry = imgAspect / FRAME_ASPECT;
            tex.repeat.set(1, ry);
            tex.offset.set(0, (1 - ry) / 2);
          }
          tex.needsUpdate = true;
          printMaterials[i].color.setHex(0xffffff);
          printMaterials[i].map = tex;
          printMaterials[i].needsUpdate = true;
          loadedCount++;
          checkStart();
        },
        undefined,
        () => {
          loadedCount++;
          checkStart();
        }
      );
    });

    const failsafe = setTimeout(startOpening, 4000);

    mount.addEventListener('wheel', onWheel, { passive: false });
    mount.addEventListener('pointerdown', onPointerDown);
    mount.addEventListener('pointermove', onPointerMove);
    mount.addEventListener('pointerup', onPointerUp);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    smallMQ.addEventListener('change', onResize);

    let rafId = 0;
    let lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (introAnim) {
        introAnim.t += dt;
        const u = Math.min(1, introAnim.t / introAnim.dur);
        const e = u === 1 ? 1 : 1 - Math.pow(2, -10 * u);
        pose.th = introAnim.from.th + (introAnim.to.th - introAnim.from.th) * e;
        pose.r = introAnim.from.r + (introAnim.to.r - introAnim.from.r) * e;
        if (u >= 1) introAnim = null;
      } else if (activeGlide) {
        activeGlide.t += dt;
        const u = Math.min(1, activeGlide.t / activeGlide.dur);
        const eTh = 1 - Math.pow(1 - u, 4);
        const eYaw = 1 - Math.pow(1 - u, 2);
        const eRest = 1 - Math.pow(1 - u, 3);
        pose.th = activeGlide.from.th + (activeGlide.to.th - activeGlide.from.th) * eTh;
        pose.yaw = activeGlide.from.yaw + (activeGlide.to.yaw - activeGlide.from.yaw) * eYaw;
        pose.r = activeGlide.from.r + (activeGlide.to.r - activeGlide.from.r) * eRest;
        pose.y = activeGlide.from.y + (activeGlide.to.y - activeGlide.from.y) * eRest;
        pose.pitch = activeGlide.from.pitch + (activeGlide.to.pitch - activeGlide.from.pitch) * eRest;
        if (u >= 1) {
          activeGlide = null;
          if (focusedItem && isSmall()) updatePill(focusedItem);
        }
      } else if (!focusedItem) {
        if (isReduced()) pose.th = targetTh;
        else pose.th += (targetTh - pose.th) * (1 - Math.exp(-dt / 0.36));
      }

      applyCamera();
      if (focusedItem && !activeGlide && isSmall()) updatePill(focusedItem);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    applyCamera();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(failsafe);
      mount.removeEventListener('wheel', onWheel);
      mount.removeEventListener('pointerdown', onPointerDown);
      mount.removeEventListener('pointermove', onPointerMove);
      mount.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      smallMQ.removeEventListener('change', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    if (view !== 'gallery') ctrlRef.current?.clearPill();
  }, [view]);

  useEffect(() => {
    if (focusTrigger > 0) {
      ctrlRef.current?.focusNearestOuter(lastStoryIdx);
    }
  }, [focusTrigger, lastStoryIdx]);

  return (
    <>
      <main id="gallery" ref={mountRef} />
      <div id="veil" ref={veilRef} />

      <div className={`gui${view !== 'gallery' ? ' is-hidden' : ''}`} ref={guiRef}>
        <div className="gui-arrows">
          <button
            type="button"
            className="gui-arrow"
            aria-label="Previous story"
            onClick={() => ctrlRef.current?.snapStep(-1)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M19 12H5m6-6-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            className="gui-arrow"
            aria-label="Next story"
            onClick={() => ctrlRef.current?.snapStep(1)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </button>
        </div>

        <div className="gui-hint">
          <span className="mask">
            <span className="mask-in">
              {isFocused ? 'Click the frame to view story' : 'Scroll or drag to walk the studio'}
            </span>
          </span>
          <span className="mask">
            <span className="mask-in">
              {isFocused ? 'Esc or click away to step back' : 'Click a frame to inspect story'}
            </span>
          </span>
        </div>

        <div className="gui-toggle" role="group" aria-label="View mode">
          <button type="button" className={`gui-toggle-btn${view === 'gallery' ? ' active' : ''}`}>
            3D HALL
          </button>
          <button
            type="button"
            className={`gui-toggle-btn${view === 'portfolio' ? ' active' : ''}`}
            onClick={() => onOpenPortfolio()}
          >
            PORTFOLIO
          </button>
        </div>

        <div className="gui-caption">
          <div className="gui-kicker">
            <span className="mask">
              <span className="mask-in">MORADABAD · WEDDING · PRE-WEDDING · DRONE</span>
            </span>
          </div>
          <div className="gui-headline-row" ref={headlineRowRef}>
            <div className="gui-headline-wrap">
              <span className="mask-inline">
                <span className="mask-in">
                  <h1 className="gui-headline" ref={headlineRef}>
                    TIMELESS <span className="line-break">STORIES</span>
                  </h1>
                </span>
              </span>
            </div>
            <div className="gui-actions" ref={actionsRef}>
              <a
                href="#"
                className="gui-enter"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenPortfolio();
                }}
              >
                <span className="mask-inline">
                  <span className="mask-in">EXPLORE PORTFOLIO →</span>
                </span>
              </a>
              <button type="button" className="gui-book-cta" onClick={() => onOpenBooking()}>
                BOOK A SESSION
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="pill" ref={pillRef}>OPEN STORY</div>
    </>
  );
}
