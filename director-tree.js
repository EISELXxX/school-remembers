const eras = [
  ['I', 'Корни', 'Истоки и традиции', [
    ['naurazbaev', 11, 77], ['nurpeisova', 32, 84], ['tashmagambetov', 67, 84], ['baitasov', 89, 77],
  ]],
  ['II', 'Ствол', 'Рост и укрепление', [
    ['ovchinnikova', 19, 57], ['pavlenko', 48, 62], ['tkachenko', 83, 56],
  ]],
  ['III', 'Ветви', 'Новая эпоха', [['filinskaya', 24, 32]]],
  ['IV', 'Крона', 'Развитие школы', [['zavalnaya', 76, 31]]],
  ['V', 'Побеги', 'История продолжается', [['temirbaeva', 59, 12]]],
];

const boughs = [
  'M580 665Q560 560 463 484T260 301Q194 240 177 153',
  'M553 551Q526 399 568 290T695 83',
  'M561 579Q641 475 737 405T958 211',
  'M547 491Q483 356 396 270T339 113',
  'M578 460Q630 333 730 256T848 100',
  'M506 522Q381 485 287 416T116 291',
  'M621 502Q752 485 841 403T1075 321',
  'M567 382Q568 243 509 161T500 63',
];

const tendrils = [
  [180,153,-1],[260,301,-1],[338,114,-1],[394,269,1],
  [500,63,-1],[510,162,1],[695,83,1],[648,151,-1],[848,100,1],
  [729,255,1],[957,211,1],[871,294,1],[1074,322,1],
  [839,403,1],[116,291,-1],[228,366,-1],[294,418,-1],
];

function relief() {
  const shoots = tendrils.map(([x,y,dir],i) => {
    const tipX = x + dir*(72+i%3*15), tipY = y-52-i%4*10;
    return `<path d="M${x} ${y}q${dir*34} -43 ${tipX-x} ${tipY-y}m${(x-tipX)*.45} ${(y-tipY)*.45}q${dir*31} 10 ${dir*58} -12"/>`;
  }).join('');
  // Distribute small hammered-metal marks around the canopy, without animation.
  const foliage = Array.from({length: 230}, (_,i) => {
    const [x,y] = tendrils[i % tendrils.length];
    const angle = i * 2.39996;
    const r = 13 + i*19%79;
    const px = x + Math.cos(angle)*r, py = y-24 + Math.sin(angle)*r*.65;
    return `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${2+i%5}" ry="${1+i%3}" opacity="${.18+i%7*.083}" transform="rotate(${i*47%180} ${px.toFixed(1)} ${py.toFixed(1)})"/>`;
  }).join('');
  return `<svg class="heritage-relief" viewBox="0 0 1200 870" aria-hidden="true">
  <defs>
    <linearGradient id="heritage-metal" x1="0" y1=".8" x2="1" y2=".1" gradientUnits="objectBoundingBox">
      <stop stop-color="#69492a"/><stop offset=".32" stop-color="#af8250"/><stop offset=".51" stop-color="#e6c589"/><stop offset=".66" stop-color="#72502c"/><stop offset=".86" stop-color="#c5a56d"/><stop offset="1" stop-color="#624c32"/>
    </linearGradient>
    <radialGradient id="heritage-aura"><stop stop-color="#bb925a" stop-opacity=".22"/><stop offset="1" stop-color="#bb925a" stop-opacity="0"/></radialGradient>
    <linearGradient id="heritage-roots" x2="0" y2="1"><stop stop-color="#d3ae72"/><stop offset="1" stop-color="#725334" stop-opacity=".27"/></linearGradient>
  </defs>
  <ellipse cx="600" cy="325" rx="566" ry="330" fill="url(#heritage-aura)"/>
  <g fill="none" stroke="#c8a477" opacity=".18">
    <circle cx="600" cy="354" r="284"/><circle cx="600" cy="354" r="291" stroke-dasharray="1 9"/>
    <path d="M600 52V657M294 354H906"/>
  </g>
  <g fill="#d0ad72">${foliage}</g>
  <g fill="none" stroke="#be985e" stroke-width="2" opacity=".65">${shoots}</g>
  <g fill="none" stroke="url(#heritage-metal)" stroke-linecap="round">
    ${boughs.map((d,i)=>`<path d="${d}" stroke-width="${i<3?15:7}"/><path d="${d}" stroke="#f6dc9f" stroke-opacity=".42" stroke-width="1.2"/>`).join('')}
  </g>
  <path fill="url(#heritage-metal)" d="M420 782C498 745 534 714 541 651C547 597 539 551 513 499C490 452 458 409 426 384C477 413 533 468 557 516C566 465 559 419 553 369C548 322 565 270 592 233C577 280 573 326 582 371C589 406 596 440 593 479C619 433 654 414 698 394C654 425 628 465 615 507C598 560 592 606 602 661C611 715 639 752 740 794C666 775 625 763 586 735C558 756 499 774 420 782Z"/>
  <g fill="none" stroke="#412d1f" opacity=".75" stroke-linecap="round">
    <path d="M470 762Q573 719 564 621T539 512M525 750Q596 701 581 594T573 392M645 756Q592 715 591 653T602 524" stroke-width="2.8"/>
    <path d="M510 746Q573 711 572 665M611 733Q585 705 585 672M573 534Q570 490 559 466M597 567Q598 525 618 488" stroke-width="1.2"/>
  </g>
  <g fill="none" stroke="url(#heritage-roots)" stroke-linecap="round">
    <path stroke-width="9" d="M554 711Q504 755 406 753T236 788Q176 817 99 824M589 717Q657 765 741 755T947 808Q1010 832 1134 824"/>
    <path stroke-width="5" d="M511 749Q402 789 329 793T173 843M628 752Q687 810 783 813T956 850M582 735Q554 781 579 825L559 855"/>
    <path stroke-width="2" d="M407 755Q326 743 262 759T121 761M352 786Q286 817 261 852M740 755Q849 730 915 759T1094 769M807 815Q854 838 865 860M562 784Q497 803 466 848"/>
  </g>
  <g fill="none" stroke="#f4d49b" stroke-width="2.2" stroke-linecap="round">
    ${eras.flatMap(([, , , nodes]) => nodes).map(([,x,y],i) => {
      const endX = x*12, endY = y*8.7;
      const startY = y>70 ? 736 : y>50 ? 588 : 480;
      return `<path class="heritage-thread heritage-thread-${i+1}" d="M568 ${startY} Q${(endX+568)/2} ${endY+66} ${endX} ${endY}"/>`;
    }).join('')}
  </g>
  </svg>`;
}

