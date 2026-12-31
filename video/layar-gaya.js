/* Blessings Screen: daftar gaya lirik dan latar bergerak (WebGL). Dipakai layar jemaat dan pratinjau operator */
'use strict';
const HURUF = [['tegas', 'Tegas'], ['poster', 'Poster'], ['elegan', 'Elegan'], ['kuas', 'Kuas'], ['duet', 'Duet'], ['garis', 'Garis'], ['sorot', 'Sorot'], ['neon', 'Neon'], ['emas', 'Emas']];
const UKURAN = { sedang: .13, besar: .175, penuh: .24 };
const AKSEN = ['#f2d28a', '#ffffff', '#8fd0ff', '#ff9ec4', '#9ff0c0', '#ffb067'];
const ANIM_KATA = [['kata', 'Per kata'], ['sapu', 'Sapu'], ['ketuk', 'Ketuk'], ['kabut', 'Kabut'], ['miring', 'Berdiri'], ['jatuh', 'Jatuh'], ['pantul', 'Pantul'], ['balik', 'Balik'], ['putar', 'Putar'], ['terbang', 'Terbang']];
const LATAR_GL = [['aurora', 'Aurora'], ['sinar', 'Sinar'], ['bokeh', 'Bokeh'], ['ombak', 'Ombak'], ['sutra', 'Sutra'], ['bintang', 'Bintang']];
const WARNA_GL = { biru: ['#0a1440', '#2f62d8', '#7fc4ff'], ungu: ['#170a3a', '#6a35c9', '#f08ad0'], senja: ['#2a0d2c', '#c2466a', '#ffb468'], toska: ['#04252c', '#12808a', '#8af0cf'], emas: ['#1c1206', '#8a5a1c', '#ffdc92'], merah: ['#24060d', '#a11d35', '#ff8b6b'] };
// Nama, gaya, kategori: p = praise, w = worship, n = Natal
const SUASANA = [
  ['Penyembahan', { huruf: 'elegan', latar: 'gl:sinar:biru', animasi: 'kabut', aksen: '#f2d28a' }, 'w'], ['Pujian', { huruf: 'poster', latar: 'gl:aurora:ungu', animasi: 'ketuk', aksen: '#ff9ec4' }, 'p'],
  ['Semangat', { huruf: 'garis', latar: 'gl:ombak:senja', animasi: 'sapu', aksen: '#ffb067' }, 'p'], ['Teduh', { huruf: 'kuas', latar: 'gl:bokeh:emas', animasi: 'kata', aksen: '#f2d28a' }, 'w'],
  ['Malam kudus', { huruf: 'duet', latar: 'gl:bintang:biru', animasi: 'kata', aksen: '#f2d28a' }, 'n'], ['Agung', { huruf: 'emas', latar: 'gl:sutra:merah', animasi: 'miring', aksen: '#f2d28a' }, 'w'],
  ['Fajar', { huruf: 'kuas', latar: 'gl:sinar:senja', animasi: 'kabut', aksen: '#ffb067' }, 'w'], ['Hening', { huruf: 'elegan', latar: 'gl:ombak:toska', animasi: 'kabut', aksen: '#9ff0c0' }, 'w'],
  ['Hadirat', { huruf: 'tegas', latar: 'gl:bintang:ungu', animasi: 'kata', aksen: '#ff9ec4' }, 'w'], ['Sungai', { huruf: 'kuas', latar: 'gl:sutra:toska', animasi: 'miring', aksen: '#8fd0ff' }, 'w'],
  ['Kemenangan', { huruf: 'poster', latar: 'gl:sinar:merah', animasi: 'jatuh', aksen: '#f2d28a' }, 'p'], ['Sukacita', { huruf: 'sorot', latar: 'gl:bokeh:ungu', animasi: 'pantul', aksen: '#ffb067' }, 'p'],
  ['Bintang timur', { huruf: 'emas', latar: 'gl:bintang:ungu', animasi: 'kabut', aksen: '#f2d28a' }, 'n'], ['Kidung', { huruf: 'kuas', latar: 'gl:bokeh:merah', animasi: 'kata', aksen: '#f2d28a' }, 'n'],
  ['Palungan', { huruf: 'elegan', latar: 'gl:sinar:emas', animasi: 'kabut', aksen: '#f2d28a' }, 'n'], ['Natal ceria', { gerak: 'meriah', palet: 'merah', animasi: 'pantul' }, 'n']];
