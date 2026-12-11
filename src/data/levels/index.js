import lv1 from './lv1mercury.js';
import lv2 from './lv2venus.js';
import lv3 from './lv3earth.js';
import lv4 from './lv4mars.js';
import lv5 from './lv5jupiter.js';
import lv6 from './lv6saturn.js';
import lv7 from './lv7uranus.js';
import lv8 from './lv8neptune.js';
// Level format: walls/hazards [x,y,w,h]; movers [x,y,w,h,ampX,ampY,speed,phase];
// zones [type,x,y,w,h,forceX,forceY]; wells [x,y,radius,strength]
export const LEVELS = { 1: lv1, 2: lv2, 3: lv3, 4: lv4, 5: lv5, 6: lv6, 7: lv7, 8: lv8 };