export function directorTree(people, {escape, fullName, hasVideo, disputed}) {
  const byId = new Map(people.map(person => [person.id, person]));
  return `<section class="heritage-tree" aria-label="Древо наследия, пять эпох">
    ${relief()}
    <div class="heritage-guide" aria-hidden="true"><span>ЧИТАТЬ СНИЗУ ВВЕРХ ↑</span><span>V — I / ПЯТЬ ЭПОХ</span></div>
    ${eras.map(([roman,name,caption,nodes],era) => `<section class="heritage-era heritage-era-${era+1}" aria-labelledby="heritage-era-${era+1}">
      <h2 id="heritage-era-${era+1}"><span>${roman} / ${name}</span><small>${caption}</small></h2>
      <div class="heritage-nodes">${nodes.map(([id,x,y]) => {
        const p = byId.get(id);
        const rest = fullName(p).slice(p.surname.length).trim();
        return `<button class="heritage-node heritage-node-${people.indexOf(p)+1}" type="button" style="--x:${x}%;--y:${y}%"
          data-director-select="${escape(id)}" aria-pressed="${p===people[0]}" aria-controls="director-stage"
          aria-label="${escape(fullName(p))}, ${escape(p.years)}. Открыть биографию">
          <span class="heritage-medallion"><img src="assets/directors/${escape(id)}-480.webp" alt="" width="104" height="118">
            ${hasVideo(p)?'<span class="heritage-play" title="Есть видеореконструкция" aria-hidden="true">▶</span>':''}</span>
          <span class="heritage-name"><strong>${escape(p.surname)}</strong><span>${escape(rest)}</span></span>
          <small>${escape(p.years)}${disputed(p)?' *':''}</small>
        </button>`;
      }).join('')}</div>
    </section>`).join('')}
  </section>`;
}
