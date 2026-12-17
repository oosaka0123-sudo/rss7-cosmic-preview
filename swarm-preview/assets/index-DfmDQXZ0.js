import{A as e,C as t,D as n,E as r,O as i,S as a,T as o,_ as s,a as c,b as l,c as u,d,f,g as p,h as m,i as h,j as g,k as _,l as v,m as y,n as b,o as x,p as S,r as C,s as w,t as T,u as E,v as D,w as O,x as k,y as A}from"./three-vendor-DaenLZlN.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var j={obsidian:197901,deepIndigo:725030,coreWhite:0xf7f9ff,coreBlue:0xa9c8ff,armSapphire:5668351,armViolet:8086504,nebulaCyan:5023976,nebulaIndigo:4403880,silverDust:0xd8e4ff,warmElder:0xe6d5ff},M={high:{id:`high`,label:`HIGH`,dprMax:1.85,galaxyStars:68e3,bulgeStars:16e3,haloStars:6500,warpStars:4200,nebulaCount:95,ringParticles:4500,planetSegments:64,bloomEnabled:!0,bloomStrength:.72,bloomRadius:.58,bloomThreshold:.24,afterglowIntensity:.35},medium:{id:`medium`,label:`MED`,dprMax:1.45,galaxyStars:32e3,bulgeStars:8e3,haloStars:3600,warpStars:2400,nebulaCount:54,ringParticles:2400,planetSegments:44,bloomEnabled:!0,bloomStrength:.62,bloomRadius:.5,bloomThreshold:.28,afterglowIntensity:.26},low:{id:`low`,label:`ECO`,dprMax:1.15,galaxyStars:14e3,bulgeStars:3800,haloStars:1800,warpStars:1200,nebulaCount:26,ringParticles:1100,planetSegments:28,bloomEnabled:!1,bloomStrength:0,bloomRadius:0,bloomThreshold:1,afterglowIntensity:.16}},N=[{id:`top`,code:`SEC-00`,label:`OUTER APPROACH`,jaLabel:`遠方銀河アプローチ`,distanceLy:`124,000 LY`,progress:0},{id:`services`,code:`SEC-01`,label:`SPIRAL CORE ENTRY`,jaLabel:`渦巻腕・中心核突入`,distanceLy:`18,400 LY`,progress:.2},{id:`team`,code:`SEC-02`,label:`MULTI-AI NEBULA`,jaLabel:`中心星雲・協調軌道`,distanceLy:`2,100 LY`,progress:.4},{id:`works`,code:`SEC-03`,label:`PLANETARY CONSTELLATION`,jaLabel:`惑星系フライバイ`,distanceLy:`420 LY`,progress:.58},{id:`development`,code:`SEC-04`,label:`DEEP ASTRAL RING`,jaLabel:`外縁リング・開発航路`,distanceLy:`9,600 LY`,progress:.74},{id:`process`,code:`SEC-05`,label:`ORBITAL ALIGNMENT`,jaLabel:`軌道整列・制作航路`,distanceLy:`26,000 LY`,progress:.87},{id:`contact`,code:`SEC-06`,label:`CELESTIAL HORIZON`,jaLabel:`銀河全景・出発点`,distanceLy:`84,000 LY`,progress:1}],P=[{t:0,pos:[14,24,62],look:[0,-1,0],fov:46,roll:-.04},{t:.12,pos:[18,12,34],look:[1,0,-2],fov:51,roll:.05},{t:.24,pos:[9,3.8,15],look:[-1.5,.2,-3],fov:56,roll:.09},{t:.34,pos:[-2.2,1.8,3.6],look:[-6,-.4,-14],fov:59,roll:.02},{t:.45,pos:[-14,3.2,-13],look:[-4,.5,-2],fov:53,roll:-.07},{t:.59,pos:[-24,5.5,11],look:[-11,1,2],fov:49,roll:-.05},{t:.74,pos:[20,9.5,-24],look:[0,.5,0],fov:48,roll:.05},{t:.87,pos:[28,22,18],look:[0,-1,0],fov:47,roll:.02},{t:1,pos:[0,30,56],look:[0,-2,0],fov:45,roll:0}],F=[{id:`aether-prime`,name:`AETHER-01`,radius:2.35,orbitRadius:17.5,orbitInclination:.11,orbitSpeed:.055,initialAngle:2.48,rotationSpeed:.22,axialTilt:.41,hasRings:!0,ringInner:3.1,ringOuter:5.4,moonCount:1,palette:{base:[.09,.14,.34],band:[.34,.49,.96],highlight:[.76,.85,1],atmosphere:[.46,.67,1]}},{id:`lumina-vi`,name:`LUMINA-02`,radius:1.65,orbitRadius:25.5,orbitInclination:-.14,orbitSpeed:.036,initialAngle:-.68,rotationSpeed:.28,axialTilt:.28,hasRings:!0,ringInner:2.25,ringOuter:3.65,moonCount:1,palette:{base:[.14,.11,.34],band:[.48,.38,.92],highlight:[.85,.82,1],atmosphere:[.62,.54,1]}},{id:`kronos-ix`,name:`KRONOS-03`,radius:1.3,orbitRadius:11.8,orbitInclination:.18,orbitSpeed:.082,initialAngle:.85,rotationSpeed:.35,axialTilt:.19,hasRings:!1,moonCount:0,palette:{base:[.06,.18,.32],band:[.24,.62,.92],highlight:[.88,.96,1],atmosphere:[.42,.82,1]}}],I=`
vec4 permute(vec4 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise3(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod(i, 289.0);
  vec4 p = permute(
    permute(
      permute(i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0)
    )
    + i.x + vec4(0.0, i1.x, i2.x, 1.0)
  );

  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float fbm3(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;
  for (int i = 0; i < 4; i++) {
    value += amplitude * (snoise3(p * frequency) * 0.5 + 0.5);
    frequency *= 2.04;
    amplitude *= 0.5;
  }
  return value;
}
`,ee=`
attribute vec3 aColor;
attribute float aSize;
attribute float aPhase;
attribute float aRadius;
attribute float aSpeed;

uniform float uTime;
uniform float uPixelRatio;
uniform float uSizeScale;
uniform float uScrollVelocity;
uniform float uCoreProximity;

varying vec3 vColor;
varying float vAlpha;
varying float vSize;
varying float vPointSize;
varying float vEnergy;

void main() {
  // Differential orbital rotation around Y axis: inner stars orbit faster than outer arms
  float safeRadius = max(aRadius, 0.35);
  float differentialFactor = 1.0 + 1.25 / (1.0 + safeRadius * 0.22);
  float angle = uTime * aSpeed * differentialFactor;
  float cs = cos(angle);
  float sn = sin(angle);

  vec3 orbitalPos = vec3(
    position.x * cs - position.z * sn,
    position.y,
    position.x * sn + position.z * cs
  );

  // Subtle 3D harmonic wave undulation across the spiral disc
  float waveAmp = 0.035 + 0.007 * min(safeRadius, 44.0);
  orbitalPos.y += sin(uTime * 0.55 + aPhase * 6.2831853 + safeRadius * 0.24) * waveAmp;

  vec4 mvPosition = modelViewMatrix * vec4(orbitalPos, 1.0);
  float camDist = length(mvPosition.xyz);
  float viewDepth = max(-mvPosition.z, 0.65);

  // Silky near-camera fade (< 1.8 units) so flying through dense star arms never blocks the frame
  float nearFade = smoothstep(0.42, 1.85, camDist);
  float farFade = smoothstep(185.0, 68.0, camDist);

  // Gentle organic scintillation + kinetic boost during scroll dive & core approach
  float twinkleSpeed = 1.65 + fract(aPhase * 3.713) * 2.15;
  float twinkle = 0.80 + 0.20 * sin(uTime * twinkleSpeed + aPhase * 6.2831853);
  float velBoost = clamp(abs(uScrollVelocity), 0.0, 2.5);
  float coreGlow = clamp(uCoreProximity, 0.0, 1.0) * exp(-safeRadius * 0.13);

  // Perspective size attenuation with safe upper clamp and soft near contraction
  float dpr = max(uPixelRatio, 1.0);
  float perspectiveSize = aSize * uSizeScale * dpr * (215.0 / viewDepth);
  float dynamicScale = (0.92 + 0.08 * twinkle) * (1.0 + velBoost * 0.10 + coreGlow * 0.16);
  float clampedSize = clamp(perspectiveSize * dynamicScale, 1.0, 42.0 * dpr);
  float finalSize = clampedSize * (0.38 + 0.62 * nearFade);

  gl_PointSize = max(finalSize, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  vColor = aColor;
  vSize = aSize;
  vPointSize = finalSize;
  vAlpha = nearFade * farFade * twinkle;
  vEnergy = 1.0 + velBoost * 0.24 + coreGlow * 0.34;
}
`,L=`
varying vec3 vColor;
varying float vAlpha;
varying float vSize;
varying float vPointSize;
varying float vEnergy;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5) {
    discard;
  }

  // Smooth circular aperture window guarantees zero square clipping artifacts
  float edgeMask = smoothstep(0.5, 0.16, r);

  // Crisp Airy-disk luminous core + dual soft Gaussian optical halo
  float airyCore = exp(-r * r * 74.0);
  float innerHalo = exp(-r * r * 17.5) * 0.50;
  float outerHalo = exp(-r * 6.8) * 0.24 * edgeMask;

  // Delicate 4-point optical diffraction cross ONLY on the brightest giant stars
  float giantMask = smoothstep(1.65, 2.65, vSize) * smoothstep(7.0, 15.0, vPointSize);
  float spikeH = exp(-abs(uv.y) * 62.0) * exp(-abs(uv.x) * 8.2);
  float spikeV = exp(-abs(uv.x) * 62.0) * exp(-abs(uv.y) * 8.2);
  float diffractionCross = (spikeH + spikeV) * 0.48 * smoothstep(0.49, 0.13, r) * giantMask;

  float intensity = airyCore + innerHalo + outerHalo + diffractionCross;

  // Rich astronomical grading: sapphire/blue-violet outer halo -> incandescent silver-white core
  vec3 deepHaloTint = mix(vColor, vColor * vec3(0.84, 0.90, 1.18), 0.38);
  vec3 silverCore = vec3(0.97, 0.985, 1.0);
  vec3 starColor = mix(deepHaloTint, silverCore, clamp(airyCore * 0.92 + diffractionCross * 0.55, 0.0, 1.0));
  starColor *= (0.94 + 0.18 * vEnergy);

  float alpha = clamp(intensity * vAlpha, 0.0, 1.0);
  if (alpha < 0.004) {
    discard;
  }

  gl_FragColor = vec4(starColor, alpha);
}
`,R=`
uniform float uTime;
uniform float uCoreBoost;

varying vec3 vObjPos;
varying vec3 vViewNormal;
varying vec3 vViewPos;

void main() {
  vObjPos = normalize(position);

  // Subtle living stellar pulsation along normal
  float pulse = sin(uTime * 1.45 + position.y * 3.1) * cos(uTime * 1.15 + position.x * 2.9);
  float boostScale = 1.0 + clamp(uCoreBoost, 0.0, 2.0) * 0.04;
  vec3 displaced = position * boostScale + normal * (pulse * 0.018);

  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
  vViewNormal = normalize(normalMatrix * normal);
  vViewPos = -mvPosition.xyz;

  gl_Position = projectionMatrix * mvPosition;
}
`,z=`
uniform float uTime;
uniform float uCoreBoost;

varying vec3 vObjPos;
varying vec3 vViewNormal;
varying vec3 vViewPos;

${I}

void main() {
  vec3 p = normalize(vObjPos);

  // Differential plasma swirl around galactic spin axis
  float swirlAngle = uTime * 0.26 + p.y * 1.45;
  float cs = cos(swirlAngle);
  float sn = sin(swirlAngle);
  vec3 sp = vec3(p.x * cs - p.z * sn, p.y, p.x * sn + p.z * cs);

  // Two-stage domain-warped 3D FBM for incandescent turbulent filaments
  float warpA = fbm3(sp * 2.15 + vec3(0.0, -uTime * 0.18, uTime * 0.14));
  float warpB = fbm3(sp * 3.40 + vec3(warpA * 1.15, uTime * 0.16, -warpA * 0.95));
  float ridge = 1.0 - abs(snoise3(sp * 4.2 + vec3(warpB * 1.35, -uTime * 0.22, warpA)));
  ridge = pow(clamp(ridge, 0.0, 1.0), 2.1);

  float plasmaField = clamp(warpB * 0.68 + ridge * 0.46, 0.0, 1.0);

  // View-dependent Fresnel rim radiance
  vec3 N = normalize(vViewNormal);
  vec3 V = normalize(vViewPos);
  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(1.0 - ndotv, 2.35);
  float coreHotness = pow(ndotv, 1.35);

  // Cosmic palette: blue-violet troughs -> sapphire plasma -> incandescent silver-white core
  vec3 violetDeep = vec3(0.32, 0.27, 0.84);
  vec3 sapphireMid = vec3(0.50, 0.72, 1.0);
  vec3 silverWhite = vec3(0.98, 0.99, 1.0);

  vec3 col = mix(violetDeep, sapphireMid, smoothstep(0.18, 0.64, plasmaField));
  col = mix(col, silverWhite, smoothstep(0.52, 0.92, plasmaField * 0.78 + coreHotness * 0.42));

  // Luminous sapphire-violet Fresnel corona rim
  vec3 rimColor = mix(vec3(0.54, 0.48, 1.0), vec3(0.68, 0.86, 1.0), warpA);
  col += rimColor * fresnel * 0.88;

  // Controlled radiant boost for ACESFilmic + Bloom without blinding whitewash
  float boost = 0.96 + clamp(uCoreBoost, 0.0, 2.0) * 0.24;
  col *= boost;

  gl_FragColor = vec4(col, 1.0);
}
`,B=`
varying vec2 vUv;
varying float vCenterDist;

void main() {
  vUv = uv;
  vec4 centerMv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  vCenterDist = length(centerMv.xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,V=`
uniform float uTime;
uniform float uCoreBoost;
uniform float uScrollVelocity;

varying vec2 vUv;
varying float vCenterDist;

void main() {
  vec2 p = (vUv - vec2(0.5)) * 2.0;
  float r = length(p);
  if (r > 1.0) {
    discard;
  }

  float boundary = smoothstep(1.0, 0.18, r);

  // Multi-layered soft radial optical glow
  float innerAura = exp(-r * r * 14.5) * 0.74;
  float midHalo = exp(-r * 3.85) * 0.36 * boundary;
  float outerBloom = pow(max(1.0 - r, 0.0), 3.1) * 0.20;

  // Subtle horizontal anamorphic lens diffusion streak (expands gracefully with scroll velocity)
  float velFactor = 1.0 + clamp(abs(uScrollVelocity), 0.0, 2.5) * 0.28;
  float streakCore = exp(-abs(p.y) * 29.0) * exp(-abs(p.x) * (2.65 / velFactor));
  float streakSoft = exp(-abs(p.y) * 9.5) * exp(-abs(p.x) * (1.85 / velFactor)) * 0.32;
  float anamorphic = (streakCore * 0.52 + streakSoft) * smoothstep(1.0, 0.10, abs(p.x)) * smoothstep(1.0, 0.04, r);

  // Gentle volumetric pulsing crepuscular rays
  float angle = atan(p.y, p.x);
  float rayA = sin(angle * 7.0 + uTime * 0.32) * 0.5 + 0.5;
  float rayB = sin(angle * 13.0 - uTime * 0.21 + 1.37) * 0.5 + 0.5;
  float rayC = sin(angle * 5.0 + uTime * 0.14 + 2.91) * 0.5 + 0.5;
  float rayPattern = pow(rayA * 0.48 + rayB * 0.34 + rayC * 0.18, 2.1);
  float rayPulse = 0.86 + 0.14 * sin(uTime * 1.15);
  float volumetricRays = rayPattern * exp(-r * 2.9) * smoothstep(0.05, 0.24, r) * boundary * 0.24 * rayPulse;

  // Ease overall density gently when camera skims right next to the core to prevent whitewash
  float closeComfort = 0.50 + 0.50 * smoothstep(1.8, 9.5, vCenterDist);
  float boost = (0.86 + clamp(uCoreBoost, 0.0, 2.0) * 0.22) * closeComfort;

  // Color harmony: silver-white core -> electric ice-sapphire -> deep blue-violet outer aura
  vec3 colWhite = vec3(0.97, 0.985, 1.0);
  vec3 colSapphire = vec3(0.46, 0.70, 1.0);
  vec3 colViolet = vec3(0.48, 0.38, 0.94);
  vec3 colAnamorphic = vec3(0.64, 0.82, 1.0);

  vec3 color = colWhite * innerAura;
  color += mix(colSapphire, colViolet, smoothstep(0.18, 0.82, r)) * (midHalo + outerBloom);
  color += mix(colSapphire, colWhite, 0.35) * volumetricRays;
  color += colAnamorphic * anamorphic * 0.85;
  color *= boost;

  float alpha = clamp((innerAura + midHalo + outerBloom + volumetricRays + anamorphic * 0.72) * boost, 0.0, 1.0);
  if (alpha < 0.003) {
    discard;
  }

  gl_FragColor = vec4(color, alpha);
}
`,te=`
varying vec2 vUv;
varying float vCamDist;
varying vec3 vPhaseOffset;

void main() {
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vCamDist = length(mvPosition.xyz);

  // Smooth world-anchored phase offset gives every nebula plane a unique organic cloud shape without flickering
  vec4 centerWorld = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  vPhaseOffset = centerWorld.xyz * 0.085;

  gl_Position = projectionMatrix * mvPosition;
}
`,ne=`
uniform float uTime;
uniform float uOpacity;
uniform vec3 uColorA;
uniform vec3 uColorB;

varying vec2 vUv;
varying float vCamDist;
varying vec3 vPhaseOffset;

${I}

void main() {
  vec2 p = (vUv - vec2(0.5)) * 2.0;
  float r = length(p);
  if (r > 1.0) {
    discard;
  }

  // Soft circular feathered falloff
  float radialMask = pow(smoothstep(1.0, 0.06, r), 1.65);

  float t = uTime * 0.05;
  vec2 q = p * 1.38 + vPhaseOffset.xy;
  float zSlice = vPhaseOffset.z;

  // Curl-inspired orthogonal domain warp for organic interstellar gas flow
  float w1 = snoise3(vec3(q * 1.12, t + zSlice));
  float w2 = snoise3(vec3(q * 1.12 + vec2(4.7, -2.3), -t * 0.82 + zSlice));
  vec2 curlWarp = vec2(w2, -w1) * 0.58;

  // Layered volumetric FBM + delicate filament ridges
  float cloudBase = fbm3(vec3(q + curlWarp, t * 0.55 + zSlice));
  float cloudDetail = fbm3(vec3((q - curlWarp * 0.6) * 2.05, t * 0.85 + zSlice + 2.4));
  float ridge = 1.0 - abs(snoise3(vec3((q + curlWarp * 1.05) * 1.75, t * 0.45 + zSlice + 5.1)));
  ridge = pow(clamp(ridge, 0.0, 1.0), 2.5);

  float density = smoothstep(0.24, 0.86, cloudBase * 0.62 + cloudDetail * 0.38);
  float wisps = ridge * smoothstep(0.22, 0.78, cloudBase) * 0.55;
  float totalGas = clamp((density * 0.82 + wisps) * radialMask, 0.0, 1.0);

  // Gentle camera-proximity fade so gliding straight through nebulae feels seamless and atmospheric
  float nearFade = smoothstep(1.4, 8.0, vCamDist);
  float farFade = smoothstep(145.0, 52.0, vCamDist);

  // Rich two-tone interstellar color blend with silver-ice wisp highlights
  float colorMix = smoothstep(0.18, 0.84, cloudDetail * 0.65 + (1.0 - r) * 0.35);
  vec3 gasColor = mix(uColorA, uColorB, colorMix);
  gasColor = mix(gasColor, vec3(0.84, 0.92, 1.0), wisps * 0.48);

  float alpha = clamp(totalGas * uOpacity * nearFade * farFade, 0.0, 1.0);
  if (alpha < 0.003) {
    discard;
  }

  gl_FragColor = vec4(gasColor, alpha);
}
`,re=`
attribute float aSize;
attribute float aPhase;
attribute vec3 aTint;

uniform float uTime;
uniform float uPixelRatio;
uniform float uScrollVelocity;
uniform vec3 uCameraPos;

varying vec3 vTint;
varying float vAlpha;
varying vec2 vStreakDir;
varying float vStreakAmt;

void main() {
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vec4 clipPos = projectionMatrix * mvPosition;

  float camDist = length(worldPos.xyz - uCameraPos);
  float viewDepth = max(-mvPosition.z, 0.55);

  // Smooth near and far distance fade for effortless infinite foreground flow
  float nearFade = smoothstep(0.75, 3.2, camDist);
  float farFade = smoothstep(72.0, 24.0, camDist);

  float twinkle = 0.80 + 0.20 * sin(uTime * 2.5 + aPhase * 6.2831853);
  float velMag = clamp(abs(uScrollVelocity), 0.0, 2.8);

  // Compute radial flight direction in gl_PointCoord space (Y inverted vs NDC)
  vec2 ndc = clipPos.xy / max(clipPos.w, 0.0001);
  float ndcLen = length(ndc);
  vec2 radialDir = ndcLen > 0.001 ? (ndc / ndcLen) : vec2(0.0, 1.0);
  vStreakDir = vec2(radialDir.x, -radialDir.y);

  // Elongation intensifies smoothly away from screen center at higher scroll velocities
  vStreakAmt = velMag * smoothstep(0.03, 0.58, ndcLen);

  float dpr = max(uPixelRatio, 1.0);
  float basePoint = aSize * dpr * (195.0 / viewDepth);
  float stretchExpand = 1.0 + vStreakAmt * 0.95;
  float maxPoint = (36.0 + vStreakAmt * 18.0) * dpr;

  gl_PointSize = clamp(basePoint * stretchExpand, 1.1, maxPoint) * (0.40 + 0.60 * nearFade);
  gl_Position = clipPos;

  // Luminosity lifts gracefully with warp speed
  vTint = aTint * (1.0 + velMag * 0.34);
  vAlpha = nearFade * farFade * twinkle * (0.76 + min(velMag * 0.18, 0.24));
}
`,ie=`
varying vec3 vTint;
varying float vAlpha;
varying vec2 vStreakDir;
varying float vStreakAmt;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float rRaw = length(uv);
  if (rRaw > 0.5) {
    discard;
  }

  vec2 dir = normalize(vStreakDir + vec2(0.00001, 0.0));
  vec2 perp = vec2(-dir.y, dir.x);

  float along = dot(uv, dir);
  float across = dot(uv, perp);

  // Anisotropic radial elongation along trajectory when scroll warp engages
  float stretch = 1.0 + vStreakAmt * 2.35;
  float squeeze = 1.0 + vStreakAmt * 0.55;
  vec2 streakUv = vec2(along / stretch, across * squeeze);
  float d = length(streakUv);

  float edgeMask = smoothstep(0.5, 0.14, rRaw);
  float core = exp(-d * d * 56.0);
  float trailHalo = exp(-d * 6.4) * 0.44 * edgeMask;
  float intensity = core + trailHalo;

  vec3 hotCenter = vec3(0.97, 0.99, 1.0);
  vec3 warpShift = mix(vTint, vec3(0.62, 0.82, 1.0), clamp(vStreakAmt * 0.32, 0.0, 0.55));
  vec3 col = mix(warpShift, hotCenter, clamp(core * 0.88, 0.0, 1.0));

  float alpha = clamp(intensity * vAlpha, 0.0, 1.0);
  if (alpha < 0.004) {
    discard;
  }

  gl_FragColor = vec4(col, alpha);
}
`,H=`
varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  vObjPos = normalize(position);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,ae=`
uniform float uTime;
uniform vec3 uLightPos;
uniform vec3 uColorBase;
uniform vec3 uColorBand;
uniform vec3 uColorHighlight;
uniform vec3 uAtmoColor;

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

${I}

void main() {
  vec3 p = normalize(vObjPos);
  float lat = p.y;

  // Differential zonal jet-stream flow across planetary latitudes
  float jetAngle = uTime * 0.032 * (1.0 + 0.55 * cos(lat * 4.4));
  float cs = cos(jetAngle);
  float sn = sin(jetAngle);
  vec3 sp = vec3(p.x * cs - p.z * sn, p.y, p.x * sn + p.z * cs);

  // Multi-scale 3D FBM atmospheric turbulence & swirling storm bands
  float macroTurb = fbm3(sp * 2.85 + vec3(uTime * 0.018, 0.0, -uTime * 0.014));
  vec3 bandSamplePos = vec3(sp.x * 1.85, sp.y * 5.2, sp.z * 1.85);
  float bandTurb = fbm3(bandSamplePos + vec3(macroTurb * 1.15, macroTurb * 0.48, -macroTurb * 0.85));
  float microClouds = fbm3(sp * 7.2 + vec3(bandTurb * 1.35, -macroTurb * 0.75, uTime * 0.022));

  float zonalWave = sin(lat * 11.2 + macroTurb * 3.1 + bandTurb * 1.75) * 0.5 + 0.5;
  float bandMix = smoothstep(0.18, 0.84, zonalWave * 0.64 + bandTurb * 0.44);
  float cloudHighlight = smoothstep(0.55, 0.88, bandTurb * 0.56 + microClouds * 0.58);

  vec3 albedo = mix(uColorBase, uColorBand, bandMix);
  albedo = mix(albedo, uColorHighlight, cloudHighlight * 0.70);

  // Subtle geometric surface normal perturbation from cloud relief
  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(uLightPos - vWorldPos);
  vec3 V = normalize(cameraPosition - vWorldPos);

  float ndotl = dot(N, L);
  float diffuse = max(ndotl, 0.0);

  // Realistic soft day/night terminator with atmospheric twilight scatter band
  float terminator = smoothstep(-0.14, 0.52, ndotl);
  float twilightBand = exp(-pow((ndotl + 0.03) * 4.8, 2.0));

  // Subtle galactic ambient light keeps the night hemisphere readable against deep obsidian space
  vec3 nightFill = uColorBase * 0.22 + uAtmoColor * 0.05;
  vec3 dayLit = albedo * (0.28 + 1.05 * diffuse) * terminator;
  vec3 twilightTint = uAtmoColor * twilightBand * 0.24 * (0.65 + 0.35 * bandMix);

  // Subtle Blinn-Phong specular sheen across high-altitude ice/cloud layers
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 34.0) * smoothstep(-0.04, 0.34, ndotl);
  vec3 specular = mix(uColorHighlight, vec3(0.95, 0.98, 1.0), 0.5) * spec * (0.20 + 0.28 * cloudHighlight);

  // Atmospheric rim scattering (brightest on sunlit limb, delicate cosmic edge on dark side)
  float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.15);
  float sunlitRim = smoothstep(-0.34, 0.68, ndotl);
  vec3 atmoRim = uAtmoColor * fresnel * (0.14 + 0.92 * sunlitRim);

  vec3 finalColor = mix(nightFill, dayLit, terminator) + twilightTint + specular + atmoRim;

  gl_FragColor = vec4(finalColor, 1.0);
}
`,oe=`
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,se=`
uniform vec3 uLightPos;
uniform vec3 uAtmoColor;
uniform float uIntensity;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(uLightPos - vWorldPos);
  vec3 V = normalize(cameraPosition - vWorldPos);

  // Support both BackSide outer halo shells and FrontSide rim shells seamlessly
  float fresnel = 0.0;
  if (gl_FrontFacing) {
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    fresnel = pow(1.0 - ndotv, 3.1) * smoothstep(0.0, 0.14, ndotv);
  } else {
    float ndotv = clamp(dot(-N, V), 0.0, 1.0);
    fresnel = pow(ndotv, 2.75) * smoothstep(0.0, 0.22, ndotv);
  }

  // Sunlit limb illumination from galactic core + delicate forward Rayleigh scatter
  float ndotl = dot(N, L);
  float sunLimb = smoothstep(-0.34, 0.66, ndotl);
  float forwardScatter = pow(max(dot(-V, L), 0.0), 4.0) * 0.24;
  float limbEnergy = 0.08 + 0.92 * pow(sunLimb, 1.2) + forwardScatter;

  vec3 highlightColor = mix(uAtmoColor, vec3(0.93, 0.97, 1.0), 0.52);
  vec3 color = mix(uAtmoColor, highlightColor, clamp(sunLimb * fresnel * 1.15, 0.0, 1.0));
  color *= (0.95 + 0.35 * sunLimb);

  float alpha = clamp(fresnel * limbEnergy * uIntensity, 0.0, 1.0);
  if (alpha < 0.003) {
    discard;
  }

  gl_FragColor = vec4(color, alpha);
}
`,ce=`
varying vec3 vWorldPos;
varying vec3 vLocalPos;

void main() {
  vLocalPos = position;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,le=`
uniform float uInnerRadius;
uniform float uOuterRadius;
uniform float uPlanetRadius;
uniform vec3 uLightPos;
uniform vec3 uPlanetPos;
uniform vec3 uColorInner;
uniform vec3 uColorOuter;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vLocalPos;

${I}

void main() {
  vec3 fromPlanet = vWorldPos - uPlanetPos;
  float radialDist = length(fromPlanet);
  float span = max(uOuterRadius - uInnerRadius, 0.001);
  float radialT = (radialDist - uInnerRadius) / span;

  if (radialT < 0.0 || radialT > 1.0) {
    discard;
  }

  // Soft inner and outer ring edge feathering
  float edgeMask = smoothstep(0.0, 0.055, radialT) * smoothstep(1.0, 0.91, radialT);
  float innerCrepe = mix(0.36, 1.0, smoothstep(0.0, 0.22, radialT));

  // Concentric multi-frequency ringlet striations
  float bandBroad = 0.56 + 0.44 * sin(radialT * 19.0 + 0.5);
  float bandMid = 0.50 + 0.50 * sin(radialT * 64.0 - 1.15);
  float bandFine = 0.50 + 0.50 * sin(radialT * 168.0 + 0.35);
  float microDust = 0.50 + 0.50 * sin(radialT * 320.0 + snoise3(vec3(radialT * 22.0, 1.3, 0.7)) * 2.2);

  // Cassini-like main division + Encke-like outer gap + inner subtle division
  float cassiniGap = 1.0 - 0.93 * exp(-pow((radialT - 0.61) / 0.031, 2.0));
  float enckeGap = 1.0 - 0.80 * exp(-pow((radialT - 0.84) / 0.014, 2.0));
  float innerGap = 1.0 - 0.54 * exp(-pow((radialT - 0.31) / 0.016, 2.0));
  float gaps = cassiniGap * enckeGap * innerGap;

  // Plane-agnostic 3D azimuthal micro-shimmer as ring dust orbits
  vec3 dir3 = normalize(vLocalPos + vec3(0.0001));
  float orbitPhase = uTime * 0.14;
  float cs = cos(orbitPhase);
  float sn = sin(orbitPhase);
  vec3 rotDir = vec3(dir3.x * cs - dir3.y * sn, dir3.x * sn + dir3.y * cs, dir3.z);
  float dustNoise = snoise3(rotDir * 13.0 + vec3(radialT * 26.0, 0.0, uTime * 0.06));
  float shimmer = smoothstep(0.42, 0.92, dustNoise) * (0.35 + 0.65 * bandFine);

  // Analytic soft planet shadow cylinder cast away from galactic core (uLightPos)
  vec3 toLight = normalize(uLightPos - uPlanetPos);
  float shadowDepth = dot(fromPlanet, -toLight);
  vec3 perpVec = fromPlanet + toLight * shadowDepth;
  float perpDist = length(perpVec);

  float penumbra = 0.09 + 0.045 * max(shadowDepth, 0.0);
  float inCylinder = 1.0 - smoothstep(uPlanetRadius - penumbra, uPlanetRadius + penumbra, perpDist);
  float onNightSide = smoothstep(-0.08, 0.35, shadowDepth);
  float shadowOcclusion = 1.0 - 0.88 * inCylinder * onNightSide;

  // Subtle backlit forward scatter when looking through ring dust toward the core
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float forwardGlow = pow(max(dot(-viewDir, toLight), 0.0), 3.0) * 0.25;

  float density = (0.34 + 0.34 * bandBroad + 0.18 * bandMid + 0.14 * microDust) * innerCrepe * gaps * edgeMask;

  vec3 baseColor = mix(uColorInner, uColorOuter, smoothstep(0.06, 0.94, radialT));
  baseColor = mix(baseColor, vec3(0.90, 0.95, 1.0), clamp(shimmer * 0.55 + bandFine * 0.14, 0.0, 0.72));

  // Lit ring color with soft umbra/penumbra shadow & subtle cosmic fill in shadow
  vec3 litColor = baseColor * (0.88 + forwardGlow + shimmer * 0.32) * shadowOcclusion;
  litColor += baseColor * 0.08 * (1.0 - shadowOcclusion);

  float alpha = clamp(density * (0.72 + 0.22 * shadowOcclusion), 0.0, 0.92);
  if (alpha < 0.005) {
    discard;
  }

  gl_FragColor = vec4(litColor, alpha);
}
`,ue={name:`RSS7AfterglowShader`,uniforms:{tDiffuse:{value:null},uVelocity:{value:0},uTime:{value:0},uIntensity:{value:.35}},vertexShader:`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,fragmentShader:`
uniform sampler2D tDiffuse;
uniform float uVelocity;
uniform float uTime;
uniform float uIntensity;

varying vec2 vUv;

void main() {
  vec2 centered = vUv - vec2(0.5);
  float dist = length(centered);
  vec2 radialDir = dist > 0.0001 ? (centered / dist) : vec2(0.0);

  float vel = clamp(abs(uVelocity), 0.0, 2.5);
  float intensity = clamp(uIntensity, 0.0, 1.5);

  // Preserve razor-sharp clarity in the center of the frame
  float edgeWeight = smoothstep(0.14, 0.82, dist);

  // Subtle chromatic micro-dispersion toward screen edges during scroll warp
  float chromaShift = (0.0006 + vel * 0.0036) * edgeWeight * intensity;
  vec4 baseSample = texture2D(tDiffuse, vUv);
  float rChan = texture2D(tDiffuse, clamp(vUv + radialDir * chromaShift, 0.0, 1.0)).r;
  float gChan = baseSample.g;
  float bChan = texture2D(tDiffuse, clamp(vUv - radialDir * chromaShift, 0.0, 1.0)).b;
  vec3 dispersed = vec3(rChan, gChan, bChan);

  // Lightweight 4-tap radial optical light diffusion (afterglow trails along flight vector)
  float blurStep = (0.0016 + vel * 0.0062) * edgeWeight * intensity;
  vec3 trailAccum = vec3(0.0);
  trailAccum += texture2D(tDiffuse, clamp(vUv - radialDir * blurStep * 1.0, 0.0, 1.0)).rgb * 0.36;
  trailAccum += texture2D(tDiffuse, clamp(vUv - radialDir * blurStep * 2.2, 0.0, 1.0)).rgb * 0.28;
  trailAccum += texture2D(tDiffuse, clamp(vUv - radialDir * blurStep * 3.6, 0.0, 1.0)).rgb * 0.21;
  trailAccum += texture2D(tDiffuse, clamp(vUv - radialDir * blurStep * 5.2, 0.0, 1.0)).rgb * 0.15;

  // Lift only luminous highlights into the optical afterglow so obsidian space stays deep
  vec3 brightTrail = max(trailAccum - vec3(0.14), vec3(0.0));
  vec3 color = mix(baseSample.rgb, dispersed, clamp(0.40 + vel * 0.36, 0.0, 0.90));
  color += brightTrail * (0.16 + vel * 0.28) * intensity * (0.30 + 0.70 * edgeWeight);

  // Ultra-subtle temporal dither prevents 8-bit sky gradient banding
  float dither = fract(sin(dot(vUv + vec2(fract(uTime * 0.071), fract(uTime * 0.037)), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  color += vec3(dither * 0.004);

  // Delicate cinematic edge vignette keeping center crisp and luminous
  float vignette = 1.0 - smoothstep(0.45, 0.97, dist) * (0.24 + 0.08 * min(vel, 1.0));
  color *= vignette;

  gl_FragColor = vec4(max(color, vec3(0.0)), baseSample.a);
}
`};function U(e){let t=e>>>0;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function W(e){let t=0,n=0;for(;t===0;)t=e();for(;n===0;)n=e();let r=Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n);return Math.max(-3.6,Math.min(3.6,r))}function G(e,t,n,r,i){let a=Math.max(0,Math.min(1,i));e[t]=n[0]+(r[0]-n[0])*a,e[t+1]=n[1]+(r[1]-n[1])*a,e[t+2]=n[2]+(r[2]-n[2])*a}function K(e){let t=new E(e);return new g(t.r,t.g,t.b)}var q=.18,de=-.14,J=45,et=55,Y=new g(-12,2.5,-10),tt=new g(-11.5,2.2,-9.5),X={coreWhite:[.97,.985,1],iceBlue:[.68,.82,1],sapphire:[.34,.51,1],violet:[.49,.39,.92],indigo:[.27,.21,.68],supergiant:[.84,.96,1],silverDust:[.85,.9,1],warmElder:[.9,.84,1]},nt=[[j.nebulaIndigo,j.armSapphire],[j.armSapphire,j.nebulaCyan],[j.armViolet,j.coreBlue],[2637736,j.silverDust],[j.nebulaCyan,j.armViolet]],rt=class{constructor(e,{quality:t=`high`,onFallback:n=null}={}){this.container=e,this.tier=M[t]?t:`high`,this.preset=M[this.tier],this.onFallback=typeof n==`function`?n:null,this.active=!1,this.disposed=!1,this.contextLost=!1,this.simTime=0,this.starCount=0,this.rendererInfo=``,this.width=1,this.height=1,this.pixelRatio=1,this.renderer=null,this.scene=null,this.camera=null,this.composer=null,this.renderPass=null,this.bloomPass=null,this.afterglowPass=null,this.outputPass=null,this.composerReady=!1,this.galaxyGroup=null,this.galaxyPoints=null,this.galaxyMaterial=null,this.coreGroup=null,this.corePlasmaMesh=null,this.corePlasmaMat=null,this.coreCoronaPrimary=null,this.coreCoronaSecondary=null,this.coreCoronaPrimaryMat=null,this.coreCoronaSecondaryMat=null,this.coreHaloMesh=null,this.coreHaloMat=null,this.nebulaGroup=null,this.nebulaSharedGeometry=null,this.nebulaItems=[],this.warpPoints=null,this.warpMaterial=null,this.warpDriftVelocities=null,this.planetSystemGroup=null,this.planets=[],this.aiBeaconGroup=null,this.aiBeacons=[],this.aiRings=[],this.aiCoreMesh=null,this.aiCoreWireMesh=null,this.aiConnectorLine=null,this.aiConnectorPositions=null,this._camPos=new g,this._camLook=new g,this._rollQuat=new O,this._nebulaSpinQuat=new O,this._zAxis=new g(0,0,1),this._tmpVec=new g,this._tmpQuat=new O,this._lightOrigin=new g(0,0,0),this._galaxyTiltEuler=new d(q,0,de,`XYZ`),this._onContextLost=null,this._onContextRestored=null}init(){if(this.disposed)return!1;if(!this.container)return this._triggerFallback(`webgl-unavailable`),!1;try{this.renderer=new x({antialias:!0,powerPreference:`high-performance`,alpha:!1,stencil:!1});let e=this.renderer.getContext();if(!e)throw Error(`WebGL context is null`);this.rendererInfo=this._extractRendererInfo(e)}catch{return this._cleanupFailedInit(),this._triggerFallback(`webgl-unavailable`),!1}this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=r;let e=this.renderer.domElement;e.style.width=`100%`,e.style.height=`100%`,e.style.display=`block`,this.container.appendChild(e),this._onContextLost=e=>{e.preventDefault(),this.contextLost=!0,this.active=!1,this._triggerFallback(`context-lost`)},this._onContextRestored=()=>{this.disposed||(this.contextLost=!1,this.active=!0,this._initPostProcessing(),this.resize(this.width,this.height))},e.addEventListener(`webglcontextlost`,this._onContextLost,!1),e.addEventListener(`webglcontextrestored`,this._onContextRestored,!1),this.scene=new n,this.scene.background=new E(j.obsidian),this.scene.fog=new f(j.obsidian,.0036);let t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),i=Math.max(1,this.container.clientHeight||window.innerHeight||720);return this.camera=new k(46,t/i,.12,420),this.camera.position.set(14,24,62),this.camera.lookAt(0,-1,0),this._buildGalaxy(),this._buildGalacticCore(),this._buildNebulae(),this._buildWarpStars(),this._buildPlanetarySystem(),this._buildAiBeacons(),this._initPostProcessing(),this.resize(t,i),this._updateSimulationObjects(0,0,0,0),this.active=!0,!0}_triggerFallback(e){this.onFallback&&this.onFallback(e)}_cleanupFailedInit(){if(this.renderer){try{this.renderer.dispose()}catch{}this.renderer=null}}_extractRendererInfo(e){try{let t=e.getExtension(`WEBGL_debug_renderer_info`);if(t){let n=e.getParameter(t.UNMASKED_RENDERER_WEBGL);if(n)return String(n)}let n=e.getParameter(e.RENDERER);return n?String(n):``}catch{return``}}_buildGalaxy(){this.galaxyGroup=new S,this.galaxyGroup.rotation.set(q,0,de);let e=this._createGalaxyGeometry(this.preset);this.galaxyMaterial=new i({vertexShader:ee,fragmentShader:L,uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio},uSizeScale:{value:1},uScrollVelocity:{value:0},uCoreProximity:{value:0}},transparent:!0,depthWrite:!1,blending:2}),this.galaxyPoints=new t(e,this.galaxyMaterial),this.galaxyPoints.frustumCulled=!1,this.galaxyGroup.add(this.galaxyPoints),this.scene.add(this.galaxyGroup)}_createGalaxyGeometry(e){let t=e.galaxyStars,n=e.bulgeStars,r=e.haloStars,i=t+n+r;this.starCount=i;let a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i),d=new Float32Array(i),f=U(7714923),p=Math.PI*2,m=.42,h=Math.cos(m),g=Math.sin(m),_=0,v=Math.floor(t*.12),y=Math.floor(t*.2),b=t-v-y;for(let e=0;e<v;e++,_++){let e=_*3,t=W(f)*3.8,n=W(f)*(1.25+Math.abs(t)*.14),r=W(f)*(.95*Math.exp(-Math.abs(t)*.12)+.25),i=t*h-n*g,u=t*g+n*h,p=Math.sqrt(i*i+u*u);a[e]=i,a[e+1]=r,a[e+2]=u;let m=Math.min(1,p/10.5);G(o,e,X.coreWhite,X.iceBlue,m),f()<.14&&G(o,e,X.coreWhite,X.warmElder,.5+f()*.4),s[_]=.52+f()**2.2*1.1,c[_]=f(),l[_]=p,d[_]=.044/(.28+p*.12)}for(let e=0;e<b;e++,_++){let t=_*3,n=e&3,r=2+f()**1.32*43,i=r/J,u=Math.PI*.5*n,p=Math.log(1+r*.44)*2.55+r*.036,m=.13+i*.34,h=W(f)*m,g=u+p+h,v=W(f)*(.42+i*1.45),y=Math.max(1.2,r+v),b=.26+Math.exp(-y*.22)*1.15+i*1.1;a[t]=Math.cos(g)*y,a[t+1]=W(f)*b,a[t+2]=Math.sin(g)*y;let x=Math.exp(-(h*h)/(2*m*m)),S=f();if(S<.026*(.3+x*1.2))G(o,t,X.supergiant,X.coreWhite,f()*.65),s[_]=2.15+f()**1.6*1.65;else if(S<.085)G(o,t,X.warmElder,X.silverDust,f()*.5),s[_]=.72+f()**2.1*.88;else{if(i<.17?G(o,t,X.coreWhite,X.iceBlue,i/.17):i<.5?G(o,t,X.iceBlue,X.sapphire,(i-.17)/.33):i<.8?G(o,t,X.sapphire,X.violet,(i-.5)/.3):G(o,t,X.violet,X.indigo,(i-.8)/.2),x>.65){let e=(x-.65)*.55;o[t]=Math.min(1,o[t]+e*.22),o[t+1]=Math.min(1,o[t+1]+e*.24),o[t+2]=Math.min(1,o[t+2]+e*.18)}s[_]=.45+f()**2.55*1.12}c[_]=f(),l[_]=y,d[_]=.034/(.3+(y*.11)**.72)}for(let e=0;e<y;e++,_++){let t=_*3,n=e&3,r=4.2+f()**1.2*33.5,i=r/J,u=Math.PI*.5*n+.44,p=Math.log(1+r*.48)*2.35+r*.03,m=W(f)*(.28+i*.46),h=u+p+m;a[t]=Math.cos(h)*r,a[t+1]=W(f)*(.45+i*1.35),a[t+2]=Math.sin(h)*r,i<.42?G(o,t,X.iceBlue,X.sapphire,i/.42):G(o,t,X.sapphire,X.indigo,(i-.42)/.58),s[_]=.42+f()**2.6*.98,c[_]=f(),l[_]=r,d[_]=.031/(.32+(r*.11)**.74)}for(let e=0;e<n;e++,_++){let e=_*3,t=f()**2.15*8.4,n=2*f()-1,r=Math.sqrt(Math.max(0,1-n*n)),i=f()*p,u=t*r*Math.cos(i),m=t*n*.62,h=t*r*Math.sin(i);a[e]=u,a[e+1]=m,a[e+2]=h;let g=Math.min(1,t/8.4);g<.35?G(o,e,X.coreWhite,X.silverDust,g/.35):G(o,e,X.silverDust,X.iceBlue,(g-.35)/.65),f()<.15&&G(o,e,X.coreWhite,X.warmElder,.45),s[_]=.5+f()**2.2*1.1,c[_]=f(),l[_]=Math.sqrt(u*u+h*h),d[_]=.048/(.24+t*.14)}for(let e=0;e<r;e++,_++){let e=_*3,t=24+f()**.78*128,n=2*f()-1,r=Math.sqrt(Math.max(0,1-n*n)),i=f()*p;a[e]=t*r*Math.cos(i),a[e+1]=t*n,a[e+2]=t*r*Math.sin(i);let u=f();u<.45?G(o,e,X.silverDust,X.coreWhite,f()):u<.78?G(o,e,X.iceBlue,X.sapphire,f()):G(o,e,X.violet,X.warmElder,f());let m=f()<.022;s[_]=m?2.2+f()*1.35:.42+f()**2.9*1.1,c[_]=f(),l[_]=t,d[_]=.002+f()*.005}let x=new u;return x.setAttribute(`position`,new w(a,3)),x.setAttribute(`aColor`,new w(o,3)),x.setAttribute(`aSize`,new w(s,1)),x.setAttribute(`aPhase`,new w(c,1)),x.setAttribute(`aRadius`,new w(l,1)),x.setAttribute(`aSpeed`,new w(d,1)),x}_buildGalacticCore(){this.coreGroup=new S;let e=Math.max(24,this.preset.planetSegments),t=new _(2.25,e,e);this.corePlasmaMat=new i({vertexShader:R,fragmentShader:z,uniforms:{uTime:{value:0},uCoreBoost:{value:1}},transparent:!1,depthWrite:!0}),this.corePlasmaMesh=new D(t,this.corePlasmaMat),this.coreGroup.add(this.corePlasmaMesh);let n=new _(4.2,32,32);this.coreHaloMat=new i({vertexShader:oe,fragmentShader:se,uniforms:{uLightPos:{value:new g(14,24,62)},uAtmoColor:{value:K(j.coreBlue)},uIntensity:{value:.62}},transparent:!0,blending:2,depthWrite:!1,side:1}),this.coreHaloMesh=new D(n,this.coreHaloMat),this.coreGroup.add(this.coreHaloMesh);let r=new a(17.5,17.5);this.coreCoronaPrimaryMat=new i({vertexShader:B,fragmentShader:V,uniforms:{uTime:{value:0},uCoreBoost:{value:1},uScrollVelocity:{value:0}},transparent:!0,blending:2,depthWrite:!1,side:2}),this.coreCoronaPrimary=new D(r,this.coreCoronaPrimaryMat),this.coreGroup.add(this.coreCoronaPrimary);let o=new a(29,29);this.coreCoronaSecondaryMat=new i({vertexShader:B,fragmentShader:V,uniforms:{uTime:{value:1.7},uCoreBoost:{value:.54},uScrollVelocity:{value:0}},transparent:!0,blending:2,depthWrite:!1,side:2}),this.coreCoronaSecondary=new D(o,this.coreCoronaSecondaryMat),this.coreGroup.add(this.coreCoronaSecondary),this.scene.add(this.coreGroup)}_buildNebulae(){this.nebulaGroup=new S,this.nebulaSharedGeometry=new a(1,1),this._populateNebulae(this.preset.nebulaCount),this.scene.add(this.nebulaGroup)}_populateNebulae(e){for(let e=0;e<this.nebulaItems.length;e++){let t=this.nebulaItems[e];this.nebulaGroup.remove(t.mesh),t.material.dispose()}this.nebulaItems.length=0;let t=U(9924107),n=Math.max(6,Math.round(e*.28)),r=Math.max(0,e-n),a=new O().setFromEuler(this._galaxyTiltEuler),o=(e,n,r,a,o)=>{let s=nt[r%nt.length],c=new i({vertexShader:te,fragmentShader:ne,uniforms:{uTime:{value:o},uOpacity:{value:a},uColorA:{value:K(s[0])},uColorB:{value:K(s[1])}},transparent:!0,blending:2,depthWrite:!1,side:2}),l=new D(this.nebulaSharedGeometry,c);l.position.copy(e),l.scale.set(n,n,1),l.frustumCulled=!1,this.nebulaGroup.add(l),this.nebulaItems.push({mesh:l,material:c,basePos:e.clone(),phase:o,spinSpeed:(t()-.5)*.045,driftAmp:.28+t()*.55,driftFreq:.14+t()*.2})};for(let e=0;e<r;e++){let n=e&3,r=6.5+t()**.95*30,i=Math.log(1+r*.44)*2.55+r*.036,s=Math.PI*.5*n+i+W(t)*.22,c=new g(Math.cos(s)*r,W(t)*(.9+r/J*1.4),Math.sin(s)*r).applyQuaternion(a),l=11.5+t()*14.5,u=.085+t()*.095;o(c,l,e,u,t()*40)}for(let e=0;e<n;e++){let n=2.5+t()**.72*10.5,r=t()*Math.PI*2,i=W(t)*2.4,a=new g(Y.x+Math.cos(r)*n,Y.y+i,Y.z+Math.sin(r)*n),s=9+t()*11.5,c=.1+t()*.1;o(a,s,e%3+1,c,t()*40)}}_buildWarpStars(){let e=this._createWarpGeometry(this.preset.warpStars);this.warpMaterial=new i({vertexShader:re,fragmentShader:ie,uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio},uScrollVelocity:{value:0},uCameraPos:{value:new g}},transparent:!0,depthWrite:!1,blending:2}),this.warpPoints=new t(e,this.warpMaterial),this.warpPoints.frustumCulled=!1,this.scene.add(this.warpPoints)}_createWarpGeometry(e){let t=new Float32Array(e*3),n=new Float32Array(e),r=new Float32Array(e),i=new Float32Array(e*3),a=new Float32Array(e*3),o=U(5581309);for(let s=0;s<e;s++){let e=s*3;t[e]=(o()-.5)*110,t[e+1]=(o()-.5)*110,t[e+2]=(o()-.5)*110,n[s]=.72+o()**2.2*2.4,r[s]=o();let c=o();c<.45?G(i,e,X.coreWhite,X.silverDust,o()):c<.8?G(i,e,X.supergiant,X.iceBlue,o()):G(i,e,X.sapphire,X.violet,o()),a[e]=(o()-.5)*.24,a[e+1]=(o()-.5)*.16,a[e+2]=.15+o()*.35}this.warpDriftVelocities=a;let s=new u;return s.setAttribute(`position`,new w(t,3)),s.setAttribute(`aSize`,new w(n,1)),s.setAttribute(`aPhase`,new w(r,1)),s.setAttribute(`aTint`,new w(i,3)),s}_updateWarpStars(e,t){if(!this.warpPoints||!this.warpDriftVelocities)return;let n=this.warpPoints.geometry.getAttribute(`position`),r=n.array,i=this.warpDriftVelocities,a=n.count,o=this.camera.position.x,s=this.camera.position.y,c=this.camera.position.z,l=et,u=t?0:e;for(let e=0;e<a;e++){let t=e*3,n=r[t]+i[t]*u,a=r[t+1]+i[t+1]*u,d=r[t+2]+i[t+2]*u,f=n-o,p=a-s,m=d-c;f>l?n-=110*Math.ceil((f-l)/110):f<-55&&(n+=110*Math.ceil((-f-l)/110)),p>l?a-=110*Math.ceil((p-l)/110):p<-55&&(a+=110*Math.ceil((-p-l)/110)),m>l?d-=110*Math.ceil((m-l)/110):m<-55&&(d+=110*Math.ceil((-m-l)/110)),r[t]=n,r[t+1]=a,r[t+2]=d}n.needsUpdate=!0}_buildPlanetarySystem(){this.planetSystemGroup=new S;let e=this.preset.planetSegments,n=F.filter(e=>e.hasRings).length||1,r=U(3141592);F.forEach((a,s)=>{let c=a.orbitRadius,l=a.orbitRadius*.955,d=Math.sin(a.orbitInclination),f=new Float32Array(480);for(let e=0;e<160;e++){let t=e/160*Math.PI*2,n=e*3;f[n]=Math.cos(t)*c,f[n+1]=Math.sin(t)*c*d,f[n+2]=Math.sin(t)*l}let p=new u;p.setAttribute(`position`,new w(f,3));let h=new E().setRGB(a.palette.atmosphere[0],a.palette.atmosphere[1],a.palette.atmosphere[2]),v=new y({color:h,transparent:!0,opacity:.14,blending:2,depthWrite:!1}),b=new m(p,v);this.planetSystemGroup.add(b);let x=new S;this.planetSystemGroup.add(x);let C=new S;C.rotation.z=a.axialTilt,x.add(C);let T=new _(a.radius,e,e),O=new i({vertexShader:H,fragmentShader:ae,uniforms:{uTime:{value:s*7.3},uLightPos:{value:this._lightOrigin.clone()},uColorBase:{value:new g(...a.palette.base)},uColorBand:{value:new g(...a.palette.band)},uColorHighlight:{value:new g(...a.palette.highlight)},uAtmoColor:{value:new g(...a.palette.atmosphere)}}}),k=new D(T,O);C.add(k);let A=new _(a.radius*1.11,e,e),M=new i({vertexShader:oe,fragmentShader:se,uniforms:{uLightPos:{value:this._lightOrigin.clone()},uAtmoColor:{value:new g(...a.palette.atmosphere)},uIntensity:{value:1.22}},transparent:!0,blending:2,depthWrite:!1,side:1}),N=new D(A,M);C.add(N);let P=null,F=null,I=null,R=null,z=0;if(a.hasRings){let e=new o(a.ringInner,a.ringOuter,128,4);F=new i({vertexShader:ce,fragmentShader:le,uniforms:{uInnerRadius:{value:a.ringInner},uOuterRadius:{value:a.ringOuter},uPlanetRadius:{value:a.radius},uLightPos:{value:this._lightOrigin.clone()},uPlanetPos:{value:new g},uColorInner:{value:new g(...a.palette.highlight)},uColorOuter:{value:new g(...a.palette.band)},uTime:{value:0}},transparent:!0,depthWrite:!1,side:2}),P=new D(e,F),P.rotation.x=-Math.PI/2,C.add(P),z=s===0?.62:.38/Math.max(1,n-1);let r=Math.max(200,Math.round(this.preset.ringParticles*z)),c=this._createRingParticlesGeometry(a,r,s+11);R=new i({vertexShader:ee,fragmentShader:L,uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio},uSizeScale:{value:.56},uScrollVelocity:{value:0},uCoreProximity:{value:0}},transparent:!0,depthWrite:!1,blending:2}),I=new t(c,R),C.add(I)}let B=[];for(let e=0;e<(a.moonCount||0);e++){let t=a.radius*(.18+e*.04),n=a.hasRings?a.ringOuter+1.45+e*1.3:a.radius*2.6+e*1.1,o=(e%2==0?1:-1)*(.16+r()*.12),c=.34/(1+e*.45),l=1.2+s*1.9+e*2.4,d=new Float32Array(216);for(let e=0;e<72;e++){let t=e/72*Math.PI*2;d[e*3]=Math.cos(t)*n,d[e*3+1]=Math.sin(t)*n*Math.sin(o),d[e*3+2]=Math.sin(t)*n}let f=new u;f.setAttribute(`position`,new w(d,3));let p=new y({color:j.silverDust,transparent:!0,opacity:.11,blending:2,depthWrite:!1}),h=new m(f,p);x.add(h);let v=new _(t,24,24),b=new i({vertexShader:H,fragmentShader:ae,uniforms:{uTime:{value:2+e*5},uLightPos:{value:this._lightOrigin.clone()},uColorBase:{value:new g(.16,.2,.32)},uColorBand:{value:new g(.46,.56,.78)},uColorHighlight:{value:new g(.88,.93,1)},uAtmoColor:{value:new g(.62,.78,1)}}}),S=new D(v,b);x.add(S),B.push({mesh:S,material:b,orbitLine:h,orbitRadius:n,inclination:o,speed:c,initialAngle:l})}this.planets.push({spec:a,semiMajor:c,semiMinor:l,incSin:d,orbitLine:b,orbitAnchor:x,tiltGroup:C,surfaceMesh:k,surfaceMat:O,atmoMesh:N,atmoMat:M,ringMesh:P,ringMat:F,ringPoints:I,ringPointsMat:R,ringParticleWeight:z,moons:B})}),this.scene.add(this.planetSystemGroup)}_createRingParticlesGeometry(e,t,n){let r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t),o=new Float32Array(t),s=new Float32Array(t),c=new Float32Array(t),l=U(824193+n*971),d=e.ringInner,f=e.ringOuter-d,p=d+f*.61,m=f*.045;for(let n=0;n<t;n++){let t=n*3,u=d+l()*f;Math.abs(u-p)<m&&(u=u<p?p-m-l()*.08:p+m+l()*.08);let h=Math.max(0,Math.min(1,(u-d)/f)),g=l()*Math.PI*2;r[t]=Math.cos(g)*u,r[t+1]=W(l)*.035,r[t+2]=Math.sin(g)*u,G(i,t,e.palette.highlight,e.palette.band,h),a[n]=.45+l()**2.3*1.05,o[n]=l(),s[n]=u,c[n]=.16/Math.sqrt(Math.max(1,u*.5))}let h=new u;return h.setAttribute(`position`,new w(r,3)),h.setAttribute(`aColor`,new w(i,3)),h.setAttribute(`aSize`,new w(a,1)),h.setAttribute(`aPhase`,new w(o,1)),h.setAttribute(`aRadius`,new w(s,1)),h.setAttribute(`aSpeed`,new w(c,1)),h}_buildAiBeacons(){this.aiBeaconGroup=new S,this.aiBeaconGroup.position.copy(tt);let e=new l(.26,0),t=new A({color:j.coreWhite,transparent:!0,opacity:.88,blending:2,depthWrite:!1});this.aiCoreMesh=new D(e,t),this.aiBeaconGroup.add(this.aiCoreMesh);let n=new l(.46,0),r=new A({color:j.coreBlue,wireframe:!0,transparent:!0,opacity:.48,blending:2,depthWrite:!1});this.aiCoreWireMesh=new D(n,r),this.aiBeaconGroup.add(this.aiCoreWireMesh),[{radius:2.15,tiltX:.55,tiltZ:.25,speedY:.14,speedX:.04,color:j.coreBlue,opacity:.28},{radius:2.95,tiltX:-.48,tiltZ:.62,speedY:-.11,speedX:.03,color:j.armSapphire,opacity:.24},{radius:3.75,tiltX:.28,tiltZ:-.52,speedY:.08,speedX:-.025,color:j.armViolet,opacity:.2}].forEach(e=>{let t=new Float32Array(288);for(let n=0;n<96;n++){let r=n/96*Math.PI*2;t[n*3]=Math.cos(r)*e.radius,t[n*3+1]=0,t[n*3+2]=Math.sin(r)*e.radius}let n=new u;n.setAttribute(`position`,new w(t,3));let r=new y({color:e.color,transparent:!0,opacity:e.opacity,blending:2,depthWrite:!1}),i=new m(n,r);i.rotation.set(e.tiltX,0,e.tiltZ),this.aiBeaconGroup.add(i),this.aiRings.push({mesh:i,spec:e})});let o=[{radius:2.15,angle:0,speed:.32,inc:.42,color:j.coreWhite},{radius:2.75,angle:Math.PI*.5,speed:.26,inc:-.36,color:j.coreBlue},{radius:3.25,angle:Math.PI,speed:.22,inc:.28,color:j.nebulaCyan},{radius:3.65,angle:Math.PI*1.5,speed:.19,inc:-.44,color:j.armViolet}],s=new l(.16,0),c=new l(.3,0),d=new a(1.5,1.5);o.forEach((e,t)=>{let n=new S,r=new A({color:e.color,transparent:!0,opacity:.92,blending:2,depthWrite:!1}),a=new D(s,r);n.add(a);let o=new A({color:j.silverDust,wireframe:!0,transparent:!0,opacity:.46,blending:2,depthWrite:!1}),l=new D(c,o);n.add(l);let u=new i({vertexShader:B,fragmentShader:V,uniforms:{uTime:{value:t*1.4},uCoreBoost:{value:.32},uScrollVelocity:{value:0}},transparent:!0,blending:2,depthWrite:!1,side:2}),f=new D(d,u);n.add(f),this.aiBeaconGroup.add(n),this.aiBeacons.push({group:n,coreMesh:a,shellMesh:l,haloMesh:f,haloMat:u,cfg:e})}),this.aiConnectorPositions=new Float32Array(48);let f=new u;f.setAttribute(`position`,new w(this.aiConnectorPositions,3));let h=new y({color:j.coreBlue,transparent:!0,opacity:.22,blending:2,depthWrite:!1});this.aiConnectorLine=new p(f,h),this.aiBeaconGroup.add(this.aiConnectorLine),this.scene.add(this.aiBeaconGroup)}_initPostProcessing(){if(this._disposePostProcessing(),this.composerReady=!1,this.renderer&&this.scene&&this.camera)try{let t=new h(this.renderer),n=new C(this.scene,this.camera),r=new b(new e(this.width,this.height),this.preset.bloomStrength,this.preset.bloomRadius,this.preset.bloomThreshold),i=new c(ue);i.uniforms?.uIntensity&&(i.uniforms.uIntensity.value=this.preset.afterglowIntensity);let a=new T;t.addPass(n),t.addPass(r),t.addPass(i),t.addPass(a),t.setPixelRatio(this.pixelRatio),t.setSize(this.width,this.height),this.composer=t,this.renderPass=n,this.bloomPass=r,this.afterglowPass=i,this.outputPass=a,this.composerReady=!0}catch{this._disposePostProcessing(),this.composerReady=!1}}_disposePostProcessing(){if(this.bloomPass&&typeof this.bloomPass.dispose==`function`)try{this.bloomPass.dispose()}catch{}if(this.afterglowPass&&typeof this.afterglowPass.dispose==`function`)try{this.afterglowPass.dispose()}catch{}if(this.outputPass&&typeof this.outputPass.dispose==`function`)try{this.outputPass.dispose()}catch{}if(this.composer&&typeof this.composer.dispose==`function`)try{this.composer.dispose()}catch{}this.composer=null,this.renderPass=null,this.bloomPass=null,this.afterglowPass=null,this.outputPass=null,this.composerReady=!1}renderFrame({dt:e=0,elapsed:t=0,scrollProgress:n=0,scrollVelocity:r=0,cameraState:i=null,paused:a=!1}={}){if(!this.active||this.disposed||this.contextLost||!this.renderer)return;let o=Math.min(Math.max(Number.isFinite(e)?e:0,0),.1);a||(this.simTime+=o),i&&(i.position&&(i.position.isVector3?this.camera.position.copy(i.position):Array.isArray(i.position)&&this.camera.position.set(i.position[0],i.position[1],i.position[2])),typeof i.fov==`number`&&Math.abs(this.camera.fov-i.fov)>.001&&(this.camera.fov=i.fov,this.camera.updateProjectionMatrix()),i.lookAt&&(i.lookAt.isVector3?this._camLook.copy(i.lookAt):Array.isArray(i.lookAt)&&this._camLook.set(i.lookAt[0],i.lookAt[1],i.lookAt[2]),this.camera.lookAt(this._camLook)),typeof i.roll==`number`&&Math.abs(i.roll)>1e-5&&(this._rollQuat.setFromAxisAngle(this._zAxis,i.roll),this.camera.quaternion.multiply(this._rollQuat)));let c=a?0:Math.max(-3,Math.min(3,r||0)),l=this.camera.position.length(),u=s.clamp(1-(l-3.6)/28,0,1);if(this._updateSimulationObjects(o,c,u,a),this.preset.bloomEnabled&&this.composerReady&&this.composer){let e=Math.abs(c);this.bloomPass&&(this.bloomPass.strength=this.preset.bloomStrength+u*.14+Math.min(e,1.5)*.07),this.afterglowPass&&this.afterglowPass.uniforms&&(this.afterglowPass.uniforms.uVelocity&&(this.afterglowPass.uniforms.uVelocity.value=c),this.afterglowPass.uniforms.uTime&&(this.afterglowPass.uniforms.uTime.value=this.simTime),this.afterglowPass.uniforms.uIntensity&&(this.afterglowPass.uniforms.uIntensity.value=this.preset.afterglowIntensity)),this.composer.render()}else this.renderer.render(this.scene,this.camera)}_updateSimulationObjects(e,t,n,r){let i=this.simTime;this.galaxyMaterial&&(this.galaxyMaterial.uniforms.uTime.value=i,this.galaxyMaterial.uniforms.uScrollVelocity.value=t,this.galaxyMaterial.uniforms.uCoreProximity.value=n);let a=1+n*.42;this.corePlasmaMat&&(this.corePlasmaMat.uniforms.uTime.value=i,this.corePlasmaMat.uniforms.uCoreBoost.value=a),this.coreHaloMat&&(this.coreHaloMat.uniforms.uLightPos.value.copy(this.camera.position),this.coreHaloMat.uniforms.uIntensity.value=.52+n*.24),this.coreCoronaPrimary&&this.coreCoronaPrimaryMat&&(this.coreCoronaPrimary.quaternion.copy(this.camera.quaternion),this.coreCoronaPrimaryMat.uniforms.uTime.value=i,this.coreCoronaPrimaryMat.uniforms.uCoreBoost.value=a,this.coreCoronaPrimaryMat.uniforms.uScrollVelocity.value=t),this.coreCoronaSecondary&&this.coreCoronaSecondaryMat&&(this._nebulaSpinQuat.setFromAxisAngle(this._zAxis,i*.035),this.coreCoronaSecondary.quaternion.copy(this.camera.quaternion).multiply(this._nebulaSpinQuat),this.coreCoronaSecondaryMat.uniforms.uTime.value=i+1.7,this.coreCoronaSecondaryMat.uniforms.uCoreBoost.value=.52+n*.22,this.coreCoronaSecondaryMat.uniforms.uScrollVelocity.value=t);for(let e=0;e<this.nebulaItems.length;e++){let t=this.nebulaItems[e];t.mesh.position.set(t.basePos.x+Math.sin(i*t.driftFreq+t.phase)*t.driftAmp,t.basePos.y+Math.cos(i*t.driftFreq*.8+t.phase)*(t.driftAmp*.55),t.basePos.z+Math.cos(i*t.driftFreq*.65+t.phase)*t.driftAmp),this._nebulaSpinQuat.setFromAxisAngle(this._zAxis,t.phase+i*t.spinSpeed),t.mesh.quaternion.copy(this.camera.quaternion).multiply(this._nebulaSpinQuat),t.material.uniforms.uTime.value=i+t.phase}this._updateWarpStars(e,r),this.warpMaterial&&(this.warpMaterial.uniforms.uTime.value=i,this.warpMaterial.uniforms.uScrollVelocity.value=t,this.warpMaterial.uniforms.uCameraPos.value.copy(this.camera.position));for(let e=0;e<this.planets.length;e++){let r=this.planets[e],a=r.spec,o=a.initialAngle+i*a.orbitSpeed,s=Math.cos(o)*r.semiMajor,c=Math.sin(o)*r.semiMajor*r.incSin,l=Math.sin(o)*r.semiMinor;r.orbitAnchor.position.set(s,c,l),r.surfaceMesh.rotation.y=i*a.rotationSpeed,r.surfaceMat.uniforms.uTime.value=i+e*7.3,r.surfaceMat.uniforms.uLightPos.value.set(0,0,0),r.atmoMat.uniforms.uLightPos.value.set(0,0,0),r.ringMat&&(r.ringMat.uniforms.uTime.value=i,r.ringMat.uniforms.uLightPos.value.set(0,0,0),r.ringMat.uniforms.uPlanetPos.value.set(s,c,l)),r.ringPointsMat&&(r.ringPointsMat.uniforms.uTime.value=i,r.ringPointsMat.uniforms.uScrollVelocity.value=t,r.ringPointsMat.uniforms.uCoreProximity.value=n);for(let e=0;e<r.moons.length;e++){let t=r.moons[e],n=t.initialAngle+i*t.speed;t.mesh.position.set(Math.cos(n)*t.orbitRadius,Math.sin(n)*t.orbitRadius*Math.sin(t.inclination),Math.sin(n)*t.orbitRadius),t.mesh.rotation.y=i*.45,t.material.uniforms.uTime.value=i+e*3.1,t.material.uniforms.uLightPos.value.set(0,0,0)}}if(this.aiBeaconGroup){this.aiCoreMesh&&(this.aiCoreMesh.rotation.y=i*.55,this.aiCoreMesh.rotation.x=i*.32),this.aiCoreWireMesh&&(this.aiCoreWireMesh.rotation.y=-i*.36,this.aiCoreWireMesh.rotation.z=i*.24);for(let e=0;e<this.aiRings.length;e++){let t=this.aiRings[e];t.mesh.rotation.y=i*t.spec.speedY,t.mesh.rotation.x=t.spec.tiltX+Math.sin(i*.25+e)*.08}let e=this.aiConnectorPositions;for(let e=0;e<this.aiBeacons.length;e++){let n=this.aiBeacons[e],r=n.cfg,a=r.angle+i*r.speed,o=Math.cos(a)*r.radius,s=Math.sin(a)*r.radius*Math.sin(r.inc),c=Math.sin(a)*r.radius;n.group.position.set(o,s,c),n.coreMesh.rotation.y=i*.9+e,n.shellMesh.rotation.x=-i*.6+e,n.shellMesh.rotation.y=i*.5,n.haloMesh.quaternion.copy(this.camera.quaternion),n.haloMat.uniforms.uTime.value=i+e*1.4,n.haloMat.uniforms.uScrollVelocity.value=t}if(e&&this.aiConnectorLine){let t=0;for(let n=0;n<this.aiBeacons.length;n++){let r=this.aiBeacons[n].group.position,i=this.aiBeacons[(n+1)%this.aiBeacons.length].group.position;e[t++]=0,e[t++]=0,e[t++]=0,e[t++]=r.x,e[t++]=r.y,e[t++]=r.z,e[t++]=r.x,e[t++]=r.y,e[t++]=r.z,e[t++]=i.x,e[t++]=i.y,e[t++]=i.z}this.aiConnectorLine.geometry.getAttribute(`position`).needsUpdate=!0}}}resize(e,t){if(!this.disposed&&this.renderer&&this.camera){this.width=Math.max(1,Math.floor(e||this.container?.clientWidth||window.innerWidth)),this.height=Math.max(1,Math.floor(t||this.container?.clientHeight||window.innerHeight)),this.pixelRatio=Math.min(window.devicePixelRatio||1,this.preset.dprMax),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(this.width,this.height,!1),this.composer&&this.composerReady&&(this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height)),this.galaxyMaterial&&(this.galaxyMaterial.uniforms.uPixelRatio.value=this.pixelRatio),this.warpMaterial&&(this.warpMaterial.uniforms.uPixelRatio.value=this.pixelRatio);for(let e=0;e<this.planets.length;e++){let t=this.planets[e];t.ringPointsMat&&(t.ringPointsMat.uniforms.uPixelRatio.value=this.pixelRatio)}}}setQuality(e){if(this.disposed||!M[e]||e===this.tier||(this.tier=e,this.preset=M[e],!this.renderer||!this.scene))return;if(this.galaxyPoints){let e=this.galaxyPoints.geometry;this.galaxyPoints.geometry=this._createGalaxyGeometry(this.preset),e.dispose()}if(this.warpPoints){let e=this.warpPoints.geometry;this.warpPoints.geometry=this._createWarpGeometry(this.preset.warpStars),e.dispose()}this.nebulaGroup&&this._populateNebulae(this.preset.nebulaCount);let t=this.preset.planetSegments;for(let e=0;e<this.planets.length;e++){let n=this.planets[e],r=n.surfaceMesh.geometry;n.surfaceMesh.geometry=new _(n.spec.radius,t,t),r.dispose();let i=n.atmoMesh.geometry;if(n.atmoMesh.geometry=new _(n.spec.radius*1.11,t,t),i.dispose(),n.ringPoints){let t=Math.max(200,Math.round(this.preset.ringParticles*n.ringParticleWeight)),r=n.ringPoints.geometry;n.ringPoints.geometry=this._createRingParticlesGeometry(n.spec,t,e+11),r.dispose()}}this.preset.bloomEnabled&&(this.composerReady||this._initPostProcessing(),this.bloomPass&&(this.bloomPass.strength=this.preset.bloomStrength,this.bloomPass.radius=this.preset.bloomRadius,this.bloomPass.threshold=this.preset.bloomThreshold),this.afterglowPass?.uniforms?.uIntensity&&(this.afterglowPass.uniforms.uIntensity.value=this.preset.afterglowIntensity)),this.resize(this.width,this.height)}getStatus(){return{active:this.active&&!this.disposed&&!this.contextLost,tier:this.tier,starCount:this.starCount,rendererInfo:this.rendererInfo}}dispose(){if(!this.disposed){if(this.disposed=!0,this.active=!1,this.renderer&&this.renderer.domElement){let e=this.renderer.domElement;this._onContextLost&&e.removeEventListener(`webglcontextlost`,this._onContextLost,!1),this._onContextRestored&&e.removeEventListener(`webglcontextrestored`,this._onContextRestored,!1),e.parentNode&&e.parentNode.removeChild(e)}if(this._disposePostProcessing(),this.scene){let e=new Set,t=new Set;this.scene.traverse(n=>{if(n.geometry&&!e.has(n.geometry)&&(n.geometry.dispose(),e.add(n.geometry)),n.material){let e=Array.isArray(n.material)?n.material:[n.material];for(let n=0;n<e.length;n++){let r=e[n];r&&!t.has(r)&&(r.dispose(),t.add(r))}}}),this.nebulaSharedGeometry&&!e.has(this.nebulaSharedGeometry)&&this.nebulaSharedGeometry.dispose(),this.scene.clear()}this.renderer&&(this.renderer.dispose(),this.renderer=null),this.nebulaItems.length=0,this.planets.length=0,this.aiBeacons.length=0,this.aiRings.length=0,this.warpDriftVelocities=null,this.scene=null,this.camera=null}}},it=new g(0,1,0),at=new g(0,0,-1);function Z(e,t,n){return e<t?t:e>n?n:e}function ot(e){let t=Z(e,0,1);return t*t*(3-2*t)}var st=class{constructor(){this._keyframes=P,this._sectors=N;let e=this._keyframes.map(e=>new g(e.pos[0],e.pos[1],e.pos[2])),t=this._keyframes.map(e=>new g(e.look[0],e.look[1],e.look[2]));this._positionCurve=new v(e,!1,`centripetal`),this._lookAtCurve=new v(t,!1,`centripetal`),this._targetProgress=0,this._currentProgress=0,this._scrollVelocity=0,this._maxScroll=1,this._viewportWidth=typeof window<`u`&&window.innerWidth||1280,this._viewportHeight=typeof window<`u`&&window.innerHeight||800,this._sectorMetrics=this._sectors.map(e=>({id:e.id,fallbackProgress:e.progress,scrollY:0,topProgress:e.progress,centerProgress:e.progress,measured:!1})),this._hasMeasuredDomSectors=!1,this._activeSectorIndex=0,this._pointerTarget={x:0,y:0},this._pointerCurrent={x:0,y:0},this._outPointer={x:0,y:0},this._basePos=new g,this._baseLook=new g,this._outPos=new g,this._outLook=new g,this._forward=new g,this._right=new g,this._camUp=new g,this._state={position:this._outPos,lookAt:this._outLook,fov:this._keyframes[0]?.fov??46,roll:this._keyframes[0]?.roll??0,scrollProgress:0,scrollVelocity:0,activeSectorIndex:0,pointer:this._outPointer},this._initialized=!1,this._resizeObserver=null,this._resizeRafId=0,this._onScroll=this._handleScroll.bind(this),this._onResize=this._handleResize.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerLeave=this._handlePointerLeave.bind(this),this._onTouchStart=this._handleTouchMove.bind(this),this._onTouchMove=this._handleTouchMove.bind(this),this._onTouchEnd=this._handlePointerLeave.bind(this),this._evaluatePose(0,0,!1)}init(){this._initialized||typeof window>`u`||(this._initialized=!0,this.refreshBounds(),this._syncScrollImmediate(),window.addEventListener(`scroll`,this._onScroll,{passive:!0}),window.addEventListener(`resize`,this._onResize,{passive:!0}),window.addEventListener(`orientationchange`,this._onResize,{passive:!0}),window.addEventListener(`pointermove`,this._onPointerMove,{passive:!0}),window.addEventListener(`blur`,this._onPointerLeave,{passive:!0}),typeof document<`u`&&document.documentElement&&document.documentElement.addEventListener(`pointerleave`,this._onPointerLeave,{passive:!0}),window.addEventListener(`touchstart`,this._onTouchStart,{passive:!0}),window.addEventListener(`touchmove`,this._onTouchMove,{passive:!0}),window.addEventListener(`touchend`,this._onTouchEnd,{passive:!0}),window.addEventListener(`touchcancel`,this._onTouchEnd,{passive:!0}),typeof ResizeObserver<`u`&&typeof document<`u`&&document.body&&(this._resizeObserver=new ResizeObserver(()=>{this._scheduleRefreshBounds()}),this._resizeObserver.observe(document.body)))}refreshBounds(){if(typeof window>`u`||typeof document>`u`)return;let e=document.documentElement,t=document.body;this._viewportWidth=Math.max(1,window.innerWidth||e?.clientWidth||1280),this._viewportHeight=Math.max(1,window.innerHeight||e?.clientHeight||800);let n=Math.max(e?e.scrollHeight:0,t?t.scrollHeight:0,this._viewportHeight),r=Math.max(0,n-this._viewportHeight);this._maxScroll=r>0?r:1,this._hasScrollableRange=r>1;let i=window.scrollY||window.pageYOffset||0,a=0;for(let e=0;e<this._sectors.length;e++){let t=this._sectors[e],n=this._sectorMetrics[e],r=document.getElementById(t.id);if(r){let o=r.getBoundingClientRect(),s=o.top+i,c=s+o.height*.5;n.scrollY=Z(s,0,this._maxScroll);let l=e===0?0:Math.max(0,s-this._viewportHeight*.38);n.topProgress=this._hasScrollableRange?Z(l/this._maxScroll,0,1):t.progress,n.centerProgress=this._hasScrollableRange?Z((c-this._viewportHeight*.5)/this._maxScroll,0,1):t.progress,n.measured=!0,a++}else n.scrollY=t.progress*this._maxScroll,n.topProgress=t.progress,n.centerProgress=t.progress,n.measured=!1}this._hasMeasuredDomSectors=a>=2&&this._hasScrollableRange,this._targetProgress=this._hasScrollableRange?Z(i/this._maxScroll,0,1):0}update(e,{paused:t=!1,reducedMotion:n=!1}={}){let r=Number.isFinite(e)&&e>0?Math.min(e,.1):0,i=!!(t||n);if(i)this._currentProgress=this._targetProgress,this._scrollVelocity=0,this._pointerCurrent.x=0,this._pointerCurrent.y=0;else{let e=r>0?1-Math.exp(-5.5*r):0,t=this._currentProgress,n=this._targetProgress-this._currentProgress;Math.abs(n)<1e-6?this._currentProgress=this._targetProgress:this._currentProgress+=n*e;let i=r>1e-4?(this._currentProgress-t)/r:0,a=r>0?1-Math.exp(-8.5*r):0;this._scrollVelocity+=(i-this._scrollVelocity)*a,this._scrollVelocity=Z(this._scrollVelocity,-3,3),Math.abs(this._scrollVelocity)<1e-4&&Math.abs(i)<1e-4&&(this._scrollVelocity=0);let o=r>0?1-Math.exp(-4.5*r):0;this._pointerCurrent.x+=(this._pointerTarget.x-this._pointerCurrent.x)*o,this._pointerCurrent.y+=(this._pointerTarget.y-this._pointerCurrent.y)*o,Math.abs(this._pointerCurrent.x)<1e-4&&this._pointerTarget.x===0&&(this._pointerCurrent.x=0),Math.abs(this._pointerCurrent.y)<1e-4&&this._pointerTarget.y===0&&(this._pointerCurrent.y=0)}let a=Z(this._currentProgress,0,1);return this._activeSectorIndex=this._resolveActiveSector(a),this._evaluatePose(a,this._scrollVelocity,!i),this._outPointer.x=this._pointerCurrent.x,this._outPointer.y=this._pointerCurrent.y,this._state.scrollProgress=a,this._state.scrollVelocity=this._scrollVelocity,this._state.activeSectorIndex=this._activeSectorIndex,this._state}getProgressForSection(e){if(!e||typeof e!=`string`)return 0;let t=e.startsWith(`#`)?e.slice(1):e,n=this._sectorMetrics.findIndex(e=>e.id===t);if(n===-1)return 0;let r=this._sectorMetrics[n];return r.measured&&this._hasScrollableRange?Z(r.scrollY/this._maxScroll,0,1):r.fallbackProgress}getScrollYForSection(e){return this.getProgressForSection(e)*this._maxScroll}dispose(){this._initialized&&(this._initialized=!1,typeof window<`u`&&(window.removeEventListener(`scroll`,this._onScroll),window.removeEventListener(`resize`,this._onResize),window.removeEventListener(`orientationchange`,this._onResize),window.removeEventListener(`pointermove`,this._onPointerMove),window.removeEventListener(`blur`,this._onPointerLeave),window.removeEventListener(`touchstart`,this._onTouchStart),window.removeEventListener(`touchmove`,this._onTouchMove),window.removeEventListener(`touchend`,this._onTouchEnd),window.removeEventListener(`touchcancel`,this._onTouchEnd),this._resizeRafId&&(window.cancelAnimationFrame(this._resizeRafId),this._resizeRafId=0)),typeof document<`u`&&document.documentElement&&document.documentElement.removeEventListener(`pointerleave`,this._onPointerLeave),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null))}_syncScrollImmediate(){if(typeof window>`u`)return;let e=window.scrollY||window.pageYOffset||0,t=this._hasScrollableRange?Z(e/this._maxScroll,0,1):0;this._targetProgress=t,this._currentProgress=t,this._scrollVelocity=0,this._activeSectorIndex=this._resolveActiveSector(t),this._evaluatePose(t,0,!1)}_handleScroll(){let e=window.scrollY||window.pageYOffset||0;if(this._hasScrollableRange)e>this._maxScroll&&(this._maxScroll=e);else if(e>1)this._maxScroll=e,this._hasScrollableRange=!0;else{this._targetProgress=0;return}this._targetProgress=Z(e/this._maxScroll,0,1)}_handleResize(){this._scheduleRefreshBounds()}_scheduleRefreshBounds(){typeof window>`u`||this._resizeRafId||(this._resizeRafId=window.requestAnimationFrame(()=>{this._resizeRafId=0,this.refreshBounds()}))}_handlePointerMove(e){if(e.pointerType===`touch`)return;let t=e.clientX/this._viewportWidth*2-1,n=-(e.clientY/this._viewportHeight*2-1);this._pointerTarget.x=Z(t,-1,1),this._pointerTarget.y=Z(n,-1,1)}_handleTouchMove(e){let t=e.touches&&e.touches[0];if(!t)return;let n=t.clientX/this._viewportWidth*2-1,r=-(t.clientY/this._viewportHeight*2-1);this._pointerTarget.x=Z(n*.55,-.6,.6),this._pointerTarget.y=Z(r*.16,-.2,.2)}_handlePointerLeave(){this._pointerTarget.x=0,this._pointerTarget.y=0}_sampleKeyframes(e){let t=this._keyframes,n=t.length-1;if(n<=0)return{u:0,fov:t[0]?.fov??46,roll:t[0]?.roll??0};if(e<=t[0].t)return{u:0,fov:t[0].fov,roll:t[0].roll};if(e>=t[n].t)return{u:1,fov:t[n].fov,roll:t[n].roll};let r=0;for(let i=0;i<n;i++)if(e>=t[i].t&&e<=t[i+1].t){r=i;break}let i=t[r],a=t[r+1],o=Math.max(1e-6,a.t-i.t),s=Z((e-i.t)/o,0,1),c=ot(s);return{u:Z((r+s)/n,0,1),fov:i.fov+(a.fov-i.fov)*c,roll:i.roll+(a.roll-i.roll)*c}}_evaluatePose(e,t,n){let{u:r,fov:i,roll:a}=this._sampleKeyframes(e);this._positionCurve.getPoint(r,this._basePos),this._lookAtCurve.getPoint(r,this._baseLook),this._outPos.copy(this._basePos),this._outLook.copy(this._baseLook);let o=a;if(n){let e=this._pointerCurrent.x,t=this._pointerCurrent.y;if(Math.abs(e)>1e-5||Math.abs(t)>1e-5){this._forward.subVectors(this._baseLook,this._basePos),this._forward.lengthSq()<1e-8?this._forward.set(0,0,-1):this._forward.normalize(),this._right.crossVectors(this._forward,it),this._right.lengthSq()<1e-6&&this._right.crossVectors(this._forward,at),this._right.normalize(),this._camUp.crossVectors(this._right,this._forward).normalize();let n=Z(this._basePos.length()/28,.32,1.35);this._outPos.addScaledVector(this._right,e*2.1*n),this._outPos.addScaledVector(this._camUp,t*1.25*n),this._outLook.addScaledVector(this._right,e*.9*n),this._outLook.addScaledVector(this._camUp,t*.55*n),o-=e*.014}}let s=Z(Math.abs(t)*1.35,0,1),c=n?4.5*s*(2-s):0;this._state.fov=i+c,this._state.roll=o}_resolveActiveSector(e){let t=this._sectorMetrics.length;if(t===0||e<=.01)return 0;if(e>=.985)return t-1;if(this._hasMeasuredDomSectors){let n=0;for(let r=0;r<t;r++)e>=this._sectorMetrics[r].topProgress-.005&&(n=r);return n}let n=0,r=1/0;for(let i=0;i<t;i++){let t=Math.abs(e-this._sectorMetrics[i].fallbackProgress);t<r&&(r=t,n=i)}return n}},Q=[`high`,`medium`,`low`],$=45,ct=20,lt=24,ut=3.5,dt=/swiftshader|llvmpipe|softpipe|mesa\s*offscreen|software|microsoft basic render|warp/i;function en(e){return typeof e==`string`&&Object.prototype.hasOwnProperty.call(M,e)}var tn=class{constructor({onQualityChange:e,onPauseChange:t,onVisibilityChange:n,onFallback:r}={}){this._onQualityChange=typeof e==`function`?e:null,this._onPauseChange=typeof t==`function`?t:null,this._onVisibilityChange=typeof n==`function`?n:null,this._onFallback=typeof r==`function`?r:null,this._initialized=!1,this._tier=`medium`,this._autoQuality=!0,this._manualTierLocked=!1,this._reducedMotion=!1,this._paused=!1,this._manualPauseSet=!1,this._hidden=typeof document<`u`&&document.visibilityState===`hidden`,this._fallbackActive=!1,this._fallbackReason=``,this._frameSamples=new Float64Array($),this._sampleIndex=0,this._sampleCount=0,this._sampleSum=0,this._fps=60,this._lowFpsDuration=0,this._reducedMotionMql=null,this._onReducedMotionChange=this._handleReducedMotionChange.bind(this),this._onDocumentVisibilityChange=this._handleVisibilityChange.bind(this)}init(){if(this._initialized)return;this._initialized=!0;let e=this._parseUrlQualityOverride();if(e?(this._tier=e,this._autoQuality=!1,this._manualTierLocked=!0):this._tier=this._detectHardwareTier(``),typeof window<`u`&&typeof window.matchMedia==`function`)try{this._reducedMotionMql=window.matchMedia(`(prefers-reduced-motion: reduce)`),this._reducedMotion=!!this._reducedMotionMql.matches,!this._manualPauseSet&&this._reducedMotion&&(this._paused=!0),typeof this._reducedMotionMql.addEventListener==`function`?this._reducedMotionMql.addEventListener(`change`,this._onReducedMotionChange):typeof this._reducedMotionMql.addListener==`function`&&this._reducedMotionMql.addListener(this._onReducedMotionChange)}catch{this._reducedMotion=!1}typeof document<`u`&&(this._hidden=document.visibilityState===`hidden`,document.addEventListener(`visibilitychange`,this._onDocumentVisibilityChange,{passive:!0}))}shouldForceFallback(){if(typeof window>`u`||!window.location)return!1;try{let e=new URLSearchParams(window.location.search||``);if(e.has(`fallback`)){let t=(e.get(`fallback`)||``).trim().toLowerCase();if(t===``||t===`1`||t===`true`||t===`yes`)return!0}let t=(window.location.hash||``).replace(/^#/,``).trim().toLowerCase();if(t===`fallback`||t===`fallback=1`||t===`fallback=true`||t.split(`&`).some(e=>e===`fallback`||e===`fallback=1`||e===`fallback=true`))return!0}catch{}return!1}getInitialTier(e=``){let t=this._parseUrlQualityOverride();if(t)return this._tier=t,this._autoQuality=!1,this._manualTierLocked=!0,this._tier;if(this._manualTierLocked)return this._tier;let n=this._detectHardwareTier(e);return this._tier=n,n}setManualTier(e){if(!en(e))return this._tier;this._autoQuality=!1,this._manualTierLocked=!0;let t=this._tier!==e;return this._tier=e,this._resetFpsWindow(),t&&this._onQualityChange&&this._onQualityChange(this._tier,`manual`),this._tier}cycleTier(){let e=Q.indexOf(this._tier),t=e===-1?0:(e+1)%Q.length;return this.setManualTier(Q[t])}getTier(){return this._tier}getPreset(){return M[this._tier]||M.medium}isPaused(){return this._paused}isReducedMotion(){return this._reducedMotion}isHidden(){return this._hidden}isFallback(){return this._fallbackActive}getFps(){return this._fps}togglePaused(){return this.setPaused(!this._paused)}setPaused(e){let t=!!e;this._manualPauseSet=!0;let n=this._paused!==t;return this._paused=t,this._lowFpsDuration=0,n&&this._onPauseChange&&this._onPauseChange(this._paused,`manual`),this._paused}recordFrame(e){if(this._paused||this._hidden||this._fallbackActive){this._lowFpsDuration=0;return}if(!Number.isFinite(e)||e<=0)return;if(e>.5){this._lowFpsDuration=0;return}let t=Math.max(e,1/240);this._sampleCount===$?this._sampleSum-=this._frameSamples[this._sampleIndex]:this._sampleCount++,this._frameSamples[this._sampleIndex]=t,this._sampleSum+=t,this._sampleIndex=(this._sampleIndex+1)%$;let n=this._sampleSum/this._sampleCount;if(this._fps=n>0?1/n:60,!(!this._autoQuality||this._tier===`low`||this._sampleCount<ct)){if(this._fps<lt){if(this._lowFpsDuration+=t,this._lowFpsDuration>ut){let e=this._tier===`high`?`medium`:`low`;this._tier=e,this._resetFpsWindow(),this._onQualityChange&&this._onQualityChange(this._tier,`auto`)}}else this._lowFpsDuration=Math.max(0,this._lowFpsDuration-t*1.5)}}triggerFallback(e=`webgl-unavailable`){this._fallbackActive||(this._fallbackActive=!0,this._fallbackReason=String(e||`unknown`),this._lowFpsDuration=0,this._onFallback&&this._onFallback(this._fallbackReason))}dispose(){if(this._initialized){if(this._initialized=!1,this._reducedMotionMql){try{typeof this._reducedMotionMql.removeEventListener==`function`?this._reducedMotionMql.removeEventListener(`change`,this._onReducedMotionChange):typeof this._reducedMotionMql.removeListener==`function`&&this._reducedMotionMql.removeListener(this._onReducedMotionChange)}catch{}this._reducedMotionMql=null}typeof document<`u`&&document.removeEventListener(`visibilitychange`,this._onDocumentVisibilityChange)}}_parseUrlQualityOverride(){if(typeof window>`u`||!window.location)return null;try{let e=(new URLSearchParams(window.location.search||``).get(`quality`)||``).trim().toLowerCase();if(en(e))return e}catch{}return null}_detectHardwareTier(e=``){if(typeof e==`string`&&e.length>0&&dt.test(e))return`low`;if(typeof window>`u`)return`medium`;let t=window.innerWidth||1280,n=window.devicePixelRatio||1,r=typeof navigator<`u`?navigator:{},i=typeof r.hardwareConcurrency==`number`?r.hardwareConcurrency:null,a=typeof r.deviceMemory==`number`?r.deviceMemory:null,o=!!(r.connection&&r.connection.saveData),s=!1;if(typeof window.matchMedia==`function`)try{s=!!window.matchMedia(`(pointer: coarse)`).matches}catch{s=!1}return o||i!==null&&i<=2||a!==null&&a<=2?`low`:s||t<768?i!==null&&i<=4&&a!==null&&a<=3||a!==null&&a<=3||t<360?`low`:`medium`:t<1024||i!==null&&i<=4||a!==null&&a<=4||n>2.5&&i!==null&&i<8?`medium`:`high`}_resetFpsWindow(){this._frameSamples.fill(0),this._sampleIndex=0,this._sampleCount=0,this._sampleSum=0,this._fps=60,this._lowFpsDuration=0}_handleReducedMotionChange(e){let t=!!(e&&e.matches);this._reducedMotion=t,this._paused!==t&&(this._paused=t,this._lowFpsDuration=0,this._onPauseChange&&this._onPauseChange(this._paused,`reduced-motion`))}_handleVisibilityChange(){if(typeof document>`u`)return;let e=document.visibilityState===`hidden`;e!==this._hidden&&(this._hidden=e,this._lowFpsDuration=0,this._onVisibilityChange&&this._onVisibilityChange(this._hidden))}},nn=class{constructor({sectors:e=N,onTogglePause:t=null,onCycleQuality:n=null,onSelectSector:r=null}={}){this.sectors=Array.isArray(e)&&e.length>0?e:N,this.onTogglePause=typeof t==`function`?t:null,this.onCycleQuality=typeof n==`function`?n:null,this.onSelectSector=typeof r==`function`?r:null,this._initialized=!1,this._drawerOpen=!1,this._drawerCloseTimer=null,this._activeSectorIndex=-1,this._lastProgressKey=-1,this._headerScrolled=!1,this._currentTierId=`high`,this._currentTierLabel=`HIGH`,this._fallbackActive=!1,this._paused=!1,this._revealObserver=null,this._cleanups=[],this._dom={}}init(){return this._initialized||(this._initialized=!0,this._dom={header:document.getElementById(`site-header`),menuToggle:document.getElementById(`menu-toggle`),mobileDrawer:document.getElementById(`mobile-drawer`),mobileDrawerPanel:document.querySelector(`#mobile-drawer .mobile-drawer-panel`),motionButtons:[document.getElementById(`motion-toggle`),document.getElementById(`motion-toggle-mobile`)].filter(Boolean),qualityButtons:[document.getElementById(`quality-toggle`),document.getElementById(`quality-toggle-mobile`)].filter(Boolean),hudSectorCode:document.getElementById(`hud-sector-code`),hudSectorLabel:document.getElementById(`hud-sector-label`),hudDistance:document.getElementById(`hud-distance`),hudProgressBar:document.getElementById(`hud-progress-bar`),mobileProgressBar:document.getElementById(`mobile-progress-bar`),waypoints:Array.from(document.querySelectorAll(`.sector-waypoint`)),fallbackNotice:document.getElementById(`fallback-notice`),reveals:Array.from(document.querySelectorAll(`.reveal`))},this._bindControls(),this._bindMobileDrawer(),this._bindWaypoints(),this._setupRevealObserver(),this.updateSector(0,0)),this}_addListener(e,t,n,r){e&&(e.addEventListener(t,n,r),this._cleanups.push(()=>e.removeEventListener(t,n,r)))}_bindControls(){for(let e of this._dom.motionButtons)this._addListener(e,`click`,()=>{this.onTogglePause?this.onTogglePause():this.setPausedState(!this._paused)});for(let e of this._dom.qualityButtons)this._addListener(e,`click`,()=>{this._fallbackActive||this.onCycleQuality&&this.onCycleQuality()})}_bindMobileDrawer(){let{menuToggle:e,mobileDrawer:t,mobileDrawerPanel:n}=this._dom;if(!e||!t)return;this._addListener(e,`click`,()=>{this._setDrawerOpen(!this._drawerOpen)}),this._addListener(t,`click`,e=>{n&&!n.contains(e.target)&&this._setDrawerOpen(!1)});let r=t.querySelectorAll(`a[href]`);for(let e of r)this._addListener(e,`click`,()=>{this._setDrawerOpen(!1)});this._addListener(document,`keydown`,e=>{e.key===`Escape`&&this._drawerOpen&&(e.preventDefault(),this._setDrawerOpen(!1,{restoreFocus:!0}))}),this._addListener(window,`resize`,()=>{this._drawerOpen&&window.innerWidth>=1024&&this._setDrawerOpen(!1)},{passive:!0})}_setDrawerOpen(e,{restoreFocus:t=!1}={}){let{menuToggle:n,mobileDrawer:r}=this._dom;n&&r&&(this._drawerOpen=!!e,this._drawerCloseTimer&&(window.clearTimeout(this._drawerCloseTimer),this._drawerCloseTimer=null),n.setAttribute(`aria-expanded`,String(this._drawerOpen)),n.setAttribute(`aria-label`,this._drawerOpen?`メニューを閉じる`:`メニューを開く`),document.body.classList.toggle(`is-drawer-open`,this._drawerOpen),this._drawerOpen?(r.hidden=!1,r.setAttribute(`aria-hidden`,`false`),window.requestAnimationFrame(()=>{if(this._drawerOpen){r.classList.add(`is-open`);let e=r.querySelector(`a, button`);e&&typeof e.focus==`function`&&e.focus({preventScroll:!0})}})):(r.classList.remove(`is-open`),r.setAttribute(`aria-hidden`,`true`),this._paused||window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?r.hidden=!0:this._drawerCloseTimer=window.setTimeout(()=>{this._drawerOpen||(r.hidden=!0),this._drawerCloseTimer=null},280),t&&typeof n.focus==`function`&&n.focus({preventScroll:!0})))}_bindWaypoints(){for(let e of this._dom.waypoints)this._addListener(e,`click`,t=>{let n=e.dataset.sectorId,r=Number(e.dataset.sectorIndex);this.onSelectSector&&n&&this.onSelectSector(n,r);let i=n?document.getElementById(n):null;if(!i)return;t.preventDefault();let a=this._paused||window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;i.scrollIntoView({behavior:a?`auto`:`smooth`,block:`start`}),window.history&&typeof window.history.replaceState==`function`&&window.history.replaceState(null,``,`#${n}`)})}_setupRevealObserver(){let e=this._dom.reveals||[];if(e.length!==0){if(window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||this._paused||typeof window.IntersectionObserver!=`function`)this.revealAll();else{this._revealObserver=new window.IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(t.target.classList.add(`is-visible`),this._revealObserver&&this._revealObserver.unobserve(t.target))},{root:null,rootMargin:`0px 0px -8% 0px`,threshold:.06});for(let t of e)this._revealObserver.observe(t)}}}revealAll(){let e=this._dom.reveals||[];for(let t of e)t.classList.add(`is-visible`);this._revealObserver&&(this._revealObserver.disconnect(),this._revealObserver=null)}updateSector(e,t){let n=e,r=t;e&&typeof e==`object`&&(n=e.activeSectorIndex??e.sectorIndex??this._activeSectorIndex,r=e.scrollProgress??e.progress??0);let i=Math.round((Number.isFinite(r)?Math.min(1,Math.max(0,r)):0)*1e3);if(i!==this._lastProgressKey){this._lastProgressKey=i;let e=i/1e3;this._dom.hudProgressBar&&(this._dom.hudProgressBar.style.transform=`scaleY(${e})`),this._dom.mobileProgressBar&&(this._dom.mobileProgressBar.style.transform=`scaleX(${e})`);let t=e>.012;t!==this._headerScrolled&&this._dom.header&&(this._headerScrolled=t,this._dom.header.classList.toggle(`is-scrolled`,t))}let a=Number.isInteger(n)?Math.min(this.sectors.length-1,Math.max(0,n)):0;if(a===this._activeSectorIndex)return;this._activeSectorIndex=a;let o=this.sectors[a];if(o){this._dom.hudSectorCode&&(this._dom.hudSectorCode.textContent=o.code),this._dom.hudSectorLabel&&(this._dom.hudSectorLabel.textContent=o.jaLabel),this._dom.hudDistance&&(this._dom.hudDistance.textContent=o.distanceLy);for(let e=0;e<this._dom.waypoints.length;e+=1){let t=this._dom.waypoints[e],n=e===a;t.classList.toggle(`is-active`,n),n?t.setAttribute(`aria-current`,`location`):t.removeAttribute(`aria-current`)}}}updateHud(e,t){this.updateSector(e,t)}setPausedState(e){let t=!!e;this._paused=t,document.body.classList.toggle(`is-paused`,t);let n=t?`動きを再開`:`動きを停止`,r=t?`3D宇宙アニメーションの動きを再開`:`3D宇宙アニメーションの動きを停止`;for(let e of this._dom.motionButtons){e.setAttribute(`aria-pressed`,String(t)),e.setAttribute(`aria-label`,r);let i=e.querySelector(`.btn-label`);i?i.textContent=n:e.textContent=n}t&&this.revealAll()}setQualityState(e,t){let n=typeof e==`string`&&e?e:`high`,r=t||M[n]?.label||n.toUpperCase();this._currentTierId=n,this._currentTierLabel=r;for(let e of this._dom.qualityButtons){e.dataset.tier=n,this._fallbackActive||e.setAttribute(`aria-label`,`3D描画品質を切り替え（現在: ${r}）`);let t=e.querySelector(`.quality-value`);t?t.textContent=r:e.textContent=r}}setFallbackMode(e,t=``){let n=!!e;this._fallbackActive=n,document.body.classList.toggle(`is-fallback`,n),this._dom.fallbackNotice&&(this._dom.fallbackNotice.hidden=!n,t?this._dom.fallbackNotice.dataset.reason=String(t):delete this._dom.fallbackNotice.dataset.reason);for(let e of this._dom.qualityButtons)e.disabled=n,e.setAttribute(`aria-disabled`,String(n)),e.setAttribute(`aria-label`,n?`静止宇宙モード表示中のため描画品質切替は無効です`:`3D描画品質を切り替え（現在: ${this._currentTierLabel}）`)}dispose(){this._drawerCloseTimer&&(window.clearTimeout(this._drawerCloseTimer),this._drawerCloseTimer=null),document.body.classList.remove(`is-drawer-open`),this._revealObserver&&(this._revealObserver.disconnect(),this._revealObserver=null);for(let e of this._cleanups)e();this._cleanups=[],this._initialized=!1}};function rn(){let e=document.getElementById(`webgl-mount`),t=null,n=0,r=0,i=0,a=!1,o=!1,s=new st,c=new tn({onQualityChange(e){let n=M[e];l.setQualityState(e,n?.label),t&&!a&&(t.setQuality(e),c.isPaused()&&p())},onPauseChange(e){l.setPausedState(e),e?(m(),p()):!a&&!c.isHidden()&&g()},onVisibilityChange(e){e?m():!a&&!c.isPaused()&&g()},onFallback(e){u(e)}}),l=new nn({sectors:N,onTogglePause(){c.togglePaused()},onCycleQuality(){a||c.cycleTier()},onSelectSector(e){if(!e)return;let t=document.getElementById(e.id);if(t){let e=c.isPaused()||c.isReducedMotion()?`auto`:`smooth`;t.scrollIntoView({behavior:e,block:`start`})}}});function u(e=`webgl-unavailable`){if(!a){if(a=!0,m(),t){try{t.dispose()}catch{}t=null}l.setFallbackMode(!0,e),d()}}function d(){let e=s.update(.016,{paused:!0,reducedMotion:!0});l.updateSector(e.activeSectorIndex,e.scrollProgress)}function f(e,n){let r=s.update(e,{paused:n,reducedMotion:c.isReducedMotion()});if(l.updateSector(r.activeSectorIndex,r.scrollProgress),t&&!a)try{t.renderFrame({dt:e,elapsed:i,scrollProgress:r.scrollProgress,scrollVelocity:r.scrollVelocity,cameraState:r,paused:n})}catch(e){console.warn(`[RSS7 Cosmic] WebGL render error, switching to static fallback:`,e),c.triggerFallback(`render-error`)}}function p(){o||(o=!0,window.requestAnimationFrame(()=>{o=!1,a?d():f(0,!0)}))}function m(){n&&(window.cancelAnimationFrame(n),n=0),r=0}function h(e){if(n=0,a||c.isPaused()||c.isHidden())return;let t=r?Math.min(.05,Math.max(.001,(e-r)/1e3)):.016;r=e,i+=t,c.recordFrame(t),f(t,!1),a||c.isPaused()||c.isHidden()||(n=window.requestAnimationFrame(h))}function g(){n||a||c.isPaused()||c.isHidden()||(r=0,n=window.requestAnimationFrame(h))}c.init(),s.init(),l.init();let _=c.isPaused();l.setPausedState(_);let v=()=>{(a||c.isPaused())&&p()};window.addEventListener(`scroll`,v,{passive:!0});let y=0,b=()=>{y&&window.clearTimeout(y),y=window.setTimeout(()=>{s.refreshBounds(),t&&!a?(t.resize(window.innerWidth,window.innerHeight),c.isPaused()&&p()):a&&p()},80)};if(window.addEventListener(`resize`,b,{passive:!0}),c.shouldForceFallback()||!e)c.triggerFallback(c.shouldForceFallback()?`query-fallback`:`missing-mount`);else{let n=c.getInitialTier(``);l.setQualityState(n,M[n]?.label);try{if(!(t=new rt(e,{quality:n,onFallback(e){c.triggerFallback(e)}})).init())c.triggerFallback(`webgl-init-failed`);else{let e=t.getStatus(),n=c.getInitialTier(e.rendererInfo||``);n!==e.tier&&t.setQuality(n),l.setQualityState(c.getTier(),M[c.getTier()]?.label),f(0,_),!_&&!c.isHidden()&&g()}}catch(e){console.warn(`[RSS7 Cosmic] Failed to initialize 3D engine:`,e),c.triggerFallback(`init-exception`)}}window.__RSS7_COSMIC__={getStatus(){let e=t?t.getStatus():{active:!1,tier:`fallback`,starCount:0,rendererInfo:``};return{webglActive:!!(t&&!a&&e.active),fallbackActive:a,paused:c.isPaused(),reducedMotion:c.isReducedMotion(),tier:c.getTier(),fps:Math.round(c.getFps()),starCount:e.starCount,rendererInfo:e.rendererInfo,sectorCount:N.length}},setQuality(e){c.setManualTier(e)},togglePause(){c.togglePaused()},triggerFallback(e=`manual-test`){c.triggerFallback(e)}},window.addEventListener(`pagehide`,()=>{m(),window.removeEventListener(`scroll`,v),window.removeEventListener(`resize`,b),s.dispose(),c.dispose(),l.dispose(),t&&(t.dispose(),t=null)})}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,rn,{once:!0}):rn();