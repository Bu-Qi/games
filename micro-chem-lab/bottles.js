/* Inline reagent illustrations. A unique prefix lets identical bottles share a tray. */
(() => {
  let serial = 0;
  const escape = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  window.bottle = function bottle({color, formula, name, kind}) {
    const id = 'vial' + ++serial;
    const cap = /^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(color) ? color : '#20bcaa';
    const url = key => 'url(#' + id + key + ')';
    const stops = values => values.map(([x,c,a=1]) => '<stop offset="'+x+'%" stop-color="'+c+'" stop-opacity="'+a+'"/>').join('');
    const gradient = (key, values, vertical=false) =>
      '<linearGradient id="'+id+key+'" '+(vertical ? 'x2="0" y2="1"' : '')+'>'+stops(values)+'</linearGradient>';
    const oil = kind === 'oil';
    const nail = (x,y,a) => `<g transform="translate(${x} ${y}) rotate(${a})">
      <path d="M-3 0V48L0 58L3 48V0Z" fill="${url('steel')}" stroke="#203444" stroke-width=".7"/>
      <rect x="-7" y="-2" width="14" height="4" fill="${url('steel')}" rx="1"/>
      <ellipse rx="7" ry="1.6" cy="-2" fill="#d1e2e7" stroke="#788990" stroke-width=".8"/>
    </g>`;
    let fill;
    if (kind === 'metal') {
      fill = nail(31,68,-17) + nail(68,70,24) + nail(32,72,9) + nail(56,66,-10);
    } else if (kind === 'solid') {
      fill = `<path d="M15 68Q24 67 36 62T64 65L81 70V115Q81 127 71 127Q48 130 25 127Q15 126 15 115Z" fill="${url('powder')}"/>
        <path d="M15 68Q35 63 38 61T62 64L81 70Q45 74 15 68Z" fill="#fff"/>
        ${Array.from({length:80}, (_,i) =>
          '<circle cx="'+(17+(i*37)%62)+'" cy="'+(i<25 ? 68+(i*5)%13 : 106+(i*13)%19)+'" r="'+(0.5+(i%3)*0.3)+'" fill="'+(i%3 ? '#fff' : '#607980')+'" opacity=".53"/>'
        ).join('')}`;
    } else {
      fill = `<path d="M15 63Q48 58 81 63V115Q81 127 71 127Q48 130 25 127Q15 126 15 115Z" fill="${url('liquid')}"/>
        <ellipse cx="48" cy="63" rx="33" ry="3.1" fill="${oil?'#ffdf88':'#c1f1ff'}" opacity=".72"/>
        <path d="M15 62C21 67 76 67 81 62" fill="none" stroke="#fff" stroke-width="1.35" opacity=".88"/>
        <path d="M16 65Q49 70 80 65" fill="none" stroke="${oil?'#be741f':'#0b3c59'}" opacity=".6"/>
        <path d="M17 121Q40 127 79 121L76 125Q44 131 20 125Z" fill="${oil?'#fff697':'#c1f6ff'}" opacity=".8"/>`;
    }
    // Very long structural formulas stay in the adjacent interface, not on the vial.
    const tag = String(formula || name || '');
    const text = tag.length <= 7 ? tag : String(name || tag).slice(0,4);
    const width = Math.max(1,Math.min(50,Array.from(text).reduce((n,ch)=>n+(/[\u4e00-\u9fff]/.test(ch)?18:/[₀-₉]/.test(ch)?7:11),0)));
    const measure = Array.from(text).reduce((n,ch) => n + (/[\u4e00-\u9fff]/.test(ch)?1:/[₀-₉il]/.test(ch) ? .38 : .76),0);
    const size = Math.min(18, 53/Math.max(measure,1));
    return `<svg viewBox="0 0 96 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs>
        ${gradient('body',[[0,'#e0f8ff',.84],[3,'#305269',.88],[7,'#c1edff',.68],[12,'#72b3ce',.33],[19,'#f1feff',.65],[27,'#719ab1',.32],[48,'#618995',.24],[72,'#062338',.55],[80,'#244254',.74],[89,'#b3c9d0',.64],[96,'#244454',.81],[100,'#efffff',.98]])}
        ${gradient('sheen',[[0,'#fbffff',.87],[20,'#acd6ed',.82],[35,'#6795b2',.08],[90,'#173748',.4],[100,'#fff',.85]],true)}
        ${gradient('liquid',name==='硫酸铜'?[[0,'#42a6fb'],[40,'#1487f4'],[80,'#085a9c'],[100,'#63c3ff']]:oil ? [[0,'#d89635'],[14,'#fff6ac'],[36,'#f4ce67'],[78,'#d18324'],[100,'#ffe281']] : [[0,'#a5e8ff',.76],[15,'#d2f6ff',.8],[40,'#9ad2e6',.63],[72,'#4f8ca7',.6],[94,'#b6dfed',.72],[100,'#7ec9eb',.74]])}
        ${gradient('powder',[[0,'#b1c5d3'],[17,'#f7fcff'],[48,'#edf8fd'],[82,'#b9cbd7'],[100,'#a4bdd0']])}
        ${gradient('steel',[[0,'#3c5b6d'],[27,'#effbff'],[50,'#b9c5c8'],[67,'#536572'],[100,'#263744']])}
        ${gradient('shading',[[0,'#002031',.66],[10,'#061624',.1],[24,'#fff',.42],[42,'#fff',.12],[58,'#fff',0],[83,'#020e1c',.48],[94,'#000819',.28],[100,'#d1f0ff',.2]])}
        ${gradient('label',[[0,'#a7b9c5'],[9,'#e4eff4'],[26,'#fff'],[58,'#f3f8fd'],[95,'#c0d0d7'],[100,'#93a6b1']])}
        <pattern id="${id}rib" width="3.6" height="20" patternUnits="userSpaceOnUse" y="8">
          <path d="M.6 0v20" stroke="#00111d" stroke-opacity=".42" stroke-width="1.4"/><path d="M2 0v20" stroke="#fff" stroke-opacity=".28"/>
        </pattern>
        <path id="${id}jar" d="M28 24H68V33C68 37 79 39 83 45Q86 49 86 56V120Q86 131 77 133Q48 137 19 133Q10 131 10 120V56Q10 48 13 45C17 39 28 37 28 33Z"/>
        <path id="${id}lid" d="M20 7Q20 3 25 3Q48 1 71 3Q76 3 76 7V23Q76 27 73 27Q48 30 23 27Q20 27 20 23Z"/>
      </defs>
      <ellipse cx="48" cy="133" rx="45" ry="6.8" fill="#000c16" opacity=".48"/>
      <use href="#${id}jar" fill="${url('body')}" stroke="#c3e9f9" stroke-width="1.5"/>
      <path d="M13 49C19 40 30 39 31 36H65Q68 40 80 46Q82 48 82 54Q54 48 13 54Z" fill="${url('sheen')}" opacity=".8"/>
      ${fill}
      <path d="M12 119Q15 131 25 131Q48 135 72 131Q82 130 84 120Q84 134 70 134Q47 137 23 134Q12 133 12 119Z" fill="#c1eafa" opacity=".74"/>
      <path d="M22 131Q40 134 72 131M29 32Q48 34 67 32" fill="none" stroke="#f5feff" stroke-width="2"/>
      <path d="M15 56V118Q15 123 21 127M15 51Q16 45 28 40" fill="none" stroke="#ecffff" opacity=".9" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M21 52Q23 46 31 44L28 52V114L24 120L21 111Z" fill="#fff" opacity=".5"/>
      <path d="M36 47L41 43H49L42 48Z" fill="#fff" opacity=".8"/>
      <path d="M76 45Q82 47 82 56V118" stroke="#ffecc9" opacity=".76" stroke-width="2.5" fill="none"/>
      <path d="M75 56V120" stroke="#f5fbff" stroke-width="1.7" opacity=".54"/>
      <path d="M18 72Q48 74 78 72V109Q48 112 18 109Z" fill="#0c2536" opacity=".44"/>
      <path d="M18 71Q48 73 78 71V107Q48 110 18 107Z" fill="${url('label')}"/>
      <path d="M18 100Q48 103 78 100V106Q48 109 18 106Z" fill="${cap}"/>
      <path d="M18 100Q48 103 78 100V106Q48 109 18 106Z" fill="${url('shading')}"/>
      <text x="48" y="93.5" fill="#122331" font-family="Arial, sans-serif" font-weight="700" text-anchor="middle" font-size="${size}" textLength="${width}" lengthAdjust="spacingAndGlyphs">${escape(text)}</text>
      <path d="M28 28H68V32Q48 35 28 32Z" fill="#102f42" opacity=".79"/>
      <use href="#${id}lid" fill="${cap}"/>
      <use href="#${id}lid" fill="${url('shading')}"/>
      <path d="M21 7H75V23H21Z" fill="${url('rib')}"/>
      <path d="M21 24Q48 27 75 24" stroke="#041b25" opacity=".46" fill="none" stroke-width="2"/>
      <path d="M22 6Q48 2 74 6" stroke="#fff" opacity=".65" fill="none" stroke-width="1.75"/>
      <path d="M23 26Q48 29 72 26" stroke="${cap}" opacity=".9" fill="none" stroke-width="1.5"/>
    </svg>`;
  };
})();
