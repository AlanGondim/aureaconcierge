/**
 * AUREA CONCIERGE | Estúdio Interativo 3D BIM & Raio-X Predial (Three.js / WebGL)
 * Designed by Eng° Produção Alan Gondim
 */

window.AureaInteractive3DStudio = function Interactive3DStudio({ onRequestVisit, t }) {
  const { useState, useEffect, useRef } = React;
  const mountRef = useRef(null);
  const sceneStateRef = useRef({
    activeRoom: 'cozinha',
    showHydraulics: true,
    showElectrical: false,
    openCabinets: false,
    xrayWalls: true
  });

  const [activeRoom, setActiveRoom] = useState('cozinha');
  const [showHydraulics, setShowHydraulics] = useState(true);
  const [showElectrical, setShowElectrical] = useState(false);
  const [openCabinets, setOpenCabinets] = useState(false);
  const [xrayWalls, setXrayWalls] = useState(true);

  useEffect(() => {
    sceneStateRef.current = {
      activeRoom,
      showHydraulics,
      showElectrical,
      openCabinets,
      xrayWalls
    };
  }, [activeRoom, showHydraulics, showElectrical, openCabinets, xrayWalls]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !window.THREE) return;

    const THREE = window.THREE;
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0e14);
    scene.fog = new THREE.FogExp2(0x0b0e14, 0.032);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Iluminação Arquitetônica
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.58);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfff5e4, 0.95);
    dirLight.position.set(8, 14, 10);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const warmAccentLight = new THREE.PointLight(0xd4af37, 0.85, 18);
    warmAccentLight.position.set(0, 3.2, 0);
    scene.add(warmAccentLight);

    // Grid Arquitetônico
    const gridHelper = new THREE.GridHelper(22, 22, 0xd4af37, 0x1f2530);
    gridHelper.position.y = -0.01;
    gridHelper.material.opacity = 0.25;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    const apartmentGroup = new THREE.Group();
    scene.add(apartmentGroup);

    // Piso Porcelanato / Mármore
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(10, 0.15, 7),
      new THREE.MeshStandardMaterial({ color: 0x262b34, roughness: 0.25, metalness: 0.15 })
    );
    floor.position.y = -0.075;
    floor.receiveShadow = true;
    apartmentGroup.add(floor);

    // Paredes Estruturais (com transparência Raio-X)
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xe6e1d6,
      roughness: 0.7,
      transparent: true,
      opacity: 0.34
    });

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(10, 3.2, 0.18), wallMat);
    backWall.position.set(0, 1.6, -3.4);
    apartmentGroup.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 7), wallMat);
    leftWall.position.set(-4.9, 1.6, 0);
    apartmentGroup.add(leftWall);

    const dividerWall = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.2, 4.5), wallMat);
    dividerWall.position.set(0.4, 1.6, -1.15);
    apartmentGroup.add(dividerWall);

    // -------------------------------------------------------------------------
    // ZONA 1: COZINHA GOURMET
    // -------------------------------------------------------------------------
    const kitchenGroup = new THREE.Group();
    kitchenGroup.position.set(-2.3, 0, -2.5);
    apartmentGroup.add(kitchenGroup);

    const counterBase = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.88, 0.75),
      new THREE.MeshStandardMaterial({ color: 0x1e2229, roughness: 0.5 })
    );
    counterBase.position.set(0, 0.44, 0);
    kitchenGroup.add(counterBase);

    const stoneTop = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 0.06, 0.82),
      new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.15, metalness: 0.3 })
    );
    stoneTop.position.set(0, 0.91, 0.02);
    kitchenGroup.add(stoneTop);

    const sinkBasin = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.03, 0.45),
      new THREE.MeshStandardMaterial({ color: 0x9ca3af, metalness: 0.8, roughness: 0.2 })
    );
    sinkBasin.position.set(-0.9, 0.94, 0);
    kitchenGroup.add(sinkBasin);

    const cooktop = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.02, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.1 })
    );
    cooktop.position.set(0.8, 0.95, 0);
    kitchenGroup.add(cooktop);

    const cabinetDoors = [];
    const upperCabinetBody = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.75, 0.42),
      new THREE.MeshStandardMaterial({ color: 0x2b261c, roughness: 0.5 })
    );
    upperCabinetBody.position.set(0.1, 2.25, -0.18);
    kitchenGroup.add(upperCabinetBody);

    const doorMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.28, metalness: 0.25 });
    for (let i = 0; i < 4; i++) {
      const pivot = new THREE.Group();
      pivot.position.set(-1.32 + i * 0.95 - 0.45, 2.25, 0.04);
      const doorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.72, 0.04), doorMat);
      doorMesh.position.set(0.45, 0, 0);
      pivot.add(doorMesh);
      kitchenGroup.add(pivot);
      cabinetDoors.push(pivot);
    }

    const lowerDrawers = [];
    for (let i = 0; i < 3; i++) {
      const drawer = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.24, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.4 })
      );
      drawer.position.set(-1.2 + i * 1.2, 0.68, 0.39);
      kitchenGroup.add(drawer);
      lowerDrawers.push(drawer);
    }

    // -------------------------------------------------------------------------
    // ZONA 2: LIVING & VARANDA INTEGRADA
    // -------------------------------------------------------------------------
    const livingGroup = new THREE.Group();
    livingGroup.position.set(-2.1, 0, 1.3);
    apartmentGroup.add(livingGroup);

    const sofaBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.42, 1.1),
      new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.85 })
    );
    sofaBase.position.set(0, 0.21, 0);
    livingGroup.add(sofaBase);

    const sofaBack = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.45, 0.25),
      new THREE.MeshStandardMaterial({ color: 0xc8bfb0, roughness: 0.85 })
    );
    sofaBack.position.set(0, 0.55, 0.42);
    livingGroup.add(sofaBack);

    const coffeeTable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.32, 32),
      new THREE.MeshStandardMaterial({ color: 0x8c6d3f, roughness: 0.3, metalness: 0.4 })
    );
    coffeeTable.position.set(0, 0.16, -1.15);
    livingGroup.add(coffeeTable);

    // -------------------------------------------------------------------------
    // ZONA 3: SUÍTE MASTER
    // -------------------------------------------------------------------------
    const suiteGroup = new THREE.Group();
    suiteGroup.position.set(2.6, 0, -1.2);
    apartmentGroup.add(suiteGroup);

    const bedBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.45, 2.3),
      new THREE.MeshStandardMaterial({ color: 0x3f3a34, roughness: 0.7 })
    );
    bedBase.position.set(0, 0.225, 0);
    suiteGroup.add(bedBase);

    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry(1.95, 0.22, 2.15),
      new THREE.MeshStandardMaterial({ color: 0xf5f3ef, roughness: 0.9 })
    );
    mattress.position.set(0, 0.52, 0.04);
    suiteGroup.add(mattress);

    const headboard = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.35, 0.14),
      new THREE.MeshStandardMaterial({ color: 0xb08d57, roughness: 0.5 })
    );
    headboard.position.set(0, 0.68, -1.18);
    suiteGroup.add(headboard);

    // -------------------------------------------------------------------------
    // CAMADAS RAIO-X: HIDRÁULICA, GÁS & ELÉTRICA
    // -------------------------------------------------------------------------
    const createPipe = (points, colorHex, radius = 0.045) => {
      const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(p[0], p[1], p[2])));
      const geo = new THREE.TubeGeometry(curve, 32, radius, 12, false);
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.45,
        roughness: 0.2
      });
      return new THREE.Mesh(geo, mat);
    };

    const hydraulicsGroup = new THREE.Group();
    apartmentGroup.add(hydraulicsGroup);

    hydraulicsGroup.add(createPipe([[-4.6, 2.9, -3.22], [-3.2, 2.9, -3.22], [-3.2, 0.72, -3.22], [-3.2, 0.72, -2.6]], 0x38bdf8, 0.042));
    hydraulicsGroup.add(createPipe([[-3.2, 0.55, -2.55], [-3.2, 0.25, -3.22], [-4.7, 0.15, -3.22]], 0x34d399, 0.055));
    hydraulicsGroup.add(createPipe([[-4.6, 0.35, -3.18], [-1.5, 0.35, -3.18], [-1.5, 0.78, -3.18], [-1.5, 0.78, -2.5]], 0xfbbf24, 0.04));
    hydraulicsGroup.add(createPipe([[0.65, 2.8, -3.22], [0.65, 0.65, -3.22], [1.4, 0.65, -3.22]], 0x38bdf8, 0.042));

    const electricalGroup = new THREE.Group();
    apartmentGroup.add(electricalGroup);

    const breakerBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.6, 0.1),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0x9f1239, emissiveIntensity: 0.6 })
    );
    breakerBox.position.set(-4.75, 1.65, -1.2);
    electricalGroup.add(breakerBox);

    electricalGroup.add(createPipe([[-4.75, 1.95, -1.2], [-4.75, 3.05, -1.2], [-2.3, 3.05, -2.3], [-2.3, 1.25, -3.25]], 0xf43f5e, 0.032));
    electricalGroup.add(createPipe([[-4.75, 3.05, -1.2], [-2.1, 3.05, 1.3], [2.6, 3.05, -1.2]], 0xc084fc, 0.032));

    // -------------------------------------------------------------------------
    // CONTROLE DE CÂMERA ORBITAL 360°
    // -------------------------------------------------------------------------
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    let spherical = { theta: 0.45, phi: 0.92, radius: 11.5 };
    let targetLookAt = new THREE.Vector3(-1.2, 1.1, -1.0);

    const roomPresets = {
      cozinha: { theta: 0.35, phi: 0.98, radius: 8.8, target: [-2.2, 1.2, -2.3] },
      living: { theta: -0.45, phi: 0.95, radius: 9.2, target: [-2.0, 0.9, 0.8] },
      suite: { theta: -0.65, phi: 0.92, radius: 9.0, target: [2.4, 0.9, -1.2] },
      planta: { theta: 0.01, phi: 0.25, radius: 13.5, target: [0, 0.5, -0.3] }
    };

    let lastRoomApplied = '';

    const onPointerDown = (e) => {
      isDragging = true;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      prevMouse = { x: clientX, y: clientY };
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const dx = clientX - prevMouse.x;
      const dy = clientY - prevMouse.y;
      prevMouse = { x: clientX, y: clientY };

      spherical.theta -= dx * 0.008;
      spherical.phi = Math.max(0.18, Math.min(1.42, spherical.phi - dy * 0.008));
    };

    const onPointerUp = () => { isDragging = false; };
    const onWheel = (e) => {
      e.preventDefault();
      spherical.radius = Math.max(5.5, Math.min(17, spherical.radius + e.deltaY * 0.006));
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    domElem.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);
    domElem.addEventListener('wheel', onWheel, { passive: false });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const st = sceneStateRef.current;

      if (st.activeRoom !== lastRoomApplied && roomPresets[st.activeRoom]) {
        const p = roomPresets[st.activeRoom];
        spherical.theta += (p.theta - spherical.theta) * 0.08;
        spherical.phi += (p.phi - spherical.phi) * 0.08;
        spherical.radius += (p.radius - spherical.radius) * 0.08;
        targetLookAt.x += (p.target[0] - targetLookAt.x) * 0.08;
        targetLookAt.y += (p.target[1] - targetLookAt.y) * 0.08;
        targetLookAt.z += (p.target[2] - targetLookAt.z) * 0.08;

        if (Math.abs(p.theta - spherical.theta) < 0.01 && Math.abs(p.radius - spherical.radius) < 0.05) {
          lastRoomApplied = st.activeRoom;
        }
      }

      hydraulicsGroup.visible = st.showHydraulics;
      electricalGroup.visible = st.showElectrical;
      wallMat.opacity = st.xrayWalls ? 0.34 : 0.92;

      const targetDoorAngle = st.openCabinets ? -1.15 : 0;
      cabinetDoors.forEach((pivot, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        pivot.rotation.y += (targetDoorAngle * dir - pivot.rotation.y) * 0.1;
      });

      const targetDrawerZ = st.openCabinets ? 0.65 : 0.39;
      lowerDrawers.forEach((drawer) => {
        drawer.position.z += (targetDrawerZ - drawer.position.z) * 0.1;
      });

      camera.position.x = targetLookAt.x + spherical.radius * Math.sin(spherical.phi) * Math.sin(spherical.theta);
      camera.position.y = targetLookAt.y + spherical.radius * Math.cos(spherical.phi);
      camera.position.z = targetLookAt.z + spherical.radius * Math.sin(spherical.phi) * Math.cos(spherical.theta);
      camera.lookAt(targetLookAt);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      domElem.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      domElem.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      domElem.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  const Icon = window.AureaLucideIcon;

  return React.createElement(
    'section',
    { id: 'studio-3d', className: 'py-20 bg-[#0A0C10] border-b border-white/10 relative' },
    React.createElement(
      'div',
      { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
      // Cabeçalho
      React.createElement(
        'div',
        { className: 'flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10' },
        React.createElement(
          'div',
          null,
          React.createElement(
            'div',
            { className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs text-[#E8D595] font-semibold mb-3' },
            React.createElement(Icon, { name: 'Box', className: 'w-4 h-4 text-[#D4AF37]' }),
            React.createElement('span', null, t.s3dBadge)
          ),
          React.createElement(
            'h2',
            { className: 'font-serif-luxury text-3xl sm:text-4xl font-semibold text-white' },
            t.s3dTitle1,
            ' ',
            React.createElement('span', { className: 'gold-gradient-text italic' }, t.s3dTitle2)
          ),
          React.createElement('p', { className: 'text-sm sm:text-base text-neutral-400 mt-2 max-w-2xl' }, t.s3dDesc)
        ),
        React.createElement(
          'button',
          {
            onClick: onRequestVisit,
            className: 'self-start lg:self-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-[#0B0D10] font-bold text-xs sm:text-sm shadow-lg shadow-[#D4AF37]/20 hover:brightness-110 transition-all flex items-center gap-2'
          },
          React.createElement(Icon, { name: 'Compass', className: 'w-4 h-4' }),
          React.createElement('span', null, t.s3dCta)
        )
      ),
      // Card 3D
      React.createElement(
        'div',
        { className: 'bg-[#11141B] border border-white/15 rounded-3xl overflow-hidden shadow-2xl' },
        // Controles Superiores
        React.createElement(
          'div',
          { className: 'p-4 bg-[#161A23] border-b border-white/10 flex flex-wrap items-center justify-between gap-3' },
          React.createElement(
            'div',
            { className: 'flex flex-wrap items-center gap-1.5' },
            React.createElement('span', { className: 'text-[11px] uppercase tracking-wider text-neutral-400 mr-1.5 font-semibold' }, t.s3dRoomsLabel),
            [
              { id: 'cozinha', label: t.roomCozinha },
              { id: 'living', label: t.roomLiving },
              { id: 'suite', label: t.roomSuite },
              { id: 'planta', label: t.roomPlanta }
            ].map((room) =>
              React.createElement(
                'button',
                {
                  key: room.id,
                  onClick: () => setActiveRoom(room.id),
                  className: `px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeRoom === room.id
                      ? 'bg-[#D4AF37] text-[#0B0D10] shadow'
                      : 'bg-[#0B0D10] text-neutral-300 border border-white/10 hover:border-white/30'
                  }`
                },
                room.label
              )
            )
          ),
          React.createElement(
            'div',
            { className: 'flex flex-wrap items-center gap-2' },
            React.createElement(
              'button',
              {
                onClick: () => setShowHydraulics((v) => !v),
                className: `px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 border ${
                  showHydraulics
                    ? 'bg-sky-500/20 text-sky-300 border-sky-400/50'
                    : 'bg-[#0B0D10] text-neutral-400 border-white/10'
                }`
              },
              React.createElement('span', { className: 'w-2 h-2 rounded-full bg-sky-400' }),
              React.createElement('span', null, t.layerHydraulics)
            ),
            React.createElement(
              'button',
              {
                onClick: () => setShowElectrical((v) => !v),
                className: `px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 border ${
                  showElectrical
                    ? 'bg-rose-500/20 text-rose-300 border-rose-400/50'
                    : 'bg-[#0B0D10] text-neutral-400 border-white/10'
                }`
              },
              React.createElement('span', { className: 'w-2 h-2 rounded-full bg-rose-400' }),
              React.createElement('span', null, t.layerElectrical)
            ),
            React.createElement(
              'button',
              {
                onClick: () => setOpenCabinets((v) => !v),
                className: `px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 border ${
                  openCabinets
                    ? 'bg-amber-500/25 text-amber-200 border-amber-400/50'
                    : 'bg-[#0B0D10] text-neutral-400 border-white/10'
                }`
              },
              openCabinets ? t.layerCabinetsClose : t.layerCabinetsOpen
            ),
            React.createElement(
              'button',
              {
                onClick: () => setXrayWalls((v) => !v),
                className: `px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                  xrayWalls
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                    : 'bg-[#0B0D10] text-neutral-400 border-white/10'
                }`
              },
              xrayWalls ? t.layerWallsOn : t.layerWallsOff
            )
          )
        ),
        // Viewport WebGL
        React.createElement(
          'div',
          { className: 'relative h-[430px] sm:h-[500px] w-full cursor-grab active:cursor-grabbing', dir: 'ltr' },
          React.createElement('div', { ref: mountRef, className: 'w-full h-full' }),
          React.createElement(
            'div',
            { className: 'absolute top-4 left-4 bg-[#0B0D10]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-xs space-y-2 pointer-events-none' },
            React.createElement('p', { className: 'font-bold text-white uppercase tracking-wider text-[10px]' }, t.legendTitle),
            React.createElement('div', { className: 'flex items-center gap-2 text-sky-300' }, React.createElement('span', { className: 'w-3 h-1.5 rounded-full bg-sky-400' }), React.createElement('span', null, t.legendWater)),
            React.createElement('div', { className: 'flex items-center gap-2 text-emerald-300' }, React.createElement('span', { className: 'w-3 h-1.5 rounded-full bg-emerald-400' }), React.createElement('span', null, t.legendDrain)),
            React.createElement('div', { className: 'flex items-center gap-2 text-amber-300' }, React.createElement('span', { className: 'w-3 h-1.5 rounded-full bg-amber-400' }), React.createElement('span', null, t.legendGas)),
            React.createElement('div', { className: 'flex items-center gap-2 text-rose-300' }, React.createElement('span', { className: 'w-3 h-1.5 rounded-full bg-rose-400' }), React.createElement('span', null, t.legendElec))
          ),
          React.createElement(
            'div',
            { className: 'absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none' },
            React.createElement('span', { className: 'px-3.5 py-1.5 rounded-full bg-[#0B0D10]/85 backdrop-blur-md border border-white/15 text-[11px] text-neutral-300' }, t.s3dHint),
            React.createElement('span', { className: 'px-3.5 py-1.5 rounded-full bg-[#102A24]/90 border border-emerald-500/30 text-[11px] text-emerald-300 font-medium' }, t.s3dSafety)
          )
        )
      )
    )
  );
};
