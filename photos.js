import {escapeText as esc} from './html.js';
import {displayCopies} from './photo-display-data.js';
import {pressIntakePhotos} from './press-intake-photos.js';
import {eventIntakePhotos} from './event-intake-photos.js';
import {teacherIntakePhotos} from './teacher-intake-photos.js';
import {historyIntakePhotos} from './history-intake-photos.js';
import {batch28Photos} from './batch28-photos.js';
import {batch27Photos} from './batch27-photos.js';
import {batchPhotos} from './batch26-photos.js';
export const photos = {
  "history01": {
    "src": "assets/history/01-20261102_093404.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": 0,
    "label": "Семейные пары — ученики одной школы"
  },
  "history02": {
    "src": "assets/history/02-20261102_095103.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Сегіз қырлы, бір сырлы · 17 марта 2012",
    "crop": [
      100,
      100,
      3850,
      2700
    ]
  },
  "history03": {
    "src": "assets/history/03-20261102_095053.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "5 «Б» класс · 2011",
    "crop": [
      140,
      140,
      3790,
      2650
    ]
  },
  "history04": {
    "src": "assets/history/04-20261102_094708.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Халықтың ұлы · газетная публикация, 2017"
  },
  "history05": {
    "src": "assets/history/05-20261102_094901.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": 0,
    "label": "Имена учеников восьмого класса · осень 1965"
  },
  "history06": {
    "src": "assets/history/06-20261102_095033.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Занятие в компьютерном кабинете",
    "crop": [
      100,
      100,
      3800,
      2700
    ]
  },
  "history07": {
    "src": "assets/history/07-20261102_095041.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Бывшие выпускники — нынешние учителя",
    "crop": [
      120,
      130,
      3800,
      2520
    ]
  },
  "history08": {
    "src": "assets/history/08-20261102_094659.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": 0,
    "label": "Газетная страница · 11 ноября 2005"
  },
  "history09": {
    "src": "assets/history/09-20261102_095043.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Встреча в школе",
    "crop": [
      150,
      100,
      3760,
      2800
    ]
  },
  "history10": {
    "src": "assets/history/10-20261102_094547.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Шаймарданов Жасулан Кудайбергенович",
    "crop": [
      190,
      500,
      1240,
      1640
    ]
  },
  "history11": {
    "src": "assets/history/11-20261102_095016.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Лингафонный кабинет в действии",
    "crop": [
      150,
      150,
      3750,
      2500
    ]
  },
  "history12": {
    "src": "assets/history/12-20261102_094947.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": 0,
    "label": "Урок казахского языка и вручение награды",
    "crop": [
      80,
      80,
      2780,
      2060
    ]
  },
  "history13": {
    "src": "assets/history/13-20261102_095026.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Завтра начинается сегодня",
    "crop": [
      120,
      200,
      3800,
      2630
    ]
  },
  "history14": {
    "src": "assets/history/14-20261102_094939.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "На школьной сцене",
    "crop": [
      150,
      100,
      3750,
      2670
    ]
  },
  "history15": {
    "src": "assets/history/15-20261102_094854.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Групповой снимок у деревянного здания",
    "crop": [
      200,
      220,
      3650,
      2520
    ]
  },
  "history16": {
    "src": "assets/history/16-20261102_094731.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Сатабаев Канат Турсынович",
    "crop": [
      310,
      560,
      1310,
      1700
    ]
  },
  "history17": {
    "src": "assets/history/17-20261102_094652.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": 0,
    "label": "Реакция чести · Мухамеджан Байкен"
  },
  "history18": {
    "src": "assets/history/18-20261102_095002.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Первый учитель",
    "crop": [
      200,
      100,
      3650,
      2520
    ]
  },
  "history19": {
    "src": "assets/history/19-20261102_094839.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Школьный класс у деревянного здания",
    "crop": [
      100,
      260,
      3800,
      2520
    ]
  },
  "history20": {
    "src": "assets/history/20-20261102_094742.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Не останавливаться в пути · 15 июня 2000"
  },
  "history21": {
    "src": "assets/history/21-20261102_094755.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Выпуск 1963 года",
    "crop": [
      360,
      650,
      3200,
      1900
    ]
  },
  "history22": {
    "src": "assets/history/22-20261102_094608.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": -90,
    "label": "Капасов Нурлан Алязатович",
    "crop": [
      2580,
      710,
      1130,
      1470
    ]
  },
  "history23": {
    "src": "assets/history/23-20261102_094541.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": 0,
    "label": "Путь абсолютной истины"
  },
  "history24": {
    "src": "assets/history/24-20261102_094631.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": 0,
    "label": "Семьи выпускников · страница альбома"
  },
  "history25": {
    "src": "assets/history/25-20261102_094603.jpg",
    "width": 3060,
    "height": 4080,
    "rotate": 0,
    "label": "Юбилейный концерт и первые выпускники",
    "crop": [
      90,
      200,
      2870,
      2150
    ]
  },
  "album01": {
    "src": "assets/album/01.jpg",
    "width": 2048,
    "height": 1536,
    "rotate": 0,
    "label": "Амосова Нина Семёновна",
    "crop": [
      25,
      130,
      860,
      1230
    ]
  },
  "album02": {
    "src": "assets/album/02.jpg",
    "width": 2048,
    "height": 1536,
    "rotate": 0,
    "label": "Ахметова Валентина Саттаровна",
    "crop": [
      155,
      245,
      570,
      790
    ]
  },
  "album03": {
    "src": "assets/album/03.jpg",
    "width": 2048,
    "height": 1536,
    "rotate": -90,
    "label": "Портрет из школьного альбома",
    "crop": [
      120,
      160,
      1210,
      1630
    ]
  },
  "album04": {
    "src": "assets/album/04.jpg",
    "width": 1536,
    "height": 2048,
    "rotate": 0,
    "label": "Портрет из школьного альбома",
    "crop": [
      70,
      80,
      1360,
      1880
    ]
  },
  "album05": {
    "src": "assets/album/05.jpg",
    "width": 1536,
    "height": 2048,
    "rotate": -90,
    "label": "Дедель Екатерина Николаевна",
    "crop": [
      85,
      160,
      820,
      1160
    ]
  },
  "album06": {
    "src": "assets/album/06.jpg",
    "width": 2048,
    "height": 1536,
    "rotate": 0,
    "label": "Кищенко Татьяна Григорьевна",
    "crop": [
      35,
      120,
      1010,
      1300
    ]
  },
  "album07": {
    "src": "assets/album/07.jpg",
    "width": 1536,
    "height": 2048,
    "rotate": -90,
    "label": "Щеголькова Зинаида Михайловна",
    "crop": [
      100,
      220,
      780,
      1110
    ]
  },
  "album08": {
    "src": "assets/album/08.jpg",
    "width": 2048,
    "height": 1536,
    "rotate": 0,
    "label": "Аниесова Кульшум Аниесовна — подпись альбома",
    "crop": [
      30,
      250,
      1700,
      1100
    ]
  },
  "album09": {
    "src": "assets/album/09.jpg",
    "width": 2048,
    "height": 1536,
    "rotate": 0,
    "label": "Юлинская Надежда Николаевна",
    "crop": [
      5,
      430,
      600,
      1000
    ]
  },
  "album10": {
    "src": "assets/album/10.jpg",
    "width": 2048,
    "height": 1536,
    "rotate": 0,
    "label": "Школьный альбом · 1977–1978",
    "crop": [
      760,
      150,
      1100,
      690
    ]
  },
  "album11": {
    "src": "assets/album/11.jpg",
    "width": 2048,
    "height": 1536,
    "rotate": 0,
    "label": "Куркумбаева Зура Шаграевна",
    "crop": [
      180,
      250,
      710,
      1080
    ]
  },
  "museum": {
    "src": "assets/museum-source.jpg",
    "width": 1152,
    "height": 1536,
    "rotate": 0,
    "label": "Школьный музейный стенд",
    "crop": [
      235,
      0,
      440,
      175
    ]
  }
};
Object.assign(photos,batchPhotos,batch27Photos,batch28Photos,historyIntakePhotos,teacherIntakePhotos,eventIntakePhotos,pressIntakePhotos);
export function imageTransform(p){return p.rotate===-90?`matrix(0 -1 1 0 0 ${p.width})`:p.rotate===90?`matrix(0 1 -1 0 ${p.height} 0)`:p.rotate===180?`matrix(-1 0 0 -1 ${p.width} ${p.height})`:'';}
export function imageBox(p,crop=false){return crop&&p.crop?p.crop.join(' '):`0 0 ${Math.abs(p.rotate)===90?p.height:p.width} ${Math.abs(p.rotate)===90?p.width:p.height}`;}
let imageSerial=0;
export function displayPhoto(key){
 const copy=Object.hasOwn(displayCopies,key) && displayCopies[key];
 if(!copy)return null;
 const [src,width,height]=copy;
 return {src,width,height,rotate:0};
}
function photoSvg(p,{crop=false,lazy=true,css='archive-image',label,decorative=false}={}){
 const clip='archive-clip-'+(++imageSerial);
 const viewBox=imageBox(p,crop);
 const [x,y,w,h]=viewBox.split(' ');
 const accessibility=decorative?'aria-hidden="true"':`role="img" aria-label="${esc(label)}"`;
 return `<svg class="${css}" viewBox="${viewBox}" ${accessibility} xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${clip})"><image ${lazy?'data-href':'href'}="${esc(p.src)}" width="${p.width}" height="${p.height}" transform="${imageTransform(p)}"/></g></svg>`;
}
export function displayImage(key,options){
 const copy=displayPhoto(key);
 return copy?photoSvg(copy,options):'';
}
export function archiveImage(id,{crop=false,lazy=true,css='archive-image',original=false}={}){
 const p=Object.hasOwn(photos,id) && photos[id];
 if(!p)return '';
 const copy=!original&&displayPhoto(crop&&p.crop?id+'-crop':id);
 return photoSvg(copy||p,{crop:!copy&&crop,lazy,css,label:p.label});
}
export function loadArchiveImages(root=document){const images=[...root.querySelectorAll('image[data-href]')];const reveal=e=>{e.setAttribute('href',e.dataset.href);delete e.dataset.href;};if(typeof IntersectionObserver !== 'function'){images.forEach(reveal);return;}const observer=new IntersectionObserver(entries=>{for(const x of entries)if(x.isIntersecting){reveal(x.target);observer.unobserve(x.target);}}, {rootMargin:'500px'});images.forEach(e=>observer.observe(e));return observer;}
