'use client';

import React, { useEffect, useRef } from 'react';

const HERO_VIDEO_WEBM = '/assets/animate-vid/hero-animation-opt.webm';
const HERO_VIDEO_MP4 = '/assets/animate-vid/hero-animation-opt.mp4';
const HERO_POSTER_SRC = '/assets/animate-vid/hero-poster.webp';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;

  uniform sampler2D u_videoA;
  uniform sampler2D u_videoB;
  uniform float u_mix;        // 0.0 = videoA, 1.0 = videoB (seamless overlap crossfade)
  uniform vec2 u_resolution;
  uniform vec2 u_videoSize;
  uniform vec2 u_mouse;       // normalized 0..1 (top-left origin)
  uniform vec2 u_velocity;    // smoothed pointer velocity
  uniform float u_hover;      // 0..1 cursor presence
  uniform float u_time;       // seconds

  vec2 coverUv(vec2 uv, vec2 containerSize, vec2 mediaSize) {
    float containerAspect = containerSize.x / max(containerSize.y, 1.0);
    float mediaAspect = mediaSize.x / max(mediaSize.y, 1.0);
    vec2 scale = vec2(1.0);
    if (containerAspect > mediaAspect) {
      scale.y = mediaAspect / containerAspect;
    } else {
      scale.x = containerAspect / mediaAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  vec3 sampleBlended(vec2 uv) {
    vec2 c = clamp(uv, vec2(0.001), vec2(0.999));
    vec3 a = texture2D(u_videoA, c).rgb;
    if (u_mix <= 0.001) return a;
    vec3 b = texture2D(u_videoB, c).rgb;
    if (u_mix >= 0.999) return b;
    vec3 blended = mix(a, b, u_mix);
    vec3 peak = max(a, b);
    float mid = sin(u_mix * 3.14159265);
    return mix(blended, peak, mid * 0.32);
  }

  void main() {
    vec2 px = v_uv * u_resolution;
    vec2 mousePx = u_mouse * u_resolution;
    vec2 diffPx = px - mousePx;
    float distPx = length(diffPx);

    float radius = clamp(min(u_resolution.x, u_resolution.y) * 0.42, 220.0, 380.0);
    float normDist = distPx / radius;
    float influence = clamp(1.0 - normDist, 0.0, 1.0);
    float smoothInf = influence * influence * (3.0 - 2.0 * influence);
    float active = smoothInf * u_hover;

    vec2 dir = distPx > 0.001 ? (diffPx / distPx) : vec2(0.0);
    // Smooth radial vector that goes to 0 at cursor center (prevents center pinch artifact)
    vec2 radialVec = diffPx / radius;

    // Subtle continuous ambient liquid drift
    vec2 ambientWave = vec2(
      sin(v_uv.y * 5.0 + u_time * 0.45) * 0.004 + cos(v_uv.x * 3.5 - u_time * 0.32) * 0.0025,
      cos(v_uv.x * 4.5 + u_time * 0.38) * 0.004 + sin(v_uv.y * 3.0 + u_time * 0.28) * 0.0025
    );

    // Smooth optical lens bump + travelling wave ripple around cursor (zero center singularity)
    float speed = clamp(length(u_velocity) * 28.0, 0.0, 1.5);
    float centerFade = smoothstep(0.0, 0.28, normDist);
    float wavePhase = distPx * 0.042 - u_time * 4.2;
    float ripple = sin(wavePhase) * (0.007 + speed * 0.006) * active * centerFade;
    float crossWave = cos(diffPx.x * 0.025 + diffPx.y * 0.025 - u_time * 3.1) * 0.003 * active * centerFade;
    vec2 bumpOffset = -radialVec * (0.045 * active);
    vec2 wake = -u_velocity * 0.4 * active;

    vec2 displacedUv = v_uv + ambientWave + bumpOffset + dir * ripple + vec2(crossWave, -crossWave) + wake;
    vec2 vidUv = coverUv(displacedUv, u_resolution, u_videoSize);

    // Subtle crisp chromatic sheen only on fast cursor motion
    float chromaShift = (0.0009 + speed * 0.0012) * active * centerFade;
    vec3 col;
    if (chromaShift > 0.0002) {
      float r = sampleBlended(vidUv + dir * chromaShift).r;
      float g = sampleBlended(vidUv).g;
      float b = sampleBlended(vidUv - dir * chromaShift * 0.5).b;
      col = vec3(r, g, b);
    } else {
      col = sampleBlended(vidUv);
    }

    // Cursor brightening & crimson plasma ridge boost
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    col *= 1.0 + active * 0.85;

    float ridgeBoost = smoothstep(0.1, 0.58, luma) * active;
    col += vec3(0.55, 0.08, 0.11) * ridgeBoost * 0.58;

    float spot = exp(-normDist * normDist * 2.4) * u_hover;
    col += vec3(0.22, 0.016, 0.025) * spot * 0.78;

    // Center vignette preserving headline legibility
    vec2 centerDelta = (v_uv - 0.5) * vec2(1.25, 1.05);
    float centerDist = length(centerDelta);
    float centerDim = mix(0.68, 1.0, smoothstep(0.0, 0.62, centerDist));
    col *= mix(centerDim, 1.0, active * 0.55);

    // Crisp architectural square grid with smooth kinetic warp & cursor illumination
    float gridStep = clamp(u_resolution.x * 0.08, 68.0, 128.0);
    vec2 gridCoord = vec2(px.x - u_resolution.x * 0.5, px.y);
    gridCoord += (bumpOffset * 130.0 + dir * ripple * 140.0);

    vec2 cell = abs(fract(gridCoord / gridStep - 0.5) - 0.5) * gridStep;
    float lineDist = min(cell.x, cell.y);
    float gridLine = 1.0 - smoothstep(0.0, 1.15, lineDist);

    float edgeMask = smoothstep(0.08, 0.48, abs(v_uv.x - 0.5));
    float baseGridAlpha = mix(0.025, 0.055, edgeMask);
    float cursorGridAlpha = spot * 0.11;
    vec3 gridColor = mix(vec3(1.0, 1.0, 1.0), vec3(1.0, 0.68, 0.7), spot);
    col += gridColor * gridLine * (baseGridAlpha + cursorGridAlpha);

    // Micro-dither (+/- 0.5/255) to eliminate 8-bit dark-red gradient banding
    float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
    gl_FragColor = vec4(col + dither, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createVideoTexture(gl: WebGLRenderingContext) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([10, 10, 11, 255])
  );
  return texture;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(edge1 - edge0, 0.0001)));
  return t * t * (3 - 2 * t);
}

interface HeroInteractiveBackgroundProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

export function HeroInteractiveBackground({ sectionRef }: HeroInteractiveBackgroundProps) {
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const videoA = videoARef.current;
    const videoB = videoBRef.current;
    const canvas = canvasRef.current;
    const host = sectionRef.current;
    if (!videoA || !videoB || !canvas || !host) return;

    const SLOW_RATE = 0.55;
    const START_OFFSET = 0.25;
    const END_MARGIN = 0.35;

    const applySlowRate = (v: HTMLVideoElement) => {
      v.defaultPlaybackRate = SLOW_RATE;
      v.playbackRate = SLOW_RATE;
    };

    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerMq = window.matchMedia('(hover: none), (pointer: coarse)');

    let activeDeck: 0 | 1 = 0;
    let crossfading = false;
    let mixVal = 0;
    let videoBPrimed = false;
    let isVisible = true;

    const primeVideoB = () => {
      if (videoBPrimed) return;
      videoBPrimed = true;
      videoB.preload = 'auto';
      videoB.load();
    };

    const syncPlaybackState = () => {
      applySlowRate(videoA);
      applySlowRate(videoB);
      if (reducedMotionMq.matches || !isVisible || document.hidden) {
        videoA.pause();
        videoB.pause();
        return;
      }
      const primary = activeDeck === 0 ? videoA : videoB;
      if (primary.paused) {
        primary.play().catch(() => {});
      }
      if (crossfading) {
        const secondary = activeDeck === 0 ? videoB : videoA;
        if (secondary.paused) {
          secondary.play().catch(() => {});
        }
      }
    };

    const onMetaA = () => {
      applySlowRate(videoA);
      if (videoA.duration > 2 && videoA.currentTime < START_OFFSET) {
        videoA.currentTime = START_OFFSET;
      }
      syncPlaybackState();
    };
    const onCanPlayA = () => {
      // Prime second deck only after first deck is ready (hits HTTP cache, zero initial contention)
      primeVideoB();
    };
    const onMetaB = () => {
      applySlowRate(videoB);
      if (videoB.duration > 2) {
        videoB.currentTime = START_OFFSET;
      }
    };
    const onPlayA = () => applySlowRate(videoA);
    const onPlayB = () => applySlowRate(videoB);

    videoA.addEventListener('loadedmetadata', onMetaA);
    videoA.addEventListener('canplay', onCanPlayA);
    videoB.addEventListener('loadedmetadata', onMetaB);
    videoA.addEventListener('play', onPlayA);
    videoB.addEventListener('play', onPlayB);
    reducedMotionMq.addEventListener('change', syncPlaybackState);
    syncPlaybackState();

    // WebGL setup (antialias: false saves substantial GPU memory bandwidth on fullscreen quad)
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'default',
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      canvas.style.display = 'none';
      videoA.loop = true;
      return () => {
        videoA.removeEventListener('loadedmetadata', onMetaA);
        videoA.removeEventListener('canplay', onCanPlayA);
        videoB.removeEventListener('loadedmetadata', onMetaB);
        videoA.removeEventListener('play', onPlayA);
        videoB.removeEventListener('play', onPlayB);
        reducedMotionMq.removeEventListener('change', syncPlaybackState);
      };
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      canvas.style.display = 'none';
      videoA.loop = true;
      return () => {
        videoA.removeEventListener('loadedmetadata', onMetaA);
        videoA.removeEventListener('canplay', onCanPlayA);
        videoB.removeEventListener('loadedmetadata', onMetaB);
        videoA.removeEventListener('play', onPlayA);
        videoB.removeEventListener('play', onPlayB);
        reducedMotionMq.removeEventListener('change', syncPlaybackState);
      };
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.style.display = 'none';
      videoA.loop = true;
      return;
    }

    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const textureA = createVideoTexture(gl);
    const textureB = createVideoTexture(gl);

    const uVideoA = gl.getUniformLocation(program, 'u_videoA');
    const uVideoB = gl.getUniformLocation(program, 'u_videoB');
    const uMix = gl.getUniformLocation(program, 'u_mix');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uVideoSize = gl.getUniformLocation(program, 'u_videoSize');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uVelocity = gl.getUniformLocation(program, 'u_velocity');
    const uHover = gl.getUniformLocation(program, 'u_hover');
    const uTime = gl.getUniformLocation(program, 'u_time');

    gl.uniform1i(uVideoA, 0);
    gl.uniform1i(uVideoB, 1);

    // Adaptive DPR cap: 1.25 on mobile/low-core devices, up to 2.0 on desktop for razor-sharp grid
    const isLowPower =
      coarsePointerMq.matches ||
      (typeof navigator !== 'undefined' &&
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4);
    const maxDpr = isLowPower ? 1.25 : 2.0;

    let width = 1;
    let height = 1;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    let targetX = 0.5;
    let targetY = 0.5;
    let curX = 0.5;
    let curY = 0.5;
    let velX = 0;
    let velY = 0;
    let targetHover = 0;
    let curHover = 0;
    let revealed = false;
    let lastTimeA = -1;
    let lastTimeB = -1;

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotionMq.matches || coarsePointerMq.matches || e.pointerType === 'touch') return;
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      if (curHover < 0.01) {
        curX = nx;
        curY = ny;
      }
      targetX = nx;
      targetY = ny;
      targetHover = 1;
    };

    const onPointerLeave = () => {
      targetHover = 0;
    };

    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave);
    host.addEventListener('pointercancel', onPointerLeave);

    let disposed = false;
    let rafId = 0;
    const startTime = performance.now();

    const updateSeamlessLoop = () => {
      if (reducedMotionMq.matches) return;

      const primary = activeDeck === 0 ? videoA : videoB;
      const secondary = activeDeck === 0 ? videoB : videoA;
      const dur = primary.duration;

      if (!Number.isFinite(dur) || dur <= 1.5) {
        mixVal = activeDeck;
        return;
      }

      const endPoint = Math.max(START_OFFSET + 0.5, dur - END_MARGIN);
      const fadeDuration = Math.min(1.6, (endPoint - START_OFFSET) * 0.4);
      const fadeStart = endPoint - fadeDuration;

      if (primary.paused && primary.readyState >= primary.HAVE_FUTURE_DATA) {
        applySlowRate(primary);
        primary.play().catch(() => {});
      }

      if (primary.currentTime >= fadeStart) {
        primeVideoB();
        if (!crossfading) {
          crossfading = true;
          secondary.currentTime = START_OFFSET;
          applySlowRate(secondary);
          secondary.play().catch(() => {});
        }

        const progress = smoothstep(fadeStart, endPoint, primary.currentTime);
        mixVal = activeDeck === 0 ? progress : 1 - progress;

        if (primary.currentTime >= endPoint) {
          const oldPrimary = primary;
          activeDeck = activeDeck === 0 ? 1 : 0;
          crossfading = false;
          mixVal = activeDeck;
          oldPrimary.pause();
          oldPrimary.currentTime = START_OFFSET;
        }
      } else {
        mixVal = activeDeck;
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!disposed && !rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    };

    const render = (now: number) => {
      rafId = 0;
      if (disposed || !isVisible || document.hidden) return;
      rafId = requestAnimationFrame(render);

      updateSeamlessLoop();

      const prevX = curX;
      const prevY = curY;
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      velX = velX * 0.82 + (curX - prevX) * 0.85;
      velY = velY * 0.82 + (curY - prevY) * 0.85;
      curHover += (targetHover - curHover) * 0.1;
      if (Math.abs(targetHover - curHover) < 0.002) curHover = targetHover;

      // Only upload GPU textures when a new video frame has actually decoded (~75% less GPU bandwidth)
      if (
        mixVal < 0.999 &&
        videoA.readyState >= videoA.HAVE_CURRENT_DATA &&
        videoA.videoWidth > 0 &&
        videoA.currentTime !== lastTimeA
      ) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textureA);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, videoA);
        lastTimeA = videoA.currentTime;
        if (!revealed) {
          revealed = true;
          canvas.style.opacity = '1';
        }
      }

      if (
        mixVal > 0.001 &&
        videoB.readyState >= videoB.HAVE_CURRENT_DATA &&
        videoB.videoWidth > 0 &&
        videoB.currentTime !== lastTimeB
      ) {
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, textureB);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, videoB);
        lastTimeB = videoB.currentTime;
        if (!revealed) {
          revealed = true;
          canvas.style.opacity = '1';
        }
      }

      if (!revealed) return;

      gl.uniform1f(uMix, mixVal);
      gl.uniform2f(uResolution, width, height);
      gl.uniform2f(
        uVideoSize,
        videoA.videoWidth || videoB.videoWidth || 1280,
        videoA.videoHeight || videoB.videoHeight || 720
      );
      gl.uniform2f(uMouse, curX, curY);
      gl.uniform2f(uVelocity, velX, velY);
      gl.uniform1f(uHover, reducedMotionMq.matches ? 0.0 : curHover);
      gl.uniform1f(uTime, (now - startTime) * 0.001);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    // Pause WebGL + video completely when hero scrolls off-screen or tab is hidden
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        syncPlaybackState();
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    const onVisibilityChange = () => {
      syncPlaybackState();
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    startLoop();

    return () => {
      disposed = true;
      stopLoop();
      io.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      host.removeEventListener('pointercancel', onPointerLeave);
      videoA.removeEventListener('loadedmetadata', onMetaA);
      videoA.removeEventListener('canplay', onCanPlayA);
      videoB.removeEventListener('loadedmetadata', onMetaB);
      videoA.removeEventListener('play', onPlayA);
      videoB.removeEventListener('play', onPlayB);
      reducedMotionMq.removeEventListener('change', syncPlaybackState);
      gl.deleteTexture(textureA);
      gl.deleteTexture(textureB);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [sectionRef]);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#0A0A0B]">
      {/* Instant Frame-0 LCP poster (24 KB WebP) + vignette + architectural grid */}
      <img
        src={HERO_POSTER_SRC}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,11,0.36)_0%,rgba(10,10,11,0.08)_55%,rgba(10,10,11,0.45)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 lh-hero-grid-overlay" />

      {/* Dual slow-motion video decks (VP9 WebM primary, High-profile faststart MP4 fallback) */}
      <video
        ref={videoARef}
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-0"
      >
        <source src={HERO_VIDEO_WEBM} type="video/webm" />
        <source src={HERO_VIDEO_MP4} type="video/mp4" />
      </video>
      <video
        ref={videoBRef}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-0"
      >
        <source src={HERO_VIDEO_WEBM} type="video/webm" />
        <source src={HERO_VIDEO_MP4} type="video/mp4" />
      </video>

      {/* WebGL seamless crossfade + kinetic bump/wave + cursor brighten + architectural square grid */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="absolute inset-0 w-full h-full block transition-opacity duration-300"
      />
    </div>
  );
}