const GAYA_AWAL = { latar: 'gl:aurora:biru', animasi: 'kata', slide: 'halus', huruf: 'tegas', ukuran: 'besar', posisi: 'tengah', aksen: '#f2d28a', hidup: true, gerak: '', palet: 'navy', bpm: 90, urut: 'kata', kec: 1, ganti: 'auto' };
let GAYA = Object.assign({}, GAYA_AWAL);
const URUT = [['kata', 'Per kata'], ['baris', 'Per baris'], ['acak', 'Acak'], ['semua', 'Bersamaan']], KEC = [[.6, 'Cepat'], [1, 'Normal'], [1.7, 'Santai']];
// Nomor urut munculnya satu kata, menurut pilihan urutan
const urutKe = (g, i, b, n) => g.urut === 'baris' ? b * 4 : g.urut === 'semua' ? 0 : g.urut === 'acak' ? (i * 7 + 3) % Math.max(1, n) : i;
const amanAksen = a => /^#[0-9a-f]{6}$/i.test(a) ? a : '#f2d28a';
// Baris lirik dipecah per kata supaya bisa dianimasikan satu-satu
function htmlLirik(baris, g, esc) {
  let i = 0; const h = HURUF.some(x => x[0] === g.huruf) ? g.huruf : 'tegas', n = baris.join(' ').split(/\s+/).filter(Boolean).length || 1;
  const isi = baris.map((b, k) => `<span class="ln" style="--b:${k}"><span>${b.split(/\s+/).filter(Boolean).map(w => `<span class="kt" style="--i:${urutKe(g, i++, k, n)}">${esc(w)}</span>`).join(' ')}</span></span>`).join('');
  return `<div class="fit g-${h}" data-maks="${UKURAN[g.ukuran] || .175}" data-min=".035" style="--ak:${amanAksen(g.aksen)};--jd:${Math.round(Math.min(70, 800 / n))}ms">${isi}</div>`;
}
const BGL = (() => {
  const V = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const U = `precision highp float;uniform vec2 r;uniform float t;uniform vec3 a,b,c;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float m(vec2 p){float v=0.,k=.5;for(int i=0;i<4;i++){v+=k*n(p);p=p*2.03+vec2(1.7,9.2);k*=.5;}return v;}
vec3 w(vec2 u,vec2 q);void main(){vec2 u=gl_FragCoord.xy/r,q=(gl_FragCoord.xy-.5*r)/r.y;vec3 k=w(u,q);k*=1.-.45*dot(q,q);k+=(h(gl_FragCoord.xy+fract(t))-.5)/160.;gl_FragColor=vec4(k,1.);}`;
  const S = {
    aurora: `vec3 w(vec2 u,vec2 q){float s=t*.07;vec3 k=a*(.7+.5*u.y);for(int i=0;i<3;i++){float f=float(i);float y=.32+.16*f+.2*(m(vec2(u.x*1.6+f*3.1+s,s*1.3+f))-.5)*2.;float d=u.y-y;float v=smoothstep(-.02,.03,d)*exp(-d*(5.-f));v*=.45+.75*n(vec2(u.x*22.+f*9.+s*6.,s*4.));k+=mix(b,c,f*.5)*v*(.62-.1*f);}return k;}`,
    sinar: `vec3 w(vec2 u,vec2 q){vec2 o=vec2(.12*sin(t*.09),.78);vec2 d=q-o;float g=atan(d.x,-d.y),l=length(d);float v=0.;v+=n(vec2(g*9.+t*.11,t*.05));v+=n(vec2(g*17.-t*.08,t*.07+4.))*.7;v=smoothstep(.62,1.5,v);vec3 k=a*(.6+.4*u.y)+b*exp(-l*1.5)*.95+c*v*exp(-l*1.15)*.85;k+=c*exp(-l*4.5)*.8;k+=c*.05*m(q*3.+t*.05);return k;}`,
    bokeh: `vec3 w(vec2 u,vec2 q){vec3 k=mix(a*.9,b*.75,m(q*1.2+t*.03)*(.3+u.y));for(int i=0;i<26;i++){float f=float(i);vec2 e=vec2(h(vec2(f,1.3)),h(vec2(f,7.7)));float z=.03+.11*e.y*e.x+.02*e.x;vec2 p=vec2((e.x-.5)*2.1+.09*sin(t*.12+f),fract(e.y+t*(.006+.012*e.x))*1.3-.65);float d=length(q-p);float v=smoothstep(z,z*.8,d)*(.35+.65*smoothstep(z*.45,z,d));k+=mix(b,c,e.y)*v*(.2+.24*(.5+.5*sin(t*.4+f*2.)))*1.5;}return k;}`,
    ombak: `vec3 w(vec2 u,vec2 q){vec3 k=mix(a,a*.45,u.y);for(int i=0;i<6;i++){float f=5.-float(i);float y=.1+.14*f+.055*sin(u.x*(3.+f*.7)+t*(.22+.05*f)+f*1.9)+.04*sin(u.x*7.-t*.17+f);float d=u.y-y;vec3 z=mix(c,b,f/5.);k=mix(z*(1.-.1*f)*(1.-.3*u.y),k,smoothstep(-.004,.004,d));k+=c*.25*exp(-abs(d)*70.);}return k*.8;}`,
    sutra: `vec3 w(vec2 u,vec2 q){vec2 p=q*1.5;float s=t*.06;for(int i=0;i<4;i++){float f=float(i)+1.;p.x+=.42/f*sin(f*2.1*p.y+s*3.+f);p.y+=.36/f*sin(f*1.8*p.x-s*2.6+f*2.);}float v=.5+.5*sin(p.x*2.2+p.y*1.7);float e=pow(.5+.5*sin((p.x+p.y)*3.1),6.);return mix(a,b,v*v)*.8+c*e*.2;}`,
    bintang: `float l(vec2 q,float z,float f){vec2 g=q*z,i=floor(g),o=fract(g)-.5;float e=h(i+f);vec2 d=o-(vec2(h(i+f+3.),h(i+f+8.))-.5)*.7;float k=.5+.5*sin(t*(.6+2.*e)+e*40.);return step(.72,e)*k*(.0045/(dot(d,d)+.0012));}vec3 w(vec2 u,vec2 q){vec3 k=mix(a*1.15,a*.35,u.y);float c1=m(q*1.8+vec2(t*.02,0.));k+=b*pow(c1,3.)*1.25;vec2 p=q+vec2(t*.004,t*.002);k+=mix(c,vec3(1.),.5)*(l(p,7.,1.)*.75+l(p,14.,5.)*.4+l(p,26.,9.)*.2);k+=b*.35*exp(-u.y*4.);return k;}` };
  const rgb = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255);
  function siap(cv, l) {
    const [, j, w] = l.split(':'), gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' }); if (!gl || !S[j]) return null;
    const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, U + S[j]]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(j, gl.getShaderInfoLog(o)); return null; } gl.attachShader(pr, o); }
    gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const at = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const u = n => gl.getUniformLocation(pr, n), W = WARNA_GL[w] || WARNA_GL.biru; ['a', 'b', 'c'].forEach((n, i) => gl.uniform3fv(u(n), rgb(W[i]))); const ur = u('r'), ut = u('t');
    return { gambar: s => { gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(ur, cv.width, cv.height); gl.uniform1f(ut, s); gl.drawArrays(gl.TRIANGLES, 0, 3); }, lepas: () => { const x = gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); } };
  }
  const simpan = {};
  function diam(l) {   // satu gambar diam untuk pratinjau, dibuat sekali saja
    if (simpan[l] != null) return simpan[l]; const cv = document.createElement('canvas'); cv.width = 480; cv.height = 270; let k = ''; try { const g = siap(cv, l); if (g) { g.gambar(24); k = cv.toDataURL('image/jpeg', .86); g.lepas(); } } catch (e) {} return simpan[l] = k;
  }
  function jalan(kotak, l) {
    const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 720; const g = siap(cv, l); if (!g) return false; kotak.append(cv);
    let akhir = 0, lambat = 0, id; const t0 = performance.now() - 24000 - Math.random() * 30000;
    const f = s => { if (!cv.isConnected && s - t0 > 60) { if (cv._pernah) { g.lepas(); return; } } if (cv.isConnected) cv._pernah = 1; id = requestAnimationFrame(f); const d = s - akhir; if (d < 30) return; if (akhir && d > 55 && ++lambat > 40 && cv.width > 480) { cv.width = Math.round(cv.width * .66); cv.height = Math.round(cv.height * .66); lambat = 0; } akhir = s; g.gambar((s - t0) / 1000); };
    id = requestAnimationFrame(f); return true;
  }
  return { diam, jalan };
})();
