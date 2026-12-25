(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uf="172",Am=0,jh=1,Rm=2,Hp=1,Vp=2,Ns=3,hs=0,si=1,bi=2,ur=0,So=1,Na=2,$h=3,Kh=4,Cm=5,Sr=100,Pm=101,Lm=102,Im=103,Dm=104,Nm=200,Um=201,Fm=202,km=203,Nu=204,Uu=205,zm=206,Om=207,Bm=208,Hm=209,Vm=210,Gm=211,Wm=212,Xm=213,qm=214,Fu=0,ku=1,zu=2,Po=3,Ou=4,Bu=5,Hu=6,Vu=7,Gp=0,Ym=1,jm=2,fr=0,$m=1,Km=2,Zm=3,Jm=4,Qm=5,eg=6,tg=7,Gu="attached",ng="detached",Wp=300,Lo=301,Io=302,Wu=303,Xu=304,fl=306,ds=1e3,cr=1001,ol=1002,ri=1003,Xp=1004,Ea=1005,di=1006,Zc=1007,Fs=1008,ps=1009,qp=1010,Yp=1011,Ua=1012,Ff=1013,Cr=1014,Ki=1015,Ho=1016,kf=1017,zf=1018,Do=1020,jp=35902,$p=1021,Kp=1022,ki=1023,Zp=1024,Jp=1025,Eo=1026,No=1027,hl=1028,Of=1029,Qp=1030,Bf=1031,Hf=1033,Jc=33776,Qc=33777,el=33778,tl=33779,qu=35840,Yu=35841,ju=35842,$u=35843,Ku=36196,Zu=37492,Ju=37496,Qu=37808,ef=37809,tf=37810,nf=37811,sf=37812,rf=37813,of=37814,af=37815,cf=37816,lf=37817,uf=37818,ff=37819,hf=37820,df=37821,nl=36492,pf=36494,mf=36495,e0=36283,gf=36284,xf=36285,vf=36286,Fa=2300,ka=2301,Hl=2302,Zh=2400,Jh=2401,Qh=2402,ig=2500,sg=0,t0=1,yf=2,rg=3200,og=3201,n0=0,ag=1,ar="",En="srgb",oi="srgb-linear",al="linear",dn="srgb",jr=7680,ed=519,cg=512,lg=513,ug=514,i0=515,fg=516,hg=517,dg=518,pg=519,_f=35044,mg=35048,td="300 es",ks=2e3,cl=2001;class Vo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nd=1234567;const Ra=Math.PI/180,Uo=180/Math.PI;function zi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[s&255]+Yn[s>>8&255]+Yn[s>>16&255]+Yn[s>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function Ft(s,e,t){return Math.max(e,Math.min(t,s))}function Vf(s,e){return(s%e+e)%e}function gg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function xg(s,e,t){return s!==e?(t-s)/(e-s):0}function Ca(s,e,t){return(1-t)*s+t*e}function vg(s,e,t,n){return Ca(s,e,1-Math.exp(-t*n))}function yg(s,e=1){return e-Math.abs(Vf(s,e*2)-e)}function _g(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Mg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function bg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function wg(s,e){return s+Math.random()*(e-s)}function Sg(s){return s*(.5-Math.random())}function Eg(s){s!==void 0&&(nd=s);let e=nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tg(s){return s*Ra}function Ag(s){return s*Uo}function Rg(s){return(s&s-1)===0&&s!==0}function Cg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lg(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*x,c*m,a*l);break;case"YXY":s.set(c*m,a*u,c*x,a*l);break;case"ZYZ":s.set(c*x,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $i(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Kn={DEG2RAD:Ra,RAD2DEG:Uo,generateUUID:zi,clamp:Ft,euclideanModulo:Vf,mapLinear:gg,inverseLerp:xg,lerp:Ca,damp:vg,pingpong:yg,smoothstep:_g,smootherstep:Mg,randInt:bg,randFloat:wg,randFloatSpread:Sg,seededRandom:Eg,degToRad:Tg,radToDeg:Ag,isPowerOfTwo:Rg,ceilPowerOfTwo:Cg,floorPowerOfTwo:Pg,setQuaternionFromProperEuler:Lg,normalize:cn,denormalize:$i};class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(e,t,n,i,r,o,a,c,l){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],m=n[5],x=n[8],_=i[0],g=i[3],d=i[6],w=i[1],y=i[4],v=i[7],R=i[2],b=i[5],E=i[8];return r[0]=o*_+a*w+c*R,r[3]=o*g+a*y+c*b,r[6]=o*d+a*v+c*E,r[1]=l*_+u*w+f*R,r[4]=l*g+u*y+f*b,r[7]=l*d+u*v+f*E,r[2]=h*_+m*w+x*R,r[5]=h*g+m*y+x*b,r[8]=h*d+m*v+x*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,m=l*r-o*c,x=t*f+n*h+i*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=f*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=h*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=m*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vl.makeScale(e,t)),this}rotate(e){return this.premultiply(Vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vl=new It;function s0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function za(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ig(){const s=za("canvas");return s.style.display="block",s}const id={};function yo(s){s in id||(id[s]=!0,console.warn(s))}function Dg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ng(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ug(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const sd=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){const s={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dn&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dn&&(i.r=To(i.r),i.g=To(i.g),i.b=To(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ar?al:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[oi]:{primaries:e,whitePoint:n,transfer:al,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:dn,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),s}const jt=Fg();function zs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function To(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let $r;class kg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$r===void 0&&($r=za("canvas")),$r.width=e.width,$r.height=e.height;const n=$r.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$r}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=za("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zs(t[n]/255)*255):t[n]=zs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zg=0;class r0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Gl(i[o].image)):r.push(Gl(i[o]))}else r=Gl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Gl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kg.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Og=0;class Sn extends Vo{constructor(e=Sn.DEFAULT_IMAGE,t=Sn.DEFAULT_MAPPING,n=cr,i=cr,r=di,o=Fs,a=ki,c=ps,l=Sn.DEFAULT_ANISOTROPY,u=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=zi(),this.name="",this.source=new r0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Wp;Sn.DEFAULT_ANISOTROPY=1;class Wt{constructor(e=0,t=0,n=0,i=1){Wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],m=c[5],x=c[9],_=c[2],g=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,v=(m+1)/2,R=(d+1)/2,b=(u+h)/4,E=(f+_)/4,P=(x+g)/4;return y>v&&y>R?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=E/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=P/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=P/r),this.set(n,i,r,t),this}let w=Math.sqrt((g-x)*(g-x)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(g-x)/w,this.y=(f-_)/w,this.z=(h-u)/w,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bg extends Vo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new r0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dr extends Bg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class o0 extends Sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ri,this.minFilter=ri,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hg extends Sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ri,this.minFilter=ri,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ms{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],m=r[o+1],x=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=_;return}if(f!==_||c!==h||l!==m||u!==x){let g=1-a;const d=c*h+l*m+u*x+f*_,w=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const R=Math.sqrt(y),b=Math.atan2(R,d*w);g=Math.sin(g*b)/R,a=Math.sin(a*b)/R}const v=a*w;if(c=c*g+h*v,l=l*g+m*v,u=u*g+x*v,f=f*g+_*v,g===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=R,l*=R,u*=R,f*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],h=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+u*f+c*m-l*h,e[t+1]=c*x+u*h+l*f-a*m,e[t+2]=l*x+u*m+a*h-c*f,e[t+3]=u*x-a*f-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),h=c(n/2),m=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"YXZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"ZXY":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"ZYX":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"YZX":this._x=h*u*f+l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f-h*m*x;break;case"XZY":this._x=h*u*f-l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f+h*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wl=new O,od=new ms;class Dn{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mc.copy(n.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),gc.subVectors(this.max,oa),Kr.subVectors(e.a,oa),Zr.subVectors(e.b,oa),Jr.subVectors(e.c,oa),js.subVectors(Zr,Kr),$s.subVectors(Jr,Zr),mr.subVectors(Kr,Jr);let t=[0,-js.z,js.y,0,-$s.z,$s.y,0,-mr.z,mr.y,js.z,0,-js.x,$s.z,0,-$s.x,mr.z,0,-mr.x,-js.y,js.x,0,-$s.y,$s.x,0,-mr.y,mr.x,0];return!Xl(t,Kr,Zr,Jr,gc)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,Kr,Zr,Jr,gc))?!1:(xc.crossVectors(js,$s),t=[xc.x,xc.y,xc.z],Xl(t,Kr,Zr,Jr,gc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Rs=[new O,new O,new O,new O,new O,new O,new O,new O],Wi=new O,mc=new Dn,Kr=new O,Zr=new O,Jr=new O,js=new O,$s=new O,mr=new O,oa=new O,gc=new O,xc=new O,gr=new O;function Xl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){gr.fromArray(s,r);const a=i.x*Math.abs(gr.x)+i.y*Math.abs(gr.y)+i.z*Math.abs(gr.z),c=e.dot(gr),l=t.dot(gr),u=n.dot(gr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Vg=new Dn,aa=new O,ql=new O;class Ji{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Vg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);const t=aa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(aa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(ql)),this.expandByPoint(aa.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cs=new O,Yl=new O,vc=new O,Ks=new O,jl=new O,yc=new O,$l=new O;class Pr{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cs.copy(this.origin).addScaledVector(this.direction,t),Cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yl.copy(e).add(t).multiplyScalar(.5),vc.copy(t).sub(e).normalize(),Ks.copy(this.origin).sub(Yl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(vc),a=Ks.dot(this.direction),c=-Ks.dot(vc),l=Ks.lengthSq(),u=Math.abs(1-o*o);let f,h,m,x;if(u>0)if(f=o*c-a,h=o*a-c,x=r*u,f>=0)if(h>=-x)if(h<=x){const _=1/u;f*=_,h*=_,m=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Yl).addScaledVector(vc,h),m}intersectSphere(e,t){Cs.subVectors(e.center,this.origin);const n=Cs.dot(this.direction),i=Cs.dot(Cs)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Cs)!==null}intersectTriangle(e,t,n,i,r){jl.subVectors(t,e),yc.subVectors(n,e),$l.crossVectors(jl,yc);let o=this.direction.dot($l),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ks.subVectors(this.origin,e);const c=a*this.direction.dot(yc.crossVectors(Ks,yc));if(c<0)return null;const l=a*this.direction.dot(jl.cross(Ks));if(l<0||c+l>o)return null;const u=-a*Ks.dot($l);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,n,i,r,o,a,c,l,u,f,h,m,x,_,g){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,h,m,x,_,g)}set(e,t,n,i,r,o,a,c,l,u,f,h,m,x,_,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=x,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Qr.setFromMatrixColumn(e,0).length(),r=1/Qr.setFromMatrixColumn(e,1).length(),o=1/Qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,m=o*f,x=a*u,_=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+x*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,m=c*f,x=l*u,_=l*f;t[0]=h+_*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-x,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,m=c*f,x=l*u,_=l*f;t[0]=h-_*a,t[4]=-o*f,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,m=o*f,x=a*u,_=a*f;t[0]=c*u,t[4]=x*l-m,t[8]=h*l+_,t[1]=c*f,t[5]=_*l+h,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,m=o*l,x=a*c,_=a*l;t[0]=c*u,t[4]=_-h*f,t[8]=x*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*f+x,t[10]=h-_*f}else if(e.order==="XZY"){const h=o*c,m=o*l,x=a*c,_=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+_,t[5]=o*u,t[9]=m*f-x,t[2]=x*f-m,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gg,e,Wg)}lookAt(e,t,n){const i=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Zs.crossVectors(n,yi),Zs.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Zs.crossVectors(n,yi)),Zs.normalize(),_c.crossVectors(yi,Zs),i[0]=Zs.x,i[4]=_c.x,i[8]=yi.x,i[1]=Zs.y,i[5]=_c.y,i[9]=yi.y,i[2]=Zs.z,i[6]=_c.z,i[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],m=n[13],x=n[2],_=n[6],g=n[10],d=n[14],w=n[3],y=n[7],v=n[11],R=n[15],b=i[0],E=i[4],P=i[8],A=i[12],T=i[1],z=i[5],N=i[9],k=i[13],H=i[2],q=i[6],X=i[10],$=i[14],Y=i[3],re=i[7],he=i[11],de=i[15];return r[0]=o*b+a*T+c*H+l*Y,r[4]=o*E+a*z+c*q+l*re,r[8]=o*P+a*N+c*X+l*he,r[12]=o*A+a*k+c*$+l*de,r[1]=u*b+f*T+h*H+m*Y,r[5]=u*E+f*z+h*q+m*re,r[9]=u*P+f*N+h*X+m*he,r[13]=u*A+f*k+h*$+m*de,r[2]=x*b+_*T+g*H+d*Y,r[6]=x*E+_*z+g*q+d*re,r[10]=x*P+_*N+g*X+d*he,r[14]=x*A+_*k+g*$+d*de,r[3]=w*b+y*T+v*H+R*Y,r[7]=w*E+y*z+v*q+R*re,r[11]=w*P+y*N+v*X+R*he,r[15]=w*A+y*k+v*$+R*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],m=e[14],x=e[3],_=e[7],g=e[11],d=e[15];return x*(+r*c*f-i*l*f-r*a*h+n*l*h+i*a*m-n*c*m)+_*(+t*c*m-t*l*h+r*o*h-i*o*m+i*l*u-r*c*u)+g*(+t*l*f-t*a*m-r*o*f+n*o*m+r*a*u-n*l*u)+d*(-i*a*u-t*c*f+t*a*h+i*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],m=e[11],x=e[12],_=e[13],g=e[14],d=e[15],w=f*g*l-_*h*l+_*c*m-a*g*m-f*c*d+a*h*d,y=x*h*l-u*g*l-x*c*m+o*g*m+u*c*d-o*h*d,v=u*_*l-x*f*l+x*a*m-o*_*m-u*a*d+o*f*d,R=x*f*c-u*_*c-x*a*h+o*_*h+u*a*g-o*f*g,b=t*w+n*y+i*v+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=w*E,e[1]=(_*h*r-f*g*r-_*i*m+n*g*m+f*i*d-n*h*d)*E,e[2]=(a*g*r-_*c*r+_*i*l-n*g*l-a*i*d+n*c*d)*E,e[3]=(f*c*r-a*h*r-f*i*l+n*h*l+a*i*m-n*c*m)*E,e[4]=y*E,e[5]=(u*g*r-x*h*r+x*i*m-t*g*m-u*i*d+t*h*d)*E,e[6]=(x*c*r-o*g*r-x*i*l+t*g*l+o*i*d-t*c*d)*E,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*m+t*c*m)*E,e[8]=v*E,e[9]=(x*f*r-u*_*r-x*n*m+t*_*m+u*n*d-t*f*d)*E,e[10]=(o*_*r-x*a*r+x*n*l-t*_*l-o*n*d+t*a*d)*E,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*m-t*a*m)*E,e[12]=R*E,e[13]=(u*_*i-x*f*i+x*n*h-t*_*h-u*n*g+t*f*g)*E,e[14]=(x*a*i-o*_*i-x*n*c+t*_*c+o*n*g-t*a*g)*E,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*h+t*a*h)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,m=r*u,x=r*f,_=o*u,g=o*f,d=a*f,w=c*l,y=c*u,v=c*f,R=n.x,b=n.y,E=n.z;return i[0]=(1-(_+d))*R,i[1]=(m+v)*R,i[2]=(x-y)*R,i[3]=0,i[4]=(m-v)*b,i[5]=(1-(h+d))*b,i[6]=(g+w)*b,i[7]=0,i[8]=(x+y)*E,i[9]=(g-w)*E,i[10]=(1-(h+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Qr.set(i[0],i[1],i[2]).length();const o=Qr.set(i[4],i[5],i[6]).length(),a=Qr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Xi.copy(this);const l=1/r,u=1/o,f=1/a;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=f,Xi.elements[9]*=f,Xi.elements[10]*=f,t.setFromRotationMatrix(Xi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ks){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let m,x;if(a===ks)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===cl)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ks){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),h=(t+e)*l,m=(n+i)*u;let x,_;if(a===ks)x=(o+r)*f,_=-2*f;else if(a===cl)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Qr=new O,Xi=new yt,Gg=new O(0,0,0),Wg=new O(1,1,1),Zs=new O,_c=new O,yi=new O,ad=new yt,cd=new ms;class Zi{constructor(e=0,t=0,n=0,i=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class Gf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xg=0;const ld=new O,eo=new ms,Ps=new yt,Mc=new O,ca=new O,qg=new O,Yg=new ms,ud=new O(1,0,0),fd=new O(0,1,0),hd=new O(0,0,1),dd={type:"added"},jg={type:"removed"},to={type:"childadded",child:null},Kl={type:"childremoved",child:null};class un extends Vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new O,t=new Zi,n=new ms,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new It}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(fd,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(fd,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mc.copy(e):Mc.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ps.lookAt(ca,Mc,this.up):Ps.lookAt(Mc,ca,this.up),this.quaternion.setFromRotationMatrix(Ps),i&&(Ps.extractRotation(i.matrixWorld),eo.setFromRotationMatrix(Ps),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dd),to.child=e,this.dispatchEvent(to),to.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jg),Kl.child=e,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dd),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,qg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,Yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}un.DEFAULT_UP=new O(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qi=new O,Ls=new O,Zl=new O,Is=new O,no=new O,io=new O,pd=new O,Jl=new O,Ql=new O,eu=new O,tu=new Wt,nu=new Wt,iu=new Wt;class wi{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),qi.subVectors(e,t),i.cross(qi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){qi.subVectors(i,t),Ls.subVectors(n,t),Zl.subVectors(e,t);const o=qi.dot(qi),a=qi.dot(Ls),c=qi.dot(Zl),l=Ls.dot(Ls),u=Ls.dot(Zl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(l*c-a*u)*h,x=(o*u-a*c)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Is.x),c.addScaledVector(o,Is.y),c.addScaledVector(a,Is.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return tu.setScalar(0),nu.setScalar(0),iu.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,n),iu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(tu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(e,t,n,i){return qi.subVectors(n,t),Ls.subVectors(e,t),qi.cross(Ls).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),qi.cross(Ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return wi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;no.subVectors(i,n),io.subVectors(r,n),Jl.subVectors(e,n);const c=no.dot(Jl),l=io.dot(Jl);if(c<=0&&l<=0)return t.copy(n);Ql.subVectors(e,i);const u=no.dot(Ql),f=io.dot(Ql);if(u>=0&&f<=u)return t.copy(i);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(no,o);eu.subVectors(e,r);const m=no.dot(eu),x=io.dot(eu);if(x>=0&&m<=x)return t.copy(r);const _=m*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(io,a);const g=u*x-m*f;if(g<=0&&f-u>=0&&m-x>=0)return pd.subVectors(r,i),a=(f-u)/(f-u+(m-x)),t.copy(i).addScaledVector(pd,a);const d=1/(g+_+h);return o=_*d,a=h*d,t.copy(n).addScaledVector(no,o).addScaledVector(io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const a0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Js={h:0,s:0,l:0},bc={h:0,s:0,l:0};function su(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class gt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,jt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=jt.workingColorSpace){if(e=Vf(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=su(o,r,e+1/3),this.g=su(o,r,e),this.b=su(o,r,e-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){const n=a0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}copyLinearToSRGB(e){return this.r=To(e.r),this.g=To(e.g),this.b=To(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return jt.fromWorkingColorSpace(jn.copy(this),e),Math.round(Ft(jn.r*255,0,255))*65536+Math.round(Ft(jn.g*255,0,255))*256+Math.round(Ft(jn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.fromWorkingColorSpace(jn.copy(this),t);const n=jn.r,i=jn.g,r=jn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=jt.workingColorSpace){return jt.fromWorkingColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=En){jt.fromWorkingColorSpace(jn.copy(this),e);const t=jn.r,n=jn.g,i=jn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Js),this.setHSL(Js.h+e,Js.s+t,Js.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Js),e.getHSL(bc);const n=Ca(Js.h,bc.h,t),i=Ca(Js.s,bc.s,t),r=Ca(Js.l,bc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jn=new gt;gt.NAMES=a0;let $g=0;class Oi extends Vo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=So,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Uu,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==So&&(n.blending=this.blending),this.side!==hs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nu&&(n.blendSrc=this.blendSrc),this.blendDst!==Uu&&(n.blendDst=this.blendDst),this.blendEquation!==Sr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ed&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tn extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const In=new O,wc=new Qe;class pn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_f,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_f&&(e.usage=this.usage),e}}class c0 extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class l0 extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xt extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Kg=0;const Ii=new yt,ru=new un,so=new O,_i=new Dn,la=new Dn,Hn=new O;class tn extends Vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(s0(e)?l0:c0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new It().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,n){return Ii.makeTranslation(e,t,n),this.applyMatrix4(Ii),this}scale(e,t,n){return Ii.makeScale(e,t,n),this.applyMatrix4(Ii),this}lookAt(e){return ru.lookAt(e),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(_i.min,la.min),_i.expandByPoint(Hn),Hn.addVectors(_i.max,la.max),_i.expandByPoint(Hn)):(_i.expandByPoint(la.min),_i.expandByPoint(la.max))}_i.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Hn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Hn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Hn.fromBufferAttribute(a,l),c&&(so.fromBufferAttribute(e,l),Hn.add(so)),i=Math.max(i,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new O,c[P]=new O;const l=new O,u=new O,f=new O,h=new Qe,m=new Qe,x=new Qe,_=new O,g=new O;function d(P,A,T){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),h.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,T),u.sub(l),f.sub(l),m.sub(h),x.sub(h);const z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(z),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(z),a[P].add(_),a[A].add(_),a[T].add(_),c[P].add(g),c[A].add(g),c[T].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,A=w.length;P<A;++P){const T=w[P],z=T.start,N=T.count;for(let k=z,H=z+N;k<H;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const y=new O,v=new O,R=new O,b=new O;function E(P){R.fromBufferAttribute(i,P),b.copy(R);const A=a[P];y.copy(A),y.sub(R.multiplyScalar(R.dot(A))).normalize(),v.crossVectors(b,A);const z=v.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,z)}for(let P=0,A=w.length;P<A;++P){const T=w[P],z=T.start,N=T.count;for(let k=z,H=z+N;k<H;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const i=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,f=new O;if(e)for(let h=0,m=e.count;h<m;h+=3){const x=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let m=0,x=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*u;for(let d=0;d<u;d++)h[x++]=l[m++]}return new pn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],m=e(h,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const md=new yt,xr=new Pr,Sc=new Ji,gd=new O,Ec=new O,Tc=new O,Ac=new O,ou=new O,Rc=new O,xd=new O,Cc=new O;class ut extends un{constructor(e=new tn,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Rc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(ou.fromBufferAttribute(f,e),o?Rc.addScaledVector(ou,u):Rc.addScaledVector(ou.sub(t),u))}t.add(Rc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(r),xr.copy(e.ray).recast(e.near),!(Sc.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Sc,gd)===null||xr.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(r).invert(),xr.copy(e.ray).applyMatrix4(md),!(n.boundingBox!==null&&xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=h.length;x<_;x++){const g=h[x],d=o[g.materialIndex],w=Math.max(g.start,m.start),y=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let v=w,R=y;v<R;v+=3){const b=a.getX(v),E=a.getX(v+1),P=a.getX(v+2);i=Pc(this,d,e,n,l,u,f,b,E,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let g=x,d=_;g<d;g+=3){const w=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);i=Pc(this,o,e,n,l,u,f,w,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=h.length;x<_;x++){const g=h[x],d=o[g.materialIndex],w=Math.max(g.start,m.start),y=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let v=w,R=y;v<R;v+=3){const b=v,E=v+1,P=v+2;i=Pc(this,d,e,n,l,u,f,b,E,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=x,d=_;g<d;g+=3){const w=g,y=g+1,v=g+2;i=Pc(this,o,e,n,l,u,f,w,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Zg(s,e,t,n,i,r,o,a){let c;if(e.side===si?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===hs,a),c===null)return null;Cc.copy(a),Cc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Cc);return l<t.near||l>t.far?null:{distance:l,point:Cc.clone(),object:s}}function Pc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Ec),s.getVertexPosition(c,Tc),s.getVertexPosition(l,Ac);const u=Zg(s,e,t,n,Ec,Tc,Ac,xd);if(u){const f=new O;wi.getBarycoord(xd,Ec,Tc,Ac,f),i&&(u.uv=wi.getInterpolatedAttribute(i,a,c,l,f,new Qe)),r&&(u.uv1=wi.getInterpolatedAttribute(r,a,c,l,f,new Qe)),o&&(u.normal=wi.getInterpolatedAttribute(o,a,c,l,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new O,materialIndex:0};wi.getNormal(Ec,Tc,Ac,h.normal),u.face=h,u.barycoord=f}return u}class Bs extends tn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function x(_,g,d,w,y,v,R,b,E,P,A){const T=v/E,z=R/P,N=v/2,k=R/2,H=b/2,q=E+1,X=P+1;let $=0,Y=0;const re=new O;for(let he=0;he<X;he++){const de=he*z-k;for(let ke=0;ke<q;ke++){const He=ke*T-N;re[_]=He*w,re[g]=de*y,re[d]=H,l.push(re.x,re.y,re.z),re[_]=0,re[g]=0,re[d]=b>0?1:-1,u.push(re.x,re.y,re.z),f.push(ke/E),f.push(1-he/P),$+=1}}for(let he=0;he<P;he++)for(let de=0;de<E;de++){const ke=h+de+q*he,He=h+de+q*(he+1),ce=h+(de+1)+q*(he+1),Me=h+(de+1)+q*he;c.push(ke,He,Me),c.push(He,ce,Me),Y+=6}a.addGroup(m,Y,A),m+=Y,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ni(s){const e={};for(let t=0;t<s.length;t++){const n=Fo(s[t]);for(const i in n)e[i]=n[i]}return e}function Jg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function u0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:jt.workingColorSpace}const Qg={clone:Fo,merge:ni};var e1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e1,this.fragmentShader=t1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fo(e.uniforms),this.uniformsGroups=Jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class f0 extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ks}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qs=new O,vd=new Qe,yd=new Qe;class Vn extends f0{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z)}getViewSize(e,t){return this.getViewBounds(e,vd,yd),t.subVectors(yd,vd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ro=-90,oo=1;class n1 extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Vn(ro,oo,e,t);i.layers=this.layers,this.add(i);const r=new Vn(ro,oo,e,t);r.layers=this.layers,this.add(r);const o=new Vn(ro,oo,e,t);o.layers=this.layers,this.add(o);const a=new Vn(ro,oo,e,t);a.layers=this.layers,this.add(a);const c=new Vn(ro,oo,e,t);c.layers=this.layers,this.add(c);const l=new Vn(ro,oo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ks)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class h0 extends Sn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Lo,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class i1 extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new h0(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:di}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Bs(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Fo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:si,blending:ur});r.uniforms.tEquirect.value=t;const o=new ut(i,r),a=t.minFilter;return t.minFilter===Fs&&(t.minFilter=di),new n1(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class hr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(e),this.near=t,this.far=n}clone(){return new hr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class d0 extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_f,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ei=new O;class Lr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Lr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class p0 extends Oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ao;const ua=new O,co=new O,lo=new O,uo=new Qe,fa=new Qe,m0=new yt,Lc=new O,ha=new O,Ic=new O,_d=new Qe,au=new Qe,Md=new Qe;class s1 extends un{constructor(e=new p0){if(super(),this.isSprite=!0,this.type="Sprite",ao===void 0){ao=new tn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wf(t,5);ao.setIndex([0,1,2,0,2,3]),ao.setAttribute("position",new Lr(n,3,0,!1)),ao.setAttribute("uv",new Lr(n,2,3,!1))}this.geometry=ao,this.material=e,this.center=new Qe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),co.setFromMatrixScale(this.matrixWorld),m0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&co.multiplyScalar(-lo.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Dc(Lc.set(-.5,-.5,0),lo,o,co,i,r),Dc(ha.set(.5,-.5,0),lo,o,co,i,r),Dc(Ic.set(.5,.5,0),lo,o,co,i,r),_d.set(0,0),au.set(1,0),Md.set(1,1);let a=e.ray.intersectTriangle(Lc,ha,Ic,!1,ua);if(a===null&&(Dc(ha.set(-.5,.5,0),lo,o,co,i,r),au.set(0,1),a=e.ray.intersectTriangle(Lc,Ic,ha,!1,ua),a===null))return;const c=e.ray.origin.distanceTo(ua);c<e.near||c>e.far||t.push({distance:c,point:ua.clone(),uv:wi.getInterpolation(ua,Lc,ha,Ic,_d,au,Md,new Qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Dc(s,e,t,n,i,r){uo.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(fa.x=r*uo.x-i*uo.y,fa.y=i*uo.x+r*uo.y):fa.copy(uo),s.copy(e),s.x+=fa.x,s.y+=fa.y,s.applyMatrix4(m0)}const bd=new O,wd=new Wt,Sd=new Wt,r1=new O,Ed=new yt,Nc=new O,cu=new Ji,Td=new yt,lu=new Pr;class Wa extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gu,this.bindMatrix=new yt,this.bindMatrixInverse=new yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nc),this.boundingBox.expandByPoint(Nc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nc),this.boundingSphere.expandByPoint(Nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cu.copy(this.boundingSphere),cu.applyMatrix4(i),e.ray.intersectsSphere(cu)!==!1&&(Td.copy(i).invert(),lu.copy(e.ray).applyMatrix4(Td),!(this.boundingBox!==null&&lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Wt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ng?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;wd.fromBufferAttribute(i.attributes.skinIndex,e),Sd.fromBufferAttribute(i.attributes.skinWeight,e),bd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Sd.getComponent(r);if(o!==0){const a=wd.getComponent(r);Ed.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(r1.copy(bd).applyMatrix4(Ed),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class g0 extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Xf extends Sn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=ri,u=ri,f,h){super(null,o,a,c,l,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ad=new yt,o1=new yt;class qf{constructor(e=[],t=[]){this.uuid=zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new yt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new yt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:o1;Ad.multiplyMatrices(a,t[r]),Ad.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new qf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Xf(t,e,e,ki,Ki);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new g0),this.bones.push(o),this.boneInverses.push(new yt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Mf extends pn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fo=new yt,Rd=new yt,Uc=[],Cd=new Dn,a1=new yt,da=new ut,pa=new Ji;class Hi extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,a1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fo),Cd.copy(e.boundingBox).applyMatrix4(fo),this.boundingBox.union(Cd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fo),pa.copy(e.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fo),Rd.multiplyMatrices(n,fo),da.matrixWorld=Rd,da.raycast(e,Uc);for(let o=0,a=Uc.length;o<a;o++){const c=Uc[o];c.instanceId=r,c.object=this,t.push(c)}Uc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xf(new Float32Array(i*this.count),i,this.count,hl,Ki));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const uu=new O,c1=new O,l1=new It;class sr{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=uu.subVectors(n,t).cross(c1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(uu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||l1.getNormalMatrix(e),i=this.coplanarPoint(uu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vr=new Ji,Fc=new O;class dl{constructor(e=new sr,t=new sr,n=new sr,i=new sr,r=new sr,o=new sr){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ks){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],h=i[7],m=i[8],x=i[9],_=i[10],g=i[11],d=i[12],w=i[13],y=i[14],v=i[15];if(n[0].setComponents(c-r,h-l,g-m,v-d).normalize(),n[1].setComponents(c+r,h+l,g+m,v+d).normalize(),n[2].setComponents(c+o,h+u,g+x,v+w).normalize(),n[3].setComponents(c-o,h-u,g-x,v-w).normalize(),n[4].setComponents(c-a,h-f,g-_,v-y).normalize(),t===ks)n[5].setComponents(c+a,h+f,g+_,v+y).normalize();else if(t===cl)n[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){return vr.center.set(0,0,0),vr.radius=.7071067811865476,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Fc.x=i.normal.x>0?e.max.x:e.min.x,Fc.y=i.normal.y>0?e.max.y:e.min.y,Fc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pl extends Oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ll=new O,ul=new O,Pd=new yt,ma=new Pr,kc=new Ji,fu=new O,Ld=new O;class Yf extends un{constructor(e=new tn,t=new pl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ll.fromBufferAttribute(t,i-1),ul.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ll.distanceTo(ul);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(i),kc.radius+=r,e.ray.intersectsSphere(kc)===!1)return;Pd.copy(i).invert(),ma.copy(e.ray).applyMatrix4(Pd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=m,g=x-1;_<g;_+=l){const d=u.getX(_),w=u.getX(_+1),y=zc(this,e,ma,c,d,w);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(x-1),g=u.getX(m),d=zc(this,e,ma,c,_,g);d&&t.push(d)}}else{const m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let _=m,g=x-1;_<g;_+=l){const d=zc(this,e,ma,c,_,_+1);d&&t.push(d)}if(this.isLineLoop){const _=zc(this,e,ma,c,x-1,m);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zc(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(ll.fromBufferAttribute(o,i),ul.fromBufferAttribute(o,r),t.distanceSqToSegment(ll,ul,fu,Ld)>n)return;fu.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(fu);if(!(c<e.near||c>e.far))return{distance:c,point:Ld.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Id=new O,Dd=new O;class jf extends Yf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Id.fromBufferAttribute(t,i),Dd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Id.distanceTo(Dd);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class u1 extends Yf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class x0 extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Nd=new yt,bf=new Pr,Oc=new Ji,Bc=new O;class $f extends un{constructor(e=new tn,t=new x0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(i),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;Nd.copy(i).invert(),bf.copy(e.ray).applyMatrix4(Nd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=h,_=m;x<_;x++){const g=l.getX(x);Bc.fromBufferAttribute(f,g),Ud(Bc,g,c,i,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=h,_=m;x<_;x++)Bc.fromBufferAttribute(f,x),Ud(Bc,x,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ud(s,e,t,n,i,r,o){const a=bf.distanceSqToPoint(s);if(a<t){const c=new O;bf.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class tt extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}class wf extends Sn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class v0 extends Sn{constructor(e,t,n,i,r,o,a,c,l,u=Eo){if(u!==Eo&&u!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Eo&&(n=Cr),n===void 0&&u===No&&(n=Do),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ri,this.minFilter=c!==void 0?c:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class gs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,m=(o-u)/h;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Qe:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new O,i=[],r=[],o=[],a=new O,c=new yt;for(let m=0;m<=e;m++){const x=m/e;i[m]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(Ft(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(Ft(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],m*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Kf extends gs{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Qe){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,m=l-this.aY;c=h*u-m*f+this.aX,l=h*f+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class f1 extends Kf{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zf(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,m*=u,i(o,a,h,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Hc=new O,hu=new Zf,du=new Zf,pu=new Zf;class h1 extends gs{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Hc.subVectors(i[0],i[1]).add(i[0]),l=Hc);const f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Hc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Hc),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(u),m);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),hu.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,_,g),du.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,_,g),pu.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,_,g)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),du.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),pu.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(hu.calc(c),du.calc(c),pu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fd(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function d1(s,e){const t=1-s;return t*t*e}function p1(s,e){return 2*(1-s)*s*e}function m1(s,e){return s*s*e}function Pa(s,e,t,n){return d1(s,e)+p1(s,t)+m1(s,n)}function g1(s,e){const t=1-s;return t*t*t*e}function x1(s,e){const t=1-s;return 3*t*t*s*e}function v1(s,e){return 3*(1-s)*s*s*e}function y1(s,e){return s*s*s*e}function La(s,e,t,n,i){return g1(s,e)+x1(s,t)+v1(s,n)+y1(s,i)}class y0 extends gs{constructor(e=new Qe,t=new Qe,n=new Qe,i=new Qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Qe){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(La(e,i.x,r.x,o.x,a.x),La(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _1 extends gs{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(La(e,i.x,r.x,o.x,a.x),La(e,i.y,r.y,o.y,a.y),La(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _0 extends gs{constructor(e=new Qe,t=new Qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Qe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class M1 extends gs{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class M0 extends gs{constructor(e=new Qe,t=new Qe,n=new Qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Qe){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Pa(e,i.x,r.x,o.x),Pa(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class b1 extends gs{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Pa(e,i.x,r.x,o.x),Pa(e,i.y,r.y,o.y),Pa(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class b0 extends gs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Qe){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Fd(a,c.x,l.x,u.x,f.x),Fd(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Qe().fromArray(i))}return this}}var Sf=Object.freeze({__proto__:null,ArcCurve:f1,CatmullRomCurve3:h1,CubicBezierCurve:y0,CubicBezierCurve3:_1,EllipseCurve:Kf,LineCurve:_0,LineCurve3:M1,QuadraticBezierCurve:M0,QuadraticBezierCurve3:b1,SplineCurve:b0});class w1 extends gs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sf[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Sf[i.type]().fromJSON(i))}return this}}class kd extends w1{constructor(e){super(),this.type="Path",this.currentPoint=new Qe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new _0(this.currentPoint.clone(),new Qe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new M0(this.currentPoint.clone(),new Qe(e,t),new Qe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new y0(this.currentPoint.clone(),new Qe(e,t),new Qe(n,i),new Qe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new b0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Kf(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Jf extends tn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new O,u=new Qe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Bi extends tn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],m=[];let x=0;const _=[],g=n/2;let d=0;w(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(m,2));function w(){const v=new O,R=new O;let b=0;const E=(t-e)/n;for(let P=0;P<=r;P++){const A=[],T=P/r,z=T*(t-e)+e;for(let N=0;N<=i;N++){const k=N/i,H=k*c+a,q=Math.sin(H),X=Math.cos(H);R.x=z*q,R.y=-T*n+g,R.z=z*X,f.push(R.x,R.y,R.z),v.set(q,E,X).normalize(),h.push(v.x,v.y,v.z),m.push(k,1-T),A.push(x++)}_.push(A)}for(let P=0;P<i;P++)for(let A=0;A<r;A++){const T=_[A][P],z=_[A+1][P],N=_[A+1][P+1],k=_[A][P+1];(e>0||A!==0)&&(u.push(T,z,k),b+=3),(t>0||A!==r-1)&&(u.push(z,N,k),b+=3)}l.addGroup(d,b,0),d+=b}function y(v){const R=x,b=new Qe,E=new O;let P=0;const A=v===!0?e:t,T=v===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,g*T,0),h.push(0,T,0),m.push(.5,.5),x++;const z=x;for(let N=0;N<=i;N++){const H=N/i*c+a,q=Math.cos(H),X=Math.sin(H);E.x=A*X,E.y=g*T,E.z=A*q,f.push(E.x,E.y,E.z),h.push(0,T,0),b.x=q*.5+.5,b.y=X*.5*T+.5,m.push(b.x,b.y),x++}for(let N=0;N<i;N++){const k=R+N,H=z+N;v===!0?u.push(H,H+1,k):u.push(H+1,H,k),P+=3}l.addGroup(d,P,v===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ml extends Bi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ml(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gl extends tn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const y=new O,v=new O,R=new O;for(let b=0;b<t.length;b+=3)m(t[b+0],y),m(t[b+1],v),m(t[b+2],R),c(y,v,R,w)}function c(w,y,v,R){const b=R+1,E=[];for(let P=0;P<=b;P++){E[P]=[];const A=w.clone().lerp(v,P/b),T=y.clone().lerp(v,P/b),z=b-P;for(let N=0;N<=z;N++)N===0&&P===b?E[P][N]=A:E[P][N]=A.clone().lerp(T,N/z)}for(let P=0;P<b;P++)for(let A=0;A<2*(b-P)-1;A++){const T=Math.floor(A/2);A%2===0?(h(E[P][T+1]),h(E[P+1][T]),h(E[P][T])):(h(E[P][T+1]),h(E[P+1][T+1]),h(E[P+1][T]))}}function l(w){const y=new O;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(w),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){const w=new O;for(let y=0;y<r.length;y+=3){w.x=r[y+0],w.y=r[y+1],w.z=r[y+2];const v=g(w)/2/Math.PI+.5,R=d(w)/Math.PI+.5;o.push(v,1-R)}x(),f()}function f(){for(let w=0;w<o.length;w+=6){const y=o[w+0],v=o[w+2],R=o[w+4],b=Math.max(y,v,R),E=Math.min(y,v,R);b>.9&&E<.1&&(y<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),R<.2&&(o[w+4]+=1))}}function h(w){r.push(w.x,w.y,w.z)}function m(w,y){const v=w*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function x(){const w=new O,y=new O,v=new O,R=new O,b=new Qe,E=new Qe,P=new Qe;for(let A=0,T=0;A<r.length;A+=9,T+=6){w.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),b.set(o[T+0],o[T+1]),E.set(o[T+2],o[T+3]),P.set(o[T+4],o[T+5]),R.copy(w).add(y).add(v).divideScalar(3);const z=g(R);_(b,T+0,w,z),_(E,T+2,y,z),_(P,T+4,v,z)}}function _(w,y,v,R){R<0&&w.x===1&&(o[y]=w.x-1),v.x===0&&v.z===0&&(o[y]=R/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gl(e.vertices,e.indices,e.radius,e.details)}}class xl extends kd{constructor(e){super(e),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new kd().fromJSON(i))}return this}}const S1={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=w0(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,m;if(n&&(r=C1(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let x=t;x<i;x+=t)f=s[x],h=s[x+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);m=Math.max(l-a,u-c),m=m!==0?32767/m:0}return Oa(r,o,t,a,c,m,0),o}};function w0(s,e,t,n,i){let r,o;if(i===B1(s,e,t,n)>0)for(r=e;r<t;r+=n)o=zd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=zd(r,s[r],s[r+1],o);return o&&vl(o,o.next)&&(Ha(o),o=o.next),o}function Ir(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(vl(t,t.next)||wn(t.prev,t,t.next)===0)){if(Ha(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&N1(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?T1(s,n,i,r):E1(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ha(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=A1(Ir(s),e,t),Oa(s,e,t,n,i,r,2)):o===2&&R1(s,e,t,n,i,r):Oa(Ir(s),e,t,n,i,r,1);break}}}function E1(s){const e=s.prev,t=s,n=s.next;if(wn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=m&&_o(i,a,r,c,o,l,x.x,x.y)&&wn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function T1(s,e,t,n){const i=s.prev,r=s,o=s.next;if(wn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,h=o.y,m=a<c?a<l?a:l:c<l?c:l,x=u<f?u<h?u:h:f<h?f:h,_=a>c?a>l?a:l:c>l?c:l,g=u>f?u>h?u:h:f>h?f:h,d=Ef(m,x,e,t,n),w=Ef(_,g,e,t,n);let y=s.prevZ,v=s.nextZ;for(;y&&y.z>=d&&v&&v.z<=w;){if(y.x>=m&&y.x<=_&&y.y>=x&&y.y<=g&&y!==i&&y!==o&&_o(a,u,c,f,l,h,y.x,y.y)&&wn(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=m&&v.x<=_&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&_o(a,u,c,f,l,h,v.x,v.y)&&wn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=d;){if(y.x>=m&&y.x<=_&&y.y>=x&&y.y<=g&&y!==i&&y!==o&&_o(a,u,c,f,l,h,y.x,y.y)&&wn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=w;){if(v.x>=m&&v.x<=_&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&_o(a,u,c,f,l,h,v.x,v.y)&&wn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function A1(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!vl(i,r)&&S0(i,n,n.next,r)&&Ba(i,r)&&Ba(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ha(n),Ha(n.next),n=s=r),n=n.next}while(n!==s);return Ir(n)}function R1(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k1(o,a)){let c=E0(o,a);o=Ir(o,o.next),c=Ir(c,c.next),Oa(o,e,t,n,i,r,0),Oa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function C1(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=w0(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(F1(l));for(i.sort(P1),r=0;r<i.length;r++)t=L1(i[r],t);return t}function P1(s,e){return s.x-e.x}function L1(s,e){const t=I1(s,e);if(!t)return e;const n=E0(t,s);return Ir(n,n.next),Ir(t,t.next)}function I1(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&_o(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Ba(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&D1(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function D1(s,e){return wn(s.prev,s,e.prev)<0&&wn(e.next,s,s.next)<0}function N1(s,e,t,n){let i=s;do i.z===0&&(i.z=Ef(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,U1(i)}function U1(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Ef(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function F1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function _o(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function k1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!z1(s,e)&&(Ba(s,e)&&Ba(e,s)&&O1(s,e)&&(wn(s.prev,s,e.prev)||wn(s,e.prev,e))||vl(s,e)&&wn(s.prev,s,s.next)>0&&wn(e.prev,e,e.next)>0)}function wn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function vl(s,e){return s.x===e.x&&s.y===e.y}function S0(s,e,t,n){const i=Gc(wn(s,e,t)),r=Gc(wn(s,e,n)),o=Gc(wn(t,n,s)),a=Gc(wn(t,n,e));return!!(i!==r&&o!==a||i===0&&Vc(s,t,e)||r===0&&Vc(s,n,e)||o===0&&Vc(t,s,n)||a===0&&Vc(t,e,n))}function Vc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Gc(s){return s>0?1:s<0?-1:0}function z1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&S0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ba(s,e){return wn(s.prev,s,s.next)<0?wn(s,e,s.next)>=0&&wn(s,s.prev,e)>=0:wn(s,e,s.prev)<0||wn(s,s.next,e)<0}function O1(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function E0(s,e){const t=new Tf(s.i,s.x,s.y),n=new Tf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zd(s,e,t,n){const i=new Tf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ha(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Tf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function B1(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Ia{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Ia.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Od(e),Bd(n,e);let o=e.length;t.forEach(Od);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Bd(n,t[c]);const a=S1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Od(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Bd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Xa extends tn{constructor(e=new xl([new Qe(.5,.5),new Qe(-.5,.5),new Qe(-.5,-.5),new Qe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Xt(i,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:H1;let y,v=!1,R,b,E,P;d&&(y=d.getSpacedPoints(u),v=!0,h=!1,R=d.computeFrenetFrames(u,!1),b=new O,E=new O,P=new O),h||(g=0,m=0,x=0,_=0);const A=a.extractPoints(l);let T=A.shape;const z=A.holes;if(!Ia.isClockWise(T)){T=T.reverse();for(let me=0,S=z.length;me<S;me++){const V=z[me];Ia.isClockWise(V)&&(z[me]=V.reverse())}}const k=Ia.triangulateShape(T,z),H=T;for(let me=0,S=z.length;me<S;me++){const V=z[me];T=T.concat(V)}function q(me,S,V){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(S,V)}const X=T.length,$=k.length;function Y(me,S,V){let xe,ae,ze;const Se=me.x-S.x,$e=me.y-S.y,oe=V.x-me.x,U=V.y-me.y,I=Se*Se+$e*$e,Z=Se*U-$e*oe;if(Math.abs(Z)>Number.EPSILON){const pe=Math.sqrt(I),Re=Math.sqrt(oe*oe+U*U),we=S.x-$e/pe,qe=S.y+Se/pe,Oe=V.x-U/Re,_e=V.y+oe/Re,We=((Oe-we)*U-(_e-qe)*oe)/(Se*U-$e*oe);xe=we+Se*We-me.x,ae=qe+$e*We-me.y;const K=xe*xe+ae*ae;if(K<=2)return new Qe(xe,ae);ze=Math.sqrt(K/2)}else{let pe=!1;Se>Number.EPSILON?oe>Number.EPSILON&&(pe=!0):Se<-Number.EPSILON?oe<-Number.EPSILON&&(pe=!0):Math.sign($e)===Math.sign(U)&&(pe=!0),pe?(xe=-$e,ae=Se,ze=Math.sqrt(I)):(xe=Se,ae=$e,ze=Math.sqrt(I/2))}return new Qe(xe/ze,ae/ze)}const re=[];for(let me=0,S=H.length,V=S-1,xe=me+1;me<S;me++,V++,xe++)V===S&&(V=0),xe===S&&(xe=0),re[me]=Y(H[me],H[V],H[xe]);const he=[];let de,ke=re.concat();for(let me=0,S=z.length;me<S;me++){const V=z[me];de=[];for(let xe=0,ae=V.length,ze=ae-1,Se=xe+1;xe<ae;xe++,ze++,Se++)ze===ae&&(ze=0),Se===ae&&(Se=0),de[xe]=Y(V[xe],V[ze],V[Se]);he.push(de),ke=ke.concat(de)}for(let me=0;me<g;me++){const S=me/g,V=m*Math.cos(S*Math.PI/2),xe=x*Math.sin(S*Math.PI/2)+_;for(let ae=0,ze=H.length;ae<ze;ae++){const Se=q(H[ae],re[ae],xe);se(Se.x,Se.y,-V)}for(let ae=0,ze=z.length;ae<ze;ae++){const Se=z[ae];de=he[ae];for(let $e=0,oe=Se.length;$e<oe;$e++){const U=q(Se[$e],de[$e],xe);se(U.x,U.y,-V)}}}const He=x+_;for(let me=0;me<X;me++){const S=h?q(T[me],ke[me],He):T[me];v?(E.copy(R.normals[0]).multiplyScalar(S.x),b.copy(R.binormals[0]).multiplyScalar(S.y),P.copy(y[0]).add(E).add(b),se(P.x,P.y,P.z)):se(S.x,S.y,0)}for(let me=1;me<=u;me++)for(let S=0;S<X;S++){const V=h?q(T[S],ke[S],He):T[S];v?(E.copy(R.normals[me]).multiplyScalar(V.x),b.copy(R.binormals[me]).multiplyScalar(V.y),P.copy(y[me]).add(E).add(b),se(P.x,P.y,P.z)):se(V.x,V.y,f/u*me)}for(let me=g-1;me>=0;me--){const S=me/g,V=m*Math.cos(S*Math.PI/2),xe=x*Math.sin(S*Math.PI/2)+_;for(let ae=0,ze=H.length;ae<ze;ae++){const Se=q(H[ae],re[ae],xe);se(Se.x,Se.y,f+V)}for(let ae=0,ze=z.length;ae<ze;ae++){const Se=z[ae];de=he[ae];for(let $e=0,oe=Se.length;$e<oe;$e++){const U=q(Se[$e],de[$e],xe);v?se(U.x,U.y+y[u-1].y,y[u-1].x+V):se(U.x,U.y,f+V)}}}ce(),Me();function ce(){const me=i.length/3;if(h){let S=0,V=X*S;for(let xe=0;xe<$;xe++){const ae=k[xe];M(ae[2]+V,ae[1]+V,ae[0]+V)}S=u+g*2,V=X*S;for(let xe=0;xe<$;xe++){const ae=k[xe];M(ae[0]+V,ae[1]+V,ae[2]+V)}}else{for(let S=0;S<$;S++){const V=k[S];M(V[2],V[1],V[0])}for(let S=0;S<$;S++){const V=k[S];M(V[0]+X*u,V[1]+X*u,V[2]+X*u)}}n.addGroup(me,i.length/3-me,0)}function Me(){const me=i.length/3;let S=0;ee(H,S),S+=H.length;for(let V=0,xe=z.length;V<xe;V++){const ae=z[V];ee(ae,S),S+=ae.length}n.addGroup(me,i.length/3-me,1)}function ee(me,S){let V=me.length;for(;--V>=0;){const xe=V;let ae=V-1;ae<0&&(ae=me.length-1);for(let ze=0,Se=u+g*2;ze<Se;ze++){const $e=X*ze,oe=X*(ze+1),U=S+xe+$e,I=S+ae+$e,Z=S+ae+oe,pe=S+xe+oe;Be(U,I,Z,pe)}}}function se(me,S,V){c.push(me),c.push(S),c.push(V)}function M(me,S,V){D(me),D(S),D(V);const xe=i.length/3,ae=w.generateTopUV(n,i,xe-3,xe-2,xe-1);Xe(ae[0]),Xe(ae[1]),Xe(ae[2])}function Be(me,S,V,xe){D(me),D(S),D(xe),D(S),D(V),D(xe);const ae=i.length/3,ze=w.generateSideWallUV(n,i,ae-6,ae-3,ae-2,ae-1);Xe(ze[0]),Xe(ze[1]),Xe(ze[3]),Xe(ze[1]),Xe(ze[2]),Xe(ze[3])}function D(me){i.push(c[me*3+0]),i.push(c[me*3+1]),i.push(c[me*3+2])}function Xe(me){r.push(me.x),r.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return V1(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Sf[i.type]().fromJSON(i)),new Xa(n,e.options)}}const H1={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Qe(r,o),new Qe(a,c),new Qe(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],m=e[i*3+1],x=e[i*3+2],_=e[r*3],g=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Qe(o,1-c),new Qe(l,1-f),new Qe(h,1-x),new Qe(_,1-d)]:[new Qe(a,1-c),new Qe(u,1-f),new Qe(m,1-x),new Qe(g,1-d)]}};function V1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Qf extends gl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qf(e.radius,e.detail)}}class qa extends gl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qa(e.radius,e.detail)}}class Os extends tn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,m=[],x=[],_=[],g=[];for(let d=0;d<u;d++){const w=d*h-o;for(let y=0;y<l;y++){const v=y*f-r;x.push(v,-w,0),_.push(0,0,1),g.push(y/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let w=0;w<a;w++){const y=w+l*d,v=w+l*(d+1),R=w+1+l*(d+1),b=w+1+l*d;m.push(y,v,b),m.push(v,R,b)}this.setIndex(m),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ya extends tn{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/i,m=new O,x=new Qe;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const d=r+g/n*o;m.x=f*Math.cos(d),m.y=f*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let _=0;_<i;_++){const g=_*(n+1);for(let d=0;d<n;d++){const w=d+g,y=w,v=w+n+1,R=w+n+2,b=w+1;a.push(y,v,b),a.push(v,R,b)}}this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Go extends tn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new O,h=new O,m=[],x=[],_=[],g=[];for(let d=0;d<=n;d++){const w=[],y=d/n;let v=0;d===0&&o===0?v=.5/t:d===n&&c===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const b=R/t;f.x=-e*Math.cos(i+b*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(i+b*r)*Math.sin(o+y*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),g.push(b+v,1-y),w.push(l++)}u.push(w)}for(let d=0;d<n;d++)for(let w=0;w<t;w++){const y=u[d][w+1],v=u[d][w],R=u[d+1][w],b=u[d+1][w+1];(d!==0||o>0)&&m.push(y,v,b),(d!==n-1||c<Math.PI)&&m.push(v,R,b)}this.setIndex(m),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ao extends tn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new O,f=new O,h=new O;for(let m=0;m<=n;m++)for(let x=0;x<=i;x++){const _=x/i*r,g=m/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(x/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){const _=(i+1)*m+x-1,g=(i+1)*(m-1)+x-1,d=(i+1)*(m-1)+x,w=(i+1)*m+x;o.push(_,g,w),o.push(g,d,w)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Fn extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=n0,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xs extends Fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class G1 extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class W1 extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Wc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function X1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function q1(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Hd(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function T0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class ja{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Y1 extends ja{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=e,a=2*t-n;break;case Qh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jh:o=e,c=2*n-t;break;case Qh:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(i-t),_=x*x,g=_*x,d=-h*g+2*h*_-h*x,w=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*x+1,y=(-1-m)*g+(1.5+m)*_+.5*x,v=m*g-m*_;for(let R=0;R!==a;++R)r[R]=d*o[u+R]+w*o[l+R]+y*o[c+R]+v*o[f+R];return r}}class j1 extends ja{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class $1 extends ja{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class vs{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wc(t,this.TimeBufferType),this.values=Wc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wc(e.times,Array),values:Wc(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new j1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Y1(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fa:t=this.InterpolantFactoryMethodDiscrete;break;case ka:t=this.InterpolantFactoryMethodLinear;break;case Hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&X1(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,h=f-n,m=f+n;for(let x=0;x!==n;++x){const _=t[f+x];if(_!==t[h+x]||_!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let m=0;m!==n;++m)t[h+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}vs.prototype.TimeBufferType=Float32Array;vs.prototype.ValueBufferType=Float32Array;vs.prototype.DefaultInterpolation=ka;class Wo extends vs{constructor(e,t,n){super(e,t,n)}}Wo.prototype.ValueTypeName="bool";Wo.prototype.ValueBufferType=Array;Wo.prototype.DefaultInterpolation=Fa;Wo.prototype.InterpolantFactoryMethodLinear=void 0;Wo.prototype.InterpolantFactoryMethodSmooth=void 0;class A0 extends vs{}A0.prototype.ValueTypeName="color";class ko extends vs{}ko.prototype.ValueTypeName="number";class K1 extends ja{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)ms.slerpFlat(r,0,o,l-a,o,l,c);return r}}class zo extends vs{InterpolantFactoryMethodLinear(e){return new K1(this.times,this.values,this.getValueSize(),e)}}zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;class Xo extends vs{constructor(e,t,n){super(e,t,n)}}Xo.prototype.ValueTypeName="string";Xo.prototype.ValueBufferType=Array;Xo.prototype.DefaultInterpolation=Fa;Xo.prototype.InterpolantFactoryMethodLinear=void 0;Xo.prototype.InterpolantFactoryMethodSmooth=void 0;class Oo extends vs{}Oo.prototype.ValueTypeName="vector";class Z1{constructor(e="",t=-1,n=[],i=ig){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Q1(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(vs.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=q1(c);c=Hd(c,1,u),l=Hd(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ko(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=i[f];h||(i[f]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,m,x,_){if(m.length!==0){const g=[],d=[];T0(m,g,d,x),g.length!==0&&_.push(new f(h,g,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const m={};let x;for(x=0;x<h.length;x++)if(h[x].morphTargets)for(let _=0;_<h[x].morphTargets.length;_++)m[h[x].morphTargets[_]]=-1;for(const _ in m){const g=[],d=[];for(let w=0;w!==h[x].morphTargets.length;++w){const y=h[x];g.push(y.time),d.push(y.morphTarget===_?1:0)}i.push(new ko(".morphTargetInfluence["+_+"]",g,d))}c=m.length*o}else{const m=".bones["+t[f].name+"]";n(Oo,m+".position",h,"pos",i),n(zo,m+".quaternion",h,"rot",i),n(Oo,m+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function J1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ko;case"vector":case"vector2":case"vector3":case"vector4":return Oo;case"color":return A0;case"quaternion":return zo;case"bool":case"boolean":return Wo;case"string":return Xo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Q1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=J1(s.type);if(s.times===void 0){const t=[],n=[];T0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const lr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class ex{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const tx=new ex;class qo{constructor(e){this.manager=e!==void 0?e:tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}qo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ds={};class nx extends Error{constructor(e,t){super(e),this.response=t}}class R0 extends qo{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=lr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ds[e]!==void 0){Ds[e].push({onLoad:t,onProgress:n,onError:i});return}Ds[e]=[],Ds[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Ds[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=h?parseInt(h):0,x=m!==0;let _=0;const g=new ReadableStream({start(d){w();function w(){f.read().then(({done:y,value:v})=>{if(y)d.close();else{_+=v.byteLength;const R=new ProgressEvent("progress",{lengthComputable:x,loaded:_,total:m});for(let b=0,E=u.length;b<E;b++){const P=u[b];P.onProgress&&P.onProgress(R)}d.enqueue(v),w()}},y=>{d.error(y)})}}});return new Response(g)}else throw new nx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(h);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{lr.add(e,l);const u=Ds[e];delete Ds[e];for(let f=0,h=u.length;f<h;f++){const m=u[f];m.onLoad&&m.onLoad(l)}}).catch(l=>{const u=Ds[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ds[e];for(let f=0,h=u.length;f<h;f++){const m=u[f];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class ix extends qo{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=lr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=za("img");function c(){u(),lr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class eh extends qo{constructor(e){super(e)}load(e,t,n,i){const r=new Sn,o=new ix(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class $a extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Va extends $a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const mu=new yt,Vd=new O,Gd=new O;class th{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vd),Gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gd),t.updateMatrixWorld(),mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class sx extends th{constructor(){super(new Vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Uo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class rx extends $a{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Wd=new yt,ga=new O,gu=new O;class ox extends th{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ga.setFromMatrixPosition(e.matrixWorld),n.position.copy(ga),gu.copy(n.position),gu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gu),n.updateMatrixWorld(),i.makeTranslation(-ga.x,-ga.y,-ga.z),Wd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wd)}}class C0 extends $a{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ox}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class nh extends f0{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ax extends th{constructor(){super(new nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dr extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new ax}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Da{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class cx extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class lx extends qo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=lr.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return lr.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),lr.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});lr.add(e,c),r.manager.itemStart(e)}}class ux extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const ih="\\[\\]\\.:\\/",fx=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",hx="[^"+ih.replace("\\.","")+"]",dx=/((?:WC+[\/:])*)/.source.replace("WC",sh),px=/(WCOD+)?/.source.replace("WCOD",hx),mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),xx=new RegExp("^"+dx+px+mx+gx+"$"),vx=["material","materials","bones","map"];class yx{constructor(e,t,n){const i=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ln{constructor(e,t,n){this.path=t,this.parsedPath=n||ln.parseTrackName(t),this.node=ln.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ln.Composite(e,t,n):new ln(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fx,"")}static parseTrackName(e){const t=xx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);vx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ln.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ln.Composite=yx;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class _x extends Wf{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Xd=new yt;class Mx{constructor(e,t,n=0,i=1/0){this.ray=new Pr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Gf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xd),this}intersectObject(e,t=!0,n=[]){return Af(e,this,n,t),n.sort(qd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Af(e[i],this,n,t);return n.sort(qd),n}}function qd(s,e){return s.distance-e.distance}function Af(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Af(r[o],e,t,!0)}}function Yd(s,e,t,n){const i=bx(n);switch(t){case $p:return s*e;case Zp:return s*e;case Jp:return s*e*2;case hl:return s*e/i.components*i.byteLength;case Of:return s*e/i.components*i.byteLength;case Qp:return s*e*2/i.components*i.byteLength;case Bf:return s*e*2/i.components*i.byteLength;case Kp:return s*e*3/i.components*i.byteLength;case ki:return s*e*4/i.components*i.byteLength;case Hf:return s*e*4/i.components*i.byteLength;case Jc:case Qc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yu:case $u:return Math.max(s,16)*Math.max(e,8)/4;case qu:case ju:return Math.max(s,8)*Math.max(e,8)/2;case Ku:case Zu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ju:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ef:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case tf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case nf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case sf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case rf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case of:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case af:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case cf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case lf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case uf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ff:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case hf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case df:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case nl:case pf:case mf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case e0:case gf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case xf:case vf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bx(s){switch(s){case ps:case qp:return{byteLength:1,components:1};case Ua:case Yp:case Ho:return{byteLength:2,components:1};case kf:case zf:return{byteLength:2,components:4};case Cr:case Ff:case Ki:return{byteLength:4,components:1};case jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uf);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function P0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function wx(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<f.length;m++){const x=f[h],_=f[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++h,f[h]=_)}f.length=h+1;for(let m=0,x=f.length;m<x;m++){const _=f[m];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ex=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Px=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ix=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Yx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$x=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,gv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,bv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Av=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Dv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,my=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,by=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Py=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ly=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Iy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ky=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,By=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Vy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$y=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ky=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,t_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Lt={alphahash_fragment:Sx,alphahash_pars_fragment:Ex,alphamap_fragment:Tx,alphamap_pars_fragment:Ax,alphatest_fragment:Rx,alphatest_pars_fragment:Cx,aomap_fragment:Px,aomap_pars_fragment:Lx,batching_pars_vertex:Ix,batching_vertex:Dx,begin_vertex:Nx,beginnormal_vertex:Ux,bsdfs:Fx,iridescence_fragment:kx,bumpmap_pars_fragment:zx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Bx,clipping_planes_pars_vertex:Hx,clipping_planes_vertex:Vx,color_fragment:Gx,color_pars_fragment:Wx,color_pars_vertex:Xx,color_vertex:qx,common:Yx,cube_uv_reflection_fragment:jx,defaultnormal_vertex:$x,displacementmap_pars_vertex:Kx,displacementmap_vertex:Zx,emissivemap_fragment:Jx,emissivemap_pars_fragment:Qx,colorspace_fragment:ev,colorspace_pars_fragment:tv,envmap_fragment:nv,envmap_common_pars_fragment:iv,envmap_pars_fragment:sv,envmap_pars_vertex:rv,envmap_physical_pars_fragment:gv,envmap_vertex:ov,fog_vertex:av,fog_pars_vertex:cv,fog_fragment:lv,fog_pars_fragment:uv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:hv,lights_lambert_fragment:dv,lights_lambert_pars_fragment:pv,lights_pars_begin:mv,lights_toon_fragment:xv,lights_toon_pars_fragment:vv,lights_phong_fragment:yv,lights_phong_pars_fragment:_v,lights_physical_fragment:Mv,lights_physical_pars_fragment:bv,lights_fragment_begin:wv,lights_fragment_maps:Sv,lights_fragment_end:Ev,logdepthbuf_fragment:Tv,logdepthbuf_pars_fragment:Av,logdepthbuf_pars_vertex:Rv,logdepthbuf_vertex:Cv,map_fragment:Pv,map_pars_fragment:Lv,map_particle_fragment:Iv,map_particle_pars_fragment:Dv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Uv,morphinstance_vertex:Fv,morphcolor_vertex:kv,morphnormal_vertex:zv,morphtarget_pars_vertex:Ov,morphtarget_vertex:Bv,normal_fragment_begin:Hv,normal_fragment_maps:Vv,normal_pars_fragment:Gv,normal_pars_vertex:Wv,normal_vertex:Xv,normalmap_pars_fragment:qv,clearcoat_normal_fragment_begin:Yv,clearcoat_normal_fragment_maps:jv,clearcoat_pars_fragment:$v,iridescence_pars_fragment:Kv,opaque_fragment:Zv,packing:Jv,premultiplied_alpha_fragment:Qv,project_vertex:ey,dithering_fragment:ty,dithering_pars_fragment:ny,roughnessmap_fragment:iy,roughnessmap_pars_fragment:sy,shadowmap_pars_fragment:ry,shadowmap_pars_vertex:oy,shadowmap_vertex:ay,shadowmask_pars_fragment:cy,skinbase_vertex:ly,skinning_pars_vertex:uy,skinning_vertex:fy,skinnormal_vertex:hy,specularmap_fragment:dy,specularmap_pars_fragment:py,tonemapping_fragment:my,tonemapping_pars_fragment:gy,transmission_fragment:xy,transmission_pars_fragment:vy,uv_pars_fragment:yy,uv_pars_vertex:_y,uv_vertex:My,worldpos_vertex:by,background_vert:wy,background_frag:Sy,backgroundCube_vert:Ey,backgroundCube_frag:Ty,cube_vert:Ay,cube_frag:Ry,depth_vert:Cy,depth_frag:Py,distanceRGBA_vert:Ly,distanceRGBA_frag:Iy,equirect_vert:Dy,equirect_frag:Ny,linedashed_vert:Uy,linedashed_frag:Fy,meshbasic_vert:ky,meshbasic_frag:zy,meshlambert_vert:Oy,meshlambert_frag:By,meshmatcap_vert:Hy,meshmatcap_frag:Vy,meshnormal_vert:Gy,meshnormal_frag:Wy,meshphong_vert:Xy,meshphong_frag:qy,meshphysical_vert:Yy,meshphysical_frag:jy,meshtoon_vert:$y,meshtoon_frag:Ky,points_vert:Zy,points_frag:Jy,shadow_vert:Qy,shadow_frag:e_,sprite_vert:t_,sprite_frag:n_},ot={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},fs={basic:{uniforms:ni([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:ni([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new gt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:ni([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:ni([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:ni([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new gt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:ni([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:ni([ot.points,ot.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:ni([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:ni([ot.common,ot.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:ni([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:ni([ot.sprite,ot.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:ni([ot.common,ot.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:ni([ot.lights,ot.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};fs.physical={uniforms:ni([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const Xc={r:0,b:0,g:0},yr=new Zi,i_=new yt;function s_(s,e,t,n,i,r,o){const a=new gt(0);let c=r===!0?0:1,l,u,f=null,h=0,m=null;function x(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1;const R=x(y);R===null?d(a,c):R&&R.isColor&&(d(R,1),v=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,v){const R=x(v);R&&(R.isCubeTexture||R.mapping===fl)?(u===void 0&&(u=new ut(new Bs(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Fo(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),yr.copy(v.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(i_.makeRotationFromEuler(yr)),u.material.toneMapped=jt.getTransfer(R.colorSpace)!==dn,(f!==R||h!==R.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,f=R,h=R.version,m=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new ut(new Os(2,2),new Nn({name:"BackgroundMaterial",uniforms:Fo(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=jt.getTransfer(R.colorSpace)!==dn,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||h!==R.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=R,h=R.version,m=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,v){y.getRGB(Xc,u0(s)),n.buffers.color.setClear(Xc.r,Xc.g,Xc.b,v,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:_,addToRenderList:g,dispose:w}}function r_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(T,z,N,k,H){let q=!1;const X=f(k,N,z);r!==X&&(r=X,l(r.object)),q=m(T,k,N,H),q&&x(T,k,N,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(T,z,N,k),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(T){return s.bindVertexArray(T)}function u(T){return s.deleteVertexArray(T)}function f(T,z,N){const k=N.wireframe===!0;let H=n[T.id];H===void 0&&(H={},n[T.id]=H);let q=H[z.id];q===void 0&&(q={},H[z.id]=q);let X=q[k];return X===void 0&&(X=h(c()),q[k]=X),X}function h(T){const z=[],N=[],k=[];for(let H=0;H<t;H++)z[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:k,object:T,attributes:{},index:null}}function m(T,z,N,k){const H=r.attributes,q=z.attributes;let X=0;const $=N.getAttributes();for(const Y in $)if($[Y].location>=0){const he=H[Y];let de=q[Y];if(de===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(de=T.instanceColor)),he===void 0||he.attribute!==de||de&&he.data!==de.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function x(T,z,N,k){const H={},q=z.attributes;let X=0;const $=N.getAttributes();for(const Y in $)if($[Y].location>=0){let he=q[Y];he===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(he=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(he=T.instanceColor));const de={};de.attribute=he,he&&he.data&&(de.data=he.data),H[Y]=de,X++}r.attributes=H,r.attributesNum=X,r.index=k}function _(){const T=r.newAttributes;for(let z=0,N=T.length;z<N;z++)T[z]=0}function g(T){d(T,0)}function d(T,z){const N=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;N[T]=1,k[T]===0&&(s.enableVertexAttribArray(T),k[T]=1),H[T]!==z&&(s.vertexAttribDivisor(T,z),H[T]=z)}function w(){const T=r.newAttributes,z=r.enabledAttributes;for(let N=0,k=z.length;N<k;N++)z[N]!==T[N]&&(s.disableVertexAttribArray(N),z[N]=0)}function y(T,z,N,k,H,q,X){X===!0?s.vertexAttribIPointer(T,z,N,H,q):s.vertexAttribPointer(T,z,N,k,H,q)}function v(T,z,N,k){_();const H=k.attributes,q=N.getAttributes(),X=z.defaultAttributeValues;for(const $ in q){const Y=q[$];if(Y.location>=0){let re=H[$];if(re===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(re=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(re=T.instanceColor)),re!==void 0){const he=re.normalized,de=re.itemSize,ke=e.get(re);if(ke===void 0)continue;const He=ke.buffer,ce=ke.type,Me=ke.bytesPerElement,ee=ce===s.INT||ce===s.UNSIGNED_INT||re.gpuType===Ff;if(re.isInterleavedBufferAttribute){const se=re.data,M=se.stride,Be=re.offset;if(se.isInstancedInterleavedBuffer){for(let D=0;D<Y.locationSize;D++)d(Y.location+D,se.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let D=0;D<Y.locationSize;D++)g(Y.location+D);s.bindBuffer(s.ARRAY_BUFFER,He);for(let D=0;D<Y.locationSize;D++)y(Y.location+D,de/Y.locationSize,ce,he,M*Me,(Be+de/Y.locationSize*D)*Me,ee)}else{if(re.isInstancedBufferAttribute){for(let se=0;se<Y.locationSize;se++)d(Y.location+se,re.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let se=0;se<Y.locationSize;se++)g(Y.location+se);s.bindBuffer(s.ARRAY_BUFFER,He);for(let se=0;se<Y.locationSize;se++)y(Y.location+se,de/Y.locationSize,ce,he,de*Me,de/Y.locationSize*se*Me,ee)}}else if(X!==void 0){const he=X[$];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(Y.location,he);break;case 3:s.vertexAttrib3fv(Y.location,he);break;case 4:s.vertexAttrib4fv(Y.location,he);break;default:s.vertexAttrib1fv(Y.location,he)}}}}w()}function R(){P();for(const T in n){const z=n[T];for(const N in z){const k=z[N];for(const H in k)u(k[H].object),delete k[H];delete z[N]}delete n[T]}}function b(T){if(n[T.id]===void 0)return;const z=n[T.id];for(const N in z){const k=z[N];for(const H in k)u(k[H].object),delete k[H];delete z[N]}delete n[T.id]}function E(T){for(const z in n){const N=n[z];if(N[T.id]===void 0)continue;const k=N[T.id];for(const H in k)u(k[H].object),delete k[H];delete N[T.id]}}function P(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function o_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];t.update(m,n,1)}function c(l,u,f,h){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],u[x],h[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_]*h[_];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function a_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==ki&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const P=E===Ho&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ps&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ki&&!P)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:b}}function c_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new sr,a=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||n!==0||i;return i=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const x=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,d=s.get(f);if(!i||x===null||x.length===0||r&&!g)r?u(null):l();else{const w=r?0:n,y=w*4;let v=d.clippingState||null;c.value=v,v=u(x,h,y,m);for(let R=0;R!==y;++R)v[R]=t[R];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,m,x){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=c.value,x!==!0||g===null){const d=m+_*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,v=m;y!==_;++y,v+=4)o.copy(f[y]).applyMatrix4(w,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function l_(s){let e=new WeakMap;function t(o,a){return a===Wu?o.mapping=Lo:a===Xu&&(o.mapping=Io),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Wu||a===Xu)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new i1(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Mo=4,jd=[.125,.215,.35,.446,.526,.582],Er=20,xu=new nh,$d=new gt;let vu=null,yu=0,_u=0,Mu=!1;const wr=(1+Math.sqrt(5))/2,ho=1/wr,Kd=[new O(-wr,ho,0),new O(wr,ho,0),new O(-ho,0,wr),new O(ho,0,wr),new O(0,wr,-ho),new O(0,wr,ho),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class Zd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){vu=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),_u=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vu,yu,_u),this._renderer.xr.enabled=Mu,e.scissorTest=!1,qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lo||e.mapping===Io?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vu=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),_u=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:Ho,format:ki,colorSpace:oi,depthBuffer:!1},i=Jd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u_(r)),this._blurMaterial=f_(r,e,t)}return i}_compileMaterial(e){const t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,xu)}_sceneToCubeUV(e,t,n,i){const a=new Vn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor($d),u.toneMapping=fr,u.autoClear=!1;const m=new Tn({name:"PMREM.Background",side:si,depthWrite:!1,depthTest:!1}),x=new ut(new Bs,m);let _=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,_=!0):(m.color.copy($d),_=!0);for(let d=0;d<6;d++){const w=d%3;w===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):w===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const y=this._cubeSize;qc(i,w*y,d>2?y:0,y,y),u.setRenderTarget(i),_&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Lo||e.mapping===Io;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;qc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,xu)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kd[(i-r-1)%Kd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new ut(this._lodPlanes[i],l),h=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Er-1),_=r/x,g=isFinite(r)?1+Math.floor(u*_):Er;g>Er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Er}`);const d=[];let w=0;for(let E=0;E<Er;++E){const P=E/_,A=Math.exp(-P*P/2);d.push(A),E===0?w+=A:E<g&&(w+=2*A)}for(let E=0;E<d.length;E++)d[E]=d[E]/w;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=x,h.mipInt.value=y-n;const v=this._sizeLods[i],R=3*v*(i>y-Mo?i-y+Mo:0),b=4*(this._cubeSize-v);qc(t,R,b,3*v,2*v),c.setRenderTarget(t),c.render(f,xu)}}function u_(s){const e=[],t=[],n=[];let i=s;const r=s-Mo+1+jd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Mo?c=jd[o-s+Mo-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,_=3,g=2,d=1,w=new Float32Array(_*x*m),y=new Float32Array(g*x*m),v=new Float32Array(d*x*m);for(let b=0;b<m;b++){const E=b%3*2/3-1,P=b>2?0:-1,A=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];w.set(A,_*x*b),y.set(h,g*x*b);const T=[b,b,b,b,b,b];v.set(T,d*x*b)}const R=new tn;R.setAttribute("position",new pn(w,_)),R.setAttribute("uv",new pn(y,g)),R.setAttribute("faceIndex",new pn(v,d)),e.push(R),i>Mo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jd(s,e,t){const n=new dr(s,e,t);return n.texture.mapping=fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function f_(s,e,t){const n=new Float32Array(Er),i=new O(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Qd(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function ep(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function rh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function h_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Wu||c===Xu,u=c===Lo||c===Io;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Zd(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new Zd(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function d_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&yo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function p_(s,e,t,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete i[h.id];const m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const m in h)e.update(h[m],s.ARRAY_BUFFER)}function l(f){const h=[],m=f.index,x=f.attributes.position;let _=0;if(m!==null){const w=m.array;_=m.version;for(let y=0,v=w.length;y<v;y+=3){const R=w[y+0],b=w[y+1],E=w[y+2];h.push(R,b,b,E,E,R)}}else if(x!==void 0){const w=x.array;_=x.version;for(let y=0,v=w.length/3-1;y<v;y+=3){const R=y+0,b=y+1,E=y+2;h.push(R,b,b,E,E,R)}}else return;const g=new(s0(h)?l0:c0)(h,1);g.version=_;const d=r.get(f);d&&e.remove(d),r.set(f,g)}function u(f){const h=r.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function m_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,m){s.drawElements(n,m,r,h*o),t.update(m,n,1)}function l(h,m,x){x!==0&&(s.drawElementsInstanced(n,m,r,h*o,x),t.update(m,n,x))}function u(h,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,x);let g=0;for(let d=0;d<x;d++)g+=m[d];t.update(g,n,1)}function f(h,m,x,_){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<h.length;d++)l(h[d]/o,m[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,h,0,_,0,x);let d=0;for(let w=0;w<x;w++)d+=m[w]*_[w];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function g_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function x_(s,e,t){const n=new WeakMap,i=new Wt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let T=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",T)};var m=T;h!==void 0&&h.texture.dispose();const x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let R=a.attributes.position.count*v,b=1;R>e.maxTextureSize&&(b=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const E=new Float32Array(R*b*4*f),P=new o0(E,R,b,f);P.type=Ki,P.needsUpdate=!0;const A=v*4;for(let z=0;z<f;z++){const N=d[z],k=w[z],H=y[z],q=R*b*4*z;for(let X=0;X<N.count;X++){const $=X*A;x===!0&&(i.fromBufferAttribute(N,X),E[q+$+0]=i.x,E[q+$+1]=i.y,E[q+$+2]=i.z,E[q+$+3]=0),_===!0&&(i.fromBufferAttribute(k,X),E[q+$+4]=i.x,E[q+$+5]=i.y,E[q+$+6]=i.z,E[q+$+7]=0),g===!0&&(i.fromBufferAttribute(H,X),E[q+$+8]=i.x,E[q+$+9]=i.y,E[q+$+10]=i.z,E[q+$+11]=H.itemSize===4?i.w:1)}}h={count:f,texture:P,size:new Qe(R,b)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<l.length;g++)x+=l[g];const _=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function v_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const L0=new Sn,tp=new v0(1,1),I0=new o0,D0=new Hg,N0=new h0,np=[],ip=[],sp=new Float32Array(16),rp=new Float32Array(9),op=new Float32Array(4);function Yo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=np[i];if(r===void 0&&(r=new Float32Array(i),np[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function kn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function zn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function yl(s,e){let t=ip[e];t===void 0&&(t=new Int32Array(e),ip[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function y_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function __(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;s.uniform2fv(this.addr,e),zn(t,e)}}function M_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kn(t,e))return;s.uniform3fv(this.addr,e),zn(t,e)}}function b_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;s.uniform4fv(this.addr,e),zn(t,e)}}function w_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),zn(t,e)}else{if(kn(t,n))return;op.set(n),s.uniformMatrix2fv(this.addr,!1,op),zn(t,n)}}function S_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),zn(t,e)}else{if(kn(t,n))return;rp.set(n),s.uniformMatrix3fv(this.addr,!1,rp),zn(t,n)}}function E_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),zn(t,e)}else{if(kn(t,n))return;sp.set(n),s.uniformMatrix4fv(this.addr,!1,sp),zn(t,n)}}function T_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function A_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;s.uniform2iv(this.addr,e),zn(t,e)}}function R_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;s.uniform3iv(this.addr,e),zn(t,e)}}function C_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;s.uniform4iv(this.addr,e),zn(t,e)}}function P_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function L_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;s.uniform2uiv(this.addr,e),zn(t,e)}}function I_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;s.uniform3uiv(this.addr,e),zn(t,e)}}function D_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;s.uniform4uiv(this.addr,e),zn(t,e)}}function N_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(tp.compareFunction=i0,r=tp):r=L0,t.setTexture2D(e||r,i)}function U_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||D0,i)}function F_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||N0,i)}function k_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||I0,i)}function z_(s){switch(s){case 5126:return y_;case 35664:return __;case 35665:return M_;case 35666:return b_;case 35674:return w_;case 35675:return S_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return L_;case 36295:return I_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return k_}}function O_(s,e){s.uniform1fv(this.addr,e)}function B_(s,e){const t=Yo(e,this.size,2);s.uniform2fv(this.addr,t)}function H_(s,e){const t=Yo(e,this.size,3);s.uniform3fv(this.addr,t)}function V_(s,e){const t=Yo(e,this.size,4);s.uniform4fv(this.addr,t)}function G_(s,e){const t=Yo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function W_(s,e){const t=Yo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function X_(s,e){const t=Yo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function q_(s,e){s.uniform1iv(this.addr,e)}function Y_(s,e){s.uniform2iv(this.addr,e)}function j_(s,e){s.uniform3iv(this.addr,e)}function $_(s,e){s.uniform4iv(this.addr,e)}function K_(s,e){s.uniform1uiv(this.addr,e)}function Z_(s,e){s.uniform2uiv(this.addr,e)}function J_(s,e){s.uniform3uiv(this.addr,e)}function Q_(s,e){s.uniform4uiv(this.addr,e)}function e2(s,e,t){const n=this.cache,i=e.length,r=yl(t,i);kn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||L0,r[o])}function t2(s,e,t){const n=this.cache,i=e.length,r=yl(t,i);kn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||D0,r[o])}function n2(s,e,t){const n=this.cache,i=e.length,r=yl(t,i);kn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||N0,r[o])}function i2(s,e,t){const n=this.cache,i=e.length,r=yl(t,i);kn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||I0,r[o])}function s2(s){switch(s){case 5126:return O_;case 35664:return B_;case 35665:return H_;case 35666:return V_;case 35674:return G_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return j_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return Z_;case 36295:return J_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}class r2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z_(t.type)}}class o2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s2(t.type)}}class a2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const bu=/(\w+)(\])?(\[|\.)?/g;function ap(s,e){s.seq.push(e),s.map[e.id]=e}function c2(s,e,t){const n=s.name,i=n.length;for(bu.lastIndex=0;;){const r=bu.exec(n),o=bu.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ap(t,l===void 0?new r2(a,s,e):new o2(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new a2(a),ap(t,f)),t=f}}}class il{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);c2(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function cp(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const l2=37297;let u2=0;function f2(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const lp=new It;function h2(s){jt._getMatrix(lp,jt.workingColorSpace,s);const e=`mat3( ${lp.elements.map(t=>t.toFixed(4))} )`;switch(jt.getTransfer(s)){case al:return[e,"LinearTransferOETF"];case dn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function up(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+f2(s.getShaderSource(e),o)}else return i}function d2(s,e){const t=h2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function p2(s,e){let t;switch(e){case $m:t="Linear";break;case Km:t="Reinhard";break;case Zm:t="Cineon";break;case Jm:t="ACESFilmic";break;case eg:t="AgX";break;case tg:t="Neutral";break;case Qm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Yc=new O;function m2(){jt.getLuminanceCoefficients(Yc);const s=Yc.x.toFixed(4),e=Yc.y.toFixed(4),t=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function x2(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function v2(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ta(s){return s!==""}function fp(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const y2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rf(s){return s.replace(y2,M2)}const _2=new Map;function M2(s,e){let t=Lt[e];if(t===void 0){const n=_2.get(e);if(n!==void 0)t=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rf(t)}const b2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dp(s){return s.replace(b2,w2)}function w2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function S2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hp?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ns&&(e="SHADOWMAP_TYPE_VSM"),e}function E2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Lo:case Io:e="ENVMAP_TYPE_CUBE";break;case fl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T2(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Io:e="ENVMAP_MODE_REFRACTION";break}return e}function A2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Gp:e="ENVMAP_BLENDING_MULTIPLY";break;case Ym:e="ENVMAP_BLENDING_MIX";break;case jm:e="ENVMAP_BLENDING_ADD";break}return e}function R2(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function C2(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=S2(t),l=E2(t),u=T2(t),f=A2(t),h=R2(t),m=g2(t),x=x2(r),_=i.createProgram();let g,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ta).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ta).join(`
`),d.length>0&&(d+=`
`)):(g=[pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),d=[pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?Lt.tonemapping_pars_fragment:"",t.toneMapping!==fr?p2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,d2("linearToOutputTexel",t.outputColorSpace),m2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Rf(o),o=fp(o,t),o=hp(o,t),a=Rf(a),a=fp(a,t),a=hp(a,t),o=dp(o),a=dp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=w+g+o,v=w+d+a,R=cp(i,i.VERTEX_SHADER,y),b=cp(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,b),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(z){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(_).trim(),k=i.getShaderInfoLog(R).trim(),H=i.getShaderInfoLog(b).trim();let q=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,b);else{const $=up(i,R,"vertex"),Y=up(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+$+`
`+Y)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||H==="")&&(X=!1);X&&(z.diagnostics={runnable:q,programLog:N,vertexShader:{log:k,prefix:g},fragmentShader:{log:H,prefix:d}})}i.deleteShader(R),i.deleteShader(b),P=new il(i,_),A=v2(i,_)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(_,l2)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u2++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=b,this}let P2=0;class L2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new I2(e),t.set(e,n)),n}}class I2{constructor(e){this.id=P2++,this.code=e,this.usedTimes=0}}function D2(s,e,t,n,i,r,o){const a=new Gf,c=new L2,l=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,T,z,N,k){const H=N.fog,q=k.geometry,X=A.isMeshStandardMaterial?N.environment:null,$=(A.isMeshStandardMaterial?t:e).get(A.envMap||X),Y=$&&$.mapping===fl?$.image.height:null,re=x[A.type];A.precision!==null&&(m=i.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,de=he!==void 0?he.length:0;let ke=0;q.morphAttributes.position!==void 0&&(ke=1),q.morphAttributes.normal!==void 0&&(ke=2),q.morphAttributes.color!==void 0&&(ke=3);let He,ce,Me,ee;if(re){const Ct=fs[re];He=Ct.vertexShader,ce=Ct.fragmentShader}else He=A.vertexShader,ce=A.fragmentShader,c.update(A),Me=c.getVertexShaderID(A),ee=c.getFragmentShaderID(A);const se=s.getRenderTarget(),M=s.state.buffers.depth.getReversed(),Be=k.isInstancedMesh===!0,D=k.isBatchedMesh===!0,Xe=!!A.map,me=!!A.matcap,S=!!$,V=!!A.aoMap,xe=!!A.lightMap,ae=!!A.bumpMap,ze=!!A.normalMap,Se=!!A.displacementMap,$e=!!A.emissiveMap,oe=!!A.metalnessMap,U=!!A.roughnessMap,I=A.anisotropy>0,Z=A.clearcoat>0,pe=A.dispersion>0,Re=A.iridescence>0,we=A.sheen>0,qe=A.transmission>0,Oe=I&&!!A.anisotropyMap,_e=Z&&!!A.clearcoatMap,We=Z&&!!A.clearcoatNormalMap,K=Z&&!!A.clearcoatRoughnessMap,ye=Re&&!!A.iridescenceMap,W=Re&&!!A.iridescenceThicknessMap,Q=we&&!!A.sheenColorMap,fe=we&&!!A.sheenRoughnessMap,Fe=!!A.specularMap,Ve=!!A.specularColorMap,Ke=!!A.specularIntensityMap,j=qe&&!!A.transmissionMap,Ne=qe&&!!A.thicknessMap,ue=!!A.gradientMap,Ie=!!A.alphaMap,Je=A.alphaTest>0,Ye=!!A.alphaHash,ct=!!A.extensions;let At=fr;A.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(At=s.toneMapping);const qt={shaderID:re,shaderType:A.type,shaderName:A.name,vertexShader:He,fragmentShader:ce,defines:A.defines,customVertexShaderID:Me,customFragmentShaderID:ee,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:D,batchingColor:D&&k._colorsTexture!==null,instancing:Be,instancingColor:Be&&k.instanceColor!==null,instancingMorph:Be&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:oi,alphaToCoverage:!!A.alphaToCoverage,map:Xe,matcap:me,envMap:S,envMapMode:S&&$.mapping,envMapCubeUVHeight:Y,aoMap:V,lightMap:xe,bumpMap:ae,normalMap:ze,displacementMap:h&&Se,emissiveMap:$e,normalMapObjectSpace:ze&&A.normalMapType===ag,normalMapTangentSpace:ze&&A.normalMapType===n0,metalnessMap:oe,roughnessMap:U,anisotropy:I,anisotropyMap:Oe,clearcoat:Z,clearcoatMap:_e,clearcoatNormalMap:We,clearcoatRoughnessMap:K,dispersion:pe,iridescence:Re,iridescenceMap:ye,iridescenceThicknessMap:W,sheen:we,sheenColorMap:Q,sheenRoughnessMap:fe,specularMap:Fe,specularColorMap:Ve,specularIntensityMap:Ke,transmission:qe,transmissionMap:j,thicknessMap:Ne,gradientMap:ue,opaque:A.transparent===!1&&A.blending===So&&A.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Je,alphaHash:Ye,combine:A.combine,mapUv:Xe&&_(A.map.channel),aoMapUv:V&&_(A.aoMap.channel),lightMapUv:xe&&_(A.lightMap.channel),bumpMapUv:ae&&_(A.bumpMap.channel),normalMapUv:ze&&_(A.normalMap.channel),displacementMapUv:Se&&_(A.displacementMap.channel),emissiveMapUv:$e&&_(A.emissiveMap.channel),metalnessMapUv:oe&&_(A.metalnessMap.channel),roughnessMapUv:U&&_(A.roughnessMap.channel),anisotropyMapUv:Oe&&_(A.anisotropyMap.channel),clearcoatMapUv:_e&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:We&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:W&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(A.sheenRoughnessMap.channel),specularMapUv:Fe&&_(A.specularMap.channel),specularColorMapUv:Ve&&_(A.specularColorMap.channel),specularIntensityMapUv:Ke&&_(A.specularIntensityMap.channel),transmissionMapUv:j&&_(A.transmissionMap.channel),thicknessMapUv:Ne&&_(A.thicknessMap.channel),alphaMapUv:Ie&&_(A.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ze||I),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Xe||Ie),fog:!!H,useFog:A.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:M,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ke,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,decodeVideoTexture:Xe&&A.map.isVideoTexture===!0&&jt.getTransfer(A.map.colorSpace)===dn,decodeVideoTextureEmissive:$e&&A.emissiveMap.isVideoTexture===!0&&jt.getTransfer(A.emissiveMap.colorSpace)===dn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===bi,flipSided:A.side===si,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ct&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&A.extensions.multiDraw===!0||D)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function d(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const z in A.defines)T.push(z),T.push(A.defines[z]);return A.isRawShaderMaterial===!1&&(w(T,A),y(T,A),T.push(s.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function w(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function y(A,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),A.push(a.mask)}function v(A){const T=x[A.type];let z;if(T){const N=fs[T];z=Qg.clone(N.uniforms)}else z=A.uniforms;return z}function R(A,T){let z;for(let N=0,k=u.length;N<k;N++){const H=u[N];if(H.cacheKey===T){z=H,++z.usedTimes;break}}return z===void 0&&(z=new C2(s,T,A,r),u.push(z)),z}function b(A){if(--A.usedTimes===0){const T=u.indexOf(A);u[T]=u[u.length-1],u.pop(),A.destroy()}}function E(A){c.remove(A)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:R,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:P}}function N2(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function U2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function mp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function gp(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,m,x,_,g){let d=s[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:m,groupOrder:x,renderOrder:f.renderOrder,z:_,group:g},s[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=m,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=_,d.group=g),e++,d}function a(f,h,m,x,_,g){const d=o(f,h,m,x,_,g);m.transmission>0?n.push(d):m.transparent===!0?i.push(d):t.push(d)}function c(f,h,m,x,_,g){const d=o(f,h,m,x,_,g);m.transmission>0?n.unshift(d):m.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,h){t.length>1&&t.sort(f||U2),n.length>1&&n.sort(h||mp),i.length>1&&i.sort(h||mp)}function u(){for(let f=e,h=s.length;f<h;f++){const m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function F2(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new gp,s.set(n,[o])):i>=r.length?(o=new gp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function k2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new gt};break;case"SpotLight":t={position:new O,direction:new O,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function z2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let O2=0;function B2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function H2(s){const e=new k2,t=z2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const i=new O,r=new yt,o=new yt;function a(l){let u=0,f=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,x=0,_=0,g=0,d=0,w=0,y=0,v=0,R=0,b=0,E=0;l.sort(B2);for(let A=0,T=l.length;A<T;A++){const z=l[A],N=z.color,k=z.intensity,H=z.distance,q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=N.r*k,f+=N.g*k,h+=N.b*k;else if(z.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(z.sh.coefficients[X],k);E++}else if(z.isDirectionalLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const $=z.shadow,Y=t.get(z);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=z.shadow.matrix,w++}n.directional[m]=X,m++}else if(z.isSpotLight){const X=e.get(z);X.position.setFromMatrixPosition(z.matrixWorld),X.color.copy(N).multiplyScalar(k),X.distance=H,X.coneCos=Math.cos(z.angle),X.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),X.decay=z.decay,n.spot[_]=X;const $=z.shadow;if(z.map&&(n.spotLightMap[R]=z.map,R++,$.updateMatrices(z),z.castShadow&&b++),n.spotLightMatrix[_]=$.matrix,z.castShadow){const Y=t.get(z);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=q,v++}_++}else if(z.isRectAreaLight){const X=e.get(z);X.color.copy(N).multiplyScalar(k),X.halfWidth.set(z.width*.5,0,0),X.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=X,g++}else if(z.isPointLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),X.distance=z.distance,X.decay=z.decay,z.castShadow){const $=z.shadow,Y=t.get(z);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,Y.shadowCameraNear=$.camera.near,Y.shadowCameraFar=$.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=z.shadow.matrix,y++}n.point[x]=X,x++}else if(z.isHemisphereLight){const X=e.get(z);X.skyColor.copy(z.color).multiplyScalar(k),X.groundColor.copy(z.groundColor).multiplyScalar(k),n.hemi[d]=X,d++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const P=n.hash;(P.directionalLength!==m||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==d||P.numDirectionalShadows!==w||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==R||P.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,P.directionalLength=m,P.pointLength=x,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=d,P.numDirectionalShadows=w,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=R,P.numLightProbes=E,n.version=O2++)}function c(l,u){let f=0,h=0,m=0,x=0,_=0;const g=u.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){const y=l[d];if(y.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),m++}else if(y.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function xp(s){const e=new H2(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function V2(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new xp(s),e.set(i,[a])):r>=o.length?(a=new xp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const G2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function X2(s,e,t){let n=new dl;const i=new Qe,r=new Qe,o=new Wt,a=new G1({depthPacking:og}),c=new W1,l={},u=t.maxTextureSize,f={[hs]:si,[si]:hs,[bi]:bi},h=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:G2,fragmentShader:W2}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const x=new tn;x.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ut(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hp;let d=this.type;this.render=function(b,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const A=s.getRenderTarget(),T=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ur),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=d!==Ns&&this.type===Ns,H=d===Ns&&this.type!==Ns;for(let q=0,X=b.length;q<X;q++){const $=b[q],Y=$.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);const re=Y.getFrameExtents();if(i.multiply(re),r.copy(Y.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/re.x),i.x=r.x*re.x,Y.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/re.y),i.y=r.y*re.y,Y.mapSize.y=r.y)),Y.map===null||k===!0||H===!0){const de=this.type!==Ns?{minFilter:ri,magFilter:ri}:{};Y.map!==null&&Y.map.dispose(),Y.map=new dr(i.x,i.y,de),Y.map.texture.name=$.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();const he=Y.getViewportCount();for(let de=0;de<he;de++){const ke=Y.getViewport(de);o.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),N.viewport(o),Y.updateMatrices($,de),n=Y.getFrustum(),v(E,P,Y.camera,$,this.type)}Y.isPointLightShadow!==!0&&this.type===Ns&&w(Y,P),Y.needsUpdate=!1}d=this.type,g.needsUpdate=!1,s.setRenderTarget(A,T,z)};function w(b,E){const P=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new dr(i.x,i.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,P,h,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,P,m,_,null)}function y(b,E,P,A){let T=null;const z=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(z!==void 0)T=z;else if(T=P.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=T.uuid,k=E.uuid;let H=l[N];H===void 0&&(H={},l[N]=H);let q=H[k];q===void 0&&(q=T.clone(),H[k]=q,E.addEventListener("dispose",R)),T=q}if(T.visible=E.visible,T.wireframe=E.wireframe,A===Ns?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:f[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=s.properties.get(T);N.light=P}return T}function v(b,E,P,A,T){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Ns)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const k=e.update(b),H=b.material;if(Array.isArray(H)){const q=k.groups;for(let X=0,$=q.length;X<$;X++){const Y=q[X],re=H[Y.materialIndex];if(re&&re.visible){const he=y(b,re,A,T);b.onBeforeShadow(s,b,E,P,k,he,Y),s.renderBufferDirect(P,null,k,he,b,Y),b.onAfterShadow(s,b,E,P,k,he,Y)}}}else if(H.visible){const q=y(b,H,A,T);b.onBeforeShadow(s,b,E,P,k,q,null),s.renderBufferDirect(P,null,k,q,b,null),b.onAfterShadow(s,b,E,P,k,q,null)}}const N=b.children;for(let k=0,H=N.length;k<H;k++)v(N[k],E,P,A,T)}function R(b){b.target.removeEventListener("dispose",R);for(const P in l){const A=l[P],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const q2={[Fu]:ku,[zu]:Hu,[Ou]:Vu,[Po]:Bu,[ku]:Fu,[Hu]:zu,[Vu]:Ou,[Bu]:Po};function Y2(s,e){function t(){let j=!1;const Ne=new Wt;let ue=null;const Ie=new Wt(0,0,0,0);return{setMask:function(Je){ue!==Je&&!j&&(s.colorMask(Je,Je,Je,Je),ue=Je)},setLocked:function(Je){j=Je},setClear:function(Je,Ye,ct,At,qt){qt===!0&&(Je*=At,Ye*=At,ct*=At),Ne.set(Je,Ye,ct,At),Ie.equals(Ne)===!1&&(s.clearColor(Je,Ye,ct,At),Ie.copy(Ne))},reset:function(){j=!1,ue=null,Ie.set(-1,0,0,0)}}}function n(){let j=!1,Ne=!1,ue=null,Ie=null,Je=null;return{setReversed:function(Ye){if(Ne!==Ye){const ct=e.get("EXT_clip_control");Ne?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);const At=Je;Je=null,this.setClear(At)}Ne=Ye},getReversed:function(){return Ne},setTest:function(Ye){Ye?se(s.DEPTH_TEST):M(s.DEPTH_TEST)},setMask:function(Ye){ue!==Ye&&!j&&(s.depthMask(Ye),ue=Ye)},setFunc:function(Ye){if(Ne&&(Ye=q2[Ye]),Ie!==Ye){switch(Ye){case Fu:s.depthFunc(s.NEVER);break;case ku:s.depthFunc(s.ALWAYS);break;case zu:s.depthFunc(s.LESS);break;case Po:s.depthFunc(s.LEQUAL);break;case Ou:s.depthFunc(s.EQUAL);break;case Bu:s.depthFunc(s.GEQUAL);break;case Hu:s.depthFunc(s.GREATER);break;case Vu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ie=Ye}},setLocked:function(Ye){j=Ye},setClear:function(Ye){Je!==Ye&&(Ne&&(Ye=1-Ye),s.clearDepth(Ye),Je=Ye)},reset:function(){j=!1,ue=null,Ie=null,Je=null,Ne=!1}}}function i(){let j=!1,Ne=null,ue=null,Ie=null,Je=null,Ye=null,ct=null,At=null,qt=null;return{setTest:function(Ct){j||(Ct?se(s.STENCIL_TEST):M(s.STENCIL_TEST))},setMask:function(Ct){Ne!==Ct&&!j&&(s.stencilMask(Ct),Ne=Ct)},setFunc:function(Ct,St,Dt){(ue!==Ct||Ie!==St||Je!==Dt)&&(s.stencilFunc(Ct,St,Dt),ue=Ct,Ie=St,Je=Dt)},setOp:function(Ct,St,Dt){(Ye!==Ct||ct!==St||At!==Dt)&&(s.stencilOp(Ct,St,Dt),Ye=Ct,ct=St,At=Dt)},setLocked:function(Ct){j=Ct},setClear:function(Ct){qt!==Ct&&(s.clearStencil(Ct),qt=Ct)},reset:function(){j=!1,Ne=null,ue=null,Ie=null,Je=null,Ye=null,ct=null,At=null,qt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,m=[],x=null,_=!1,g=null,d=null,w=null,y=null,v=null,R=null,b=null,E=new gt(0,0,0),P=0,A=!1,T=null,z=null,N=null,k=null,H=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,$=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=$>=2);let re=null,he={};const de=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),He=new Wt().fromArray(de),ce=new Wt().fromArray(ke);function Me(j,Ne,ue,Ie){const Je=new Uint8Array(4),Ye=s.createTexture();s.bindTexture(j,Ye),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<ue;ct++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(Ne,0,s.RGBA,1,1,Ie,0,s.RGBA,s.UNSIGNED_BYTE,Je):s.texImage2D(Ne+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Je);return Ye}const ee={};ee[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(s.DEPTH_TEST),o.setFunc(Po),ae(!1),ze(jh),se(s.CULL_FACE),V(ur);function se(j){u[j]!==!0&&(s.enable(j),u[j]=!0)}function M(j){u[j]!==!1&&(s.disable(j),u[j]=!1)}function Be(j,Ne){return f[j]!==Ne?(s.bindFramebuffer(j,Ne),f[j]=Ne,j===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Ne),j===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Ne),!0):!1}function D(j,Ne){let ue=m,Ie=!1;if(j){ue=h.get(Ne),ue===void 0&&(ue=[],h.set(Ne,ue));const Je=j.textures;if(ue.length!==Je.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let Ye=0,ct=Je.length;Ye<ct;Ye++)ue[Ye]=s.COLOR_ATTACHMENT0+Ye;ue.length=Je.length,Ie=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,Ie=!0);Ie&&s.drawBuffers(ue)}function Xe(j){return x!==j?(s.useProgram(j),x=j,!0):!1}const me={[Sr]:s.FUNC_ADD,[Pm]:s.FUNC_SUBTRACT,[Lm]:s.FUNC_REVERSE_SUBTRACT};me[Im]=s.MIN,me[Dm]=s.MAX;const S={[Nm]:s.ZERO,[Um]:s.ONE,[Fm]:s.SRC_COLOR,[Nu]:s.SRC_ALPHA,[Vm]:s.SRC_ALPHA_SATURATE,[Bm]:s.DST_COLOR,[zm]:s.DST_ALPHA,[km]:s.ONE_MINUS_SRC_COLOR,[Uu]:s.ONE_MINUS_SRC_ALPHA,[Hm]:s.ONE_MINUS_DST_COLOR,[Om]:s.ONE_MINUS_DST_ALPHA,[Gm]:s.CONSTANT_COLOR,[Wm]:s.ONE_MINUS_CONSTANT_COLOR,[Xm]:s.CONSTANT_ALPHA,[qm]:s.ONE_MINUS_CONSTANT_ALPHA};function V(j,Ne,ue,Ie,Je,Ye,ct,At,qt,Ct){if(j===ur){_===!0&&(M(s.BLEND),_=!1);return}if(_===!1&&(se(s.BLEND),_=!0),j!==Cm){if(j!==g||Ct!==A){if((d!==Sr||v!==Sr)&&(s.blendEquation(s.FUNC_ADD),d=Sr,v=Sr),Ct)switch(j){case So:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Na:s.blendFunc(s.ONE,s.ONE);break;case $h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case So:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Na:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}w=null,y=null,R=null,b=null,E.set(0,0,0),P=0,g=j,A=Ct}return}Je=Je||Ne,Ye=Ye||ue,ct=ct||Ie,(Ne!==d||Je!==v)&&(s.blendEquationSeparate(me[Ne],me[Je]),d=Ne,v=Je),(ue!==w||Ie!==y||Ye!==R||ct!==b)&&(s.blendFuncSeparate(S[ue],S[Ie],S[Ye],S[ct]),w=ue,y=Ie,R=Ye,b=ct),(At.equals(E)===!1||qt!==P)&&(s.blendColor(At.r,At.g,At.b,qt),E.copy(At),P=qt),g=j,A=!1}function xe(j,Ne){j.side===bi?M(s.CULL_FACE):se(s.CULL_FACE);let ue=j.side===si;Ne&&(ue=!ue),ae(ue),j.blending===So&&j.transparent===!1?V(ur):V(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);const Ie=j.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),$e(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):M(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(j){T!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),T=j)}function ze(j){j!==Am?(se(s.CULL_FACE),j!==z&&(j===jh?s.cullFace(s.BACK):j===Rm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):M(s.CULL_FACE),z=j}function Se(j){j!==N&&(X&&s.lineWidth(j),N=j)}function $e(j,Ne,ue){j?(se(s.POLYGON_OFFSET_FILL),(k!==Ne||H!==ue)&&(s.polygonOffset(Ne,ue),k=Ne,H=ue)):M(s.POLYGON_OFFSET_FILL)}function oe(j){j?se(s.SCISSOR_TEST):M(s.SCISSOR_TEST)}function U(j){j===void 0&&(j=s.TEXTURE0+q-1),re!==j&&(s.activeTexture(j),re=j)}function I(j,Ne,ue){ue===void 0&&(re===null?ue=s.TEXTURE0+q-1:ue=re);let Ie=he[ue];Ie===void 0&&(Ie={type:void 0,texture:void 0},he[ue]=Ie),(Ie.type!==j||Ie.texture!==Ne)&&(re!==ue&&(s.activeTexture(ue),re=ue),s.bindTexture(j,Ne||ee[j]),Ie.type=j,Ie.texture=Ne)}function Z(){const j=he[re];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function pe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function we(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function qe(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function We(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function K(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ye(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function W(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(j){He.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),He.copy(j))}function fe(j){ce.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),ce.copy(j))}function Fe(j,Ne){let ue=l.get(Ne);ue===void 0&&(ue=new WeakMap,l.set(Ne,ue));let Ie=ue.get(j);Ie===void 0&&(Ie=s.getUniformBlockIndex(Ne,j.name),ue.set(j,Ie))}function Ve(j,Ne){const Ie=l.get(Ne).get(j);c.get(Ne)!==Ie&&(s.uniformBlockBinding(Ne,Ie,j.__bindingPointIndex),c.set(Ne,Ie))}function Ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},re=null,he={},f={},h=new WeakMap,m=[],x=null,_=!1,g=null,d=null,w=null,y=null,v=null,R=null,b=null,E=new gt(0,0,0),P=0,A=!1,T=null,z=null,N=null,k=null,H=null,He.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:M,bindFramebuffer:Be,drawBuffers:D,useProgram:Xe,setBlending:V,setMaterial:xe,setFlipSided:ae,setCullFace:ze,setLineWidth:Se,setPolygonOffset:$e,setScissorTest:oe,activeTexture:U,bindTexture:I,unbindTexture:Z,compressedTexImage2D:pe,compressedTexImage3D:Re,texImage2D:ye,texImage3D:W,updateUBOMapping:Fe,uniformBlockBinding:Ve,texStorage2D:We,texStorage3D:K,texSubImage2D:we,texSubImage3D:qe,compressedTexSubImage2D:Oe,compressedTexSubImage3D:_e,scissor:Q,viewport:fe,reset:Ke}}function j2(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,I){return m?new OffscreenCanvas(U,I):za("canvas")}function _(U,I,Z){let pe=1;const Re=oe(U);if((Re.width>Z||Re.height>Z)&&(pe=Z/Math.max(Re.width,Re.height)),pe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const we=Math.floor(pe*Re.width),qe=Math.floor(pe*Re.height);f===void 0&&(f=x(we,qe));const Oe=I?x(we,qe):f;return Oe.width=we,Oe.height=qe,Oe.getContext("2d").drawImage(U,0,0,we,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Re.width+"x"+Re.height+") to ("+we+"x"+qe+")."),Oe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Re.width+"x"+Re.height+")."),U;return U}function g(U){return U.generateMipmaps}function d(U){s.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(U,I,Z,pe,Re=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let we=I;if(I===s.RED&&(Z===s.FLOAT&&(we=s.R32F),Z===s.HALF_FLOAT&&(we=s.R16F),Z===s.UNSIGNED_BYTE&&(we=s.R8)),I===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.R8UI),Z===s.UNSIGNED_SHORT&&(we=s.R16UI),Z===s.UNSIGNED_INT&&(we=s.R32UI),Z===s.BYTE&&(we=s.R8I),Z===s.SHORT&&(we=s.R16I),Z===s.INT&&(we=s.R32I)),I===s.RG&&(Z===s.FLOAT&&(we=s.RG32F),Z===s.HALF_FLOAT&&(we=s.RG16F),Z===s.UNSIGNED_BYTE&&(we=s.RG8)),I===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.RG8UI),Z===s.UNSIGNED_SHORT&&(we=s.RG16UI),Z===s.UNSIGNED_INT&&(we=s.RG32UI),Z===s.BYTE&&(we=s.RG8I),Z===s.SHORT&&(we=s.RG16I),Z===s.INT&&(we=s.RG32I)),I===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(we=s.RGB16UI),Z===s.UNSIGNED_INT&&(we=s.RGB32UI),Z===s.BYTE&&(we=s.RGB8I),Z===s.SHORT&&(we=s.RGB16I),Z===s.INT&&(we=s.RGB32I)),I===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(we=s.RGBA16UI),Z===s.UNSIGNED_INT&&(we=s.RGBA32UI),Z===s.BYTE&&(we=s.RGBA8I),Z===s.SHORT&&(we=s.RGBA16I),Z===s.INT&&(we=s.RGBA32I)),I===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(we=s.RGB9_E5),I===s.RGBA){const qe=Re?al:jt.getTransfer(pe);Z===s.FLOAT&&(we=s.RGBA32F),Z===s.HALF_FLOAT&&(we=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(we=qe===dn?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(we=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(we=s.RGB5_A1)}return(we===s.R16F||we===s.R32F||we===s.RG16F||we===s.RG32F||we===s.RGBA16F||we===s.RGBA32F)&&e.get("EXT_color_buffer_float"),we}function v(U,I){let Z;return U?I===null||I===Cr||I===Do?Z=s.DEPTH24_STENCIL8:I===Ki?Z=s.DEPTH32F_STENCIL8:I===Ua&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Cr||I===Do?Z=s.DEPTH_COMPONENT24:I===Ki?Z=s.DEPTH_COMPONENT32F:I===Ua&&(Z=s.DEPTH_COMPONENT16),Z}function R(U,I){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==ri&&U.minFilter!==di?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function b(U){const I=U.target;I.removeEventListener("dispose",b),P(I),I.isVideoTexture&&u.delete(I)}function E(U){const I=U.target;I.removeEventListener("dispose",E),T(I)}function P(U){const I=n.get(U);if(I.__webglInit===void 0)return;const Z=U.source,pe=h.get(Z);if(pe){const Re=pe[I.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&A(U),Object.keys(pe).length===0&&h.delete(Z)}n.remove(U)}function A(U){const I=n.get(U);s.deleteTexture(I.__webglTexture);const Z=U.source,pe=h.get(Z);delete pe[I.__cacheKey],o.memory.textures--}function T(U){const I=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(I.__webglFramebuffer[pe]))for(let Re=0;Re<I.__webglFramebuffer[pe].length;Re++)s.deleteFramebuffer(I.__webglFramebuffer[pe][Re]);else s.deleteFramebuffer(I.__webglFramebuffer[pe]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[pe])}else{if(Array.isArray(I.__webglFramebuffer))for(let pe=0;pe<I.__webglFramebuffer.length;pe++)s.deleteFramebuffer(I.__webglFramebuffer[pe]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let pe=0;pe<I.__webglColorRenderbuffer.length;pe++)I.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[pe]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}const Z=U.textures;for(let pe=0,Re=Z.length;pe<Re;pe++){const we=n.get(Z[pe]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(Z[pe])}n.remove(U)}let z=0;function N(){z=0}function k(){const U=z;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),z+=1,U}function H(U){const I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function q(U,I){const Z=n.get(U);if(U.isVideoTexture&&Se(U),U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){const pe=U.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(Z,U,I);return}}t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+I)}function X(U,I){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){ce(Z,U,I);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+I)}function $(U,I){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){ce(Z,U,I);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+I)}function Y(U,I){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){Me(Z,U,I);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+I)}const re={[ds]:s.REPEAT,[cr]:s.CLAMP_TO_EDGE,[ol]:s.MIRRORED_REPEAT},he={[ri]:s.NEAREST,[Xp]:s.NEAREST_MIPMAP_NEAREST,[Ea]:s.NEAREST_MIPMAP_LINEAR,[di]:s.LINEAR,[Zc]:s.LINEAR_MIPMAP_NEAREST,[Fs]:s.LINEAR_MIPMAP_LINEAR},de={[cg]:s.NEVER,[pg]:s.ALWAYS,[lg]:s.LESS,[i0]:s.LEQUAL,[ug]:s.EQUAL,[dg]:s.GEQUAL,[fg]:s.GREATER,[hg]:s.NOTEQUAL};function ke(U,I){if(I.type===Ki&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===di||I.magFilter===Zc||I.magFilter===Ea||I.magFilter===Fs||I.minFilter===di||I.minFilter===Zc||I.minFilter===Ea||I.minFilter===Fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,re[I.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,re[I.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,re[I.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,he[I.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,he[I.minFilter]),I.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,de[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===ri||I.minFilter!==Ea&&I.minFilter!==Fs||I.type===Ki&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function He(U,I){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",b));const pe=I.source;let Re=h.get(pe);Re===void 0&&(Re={},h.set(pe,Re));const we=H(I);if(we!==U.__cacheKey){Re[we]===void 0&&(Re[we]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),Re[we].usedTimes++;const qe=Re[U.__cacheKey];qe!==void 0&&(Re[U.__cacheKey].usedTimes--,qe.usedTimes===0&&A(I)),U.__cacheKey=we,U.__webglTexture=Re[we].texture}return Z}function ce(U,I,Z){let pe=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(pe=s.TEXTURE_3D);const Re=He(U,I),we=I.source;t.bindTexture(pe,U.__webglTexture,s.TEXTURE0+Z);const qe=n.get(we);if(we.version!==qe.__version||Re===!0){t.activeTexture(s.TEXTURE0+Z);const Oe=jt.getPrimaries(jt.workingColorSpace),_e=I.colorSpace===ar?null:jt.getPrimaries(I.colorSpace),We=I.colorSpace===ar||Oe===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let K=_(I.image,!1,i.maxTextureSize);K=$e(I,K);const ye=r.convert(I.format,I.colorSpace),W=r.convert(I.type);let Q=y(I.internalFormat,ye,W,I.colorSpace,I.isVideoTexture);ke(pe,I);let fe;const Fe=I.mipmaps,Ve=I.isVideoTexture!==!0,Ke=qe.__version===void 0||Re===!0,j=we.dataReady,Ne=R(I,K);if(I.isDepthTexture)Q=v(I.format===No,I.type),Ke&&(Ve?t.texStorage2D(s.TEXTURE_2D,1,Q,K.width,K.height):t.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,ye,W,null));else if(I.isDataTexture)if(Fe.length>0){Ve&&Ke&&t.texStorage2D(s.TEXTURE_2D,Ne,Q,Fe[0].width,Fe[0].height);for(let ue=0,Ie=Fe.length;ue<Ie;ue++)fe=Fe[ue],Ve?j&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,fe.width,fe.height,ye,W,fe.data):t.texImage2D(s.TEXTURE_2D,ue,Q,fe.width,fe.height,0,ye,W,fe.data);I.generateMipmaps=!1}else Ve?(Ke&&t.texStorage2D(s.TEXTURE_2D,Ne,Q,K.width,K.height),j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,K.width,K.height,ye,W,K.data)):t.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,ye,W,K.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ve&&Ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,Q,Fe[0].width,Fe[0].height,K.depth);for(let ue=0,Ie=Fe.length;ue<Ie;ue++)if(fe=Fe[ue],I.format!==ki)if(ye!==null)if(Ve){if(j)if(I.layerUpdates.size>0){const Je=Yd(fe.width,fe.height,I.format,I.type);for(const Ye of I.layerUpdates){const ct=fe.data.subarray(Ye*Je/fe.data.BYTES_PER_ELEMENT,(Ye+1)*Je/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,Ye,fe.width,fe.height,1,ye,ct)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,fe.width,fe.height,K.depth,ye,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,Q,fe.width,fe.height,K.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?j&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,fe.width,fe.height,K.depth,ye,W,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,Q,fe.width,fe.height,K.depth,0,ye,W,fe.data)}else{Ve&&Ke&&t.texStorage2D(s.TEXTURE_2D,Ne,Q,Fe[0].width,Fe[0].height);for(let ue=0,Ie=Fe.length;ue<Ie;ue++)fe=Fe[ue],I.format!==ki?ye!==null?Ve?j&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,fe.width,fe.height,ye,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,Q,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?j&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,fe.width,fe.height,ye,W,fe.data):t.texImage2D(s.TEXTURE_2D,ue,Q,fe.width,fe.height,0,ye,W,fe.data)}else if(I.isDataArrayTexture)if(Ve){if(Ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,Q,K.width,K.height,K.depth),j)if(I.layerUpdates.size>0){const ue=Yd(K.width,K.height,I.format,I.type);for(const Ie of I.layerUpdates){const Je=K.data.subarray(Ie*ue/K.data.BYTES_PER_ELEMENT,(Ie+1)*ue/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ie,K.width,K.height,1,ye,W,Je)}I.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ye,W,K.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,ye,W,K.data);else if(I.isData3DTexture)Ve?(Ke&&t.texStorage3D(s.TEXTURE_3D,Ne,Q,K.width,K.height,K.depth),j&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ye,W,K.data)):t.texImage3D(s.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,ye,W,K.data);else if(I.isFramebufferTexture){if(Ke)if(Ve)t.texStorage2D(s.TEXTURE_2D,Ne,Q,K.width,K.height);else{let ue=K.width,Ie=K.height;for(let Je=0;Je<Ne;Je++)t.texImage2D(s.TEXTURE_2D,Je,Q,ue,Ie,0,ye,W,null),ue>>=1,Ie>>=1}}else if(Fe.length>0){if(Ve&&Ke){const ue=oe(Fe[0]);t.texStorage2D(s.TEXTURE_2D,Ne,Q,ue.width,ue.height)}for(let ue=0,Ie=Fe.length;ue<Ie;ue++)fe=Fe[ue],Ve?j&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ye,W,fe):t.texImage2D(s.TEXTURE_2D,ue,Q,ye,W,fe);I.generateMipmaps=!1}else if(Ve){if(Ke){const ue=oe(K);t.texStorage2D(s.TEXTURE_2D,Ne,Q,ue.width,ue.height)}j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,W,K)}else t.texImage2D(s.TEXTURE_2D,0,Q,ye,W,K);g(I)&&d(pe),qe.__version=we.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function Me(U,I,Z){if(I.image.length!==6)return;const pe=He(U,I),Re=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+Z);const we=n.get(Re);if(Re.version!==we.__version||pe===!0){t.activeTexture(s.TEXTURE0+Z);const qe=jt.getPrimaries(jt.workingColorSpace),Oe=I.colorSpace===ar?null:jt.getPrimaries(I.colorSpace),_e=I.colorSpace===ar||qe===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const We=I.isCompressedTexture||I.image[0].isCompressedTexture,K=I.image[0]&&I.image[0].isDataTexture,ye=[];for(let Ie=0;Ie<6;Ie++)!We&&!K?ye[Ie]=_(I.image[Ie],!0,i.maxCubemapSize):ye[Ie]=K?I.image[Ie].image:I.image[Ie],ye[Ie]=$e(I,ye[Ie]);const W=ye[0],Q=r.convert(I.format,I.colorSpace),fe=r.convert(I.type),Fe=y(I.internalFormat,Q,fe,I.colorSpace),Ve=I.isVideoTexture!==!0,Ke=we.__version===void 0||pe===!0,j=Re.dataReady;let Ne=R(I,W);ke(s.TEXTURE_CUBE_MAP,I);let ue;if(We){Ve&&Ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,Fe,W.width,W.height);for(let Ie=0;Ie<6;Ie++){ue=ye[Ie].mipmaps;for(let Je=0;Je<ue.length;Je++){const Ye=ue[Je];I.format!==ki?Q!==null?Ve?j&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Je,0,0,Ye.width,Ye.height,Q,Ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Je,Fe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Je,0,0,Ye.width,Ye.height,Q,fe,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Je,Fe,Ye.width,Ye.height,0,Q,fe,Ye.data)}}}else{if(ue=I.mipmaps,Ve&&Ke){ue.length>0&&Ne++;const Ie=oe(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,Fe,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(K){Ve?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ye[Ie].width,ye[Ie].height,Q,fe,ye[Ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Fe,ye[Ie].width,ye[Ie].height,0,Q,fe,ye[Ie].data);for(let Je=0;Je<ue.length;Je++){const ct=ue[Je].image[Ie].image;Ve?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Je+1,0,0,ct.width,ct.height,Q,fe,ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Je+1,Fe,ct.width,ct.height,0,Q,fe,ct.data)}}else{Ve?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Q,fe,ye[Ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Fe,Q,fe,ye[Ie]);for(let Je=0;Je<ue.length;Je++){const Ye=ue[Je];Ve?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Je+1,0,0,Q,fe,Ye.image[Ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Je+1,Fe,Q,fe,Ye.image[Ie])}}}g(I)&&d(s.TEXTURE_CUBE_MAP),we.__version=Re.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function ee(U,I,Z,pe,Re,we){const qe=r.convert(Z.format,Z.colorSpace),Oe=r.convert(Z.type),_e=y(Z.internalFormat,qe,Oe,Z.colorSpace),We=n.get(I),K=n.get(Z);if(K.__renderTarget=I,!We.__hasExternalTextures){const ye=Math.max(1,I.width>>we),W=Math.max(1,I.height>>we);Re===s.TEXTURE_3D||Re===s.TEXTURE_2D_ARRAY?t.texImage3D(Re,we,_e,ye,W,I.depth,0,qe,Oe,null):t.texImage2D(Re,we,_e,ye,W,0,qe,Oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),ze(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,Re,K.__webglTexture,0,ae(I)):(Re===s.TEXTURE_2D||Re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,Re,K.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(U,I,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,U),I.depthBuffer){const pe=I.depthTexture,Re=pe&&pe.isDepthTexture?pe.type:null,we=v(I.stencilBuffer,Re),qe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=ae(I);ze(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe,we,I.width,I.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,we,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,we,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,qe,s.RENDERBUFFER,U)}else{const pe=I.textures;for(let Re=0;Re<pe.length;Re++){const we=pe[Re],qe=r.convert(we.format,we.colorSpace),Oe=r.convert(we.type),_e=y(we.internalFormat,qe,Oe,we.colorSpace),We=ae(I);Z&&ze(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,We,_e,I.width,I.height):ze(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We,_e,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,_e,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function M(U,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=n.get(I.depthTexture);pe.__renderTarget=I,(!pe.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),q(I.depthTexture,0);const Re=pe.__webglTexture,we=ae(I);if(I.depthTexture.format===Eo)ze(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Re,0,we):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Re,0);else if(I.depthTexture.format===No)ze(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Re,0,we):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Re,0);else throw new Error("Unknown depthTexture format")}function Be(U){const I=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){const pe=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),pe){const Re=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,pe.removeEventListener("dispose",Re)};pe.addEventListener("dispose",Re),I.__depthDisposeCallback=Re}I.__boundDepthTexture=pe}if(U.depthTexture&&!I.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");M(I.__webglFramebuffer,U)}else if(Z){I.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[pe]),I.__webglDepthbuffer[pe]===void 0)I.__webglDepthbuffer[pe]=s.createRenderbuffer(),se(I.__webglDepthbuffer[pe],U,!1);else{const Re=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=I.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,we)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),se(I.__webglDepthbuffer,U,!1);else{const pe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function D(U,I,Z){const pe=n.get(U);I!==void 0&&ee(pe.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Be(U)}function Xe(U){const I=U.texture,Z=n.get(U),pe=n.get(I);U.addEventListener("dispose",E);const Re=U.textures,we=U.isWebGLCubeRenderTarget===!0,qe=Re.length>1;if(qe||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=I.version,o.memory.textures++),we){Z.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(I.mipmaps&&I.mipmaps.length>0){Z.__webglFramebuffer[Oe]=[];for(let _e=0;_e<I.mipmaps.length;_e++)Z.__webglFramebuffer[Oe][_e]=s.createFramebuffer()}else Z.__webglFramebuffer[Oe]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Oe=0;Oe<I.mipmaps.length;Oe++)Z.__webglFramebuffer[Oe]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(qe)for(let Oe=0,_e=Re.length;Oe<_e;Oe++){const We=n.get(Re[Oe]);We.__webglTexture===void 0&&(We.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&ze(U)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Oe=0;Oe<Re.length;Oe++){const _e=Re[Oe];Z.__webglColorRenderbuffer[Oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Oe]);const We=r.convert(_e.format,_e.colorSpace),K=r.convert(_e.type),ye=y(_e.internalFormat,We,K,_e.colorSpace,U.isXRRenderTarget===!0),W=ae(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,W,ye,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),se(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),ke(s.TEXTURE_CUBE_MAP,I);for(let Oe=0;Oe<6;Oe++)if(I.mipmaps&&I.mipmaps.length>0)for(let _e=0;_e<I.mipmaps.length;_e++)ee(Z.__webglFramebuffer[Oe][_e],U,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_e);else ee(Z.__webglFramebuffer[Oe],U,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);g(I)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Oe=0,_e=Re.length;Oe<_e;Oe++){const We=Re[Oe],K=n.get(We);t.bindTexture(s.TEXTURE_2D,K.__webglTexture),ke(s.TEXTURE_2D,We),ee(Z.__webglFramebuffer,U,We,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,0),g(We)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let Oe=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Oe=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Oe,pe.__webglTexture),ke(Oe,I),I.mipmaps&&I.mipmaps.length>0)for(let _e=0;_e<I.mipmaps.length;_e++)ee(Z.__webglFramebuffer[_e],U,I,s.COLOR_ATTACHMENT0,Oe,_e);else ee(Z.__webglFramebuffer,U,I,s.COLOR_ATTACHMENT0,Oe,0);g(I)&&d(Oe),t.unbindTexture()}U.depthBuffer&&Be(U)}function me(U){const I=U.textures;for(let Z=0,pe=I.length;Z<pe;Z++){const Re=I[Z];if(g(Re)){const we=w(U),qe=n.get(Re).__webglTexture;t.bindTexture(we,qe),d(we),t.unbindTexture()}}}const S=[],V=[];function xe(U){if(U.samples>0){if(ze(U)===!1){const I=U.textures,Z=U.width,pe=U.height;let Re=s.COLOR_BUFFER_BIT;const we=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,qe=n.get(U),Oe=I.length>1;if(Oe)for(let _e=0;_e<I.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let _e=0;_e<I.length;_e++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Re|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Re|=s.STENCIL_BUFFER_BIT)),Oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,qe.__webglColorRenderbuffer[_e]);const We=n.get(I[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,We,0)}s.blitFramebuffer(0,0,Z,pe,0,0,Z,pe,Re,s.NEAREST),c===!0&&(S.length=0,V.length=0,S.push(s.COLOR_ATTACHMENT0+_e),U.depthBuffer&&U.resolveDepthBuffer===!1&&(S.push(we),V.push(we),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,S))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Oe)for(let _e=0;_e<I.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,qe.__webglColorRenderbuffer[_e]);const We=n.get(I[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,We,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const I=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function ae(U){return Math.min(i.maxSamples,U.samples)}function ze(U){const I=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Se(U){const I=o.render.frame;u.get(U)!==I&&(u.set(U,I),U.update())}function $e(U,I){const Z=U.colorSpace,pe=U.format,Re=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==oi&&Z!==ar&&(jt.getTransfer(Z)===dn?(pe!==ki||Re!==ps)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),I}function oe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=Y,this.rebindTextures=D,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ze}function $2(s,e){function t(n,i=ar){let r;const o=jt.getTransfer(i);if(n===ps)return s.UNSIGNED_BYTE;if(n===kf)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zf)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qp)return s.BYTE;if(n===Yp)return s.SHORT;if(n===Ua)return s.UNSIGNED_SHORT;if(n===Ff)return s.INT;if(n===Cr)return s.UNSIGNED_INT;if(n===Ki)return s.FLOAT;if(n===Ho)return s.HALF_FLOAT;if(n===$p)return s.ALPHA;if(n===Kp)return s.RGB;if(n===ki)return s.RGBA;if(n===Zp)return s.LUMINANCE;if(n===Jp)return s.LUMINANCE_ALPHA;if(n===Eo)return s.DEPTH_COMPONENT;if(n===No)return s.DEPTH_STENCIL;if(n===hl)return s.RED;if(n===Of)return s.RED_INTEGER;if(n===Qp)return s.RG;if(n===Bf)return s.RG_INTEGER;if(n===Hf)return s.RGBA_INTEGER;if(n===Jc||n===Qc||n===el||n===tl)if(o===dn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qu||n===Yu||n===ju||n===$u)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ju)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$u)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ku||n===Zu||n===Ju)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ku||n===Zu)return o===dn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ju)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qu||n===ef||n===tf||n===nf||n===sf||n===rf||n===of||n===af||n===cf||n===lf||n===uf||n===ff||n===hf||n===df)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ef)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===of)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===af)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ff)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===df)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===pf||n===mf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return o===dn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===e0||n===gf||n===xf||n===vf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Do?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const K2={type:"move"};class wu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),d=this._getHandJoint(l,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&h>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K2)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Q2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Sn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Nn({vertexShader:Z2,fragmentShader:J2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eM extends Vo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,m=null,x=null;const _=new Q2,g=t.getContextAttributes();let d=null,w=null;const y=[],v=[],R=new Qe;let b=null;const E=new Vn;E.viewport=new Wt;const P=new Vn;P.viewport=new Wt;const A=[E,P],T=new ux;let z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Me=y[ce];return Me===void 0&&(Me=new wu,y[ce]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(ce){let Me=y[ce];return Me===void 0&&(Me=new wu,y[ce]=Me),Me.getGripSpace()},this.getHand=function(ce){let Me=y[ce];return Me===void 0&&(Me=new wu,y[ce]=Me),Me.getHandSpace()};function k(ce){const Me=v.indexOf(ce.inputSource);if(Me===-1)return;const ee=y[Me];ee!==void 0&&(ee.update(ce.inputSource,ce.frame,l||o),ee.dispatchEvent({type:ce.type,data:ce.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",q);for(let ce=0;ce<y.length;ce++){const Me=v[ce];Me!==null&&(v[ce]=null,y[ce].disconnect(Me))}z=null,N=null,_.reset(),e.setRenderTarget(d),m=null,h=null,f=null,i=null,w=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ce){l=ce},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(ce){if(i=ce,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,se=null,M=null;g.depth&&(M=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?No:Eo,se=g.stencil?Do:Cr);const Be={colorFormat:t.RGBA8,depthFormat:M,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(Be),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new dr(h.textureWidth,h.textureHeight,{format:ki,type:ps,depthTexture:new v0(h.textureWidth,h.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new dr(m.framebufferWidth,m.framebufferHeight,{format:ki,type:ps,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),He.setContext(i),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(ce){for(let Me=0;Me<ce.removed.length;Me++){const ee=ce.removed[Me],se=v.indexOf(ee);se>=0&&(v[se]=null,y[se].disconnect(ee))}for(let Me=0;Me<ce.added.length;Me++){const ee=ce.added[Me];let se=v.indexOf(ee);if(se===-1){for(let Be=0;Be<y.length;Be++)if(Be>=v.length){v.push(ee),se=Be;break}else if(v[Be]===null){v[Be]=ee,se=Be;break}if(se===-1)break}const M=y[se];M&&M.connect(ee)}}const X=new O,$=new O;function Y(ce,Me,ee){X.setFromMatrixPosition(Me.matrixWorld),$.setFromMatrixPosition(ee.matrixWorld);const se=X.distanceTo($),M=Me.projectionMatrix.elements,Be=ee.projectionMatrix.elements,D=M[14]/(M[10]-1),Xe=M[14]/(M[10]+1),me=(M[9]+1)/M[5],S=(M[9]-1)/M[5],V=(M[8]-1)/M[0],xe=(Be[8]+1)/Be[0],ae=D*V,ze=D*xe,Se=se/(-V+xe),$e=Se*-V;if(Me.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX($e),ce.translateZ(Se),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),M[10]===-1)ce.projectionMatrix.copy(Me.projectionMatrix),ce.projectionMatrixInverse.copy(Me.projectionMatrixInverse);else{const oe=D+Se,U=Xe+Se,I=ae-$e,Z=ze+(se-$e),pe=me*Xe/U*oe,Re=S*Xe/U*oe;ce.projectionMatrix.makePerspective(I,Z,pe,Re,oe,U),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function re(ce,Me){Me===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Me.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(i===null)return;let Me=ce.near,ee=ce.far;_.texture!==null&&(_.depthNear>0&&(Me=_.depthNear),_.depthFar>0&&(ee=_.depthFar)),T.near=P.near=E.near=Me,T.far=P.far=E.far=ee,(z!==T.near||N!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),z=T.near,N=T.far),E.layers.mask=ce.layers.mask|2,P.layers.mask=ce.layers.mask|4,T.layers.mask=E.layers.mask|P.layers.mask;const se=ce.parent,M=T.cameras;re(T,se);for(let Be=0;Be<M.length;Be++)re(M[Be],se);M.length===2?Y(T,E,P):T.projectionMatrix.copy(E.projectionMatrix),he(ce,T,se)};function he(ce,Me,ee){ee===null?ce.matrix.copy(Me.matrixWorld):(ce.matrix.copy(ee.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Me.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Me.projectionMatrix),ce.projectionMatrixInverse.copy(Me.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Uo*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(ce){c=ce,h!==null&&(h.fixedFoveation=ce),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ce)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)};let de=null;function ke(ce,Me){if(u=Me.getViewerPose(l||o),x=Me,u!==null){const ee=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let se=!1;ee.length!==T.cameras.length&&(T.cameras.length=0,se=!0);for(let Be=0;Be<ee.length;Be++){const D=ee[Be];let Xe=null;if(m!==null)Xe=m.getViewport(D);else{const S=f.getViewSubImage(h,D);Xe=S.viewport,Be===0&&(e.setRenderTargetTextures(w,S.colorTexture,h.ignoreDepthValues?void 0:S.depthStencilTexture),e.setRenderTarget(w))}let me=A[Be];me===void 0&&(me=new Vn,me.layers.enable(Be),me.viewport=new Wt,A[Be]=me),me.matrix.fromArray(D.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(D.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Be===0&&(T.matrix.copy(me.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),se===!0&&T.cameras.push(me)}const M=i.enabledFeatures;if(M&&M.includes("depth-sensing")){const Be=f.getDepthInformation(ee[0]);Be&&Be.isValid&&Be.texture&&_.init(e,Be,i.renderState)}}for(let ee=0;ee<y.length;ee++){const se=v[ee],M=y[ee];se!==null&&M!==void 0&&M.update(se,Me,l||o)}de&&de(ce,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),x=null}const He=new P0;He.setAnimationLoop(ke),this.setAnimationLoop=function(ce){de=ce},this.dispose=function(){}}}const _r=new Zi,tM=new yt;function nM(s,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,u0(s)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,w,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),u(g,d)):d.isMeshStandardMaterial?(r(g,d),h(g,d),d.isMeshPhysicalMaterial&&m(g,d,v)):d.isMeshMatcapMaterial?(r(g,d),x(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,w,y):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===si&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===si&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const w=e.get(d),y=w.envMap,v=w.envMapRotation;y&&(g.envMap.value=y,_r.copy(v),_r.x*=-1,_r.y*=-1,_r.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),g.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(_r)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,w,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*w,g.scale.value=y*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function h(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,w){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===si&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){const w=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function iM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){const v=y.program;n.uniformBlockBinding(w,v)}function l(w,y){let v=i[w.id];v===void 0&&(x(w),v=u(w),i[w.id]=v,w.addEventListener("dispose",g));const R=y.program;n.updateUBOMapping(w,R);const b=e.render.frame;r[w.id]!==b&&(h(w),r[w.id]=b)}function u(w){const y=f();w.__bindingPointIndex=y;const v=s.createBuffer(),R=w.__size,b=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const y=i[w.id],v=w.uniforms,R=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,E=v.length;b<E;b++){const P=Array.isArray(v[b])?v[b]:[v[b]];for(let A=0,T=P.length;A<T;A++){const z=P[A];if(m(z,b,A,R)===!0){const N=z.__offset,k=Array.isArray(z.value)?z.value:[z.value];let H=0;for(let q=0;q<k.length;q++){const X=k[q],$=_(X);typeof X=="number"||typeof X=="boolean"?(z.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,N+H,z.__data)):X.isMatrix3?(z.__data[0]=X.elements[0],z.__data[1]=X.elements[1],z.__data[2]=X.elements[2],z.__data[3]=0,z.__data[4]=X.elements[3],z.__data[5]=X.elements[4],z.__data[6]=X.elements[5],z.__data[7]=0,z.__data[8]=X.elements[6],z.__data[9]=X.elements[7],z.__data[10]=X.elements[8],z.__data[11]=0):(X.toArray(z.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(w,y,v,R){const b=w.value,E=y+"_"+v;if(R[E]===void 0)return typeof b=="number"||typeof b=="boolean"?R[E]=b:R[E]=b.clone(),!0;{const P=R[E];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return R[E]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function x(w){const y=w.uniforms;let v=0;const R=16;for(let E=0,P=y.length;E<P;E++){const A=Array.isArray(y[E])?y[E]:[y[E]];for(let T=0,z=A.length;T<z;T++){const N=A[T],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,q=k.length;H<q;H++){const X=k[H],$=_(X),Y=v%R,re=Y%$.boundary,he=Y+re;v+=re,he!==0&&R-he<$.storage&&(v+=R-he),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=$.storage}}}const b=v%R;return b>0&&(v+=R-b),w.__size=v,w.__cache={},this}function _(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function g(w){const y=w.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function d(){for(const w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}class sM{constructor(e={}){const{canvas:t=Ig(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),_=new Int32Array(4);let g=null,d=null;const w=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=En,this.toneMapping=fr,this.toneMappingExposure=1;const v=this;let R=!1,b=0,E=0,P=null,A=-1,T=null;const z=new Wt,N=new Wt;let k=null;const H=new gt(0);let q=0,X=t.width,$=t.height,Y=1,re=null,he=null;const de=new Wt(0,0,X,$),ke=new Wt(0,0,X,$);let He=!1;const ce=new dl;let Me=!1,ee=!1;this.transmissionResolutionScale=1;const se=new yt,M=new yt,Be=new O,D=new Wt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function S(){return P===null?Y:1}let V=n;function xe(B,ie){return t.getContext(B,ie)}try{const B={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Uf}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),V===null){const ie="webgl2";if(V=xe(ie,B),V===null)throw xe(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let ae,ze,Se,$e,oe,U,I,Z,pe,Re,we,qe,Oe,_e,We,K,ye,W,Q,fe,Fe,Ve,Ke,j;function Ne(){ae=new d_(V),ae.init(),Ve=new $2(V,ae),ze=new a_(V,ae,e,Ve),Se=new Y2(V,ae),ze.reverseDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),$e=new g_(V),oe=new N2,U=new j2(V,ae,Se,oe,ze,Ve,$e),I=new l_(v),Z=new h_(v),pe=new wx(V),Ke=new r_(V,pe),Re=new p_(V,pe,$e,Ke),we=new v_(V,Re,pe,$e),Q=new x_(V,ze,U),K=new c_(oe),qe=new D2(v,I,Z,ae,ze,Ke,K),Oe=new nM(v,oe),_e=new F2,We=new V2(ae),W=new s_(v,I,Z,Se,we,m,c),ye=new X2(v,we,ze),j=new iM(V,$e,ze,Se),fe=new o_(V,ae,$e),Fe=new m_(V,ae,$e),$e.programs=qe.programs,v.capabilities=ze,v.extensions=ae,v.properties=oe,v.renderLists=_e,v.shadowMap=ye,v.state=Se,v.info=$e}Ne();const ue=new eM(v,V);this.xr=ue,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const B=ae.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=ae.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(B){B!==void 0&&(Y=B,this.setSize(X,$,!1))},this.getSize=function(B){return B.set(X,$)},this.setSize=function(B,ie,J=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=B,$=ie,t.width=Math.floor(B*Y),t.height=Math.floor(ie*Y),J===!0&&(t.style.width=B+"px",t.style.height=ie+"px"),this.setViewport(0,0,B,ie)},this.getDrawingBufferSize=function(B){return B.set(X*Y,$*Y).floor()},this.setDrawingBufferSize=function(B,ie,J){X=B,$=ie,Y=J,t.width=Math.floor(B*J),t.height=Math.floor(ie*J),this.setViewport(0,0,B,ie)},this.getCurrentViewport=function(B){return B.copy(z)},this.getViewport=function(B){return B.copy(de)},this.setViewport=function(B,ie,J,Ae){B.isVector4?de.set(B.x,B.y,B.z,B.w):de.set(B,ie,J,Ae),Se.viewport(z.copy(de).multiplyScalar(Y).round())},this.getScissor=function(B){return B.copy(ke)},this.setScissor=function(B,ie,J,Ae){B.isVector4?ke.set(B.x,B.y,B.z,B.w):ke.set(B,ie,J,Ae),Se.scissor(N.copy(ke).multiplyScalar(Y).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(B){Se.setScissorTest(He=B)},this.setOpaqueSort=function(B){re=B},this.setTransparentSort=function(B){he=B},this.getClearColor=function(B){return B.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor.apply(W,arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha.apply(W,arguments)},this.clear=function(B=!0,ie=!0,J=!0){let Ae=0;if(B){let le=!1;if(P!==null){const Ze=P.texture.format;le=Ze===Hf||Ze===Bf||Ze===Of}if(le){const Ze=P.texture.type,st=Ze===ps||Ze===Cr||Ze===Ua||Ze===Do||Ze===kf||Ze===zf,at=W.getClearColor(),pt=W.getClearAlpha(),vt=at.r,bt=at.g,mt=at.b;st?(x[0]=vt,x[1]=bt,x[2]=mt,x[3]=pt,V.clearBufferuiv(V.COLOR,0,x)):(_[0]=vt,_[1]=bt,_[2]=mt,_[3]=pt,V.clearBufferiv(V.COLOR,0,_))}else Ae|=V.COLOR_BUFFER_BIT}ie&&(Ae|=V.DEPTH_BUFFER_BIT),J&&(Ae|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),W.dispose(),_e.dispose(),We.dispose(),oe.dispose(),I.dispose(),Z.dispose(),we.dispose(),Ke.dispose(),j.dispose(),qe.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",pi),ue.removeEventListener("sessionend",nn),_n.stop()};function Ie(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Je(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const B=$e.autoReset,ie=ye.enabled,J=ye.autoUpdate,Ae=ye.needsUpdate,le=ye.type;Ne(),$e.autoReset=B,ye.enabled=ie,ye.autoUpdate=J,ye.needsUpdate=Ae,ye.type=le}function Ye(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ct(B){const ie=B.target;ie.removeEventListener("dispose",ct),At(ie)}function At(B){qt(B),oe.remove(B)}function qt(B){const ie=oe.get(B).programs;ie!==void 0&&(ie.forEach(function(J){qe.releaseProgram(J)}),B.isShaderMaterial&&qe.releaseShaderCache(B))}this.renderBufferDirect=function(B,ie,J,Ae,le,Ze){ie===null&&(ie=Xe);const st=le.isMesh&&le.matrixWorld.determinant()<0,at=On(B,ie,J,Ae,le);Se.setMaterial(Ae,st);let pt=J.index,vt=1;if(Ae.wireframe===!0){if(pt=Re.getWireframeAttribute(J),pt===void 0)return;vt=2}const bt=J.drawRange,mt=J.attributes.position;let Et=bt.start*vt,kt=(bt.start+bt.count)*vt;Ze!==null&&(Et=Math.max(Et,Ze.start*vt),kt=Math.min(kt,(Ze.start+Ze.count)*vt)),pt!==null?(Et=Math.max(Et,0),kt=Math.min(kt,pt.count)):mt!=null&&(Et=Math.max(Et,0),kt=Math.min(kt,mt.count));const sn=kt-Et;if(sn<0||sn===1/0)return;Ke.setup(le,Ae,at,J,pt);let rn,Bt=fe;if(pt!==null&&(rn=pe.get(pt),Bt=Fe,Bt.setIndex(rn)),le.isMesh)Ae.wireframe===!0?(Se.setLineWidth(Ae.wireframeLinewidth*S()),Bt.setMode(V.LINES)):Bt.setMode(V.TRIANGLES);else if(le.isLine){let _t=Ae.linewidth;_t===void 0&&(_t=1),Se.setLineWidth(_t*S()),le.isLineSegments?Bt.setMode(V.LINES):le.isLineLoop?Bt.setMode(V.LINE_LOOP):Bt.setMode(V.LINE_STRIP)}else le.isPoints?Bt.setMode(V.POINTS):le.isSprite&&Bt.setMode(V.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)Bt.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Bt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const _t=le._multiDrawStarts,Ln=le._multiDrawCounts,Yt=le._multiDrawCount,ai=pt?pe.get(pt).bytesPerElement:1,es=oe.get(Ae).currentProgram.getUniforms();for(let ge=0;ge<Yt;ge++)es.setValue(V,"_gl_DrawID",ge),Bt.render(_t[ge]/ai,Ln[ge])}else if(le.isInstancedMesh)Bt.renderInstances(Et,sn,le.count);else if(J.isInstancedBufferGeometry){const _t=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ln=Math.min(J.instanceCount,_t);Bt.renderInstances(Et,sn,Ln)}else Bt.render(Et,sn)};function Ct(B,ie,J){B.transparent===!0&&B.side===bi&&B.forceSinglePass===!1?(B.side=si,B.needsUpdate=!0,Gn(B,ie,J),B.side=hs,B.needsUpdate=!0,Gn(B,ie,J),B.side=bi):Gn(B,ie,J)}this.compile=function(B,ie,J=null){J===null&&(J=B),d=We.get(J),d.init(ie),y.push(d),J.traverseVisible(function(le){le.isLight&&le.layers.test(ie.layers)&&(d.pushLight(le),le.castShadow&&d.pushShadow(le))}),B!==J&&B.traverseVisible(function(le){le.isLight&&le.layers.test(ie.layers)&&(d.pushLight(le),le.castShadow&&d.pushShadow(le))}),d.setupLights();const Ae=new Set;return B.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const Ze=le.material;if(Ze)if(Array.isArray(Ze))for(let st=0;st<Ze.length;st++){const at=Ze[st];Ct(at,J,le),Ae.add(at)}else Ct(Ze,J,le),Ae.add(Ze)}),y.pop(),d=null,Ae},this.compileAsync=function(B,ie,J=null){const Ae=this.compile(B,ie,J);return new Promise(le=>{function Ze(){if(Ae.forEach(function(st){oe.get(st).currentProgram.isReady()&&Ae.delete(st)}),Ae.size===0){le(B);return}setTimeout(Ze,10)}ae.get("KHR_parallel_shader_compile")!==null?Ze():setTimeout(Ze,10)})};let St=null;function Dt(B){St&&St(B)}function pi(){_n.stop()}function nn(){_n.start()}const _n=new P0;_n.setAnimationLoop(Dt),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(B){St=B,ue.setAnimationLoop(B),B===null?_n.stop():_n.start()},ue.addEventListener("sessionstart",pi),ue.addEventListener("sessionend",nn),this.render=function(B,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(ie),ie=ue.getCamera()),B.isScene===!0&&B.onBeforeRender(v,B,ie,P),d=We.get(B,y.length),d.init(ie),y.push(d),M.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),ce.setFromProjectionMatrix(M),ee=this.localClippingEnabled,Me=K.init(this.clippingPlanes,ee),g=_e.get(B,w.length),g.init(),w.push(g),ue.enabled===!0&&ue.isPresenting===!0){const Ze=v.xr.getDepthSensingMesh();Ze!==null&&An(Ze,ie,-1/0,v.sortObjects)}An(B,ie,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(re,he),me=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,me&&W.addToRenderList(g,B),this.info.render.frame++,Me===!0&&K.beginShadows();const J=d.state.shadowsArray;ye.render(J,B,ie),Me===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();const Ae=g.opaque,le=g.transmissive;if(d.setupLights(),ie.isArrayCamera){const Ze=ie.cameras;if(le.length>0)for(let st=0,at=Ze.length;st<at;st++){const pt=Ze[st];Si(Ae,le,B,pt)}me&&W.render(B);for(let st=0,at=Ze.length;st<at;st++){const pt=Ze[st];Zn(g,B,pt,pt.viewport)}}else le.length>0&&Si(Ae,le,B,ie),me&&W.render(B),Zn(g,B,ie);P!==null&&E===0&&(U.updateMultisampleRenderTarget(P),U.updateRenderTargetMipmap(P)),B.isScene===!0&&B.onAfterRender(v,B,ie),Ke.resetDefaultState(),A=-1,T=null,y.pop(),y.length>0?(d=y[y.length-1],Me===!0&&K.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function An(B,ie,J,Ae){if(B.visible===!1)return;if(B.layers.test(ie.layers)){if(B.isGroup)J=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ie);else if(B.isLight)d.pushLight(B),B.castShadow&&d.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||ce.intersectsSprite(B)){Ae&&D.setFromMatrixPosition(B.matrixWorld).applyMatrix4(M);const st=we.update(B),at=B.material;at.visible&&g.push(B,st,at,J,D.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||ce.intersectsObject(B))){const st=we.update(B),at=B.material;if(Ae&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),D.copy(B.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),D.copy(st.boundingSphere.center)),D.applyMatrix4(B.matrixWorld).applyMatrix4(M)),Array.isArray(at)){const pt=st.groups;for(let vt=0,bt=pt.length;vt<bt;vt++){const mt=pt[vt],Et=at[mt.materialIndex];Et&&Et.visible&&g.push(B,st,Et,J,D.z,mt)}}else at.visible&&g.push(B,st,at,J,D.z,null)}}const Ze=B.children;for(let st=0,at=Ze.length;st<at;st++)An(Ze[st],ie,J,Ae)}function Zn(B,ie,J,Ae){const le=B.opaque,Ze=B.transmissive,st=B.transparent;d.setupLightsView(J),Me===!0&&K.setGlobalState(v.clippingPlanes,J),Ae&&Se.viewport(z.copy(Ae)),le.length>0&&Rn(le,ie,J),Ze.length>0&&Rn(Ze,ie,J),st.length>0&&Rn(st,ie,J),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Si(B,ie,J,Ae){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Ae.id]===void 0&&(d.state.transmissionRenderTarget[Ae.id]=new dr(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Ho:ps,minFilter:Fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const Ze=d.state.transmissionRenderTarget[Ae.id],st=Ae.viewport||z;Ze.setSize(st.z*v.transmissionResolutionScale,st.w*v.transmissionResolutionScale);const at=v.getRenderTarget();v.setRenderTarget(Ze),v.getClearColor(H),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),me&&W.render(J);const pt=v.toneMapping;v.toneMapping=fr;const vt=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),d.setupLightsView(Ae),Me===!0&&K.setGlobalState(v.clippingPlanes,Ae),Rn(B,J,Ae),U.updateMultisampleRenderTarget(Ze),U.updateRenderTargetMipmap(Ze),ae.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let mt=0,Et=ie.length;mt<Et;mt++){const kt=ie[mt],sn=kt.object,rn=kt.geometry,Bt=kt.material,_t=kt.group;if(Bt.side===bi&&sn.layers.test(Ae.layers)){const Ln=Bt.side;Bt.side=si,Bt.needsUpdate=!0,Mn(sn,J,Ae,rn,Bt,_t),Bt.side=Ln,Bt.needsUpdate=!0,bt=!0}}bt===!0&&(U.updateMultisampleRenderTarget(Ze),U.updateRenderTargetMipmap(Ze))}v.setRenderTarget(at),v.setClearColor(H,q),vt!==void 0&&(Ae.viewport=vt),v.toneMapping=pt}function Rn(B,ie,J){const Ae=ie.isScene===!0?ie.overrideMaterial:null;for(let le=0,Ze=B.length;le<Ze;le++){const st=B[le],at=st.object,pt=st.geometry,vt=Ae===null?st.material:Ae,bt=st.group;at.layers.test(J.layers)&&Mn(at,ie,J,pt,vt,bt)}}function Mn(B,ie,J,Ae,le,Ze){B.onBeforeRender(v,ie,J,Ae,le,Ze),B.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),le.onBeforeRender(v,ie,J,Ae,B,Ze),le.transparent===!0&&le.side===bi&&le.forceSinglePass===!1?(le.side=si,le.needsUpdate=!0,v.renderBufferDirect(J,ie,Ae,le,B,Ze),le.side=hs,le.needsUpdate=!0,v.renderBufferDirect(J,ie,Ae,le,B,Ze),le.side=bi):v.renderBufferDirect(J,ie,Ae,le,B,Ze),B.onAfterRender(v,ie,J,Ae,le,Ze)}function Gn(B,ie,J){ie.isScene!==!0&&(ie=Xe);const Ae=oe.get(B),le=d.state.lights,Ze=d.state.shadowsArray,st=le.state.version,at=qe.getParameters(B,le.state,Ze,ie,J),pt=qe.getProgramCacheKey(at);let vt=Ae.programs;Ae.environment=B.isMeshStandardMaterial?ie.environment:null,Ae.fog=ie.fog,Ae.envMap=(B.isMeshStandardMaterial?Z:I).get(B.envMap||Ae.environment),Ae.envMapRotation=Ae.environment!==null&&B.envMap===null?ie.environmentRotation:B.envMapRotation,vt===void 0&&(B.addEventListener("dispose",ct),vt=new Map,Ae.programs=vt);let bt=vt.get(pt);if(bt!==void 0){if(Ae.currentProgram===bt&&Ae.lightsStateVersion===st)return Ei(B,at),bt}else at.uniforms=qe.getUniforms(B),B.onBeforeCompile(at,v),bt=qe.acquireProgram(at,pt),vt.set(pt,bt),Ae.uniforms=at.uniforms;const mt=Ae.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(mt.clippingPlanes=K.uniform),Ei(B,at),Ae.needsLights=Ti(B),Ae.lightsStateVersion=st,Ae.needsLights&&(mt.ambientLightColor.value=le.state.ambient,mt.lightProbe.value=le.state.probe,mt.directionalLights.value=le.state.directional,mt.directionalLightShadows.value=le.state.directionalShadow,mt.spotLights.value=le.state.spot,mt.spotLightShadows.value=le.state.spotShadow,mt.rectAreaLights.value=le.state.rectArea,mt.ltc_1.value=le.state.rectAreaLTC1,mt.ltc_2.value=le.state.rectAreaLTC2,mt.pointLights.value=le.state.point,mt.pointLightShadows.value=le.state.pointShadow,mt.hemisphereLights.value=le.state.hemi,mt.directionalShadowMap.value=le.state.directionalShadowMap,mt.directionalShadowMatrix.value=le.state.directionalShadowMatrix,mt.spotShadowMap.value=le.state.spotShadowMap,mt.spotLightMatrix.value=le.state.spotLightMatrix,mt.spotLightMap.value=le.state.spotLightMap,mt.pointShadowMap.value=le.state.pointShadowMap,mt.pointShadowMatrix.value=le.state.pointShadowMatrix),Ae.currentProgram=bt,Ae.uniformsList=null,bt}function Cn(B){if(B.uniformsList===null){const ie=B.currentProgram.getUniforms();B.uniformsList=il.seqWithValue(ie.seq,B.uniforms)}return B.uniformsList}function Ei(B,ie){const J=oe.get(B);J.outputColorSpace=ie.outputColorSpace,J.batching=ie.batching,J.batchingColor=ie.batchingColor,J.instancing=ie.instancing,J.instancingColor=ie.instancingColor,J.instancingMorph=ie.instancingMorph,J.skinning=ie.skinning,J.morphTargets=ie.morphTargets,J.morphNormals=ie.morphNormals,J.morphColors=ie.morphColors,J.morphTargetsCount=ie.morphTargetsCount,J.numClippingPlanes=ie.numClippingPlanes,J.numIntersection=ie.numClipIntersection,J.vertexAlphas=ie.vertexAlphas,J.vertexTangents=ie.vertexTangents,J.toneMapping=ie.toneMapping}function On(B,ie,J,Ae,le){ie.isScene!==!0&&(ie=Xe),U.resetTextureUnits();const Ze=ie.fog,st=Ae.isMeshStandardMaterial?ie.environment:null,at=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:oi,pt=(Ae.isMeshStandardMaterial?Z:I).get(Ae.envMap||st),vt=Ae.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,bt=!!J.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),mt=!!J.morphAttributes.position,Et=!!J.morphAttributes.normal,kt=!!J.morphAttributes.color;let sn=fr;Ae.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(sn=v.toneMapping);const rn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Bt=rn!==void 0?rn.length:0,_t=oe.get(Ae),Ln=d.state.lights;if(Me===!0&&(ee===!0||B!==T)){const Mt=B===T&&Ae.id===A;K.setState(Ae,B,Mt)}let Yt=!1;Ae.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==Ln.state.version||_t.outputColorSpace!==at||le.isBatchedMesh&&_t.batching===!1||!le.isBatchedMesh&&_t.batching===!0||le.isBatchedMesh&&_t.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&_t.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&_t.instancing===!1||!le.isInstancedMesh&&_t.instancing===!0||le.isSkinnedMesh&&_t.skinning===!1||!le.isSkinnedMesh&&_t.skinning===!0||le.isInstancedMesh&&_t.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&_t.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&_t.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&_t.instancingMorph===!1&&le.morphTexture!==null||_t.envMap!==pt||Ae.fog===!0&&_t.fog!==Ze||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==K.numPlanes||_t.numIntersection!==K.numIntersection)||_t.vertexAlphas!==vt||_t.vertexTangents!==bt||_t.morphTargets!==mt||_t.morphNormals!==Et||_t.morphColors!==kt||_t.toneMapping!==sn||_t.morphTargetsCount!==Bt)&&(Yt=!0):(Yt=!0,_t.__version=Ae.version);let ai=_t.currentProgram;Yt===!0&&(ai=Gn(Ae,ie,le));let es=!1,ge=!1,Pe=!1;const it=ai.getUniforms(),rt=_t.uniforms;if(Se.useProgram(ai.program)&&(es=!0,ge=!0,Pe=!0),Ae.id!==A&&(A=Ae.id,ge=!0),es||T!==B){Se.buffers.depth.getReversed()?(se.copy(B.projectionMatrix),Ng(se),Ug(se),it.setValue(V,"projectionMatrix",se)):it.setValue(V,"projectionMatrix",B.projectionMatrix),it.setValue(V,"viewMatrix",B.matrixWorldInverse);const dt=it.map.cameraPosition;dt!==void 0&&dt.setValue(V,Be.setFromMatrixPosition(B.matrixWorld)),ze.logarithmicDepthBuffer&&it.setValue(V,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&it.setValue(V,"isOrthographic",B.isOrthographicCamera===!0),T!==B&&(T=B,ge=!0,Pe=!0)}if(le.isSkinnedMesh){it.setOptional(V,le,"bindMatrix"),it.setOptional(V,le,"bindMatrixInverse");const Mt=le.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),it.setValue(V,"boneTexture",Mt.boneTexture,U))}le.isBatchedMesh&&(it.setOptional(V,le,"batchingTexture"),it.setValue(V,"batchingTexture",le._matricesTexture,U),it.setOptional(V,le,"batchingIdTexture"),it.setValue(V,"batchingIdTexture",le._indirectTexture,U),it.setOptional(V,le,"batchingColorTexture"),le._colorsTexture!==null&&it.setValue(V,"batchingColorTexture",le._colorsTexture,U));const ht=J.morphAttributes;if((ht.position!==void 0||ht.normal!==void 0||ht.color!==void 0)&&Q.update(le,J,ai),(ge||_t.receiveShadow!==le.receiveShadow)&&(_t.receiveShadow=le.receiveShadow,it.setValue(V,"receiveShadow",le.receiveShadow)),Ae.isMeshGouraudMaterial&&Ae.envMap!==null&&(rt.envMap.value=pt,rt.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),Ae.isMeshStandardMaterial&&Ae.envMap===null&&ie.environment!==null&&(rt.envMapIntensity.value=ie.environmentIntensity),ge&&(it.setValue(V,"toneMappingExposure",v.toneMappingExposure),_t.needsLights&&Bn(rt,Pe),Ze&&Ae.fog===!0&&Oe.refreshFogUniforms(rt,Ze),Oe.refreshMaterialUniforms(rt,Ae,Y,$,d.state.transmissionRenderTarget[B.id]),il.upload(V,Cn(_t),rt,U)),Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(il.upload(V,Cn(_t),rt,U),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&it.setValue(V,"center",le.center),it.setValue(V,"modelViewMatrix",le.modelViewMatrix),it.setValue(V,"normalMatrix",le.normalMatrix),it.setValue(V,"modelMatrix",le.matrixWorld),Ae.isShaderMaterial||Ae.isRawShaderMaterial){const Mt=Ae.uniformsGroups;for(let dt=0,Nt=Mt.length;dt<Nt;dt++){const gn=Mt[dt];j.update(gn,ai),j.bind(gn,ai)}}return ai}function Bn(B,ie){B.ambientLightColor.needsUpdate=ie,B.lightProbe.needsUpdate=ie,B.directionalLights.needsUpdate=ie,B.directionalLightShadows.needsUpdate=ie,B.pointLights.needsUpdate=ie,B.pointLightShadows.needsUpdate=ie,B.spotLights.needsUpdate=ie,B.spotLightShadows.needsUpdate=ie,B.rectAreaLights.needsUpdate=ie,B.hemisphereLights.needsUpdate=ie}function Ti(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(B,ie,J){oe.get(B.texture).__webglTexture=ie,oe.get(B.depthTexture).__webglTexture=J;const Ae=oe.get(B);Ae.__hasExternalTextures=!0,Ae.__autoAllocateDepthBuffer=J===void 0,Ae.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(B,ie){const J=oe.get(B);J.__webglFramebuffer=ie,J.__useDefaultFramebuffer=ie===void 0};const mn=V.createFramebuffer();this.setRenderTarget=function(B,ie=0,J=0){P=B,b=ie,E=J;let Ae=!0,le=null,Ze=!1,st=!1;if(B){const pt=oe.get(B);if(pt.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(V.FRAMEBUFFER,null),Ae=!1;else if(pt.__webglFramebuffer===void 0)U.setupRenderTarget(B);else if(pt.__hasExternalTextures)U.rebindTextures(B,oe.get(B.texture).__webglTexture,oe.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const mt=B.depthTexture;if(pt.__boundDepthTexture!==mt){if(mt!==null&&oe.has(mt)&&(B.width!==mt.image.width||B.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(B)}}const vt=B.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(st=!0);const bt=oe.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(bt[ie])?le=bt[ie][J]:le=bt[ie],Ze=!0):B.samples>0&&U.useMultisampledRTT(B)===!1?le=oe.get(B).__webglMultisampledFramebuffer:Array.isArray(bt)?le=bt[J]:le=bt,z.copy(B.viewport),N.copy(B.scissor),k=B.scissorTest}else z.copy(de).multiplyScalar(Y).floor(),N.copy(ke).multiplyScalar(Y).floor(),k=He;if(J!==0&&(le=mn),Se.bindFramebuffer(V.FRAMEBUFFER,le)&&Ae&&Se.drawBuffers(B,le),Se.viewport(z),Se.scissor(N),Se.setScissorTest(k),Ze){const pt=oe.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+ie,pt.__webglTexture,J)}else if(st){const pt=oe.get(B.texture),vt=ie;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,pt.__webglTexture,J,vt)}else if(B!==null&&J!==0){const pt=oe.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pt.__webglTexture,J)}A=-1},this.readRenderTargetPixels=function(B,ie,J,Ae,le,Ze,st){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=oe.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&st!==void 0&&(at=at[st]),at){Se.bindFramebuffer(V.FRAMEBUFFER,at);try{const pt=B.texture,vt=pt.format,bt=pt.type;if(!ze.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=B.width-Ae&&J>=0&&J<=B.height-le&&V.readPixels(ie,J,Ae,le,Ve.convert(vt),Ve.convert(bt),Ze)}finally{const pt=P!==null?oe.get(P).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(B,ie,J,Ae,le,Ze,st){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=oe.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&st!==void 0&&(at=at[st]),at){const pt=B.texture,vt=pt.format,bt=pt.type;if(!ze.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ie>=0&&ie<=B.width-Ae&&J>=0&&J<=B.height-le){Se.bindFramebuffer(V.FRAMEBUFFER,at);const mt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,mt),V.bufferData(V.PIXEL_PACK_BUFFER,Ze.byteLength,V.STREAM_READ),V.readPixels(ie,J,Ae,le,Ve.convert(vt),Ve.convert(bt),0);const Et=P!==null?oe.get(P).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,Et);const kt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Dg(V,kt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,mt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ze),V.deleteBuffer(mt),V.deleteSync(kt),Ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,ie=null,J=0){B.isTexture!==!0&&(yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ie=arguments[0]||null,B=arguments[1]);const Ae=Math.pow(2,-J),le=Math.floor(B.image.width*Ae),Ze=Math.floor(B.image.height*Ae),st=ie!==null?ie.x:0,at=ie!==null?ie.y:0;U.setTexture2D(B,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,st,at,le,Ze),Se.unbindTexture()};const Pn=V.createFramebuffer(),Qi=V.createFramebuffer();this.copyTextureToTexture=function(B,ie,J=null,Ae=null,le=0,Ze=null){B.isTexture!==!0&&(yo("WebGLRenderer: copyTextureToTexture function signature has changed."),Ae=arguments[0]||null,B=arguments[1],ie=arguments[2],Ze=arguments[3]||0,J=null),Ze===null&&(le!==0?(yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ze=le,le=0):Ze=0);let st,at,pt,vt,bt,mt,Et,kt,sn;const rn=B.isCompressedTexture?B.mipmaps[Ze]:B.image;if(J!==null)st=J.max.x-J.min.x,at=J.max.y-J.min.y,pt=J.isBox3?J.max.z-J.min.z:1,vt=J.min.x,bt=J.min.y,mt=J.isBox3?J.min.z:0;else{const ht=Math.pow(2,-le);st=Math.floor(rn.width*ht),at=Math.floor(rn.height*ht),B.isDataArrayTexture?pt=rn.depth:B.isData3DTexture?pt=Math.floor(rn.depth*ht):pt=1,vt=0,bt=0,mt=0}Ae!==null?(Et=Ae.x,kt=Ae.y,sn=Ae.z):(Et=0,kt=0,sn=0);const Bt=Ve.convert(ie.format),_t=Ve.convert(ie.type);let Ln;ie.isData3DTexture?(U.setTexture3D(ie,0),Ln=V.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(U.setTexture2DArray(ie,0),Ln=V.TEXTURE_2D_ARRAY):(U.setTexture2D(ie,0),Ln=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,ie.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,ie.unpackAlignment);const Yt=V.getParameter(V.UNPACK_ROW_LENGTH),ai=V.getParameter(V.UNPACK_IMAGE_HEIGHT),es=V.getParameter(V.UNPACK_SKIP_PIXELS),ge=V.getParameter(V.UNPACK_SKIP_ROWS),Pe=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,rn.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,rn.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,vt),V.pixelStorei(V.UNPACK_SKIP_ROWS,bt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,mt);const it=B.isDataArrayTexture||B.isData3DTexture,rt=ie.isDataArrayTexture||ie.isData3DTexture;if(B.isDepthTexture){const ht=oe.get(B),Mt=oe.get(ie),dt=oe.get(ht.__renderTarget),Nt=oe.get(Mt.__renderTarget);Se.bindFramebuffer(V.READ_FRAMEBUFFER,dt.__webglFramebuffer),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let gn=0;gn<pt;gn++)it&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,oe.get(B).__webglTexture,le,mt+gn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,oe.get(ie).__webglTexture,Ze,sn+gn)),V.blitFramebuffer(vt,bt,st,at,Et,kt,st,at,V.DEPTH_BUFFER_BIT,V.NEAREST);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(le!==0||B.isRenderTargetTexture||oe.has(B)){const ht=oe.get(B),Mt=oe.get(ie);Se.bindFramebuffer(V.READ_FRAMEBUFFER,Pn),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,Qi);for(let dt=0;dt<pt;dt++)it?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ht.__webglTexture,le,mt+dt):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ht.__webglTexture,le),rt?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Mt.__webglTexture,Ze,sn+dt):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mt.__webglTexture,Ze),le!==0?V.blitFramebuffer(vt,bt,st,at,Et,kt,st,at,V.COLOR_BUFFER_BIT,V.NEAREST):rt?V.copyTexSubImage3D(Ln,Ze,Et,kt,sn+dt,vt,bt,st,at):V.copyTexSubImage2D(Ln,Ze,Et,kt,vt,bt,st,at);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else rt?B.isDataTexture||B.isData3DTexture?V.texSubImage3D(Ln,Ze,Et,kt,sn,st,at,pt,Bt,_t,rn.data):ie.isCompressedArrayTexture?V.compressedTexSubImage3D(Ln,Ze,Et,kt,sn,st,at,pt,Bt,rn.data):V.texSubImage3D(Ln,Ze,Et,kt,sn,st,at,pt,Bt,_t,rn):B.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ze,Et,kt,st,at,Bt,_t,rn.data):B.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ze,Et,kt,rn.width,rn.height,Bt,rn.data):V.texSubImage2D(V.TEXTURE_2D,Ze,Et,kt,st,at,Bt,_t,rn);V.pixelStorei(V.UNPACK_ROW_LENGTH,Yt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ai),V.pixelStorei(V.UNPACK_SKIP_PIXELS,es),V.pixelStorei(V.UNPACK_SKIP_ROWS,ge),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Pe),Ze===0&&ie.generateMipmaps&&V.generateMipmap(Ln),Se.unbindTexture()},this.copyTextureToTexture3D=function(B,ie,J=null,Ae=null,le=0){return B.isTexture!==!0&&(yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Ae=arguments[1]||null,B=arguments[2],ie=arguments[3],le=arguments[4]||0),yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,ie,J,Ae,le)},this.initRenderTarget=function(B){oe.get(B).__webglFramebuffer===void 0&&U.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?U.setTextureCube(B,0):B.isData3DTexture?U.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?U.setTexture2DArray(B,0):U.setTexture2D(B,0),Se.unbindTexture()},this.resetState=function(){b=0,E=0,P=null,Se.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ks}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=g=>{let d;const w=y=>{const v=y.context;if(d||v.state==="closed"||!v.createScriptProcessor)return;const R=v.createScriptProcessor(2048,2,2);R.onaudioprocess=({inputBuffer:b})=>{const E=b.getChannelData(0),P=b.getChannelData(1),A=new Float32Array(E.length*2);for(let T=0;T<E.length;++T)A[2*T]=E[T],A[2*T+1]=P[T];g(b.sampleRate,A.buffer)},y.connect(R),c.call(R,v.destination),d=()=>{R.onaudioprocess=null,y.disconnect(R),R.disconnect()}};o=w;for(const y of r)w(y);return()=>{o===w&&(o=void 0),d?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:g,disconnect:d}=a;a.connect=function(w,...y){const v=this.context;if(w!==v.destination)return g.call(this,w,...y);let R=i.get(v);if(!R){try{R=v.createGain(),R.gain.value=n(),g.call(R,w)}catch{return g.call(this,w,...y)}i.set(v,R),r.add(R),o?.(R)}return g.call(this,R,...y),w},a.disconnect=function(...w){const y=i.get(this.context);if(!y||w[0]!==this.context.destination)return d.apply(this,w);try{d.call(this,y,...w.slice(1))}catch(v){if(v.name!=="InvalidAccessError")throw v;return d.apply(this,w)}try{return d.apply(this,w)}catch(v){if(v.name!=="InvalidAccessError")throw v}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let h;if(l){let w=function(R){let b=u.get(R);return b||(b={volume:g.get.call(R),muted:d.get.call(R)},u.set(R,b),f.add(new WeakRef(R))),b},y=function(R){const b=w(R),E=n(),P=b.volume*E,A=b.muted||E===0;g.get.call(R)!==P&&g.set.call(R,P),d.get.call(R)!==A&&d.set.call(R,A)};var x=w,_=y;const g=Object.getOwnPropertyDescriptor(l,"volume"),d=Object.getOwnPropertyDescriptor(l,"muted");for(const[R,b]of[["volume",g],["muted",d]])Object.defineProperty(l,R,{...b,set(E){const P=w(this);b.set.call(this,E),P[R]=b.get.call(this),y(this)}});const v=l.play;l.play=function(...R){return y(this),v.apply(this,R)},h=()=>{for(const R of document.querySelectorAll("audio, video"))w(R);for(const R of f){const b=R.deref();b?y(b):f.delete(R)}}}const m=()=>{for(const g of r)g.context.state==="closed"?r.delete(g):g.gain.value=n();h?.()};s.__summerSetBoardSilent=g=>{t!==g&&(t=g,m())},s.__summerSetGameAudio=(g,d)=>(e.muted=!!g,e.volume=Number.isFinite(d)?Math.max(0,Math.min(1,d)):1,s.__summerGameAudioState={...e},m(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function rM(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function oM(s){return rM(s)}const Su=.28,po=4,vp=(s,e)=>s+65536*e;function aM(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function cM(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(w,y,v)=>Math.max(0,Math.min(r-1,Math.floor((w-y)*r/Math.max(v-y,1e-5)))),l=w=>c(w,n.x,i.x),u=w=>c(w,n.z,i.z),f=new wi;function h(w){f.a.fromBufferAttribute(e,t?t.getX(w):w),f.b.fromBufferAttribute(e,t?t.getX(w+1):w+1),f.c.fromBufferAttribute(e,t?t.getX(w+2):w+2)}const{start:m,count:x}=s.drawRange,_=Math.min(t?.count??e.count,m+x);for(let w=m;w+2<_;w+=3){h(w);const{a:y,b:v,c:R}=f,b=l(Math.min(y.x,v.x,R.x)),E=l(Math.max(y.x,v.x,R.x)),P=u(Math.min(y.z,v.z,R.z)),A=u(Math.max(y.z,v.z,R.z));if((E-b+1)*(A-P+1)>64)a.push(w);else for(let T=b;T<=E;T++)for(let z=P;z<=A;z++)o[T+z*r].push(w)}const g=new Dn,d=new yt;return(w,y)=>{g.copy(w).applyMatrix4(d.copy(y).invert());function v(E){return h(E),f.a.applyMatrix4(y),f.b.applyMatrix4(y),f.c.applyMatrix4(y),w.intersectsTriangle(f)}const R=l(g.max.x),b=u(g.max.z);for(let E=l(g.min.x);E<=R;E++)for(let P=u(g.min.z);P<=b;P++)if(o[E+P*r].some(v))return!0;return a.some(v)}}function U0(s,e){const t=new Map,n=[],i=[],r=new O,o=new O,a=new yt,c=new Dn,l=new WeakMap;let u=0,f=-1/0;function h(g,d,w,y,v,R){g.getCenter(r).applyMatrix4(d),g.getSize(o).multiplyScalar(.5);const b=d.elements,E=Math.abs(b[1])*o.x+Math.abs(b[5])*o.y+Math.abs(b[9])*o.z;if(E<.025&&R?.userData.collision!==!0||!Number.isFinite(E+r.x+r.y+r.z))return;const P=n[u]??={};P.x=r.x,P.z=r.z,P.bottom=r.y-E,P.top=r.y+E,P.playerOnly=v;const A=Math.hypot(b[0],b[2]),T=P.u=A>1e-5?b[0]/A:1,z=P.v=A>1e-5?b[2]/A:0,N=(de,ke)=>Math.abs(de*b[0]+ke*b[2])*o.x+Math.abs(de*b[4]+ke*b[6])*o.y+Math.abs(de*b[8]+ke*b[10])*o.z;if(P.width=N(T,z),P.depth=N(-z,T),!Number.isFinite(P.width+P.depth)||Math.max(P.width,P.depth)<.035)return;P.round=y||w&&Math.abs(P.width-P.depth)<.12*Math.max(P.width,P.depth),y&&(P.width=Math.min(E*.36,Math.max(P.width,P.depth)));const k=Math.abs(b[1])+Math.abs(b[9])>1e-4,H=R&&!w&&R.geometry.type!=="BoxGeometry";R&&(k||H&&Math.max(P.width,P.depth)>.65)&&(P.geometry=R.geometry,(P.matrix??=new yt).copy(d)),u++;const q=(P.round?P.width:Math.abs(T)*P.width+Math.abs(z)*P.depth)+Su,X=(P.round?P.width:Math.abs(z)*P.width+Math.abs(T)*P.depth)+Su,$=Math.floor((P.x-q)/po),Y=Math.floor((P.x+q)/po),re=Math.floor((P.z-X)/po),he=Math.floor((P.z+X)/po);if(!Number.isSafeInteger($)||!Number.isSafeInteger(re)||!Number.isSafeInteger(Y)||!Number.isSafeInteger(he)||(Y-$+1)*(he-re+1)>64){i.push(P);return}for(let de=$;de<=Y;de++)for(let ke=re;ke<=he;ke++){const He=vp(de,ke),ce=t.get(He);ce?ce.push(P):t.set(He,[P])}}function m(g,d){const w=g.geometry;if(!w.attributes.position||!w.drawRange.count)return;if(g.userData.collision!==!0){const v=R=>R.visible&&R.opacity>.05&&(!R.transparent||R.depthWrite||R.opacity>.8);if(Array.isArray(g.material)?!g.material.some(v):!v(g.material))return}if(w.boundingBox||w.computeBoundingBox(),!w.boundingBox||w.boundingBox.isEmpty())return;const y=w.type==="SphereGeometry"||w.type==="CylinderGeometry"||w.type==="CapsuleGeometry";if(g instanceof Hi)for(let v=0;v<g.count;v++)g.getMatrixAt(v,a),h(w.boundingBox,a.premultiply(g.matrixWorld),y,!1,d,g);else if(g instanceof Wa){const v=g.skeleton?.bones[0],R=g.skeleton?.boneInverses[0];v&&R&&g.bindMode===Gu?(v.updateWorldMatrix(!0,!1),a.multiplyMatrices(v.matrixWorld,R).multiply(g.bindMatrix)):a.copy(g.matrixWorld),h(w.boundingBox,a,!0,!0,d)}else h(w.boundingBox,g.matrixWorld,y,!1,d,g)}function x(g,d){if(!(!g.visible||g.userData.collision===!1||g.userData.decoration===!0)){g instanceof ut&&m(g,d);for(const w of g.children)x(w,d)}}function _(g){f=g;for(const[d,w]of t)w.length?w.length=0:t.delete(d);for(let d=0;d<u;d++)n[d].geometry=void 0;i.length=u=0;for(const{node:d,playerOnly:w}of e)d.parent!==s||!d.visible||(d.updateWorldMatrix(!0,!0),x(d,w))}return(g,d,w,y,v,R)=>{if(!e.length)return!1;f!==g&&_(g);function b(E){if(!R&&E.playerOnly||y+.06>=E.top||y+v+.13<=E.bottom||aM(E,d,w)>=Su)return!1;if(E.geometry&&E.matrix){const A=E.geometry;let T=l.get(A);return T||(T=cM(A),l.set(A,T)),c.min.set(d-.24,y+.06,w-.24),c.max.set(d+.24,y+v+.13,w+.24),T(c,E.matrix)}return!0}return!!t.get(vp(Math.floor(d/po),Math.floor(w/po)))?.some(b)||i.some(b)}}function lM(){const s=document.querySelector("#app"),e=new sM({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new d0,i=new Vn(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>wt.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:U0(n,[]),blocks(a,c,l,u){if(wt.collisions(a,c,l,u))return!0;for(const[f,h]of wt.parts)if(!oh.has(f)&&h.value.blocks?.(a,c,l,u))return!0;return wt.solids(wt.time,a,c,l??wt.ground(a,c),u??1.62,l===void 0?void 0:wt.player?.position)}}}const wt=lM(),oh=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),uM=new Set(["boat","rowing","rowingChallenge"]);function yp(s,e){return oh.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof tt||t instanceof ut))}function _p(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===wt.scene&&n.removeFromParent()}function fM(){const s=new Map,e=[];let t=!1;const n=new Set(wt.scene.children),{ground:i,collisions:r,time:o}=wt,{background:a,fog:c,environment:l}=wt.scene,u=wt.player?.snapshot(),{enabled:f,type:h,autoUpdate:m,needsUpdate:x}=wt.renderer.shadowMap,_=wt.camera.clone(),g=wt.canvas.parentElement,d=new Set(Array.from(g.children));queueMicrotask(()=>{if(!t){for(const[R,b]of[...s].reverse())wt.parts.get(R)!==b&&_p(b,R);Object.assign(wt,{ground:i,collisions:r,time:o}),Object.assign(wt.scene,{background:a,fog:c,environment:l}),Object.assign(wt.renderer.shadowMap,{enabled:f,type:h,autoUpdate:m,needsUpdate:x}),u&&wt.player?.restore(u),wt.camera.copy(_,!1);for(const R of[...wt.scene.children])n.has(R)||R.removeFromParent();for(const R of Array.from(g.children))d.has(R)||R.remove()}});function w(R,b,...E){if(s.has(R))throw new Error("Duplicate part: "+R);const P=wt.parts.get(R),A=P?.create===b&&P.args.length===E.length&&E.every((N,k)=>Object.is(N,P.args[k])),T=wt.scene.children.length,z=A?P:{create:b,args:E,value:b(...E),nodes:wt.scene.children.slice(T)};if(!A){const N=yp(R,z);for(const k of N)k.userData.summerPart=R;wt.bridge&&e.push(...N)}return s.set(R,z),z.value}function y(R,b,E,P){for(const[k,H]of s){const q=wt.parts.get(k);if(!q||q===H||k==="player")continue;const X=q.value,$=H.value;X.snapshot&&$.restore&&$.restore(X.snapshot())}R&&wt.player!==R&&(u?R.restore(u):wt.nativeCapture&&R.restore({...R.snapshot(),nativeCapture:!0}));const A=s.get("game"),T=A&&A!==wt.parts.get("game")?1/60:0;wt.bridge&&P?.(T,wt.bridge.getMode()==="play");const z=[];for(const[k,H]of s){if(oh.has(k)||uM.has(k)||H.value.blocks||H.value.collision===!1)continue;const q=H.args.includes(wt.blocks);for(const X of H.nodes)z.push({node:X,playerOnly:q})}const N=U0(wt.scene,z);t=!0;for(const[k,H]of[...wt.parts].reverse())s.get(k)!==H&&_p(H,k,!!R);wt.player=R,wt.parts=s,wt.solids=N,wt.build=E,wt.renderer.shadowMap.needsUpdate=!0,Object.assign(wt.options,b),wt.bridge?wt.bridge.refreshSceneTree():wt.bridge=oM(wt.options);for(const k of e)k.parent&&E(k);return n.size,cancelAnimationFrame(wt.frame),wt.bridge}function v(R){for(const b of R){const E=b.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[P,A]of wt.parts){if(P.toLowerCase().replace(/s$/,"")!==E)continue;const T=yp(P,A)[0];if(T)return T}}}return{view:wt,part:w,commit:y,subject:v,current:()=>wt.parts===s}}function hM(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new tn;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0;const f=[];for(let h=0;h<s.length;++h){const m=s[h].index;for(let x=0;x<m.count;++x)f.push(m.getX(x)+u);u+=s[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Mp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const m=[];for(let _=0;_<o[u].length;++_)m.push(o[u][_][h]);const x=Mp(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function Mp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new pn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,m=u.count;h<m;h++)for(let x=0;x<t;x++){const _=u.getComponent(h,x);a.setComponent(h+f,x,_)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function bp(s,e){if(e===sg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===yf||e===t0){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===yf)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class F0 extends qo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new pM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new LM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Da.extractUrlBase(e);o=Da.resolveURL(l,this.path)}else o=Da.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new R0(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===k0){try{o[Ot.KHR_BINARY_GLTF]=new IM(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new XM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Ot.KHR_MATERIALS_UNLIT:o[f]=new mM;break;case Ot.KHR_DRACO_MESH_COMPRESSION:o[f]=new DM(r,this.dracoLoader);break;case Ot.KHR_TEXTURE_TRANSFORM:o[f]=new NM;break;case Ot.KHR_MESH_QUANTIZATION:o[f]=new UM;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function dM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class pM{constructor(e){this.parser=e,this.name=Ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new gt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],oi);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Dr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new C0(u),l.distance=f;break;case"spot":l=new rx(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Us(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class mM{constructor(){this.name=Ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Tn}extendParams(e,t,n){const i=[];e.color=new gt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],oi),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,En))}return Promise.all(i)}}class gM{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class xM{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(a,a)}return Promise.all(r)}}class vM{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xs}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class yM{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class _M{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new gt(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],oi)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,En)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class MM{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class bM{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new gt().setRGB(a[0],a[1],a[2],oi),Promise.all(r)}}class wM{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xs}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class SM{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new gt().setRGB(a[0],a[1],a[2],oi),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,En)),Promise.all(r)}}class EM{constructor(e){this.parser=e,this.name=Ot.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class TM{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class AM{constructor(e){this.parser=e,this.name=Ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class RM{constructor(e){this.parser=e,this.name=Ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class CM{constructor(e){this.parser=e,this.name=Ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class PM{constructor(e){this.name=Ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){const m=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(m),u,f,h,i.mode,i.filter),m})})}else return null}}class LM{constructor(e){this.name=Ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Ui.TRIANGLES&&l.mode!==Ui.TRIANGLE_STRIP&&l.mode!==Ui.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,m=[];for(const x of f){const _=new yt,g=new O,d=new ms,w=new O(1,1,1),y=new Hi(x.geometry,x.material,h);for(let v=0;v<h;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,v),c.SCALE&&w.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,_.compose(g,d,w));for(const v in c)if(v==="_COLOR_0"){const R=c[v];y.instanceColor=new Mf(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);un.prototype.copy.call(y,x),this.parser.assignFinalMaterial(y),m.push(y)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}}const k0="glTF",xa=12,wp={JSON:1313821514,BIN:5130562};class IM{constructor(e){this.name=Ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==k0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-xa,r=new DataView(e,xa);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===wp.JSON){const l=new Uint8Array(e,xa+o,a);this.content=n.decode(l)}else if(c===wp.BIN){const l=xa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class DM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=Cf[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=Cf[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],m=Ro[h.componentType];l[f]=m.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(m){for(const x in m.attributes){const _=m.attributes[x],g=c[x];g!==void 0&&(_.normalized=g)}f(m)},a,l,oi,h)})})}}class NM{constructor(){this.name=Ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class UM{constructor(){this.name=Ot.KHR_MESH_QUANTIZATION}}class z0 extends ja{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,m=h*f,x=e*l,_=x-l,g=-2*m+3*h,d=m-h,w=1-g,y=d-h+f;for(let v=0;v!==a;v++){const R=o[_+v+a],b=o[_+v+c]*u,E=o[x+v+a],P=o[x+v]*u;r[v]=w*R+y*b+g*E+d*P}return r}}const FM=new ms;class kM extends z0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return FM.fromArray(r).normalize().toArray(r),r}}const Ui={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sp={9728:ri,9729:di,9984:Xp,9985:Zc,9986:Ea,9987:Fs},Ep={33071:cr,33648:ol,10497:ds},Eu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},er={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zM={CUBICSPLINE:void 0,LINEAR:ka,STEP:Fa},Tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function OM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Fn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hs})),s.DefaultMaterial}function Mr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Us(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function BM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function HM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function VM(s){let e;const t=s.extensions&&s.extensions[Ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Au(t.attributes):e=s.indices+":"+Au(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Au(s.targets[n]);return e}function Au(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Pf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function GM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const WM=new yt;class XM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new eh(this.options.manager):this.textureLoader=new lx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new R0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Mr(r,a,i),Us(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ot.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Da.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Eu[i.type],a=Ro[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new pn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Eu[i.type],l=Ro[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0;let _,g;if(m&&m!==f){const d=Math.floor(h/m),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count;let y=t.cache.get(w);y||(_=new l(a,d*m,i.count*m/u),y=new Wf(_,m/u),t.cache.add(w,y)),g=new Lr(y,c,h%m/u,x)}else a===null?_=new l(i.count*c):_=new l(a,h,i.count*c),g=new pn(_,c,x);if(i.sparse!==void 0){const d=Eu.SCALAR,w=Ro[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,R=new w(o[1],y,i.sparse.count*d),b=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new pn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,P=R.length;E<P;E++){const A=R[E];if(g.setX(A,b[E*c]),c>=2&&g.setY(A,b[E*c+1]),c>=3&&g.setZ(A,b[E*c+2]),c>=4&&g.setW(A,b[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Sp[h.magFilter]||di,u.minFilter=Sp[h.minFilter]||Fs,u.wrapS=Ep[h.wrapS]||ds,u.wrapT=Ep[h.wrapT]||ds,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ri&&u.minFilter!==di,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,m){let x=h;t.isImageBitmapLoader===!0&&(x=function(_){const g=new Sn(_);g.needsUpdate=!0,h(g)}),t.load(Da.resolveURL(f,r.path),x,void 0,m)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Us(f,o),f.userData.mimeType=o.mimeType||GM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ot.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new x0,Oi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new pl,Oi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Fn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Ot.KHR_MATERIALS_UNLIT]){const f=i[Ot.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new gt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],oi),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,En)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=bi);const u=r.alphaMode||Tu.OPAQUE;if(u===Tu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Tu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Tn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Tn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Tn){const f=r.emissiveFactor;a.emissive=new gt().setRGB(f[0],f[1],f[2],oi)}return r.emissiveTexture!==void 0&&o!==Tn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,En)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),Us(f,r),t.associations.set(f,{materials:e}),r.extensions&&Mr(i,f,r),f})}createUniqueName(e){const t=ln.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Tp(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=VM(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Ot.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Tp(new tn,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?OM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let m=0,x=u.length;m<x;m++){const _=u[m],g=o[m];let d;const w=l[m];if(g.mode===Ui.TRIANGLES||g.mode===Ui.TRIANGLE_STRIP||g.mode===Ui.TRIANGLE_FAN||g.mode===void 0)d=r.isSkinnedMesh===!0?new Wa(_,w):new ut(_,w),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),g.mode===Ui.TRIANGLE_STRIP?d.geometry=bp(d.geometry,t0):g.mode===Ui.TRIANGLE_FAN&&(d.geometry=bp(d.geometry,yf));else if(g.mode===Ui.LINES)d=new jf(_,w);else if(g.mode===Ui.LINE_STRIP)d=new Yf(_,w);else if(g.mode===Ui.LINE_LOOP)d=new u1(_,w);else if(g.mode===Ui.POINTS)d=new $f(_,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(d.geometry.morphAttributes).length>0&&HM(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Us(d,r),g.extensions&&Mr(i,d,g),t.assignFinalMaterial(d),f.push(d)}for(let m=0,x=f.length;m<x;m++)t.associations.set(f[m],{meshes:e,primitives:m});if(f.length===1)return r.extensions&&Mr(i,f[0],r),f[0];const h=new tt;r.extensions&&Mr(i,h,r),t.associations.set(h,{meshes:e});for(let m=0,x=f.length;m<x;m++)h.add(f[m]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vn(Kn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new nh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Us(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new yt;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qf(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){const m=i.channels[f],x=i.samplers[m.sampler],_=m.target,g=_.node,d=i.parameters!==void 0?i.parameters[x.input]:x.input,w=i.parameters!==void 0?i.parameters[x.output]:x.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",w)),l.push(x),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],m=f[1],x=f[2],_=f[3],g=f[4],d=[];for(let w=0,y=h.length;w<y;w++){const v=h[w],R=m[w],b=x[w],E=_[w],P=g[w];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const A=n._createAnimationTracks(v,R,b,E,P);if(A)for(let T=0;T<A.length;T++)d.push(A[T])}return new Z1(r,void 0,d)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(h,WM)});for(let m=0,x=f.length;m<x;m++)u.add(f[m]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new g0:l.length>1?u=new tt:l.length===1?u=l[0]:u=new un,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Us(u,r),r.extensions&&Mr(n,u,r),r.matrix!==void 0){const f=new yt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new tt;n.name&&(r.name=i.createUniqueName(n.name)),Us(r,n),n.extensions&&Mr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,m]of i.associations)(h instanceof Oi||h instanceof Sn)&&f.set(h,m);return u.traverse(h=>{const m=i.associations.get(h);m!=null&&f.set(h,m)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];er[r.path]===er.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(er[r.path]){case er.weights:l=ko;break;case er.rotation:l=zo;break;case er.position:case er.scale:l=Oo;break;default:switch(n.itemSize){case 1:l=ko;break;case 2:case 3:default:l=Oo;break}break}const u=i.interpolation!==void 0?zM[i.interpolation]:ka,f=this._getArrayFromAccessor(n);for(let h=0,m=c.length;h<m;h++){const x=new l(c[h]+"."+er[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Pf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof zo?kM:z0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function qM(s,e,t){const n=e.attributes,i=new Dn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){const u=Pf(Ro[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],m=h.min,x=h.max;if(m!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),h.normalized){const _=Pf(Ro[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Ji;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Tp(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Cf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return jt.workingColorSpace!==oi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${jt.workingColorSpace}" not supported.`),Us(s,e),qM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?BM(s,e.targets,t):s})}const Yi=Math.PI*2,Zt=(s,e,t)=>Math.min(t,Math.max(e,s)),tr=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),lt=(s,e)=>s+Math.random()*(e-s);function mo(s,e,t){let n=(e-s+Math.PI)%Yi;return n<0&&(n+=Yi),n-=Math.PI,s+n*t}function Ap(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function va(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const nr=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],Rp=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],YM=()=>{let s=Math.random();for(const e of Rp)if(s-=e.weight,s<=0)return e;return Rp[0]},Ru="untitled-farm-save-v1",ya=[1,2,4,8],jM=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
.farm-chip{display:flex;align-items:center;gap:8px;font-weight:800;white-space:nowrap;pointer-events:none}
.farm-leaf{width:1.05em;height:1.05em;flex:none;display:inline-block;vertical-align:-0.16em}
.farm-wallet{position:absolute;left:16px;top:14px;display:flex;flex-direction:column;align-items:flex-start;gap:7px;pointer-events:none}
.farm-coin{position:relative;display:flex;align-items:center;gap:8px;padding:5px 20px 5px 7px;border-radius:999px;background:linear-gradient(#9a6634,#74461f);border:3px solid #fbe9bd;box-shadow:0 4px 0 rgba(70,40,15,.45),0 10px 20px rgba(30,60,20,.22);color:#fff9e6;font-size:27px;font-weight:900;letter-spacing:.5px;text-shadow:0 2px 0 #4a2a10,0 3px 0 rgba(40,20,6,.35);transform-origin:35% 50%}
.farm-coin .badge{display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:radial-gradient(#fffef6,#f3e3bd);box-shadow:inset 0 -2px 0 rgba(120,85,40,.3)}
.farm-coin .v{min-width:44px;text-align:left}
.farm-lvl{padding:3px 13px;border-radius:999px;border:2.5px solid #e2b25f;background:linear-gradient(#fffdf4,#f8ecd0);box-shadow:0 3px 0 rgba(120,85,40,.25);font-size:13px;color:#7a5a36}
.farm-status{position:absolute;right:16px;top:14px;display:flex;flex-direction:column;align-items:flex-end;gap:7px;pointer-events:none}
.farm-clock{padding:5px 15px 5px 10px;border-radius:999px;border:3px solid #fbe9bd;background:linear-gradient(#8a5a2e,#6b4320);box-shadow:0 4px 0 rgba(70,40,15,.45),0 10px 20px rgba(30,60,20,.2);font-size:16px;color:#fff9e6;text-shadow:0 2px 0 #4a2a10}
.farm-pantry{display:flex;gap:11px;padding:4px 14px;border-radius:14px;border:2.5px solid #e2b25f;background:rgba(255,249,234,.9);box-shadow:0 3px 0 rgba(120,85,40,.22);font-size:13px;color:#6d4a26}
.farm-pantry span{display:flex;align-items:center;gap:3px}
.farm-pantry b{font-size:14px;color:#4f3318}
.farm-goal{position:absolute;left:50%;top:14px;transform:translateX(-50%);transform-origin:50% 50%;padding:5px 20px 5px 7px;font-size:15px;border-radius:999px;border:3px solid #fff8e2;background:linear-gradient(#ffd96e,#ffb53e);box-shadow:0 4px 0 #c97c1e,0 10px 20px rgba(40,50,20,.2);color:#5a3412;max-width:54vw}
.farm-goal .g-ico{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:radial-gradient(#fffef6,#ffe9b0);box-shadow:inset 0 -2px 0 rgba(160,100,30,.25);flex:none}
.farm-goal b{color:#b0560f}
.farm-toast{position:absolute;left:50%;top:74px;transform:translateX(-50%);background:rgba(84,52,26,.94);color:#fff8e8;padding:8px 22px;border-radius:999px;border:2.5px solid #fbe9bd;font-size:15px;font-weight:800;white-space:nowrap;opacity:0;pointer-events:none;box-shadow:0 6px 18px rgba(0,0,0,.28);transition:opacity .15s}
.farm-seeds{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:10px;padding:10px 12px 7px;border-radius:24px;background:linear-gradient(rgba(126,80,40,.9),rgba(96,57,25,.92));border:3px solid #f6e2b6;box-shadow:0 6px 0 rgba(60,35,15,.35),0 12px 24px rgba(20,40,10,.25);pointer-events:none}
.farm-seed{position:relative;width:104px;padding:9px 6px 6px;border-radius:18px;border:3px solid #fff7e2;background:linear-gradient(#fffbf2,#f2e2c2);box-shadow:0 4px 0 rgba(90,55,25,.4);font-family:inherit;color:#5a3a1c;cursor:pointer;pointer-events:auto;display:flex;flex-direction:column;align-items:center;line-height:1.12;transition:transform .14s cubic-bezier(.3,1.6,.5,1),background .14s,border-color .14s,box-shadow .14s,opacity .14s;outline:none}
.farm-seed .ico{font-size:27px;line-height:1.1;filter:drop-shadow(0 2px 0 rgba(90,55,25,.18))}
.farm-seed .nm{font-size:12.5px;font-weight:900;margin-top:2px}
.farm-seed .pr{font-size:11px;font-weight:800;color:#8a6a44;margin-top:2px}
.farm-seed .pr b{color:#2f8a3c}
.farm-seed .key{position:absolute;left:-7px;top:-8px;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;background:radial-gradient(#7bd46a,#46a53f);color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 0 rgba(30,80,30,.5)}
.farm-seed.sel{background:linear-gradient(#fffef2,#ffeeb0);border-color:#ffd24a;box-shadow:0 5px 0 #cf8f25,0 12px 20px rgba(30,50,20,.28);transform:translateY(-9px) scale(1.04)}
.farm-seed.sel::after{content:'';position:absolute;left:50%;top:-13px;width:12px;height:12px;background:#ffd24a;border-radius:3px;transform:translateX(-50%) rotate(45deg);box-shadow:-2px -2px 0 #fffef2}
.farm-seed.off{opacity:.55;filter:saturate(.5)}
.farm-seed.off.sel{opacity:.85}
.farm-hint{position:absolute;left:16px;bottom:16px;max-width:330px;font-size:12px;font-weight:800;line-height:1.9;color:#5a3a1c;background:rgba(255,249,234,.86);border:2.5px solid #e2b25f;padding:7px 12px;border-radius:16px;box-shadow:0 3px 0 rgba(120,85,40,.2);pointer-events:none}
.farm-hint kbd{display:inline-block;background:#fff;border:2px solid #c9a36a;border-bottom-width:3px;border-radius:7px;padding:0 5px;margin:0 2px 0 0;font-family:inherit;font-size:11px;font-weight:900;color:#5a3a1c;line-height:1.35}
.farm-hint i{font-style:normal;color:#b0771c;margin:0 6px 0 1px}
.farm-prompt{position:absolute;left:0;top:0;display:none;align-items:center;background:#fffaf0;border:3px solid #8a5a2e;border-radius:999px;padding:5px 16px 5px 6px;font-size:15px;font-weight:900;color:#53351a;white-space:nowrap;box-shadow:0 4px 0 rgba(90,55,25,.35),0 10px 18px rgba(0,0,0,.2);pointer-events:none;will-change:transform}
.farm-prompt.soft{background:rgba(255,250,240,.9);border-color:#c9a36a;color:#806a4e;font-size:13.5px;padding:4px 13px}
.farm-prompt.alert{background:#fff0c2;border-color:#ff9d2e;box-shadow:0 4px 0 rgba(180,100,20,.4),0 0 0 5px rgba(255,200,80,.35),0 10px 18px rgba(0,0,0,.2)}
.farm-prompt kbd{display:inline-flex;align-items:center;justify-content:center;min-width:27px;height:27px;background:radial-gradient(#7bd46a,#43a53f);color:#fff;border:2px solid #fff;border-radius:50%;padding:0 6px;margin-right:8px;font-family:inherit;font-size:14px;font-weight:900;box-shadow:0 2px 0 #2f7a2a}
.farm-prompt .gain{color:#2f8a3c;margin-left:6px}
.farm-prompt .cost{color:#b0771c;margin-left:6px}
.farm-prompt .bar{display:inline-block;width:64px;height:8px;border-radius:99px;background:#e6d7b8;margin-left:8px;overflow:hidden;vertical-align:middle;border:1px solid #cdb487}
.farm-prompt .bar i{display:block;height:100%;background:linear-gradient(#8fe06a,#58b94a);border-radius:99px}
.farm-bubble{position:absolute;left:0;top:0;display:none;font-size:30px;line-height:1;pointer-events:none;filter:drop-shadow(0 3px 0 rgba(60,30,10,.35));will-change:transform}
.farm-float{position:absolute;left:0;top:0;font-weight:900;font-size:20px;white-space:nowrap;color:#fff;pointer-events:none;text-shadow:0 2px 0 #5a3416,0 3px 0 rgba(40,20,6,.6),0 0 10px rgba(255,255,255,.6);will-change:transform,opacity}
.farm-vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 72%,rgba(25,45,15,.16) 100%)}
.farm-tools{display:flex;gap:6px;pointer-events:auto}
.farm-tool{font-family:inherit;font-weight:900;font-size:13px;color:#5a3a1c;padding:4px 11px;border-radius:999px;border:2.5px solid #e2b25f;background:linear-gradient(#fffdf4,#f8ecd0);box-shadow:0 3px 0 rgba(120,85,40,.25);cursor:pointer;outline:none;line-height:1.35;white-space:nowrap}
.farm-tool:hover{background:linear-gradient(#fffef8,#ffefc9)}
.farm-tool:active{transform:translateY(2px);box-shadow:none}
.farm-tool.off{opacity:.55;filter:grayscale(.45)}
.farm-paused{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);padding:12px 32px;border-radius:24px;background:rgba(70,45,22,.78);border:3px solid #fbe9bd;color:#fff9e6;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.32);pointer-events:none;display:none}
.farm-paused b{display:block;font-size:30px;font-weight:900;letter-spacing:1px;text-shadow:0 2px 0 #4a2a10}
.farm-paused small{display:block;margin-top:3px;font-size:13px;font-weight:800;opacity:.85}
.farm-intro{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:auto;z-index:30;background:radial-gradient(ellipse at 50% 30%, rgba(255,253,235,.18), rgba(40,70,35,.18) 60%, rgba(20,35,15,.42));backdrop-filter:blur(1.5px);transition:opacity .45s ease, transform .45s ease}
.farm-intro.hide{opacity:0;pointer-events:none;transform:scale(1.02)}
.farm-intro-card{position:relative;text-align:center;padding:28px 42px 24px;border-radius:34px;background:linear-gradient(180deg,#fffaf0 0%,#f7ecd2 100%);border:4px solid #f6e2b6;box-shadow:0 10px 0 rgba(90,58,28,.22),0 24px 50px rgba(20,40,10,.28);max-width:min(560px,88vw);color:#5a3a1c}
.farm-intro-card::before,.farm-intro-card::after{content:'🍃';position:absolute;font-size:28px;filter:drop-shadow(0 3px 0 rgba(60,40,20,.15))}
.farm-intro-card::before{left:-10px;top:18px;transform:rotate(-18deg)}
.farm-intro-card::after{right:-10px;top:18px;transform:scaleX(-1) rotate(-18deg)}
.farm-intro-leaf{display:inline-block;width:34px;height:34px;margin-bottom:4px;animation:farm-bob 2.8s ease-in-out infinite}
.farm-intro-leaf svg{width:100%;height:100%}
.farm-intro-welcome{font-size:14px;font-weight:900;letter-spacing:2.5px;text-transform:uppercase;color:#8a6a44;margin:0 0 6px}
.farm-intro-title{margin:0;font-size:58px;line-height:.95;font-weight:900;color:#4f7a2f;text-shadow:0 3px 0 #e8f3c8,0 6px 0 rgba(90,120,50,.12);letter-spacing:.5px}
.farm-intro-title span{display:block;font-size:20px;line-height:1.2;margin-top:10px;color:#b06a2a;text-shadow:none;font-weight:900;letter-spacing:1px}
.farm-intro-sub{margin:14px 0 0;font-size:14px;font-weight:800;color:#7a5f3d}
.farm-intro-icons{margin:14px 0 4px;font-size:24px;letter-spacing:8px;filter:drop-shadow(0 2px 0 rgba(90,55,25,.12))}
.farm-intro-btn{margin-top:16px;display:inline-flex;align-items:center;gap:10px;font-family:inherit;font-size:20px;font-weight:900;color:#fffaf0;background:linear-gradient(180deg,#7bc45a 0%,#4ea63a 100%);border:3px solid #f6e8b8;padding:11px 34px;border-radius:999px;box-shadow:0 5px 0 #3a7e2c,0 12px 22px rgba(40,80,20,.25);cursor:pointer;transition:transform .08s,box-shadow .08s;outline:none}
.farm-intro-btn:hover{transform:translateY(-2px);box-shadow:0 7px 0 #3a7e2c,0 16px 26px rgba(40,80,20,.28)}
.farm-intro-btn:active{transform:translateY(3px);box-shadow:0 2px 0 #3a7e2c,0 6px 12px rgba(40,80,20,.2)}
.farm-intro-btn .dot{width:10px;height:10px;border-radius:50%;background:#ffe36e;box-shadow:0 0 0 3px rgba(255,227,110,.3)}
.farm-intro-note{margin:12px 0 0;font-size:11px;font-weight:800;color:#9a8568}
.farm-intro-cloud{position:absolute;font-size:44px;opacity:.75;pointer-events:none;animation:farm-drift 8s ease-in-out infinite}
.farm-intro-cloud.c1{left:8%;top:12%;animation-delay:-1s}
.farm-intro-cloud.c2{right:8%;top:16%;animation-delay:-3.5s;font-size:36px}
.farm-intro-cloud.c3{left:14%;bottom:14%;animation-delay:-5s;font-size:30px}
@keyframes farm-bob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-7px) rotate(4deg)}}
@keyframes farm-drift{0%,100%{transform:translateX(0) translateY(0)}50%{transform:translateX(10px) translateY(-6px)}}
@media (max-width:960px){.farm-hint{display:none}.farm-seed{width:88px}.farm-goal{max-width:44vw;font-size:13px}.farm-pantry{display:none}.farm-tool{padding:4px 8px;font-size:12px}.farm-intro-title{font-size:44px}.farm-intro-card{padding:22px 24px 20px}}
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(p,C)=>{const L=document.createElement(p);return L.className=C,n.appendChild(L),L};let f=540,h=!1;const m=u("div","farm-wallet"),x=document.createElement("div");x.className="farm-coin",x.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,m.appendChild(x);const _=x.querySelector(".v"),g=document.createElement("div");g.className="farm-chip farm-lvl",g.textContent="🛖 Choza · nivel 1",m.appendChild(g);const d=u("div","farm-status"),w=document.createElement("div");w.className="farm-chip farm-clock";const y=h?"🌧️":"☀️";w.innerHTML=`<span class="clock-v">${y} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,d.appendChild(w);const v=w.querySelector(".clock-v"),R=document.createElement("div");R.className="farm-chip farm-pantry",d.appendChild(R);const b=document.createElement("div");b.className="farm-tools",d.appendChild(b);const E=(p,C,L)=>{const G=document.createElement("button");return G.type="button",G.className="farm-tool",G.textContent=p,G.title=C,G.addEventListener("pointerdown",ne=>ne.preventDefault()),G.addEventListener("click",()=>{qr(),L()}),b.appendChild(G),G},P=E("⏸️","Pausar (P)",()=>Nh(!ws)),A=E("⏩ 1x","Velocidad del tiempo (T)",()=>Uh()),T=E("🎵","Sonido ambiente (M)",()=>Fh());E("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){Rh=!0;try{localStorage.removeItem(Ru)}catch{}location.reload()}});const z=u("div","farm-chip farm-goal"),N=u("div","farm-toast"),k=u("div","farm-paused");k.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const H=u("div","farm-intro");H.innerHTML=`
    <div class="farm-intro-cloud c1">☁️</div>
    <div class="farm-intro-cloud c2">☁️</div>
    <div class="farm-intro-cloud c3">☁️</div>
    <div class="farm-intro-card">
      <div class="farm-intro-leaf">${l}</div>
      <p class="farm-intro-welcome">Bienvenido a</p>
      <h1 class="farm-intro-title">Villa Serena<span>Tu granjita acogedora</span></h1>
      <p class="farm-intro-sub">Planta, cuida animales y haz crecer tu hogar.</p>
      <div class="farm-intro-icons">🌾 🥕 🍓 🐔 🐄</div>
      <button type="button" class="farm-intro-btn" id="farm-intro-btn"><span class="dot"></span>Empezar</button>
      <p class="farm-intro-note">Toca o pulsa Enter para comenzar</p>
    </div>`;const q=H.querySelector("#farm-intro-btn"),X=u("div","farm-seeds"),$=u("div","farm-hint");$.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const Y=u("div","farm-prompt"),re=u("div","farm-water");re.style.cssText='position:absolute;top:14px;right:14px;padding:8px 12px;border-radius:999px;background:rgba(255,250,235,.94);color:#2f6f93;font:800 14px/1 "Trebuchet MS",system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.12);pointer-events:none;z-index:6',n.appendChild(re);const he=[];nr.forEach((p,C)=>{const L=document.createElement("button");L.type="button",L.className="farm-seed",L.innerHTML=`<span class="key">${C+1}</span><span class="ico">${p.icon}</span><span class="nm">${p.name}</span><span class="pr"><b>${p.cost} ${l}</b> → +${p.sell-p.cost}</span>`,L.addEventListener("pointerdown",G=>G.preventDefault()),L.addEventListener("click",()=>{bs=C,cc(),qr()}),X.appendChild(L),he.push(L)});const de=p=>{const C=document.createElement("div");return C.className="farm-bubble",C.textContent=p,n.appendChild(C),C},ke=de("⬆️"),He=(p,C,L,G=1,ne=1)=>{const te=document.createElement("canvas");te.width=p,te.height=C,L(te.getContext("2d"));const ve=new wf(te);return ve.colorSpace=En,ve.wrapS=ve.wrapT=ds,ve.repeat.set(G,ne),ve.anisotropy=4,ve},ce=He(256,256,p=>{p.fillStyle="#8ccf5c",p.fillRect(0,0,256,256);for(let G=0;G<8;G+=2)p.fillStyle="rgba(255,255,255,0.055)",p.fillRect(0,G*32,256,32);for(let G=1;G<8;G+=2)p.fillStyle="rgba(20,80,20,0.05)",p.fillRect(0,G*32,256,32);const C=va(7),L=["#7fc252","#97d769","#84c857","#a2dd75","#74b74c","#8fd260"];for(let G=0;G<1100;G++)p.fillStyle=L[Math.floor(C()*L.length)],p.globalAlpha=.35+C()*.4,p.fillRect(C()*256,C()*256,1.5+C()*2.5,2+C()*4);p.globalAlpha=1},15,12),Me=He(128,128,p=>{p.fillStyle="#7c4e2d",p.fillRect(0,0,128,128);const C=va(21);for(let L=0;L<4;L++){const G=L*32;p.fillStyle="#61391f",p.fillRect(0,G+20,128,7),p.fillStyle="rgba(255,220,170,0.16)",p.fillRect(0,G+4,128,5)}for(let L=0;L<260;L++)p.fillStyle=C()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",p.fillRect(C()*128,C()*128,2,2)}),ee=(p,C,L,G,ne)=>He(128,128,te=>{te.fillStyle=p,te.fillRect(0,0,128,128);for(let ve=0;ve<4;ve++){const Ue=ve*32;te.fillStyle=L,te.fillRect(0,Ue+1,128,4),te.fillStyle=C,te.fillRect(0,Ue+27,128,5);for(let Ee=-1;Ee<5;Ee++){const Te=Ee*32+(ve%2?16:0);te.fillStyle=C,te.fillRect(Te,Ue,3,32),te.fillStyle="rgba(0,0,0,0.10)",te.fillRect(Te+3,Ue+1,5,30)}}},G,ne),se=(()=>{const p=document.createElement("canvas");p.width=256,p.height=96;const C=p.getContext("2d");C.fillStyle="#f9e9c4",C.fillRect(0,0,256,96),C.strokeStyle="#9a6634",C.lineWidth=10,C.strokeRect(5,5,246,86),C.fillStyle="#6b3f1c",C.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',C.textAlign="center",C.textBaseline="middle",C.fillText("Mi Granja",128,52);const L=new wf(p);return L.colorSpace=En,L})(),M={box:new Bs(1,1,1),sph:new Go(1,16,12),puff:new Qf(1,1),cone:new ml(1,1,12),cyl:new Bi(1,1,1,14),plane:new Os(1,1),quad:new Os(1,1).rotateX(-Math.PI/2),ring:new Ya(.46,.6,28)},Be=new Map,D=(p,C={})=>{const L=`${p}|${C.rough??.85}|${C.metal??0}|${C.emissive??""}|${C.ei??1}|${C.flat?1:0}|${C.map?.uuid??""}|${C.opacity??1}`;let G=Be.get(L);return G||(G=new Fn({color:p,roughness:C.rough??.85,metalness:C.metal??0,flatShading:!!C.flat,map:C.map??null}),C.emissive!==void 0&&(G.emissive=new gt(C.emissive),G.emissiveIntensity=C.ei??1),C.opacity!==void 0&&(G.transparent=!0,G.opacity=C.opacity),Be.set(L,G)),G},Xe=new Map,me=(p,C=1)=>{const L=p+"|"+C;let G=Xe.get(L);return G||(G=new Tn({color:p,transparent:C<1,opacity:C}),Xe.set(L,G)),G},S=(p,C,L,G,ne,te,ve=1,Ue=1,Ee=1,Te={})=>{const Ce=new ut(C,L);return Ce.position.set(G,ne,te),Ce.scale.set(ve,Ue,Ee),Te.r&&Ce.rotation.set(Te.r[0],Te.r[1],Te.r[2]),Ce.castShadow=Te.s!==!1,Ce.receiveShadow=!!Te.rec,p.add(Ce),Ce},V=He(1,256,p=>{const C=p.createLinearGradient(0,0,0,256);C.addColorStop(0,"#7ec8f2"),C.addColorStop(.45,"#bfe8ff"),C.addColorStop(.78,"#eaf8ff"),C.addColorStop(1,"#f8fff0"),p.fillStyle=C,p.fillRect(0,0,1,256)});s.background=V,s.fog=new hr(14676991,28,78);const xe=new Va(15924223,8038490,1.25);s.add(xe);const ae=new Dr(16773320,2.45);ae.position.set(-16,26,12),ae.target.position.set(1,0,-.5),ae.castShadow=!0,ae.shadow.mapSize.set(2048,2048),ae.shadow.camera.left=-22,ae.shadow.camera.right=22,ae.shadow.camera.top=20,ae.shadow.camera.bottom=-20,ae.shadow.camera.near=6,ae.shadow.camera.far=68,ae.shadow.bias=-6e-4,ae.shadow.normalBias=.03,s.add(ae,ae.target);const ze=new Dr(13625599,.45);ze.position.set(18,14,-10),s.add(ze),S(s,M.plane,D(16777215,{map:ce,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Se=[D(9161067,{flat:!0,rough:1}),D(8241248,{flat:!0,rough:1}),D(9752692,{flat:!0,rough:1})];S(s,M.sph,Se[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),S(s,M.sph,Se[1],-8,-1,-17.5,11,4.6,6,{s:!1}),S(s,M.sph,Se[2],20,-.8,-17,9,3.6,5,{s:!1}),S(s,M.sph,Se[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),S(s,M.sph,Se[2],-1,-.7,-20,14,3.6,6,{s:!1});const $e=D(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),oe=[],U=(p,C,L,G,ne)=>{const te=new tt;te.position.set(p,C,L),s.add(te),S(te,M.sph,$e,0,0,0,1.8*G,.7*G,1.1*G,{s:!1}),S(te,M.sph,$e,-1.2*G,-.05*G,.2*G,1.2*G,.55*G,.9*G,{s:!1}),S(te,M.sph,$e,1.25*G,-.05*G,-.1*G,1.3*G,.58*G,.95*G,{s:!1}),S(te,M.sph,$e,.3*G,.22*G,-.1*G,1*G,.5*G,.8*G,{s:!1}),oe.push({g:te,baseX:p,sp:ne,phase:Math.random()*Math.PI*2})};U(-18,14,-28,1.2,.08),U(-2,15.5,-34,1.6,.05),U(16,13.5,-30,1.1,.07),U(28,16,-36,1.8,.04),U(-32,15,-35,1.4,.045);const I=D(14204810,{rough:1,flat:!0}),Z=D(13610616,{rough:1,flat:!0});S(s,M.box,I,-3.8,.015,-.2,2.2,.03,4.2,{s:!1,rec:!0,r:[0,.08,0]}),S(s,M.box,Z,-1.4,.015,2.2,2.6,.03,1.6,{s:!1,rec:!0,r:[0,-.12,0]}),S(s,M.box,I,-6.2,.015,-1.2,1.8,.03,3.8,{s:!1,rec:!0}),S(s,M.box,Z,4.6,.015,3.2,3.2,.03,1.5,{s:!1,rec:!0,r:[0,.18,0]}),S(s,M.box,I,-9.2,.015,4.8,1.4,.03,2.6,{s:!1,rec:!0,r:[0,-.35,0]});const pe=D(14275270,{rough:1,flat:!0});for(let p=0;p<5;p++)S(s,M.cyl,pe,-4.6-p*.55,.03,1.1+p*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,p*.5,0]});const Re=[],we=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],qe=.3;let Oe=!1;const _e={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},We=(p,C)=>{if(Oe){const L=p-60,G=C-60;return!!(L<-2.75||L>2.75||G<-2.2||G>2.35||_e.bed&&L>-2.8&&L<-1&&G>-2.5&&G<-.2||_e.table&&Math.hypot(L-.2,G-.1)<.85||_e.kitchen&&L>-3&&L<-1.4&&G>.9&&G<1.8||L>1.45&&L<2.8&&G>-2.3&&G<-1.2)}if(p<-11.4||p>14.6||C<-9.2||C>8)return!0;for(const L of we)if(p>L.x1-qe&&p<L.x2+qe&&C>L.z1-qe&&C<L.z2+qe)return!0;for(const L of Re){const G=p-L.x,ne=C-L.z,te=L.r+qe;if(G*G+ne*ne<te*te)return!0}if(p>6.1&&p<12.9&&C>-3.6&&C<4.3){const L=p>6.78&&p<12.22&&C>-2.98&&C<3.62,G=p>8.86&&p<10.34&&C>3.3;if(!L&&!G)return!0}return!1},K=D(9067062),ye=[D(5810251,{flat:!0,rough:1}),D(7060824,{flat:!0,rough:1}),D(4888132,{flat:!0,rough:1})],W=(p,C,L,G)=>{const ne=new tt;ne.position.set(p,0,C),s.add(ne),S(ne,M.cyl,K,0,.8*L,0,.17*L,1.6*L,.17*L);const te=ye[G%3],ve=ye[(G+1)%3];S(ne,M.puff,te,0,2.3*L,0,1.15*L,.95*L,1.15*L),S(ne,M.puff,ve,.7*L,1.9*L,.25*L,.75*L,.65*L,.75*L,{s:!1}),S(ne,M.puff,te,-.65*L,2*L,-.2*L,.72*L,.62*L,.72*L,{s:!1}),S(ne,M.puff,ve,.1*L,3*L,-.15*L,.68*L,.58*L,.68*L,{s:!1})};W(-15,-12,1.6,0),W(-9.5,-13.5,1.45,1),W(-3.8,-14.2,1.7,2),W(2.6,-14.6,1.5,0),W(8.5,-13.2,1.6,1),W(14.5,-12.6,1.8,2),W(19.5,-13.4,1.5,0),W(-11.2,-6.6,1.05,1),W(-2.2,-9.4,1.1,2),W(4.3,-9,1,0),W(13.7,-8.2,1.15,1),W(15.3,-3.4,.95,2),W(-13.4,.4,1.1,0),W(16.4,4.6,.95,1),Re.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const Q=va(31),fe=[D(14272674,{rough:1}),D(13482131,{rough:1}),D(14865328,{rough:1})],Fe=(p,C)=>S(s,M.cyl,fe[Math.floor(Q()*3)],p+(Q()-.5)*.14,.045,C+(Q()-.5)*.1,.42+Q()*.1,.09,.38+Q()*.08,{r:[0,Q()*3,0],s:!1,rec:!0});for(let p=-2.95;p<5.25;p+=.74)Fe(-6.2,p);for(let p=-5.45;p<12.3;p+=.74)Fe(p,5.6);Fe(9.6,4.95),Fe(9.6,4.35);const Ve=new tt;Ve.position.set(-10.3,0,6.3),s.add(Ve);const Ke=new ut(new Jf(1,30),D(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Ke.rotation.x=-Math.PI/2,Ke.position.y=.03,Ke.scale.set(1.85,1.25,1),Ke.receiveShadow=!0,Ve.add(Ke);const j=D(12105130,{flat:!0,rough:1});for(let p=0;p<7;p++){const C=p/7*Yi+.3;S(Ve,M.puff,p%2?j:D(13026232,{flat:!0,rough:1}),Math.cos(C)*1.9,.1,Math.sin(C)*1.3,.27,.18,.22,{s:!1})}for(let p=0;p<3;p++){const C=p*2.1+.5;S(Ve,M.cyl,D(5221964),Math.cos(C)*.9,.055,Math.sin(C)*.6,.26-p*.04,.02,.24,{s:!1})}S(Ve,M.sph,D(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),Re.push({x:-10.3,z:6.3,r:1.8});const Ne=new tt;Ne.visible=!1,s.add(Ne),S(Ne,M.sph,D(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),S(Ne,M.sph,D(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),S(Ne,M.cyl,D(7029800),0,.15,0,.018,.14,.018,{s:!1});const ue=new ut(M.ring,new Tn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));ue.rotation.x=-Math.PI/2,ue.position.set(-9.6,.045,5.9),ue.visible=!1,s.add(ue);const Ie=D(5217863,{flat:!0,rough:1}),Je=D(6533974,{flat:!0,rough:1}),Ye=(p,C,L)=>{S(s,M.puff,Ie,p,.3*L,C,.5*L,.42*L,.48*L),S(s,M.puff,Je,p+.35*L,.26*L,C+.1*L,.36*L,.32*L,.36*L,{s:!1}),S(s,M.puff,Ie,p-.32*L,.24*L,C-.05*L,.34*L,.3*L,.34*L,{s:!1})};Ye(-8.5,-3.05,.85),Ye(-7.55,-3.2,.62),Ye(-10,-2.9,.95),Ye(13.4,5,.9),Ye(5.2,-3.5,.8),Ye(-.9,-3.6,.85),Ye(-5.4,7.4,.9),S(s,M.puff,j,-1.2,.16,7.5,.4,.26,.34,{s:!1}),Re.push({x:-1.2,z:7.5,r:.3});const ct=va(1337),At=[16775408,16767050,16224179,16747100,12164336],qt=At.map(p=>D(p,{rough:.7,emissive:p,ei:.08})),Ct=D(5217855),St=(p,C)=>!(p<-11.2||p>14.4||C<-9||C>7.9||p>-9.9&&p<-2.6&&C>-9&&C<-2.3||p>-3.6&&p<4.7&&C>-2.1&&C<4.4||p>5.9&&p<13.1&&C>-3.9&&C<4.7||Math.abs(p+6.2)<.75&&C>-3.4&&C<6||Math.abs(C-5.6)<.75&&p>-6.9&&p<13||Math.hypot(p+10.3,C-6.3)<2.3||Math.abs(p-9.6)<.6&&C>3.8&&C<6.1);for(let p=0,C=0;p<46&&C<600;C++){const L=-11+ct()*25.2,G=-8.8+ct()*16.6;if(!St(L,G))continue;p++;const ne=.16+ct()*.14;S(s,M.cyl,Ct,L,ne/2,G,.018,ne,.018,{s:!1}),S(s,M.sph,qt[Math.floor(ct()*At.length)],L,ne+.04,G,.075,.06,.075,{s:!1})}const Dt=new tt;Dt.position.set(-3.9,0,4.68),s.add(Dt);for(const p of[-.55,.55])S(Dt,M.box,D(9067060),p,.62,0,.1,1.24,.1);S(Dt,M.box,D(10512954),0,1.18,0,1.6,.66,.1);const pi=new ut(M.plane,D(16777215,{map:se,rough:.9}));pi.position.set(0,1.18,.056),pi.scale.set(1.5,.58,1),Dt.add(pi),Re.push({x:-3.9,z:4.68,r:.3});const nn=new tt;nn.position.set(-6.2,0,-6),s.add(nn);const _n=D(16642521),An=D(8145962),Zn=D(12235430),Si=D(12086071),Rn=D(16767095,{emissive:16758346,ei:.7}),Mn=D(16777215,{map:ee("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),Gn=D(16777215,{map:ee("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),Cn=D(16777215,{map:ee("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),Ei=(p,C,L,G,ne,te,ve,Ue)=>{const Ee=new tt;p.add(Ee);const Te=L/2,Ce=Math.hypot(Te,ne),be=Math.atan2(ne,Te),De=S(Ee,M.box,ve,0,G+ne/2,te+Te/2,C,.16,Ce,{r:[be,0,0]}),et=S(Ee,M.box,ve,0,G+ne/2,te-Te/2,C,.16,Ce,{r:[-be,0,0]}),je=new xl;je.moveTo(-Te,0),je.lineTo(Te,0),je.lineTo(0,ne),je.closePath();const ft=new Xa(je,{depth:C,bevelEnabled:!1});ft.rotateY(Math.PI/2),ft.translate(-C/2,0,0),S(Ee,ft,_n,0,G,te),S(Ee,M.box,D(Ue),0,G+ne+.05,te,C+.14,.16,.3);for(const xt of[-1,1])S(Ee,M.cyl,Rn,xt*(C/2+.012),G+ne*.4,te,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:Ee,front:De,back:et}},On=(p,C,L,G,ne)=>{const te=new tt;te.position.set(C,L,G),te.scale.setScalar(ne),p.add(te),S(te,M.box,D(16775920),0,0,0,1.16,1.12,.12),S(te,M.box,Rn,0,0,.05,.92,.88,.08,{s:!1}),S(te,M.box,An,0,0,.1,.08,.9,.04,{s:!1}),S(te,M.box,An,0,0,.1,.94,.08,.04,{s:!1}),S(te,M.box,D(11105343),0,-.66,.16,1.22,.2,.28);for(let ve=0;ve<4;ve++){const Ue=-.42+ve*.28;S(te,M.sph,D([16739179,16767050,16224179,16777215][ve]),Ue,-.5,.22,.075,.075,.075,{s:!1}),S(te,M.sph,D(5217855),Ue+.07,-.56,.2,.06,.05,.06,{s:!1})}};S(nn,M.box,Zn,0,.2,0,5.8,.4,4.6,{rec:!0}),S(nn,M.box,_n,0,1.65,0,5.4,2.5,4.2);for(const p of[-1,1])for(const C of[-1,1])S(nn,M.box,An,p*2.7,1.65,C*2.1,.18,2.5,.18);S(nn,M.box,An,0,2.86,2.12,5.5,.16,.1),S(nn,M.box,An,0,1.46,2.16,1.18,1.92,.16);const Bn=new tt;Bn.position.set(-.44,.4,2.25),nn.add(Bn),S(Bn,M.box,Si,.44,.8,0,.88,1.6,.09),S(Bn,M.cyl,Si,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),S(Bn,M.box,D(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),S(Bn,M.box,D(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),S(Bn,M.sph,D(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),S(nn,M.box,D(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),S(nn,M.box,D(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),On(nn,-1.65,1.95,2.15,1),On(nn,1.65,1.95,2.15,1),S(nn,M.cyl,An,.95,.95,2.72,.05,1.6,.05),S(nn,M.box,An,.82,1.72,2.72,.3,.06,.06,{s:!1}),S(nn,M.sph,D(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const Ti=Ei(nn,6,5,2.9,1.35,-.05,Mn,9324080),mn=new tt;nn.add(mn),S(mn,M.box,D(12015679),1.7,3.55,-.85,.55,1.6,.55),S(mn,M.box,D(9388591),1.7,4.42,-.85,.7,.16,.7);const Pn=new tt;nn.add(Pn),S(Pn,M.box,_n,0,3.65,-.05,4.6,1.5,3.5),S(Pn,M.box,D(15260093),0,2.97,1.86,5,.16,.5);for(const p of[-1,1])S(Pn,M.box,An,p*2.3,3.65,1.7,.16,1.5,.16);for(const p of[-1,1])S(Pn,M.box,An,p*2.3,3.65,-1.8,.16,1.5,.16);S(Pn,M.box,An,0,4.38,1.73,4.7,.14,.1),On(Pn,-1.1,3.76,1.74,.84),On(Pn,1.1,3.76,1.74,.84);const Qi=Ei(Pn,5.6,4.6,4.48,1.5,-.15,Gn,10240809);S(Pn,M.box,D(12015679),1.45,5.12,-.85,.6,1.7,.6),S(Pn,M.box,D(9388591),1.45,6.04,-.85,.76,.18,.76);const B=new tt;nn.add(B);const ie=D(15974734,{rough:.35,metal:.6});S(B,M.box,ie,0,6.06,-.15,5.2,.1,.14,{s:!1}),S(B,M.cyl,D(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),S(B,M.cone,ie,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),S(B,M.sph,ie,0,7.04,-.15,.09,.09,.09,{s:!1});for(const p of[-.95,.95])S(B,M.cyl,An,p,1.15,2.72,.06,2.3,.06);for(let p=0;p<6;p++)S(B,M.box,D(p%2?16774108:14833226),-.92+p*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let p=0;p<7;p++)S(B,M.cone,D([16767050,14833226,6538685,16774108,16224179][p%5]),-1.02+p*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const J=new tt;J.position.set(60,0,60),J.visible=!1,s.add(J);const Ae=He(128,128,p=>{p.fillStyle="#d8b07a",p.fillRect(0,0,128,128);for(let C=0;C<8;C++)for(let L=0;L<2;L++)p.fillStyle=C%2===0?"#deb782":"#cfa46c",p.fillRect(L*64+(C%2?16:0),C*16,62,14),p.strokeStyle="rgba(120,75,35,0.25)",p.strokeRect(L*64+(C%2?16:0),C*16,62,14)},2,2),le=He(128,128,p=>{p.fillStyle="#f6e7c8",p.fillRect(0,0,128,128);for(let C=0;C<220;C++)p.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",p.fillRect(Math.random()*128,Math.random()*128,2,2);p.fillStyle="#e8d3aa",p.fillRect(0,96,128,32),p.fillStyle="#c79a63",p.fillRect(0,94,128,4)},2,1),Ze=D(16777215,{map:Ae,rough:1}),st=D(16777215,{map:le,rough:1}),at=D(15983298,{rough:1}),pt=D(12155466,{rough:1}),vt=D(9067062,{rough:1});S(J,M.box,Ze,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),S(J,M.box,st,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),S(J,M.box,st,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),S(J,M.box,st,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),S(J,M.box,at,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),S(J,M.box,at,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),S(J,M.box,at,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0});const bt=D(10119746,{rough:1});S(J,M.box,bt,0,.18,-2.53,6.1,.18,.06,{s:!1}),S(J,M.box,bt,-3.03,.18,0,.06,.18,5,{s:!1}),S(J,M.box,bt,3.03,.18,0,.06,.18,5,{s:!1}),S(J,M.box,bt,-1.9,.18,2.53,2.4,.18,.06,{s:!1}),S(J,M.box,bt,1.9,.18,2.53,2.4,.18,.06,{s:!1}),S(J,M.box,D(14266490,{rough:1}),0,1.02,-2.54,6,.06,.04,{s:!1}),S(J,M.box,D(14266490,{rough:1}),-3.04,1.02,0,.04,.06,5,{s:!1}),S(J,M.box,D(14266490,{rough:1}),3.04,1.02,0,.04,.06,5,{s:!1}),S(J,M.box,D(13208162),1.5,1.55,-2.53,.6,.9,.04,{s:!1}),S(J,M.box,D(15918799),1.5,1.55,-2.5,.48,.74,.03,{s:!1}),S(J,M.sph,D(15231610),1.5,1.45,-2.47,.1,.1,.03,{s:!1}),S(J,M.sph,D(15900853),1.62,1.55,-2.47,.07,.07,.03,{s:!1}),S(J,M.box,D(7250506),1.5,1.28,-2.47,.26,.16,.03,{s:!1}),S(J,M.box,vt,0,2.95,0,6.6,.18,.22,{s:!1}),S(J,M.box,vt,0,2.95,-1.2,6.6,.14,.16,{s:!1}),S(J,M.box,vt,0,2.95,1.2,6.6,.14,.16,{s:!1}),S(J,M.box,pt,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),S(J,M.box,pt,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),S(J,M.box,D(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),S(J,M.box,D(11065584,{emissive:13233407,ei:.7,rough:.2,metal:.05}),-3.04,1.7,-.8,.05,.95,.95,{s:!1}),S(J,M.box,D(16774863,{emissive:16771240,ei:.25,rough:.4}),-3.01,1.7,-.8,.04,.82,.82,{s:!1}),S(J,M.box,vt,-3.02,1.7,-.8,.1,1.08,.1,{s:!1}),S(J,M.box,vt,-3.02,1.7,-.8,.1,.1,1.08,{s:!1}),S(J,M.box,vt,-3.02,1.7,-1.28,.12,1.08,.1,{s:!1}),S(J,M.box,vt,-3.02,1.7,-.32,.12,1.08,.1,{s:!1}),S(J,M.box,vt,-3.02,2.2,-.8,.12,.1,1.08,{s:!1}),S(J,M.box,vt,-3.02,1.2,-.8,.12,.1,1.08,{s:!1}),S(J,M.box,D(11565642,{rough:1}),-2.92,1.14,-.8,.34,.08,1.2,{s:!1,rec:!0});for(const p of[-1,1]){const C=-.8+p*.24;S(J,M.box,D(11035962,{rough:.95}),-2.97,1.7,C,.07,.9,.42,{s:!1}),S(J,M.box,D(9392685,{rough:1}),-2.93,1.7,C,.02,.78,.06,{s:!1}),S(J,M.box,D(9392685,{rough:1}),-2.93,1.95,C,.02,.06,.3,{s:!1}),S(J,M.box,D(9392685,{rough:1}),-2.93,1.45,C,.02,.06,.3,{s:!1})}S(J,M.box,D(15902648,{rough:1}),-2.9,1.72,-1.23,.06,1,.22,{s:!1}),S(J,M.box,D(15902648,{rough:1}),-2.9,1.72,-.37,.06,1,.22,{s:!1}),S(J,M.box,D(15239584,{rough:1}),-2.88,2.18,-.8,.08,.12,1.02,{s:!1}),S(J,M.box,D(9067062),-.8,1.85,-2.53,1.1,.8,.06,{s:!1}),S(J,M.box,D(12575656),-.8,1.85,-2.5,.92,.62,.04,{s:!1}),S(J,M.sph,D(16043866),-.95,1.97,-2.47,.12,.12,.03,{s:!1}),S(J,M.box,D(7250506),-.65,1.73,-2.47,.35,.22,.03,{s:!1}),S(J,M.box,D(8308978),-.8,1.85,-2.48,.86,.28,.02,{s:!1}),S(J,M.box,D(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),S(J,M.cyl,D(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),S(J,M.sph,D(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),S(J,M.sph,D(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const mt=new ut(M.box,D(13204050,{rough:1}));mt.position.set(0,.06,2.2),mt.scale.set(1.2,.04,.7),mt.receiveShadow=!0,J.add(mt);const Et=new tt;Et.position.set(0,0,2.56),J.add(Et),S(Et,M.box,D(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),S(Et,M.box,D(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),S(Et,M.box,D(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),S(Et,M.box,D(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),S(Et,M.box,D(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),S(Et,M.box,D(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),S(Et,M.box,D(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),S(Et,M.sph,D(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const kt=new C0(16769704,0,12);kt.position.set(0,2.6,0),J.add(kt),S(J,M.sph,D(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const sn=new tt;sn.position.set(2.1,0,-1.8),J.add(sn),S(sn,M.box,D(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const p of[-1,1])for(const C of[-1,1])S(sn,M.box,D(8015406,{rough:1}),p*.45,.22,C*.28,.1,.44,.1,{s:!1});S(sn,M.box,D(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),S(sn,M.cyl,D(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const rn={},es={bed:()=>{const p=new tt;return p.position.set(-1.9,0,-1.4),J.add(p),S(p,M.box,D(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),S(p,M.box,D(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),S(p,M.box,D(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),S(p,M.box,D(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),S(p,M.box,D(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),p},table:()=>{const p=new tt;return p.position.set(.2,0,.1),J.add(p),S(p,M.cyl,D(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),S(p,M.cyl,D(10119743),0,.28,0,.1,.56,.1,{s:!1}),S(p,M.sph,D(16773580),0,.68,0,.18,.12,.18,{s:!1}),S(p,M.sph,D(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),S(p,M.sph,D(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),p},lamp:()=>{const p=new tt;return p.position.set(2.5,0,.9),J.add(p),S(p,M.cyl,D(10119743),0,.55,0,.08,1.1,.08,{s:!1}),S(p,M.cyl,D(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),S(p,M.sph,D(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),p},rug:()=>{const p=new tt;return p.position.set(-.2,0,.2),J.add(p),S(p,M.cyl,D(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),S(p,M.cyl,D(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),p},kitchen:()=>{const p=new tt;return p.position.set(-2.2,0,1.3),J.add(p),S(p,M.box,D(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),S(p,M.box,D(14140068),0,.92,0,1.45,.08,.75,{s:!1}),S(p,M.box,D(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),S(p,M.cyl,D(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),S(p,M.box,D(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),p}},ge=()=>{for(const p of Object.keys(_e)){const C=_e[p],L=!!rn[p];C&&!L&&(rn[p]=es[p]()),!C&&L&&(rn[p].removeFromParent(),delete rn[p])}};ge();const Pe=new tt;Pe.position.set(-11.2,0,-5.6),s.add(Pe),S(Pe,M.box,D(15918799,{rough:1}),0,1.1,0,3.6,2.2,3),S(Pe,M.box,D(14139285,{rough:1}),0,.1,1.55,1.1,.08,.55,{s:!1}),S(Pe,M.box,D(8015663,{rough:1}),0,1,1.52,1.05,1.85,.1,{s:!1}),S(Pe,M.box,D(11102527,{rough:.95}),0,.95,1.56,.86,1.65,.08,{s:!1}),S(Pe,M.sph,D(16765802,{rough:.4}),.3,.95,1.62,.045,.045,.045,{s:!1}),S(Pe,M.box,D(8015663),-1.05,1.25,1.52,.1,.85,.1,{s:!1}),S(Pe,M.box,D(8015663),1.05,1.25,1.52,.1,.85,.1,{s:!1}),S(Pe,M.box,D(16774064,{emissive:16768901,ei:.9}),1.15,1.35,0,.06,.6,.6,{s:!1}),S(Pe,M.box,D(8015663),1.15,1.35,0,.1,.68,.08,{s:!1}),S(Pe,M.box,D(8015663),1.15,1.35,0,.1,.08,.68,{s:!1}),S(Pe,M.box,D(16774064,{emissive:16768901,ei:.7}),-1.15,1.35,0,.06,.55,.55,{s:!1}),S(Pe,M.box,D(8015663),-1.15,1.35,0,.1,.62,.08,{s:!1}),S(Pe,M.box,D(8015663),-1.15,1.35,0,.1,.08,.62,{s:!1}),S(Pe,M.box,D(5212794,{rough:1}),-.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,.42]}),S(Pe,M.box,D(5212794,{rough:1}),.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,-.42]}),S(Pe,M.box,D(8015663),0,2.98,0,.14,.14,3.7,{s:!1}),S(Pe,M.cyl,D(9067062),1.9,.7,1.2,.06,1.4,.06,{s:!1}),S(Pe,M.box,D(16181192),1.9,1.45,1.2,1.2,.7,.08,{s:!1}),S(Pe,M.box,D(13208162),1.9,1.45,1.16,1.32,.82,.04,{s:!1}),S(Pe,M.cyl,D(14603974),0,3.2,0,.03,.8,.03,{s:!1}),S(Pe,M.box,D(16767050,{rough:.8}),.28,3.45,0,.55,.32,.04,{s:!1}),we.push({x1:-11.2-1.8,x2:-11.2+1.8,z1:-5.6-1.6,z2:-5.6+1.6}),S(s,M.cyl,D(16181192,{rough:1}),-9.4,.03,-3.8,.9,.06,.9,{s:!1}),S(s,M.cyl,D(5212794,{rough:1}),-9.4,.04,-3.8,.72,.06,.72,{s:!1}),S(s,M.cyl,D(9067062),-8.9,.9,-3.3,.06,1.8,.06,{s:!1}),S(s,M.box,D(16773320),-8.9,1.75,-3.3,1.1,.7,.08,{s:!1}),S(s,M.box,D(5212794),-8.9,1.75,-3.34,1.2,.8,.04,{s:!1});const it=()=>{const p=new tt;s.add(p);const C=D(15909775),L=D(5214155),G=D(6968898),ne=D(15190378),te=D(7029800),ve=D(2761504),Ue=[],Ee=[];for(const be of[-1,1]){const De=new tt;De.position.set(be*.1,.45,0),p.add(De),S(De,M.box,G,0,-.16,0,.14,.34,.16),S(De,M.box,te,0,-.36,.03,.16,.12,.22,{s:!1}),Ue.push(De)}const Te=new tt;p.add(Te),S(Te,M.box,L,0,.68,0,.4,.4,.28),S(Te,M.box,G,0,.5,0,.42,.12,.3);for(const be of[-1,1]){const De=new tt;De.position.set(be*.28,.8,0),Te.add(De),S(De,M.box,L,0,-.11,0,.12,.24,.14),S(De,M.sph,C,0,-.27,0,.07,.07,.07,{s:!1}),Ee.push(De)}const Ce=new tt;Ce.position.set(0,.95,0),Te.add(Ce),S(Ce,M.sph,C,0,.1,0,.2,.2,.18),S(Ce,M.cyl,ne,0,.24,0,.34,.04,.34),S(Ce,M.cyl,ne,0,.34,0,.18,.16,.18);for(const be of[-1,1])S(Ce,M.sph,ve,be*.07,.13,.16,.025,.03,.02,{s:!1});return p.visible=!1,{group:p,legs:Ue,arms:Ee,head:Ce}},rt=()=>{for(;Qo.length<ui.length;)Qo.push(it());for(let p=0;p<Qo.length;p++)Qo[p].group.visible=p<ui.length},ht=()=>{if(ui.length>=Vr){Pt.error(),$t("Ya tienes el m?ximo de empleados (2)",1.6);return}if(on<Gr){Pt.error(),Ss=.5,$t(`Te faltan ${Gr-on} ?? para contratar`,1.6);return}vi(-Gr);const p={x:-8.4+ui.length*.8,z:-2.8,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:lt(.5,1.5),tx:-7.8,tz:-2.4,cd:0};ui.push(p),rt(),Qt(new O(p.x,1.8,p.z),"?? ?Contratado!","#ffe36e",22),Un(new O(p.x,1,p.z),[16767050,9425770,16777215],14,3),ac(),Pt.goal(),xi()},Mt=de("??"),dt=[],Nt=D(6963750,{rough:1}),gn=D(16777215,{map:Me,rough:1}),ts=[Nt,Nt,gn,Nt,Nt,Nt],Hs=D(16773258,{emissive:16767050,ei:.9,rough:.6});for(let p=0;p<3;p++)for(let C=0;C<4;C++){const L=.6+(C-1.5)*1.85,G=1.15+(p-1)*1.85,ne=new tt;ne.position.set(L,0,G),s.add(ne);const te=new ut(M.box,ts);te.position.set(0,.08,0),te.scale.set(1.35,.16,1.35),te.receiveShadow=!0,ne.add(te);const ve=D(11039812);S(ne,M.box,ve,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),S(ne,M.box,ve,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),S(ne,M.box,ve,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),S(ne,M.box,ve,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Ue=new Tn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),Ee=new ut(M.ring,Ue);Ee.rotation.x=-Math.PI/2,Ee.position.y=.19,Ee.visible=!1,ne.add(Ee);const Te=new Tn({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),Ce=new ut(M.sph,Te);Ce.scale.set(.1,.15,.1),Ce.position.set(0,.25,0),Ce&&(Ce.visible=!1),ne.add(Ce);const be=new tt;be.visible=!1,ne.add(be),S(be,M.box,Hs,0,.2,.75,1.6,.05,.06,{s:!1}),S(be,M.box,Hs,0,.2,-.75,1.6,.05,.06,{s:!1}),S(be,M.box,Hs,.75,.2,0,.06,.05,1.44,{s:!1}),S(be,M.box,Hs,-.75,.2,0,.06,.05,1.44,{s:!1}),dt.push({x:L,z:G,col:C,row:p,group:ne,state:"empty",watered:!1,crop:nr[0],stage:0,t:0,pop:1,cropGroup:null,glow:Ee,glowMat:Ue,waterDrop:Ce,sparkleT:lt(.4,1.4),frame:be})}const Nr=new Map,Ur=(p,C)=>{const L=p+C,G=Nr.get(L);if(G)return G.clone();const ne=new tt;if(p==="wheat")for(let te=0;te<8;te++){const ve=te/8*Yi+te%2*.3,Ue=te===0?0:.34+te%3*.07,Ee=Math.cos(ve)*Ue,Te=Math.sin(ve)*Ue,Ce=C===0?.18:C===1?.42:.64;S(ne,M.cyl,D(C===2?14659131:C===0?9425770:6271050),Ee,Ce/2,Te,.026,Ce,.026,{s:!1}),C>=1&&S(ne,M.cone,D(C===2?15581519:7322965),Ee+.07,Ce*.55,Te,.04,.2,.04,{s:!1,r:[0,0,-.7]}),C===2&&S(ne,M.sph,D(15779407),Ee,Ce+.05,Te,.06,.13,.06,{s:!1})}else if(p==="carrot"){const te=C===0?3:C===1?5:7,ve=C===0?.15:C===1?.3:.44;for(let Ue=0;Ue<te;Ue++){const Ee=Ue/te*Yi+.4,Te=Ue===0?0:.08;S(ne,M.cone,D(C===2?4168252:C===1?6008906:9425770),Math.cos(Ee)*Te,ve/2,Math.sin(Ee)*Te,.055,ve,.055,{s:!1,r:[Math.sin(Ee)*.5,0,-Math.cos(Ee)*.5]})}C===2&&S(ne,M.sph,D(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(p==="pumpkin")if(C===0)S(ne,M.sph,D(7317578),0,.08,0,.2,.08,.2,{s:!1}),S(ne,M.cone,D(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),S(ne,M.cone,D(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(C===1){S(ne,M.sph,D(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let te=0;te<5;te++){const ve=te/5*Math.PI*2;S(ne,M.sph,D(15374895),Math.cos(ve)*.1,.28,Math.sin(ve)*.1,.16,.16,.16,{s:!1})}S(ne,M.sph,D(15904069),0,.32,0,.16,.14,.16,{s:!1}),S(ne,M.cyl,D(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let te=0;te<8;te++){const ve=te/8*Math.PI*2,Ue=te%2===0?15763997:15105302;S(ne,M.sph,D(Ue),Math.cos(ve)*.16,.33,Math.sin(ve)*.16,.2,.28,.2,{s:!1})}S(ne,M.sph,D(16095786),0,.36,0,.2,.24,.2,{s:!1}),S(ne,M.sph,D(14249746),0,.18,0,.28,.1,.28,{s:!1}),S(ne,M.cyl,D(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),S(ne,M.cyl,D(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),S(ne,M.sph,D(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),S(ne,M.sph,D(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),S(ne,M.cyl,D(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(p==="melon")if(C===0)S(ne,M.sph,D(7317578),0,.08,0,.2,.08,.2,{s:!1}),S(ne,M.cone,D(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),S(ne,M.cone,D(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(C===1){S(ne,M.sph,D(7250506),0,.14,0,.38,.16,.38,{s:!1}),S(ne,M.sph,D(8832095),0,.3,0,.24,.2,.3,{s:!1}),S(ne,M.sph,D(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let te=0;te<3;te++){const ve=te/3*Math.PI*2;S(ne,M.box,D(5214008),Math.cos(ve)*.1,.31,Math.sin(ve)*.12,.03,.28,.18,{s:!1,r:[0,-ve,0]})}}else{S(ne,M.sph,D(6267462),0,.3,0,.46,.3,.56,{s:!1}),S(ne,M.sph,D(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),S(ne,M.sph,D(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let te=0;te<6;te++){const ve=te/6*Math.PI*2;S(ne,M.box,D(3108650),Math.cos(ve)*.2,.3,Math.sin(ve)*.26,.05,.46,.36,{s:!1,r:[0,-ve,0]})}S(ne,M.sph,D(14543016),0,.12,.34,.16,.08,.12,{s:!1}),S(ne,M.cyl,D(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),S(ne,M.sph,D(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),S(ne,M.sph,D(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const te=C===1?.19:.24;if(C===0)for(let ve=0;ve<3;ve++){const Ue=ve*2.1;S(ne,M.sph,D(9425770),Math.cos(Ue)*.09,.07,Math.sin(Ue)*.09,.07,.06,.07,{s:!1})}else{for(let ve=0;ve<4;ve++){const Ue=ve*1.57+.5;S(ne,M.puff,D(4165436),Math.cos(Ue)*.2,.13,Math.sin(Ue)*.2,te,te*.72,te,{s:!1})}S(ne,M.puff,D(5087302),0,.17,0,te,te*.7,te,{s:!1});for(let ve=0;ve<3;ve++){const Ue=ve*2.1+1;S(ne,M.sph,D(16777215),Math.cos(Ue)*.3,.3,Math.sin(Ue)*.3,.045,.04,.045,{s:!1})}if(C===2)for(let ve=0;ve<6;ve++){const Ue=ve*1.05;S(ne,M.sph,D(14826299),Math.cos(Ue)*.27,.17,Math.sin(Ue)*.27,.08,.085,.08,{s:!1})}}}return Nr.set(L,ne),ne.clone()},ys=(p,C)=>{p.cropGroup&&p.cropGroup.removeFromParent();const L=Ur(p.crop.id,C);L.position.set(0,.16,0),L.scale.setScalar(.01),p.group.add(L),p.cropGroup=L,p.pop=0},ci=new tt;ci.position.set(4.85,0,-1.35),s.add(ci),S(ci,M.cyl,D(10119743),0,.95,0,.07,1.9,.07),S(ci,M.box,D(10119743),0,1.35,0,1.25,.08,.08),S(ci,M.box,D(14046783),0,1.18,.02,.62,.5,.26),S(ci,M.box,D(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),S(ci,M.sph,D(14858359),0,1.64,0,.22,.23,.22),S(ci,M.cyl,D(15780186),0,1.84,0,.38,.04,.38),S(ci,M.cone,D(15780186),0,1.98,0,.22,.28,.22);for(const p of[-1,1])S(ci,M.cone,D(15780186),p*.66,1.3,0,.08,.24,.08,{r:[0,0,p*Math.PI/2],s:!1}),S(ci,M.sph,D(2761504),p*.07,1.67,.2,.026,.03,.02,{s:!1});Re.push({x:4.85,z:-1.35,r:.3});const li=[{id:0,name:"Corral principal",x1:6.4,x2:12.6,z1:-3.3,z2:4,gateX:9.6,gateZ:4.2,cost:0,built:!0},{id:1,name:"Corral norte",x1:6.4,x2:12.6,z1:-8.8,z2:-4.2,gateX:9.5,gateZ:-4,cost:80,built:!1},{id:2,name:"Corral oeste",x1:-1.5,x2:4.5,z1:-8.8,z2:-4.8,gateX:1.5,gateZ:-4.6,cost:120,built:!1}],Ai=p=>li.find(C=>C.id===p)??li[0],Fr=p=>bn.filter(C=>C.penId===p),Vs=p=>p===0?10:6;let kr=()=>{};const Ut=D(11565637),_s=D(13209430),Ri=(p,C,L,G)=>{const ne=Math.hypot(L-p,G-C),te=Math.max(1,Math.round(ne/1.15));for(let Te=0;Te<=te;Te++){const Ce=Te/te;S(s,M.box,Ut,p+(L-p)*Ce,.5,C+(G-C)*Ce,.17,1,.17)}const ve=(p+L)/2,Ue=(C+G)/2,Ee=Math.atan2(L-p,G-C);for(const Te of[.38,.74])S(s,M.box,_s,ve,Te,Ue,.09,.12,ne,{r:[0,Ee,0]})};Ri(6.4,-3.3,12.6,-3.3),Ri(12.6,-3.3,12.6,4),Ri(6.4,-3.3,6.4,4),Ri(6.4,4,8.6,4),Ri(10.6,4,12.6,4);for(const p of[8.6,10.6])S(s,M.box,D(10119224),p,.72,4,.24,1.44,.24),S(s,M.sph,Ut,p,1.52,4,.17,.13,.17,{s:!1});we.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const jo=new Map,X0=p=>{if(jo.has(p.id))return;const C=new tt;s.add(C),jo.set(p.id,C);const L=(te,ve,Ue,Ee)=>{const Te=Math.hypot(Ue-te,Ee-ve),Ce=Math.max(1,Math.round(Te/1.15));for(let je=0;je<=Ce;je++){const ft=je/Ce;S(C,M.box,Ut,te+(Ue-te)*ft,.5,ve+(Ee-ve)*ft,.17,1,.17)}const be=(te+Ue)/2,De=(ve+Ee)/2,et=Math.atan2(Ue-te,Ee-ve);for(const je of[.38,.74])S(C,M.box,_s,be,je,De,.09,.12,Te,{r:[0,et,0]})};L(p.x1,p.z1,p.x2,p.z1),L(p.x2,p.z1,p.x2,p.z2),L(p.x1,p.z1,p.x1,p.z2);const G=p.gateX-1,ne=p.gateX+1;L(p.x1,p.z2,G,p.z2),L(ne,p.z2,p.x2,p.z2);for(const te of[G,ne])S(C,M.box,D(10119224),te,.72,p.z2,.24,1.44,.24),S(C,M.sph,Ut,te,1.52,p.z2,.17,.13,.17,{s:!1});S(C,M.cyl,D(9067062),p.gateX+1.8,.5,p.z2+.25,.05,1,.05,{s:!1}),S(C,M.box,D(16181192),p.gateX+1.8,1,p.z2+.25,.9,.5,.06,{s:!1}),S(C,M.box,D(13208162),p.gateX+1.8,1,p.z2+.22,1,.6,.04,{s:!1}),we.push({x1:p.x1-.1,x2:p.x1+.1,z1:p.z1,z2:p.z2}),we.push({x1:p.x2-.1,x2:p.x2+.1,z1:p.z1,z2:p.z2}),we.push({x1:p.x1,x2:p.x2,z1:p.z1-.1,z2:p.z1+.1}),we.push({x1:p.x1,x2:p.gateX-1,z1:p.z2-.1,z2:p.z2+.1}),we.push({x1:p.gateX+1,x2:p.x2,z1:p.z2-.1,z2:p.z2+.1})},q0=()=>{for(const p of li)p.built&&p.id!==0&&X0(p)},_l=new Map,Y0=p=>{if(_l.has(p.id)||p.built||p.id===0)return;const C=new tt;C.position.set(p.gateX,0,p.z2+.3),s.add(C),_l.set(p.id,C),S(C,M.cyl,D(9067062),0,.6,0,.06,1.2,.06,{s:!1}),S(C,M.box,D(16773320),0,1.2,0,1.1,.65,.08,{s:!1}),S(C,M.box,D(13208162),0,1.2,-.04,1.2,.75,.04,{s:!1})};for(const p of li)Y0(p);kr=()=>{q0();for(const p of li){const C=_l.get(p.id);C&&(C.visible=!p.built)}},kr();const Gs=new tt;Gs.position.set(7.7,0,-2.15),s.add(Gs),S(Gs,M.box,D(13587264),0,.62,0,1.9,1.24,1.55),S(Gs,M.box,D(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),S(Gs,M.box,D(7028516),0,.4,.79,.5,.62,.06,{s:!1}),S(Gs,M.box,D(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),S(Gs,M.box,D(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),S(Gs,M.box,D(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const Ka=D(15253850,{rough:1});S(s,M.cyl,Ka,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),S(s,M.cyl,Ka,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const ns=new tt;ns.position.set(7.75,0,2.65),s.add(ns);const $o=D(10119743);for(const p of[-.6,.6])S(ns,M.box,D(9067060),p,.18,0,.12,.36,.5);S(ns,M.box,$o,0,.36,0,1.55,.14,.62),S(ns,M.box,$o,0,.52,.28,1.55,.3,.07),S(ns,M.box,$o,0,.52,-.28,1.55,.3,.07),S(ns,M.box,$o,.76,.52,0,.07,.3,.56),S(ns,M.box,$o,-.76,.52,0,.07,.3,.56),S(ns,M.box,D(7030054),0,.43,0,1.42,.06,.5,{s:!1});const pr=new tt;pr.position.set(0,.48,0),ns.add(pr),S(pr,M.sph,Ka,-.35,.04,0,.32,.18,.24,{s:!1}),S(pr,M.sph,Ka,.12,.06,.04,.36,.2,.26,{s:!1}),S(pr,M.sph,D(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const is=new tt;is.position.set(-4.8,0,2.8),s.add(is),S(is,M.cyl,D(9067062),0,.45,0,.42,.9,.42),S(is,M.cyl,D(7292200),0,.45,0,.44,.08,.44,{s:!1}),S(is,M.cyl,D(7292200),0,.82,0,.44,.08,.44,{s:!1});const fh=S(is,M.cyl,D(4892632,{rough:.2,metal:.1,emissive:1924998,ei:.25}),0,.72,0,.34,.12,.34,{s:!1});S(is,M.box,D(3100511),.46,.55,0,.06,.72,.18,{s:!1});const hh=S(is,M.box,D(8378367,{emissive:5227519,ei:.6}),.47,.22,0,.05,.06,.14,{s:!1});S(is,M.box,D(9067062),0,1.05,-.25,.08,.5,.08,{s:!1,r:[.35,0,0]}),S(is,M.box,D(8015663),0,1.28,-.45,.7,.06,.5,{s:!1,r:[.35,0,0]}),we.push({x1:-5.25,x2:-4.35,z1:2.35,z2:3.25});const dh=de("💧"),zr="./art/",j0={farmer:zr+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:zr+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:zr+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:zr+"chicken/3d_1782483095223.glb",dog:zr+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:zr+"pig/3d_1781346002611.glb"},Ko={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},$0=new F0,ph=new Map,Ml=p=>{let C=ph.get(p);return C||(C=$0.loadAsync(j0[p]).then(L=>L.scene).catch(L=>(console.warn("[farm] no se pudo cargar",p,L),null)),ph.set(p,C)),C},bl=(p,C)=>{if(p.traverse(Ue=>{Ue.isMesh&&(Ue.castShadow=!0,Ue.receiveShadow=!0)}),C.trimY!==void 0){const Ue=C.trimY;p.traverse(Ee=>{const Te=Ee;if(!Te.isMesh)return;const Ce=Te.geometry.getAttribute("position"),be=Te.geometry.getIndex();if(!Ce||!be)return;const De=[];for(let et=0;et<be.count;et+=3){const je=be.getX(et),ft=be.getX(et+1),xt=be.getX(et+2);Ce.getY(je)<Ue&&Ce.getY(ft)<Ue&&Ce.getY(xt)<Ue||De.push(je,ft,xt)}Te.geometry.setIndex(De),Te.geometry.computeBoundingBox(),Te.geometry.computeBoundingSphere()})}const L=new tt;L.add(p),p.rotation.set(C.rotX??0,C.yaw??0,0),L.updateMatrixWorld(!0);let G=new Dn().setFromObject(L);const ne=G.getSize(new O),te=C.h?C.h/ne.y:C.len?C.len/ne.z:C.w?C.w/ne.x:1;p.scale.setScalar(te),L.updateMatrixWorld(!0),G=new Dn().setFromObject(L);const ve=G.getCenter(new O);return p.position.x-=ve.x,p.position.z-=ve.z,p.position.y-=G.min.y,L},wl=(p,C)=>bl(p.clone(!0),C),mh=(p,C)=>{const L=new tn;for(const G of Object.keys(p.attributes))L.setAttribute(G,p.getAttribute(G));return L.setIndex(C),L.computeBoundingBox(),L.computeBoundingSphere(),L},K0=p=>{const C=nt=>{if(nt.isMesh)return nt;for(const Gt of nt.children){const vn=C(Gt);if(vn)return vn}return null},L=C(p);if(!L)return null;const G=L.geometry,ne=G.getAttribute("position"),te=G.getIndex();if(!ne||!te)return null;const ve=[[],[],[],[],[],[]];for(let nt=0;nt<te.count;nt+=3){const Gt=te.getX(nt),vn=te.getX(nt+1),zt=te.getX(nt+2),F=(ne.getX(Gt)+ne.getX(vn)+ne.getX(zt))/3,Ge=(ne.getY(Gt)+ne.getY(vn)+ne.getY(zt))/3;let Tt=0;Ge>.335?Tt=1:Math.abs(F)>.29&&Ge>-.2&&Ge<.35?Tt=F>0?2:3:Ge<-.44&&(Tt=F>=0?4:5),ve[Tt].push(Gt,vn,zt)}const Ue=L.material,Ee=new tt,Te=new tt;Te.position.set(0,-.44,0),Ee.add(Te);const Ce=new ut(mh(G,ve[0]),Ue);Ce.position.set(0,.44,0),Te.add(Ce);const be=(nt,Gt,vn,zt)=>{const F=new tt;F.position.set(Gt,vn+.44,zt);const Ge=new ut(mh(G,nt),Ue);return Ge.position.set(-Gt,-(vn+.44),-zt),F.add(Ge),Te.add(F),F},De=be(ve[1],0,.335,0),et=be(ve[2],.29,.115,0),je=be(ve[3],-.29,.115,0),ft=be(ve[4],.115,-.44,0),xt=be(ve[5],-.115,-.44,0);return et.rotation.z=-1.2,je.rotation.z=1.2,{root:Ee,rig:{hips:Te,head:De,armL:et,armR:je,legL:ft,legR:xt}}},Z0=p=>{const C=De=>{if(De.isMesh)return De;for(const et of De.children){const je=C(et);if(je)return je}return null},L=C(p);if(!L)return null;const G=L.geometry,ne=G.getAttribute("position"),te=G.getIndex();if(!ne||!te)return null;const ve=[[],[],[],[],[]];for(let De=0;De<te.count;De+=3){const et=te.getX(De),je=te.getX(De+1),ft=te.getX(De+2),xt=ne.getY(et),nt=ne.getY(je),Gt=ne.getY(ft);if(xt<-.38&&nt<-.38&&Gt<-.38)continue;const vn=(ne.getX(et)+ne.getX(je)+ne.getX(ft))/3,zt=(xt+nt+Gt)/3,F=(ne.getZ(et)+ne.getZ(je)+ne.getZ(ft))/3;let Ge=0;zt<-.17&&F>.055&&F<.34?Ge=vn<0?1:2:zt<-.2&&F<-.235&&F>-.46&&(Ge=vn<0?3:4),ve[Ge].push(et,je,ft)}const Ue=De=>{const et=new tn;for(const je of Object.keys(G.attributes))et.setAttribute(je,G.getAttribute(je));return et.setIndex(De),et.computeBoundingBox(),et.computeBoundingSphere(),et},Ee=L.material,Te=new tt;Te.add(new ut(Ue(ve[0]),Ee));const Ce=[],be=new O;for(let De=1;De<=4;De++){const et=new Dn;for(const nt of ve[De])et.expandByPoint(be.fromBufferAttribute(ne,nt));const je=et.getCenter(new O),ft=new tt;ft.position.set(je.x,-.11,je.z);const xt=new ut(Ue(ve[De]),Ee);xt.position.set(-ft.position.x,-ft.position.y,-ft.position.z),ft.add(xt),Te.add(ft),Ce.push(ft)}return{root:Te,legs:Ce}},Za=p=>{Ml(p.kind).then(C=>{if(!C||ra)return;let L=null;if(p.kind==="cow"){const G=Z0(C);G&&(L=bl(G.root,{len:Ko.cow.len}),p.legs=G.legs)}L||(L=wl(C,Ko[p.kind]));for(const G of p.group.children)G.visible=!1;p.group.add(L),p.glb=L})},bn=[],Ja=(p,C,L,G,ne=0,te=!1,ve=1,Ue=lt(20,40))=>{const Ee=new tt,Te=D(16775920),Ce=D(15787216),be=D(14698554),De=D(15899182),et=D(2761504);S(Ee,M.sph,Te,0,.3,0,.2,.2,.26);for(const xt of[-1,1])S(Ee,M.sph,Ce,xt*.17,.31,-.02,.07,.11,.14,{s:!1});for(let xt=0;xt<3;xt++)S(Ee,M.cone,xt===1?Ce:Te,(xt-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+xt*.1,0,(xt-1)*.35]});const je=new tt;je.position.set(0,.46,.15),Ee.add(je),S(je,M.sph,Te,0,.06,.04,.13,.13,.13),S(je,M.sph,be,0,.19,.02,.055,.07,.09,{s:!1}),S(je,M.sph,be,0,-.04,.1,.035,.055,.035,{s:!1}),S(je,M.cone,De,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const xt of[-1,1])S(je,M.sph,et,xt*.085,.09,.085,.024,.024,.024,{s:!1});for(const xt of[-1,1])S(Ee,M.cyl,De,xt*.07,.08,.02,.018,.16,.018,{s:!1});Ee.position.set(p,0,C),s.add(Ee);const ft={kind:"chicken",group:Ee,glb:null,legs:null,gait:0,head:je,tail:null,fluff:null,x:p,z:C,yaw:lt(0,Yi),tx:p,tz:C,hasTarget:!1,wait:lt(.4,1.8),phase:lt(0,5),speed:1.15,timer:L,slot:G,eat:0,bubble:null,penId:ne,baby:te,grow:ve,breedCd:Ue};return bn.push(ft),Za(ft),ft},Sl=(p,C,L,G,ne=0,te=!1,ve=1,Ue=lt(25,45))=>{const Ee=new tt,Te=D(16249315,{rough:1,flat:!0}),Ce=D(4207919),be=D(15781311,{rough:1}),De=D(1906452);S(Ee,M.sph,be,0,.5,0,.24,.2,.3,{s:!1});const et=new tt;Ee.add(et),S(et,M.puff,Te,0,.55,0,.34,.3,.42),S(et,M.puff,Te,.2,.58,.1,.2,.2,.24,{s:!1}),S(et,M.puff,Te,-.2,.58,.08,.2,.2,.24,{s:!1}),S(et,M.puff,Te,.16,.6,-.2,.2,.2,.22,{s:!1}),S(et,M.puff,Te,-.16,.62,-.2,.2,.2,.22,{s:!1}),S(et,M.puff,Te,0,.78,-.02,.22,.18,.26,{s:!1});const je=new tt;je.position.set(0,.64,.38),Ee.add(je),S(je,M.sph,Ce,0,0,.05,.15,.16,.17),S(je,M.puff,Te,0,.14,0,.11,.09,.11,{s:!1});for(const xt of[-1,1])S(je,M.sph,Ce,xt*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,xt*.5]}),S(je,M.sph,D(16777215),xt*.07,.04,.2,.028,.032,.02,{s:!1}),S(je,M.sph,De,xt*.07,.04,.215,.016,.02,.012,{s:!1});for(const xt of[-1,1])for(const nt of[-1,1])S(Ee,M.cyl,Ce,xt*.15,.15,nt*.2,.055,.3,.055,{s:!1});Ee.position.set(p,0,C),s.add(Ee);const ft={kind:"sheep",group:Ee,glb:null,legs:null,gait:0,head:je,tail:null,fluff:et,x:p,z:C,yaw:lt(0,Yi),tx:p,tz:C,hasTarget:!1,wait:lt(.6,2),phase:lt(0,5),speed:.85,timer:L,slot:G,eat:0,bubble:de("🧶"),penId:ne,baby:te,grow:ve,breedCd:Ue};return bn.push(ft),Za(ft),ft},gh=(p,C,L,G,ne=0,te=!1,ve=1,Ue=lt(30,55))=>{const Ee=new tt,Te=D(16775150),Ce=D(3814192),be=D(15972022),De=D(15918018),et=D(2301210);S(Ee,M.sph,Te,0,.84,0,.42,.36,.62),S(Ee,M.sph,Ce,.34,.98,.12,.1,.2,.26,{s:!1}),S(Ee,M.sph,Ce,-.36,.78,-.18,.08,.2,.24,{s:!1}),S(Ee,M.sph,Ce,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const nt of[-1,1])for(const Gt of[-1,1])S(Ee,M.cyl,Te,nt*.24,.26,Gt*.4,.09,.52,.09),S(Ee,M.cyl,Ce,nt*.24,.055,Gt*.4,.095,.11,.095,{s:!1});const je=new tt;je.position.set(0,1.02,.56),Ee.add(je),S(je,M.box,Te,0,.12,.14,.32,.3,.34),S(je,M.box,be,0,0,.36,.3,.19,.18);for(const nt of[-1,1])S(je,M.sph,et,nt*.068,.03,.455,.024,.03,.02,{s:!1}),S(je,M.sph,et,nt*.13,.18,.31,.03,.035,.03,{s:!1}),S(je,M.sph,Te,nt*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,nt*.35]}),S(je,M.cone,De,nt*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-nt*.35]});const ft=new tt;ft.position.set(0,.9,-.58),Ee.add(ft),S(ft,M.cyl,Te,0,-.22,0,.03,.46,.03,{s:!1}),S(ft,M.sph,Ce,0,-.46,0,.06,.09,.06,{s:!1}),Ee.position.set(p,0,C),s.add(Ee);const xt={kind:"cow",group:Ee,glb:null,legs:null,gait:0,head:je,tail:ft,fluff:null,x:p,z:C,yaw:lt(0,Yi),tx:p,tz:C,hasTarget:!1,wait:lt(.5,1.8),phase:lt(0,5),speed:.85,timer:L,slot:G,eat:0,bubble:de("🥛"),penId:ne,baby:te,grow:ve,breedCd:Ue};return bn.push(xt),Za(xt),xt},xh=(p,C,L,G,ne=0,te=!1,ve=1,Ue=lt(25,45))=>{const Ee=new tt,Te=D(16033720),Ce=D(14713755),be=D(2761504);S(Ee,M.sph,Te,0,.42,0,.3,.28,.44);for(const je of[-1,1])for(const ft of[-1,1])S(Ee,M.cyl,Ce,je*.16,.12,ft*.26,.07,.24,.07,{s:!1});const De=new tt;De.position.set(0,.5,.34),Ee.add(De),S(De,M.sph,Te,0,0,.05,.2,.19,.2),S(De,M.cyl,Ce,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const je of[-1,1])S(De,M.cone,Te,je*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,je*-.35]}),S(De,M.sph,be,je*.085,.07,.16,.024,.028,.02,{s:!1});Ee.position.set(p,0,C),s.add(Ee);const et={kind:"pig",group:Ee,glb:null,legs:null,gait:0,head:De,tail:null,fluff:null,x:p,z:C,yaw:lt(0,Yi),tx:p,tz:C,hasTarget:!1,wait:lt(.5,1.8),phase:lt(0,5),speed:.62,timer:L,slot:G,eat:0,bubble:de("🍄"),penId:ne,baby:te,grow:ve,breedCd:Ue};return bn.push(et),Za(et),et},El=(p,C,L,G,ne=0,te=!1,ve=1)=>{const Ue=bn.length;return(p==="chicken"?Ja:p==="sheep"?Sl:p==="cow"?gh:xh)(C,L,G,Ue,ne,te,ve)},J0=(p,C)=>{const L=Ai(C),G=Zt(L.gateX+lt(-1.2,1.2),L.x1+.9,L.x2-.9),ne=Zt((L.z1+L.z2)/2+lt(-.8,.8),L.z1+.9,L.z2-.9),te=El(p,G,ne,999,C,!0,.15);return Qt(new O(G,1.6,ne),p==="cow"?"?? ?Naci? un ternero!":p==="sheep"?"?? ?Naci? un corderito!":p==="pig"?"?? ?Naci? un lech?n!":"?? ?Naci? un pollito!","#ffe36e",20),Un(new O(G,.8,ne),[16773288,16758741,16777215],10,2.6),Pt.ready(),xi(),te};Ja(8.45,1.55,3,0),Ja(10.2,2.05,6.5,1),Ja(11.8,-.85,10,2),Sl(9.1,.55,5,3),Sl(11.35,1,13,4),gh(10.55,-.55,6,5),xh(9.4,2.35,8,6);const Q0=(p,C,L)=>{const G=Ai(p);return!(!G.built||C<G.x1+.7||C>G.x2-.7||L<G.z1+.7||L>G.z2-.7||p===0&&(C<9.05&&L<-1.05||C>10.65&&L<-1.75||C<8.8&&L>2))},vh=(p,C,L,G,ne)=>{const te=C-p.x,ve=L-p.z,Ue=Math.hypot(te,ve);if(Ue<=.06)return!1;const Ee=Math.min(Ue,G*ne);return p.x+=te/Ue*Ee,p.z+=ve/Ue*Ee,p.yaw=mo(p.yaw,Math.atan2(te,ve),1-Math.exp(-7*ne)),p.phase+=ne*G*4.4,!0},Ms=new tt;s.add(Ms);const yh=D(15909775),_h=D(14240573),Tl=D(4156853),Mh=D(16042847),em=D(7029800),Al=D(2366488),Qa=[],Zo=[];for(const p of[-1,1]){const C=new tt;C.position.set(p*.115,.52,0),Ms.add(C),S(C,M.box,Tl,0,-.2,0,.17,.4,.19),S(C,M.box,em,0,-.44,.035,.19,.15,.27,{s:!1}),Qa.push(C)}const ss=new tt;Ms.add(ss),S(ss,M.box,Tl,0,.76,0,.5,.46,.34),S(ss,M.box,_h,0,.98,0,.54,.2,.36),S(ss,M.box,Tl,0,.92,.18,.28,.24,.03,{s:!1});for(const p of[-1,1])S(ss,M.sph,D(16767050,{rough:.5}),p*.09,.97,.2,.03,.03,.02,{s:!1});for(const p of[-1,1]){const C=new tt;C.position.set(p*.34,.97,0),ss.add(C),S(C,M.box,_h,0,-.13,0,.15,.3,.17),S(C,M.sph,yh,0,-.34,0,.085,.085,.085,{s:!1}),Zo.push(C)}const rs=new tt;rs.position.set(0,1.13,0),ss.add(rs),S(rs,M.sph,yh,0,.12,0,.23,.23,.22);for(const p of[-1,1])S(rs,M.sph,Al,p*.082,.15,.195,.03,.036,.02,{s:!1}),S(rs,M.sph,D(16095898),p*.14,.08,.172,.048,.036,.03,{s:!1});S(rs,M.sph,D(15774084),0,.09,.225,.038,.034,.03,{s:!1}),S(rs,M.cyl,Mh,0,.28,0,.43,.045,.43),S(rs,M.cyl,Mh,0,.4,0,.21,.21,.21),S(rs,M.cyl,D(14240573),0,.325,0,.222,.06,.222,{s:!1}),Ms.position.set(-3.25,0,3.85),Ms.rotation.y=.85;let Ws=null,Rl=null;Ml("farmer").then(p=>{if(!p||ra)return;const C=K0(p),L=C?bl(C.root,Ko.farmer):wl(p,Ko.farmer);for(const G of Qa)G.visible=!1;ss.visible=!1,Ms.add(L),Ws=L,C&&(Rl=C.rig)});const Vi=new tt;s.add(Vi);const ec=D(13208139),bh=D(15982528),tm=D(4863011);S(Vi,M.sph,ec,0,.38,0,.2,.19,.32),S(Vi,M.sph,bh,0,.36,.2,.15,.15,.16,{s:!1});for(const p of[-1,1])for(const C of[-1,1])S(Vi,M.box,ec,p*.11,.1,C*.2,.075,.2,.075,{s:!1});const Xs=new tt;Xs.position.set(0,.56,.26),Vi.add(Xs),S(Xs,M.sph,ec,0,0,0,.16,.15,.15),S(Xs,M.sph,bh,0,-.035,.14,.085,.07,.11,{s:!1}),S(Xs,M.sph,Al,0,-.02,.24,.035,.03,.03,{s:!1});for(const p of[-1,1])S(Xs,M.box,tm,p*.13,.09,-.03,.07,.17,.06,{r:[0,0,p*.3],s:!1}),S(Xs,M.sph,Al,p*.07,.05,.13,.024,.028,.02,{s:!1});const tc=new tt;tc.position.set(0,.45,-.3),Vi.add(tc),S(tc,M.box,ec,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const Rt={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};Vi.position.set(Rt.x,0,Rt.z);let nc=null;Ml("dog").then(p=>{if(!p||ra)return;const C=wl(p,Ko.dog);for(const L of Vi.children)L.visible=!1;Vi.add(C),nc=C});const wh=[],Sh=[16767050,16777215,16224179,9425919,16757611];for(let p=0;p<5;p++){const C=new tt,L=D(Sh[p],{rough:.6,emissive:Sh[p],ei:.2}),G=S(C,M.quad,L,-.1,0,0,.22,1,.16,{s:!1}),ne=S(C,M.quad,L,.1,0,0,.22,1,.16,{s:!1});s.add(C),wh.push({g:C,w1:G,w2:ne,cx:lt(-1.5,4),cz:lt(0,5.2),r:lt(1.2,3),sp:lt(.4,.8),ph:lt(0,6)})}const Cl=520,Eh=15,os=new Float32Array(Cl*6);{const p=va(99);for(let C=0;C<Cl;C++){const L=p()*34-15,G=p()*27-12,ne=p()*Eh;os[C*6]=L,os[C*6+1]=ne,os[C*6+2]=G,os[C*6+3]=L+.06,os[C*6+4]=ne-.45,os[C*6+5]=G}}const Th=new tn,Pl=new pn(os,3);Pl.setUsage(mg),Th.setAttribute("position",Pl);const Ah=new pl({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),Or=new jf(Th,Ah);Or.frustumCulled=!1,Or.visible=!1,s.add(Or);let on=30,bs=0,ws=!1,Jo=!0,Br=0,as=!0,mi=0,Hr=0,Rh=!1,Ch=!1;const ui=[],Qo=[],Vr=2,Gr=60;let ea=0,ic=0,Wr=0,Ph=-1;const Ci={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0},Ht={state:"idle",t:0,x:-9.6,z:5.9};let fn=1,ta=1,sc=0,Ss=0,Pi=0;const Xn=24;let xn=10,rc=0,Es=0,na=0,Vt=0,ia="",qs=null;const Jn={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0},Le={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},Li=[],Xr=[],oc=[],Ll=26,nm=22,im=18,Lh=26;let gi=null,sa=null;const sm=p=>{if(!sa)try{const C=p.createBuffer(1,Math.floor(p.sampleRate*2),p.sampleRate),L=C.getChannelData(0);for(let Ue=0;Ue<L.length;Ue++)L[Ue]=Math.random()*2-1;const G=p.createBufferSource();G.buffer=C,G.loop=!0;const ne=p.createBiquadFilter();ne.type="highpass",ne.frequency.value=380;const te=p.createBiquadFilter();te.type="lowpass",te.frequency.value=1900;const ve=p.createGain();ve.gain.value=0,G.connect(ne).connect(te).connect(ve).connect(p.destination),G.start(),sa={src:G,gain:ve}}catch{sa=null}},qr=()=>{if(!gi)try{const p=window.AudioContext??window.webkitAudioContext;p&&(gi=new p)}catch{gi=null}return gi&&gi.state==="suspended"&&gi.resume().catch(()=>{}),gi&&sm(gi),gi},Jt=(p,C=.12,L="sine",G=.07,ne=0,te=0)=>{const ve=gi;if(!ve)return;const Ue=ve.currentTime+te,Ee=ve.createOscillator(),Te=ve.createGain();Ee.type=L,Ee.frequency.setValueAtTime(p,Ue),ne&&Ee.frequency.exponentialRampToValueAtTime(Math.max(30,p+ne),Ue+C),Te.gain.setValueAtTime(1e-4,Ue),Te.gain.exponentialRampToValueAtTime(G,Ue+.012),Te.gain.exponentialRampToValueAtTime(1e-4,Ue+C),Ee.connect(Te).connect(ve.destination),Ee.start(Ue),Ee.stop(Ue+C+.03)},cs=(p=.12,C=.05,L=0)=>{const G=gi;if(!G)return;const ne=G.currentTime+L,te=Math.max(1,Math.floor(G.sampleRate*p)),ve=G.createBuffer(1,te,G.sampleRate),Ue=ve.getChannelData(0);for(let Ce=0;Ce<te;Ce++)Ue[Ce]=(Math.random()*2-1)*(1-Ce/te);const Ee=G.createBufferSource();Ee.buffer=ve;const Te=G.createGain();Te.gain.value=C,Ee.connect(Te).connect(G.destination),Ee.start(ne)},Pt={plant:()=>{cs(.08,.05),Jt(300,.1,"triangle",.08,160)},harvest:(p=!1)=>{Jt(660,.09,"triangle",.07),Jt(880,.09,"triangle",.07,0,.07),Jt(p?1320:1100,.16,"triangle",.075,0,.14),p&&Jt(1760,.22,"sine",.06,0,.24)},egg:()=>{Jt(520,.08,"sine",.07,220)},milk:()=>{Jt(300,.12,"triangle",.08,180),Jt(520,.1,"triangle",.06,0,.09)},shear:()=>{cs(.14,.06),cs(.09,.045,.1),Jt(620,.1,"triangle",.06,120,.16)},feed:()=>{cs(.07,.06),cs(.07,.05,.1),cs(.07,.055,.2),Jt(700,.12,"sine",.05,0,.26)},water:()=>{cs(.16,.05),Jt(620,.1,"sine",.05,260,.03),Jt(880,.14,"sine",.04,320,.11)},cast:()=>{cs(.09,.04),Jt(420,.12,"sine",.05,240)},bite:()=>{Jt(880,.08,"triangle",.07),Jt(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((p,C)=>Jt(p,.14,"triangle",.07,0,C*.08))},pet:()=>{Jt(720,.09,"sine",.05,180),Jt(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((p,C)=>{Jt(p,.22,"triangle",.08,0,C*.09),Jt(p*2,.18,"sine",.03,0,C*.09)})},goal:()=>{[784,988,1175].forEach((p,C)=>Jt(p,.16,"sine",.06,0,C*.07))},error:()=>{Jt(180,.1,"square",.035,-40)},ready:()=>{Jt(880,.08,"sine",.035)}},Qn={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},rm=(p,C)=>{const L=gi;if(!L||!sa)return;const G=as&&L.state==="running"&&!document.hidden;if(sa.gain.gain.setTargetAtTime(G&&h?.075:0,L.currentTime,.45),!G||ws)return;const ne=C>.38,te=C<.22;if(Qn.bird-=p,Qn.bird<=0&&(Qn.bird=lt(2.4,6.8),ne&&!h)){const ve=lt(2200,3300),Ue=2+Math.floor(Math.random()*3);for(let Ee=0;Ee<Ue;Ee++)Jt(ve+lt(-180,260),lt(.05,.09),"sine",lt(.009,.018),lt(420,950),Ee*lt(.09,.15))}if(Qn.cricket-=p,Qn.cricket<=0&&(Qn.cricket=lt(1.1,3),te&&!h)){const ve=lt(3900,4500),Ue=3+Math.floor(Math.random()*3);for(let Ee=0;Ee<Ue;Ee++)Jt(ve,.032,"sine",.007,0,Ee*.075)}if(Qn.moo-=p,Qn.moo<=0&&(Qn.moo=lt(10,22),!h)){const ve=bn.find(Ue=>Ue.kind==="cow"&&Math.hypot(Ue.x-Le.x,Ue.z-Le.z)<12);if(ve){const Ue=Zt(1-Math.hypot(ve.x-Le.x,ve.z-Le.z)/14,.2,1)*.03;Jt(150,.17,"triangle",Ue,26),Jt(134,.62,"triangle",Ue*1.15,-50,.14)}}if(Qn.cluck-=p,Qn.cluck<=0&&(Qn.cluck=lt(4,9),!h)){const ve=bn.find(Ue=>Ue.kind==="chicken"&&Math.hypot(Ue.x-Le.x,Ue.z-Le.z)<8);if(ve){const Ue=Zt(1-Math.hypot(ve.x-Le.x,ve.z-Le.z)/10,.25,1)*.022;Jt(780,.055,"triangle",Ue,150),Jt(650,.07,"triangle",Ue,-50,.1),Math.random()<.6&&Jt(730,.055,"triangle",Ue,140,.24)}}if(Qn.wave-=p,Qn.wave<=0){Qn.wave=lt(2.6,5.4);const ve=Math.hypot(Le.x+10.3,Le.z-6.3);if(ve<10.5&&!h){const Ue=Zt(1-ve/11.5,.2,1)*.03;cs(.9,Ue),cs(.65,Ue*.55,.32)}}};o("keydown",()=>{qr()}),o("pointerdown",()=>{qr()}),o("pointerdown",()=>{Oe&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",p=>{Oe&&document.pointerLockElement===t&&(Le.yaw-=p.movementX*.0032,Le.pitch=Zt(Le.pitch-p.movementY*.0026,-1.2,1.2))});const Il=()=>{Jo&&(Jo=!1,H.classList.add("hide"),qr(),window.setTimeout(()=>{H.isConnected&&(H.style.display="none")},480))};q.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation(),Il()}),H.addEventListener("pointerdown",p=>{q.contains(p.target)||Il()}),o("keydown",p=>{Jo&&(p.code==="Enter"||p.code==="Space"||p.code==="KeyE")&&(p.preventDefault(),Il())});let ra=!1;a.addEventListener("abort",()=>{ra=!0;try{gi?.close()}catch{}});const $t=(p,C=1.9)=>{N.textContent=p,rc=C,N.style.opacity="1"},Qt=(p,C,L="#ffffff",G=20,ne=1.1)=>{Xr.length>34&&Xr.shift().el.remove();const te=document.createElement("div");te.className="farm-float",te.textContent=C,te.style.color=L,te.style.fontSize=G+"px",n.appendChild(te),Xr.push({el:te,pos:p.clone(),life:ne,max:ne,vel:1.15})},Un=(p,C,L=8,G=3)=>{for(let ne=0;ne<L;ne++){let te=oc.find(Ee=>Ee.life<=0);if(!te){if(oc.length>=96)break;const Ee=new ut(M.box,me(C[0]));Ee.castShadow=!1,s.add(Ee),te={mesh:Ee,v:new O,spin:new O,life:0,max:1},oc.push(te)}te.mesh.visible=!0,te.mesh.material=me(C[ne%C.length]),te.mesh.position.set(p.x+lt(-.15,.15),p.y+lt(-.1,.15),p.z+lt(-.15,.15));const ve=lt(0,Yi),Ue=lt(.4,1)*G;te.v.set(Math.cos(ve)*Ue*.7,lt(.6,1.3)*G,Math.sin(ve)*Ue*.7),te.spin.set(lt(-8,8),lt(-8,8),lt(-8,8)),te.max=te.life=lt(.55,.95),te.mesh.scale.setScalar(lt(.06,.11))}},Dl=()=>fn===1?150:fn===2?320:0,Yr=[{text:"Planta tu primer cultivo",done:()=>Jn.planted>=1},{text:"Cosecha 3 cultivos",done:()=>Jn.harvests>=3},{text:"Recoge 3 productos de tus animales",done:()=>Jn.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>fn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>fn>=3}],Ih=()=>{na=1,z.innerHTML=Es<Yr.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${Yr[Es].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},Dh=()=>{const p=Math.floor(f/1440)+1,C=Math.floor(f%1440),L=String(Math.floor(C/60)).padStart(2,"0"),G=String(C%60).padStart(2,"0"),ne=h?"🌧️":C>=360&&C<1140?"🌤️":"🌙";v.textContent=`${ne} Día ${p} · ${L}:${G}`},ac=()=>{R.innerHTML=`<span>🌾<b>${Ci.wheat}</b></span><span>🥕<b>${Ci.carrot}</b></span><span>🍓<b>${Ci.berry}</b></span><span>🎃<b>${Ci.pumpkin}</b></span><span>🍈<b>${Ci.melon}</b></span><span>🐟<b>${Ci.fish}</b></span>`},cc=()=>{he.forEach((p,C)=>{p.classList.toggle("sel",C===bs),p.classList.toggle("off",on<nr[C].cost)})},lc=()=>{P.textContent=ws?"▶️":"⏸️",P.title=ws?"Reanudar (P)":"Pausar (P)",A.textContent=`⏩ ${ya[Br]}x`,A.classList.toggle("off",ya[Br]===1),T.textContent=as?"🎵":"🔇",T.classList.toggle("off",!as),T.title=as?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",k.style.display=ws?"block":"none"},Nh=p=>{ws!==p&&(ws=p,lc())},Uh=()=>{Br=(Br+1)%ya.length,lc(),$t(`Velocidad del tiempo: ${ya[Br]}x ⏩`,1.2),Pt.ready()},Fh=()=>{as=!as,lc(),$t(as?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),as&&qr()},xi=()=>{(Hr>2||Hr<=0)&&(Hr=2)},vi=p=>{on+=p,sc=1,p<0&&(Ss=.35),_.textContent=String(on),cc(),xi()},kh=()=>{Ti.group.visible=fn===1,mn.visible=fn===1,Pn.visible=fn>=2,B.visible=fn>=3;const p=fn>=3?Cn:Gn;Qi.front.material=p,Qi.back.material=p,g.textContent=fn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${fn}`},om=p=>{const C=nr[bs];if(on<C.cost){Pt.error(),Ss=.5,$t(`Te faltan ${C.cost-on} 🪙 para sembrar ${C.name.toLowerCase()}`);return}vi(-C.cost),p.state="growing",p.watered=!1,p.waterDrop.visible=!1,p.crop=C,p.stage=0,p.t=0,ys(p,0),Jn.planted++,Qt(new O(p.x,1,p.z),`${C.icon} ${C.name}`,"#fff8e8",15),Un(new O(p.x,.3,p.z),[10119743,8146477,12552792],5,1.8),Pt.plant()},zh=p=>{const C=p.crop,L=Math.random()<.12,G=L?C.sell*2:C.sell;vi(G),Jn.harvests++,Ci[C.id]++,ac(),L&&Jn.golden++,p.state="empty",p.t=0,p.watered=!1,p.waterDrop.visible=!1,p.glow.visible=!1,p.cropGroup&&(p.cropGroup.removeFromParent(),p.cropGroup=null),Qt(new O(p.x,1.25,p.z),L?`¡Dorada! +${G} 🪙`:`+${G} 🪙`,L?"#ffe36e":"#ffd84a",L?24:22),Qt(new O(p.x,.85,p.z),C.icon,"#ffffff",20,.9),Un(new O(p.x,.7,p.z),L?[16767050,16774056,16756778]:[16767050,16773560,9425770],L?18:11,2.8),Pt.harvest(L),L&&$t("¡Cosecha dorada! Ganas el doble ✨")},am=()=>{if(fn>=3){Pt.error();return}const p=Dl();if(on<p){Pt.error(),$t(`Faltan ${p-on} 🪙 para mejorar la casa`);return}vi(-p),fn++,kh(),ta=0,Pt.upgrade(),$t(fn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const C=new O(-6.2,2.6,-2.9);Un(C,[16739179,16767050,6538685,16224179,9425770],28,5.6),Un(new O(-7.8,4.6,-3),[16767050,16777215],14,4.6),Un(new O(-4.6,4.6,-3),[16767050,16777215],14,4.6),Qt(new O(-6.2,4.8+fn*1.1,-4.6),`¡Nivel ${fn}!`,"#ffe36e",28,1.6)},cm={chicken:25,sheep:45,cow:90,pig:60},lm={chicken:"gallina",sheep:"oveja",cow:"vaca",pig:"cerdo"},um={chicken:"??",sheep:"??",cow:"??",pig:"??"},Oh=(p,C)=>{const L=Ai(C);if(!L.built){Pt.error(),$t("Primero construye el corral",1.4);return}if(Fr(C).length>=Vs(C)){Pt.error(),$t("Este corral est? lleno",1.6);return}const G=cm[p];if(on<G){Pt.error(),Ss=.5,$t("Te faltan "+(G-on)+" ?? para comprar "+lm[p],1.6);return}vi(-G);const ne=Zt(L.gateX+lt(-1.2,1.2),L.x1+.9,L.x2-.9),te=Zt((L.z1+L.z2)/2+lt(-.8,.8),L.z1+.9,L.z2-.9);El(p,ne,te,p==="chicken"?6:p==="cow"?18:p==="pig"?16:20,C,!1,1),Qt(new O(ne,1.8,te),um[p]+" ?Comprado!","#ffe36e",20),Un(new O(ne,.8,te),[16767050,9425770,16777215],10,2.6),Pt.ready(),xi()},fm=p=>{const C=Ai(p);if(!(!C||C.built)){if(on<C.cost){Pt.error(),Ss=.5,$t("Te faltan "+(C.cost-on)+" ?? para construir el corral",1.6);return}vi(-C.cost),C.built=!0,kr(),Un(new O(C.gateX,1,C.z2),[16767050,13208162,9425770],18,3.2),Qt(new O(C.gateX,2,C.z2),"?? ?Corral listo!","#ffe36e",22),Pt.upgrade(),xi()}},hm=p=>{const C=li.filter(ve=>ve.built);if(C.length<2){$t("Construye otro corral para mover animales",1.6);return}const L=C.map(ve=>ve.id),G=L.indexOf(p.penId),ne=L[(G+1)%L.length],te=Ai(ne);if(Fr(ne).length>=Vs(ne)){Pt.error(),$t("Ese corral est? lleno",1.4);return}p.penId=ne,p.x=Zt(te.gateX+lt(-1,1),te.x1+.9,te.x2-.9),p.z=Zt((te.z1+te.z2)/2+lt(-.8,.8),te.z1+.9,te.z2-.9),p.tx=p.x,p.tz=p.z,p.hasTarget=!1,p.wait=.2,p.group.position.set(p.x,0,p.z),Qt(new O(p.x,1.6,p.z),"?? Movido a "+te.name,"#cfefff",18),Pt.plant(),xi()},Bh=p=>{if(p.baby){Pt.error(),$t("Aún es pequeño, deja que crezca 🍼",1.4);return}if(p.timer>0){Pt.error();return}const C=new O(p.x,p.kind==="cow"?1.45:1.05,p.z);Jn.animalGoods++,p.kind==="cow"?(vi(14),p.timer=nm,Qt(new O(p.x,2.35,p.z),"+14 🥛","#ffd84a",21),Un(C,[16777215,16774089,12576511],9,2.2),Pt.milk()):p.kind==="pig"?(vi(12),p.timer=im,Qt(new O(p.x,1.5,p.z),"+12 🍄","#ffd84a",21),Un(C,[10119743,14266442,16033720],9,2.2),Pt.shear()):(vi(18),p.timer=Ll,Qt(new O(p.x,1.6,p.z),"+18 🧶","#ffd84a",21),Un(C,[16777215,16249315,15721161],11,2.2),Pt.shear()),Qt(new O(p.x,p.kind==="cow"?2.4:2,p.z),"❤️","#ff6b81",19)},Hh=()=>{if(Pi>0){Pt.error(),$t(`El comedero estará listo en ${Math.ceil(Pi)} s`);return}Pi=Lh,xi(),pr.visible=!1,Pt.feed(),$t("¡A comer! 🐔🐑🐄",1.6);for(const p of bn)p.eat=4.8,p.wait=0,p.hasTarget=!1,p.kind==="chicken"?p.timer=Math.max(.8,p.timer-5):p.kind==="cow"?p.timer=Math.max(0,p.timer-9):p.timer=Math.max(0,p.timer-10),Qt(new O(p.x,p.kind==="cow"?1.9:p.kind==="sheep"?1.45:p.kind==="pig"?1.25:.95,p.z),"❤️","#ff6b81",p.kind==="chicken"?14:19,1.2);Un(new O(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8);for(const p of li)if(p.built)for(const C of["chicken","sheep","cow","pig"]){const L=bn.filter(G=>G.penId===p.id&&G.kind===C&&!G.baby&&G.breedCd<=0);L.length>=2&&Fr(p.id).length<Vs(p.id)&&(L[0].breedCd=120,L[1].breedCd=120,J0(C,p.id))}},Vh=(p,C,L)=>{const G=new tt;G.position.set(p,.1,C),G.scale.setScalar(.01),s.add(G),S(G,M.sph,D(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const ne=new ut(M.ring,new Tn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));ne.rotation.x=-Math.PI/2,ne.position.y=.02,ne.scale.setScalar(.28),G.add(ne),Li.push({group:G,x:p,z:C,age:L})},dm=p=>{const C=Zt(p.x+Math.sin(p.yaw)*.42,7.05,11.9),L=Zt(p.z+Math.cos(p.yaw)*.42,-2.7,3.35);Vh(C,L,0),Pt.egg(),xi()},Gh=p=>p.watered||p.state!=="growing"?!1:xn<=0&&!h?(Pt.error(),$t("No tienes agua. Recógela en el barril o en el estanque 💧",1.8),!1):(h||(xn=Math.max(0,xn-1)),p.watered=!0,p.waterDrop.visible=!0,p.t=Math.min(p.crop.grow,p.t+p.crop.grow*.3),xi(),Qt(new O(p.x,1,p.z),h?"🌧️ ¡Regada!":"💧 ¡Regada!","#8fd3ff",16),Un(new O(p.x,.45,p.z),[9425919,12576511,16777215],8,2),Pt.water(),!0),Wh=(p=Xn)=>{if(xn>=Xn)return $t("El agua ya está llena 💧",1.2),!1;const C=xn;return xn=Zt(xn+p,0,Xn),Qt(new O(Le.x,1.6,Le.z),`+${Math.round(xn-C)} 💧`,"#8fd3ff",18),Pt.water(),xi(),!0},pm=()=>{const p=Le.x+10.3,C=Le.z-6.3,L=Math.hypot(p,C)||1;Ht.state="cast",Ht.t=lt(1.3,2.9),Ht.x=-10.3+p/L*1,Ht.z=6.3+C/L*.72,Ne.position.set(Ht.x,.07,Ht.z),Ne.visible=!0,ue.position.set(Ht.x,.045,Ht.z),ue.visible=!0,Pt.cast(),$t("🎣 Lanzas el anzuelo… espera a que pique",1.8)},mm=()=>{const p=YM();Ht.state="idle",Ht.t=0,Ne.visible=!1,ue.visible=!1,vi(p.value),Jn.fish++,Ci.fish++,ac(),Qt(new O(Le.x,1.8,Le.z),`${p.icon} +${p.value} 🪙`,"#ffe36e",23),Qt(new O(Le.x,1.35,Le.z),`${p.name}`,"#ffffff",16,1.3),Un(new O(Le.x,1,Le.z),p.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],p.id==="dorado"?20:12,3),Pt.catch(),$t(p.id==="dorado"?`✨ ¡Pez dorado! +${p.value} 🪙`:`¡Has pescado ${p.name.toLowerCase()}! +${p.value} 🪙`,2.2)},gm=()=>{Rt.happy=2.2,Jn.pets++,Qt(new O(Rt.x,1.05,Rt.z),"❤️","#ff6b81",24),Qt(new O(Rt.x,1.35,Rt.z),"¡Guau!","#fff8e8",15,1.1),Un(new O(Rt.x,.7,Rt.z),[16748453,16765404,16777215],9,2.3),Pt.pet(),xi()},an=(p,C,L=-1/0,G=1/0)=>typeof p=="number"&&Number.isFinite(p)?Zt(p,L,G):C,uc=()=>{if(!(Rh||ra||!n.isConnected))try{localStorage.setItem(Ru,JSON.stringify({v:1,savedAt:Date.now(),coins:on,selected:bs,houseLevel:fn,feedT:Pi,goalIndex:Es,worldMinutes:f,isRaining:h,rainTimer:ea,rainDuration:ic,rainCheckTimer:Wr,ambientOn:as,waterStored:xn,pantry:{...Ci},stats:{...Jn},player:[Le.x,Le.z,Le.yaw],homeItems:{..._e},pens:li.map(p=>({id:p.id,built:p.built})),workers:ui.map(p=>({x:+p.x.toFixed(2),z:+p.z.toFixed(2)})),plots:dt.map(p=>[p.state,p.crop.id,Math.round(p.t*100)/100,p.watered?1:0]),animals:bn.map(p=>({kind:p.kind,x:+p.x.toFixed(2),z:+p.z.toFixed(2),timer:Math.round(Math.max(0,p.timer)*10)/10,penId:p.penId,baby:p.baby?1:0,grow:+p.grow.toFixed(3),breedCd:Math.round(Math.max(0,p.breedCd)*10)/10})),eggs:Li.map(p=>[p.x,p.z,p.age])}))}catch{}},xm=()=>{let p;try{const C=localStorage.getItem(Ru);if(!C)return!1;const L=JSON.parse(C);if(!L||typeof L!="object")return!1;p=L}catch{return!1}if(!p||p.v!==1)return!1;try{on=Math.round(an(p.coins,30,0,1e9)),bs=Math.round(an(p.selected,0,0,nr.length-1)),fn=Math.round(an(p.houseLevel,1,1,3)),Es=Math.round(an(p.goalIndex,0,0,Yr.length)),Pi=an(p.feedT,0,0,Lh),xn=an(p.waterStored,10,0,Xn),f=an(p.worldMinutes,540,0,1e9),h=p.isRaining===!0,ea=an(p.rainTimer,0,0,7200),ic=an(p.rainDuration,0,0,7200),Wr=an(p.rainCheckTimer,10,0,10),as=p.ambientOn!==!1;const C=Array.isArray(p.pens)?p.pens:[];for(const Te of C){if(!Te||typeof Te!="object")continue;const Ce=Te,be=li.find(De=>De.id===Math.round(an(Ce.id,-1)));be&&be.id!==0&&(be.built=Ce.built===!0)}const L=p.homeItems;if(L&&typeof L=="object"){const Te=L;for(const Ce of Object.keys(_e))_e[Ce]=Te[Ce]===!0}const G=p.pantry;if(G&&typeof G=="object"){const Te=G;for(const Ce of Object.keys(Ci))Ci[Ce]=Math.round(an(Te[Ce],0,0,1e9))}const ne=p.stats;if(ne&&typeof ne=="object"){const Te=ne;for(const Ce of Object.keys(Jn))Jn[Ce]=Math.round(an(Te[Ce],0,0,1e9))}if(Array.isArray(p.player)){const Te=an(p.player[0],Le.x,-13,13),Ce=an(p.player[1],Le.z,-11,11);We(Te,Ce)||(Le.x=Te,Le.z=Ce,Le.yaw=an(p.player[2],Le.yaw))}const te=Array.isArray(p.plots)?p.plots:[];for(let Te=0;Te<dt.length&&Te<te.length;Te++){const Ce=dt[Te],be=te[Te];if(!Array.isArray(be))continue;const De=be[0]==="growing"||be[0]==="ready"?be[0]:"empty",et=nr.find(ft=>ft.id===be[1]);if(De==="empty"||!et)continue;Ce.crop=et,Ce.state=De,Ce.watered=be[3]===1||be[3]===!0,Ce.t=an(be[2],0,0,et.grow*6);const je=et.grow*(Ce.watered?.5:1);Ce.stage=De==="ready"||Ce.t>=je?2:Ce.t>=je*.45?1:0,ys(Ce,Ce.stage),Ce.glow.visible=De==="ready",Ce.waterDrop.visible=Ce.watered&&De==="growing"}const ve=Array.isArray(p.animals)?p.animals:[];if(ve.length>0&&typeof ve[0]=="object"&&ve[0]!==null&&"kind"in ve[0]){for(const Te of bn)Te.group.removeFromParent(),Te.bubble&&Te.bubble.remove();bn.length=0;for(const Te of ve.slice(0,30)){if(!Te||typeof Te!="object")continue;const Ce=Te,be=Ce.kind==="sheep"||Ce.kind==="cow"||Ce.kind==="pig"?Ce.kind:"chicken",De=Math.round(an(Ce.penId,0,0,2)),et=an(Ce.x,9,-12,12),je=an(Ce.z,0,-10,10),ft=an(Ce.timer,10,0,600),xt=Ce.baby===1||Ce.baby===!0,nt=an(Ce.grow,xt?.2:1,0,1),Gt=an(Ce.breedCd,30,0,999),vn=El(be,et,je,ft,De,xt,nt);vn&&(vn.breedCd=Gt)}}else bn.forEach((Te,Ce)=>{Te.timer=an(ve[Ce],Te.timer,0,600)});const Ue=Array.isArray(p.eggs)?p.eggs:[];for(const Te of Ue.slice(0,8))Array.isArray(Te)&&Vh(an(Te[0],9,7.05,11.9),an(Te[1],.5,-2.7,3.35),an(Te[2],0,0,60));const Ee=Array.isArray(p.workers)?p.workers:[];for(const Te of Ee.slice(0,Vr)){if(!Te||typeof Te!="object")continue;const Ce=Te;let be=an(Ce.x,-8.8,-13,13),De=an(Ce.z,-3.2,-10,10);We(be,De)&&(be=-8.2,De=-2.6),ui.push({x:be,z:De,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:lt(.3,1.2),tx:-7.8,tz:-2.4,cd:0})}return rt(),!0}catch{return!1}},Nl=[{key:"bed",label:"Cama de paja",icon:"???",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"??",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"??",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"L?mpara",icon:"??",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"??",cost:120,level:3,x:-2.2,z:1.3}],vm=()=>{let p=null;const C=Ee=>{(!p||Ee.score<p.score)&&(p=Ee)};if(Oe){const Ee=Math.hypot(Le.x-60,Le.z-62.15);Ee<1.2&&C({kind:"exit",plot:null,animal:null,score:Ee/1.2});const Te=Math.hypot(Le.x-(60+2.1),Le.z-(60-1.8));Te<1.2&&C({kind:"workbench",plot:null,animal:null,score:Te/1.2+.05});for(const Ce of Nl){if(_e[Ce.key])continue;const be=Math.hypot(Le.x-(60+Ce.x),Le.z-(60+Ce.z));be<1.1&&C({kind:"homeitem",plot:null,animal:null,score:be/1.1+.1,item:Ce.key})}return p}for(const Ee of dt){const Te=Math.max(Math.abs(Le.x-Ee.x)-.675,0),Ce=Math.max(Math.abs(Le.z-Ee.z)-.675,0),be=Math.hypot(Te,Ce);be<.55&&C({kind:"plot",plot:Ee,animal:null,score:be/.55+.2})}const L=Math.hypot(Le.x+6.2,Le.z+3.05);L<1.35&&C({kind:"door",plot:null,animal:null,score:L/1.35+.1});const G=Math.hypot(Le.x-7.75,Le.z-2.65);G<1.45&&C({kind:"trough",plot:null,animal:null,score:G/1.45+.15});const ne=Math.hypot(Le.x- -4.8,Le.z-2.8);ne<1.4&&C({kind:"barrel",plot:null,animal:null,score:ne/1.4+.1});const te=Math.hypot(Le.x+10.3,Le.z-6.3);if(Ht.state!=="idle"&&te<3.6)return{kind:"pond",plot:null,animal:null,score:0};te<3.05&&C({kind:"pond",plot:null,animal:null,score:te/3.05*.5+.2});const ve=Math.hypot(Le.x-Rt.x,Le.z-Rt.z);ve<1.45&&C({kind:"dog",plot:null,animal:null,score:ve/1.45+.12});const Ue=Math.hypot(Le.x- -9.4,Le.z- -3.8);Ue<1.4&&C({kind:"hire",plot:null,animal:null,score:Ue/1.4+.1});for(const Ee of li){const Te=Math.hypot(Le.x-Ee.gateX,Le.z-(Ee.z2+.4));Te<1.5&&(Ee.built?C({kind:"buy",plot:null,animal:null,score:Te/1.5+.12,penId:Ee.id,buyKind:"chicken"}):C({kind:"pen",plot:null,animal:null,score:Te/1.5+.1,penId:Ee.id}))}for(const Ee of bn){const Te=Ee.kind==="cow"?1.5:Ee.kind==="chicken"?.85:1.05,Ce=Math.hypot(Le.x-Ee.x,Le.z-Ee.z);Ce<Te&&C({kind:Ee.kind,plot:null,animal:Ee,score:Ce/Te+.15})}return p},ym=()=>{Oe=!0,J.visible=!0,Le.x=60,Le.z=60+1.4,Le.yaw=Math.PI,Le.pitch=0,ge(),$t("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},_m=()=>{Oe=!1,J.visible=!1,Le.x=-6.2,Le.z=-2.2,Le.yaw=Math.PI,$t("🌿 De vuelta a la granja",1.2)},Mm=p=>{const C=Nl.find(L=>L.key===p);if(!(!C||_e[p])){if(fn<C.level){Pt.error(),$t(`Necesitas casa nivel ${C.level} para construir esto`,1.8);return}if(on<C.cost){Pt.error(),Ss=.5,$t(`Te faltan ${C.cost-on} 🪙 para ${C.label.toLowerCase()}`,1.6);return}vi(-C.cost),_e[p]=!0,ge(),Un(new O(60+C.x,1,60+C.z),[16767050,16774056,9425770,16224179],16,3),Qt(new O(60+C.x,1.5,60+C.z),`${C.icon} ¡Listo!`,"#ffe36e",22),Pt.upgrade(),xi()}},bm=()=>{const p=qs;if(p)if((p.kind!=="pond"||Ht.state==="idle")&&(Le.act=1),p.kind==="plot"&&p.plot)p.plot.state==="empty"?om(p.plot):p.plot.state==="ready"?zh(p.plot):p.plot.watered?$t("Esta parcela ya está regada 💧",1.2):Gh(p.plot);else if(p.kind==="door")ym();else if(p.kind==="exit")_m();else if(p.kind==="workbench")am();else if(p.kind==="homeitem"&&p.item)Mm(p.item);else if(p.animal){const C=p.animal;!C.baby&&C.kind!=="chicken"&&C.timer<=0?Bh(C):hm(C)}else p.kind==="trough"?Hh():p.kind==="dog"?gm():p.kind==="hire"?ht():p.kind==="pen"&&p.penId!=null?fm(p.penId):p.kind==="buy"&&p.penId!=null?Oh("chicken",p.penId):p.kind==="barrel"?xn>=Xn?$t("El barril ya está lleno 💧",1.2):Wh(8):p.kind==="pond"&&(Ht.state==="bite"?mm():Ht.state==="cast"?$t("Aún no pica… espera un poco 🎣",1.2):xn<Xn?Wh(Xn-xn):pm())},Ul=[];for(let p=0;p<12;p++){const C=new Fn({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),L=new ut(M.puff,C);L.visible=!1,L.castShadow=!1,s.add(L),Ul.push({m:L,mt:C,v:new O,life:0,max:1})}let Fl=0;Ch=xm(),kh(),kr(),_.textContent=String(on),cc(),Ih(),Dh(),ac(),lc(),Ch&&($t("💾 Partida recuperada",2.2),na=0),o("pagehide",()=>uc()),o("beforeunload",()=>uc()),document.addEventListener("visibilitychange",()=>{document.hidden&&uc()},{signal:a});const kl=new O,qn=new O,wm=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let Xh=1,qh=1;const zl=(p,C,L)=>(kl.set(p,C,L).project(e),{x:(kl.x*.5+.5)*Xh,y:(1-(kl.y*.5+.5))*qh}),fc=(p,C,L,G,ne)=>{if(!p)return;if(!ne){p.style.display!=="none"&&(p.style.display="none");return}const te=zl(C,L,G);p.style.display="block",p.style.transform=`translate(-50%,-100%) translate(${te.x.toFixed(1)}px,${(te.y+Math.sin(Vt*4+C)*4).toFixed(1)}px)`},hc=(p,C,L)=>ui.some((G,ne)=>ne!==L&&G.task===p&&G.target===C),Sm=p=>{rt();for(let C=0;C<ui.length;C++){const L=ui[C],G=Qo[C];L.cd=Math.max(0,L.cd-p);const ne=()=>{for(let be=0;be<10;be++){const De=-9.2+lt(-2.2,2.2),et=-3+lt(-1.8,2.2);if(!We(De,et)){L.tx=De,L.tz=et;return}}L.tx=-7.8,L.tz=-2.2};if(L.task==="idle"&&(L.wait-=p,L.wait<=0&&L.cd<=0)){let be=!1;for(let De=0;De<dt.length;De++)if(dt[De].state==="ready"&&!hc("harvest",De,C)){L.task="harvest",L.target=De,be=!0;break}if(!be){for(let De=0;De<Li.length;De++)if(!hc("egg",De,C)){L.task="egg",L.target=De,be=!0;break}}if(!be)for(let De=0;De<bn.length;De++){const et=bn[De];if(et.kind!=="chicken"&&et.timer<=0&&!hc("animal",De,C)){L.task="animal",L.target=De,be=!0;break}}if(!be&&(xn>0||h))for(let De=0;De<dt.length;De++){const et=dt[De];if(et.state==="growing"&&!et.watered&&!hc("water",De,C)){L.task="water",L.target=De,be=!0;break}}be||(ne(),L.wait=lt(1.2,2.4),L.cd=.6)}let te=L.tx,ve=L.tz,Ue=.35,Ee=!1,Te=!1;const Ce=li.find(be=>be.built&&be.id!==0&&L.x>=be.x1+.2&&L.x<=be.x2-.2&&L.z>=be.z1+.2&&L.z<=be.z2-.2);if(Ce){let be=L.task==="idle";if(!be){if(L.task==="harvest"||L.task==="water"){const De=dt[L.target];De&&(be=!(De.x>=Ce.x1&&De.x<=Ce.x2&&De.z>=Ce.z1&&De.z<=Ce.z2))}else if(L.task==="animal"){const De=bn[L.target];De&&(be=De.penId!==Ce.id)}else if(L.task==="egg"){const De=Li[L.target];De&&(be=!(De.x>=Ce.x1&&De.x<=Ce.x2&&De.z>=Ce.z1&&De.z<=Ce.z2))}}if(be){const De=Ce.gateX,et=Ce.z2+.9,je=Ce.z2-.8,ft=Math.hypot(L.x-De,L.z-je)<1;te=De,ve=ft?et:je,Ue=.35,Te=!0}}if(!Te){if(L.task==="harvest"||L.task==="water"){const be=dt[L.target];!be||L.task==="harvest"&&be.state!=="ready"||L.task==="water"&&!(be.state==="growing"&&!be.watered)?(L.task="idle",L.wait=.2):(te=be.x,ve=be.z+.55,Ue=.55,Ee=Math.hypot(L.x-te,L.z-ve)<Ue)}else if(L.task==="animal"){const be=bn[L.target];if(!be||be.kind==="chicken"||be.timer>0)L.task="idle",L.wait=.2;else{const De=Ai(be.penId),et=be.x,je=be.z+(be.kind==="cow"?.9:.7);if(L.x>=De.x1+.2&&L.x<=De.x2-.2&&L.z>=De.z1+.2&&L.z<=De.z2-.2)te=et,ve=je,Ue=.85,Ee=Math.hypot(L.x-et,L.z-je)<.95;else{const xt=De.gateX,nt=De.z2+.8,Gt=De.z2-.9,vn=Math.hypot(L.x-xt,L.z-nt)<1;te=xt,ve=vn?Gt:nt,Ue=.35,Ee=!1}}}else if(L.task==="egg"){const be=Li[L.target];if(!be)L.task="idle",L.wait=.2;else{const De=li.find(et=>be.x>=et.x1&&be.x<=et.x2&&be.z>=et.z1&&be.z<=et.z2)??null;if(De)if(L.x>=De.x1+.2&&L.x<=De.x2-.2&&L.z>=De.z1+.2&&L.z<=De.z2-.2)te=be.x,ve=be.z,Ue=.6,Ee=Math.hypot(L.x-be.x,L.z-be.z)<.7;else{const je=De.gateX,ft=De.z2+.8,xt=De.z2-.9,nt=Math.hypot(L.x-je,L.z-ft)<1;te=je,ve=nt?xt:ft,Ue=.35,Ee=!1}else te=be.x,ve=be.z,Ue=.6,Ee=Math.hypot(L.x-te,L.z-ve)<Ue}}}if(Ee){if(L.move=tr(L.move,0,10,p),L.workT+=p,L.workT>.45){if(L.task==="harvest"){const be=dt[L.target];be&&be.state==="ready"&&(zh(be),Qt(new O(be.x,1.8,be.z),"?","#fff2b8",16,.9))}else if(L.task==="water"){const be=dt[L.target];be&&be.state==="growing"&&!be.watered&&Gh(be)&&Qt(new O(be.x,1.8,be.z),"??","#cfefff",16,.9)}else if(L.task==="animal"){const be=bn[L.target];be&&be.kind!=="chicken"&&be.timer<=0&&(Bh(be),Qt(new O(be.x,2.2,be.z),"?","#fff2b8",16,.9))}else if(L.task==="egg"){const be=Li[L.target];be&&(vi(6),Jn.animalGoods++,Qt(new O(be.x,.95,be.z),"+6 ??","#ffd84a",18),Un(new O(be.x,.35,be.z),[16767050,16774872,16769902],7,2.2),Pt.egg(),be.group.removeFromParent(),Li.splice(L.target,1))}L.task="idle",L.target=-1,L.workT=0,L.wait=lt(.4,1),L.cd=.4}}else{L.workT=0;const be=te-L.x,De=ve-L.z,et=Math.hypot(be,De);if(et>Ue){const ft=L.x,xt=L.z,nt=Math.min(et-Ue*.5,2.4*p),Gt=L.x+be/et*nt,vn=L.z+De/et*nt;let zt=!1,F=!1;if(We(Gt,L.z)||(L.x=Gt,zt=!0),We(L.x,vn)||(L.z=vn,F=!0),!zt&&!F){const Tt=-De/et*nt,Kt=be/et*nt,hn=Math.random()<.5?1:-1;We(L.x+Tt*hn,L.z+Kt*hn)?We(L.x-Tt*hn,L.z-Kt*hn)?(L.task="idle",L.target=-1,L.wait=.8,L.cd=1,ne()):(L.x-=Tt*hn,L.z-=Kt*hn,zt=!0):(L.x+=Tt*hn,L.z+=Kt*hn,zt=!0)}const Ge=Math.hypot(L.x-ft,L.z-xt);L.move=tr(L.move,Ge>5e-4?1:0,10,p),L.phase+=Ge*3.4,Ge>1e-4&&(L.yaw=mo(L.yaw,Math.atan2(L.x-ft,L.z-xt),1-Math.exp(-10*p)))}else L.move=tr(L.move,0,10,p),L.task==="idle"&&(L.wait-=p*.5)}if(G){G.group.visible=!Oe,G.group.position.set(L.x,0,L.z),G.group.rotation.y=L.yaw;const be=Math.sin(L.phase)*.6*L.move;G.legs[0].rotation.x=be,G.legs[1].rotation.x=-be,G.arms[0].rotation.x=-be*.8,G.arms[1].rotation.x=be*.8,G.head.rotation.y=Math.sin(Vt*.9+C)*.15*(1-L.move),G.group.position.y=Math.abs(Math.sin(L.phase))*.04*L.move}}};function Em(p){const C=Zt(p,0,.05);!Jo&&r.has("KeyP")&&Nh(!ws),r.has("KeyT")&&Uh(),r.has("KeyM")&&Fh();const L=ws||Jo,G=L?0:C*ya[Br];Vt+=G,f+=G*1.5,Math.floor(f)!==Ph&&(Ph=Math.floor(f),Dh());const ne=.5-.5*Math.cos(f%1440/1440*Yi),te=Oe;ae.intensity=te?.25:(1.55+.95*ne)*(1-.38*mi),xe.intensity=te?1.15:(.85+.45*ne)*(1-.22*mi),ze.intensity=te?.15:(.25+.25*ne)*(1-.2*mi);const ve=Zt(1-ne*1.15,0,.55);te?(s.background=new gt(15984328),s.fog=null,xe.color.setHSL(.1,.25,.95),xe.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof hr||(s.fog=new hr(14676991,28,78)),s.fog.color.setHSL(.58,.35,Zt(.9-ve*.55-mi*.12,.18,.92)),s.fog.near=26-mi*6,s.fog.far=78-mi*18,s.background=V,xe.color.setHSL(.58,.25,Zt(.92-ve*.45,.25,.95)),xe.groundColor.setHSL(.28,.28,Zt(.45-ve*.2,.12,.5))),$e.opacity=te?0:1-mi*.35,$e.transparent=!0,$e.emissiveIntensity=.15+ne*.25,$e.color.setHSL(0,0,Zt(1-ve*.35,.55,1)),Or.visible=!te&&mi>.01;const Ue=.1;ea-=G;const Ee=10;if(Wr=Wr-G,Wr<=0&&(Wr=Ee,!h&&Math.random()<Ue*(Ee/60))){h=!0,ic=lt(120,600),ea=ic;for(const je of dt)je.state==="growing"&&!je.watered&&(je.watered=!0,je.waterDrop.visible=!0);$t("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos y el barril se llena",2.6)}if(h&&ea<=0&&(h=!1,$t("🌤️ Vuelve a salir el sol",1.8)),mi=tr(mi,h?1:0,2.2,C),Or.visible=!Oe&&mi>.01,kt.intensity=Oe?1.4:0,mi>.01&&G>0){const je=15*G;for(let ft=0;ft<Cl;ft++){let xt=os[ft*6+1]-je;xt<0&&(xt+=Eh),os[ft*6+1]=xt,os[ft*6+4]=xt-.45}Pl.needsUpdate=!0}Or.visible&&(Ah.opacity=.46*mi),h&&(xn=Zt(xn+G*.8,0,Xn));const Te=Zt(xn/Xn,0,1);fh.scale.set(1,.2+Te*.9,1),fh.position.y=.18+Te*.58,hh.scale.y=Math.max(.05,Te*1),hh.position.y=.22+Te*.66/2,rm(C,ne),Hr-=C,Hr<=0&&(uc(),Hr=20);const Ce=wm();Xh=Ce.w,qh=Ce.h,re.textContent=`💧 Agua: ${Math.floor(xn)}/${Xn}`,re.style.display=Oe?"none":"block";const be=e.aspect||1,De=Oe?45:40;if(e.fov!==De&&(e.fov=De,e.near=.1,e.far=Oe?40:160,e.updateProjectionMatrix()),Oe){const xt=Math.cos(Le.pitch);e.position.set(Le.x,1.62,Le.z),e.lookAt(Le.x+Math.sin(Le.yaw)*xt*2.2,1.62+Math.sin(Le.pitch)*2.2,Le.z+Math.cos(Le.yaw)*xt*2.2)}else{const je=Zt(13.6/(Math.tan(Kn.degToRad(De/2))*be),26,46),ft=Kn.degToRad(50),xt=2.2+(Le.x-2.2)*.06,nt=-.8+(Le.z+.8)*.05;e.position.set(xt,.6+Math.sin(ft)*je,nt+Math.cos(ft)*je),e.lookAt(xt,.6,nt)}e.updateMatrixWorld();const et=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:-1;if(et>=0)if(!Oe&&qs&&qs.kind==="buy"&&qs.penId!=null&&et<=3){const ft=["chicken","sheep","cow","pig"][et];Oh(ft,qs.penId)}else et!==bs&&(bs=et,cc());if(L){Y.style.display="none",ia="";for(const je of dt)je.frame.visible=!1;qs=null}else{let je=0;if(Oe){let F=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);let Ge=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(Ge+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Ge-=1),Le.yaw+=F*G*2.6,Ge!==0){const Tt=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*Ge,Kt=Le.x,hn=Le.z,Gi=Le.x+Math.sin(Le.yaw)*Tt*G;We(Gi,Le.z)||(Le.x=Gi);const Ts=Le.z+Math.cos(Le.yaw)*Tt*G;We(Le.x,Ts)||(Le.z=Ts),je=Math.hypot(Le.x-Kt,Le.z-hn)}}else{let F=0,Ge=0;(i.has("KeyW")||i.has("ArrowUp"))&&(Ge-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Ge+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);const Tt=Math.hypot(F,Ge);if(Tt>0){F/=Tt,Ge/=Tt;const Kt=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,hn=Le.x,Gi=Le.z,Ts=Le.x+F*Kt*G;We(Ts,Le.z)||(Le.x=Ts);const fi=Le.z+Ge*Kt*G;We(Le.x,fi)||(Le.z=fi),je=Math.hypot(Le.x-hn,Le.z-Gi),Le.yaw=mo(Le.yaw,Math.atan2(F,Ge),1-Math.exp(-14*G))}}Le.phase+=je*3.2,Le.move=tr(Le.move,je>1e-4?1:0,12,G),Le.act=Math.max(0,Le.act-G*3.2),Ms.position.set(Le.x,0,Le.z),Ms.rotation.y=Le.yaw,Ms.visible=!Oe;const ft=Math.sin(Le.phase)*.7*Le.move;if(Qa[0].rotation.x=ft,Qa[1].rotation.x=-ft,Zo[0].rotation.x=-ft*.85,Zo[1].rotation.x=ft*.85,Zo[0].rotation.z=.14+Math.sin(Vt*1.8)*.025,Zo[1].rotation.z=-.14-Math.sin(Vt*1.8)*.025,ss.position.y=Math.abs(Math.sin(Le.phase))*.055*Le.move+Math.sin(Vt*2)*.006,ss.rotation.x=Le.move*.06,rs.rotation.y=Math.sin(Vt*.8)*.08*(1-Le.move),Ws){const F=Le.move;if(Rl){const Ge=Rl,Tt=Math.sin(Le.phase),Kt=Le.act>0?Math.sin(Zt(1-Le.act,0,1)*Math.PI):0;Ge.hips.position.y=-.44+Math.abs(Tt)*.045*F+Math.sin(Vt*2.2)*.006,Ge.hips.rotation.x=F*.08+Kt*.2,Ge.hips.rotation.z=Tt*.04*F,Ge.legL.rotation.x=Tt*.72*F,Ge.legR.rotation.x=-Tt*.72*F,Ge.armL.rotation.x=-Tt*.62*F+Math.sin(Vt*1.7)*.05*(1-F)-Kt*1.5,Ge.armR.rotation.x=Tt*.62*F-Math.sin(Vt*1.7)*.05*(1-F)-Kt*1.5,Ge.armL.rotation.z=-1.2-Kt*.25,Ge.armR.rotation.z=1.2+Kt*.25,Ge.head.rotation.x=-.03*F+Math.sin(Vt*1.3)*.03*(1-F)+Kt*.22,Ge.head.rotation.y=Math.sin(Vt*.8)*.12*(1-F),Ws.position.y=0,Ws.rotation.set(0,0,0)}else Ws.position.y=Math.abs(Math.sin(Le.phase))*.07*F+Math.sin(Vt*2)*.008,Ws.rotation.x=F*.1+Math.sin(Le.phase*2)*.025*F,Ws.rotation.z=Math.sin(Le.phase)*.055*F,Ws.rotation.y=Math.sin(Vt*.8)*.06*(1-F)}{const F=Le.x-Rt.x,Ge=Le.z-Rt.z,Tt=Math.hypot(F,Ge);let Kt=0;if(Tt>1.75){const fi=Math.min(6.4,2.5+(Tt-1.75)*1.9),As=Rt.x,Ys=Rt.z,dc=Rt.x+F/Tt*fi*G;We(dc,Rt.z)||(Rt.x=dc);const pc=Rt.z+Ge/Tt*fi*G;We(Rt.x,pc)||(Rt.z=pc),Kt=Math.hypot(Rt.x-As,Rt.z-Ys),Rt.yaw=mo(Rt.yaw,Math.atan2(F,Ge),1-Math.exp(-10*G)),Rt.phase+=Kt*4.2}else Tt>.5&&(Rt.yaw=mo(Rt.yaw,Math.atan2(F,Ge),1-Math.exp(-4*G)));if(Tt>11&&!We(Le.x,Le.z)){const fi=Le.x-Math.sin(Le.yaw)*1.8,As=Le.z-Math.cos(Le.yaw)*1.8;We(fi,As)||(Rt.x=fi,Rt.z=As)}const hn=Kt>5e-4||Tt>1.75;Rt.happy>0&&(Rt.happy=Math.max(0,Rt.happy-G));const Gi=Rt.happy>0,Ts=Gi?Math.abs(Math.sin(Vt*9))*.22:0;Vi.position.set(Rt.x,(hn?Math.abs(Math.sin(Rt.phase))*.07:0)+Ts,Rt.z),Vi.rotation.y=Rt.yaw+(Gi?Math.sin(Vt*9)*.35:0),tc.rotation.y=Math.sin(Vt*(Gi?24:hn?16:7))*(Gi?.7:hn?.55:.35),Xs.rotation.x=hn?Math.sin(Rt.phase*2)*.08:-.08+Math.sin(Vt*2)*.03,nc&&(nc.rotation.z=hn?Math.sin(Rt.phase)*.06:0,nc.rotation.x=hn?Math.abs(Math.sin(Rt.phase))*.06:Math.sin(Vt*1.6)*.015)}const xt=Math.hypot(Le.x+6.2,Le.z+3.1)<2.5;Bn.rotation.y=tr(Bn.rotation.y,xt?1.25:0,7,G),ta<1&&(ta=Math.min(1,ta+G*2.4),nn.scale.setScalar(.9+.1*Ap(ta)));for(const F of dt){if(F.state==="growing"){F.t+=G;const Ge=F.watered,Tt=1+(ne-.5)*1,Kt=Ge?F.crop.grow*.5*Tt:F.crop.grow*Tt,hn=F.t>=Kt?2:F.t>=Kt*.45?1:0;hn!==F.stage&&(F.stage=hn,ys(F,hn)),F.t>=Kt&&(F.state="ready",F.glow.visible=!0,Qt(new O(F.x,1.05,F.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(Le.x-F.x,Le.z-F.z)<9&&Pt.ready())}F.cropGroup&&(F.pop<1&&(F.pop=Math.min(1,F.pop+G*4.6)),F.cropGroup.rotation.z=Math.sin(Vt*1.7+F.col*1.3+F.row*.8)*(F.state==="ready"?.04:.022),F.cropGroup.position.y=.16+(F.state==="ready"?Math.sin(Vt*2.6+F.col+F.row)*.02:0),F.cropGroup.scale.setScalar(Math.max(.01,Ap(F.pop)))),F.state==="ready"&&(F.glowMat.opacity=.5+.3*Math.sin(Vt*4+F.col+F.row),F.sparkleT-=G,F.sparkleT<=0&&(F.sparkleT=lt(1.2,2.4),Math.abs(F.x-Le.x)+Math.abs(F.z-Le.z)<11&&Qt(new O(F.x+lt(-.3,.3),1.15,F.z+lt(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const F of bn){F.baby&&(F.grow=Math.min(1,F.grow+G/120),F.grow>=1&&(F.baby=!1,Qt(new O(F.x,1.2,F.z),"🐣 ¡Creció!","#ffe36e",18))),F.breedCd=Math.max(0,F.breedCd-G),F.kind==="chicken"?F.baby||(F.timer<=0?Li.length<8?(dm(F),F.timer=lt(11,16)):F.timer=.6:F.timer-=G):F.eat<=0&&!F.baby&&(F.timer=Math.max(0,F.timer-G));let Ge=!1;const Tt=F.slot%5,Kt=7.02+Tt*.29,hn=1.92+Tt%2*.12;if(F.eat>0)F.eat-=G,Ge=vh(F,Kt,hn,F.kind==="chicken"?2.7:F.kind==="sheep"?2:F.kind==="pig"?1.25:1.5,G),Ge||(F.yaw=mo(F.yaw,0,1-Math.exp(-8*G)),F.head.rotation.x=.5+Math.sin(Vt*7+F.slot)*.1);else if(F.wait>0)F.wait-=G;else if(F.hasTarget)Ge=vh(F,F.tx,F.tz,F.speed,G),Ge||(F.hasTarget=!1,F.wait=lt(1.1,3.2));else{const fi=Ai(F.penId),As=F.kind==="cow",Ys=fi.x1+(As?1.2:.8),dc=fi.x2-(As?1.2:.8),pc=fi.z1+.8,Tm=fi.z2-.8;for(let Yh=0;Yh<14&&!F.hasTarget;Yh++){const Ol=lt(Ys,dc),Bl=lt(pc,Tm);Q0(F.penId,Ol,Bl)&&Math.hypot(Ol-F.x,Bl-F.z)>.7&&(F.tx=Ol,F.tz=Bl,F.hasTarget=!0)}F.hasTarget||(F.wait=.4)}const Gi=Ge?Math.abs(Math.sin(F.phase))*(F.kind==="chicken"?.045:F.kind==="cow"?.05:.02):0,Ts=F.baby?.55+.45*F.grow:1;if(F.group.scale.setScalar(Ts),F.group.position.set(F.x,Gi,F.z),F.group.rotation.y=F.yaw,F.kind==="chicken"?(F.group.rotation.z=Ge?Math.sin(F.phase)*.1:0,F.eat<=0&&(F.head.rotation.x=Ge?Math.sin(F.phase*2)*.12:Math.max(0,Math.sin(Vt*2.6+F.slot*1.9))**3*.85)):F.kind==="sheep"&&F.fluff?(F.fluff.scale.setScalar(.42+.58*Zt(1-F.timer/Ll,0,1)),F.head.rotation.x=Ge?Math.sin(F.phase*2)*.08:.06*Math.sin(Vt*1.4+F.slot)):(F.tail&&(F.tail.rotation.z=Math.sin(Vt*4.5+F.slot)*.35),F.eat<=0&&(F.head.rotation.x=Ge?Math.sin(F.phase*2)*.05:0)),F.glb){const As=F.eat>0&&Math.hypot(F.x-Kt,F.z-hn)<.4?.23+Math.sin(Vt*7+F.slot)*.05:Ge?Math.sin(F.phase*2)*.045:Math.sin(Vt*1.3+F.slot)*.015;if(F.glb.rotation.x=tr(F.glb.rotation.x,As,10,G),F.kind==="sheep"&&F.glb.scale.setScalar(.84+.16*Zt(1-F.timer/Ll,0,1)),(F.kind==="cow"||F.kind==="pig")&&(F.glb.rotation.y=Math.sin(Vt*1.1+F.slot)*.04),F.legs){F.gait=tr(F.gait,Ge?1:0,9,G);const Ys=Math.sin(F.phase*2)*.58*F.gait;F.legs[0].rotation.x=Ys,F.legs[1].rotation.x=-Ys,F.legs[2].rotation.x=-Ys,F.legs[3].rotation.x=Ys,F.glb.rotation.z=Math.sin(F.phase)*.035*F.gait}}}for(let F=Li.length-1;F>=0;F--){const Ge=Li[F];Ge.age+=G,Ge.group.scale.setScalar(Math.min(1,.15+Ge.age*3.2)*(1+Math.sin(Ge.age*5)*.035)),Ge.group.position.y=.1+Math.sin(Ge.age*3+Ge.x)*.015,Math.hypot(Le.x-Ge.x,Le.z-Ge.z)<.74&&(vi(6),Jn.animalGoods++,Qt(new O(Ge.x,.95,Ge.z),"+6 🥚","#ffd84a",18),Un(new O(Ge.x,.35,Ge.z),[16767050,16774872,16769902],7,2.2),Pt.egg(),Ge.group.removeFromParent(),Li.splice(F,1))}if(Pi>0&&(Pi-=G,Pi<=0&&(Pi=0,pr.visible=!0,xi())),Oe||Sm(G),Ht.state!=="idle"&&(Math.hypot(Le.x+10.3,Le.z-6.3)>3.7?(Ht.state="idle",Ht.t=0,Ne.visible=!1,ue.visible=!1):Ht.state==="cast"?(Ht.t-=G,Ht.t<=0&&(Ht.state="bite",Ht.t=.95,Pt.bite(),Qt(new O(Ht.x,.7,Ht.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Ht.t-=G,Ht.t<=0&&(Ht.state="idle",Ne.visible=!1,ue.visible=!1,$t("Se escapó el pez… 🐟",1.6)))),Ne.visible){Ne.position.y=.06+Math.sin(Vt*5.5)*.018+(Ht.state==="bite"?Math.abs(Math.sin(Vt*22))*.07:0);const F=1.5+Math.sin(Vt*(Ht.state==="bite"?12:4.2))*.25;ue.scale.set(F,F,1),ue.position.set(Ht.x,.045,Ht.z)}qs=vm(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&bm(),r.has("KeyF")&&Hh();let nt="",Gt=!1,vn=!1;for(const F of dt)F.frame.visible=!1;const zt=qs;if(zt){if(zt.kind==="plot"&&zt.plot){const F=zt.plot;if(F.frame.visible=!0,qn.set(F.x,1.15,F.z),F.state==="empty"){const Ge=nr[bs];on>=Ge.cost?nt=`<kbd>E</kbd>Plantar ${Ge.icon} ${Ge.name}<span class="cost">${Ge.cost} 🪙</span>`:(Gt=!0,nt=`Sin monedas para ${Ge.icon} ${Ge.name} (${Ge.cost} 🪙)`)}else if(F.state==="growing"){const Ge=Math.max(0,F.crop.grow-F.t),Tt=Math.round(Zt(F.t/F.crop.grow,0,1)*100);F.watered?(Gt=!0,nt=`💧 ${F.crop.icon} ${F.crop.name} · ${Math.ceil(Ge)} s<span class="bar"><i style="width:${Tt}%"></i></span>`):nt=`<kbd>E</kbd>Regar ${F.crop.icon} ${F.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${Tt}%"></i></span>`}else nt=`<kbd>E</kbd>Cosechar ${F.crop.icon} ${F.crop.name}<span class="gain">+${F.crop.sell} 🪙</span>`}else if(zt.kind==="door")qn.set(-6.2,2.8,-2.95),nt="<kbd>E</kbd>Entrar en la casa 🛖";else if(zt.kind==="exit")qn.set(60,1.1,62.15),nt="<kbd>E</kbd>Salir a la granja 🌿";else if(zt.kind==="workbench"){qn.set(62.1,1.3,58.2);const F=Dl();fn>=3?(Gt=!0,nt="🏡 ¡Casa al máximo nivel!"):on>=F?nt=`<kbd>E</kbd>Mejorar casa · nivel ${fn+1}<span class="cost">${F} 🪙</span>`:(Gt=!0,nt=`🛠️ Mejorar a nivel ${fn+1} · faltan ${F-on} 🪙`)}else if(zt.kind==="homeitem"&&zt.item){const F=Nl.find(Ge=>Ge.key===zt.item);F&&(qn.set(60+F.x,1.2,60+F.z),fn<F.level?(Gt=!0,nt=`${F.icon} ${F.label} · requiere nivel ${F.level}`):on>=F.cost?nt=`<kbd>E</kbd>Construir ${F.icon} ${F.label}<span class="cost">${F.cost} 🪙</span>`:(Gt=!0,nt=`${F.icon} ${F.label} · faltan ${F.cost-on} 🪙`))}else if(zt.kind==="trough")qn.set(7.75,1.3,2.65),Pi<=0?nt='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(Gt=!0,nt=`🌾 Comedero listo en ${Math.ceil(Pi)} s`);else if(zt.kind==="barrel")qn.set(-4.8,1.5,2.8),xn>=Xn?(Gt=!0,nt=`💧 Barril lleno (${xn}/${Xn})`):nt=`<kbd>E</kbd>Recoger agua del barril<span class="gain">+8 💧</span><span class="cost">${xn}/${Xn}</span>`;else if(zt.animal){const F=zt.animal;qn.set(F.x,F.kind==="cow"?2.25:F.kind==="pig"?1.3:1.5,F.z),F.kind==="chicken"?nt='<kbd>E</kbd>Mover gallina a otro corral<span class="cost">📦</span>':F.baby?nt=`<kbd>E</kbd>Mover bebé ${F.kind==="cow"?"ternero":F.kind==="sheep"?"cordero":"lechón"}<span class="cost">${Math.round(F.grow*100)}%</span>`:F.kind==="cow"?F.timer<=0?nt='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':nt=`<kbd>E</kbd>Mover vaca · leche en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.kind==="pig"?F.timer<=0?nt='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':nt=`<kbd>E</kbd>Mover cerdo · trufa en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.timer<=0?nt='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':nt=`<kbd>E</kbd>Mover oveja · lana en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`}else if(zt.kind==="pond")qn.set(Ht.x,.5,Ht.z),Ht.state==="bite"?(vn=!0,nt="<kbd>E</kbd>¡Tira del anzuelo ahora!"):Ht.state==="cast"?(Gt=!0,nt="🎣 Esperando que pique…"):xn<Xn?nt=`<kbd>E</kbd>Recoger agua del estanque<span class="gain">llenar 💧</span><span class="cost">${xn}/${Xn}</span>`:nt="<kbd>E</kbd>Pescar en el estanque 🎣";else if(zt.kind==="dog")qn.set(Rt.x,1.2,Rt.z),nt="<kbd>E</kbd>Acariciar a Toby 🐶";else if(zt.kind==="hire")qn.set(-9.4,1.9,-3.8),ui.length>=Vr?(Gt=!0,nt=`👷 Empleados: ${ui.length}/${Vr} (completo)`):on>=Gr?nt=`<kbd>E</kbd>Contratar empleado ${ui.length}/${Vr}<span class="cost">${Gr} 🪙</span>`:(Gt=!0,nt=`👷 Contratar empleado · faltan ${Gr-on} 🪙`);else if(zt.kind==="pen"&&zt.penId!=null){const F=Ai(zt.penId);qn.set(F.gateX,1.8,F.z2+.4),on>=F.cost?nt=`<kbd>E</kbd>Construir ${F.name}<span class="cost">${F.cost} 🪙</span>`:(Gt=!0,nt=`🪵 ${F.name} · faltan ${F.cost-on} 🪙`)}else if(zt.kind==="buy"&&zt.penId!=null){const F=Ai(zt.penId);qn.set(F.gateX,1.8,F.z2+.4),nt=`<kbd>1</kbd>🐔25 <kbd>2</kbd>🐑45 <kbd>3</kbd>🐄90 <kbd>4</kbd>🐷60 <span class="cost">${Fr(F.id).length}/${Vs(F.id)}</span>`}}if(nt){const F=nt+(Gt?"|s":vn?"|a":"|n");F!==ia&&(ia=F,Y.innerHTML=nt.replace(/🪙/g,l),Y.classList.toggle("soft",Gt),Y.classList.toggle("alert",vn),Y.style.display="flex");const Ge=zl(qn.x,qn.y,qn.z);Y.style.transform=`translate(-50%,-100%) translate(${Ge.x.toFixed(1)}px,${(Ge.y-12).toFixed(1)}px)`}else ia!==""&&(ia="",Y.style.display="none");for(const F of bn)F.bubble&&fc(F.bubble,F.x,F.kind==="cow"?2.85:F.kind==="pig"?1.45:2,F.z,!Oe&&F.timer<=0&&F.eat<=0);fc(ke,-6.2,fn===1?4.8:6.6,-5.9,!Oe&&fn<3&&on>=Dl()),fc(Mt,-9.4,3.8,-3.8,!Oe&&ui.length<Vr),dh.textContent=`💧 ${Math.floor(xn)}/${Xn}`,fc(dh,-4.8,2.2,2.8,!Oe);for(const F of oe)F.g.position.x=F.baseX+Math.sin(Vt*F.sp+F.phase)*1.6;for(const F of wh){const Ge=Vt*F.sp+F.ph;F.g.position.set(F.cx+Math.cos(Ge)*F.r+Math.sin(Ge*2.3)*.4,.9+Math.sin(Ge*3)*.25,F.cz+Math.sin(Ge*1.4)*F.r*.7),F.g.rotation.y=Math.sin(Ge)*.6;const Tt=Math.sin(Vt*22+F.ph)*.85;F.w1.rotation.z=Tt,F.w2.rotation.z=-Tt}if(Fl-=G,Fl<=0){Fl=.5;const F=Ul.find(Ge=>Ge.life<=0);if(F){const Ge=-6.2+(fn===1?1.7:1.45),Tt=fn===1?4.52:6.16;F.m.position.set(Ge+lt(-.08,.08),Tt,-6-.85),F.v.set(lt(-.18,.26),lt(.75,1.05),lt(-.06,.1)),F.max=F.life=lt(2,2.8),F.m.visible=!0}}for(const F of Ul){if(F.life<=0){F.m.visible&&(F.m.visible=!1);continue}F.life-=G;const Ge=Zt(1-F.life/F.max,0,1);F.m.position.addScaledVector(F.v,G),F.m.scale.setScalar(.2+Ge*.85),F.mt.opacity=(1-Ge)*.62,F.life<=0&&(F.m.visible=!1)}for(const F of oc){if(F.life<=0)continue;if(F.life-=G,F.life<=0){F.mesh.visible=!1;continue}F.v.y-=9.5*G,F.mesh.position.addScaledVector(F.v,G);const Ge=.06;F.mesh.position.y<Ge&&(F.mesh.position.y=Ge,F.v.y*=-.35,F.v.x*=.6,F.v.z*=.6),F.mesh.rotation.x+=F.spin.x*G,F.mesh.rotation.y+=F.spin.y*G,F.mesh.rotation.z+=F.spin.z*G,F.mesh.scale.setScalar(Math.max(.005,F.mesh.scale.x*(1-G*.9)))}for(let F=Xr.length-1;F>=0;F--){const Ge=Xr[F];if(Ge.life-=G,Ge.life<=0){Ge.el.remove(),Xr.splice(F,1);continue}Ge.pos.y+=Ge.vel*G,Ge.vel=Math.max(.25,Ge.vel-G*.9);const Tt=zl(Ge.pos.x,Ge.pos.y,Ge.pos.z),Kt=1-Ge.life/Ge.max,hn=Kt<.16?.55+Kt/.16*.6:1.15-Math.min(.15,(Kt-.16)*.45);Ge.el.style.transform=`translate(-50%,-50%) translate(${Tt.x.toFixed(1)}px,${Tt.y.toFixed(1)}px) scale(${hn.toFixed(3)})`,Ge.el.style.opacity=(Kt>.7?Zt((1-Kt)/.3,0,1):1).toFixed(2)}if(Es<Yr.length&&Yr[Es].done()){const F=Es===Yr.length-1;Es++,Ih(),$t(F?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),Pt.goal()}}sc=Math.max(0,sc-C*3.6),Ss=Math.max(0,Ss-C*2.2),x.style.transform=`scale(${(1+sc*.16).toFixed(3)}) rotate(${(Math.sin(Vt*55)*Ss*7).toFixed(2)}deg)`,na=Math.max(0,na-C*2.5),z.style.transform=`translateX(-50%) scale(${(1+na*.07).toFixed(3)})`,rc>0&&(rc-=C,N.style.opacity=Zt(rc/.35,0,1).toFixed(2))}return{update:Em,state:()=>({coins:on,seed:nr[bs].id,houseLevel:fn,feedReady:Pi<=0,plots:dt.map(p=>p.state==="empty"?"empty":`${p.crop.id}:${p.state}:${Math.round(Zt(p.state==="growing"?p.t/p.crop.grow:1,0,1)*100)}%`),animals:bn.map(p=>`${p.kind}:${p.timer<=0?"ready":Math.ceil(p.timer)}`),eggs:Li.length,player:[Number(Le.x.toFixed(2)),Number(Le.z.toFixed(2))],stats:Jn,goal:Es,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:Ht.state,pantry:{...Ci}})}};function $M(s){const e=new Set;s.background instanceof Sn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Hi&&e.add(t),t instanceof Wa&&t.skeleton&&e.add(t.skeleton),t instanceof $a&&e.add(t),"geometry"in t&&t.geometry instanceof tn&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Oi){e.add(n);for(const i of Object.values(n))i instanceof Sn&&e.add(i);if(n instanceof Nn)for(const{value:i}of Object.values(n.uniforms))i instanceof Sn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function KM(s,e,t){const n=new d0;n.background=new gt(11458026);const i=new Vn(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(m,x){window.addEventListener(m,_=>{l.isConnected&&!l.hidden&&x(_)},{signal:r.signal})}let f;function h(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(m){console.warn(m)}$M(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const m=new Dr(16770493,2.3);m.position.set(4,8,3),n.add(new Va(15004927,11575703,1.8),m)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:h,failed:!1}}catch(m){throw h(),m}}function ZM(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>KM(s,i,n.aspect);let a=o(),c=a;const l=new tt;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function h(){const b=!r();c.hud.hidden!==b&&(c.hud.hidden=b,b&&x());const E=c.scene,P=c.camera;t.background=E.background,t.environment=E.environment,t.fog=E.fog,P.getWorldPosition(n.position),P.getWorldQuaternion(n.quaternion),n.up.copy(P.up),(n.fov!==P.fov||n.zoom!==P.zoom||n.near!==P.near||n.far!==P.far)&&(n.fov=P.fov,n.zoom=P.zoom,n.near=P.near,n.far=P.far,n.updateProjectionMatrix())}function m(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function x(){c.keys.clear(),m()}function _(b){x(),c.scene.removeFromParent(),c.hud.remove(),c=b,l.add(c.scene),i.parentElement.append(c.hud),h()}try{_(a)}catch(b){throw a.dispose(),l.removeFromParent(),b}function g(b){if(b===(c!==a))return;const E=c;_(b?o():a),b||E.dispose(),e.parts.get("game")?.value===R&&e.bridge?.refreshSceneTree()}function d(){const b=c;_(o()),b===a&&(a=c),b.dispose(),e.parts.get("game")?.value===R&&e.bridge?.refreshSceneTree()}function w(b,E){if(!E)return c.keys.delete(b);c.keys.has(b)||(c.keys.add(b),c.pressed.add(b))}function y(b,E){const P=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=b*P,c.pointer.dy+=E*P}function v(b){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const E=i.getBoundingClientRect();!E.width||!E.height||(c.pointer.x=(b.clientX-E.left)*2/E.width-1,c.pointer.y=1-(b.clientY-E.top)*2/E.height)}window.addEventListener("summer:walk",b=>{const E=b.detail;if(!E||E.captured===!1)return x();E.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(E.dx)&&Number.isFinite(E.dy)&&y(E.dx,E.dy),!(typeof E.code!="string"||typeof E.down!="boolean")&&E.code!=="KeyN"&&(E.code==="MouseLeft"&&E.down?c.pressed.add("MouseLeft"):w(E.code,E.down))},{signal:f}),window.addEventListener("keydown",b=>{if(!r()||b.defaultPrevented||b.isComposing||b.metaKey||b.ctrlKey||b.altKey)return;const E=b.target===window?document.activeElement:b.target;if(!(E!==i&&E!==document.body&&E!==document.documentElement)){if(b.code==="Tab"||b.code==="Escape")return x();b.repeat||b.code==="KeyN"||(w(b.code,!0),(b.code==="Space"||b.code.startsWith("Arrow"))&&b.preventDefault())}},{signal:f}),window.addEventListener("keyup",b=>w(b.code,!1),{signal:f}),window.addEventListener("pointerdown",b=>{b.target!==i||b.button!==0||!r()||(v(b),w("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",b=>{b.target!==i||!r()||(v(b),y(b.movementX,b.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",b=>{b.button===0&&w("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",x,{signal:f,capture:!0}),window.addEventListener("blur",x,{signal:f}),window.addEventListener("focusin",b=>{b.target!==i&&x()},{signal:f}),window.addEventListener("summer:restart",d,{signal:f}),window.addEventListener("summer:settings",b=>{b.detail?.typing&&x()},{signal:f}),window.addEventListener("summer:scene",b=>{b.detail||x()},{signal:f}),document.addEventListener("visibilitychange",x,{signal:f});const R={collision:!1,testing:()=>c!==a,setMode:g,restart:d,update(b){c.pressed.has("KeyR")&&d(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(b)}catch(E){throw c.failed=!0,E}finally{m()}h()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(b){b.live!==void 0&&a.api.restore?.(b.live),b.test&&(_(o()),b.run!==void 0&&c.api.restore?.(b.run));for(const E of b.held??[])c.keys.add(E);c.pointer.x=b.x??0,c.pointer.y=b.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return R}const{cos:rr,sin:ii,exp:go,hypot:ah}=Math,_a=Kn.smoothstep;function O0(s,e){return ah((s+14)/24,(e+20)/13)+.027*ii(s*.45)*rr(e*.32)}function JM(s,e){const t=ah(s,e),n=24*go(-(((s-51)/34)**2+((e+68)/28)**2))+27*go(-(((s+75)/42)**2+((e+82)/36)**2))+12*go(-(((s-74)/36)**2+((e+12)/26)**2))+18*go(-(((s+57)/28)**2+((e-14)/42)**2))+9*go(-(((s+1)/24)**2+((e+99)/17)**2)),i=ii(s*.083+e*.017)*rr(e*.098)+.54*ii(s*.21+e*.056)+.31*ii(e*.17),r=(.22*ii(s*.31+e*.19)+.11*ii(e*.4)+_a(t,18,90)*(4.9+2.4*i)+n)*_a(t,1,9),o=2.55*go(-((s/11)**2+((e-1)/6.9)**2)),a=O0(s,e),c=2.9*(1-_a(a,.64,1.13)),l=(5.6+.45*i)*(1-_a(a,.12,.86));return(r+o)*_a(a,.91,1.3)-c-l}function QM(s,e){const t=new tt;t.name="Valley",s.add(t),s.fog=new hr(13097706,26,167);const n=new Dr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new Va(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=Vp,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new eh;function r(ee,se=!0){const M=i.load("./summer/"+ee+".png");return M.wrapS=M.wrapT=ds,M.anisotropy=4,se&&(M.colorSpace=En),M.repeat.set(72,72),M}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new Os(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),h=new gt,m=ee=>ee*(.4+.6*Math.abs(ee/180));for(let ee=0;ee<u.count;ee++){const se=m(u.getX(ee)),M=m(u.getZ(ee)),Be=JM(se,M);u.setXYZ(ee,se,Be,M),l.attributes.uv.setXY(ee,se/360,M/360);const D=.5+.23*ii(se*.34+ii(M*.54))+.22*rr(M*.41+se*.19)+.1*ii(se*1.6+M*.83);h.setRGB(.62+.7*D,1.13+.32*D,.38+.19*D),h.multiplyScalar(.95+.13*ii(se*.19+rr(M*.21))+.12*ii(M*.092+se*.14)),h.toArray(f,3*ee)}const x=ee=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(ee)*Math.abs(ee)*256/360/(.2+Math.sqrt(.04+Math.abs(ee)/300)))));function _(ee,se){const M=x(ee)+x(se)*257,Be=(ee-u.getX(M))/(u.getX(M+1)-u.getX(M)),D=(se-u.getZ(M))/(u.getZ(M+257)-u.getZ(M));return Be+D<=1?u.getY(M)*(1-Be-D)+u.getY(M+1)*Be+u.getY(M+257)*D:u.getY(M+258)*(Be+D-1)+u.getY(M+1)*(1-D)+u.getY(M+257)*(1-Be)}l.setAttribute("color",new pn(f,3)),l.computeVertexNormals();const g=new Fn({map:o,roughness:1,vertexColors:!0});g.onBeforeCompile=ee=>{ee.uniforms.reliefMap={value:a},ee.uniforms.rockMap={value:c},ee.vertexShader=`varying vec3 landPos; varying float slope;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 landPos=position; slope=1.-abs(normal.y);`),ee.fragmentShader=`uniform sampler2D reliefMap; uniform sampler2D rockMap; varying vec3 landPos; varying float slope;
`+ee.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 stone = texture2D(rockMap,vMapUv * .51).rgb;
        vec2 wash = mat2(.76,.65,-.65,.76) * vMapUv;
        vec3 patches = texture2D(map, wash*.091, 2.).rgb;
        vec2 relief = texture2D(reliefMap, wash*.56, 1.).rg - .5;
        float flecks = texture2D(map, vMapUv + patches.rg*.19, 1.).g - .22;
        float warmth = smoothstep(.39,1.14, vColor.r + (patches.g-.23)*.86);
        vec3 turf = mix(vec3(.095,.24,.046),vec3(.34,.49,.072),warmth);
        turf *= clamp(1.29 + flecks*.83 + dot(relief,vec2(.26,.31)),.93,1.61);
        turf *= .73+.27*smoothstep(3.,19.,length(landPos.xz));
        float pattern = sin(landPos.x*.14 + sin(landPos.z*.18)) + .75 * sin(.105*landPos.z + .06*landPos.x);
        float sunlit = smoothstep(-.95,.38,pattern + .65 + (patches.g-.25)*.56);
        turf *= mix(vec3(.23,.46,.56),vec3(1.,1.,.92),sunlit);
        float cliffs = smoothstep(.18,.37,slope + (patches.g-.17)*.34 + .016*sin(landPos.x));
        float shore = 1.-smoothstep(-.64,-.13,landPos.y + stone.g*.34);
        float wet = 1.-smoothstep(-.76,-.54,landPos.y + relief.r*.19);
        float deep = 1.-smoothstep(-6.3,-.91,landPos.y);
        float ridge = sin(landPos.x*4. + landPos.z*14. + 2.5*patches.r + 1.3*sin(landPos.x*1.7));
        vec3 sand = vec3(.57,.41,.25) * (.74 + stone.g + .22*flecks + .035*ridge);
        vec3 beach = mix(sand,stone*vec3(1.52,1.32,.98),smoothstep(.08,.31,slope+.08*relief.x));
        beach *= mix(vec3(1.),vec3(.57,.66,.67),wet);
        beach = mix(beach,sand*vec3(.26,.56,.64),deep * .84);
        diffuseColor.rgb = mix(turf,stone*vec3(1.1,1.,.91),cliffs);
        diffuseColor.rgb = mix(diffuseColor.rgb,beach,shore);
      `)};const d=new ut(l,g);d.receiveShadow=!0,d.name="Meadow",t.add(d);let w=1277;const y=()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296,v=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],R=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],b=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],E=[[-8,-7,.86],[12,-13,1.2]],P=[];for(let ee=0;ee<135;ee++){const se=y()*Math.PI*2,M=32+y()*79,Be=M*ii(se),D=M*rr(se);if(O0(Be,D)<1.15||Math.abs(Be)<14&&D<0)continue;const Xe=Be>13&&D<0||Be<-47?R:v;ee<58?Xe.push([Be,D,3+y()*6]):b.push([Be,D,.5+y()*2.6]),ee%4===0&&E.push([Be+2,D+1,1.2+y()])}for(const ee of[.41,1.72,2.35,3.81,5.74])for(let se=0;se<12;se++){const M=ee+y()*.115;P.push([-14+23.4*rr(M),-20+12.6*ii(M),.4+y()*.67])}const A=Array.from({length:8},(ee,se)=>[rr(se*Math.PI/8),ii(se*Math.PI/8)]);function T(ee,se,M){const Be=ee==="rock_c",D=ee==="broad_a",Xe=M.max.y-M.min.y,me=M.getCenter(new O),S=new Dn,V=[],xe=new O;for(const ze of se){if(ze.material.alphaTest)continue;const Se=ze.geometry.attributes.position;for(let $e=0;$e<Se.count;$e++)xe.fromBufferAttribute(Se,$e).applyMatrix4(ze.matrixWorld),!Be&&xe.y<=M.min.y+.125*Xe&&S.expandByPoint(xe),(Be||xe.y<=M.min.y+Xe*(D?.36:.155))&&V.push(xe.clone())}S.isEmpty()?me.y=M.min.y:(S.getCenter(me),me.y=S.min.y);const ae=A.map(([ze,Se])=>{let $e=1/0,oe=-1/0;for(const I of V){const Z=I.x-me.x,pe=I.z-me.z;if(!Be&&!D&&Z*Z+pe*pe>(.05*Xe)**2)continue;const Re=Z*ze+pe*Se;$e=Math.min($e,Re),oe=Math.max(oe,Re)}const U=Xe*.016;return[ze,Se,Math.min($e,-U),Math.max(oe,U)]});return{center:me,outline:ae}}const z=new Map,N=(ee,se)=>ee*256+se,k=6;function H(ee){const{x:se,z:M,r:Be}=ee,D=Be+5;for(let Xe=Math.floor((se-D)/k);Xe<=Math.floor((se+D)/k);Xe++)for(let me=Math.floor((M-D)/k);me<=Math.floor((M+D)/k);me++){const S=N(Xe,me),V=z.get(S);V?V.push(ee):z.set(S,[ee])}}const q=(ee,se)=>z.get(N(Math.floor(ee/k),Math.floor(se/k)));function X(ee,se,M=-1/0,Be){const D=q(ee,se);if(!D)return!1;for(const Xe of D){if(M>=Xe.top)continue;const me=ee-Xe.x,S=se-Xe.z;if(me*me+S*S>(Xe.r+.28)**2)continue;let V=!0;for(const[xe,ae,ze,Se]of Xe.planes){const $e=me*xe+S*ae;if($e<ze-.28||$e>Se+.28){V=!1;break}}if(V)return!0}return!1}function $(ee,se,M,Be,D=!1){const Xe=q(ee,se);if(!Xe)return!0;for(const{x:me,z:S,r:V}of Xe){const xe=me-ee,ae=S-se;if(D){if(xe*xe+ae*ae<(V+.75)**2)return!1}else if(Math.abs(xe*Be-ae*M)<3.2+V&&Math.abs(xe*M+ae*Be-.4)<3.1+V)return!1}return!0}const Y=[],re=new O,he=[];function de(ee){if(!(re.distanceToSquared(ee)<4)){re.copy(ee);for(const se of he)se()}}const ke=new F0;let He=!1;const ce=new Set;function Me(ee,se){const M=se.map(()=>y()*Math.PI*2);ke.load("./summer/"+ee+".glb",({scene:Be})=>{Be.updateMatrixWorld(!0);const D=[],Xe=[],me=new Dn;if(Be.traverse(oe=>{if(!(oe instanceof ut))return;const U=oe.material;if(He){oe.geometry.dispose(),U.map?.dispose(),U.dispose();return}if(ce.add(U),oe.parent?.name==="lod1"||oe.name==="lod1"){Xe.push(oe);return}D.push(oe),me.expandByObject(oe)}),He||me.isEmpty())return;const S=T(ee,D,me),V=se.map(([oe,U,I],Z)=>{const pe=I/(me.max.y-me.min.y),Re=M[Z],we=ii(Re),qe=rr(Re),Oe=ee==="rock_c",_e=ee==="cattails",We=_(oe,U)-I*(Oe?.43:_e?.083:.038),K=new un;if(K.scale.setScalar(pe),K.rotation.y=Re,K.position.set(oe,We-S.center.y*pe,U),K.translateX(-S.center.x*pe),K.translateZ(-S.center.z*pe),K.updateMatrix(),!_e){const ye=S.outline.map(([Fe,Ve,Ke,j])=>[Fe*qe+Ve*we,Ve*qe-Fe*we,Ke*pe,j*pe]),W=Fe=>Math.max(-ye[Fe][2],ye[Fe][3]),Q=ah(W(0),W(4)),fe=We+(me.max.y-S.center.y)*pe;if(H({x:oe,z:U,r:Q,top:fe,planes:ye}),Oe||ee==="broad_a"||ee==="fir_c"){const Fe=Q+.42;Y.push(new Dn(new O(oe-Fe,We-.42,U-Fe),new O(oe+Fe,fe+.42,U+Fe)))}}return K.matrix}),xe=new yt,ae=new Uint8Array(se.length);function ze(oe,U){const I=oe.material;I.alphaTest&&(I.alphaTest=.65,I.alphaToCoverage=!1,I.color.setRGB(.46,.66,.31),I.metalness=0,I.roughness=1);const Z=new Hi(oe.geometry,I,se.length);return Z.name=ee,Z.castShadow=Z.receiveShadow=!0,t.add(Z),()=>{Z.count=0;for(let pe=0;pe<V.length;pe++)ae[pe]===U&&Z.setMatrixAt(Z.count++,xe.multiplyMatrices(V[pe],oe.matrixWorld));Z.visible=Z.count>0,Z.instanceMatrix.needsUpdate=!0,Z.computeBoundingSphere()}}const Se=[...D.map(oe=>ze(oe,0)),...Xe.map(oe=>ze(oe,1))];function $e(oe=!1){let U=oe;if(Xe.length)for(let I=0;I<se.length;I++){const[Z,pe,Re]=se[I],we=Kn.clamp(Re*6,24,46)+(ae[I]?-3:3),qe=(Z-re.x)**2+(pe-re.z)**2>we*we?1:0;qe!==ae[I]&&(ae[I]=qe,U=!0)}if(U)for(const I of Se)I()}$e(!0),Xe.length&&he.push($e),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return Me("broad_a",v),Me("fir_c",R),Me("rock_c",b),Me("bush_a",E),Me("cattails",P),{ground:_,blocks:X,clearSite:$,avoidance:Y,update:de,dispose(){He=!0,s.remove(t),n.shadow.dispose(),t.traverse(ee=>{ee instanceof ut&&ee.geometry.dispose(),ee instanceof Hi&&ee.dispose()});for(const ee of ce){for(const se of Object.values(ee))se instanceof Sn&&se.dispose();ee.dispose()}for(const ee of[g,o,a,c])ee.dispose()}}}function eb(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new Xf(e,256,256,hl);t.wrapS=t.wrapT=ds,t.magFilter=t.minFilter=di,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let h=i-o,m=r-a;h=h*h*(3-2*h),m=m*m*(3-2*m);const x=e[c+u]+h*(e[l+u]-e[c+u]),_=e[c+f]+h*(e[l+f]-e[c+f]);return(x+m*(_-x))/127.5-1}return{tile:t,noise:n}}function tb(s){const n=new tn,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let h=0;h<896;h++){const m=h*Math.PI*2/896,x=a(m),_=-o(m),g=.86+.14*o(m*3)-c(a(5*m-.42+.46*a(m*9)))*.38,d=1+.21*a(7*m-.6)+.14*a(18*m);for(let w=0;w<=82;w++){const y=175+3.55*w,v=x*y,R=_*y,b=v+s(v*.014,R*.014)*11,E=R+s(R*.011,v*.011)*14;let P=0;for(let X=0,$=.016,Y=1;X<5;X++,$*=2.14,Y*=.48)P+=(.39-c(s(b*$+3.6*X,E*$+37)))*Y;const A=36*d*f(-(((y-246)/45)**2)),T=122*g*f(-(((y-368)/61)**2)),z=u(1,w/10),N=(l(A,T)*(1+P*.41)+P*14)*z-8*(1-z)-48*l(0,1-w*.5),k=h*83+w;if(i[k*3]=v,i[k*3+1]=N,i[k*3+2]=R,w===82)continue;const H=(h+1)%896*83+w,q=(h*82+w)*6;r[q]=k,r[q+1]=H,r[q+2]=H+1,r[q+3]=H+1,r[q+4]=k+1,r[q+5]=k}}return n.setAttribute("position",new pn(i,3)),n.setIndex(new pn(r,1)),n.computeVertexNormals(),n}const nb=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,B0=`
  varying vec3 p;
  varying vec3 n;
  uniform sampler2D field;
  uniform float time;
  const vec3 sun = vec3(-.431,.267,-.862);
  float noise2d(vec2 q) {
    return texture2D(field,q/256.).r;
  }
  float fbm(vec2 q) {
    const mat2 rot = mat2(1.61,1.22,-1.22,1.61);
    float value = 0.;
    float weight = .515;
    for (int i=0;i<5;i++) {
      value += noise2d(q)*weight;
      weight *= .5;
      q = rot*q;
    }
    return value;
  }
`,ib=B0+`
  void main() {
    vec3 ray = normalize(p-cameraPosition);
    float altitude = max(.001,ray.y);
    float s = length(ray-sun);
    vec3 c = mix(vec3(.68,.84,.94),vec3(.04,.265,.59),1.-exp(-3.22*altitude));
    c = mix(c,vec3(.018,.13,.37),smoothstep(.27,1.,altitude));
    c += vec3(1.,.73,.42)*(.17*exp(-1.9*s) + .26*exp(-5.5*s));
    vec2 q = ray.xz*3.4/(altitude+.11) + vec2(time*.018+3.7,18.6);
    float density = fbm(q);
    float rim = smoothstep(.44,.68,fbm(q+sun.xz*.22));
    float cover = smoothstep(.48,.59,density)*smoothstep(.0,.19,altitude);
    vec3 cloud = mix(vec3(.40,.54,.64),vec3(1.,.989,.947),rim);
    cloud += .17*exp(-3.*s);
    c = mix(c,cloud,cover);
    c += vec3(1.,.91,.58)*(.61*exp(-11.*s)+.63*exp(-56.*s));
    c = mix(c,vec3(1.,1.,.95),1.-smoothstep(.026,.028,s));
    gl_FragColor = vec4(c,1.);
    #include <colorspace_fragment>
  }
`,sb=B0+`
  void main() {
    float range = length(p-cameraPosition);
    float slope = normalize(n).y;
    float rough = fbm(p.xz*.081 + p.y*.027);
    float grain = noise2d(p.xz*1.34);
    vec3 normal = normalize(n + vec3(rough-.5,grain*.15-.1,noise2d(p.xz*.25)-.5)*.53);
    float facing = dot(normal,sun);
    float full = smoothstep(-.34,.29,facing);
    float ridge = fbm(vec2(p.x+p.z*.37,p.y*5.+p.x*.51)*.17);
    float forest = smoothstep(.33,.71,rough + (grain-.5)*.18);
    vec3 meadow = mix(vec3(.212,.265,.076),vec3(.029,.082,.032),forest);
    vec3 stone = mix(vec3(.13,.122,.106),vec3(.39,.33,.278),ridge);
    float grass = smoothstep(.40,.74,slope + (rough-.5)*.8) *
      (1.-smoothstep(29.,58.,p.y+(rough-.5)*24.));
    vec3 albedo = mix(stone,meadow,grass);
    float line = p.y - (68. + facing*5.) + (rough-.5)*43. + (slope-.6)*31.;
    float snow = smoothstep(-2.,7.,line);
    albedo = mix(albedo,vec3(1.,.983,.96),snow);
    vec3 ambient = vec3(.17,.26,.40) * (.42 + .58*slope);
    vec3 light = ambient + vec3(1.,.89,.68)*full*(.47 + 1.21*max(0.,facing));
    vec3 color = albedo * light * (.86 + .26*grain);
    float haze = mix(.042,.36,smoothstep(182.,437.,range)) + .09*(1.-smoothstep(0.,37.,p.y));
    vec3 mist = mix(vec3(.39,.58,.85),vec3(.96,.85,.71),
                    pow(max(0.,dot(normalize(p-cameraPosition),sun)),11.));
    gl_FragColor = vec4(mix(color,mist,haze),1.);
    #include <colorspace_fragment>
  }
`;function rb(s){const{tile:e,noise:t}=eb(),n={value:0};function i(a){return new Nn({uniforms:{field:{value:e},time:n},vertexShader:nb,fragmentShader:a})}const r=new ut(new Go(900,36,18),i(ib));r.material.side=si,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new ut(tb(t),i(sb));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const Tr=-.75;function ob(s,e,t){const n=new Vn,i=new dr(640,384,{type:e.extensions.has("EXT_color_buffer_float")?Ho:ps}),r=new yt,o={value:0},a={value:new O(0,0,-100)},c={value:0},l=new Nn({uniforms:{glitterTint:{value:new gt(16777215)},lakeTint:{value:new gt(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:bi,forceSinglePass:!0,vertexShader:`
      uniform mat4 projected;
      varying vec4 reflected;
      varying vec3 world;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        world = p.xyz;
        reflected = projected * p;
        gl_Position = projectionMatrix * viewMatrix * p;
      }
    `,fragmentShader:`
      varying vec4 reflected;
      varying vec3 world;
      uniform sampler2D image;
      uniform float clock, wake;
      uniform vec3 splash, glitterTint, lakeTint;
      vec2 hash(vec2 p) {
        vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973));
        q += dot(q, q.yzx + 33.33);
        return fract((q.xx + q.yz) * q.zy) * 2. - 1.;
      }
      vec2 breeze(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f *= f * (3. - 2. * f);
        return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
                   mix(hash(i + vec2(0,1)), hash(i + 1.), f.x), f.y);
      }
      void main() {
        vec2 p = world.xz;
        vec3 eye = normalize(cameraPosition - world);
        vec3 sun = normalize(vec3(-.5, .31, -1.));
        vec2 drift = vec2(.19, .05) * clock;
        mat2 wind = mat2(.94, -.342, .342, .94);
        vec2 swell = breeze((p - drift) * vec2(.95, 2.6));
        vec2 chop = breeze(wind * (p + drift.yx) * vec2(3.4, 7.) + swell * .42);
        vec2 fine = breeze((p - drift * .42) * vec2(8., 21.) + chop * .51);
        float detail = 1. - smoothstep(.055, .46, length(fwidth(p)));
        vec2 slope = swell * .034 + chop * .038 + fine * .047 * detail;
        // Rings travel away from where the eye crossed the surface.
        float age = clock - splash.z;
        vec2 fromCenter = p - splash.xy;
        float radius = length(fromCenter);
        float phase = radius - 2.3 * age;
        float ring = (1. - smoothstep(.0,.88,abs(phase))) * (1. - smoothstep(.0,2.1,age));
        slope += .14 * cos(phase * 21.) * ring * fromCenter / max(radius,.01);
        vec2 delta = p - cameraPosition.xz;
        float r = length(delta);
        slope += wake * delta * (.04 * sin(18.*r - 8.*clock) * (1.-smoothstep(.24,1.8,r)) / max(.01,r));
        vec3 normal = normalize(vec3(slope.x, 1., slope.y));

        if (!gl_FrontFacing) {
          // Snell's window lets skylight through a cone around the zenith.
          // Beyond that cone the underside becomes a moving silver mirror.
          float mu = clamp(dot(-eye, normal), 0., 1.);
          float windowLight = smoothstep(.635,.714,mu);
          vec3 light = refract(-sun,normal,.75);
          float glint = max(0.,dot(light,eye));
          vec3 deep = vec3(.004,.067,.092);
          vec3 silver = mix(deep,vec3(.087,.39,.36),clamp(mu+.26*chop.y,0.,1.));
          vec3 sky = mix(vec3(.10,.53,.59),vec3(.49,.89,.82),mu);
          vec3 glow = vec3(1.,.93,.65) * (pow(glint,22.)*.42 + pow(glint,850.)*1.35);
          vec3 lightField = mix(silver,sky + glow,windowLight);
          float distanceFade = exp(-length(cameraPosition-world)*.055);
          gl_FragColor = vec4(mix(deep,lightField,distanceFade),1.-.26*windowLight);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          return;
        }

        vec2 uv = reflected.xy * (.5 / max(.001, reflected.w)) + .5;
        vec2 offset = (viewMatrix * vec4(slope.x, 0., slope.y, 0.)).xy;
        vec3 reflection = texture2D(image, uv + vec2(offset.x * .09, slope.y * .17)).rgb;
        float fresnel = pow(1. - clamp(dot(eye, normal), 0., 1.), 5.);
        float rim = length((p + vec2(14., 20.)) / vec2(24., 13.));
        float shallow = smoothstep(.68, 1., rim);
        vec3 lake = mix(vec3(.002, .016, .041), vec3(.012, .163, .12), shallow);
        vec3 color = mix(lake*lakeTint, reflection * vec3(.64, .77, .94), .18 + fresnel * .64);

        // A broad golden reflection punctuated by small, independent highlights.
        float facing = max(dot(reflect(-eye, normal), sun), 0.);
        float glitter = smoothstep(.935, 1.18, abs(fine.x) + abs(chop.x) * .29);
        float gleam = pow(facing, 36.) * .11 + pow(facing, 2500.) * .68;
        gleam += glitter * (.16 + 1.85 * pow(facing, 14.));
        color += glitterTint * vec3(1., .82, .48) * gleam;
        color += vec3(.36,.55,.45) * ring * smoothstep(.64,1.,sin(phase*24.+2.*chop.x));
        gl_FragColor = vec4(color, min(1., mix(.99, .81, shallow) + gleam));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),u=new ut(new Os(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,Tr,-20),s.add(u);const f=ab(s,o,a),h=new O;let m=!1,x=-1;const _=new yt,g=new O,d=new O,w=new yt,y=new Dn().setFromObject(u),v=new yt,R=new sr,b=new Wt,E=new Wt,P=new O,A=new O(0,1,0),T=new dl;let z=-1/0;function N(k){o.value=k,t.updateWorldMatrix(!0,!1);const H=h.x,q=h.z;h.setFromMatrixPosition(t.matrixWorld);const X=Math.max(.001,k-x),$=Math.hypot(h.x-H,h.z-q)/X,Y=Tr-h.y,re=u.visible&&Math.abs(h.x+14)<28&&Math.abs(h.z+20)<17,he=re&&Y>0;re&&m!==he&&x>=0&&$<30&&a.value.set(h.x,h.z,k);const de=re&&Y>-.56&&Y<.7&&$<30;if(c.value=Kn.damp(c.value,de?Math.min($*.42,1):0,4,X),x=k,m=he,f.update(he?Y:0),!u.visible||he){z=-1/0;return}const ke=t.matrixWorld,He=t.projectionMatrix;if(k>=z&&!e.shadowMap.needsUpdate&&v.equals(He)){const M=k-z;if(M<.2&&_.equals(ke)||M<1/30-.001&&h.distanceToSquared(g)<1&&P.setFromMatrixColumn(ke,2).dot(d)>.993)return}if(T.setFromProjectionMatrix(w.multiplyMatrices(He,t.matrixWorldInverse)),!T.intersectsBox(y))return;n.position.copy(h),n.position.y=2*Tr-n.position.y,n.up.setFromMatrixColumn(ke,1).reflect(A).negate(),P.setFromMatrixColumn(ke,2).negate().reflect(A),n.lookAt(P.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(He),R.set(A,-Tr).applyMatrix4(n.matrixWorldInverse),b.set(R.normal.x,R.normal.y,R.normal.z,R.constant),E.set(Math.sign(b.x),Math.sign(b.y),1,1).applyMatrix4(t.projectionMatrixInverse);const ce=b.dot(E);if(ce<=1e-4)return;b.multiplyScalar(2/ce);const Me=n.projectionMatrix.elements;Me[2]=b.x,Me[6]=b.y,Me[10]=b.z+1,Me[14]=b.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const ee=e.getRenderTarget(),se=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),_.copy(ke),v.copy(He),g.copy(h),d.setFromMatrixColumn(ke,2),r.multiplyMatrices(He,n.matrixWorldInverse),z=k}finally{e.setRenderTarget(ee),e.shadowMap.autoUpdate=se,u.visible=!0}}return{level:Tr,update:N,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function ab(s,e,t){const n=new tt;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:Tr}},transparent:!0,depthWrite:!1,blending:Na},o=new hr(1669245,.2,20);o.name="Water";const a=new gt(1669245),c=new gt(405582);let l=null;const u=new Nn({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
      varying vec3 p;
      void main() {
        p = position;
        gl_Position = projectionMatrix * viewMatrix * vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 p;
      uniform float clock, surfaceY;
      void main() {
        float depth = surfaceY-p.y;
        float d = length(cameraPosition-p);
        vec2 q = p.xz - depth*vec2(.44,.87);
        float t = clock*.57;
        q = q*3.1 + vec2(sin(2.4*q.y+t),cos(1.8*q.x+t))*1.1;
        q += .53*sin(1.72*q.yx + vec2(t,-t));
        float field = sin(q.x+sin(t)) + cos(q.y+1.5*sin(.8*t)) + .51*sin(q.x-q.y+t);
        float line = 1. - smoothstep(.0,.29+fwidth(field),abs(field));
        if (depth<0. || d>18.) discard;
        float fade = (1.-smoothstep(6.,18.,d)) * exp(-depth*.18);
        gl_FragColor = vec4(.46,.95,.87,line*line*fade*.48);
      }
    `});let f;const h=new Nn({...r,vertexShader:`
      varying vec3 p;
      varying vec3 n;
      varying float phase;
      uniform float clock, surfaceY;
      void main() {
        p = (instanceMatrix*vec4(position,1.)).xyz;
        phase = instanceMatrix[3].x;
        float h = surfaceY - p.y;
        p.xz += vec2(.44,.87)*h + .2*sin(clock*.35+phase);
        n = vec3(normal.x,.44*normal.x+.87*normal.z,normal.z);
        gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
      }
    `,fragmentShader:`
      uniform float surfaceY, clock;
      varying vec3 p;
      varying vec3 n;
      varying float phase;
      void main() {
        float depth = surfaceY - p.y;
        vec3 v = cameraPosition-p;
        float d = length(v);
        float edge = max(0.,dot(normalize(n),normalize(v)));
        float mask = smoothstep(.0,.3,depth)*(1.-smoothstep(1.,9.,depth))
          * smoothstep(.0,1.,d)*(1.-smoothstep(7.,18.,d));
        gl_FragColor = vec4(.51,.93,.81,edge*edge*mask*(.093+.044*sin(clock*.59+phase)));
      }
    `}),m=new Hi(new Bi(.48,1.05,10,12,1,!0),h,48);let x=145;const _=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,g=new yt;for(let b=0;b<m.count;b++){const E=_()*Math.PI*2,P=Math.sqrt(_()),A=.25+_()*1.25;m.setMatrixAt(b,g.makeScale(A,1,A).setPosition(-15+22*P*Math.cos(E),Tr-5,-23+12*P*Math.sin(E)))}m.frustumCulled=!1,n.add(m);const d=new tn,w=new Float32Array(720*3);for(let b=0;b<w.length;b++)w[b]=_();d.setAttribute("position",new pn(w,3));const y=new Nn({...r,vertexShader:`
      uniform float clock, surfaceY;
      uniform vec3 splash;
      varying float alpha;
      varying float bubble;
      void main() {
        float age = clock-splash.z;
        bubble = step(.9,position.z);
        vec3 p;
        float size;
        if (bubble>.5) {
          // A short trail of bubbles rises from the diver's entry point.
          float angle = position.z*628.;
          p = vec3(splash.x,surfaceY-1.9*position.y+age*(.72+.6*position.x),splash.y);
          p.xz += vec2(cos(angle),sin(angle))*(.24+position.x*.58+age*.18);
          size = 13.+16.*position.x;
          alpha = .63*(1.-smoothstep(.75,1.9,age));
        } else {
          // A repeating world-space volume stays dense as the camera swims.
          p = position*14. + vec3(.16*sin(clock*.5+position.y*50.),clock*.08,clock*.047);
          p = cameraPosition + mod(p-cameraPosition+7.,14.)-7.;
          size = 5.+7.*position.x;
          alpha = .44+.25*sin(position.x*123.+clock);
        }
        vec4 eye = viewMatrix*vec4(p,1.);
        float d = length(eye.xyz);
        alpha *= smoothstep(.12,.8,d)*(1.-smoothstep(4.,7.,d))*smoothstep(.0,.18,surfaceY-p.y);
        gl_Position = projectionMatrix*eye;
        gl_PointSize = clamp(size/max(.2,-eye.z),1.,18.);
      }
    `,fragmentShader:`
      varying float alpha;
      varying float bubble;
      void main() {
        float r = length(gl_PointCoord-.5);
        float soft = 1.-smoothstep(.0,.48,r);
        float ring = 1.-smoothstep(.0,.12,abs(r-.34));
        gl_FragColor = vec4(.64,.97,.9,alpha*mix(soft,ring,bubble));
      }
    `}),v=new $f(d,y);v.frustumCulled=!1,n.add(v);function R(b){if(b<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,b/7.2)),o.far=Math.max(10,20-b*1.65),n.visible=!0;const E=s.getObjectByName("Meadow");E instanceof ut?(f||(f=new ut(E.geometry,u),n.add(f)),f.geometry=E.geometry,f.visible=E.visible):f&&(f.visible=!1)}return{update:R,dispose(){R(0),n.removeFromParent(),m.dispose(),m.geometry.dispose(),d.dispose();for(const b of[u,h,y])b.dispose()}}}const Bo=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},Cp={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},cb=Kn.clamp,Pp=s=>s.toFixed(2)+"s";function lb(s,e,t,n,i,r){const o=new tt;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new qa(.24),c=new Ya(.95,1,48).rotateX(-Math.PI/2),l=new Tn({color:16772523,toneMapped:!1}),u=new Tn({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:bi}),f=document.createElement("canvas");f.width=f.height=64;const h=f.getContext("2d"),m=h.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"rgba(255,245,187,.95)"),m.addColorStop(.27,"rgba(255,188,88,.63)"),m.addColorStop(1,"rgba(255,145,40,0)"),h.fillStyle=m,h.fillRect(0,0,64,64);const x=new wf(f);x.colorSpace=En;const _=new p0({map:x,depthWrite:!1,blending:Na,toneMapped:!1}),g=[1,.52].map(xe=>{const ae=new tt,ze=new ut(a,l);ze.scale.set(xe,xe*1.48,xe);const Se=new s1(_),$e=new ut(c,u);return $e.position.y=.07,$e.visible=xe===1,ae.add(ze,Se,$e),ae.visible=!1,o.add(ae),{beacon:ae,jewel:ze,glow:Se,ring:$e,size:xe}}),d=new ut(a,l);d.scale.set(.7,1.15,.7),d.visible=!1,o.add(d);const w=new Hi(a,l,14),y=new un;w.frustumCulled=!1,w.visible=!1,o.add(w);let v=1;function R(xe){if(w.visible){if(v+=xe,v>=.64){w.visible=!1;return}for(let ae=0;ae<w.count;ae++){const ze=ae*2.4,Se=(.36+2.2*v)*(.86+.26*Math.sin(ae));y.position.set(Math.cos(ze)*Se,.85+v*(3.4+Math.sin(ae*5))-7*v*v,Math.sin(ze)*Se),y.rotation.set(v*5,ze,v*3),y.scale.setScalar((.64-v)*.46),y.updateMatrix(),w.setMatrixAt(ae,y.matrix)}w.instanceMatrix.needsUpdate=!0}}const b=document.createElement("div");b.hidden=!0,b.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(b);function E(xe,ae="#ffe3a4"){b.hidden!==!xe&&(b.hidden=!xe),b.textContent!==xe&&(b.textContent=xe),b.dataset.accent!==ae&&(b.dataset.accent=ae,b.style.color=ae)}let P="ready",A="sprint",T=!0,z=34,N=z,k=0,H=0,q=0,X=0,$=0,Y=!1,re=0,he=!1,de=0;const ke=()=>"summer.rowing.v1."+A;function He(){try{const xe=Number(Bo.getItem(ke()));re=xe>0&&xe<=120?xe:0}catch{re=0}}He();function ce(){P==="rowing"&&i?.finishChallenge(),P="ready",N=z,H=k=X=q=$=de=0,Y=he=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),g.forEach(xe=>{xe.beacon.visible=!1}),w.visible=d.visible=!1,b.hidden=!0}function Me(xe){const ae=xe&&typeof xe=="object"?xe:void 0,ze=ae?.route==="slalom"||ae?.route==="circuit"?ae.route:"sprint",Se=ae?.seconds,$e=typeof Se=="number"&&Number.isFinite(Se)?cb(Se,3,120):34;(A!==ze||T!==(xe!==!1))&&(A=ze,T=xe!==!1,ce(),He()),$e!==z&&(N=Math.max(0,N+$e-z),z=$e)}function ee(){P="rowing",e.setAttribute("data-rowing",""),H=k=q=0,N=z,n.setSparkBoost(0),i?.startChallenge()}function se(xe){const ae=r?.location();return T&&!!ae&&n.available()&&!n.isAboard()&&!n.canBoard(xe)&&xe.y>=t-.3&&xe.distanceToSquared(ae)<=3.5**2}function M(xe){return P==="rowing"||!se(xe)?!1:(ee(),$=3,!0)}function Be(xe){if(P=xe,e.removeAttribute("data-rowing"),X=6,i?.finishChallenge(),Y=xe==="success"&&k>0&&(!re||k<re),Y){re=k;try{Bo.setItem(ke(),String(re))}catch{}}xe==="timeout"&&n.setSparkBoost(0)}const D=new AbortController,{signal:Xe}=D;function me(){if(!(!T||!n.available()||!n.isAboard())){if(!n.relaunch()){de=2;return}ce()}}window.addEventListener("summer:restart",ce,{signal:Xe}),window.addEventListener("keydown",xe=>{xe.code!=="KeyR"||xe.repeat||xe.isComposing||xe.ctrlKey||xe.altKey||xe.metaKey||xe.defaultPrevented||xe.target instanceof HTMLElement&&xe.target.matches("input,textarea,[contenteditable=true]")||me()},{signal:Xe}),window.addEventListener("summer:walk",xe=>{const ae=xe.detail;ae?.code==="KeyR"&&ae.down&&ae.captured!==!1&&me()},{signal:Xe});function S(xe,ae,ze,Se,$e){if(Me($e),!T)return;const oe=n.isAboard(),U=n.available()&&!document.hidden;oe&&!he&&($=4),e.hasAttribute("data-rowing")!==(P==="rowing")&&e.toggleAttribute("data-rowing",P==="rowing"),he=oe,P==="rowing"&&i?.syncChallenge?.(1-N/z);const I=!!$e&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),Z=U?ae:0,pe=U&&se(Se),Re=r?.location(),we=!oe&&(P==="rowing"||I),qe=we||!Re;d.visible=!oe&&!n.canBoard(Se)&&(we||U&&(!!Re||Se.z<-3)),d.visible&&(qe?d.position.fromArray(n.state().position):d.position.copy(Re),d.position.y+=(qe?1.36:2.15)+.12*Math.sin(xe*3),d.rotation.y=xe*2);const Oe=Cp[A],_e=Oe[H];if($=Math.max(0,$-Z),de=Math.max(0,de-Z),q=Math.max(0,q-Z),P==="rowing"&&(N=Math.max(0,N-Z),H>0&&(k+=Z),N||Be("timeout")),U&&oe&&_e&&(P==="ready"||P==="rowing")&&Math.hypot(Se.x-_e[0],Se.z-_e[1])<1.55){P==="ready"&&ee(),H++,q=.75,n.setSparkBoost(Math.min(H,4)*.75);const We=H===Oe.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:H,final:We}})),w.position.set(_e[0],t,_e[1]),w.visible=!0,v=0,We&&Be("success")}if(R(ae),g.forEach(({beacon:We,jewel:K,glow:ye,ring:W,size:Q},fe)=>{const Fe=Oe[H+fe];if(We.visible=!!Fe&&(P==="ready"&&(oe||I)||P==="rowing"),!We.visible)return;We.position.set(Fe[0],t,Fe[1]);const Ve=Math.sin(xe*4+fe*1.5);K.position.y=ye.position.y=1.12+.16*Ve,K.rotation.set(.23*Math.sin(xe),xe*2,0),ye.scale.setScalar((2.3+.25*Ve)*Q),W.scale.setScalar(1.39+.13*Ve)}),!U){b.hidden=!0;return}if(de)return E("Clear the launch spot to retry","#ffc1a5");if(P==="success"||P==="timeout")if(X-=ae,X<=0)ce();else{const We=oe?"   ·   R to retry":pe?"   ·   E to retry":"";return P==="timeout"?E("Time’s up"+We,"#ffc1a5"):E((Y?"Personal best   ":"Finished   ")+Pp(k)+We,"#baffcf")}if(P==="rowing"){let We="";if(!oe)We=n.canBoard(Se)?"":"Reach the boat";else{const[K,ye]=Oe[H],W=n.state().heading,Q=Math.atan2(Se.x-K,Se.z-ye)-W,fe=Math.atan2(Math.sin(Q),Math.cos(Q));We=Math.abs(fe)>.51?fe>0?"← Left":"Right →":q?"Boost":""}return E([H+" / "+Oe.length,Math.ceil(N)+"s",We].filter(Boolean).join("   ·   "),N<=6?"#ffc1a5":"#ffe3a4")}if(pe)return E("E   ·   Start the rowing challenge");if(oe&&$)return E("Row through the gold spark"+(re?"   ·   Best "+Pp(re):""));E("")}function V(){return{phase:P,route:A,seconds:z,remaining:N,elapsed:k,collected:H,feedback:q,resultTime:X,showIntro:$,wasAboard:he,record:Y}}return{collision:!1,talk:M,update:S,reset:ce,snapshot:V,state:()=>({phase:P,route:A,enabled:T,collected:H,total:Cp[A].length,remaining:N,elapsed:k,best:re}),restore(xe){P=xe.phase,A=xe.route??"sprint",z=xe.seconds??34,N=xe.remaining??z,k=xe.elapsed??0,H=xe.collected,q=xe.feedback,X=xe.resultTime,$=xe.showIntro,he=xe.wasAboard??n.isAboard(),Y=xe.record??!1,He(),w.visible=d.visible=!1,g.forEach(ae=>{ae.beacon.visible=!1}),e.toggleAttribute("data-rowing",P==="rowing"),P==="rowing"?(i?.syncChallenge?.(1-N/z),n.setSparkBoost(Math.min(H,4)*.75)):i?.finishChallenge()},dispose(){D.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),b.remove(),w.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),_.dispose(),x.dispose()}}}const ch={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},Cu=["base","walls","wood","roof"],ub=new eh;function fb(s){const[e,t,n]=ch[s],i=new Wt(1,1,1,0),r=new gt(t);let o=2;function a(u){const f=ub.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=En),f.wrapS=f.wrapT=ds,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const Lp=new Map;function Ga(s){const e=Lp.get(s)??fb(s);return Lp.set(s,e),e}function hb(s,e=16777215){const t=Ga(s),n=new Fn({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new Qe(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Lt.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const sl={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function db(){sl.cottage.forEach(Ga);const s=setTimeout(()=>Object.keys(ch).forEach(Ga),1200);return()=>clearTimeout(s)}const Pu=new WeakMap;function pb(s,e="cottage",t,n){const r=(Object.hasOwn(sl,e)?sl[e]:sl.cottage).map((c,l)=>{const u=t?.[Cu[l]];return Ga(u&&Object.hasOwn(ch,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=Pu.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new gt)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[Cu[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new Wt(c.roughness,c.metal,c.relief,u))}),!Pu.has(s)&&(Pu.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";Cu.forEach((h,m)=>{l+=`uniform sampler2D base${m}, relief${m};
        uniform vec4 average${m}, tile${m};
`,u+=`if (abs(vFinish - ${m+1}.) < .5) {
        vec4 info = average${m}, tile = tile${m};
        vec3 texel = texture2D(base${m}, vMeters).rgb;
        vec3 shape = texture2D(relief${m}, vMeters).rgb;
        vec3 detail = clamp(texel / info.rgb, vec3(.09), vec3(2.9));
        vec3 painted = diffuseColor.rgb * detail;
        vec3 color = mix(painted, texel, tile.w);
        float relief = (shape.b-.5)*tile.z;
        diffuseColor.rgb = mix(diffuseColor.rgb, color*(.98+.3*relief), info.w);
        grain = (shape.rg * 2.-1.) * tile.z * info.w;
        finishRoughness = clamp(tile.x-.16*relief,.26,1.);
        finishMetal = tile.y;
      }
`});const f=`varying vec2 vMeters; varying float vFinish;
`;c.vertexShader=`
      attribute vec3 finishUv;
      attribute vec2 finishStyle;
      uniform vec3 finishPaint[9];
      uniform float finishMeters[4];
    `+f+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vColor.rgb *= finishPaint[int(finishStyle.y)];
      vFinish = finishStyle.x;
      vMeters = finishUv.xy;
      if (vFinish >= 1. && vFinish <= 4.) {
        float repeatSize = finishMeters[int(vFinish)-1];
        vMeters /= repeatSize;
        // Wrap each drum with an integer number of tiles, including after a restyle.
        if (finishUv.z > 0.) vMeters.x = finishUv.x * max(1.,floor(finishUv.z/repeatSize+.5));
      }
    `),c.fragmentShader=l+f+c.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 grain = vec2(0.);
        float finishRoughness = roughness, finishMetal = metalness;
        ${u}
        // The woven rug uses local metres. Fade yarn finer than a pixel.
        if (vFinish > 4.5) {
          vec2 p = vMeters + vec2(0.,.08);
          float edge = max(abs(p.x)/1.08,abs(p.y)/.89);
          vec2 loom = abs(fract(p*vec2(4.,5.))-.5);
          float thread = 1.-smoothstep(.037,.07,abs(loom.x+loom.y-.48));
          float visibleThread = 1.-smoothstep(.004,.018,max(fwidth(p.x),fwidth(p.y)));
          float yarn = sin(p.y*830.)*sin(p.x*490.)*(1.-smoothstep(.001,.006,fwidth(p.y)));
          diffuseColor.rgb *= 1.+.09*yarn+.29*thread*visibleThread;
          if (edge > .74 && edge < .86) diffuseColor.rgb *= vec3(.36,.68,.8);
          finishRoughness = .97;
        }
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = finishRoughness;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor = finishMetal;`).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
        vec3 right = cross(dy,normal), up = cross(normal,dx);
        vec2 ux = dFdx(vMeters), uy = dFdy(vMeters);
        vec3 t = right*ux.x + up*uy.x, b = right*ux.y + up*uy.y;
        float strength = inversesqrt(max(1.e-14, max(dot(t,t),dot(b,b))));
        normal = normalize(normal + strength*(t*grain.x+b*grain.y));
      `)})}const Ma=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function mb(s,e,t,n,i){const r=new tt;r.name="Rowboat";const o=new O(1.9,e,-12.6),a=1.25;for(let K=0;K<10&&!Se(o.x,o.z,a,!0);K++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=Ga("planks"),u=new Fn({map:c,color:2262916,roughness:.7}),f=new Fn({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),h=new Fn({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),m=new Fn({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),x=new Fn({color:"#e1cc9b",map:c,roughness:.75}),_=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],g=[];for(const[K,ye,W,Q]of _)for(const[fe,Fe]of Ma)g.push(fe*K,W+Q*(Math.abs(Fe)/1.86)**2,Fe*ye);const d=new tn,w=[],y=[],v=Ma.length,R=[0];for(let K=0;K<v;K++){const[ye,W]=Ma[K],[Q,fe]=Ma[(K+1)%v];R.push(R[K]+Math.hypot(Q-ye,fe-W))}const b=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[K,ye]of[0,0,4,0,1,1,1,2].entries()){const W=w.length;for(let Q=0;Q<v;Q++){const fe=K*v+Q,Fe=K*v+(Q+1)%v;w.push(fe,fe+v,Fe+v,fe,Fe+v,Fe);const Ve=4*R[Q]/R[v],Ke=4*R[Q+1]/R[v],j=b[K],Ne=b[K+1];y.push(Ve,j,Ve,Ne,Ke,Ne,Ve,j,Ke,Ne,Ke,j)}d.addGroup(W,w.length-W,ye)}for(const[K,ye,W]of[[0,-.3,0],[_.length-1,.105,3]]){const Q=g.length/3;g.push(0,ye,0);const fe=w.length;for(let Fe=0;Fe<v;Fe++){const Ve=K*v+Fe,Ke=K*v+(Fe+1)%v;K===0?w.push(Q,Ve,Ke):w.push(Q,Ke,Ve)}for(const Fe of w.slice(fe))y.push(g[3*Fe+2]/1.9,g[3*Fe]/.42);d.addGroup(fe,w.length-fe,W)}d.setAttribute("position",new Xt(g,3)),d.setIndex(w),d.computeVertexNormals();const E=d.toNonIndexed();E.setAttribute("uv",new Xt(y,2));const P=[u,f,h,m,x],A=new ut(E,P);A.name="Painted hull",r.add(A);const T=[];function z(K,ye,W,Q,fe,Fe,Ve,Ke=r){const j=new Bs(fe,Fe,Ve),{position:Ne,normal:ue,uv:Ie}=j.attributes,Je=fe>Ve;for(let ct=0;ct<Ne.count;ct++){const At=Je?Ne.getX(ct):Ne.getZ(ct),qt=Je?Ne.getZ(ct):Ne.getX(ct),Ct=Ne.getY(ct),St=Math.abs(Je?ue.getX(ct):ue.getZ(ct))>.5,Dt=Math.abs(ue.getY(ct))<.5;Ie.setXY(ct,(St?qt:At)/1.8+ye*1.7+Q*.48,(Dt?Ct+qt:qt)/.37+ye*2.1+Q*.65)}T.push(j);const Ye=new ut(j,K);Ye.position.set(ye,W,Q),Ke.add(Ye)}for(const[K,ye,W]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])z(h,0,.245,K,ye,.045,W*.65),z(m,0,.3,K,ye,.074,W);for(const[K,ye]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])z(f,K,.12,-.015,.148,.033,ye);const N=new xl;N.moveTo(.68,-.027),N.lineTo(.91,-.081),N.quadraticCurveTo(1.35,-.13,1.43,-.089),N.quadraticCurveTo(1.48,0,1.43,.089),N.quadraticCurveTo(1.35,.13,.91,.081),N.lineTo(.68,.027),N.closePath();const k=new Xa(N,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),H=new Bi(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const K of[k,H]){const{position:ye,uv:W}=K.attributes;for(let Q=0;Q<ye.count;Q++)W.setXY(Q,ye.getX(Q)/1.8+.22,K===H?W.getX(Q)*.32:ye.getZ(Q)/.37+.25)}const q=[-1,1].map(K=>{const ye=new tt;ye.name="Oar",ye.rotation.order="YXZ";const W=new ut(H,h);return W.position.x=.12,ye.add(W,new ut(k,f)),r.add(ye),z(h,K*.755,.451,.09,.087,.052,.17),{pivot:ye,side:K}}),X=new AbortController,{signal:$}=X,Y=document.createElement("div");Y.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",Y.hidden=!0,t.append(Y),s.add(r);let re="";function he(K){if(K!==re&&(re=K,Y.hidden=!K,!!K)){Y.style.bottom=de?"10px":"54px",Y.replaceChildren();for(const ye of K.split("|")){const[W,Q]=ye.split(":"),fe=document.createElement("kbd");fe.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",Y.childNodes.length&&(fe.style.marginLeft="12px"),fe.textContent=W,Y.append(fe,Q)}}}let de=!1,ke=0,He=0,ce=0,Me=0,ee=0,se=!1,M=!1,Be=!1,D=!1,Xe=0,me=0;const S=()=>se&&!M&&!Be&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",K=>{const ye=K.detail;M=!!ye?.underwater,Be=!!ye?.flying},{signal:$});function V(K){return!de&&!Be&&!M&&Math.hypot(K.x-r.position.x,K.z-r.position.z)<=2.85&&Math.abs(K.y-e)<1.65}function xe(K,ye){const W=K-r.position.x,Q=ye-r.position.z;if(W*W+Q*Q>5)return!1;const fe=Math.cos(r.rotation.y),Fe=Math.sin(r.rotation.y),Ve=W*fe-Q*Fe,Ke=W*Fe+Q*fe,j=Ke-Kn.clamp(Ke,-1.02,.72);return Ve*Ve+j*j<1.07*1.07}const ae=new O;function ze(K){if(!de)return!1;let ye=!1,W=!1;e:for(let Q=1.32;Q<2.85;Q+=.24)for(let fe=0;fe<18;fe++){const Fe=r.rotation.y+fe*Math.PI/9,Ve=r.position.x+Math.cos(Fe)*Q,Ke=r.position.z-Math.sin(Fe)*Q,j=n(Ve,Ke);if(!(xe(Ve,Ke)||j>e+1.1||i(Ve,Ke,Math.max(j,e-1.3),1.62))){if(j>=e){K.set(Ve,j,Ke),W=!0;break e}ye||(ae.set(Ve,Math.max(j,e-1.3),Ke),ye=!0)}}return!W&&!ye?!1:(W||K.copy(ae),de=!1,t.removeAttribute("data-riding"),ke=He=Me=ee=0,!0)}function Se(K,ye,W,Q=!1){const fe=Math.sin(W),Fe=Math.cos(W);for(const[Ve,Ke]of Ma){const j=K+.8*(Ve*Fe+Ke*fe),Ne=ye+.8*(Ke*Fe-Ve*fe);if(n(j,Ne)>=e-.23||!Q&&i(j,Ne,e-.3,1.6))return!1}return!0}function $e(K){const{position:ye,interact:W,throttle:Q,steer:fe,dt:Fe}=K;if(se=K.active,D=V(ye),W&&S()){if(D)de=!0,t.setAttribute("data-riding","");else if(de){if(ze(ye))return;Xe=2}}if(de){if(S()){ee=fe,Me=Kn.damp(Me,Math.max(Math.abs(Q),Math.abs(fe)*.7),6,Fe);const Ve=(5.4+.55*He)*Me,Ke=ce;ce+=Fe*(Q<0?-1:1)*Ve;const j=fe?Math.PI:2*Math.PI;Me>.28&&Math.floor(Ke/j)!==Math.floor(ce/j)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:Me})),ke=Kn.damp(ke,Q*(Q<0?2.05:3.8+He),2.2,Fe);const Ne=r.rotation.y-fe*(1.1+Math.abs(ke)*.14)*Fe,ue=r.position.x-Math.sin(Ne)*ke*Fe,Ie=r.position.z-Math.cos(Ne)*ke*Fe;(Math.abs(ke)>.002||fe)&&(Se(ue,Ie,Ne)?(r.position.x=ue,r.position.z=Ie,r.rotation.y=Ne,me=0):(Q>0&&(me=1.25),ke=0,fe&&Se(r.position.x,r.position.z,Ne)&&(r.rotation.y=Ne)))}else ke=ee=Me=0;return Xe=Math.max(0,Xe-Fe),me=Math.max(0,me-Fe),ye.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const oe=new Ya(.84,1,18).rotateX(-Math.PI/2),U=new Tn({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),I=new Hi(oe,U,40);I.frustumCulled=!1,I.count=0,s.add(I);const Z=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),pe=new un;let Re=0,we=0,qe=0;function Oe(K){const ye=Kn.clamp(K-qe,0,.1);if(qe=K,de&&Me>.15&&K-we>.064){we=K;const Q=Math.sin(r.rotation.y),fe=Math.cos(r.rotation.y);for(const{pivot:Fe,side:Ve}of q){const Ke=Fe.rotation.z<-.29,j=Ve*(Ke?1.94:.61),Ne=Ke?-.32*Math.sin(ce):1.3,ue=Z[Re++%Z.length];ue.x=r.position.x+j*fe+Ne*Q,ue.z=r.position.z-j*Q+Ne*fe,ue.dx=fe*Ve*.38+Q*ke*.12,ue.dz=-Q*Ve*.38+fe*ke*.12,ue.age=0}}let W=0;for(const Q of Z){if(Q.age>=1.2)continue;Q.age+=ye;const fe=Math.min(1,Q.age/1.2);pe.position.set(Q.x+Q.dx*fe,e+.045,Q.z+Q.dz*fe),pe.scale.setScalar((.055+fe*.72)*(1-fe)),pe.updateMatrix(),I.setMatrixAt(W++,pe.matrix)}I.count=W,I.visible=W>0,W&&(I.instanceMatrix.needsUpdate=!0)}function _e(){de=D=!1,r.position.copy(o),r.rotation.y=a,ke=He=Me=ce=ee=Xe=me=0;for(const K of Z)K.age=2;I.count=0,I.visible=!1,t.removeAttribute("data-riding"),he("")}function We(){if(!de||!S())return!1;const K=Math.sin(a),ye=Math.cos(a);for(let W=0;W<=8;W++){const Q=o.x-W*.45*K,fe=o.z-W*.45*ye;if(Se(Q,fe,a))return _e(),r.position.set(Q,e,fe),de=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",_e,{signal:$}),{control:$e,canBoard:V,disembark:ze,reset:_e,available:S,relaunch:We,blocks:(K,ye,W=e,Q=1.62)=>!de&&W+Q>e-.49&&W<e+.58&&xe(K,ye),isAboard:()=>de,setSparkBoost(K){He=K},snapshot:()=>({aboard:de,position:r.position.clone(),heading:r.rotation.y,speed:ke,stroke:ce,effort:Me,steer:ee,sparkBoost:He,underwater:M,flying:Be}),restore(K){for(const ye of Z)ye.age=2;I.count=0,I.visible=!1,Xe=me=0,r.position.copy(K.position),r.rotation.y=K.heading,t.toggleAttribute("data-riding",K.aboard),{aboard:de,speed:ke,stroke:ce,effort:Me,steer:ee,sparkBoost:He=0,underwater:M=!1,flying:Be=!1}=K},state:()=>({aboard:de,position:r.position.toArray(),heading:r.rotation.y}),update(K,ye=!1){t.hasAttribute("data-riding")!==de&&t.toggleAttribute("data-riding",de),S()?he(de?Xe?"S:Back into open water":me?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(ye||t.clientWidth<410?"":"|Tab:Chat"):D?"E:Board rowboat":""):he(""),r.position.y=e+.025*Math.sin(K*1.35),r.rotation.x=.017*Math.sin(K*1.1+.4),r.rotation.z=.024*Math.sin(K*1.48)-(de?ee*Me*.022:0);for(const{pivot:W,side:Q}of q)if(de){const fe=ce+(Q*ee>0?Math.PI:0);W.position.set(Q*.766,.47,.09),W.rotation.y=(Q<0?Math.PI:0)+Q*Math.sin(fe)*Me*.58,W.rotation.z=-.14-Math.cos(fe)*Me*.3}else W.position.set(Q*.415,.378,.61),W.rotation.y=Math.PI/2,W.rotation.z=0;Oe(K)},dispose(){X.abort(),t.removeAttribute("data-riding"),s.remove(r,I),oe.dispose(),U.dispose(),I.dispose(),d.dispose(),Y.remove(),E.dispose();for(const K of T)K.dispose();k.dispose(),H.dispose();for(const K of P)K.dispose()}}}const gb=`
  attribute vec4 root;
  attribute vec4 tilt;
  uniform float time;
  varying vec3 tint;
  varying vec2 petal;
  void main() {
    float h = position.y;
    float sway = sin(dot(root.xz,vec2(.93,.56)) - time*1.83)
        + .43*sin(dot(root.xz,vec2(-1.4,2.8)) - time*2.33);
    vec3 world = root.xyz;
    world.xz += root.w * h * (tilt.xy + vec2(.12,.035) * sway);
    world.y += root.w * h;
    vec3 right = vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
    if (position.z == 0.) {
      petal = vec2(0.);
      world += right * position.x * .005;
      tint = mix(vec3(.031,.069,.016),vec3(.12,.26,.025),h);
    } else {
      petal = position.xz;
      vec3 front = vec3(-right.z,0.,right.x);
      world += tilt.z * (right*petal.x + front*petal.y*.84);
      world.y -= tilt.z * .42 * petal.y;
      tint = tilt.w < .42 ? vec3(1.,.92,.76) : tilt.w < .83 ? vec3(1.,.65,.068) : vec3(1.,.225,.065);
    }
    gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
  }
`,xb=`
  varying vec3 tint;
  varying vec2 petal;
  void main() {
    vec3 paint = tint;
    float d = length(petal);
    if (d > 0.) {
      float edge = .78 + .19*cos(atan(petal.y,petal.x)*7.);
      if (d > edge) discard;
      paint = mix(vec3(.95,.32,.012),paint,smoothstep(.19,.31,d));
    }
    gl_FragColor = vec4(paint,1.);
    #include <colorspace_fragment>
  }
`;function vb(s,e){const t={value:0},n=new Nn({vertexShader:gb,fragmentShader:xb,side:bi,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,h=r()*2*Math.PI,m=Math.cos(h)*f,x=Math.sin(h)*f,_=r(),g=2+Math.floor(r()*6);for(let d=0;d<g;d++){const w=m+r()-.5,y=x+r()-.5,v=e(w,y);v<-.15||Math.hypot(e(w+.2,y)-v,e(w,y+.2)-v)>.095||o.push(w,v-.06,y,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?_:r())}}const a=new cx;a.setAttribute("position",new Xt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new _x(new Float32Array(o),8);a.setAttribute("root",new Lr(c,4,0)),a.setAttribute("tilt",new Lr(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new Ji(new O,35);const l=new ut(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const jc=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],yb=`
  {
    vec3 d = normalize(p - cameraPosition);
    float h = max(.0,d.y);
    float disk = length(d - vec3(-.431,.267,-.862));
    float air = smoothstep(.0,.78,h);
    float west = exp(-1.6*disk);
    float light = dot(gl_FragColor.rgb,vec3(.21,.72,.07));
    vec3 apricot = mix(vec3(.99,.40,.20),vec3(.17,.045,.20),air);
    apricot = mix(apricot,vec3(.038,.046,.22),smoothstep(.25,1.,h));
    apricot += west * vec3(1.,.58,.16) * (1.-air);
    apricot = mix(apricot,mix(vec3(.26,.057,.14),vec3(1.,.59,.32),rim),cover*.83);
    apricot += vec3(1.,.61,.18)*exp(-9.*disk);
    apricot = mix(apricot,vec3(1.,.95,.70),1.-smoothstep(.035,.038,disk));
    vec3 pearl = mix(vec3(.60,.74,.74),vec3(.23,.36,.49),air);
    pearl += vec3(.18,.17,.15)*(light-.60)*smoothstep(.03,.4,h);
    pearl += vec3(.24,.20,.13)*exp(-5.*disk);
    vec3 night = mix(vec3(.028,.063,.17),vec3(.003,.004,.032),smoothstep(.03,.58,h));
    // Direction-space curtains, without a seam when turning through north.
    if (summerSky.w > .001) {
      float roll = sin(7.*d.x+3.*d.z+.26*time)*.081 + sin(13.*d.z+time*.12)*.032;
      float bands = fbm(vec2(d.x*5.+time*.09,d.z*6.));
      float folds = noise2d(d.xz*145.+time*.48);
      float y = h - .32 - roll - .32*(bands-.5);
      float ribbon = smoothstep(-.032,.052,y)*exp(-7.*max(.0,y));
      night += mix(vec3(.037,.67,.35),vec3(.42,.058,.66),smoothstep(.0,.23,y))
               * ribbon*(.33+.58*folds)*smoothstep(.20,.61,bands);
      vec2 uvStar = d.xz*320./(1.+h);
      vec2 cellStar = floor(uvStar);
      float lampStar = noise2d(cellStar+.5);
      vec2 localStar = fract(uvStar)-.5;
      float star = 1.-smoothstep(.01,.11+min(.21,fwidth(uvStar.x)),length(localStar));
      night += vec3(.70,.87,1.)*star*smoothstep(.974,1.,lampStar)*smoothstep(.09,.45,h);
      night = mix(night,vec3(.026,.049,.11),cover*.40);
      night += vec3(.21,.40,.74)*exp(-13.*disk);
      night = mix(night,vec3(.68,.89,1.),1.-smoothstep(.028,.03,disk));
    }
    gl_FragColor.rgb = summerSky.x*gl_FragColor.rgb + summerSky.y*apricot
                     + summerSky.z*pearl + summerSky.w*night;
  }
`,_b=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function Mb(s,e){const t=e.parentElement,n=new AbortController,i=new Wt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function h(R,b,E){const P=s.getObjectByName(R);if(!(P instanceof ut)||r.has(P))return;const A=P.material;if(!(A instanceof Nn))return;const T=A.fragmentShader,z="#include <colorspace_fragment>";if(!T.includes(E)||!T.includes(z))return;A.uniforms.summerSky={value:i};const N=`uniform vec4 summerSky;
`+T.replace(z,b+`
`+z);A.fragmentShader=N,A.needsUpdate=!0,r.set(P,()=>{A.fragmentShader===N&&(A.fragmentShader=T,delete A.uniforms.summerSky,A.needsUpdate=!0)})}function m(){for(const[R,b]of r)R.parent||(b(),r.delete(R));h("Clouds",yb,"float cover = smoothstep"),h("High country",_b,"vec3 mist = mix"),h("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function x(){const R=s.getObjectByName("Valley"),b=R?.children.find(A=>A instanceof Dr),E=R?.children.find(A=>A instanceof Va);if(!(b instanceof Dr&&E instanceof Va))return;const P={lamp:b.color.clone(),power:b.intensity,high:E.color.clone(),low:E.groundColor.clone(),fill:E.intensity};return{group:R,apply(A){const T=jc[A],z=T.id==="day"?P:T;b.color.set(z.lamp),b.intensity=z.power,E.color.set(z.high),E.groundColor.set(z.low),E.intensity=z.fill}}}let _,g,d;function w(R){if(f&&(m(),_?.group?.parent||(_=x())),s.fog instanceof hr&&s.fog.name!=="Water"&&s.fog!==g&&(g=s.fog,d={fog:g.color.clone(),near:g.near,far:g.far},c=-1),c===R)return;const b=jc[R];_?.apply(R);const E=b.id==="day"?d:b;g&&E&&(g.color.set(E.fog),g.near=E.near,g.far=E.far);const P=s.getObjectByName("Lake");if(P instanceof ut&&P.material instanceof Nn){const A=P.material.uniforms;A.glitterTint?.value.set(b.glitter),A.lakeTint?.value.set(b.water)}i.set(0,0,0,0).setComponent(R,1),c=R}function y(){}const v=R=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(R.child.name)&&(f=!0)};return s.addEventListener("childadded",v),s.addEventListener("childremoved",v),window.addEventListener("blur",y,{signal:n.signal}),window.addEventListener("summer:walk",R=>{const{code:b,down:E,captured:P}=R.detail??{};if(P===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(R,b){o=R;const E=Math.max(0,jc.findIndex(P=>P.id===b));(E!==a||E===l||performance.now()>u)&&(l=-1),a=E,w(l>=0?l:a)},state:()=>jc[a].id,dispose(){n.abort(),s.removeEventListener("childadded",v),s.removeEventListener("childremoved",v),c>0&&w(0);for(const R of r.values())R();r.clear()}}}const{sin:Lu,cos:bb,PI:Iu,hypot:wb}=Math,Ip=30;function Sb(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=Dp(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=Dp(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function Dp(s,e,t,n){const i=new tt;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((oe,U)=>new O(oe,Ip,30-U*21)),o=r.length-1,a=new Fn({color:6903148,flatShading:!0}),c=new Fn({color:8761973,flatShading:!0}),l=new Tn({color:16764248}),u=new Tn({color:16775900}),f=new Tn({color:5893628}),h=new qa(1),m=new Ao(1,.018,5,40),x=new Bi(1,1.04,.42,12),_=new Bi(1,.5,2.6,12),g=new tt,d=[4.9,4.8,4.45,4,3.7,3.35];for(const[oe,U]of r.entries()){const I=new tt,Z=d[oe];I.position.copy(U);const pe=new ut(_,a),Re=new ut(x,c);Re.position.y=-.21,Re.scale.set(Z,1,Z),pe.position.y=-1.72,pe.scale.set(Z*1.04,1,Z*1.04);const we=new ut(m,oe===o?l:u);we.scale.setScalar(Z*.89),we.rotation.x=Iu/2,I.add(pe,Re,we);for(let qe=0;qe<8;qe++){const Oe=qe*Iu/4,_e=new ut(h,qe%4===0?f:a);_e.position.set(bb(Oe)*Z*.45,-2.5,Lu(Oe)*Z*.45),_e.scale.set(1.24,2+.8*Lu(oe*19+qe*4),1.24),I.add(_e)}i.add(I)}const w=new ut(h,l),y=new ut(m,u);w.scale.set(.48,.95,.48),y.scale.setScalar(1.08),g.add(w,y);const v=new ut(m,f);v.rotation.x=Iu/2;const R=new ut(new Bi(.044,.024,1,6),f),b=new O(0,1,0),E=new O;i.add(g,v,R),s.add(i);const P=t.parentElement,A=document.createElement("div");A.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",P.append(A);const T=new AbortController,z={signal:T.signal};let N="available",k=!1,H=0,q=0,X,$=0,Y=!1,re=0,he=!1;const de="summer.swing.relay.v1";try{re=Number(Bo.getItem(de))||0}catch{}const ke=r[0].clone(),He=ke.clone(),ce=ke.clone();let Me=0,ee=0,se=0,M=0,Be=1;const D=()=>n.riding()||P.hasAttribute("data-rowing")||P.hasAttribute("data-hand")||P.hasAttribute("data-direction"),Xe=oe=>oe.toFixed(2)+"s";function me(){if(X){const oe=n.snapshot();n.restore({...X,nativeCapture:oe.nativeCapture,keys:[],playing:oe.playing}),X=void 0}N="available",Y=!1,P.removeAttribute("data-swing"),R.visible=!1}function S(){if(N=H===o?"finished":"ready",$=0,H===o){if(he=!re||q<re,he){re=q;try{Bo.setItem(de,String(re))}catch{}}return}He.copy(ke),ce.subVectors(r[H+1],He),Be=ce.length()/21.5,ce.normalize(),g.position.copy(He).addScaledVector(ce,9*Be),g.position.y+=7+1.25,v.position.copy(r[H+1]),v.position.y+=.1}function V(){X??=n.snapshot(),H=0,q=0,Y=!1,ke.copy(r[0]),P.setAttribute("data-swing",""),S();const oe=n.snapshot(),U=Math.atan2(-ce.x,-ce.z);n.restore({...oe,yaw:U,targetYaw:U,pitch:-.12,targetPitch:-.12})}function xe(oe,U){if(oe==="KeyQ"&&!U){Y=!1;return}if(!(!U||!n.captured()&&!k||D())){if(oe==="KeyR"&&X){V();return}oe!=="KeyQ"||Y||(N==="available"&&V(),Y=!0,N==="ready"&&(N="tethered",Me=ee=M=$=0,se=7))}}window.addEventListener("summer:walk",oe=>{const U=oe.detail;U?.captured===!1&&(Y=!1),U?.code==="KeyB"&&U.down&&!k&&me(),U?.code&&xe(U.code,U.down)},z),window.addEventListener("keydown",oe=>{!oe.repeat&&!oe.isComposing&&!oe.ctrlKey&&!oe.metaKey&&!oe.altKey&&!oe.defaultPrevented&&!(oe.target instanceof HTMLElement&&oe.target.matches("input,textarea,[contenteditable=true]"))&&xe(oe.code,!0)},z),window.addEventListener("keyup",oe=>xe(oe.code,!1),z),window.addEventListener("blur",()=>{Y=!1},z),window.addEventListener("summer:restart",()=>{X=void 0,me(),k&&V()},z);function ae(oe){if($+=oe,N==="missed"){$>.53&&(ke.copy(r[H]),S());return}if(N!=="tethered"&&N!=="coasting")return;N==="tethered"&&!Y&&(N="coasting",M+=4.6,se+=1.2);const U=9-Me,I=7-ee,Z=wb(U,I)||.001,pe=(U*se+I*M)/Z,Re=N==="tethered"&&Z>9.4?Math.max(0,65*(Z-9.4)-5*pe):0;se+=oe*Re*U/Z,M+=oe*(Re*I/Z-16),Me+=se*oe;const we=ee;ee+=M*oe,ke.copy(He).addScaledVector(ce,Me*Be),ke.y+=ee,N==="coasting"&&we>=0&&ee<=0&&Math.abs(21.5-Me)*Be<d[H+1]*.92?(ke.y=Ip,H++,S()):(ee<-7||$>3.35||Me>27)&&(N="missed",$=0)}function ze(oe,U){k!==U&&(k=U,me(),U&&!D()&&V()),X&&D()&&me();const I=k||n.captured();if(!!X&&I){N!=="finished"&&(H>0||N!=="ready")&&(q+=oe);const qe=Math.ceil(oe*120);for(let Oe=0;Oe<qe;Oe++)ae(oe/qe)}if(X){const qe=n.snapshot();n.restore({...qe,position:ke.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const pe=N==="tethered"&&$>=1.09&&$<1.87;if(w.rotation.y+=oe*2,g.visible=v.visible=!!X&&N!=="finished",v.scale.setScalar((d[H+1]??1)*(.62+.06*Lu(6*$))),R.visible=N==="tethered",R.visible&&(E.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),R.position.lerpVectors(E,g.position,.5),E.subVectors(g.position,E),R.scale.y=E.length(),R.quaternion.setFromUnitVectors(b,E.normalize()),R.material=pe?l:f),A.hidden=!I||D(),A.hidden)return;const Re=N==="available"?"Hold Q to swing across the sky islands":N==="finished"?(he?"Personal best  ":"Finished  ")+Xe(q)+"   ·   R to retry":N==="missed"?"Missed   ·   Back to the last island":N==="tethered"?pe?"Release Q now":$<1.09?"Hold Q…":"Too late":N==="coasting"?"Coasting":"Hold Q to swing";A.style.color=pe?"#ffe388":"#fff";const we=X&&N!=="finished"?H+" / "+o+"   ·   "+Re+"   ·   "+Xe(q):Re;A.textContent!==we&&(A.textContent=we)}function Se(){if(X)return{home:X,phase:N,index:H,elapsed:q,age:$,record:he,horizontal:Me,vertical:ee,vx:se,vy:M,start:He.clone(),position:ke.clone()}}function $e(oe){X=oe.home,H=oe.index,H<o&&(ke.copy(oe.start),S()),ke.copy(oe.position),{phase:N,elapsed:q,age:$,record:he,horizontal:Me,vertical:ee,vx:se,vy:M}=oe,Y=!1,P.setAttribute("data-swing",""),ze(0,!1)}return{save:Se,resume:$e,state:()=>({phase:N,index:H,total:o,elapsed:q,best:re}),update:ze,dispose(){T.abort(),me(),A.remove(),i.removeFromParent();for(const oe of[a,c,l,u,f,h,m,x,_,R.geometry])oe.dispose()}}}const en="#613925",Ni="#ac6739",or="#356564",us="#efc58b",Mi="#84786c",ji="#ffebc4",Ar="#4d4745",lh="#b54f32",H0=["",en,Ni,or,us,Mi,ji,Ar,lh];function ba(...s){return[new gt,...s.map((e,t)=>{const n=new gt(H0[t+1]),i=new gt(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const Du={cottage:ba(en,Ni,or,us,Mi,ji,Ar,lh),brick:ba("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:ba("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:ba("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:ba("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},Eb=new Bs,{sin:hi,cos:Rr,atan2:rl,hypot:Np}=Math,br=rl(1.84,2.7),ls=.72,Co=.35,Fi=s=>.86*(1-s*s/25),V0=.712,bo=1.968,uh=new WeakMap;function Tb(s,e,t){const n=uh.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*hi(n.age*11)+.07*hi(n.age*19);else if(!n.phase)return;const o=hi(s.rotation.y),a=Rr(s.rotation.y),c=i*a-r*o,l=i*o+r*a-bo,u=c*c+l*l,f=e.y-s.position.y,h=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);h&&!n.phase&&(n.swing=l<0?-1:1),n.open=h;const m=Kn.clamp(n.phase+t*(h?4:-2.1),0,1);if(n.phase===m)return;n.phase=m;const x=n.swing*Math.PI*.5*m*m*(3-2*m);return n.leaves[0].rotation.y=x,n.leaves[1].rotation.y=-x,!0}function Ab(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??Co,u=l+o+.13;function f(g,d){const w=Math.max(0,g),y=Math.max(0,d);return w===0&&y===0||w*w+y*y<n*n}if(s==="tower"){if(l>9.42)return!1;const g=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(g+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,Fi(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const g=Math.max(0,Fi(t));return u<g-.39?!1:r!==void 0&&l<g-.06&&u>g-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(ls-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const h=i&&uh.get(i);if(!h||l>=2.55)return!1;const m=h.leaves[0].rotation.y,x=V0-a,_=t-bo;return f(Math.abs(x*Rr(m)-_*hi(m)-.354)-.35,Math.abs(x*hi(m)+_*Rr(m))-.061)}function Rb(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,Fi(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return Co;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(Co+n)*(3.14-t)/.98-n}}function G0(s,e="cottage",t,n=new Fn({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(Du,e)?Du[e]:Du.cottage;return pb(n,e,t,i),n}function Cb(s,e,t){const n=s.children.find(i=>i instanceof ut&&i.geometry.hasAttribute("finishStyle"));n instanceof ut&&n.material instanceof Fn&&G0(s.name,e,t,n.material)}function Pb(s,e,t,n,i=0,r=0){const o=new tt;o.name=s;const a=e||lh,c=G0(s,t,n);s==="house"&&(c.shadowSide=hs);const l=new Fn({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],h=[],m=[],x=new O,_=new gt,g=new O,d=new Zi;function w(N,k,H,q,X,$=1,Y=1,re=1,he=0,de=0,ke=1,He=!1){_.set(k).multiplyScalar(ke);const ce=N.attributes.position,Me=s==="bridge"&&k===e,ee=He?4:[en,Ni,or,us].includes(k)||Me?3:k===ji?2:k===Mi||k===Ar?1:k==="#98472d"?5:0,se=Me||He&&e?0:Math.max(0,H0.indexOf(k)),M=$>=Y&&$>=re?0:Y>=re?1:2,Be=N instanceof Bi?N.parameters:void 0,D=Be?Math.PI*(Be.radiusTop+Be.radiusBottom):0;d.set(0,de,he,"YZX");const Xe=new ms().setFromEuler(d);for(let me=0;me<(N.index?.count??ce.count);me++){const S=N.index?.getX(me)??me;x.fromBufferAttribute(ce,S),x.set(x.x*$,x.y*Y,x.z*re),g.fromBufferAttribute(N.attributes.normal,S);const V=ee===3&&!Be;if(V){const ze=g.x?0:g.y?1:2,Se=ze===M?(M+1)%3:M,$e=x.getComponent(Se),oe=x.getComponent(3-ze-Se);h.push($e+H*.71+X,oe+q*.37+H-X*.23,0)}const xe=He&&he&&g.y;if(x.applyQuaternion(Xe),!V)if(Be&&Math.abs(g.y)<.9999)h.push(N.attributes.uv.getX(S),x.y+q,D);else if(xe){const ze=Math.abs(x.x+H)*Rr(br)+(4.9-x.y-q)*hi(br);h.push(x.z+X,-ze*.325/.34,0)}else{g.applyQuaternion(Xe);const ze=Math.abs(g.y)>.65,Se=ze||Math.abs(g.z)>Math.abs(g.x)?x.x+H:x.z+X;h.push(Se,ze?x.z+X:x.y+q,0)}m.push(ee,se),u.push(x.x+H,x.y+q,x.z+X);let ae=1;if(s==="house"){const ze=x.y+q;if(ee===2&&(ae-=.2*Math.max(0,1-Math.abs(ze-2.91)*1.7)),ze<=.38&&ee>0&&ee<4){const Se=Math.max(Math.abs(x.x+H)/2.57,Math.abs(x.z+X)/1.98);ae-=.23*Math.min(1,Math.max(0,Se-.5)*2)}}f.push(_.r*ae,_.g*ae,_.b*ae)}}function y(N,k,H,q,X,$,Y,re=0,he=0,de=1,ke=!1){w(Eb,N,k,H,q,X,$,Y,re,he,de,ke)}function v(N,k=c){const H=new tn;H.setAttribute("position",new Xt(u,3)),H.setAttribute("color",new Xt(f,3)),k===c&&(H.setAttribute("finishUv",new Xt(h,3)),H.setAttribute("finishStyle",new Xt(m,2))),H.computeVertexNormals(),H.computeBoundingBox();const q=new ut(H,k);return H.boundingBox.getCenter(q.position),H.center(),q.name=N,q.castShadow=q.receiveShadow=k===c,o.add(q),u.length=f.length=0,h.length=m.length=0,q}if(s==="bridge"){const N=Math.max(.32,i+.22);for(const k of[-5,5])y(Mi,0,.025-N/2,k,2.96,N,.78);v("Stone abutments");for(const k of[-1.13,1.13])for(let H=-5;H<5;H++){const q=Fi(H+1)-Fi(H);y(en,k,Fi(H+.5)-.18,H+.5,Np(1,q)+.04,.34,.23,rl(q,1),-Math.PI/2)}v("Arched supports");for(let k=0;k<4;k++){for(let H=0;H<8;H++){const q=-5+(k*8+H+.5)*10/32;y(e||Ni,0,Fi(q)+.05,q,.304,.12,2.72,rl(-1.72*q,25),-Math.PI/2,.95+.11*hi(H*8))}v("Deck "+(k+1))}for(const k of[-1.22,1.22]){for(let H=-5;H<=5;H+=2){if(y(en,k,Fi(H)+.51,H,.15,1.18,.15),y(us,k,Fi(H)+1.1,H,.2,.07,.2),H===5)continue;const q=Fi(H+2)-Fi(H);for(const X of[.47,.96])y(Ni,k,Fi(H)+q*.5+X,H+1,Np(2,q),.1,.12,rl(q,2),-Math.PI/2)}v("Handrail")}return o}if(s==="tower"){let N=function(H,q,X,$,Y,re=!1){w(new Bi(Math.max(.01,$),X,Y,16,1,!1,Math.PI),H,0,q,0,1,1,1,0,0,1,re)};const k=Math.max(1,i+.95);N(Mi,.7-k/2,2.45,2.12,k),N(Ar,.7,2.16,2.16,.18),v("Stone footing"),N(ji,2.05,2.05,1.85,2.6),y(en,0,1.25,2,.99,2.2,.24),y(or,0,1.19,2.14,.8,2,.07),y(Mi,0,.17-k/2,2.28,1.3,k,.65),v("Gate"),N(Mi,3.32,1.98,1.98,.23),N(ji,4.58,1.85,1.8,2.4),N(en,5.76,1.9,2.25,.42),v("Keep");for(let H=0;H<8;H++){const q=H*Math.PI/4;y(en,1.82*hi(q),4.65,1.82*Rr(q),.62,1.36,.15,0,q)}v("Window recesses");for(let H=0;H<8;H++){const q=H*Math.PI/4;y(us,1.91*hi(q),4.65,1.91*Rr(q),.36,1.11,.04,0,q)}v("Lanterns",l);for(let H=0;H<7;H++)N(a,6+H*.42,2.51-H*.34,1.98-H*.34,.48,!0);return N(us,9,.15,.01,.8),v("Spire"),o}const R=Math.max(i,r,.15)+.35;y(Mi,0,(.29-R)/2,0,5.52,R+.29,4.3);for(let N=0;N<3;N++){const k=(N+1)*(Co+r)/3-r;y(Mi,0,(k-R)/2,2.975-N*.33,1.9,R+k,.34)}v("Stone footing");for(let N=0;N<16;N++){const k=(7*N%13-6)*.24;for(const[H,q]of[[-2.625,k],[k,2.625]])y(Ni,(H+q)/2,Co-.035,(N-7.5)*.27,q-H-.004,.07,.266,0,0,.84+.12*hi(N*9+H))}v("Floorboards");for(const N of[-1,1]){let k=function(X,$,Y,re){y(ji,(X+$)/2,(re+Y)/2,N*1.98,$-X,re-Y,.24)};const H=N>0?[[-2.7,-ls],[ls,2.7]]:[[-2.7,2.7]];for(const[X,$]of H)k(X,$,Co,1.15),k(X,$,2.23,2.92);for(const[X,$]of[[-2.7,-2.18],[-1.18,-ls],[ls,1.18],[2.18,2.7]])k(X,$,1.15,2.23);N>0?k(-ls,ls,2.55,2.92):k(-ls,ls,1.15,2.23);const q=N*2.56;y(ji,q,.75,0,.28,.8,3.72),y(ji,q,2.575,0,.28,.69,3.72),y(ji,q,1.69,-1.055,.28,1.08,1.61),y(ji,q,1.69,1.305,.28,1.08,1.11)}const b=new xl;b.moveTo(-2.7,0),b.lineTo(2.7,0),b.lineTo(0,1.84),b.closePath(),w(new Xa(b,{depth:4.2,bevelEnabled:!1}),ji,0,2.91,-2.1),v("Lime plaster"),y(Ni,0,2.895,0,5.24,.08,4.04);for(const N of[-1,1]){for(const k of[-2.65,-.79,.79,2.65])y(en,k,1.64,N*2.12,.14,2.64,.14);for(const k of[.36,2.88]){if(N>0&&k<1)for(const H of[-1,1])y(en,H*1.77,k,2.12,2.1,.18,.17);else y(en,0,k,N*2.12,5.65,.18,.17);y(en,N*2.68,k,0,.16,.18,4.3)}y(en,N*1.39,3.44,2.13,1.56,.13,.13,-N*.72),y(en,N*.56,3.56,2.13,.11,1.35,.14)}for(const N of[-1.78,-.64,.64,1.78])y(en,0,2.8,N,5.18,.15,.15);v("Oak frame"),y(en,0,2.63,2.04,1.78,.16,.39);for(const N of[-1,1])y(en,N*.79,1.45,1.965,.14,2.2,.3);y(Ni,0,2.72,2.42,1.82,.11,.83),y(en,0,2.68,2.81,1.9,.13,.08),y(Ni,0,.36,2.025,1.45,.025,.44),v("Lintel and threshold");const E=[],P=ls/5;for(const N of[-1,1]){const k=N*V0;for(let q=0;q<5;q++)y(or,N*(q+.5)*P,1.45,bo,P,2.2,.07,0,0,.88+.05*q);for(const q of[-1,1]){const X=bo+.045*q;for(const $ of[.49,1.2,2.39])y(or,N*.358,$,X,.69,.095,.028);for(const $ of[.053,.66])y(or,N*$,1.45,X,.066,2.16,.024);for(const $ of[.61,2.28]){y(Ar,N*.48,$,X+q*.02,.44,.045,.025);for(const Y of[.29,.59])y(us,N*Y,$,X+q*.037,.023,.023,.012)}y(Ar,N*.114,1.376,X,.074,.21,.026),y(us,N*.114,1.4,X+q*.045,.065,.065,.073)}const H=v("Painted door");H.geometry.translate(H.position.x-k,H.position.y,H.position.z-bo),H.position.set(k,0,bo),E.push(H)}for(const N of[-2.12,-.88])for(const k of[-1.78,-1.31])y(en,N,.704,k,.083,.73,.083);y(en,-1.5,.98,-1.54,1.36,.14,.54),y(Ni,-1.5,1.087,-1.54,1.47,.08,.65),y("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let N=0;N<4;N++)y(N%2?"#638e89":"#a76a39",-1.54+N*.059,1.137,-1.55+.035*hi(N*2),.115,.003,.056,0,N*.76);for(const N of[-.24,.24])y(us,-1.45+N,1.15,-1.51,.04,.04,.38,0,.09);for(let N=0;N<3;N++){const k=1.13+N*.065;y(["#4a725d","#96422a","#415677"][N],-1.97,k+.033,-1.57,.269,.065,.35,0,.12*N),y("#fee4a3",-1.97,k+.033,-1.57,.262,.044,.358,0,.12*N)}y(Mi,1.6,.405,-1.51,1.24,.11,.69),y("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const N of[1.1,2.1])y(Mi,N,.79,-1.54,.21,.71,.59);y(Mi,1.6,1.22,-1.54,1.22,.21,.6),y(en,1.6,1.38,-1.51,1.24,.105,.7);for(const N of[-1,1])y(en,1.6,.56,-1.48,.76,.1,.12,.12*N,.38*N);y("#98472d",0,.358,-.08,2.16,.013,1.78);for(const N of[-1,1]){y("#ecc389",0,.366,-.08+.79*N,2.04,.003,.038),y("#ecc389",.995*N,.366,-.08,.038,.003,1.56);for(let k=0;k<15;k++)y("#ddad7a",-.98+k*.14,.357,-.08+.922*N,.048,.009,.076);for(let k=-3;k<=3;k++)y("#e69957",k*.247,.366,-.08+.58*N,.11,.003,.11,0,.785)}for(let N=0;N<3;N++){const k=.62-.17*N;y(["#ebba70","#69423b","#317674"][N],0,.367+N*.002,-.08,k,.002,k,0,.785)}v("Map table, kilim and fireplace");const A=new ml(1,1,6);for(let N=0;N<5;N++){const k=.19+Math.sin((N+1)*.51)*.27;w(A,N%2?"#ffac36":"#ffce59",1.34+N*.13,.57+k/2,-1.53,.099,k,.123,.2*hi(N))}const T=v("Glowing coals",l);T.geometry.translate(0,T.position.y-.57,0),T.position.y=.57,uh.set(o,{leaves:E,phase:0,swing:1,open:!1,hearth:T,age:0});function z(N){function k(H,q,X){function $(Y,re,he,de,ke,He,ce){H?y(Y,q*(2.56+de),he,X+re,ce,He,ke):y(Y,X+re,he,q*(1.98+de),ke,He,ce)}if(N){$("#aed6ce",0,1.69,0,.93,1,.018);return}for(const Y of[-1,1]){$(en,Y*.49,1.69,0,.075,1.13,.34),$(en,0,1.69+Y*.525,0,1.08,.08,.34),$(or,Y*.675,1.69,.2,.29,1.05,.08);for(const re of[1.38,2])$(en,Y*.675,re,.26,.295,.055,.04)}$(Ni,0,1.1,.05,1.16,.1,.46),$(en,0,1.69,0,.055,1,.09),$(en,0,1.69,0,.94,.055,.09)}for(const H of[-1,1]){k(!0,H,.25);for(const q of[-1.68,1.68])k(!1,H,q)}}z(!1),y(en,0,3.56,2.16,.96,.9,.16),v("Shutters"),z(!0),v("Glazing",new Fn({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const N of[-.2,.2])for(const k of[-.19,.19])y(us,N,3.56+k,2.25,.35,.33,.04);v("Hearth light",l);for(const N of[-1,1]){y(en,N*1.54,3.7,0,3.8,.16,5.04,-N*br);for(const k of[-2.54,2.54])y(Ni,N*1.54,3.7,k,3.88,.19,.1,-N*br)}v("Rafters");for(const N of[-1,1]){for(let k=0;k<11;k++){const H=(10.5-k)*.34,q=k%2*.5;for(let X=0;X<16+q;X++){const $=Math.max(0,X-q)*.314,Y=Math.min(16,X+1-q)*.314,re=($+Y)*.5-2.512;y(a,N*H*Rr(br),4.9-H*hi(br),re,.4,.085,Y-$-.004,-N*(br+.075),0,1+.17*hi(k*7.8+X*32.5+N),!0)}}v("Clay shingles")}return y(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),y(Mi,1.68,4.31,-.82,.56,1.97,.53),y(Ar,1.68,5.25,-.82,.7,.14,.69),y(en,1.68,5.33,-.82,.43,.04,.41),v("Ridge and chimney"),o}function Lb(s,e,t,n,i,r){return{update(o){},dispose(){}}}function Ib(s){return{update(e,t=!1){},dispose(){}}}function Db(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new O,nearest:1/0})),i=new O,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function h(m,x,_,g){m.lerpVectors(x,_,(g-x.y)/(_.y-x.y))}return s.traverseVisible(m=>{if(!f||!(m instanceof ut)||m instanceof Hi||m instanceof Wa)return;const x=m.geometry,_=x.getAttribute("position");if(!_)return;const g=x.index,d=x.drawRange.start,w=Math.min(g?.count??_.count,d+x.drawRange.count),y=3*Math.max(1,Math.ceil((w-d)/(3*Math.min(f,768))));function v(R,b){R.fromBufferAttribute(_,g?g.getX(b):b).applyMatrix4(m.matrixWorld)}for(let R=d;R+2<w&&f>0;R+=y){f--,v(i,R),v(r,R+1),v(o,R+2);const b=Math.min(i.y,r.y,o.y),E=Math.max(i.y,r.y,o.y);for(let P=0;P<n.length;P++){const A=n[P],T=e.min.y+u*(P+.45)/n.length;if(!(T>=b&&T<E)||(i.y>T==r.y>T?(h(a,i,o,T),h(c,r,o,T)):(h(a,i,r,T),i.y>T==o.y>T?h(c,r,o,T):h(c,i,o,T)),a.distanceToSquared(c)<4e-4))continue;const z=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(z)&&(z<A.nearest&&(A.nearest=z,A.target.copy(l)),A.lines.length<48&&A.lines.push(a.clone(),c.clone()))}}}),n.filter(m=>m.lines.length)}function Up(s,e,t=()=>0,n=[],i=!0){const r=new tt;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new Qe},u={value:0},f={value:0},h=new AbortController,m={};function x(ge){typeof ge?.call=="boolean"&&(m.call=ge.call),typeof ge?.micMuted=="boolean"&&(m.micMuted=ge.micMuted),typeof ge?.speaking=="boolean"&&(m.speaking=ge.speaking)}x(window.__summerHints),window.addEventListener("summer:settings",ge=>{x(ge.detail)},{signal:h.signal});const _=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,g=new ut(new Go(1,40,26),new Nn({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:_,fragmentShader:`
      varying vec3 local, viewNormal;
      uniform float t, lid, smile, work;
      uniform vec2 eyes;
      void main() {
        vec3 n = normalize(local);
        float facing = max(0., normalize(viewNormal).z);
        float gleam = max(0., dot(n, normalize(vec3(-.32 + .1*sin(t),.6,1.))));
        vec3 body = mix(vec3(.54,.53,.51), vec3(1.,.982,.94), pow(facing,1.5));
        body += vec3(.03,.36,.9)*work*pow(1.-facing,1.8);
        body += .09*pow(gleam,8.) + .09*pow(1.-facing,4.);
        vec2 uv = vec2(atan(abs(n.x), n.z), asin(clamp(n.y,-1.,1.)));
        vec2 shift = eyes*vec2(.05,.035);
        shift.x *= n.x < 0. ? -1. : 1.;
        vec2 q = (uv-vec2(.4,.02)-shift)/vec2(.2,.28);
        q.x *= n.x < 0. ? -1. : 1.;
        float d = pow(pow(abs(q.x),2.6)+pow(abs(q.y),2.6),1./2.6);
        float aa = clamp(fwidth(d)*.62,.03,.35);
        float cover = 1.-smoothstep(1.-aa,1.+aa,d);
        float top = mix(-.92,1.22,lid) - .1*q.x*q.x;
        cover *= 1.-smoothstep(top-aa,top+aa,q.y);
        float low = -1.2 + smile*(1.25-.75*q.x*q.x);
        cover *= smoothstep(low-aa,low+aa,q.y);
        vec2 c = q - eyes*.28;
        float pool = 1.-smoothstep(0.,1.13,length((c+vec2(0.,.64))*vec2(.8,1.2)));
        vec3 eye = vec3(.012,.01,.009) + vec3(.36,.30,.23)*pool*pool;
        eye *= .25 + .75*smoothstep(.32,.55,length(c-vec2(0.,.12)));
        float glint = 1.-smoothstep(.29-aa,.29+aa,length((c-vec2(.36,.45))*vec2(1.,.85)));
        float fleck = 1.-smoothstep(.12-aa,.12+aa,length(c+vec2(.36,.27)));
        eye = mix(eye,vec3(1.),max(glint,fleck*.86));
        gl_FragColor = vec4(mix(body,eye,cover),1.);
        #include <colorspace_fragment>
      }
    `})),d=new ut(new Os(2,2),new Nn({uniforms:{t:o,work:c,voice:f},vertexShader:_,transparent:!0,depthWrite:!1,blending:Na,fragmentShader:`
      varying vec3 local, viewNormal;
      uniform float t, work, voice;
      void main() {
        vec2 p = local.xy;
        float r = length(p), a = atan(p.y,p.x);
        float rays = (.5+.5*sin(a*9.+t*.31))*(.5+.5*sin(a*14.-t*.23+1.7));
        float glow = .55*exp(-r*r*8.) + .45*exp(-r*r*23.) + .09*rays*exp(-r*3.);
        float fade = 1.-smoothstep(.79,1.,r);
        vec3 tint = mix(vec3(1.,.95,.86),vec3(.24,.58,1.),work);
        // Warm breath while speaking. Only committed changes cast blue light.
        glow += voice*.24*exp(-r*r*7.);
        gl_FragColor = vec4(tint*glow*(1.+work*(.9+.35*sin(5.*t))),fade);
      }
    `}));r.add(g,d),s.add(r);const w=new tn,y=new pn(new Float32Array(1024*3),3),v=new pn(new Float32Array(1024),1),R=new pn(new Float32Array(1024),1);w.setAttribute("opacityScale",R),w.setAttribute("position",y),w.setAttribute("power",v);const b=new $f(w,new Nn({transparent:!0,depthWrite:!1,vertexShader:`
      attribute float power, opacityScale;
      varying float intensity;
      void main() {
        intensity = opacityScale;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        gl_PointSize = clamp(190.*power/max(1.,gl_Position.w), 4., 112.);
      }
    `,fragmentShader:`
      varying float intensity;
      void main() {
        vec2 p = gl_PointCoord - .5;
        float d = dot(p,p);
        float hot = exp(-d * 70.);
        float a = (exp(-d*18.)*.60 + 1.-smoothstep(.016,.031,d))*intensity;
        gl_FragColor = vec4(mix(vec3(.03,.47,1.),vec3(.9,1.,1.),hot),min(1.,a));
      }
    `}));b.name="Summer • stardust",b.visible=!1,b.frustumCulled=!1,b.renderOrder=2,s.add(b);const E=new jf(new tn,new pl({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));E.name="Summer • survey",E.renderOrder=1,E.visible=!1,E.frustumCulled=!1,s.add(E);const P=new pn(new Float32Array(6*488),3);E.geometry.setAttribute("position",P);let A=0,T=0;function z(ge,Pe,it=1){A>=v.count||it<=0||Pe<=.001||(y.setXYZ(A,ge.x,ge.y,ge.z),v.setX(A,Pe),R.setX(A++,it))}function N(ge,Pe){T>=P.count||(P.setXYZ(T++,ge.x,ge.y,ge.z),P.setXYZ(T++,Pe.x,Pe.y,Pe.z))}const{clamp:k,smoothstep:H,damp:q}=Kn,X=new O,$=new O,Y=new O,re=new O,he=new O,de=new O,ke=new O,He=new O,ce=new O,Me=ge=>Math.max(-.75,t(ge.x,ge.z));let ee=!1,se=Number(i),M=0,Be=0,D=0,Xe=0,me=0,S=0,V=0,xe=0,ae=-10,ze=0,Se=!1,$e=!1;const oe=new O,U=new O,I=new O,Z=new O,pe=new yt,Re=new yt;let we=-1/0;const qe=new O,Oe=new O;let _e=!1,We=0;const K=[];let ye=[];const W=Array.from({length:28},()=>({at:new O,time:-1/0}));let Q=-1,fe=!1,Fe=0,Ve=6,Ke=0,j=!1,Ne=0,ue=-10;const Ie=new O,Je=new ms;let Ye=!1;function ct(){if(Ye)return!1;Ye=!0;try{const ge="summer-world-first-flight";if(localStorage.getItem(ge))return!1;localStorage.setItem(ge,"1")}catch{}return!0}const At=[];let qt=0,Ct=0,St=0;const Dt=new Map;let pi=0,nn=0,_n;const An=new WeakMap,Zn=[];let Si=!1,Rn;window.addEventListener("summer:locomotion",ge=>{Si=!!ge.detail?.riding},{signal:h.signal});const Mn=new Pr,Gn=new O,Cn=new O;let Ei=!0;const On=()=>{Ei=!0};s.addEventListener("childadded",On),s.addEventListener("childremoved",On),window.addEventListener("summer:terrain-ready",On,{signal:h.signal});function Bn(){if(Ei){Ei=!1,Zn.length=0,Rn=void 0;for(const ge of n)Zn.push(ge);for(const ge of s.children){if(ge.userData.summerPart==="boat"&&ge.name==="Rowboat"&&(Rn=ge),!ge.visible||typeof ge.userData.summerLevelId!="string")continue;let Pe=An.get(ge);Pe||(Pe=new Dn().setFromObject(ge).expandByScalar(.42),An.set(ge,Pe)),Pe.isEmpty()||Zn.push(Pe)}}}function Ti(ge){for(const Pe of Zn){if(!Pe.containsPoint(ge))continue;const{min:it,max:rt}=Pe,ht=ge.x-it.x<rt.x-ge.x?it.x-.35:rt.x+.35,Mt=ge.z-it.z<rt.z-ge.z?it.z-.35:rt.z+.35;Math.abs(ge.x-ht)<Math.abs(ge.z-Mt)?ge.x=ht:ge.z=Mt}ge.y=Math.max(ge.y,Me(ge)+.78)}function mn(ge){Ti(ge);const Pe=r.position;Mn.direction.subVectors(ge,Pe).setY(0);const it=Mn.direction.length();if(it<.001)return;Mn.direction.divideScalar(it),Mn.origin.copy(Pe);let rt=it;for(const ht of Zn){if(ht.min.x>Pe.x+14||ht.max.x<Pe.x-14||ht.min.z>Pe.z+14||ht.max.z<Pe.z-14)continue;Mn.origin.y=ht.max.y-.01;const Mt=ht.containsPoint(Mn.origin);if(!Mt&&!Mn.intersectBox(ht,Gn))continue;const dt=Mt?0:Mn.origin.distanceTo(Gn);dt>it||dt>14||Mt&&Pe.y<ht.max.y||(ge.y=Math.max(ge.y,ht.max.y+.85),Pe.y<ht.max.y+.1&&(rt=Math.min(rt,Math.max(0,dt-.4))))}rt<it&&(ge.x=Pe.x+Mn.direction.x*rt,ge.z=Pe.z+Mn.direction.z*rt)}function Pn(){Mn.origin.copy(Cn),Mn.direction.subVectors(r.position,Cn);let ge=Mn.direction.length();if(!(ge<1e-6)){Mn.direction.divideScalar(ge);for(const Pe of Zn){if(Pe.min.x>Cn.x+ge||Pe.max.x<Cn.x-ge||Pe.min.z>Cn.z+ge||Pe.max.z<Cn.z-ge||Pe.containsPoint(Cn)||!Mn.intersectBox(Pe,Gn))continue;const it=Gn.distanceTo(Cn);if(!(it>ge)){ge=Math.max(0,it-.015),Mn.at(ge,r.position);for(const rt of["x","y","z"])Math.min(Math.abs(Gn[rt]-Pe.min[rt]),Math.abs(Gn[rt]-Pe.max[rt]))<.001&&($[rt]=0)}}}}function Qi(){e.getWorldDirection(de).setY(0).normalize(),He.set(-de.z,0,de.x),X.copy(e.position).addScaledVector(de,5).addScaledVector(He,1.7),X.y=k(e.position.y-.37,Me(X)+1.25,Me(X)+2.8),Bn(),Ti(X),r.position.copy(X),U.copy(X),de.subVectors(e.position,X),M=Math.atan2(de.x,de.z),ee=!0}function B(ge,Pe){ee||Qi(),Xe=0,qt=0,Ct=0,K.length=0,Y.copy(ge),Pe?re.copy(Pe).multiplyScalar(.5).clampScalar(.25,20):(re.set(1.6,1,1.6),Y.y+=re.y),ke.subVectors(e.position,Y).setY(0),ke.length()<.3&&ke.set(1,0,0),ke.normalize(),He.set(-ke.z,0,ke.x);const it=He.dot(de.subVectors(r.position,Y))>=0?1:-1,rt=Math.min(12,Math.max(re.x,re.z))+1.4;X.copy(Y).addScaledVector(ke,.88*rt).addScaledVector(He,.47*it*rt),X.y=Math.max(Me(X),Y.y-re.y)+1.1+Math.min(re.y*.6,1.5),Bn(),Ti(X);const ht=X.distanceTo(r.position);fe=ht>4&&Dt.size===0&&ct(),_e=ht>3&&Dt.size===0,We=0,fe?(e.getWorldDirection(Z),ce.copy(e.position).addScaledVector(Z,4.2),ce.y=Math.max(ce.y-.2,Me(ce)+1.25),Ti(ce)):_e&&(ce.lerpVectors(r.position,X,.52).addScaledVector(He,it*Math.min(ht*.15,2.4)),ce.y=Math.max(Me(ce)+1.6,ce.y+Math.min(2.9,.32*ht)))}function ie(ge,Pe){oe.copy(ge),xe=St+1.7}function J(){xe=0}function Ae(ge){ee||Qi(),!Se&&(X.copy(ge),Bn(),Ti(X),U.copy(X),ze=St+2)}function le(ge,Pe){const it=e.position;if(Si&&Rn?.visible){const dt=Rn.rotation.y;return X.copy(Rn.position),X.x+=1.31*Math.cos(dt)-.85*Math.sin(dt),X.z-=1.31*Math.sin(dt)+.85*Math.cos(dt),X.y+=1.52+.065*Math.sin(1.6*ge),6}const rt=Pe&&!$e&&it.distanceToSquared(U)>625;if($e=Pe,(St>=ze||rt)&&(ze=St+.3,I.subVectors(it,U),rt||Math.abs(I.y)<1.65&&I.setY(0).lengthSq()<1.12)){e.getWorldDirection(Z).setY(0).normalize();const dt=Z.z*I.x-Z.x*I.z>0?1:-1;He.set(-Z.z,0,Z.x),U.copy(it).addScaledVector(Z,rt?6:.9).addScaledVector(He,dt*(rt?1.6:1.5)),U.y=k(it.y-.37,Me(U)+1.25,Me(U)+2.8),Ti(U),ze=St+1.3}const ht=.54-.4*Math.max(V,Ne);X.copy(U),X.x+=ht*(.52*Math.sin(.62*ge)+.18*Math.cos(1.22*ge)),X.z+=ht*.4*Math.sin(.88*ge),X.y+=.1*Math.sin(ge*1.6)+.11*V;const Mt=2.4+1.35*V;return Kn.lerp(Mt,5.4,H(X.distanceTo(r.position),1.8,8))}function Ze(ge){ge.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const Pe=new O;let it,rt=1/0;return ge.traverseVisible(ht=>{if(!(ht instanceof ut)||ht instanceof Hi||ht instanceof Wa)return;const Mt=ht.geometry;if(!Mt.attributes.position||!Mt.drawRange.count)return;Mt.boundingSphere||Mt.computeBoundingSphere();const dt=Mt.boundingSphere;if(!dt)return;Pe.copy(dt.center).applyMatrix4(ht.matrixWorld);const Nt=Pe.distanceTo(e.position),gn=dt.radius*ht.matrixWorld.getMaxScaleOnAxis();if(Nt>80||gn<.01*Nt||gn>Math.min(12,.72*Nt)||(Pe.project(e),Math.abs(Pe.x)>1||Math.abs(Pe.y)>1||Math.abs(Pe.z)>1))return;const ts=Pe.x**2+Pe.y**2+.005*Nt;ts<rt&&(it=ht,rt=ts)}),it}function st(ge){if(!(!ge||ge===r||ge===E||ge===b)){if(ge.userData.summerPart==="game"){const Pe=Ze(ge);if(!Pe)return;ge=Pe}An.delete(ge),On(),Dt.set(ge.userData.summerLevelId??ge.uuid,ge),nn=Math.min(.16,3/Dt.size)}}function at(ge){for(let Pe=ge;Pe;Pe=Pe.parent){if(!Pe.visible)return!1;if(Pe===s)return!0}return!1}function pt(){const ge=_n?Y:r.position;let Pe=1/0,it="";for(const[Mt,dt]of Dt){if(!at(dt)){Dt.delete(Mt);continue}const Nt=dt.getWorldPosition(he).distanceToSquared(ge);if(!Number.isFinite(Nt)){Dt.delete(Mt);continue}if(Nt<Pe&&(Pe=Nt,it=Mt),Dt.size>240)break}const rt=Dt.get(it);if(!rt)return;Dt.delete(it),rt.updateWorldMatrix(!0,!0);const ht=new Dn().setFromObject(rt);if(!(ht.isEmpty()||!Number.isFinite(ht.getSize(he).lengthSq()))){_n=rt,pe.copy(rt.matrixWorld),xe=0,B(ht.getCenter(he),ht.getSize(new O)),ye=Dt.size?[]:Db(rt,ht,e.position);for(const Mt of ye)K.push(Mt.target);if(!K.length){const dt=new Pr(e.position,new O().subVectors(Y,e.position).normalize()).intersectBox(ht,new O);K.push(dt??Y.clone())}we=St,me=Math.max(1.45,.15*K.length+.66)+k(r.position.distanceTo(X)*.035,0,.82),fe&&(me+=.86),Dt.size&&(X.copy(Y),X.y+=re.y+1.7),Dt.size?Bt():qt=fe?.64:Math.min(.34,r.position.distanceTo(X)*.04)}}const vt=new O;function bt(ge){if(ge.updateWorldMatrix(!0,!1),!ge.matrixWorld.equals(pe)&&!(Math.abs(pe.determinant())<1e-9||!Number.isFinite(ge.matrixWorld.determinant()))){Re.copy(pe).invert().premultiply(ge.matrixWorld),pe.copy(ge.matrixWorld),vt.copy(Y),Y.applyMatrix4(Re),qe.subVectors(Y,vt),X.add(qe),ce.add(qe);for(const Pe of ye)for(const it of Pe.lines)it.applyMatrix4(Re);for(const Pe of K)Pe.applyMatrix4(Re);for(const Pe of At)Pe.sent>=we&&Pe.goal.applyMatrix4(Re)}}const mt=new O,Et=new O;function kt(ge,Pe){return ge.copy(Pe).addScaledVector(de.subVectors(e.position,Pe).normalize(),.018)}function sn(){const ge=Xe/Math.max(.1,me-.28);for(let Pe=0;Pe<ye.length;Pe++){const it=ye[Pe],rt=(ge-.58*Pe/ye.length)/.38;if(rt<0||rt>=1)continue;const ht=H(rt,0,.45),Mt=H(rt,.55,1),dt=Math.sin(Math.PI*rt);for(let Nt=0;Nt<it.lines.length;Nt+=2){const gn=it.lines[Nt],ts=it.lines[Nt+1];kt(mt,gn),kt(Et,ts),he.lerpVectors(mt,Et,ht),N(mt.lerp(Et,Mt),he),Nt%4===0&&z(he,.52,dt)}z(kt(he,it.target),1.1,dt)}Xe>=qt&&!Dt.size&&Xe+.32<me&&Bt()}function rn(ge){if(ge&&(Q<0||St-W[Q].time>.018)&&(Q=(Q+1)%W.length,W[Q].at.copy(r.position),W[Q].time=St),Q<0)return;let Pe;for(let it=0;it<W.length;it++){const rt=W[(Q+W.length-it)%W.length],ht=1-(St-rt.time)/.42;if(ht<=0)break;Pe&&Pe.distanceToSquared(rt.at)>.001&&(ht>.5&&N(rt.at,Pe),z(rt.at,.24+.58*ht,ht*ht*.85)),Pe=rt.at}}function Bt(){const ge=K[Ct%K.length]??Y;At.length>=16&&At.shift(),At.push({goal:ge.clone(),sent:St}),Ct++,qt=Xe+(Ct<K.length?.16:.36)}function _t(){for(;At.length&&St-At[0].sent>1.25;)At.shift();for(const{goal:ge,sent:Pe}of At){const it=St-Pe,rt=Math.min(1,it/.35),ht=k((it-.35*.55)/(.35*1.2),0,1);if(ht<1){const dt=k(r.position.distanceTo(ge)*.28,.25,9);for(let Nt=0;Nt<=18;Nt++){const gn=ht+(rt-ht)*Nt/18;he.lerpVectors(r.position,ge,gn),he.y+=2*dt*gn*(1-gn),Nt&&N(mt,he),mt.copy(he),z(he,(.22+.61*(Nt/18)**5)*(1-ht),.7)}}const Mt=(it-.28)/.9;if(!(Mt<=0||Mt>=1)){z(ge,2.8*(1-Mt),1-H(Mt,.18,.8));for(let dt=0;dt<12;dt++){const Nt=(.2+.75*Mt)*(.6+.18*Math.sin(dt*13));he.copy(ge),he.x+=Nt*Math.sin(2.4*dt),he.z+=Nt*Math.cos(2.4*dt),he.y+=Nt*(.55+Math.sin(3.8*dt))-Mt*Mt*.35,z(he,.45,1-Mt)}}}}const Ln=ge=>Math.atan2(Math.sin(ge),Math.cos(ge));let Yt=-10;window.addEventListener("summer:walk",ge=>{const Pe=ge.detail;if(Pe?.code!=="MouseLeft"||!Pe.down||!ee||!r.visible||Se||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(Z),I.subVectors(r.position,e.position);const it=Z.dot(I);it>0&&it<14&&I.lengthSq()-it*it<.31**2&&(Yt=ue=St)},{signal:h.signal});function ai(ge,Pe,it){if(it&&!se){Dt.clear();return}if(ee||Qi(),Pe=k(Pe,0,.05),Xe+=Pe,St+=Pe,it){Dt.clear(),se=Math.max(0,se-5*Pe),r.scale.setScalar(.225*se),r.visible=se>0,E.visible=b.visible=!1,Se&&U.copy(r.position),_n=void 0,Se=_e=!1,me=c.value=0,ae=-10,At.length=0,$.setScalar(0);for(const Ut of W)Ut.time=-1/0;return}if(_n&&!at(_n)){_n=void 0,me=0,K.length=0,ye.length=0,At.length=0,c.value=0;for(const Ut of W)Ut.time=-1/0;ae=-10,Se=_e=!1,U.copy(r.position)}for(let Ut=0;Ut<4&&Dt.size&&St>=pi;Ut++)pt(),pi=Math.max(pi,St-Pe)+nn;const rt=Xe<me;rt&&_n&&bt(_n);const ht=!!m.call&&!!m.speaking,Mt=!!m.call&&!m.micMuted;V=q(V,ht||Mt?1:0,4,Pe),e.getWorldDirection(Z),I.subVectors(r.position,e.position);const dt=I.length(),Nt=!rt&&dt<14&&Z.dot(I)>.974*dt;Nt&&!j&&St-ue>3&&(ue=St),j=Nt,Ne=q(Ne,Nt?1:0,7,Pe),u.value=1-H(St-ue,.08,1.16),f.value=q(f.value,ht?(.3+.5*Math.abs(Math.sin(ge*9.1)*Math.sin(ge*2.7+1)))*(.6+.4*Math.abs(Math.sin(ge*.9))):0,15,Pe),c.value=q(c.value,rt?1:0,6,Pe),Se&&!rt&&(ae=St,Oe.copy(r.position),U.copy(X).addScaledVector(He,X.dot(He)>Y.dot(He)?.78:-.78),U.y=k(U.y,Me(U)+1.21,Me(U)+2.76),ze=St+2.2,_n=void 0,_e=!1),Se=rt,se=Math.min(1,se+Pe*4),r.visible=!0;const gn=St-ae,ts=gn<.64?Math.sin(gn*Math.PI/.32)*Math.exp(-3*gn):0,Hs=St-Yt,Nr=!rt&&Hs<.52?Math.sin(Hs*Math.PI/.52):0;Bn();let Ur=rt?fe?3.65:5.8:le(ge,Mt||ht);if(he.copy(X),_e&&(We+=Pe,r.position.distanceTo(ce)<.72||We>(fe?.78:.34)?_e=!1:(he.copy(ce),Ur=fe?4.2:7)),rt&&!_e&&!Dt.size){const Ut=Math.max(re.x,re.z);Ut>7?(he.set(Y.x+Math.cos(Xe*1.5)*Ut*.5,0,Y.z+Math.sin(Xe*1.5)*Ut*.5),he.y=Math.max(Me(he)+3.2+Ut*.07,Y.y+re.y+.78)):(he.addScaledVector(He,Math.min(1,Ut*.35)*Math.sin(Xe*1.5)),he.y+=.18*Math.sin(Xe*2.6))}if(he.y+=.055*Math.sin(ge*1.45)+.02*Math.sin(ge*2.7)+.28*ts+.42*Nr,Cn.copy(r.position),mn(he),$.multiplyScalar(1-2*Ur*Pe).addScaledVector(de.subVectors(he,r.position),Ur*Ur*Pe),r.position.addScaledVector($,Pe),r.position.y=Math.max(r.position.y,Me(r.position)+.78),de.subVectors(r.position,e.position),Math.abs(de.y)<.7){const Ut=de.setY(0).length();Ut<.66&&(Ut<.001&&de.set(1,0,0),de.normalize(),r.position.addScaledVector(de,.66-Ut),$.addScaledVector(de,-Math.min(0,$.dot(de))))}Pn();const ys=$.length();de.subVectors(rt?Y:St<xe?oe:e.position,r.position),Nt||rt||ht||Mt||dt>8||ys>1.5?Fe=0:St>Ve&&(Fe=Math.sin(ge*1.9)>0?.88:-.91,Ke=St+1.6+.4*Math.sin(ge),Ve=St+7+2*Math.sin(.6*ge));const ci=Math.atan2(de.x,de.z)+Fe*(1-H(St-Ke,-.4,0)),li=ci+Ln(Math.atan2($.x,$.z)-ci)*H(ys,3,5),Ai=Ln(li-M)*(1-Math.exp(-7*Pe));M+=Ai;const Fr=k(-Math.atan2(de.y,Math.hypot(de.x,de.z)),-.65,.68);Be=q(Be,Fr*(1-H(ys,1,7))+.34*H(ys,1,12)+.03*Math.sin(ge*1.1)+.38*ts+.06*f.value,9,Pe),D=q(D,.045*Math.sin(ge*.9)+.14*V*Math.sin(.74*ge+1)-k(Ai/Math.max(Pe,.001)*.05,-.3,.3),5,Pe),g.rotation.set(Be,M,D,"YXZ"),Ie.copy(de).normalize().applyQuaternion(Je.copy(g.quaternion).invert()),l.value.x=q(l.value.x,k(Ie.x*1.7,-1,1),11,Pe),l.value.y=q(l.value.y,k(Ie.y*1.7,-1,1),11,Pe),d.quaternion.copy(e.quaternion);const Vs=.1*Nr*Math.cos(Hs*Math.PI*4);r.scale.set(1-Vs*.5,1+Vs,1-Vs*.5).multiplyScalar(.262*.86*se*(1+.012*Math.sin(2.3*ge))),d.scale.setScalar(3.25+.8*Nr+.15*Math.sin(ge*1.69)+.26*f.value+.64*Math.max(ts,0)),o.value=ge;const kr=Math.min(Math.abs(ge%7.6-2.4),Math.abs(ge%7.6-6.65));if(a.value=H(kr,.018,.1),A=T=0,rt&&sn(),rn(rt),_t(),S+=Pe*(1+2.5*c.value),gn<.62){const Ut=gn/.62;for(let _s=0;_s<16;_s++){const Ri=_s*Math.PI/8,jo=.24+.68*Ut;he.copy(Oe),he.x+=Math.cos(Ri)*jo,he.y+=(.28+.24*Math.sin(Ri*3))*Ut-.46*Ut*Ut,he.z+=Math.sin(Ri)*jo,z(he,.48*(1-Ut),se*(1-Ut))}}for(let Ut=0;Ut<Math.floor(28*c.value);Ut++){const _s=Ut*2.4+S*(.4+.2*Math.cos(Ut*5))*(Ut%2?1:-1),Ri=(.48+.16*Math.cos(Ut*7))*(1+.5*c.value);he.set(Math.cos(_s)*Ri,.35*Math.sin(Ut*2.8)+.1*Math.sin(ge*.8+Ut),Math.sin(_s)*Ri),he.addScaledVector($,-Math.min(.03+.16*(Ut/28),1.6/Math.max(.1,ys))),he.add(r.position),z(he,.17+.29*c.value,se*(.55+.42*Math.sin(Ut*9+ge*2.4)))}E.visible=T>0,E.material.opacity=se*(.67+.12*Math.sin(ge*5)),E.geometry.setDrawRange(0,T),T&&(P.needsUpdate=!0),b.visible=A>0,w.setDrawRange(0,A),A&&(y.needsUpdate=v.needsUpdate=R.needsUpdate=!0)}function es(){h.abort(),s.removeEventListener("childadded",On),s.removeEventListener("childremoved",On),E.removeFromParent(),E.geometry.dispose(),E.material.dispose(),b.removeFromParent(),w.dispose(),b.material.dispose(),r.removeFromParent(),g.geometry.dispose(),g.material.dispose(),d.geometry.dispose(),d.material.dispose()}return{update:ai,begin:ie,finish:J,build:st,flyTo:Ae,building:()=>Dt.size>0||Xe<me,dispose:es,snapshot:()=>({placed:ee,welcomed:Ye,riding:Si,yaw:M,pitch:Be,roll:D,pos:r.position.clone(),home:(Se?X:U).clone()}),restore(ge){ee=ge.placed,Ye=ge.welcomed,Si=ge.riding??!1,M=ge.yaw,Be=ge.pitch,D=ge.roll,r.position.copy(ge.pos),U.copy(ge.home)}}}function Nb(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=Kn,u=1.75*.28,f=1.75*.55,h=1.3,m=r-h,x=r+.24,_=new O(0,Math.max(n(0,0),m),0),g=()=>Math.max(0,r-_.y);let d=!1,w=0;const y=()=>!d&&ee===void 0&&_.y<=m+.001,v=()=>y()&&e.position.y<r;let R=1.62,b=0,E=0,P=-1;const A=new Set,T=new AbortController,z={signal:T.signal};let N=!1,k=0,H=-.15,q=k,X=H,$=0,Y=0,re=0,he=0,de=0,ke=0,He=0,ce=0,Me=!1,ee,se=!1,M,Be=!1;const D=()=>document.pointerLockElement===t,Xe=()=>se||D(),me=()=>A.size>0||Me||de>0||he>0||Math.abs(E)>.001||Math.abs($)+Math.abs(re)+Math.abs(Y)>.01,S=document.createElement("div");S.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",S.hidden=!0,t.parentElement?.append(S);function V(W,Q){if(!Number.isFinite(W)||!Number.isFinite(Q))return;const fe=t.parentElement?.dataset,Fe=.0025*o(Number(fe?.sensitivity)||1,.1,5);q-=W*Fe,X=o(X+Q*Fe*(fe?.invertY==="true"?1:-1),-1.38,1.38)}function xe(){M&&t.hasPointerCapture(M.pointerId)&&t.releasePointerCapture(M.pointerId),M=void 0,Be=!1}function ae(){A.clear(),$=Y=de=0,(d||y())&&(re=0),Me=!1,se=!1,S.hidden=!0,xe(),k=q,H=X,qe()}function ze(){ae(),D()&&document.exitPointerLock()}function Se(W,Q){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(W)?(Q?A.has(W)||(A.add(W),W==="Space"&&!d&&!y()&&ee===void 0&&(de=.13),W==="KeyE"&&!d&&(Me=!0),W==="KeyG"&&!N&&ee===void 0&&!v()&&(d=!d,re=de=0,d||(he=Math.max(0,_.y-n(_.x,_.z))))):A.delete(W),!0):!1}window.addEventListener("summer:walk",W=>{const Q=W.detail;if(!Q||Q.captured===!1)return ze();Q.captured===!0&&(se=!0,S.hidden=!1),se&&V(Q.dx??0,Q.dy??0),typeof Q.code=="string"&&typeof Q.down=="boolean"&&Se(Q.code,Q.down)},z);const $e=W=>W.code||(W.key===" "?"Space":W.key.length===1?"Key"+W.key.toUpperCase():W.key);window.addEventListener("blur",ze,z),window.addEventListener("focusin",W=>{W.target!==t&&ze()},z),window.addEventListener("keydown",W=>{if(!N&&!Xe()||W.defaultPrevented||W.isComposing||W.metaKey||W.ctrlKey||W.altKey)return;const Q=W.target===window?document.activeElement:W.target;if(!(Q!==t&&Q!==document.body&&Q!==document.documentElement)){if(W.key==="Tab"||W.key==="Escape"){Xe()&&(W.preventDefault(),ze());return}Se($e(W),!0)&&W.preventDefault()}},z),window.addEventListener("keyup",W=>Se($e(W),!1),z),document.addEventListener("pointerlockchange",()=>{if(!D())return ae();if(!N)return ze();xe(),S.hidden=!1},z),document.addEventListener("mousemove",W=>{D()&&V(W.movementX,W.movementY)},z),t.addEventListener("pointerdown",W=>{if(!(!N||Xe()||!W.isPrimary||W.button!==0||M)&&(M=W,t.setPointerCapture(W.pointerId),W.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},z),t.addEventListener("pointermove",W=>{if(!M||M.pointerId!==W.pointerId||Xe())return;const Q=W.clientX-M.clientX,fe=W.clientY-M.clientY;!Be&&Math.hypot(Q,fe)<=6||(Be=!0,V(Q*1.6,fe*1.6),M=W)},z),t.addEventListener("lostpointercapture",W=>{M?.pointerId===W.pointerId&&xe()},z);const oe=(W,Q)=>n(W,Q,_.y+R);function U(W,Q){return W*W+Q*Q<=10816&&!i(W,Q,_.y,R)&&oe(W,Q)<=_.y+.45}function I(W,Q,fe){if(fe<=_.y||W*W+Q*Q>10816||oe(W,Q)>fe||i(W,Q,fe,R)||i(_.x,_.z,_.y,R+fe-_.y))return!1;let Fe=_.y,Ve=fe;for(let Ke=0;Ke<7;Ke++){const j=(Fe+Ve)*.5;i(W,Q,j,R)?Fe=j:Ve=j}return E-=Ve-_.y,_.y=Ve,!0}function Z(W,Q,fe){const Fe=_.x,Ve=_.z;if(U(Fe+W,Ve+Q)||I(Fe+W,Ve+Q,fe)){_.x+=W,_.z+=Q;return}let Ke=0,j=0;for(let ct=0;ct<12;ct++){const At=ct*Math.PI/6,qt=Math.cos(At),Ct=Math.sin(At);U(Fe+.13*qt,Ve+.13*Ct)||(Ke+=qt,j+=Ct)}const Ne=Ke*Ke+j*j;if(Ne<.01)return;const ue=W*Ke+Q*j;if(ue>0&&ue*ue>.955*Ne*(W*W+Q*Q))return;const Ie=Math.max(0,ue)/Ne,Je=W-Ie*Ke,Ye=Q-Ie*j;U(Fe+Je,Ve+Ye)?(_.x+=Je,_.z+=Ye):U(Fe+W,Ve)?_.x+=W:U(Fe,Ve+Q)&&(_.z+=Q)}let pe=0;function Re(W){if(pe-=W,pe>0)return;pe=.2;const{x:Q,y:fe,z:Fe}=_,Ve=oe(Q,Fe);if(!i(Q,Fe,fe,R)&&Ve<=fe+.45)return!d&&!y()&&!me()&&!N&&!Xe()&&Math.abs(fe-Ve)>.005&&!i(Q,Fe,fe-.025,R);for(let Ke=0;Ke<=8;Ke+=.2){const j=Ke?24:1;for(let Ne=0;Ne<j;Ne++){const ue=k+Ne*Math.PI*2/j,Ie=Q+Ke*Math.sin(ue),Je=Fe+Ke*Math.cos(ue);if(Ie*Ie+Je*Je>10816)continue;const Ye=oe(Ie,Je),ct=d||y()||he>0?Math.max(fe,Ye):Math.max(m,Ye);if(!i(Ie,Je,ct,R)){_.set(Ie,ct,Je),$=re=Y=de=E=0,he=d?0:Math.max(0,ct-Math.max(Ye,m)),qe();return}}}}function we(W,Q){const{x:fe,z:Fe}=_,Ve=_.y-W,Ke=R-Q,j=Math.ceil(Math.max(Math.abs(Ve),Math.abs(Ve+Ke))/.18);for(let Ne=1;Ne<=j;Ne++){if(!i(fe,Fe,W+Ve*Ne/j,Q+Ke*Ne/j))continue;let ue=(Ne-1)/j,Ie=Ne/j;for(let Je=0;Je<7;Je++){const Ye=(ue+Ie)*.5;i(fe,Fe,W+Ve*Ye,Q+Ke*Ye)?Ie=Ye:ue=Ye}_.y=W+Ve*ue,R=Q+Ke*ue,re=0,Ve<0?he=0:E=0;break}}function qe(){e.position.copy(_);const W=E>0&&i(_.x,_.z,_.y,R+E)?0:E;e.position.y+=(ee===void 0?R+W:1.06)+He,e.rotation.set(H+ce,k,0,"YXZ");const Q=Number(y())|Number(v())<<1|Number(d)<<2|+(ee!==void 0)<<3;P!==Q&&(P=Q,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:y(),underwater:v(),flying:d,riding:ee!==void 0}})))}qe();const Oe=(W,Q)=>Number(A.has(W))-Number(A.has(Q));function _e(W,Q,fe){N&&!Q&&ze(),N=Q,N&&d&&(d=!1,re=0,he=Math.max(0,_.y-n(_.x,_.z))),W=o(W,0,.065);const Fe=Oe("KeyD","KeyA"),Ve=Oe("KeyS","KeyW"),Ke=fe?.({position:_,active:N||Xe(),interact:Me,throttle:-Ve,steer:Fe,dt:W});Me=!1;const j=ee;if(ee=Ke,!(Ke===void 0&&Re(W))&&!N&&!Xe()&&!me()&&!y()&&j===void 0&&Ke===void 0)return;if(Ke!==void 0&&(j===void 0?(k=q=Ke,H=X=-.23):(k+=Ke-j,q+=Ke-j)),q+=Oe("ArrowLeft","ArrowRight")*2.2*W,X=o(X+Oe("ArrowUp","ArrowDown")*1.6*W,-1.38,1.38),k=a(k,q,35,W),H=a(H,X,35,W),ce=a(ce,0,13,W),Ke!==void 0){$=Y=re=he=de=He=E=0,qe();return}j!==void 0&&(R=y()?1.54:1.62);const ue=A.has("ShiftLeft")||A.has("ShiftRight"),Ie=y(),Je=Oe("Space","KeyC"),Ye=c(g(),u*.6,f),ct=d||Ie&&(v()||H<-.48)?H:0,At=Je||-Ve*Math.sin(ct),qt=Ve*(Je?1:Math.cos(ct)),St=(d?ue?15:6:l(ue?5.2:2.25,ue?4:2.5,Ye))/Math.max(1,Math.hypot(Fe,qt,At)),Dt=Math.cos(k),pi=Math.sin(k),nn=d?9:Ie?7:14;$=a($,(Dt*Fe+pi*qt)*St,nn,W),Y=a(Y,(Dt*qt-pi*Fe)*St,nn,W);const _n=_.x,An=_.z,Zn=Math.ceil(Math.hypot($,Y)*W/.075),Si=!d&&!Ie&&!he&&!re?_.y+.32:_.y;for(let mn=0;mn<Zn;mn++)Z($*W/Zn,Y*W/Zn,Si);const Rn=_.y,Mn=R;let Gn=!1;const Cn=oe(_.x,_.z);if(d){re=a(re,At*St,10,W);const mn=Math.max(Cn,m),Pn=Rn+re*W;_.y=o(Pn,mn,Math.max(70,mn)),Pn!==_.y&&(re=0),R=a(R,1.62,8,W),he=E=de=0}else if(Ie&&Cn<=m){const mn=r-Cn,Pn=l(1.54,.48,c(mn,h,h+.88)),Qi=Rn+R>r-.16?.68:.055;re=a(re,At?At*St:Qi,8,W);const B=Rn+R+re*W,ie=o(B,Cn+Pn,x);ie!==B&&(re=0),_.y=Math.max(Cn,ie-1.54),R=ie-_.y,he=E=de=0}else{const mn=Math.max(Cn,m);Ie&&(re=0),de>0&&he===0&&!Ie&&(re=6.8,de=0),de=Math.max(0,de-W),re<=0&&he===0&&Math.abs(Rn-mn)<=.45?(_.y=mn,Gn=!Ie):(_.y=Math.max(mn,Rn+(re-12*W)*W),re=_.y>mn?re-24*W:0),he=Math.max(0,_.y-mn),R=a(R,y()?1.54:1.62,8,W)}we(Rn,Mn);const Ei=Rn-_.y;Gn&&Math.abs(Ei)>.12&&(E+=Ei),E=a(o(E,-.35,.35),0,16,W);const On=Math.hypot(_.x-_n,_.z-An);if(d||y()||he>0)w=0;else{w+=On;const mn=ue?1.12:.76;w>=mn&&(w%=mn,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:g()>.02,sprint:ue}})))}ke+=On;const Bn=d||he>0?0:Math.min(1,On/Math.max(1e-5,W*5.2));b+=W*2.3+On*.85;const Ti=(Math.sin(b)*.02+Math.sin(b*.57)*.014)*c(_.y+R-r,.04,.22);He=a(He,y()?Ti:Math.sin(5*ke)*.035*Bn,18,W),qe()}function We(){return{position:_.toArray(),eye:R,stroke:b,stepOffset:E,yaw:k,pitch:H,targetYaw:q,targetPitch:X,distance:ke,bob:He,kick:ce,vx:$,vz:Y,vy:re,lift:he,jump:de,nativeCapture:se,playing:N,rideHeading:ee,flight:d,keys:[...A]}}function K(W){_.fromArray(W.position),d=W.flight??!1,pe=w=0,R=W.eye??1.62,b=W.stroke??0,E=W.stepOffset??0,{yaw:k,pitch:H,targetYaw:q,targetPitch:X,distance:ke,bob:He,kick:ce,vx:$,vz:Y,vy:re,lift:he,jump:de,nativeCapture:se,playing:N,rideHeading:ee}=W,A.clear();for(const Q of W.keys)A.add(Q);S.hidden=!Xe(),qe()}function ye(){d=Me=!1,w=0,ee=void 0,A.clear(),$=Y=re=he=de=ke=E=He=ce=b=0,_.set(0,Math.max(n(0,0),m),0),k=q=0,H=X=-.15,R=y()?1.54:1.62,pe=0,Re(0),qe()}return{position:_,update:_e,captured:Xe,walking:me,swimming:y,waterDepth:g,underwater:v,flying:()=>d,riding:()=>ee!==void 0,snapshot:We,restore:K,reset:ye,cast(){N&&(ce=.019)},dispose(W=!1){T.abort(),xe(),!W&&D()&&document.exitPointerLock(),S.remove()}}}const{sin:wo,cos:Lf,PI:Aa,hypot:If}=Math,{clamp:Ub}=Kn;function $c(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?Ub(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function Fb(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new O),u=(x,_)=>x*x+_*_<1e4&&e(x,_)>n+.14&&!t(x,_),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function h(x,_,g,d){if(!u(x,_))return!1;l[0].set(x,e(x,_),_);for(let w=1;w<=o;w++){const y=a==="circuit"?(w-1)*2*Aa/o:a==="slalom"?w===1?0:w%2?-.58:.58:.37*wo((w-1)*1.2),v=wo(g+y),R=Lf(g+y),b=l[w-1],E=w===1&&a!=="circuit"?4:d,P=l[w].set(b.x+E*v,0,b.z+E*R);if(!u(P.x,P.z))return!1;P.y=e(P.x,P.z);for(const T of[-c,c]){const z=P.x+R*T,N=P.z-v*T;if(!u(z,N)||Math.abs(e(z,N)-P.y)>.8)return!1}let A=b.y;for(let T=.21;T<E;T+=.21){const z=b.x+T*v,N=b.z+T*R,k=e(z,N);if(Math.abs(k-A)>.31||k<=n+.14||t(z,N))return!1;A=k}}return!0}const m=Math.atan2(r.x,r.z);for(const x of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const _ of[5.6,4.3,3.5])if(h(i.x,i.z,m+x*Aa/8,_))return l;f.sort(([x,_],[g,d])=>If(x-i.x,_-i.z)-If(g-i.x,d-i.z));for(const x of[5.6,4.3,3.5])for(const[_,g]of f)for(let d=0;d<16;d++)if(h(_,g,Aa*.5+d*Aa/8,x))return l;return[]}function kb(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new tt;u.name="Sun run";const f=new Tn({color:16755991}),h=new Tn({color:16776160}),m=new Tn({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),x=new Tn({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),_=new Ao(1,.055,8,56),g=new Ao(.97,.019,6,56),d=new Ao(1,.108,6,56),w=new qa(1),y=new tt;y.add(new ut(_,f),new ut(g,h),new ut(d,x));const v=new ut(_,m),R=new tt;for(const _e of[!0,!1]){const We=new ut(w,h);We.scale.set(_e?.105:.25,_e?.32:.085,.1),R.add(We)}y.add(R);const b=new un,E=new Hi(w,h,26);E.frustumCulled=!1;const P=new Hi(w,f,9);P.frustumCulled=!1,u.add(y,v,E,P);const A=document.createElement("div");A.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const T=document.createElement("div");T.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const z=document.createElement("span"),N=document.createElement("span");z.style.color="#ffe095",T.append(z,N);const k=document.createElement("div");k.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",A.append(T,k);let H;function q(){if(!(document.hidden||!window.AudioContext))try{H??=new AudioContext,H.state==="suspended"&&H.resume().catch(()=>{})}catch{}}function X(_e,We=0){if(!H||H.state!=="running")return;const K=H.currentTime+We,ye=H.createOscillator(),W=H.createGain();ye.frequency.value=329.63*2**(_e/12),W.gain.setValueAtTime(1e-4,K),W.gain.exponentialRampToValueAtTime(.085,K+.009),W.gain.exponentialRampToValueAtTime(1e-4,K+.42),ye.connect(W),W.connect(H.destination),ye.onended=()=>{ye.disconnect(),W.disconnect()},ye.start(K),ye.stop(K+.43)}let $=$c(!0),Y,re=!1,he=0;const de=_e=>a.toggleAttribute("data-racing",_e);let ke=[],He="idle",ce="",Me=0,ee=0,se=0,M=-10,Be=0,D;const Xe=_e=>Math.max(0,_e).toFixed(2)+"s",me={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},S=new O,V=new O;function xe(_e,We){const K=ke[We-1],ye=ke[We];_e.position.copy(ye),_e.position.y+=Math.max(1.1,$.radius),_e.rotation.y=Math.atan2(K.x-ye.x,K.z-ye.z),_e.scale.setScalar($.radius)}function ae(){const _e=ke[Be],We=ke[Be+1];xe(y,Be+1),v.visible=Be+1<$.count,v.visible&&xe(v,Be+2);for(let K=0;K<P.count;K++)V.lerpVectors(_e,We,(K+1)/(P.count+1)),b.position.set(V.x,i(V.x,V.z)+.15,V.z),b.rotation.set(0,y.rotation.y,0),b.scale.set(.045,.06,.135),b.updateMatrix(),P.setMatrixAt(K,b.matrix);P.instanceMatrix.needsUpdate=!0}function ze(){if(!(!ke.length||c()||l())){if(re){const[_e,We]=ke,K=Math.atan2(_e.x-We.x,_e.z-We.z);n.restore({...n.snapshot(),position:_e.toArray(),yaw:K,targetYaw:K,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}Se()}}function Se(){He="ready",ee=Be=se=0,M=-10,y.visible=P.visible=!0,E.visible=!1,ae(),de(!1),N.style.color="white",z.textContent=me[$.layout],N.textContent="Run through the gold ring to start",k.textContent=""}function $e(){D?.abort(),D=void 0,u.removeFromParent(),A.remove(),de(!1),He="idle",ke=[],Y=void 0,Be=ee=Me=0}function oe(_e,We){if(Y=_e,$=$c(_e),e.getWorldDirection(S),ke=We??Fb($,i,r,o,n.position,S),a.append(A),se=0,!ke.length){He="blocked",de(!1),u.removeFromParent(),z.textContent="No clear route",N.textContent="Try fewer rings",k.textContent="";return}ce="summer.run."+JSON.stringify([$,ke.map(W=>[W.x.toFixed(1),W.z.toFixed(1)])]);try{Me=Number(Bo.getItem(ce))||0}catch{Me=0}if(u.parent||s.add(u),Se(),D)return;D=new AbortController;const{signal:K}=D,ye=()=>{(re||He!=="ready")&&ze()};window.addEventListener("keydown",W=>{W.repeat||W.isComposing||W.ctrlKey||W.altKey||W.metaKey||W.defaultPrevented||W.target instanceof HTMLElement&&W.target.matches("textarea,input,[contenteditable=true]")||!re&&!n.captured()||(q(),W.code==="KeyR"&&ye())},{signal:K}),window.addEventListener("summer:walk",W=>{const Q=W.detail;Q?.code==="KeyR"&&Q.down&&ye(),Q?.down&&q()},{signal:K}),window.addEventListener("summer:restart",ze,{signal:K}),t.addEventListener("pointerdown",q,{signal:K})}function U(_e){He=_e?"expired":"finished",he=se,de(!1),y.visible=v.visible=P.visible=!1;const We=!_e&&(!Me||ee<Me);if(We){Me=ee;try{Bo.setItem(ce,String(Me))}catch{}}z.textContent=_e?"Time up":We?"Personal best":"Finished",N.textContent=Xe(ee),k.textContent=(Me&&!We?"Best "+Xe(Me)+" · ":"")+"R to retry",_e?(X(3),X(-2,.15)):(X(12,.09),X(16,.19),X(19,.3),X(24,.46))}function I(_e,We){return _e.layout===We.layout&&_e.count===We.count&&_e.seconds===We.seconds&&_e.radius===We.radius}function Z(_e){return _e.length&&_e.every((We,K)=>{if(r(We.x,We.z))return!1;if(K===0)return!0;for(let ye=.05;ye<1;ye+=.05)if(V.lerpVectors(_e[K-1],We,ye),r(V.x,V.z))return!1;return!0})}function pe(){if(ke.length)return{rules:$,route:ke,phase:He,index:Be,elapsed:ee,time:se,finishedAt:he,progress:z.textContent,guide:k.textContent}}function Re(_e,We){if(I($c(We),_e.rules)){if(!Z(_e.route))return oe(We);ke!==_e.route&&oe(We,_e.route),{phase:He,index:Be,elapsed:ee,time:se,finishedAt:he}=_e,He==="running"?(de(!0),z.textContent=_e.progress,ae()):(He==="finished"||He==="expired")&&(y.visible=v.visible=P.visible=!1,z.textContent=_e.progress,N.textContent=Xe(ee),k.textContent=_e.guide)}}function we(_e,We,K=!1){const ye=K!==re;if(re=K,!We){He!=="idle"&&$e();return}if(Y!==We){const fe=$c(We);I(fe,$)&&Z(ke)?Y=We:oe(We)}se+=_e;const W=l()||c()||!re&&(n.flying()||n.swimming());if(He==="blocked"){A.hidden=W||se>5;return}if(ye){if(re&&!c())ze();else if(Se(),!re&&!_e)return}if(W){A.hidden=!0,He==="running"&&!l()&&Se(),de(!1);return}if((He==="expired"||He==="finished")&&!re&&se-he>5&&(Se(),se=12),He==="running"&&!a.hasAttribute("data-racing")&&de(!0),A.hidden=!1,He==="running"||He==="ready"){if(R.rotation.z=se*.84,R.position.y=.09*wo(se*3),x.opacity=.23+.08*Lf(se*4),He==="running"){ee+=_e;const Ne=$.seconds-ee;if(N.textContent=Xe($.seconds?Ne:ee),N.style.color=$.seconds&&Ne<3?"#ffb99b":"white",$.seconds&&Ne<=0){U(!0);return}}const fe=ke[Be+1],Fe=fe.x-n.position.x,Ve=fe.z-n.position.z,Ke=If(Fe,Ve);e.getWorldDirection(S);const j=Math.atan2(S.x*Ve-S.z*Fe,S.x*Fe+S.z*Ve);He==="ready"&&!re&&se>9&&(Ke>6||Math.abs(j)>1)&&(A.hidden=!0),Math.abs(j)>.78?k.textContent=j<0?"← Turn left":"Turn right →":He==="running"?k.textContent="Shift to sprint · R to retry":k.textContent="WASD to move · Shift to sprint"+(Me?" · Best "+Xe(Me):""),Ke<=$.radius*.92&&Math.abs(n.position.y-fe.y)<1.6&&(M=se,E.position.copy(y.position),E.rotation.copy(y.rotation),X([0,2,4,7,9,12,14,16][Be%8]),n.cast(),He="running",de(!0),z.textContent=++Be+" / "+$.count,N.textContent=Xe($.seconds?$.seconds-ee:ee),Be===$.count?U(!1):ae())}const Q=se-M;if(E.visible=Q<.54,E.visible){const fe=Q/.54;for(let Fe=0;Fe<E.count;Fe++){const Ve=Fe*Aa*2/E.count,Ke=$.radius*(.8+fe*(.8+.3*wo(Fe*3)));b.position.set(Lf(Ve)*Ke,wo(Ve)*Ke-fe*fe*.7,wo(Fe)*fe),b.rotation.set(fe,Ve,Ve+fe),b.scale.set(.17,.035,.06).multiplyScalar(1-fe),b.updateMatrix(),E.setMatrixAt(Fe,b.matrix)}E.instanceMatrix.needsUpdate=!0}}function qe(){$e(),H&&H.close().catch(()=>{}),E.dispose(),P.dispose();for(const _e of[_,g,d,w,h,f,m,x])_e.dispose()}function Oe(){return{phase:He,gate:Be,total:$.count,elapsed:ee,best:Me}}return{update:we,state:Oe,save:pe,resume:Re,dispose:qe}}const wa=new O;function Di(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;wa.copy(e),wa[n]=0,wa.normalize();const l=.5*o/(o+a),u=1-wa.angleTo(s)/c;return Math.sign(wa[t])===1?u*l:a/(o+a)+l+l*(1-u)}class zb extends Bs{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new O,c=new O,l=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,m=u.length/6,x=new O,_=.5/i;for(let g=0,d=0;g<u.length;g+=3,d+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*r,u[g+1]=l.y*Math.sign(a.y)+c.y*r,u[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),h[d+0]=Di(x,c,"z","y",r,n),h[d+1]=1-Di(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),h[d+0]=1-Di(x,c,"z","y",r,n),h[d+1]=1-Di(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),h[d+0]=1-Di(x,c,"x","z",r,e),h[d+1]=Di(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),h[d+0]=1-Di(x,c,"x","z",r,e),h[d+1]=1-Di(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),h[d+0]=1-Di(x,c,"x","y",r,e),h[d+1]=1-Di(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),h[d+0]=Di(x,c,"x","y",r,e),h[d+1]=1-Di(x,c,"y","x",r,t);break}}}const Fp={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},Df=Math.PI/180;function Ob([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new zb(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new Go(.5,20,12):new Bi(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:h,normal:m,uv:x}=f.attributes,_=new gt(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),g=new Float32Array(h.count*3),d=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let w=0;w<h.count;w++){let y=x.getX(w),v=x.getY(w);if(u){const b=Math.floor(w*3/h.count),E=b===0?o:i,P=b===1?o:r;y*=E/l,v*=P/l,a==="planks"&&P>E&&([y,v]=[v,-y])}else s!=="ball"&&Math.abs(m.getY(w))>.9999?(y*=i/l,v*=o/l):(y*=d,v*=r/l);x.setXY(w,y+e*.317,v+n*.413);const R=.88+.12*(h.getY(w)/r+.5);g[3*w]=_.r*R,g[3*w+1]=_.g*R,g[3*w+2]=_.b*R}return f.setAttribute("color",new pn(g,3)),f.clearGroups(),f.rotateY(c*Df).translate(e,t,n)}function Bb(s){const e=new tt;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new tt;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(Fp,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(Ob(a,c==="paint"?1:Fp[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Fn({roughness:.7}):hb(a);l.vertexColors=!0;const u=new ut(c.length===1?c[0]:hM(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return Nf.delete(s),e}function Hb(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const h=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:h,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*Df),cos:Math.cos(u*Df)})}return{radius:e,bodies:t}}const Nf=new WeakMap;function W0(s){let e=Nf.get(s);return e||(e=Hb(s),Nf.set(s,e)),e}function Vb(s){return W0(s).radius}function Gb(s,e,t,n,i=0,r=1.62){for(const o of W0(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const w=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-w*w))}const u=e-o.x,f=t-o.z,{sin:h,cos:m}=o,x=o.a*l,_=o.b*l,g=Math.abs(u*m-f*h),d=Math.abs(u*h+f*m);if(!(g>x+n||d>_+n)){if(o.box){if(g<=x&&d<=_||Math.max(0,g-x)**2+Math.max(0,d-_)**2<n*n)return!0}else if(x===_){if(g*g+d*d<=(x+n)**2)return!0}else if((g/(x+n))**2+(d/(_+n))**2<=1)return!0}}return!1}function Wb(s,e,t,n,i=-.75,r){const o=db(),a=new Map;new O,new O,new O,new O,new O;const c=new Mx;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(g,d,w,y,v=!1){let R=1/0,b=-1/0;const E=v?12:2;for(let T=-E;T<=E;T++){const z=2.76*T/E;for(let N=-E;N<=E;N++){const k=2.15*N/E,H=t(g+y*z+w*k,d-w*z+y*k);R=Math.min(R,H),b=Math.max(b,H)}}const P=t(g+3.14*w,d+3.14*y),A=Math.max(P,b-.2);return{lo:R,hi:b,entry:P,base:A}}function h(g,d,w=d){}function m(g){g.removeFromParent(),g.traverse(d=>{if(d instanceof ut){d.geometry.dispose();for(const w of[d.material].flat())w.dispose()}})}function x(g,d,w,y){if(g!=="bridge"&&g!=="house"&&g!=="tower")return{y:g==="water"||g==="boat"?i:t(d,w),depth:0,drop:0};const v=Math.sin(y),R=Math.cos(y),{lo:b,hi:E,base:P,entry:A}=f(d,w,v,R,!0);let T=P,z=b;if(g==="bridge"){const N=[-5,5].map(k=>t(d+k*v,w+k*R));T=Math.max(i+.06,...N.map(k=>k-.11)),z=Math.min(...N);for(const k of[-1.48,1.48])for(const H of[-5.39,-4.61,4.61,5.39])z=Math.min(z,t(d+k*R+H*v,w-k*v+H*R))}else g==="tower"&&(T=Math.max(t(d,w),E-.5));return{y:T,depth:T-z,drop:P-A}}function _(g=[],d=!0){if(!Array.isArray(g))return;const w=new Set;for(const v of g){if(!(v?.kind==="prop"?Array.isArray(v.pieces)&&v.pieces.length&&v.pieces.every(b=>Array.isArray(b)&&["box","ball","cylinder","cone"].includes(b[0])&&b.length>=8&&b.slice(1,7).every(Number.isFinite)&&Math.min(b[4],b[5],b[6])>0&&typeof b[7]=="string"&&Number.isFinite(b[8]??0)):["house","tower","bridge"].includes(v?.kind))||!v.id||w.has(v.id)||![v.x,v.z,v.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");w.add(v.id)}const y=new Set(a.keys());for(const v of g){y.delete(v.id);const R=JSON.stringify(v),b=a.get(v.id);if(b?.key===R)continue;const E=JSON.stringify([v.kind,v.x,v.z,v.yaw,v.color,v.pieces,v.anchor]);if(b?.structure===E){Cb(b.group,v.style,v.finishes),Object.assign(b.group.userData,{style:v.style,finishes:v.finishes}),d&&n.build(b.group),b.key=R;continue}const{x:P,z:A}=v,T=v.yaw??0,z=v.kind==="prop"?v.pieces:void 0,{y:N,depth:k,drop:H}=x(z&&v.anchor==="water"?"water":v.kind,P,A,T),q=z?Bb(z):Pb(v.kind,v.color,v.style,v.finishes,k,H);q.userData.summerPart=v.kind,q.userData.summerLevelId=v.id,Object.assign(q.userData,{style:v.style,finishes:v.finishes,stepDrop:H}),z&&(q.userData.pieces=z,q.userData.radius=Math.max(.6,Vb(z)+.28)),q.position.set(P,N,A),q.rotation.y=T,b&&m(b.group),s.add(q),a.set(v.id,{key:R,structure:E,group:q}),d&&n.build(q)}for(const v of y)m(a.get(v).group),a.delete(v)}return{sync:_,look:h,foundation:x,target:()=>l,baseHeight:(g,d,w,y=0)=>x(g,d,w,y).y,ids:()=>[...a.keys()],object:g=>a.get(g)?.group,floor(g,d,w){let y;for(const{group:v}of a.values()){const R=g-v.position.x,b=d-v.position.z;if(R*R+b*b>36)continue;const E=Math.sin(v.rotation.y),P=Math.cos(v.rotation.y),A=w===void 0?void 0:w-v.position.y,T=Rb(v.name,R*P-b*E,R*E+b*P,v.userData.stepDrop,A);T!==void 0&&(y=Math.max(y??-1/0,v.position.y+T))}return y},update(g){let d=!1;for(const{group:w}of a.values())Tb(w,e.position,g)&&(d=!0);return d},blocks(g,d,w,y){for(const{group:v}of a.values()){const R=g-v.position.x,b=d-v.position.z;if(R*R+b*b>(v.userData.radius??6)**2)continue;const E=Math.sin(v.rotation.y),P=Math.cos(v.rotation.y),A=w===void 0?void 0:w-v.position.y;if(v.userData.pieces){if(Gb(v.userData.pieces,R*P-b*E,R*E+b*P,.28,A,y))return!0}else if(Ab(v.name,R*P-b*E,R*E+b*P,.28,v,A,y))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:g}of a.values())m(g)}}}const Xb=!1,qb=!1,Yb="day",jb=[],$b={rings:Xb,swing:qb,mood:Yb,builds:jb};document.documentElement.dataset.summerSketch="true";const{view:yn,part:$n,commit:kp,current:zp}=fM(),{scene:Wn,renderer:xo,canvas:ir,camera:ti}=yn,Kc=$n("sound",Ib,ir.parentElement),vo="levels/main.level.json",Op=jM,Bp=void 0;if(Op!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),Kc.update(a,!0),n.update(yn.time+=o,o,a||!n.building())},e=function(o){if(!zp())return;yn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=$n("game",ZM,Op,yn),n=$n("gameCompanion",Up,Wn,ti,void 0,void 0,!1);yn.ground=()=>0,yn.collisions=()=>!1,xo.shadowMap.enabled=xo.shadowMap.autoUpdate=!0;const i=kp(void 0,{activeScene:vo,getState:()=>({game:t.state(),eye:ti.position.toArray(),direction:ti.getWorldDirection(new O).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),Kc.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:h.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:x.save(),race:m.save()}},e=function(E){c.restore(E.boat),l.restore(E.rowing);const P=E.relay&&!d.swing?E.relay.home:E.player;h.restore({...P,keys:[],playing:!1,nativeCapture:yn.nativeCapture}),d.swing&&E.relay&&x.resume(E.relay),!d.swing&&d.rings&&E.race&&m.resume(E.race,d.rings)},t=function(E,P){const A=yn.time+=E;h.update(E,P,c.control),x.update(E,P,d.swing),f.update(E)&&(xo.shadowMap.needsUpdate=!0),f.look(A,P||h.captured()||h.walking(),h.captured()),g.update(P),Kc.update(P),m.update(E,!d.swing&&d.rings,P),i.update(A),o.update(A),u.update(A,E,P),c.update(A,P),l.update(A,E,P,h.position,d.rowing),_.update(P,d.mood),r.update(ti.position),a.update(A);const T=new Set(d.builds?.map(H=>H.id)??[]),z=new Set([]);if(Bp?.previousLevel!==d.activeScene||!T.equals(z)||Bp?.irrigationCached===!1){d.irrigation={};for(const H of d.builds??[])if(H.kind==="plot"&&H.x!==void 0&&H.z!==void 0){const X=Math.hypot(H.x,H.z)<30&&Math.abs((H.y??0)-w)<5;d.irrigation[H.id]=X;const $=f.object(H.id);$&&($.traverse(Y=>{Y.userData&&Y.userData.waterDrop&&(Y.userData.waterDrop.visible=X),Y.userData&&Y.userData.glowMat&&(Y.material.opacity=X?1:.7,Y.material.needsUpdate=!0)}),H.watered=X)}}},n=function(E){if(!zp())return;yn.frame=requestAnimationFrame(n);const P=v.getMode()==="play";if(!P&&!h.captured()&&!h.walking()&&E>b&&E-b<32.333333333333336)return;const A=Math.min(.06,(E-b)/1e3);b=E,P||t(A,!1),v.tick(A,T=>t(T,!0))};yn.parts.has("game")&&(ti.copy(new Vn(68,ti.aspect,.08,1200),!1),Wn.background=Wn.environment=Wn.fog=null);const i=$n("mountains",rb,Wn),r=$n("valley",QM,Wn,xo),o=$n("grass",vb,Wn,r.ground),a=$n("water",ob,Wn,xo,ti),c=$n("boat",mb,Wn,a.level,ir.parentElement,r.ground,yn.blocks),l=$n("rowingChallenge",lb,Wn,ir.parentElement,a.level,c),u=$n("summer",Up,Wn,ti,r.ground,r.avoidance),f=$n("site",Wb,Wn,ti,r.ground,u,a.level,r.clearSite);yn.ground=(E,P,A)=>f.floor(E,P,A)??r.ground(E,P);const h=$n("player",Nb,Wn,ti,ir,yn.support,yn.blocks,a.level),m=$n("pulse",kb,Wn,ti,ir,h,yn.support,yn.blocks,a.level),x=$n("swing",Sb,Wn,ti,ir,h),_=$n("direction",Mb,Wn,ir),g=$n("hand",Lb,Wn,ti,ir,f,yn.place,yn.finish);let d=$b;const w=-.75;f.sync(d.builds,!1),d.irrigation=d.irrigation??{};let y;yn.bridge?.getMode()==="play"&&(y=s());const v=kp(h,{activeScene:vo,getState:()=>({swimming:h.swimming(),underwater:h.underwater(),flying:h.flying(),swing:x.state(),mood:_.state(),rowing:l.state(),race:m.state(),player:h.position.toArray(),boat:c.state(),rings:d.rings,builds:f.ids(),eye:ti.position.toArray(),direction:ti.getWorldDirection(new O).toArray(),target:f.target()}),setMode(E){const P=E==="play";Kc.update(P),g.update(P),P&&(y&&(m.update(0,!d.swing&&d.rings,!1),x.update(0,!1,d.swing)),y??=s(),c.reset(),l.reset(),h.reset()),m.update(0,!d.swing&&d.rings,P),x.update(0,P,d.swing),P||(h.update(0,!1),y&&(e(y),y=void 0),f.look(yn.time,!1))},loadScene:R},u.build,t);window.addEventListener("summer:water-plot",E=>{const P=d.builds?.filter(A=>A.kind==="plot")??[];for(const A of P){d.irrigation||(d.irrigation={}),d.irrigation[A.id]=!0;const T=f.object(A.id);T&&T.traverse(z=>{z instanceof ut&&(z.userData&&z.userData.glowMat&&(z.userData.glowMat.opacity=1),z.material&&(z.material.needsUpdate=!0))})}});async function R(E){const P=++yn.levelVersion;if(E.replace(/^\.\//,"")!==vo)throw new Error("Unknown level "+E);const A=await fetch("./"+vo,{cache:"no-store"});if(!A.ok)throw new Error("Cannot load "+vo);const T=await A.json();if(P===yn.levelVersion){if(!Array.isArray(T?.builds))throw new Error("Incomplete level. Kept the current world.");if(yn.options.loadScene!==R)return yn.options.loadScene?.(vo);f.sync(T.builds),xo.shadowMap.needsUpdate=!0,d=T}}let b=performance.now();n(b)}document.querySelector("#summer-loader")?.remove();const Kb=document.getElementById("loader-overlay"),Zb=document.getElementById("loader-percent");document.getElementById("loader-subtext");const Jb=document.getElementById("loader-progress-fill");setTimeout(()=>{Kb.classList.add("is-hidden")},1e3);let Sa=0;const Qb=setInterval(()=>{Sa+=Math.random()*15,Sa>=95&&(Sa=95,clearInterval(Qb)),Zb.textContent=Math.round(Sa)+"%",Jb.style.width=Sa+"%"},200);
