'use strict';

// Live key art: the composition and character stay in place. The shader animates
// only feather tips, fabric, fog and the existing blue/gold light in the artwork.
(() => {
    if (!ArcanaAuth.isLoggedIn() || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const art = document.getElementById('battle-art');
    const particles = document.getElementById('battle-particles');
    if (!(art instanceof HTMLCanvasElement) || !(particles instanceof HTMLCanvasElement)) return;

    const gl = art.getContext('webgl', {
        alpha: false, antialias: false, depth: false, powerPreference: 'low-power'
    });
    const ctx = particles.getContext('2d', {alpha: true});
    const image = new Image();
    image.src = 'images/hero-keyart.png';
    const aspect = 1672 / 941;
    let ready = false;
    let program, timeUniform, coverUniform;
    let size = {w: 0, h: 0, sx: 1, sy: 1};
    let frame = 0, last = 0, start = 0, active = true;

    const vertexSource = `
        attribute vec2 a_position;
        varying vec2 v_screen;
        void main() {
            gl_Position = vec4(a_position, 0.0, 1.0);
            v_screen = vec2(a_position.x * .5 + .5, .5 - a_position.y * .5);
        }
    `;

    const fragmentSource = `
        precision mediump float;
        uniform sampler2D u_image;
        uniform vec2 u_cover;
        uniform float u_time;
        varying vec2 v_screen;

        float ellipse(vec2 p, vec2 center, vec2 radius) {
            float d = length((p - center) / radius);
            return 1.0 - smoothstep(.12, 1.0, d);
        }
        float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 4375.8545);
        }
        float noise(vec2 p) {
            vec2 i = floor(p), f = fract(p);
            f = f*f*(3.0-2.0*f);
            return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                       mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
        }
        float mist(vec2 p) {
            return noise(p)*.6 + noise(p*2.1+8.)*.28 + noise(p*4.2-2.)*.12;
        }
        void main() {
            vec2 uv = (v_screen - .5) * u_cover + .5;
            float t = u_time;
            // Independent, soft masks keep the head, body, horizon and camera stable.
            float leftWing = ellipse(uv, vec2(.505,.18), vec2(.20,.19));
            float rightWing = ellipse(uv, vec2(.958,.345), vec2(.15,.28));
            float trailingFeathers = ellipse(uv, vec2(.58,.36), vec2(.12,.13));
            float fabric = ellipse(uv, vec2(.690,.680), vec2(.13,.18))
                         + ellipse(uv, vec2(.845,.600), vec2(.10,.12));
            vec2 motion = vec2(0.);
            motion.y += leftWing * .0044 * sin(t*.88 + uv.x*30. + uv.y*8.);
            motion.x += leftWing * .0017 * cos(t*.71 + uv.y*18.);
            motion.y += rightWing * .0042 * sin(t*.81 + uv.x*17. - uv.y*17.);
            motion.x += trailingFeathers * .0028 * sin(t*.86 + uv.y*23.);
            motion.x += fabric * .0034 * sin(t*.76 + uv.y*29.);
            motion.y += fabric * .0020 * cos(t*.68 + uv.x*18.);
            // Only the low, distant bank of mist gets a slow drifting displacement.
            float haze = ellipse(uv, vec2(.25,.73), vec2(.30,.15));
            motion.x += haze * .0026 * sin(t*.34 + uv.y*31.);

            vec3 c = texture2D(u_image, clamp(uv+motion, .001, .999)).rgb;
            float gold = clamp((c.r-c.b)*1.3+.12,0.,1.);
            float blue = clamp((c.b-c.r)*1.5,0.,1.);
            float halo = ellipse(uv,vec2(.762,.111),vec2(.13,.13));
            float sword = ellipse(uv,vec2(.623,.69),vec2(.13,.24));
            float rift = ellipse(uv,vec2(.29,.91),vec2(.33,.16));
            float beast = ellipse(uv,vec2(.15,.69),vec2(.21,.17));
            float goldenPulse = .045 + .034*sin(t*1.18) + .018*sin(t*2.3+uv.y*12.);
            c += vec3(1.,.60,.18) * gold * (halo + sword*.50) * goldenPulse;
            float bluePulse = .032 + .021*sin(t*1.45-uv.x*18.) + .016*sin(t*2.2);
            c += vec3(.13,.48,1.) * blue * (rift + beast*.66) * bluePulse;

            // Irregular fog wisps evolve in place, never slide the background itself.
            float fogMask = haze*.76 + ellipse(uv,vec2(.34,.94),vec2(.47,.13))*.65;
            vec2 fogUV = vec2(uv.x*7.0-t*.12, uv.y*20.0+t*.024);
            float wisp = smoothstep(.43,.83,mist(fogUV));
            c = mix(c,vec3(.27,.43,.63), clamp(fogMask*wisp*.17,0.,.17));
            gl_FragColor = vec4(c,1.);
        }
    `;

    function shader(type, source) {
        const result = gl.createShader(type);
        if (!result) throw new Error('shader unavailable');
        gl.shaderSource(result, source);
        gl.compileShader(result);
        if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) {
            gl.deleteShader(result);
            throw new Error('shader compilation failed');
        }
        return result;
    }

    function setupArt() {
        if (!gl || !image.naturalWidth) return;
        try {
            const vertex = shader(gl.VERTEX_SHADER, vertexSource);
            const fragment = shader(gl.FRAGMENT_SHADER, fragmentSource);
            program = gl.createProgram();
            gl.attachShader(program, vertex);
            gl.attachShader(program, fragment);
            gl.linkProgram(program);
            gl.deleteShader(vertex);
            gl.deleteShader(fragment);
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('program unavailable');
            gl.useProgram(program);
            const buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
            const position = gl.getAttribLocation(program, 'a_position');
            gl.enableVertexAttribArray(position);
            gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
            const texture = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, texture);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
            if (gl.getError() !== gl.NO_ERROR) throw new Error('texture unavailable');
            gl.uniform1i(gl.getUniformLocation(program, 'u_image'), 0);
            timeUniform = gl.getUniformLocation(program, 'u_time');
            coverUniform = gl.getUniformLocation(program, 'u_cover');
            ready = true;
            renderArt(0);
            art.classList.add('is-ready');
        } catch {
            // Local file security restrictions / older GPU: retain the static
            // background and continue with independent glow and particle effects.
            ready = false;
            art.classList.remove('is-ready');
        }
    }

    function resize() {
        const {width:w,height:h} = art.getBoundingClientRect();
        if (!w || !h) return;
        const screenAspect = w/h;
        const ratio = Math.min(1, 1440 / w, 900 / h);
        art.width = Math.max(1, Math.round(w * ratio));
        art.height = Math.max(1, Math.round(h * ratio));
        particles.width = art.width; particles.height = art.height;
        size = {w:art.width,h:art.height,sx:Math.min(1,screenAspect/aspect),sy:Math.min(1,aspect/screenAspect)};
        if (gl) gl.viewport(0, 0, art.width, art.height);
        if (ready) renderArt(last ? (last-start)/1000 : 0);
    }
    function renderArt(t) {
        if (!ready || gl.isContextLost()) return;
        gl.useProgram(program);
        gl.uniform1f(timeUniform, t);
        gl.uniform2f(coverUniform, size.sx, size.sy);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    let seed = 1234567;
    function random() {
        seed = (1664525 * seed + 1013904223) >>> 0;
        return seed / 4294967296;
    }
    const motes = Array.from({length:64}, (_, i) => {
        const warm = i < 43;
        return {
            warm, x: warm ? .47 + random()*.54 : .02 + random()*.59,
            y: warm ? .18+random()*.76 : .56+random()*.43,
            speed: .012+random()*.030, sway: .004+random()*.012,
            phase: random()*Math.PI*2, period: 5+random()*8,
            radius: .6+random()*1.65, offset: random(), star: i%7===0
        };
    });
    function renderParticles(t) {
        if (!ctx) return;
        const {w,h,sx,sy} = size;
        ctx.clearRect(0,0,w,h);
        ctx.globalCompositeOperation = 'lighter';
        const scale = Math.min(w/1200,h/675);
        for (const m of motes) {
            const age = (t / m.period + m.offset) % 1;
            const opacity = Math.sin(age*Math.PI)**2 * (.45+.55*Math.sin(t*1.3+m.phase)**2);
            const ux = m.x + Math.sin(t*.52 + m.phase)*m.sway + age*.014;
            const uy = m.y - age*m.speed*4.8;
            const x = ((ux-.5)/sx+.5)*w, y = ((uy-.5)/sy+.5)*h;
            if (x < -12 || x > w+12 || y < -12 || y > h+12) continue;
            const r = Math.max(.6,m.radius*scale);
            const color = m.warm ? '255,213,117' : '95,174,255';
            const glow = ctx.createRadialGradient(x,y,0,x,y,r*5.2);
            glow.addColorStop(0,'rgba('+color+','+(opacity*.62)+')');
            glow.addColorStop(.3,'rgba('+color+','+(opacity*.24)+')');
            glow.addColorStop(1,'rgba('+color+',0)');
            ctx.fillStyle = glow;
            ctx.fillRect(x-r*5.2,y-r*5.2,r*10.4,r*10.4);
            ctx.fillStyle = 'rgba('+(m.warm?'255,245,199':'165,217,255')+','+(opacity*.85)+')';
            ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
            if(m.star && opacity>.5) {
                ctx.strokeStyle = 'rgba('+color+','+(opacity*.54)+')';
                ctx.lineWidth = .75;
                ctx.beginPath();ctx.moveTo(x-r*3.1,y);ctx.lineTo(x+r*3.1,y);
                ctx.moveTo(x,y-r*3.8);ctx.lineTo(x,y+r*3.8);ctx.stroke();
            }
        }
        ctx.globalCompositeOperation = 'source-over';
    }
    function tick(now) {
        if (!active || document.hidden) { frame = 0; return; }
        if (!start) start = now;
        if (now-last >= 32) {
            last = now;
            const t = (now-start)/1000;
            renderArt(t);
            renderParticles(t);
        }
        frame = requestAnimationFrame(tick);
    }

    art.addEventListener('webglcontextlost', event => {
        event.preventDefault();
        ready = false;
        art.classList.remove('is-ready');
    });
    art.addEventListener('webglcontextrestored', () => setupArt());
    window.addEventListener('resize', resize, {passive:true});
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && frame) { cancelAnimationFrame(frame);frame=0; }
        else if (!document.hidden && !frame && active) frame=requestAnimationFrame(tick);
    });
    window.addEventListener('pagehide', () => {
        active=false; if(frame)cancelAnimationFrame(frame);
    });
    window.addEventListener('pageshow', event => {
        if(event.persisted){ active=true; frame=requestAnimationFrame(tick); }
    });
    resize();
    if (image.complete) setupArt(); else image.addEventListener('load',setupArt,{once:true});
    frame = requestAnimationFrame(tick);
})();
