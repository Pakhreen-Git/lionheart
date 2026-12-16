'use client';

import React, { useEffect, useRef } from 'react';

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
  uniform float u_hasVideo;   // 1.0 once video frame uploaded

  // Compute object-fit: cover UV mapping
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
    // Smooth energy-preserving crossfade so plasma lines never dip in brightness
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

    // Radius of cursor influence (scales gently with viewport)
    float radius = clamp(min(u_resolution.x, u_resolution.y) * 0.42, 220.0, 380.0);
    float normDist = distPx / radius;
    float influence = clamp(1.0 - normDist, 0.0, 1.0);
    float smoothInf = influence * influence * (3.0 - 2.0 * influence);
    float active = smoothInf * u_hover;

    vec2 dir = distPx > 0.001 ? (diffPx / distPx) : vec2(0.0);

    // Subtle continuous ambient liquid drift so the wave never feels static
    vec2 ambientWave = vec2(
      sin(v_uv.y * 5.0 + u_time * 0.45) * 0.0045 + cos(v_uv.x * 3.5 - u_time * 0.32) * 0.003,
      cos(v_uv.x * 4.5 + u_time * 0.38) * 0.0045 + sin(v_uv.y * 3.0 + u_time * 0.28) * 0.003
    );

    // 1. Kinetic bumping (radial bulge/push) + organic travelling wave ripple around cursor
    float speed = clamp(length(u_velocity) * 28.0, 0.0, 1.6);
    float wavePhase = distPx * 0.042 - u_time * 4.2;
    float ripple = sin(wavePhase) * (0.0085 + speed * 0.007) * active * (1.0 - smoothInf * 0.35);

    // Secondary cross-wave for fluid organic plasma motion
    float crossWave = cos(diffPx.x * 0.025 + diffPx.y * 0.025 - u_time * 3.1) * 0.004 * active;

    // Gentle outward bump magnification under cursor
    float bump = -0.028 * active * (1.0 - normDist * 0.65);

    // Directional wake drag from cursor movement
    vec2 wake = -u_velocity * 0.45 * active;

    vec2 displacedUv = v_uv + ambientWave + dir * (bump + ripple) + vec2(crossWave, -crossWave) + wake;
    vec2 vidUv = coverUv(displacedUv, u_resolution, u_videoSize);

    // Subtle chromatic highlight separation on kinetic wave peak
    float chromaShift = (0.0022 + speed * 0.002) * active;
    vec3 col;
    if (u_hasVideo > 0.5) {
      if (chromaShift > 0.0001) {
        float r = sampleBlended(vidUv + dir * chromaShift).r;
        float g = sampleBlended(vidUv).g;
        float b = sampleBlended(vidUv - dir * chromaShift * 0.6).b;
        col = vec3(r, g, b);
      } else {
        col = sampleBlended(vidUv);
      }
    } else {
      col = vec3(0.039, 0.039, 0.043);
    }

    // 2. Cursor-reactive brightening & crimson plasma glow (matching Lionheart reference)
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    float brighten = 1.0 + active * 0.95;
    col *= brighten;

    // Hot crimson/coral ridge boost where plasma energy passes through cursor area
    float ridgeBoost = smoothstep(0.08, 0.55, luma) * active;
    col += vec3(0.55, 0.08, 0.11) * ridgeBoost * 0.65;

    // Soft ambient crimson spotlight wash around cursor
    float spot = exp(-normDist * normDist * 2.4) * u_hover;
    col += vec3(0.24, 0.018, 0.028) * spot * 0.85;

    // 3. Subtle center vignette keeping hero headline legible while keeping glowing edges rich
    vec2 centerDelta = (v_uv - 0.5) * vec2(1.25, 1.05);
    float centerDist = length(centerDelta);
    float centerDim = mix(0.68, 1.0, smoothstep(0.0, 0.62, centerDist));
    // Let cursor brighten even inside the center zone when hovered
    float finalVignette = mix(centerDim, 1.0, active * 0.55);
    col *= finalVignette;

    // 4. Crisp architectural square grid (matching Lionheart reference images 2, 3, 4)
    float gridStep = clamp(u_resolution.x * 0.08, 68.0, 128.0);
    // Align grid from center-x and top-y
    vec2 gridCoord = vec2(px.x - u_resolution.x * 0.5, px.y);
    // Gently warp grid lines near cursor for cohesive kinetic feel
    gridCoord += dir * (bump * 110.0 + ripple * 160.0) * active;

    vec2 cell = abs(fract(gridCoord / gridStep - 0.5) - 0.5) * gridStep;
    float lineDist = min(cell.x, cell.y);
    float gridLine = 1.0 - smoothstep(0.0, 1.25, lineDist);

    // Base subtle architectural grid + stronger illumination near cursor
    float edgeMask = smoothstep(0.08, 0.48, abs(v_uv.x - 0.5));
    float baseGridAlpha = mix(0.025, 0.055, edgeMask);
    float cursorGridAlpha = spot * 0.11;
    vec3 gridColor = mix(vec3(1.0, 1.0, 1.0), vec3(1.0, 0.68, 0.7), spot);
    col += gridColor * gridLine * (baseGridAlpha + cursorGridAlpha);

    gl_FragColor = vec4(col, 1.0);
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
  // Seed 1x1 dark pixel so texture is complete before first video frame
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

    // Slow-motion playback speed
    const SLOW_RATE = 0.55;
    // Trim a tiny bit off very start/end to avoid any static/fade frames at boundaries
    const START_OFFSET = 0.25;
    const END_MARGIN = 0.35;

    const applySlowRate = (v: HTMLVideoElement) => {
      v.defaultPlaybackRate = SLOW_RATE;
      v.playbackRate = SLOW_RATE;
    };

    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerMq = window.matchMedia('(hover: none), (pointer: coarse)');

    // Dual-deck seamless crossfade state
    let activeDeck: 0 | 1 = 0; // 0 = videoA, 1 = videoB
    let crossfading = false;
    let mixVal = 0; // 0 = 100% A, 1 = 100% B

    const startInitialPlayback = () => {
      applySlowRate(videoA);
      applySlowRate(videoB);
      if (reducedMotionMq.matches) {
        videoA.pause();
        videoB.pause();
        return;
      }
      const primary = activeDeck === 0 ? videoA : videoB;
      if (primary.paused) {
        primary.play().catch(() => {});
      }
    };

    const onMetaA = () => {
      applySlowRate(videoA);
      if (videoA.duration > 2 && videoA.currentTime < START_OFFSET) {
        videoA.currentTime = START_OFFSET;
      }
      startInitialPlayback();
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
    videoB.addEventListener('loadedmetadata', onMetaB);
    videoA.addEventListener('play', onPlayA);
    videoB.addEventListener('play', onPlayB);
    reducedMotionMq.addEventListener('change', startInitialPlayback);
    startInitialPlayback();

    // WebGL setup
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      canvas.style.display = 'none';
      videoA.loop = true;
      return () => {
        videoA.removeEventListener('loadedmetadata', onMetaA);
        videoB.removeEventListener('loadedmetadata', onMetaB);
        videoA.removeEventListener('play', onPlayA);
        videoB.removeEventListener('play', onPlayB);
        reducedMotionMq.removeEventListener('change', startInitialPlayback);
      };
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      canvas.style.display = 'none';
      videoA.loop = true;
      return () => {
        videoA.removeEventListener('loadedmetadata', onMetaA);
        videoB.removeEventListener('loadedmetadata', onMetaB);
        videoA.removeEventListener('play', onPlayA);
        videoB.removeEventListener('play', onPlayB);
        reducedMotionMq.removeEventListener('change', startInitialPlayback);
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
    const uHasVideo = gl.getUniformLocation(program, 'u_hasVideo');

    gl.uniform1i(uVideoA, 0);
    gl.uniform1i(uVideoB, 1);

    let width = 1;
    let height = 1;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

    // Smooth pointer state
    let targetX = 0.5;
    let targetY = 0.5;
    let curX = 0.5;
    let curY = 0.5;
    let velX = 0;
    let velY = 0;
    let targetHover = 0;
    let curHover = 0;
    let hasUploadedFrame = false;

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
      const fadeDuration = Math.min(2.2, (endPoint - START_OFFSET) * 0.35);
      const fadeStart = endPoint - fadeDuration;

      // Ensure primary stays playing
      if (primary.paused && primary.readyState >= primary.HAVE_FUTURE_DATA) {
        applySlowRate(primary);
        primary.play().catch(() => {});
      }

      if (primary.currentTime >= fadeStart) {
        if (!crossfading) {
          crossfading = true;
          secondary.currentTime = START_OFFSET;
          applySlowRate(secondary);
          secondary.play().catch(() => {});
        }

        const progress = smoothstep(fadeStart, endPoint, primary.currentTime);
        mixVal = activeDeck === 0 ? progress : 1 - progress;

        if (primary.currentTime >= endPoint) {
          // Complete handoff seamlessly: secondary is now primary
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

    const render = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(render);

      updateSeamlessLoop();

      // Smooth spring-like cursor interpolation + velocity tracking
      const prevX = curX;
      const prevY = curY;
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      velX = velX * 0.82 + (curX - prevX) * 0.85;
      velY = velY * 0.82 + (curY - prevY) * 0.85;
      curHover += (targetHover - curHover) * 0.1;
      if (Math.abs(targetHover - curHover) < 0.002) curHover = targetHover;

      // Upload active video frame(s) to WebGL textures
      if (mixVal < 0.999 && videoA.readyState >= videoA.HAVE_CURRENT_DATA && videoA.videoWidth > 0) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textureA);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, videoA);
        hasUploadedFrame = true;
      }
      if (mixVal > 0.001 && videoB.readyState >= videoB.HAVE_CURRENT_DATA && videoB.videoWidth > 0) {
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, textureB);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, videoB);
        hasUploadedFrame = true;
      }

      gl.uniform1f(uMix, mixVal);
      gl.uniform2f(uResolution, width, height);
      gl.uniform2f(
        uVideoSize,
        videoA.videoWidth || videoB.videoWidth || 1920,
        videoA.videoHeight || videoB.videoHeight || 1080
      );
      gl.uniform2f(uMouse, curX, curY);
      gl.uniform2f(uVelocity, velX, velY);
      gl.uniform1f(uHover, reducedMotionMq.matches ? 0.0 : curHover);
      gl.uniform1f(uTime, (now - startTime) * 0.001);
      gl.uniform1f(uHasVideo, hasUploadedFrame ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      host.removeEventListener('pointercancel', onPointerLeave);
      videoA.removeEventListener('loadedmetadata', onMetaA);
      videoB.removeEventListener('loadedmetadata', onMetaB);
      videoA.removeEventListener('play', onPlayA);
      videoB.removeEventListener('play', onPlayB);
      reducedMotionMq.removeEventListener('change', startInitialPlayback);
      gl.deleteTexture(textureA);
      gl.deleteTexture(textureB);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [sectionRef]);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Dual slow-motion video decks for seamless overlap crossfading */}
      <video
        ref={videoARef}
        src="/assets/animate-vid/hero-animation.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="w-full h-full object-cover object-center"
      />
      <video
        ref={videoBRef}
        src="/assets/animate-vid/hero-animation.mp4"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 pointer-events-none"
      />
      {/* WebGL seamless crossfade + kinetic bump/wave + cursor brighten + architectural square grid */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full block"
      />
    </div>
  );
}
