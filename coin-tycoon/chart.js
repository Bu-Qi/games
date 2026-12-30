(() => {
  'use strict';
  const green = '#24d9a1', red = '#ff587d', grid = '#23293a', muted = '#8992aa';
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const pad = n => String(n).padStart(2, '0');
  const stamp = (t, full = false) => {
    const d = new Date(Date.UTC(2026, 5, 1) + t * 3600000);
    const day = pad(d.getUTCMonth() + 1) + '/' + pad(d.getUTCDate());
    const time = pad(d.getUTCHours()) + ':00';
    return full ? day + ' ' + time : d.getUTCHours() ? time : day;
  };
  function tickStep(raw) {
    const base = 10 ** Math.floor(Math.log10(raw));
    return ([1, 2, 2.5, 5, 10].find(n => n * base >= raw) || 10) * base;
  }
  class TradingChart {
    constructor(canvas, onInspect) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.onInspect = onInspect;
      this.scale = 1;
      this.events = new AbortController();
      const on = (type, fn) => canvas.addEventListener(type, fn, {signal: this.events.signal, passive: true});
      canvas.style.touchAction = 'pan-y pinch-zoom';
      canvas.style.cursor = 'crosshair';
      const inspect = e => {
        const box = canvas.getBoundingClientRect();
        this.pointer = {x:e.clientX - box.left, y:e.clientY - box.top};
        this.redraw();
      };
      on('pointermove', inspect);
      on('pointerdown', inspect);
      on('pointerleave', () => this.clear());
      on('pointercancel', () => this.clear());
      on('pointerup', e => { if (e.pointerType !== 'mouse') this.clear(); });
      this.observer = new ResizeObserver(() => this.redraw());
      this.observer.observe(canvas);
    }
    destroy() {
      this.events.abort();
      this.observer.disconnect();
      cancelAnimationFrame(this.frame);
    }
    notify(bar) {
      const key = bar && [this.data.asset, bar.t, bar.o, bar.h, bar.l, bar.c, bar.v].join(',');
      if (this.inspected !== key) {
        this.inspected = key;
        this.onInspect?.(bar);
      }
    }
    clear() {
      this.pointer = null;
      if (this.inspected) this.notify(null);
      this.redraw();
    }
    update(data) {
      const old = this.data;
      this.data = data;
      if (old && (old.asset !== data.asset || old.interval !== data.interval)) this.reset();
      this.redraw();
    }
    zoom(factor) {
      if (factor > 0) this.scale = clamp(this.scale * factor, 0.35, 4);
      this.clear();
    }
    reset() {
      this.scale = 1;
      this.clear();
    }
    redraw() {
      if (this.frame) return;
      this.frame = requestAnimationFrame(() => { this.frame = null; this.draw(); });
    }
    draw() {
      const canvas = this.canvas, c = this.ctx;
      const {width:w, height:h} = canvas.getBoundingClientRect();
      if (!this.data || w < 120 || h < 95) return;
      const dpr = Math.min(4, window.devicePixelRatio || 1);
      const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
      c.setTransform(pw / w, 0, 0, ph / h, 0, 0);
      c.clearRect(0, 0, w, h);
      const {bars, mode, interval = 1, format = String, markers = [], ma} = this.data;
      if (!bars.length) return;
      const isLine = mode === 'line', last = bars[bars.length - 1];
      const small = w < 460, font = (weight = 500) => weight + ' ' + (small ? 11 : 12) + 'px Arial, sans-serif';
      c.font = font(600); c.textBaseline = 'middle'; c.textAlign = 'center';
      const count = clamp(Math.round((w - 56) / (small ? 8.4 : 9.6) / this.scale), 10, 190);
      const start = Math.max(0, bars.length - count), list = bars.slice(start), n = list.length;
      const upper = b => isLine ? b.c : b.h, lower = b => isLine ? b.c : b.l;
      let hi = 0, lo = 0, maxVol = 0;
      list.forEach((b,i) => {
        if (upper(b) >= upper(list[hi])) hi = i;
        if (lower(b) <= lower(list[lo])) lo = i;
        maxVol = Math.max(maxVol, b.v || 0);
      });
      const peak = upper(list[hi]), trough = lower(list[lo]);
      const span = peak - trough || Math.max(peak * 0.01, 1e-15);
      const high = peak + (peak === trough ? span / 2 : 0), low = high - span;
      const axis = Math.ceil(Math.max(...[last.c, high, low].map(p => c.measureText(format(p)).width))) + 15;
      const left = 4, right = w - axis - 2, floor = h - 22, volH = Math.max(13, Math.round(h * .17));
      const top = 17, bottom = floor - volH - 19, pitch = (right - left) / (n + 1.3);
      const X = i => left + pitch * (i + .5), Y = p => top + (high - p) / span * (bottom - top);
      const ink = b => b.c >= b.o ? green : red;
      const line = (x1,y1,x2,y2,color,width = 1) => {
        c.strokeStyle = color; c.lineWidth = width;
        c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
      };
      const tag = (x,y,width,txt,bg,fg) => {
        c.fillStyle = bg; c.beginPath(); c.roundRect(x,y-10,width,20,3); c.fill();
        c.fillStyle = fg; c.font = font(600); c.fillText(txt,x+width/2,y+.5,width-4);
      };
      const aligned = a => Math.round(a * dpr - .5) / dpr + .5 / dpr;
      const lastY = Y(last.c), color = ink(last);
      c.font = font(); c.fillStyle = muted;
      const tick = tickStep(span / Math.max(2, (bottom - top) / 34));
      for (let k = Math.ceil(low/tick); k <= Math.floor(high/tick); k++) {
        const v = tick * k, y = aligned(Y(v));
        line(0,y,right,y,grid);
        if (Math.abs(lastY - y) > 18) c.fillText(format(v),right+axis/2,y,axis-3);
      }
      const approx = n * (small ? 59 : 81) / (right - left);
      const step = [1,2,3,4,6,8,12,16,24,32,48,64,96].find(v => v >= approx) || 96;
      list.forEach((b,i) => {
        const x = aligned(X(i));
        if (Math.floor(b.t / interval) % step || x < 19 || x > right - 18) return;
        line(x,1,x,floor,grid);
        c.fillText(stamp(b.t),x,floor+13);
      });
      line(0,aligned(floor),right,aligned(floor),grid);
      c.save();
      c.beginPath(); c.rect(0,0,right,floor); c.clip();
      const body = Math.max(1, Math.round(pitch * .72));
      list.forEach((b,i) => {
        const x = X(i), y = Y(b.c), tint = ink(b);
        c.fillStyle = tint;
        if (maxVol > 0) {
          const vh = Math.max(1, volH * (b.v || 0) / maxVol);
          c.globalAlpha = .43; c.fillRect(x-body/2,floor-vh,body,vh); c.globalAlpha = 1;
        }
        if (isLine) return;
        line(aligned(x),Y(b.h),aligned(x),Y(b.l),tint,Math.min(1.5, Math.max(1,body*.16)));
        const yo = Y(b.o);
        c.fillRect(x-body/2,Math.min(yo,y),body,Math.max(1.25,Math.abs(yo-y)));
      });
      c.beginPath(); c.rect(0,0,right,bottom+8); c.clip();
      if (isLine) {
        const fill = c.createLinearGradient(0,top,0,bottom);
        fill.addColorStop(0,'#24d9a140'); fill.addColorStop(1,'#24d9a101');
        c.beginPath(); list.forEach((b,i) => c.lineTo(X(i),Y(b.c)));
        c.strokeStyle = green; c.lineJoin = 'round'; c.lineWidth = 2; c.stroke();
        c.lineTo(X(n-1),bottom); c.lineTo(X(0),bottom); c.closePath(); c.fillStyle = fill; c.fill();
        c.beginPath(); c.arc(X(n-1),lastY,3,0,Math.PI*2); c.fillStyle = green; c.fill();
      }
      if (ma) for (const [len, tint] of [[7,'#f8ba52'],[25,'#9e8aff']]) {
        c.beginPath(); c.strokeStyle = tint; c.lineWidth = 1.35; c.lineJoin = 'round';
        for (let i = Math.max(0, len - 1 - start); i < n; i++) {
          let sum = 0;
          for (let j = 0; j < len; j++) sum += bars[start+i-j].c;
          c.lineTo(X(i), Y(sum / len));
        }
        c.stroke();
      }
      c.setLineDash([4,4]); c.globalAlpha = .8;
      line(0,lastY,right,lastY,color);
      c.restore();
      tag(right,lastY,axis,format(last.c),color,'#08121b');
      c.font = font(); c.fillStyle = '#d5dbea';
      function extreme(i, p, dir) {
        const x = X(i), y = Y(p), sign = x < right / 2 ? 1 : -1;
        const text = format(p), width = c.measureText(text).width;
        line(x,y+dir*2,x+sign*5,y+dir*7,'#8793a8');
        line(x+sign*5,y+dir*7,x+sign*13,y+dir*7,'#8793a8');
        c.fillText(text,x+sign*(17+width/2),y+dir*8);
      }
      if (peak !== trough && h >= 135) { extreme(hi,peak,-1); extreme(lo,trough,1); }
      const used = new Set();
      for (const m of markers) {
        if (m.t < list[0].t || m.t >= last.t + interval) continue;
        const i = list.findLastIndex(b => b.t <= m.t);
        if (i < 0 || used.has(i + m.side)) continue;
        used.add(i + m.side);
        const buy = m.side === 'buy', x = clamp(X(i),9,right-9);
        const y = buy ? Y(lower(list[i])) + 11 : Y(upper(list[i])) - 11;
        c.fillStyle = buy ? green : red;
        c.beginPath(); c.arc(x,y,7.5,0,Math.PI*2); c.fill();
        c.fillStyle = '#08121b'; c.font = 'bold 10px Arial'; c.fillText(buy ? 'B' : 'S',x,y+.5);
      }
      const pointer = this.pointer;
      if (!pointer || pointer.x > right || pointer.y > floor) {
        if (this.inspected) this.notify(null);
        return;
      }
      const i = clamp(Math.floor((pointer.x - left) / pitch),0,n-1);
      const b = list[i], x = X(i), y = clamp(pointer.y,0,floor), cy = Y(b.c);
      c.setLineDash([3,3]); line(x,0,x,floor,'#acb6ce');
      if (y < floor - volH) {
        line(0,y,right,y,'#acb6ce');
        const p = Math.max(0, high - (y-top) * span / (bottom-top));
        tag(right,clamp(y,10,floor-10),axis,format(p),'#495370','#ffffff');
      }
      c.setLineDash([]); c.beginPath(); c.arc(x,cy,4,0,Math.PI*2);
      c.fillStyle = ink(b); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.25; c.stroke();
      tag(clamp(x-43,0,w-86),floor+11,86,stamp(b.t,true),'#495370','#ffffff');
      this.notify(b);
    }
  }
  globalThis.TradingChart = TradingChart;
})();
