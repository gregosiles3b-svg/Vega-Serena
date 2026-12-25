(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vf="172",$0=0,Th=1,Z0=2,_p=1,yp=2,Ts=3,ls=0,ti=1,yi=2,tr=0,uo=1,ba=2,Ah=3,Rh=4,J0=5,mr=100,Q0=101,em=102,tm=103,nm=104,im=200,sm=201,rm=202,om=203,xu=204,vu=205,am=206,cm=207,lm=208,um=209,fm=210,hm=211,dm=212,pm=213,mm=214,_u=0,yu=1,Mu=2,xo=3,bu=4,wu=5,Su=6,Eu=7,Mp=0,gm=1,xm=2,nr=0,vm=1,_m=2,ym=3,Mm=4,bm=5,wm=6,Sm=7,Tu="attached",Em="detached",bp=300,vo=301,_o=302,Au=303,Ru=304,$c=306,us=1e3,Qs=1001,Xc=1002,ni=1003,wp=1004,da=1005,ci=1006,Fc=1007,Rs=1008,fs=1009,Sp=1010,Ep=1011,wa=1012,_f=1013,yr=1014,$i=1015,Ro=1016,yf=1017,Mf=1018,yo=1020,Tp=35902,Ap=1021,Rp=1022,Di=1023,Cp=1024,Pp=1025,fo=1026,Mo=1027,Zc=1028,bf=1029,Lp=1030,wf=1031,Sf=1033,Oc=33776,kc=33777,zc=33778,Bc=33779,Cu=35840,Pu=35841,Lu=35842,Iu=35843,Du=36196,Nu=37492,Uu=37496,Fu=37808,Ou=37809,ku=37810,zu=37811,Bu=37812,Hu=37813,Vu=37814,Gu=37815,Wu=37816,Xu=37817,qu=37818,Yu=37819,ju=37820,Ku=37821,Hc=36492,$u=36494,Zu=36495,Ip=36283,Ju=36284,Qu=36285,ef=36286,Sa=2300,Ea=2301,Sl=2302,Ch=2400,Ph=2401,Lh=2402,Tm=2500,Am=0,Dp=1,tf=2,Rm=3200,Cm=3201,Np=0,Pm=1,Js="",Mn="srgb",ii="srgb-linear",qc="linear",on="srgb",Ur=7680,Ih=519,Lm=512,Im=513,Dm=514,Up=515,Nm=516,Um=517,Fm=518,Om=519,nf=35044,km=35048,Dh="300 es",Cs=2e3,Yc=2001;class Co{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nh=1234567;const ga=Math.PI/180,bo=180/Math.PI;function Ni(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function It(s,e,t){return Math.max(e,Math.min(t,s))}function Ef(s,e){return(s%e+e)%e}function zm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Bm(s,e,t){return s!==e?(t-s)/(e-s):0}function xa(s,e,t){return(1-t)*s+t*e}function Hm(s,e,t,n){return xa(s,e,1-Math.exp(-t*n))}function Vm(s,e=1){return e-Math.abs(Ef(s,e*2)-e)}function Gm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Wm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Xm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function qm(s,e){return s+Math.random()*(e-s)}function Ym(s){return s*(.5-Math.random())}function jm(s){s!==void 0&&(Nh=s);let e=Nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Km(s){return s*ga}function $m(s){return s*bo}function Zm(s){return(s&s-1)===0&&s!==0}function Jm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Qm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function eg(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*x,c*p,a*l);break;case"YXY":s.set(c*p,a*u,c*x,a*l);break;case"ZYZ":s.set(c*x,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ki(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Xn={DEG2RAD:ga,RAD2DEG:bo,generateUUID:Ni,clamp:It,euclideanModulo:Ef,mapLinear:zm,inverseLerp:Bm,lerp:xa,damp:Hm,pingpong:Vm,smoothstep:Gm,smootherstep:Wm,randInt:Xm,randFloat:qm,randFloatSpread:Ym,seededRandom:jm,degToRad:Km,radToDeg:$m,isPowerOfTwo:Zm,ceilPowerOfTwo:Jm,floorPowerOfTwo:Qm,setQuaternionFromProperEuler:eg,normalize:tn,denormalize:Ki};class $e{constructor(e=0,t=0){$e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pt{constructor(e,t,n,i,r,o,a,c,l){Pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],y=i[0],m=i[3],d=i[6],w=i[1],_=i[4],v=i[7],R=i[2],b=i[5],E=i[8];return r[0]=o*y+a*w+c*R,r[3]=o*m+a*_+c*b,r[6]=o*d+a*v+c*E,r[1]=l*y+u*w+f*R,r[4]=l*m+u*_+f*b,r[7]=l*d+u*v+f*E,r[2]=h*y+p*w+x*R,r[5]=h*m+p*_+x*b,r[8]=h*d+p*v+x*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,p=l*r-o*c,x=t*f+n*h+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/x;return e[0]=f*y,e[1]=(i*l-u*n)*y,e[2]=(a*n-i*o)*y,e[3]=h*y,e[4]=(u*t-i*c)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const El=new Pt;function Fp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tg(){const s=Ta("canvas");return s.style.display="block",s}const Uh={};function ro(s){s in Uh||(Uh[s]=!0,console.warn(s))}function ng(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ig(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sg(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Fh=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){const s={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===on&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===on&&(i.r=ho(i.r),i.g=ho(i.g),i.b=ho(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Js?qc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ii]:{primaries:e,whitePoint:n,transfer:qc,toXYZ:Fh,fromXYZ:Oh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:on,toXYZ:Fh,fromXYZ:Oh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),s}const Wt=rg();function Ps(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ho(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Fr;class og{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fr===void 0&&(Fr=Ta("canvas")),Fr.width=e.width,Fr.height=e.height;const n=Fr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ta("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ps(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ps(t[n]/255)*255):t[n]=Ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ag=0;class Op{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Tl(i[o].image)):r.push(Tl(i[o]))}else r=Tl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Tl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?og.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cg=0;class vn extends Co{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,n=Qs,i=Qs,r=ci,o=Rs,a=Di,c=fs,l=vn.DEFAULT_ANISOTROPY,u=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ni(),this.name="",this.source=new Op(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case Qs:e.x=e.x<0?0:1;break;case Xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case Qs:e.y=e.y<0?0:1;break;case Xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=bp;vn.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,n=0,i=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],x=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,v=(p+1)/2,R=(d+1)/2,b=(u+h)/4,E=(f+y)/4,C=(x+m)/4;return _>v&&_>R?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=E/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=C/r),this.set(n,i,r,t),this}let w=Math.sqrt((m-x)*(m-x)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(f-y)/w,this.z=(h-u)/w,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lg extends Co{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new vn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Op(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sr extends lg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class kp extends vn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ni,this.minFilter=ni,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ug extends vn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ni,this.minFilter=ni,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hs{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],p=r[o+1],x=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=x,e[t+3]=y;return}if(f!==y||c!==h||l!==p||u!==x){let m=1-a;const d=c*h+l*p+u*x+f*y,w=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){const R=Math.sqrt(_),b=Math.atan2(R,d*w);m=Math.sin(m*b)/R,a=Math.sin(a*b)/R}const v=a*w;if(c=c*m+h*v,l=l*m+p*v,u=u*m+x*v,f=f*m+y*v,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=R,l*=R,u*=R,f*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],h=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+u*f+c*p-l*h,e[t+1]=c*x+u*h+l*f-a*p,e[t+2]=l*x+u*p+a*h-c*f,e[t+3]=u*x-a*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),h=c(n/2),p=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"YZX":this._x=h*u*f+l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f-h*p*x;break;case"XZY":this._x=h*u*f-l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Al=new z,kh=new hs;class An{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),tc.subVectors(this.max,jo),Or.subVectors(e.a,jo),kr.subVectors(e.b,jo),zr.subVectors(e.c,jo),zs.subVectors(kr,Or),Bs.subVectors(zr,kr),or.subVectors(Or,zr);let t=[0,-zs.z,zs.y,0,-Bs.z,Bs.y,0,-or.z,or.y,zs.z,0,-zs.x,Bs.z,0,-Bs.x,or.z,0,-or.x,-zs.y,zs.x,0,-Bs.y,Bs.x,0,-or.y,or.x,0];return!Rl(t,Or,kr,zr,tc)||(t=[1,0,0,0,1,0,0,0,1],!Rl(t,Or,kr,zr,tc))?!1:(nc.crossVectors(zs,Bs),t=[nc.x,nc.y,nc.z],Rl(t,Or,kr,zr,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ys),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ys=[new z,new z,new z,new z,new z,new z,new z,new z],Wi=new z,ec=new An,Or=new z,kr=new z,zr=new z,zs=new z,Bs=new z,or=new z,jo=new z,tc=new z,nc=new z,ar=new z;function Rl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ar.fromArray(s,r);const a=i.x*Math.abs(ar.x)+i.y*Math.abs(ar.y)+i.z*Math.abs(ar.z),c=e.dot(ar),l=t.dot(ar),u=n.dot(ar);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const fg=new An,Ko=new z,Cl=new z;class Ji{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);const t=Ko.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ko,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(Cl)),this.expandByPoint(Ko.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ms=new z,Pl=new z,ic=new z,Hs=new z,Ll=new z,sc=new z,Il=new z;class Mr{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Pl.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),Hs.copy(this.origin).sub(Pl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ic),a=Hs.dot(this.direction),c=-Hs.dot(ic),l=Hs.lengthSq(),u=Math.abs(1-o*o);let f,h,p,x;if(u>0)if(f=o*c-a,h=o*a-c,x=r*u,f>=0)if(h>=-x)if(h<=x){const y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Pl).addScaledVector(ic,h),p}intersectSphere(e,t){Ms.subVectors(e.center,this.origin);const n=Ms.dot(this.direction),i=Ms.dot(Ms)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,n,i,r){Ll.subVectors(t,e),sc.subVectors(n,e),Il.crossVectors(Ll,sc);let o=this.direction.dot(Il),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hs.subVectors(this.origin,e);const c=a*this.direction.dot(sc.crossVectors(Hs,sc));if(c<0)return null;const l=a*this.direction.dot(Ll.cross(Hs));if(l<0||c+l>o)return null;const u=-a*Hs.dot(Il);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,n,i,r,o,a,c,l,u,f,h,p,x,y,m){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,h,p,x,y,m)}set(e,t,n,i,r,o,a,c,l,u,f,h,p,x,y,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,p=o*f,x=a*u,y=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+x*l,t[5]=h-y*l,t[9]=-a*c,t[2]=y-h*l,t[6]=x+p*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,p=c*f,x=l*u,y=l*f;t[0]=h+y*a,t[4]=x*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=y+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,p=c*f,x=l*u,y=l*f;t[0]=h-y*a,t[4]=-o*f,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,p=o*f,x=a*u,y=a*f;t[0]=c*u,t[4]=x*l-p,t[8]=h*l+y,t[1]=c*f,t[5]=y*l+h,t[9]=p*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,p=o*l,x=a*c,y=a*l;t[0]=c*u,t[4]=y-h*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+x,t[10]=h-y*f}else if(e.order==="XZY"){const h=o*c,p=o*l,x=a*c,y=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+y,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,dg)}lookAt(e,t,n){const i=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Vs.crossVectors(n,xi),Vs.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Vs.crossVectors(n,xi)),Vs.normalize(),rc.crossVectors(xi,Vs),i[0]=Vs.x,i[4]=rc.x,i[8]=xi.x,i[1]=Vs.y,i[5]=rc.y,i[9]=xi.y,i[2]=Vs.z,i[6]=rc.z,i[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],y=n[6],m=n[10],d=n[14],w=n[3],_=n[7],v=n[11],R=n[15],b=i[0],E=i[4],C=i[8],A=i[12],T=i[1],F=i[5],D=i[9],U=i[13],B=i[2],q=i[6],X=i[10],Z=i[14],K=i[3],oe=i[7],fe=i[11],ge=i[15];return r[0]=o*b+a*T+c*B+l*K,r[4]=o*E+a*F+c*q+l*oe,r[8]=o*C+a*D+c*X+l*fe,r[12]=o*A+a*U+c*Z+l*ge,r[1]=u*b+f*T+h*B+p*K,r[5]=u*E+f*F+h*q+p*oe,r[9]=u*C+f*D+h*X+p*fe,r[13]=u*A+f*U+h*Z+p*ge,r[2]=x*b+y*T+m*B+d*K,r[6]=x*E+y*F+m*q+d*oe,r[10]=x*C+y*D+m*X+d*fe,r[14]=x*A+y*U+m*Z+d*ge,r[3]=w*b+_*T+v*B+R*K,r[7]=w*E+_*F+v*q+R*oe,r[11]=w*C+_*D+v*X+R*fe,r[15]=w*A+_*U+v*Z+R*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],y=e[7],m=e[11],d=e[15];return x*(+r*c*f-i*l*f-r*a*h+n*l*h+i*a*p-n*c*p)+y*(+t*c*p-t*l*h+r*o*h-i*o*p+i*l*u-r*c*u)+m*(+t*l*f-t*a*p-r*o*f+n*o*p+r*a*u-n*l*u)+d*(-i*a*u-t*c*f+t*a*h+i*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],y=e[13],m=e[14],d=e[15],w=f*m*l-y*h*l+y*c*p-a*m*p-f*c*d+a*h*d,_=x*h*l-u*m*l-x*c*p+o*m*p+u*c*d-o*h*d,v=u*y*l-x*f*l+x*a*p-o*y*p-u*a*d+o*f*d,R=x*f*c-u*y*c-x*a*h+o*y*h+u*a*m-o*f*m,b=t*w+n*_+i*v+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=w*E,e[1]=(y*h*r-f*m*r-y*i*p+n*m*p+f*i*d-n*h*d)*E,e[2]=(a*m*r-y*c*r+y*i*l-n*m*l-a*i*d+n*c*d)*E,e[3]=(f*c*r-a*h*r-f*i*l+n*h*l+a*i*p-n*c*p)*E,e[4]=_*E,e[5]=(u*m*r-x*h*r+x*i*p-t*m*p-u*i*d+t*h*d)*E,e[6]=(x*c*r-o*m*r-x*i*l+t*m*l+o*i*d-t*c*d)*E,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*p+t*c*p)*E,e[8]=v*E,e[9]=(x*f*r-u*y*r-x*n*p+t*y*p+u*n*d-t*f*d)*E,e[10]=(o*y*r-x*a*r+x*n*l-t*y*l-o*n*d+t*a*d)*E,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*p-t*a*p)*E,e[12]=R*E,e[13]=(u*y*i-x*f*i+x*n*h-t*y*h-u*n*m+t*f*m)*E,e[14]=(x*a*i-o*y*i-x*n*c+t*y*c+o*n*m-t*a*m)*E,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*h+t*a*h)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,p=r*u,x=r*f,y=o*u,m=o*f,d=a*f,w=c*l,_=c*u,v=c*f,R=n.x,b=n.y,E=n.z;return i[0]=(1-(y+d))*R,i[1]=(p+v)*R,i[2]=(x-_)*R,i[3]=0,i[4]=(p-v)*b,i[5]=(1-(h+d))*b,i[6]=(m+w)*b,i[7]=0,i[8]=(x+_)*E,i[9]=(m-w)*E,i[10]=(1-(h+y))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Br.set(i[0],i[1],i[2]).length();const o=Br.set(i[4],i[5],i[6]).length(),a=Br.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Xi.copy(this);const l=1/r,u=1/o,f=1/a;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=f,Xi.elements[9]*=f,Xi.elements[10]*=f,t.setFromRotationMatrix(Xi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Cs){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let p,x;if(a===Cs)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yc)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Cs){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),h=(t+e)*l,p=(n+i)*u;let x,y;if(a===Cs)x=(o+r)*f,y=-2*f;else if(a===Yc)x=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Br=new z,Xi=new mt,hg=new z(0,0,0),dg=new z(1,1,1),Vs=new z,rc=new z,xi=new z,zh=new mt,Bh=new hs;class Zi{constructor(e=0,t=0,n=0,i=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class Tf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pg=0;const Hh=new z,Hr=new hs,bs=new mt,oc=new z,$o=new z,mg=new z,gg=new hs,Vh=new z(1,0,0),Gh=new z(0,1,0),Wh=new z(0,0,1),Xh={type:"added"},xg={type:"removed"},Vr={type:"childadded",child:null},Dl={type:"childremoved",child:null};class sn extends Co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new z,t=new Zi,n=new hs,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new Pt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(Vh,e)}rotateY(e){return this.rotateOnAxis(Gh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Hh.copy(e).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vh,e)}translateY(e){return this.translateOnAxis(Gh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oc.copy(e):oc.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt($o,oc,this.up):bs.lookAt(oc,$o,this.up),this.quaternion.setFromRotationMatrix(bs),i&&(bs.extractRotation(i.matrixWorld),Hr.setFromRotationMatrix(bs),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}sn.DEFAULT_UP=new z(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qi=new z,ws=new z,Nl=new z,Ss=new z,Gr=new z,Wr=new z,qh=new z,Ul=new z,Fl=new z,Ol=new z,kl=new zt,zl=new zt,Bl=new zt;class Mi{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),qi.subVectors(e,t),i.cross(qi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){qi.subVectors(i,t),ws.subVectors(n,t),Nl.subVectors(e,t);const o=qi.dot(qi),a=qi.dot(ws),c=qi.dot(Nl),l=ws.dot(ws),u=ws.dot(Nl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(l*c-a*u)*h,x=(o*u-a*c)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ss.x),c.addScaledVector(o,Ss.y),c.addScaledVector(a,Ss.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return kl.setScalar(0),zl.setScalar(0),Bl.setScalar(0),kl.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(kl,r.x),o.addScaledVector(zl,r.y),o.addScaledVector(Bl,r.z),o}static isFrontFacing(e,t,n,i){return qi.subVectors(n,t),ws.subVectors(e,t),qi.cross(ws).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),qi.cross(ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Mi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Gr.subVectors(i,n),Wr.subVectors(r,n),Ul.subVectors(e,n);const c=Gr.dot(Ul),l=Wr.dot(Ul);if(c<=0&&l<=0)return t.copy(n);Fl.subVectors(e,i);const u=Gr.dot(Fl),f=Wr.dot(Fl);if(u>=0&&f<=u)return t.copy(i);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Gr,o);Ol.subVectors(e,r);const p=Gr.dot(Ol),x=Wr.dot(Ol);if(x>=0&&p<=x)return t.copy(r);const y=p*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Wr,a);const m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return qh.subVectors(r,i),a=(f-u)/(f-u+(p-x)),t.copy(i).addScaledVector(qh,a);const d=1/(m+y+h);return o=y*d,a=h*d,t.copy(n).addScaledVector(Gr,o).addScaledVector(Wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},ac={h:0,s:0,l:0};function Hl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Wt.workingColorSpace){if(e=Ef(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Hl(o,r,e+1/3),this.g=Hl(o,r,e),this.b=Hl(o,r,e-1/3)}return Wt.toWorkingColorSpace(this,i),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const n=zp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return Wt.fromWorkingColorSpace(Gn.copy(this),e),Math.round(It(Gn.r*255,0,255))*65536+Math.round(It(Gn.g*255,0,255))*256+Math.round(It(Gn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Gn.copy(this),t);const n=Gn.r,i=Gn.g,r=Gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Mn){Wt.fromWorkingColorSpace(Gn.copy(this),e);const t=Gn.r,n=Gn.g,i=Gn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Gs),this.setHSL(Gs.h+e,Gs.s+t,Gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gs),e.getHSL(ac);const n=xa(Gs.h,ac.h,t),i=xa(Gs.s,ac.s,t),r=xa(Gs.l,ac.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new ht;ht.NAMES=zp;let vg=0;class Ui extends Co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=uo,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=vu,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(n.blending=this.blending),this.side!==ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xu&&(n.blendSrc=this.blendSrc),this.blendDst!==vu&&(n.blendDst=this.blendDst),this.blendEquation!==mr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bn extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tn=new z,cc=new $e;class cn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nf,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nf&&(e.usage=this.usage),e}}class Bp extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hp extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Bt extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let _g=0;const Ri=new mt,Vl=new sn,Xr=new z,vi=new An,Zo=new An,Dn=new z;class Jt extends Co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fp(e)?Hp:Bp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Dn.addVectors(vi.min,Zo.min),vi.expandByPoint(Dn),Dn.addVectors(vi.max,Zo.max),vi.expandByPoint(Dn)):(vi.expandByPoint(Zo.min),vi.expandByPoint(Zo.max))}vi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Dn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Dn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Dn.fromBufferAttribute(a,l),c&&(Xr.fromBufferAttribute(e,l),Dn.add(Xr)),i=Math.max(i,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new z,c[C]=new z;const l=new z,u=new z,f=new z,h=new $e,p=new $e,x=new $e,y=new z,m=new z;function d(C,A,T){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,T),u.sub(l),f.sub(l),p.sub(h),x.sub(h);const F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),a[C].add(y),a[A].add(y),a[T].add(y),c[C].add(m),c[A].add(m),c[T].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,A=w.length;C<A;++C){const T=w[C],F=T.start,D=T.count;for(let U=F,B=F+D;U<B;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new z,v=new z,R=new z,b=new z;function E(C){R.fromBufferAttribute(i,C),b.copy(R);const A=a[C];_.copy(A),_.sub(R.multiplyScalar(R.dot(A))).normalize(),v.crossVectors(b,A);const F=v.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,F)}for(let C=0,A=w.length;C<A;++C){const T=w[C],F=T.start,D=T.count;for(let U=F,B=F+D;U<B;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const x=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let p=0,x=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*u;for(let d=0;d<u;d++)h[x++]=l[p++]}return new cn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yh=new mt,cr=new Mr,lc=new Ji,jh=new z,uc=new z,fc=new z,hc=new z,Gl=new z,dc=new z,Kh=new z,pc=new z;class st extends sn{constructor(e=new Jt,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){dc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Gl.fromBufferAttribute(f,e),o?dc.addScaledVector(Gl,u):dc.addScaledVector(Gl.sub(t),u))}t.add(dc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(lc.containsPoint(cr.origin)===!1&&(cr.intersectSphere(lc,jh)===null||cr.origin.distanceToSquared(jh)>(e.far-e.near)**2))&&(Yh.copy(r).invert(),cr.copy(e.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){const m=h[x],d=o[m.materialIndex],w=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,R=_;v<R;v+=3){const b=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);i=mc(this,d,e,n,l,u,f,b,E,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=x,d=y;m<d;m+=3){const w=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);i=mc(this,o,e,n,l,u,f,w,_,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){const m=h[x],d=o[m.materialIndex],w=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,R=_;v<R;v+=3){const b=v,E=v+1,C=v+2;i=mc(this,d,e,n,l,u,f,b,E,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const x=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=x,d=y;m<d;m+=3){const w=m,_=m+1,v=m+2;i=mc(this,o,e,n,l,u,f,w,_,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function yg(s,e,t,n,i,r,o,a){let c;if(e.side===ti?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ls,a),c===null)return null;pc.copy(a),pc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(pc);return l<t.near||l>t.far?null:{distance:l,point:pc.clone(),object:s}}function mc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,uc),s.getVertexPosition(c,fc),s.getVertexPosition(l,hc);const u=yg(s,e,t,n,uc,fc,hc,Kh);if(u){const f=new z;Mi.getBarycoord(Kh,uc,fc,hc,f),i&&(u.uv=Mi.getInterpolatedAttribute(i,a,c,l,f,new $e)),r&&(u.uv1=Mi.getInterpolatedAttribute(r,a,c,l,f,new $e)),o&&(u.normal=Mi.getInterpolatedAttribute(o,a,c,l,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new z,materialIndex:0};Mi.getNormal(uc,fc,hc,h.normal),u.face=h,u.barycoord=f}return u}class Is extends Jt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(f,2));function x(y,m,d,w,_,v,R,b,E,C,A){const T=v/E,F=R/C,D=v/2,U=R/2,B=b/2,q=E+1,X=C+1;let Z=0,K=0;const oe=new z;for(let fe=0;fe<X;fe++){const ge=fe*F-U;for(let Ce=0;Ce<q;Ce++){const Be=Ce*T-D;oe[y]=Be*w,oe[m]=ge*_,oe[d]=B,l.push(oe.x,oe.y,oe.z),oe[y]=0,oe[m]=0,oe[d]=b>0?1:-1,u.push(oe.x,oe.y,oe.z),f.push(Ce/E),f.push(1-fe/C),Z+=1}}for(let fe=0;fe<C;fe++)for(let ge=0;ge<E;ge++){const Ce=h+ge+q*fe,Be=h+ge+q*(fe+1),ae=h+(ge+1)+q*(fe+1),xe=h+(ge+1)+q*fe;c.push(Ce,Be,xe),c.push(Be,ae,xe),K+=6}a.addGroup(p,K,A),p+=K,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function wo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Qn(s){const e={};for(let t=0;t<s.length;t++){const n=wo(s[t]);for(const i in n)e[i]=n[i]}return e}function Mg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Vp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}const bg={clone:wo,merge:Qn};var wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=Mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gp extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Cs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ws=new z,$h=new $e,Zh=new $e;class Nn extends Gp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,$h,Zh),t.subVectors(Zh,$h)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qr=-90,Yr=1;class Eg extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Nn(qr,Yr,e,t);i.layers=this.layers,this.add(i);const r=new Nn(qr,Yr,e,t);r.layers=this.layers,this.add(r);const o=new Nn(qr,Yr,e,t);o.layers=this.layers,this.add(o);const a=new Nn(qr,Yr,e,t);a.layers=this.layers,this.add(a);const c=new Nn(qr,Yr,e,t);c.layers=this.layers,this.add(c);const l=new Nn(qr,Yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Cs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Yc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Wp extends vn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:vo,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tg extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wp(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ci}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Is(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:wo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:tr});r.uniforms.tEquirect.value=t;const o=new st(i,r),a=t.minFilter;return t.minFilter===Rs&&(t.minFilter=ci),new Eg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class ir{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=t,this.far=n}clone(){return new ir(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Xp extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Af{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nf,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Zn=new z;class br{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new br(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qp extends Ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let jr;const Jo=new z,Kr=new z,$r=new z,Zr=new $e,Qo=new $e,Yp=new mt,gc=new z,ea=new z,xc=new z,Jh=new $e,Wl=new $e,Qh=new $e;class Ag extends sn{constructor(e=new qp){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new Jt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Af(t,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new br(n,3,0,!1)),jr.setAttribute("uv",new br(n,2,3,!1))}this.geometry=jr,this.material=e,this.center=new $e(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kr.setFromMatrixScale(this.matrixWorld),Yp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kr.multiplyScalar(-$r.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;vc(gc.set(-.5,-.5,0),$r,o,Kr,i,r),vc(ea.set(.5,-.5,0),$r,o,Kr,i,r),vc(xc.set(.5,.5,0),$r,o,Kr,i,r),Jh.set(0,0),Wl.set(1,0),Qh.set(1,1);let a=e.ray.intersectTriangle(gc,ea,xc,!1,Jo);if(a===null&&(vc(ea.set(-.5,.5,0),$r,o,Kr,i,r),Wl.set(0,1),a=e.ray.intersectTriangle(gc,xc,ea,!1,Jo),a===null))return;const c=e.ray.origin.distanceTo(Jo);c<e.near||c>e.far||t.push({distance:c,point:Jo.clone(),uv:Mi.getInterpolation(Jo,gc,ea,xc,Jh,Wl,Qh,new $e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function vc(s,e,t,n,i,r){Zr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Qo.x=r*Zr.x-i*Zr.y,Qo.y=i*Zr.x+r*Zr.y):Qo.copy(Zr),s.copy(e),s.x+=Qo.x,s.y+=Qo.y,s.applyMatrix4(Yp)}const ed=new z,td=new zt,nd=new zt,Rg=new z,id=new mt,_c=new z,Xl=new Ji,sd=new mt,ql=new Mr;class Ia extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new mt,this.bindMatrixInverse=new mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_c),this.boundingBox.expandByPoint(_c)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_c),this.boundingSphere.expandByPoint(_c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xl.copy(this.boundingSphere),Xl.applyMatrix4(i),e.ray.intersectsSphere(Xl)!==!1&&(sd.copy(i).invert(),ql.copy(e.ray).applyMatrix4(sd),!(this.boundingBox!==null&&ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ql)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new zt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Em?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;td.fromBufferAttribute(i.attributes.skinIndex,e),nd.fromBufferAttribute(i.attributes.skinWeight,e),ed.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=nd.getComponent(r);if(o!==0){const a=td.getComponent(r);id.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Rg.copy(ed).applyMatrix4(id),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class jp extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Rf extends vn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=ni,u=ni,f,h){super(null,o,a,c,l,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rd=new mt,Cg=new mt;class Cf{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Cg;rd.multiplyMatrices(a,t[r]),rd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Cf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Rf(t,e,e,Di,$i);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jp),this.bones.push(o),this.boneInverses.push(new mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class sf extends cn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Jr=new mt,od=new mt,yc=[],ad=new An,Pg=new mt,ta=new st,na=new Ji;class Oi extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Pg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),ad.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(ad)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),na.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Jr),od.multiplyMatrices(n,Jr),ta.matrixWorld=od,ta.raycast(e,yc);for(let o=0,a=yc.length;o<a;o++){const c=yc[o];c.instanceId=r,c.object=this,t.push(c)}yc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rf(new Float32Array(i*this.count),i,this.count,Zc,$i));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Yl=new z,Lg=new z,Ig=new Pt;class Ks{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Yl.subVectors(n,t).cross(Lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Yl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ig.getNormalMatrix(e),i=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const lr=new Ji,Mc=new z;class Jc{constructor(e=new Ks,t=new Ks,n=new Ks,i=new Ks,r=new Ks,o=new Ks){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cs){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],h=i[7],p=i[8],x=i[9],y=i[10],m=i[11],d=i[12],w=i[13],_=i[14],v=i[15];if(n[0].setComponents(c-r,h-l,m-p,v-d).normalize(),n[1].setComponents(c+r,h+l,m+p,v+d).normalize(),n[2].setComponents(c+o,h+u,m+x,v+w).normalize(),n[3].setComponents(c-o,h-u,m-x,v-w).normalize(),n[4].setComponents(c-a,h-f,m-y,v-_).normalize(),t===Cs)n[5].setComponents(c+a,h+f,m+y,v+_).normalize();else if(t===Yc)n[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){return lr.center.set(0,0,0),lr.radius=.7071067811865476,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Mc.x=i.normal.x>0?e.max.x:e.min.x,Mc.y=i.normal.y>0?e.max.y:e.min.y,Mc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qc extends Ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jc=new z,Kc=new z,cd=new mt,ia=new Mr,bc=new Ji,jl=new z,ld=new z;class Pf extends sn{constructor(e=new Jt,t=new Qc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jc.fromBufferAttribute(t,i-1),Kc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jc.distanceTo(Kc);e.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(i),bc.radius+=r,e.ray.intersectsSphere(bc)===!1)return;cd.copy(i).invert(),ia.copy(e.ray).applyMatrix4(cd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=p,m=x-1;y<m;y+=l){const d=u.getX(y),w=u.getX(y+1),_=wc(this,e,ia,c,d,w);_&&t.push(_)}if(this.isLineLoop){const y=u.getX(x-1),m=u.getX(p),d=wc(this,e,ia,c,y,m);d&&t.push(d)}}else{const p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let y=p,m=x-1;y<m;y+=l){const d=wc(this,e,ia,c,y,y+1);d&&t.push(d)}if(this.isLineLoop){const y=wc(this,e,ia,c,x-1,p);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function wc(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(jc.fromBufferAttribute(o,i),Kc.fromBufferAttribute(o,r),t.distanceSqToSegment(jc,Kc,jl,ld)>n)return;jl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(jl);if(!(c<e.near||c>e.far))return{distance:c,point:ld.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const ud=new z,fd=new z;class Lf extends Pf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ud.fromBufferAttribute(t,i),fd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ud.distanceTo(fd);e.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Dg extends Pf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Kp extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hd=new mt,rf=new Mr,Sc=new Ji,Ec=new z;class If extends sn{constructor(e=new Jt,t=new Kp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(i),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;hd.copy(i).invert(),rf.copy(e.ray).applyMatrix4(hd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=h,y=p;x<y;x++){const m=l.getX(x);Ec.fromBufferAttribute(f,m),dd(Ec,m,c,i,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=h,y=p;x<y;x++)Ec.fromBufferAttribute(f,x),dd(Ec,x,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dd(s,e,t,n,i,r,o){const a=rf.distanceSqToPoint(s);if(a<t){const c=new z;rf.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ze extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class of extends vn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $p extends vn{constructor(e,t,n,i,r,o,a,c,l,u=fo){if(u!==fo&&u!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===fo&&(n=yr),n===void 0&&u===Mo&&(n=yo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ni,this.minFilter=c!==void 0?c:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ds{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,p=(o-u)/h;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new $e:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new z,i=[],r=[],o=[],a=new z,c=new mt;for(let p=0;p<=e;p++){const x=p/e;i[p]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(It(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(It(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],p*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Df extends ds{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new $e){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ng extends Df{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Nf(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,i(o,a,h,p)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Tc=new z,Kl=new Nf,$l=new Nf,Zl=new Nf;class Ug extends ds{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Tc.subVectors(i[0],i[1]).add(i[0]),l=Tc);const f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Tc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Tc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),Kl.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,y,m),$l.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,y,m),Zl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,y,m)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),$l.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Zl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Kl.calc(c),$l.calc(c),Zl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pd(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Fg(s,e){const t=1-s;return t*t*e}function Og(s,e){return 2*(1-s)*s*e}function kg(s,e){return s*s*e}function va(s,e,t,n){return Fg(s,e)+Og(s,t)+kg(s,n)}function zg(s,e){const t=1-s;return t*t*t*e}function Bg(s,e){const t=1-s;return 3*t*t*s*e}function Hg(s,e){return 3*(1-s)*s*s*e}function Vg(s,e){return s*s*s*e}function _a(s,e,t,n,i){return zg(s,e)+Bg(s,t)+Hg(s,n)+Vg(s,i)}class Zp extends ds{constructor(e=new $e,t=new $e,n=new $e,i=new $e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new $e){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(e,i.x,r.x,o.x,a.x),_a(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gg extends ds{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(e,i.x,r.x,o.x,a.x),_a(e,i.y,r.y,o.y,a.y),_a(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jp extends ds{constructor(e=new $e,t=new $e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wg extends ds{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qp extends ds{constructor(e=new $e,t=new $e,n=new $e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $e){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(va(e,i.x,r.x,o.x),va(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xg extends ds{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(va(e,i.x,r.x,o.x),va(e,i.y,r.y,o.y),va(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e0 extends ds{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $e){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(pd(a,c.x,l.x,u.x,f.x),pd(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new $e().fromArray(i))}return this}}var af=Object.freeze({__proto__:null,ArcCurve:Ng,CatmullRomCurve3:Ug,CubicBezierCurve:Zp,CubicBezierCurve3:Gg,EllipseCurve:Df,LineCurve:Jp,LineCurve3:Wg,QuadraticBezierCurve:Qp,QuadraticBezierCurve3:Xg,SplineCurve:e0});class qg extends ds{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new af[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new af[i.type]().fromJSON(i))}return this}}class md extends qg{constructor(e){super(),this.type="Path",this.currentPoint=new $e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Jp(this.currentPoint.clone(),new $e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Qp(this.currentPoint.clone(),new $e(e,t),new $e(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Zp(this.currentPoint.clone(),new $e(e,t),new $e(n,i),new $e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new e0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Df(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Uf extends Jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new z,u=new $e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=n+f/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fi extends Jt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],p=[];let x=0;const y=[],m=n/2;let d=0;w(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(p,2));function w(){const v=new z,R=new z;let b=0;const E=(t-e)/n;for(let C=0;C<=r;C++){const A=[],T=C/r,F=T*(t-e)+e;for(let D=0;D<=i;D++){const U=D/i,B=U*c+a,q=Math.sin(B),X=Math.cos(B);R.x=F*q,R.y=-T*n+m,R.z=F*X,f.push(R.x,R.y,R.z),v.set(q,E,X).normalize(),h.push(v.x,v.y,v.z),p.push(U,1-T),A.push(x++)}y.push(A)}for(let C=0;C<i;C++)for(let A=0;A<r;A++){const T=y[A][C],F=y[A+1][C],D=y[A+1][C+1],U=y[A][C+1];(e>0||A!==0)&&(u.push(T,F,U),b+=3),(t>0||A!==r-1)&&(u.push(F,D,U),b+=3)}l.addGroup(d,b,0),d+=b}function _(v){const R=x,b=new $e,E=new z;let C=0;const A=v===!0?e:t,T=v===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,m*T,0),h.push(0,T,0),p.push(.5,.5),x++;const F=x;for(let D=0;D<=i;D++){const B=D/i*c+a,q=Math.cos(B),X=Math.sin(B);E.x=A*X,E.y=m*T,E.z=A*q,f.push(E.x,E.y,E.z),h.push(0,T,0),b.x=q*.5+.5,b.y=X*.5*T+.5,p.push(b.x,b.y),x++}for(let D=0;D<i;D++){const U=R+D,B=F+D;v===!0?u.push(B,B+1,U):u.push(B+1,B,U),C+=3}l.addGroup(d,C,v===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class el extends Fi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new el(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tl extends Jt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const _=new z,v=new z,R=new z;for(let b=0;b<t.length;b+=3)p(t[b+0],_),p(t[b+1],v),p(t[b+2],R),c(_,v,R,w)}function c(w,_,v,R){const b=R+1,E=[];for(let C=0;C<=b;C++){E[C]=[];const A=w.clone().lerp(v,C/b),T=_.clone().lerp(v,C/b),F=b-C;for(let D=0;D<=F;D++)D===0&&C===b?E[C][D]=A:E[C][D]=A.clone().lerp(T,D/F)}for(let C=0;C<b;C++)for(let A=0;A<2*(b-C)-1;A++){const T=Math.floor(A/2);A%2===0?(h(E[C][T+1]),h(E[C+1][T]),h(E[C][T])):(h(E[C][T+1]),h(E[C+1][T+1]),h(E[C+1][T]))}}function l(w){const _=new z;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(w),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){const w=new z;for(let _=0;_<r.length;_+=3){w.x=r[_+0],w.y=r[_+1],w.z=r[_+2];const v=m(w)/2/Math.PI+.5,R=d(w)/Math.PI+.5;o.push(v,1-R)}x(),f()}function f(){for(let w=0;w<o.length;w+=6){const _=o[w+0],v=o[w+2],R=o[w+4],b=Math.max(_,v,R),E=Math.min(_,v,R);b>.9&&E<.1&&(_<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),R<.2&&(o[w+4]+=1))}}function h(w){r.push(w.x,w.y,w.z)}function p(w,_){const v=w*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function x(){const w=new z,_=new z,v=new z,R=new z,b=new $e,E=new $e,C=new $e;for(let A=0,T=0;A<r.length;A+=9,T+=6){w.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),b.set(o[T+0],o[T+1]),E.set(o[T+2],o[T+3]),C.set(o[T+4],o[T+5]),R.copy(w).add(_).add(v).divideScalar(3);const F=m(R);y(b,T+0,w,F),y(E,T+2,_,F),y(C,T+4,v,F)}}function y(w,_,v,R){R<0&&w.x===1&&(o[_]=w.x-1),v.x===0&&v.z===0&&(o[_]=R/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.vertices,e.indices,e.radius,e.details)}}class nl extends md{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new md().fromJSON(i))}return this}}const Yg={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=t0(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,p;if(n&&(r=Jg(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let x=t;x<i;x+=t)f=s[x],h=s[x+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);p=Math.max(l-a,u-c),p=p!==0?32767/p:0}return Aa(r,o,t,a,c,p,0),o}};function t0(s,e,t,n,i){let r,o;if(i===l1(s,e,t,n)>0)for(r=e;r<t;r+=n)o=gd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=gd(r,s[r],s[r+1],o);return o&&il(o,o.next)&&(Ca(o),o=o.next),o}function wr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(il(t,t.next)||xn(t.prev,t,t.next)===0)){if(Ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Aa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&i1(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Kg(s,n,i,r):jg(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ca(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=$g(wr(s),e,t),Aa(s,e,t,n,i,r,2)):o===2&&Zg(s,e,t,n,i,r):Aa(wr(s),e,t,n,i,r,1);break}}}function jg(s){const e=s.prev,t=s,n=s.next;if(xn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=i>r?i>o?i:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=p&&oo(i,a,r,c,o,l,x.x,x.y)&&xn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Kg(s,e,t,n){const i=s.prev,r=s,o=s.next;if(xn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,h=o.y,p=a<c?a<l?a:l:c<l?c:l,x=u<f?u<h?u:h:f<h?f:h,y=a>c?a>l?a:l:c>l?c:l,m=u>f?u>h?u:h:f>h?f:h,d=cf(p,x,e,t,n),w=cf(y,m,e,t,n);let _=s.prevZ,v=s.nextZ;for(;_&&_.z>=d&&v&&v.z<=w;){if(_.x>=p&&_.x<=y&&_.y>=x&&_.y<=m&&_!==i&&_!==o&&oo(a,u,c,f,l,h,_.x,_.y)&&xn(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=y&&v.y>=x&&v.y<=m&&v!==i&&v!==o&&oo(a,u,c,f,l,h,v.x,v.y)&&xn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=y&&_.y>=x&&_.y<=m&&_!==i&&_!==o&&oo(a,u,c,f,l,h,_.x,_.y)&&xn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=y&&v.y>=x&&v.y<=m&&v!==i&&v!==o&&oo(a,u,c,f,l,h,v.x,v.y)&&xn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $g(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!il(i,r)&&n0(i,n,n.next,r)&&Ra(i,r)&&Ra(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ca(n),Ca(n.next),n=s=r),n=n.next}while(n!==s);return wr(n)}function Zg(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o1(o,a)){let c=i0(o,a);o=wr(o,o.next),c=wr(c,c.next),Aa(o,e,t,n,i,r,0),Aa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Jg(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=t0(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(r1(l));for(i.sort(Qg),r=0;r<i.length;r++)t=e1(i[r],t);return t}function Qg(s,e){return s.x-e.x}function e1(s,e){const t=t1(s,e);if(!t)return e;const n=i0(t,s);return wr(n,n.next),wr(t,t.next)}function t1(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&oo(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Ra(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&n1(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function n1(s,e){return xn(s.prev,s,e.prev)<0&&xn(e.next,s,s.next)<0}function i1(s,e,t,n){let i=s;do i.z===0&&(i.z=cf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,s1(i)}function s1(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function cf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function r1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function oo(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function o1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!a1(s,e)&&(Ra(s,e)&&Ra(e,s)&&c1(s,e)&&(xn(s.prev,s,e.prev)||xn(s,e.prev,e))||il(s,e)&&xn(s.prev,s,s.next)>0&&xn(e.prev,e,e.next)>0)}function xn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function il(s,e){return s.x===e.x&&s.y===e.y}function n0(s,e,t,n){const i=Rc(xn(s,e,t)),r=Rc(xn(s,e,n)),o=Rc(xn(t,n,s)),a=Rc(xn(t,n,e));return!!(i!==r&&o!==a||i===0&&Ac(s,t,e)||r===0&&Ac(s,n,e)||o===0&&Ac(t,s,n)||a===0&&Ac(t,e,n))}function Ac(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Rc(s){return s>0?1:s<0?-1:0}function a1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&n0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ra(s,e){return xn(s.prev,s,s.next)<0?xn(s,e,s.next)>=0&&xn(s,s.prev,e)>=0:xn(s,e,s.prev)<0||xn(s,s.next,e)<0}function c1(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function i0(s,e){const t=new lf(s.i,s.x,s.y),n=new lf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gd(s,e,t,n){const i=new lf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ca(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function l1(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ya{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ya.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];xd(e),vd(n,e);let o=e.length;t.forEach(xd);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,vd(n,t[c]);const a=Yg.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function xd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function vd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Da extends Jt{constructor(e=new nl([new $e(.5,.5),new $e(-.5,.5),new $e(-.5,-.5),new $e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Bt(i,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:u1;let _,v=!1,R,b,E,C;d&&(_=d.getSpacedPoints(u),v=!0,h=!1,R=d.computeFrenetFrames(u,!1),b=new z,E=new z,C=new z),h||(m=0,p=0,x=0,y=0);const A=a.extractPoints(l);let T=A.shape;const F=A.holes;if(!ya.isClockWise(T)){T=T.reverse();for(let S=0,Ee=F.length;S<Ee;S++){const H=F[S];ya.isClockWise(H)&&(F[S]=H.reverse())}}const U=ya.triangulateShape(T,F),B=T;for(let S=0,Ee=F.length;S<Ee;S++){const H=F[S];T=T.concat(H)}function q(S,Ee,H){return Ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),S.clone().addScaledVector(Ee,H)}const X=T.length,Z=U.length;function K(S,Ee,H){let ue,pe,Ne;const Me=S.x-Ee.x,Ke=S.y-Ee.y,re=H.x-S.x,N=H.y-S.y,P=Me*Me+Ke*Ke,J=Me*N-Ke*re;if(Math.abs(J)>Number.EPSILON){const he=Math.sqrt(P),Ae=Math.sqrt(re*re+N*N),we=Ee.x-Ke/he,ze=Ee.y+Me/he,He=H.x-N/Ae,ve=H.y+re/Ae,We=((He-we)*N-(ve-ze)*re)/(Me*N-Ke*re);ue=we+Me*We-S.x,pe=ze+Ke*We-S.y;const $=ue*ue+pe*pe;if($<=2)return new $e(ue,pe);Ne=Math.sqrt($/2)}else{let he=!1;Me>Number.EPSILON?re>Number.EPSILON&&(he=!0):Me<-Number.EPSILON?re<-Number.EPSILON&&(he=!0):Math.sign(Ke)===Math.sign(N)&&(he=!0),he?(ue=-Ke,pe=Me,Ne=Math.sqrt(P)):(ue=Me,pe=Ke,Ne=Math.sqrt(P/2))}return new $e(ue/Ne,pe/Ne)}const oe=[];for(let S=0,Ee=B.length,H=Ee-1,ue=S+1;S<Ee;S++,H++,ue++)H===Ee&&(H=0),ue===Ee&&(ue=0),oe[S]=K(B[S],B[H],B[ue]);const fe=[];let ge,Ce=oe.concat();for(let S=0,Ee=F.length;S<Ee;S++){const H=F[S];ge=[];for(let ue=0,pe=H.length,Ne=pe-1,Me=ue+1;ue<pe;ue++,Ne++,Me++)Ne===pe&&(Ne=0),Me===pe&&(Me=0),ge[ue]=K(H[ue],H[Ne],H[Me]);fe.push(ge),Ce=Ce.concat(ge)}for(let S=0;S<m;S++){const Ee=S/m,H=p*Math.cos(Ee*Math.PI/2),ue=x*Math.sin(Ee*Math.PI/2)+y;for(let pe=0,Ne=B.length;pe<Ne;pe++){const Me=q(B[pe],oe[pe],ue);M(Me.x,Me.y,-H)}for(let pe=0,Ne=F.length;pe<Ne;pe++){const Me=F[pe];ge=fe[pe];for(let Ke=0,re=Me.length;Ke<re;Ke++){const N=q(Me[Ke],ge[Ke],ue);M(N.x,N.y,-H)}}}const Be=x+y;for(let S=0;S<X;S++){const Ee=h?q(T[S],Ce[S],Be):T[S];v?(E.copy(R.normals[0]).multiplyScalar(Ee.x),b.copy(R.binormals[0]).multiplyScalar(Ee.y),C.copy(_[0]).add(E).add(b),M(C.x,C.y,C.z)):M(Ee.x,Ee.y,0)}for(let S=1;S<=u;S++)for(let Ee=0;Ee<X;Ee++){const H=h?q(T[Ee],Ce[Ee],Be):T[Ee];v?(E.copy(R.normals[S]).multiplyScalar(H.x),b.copy(R.binormals[S]).multiplyScalar(H.y),C.copy(_[S]).add(E).add(b),M(C.x,C.y,C.z)):M(H.x,H.y,f/u*S)}for(let S=m-1;S>=0;S--){const Ee=S/m,H=p*Math.cos(Ee*Math.PI/2),ue=x*Math.sin(Ee*Math.PI/2)+y;for(let pe=0,Ne=B.length;pe<Ne;pe++){const Me=q(B[pe],oe[pe],ue);M(Me.x,Me.y,f+H)}for(let pe=0,Ne=F.length;pe<Ne;pe++){const Me=F[pe];ge=fe[pe];for(let Ke=0,re=Me.length;Ke<re;Ke++){const N=q(Me[Ke],ge[Ke],ue);v?M(N.x,N.y+_[u-1].y,_[u-1].x+H):M(N.x,N.y,f+H)}}}ae(),xe();function ae(){const S=i.length/3;if(h){let Ee=0,H=X*Ee;for(let ue=0;ue<Z;ue++){const pe=U[ue];ye(pe[2]+H,pe[1]+H,pe[0]+H)}Ee=u+m*2,H=X*Ee;for(let ue=0;ue<Z;ue++){const pe=U[ue];ye(pe[0]+H,pe[1]+H,pe[2]+H)}}else{for(let Ee=0;Ee<Z;Ee++){const H=U[Ee];ye(H[2],H[1],H[0])}for(let Ee=0;Ee<Z;Ee++){const H=U[Ee];ye(H[0]+X*u,H[1]+X*u,H[2]+X*u)}}n.addGroup(S,i.length/3-S,0)}function xe(){const S=i.length/3;let Ee=0;te(B,Ee),Ee+=B.length;for(let H=0,ue=F.length;H<ue;H++){const pe=F[H];te(pe,Ee),Ee+=pe.length}n.addGroup(S,i.length/3-S,1)}function te(S,Ee){let H=S.length;for(;--H>=0;){const ue=H;let pe=H-1;pe<0&&(pe=S.length-1);for(let Ne=0,Me=u+m*2;Ne<Me;Ne++){const Ke=X*Ne,re=X*(Ne+1),N=Ee+ue+Ke,P=Ee+pe+Ke,J=Ee+pe+re,he=Ee+ue+re;I(N,P,J,he)}}}function M(S,Ee,H){c.push(S),c.push(Ee),c.push(H)}function ye(S,Ee,H){Oe(S),Oe(Ee),Oe(H);const ue=i.length/3,pe=w.generateTopUV(n,i,ue-3,ue-2,ue-1);Ge(pe[0]),Ge(pe[1]),Ge(pe[2])}function I(S,Ee,H,ue){Oe(S),Oe(Ee),Oe(ue),Oe(Ee),Oe(H),Oe(ue);const pe=i.length/3,Ne=w.generateSideWallUV(n,i,pe-6,pe-3,pe-2,pe-1);Ge(Ne[0]),Ge(Ne[1]),Ge(Ne[3]),Ge(Ne[1]),Ge(Ne[2]),Ge(Ne[3])}function Oe(S){i.push(c[S*3+0]),i.push(c[S*3+1]),i.push(c[S*3+2])}function Ge(S){r.push(S.x),r.push(S.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return f1(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new af[i.type]().fromJSON(i)),new Da(n,e.options)}}const u1={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new $e(r,o),new $e(a,c),new $e(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],p=e[i*3+1],x=e[i*3+2],y=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new $e(o,1-c),new $e(l,1-f),new $e(h,1-x),new $e(y,1-d)]:[new $e(a,1-c),new $e(u,1-f),new $e(p,1-x),new $e(m,1-d)]}};function f1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ff extends tl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ff(e.radius,e.detail)}}class Na extends tl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Na(e.radius,e.detail)}}class Ls extends Jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,p=[],x=[],y=[],m=[];for(let d=0;d<u;d++){const w=d*h-o;for(let _=0;_<l;_++){const v=_*f-r;x.push(v,-w,0),y.push(0,0,1),m.push(_/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let w=0;w<a;w++){const _=w+l*d,v=w+l*(d+1),R=w+1+l*(d+1),b=w+1+l*d;p.push(_,v,b),p.push(v,R,b)}this.setIndex(p),this.setAttribute("position",new Bt(x,3)),this.setAttribute("normal",new Bt(y,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ua extends Jt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/i,p=new z,x=new $e;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){const d=r+m/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let y=0;y<i;y++){const m=y*(n+1);for(let d=0;d<n;d++){const w=d+m,_=w,v=w+n+1,R=w+n+2,b=w+1;a.push(_,v,b),a.push(v,R,b)}}this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Po extends Jt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new z,h=new z,p=[],x=[],y=[],m=[];for(let d=0;d<=n;d++){const w=[],_=d/n;let v=0;d===0&&o===0?v=.5/t:d===n&&c===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const b=R/t;f.x=-e*Math.cos(i+b*r)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(i+b*r)*Math.sin(o+_*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(b+v,1-_),w.push(l++)}u.push(w)}for(let d=0;d<n;d++)for(let w=0;w<t;w++){const _=u[d][w+1],v=u[d][w],R=u[d+1][w],b=u[d+1][w+1];(d!==0||o>0)&&p.push(_,v,b),(d!==n-1||c<Math.PI)&&p.push(v,R,b)}this.setIndex(p),this.setAttribute("position",new Bt(x,3)),this.setAttribute("normal",new Bt(y,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class po extends Jt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new z,f=new z,h=new z;for(let p=0;p<=n;p++)for(let x=0;x<=i;x++){const y=x/i*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(x/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=i;x++){const y=(i+1)*p+x-1,m=(i+1)*(p-1)+x-1,d=(i+1)*(p-1)+x,w=(i+1)*p+x;o.push(y,m,w),o.push(m,d,w)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Pn extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Np,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ps extends Pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class h1 extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class d1 extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Cc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function p1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function m1(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function _d(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function s0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Fa{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class g1 extends Fa{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=e,a=2*t-n;break;case Lh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ph:o=e,c=2*n-t;break;case Lh:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(i-t),y=x*x,m=y*x,d=-h*m+2*h*y-h*x,w=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*x+1,_=(-1-p)*m+(1.5+p)*y+.5*x,v=p*m-p*y;for(let R=0;R!==a;++R)r[R]=d*o[u+R]+w*o[l+R]+_*o[c+R]+v*o[f+R];return r}}class x1 extends Fa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class v1 extends Fa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ms{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cc(t,this.TimeBufferType),this.values=Cc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cc(e.times,Array),values:Cc(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new v1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new x1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new g1(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sa:t=this.InterpolantFactoryMethodDiscrete;break;case Ea:t=this.InterpolantFactoryMethodLinear;break;case Sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&p1(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){const y=t[f+x];if(y!==t[h+x]||y!==t[p+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ms.prototype.TimeBufferType=Float32Array;ms.prototype.ValueBufferType=Float32Array;ms.prototype.DefaultInterpolation=Ea;class Lo extends ms{constructor(e,t,n){super(e,t,n)}}Lo.prototype.ValueTypeName="bool";Lo.prototype.ValueBufferType=Array;Lo.prototype.DefaultInterpolation=Sa;Lo.prototype.InterpolantFactoryMethodLinear=void 0;Lo.prototype.InterpolantFactoryMethodSmooth=void 0;class r0 extends ms{}r0.prototype.ValueTypeName="color";class So extends ms{}So.prototype.ValueTypeName="number";class _1 extends Fa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)hs.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Eo extends ms{InterpolantFactoryMethodLinear(e){return new _1(this.times,this.values,this.getValueSize(),e)}}Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;class Io extends ms{constructor(e,t,n){super(e,t,n)}}Io.prototype.ValueTypeName="string";Io.prototype.ValueBufferType=Array;Io.prototype.DefaultInterpolation=Sa;Io.prototype.InterpolantFactoryMethodLinear=void 0;Io.prototype.InterpolantFactoryMethodSmooth=void 0;class To extends ms{}To.prototype.ValueTypeName="vector";class y1{constructor(e="",t=-1,n=[],i=Tm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ni(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(b1(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ms.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=m1(c);c=_d(c,1,u),l=_d(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new So(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=i[f];h||(i[f]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,p,x,y){if(p.length!==0){const m=[],d=[];s0(p,m,d,x),m.length!==0&&y.push(new f(h,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const p={};let x;for(x=0;x<h.length;x++)if(h[x].morphTargets)for(let y=0;y<h[x].morphTargets.length;y++)p[h[x].morphTargets[y]]=-1;for(const y in p){const m=[],d=[];for(let w=0;w!==h[x].morphTargets.length;++w){const _=h[x];m.push(_.time),d.push(_.morphTarget===y?1:0)}i.push(new So(".morphTargetInfluence["+y+"]",m,d))}c=p.length*o}else{const p=".bones["+t[f].name+"]";n(To,p+".position",h,"pos",i),n(Eo,p+".quaternion",h,"rot",i),n(To,p+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function M1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return So;case"vector":case"vector2":case"vector3":case"vector4":return To;case"color":return r0;case"quaternion":return Eo;case"bool":case"boolean":return Lo;case"string":return Io}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function b1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=M1(s.type);if(s.times===void 0){const t=[],n=[];s0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const er={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class w1{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}}const S1=new w1;class Do{constructor(e){this.manager=e!==void 0?e:S1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Do.DEFAULT_MATERIAL_NAME="__DEFAULT";const Es={};class E1 extends Error{constructor(e,t){super(e),this.response=t}}class o0 extends Do{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=er.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Es[e]!==void 0){Es[e].push({onLoad:t,onProgress:n,onError:i});return}Es[e]=[],Es[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Es[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,x=p!==0;let y=0;const m=new ReadableStream({start(d){w();function w(){f.read().then(({done:_,value:v})=>{if(_)d.close();else{y+=v.byteLength;const R=new ProgressEvent("progress",{lengthComputable:x,loaded:y,total:p});for(let b=0,E=u.length;b<E;b++){const C=u[b];C.onProgress&&C.onProgress(R)}d.enqueue(v),w()}},_=>{d.error(_)})}}});return new Response(m)}else throw new E1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(x=>p.decode(x))}}}).then(l=>{er.add(e,l);const u=Es[e];delete Es[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=Es[e];if(u===void 0)throw this.manager.itemError(e),l;delete Es[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class T1 extends Do{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=er.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Ta("img");function c(){u(),er.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Of extends Do{constructor(e){super(e)}load(e,t,n,i){const r=new vn,o=new T1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Oa extends sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Pa extends Oa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Jl=new mt,yd=new z,Md=new z;class kf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jc,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),Md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Md),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class A1 extends kf{constructor(){super(new Nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=bo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class R1 extends Oa{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new A1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const bd=new mt,sa=new z,Ql=new z;class C1 extends kf{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $e(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(sa),Ql.copy(n.position),Ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ql),n.updateMatrixWorld(),i.makeTranslation(-sa.x,-sa.y,-sa.z),bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd)}}class a0 extends Oa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new C1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class zf extends Gp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class P1 extends kf{constructor(){super(new zf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sr extends Oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new P1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ma{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class L1 extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class I1 extends Do{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=er.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return er.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),er.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});er.add(e,c),r.manager.itemStart(e)}}class D1 extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Bf="\\[\\]\\.:\\/",N1=new RegExp("["+Bf+"]","g"),Hf="[^"+Bf+"]",U1="[^"+Bf.replace("\\.","")+"]",F1=/((?:WC+[\/:])*)/.source.replace("WC",Hf),O1=/(WCOD+)?/.source.replace("WCOD",U1),k1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hf),z1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hf),B1=new RegExp("^"+F1+O1+k1+z1+"$"),H1=["material","materials","bones","map"];class V1{constructor(e,t,n){const i=n||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class nn{constructor(e,t,n){this.path=t,this.parsedPath=n||nn.parseTrackName(t),this.node=nn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new nn.Composite(e,t,n):new nn(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N1,"")}static parseTrackName(e){const t=B1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);H1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=nn.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}nn.Composite=V1;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class G1 extends Af{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const wd=new mt;class W1{constructor(e,t,n=0,i=1/0){this.ray=new Mr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Tf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wd),this}intersectObject(e,t=!0,n=[]){return uf(e,this,n,t),n.sort(Sd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)uf(e[i],this,n,t);return n.sort(Sd),n}}function Sd(s,e){return s.distance-e.distance}function uf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)uf(r[o],e,t,!0)}}function Ed(s,e,t,n){const i=X1(n);switch(t){case Ap:return s*e;case Cp:return s*e;case Pp:return s*e*2;case Zc:return s*e/i.components*i.byteLength;case bf:return s*e/i.components*i.byteLength;case Lp:return s*e*2/i.components*i.byteLength;case wf:return s*e*2/i.components*i.byteLength;case Rp:return s*e*3/i.components*i.byteLength;case Di:return s*e*4/i.components*i.byteLength;case Sf:return s*e*4/i.components*i.byteLength;case Oc:case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zc:case Bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pu:case Iu:return Math.max(s,16)*Math.max(e,8)/4;case Cu:case Lu:return Math.max(s,8)*Math.max(e,8)/2;case Du:case Nu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Uu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ku:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case qu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ju:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ku:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Hc:case $u:case Zu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ip:case Ju:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Qu:case ef:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X1(s){switch(s){case fs:case Sp:return{byteLength:1,components:1};case wa:case Ep:case Ro:return{byteLength:2,components:1};case yf:case Mf:return{byteLength:2,components:4};case yr:case _f:case $i:return{byteLength:4,components:1};case Tp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vf);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function c0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function q1(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){const x=f[h],y=f[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){const y=f[p];s.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q1=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nx=`#ifdef USE_GRADIENTMAP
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
}`,Ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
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
#endif`,Xx=`struct PhysicalMaterial {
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
}`,qx=`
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$x=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lv=`float getShadowMask() {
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
}`,Iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,e_=`#define DISTANCE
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
}`,t_=`#define DISTANCE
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`uniform float scale;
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,a_=`uniform vec3 diffuse;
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
}`,c_=`#define LAMBERT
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
}`,l_=`#define LAMBERT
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
}`,u_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,h_=`#define NORMAL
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
}`,d_=`#define NORMAL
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
}`,p_=`#define PHONG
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
}`,m_=`#define PHONG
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
}`,g_=`#define STANDARD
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
}`,x_=`#define STANDARD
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
}`,v_=`#define TOON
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
}`,__=`#define TOON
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
}`,y_=`uniform float size;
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
}`,M_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,E_=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:Y1,alphahash_pars_fragment:j1,alphamap_fragment:K1,alphamap_pars_fragment:$1,alphatest_fragment:Z1,alphatest_pars_fragment:J1,aomap_fragment:Q1,aomap_pars_fragment:ex,batching_pars_vertex:tx,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:cx,clipping_planes_pars_fragment:lx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:fx,color_fragment:hx,color_pars_fragment:dx,color_pars_vertex:px,color_vertex:mx,common:gx,cube_uv_reflection_fragment:xx,defaultnormal_vertex:vx,displacementmap_pars_vertex:_x,displacementmap_vertex:yx,emissivemap_fragment:Mx,emissivemap_pars_fragment:bx,colorspace_fragment:wx,colorspace_pars_fragment:Sx,envmap_fragment:Ex,envmap_common_pars_fragment:Tx,envmap_pars_fragment:Ax,envmap_pars_vertex:Rx,envmap_physical_pars_fragment:zx,envmap_vertex:Cx,fog_vertex:Px,fog_pars_vertex:Lx,fog_fragment:Ix,fog_pars_fragment:Dx,gradientmap_pars_fragment:Nx,lightmap_pars_fragment:Ux,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Ox,lights_pars_begin:kx,lights_toon_fragment:Bx,lights_toon_pars_fragment:Hx,lights_phong_fragment:Vx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Wx,lights_physical_pars_fragment:Xx,lights_fragment_begin:qx,lights_fragment_maps:Yx,lights_fragment_end:jx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:$x,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Jx,map_fragment:Qx,map_pars_fragment:ev,map_particle_fragment:tv,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:cv,morphtarget_vertex:lv,normal_fragment_begin:uv,normal_fragment_maps:fv,normal_pars_fragment:hv,normal_pars_vertex:dv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:_v,opaque_fragment:yv,packing:Mv,premultiplied_alpha_fragment:bv,project_vertex:wv,dithering_fragment:Sv,dithering_pars_fragment:Ev,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Av,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Cv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Lv,skinbase_vertex:Iv,skinning_pars_vertex:Dv,skinning_vertex:Nv,skinnormal_vertex:Uv,specularmap_fragment:Fv,specularmap_pars_fragment:Ov,tonemapping_fragment:kv,tonemapping_pars_fragment:zv,transmission_fragment:Bv,transmission_pars_fragment:Hv,uv_pars_fragment:Vv,uv_pars_vertex:Gv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:qv,background_frag:Yv,backgroundCube_vert:jv,backgroundCube_frag:Kv,cube_vert:$v,cube_frag:Zv,depth_vert:Jv,depth_frag:Qv,distanceRGBA_vert:e_,distanceRGBA_frag:t_,equirect_vert:n_,equirect_frag:i_,linedashed_vert:s_,linedashed_frag:r_,meshbasic_vert:o_,meshbasic_frag:a_,meshlambert_vert:c_,meshlambert_frag:l_,meshmatcap_vert:u_,meshmatcap_frag:f_,meshnormal_vert:h_,meshnormal_frag:d_,meshphong_vert:p_,meshphong_frag:m_,meshphysical_vert:g_,meshphysical_frag:x_,meshtoon_vert:v_,meshtoon_frag:__,points_vert:y_,points_frag:M_,shadow_vert:b_,shadow_frag:w_,sprite_vert:S_,sprite_frag:E_},nt={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},cs={basic:{uniforms:Qn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Qn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new ht(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Qn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Qn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Qn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new ht(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Qn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Qn([nt.points,nt.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Qn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Qn([nt.common,nt.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Qn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Qn([nt.sprite,nt.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:Qn([nt.common,nt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:Qn([nt.lights,nt.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};cs.physical={uniforms:Qn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};const Pc={r:0,b:0,g:0},ur=new Zi,T_=new mt;function A_(s,e,t,n,i,r,o){const a=new ht(0);let c=r===!0?0:1,l,u,f=null,h=0,p=null;function x(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function y(_){let v=!1;const R=x(_);R===null?d(a,c):R&&R.isColor&&(d(R,1),v=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,v){const R=x(v);R&&(R.isCubeTexture||R.mapping===$c)?(u===void 0&&(u=new st(new Is(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:wo(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ur.copy(v.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(ur)),u.material.toneMapped=Wt.getTransfer(R.colorSpace)!==on,(f!==R||h!==R.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,f=R,h=R.version,p=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new st(new Ls(2,2),new Rn({name:"BackgroundMaterial",uniforms:wo(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(R.colorSpace)!==on,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||h!==R.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,f=R,h=R.version,p=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,v){_.getRGB(Pc,Vp(s)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,v,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:y,addToRenderList:m,dispose:w}}function R_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(T,F,D,U,B){let q=!1;const X=f(U,D,F);r!==X&&(r=X,l(r.object)),q=p(T,U,D,B),q&&x(T,U,D,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(T,F,D,U),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(T){return s.bindVertexArray(T)}function u(T){return s.deleteVertexArray(T)}function f(T,F,D){const U=D.wireframe===!0;let B=n[T.id];B===void 0&&(B={},n[T.id]=B);let q=B[F.id];q===void 0&&(q={},B[F.id]=q);let X=q[U];return X===void 0&&(X=h(c()),q[U]=X),X}function h(T){const F=[],D=[],U=[];for(let B=0;B<t;B++)F[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:U,object:T,attributes:{},index:null}}function p(T,F,D,U){const B=r.attributes,q=F.attributes;let X=0;const Z=D.getAttributes();for(const K in Z)if(Z[K].location>=0){const fe=B[K];let ge=q[K];if(ge===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(ge=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(ge=T.instanceColor)),fe===void 0||fe.attribute!==ge||ge&&fe.data!==ge.data)return!0;X++}return r.attributesNum!==X||r.index!==U}function x(T,F,D,U){const B={},q=F.attributes;let X=0;const Z=D.getAttributes();for(const K in Z)if(Z[K].location>=0){let fe=q[K];fe===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor));const ge={};ge.attribute=fe,fe&&fe.data&&(ge.data=fe.data),B[K]=ge,X++}r.attributes=B,r.attributesNum=X,r.index=U}function y(){const T=r.newAttributes;for(let F=0,D=T.length;F<D;F++)T[F]=0}function m(T){d(T,0)}function d(T,F){const D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[T]=1,U[T]===0&&(s.enableVertexAttribArray(T),U[T]=1),B[T]!==F&&(s.vertexAttribDivisor(T,F),B[T]=F)}function w(){const T=r.newAttributes,F=r.enabledAttributes;for(let D=0,U=F.length;D<U;D++)F[D]!==T[D]&&(s.disableVertexAttribArray(D),F[D]=0)}function _(T,F,D,U,B,q,X){X===!0?s.vertexAttribIPointer(T,F,D,B,q):s.vertexAttribPointer(T,F,D,U,B,q)}function v(T,F,D,U){y();const B=U.attributes,q=D.getAttributes(),X=F.defaultAttributeValues;for(const Z in q){const K=q[Z];if(K.location>=0){let oe=B[Z];if(oe===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(oe=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(oe=T.instanceColor)),oe!==void 0){const fe=oe.normalized,ge=oe.itemSize,Ce=e.get(oe);if(Ce===void 0)continue;const Be=Ce.buffer,ae=Ce.type,xe=Ce.bytesPerElement,te=ae===s.INT||ae===s.UNSIGNED_INT||oe.gpuType===_f;if(oe.isInterleavedBufferAttribute){const M=oe.data,ye=M.stride,I=oe.offset;if(M.isInstancedInterleavedBuffer){for(let Oe=0;Oe<K.locationSize;Oe++)d(K.location+Oe,M.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=M.meshPerAttribute*M.count)}else for(let Oe=0;Oe<K.locationSize;Oe++)m(K.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let Oe=0;Oe<K.locationSize;Oe++)_(K.location+Oe,ge/K.locationSize,ae,fe,ye*xe,(I+ge/K.locationSize*Oe)*xe,te)}else{if(oe.isInstancedBufferAttribute){for(let M=0;M<K.locationSize;M++)d(K.location+M,oe.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let M=0;M<K.locationSize;M++)m(K.location+M);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let M=0;M<K.locationSize;M++)_(K.location+M,ge/K.locationSize,ae,fe,ge*xe,ge/K.locationSize*M*xe,te)}}else if(X!==void 0){const fe=X[Z];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(K.location,fe);break;case 3:s.vertexAttrib3fv(K.location,fe);break;case 4:s.vertexAttrib4fv(K.location,fe);break;default:s.vertexAttrib1fv(K.location,fe)}}}}w()}function R(){C();for(const T in n){const F=n[T];for(const D in F){const U=F[D];for(const B in U)u(U[B].object),delete U[B];delete F[D]}delete n[T]}}function b(T){if(n[T.id]===void 0)return;const F=n[T.id];for(const D in F){const U=F[D];for(const B in U)u(U[B].object),delete U[B];delete F[D]}delete n[T.id]}function E(T){for(const F in n){const D=n[F];if(D[T.id]===void 0)continue;const U=D[T.id];for(const B in U)u(U[B].object),delete U[B];delete D[T.id]}}function C(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function C_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];t.update(p,n,1)}function c(l,u,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],u[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*h[y];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function P_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Di&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Ro&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==fs&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==$i&&!C)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:R,maxSamples:b}}function L_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Ks,a=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||i;return i=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const x=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=s.get(f);if(!i||x===null||x.length===0||r&&!m)r?u(null):l();else{const w=r?0:n,_=w*4;let v=d.clippingState||null;c.value=v,v=u(x,h,_,p);for(let R=0;R!==_;++R)v[R]=t[R];d.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,x){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=c.value,x!==!0||m===null){const d=p+y*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=p;_!==y;++_,v+=4)o.copy(f[_]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function I_(s){let e=new WeakMap;function t(o,a){return a===Au?o.mapping=vo:a===Ru&&(o.mapping=_o),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Au||a===Ru)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Tg(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ao=4,Td=[.125,.215,.35,.446,.526,.582],gr=20,eu=new zf,Ad=new ht;let tu=null,nu=0,iu=0,su=!1;const pr=(1+Math.sqrt(5))/2,Qr=1/pr,Rd=[new z(-pr,Qr,0),new z(pr,Qr,0),new z(-Qr,0,pr),new z(Qr,0,pr),new z(0,pr,-Qr),new z(0,pr,Qr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class Cd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){tu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tu,nu,iu),this._renderer.xr.enabled=su,e.scissorTest=!1,Lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vo||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:Ro,format:Di,colorSpace:ii,depthBuffer:!1},i=Pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D_(r)),this._blurMaterial=N_(r,e,t)}return i}_compileMaterial(e){const t=new st(this._lodPlanes[0],e);this._renderer.compile(t,eu)}_sceneToCubeUV(e,t,n,i){const a=new Nn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Ad),u.toneMapping=nr,u.autoClear=!1;const p=new bn({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),x=new st(new Is,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(Ad),y=!0);for(let d=0;d<6;d++){const w=d%3;w===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):w===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const _=this._cubeSize;Lc(i,w*_,d>2?_:0,_,_),u.setRenderTarget(i),y&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===vo||e.mapping===_o;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Lc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,eu)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rd[(i-r-1)%Rd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new st(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*gr-1),y=r/x,m=isFinite(r)?1+Math.floor(u*y):gr;m>gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gr}`);const d=[];let w=0;for(let E=0;E<gr;++E){const C=E/y,A=Math.exp(-C*C/2);d.push(A),E===0?w+=A:E<m&&(w+=2*A)}for(let E=0;E<d.length;E++)d[E]=d[E]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=x,h.mipInt.value=_-n;const v=this._sizeLods[i],R=3*v*(i>_-ao?i-_+ao:0),b=4*(this._cubeSize-v);Lc(t,R,b,3*v,2*v),c.setRenderTarget(t),c.render(f,eu)}}function D_(s){const e=[],t=[],n=[];let i=s;const r=s-ao+1+Td.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-ao?c=Td[o-s+ao-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,y=3,m=2,d=1,w=new Float32Array(y*x*p),_=new Float32Array(m*x*p),v=new Float32Array(d*x*p);for(let b=0;b<p;b++){const E=b%3*2/3-1,C=b>2?0:-1,A=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];w.set(A,y*x*b),_.set(h,m*x*b);const T=[b,b,b,b,b,b];v.set(T,d*x*b)}const R=new Jt;R.setAttribute("position",new cn(w,y)),R.setAttribute("uv",new cn(_,m)),R.setAttribute("faceIndex",new cn(v,d)),e.push(R),i>ao&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pd(s,e,t){const n=new sr(s,e,t);return n.texture.mapping=$c,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function N_(s,e,t){const n=new Float32Array(gr),i=new z(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vf(),fragmentShader:`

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
		`,blending:tr,depthTest:!1,depthWrite:!1})}function Ld(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vf(),fragmentShader:`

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
		`,blending:tr,depthTest:!1,depthWrite:!1})}function Id(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tr,depthTest:!1,depthWrite:!1})}function Vf(){return`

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
	`}function U_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Au||c===Ru,u=c===vo||c===_o;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Cd(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new Cd(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function F_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function O_(s,e,t,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete i[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const p in h)e.update(h[p],s.ARRAY_BUFFER)}function l(f){const h=[],p=f.index,x=f.attributes.position;let y=0;if(p!==null){const w=p.array;y=p.version;for(let _=0,v=w.length;_<v;_+=3){const R=w[_+0],b=w[_+1],E=w[_+2];h.push(R,b,b,E,E,R)}}else if(x!==void 0){const w=x.array;y=x.version;for(let _=0,v=w.length/3-1;_<v;_+=3){const R=_+0,b=_+1,E=_+2;h.push(R,b,b,E,E,R)}}else return;const m=new(Fp(h)?Hp:Bp)(h,1);m.version=y;const d=r.get(f);d&&e.remove(d),r.set(f,m)}function u(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function k_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){s.drawElements(n,p,r,h*o),t.update(p,n,1)}function l(h,p,x){x!==0&&(s.drawElementsInstanced(n,p,r,h*o,x),t.update(p,n,x))}function u(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,n,1)}function f(h,p,x,y){if(x===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)l(h[d]/o,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,y,0,x);let d=0;for(let w=0;w<x;w++)d+=p[w]*y[w];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function z_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function B_(s,e,t){const n=new WeakMap,i=new zt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let T=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",T)};var p=T;h!==void 0&&h.texture.dispose();const x=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),y===!0&&(v=2),m===!0&&(v=3);let R=a.attributes.position.count*v,b=1;R>e.maxTextureSize&&(b=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const E=new Float32Array(R*b*4*f),C=new kp(E,R,b,f);C.type=$i,C.needsUpdate=!0;const A=v*4;for(let F=0;F<f;F++){const D=d[F],U=w[F],B=_[F],q=R*b*4*F;for(let X=0;X<D.count;X++){const Z=X*A;x===!0&&(i.fromBufferAttribute(D,X),E[q+Z+0]=i.x,E[q+Z+1]=i.y,E[q+Z+2]=i.z,E[q+Z+3]=0),y===!0&&(i.fromBufferAttribute(U,X),E[q+Z+4]=i.x,E[q+Z+5]=i.y,E[q+Z+6]=i.z,E[q+Z+7]=0),m===!0&&(i.fromBufferAttribute(B,X),E[q+Z+8]=i.x,E[q+Z+9]=i.y,E[q+Z+10]=i.z,E[q+Z+11]=B.itemSize===4?i.w:1)}}h={count:f,texture:C,size:new $e(R,b)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const y=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(s,"morphTargetBaseInfluence",y),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function H_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const l0=new vn,Dd=new $p(1,1),u0=new kp,f0=new ug,h0=new Wp,Nd=[],Ud=[],Fd=new Float32Array(16),Od=new Float32Array(9),kd=new Float32Array(4);function No(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Nd[i];if(r===void 0&&(r=new Float32Array(i),Nd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ln(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function In(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function sl(s,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function V_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function G_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;s.uniform2fv(this.addr,e),In(t,e)}}function W_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;s.uniform3fv(this.addr,e),In(t,e)}}function X_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;s.uniform4fv(this.addr,e),In(t,e)}}function q_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Ln(t,n))return;kd.set(n),s.uniformMatrix2fv(this.addr,!1,kd),In(t,n)}}function Y_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Ln(t,n))return;Od.set(n),s.uniformMatrix3fv(this.addr,!1,Od),In(t,n)}}function j_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Ln(t,n))return;Fd.set(n),s.uniformMatrix4fv(this.addr,!1,Fd),In(t,n)}}function K_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;s.uniform2iv(this.addr,e),In(t,e)}}function Z_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;s.uniform3iv(this.addr,e),In(t,e)}}function J_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;s.uniform4iv(this.addr,e),In(t,e)}}function Q_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ey(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;s.uniform2uiv(this.addr,e),In(t,e)}}function ty(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;s.uniform3uiv(this.addr,e),In(t,e)}}function ny(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;s.uniform4uiv(this.addr,e),In(t,e)}}function iy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Dd.compareFunction=Up,r=Dd):r=l0,t.setTexture2D(e||r,i)}function sy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||f0,i)}function ry(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||h0,i)}function oy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||u0,i)}function ay(s){switch(s){case 5126:return V_;case 35664:return G_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return Y_;case 35676:return j_;case 5124:case 35670:return K_;case 35667:case 35671:return $_;case 35668:case 35672:return Z_;case 35669:case 35673:return J_;case 5125:return Q_;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}function cy(s,e){s.uniform1fv(this.addr,e)}function ly(s,e){const t=No(e,this.size,2);s.uniform2fv(this.addr,t)}function uy(s,e){const t=No(e,this.size,3);s.uniform3fv(this.addr,t)}function fy(s,e){const t=No(e,this.size,4);s.uniform4fv(this.addr,t)}function hy(s,e){const t=No(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function dy(s,e){const t=No(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function py(s,e){const t=No(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function my(s,e){s.uniform1iv(this.addr,e)}function gy(s,e){s.uniform2iv(this.addr,e)}function xy(s,e){s.uniform3iv(this.addr,e)}function vy(s,e){s.uniform4iv(this.addr,e)}function _y(s,e){s.uniform1uiv(this.addr,e)}function yy(s,e){s.uniform2uiv(this.addr,e)}function My(s,e){s.uniform3uiv(this.addr,e)}function by(s,e){s.uniform4uiv(this.addr,e)}function wy(s,e,t){const n=this.cache,i=e.length,r=sl(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||l0,r[o])}function Sy(s,e,t){const n=this.cache,i=e.length,r=sl(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||f0,r[o])}function Ey(s,e,t){const n=this.cache,i=e.length,r=sl(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||h0,r[o])}function Ty(s,e,t){const n=this.cache,i=e.length,r=sl(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||u0,r[o])}function Ay(s){switch(s){case 5126:return cy;case 35664:return ly;case 35665:return uy;case 35666:return fy;case 35674:return hy;case 35675:return dy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return vy;case 5125:return _y;case 36294:return yy;case 36295:return My;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Ty}}class Ry{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ay(t.type)}}class Cy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ay(t.type)}}class Py{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const ru=/(\w+)(\])?(\[|\.)?/g;function zd(s,e){s.seq.push(e),s.map[e.id]=e}function Ly(s,e,t){const n=s.name,i=n.length;for(ru.lastIndex=0;;){const r=ru.exec(n),o=ru.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){zd(t,l===void 0?new Ry(a,s,e):new Cy(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new Py(a),zd(t,f)),t=f}}}class Vc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Ly(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Bd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Iy=37297;let Dy=0;function Ny(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Hd=new Pt;function Uy(s){Wt._getMatrix(Hd,Wt.workingColorSpace,s);const e=`mat3( ${Hd.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(s)){case qc:return[e,"LinearTransferOETF"];case on:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Ny(s.getShaderSource(e),o)}else return i}function Fy(s,e){const t=Uy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Oy(s,e){let t;switch(e){case vm:t="Linear";break;case _m:t="Reinhard";break;case ym:t="Cineon";break;case Mm:t="ACESFilmic";break;case wm:t="AgX";break;case Sm:t="Neutral";break;case bm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ic=new z;function ky(){Wt.getLuminanceCoefficients(Ic);const s=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function By(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hy(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function pa(s){return s!==""}function Gd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(s){return s.replace(Vy,Wy)}const Gy=new Map;function Wy(s,e){let t=Ct[e];if(t===void 0){const n=Gy.get(e);if(n!==void 0)t=Ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ff(t)}const Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(s){return s.replace(Xy,qy)}function qy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Yy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_p?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===yp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ts&&(e="SHADOWMAP_TYPE_VSM"),e}function jy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case vo:case _o:e="ENVMAP_TYPE_CUBE";break;case $c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ky(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function $y(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mp:e="ENVMAP_BLENDING_MULTIPLY";break;case gm:e="ENVMAP_BLENDING_MIX";break;case xm:e="ENVMAP_BLENDING_ADD";break}return e}function Zy(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Jy(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Yy(t),l=jy(t),u=Ky(t),f=$y(t),h=Zy(t),p=zy(t),x=By(r),y=i.createProgram();let m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(pa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(pa).join(`
`),d.length>0&&(d+=`
`)):(m=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),d=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nr?"#define TONE_MAPPING":"",t.toneMapping!==nr?Ct.tonemapping_pars_fragment:"",t.toneMapping!==nr?Oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Fy("linearToOutputTexel",t.outputColorSpace),ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=ff(o),o=Gd(o,t),o=Wd(o,t),a=ff(a),a=Gd(a,t),a=Wd(a,t),o=Xd(o),a=Xd(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const _=w+m+o,v=w+d+a,R=Bd(i,i.VERTEX_SHADER,_),b=Bd(i,i.FRAGMENT_SHADER,v);i.attachShader(y,R),i.attachShader(y,b),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function E(F){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(y).trim(),U=i.getShaderInfoLog(R).trim(),B=i.getShaderInfoLog(b).trim();let q=!0,X=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,R,b);else{const Z=Vd(i,R,"vertex"),K=Vd(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+Z+`
`+K)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||B==="")&&(X=!1);X&&(F.diagnostics={runnable:q,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:d}})}i.deleteShader(R),i.deleteShader(b),C=new Vc(i,y),A=Hy(i,y)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(y,Iy)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=b,this}let Qy=0;class eM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new tM(e),t.set(e,n)),n}}class tM{constructor(e){this.id=Qy++,this.code=e,this.usedTimes=0}}function nM(s,e,t,n,i,r,o){const a=new Tf,c=new eM,l=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let p=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,T,F,D,U){const B=D.fog,q=U.geometry,X=A.isMeshStandardMaterial?D.environment:null,Z=(A.isMeshStandardMaterial?t:e).get(A.envMap||X),K=Z&&Z.mapping===$c?Z.image.height:null,oe=x[A.type];A.precision!==null&&(p=i.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));const fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ge=fe!==void 0?fe.length:0;let Ce=0;q.morphAttributes.position!==void 0&&(Ce=1),q.morphAttributes.normal!==void 0&&(Ce=2),q.morphAttributes.color!==void 0&&(Ce=3);let Be,ae,xe,te;if(oe){const Tt=cs[oe];Be=Tt.vertexShader,ae=Tt.fragmentShader}else Be=A.vertexShader,ae=A.fragmentShader,c.update(A),xe=c.getVertexShaderID(A),te=c.getFragmentShaderID(A);const M=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),I=U.isInstancedMesh===!0,Oe=U.isBatchedMesh===!0,Ge=!!A.map,S=!!A.matcap,Ee=!!Z,H=!!A.aoMap,ue=!!A.lightMap,pe=!!A.bumpMap,Ne=!!A.normalMap,Me=!!A.displacementMap,Ke=!!A.emissiveMap,re=!!A.metalnessMap,N=!!A.roughnessMap,P=A.anisotropy>0,J=A.clearcoat>0,he=A.dispersion>0,Ae=A.iridescence>0,we=A.sheen>0,ze=A.transmission>0,He=P&&!!A.anisotropyMap,ve=J&&!!A.clearcoatMap,We=J&&!!A.clearcoatNormalMap,$=J&&!!A.clearcoatRoughnessMap,de=Ae&&!!A.iridescenceMap,G=Ae&&!!A.iridescenceThicknessMap,ee=we&&!!A.sheenColorMap,ce=we&&!!A.sheenRoughnessMap,Pe=!!A.specularMap,Ue=!!A.specularColorMap,je=!!A.specularIntensityMap,Y=ze&&!!A.transmissionMap,De=ze&&!!A.thicknessMap,me=!!A.gradientMap,Re=!!A.alphaMap,Xe=A.alphaTest>0,qe=!!A.alphaHash,ot=!!A.extensions;let St=nr;A.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(St=s.toneMapping);const Vt={shaderID:oe,shaderType:A.type,shaderName:A.name,vertexShader:Be,fragmentShader:ae,defines:A.defines,customVertexShaderID:xe,customFragmentShaderID:te,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Oe,batchingColor:Oe&&U._colorsTexture!==null,instancing:I,instancingColor:I&&U.instanceColor!==null,instancingMorph:I&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:M===null?s.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ii,alphaToCoverage:!!A.alphaToCoverage,map:Ge,matcap:S,envMap:Ee,envMapMode:Ee&&Z.mapping,envMapCubeUVHeight:K,aoMap:H,lightMap:ue,bumpMap:pe,normalMap:Ne,displacementMap:h&&Me,emissiveMap:Ke,normalMapObjectSpace:Ne&&A.normalMapType===Pm,normalMapTangentSpace:Ne&&A.normalMapType===Np,metalnessMap:re,roughnessMap:N,anisotropy:P,anisotropyMap:He,clearcoat:J,clearcoatMap:ve,clearcoatNormalMap:We,clearcoatRoughnessMap:$,dispersion:he,iridescence:Ae,iridescenceMap:de,iridescenceThicknessMap:G,sheen:we,sheenColorMap:ee,sheenRoughnessMap:ce,specularMap:Pe,specularColorMap:Ue,specularIntensityMap:je,transmission:ze,transmissionMap:Y,thicknessMap:De,gradientMap:me,opaque:A.transparent===!1&&A.blending===uo&&A.alphaToCoverage===!1,alphaMap:Re,alphaTest:Xe,alphaHash:qe,combine:A.combine,mapUv:Ge&&y(A.map.channel),aoMapUv:H&&y(A.aoMap.channel),lightMapUv:ue&&y(A.lightMap.channel),bumpMapUv:pe&&y(A.bumpMap.channel),normalMapUv:Ne&&y(A.normalMap.channel),displacementMapUv:Me&&y(A.displacementMap.channel),emissiveMapUv:Ke&&y(A.emissiveMap.channel),metalnessMapUv:re&&y(A.metalnessMap.channel),roughnessMapUv:N&&y(A.roughnessMap.channel),anisotropyMapUv:He&&y(A.anisotropyMap.channel),clearcoatMapUv:ve&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:We&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:G&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:ce&&y(A.sheenRoughnessMap.channel),specularMapUv:Pe&&y(A.specularMap.channel),specularColorMapUv:Ue&&y(A.specularColorMap.channel),specularIntensityMapUv:je&&y(A.specularIntensityMap.channel),transmissionMapUv:Y&&y(A.transmissionMap.channel),thicknessMapUv:De&&y(A.thicknessMap.channel),alphaMapUv:Re&&y(A.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ne||P),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(Ge||Re),fog:!!B,useFog:A.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ce,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:St,decodeVideoTexture:Ge&&A.map.isVideoTexture===!0&&Wt.getTransfer(A.map.colorSpace)===on,decodeVideoTextureEmissive:Ke&&A.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(A.emissiveMap.colorSpace)===on,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===yi,flipSided:A.side===ti,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ot&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&A.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function d(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const F in A.defines)T.push(F),T.push(A.defines[F]);return A.isRawShaderMaterial===!1&&(w(T,A),_(T,A),T.push(s.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function w(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function _(A,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),A.push(a.mask)}function v(A){const T=x[A.type];let F;if(T){const D=cs[T];F=bg.clone(D.uniforms)}else F=A.uniforms;return F}function R(A,T){let F;for(let D=0,U=u.length;D<U;D++){const B=u[D];if(B.cacheKey===T){F=B,++F.usedTimes;break}}return F===void 0&&(F=new Jy(s,T,A,r),u.push(F)),F}function b(A){if(--A.usedTimes===0){const T=u.indexOf(A);u[T]=u[u.length-1],u.pop(),A.destroy()}}function E(A){c.remove(A)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:R,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:C}}function iM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function sM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Yd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,p,x,y,m){let d=s[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:m},s[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=y,d.group=m),e++,d}function a(f,h,p,x,y,m){const d=o(f,h,p,x,y,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function c(f,h,p,x,y,m){const d=o(f,h,p,x,y,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,h){t.length>1&&t.sort(f||sM),n.length>1&&n.sort(h||Yd),i.length>1&&i.sort(h||Yd)}function u(){for(let f=e,h=s.length;f<h;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function rM(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new jd,s.set(n,[o])):i>=r.length?(o=new jd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function oM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ht};break;case"SpotLight":t={position:new z,direction:new z,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function aM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let cM=0;function lM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function uM(s){const e=new oM,t=aM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const i=new z,r=new mt,o=new mt;function a(l){let u=0,f=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,x=0,y=0,m=0,d=0,w=0,_=0,v=0,R=0,b=0,E=0;l.sort(lM);for(let A=0,T=l.length;A<T;A++){const F=l[A],D=F.color,U=F.intensity,B=F.distance,q=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=D.r*U,f+=D.g*U,h+=D.b*U;else if(F.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(F.sh.coefficients[X],U);E++}else if(F.isDirectionalLight){const X=e.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const Z=F.shadow,K=t.get(F);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=F.shadow.matrix,w++}n.directional[p]=X,p++}else if(F.isSpotLight){const X=e.get(F);X.position.setFromMatrixPosition(F.matrixWorld),X.color.copy(D).multiplyScalar(U),X.distance=B,X.coneCos=Math.cos(F.angle),X.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),X.decay=F.decay,n.spot[y]=X;const Z=F.shadow;if(F.map&&(n.spotLightMap[R]=F.map,R++,Z.updateMatrices(F),F.castShadow&&b++),n.spotLightMatrix[y]=Z.matrix,F.castShadow){const K=t.get(F);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=q,v++}y++}else if(F.isRectAreaLight){const X=e.get(F);X.color.copy(D).multiplyScalar(U),X.halfWidth.set(F.width*.5,0,0),X.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=X,m++}else if(F.isPointLight){const X=e.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),X.distance=F.distance,X.decay=F.decay,F.castShadow){const Z=F.shadow,K=t.get(F);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=F.shadow.matrix,_++}n.point[x]=X,x++}else if(F.isHemisphereLight){const X=e.get(F);X.skyColor.copy(F.color).multiplyScalar(U),X.groundColor.copy(F.groundColor).multiplyScalar(U),n.hemi[d]=X,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==p||C.pointLength!==x||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==w||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==R||C.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,C.directionalLength=p,C.pointLength=x,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=w,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=R,C.numLightProbes=E,n.version=cM++)}function c(l,u){let f=0,h=0,p=0,x=0,y=0;const m=u.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){const _=l[d];if(_.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(_.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const v=n.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function Kd(s){const e=new uM(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function fM(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Kd(s),e.set(i,[a])):r>=o.length?(a=new Kd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const hM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dM=`uniform sampler2D shadow_pass;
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
}`;function pM(s,e,t){let n=new Jc;const i=new $e,r=new $e,o=new zt,a=new h1({depthPacking:Cm}),c=new d1,l={},u=t.maxTextureSize,f={[ls]:ti,[ti]:ls,[yi]:yi},h=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:hM,fragmentShader:dM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const x=new Jt;x.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new st(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_p;let d=this.type;this.render=function(b,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const A=s.getRenderTarget(),T=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),D=s.state;D.setBlending(tr),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=d!==Ts&&this.type===Ts,B=d===Ts&&this.type!==Ts;for(let q=0,X=b.length;q<X;q++){const Z=b[q],K=Z.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);const oe=K.getFrameExtents();if(i.multiply(oe),r.copy(K.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/oe.x),i.x=r.x*oe.x,K.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/oe.y),i.y=r.y*oe.y,K.mapSize.y=r.y)),K.map===null||U===!0||B===!0){const ge=this.type!==Ts?{minFilter:ni,magFilter:ni}:{};K.map!==null&&K.map.dispose(),K.map=new sr(i.x,i.y,ge),K.map.texture.name=Z.name+".shadowMap",K.camera.updateProjectionMatrix()}s.setRenderTarget(K.map),s.clear();const fe=K.getViewportCount();for(let ge=0;ge<fe;ge++){const Ce=K.getViewport(ge);o.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),D.viewport(o),K.updateMatrices(Z,ge),n=K.getFrustum(),v(E,C,K.camera,Z,this.type)}K.isPointLightShadow!==!0&&this.type===Ts&&w(K,C),K.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(A,T,F)};function w(b,E){const C=e.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new sr(i.x,i.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,C,h,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,C,p,y,null)}function _(b,E,C,A){let T=null;const F=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)T=F;else if(T=C.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=T.uuid,U=E.uuid;let B=l[D];B===void 0&&(B={},l[D]=B);let q=B[U];q===void 0&&(q=T.clone(),B[U]=q,E.addEventListener("dispose",R)),T=q}if(T.visible=E.visible,T.wireframe=E.wireframe,A===Ts?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:f[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const D=s.properties.get(T);D.light=C}return T}function v(b,E,C,A,T){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Ts)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const U=e.update(b),B=b.material;if(Array.isArray(B)){const q=U.groups;for(let X=0,Z=q.length;X<Z;X++){const K=q[X],oe=B[K.materialIndex];if(oe&&oe.visible){const fe=_(b,oe,A,T);b.onBeforeShadow(s,b,E,C,U,fe,K),s.renderBufferDirect(C,null,U,fe,b,K),b.onAfterShadow(s,b,E,C,U,fe,K)}}}else if(B.visible){const q=_(b,B,A,T);b.onBeforeShadow(s,b,E,C,U,q,null),s.renderBufferDirect(C,null,U,q,b,null),b.onAfterShadow(s,b,E,C,U,q,null)}}const D=b.children;for(let U=0,B=D.length;U<B;U++)v(D[U],E,C,A,T)}function R(b){b.target.removeEventListener("dispose",R);for(const C in l){const A=l[C],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const mM={[_u]:yu,[Mu]:Su,[bu]:Eu,[xo]:wu,[yu]:_u,[Su]:Mu,[Eu]:bu,[wu]:xo};function gM(s,e){function t(){let Y=!1;const De=new zt;let me=null;const Re=new zt(0,0,0,0);return{setMask:function(Xe){me!==Xe&&!Y&&(s.colorMask(Xe,Xe,Xe,Xe),me=Xe)},setLocked:function(Xe){Y=Xe},setClear:function(Xe,qe,ot,St,Vt){Vt===!0&&(Xe*=St,qe*=St,ot*=St),De.set(Xe,qe,ot,St),Re.equals(De)===!1&&(s.clearColor(Xe,qe,ot,St),Re.copy(De))},reset:function(){Y=!1,me=null,Re.set(-1,0,0,0)}}}function n(){let Y=!1,De=!1,me=null,Re=null,Xe=null;return{setReversed:function(qe){if(De!==qe){const ot=e.get("EXT_clip_control");De?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const St=Xe;Xe=null,this.setClear(St)}De=qe},getReversed:function(){return De},setTest:function(qe){qe?M(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(qe){me!==qe&&!Y&&(s.depthMask(qe),me=qe)},setFunc:function(qe){if(De&&(qe=mM[qe]),Re!==qe){switch(qe){case _u:s.depthFunc(s.NEVER);break;case yu:s.depthFunc(s.ALWAYS);break;case Mu:s.depthFunc(s.LESS);break;case xo:s.depthFunc(s.LEQUAL);break;case bu:s.depthFunc(s.EQUAL);break;case wu:s.depthFunc(s.GEQUAL);break;case Su:s.depthFunc(s.GREATER);break;case Eu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Re=qe}},setLocked:function(qe){Y=qe},setClear:function(qe){Xe!==qe&&(De&&(qe=1-qe),s.clearDepth(qe),Xe=qe)},reset:function(){Y=!1,me=null,Re=null,Xe=null,De=!1}}}function i(){let Y=!1,De=null,me=null,Re=null,Xe=null,qe=null,ot=null,St=null,Vt=null;return{setTest:function(Tt){Y||(Tt?M(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(Tt){De!==Tt&&!Y&&(s.stencilMask(Tt),De=Tt)},setFunc:function(Tt,vt,Dt){(me!==Tt||Re!==vt||Xe!==Dt)&&(s.stencilFunc(Tt,vt,Dt),me=Tt,Re=vt,Xe=Dt)},setOp:function(Tt,vt,Dt){(qe!==Tt||ot!==vt||St!==Dt)&&(s.stencilOp(Tt,vt,Dt),qe=Tt,ot=vt,St=Dt)},setLocked:function(Tt){Y=Tt},setClear:function(Tt){Vt!==Tt&&(s.clearStencil(Tt),Vt=Tt)},reset:function(){Y=!1,De=null,me=null,Re=null,Xe=null,qe=null,ot=null,St=null,Vt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,p=[],x=null,y=!1,m=null,d=null,w=null,_=null,v=null,R=null,b=null,E=new ht(0,0,0),C=0,A=!1,T=null,F=null,D=null,U=null,B=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Z=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=Z>=1):K.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=Z>=2);let oe=null,fe={};const ge=s.getParameter(s.SCISSOR_BOX),Ce=s.getParameter(s.VIEWPORT),Be=new zt().fromArray(ge),ae=new zt().fromArray(Ce);function xe(Y,De,me,Re){const Xe=new Uint8Array(4),qe=s.createTexture();s.bindTexture(Y,qe),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ot=0;ot<me;ot++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(De,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,Xe):s.texImage2D(De+ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Xe);return qe}const te={};te[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),M(s.DEPTH_TEST),o.setFunc(xo),pe(!1),Ne(Th),M(s.CULL_FACE),H(tr);function M(Y){u[Y]!==!0&&(s.enable(Y),u[Y]=!0)}function ye(Y){u[Y]!==!1&&(s.disable(Y),u[Y]=!1)}function I(Y,De){return f[Y]!==De?(s.bindFramebuffer(Y,De),f[Y]=De,Y===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=De),Y===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=De),!0):!1}function Oe(Y,De){let me=p,Re=!1;if(Y){me=h.get(De),me===void 0&&(me=[],h.set(De,me));const Xe=Y.textures;if(me.length!==Xe.length||me[0]!==s.COLOR_ATTACHMENT0){for(let qe=0,ot=Xe.length;qe<ot;qe++)me[qe]=s.COLOR_ATTACHMENT0+qe;me.length=Xe.length,Re=!0}}else me[0]!==s.BACK&&(me[0]=s.BACK,Re=!0);Re&&s.drawBuffers(me)}function Ge(Y){return x!==Y?(s.useProgram(Y),x=Y,!0):!1}const S={[mr]:s.FUNC_ADD,[Q0]:s.FUNC_SUBTRACT,[em]:s.FUNC_REVERSE_SUBTRACT};S[tm]=s.MIN,S[nm]=s.MAX;const Ee={[im]:s.ZERO,[sm]:s.ONE,[rm]:s.SRC_COLOR,[xu]:s.SRC_ALPHA,[fm]:s.SRC_ALPHA_SATURATE,[lm]:s.DST_COLOR,[am]:s.DST_ALPHA,[om]:s.ONE_MINUS_SRC_COLOR,[vu]:s.ONE_MINUS_SRC_ALPHA,[um]:s.ONE_MINUS_DST_COLOR,[cm]:s.ONE_MINUS_DST_ALPHA,[hm]:s.CONSTANT_COLOR,[dm]:s.ONE_MINUS_CONSTANT_COLOR,[pm]:s.CONSTANT_ALPHA,[mm]:s.ONE_MINUS_CONSTANT_ALPHA};function H(Y,De,me,Re,Xe,qe,ot,St,Vt,Tt){if(Y===tr){y===!0&&(ye(s.BLEND),y=!1);return}if(y===!1&&(M(s.BLEND),y=!0),Y!==J0){if(Y!==m||Tt!==A){if((d!==mr||v!==mr)&&(s.blendEquation(s.FUNC_ADD),d=mr,v=mr),Tt)switch(Y){case uo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ba:s.blendFunc(s.ONE,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case uo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ba:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}w=null,_=null,R=null,b=null,E.set(0,0,0),C=0,m=Y,A=Tt}return}Xe=Xe||De,qe=qe||me,ot=ot||Re,(De!==d||Xe!==v)&&(s.blendEquationSeparate(S[De],S[Xe]),d=De,v=Xe),(me!==w||Re!==_||qe!==R||ot!==b)&&(s.blendFuncSeparate(Ee[me],Ee[Re],Ee[qe],Ee[ot]),w=me,_=Re,R=qe,b=ot),(St.equals(E)===!1||Vt!==C)&&(s.blendColor(St.r,St.g,St.b,Vt),E.copy(St),C=Vt),m=Y,A=!1}function ue(Y,De){Y.side===yi?ye(s.CULL_FACE):M(s.CULL_FACE);let me=Y.side===ti;De&&(me=!me),pe(me),Y.blending===uo&&Y.transparent===!1?H(tr):H(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const Re=Y.stencilWrite;a.setTest(Re),Re&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ke(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?M(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function pe(Y){T!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),T=Y)}function Ne(Y){Y!==$0?(M(s.CULL_FACE),Y!==F&&(Y===Th?s.cullFace(s.BACK):Y===Z0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),F=Y}function Me(Y){Y!==D&&(X&&s.lineWidth(Y),D=Y)}function Ke(Y,De,me){Y?(M(s.POLYGON_OFFSET_FILL),(U!==De||B!==me)&&(s.polygonOffset(De,me),U=De,B=me)):ye(s.POLYGON_OFFSET_FILL)}function re(Y){Y?M(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function N(Y){Y===void 0&&(Y=s.TEXTURE0+q-1),oe!==Y&&(s.activeTexture(Y),oe=Y)}function P(Y,De,me){me===void 0&&(oe===null?me=s.TEXTURE0+q-1:me=oe);let Re=fe[me];Re===void 0&&(Re={type:void 0,texture:void 0},fe[me]=Re),(Re.type!==Y||Re.texture!==De)&&(oe!==me&&(s.activeTexture(me),oe=me),s.bindTexture(Y,De||te[Y]),Re.type=Y,Re.texture=De)}function J(){const Y=fe[oe];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function he(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ae(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function He(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ve(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function We(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function de(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function G(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(Y){Be.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Be.copy(Y))}function ce(Y){ae.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ae.copy(Y))}function Pe(Y,De){let me=l.get(De);me===void 0&&(me=new WeakMap,l.set(De,me));let Re=me.get(Y);Re===void 0&&(Re=s.getUniformBlockIndex(De,Y.name),me.set(Y,Re))}function Ue(Y,De){const Re=l.get(De).get(Y);c.get(De)!==Re&&(s.uniformBlockBinding(De,Re,Y.__bindingPointIndex),c.set(De,Re))}function je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},oe=null,fe={},f={},h=new WeakMap,p=[],x=null,y=!1,m=null,d=null,w=null,_=null,v=null,R=null,b=null,E=new ht(0,0,0),C=0,A=!1,T=null,F=null,D=null,U=null,B=null,Be.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:M,disable:ye,bindFramebuffer:I,drawBuffers:Oe,useProgram:Ge,setBlending:H,setMaterial:ue,setFlipSided:pe,setCullFace:Ne,setLineWidth:Me,setPolygonOffset:Ke,setScissorTest:re,activeTexture:N,bindTexture:P,unbindTexture:J,compressedTexImage2D:he,compressedTexImage3D:Ae,texImage2D:de,texImage3D:G,updateUBOMapping:Pe,uniformBlockBinding:Ue,texStorage2D:We,texStorage3D:$,texSubImage2D:we,texSubImage3D:ze,compressedTexSubImage2D:He,compressedTexSubImage3D:ve,scissor:ee,viewport:ce,reset:je}}function xM(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,P){return p?new OffscreenCanvas(N,P):Ta("canvas")}function y(N,P,J){let he=1;const Ae=re(N);if((Ae.width>J||Ae.height>J)&&(he=J/Math.max(Ae.width,Ae.height)),he<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const we=Math.floor(he*Ae.width),ze=Math.floor(he*Ae.height);f===void 0&&(f=x(we,ze));const He=P?x(we,ze):f;return He.width=we,He.height=ze,He.getContext("2d").drawImage(N,0,0,we,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ae.width+"x"+Ae.height+") to ("+we+"x"+ze+")."),He}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ae.width+"x"+Ae.height+")."),N;return N}function m(N){return N.generateMipmaps}function d(N){s.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(N,P,J,he,Ae=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let we=P;if(P===s.RED&&(J===s.FLOAT&&(we=s.R32F),J===s.HALF_FLOAT&&(we=s.R16F),J===s.UNSIGNED_BYTE&&(we=s.R8)),P===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(we=s.R8UI),J===s.UNSIGNED_SHORT&&(we=s.R16UI),J===s.UNSIGNED_INT&&(we=s.R32UI),J===s.BYTE&&(we=s.R8I),J===s.SHORT&&(we=s.R16I),J===s.INT&&(we=s.R32I)),P===s.RG&&(J===s.FLOAT&&(we=s.RG32F),J===s.HALF_FLOAT&&(we=s.RG16F),J===s.UNSIGNED_BYTE&&(we=s.RG8)),P===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(we=s.RG8UI),J===s.UNSIGNED_SHORT&&(we=s.RG16UI),J===s.UNSIGNED_INT&&(we=s.RG32UI),J===s.BYTE&&(we=s.RG8I),J===s.SHORT&&(we=s.RG16I),J===s.INT&&(we=s.RG32I)),P===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(we=s.RGB8UI),J===s.UNSIGNED_SHORT&&(we=s.RGB16UI),J===s.UNSIGNED_INT&&(we=s.RGB32UI),J===s.BYTE&&(we=s.RGB8I),J===s.SHORT&&(we=s.RGB16I),J===s.INT&&(we=s.RGB32I)),P===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(we=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(we=s.RGBA16UI),J===s.UNSIGNED_INT&&(we=s.RGBA32UI),J===s.BYTE&&(we=s.RGBA8I),J===s.SHORT&&(we=s.RGBA16I),J===s.INT&&(we=s.RGBA32I)),P===s.RGB&&J===s.UNSIGNED_INT_5_9_9_9_REV&&(we=s.RGB9_E5),P===s.RGBA){const ze=Ae?qc:Wt.getTransfer(he);J===s.FLOAT&&(we=s.RGBA32F),J===s.HALF_FLOAT&&(we=s.RGBA16F),J===s.UNSIGNED_BYTE&&(we=ze===on?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(we=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(we=s.RGB5_A1)}return(we===s.R16F||we===s.R32F||we===s.RG16F||we===s.RG32F||we===s.RGBA16F||we===s.RGBA32F)&&e.get("EXT_color_buffer_float"),we}function v(N,P){let J;return N?P===null||P===yr||P===yo?J=s.DEPTH24_STENCIL8:P===$i?J=s.DEPTH32F_STENCIL8:P===wa&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===yr||P===yo?J=s.DEPTH_COMPONENT24:P===$i?J=s.DEPTH_COMPONENT32F:P===wa&&(J=s.DEPTH_COMPONENT16),J}function R(N,P){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==ni&&N.minFilter!==ci?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function b(N){const P=N.target;P.removeEventListener("dispose",b),C(P),P.isVideoTexture&&u.delete(P)}function E(N){const P=N.target;P.removeEventListener("dispose",E),T(P)}function C(N){const P=n.get(N);if(P.__webglInit===void 0)return;const J=N.source,he=h.get(J);if(he){const Ae=he[P.__cacheKey];Ae.usedTimes--,Ae.usedTimes===0&&A(N),Object.keys(he).length===0&&h.delete(J)}n.remove(N)}function A(N){const P=n.get(N);s.deleteTexture(P.__webglTexture);const J=N.source,he=h.get(J);delete he[P.__cacheKey],o.memory.textures--}function T(N){const P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(P.__webglFramebuffer[he]))for(let Ae=0;Ae<P.__webglFramebuffer[he].length;Ae++)s.deleteFramebuffer(P.__webglFramebuffer[he][Ae]);else s.deleteFramebuffer(P.__webglFramebuffer[he]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[he])}else{if(Array.isArray(P.__webglFramebuffer))for(let he=0;he<P.__webglFramebuffer.length;he++)s.deleteFramebuffer(P.__webglFramebuffer[he]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let he=0;he<P.__webglColorRenderbuffer.length;he++)P.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[he]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const J=N.textures;for(let he=0,Ae=J.length;he<Ae;he++){const we=n.get(J[he]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(J[he])}n.remove(N)}let F=0;function D(){F=0}function U(){const N=F;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),F+=1,N}function B(N){const P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function q(N,P){const J=n.get(N);if(N.isVideoTexture&&Me(N),N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){const he=N.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(J,N,P);return}}t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+P)}function X(N,P){const J=n.get(N);if(N.version>0&&J.__version!==N.version){ae(J,N,P);return}t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+P)}function Z(N,P){const J=n.get(N);if(N.version>0&&J.__version!==N.version){ae(J,N,P);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+P)}function K(N,P){const J=n.get(N);if(N.version>0&&J.__version!==N.version){xe(J,N,P);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+P)}const oe={[us]:s.REPEAT,[Qs]:s.CLAMP_TO_EDGE,[Xc]:s.MIRRORED_REPEAT},fe={[ni]:s.NEAREST,[wp]:s.NEAREST_MIPMAP_NEAREST,[da]:s.NEAREST_MIPMAP_LINEAR,[ci]:s.LINEAR,[Fc]:s.LINEAR_MIPMAP_NEAREST,[Rs]:s.LINEAR_MIPMAP_LINEAR},ge={[Lm]:s.NEVER,[Om]:s.ALWAYS,[Im]:s.LESS,[Up]:s.LEQUAL,[Dm]:s.EQUAL,[Fm]:s.GEQUAL,[Nm]:s.GREATER,[Um]:s.NOTEQUAL};function Ce(N,P){if(P.type===$i&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===ci||P.magFilter===Fc||P.magFilter===da||P.magFilter===Rs||P.minFilter===ci||P.minFilter===Fc||P.minFilter===da||P.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,oe[P.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,oe[P.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,oe[P.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,fe[P.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,fe[P.minFilter]),P.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,ge[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ni||P.minFilter!==da&&P.minFilter!==Rs||P.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Be(N,P){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",b));const he=P.source;let Ae=h.get(he);Ae===void 0&&(Ae={},h.set(he,Ae));const we=B(P);if(we!==N.__cacheKey){Ae[we]===void 0&&(Ae[we]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),Ae[we].usedTimes++;const ze=Ae[N.__cacheKey];ze!==void 0&&(Ae[N.__cacheKey].usedTimes--,ze.usedTimes===0&&A(P)),N.__cacheKey=we,N.__webglTexture=Ae[we].texture}return J}function ae(N,P,J){let he=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(he=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(he=s.TEXTURE_3D);const Ae=Be(N,P),we=P.source;t.bindTexture(he,N.__webglTexture,s.TEXTURE0+J);const ze=n.get(we);if(we.version!==ze.__version||Ae===!0){t.activeTexture(s.TEXTURE0+J);const He=Wt.getPrimaries(Wt.workingColorSpace),ve=P.colorSpace===Js?null:Wt.getPrimaries(P.colorSpace),We=P.colorSpace===Js||He===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let $=y(P.image,!1,i.maxTextureSize);$=Ke(P,$);const de=r.convert(P.format,P.colorSpace),G=r.convert(P.type);let ee=_(P.internalFormat,de,G,P.colorSpace,P.isVideoTexture);Ce(he,P);let ce;const Pe=P.mipmaps,Ue=P.isVideoTexture!==!0,je=ze.__version===void 0||Ae===!0,Y=we.dataReady,De=R(P,$);if(P.isDepthTexture)ee=v(P.format===Mo,P.type),je&&(Ue?t.texStorage2D(s.TEXTURE_2D,1,ee,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,ee,$.width,$.height,0,de,G,null));else if(P.isDataTexture)if(Pe.length>0){Ue&&je&&t.texStorage2D(s.TEXTURE_2D,De,ee,Pe[0].width,Pe[0].height);for(let me=0,Re=Pe.length;me<Re;me++)ce=Pe[me],Ue?Y&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,ce.width,ce.height,de,G,ce.data):t.texImage2D(s.TEXTURE_2D,me,ee,ce.width,ce.height,0,de,G,ce.data);P.generateMipmaps=!1}else Ue?(je&&t.texStorage2D(s.TEXTURE_2D,De,ee,$.width,$.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,de,G,$.data)):t.texImage2D(s.TEXTURE_2D,0,ee,$.width,$.height,0,de,G,$.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ue&&je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,ee,Pe[0].width,Pe[0].height,$.depth);for(let me=0,Re=Pe.length;me<Re;me++)if(ce=Pe[me],P.format!==Di)if(de!==null)if(Ue){if(Y)if(P.layerUpdates.size>0){const Xe=Ed(ce.width,ce.height,P.format,P.type);for(const qe of P.layerUpdates){const ot=ce.data.subarray(qe*Xe/ce.data.BYTES_PER_ELEMENT,(qe+1)*Xe/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,qe,ce.width,ce.height,1,de,ot)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,ce.width,ce.height,$.depth,de,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,ee,ce.width,ce.height,$.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,ce.width,ce.height,$.depth,de,G,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,ee,ce.width,ce.height,$.depth,0,de,G,ce.data)}else{Ue&&je&&t.texStorage2D(s.TEXTURE_2D,De,ee,Pe[0].width,Pe[0].height);for(let me=0,Re=Pe.length;me<Re;me++)ce=Pe[me],P.format!==Di?de!==null?Ue?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,ce.width,ce.height,de,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,me,ee,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?Y&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,ce.width,ce.height,de,G,ce.data):t.texImage2D(s.TEXTURE_2D,me,ee,ce.width,ce.height,0,de,G,ce.data)}else if(P.isDataArrayTexture)if(Ue){if(je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,ee,$.width,$.height,$.depth),Y)if(P.layerUpdates.size>0){const me=Ed($.width,$.height,P.format,P.type);for(const Re of P.layerUpdates){const Xe=$.data.subarray(Re*me/$.data.BYTES_PER_ELEMENT,(Re+1)*me/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Re,$.width,$.height,1,de,G,Xe)}P.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,de,G,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,de,G,$.data);else if(P.isData3DTexture)Ue?(je&&t.texStorage3D(s.TEXTURE_3D,De,ee,$.width,$.height,$.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,de,G,$.data)):t.texImage3D(s.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,de,G,$.data);else if(P.isFramebufferTexture){if(je)if(Ue)t.texStorage2D(s.TEXTURE_2D,De,ee,$.width,$.height);else{let me=$.width,Re=$.height;for(let Xe=0;Xe<De;Xe++)t.texImage2D(s.TEXTURE_2D,Xe,ee,me,Re,0,de,G,null),me>>=1,Re>>=1}}else if(Pe.length>0){if(Ue&&je){const me=re(Pe[0]);t.texStorage2D(s.TEXTURE_2D,De,ee,me.width,me.height)}for(let me=0,Re=Pe.length;me<Re;me++)ce=Pe[me],Ue?Y&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,de,G,ce):t.texImage2D(s.TEXTURE_2D,me,ee,de,G,ce);P.generateMipmaps=!1}else if(Ue){if(je){const me=re($);t.texStorage2D(s.TEXTURE_2D,De,ee,me.width,me.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de,G,$)}else t.texImage2D(s.TEXTURE_2D,0,ee,de,G,$);m(P)&&d(he),ze.__version=we.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function xe(N,P,J){if(P.image.length!==6)return;const he=Be(N,P),Ae=P.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+J);const we=n.get(Ae);if(Ae.version!==we.__version||he===!0){t.activeTexture(s.TEXTURE0+J);const ze=Wt.getPrimaries(Wt.workingColorSpace),He=P.colorSpace===Js?null:Wt.getPrimaries(P.colorSpace),ve=P.colorSpace===Js||ze===He?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const We=P.isCompressedTexture||P.image[0].isCompressedTexture,$=P.image[0]&&P.image[0].isDataTexture,de=[];for(let Re=0;Re<6;Re++)!We&&!$?de[Re]=y(P.image[Re],!0,i.maxCubemapSize):de[Re]=$?P.image[Re].image:P.image[Re],de[Re]=Ke(P,de[Re]);const G=de[0],ee=r.convert(P.format,P.colorSpace),ce=r.convert(P.type),Pe=_(P.internalFormat,ee,ce,P.colorSpace),Ue=P.isVideoTexture!==!0,je=we.__version===void 0||he===!0,Y=Ae.dataReady;let De=R(P,G);Ce(s.TEXTURE_CUBE_MAP,P);let me;if(We){Ue&&je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Pe,G.width,G.height);for(let Re=0;Re<6;Re++){me=de[Re].mipmaps;for(let Xe=0;Xe<me.length;Xe++){const qe=me[Xe];P.format!==Di?ee!==null?Ue?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Xe,0,0,qe.width,qe.height,ee,qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Xe,Pe,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Xe,0,0,qe.width,qe.height,ee,ce,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Xe,Pe,qe.width,qe.height,0,ee,ce,qe.data)}}}else{if(me=P.mipmaps,Ue&&je){me.length>0&&De++;const Re=re(de[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Pe,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if($){Ue?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,de[Re].width,de[Re].height,ee,ce,de[Re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Pe,de[Re].width,de[Re].height,0,ee,ce,de[Re].data);for(let Xe=0;Xe<me.length;Xe++){const ot=me[Xe].image[Re].image;Ue?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Xe+1,0,0,ot.width,ot.height,ee,ce,ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Xe+1,Pe,ot.width,ot.height,0,ee,ce,ot.data)}}else{Ue?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ee,ce,de[Re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Pe,ee,ce,de[Re]);for(let Xe=0;Xe<me.length;Xe++){const qe=me[Xe];Ue?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Xe+1,0,0,ee,ce,qe.image[Re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Xe+1,Pe,ee,ce,qe.image[Re])}}}m(P)&&d(s.TEXTURE_CUBE_MAP),we.__version=Ae.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function te(N,P,J,he,Ae,we){const ze=r.convert(J.format,J.colorSpace),He=r.convert(J.type),ve=_(J.internalFormat,ze,He,J.colorSpace),We=n.get(P),$=n.get(J);if($.__renderTarget=P,!We.__hasExternalTextures){const de=Math.max(1,P.width>>we),G=Math.max(1,P.height>>we);Ae===s.TEXTURE_3D||Ae===s.TEXTURE_2D_ARRAY?t.texImage3D(Ae,we,ve,de,G,P.depth,0,ze,He,null):t.texImage2D(Ae,we,ve,de,G,0,ze,He,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),Ne(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,Ae,$.__webglTexture,0,pe(P)):(Ae===s.TEXTURE_2D||Ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,he,Ae,$.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function M(N,P,J){if(s.bindRenderbuffer(s.RENDERBUFFER,N),P.depthBuffer){const he=P.depthTexture,Ae=he&&he.isDepthTexture?he.type:null,we=v(P.stencilBuffer,Ae),ze=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=pe(P);Ne(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,He,we,P.width,P.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,He,we,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,we,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,N)}else{const he=P.textures;for(let Ae=0;Ae<he.length;Ae++){const we=he[Ae],ze=r.convert(we.format,we.colorSpace),He=r.convert(we.type),ve=_(we.internalFormat,ze,He,we.colorSpace),We=pe(P);J&&Ne(P)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,We,ve,P.width,P.height):Ne(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We,ve,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,ve,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=n.get(P.depthTexture);he.__renderTarget=P,(!he.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),q(P.depthTexture,0);const Ae=he.__webglTexture,we=pe(P);if(P.depthTexture.format===fo)Ne(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ae,0,we):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ae,0);else if(P.depthTexture.format===Mo)Ne(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ae,0,we):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ae,0);else throw new Error("Unknown depthTexture format")}function I(N){const P=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){const he=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),he){const Ae=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,he.removeEventListener("dispose",Ae)};he.addEventListener("dispose",Ae),P.__depthDisposeCallback=Ae}P.__boundDepthTexture=he}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ye(P.__webglFramebuffer,N)}else if(J){P.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[he]),P.__webglDepthbuffer[he]===void 0)P.__webglDepthbuffer[he]=s.createRenderbuffer(),M(P.__webglDepthbuffer[he],N,!1);else{const Ae=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=P.__webglDepthbuffer[he];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,we)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),M(P.__webglDepthbuffer,N,!1);else{const he=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Oe(N,P,J){const he=n.get(N);P!==void 0&&te(he.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&I(N)}function Ge(N){const P=N.texture,J=n.get(N),he=n.get(P);N.addEventListener("dispose",E);const Ae=N.textures,we=N.isWebGLCubeRenderTarget===!0,ze=Ae.length>1;if(ze||(he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture()),he.__version=P.version,o.memory.textures++),we){J.__webglFramebuffer=[];for(let He=0;He<6;He++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[He]=[];for(let ve=0;ve<P.mipmaps.length;ve++)J.__webglFramebuffer[He][ve]=s.createFramebuffer()}else J.__webglFramebuffer[He]=s.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let He=0;He<P.mipmaps.length;He++)J.__webglFramebuffer[He]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(ze)for(let He=0,ve=Ae.length;He<ve;He++){const We=n.get(Ae[He]);We.__webglTexture===void 0&&(We.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&Ne(N)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let He=0;He<Ae.length;He++){const ve=Ae[He];J.__webglColorRenderbuffer[He]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[He]);const We=r.convert(ve.format,ve.colorSpace),$=r.convert(ve.type),de=_(ve.internalFormat,We,$,ve.colorSpace,N.isXRRenderTarget===!0),G=pe(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,G,de,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,J.__webglColorRenderbuffer[He])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),M(J.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,he.__webglTexture),Ce(s.TEXTURE_CUBE_MAP,P);for(let He=0;He<6;He++)if(P.mipmaps&&P.mipmaps.length>0)for(let ve=0;ve<P.mipmaps.length;ve++)te(J.__webglFramebuffer[He][ve],N,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+He,ve);else te(J.__webglFramebuffer[He],N,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0);m(P)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let He=0,ve=Ae.length;He<ve;He++){const We=Ae[He],$=n.get(We);t.bindTexture(s.TEXTURE_2D,$.__webglTexture),Ce(s.TEXTURE_2D,We),te(J.__webglFramebuffer,N,We,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,0),m(We)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let He=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(He=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(He,he.__webglTexture),Ce(He,P),P.mipmaps&&P.mipmaps.length>0)for(let ve=0;ve<P.mipmaps.length;ve++)te(J.__webglFramebuffer[ve],N,P,s.COLOR_ATTACHMENT0,He,ve);else te(J.__webglFramebuffer,N,P,s.COLOR_ATTACHMENT0,He,0);m(P)&&d(He),t.unbindTexture()}N.depthBuffer&&I(N)}function S(N){const P=N.textures;for(let J=0,he=P.length;J<he;J++){const Ae=P[J];if(m(Ae)){const we=w(N),ze=n.get(Ae).__webglTexture;t.bindTexture(we,ze),d(we),t.unbindTexture()}}}const Ee=[],H=[];function ue(N){if(N.samples>0){if(Ne(N)===!1){const P=N.textures,J=N.width,he=N.height;let Ae=s.COLOR_BUFFER_BIT;const we=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=n.get(N),He=P.length>1;if(He)for(let ve=0;ve<P.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ve=0;ve<P.length;ve++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Ae|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Ae|=s.STENCIL_BUFFER_BIT)),He){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[ve]);const We=n.get(P[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,We,0)}s.blitFramebuffer(0,0,J,he,0,0,J,he,Ae,s.NEAREST),c===!0&&(Ee.length=0,H.length=0,Ee.push(s.COLOR_ATTACHMENT0+ve),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ee.push(we),H.push(we),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,H)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),He)for(let ve=0;ve<P.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,ze.__webglColorRenderbuffer[ve]);const We=n.get(P[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,We,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const P=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function pe(N){return Math.min(i.maxSamples,N.samples)}function Ne(N){const P=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Me(N){const P=o.render.frame;u.get(N)!==P&&(u.set(N,P),N.update())}function Ke(N,P){const J=N.colorSpace,he=N.format,Ae=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==ii&&J!==Js&&(Wt.getTransfer(J)===on?(he!==Di||Ae!==fs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function re(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=K,this.rebindTextures=Oe,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=S,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=I,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ne}function vM(s,e){function t(n,i=Js){let r;const o=Wt.getTransfer(i);if(n===fs)return s.UNSIGNED_BYTE;if(n===yf)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Mf)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Sp)return s.BYTE;if(n===Ep)return s.SHORT;if(n===wa)return s.UNSIGNED_SHORT;if(n===_f)return s.INT;if(n===yr)return s.UNSIGNED_INT;if(n===$i)return s.FLOAT;if(n===Ro)return s.HALF_FLOAT;if(n===Ap)return s.ALPHA;if(n===Rp)return s.RGB;if(n===Di)return s.RGBA;if(n===Cp)return s.LUMINANCE;if(n===Pp)return s.LUMINANCE_ALPHA;if(n===fo)return s.DEPTH_COMPONENT;if(n===Mo)return s.DEPTH_STENCIL;if(n===Zc)return s.RED;if(n===bf)return s.RED_INTEGER;if(n===Lp)return s.RG;if(n===wf)return s.RG_INTEGER;if(n===Sf)return s.RGBA_INTEGER;if(n===Oc||n===kc||n===zc||n===Bc)if(o===on)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cu||n===Pu||n===Lu||n===Iu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Du||n===Nu||n===Uu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Du||n===Nu)return o===on?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fu||n===Ou||n===ku||n===zu||n===Bu||n===Hu||n===Vu||n===Gu||n===Wu||n===Xu||n===qu||n===Yu||n===ju||n===Ku)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ou)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ku)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ju)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ku)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===$u||n===Zu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return o===on?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ip||n===Ju||n===Qu||n===ef)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ju)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ef)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const _M={type:"move"};class ou{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&h>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_M)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MM=`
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

}`;class bM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new vn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Rn({vertexShader:yM,fragmentShader:MM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wM extends Co{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,x=null;const y=new bM,m=t.getContextAttributes();let d=null,w=null;const _=[],v=[],R=new $e;let b=null;const E=new Nn;E.viewport=new zt;const C=new Nn;C.viewport=new zt;const A=[E,C],T=new D1;let F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let xe=_[ae];return xe===void 0&&(xe=new ou,_[ae]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(ae){let xe=_[ae];return xe===void 0&&(xe=new ou,_[ae]=xe),xe.getGripSpace()},this.getHand=function(ae){let xe=_[ae];return xe===void 0&&(xe=new ou,_[ae]=xe),xe.getHandSpace()};function U(ae){const xe=v.indexOf(ae.inputSource);if(xe===-1)return;const te=_[xe];te!==void 0&&(te.update(ae.inputSource,ae.frame,l||o),te.dispatchEvent({type:ae.type,data:ae.inputSource}))}function B(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",q);for(let ae=0;ae<_.length;ae++){const xe=v[ae];xe!==null&&(v[ae]=null,_[ae].disconnect(xe))}F=null,D=null,y.reset(),e.setRenderTarget(d),p=null,h=null,f=null,i=null,w=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",B),i.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let te=null,M=null,ye=null;m.depth&&(ye=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?Mo:fo,M=m.stencil?yo:yr);const I={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(I),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new sr(h.textureWidth,h.textureHeight,{format:Di,type:fs,depthTexture:new $p(h.textureWidth,h.textureHeight,M,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new sr(p.framebufferWidth,p.framebufferHeight,{format:Di,type:fs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function q(ae){for(let xe=0;xe<ae.removed.length;xe++){const te=ae.removed[xe],M=v.indexOf(te);M>=0&&(v[M]=null,_[M].disconnect(te))}for(let xe=0;xe<ae.added.length;xe++){const te=ae.added[xe];let M=v.indexOf(te);if(M===-1){for(let I=0;I<_.length;I++)if(I>=v.length){v.push(te),M=I;break}else if(v[I]===null){v[I]=te,M=I;break}if(M===-1)break}const ye=_[M];ye&&ye.connect(te)}}const X=new z,Z=new z;function K(ae,xe,te){X.setFromMatrixPosition(xe.matrixWorld),Z.setFromMatrixPosition(te.matrixWorld);const M=X.distanceTo(Z),ye=xe.projectionMatrix.elements,I=te.projectionMatrix.elements,Oe=ye[14]/(ye[10]-1),Ge=ye[14]/(ye[10]+1),S=(ye[9]+1)/ye[5],Ee=(ye[9]-1)/ye[5],H=(ye[8]-1)/ye[0],ue=(I[8]+1)/I[0],pe=Oe*H,Ne=Oe*ue,Me=M/(-H+ue),Ke=Me*-H;if(xe.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(Ke),ae.translateZ(Me),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),ye[10]===-1)ae.projectionMatrix.copy(xe.projectionMatrix),ae.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{const re=Oe+Me,N=Ge+Me,P=pe-Ke,J=Ne+(M-Ke),he=S*Ge/N*re,Ae=Ee*Ge/N*re;ae.projectionMatrix.makePerspective(P,J,he,Ae,re,N),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function oe(ae,xe){xe===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(xe.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let xe=ae.near,te=ae.far;y.texture!==null&&(y.depthNear>0&&(xe=y.depthNear),y.depthFar>0&&(te=y.depthFar)),T.near=C.near=E.near=xe,T.far=C.far=E.far=te,(F!==T.near||D!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),F=T.near,D=T.far),E.layers.mask=ae.layers.mask|2,C.layers.mask=ae.layers.mask|4,T.layers.mask=E.layers.mask|C.layers.mask;const M=ae.parent,ye=T.cameras;oe(T,M);for(let I=0;I<ye.length;I++)oe(ye[I],M);ye.length===2?K(T,E,C):T.projectionMatrix.copy(E.projectionMatrix),fe(ae,T,M)};function fe(ae,xe,te){te===null?ae.matrix.copy(xe.matrixWorld):(ae.matrix.copy(te.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(xe.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(xe.projectionMatrix),ae.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=bo*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(ae){c=ae,h!==null&&(h.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(T)};let ge=null;function Ce(ae,xe){if(u=xe.getViewerPose(l||o),x=xe,u!==null){const te=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let M=!1;te.length!==T.cameras.length&&(T.cameras.length=0,M=!0);for(let I=0;I<te.length;I++){const Oe=te[I];let Ge=null;if(p!==null)Ge=p.getViewport(Oe);else{const Ee=f.getViewSubImage(h,Oe);Ge=Ee.viewport,I===0&&(e.setRenderTargetTextures(w,Ee.colorTexture,h.ignoreDepthValues?void 0:Ee.depthStencilTexture),e.setRenderTarget(w))}let S=A[I];S===void 0&&(S=new Nn,S.layers.enable(I),S.viewport=new zt,A[I]=S),S.matrix.fromArray(Oe.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.projectionMatrix.fromArray(Oe.projectionMatrix),S.projectionMatrixInverse.copy(S.projectionMatrix).invert(),S.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),I===0&&(T.matrix.copy(S.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),M===!0&&T.cameras.push(S)}const ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")){const I=f.getDepthInformation(te[0]);I&&I.isValid&&I.texture&&y.init(e,I,i.renderState)}}for(let te=0;te<_.length;te++){const M=v[te],ye=_[te];M!==null&&ye!==void 0&&ye.update(M,xe,l||o)}ge&&ge(ae,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),x=null}const Be=new c0;Be.setAnimationLoop(Ce),this.setAnimationLoop=function(ae){ge=ae},this.dispose=function(){}}}const fr=new Zi,SM=new mt;function EM(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Vp(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,w,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,w,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ti&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ti&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const w=e.get(d),_=w.envMap,v=w.envMapRotation;_&&(m.envMap.value=_,fr.copy(v),fr.x*=-1,fr.y*=-1,fr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),m.envMapRotation.value.setFromMatrix4(SM.makeRotationFromEuler(fr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,w,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ti&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){const w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function TM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,_){const v=_.program;n.uniformBlockBinding(w,v)}function l(w,_){let v=i[w.id];v===void 0&&(x(w),v=u(w),i[w.id]=v,w.addEventListener("dispose",m));const R=_.program;n.updateUBOMapping(w,R);const b=e.render.frame;r[w.id]!==b&&(h(w),r[w.id]=b)}function u(w){const _=f();w.__bindingPointIndex=_;const v=s.createBuffer(),R=w.__size,b=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,v),v}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const _=i[w.id],v=w.uniforms,R=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,E=v.length;b<E;b++){const C=Array.isArray(v[b])?v[b]:[v[b]];for(let A=0,T=C.length;A<T;A++){const F=C[A];if(p(F,b,A,R)===!0){const D=F.__offset,U=Array.isArray(F.value)?F.value:[F.value];let B=0;for(let q=0;q<U.length;q++){const X=U[q],Z=y(X);typeof X=="number"||typeof X=="boolean"?(F.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,D+B,F.__data)):X.isMatrix3?(F.__data[0]=X.elements[0],F.__data[1]=X.elements[1],F.__data[2]=X.elements[2],F.__data[3]=0,F.__data[4]=X.elements[3],F.__data[5]=X.elements[4],F.__data[6]=X.elements[5],F.__data[7]=0,F.__data[8]=X.elements[6],F.__data[9]=X.elements[7],F.__data[10]=X.elements[8],F.__data[11]=0):(X.toArray(F.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(w,_,v,R){const b=w.value,E=_+"_"+v;if(R[E]===void 0)return typeof b=="number"||typeof b=="boolean"?R[E]=b:R[E]=b.clone(),!0;{const C=R[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return R[E]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function x(w){const _=w.uniforms;let v=0;const R=16;for(let E=0,C=_.length;E<C;E++){const A=Array.isArray(_[E])?_[E]:[_[E]];for(let T=0,F=A.length;T<F;T++){const D=A[T],U=Array.isArray(D.value)?D.value:[D.value];for(let B=0,q=U.length;B<q;B++){const X=U[B],Z=y(X),K=v%R,oe=K%Z.boundary,fe=K+oe;v+=oe,fe!==0&&R-fe<Z.storage&&(v+=R-fe),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=Z.storage}}}const b=v%R;return b>0&&(v+=R-b),w.__size=v,w.__cache={},this}function y(w){const _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function m(w){const _=w.target;_.removeEventListener("dispose",m);const v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function d(){for(const w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}class AM{constructor(e={}){const{canvas:t=tg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=new Uint32Array(4),y=new Int32Array(4);let m=null,d=null;const w=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=nr,this.toneMappingExposure=1;const v=this;let R=!1,b=0,E=0,C=null,A=-1,T=null;const F=new zt,D=new zt;let U=null;const B=new ht(0);let q=0,X=t.width,Z=t.height,K=1,oe=null,fe=null;const ge=new zt(0,0,X,Z),Ce=new zt(0,0,X,Z);let Be=!1;const ae=new Jc;let xe=!1,te=!1;this.transmissionResolutionScale=1;const M=new mt,ye=new mt,I=new z,Oe=new zt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let S=!1;function Ee(){return C===null?K:1}let H=n;function ue(k,j){return t.getContext(k,j)}try{const k={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vf}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",qe,!1),H===null){const j="webgl2";if(H=ue(j,k),H===null)throw ue(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let pe,Ne,Me,Ke,re,N,P,J,he,Ae,we,ze,He,ve,We,$,de,G,ee,ce,Pe,Ue,je,Y;function De(){pe=new F_(H),pe.init(),Ue=new vM(H,pe),Ne=new P_(H,pe,e,Ue),Me=new gM(H,pe),Ne.reverseDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),Ke=new z_(H),re=new iM,N=new xM(H,pe,Me,re,Ne,Ue,Ke),P=new I_(v),J=new U_(v),he=new q1(H),je=new R_(H,he),Ae=new O_(H,he,Ke,je),we=new H_(H,Ae,he,Ke),ee=new B_(H,Ne,N),$=new L_(re),ze=new nM(v,P,J,pe,Ne,je,$),He=new EM(v,re),ve=new rM,We=new fM(pe),G=new A_(v,P,J,Me,we,p,c),de=new pM(v,we,Ne),Y=new TM(H,Ke,Ne,Me),ce=new C_(H,pe,Ke),Pe=new k_(H,pe,Ke),Ke.programs=ze.programs,v.capabilities=Ne,v.extensions=pe,v.properties=re,v.renderLists=ve,v.shadowMap=de,v.state=Me,v.info=Ke}De();const me=new wM(v,H);this.xr=me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const k=pe.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){const k=pe.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(k){k!==void 0&&(K=k,this.setSize(X,Z,!1))},this.getSize=function(k){return k.set(X,Z)},this.setSize=function(k,j,Se=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=k,Z=j,t.width=Math.floor(k*K),t.height=Math.floor(j*K),Se===!0&&(t.style.width=k+"px",t.style.height=j+"px"),this.setViewport(0,0,k,j)},this.getDrawingBufferSize=function(k){return k.set(X*K,Z*K).floor()},this.setDrawingBufferSize=function(k,j,Se){X=k,Z=j,K=Se,t.width=Math.floor(k*Se),t.height=Math.floor(j*Se),this.setViewport(0,0,k,j)},this.getCurrentViewport=function(k){return k.copy(F)},this.getViewport=function(k){return k.copy(ge)},this.setViewport=function(k,j,Se,Te){k.isVector4?ge.set(k.x,k.y,k.z,k.w):ge.set(k,j,Se,Te),Me.viewport(F.copy(ge).multiplyScalar(K).round())},this.getScissor=function(k){return k.copy(Ce)},this.setScissor=function(k,j,Se,Te){k.isVector4?Ce.set(k.x,k.y,k.z,k.w):Ce.set(k,j,Se,Te),Me.scissor(D.copy(Ce).multiplyScalar(K).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(k){Me.setScissorTest(Be=k)},this.setOpaqueSort=function(k){oe=k},this.setTransparentSort=function(k){fe=k},this.getClearColor=function(k){return k.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor.apply(G,arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha.apply(G,arguments)},this.clear=function(k=!0,j=!0,Se=!0){let Te=0;if(k){let le=!1;if(C!==null){const Ye=C.texture.format;le=Ye===Sf||Ye===wf||Ye===bf}if(le){const Ye=C.texture.type,Qe=Ye===fs||Ye===yr||Ye===wa||Ye===yo||Ye===yf||Ye===Mf,it=G.getClearColor(),tt=G.getClearAlpha(),gt=it.r,_t=it.g,at=it.b;Qe?(x[0]=gt,x[1]=_t,x[2]=at,x[3]=tt,H.clearBufferuiv(H.COLOR,0,x)):(y[0]=gt,y[1]=_t,y[2]=at,y[3]=tt,H.clearBufferiv(H.COLOR,0,y))}else Te|=H.COLOR_BUFFER_BIT}j&&(Te|=H.DEPTH_BUFFER_BIT),Se&&(Te|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),G.dispose(),ve.dispose(),We.dispose(),re.dispose(),P.dispose(),J.dispose(),we.dispose(),je.dispose(),Y.dispose(),ze.dispose(),me.dispose(),me.removeEventListener("sessionstart",Kt),me.removeEventListener("sessionend",bi),jt.stop()};function Re(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const k=Ke.autoReset,j=de.enabled,Se=de.autoUpdate,Te=de.needsUpdate,le=de.type;De(),Ke.autoReset=k,de.enabled=j,de.autoUpdate=Se,de.needsUpdate=Te,de.type=le}function qe(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function ot(k){const j=k.target;j.removeEventListener("dispose",ot),St(j)}function St(k){Vt(k),re.remove(k)}function Vt(k){const j=re.get(k).programs;j!==void 0&&(j.forEach(function(Se){ze.releaseProgram(Se)}),k.isShaderMaterial&&ze.releaseShaderCache(k))}this.renderBufferDirect=function(k,j,Se,Te,le,Ye){j===null&&(j=Ge);const Qe=le.isMesh&&le.matrixWorld.determinant()<0,it=pn(k,j,Se,Te,le);Me.setMaterial(Te,Qe);let tt=Se.index,gt=1;if(Te.wireframe===!0){if(tt=Ae.getWireframeAttribute(Se),tt===void 0)return;gt=2}const _t=Se.drawRange,at=Se.attributes.position;let At=_t.start*gt,Rt=(_t.start+_t.count)*gt;Ye!==null&&(At=Math.max(At,Ye.start*gt),Rt=Math.min(Rt,(Ye.start+Ye.count)*gt)),tt!==null?(At=Math.max(At,0),Rt=Math.min(Rt,tt.count)):at!=null&&(At=Math.max(At,0),Rt=Math.min(Rt,at.count));const an=Rt-At;if(an<0||an===1/0)return;je.setup(le,Te,it,Se,tt);let ln,Ft=ce;if(tt!==null&&(ln=he.get(tt),Ft=Pe,Ft.setIndex(ln)),le.isMesh)Te.wireframe===!0?(Me.setLineWidth(Te.wireframeLinewidth*Ee()),Ft.setMode(H.LINES)):Ft.setMode(H.TRIANGLES);else if(le.isLine){let xt=Te.linewidth;xt===void 0&&(xt=1),Me.setLineWidth(xt*Ee()),le.isLineSegments?Ft.setMode(H.LINES):le.isLineLoop?Ft.setMode(H.LINE_LOOP):Ft.setMode(H.LINE_STRIP)}else le.isPoints?Ft.setMode(H.POINTS):le.isSprite&&Ft.setMode(H.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)Ft.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Ft.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const xt=le._multiDrawStarts,wn=le._multiDrawCounts,Gt=le._multiDrawCount,Yn=tt?he.get(tt).bytesPerElement:1,Si=re.get(Te).currentProgram.getUniforms();for(let ne=0;ne<Gt;ne++)Si.setValue(H,"_gl_DrawID",ne),Ft.render(xt[ne]/Yn,wn[ne])}else if(le.isInstancedMesh)Ft.renderInstances(At,an,le.count);else if(Se.isInstancedBufferGeometry){const xt=Se._maxInstanceCount!==void 0?Se._maxInstanceCount:1/0,wn=Math.min(Se.instanceCount,xt);Ft.renderInstances(At,an,wn)}else Ft.render(At,an)};function Tt(k,j,Se){k.transparent===!0&&k.side===yi&&k.forceSinglePass===!1?(k.side=ti,k.needsUpdate=!0,Bn(k,j,Se),k.side=ls,k.needsUpdate=!0,Bn(k,j,Se),k.side=yi):Bn(k,j,Se)}this.compile=function(k,j,Se=null){Se===null&&(Se=k),d=We.get(Se),d.init(j),_.push(d),Se.traverseVisible(function(le){le.isLight&&le.layers.test(j.layers)&&(d.pushLight(le),le.castShadow&&d.pushShadow(le))}),k!==Se&&k.traverseVisible(function(le){le.isLight&&le.layers.test(j.layers)&&(d.pushLight(le),le.castShadow&&d.pushShadow(le))}),d.setupLights();const Te=new Set;return k.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const Ye=le.material;if(Ye)if(Array.isArray(Ye))for(let Qe=0;Qe<Ye.length;Qe++){const it=Ye[Qe];Tt(it,Se,le),Te.add(it)}else Tt(Ye,Se,le),Te.add(Ye)}),_.pop(),d=null,Te},this.compileAsync=function(k,j,Se=null){const Te=this.compile(k,j,Se);return new Promise(le=>{function Ye(){if(Te.forEach(function(Qe){re.get(Qe).currentProgram.isReady()&&Te.delete(Qe)}),Te.size===0){le(k);return}setTimeout(Ye,10)}pe.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let vt=null;function Dt(k){vt&&vt(k)}function Kt(){jt.stop()}function bi(){jt.start()}const jt=new c0;jt.setAnimationLoop(Dt),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(k){vt=k,me.setAnimationLoop(k),k===null?jt.stop():jt.start()},me.addEventListener("sessionstart",Kt),me.addEventListener("sessionend",bi),this.render=function(k,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(j),j=me.getCamera()),k.isScene===!0&&k.onBeforeRender(v,k,j,C),d=We.get(k,_.length),d.init(j),_.push(d),ye.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ae.setFromProjectionMatrix(ye),te=this.localClippingEnabled,xe=$.init(this.clippingPlanes,te),m=ve.get(k,w.length),m.init(),w.push(m),me.enabled===!0&&me.isPresenting===!0){const Ye=v.xr.getDepthSensingMesh();Ye!==null&&ki(Ye,j,-1/0,v.sortObjects)}ki(k,j,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(oe,fe),S=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,S&&G.addToRenderList(m,k),this.info.render.frame++,xe===!0&&$.beginShadows();const Se=d.state.shadowsArray;de.render(Se,k,j),xe===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const Te=m.opaque,le=m.transmissive;if(d.setupLights(),j.isArrayCamera){const Ye=j.cameras;if(le.length>0)for(let Qe=0,it=Ye.length;Qe<it;Qe++){const tt=Ye[Qe];wi(Te,le,k,tt)}S&&G.render(k);for(let Qe=0,it=Ye.length;Qe<it;Qe++){const tt=Ye[Qe];zn(m,k,tt,tt.viewport)}}else le.length>0&&wi(Te,le,k,j),S&&G.render(k),zn(m,k,j);C!==null&&E===0&&(N.updateMultisampleRenderTarget(C),N.updateRenderTargetMipmap(C)),k.isScene===!0&&k.onAfterRender(v,k,j),je.resetDefaultState(),A=-1,T=null,_.pop(),_.length>0?(d=_[_.length-1],xe===!0&&$.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ki(k,j,Se,Te){if(k.visible===!1)return;if(k.layers.test(j.layers)){if(k.isGroup)Se=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(j);else if(k.isLight)d.pushLight(k),k.castShadow&&d.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||ae.intersectsSprite(k)){Te&&Oe.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ye);const Qe=we.update(k),it=k.material;it.visible&&m.push(k,Qe,it,Se,Oe.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||ae.intersectsObject(k))){const Qe=we.update(k),it=k.material;if(Te&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Oe.copy(k.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),Oe.copy(Qe.boundingSphere.center)),Oe.applyMatrix4(k.matrixWorld).applyMatrix4(ye)),Array.isArray(it)){const tt=Qe.groups;for(let gt=0,_t=tt.length;gt<_t;gt++){const at=tt[gt],At=it[at.materialIndex];At&&At.visible&&m.push(k,Qe,At,Se,Oe.z,at)}}else it.visible&&m.push(k,Qe,it,Se,Oe.z,null)}}const Ye=k.children;for(let Qe=0,it=Ye.length;Qe<it;Qe++)ki(Ye[Qe],j,Se,Te)}function zn(k,j,Se,Te){const le=k.opaque,Ye=k.transmissive,Qe=k.transparent;d.setupLightsView(Se),xe===!0&&$.setGlobalState(v.clippingPlanes,Se),Te&&Me.viewport(F.copy(Te)),le.length>0&&En(le,j,Se),Ye.length>0&&En(Ye,j,Se),Qe.length>0&&En(Qe,j,Se),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function wi(k,j,Se,Te){if((Se.isScene===!0?Se.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Te.id]===void 0&&(d.state.transmissionRenderTarget[Te.id]=new sr(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Ro:fs,minFilter:Rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));const Ye=d.state.transmissionRenderTarget[Te.id],Qe=Te.viewport||F;Ye.setSize(Qe.z*v.transmissionResolutionScale,Qe.w*v.transmissionResolutionScale);const it=v.getRenderTarget();v.setRenderTarget(Ye),v.getClearColor(B),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),S&&G.render(Se);const tt=v.toneMapping;v.toneMapping=nr;const gt=Te.viewport;if(Te.viewport!==void 0&&(Te.viewport=void 0),d.setupLightsView(Te),xe===!0&&$.setGlobalState(v.clippingPlanes,Te),En(k,Se,Te),N.updateMultisampleRenderTarget(Ye),N.updateRenderTargetMipmap(Ye),pe.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let at=0,At=j.length;at<At;at++){const Rt=j[at],an=Rt.object,ln=Rt.geometry,Ft=Rt.material,xt=Rt.group;if(Ft.side===yi&&an.layers.test(Te.layers)){const wn=Ft.side;Ft.side=ti,Ft.needsUpdate=!0,un(an,Se,Te,ln,Ft,xt),Ft.side=wn,Ft.needsUpdate=!0,_t=!0}}_t===!0&&(N.updateMultisampleRenderTarget(Ye),N.updateRenderTargetMipmap(Ye))}v.setRenderTarget(it),v.setClearColor(B,q),gt!==void 0&&(Te.viewport=gt),v.toneMapping=tt}function En(k,j,Se){const Te=j.isScene===!0?j.overrideMaterial:null;for(let le=0,Ye=k.length;le<Ye;le++){const Qe=k[le],it=Qe.object,tt=Qe.geometry,gt=Te===null?Qe.material:Te,_t=Qe.group;it.layers.test(Se.layers)&&un(it,j,Se,tt,gt,_t)}}function un(k,j,Se,Te,le,Ye){k.onBeforeRender(v,j,Se,Te,le,Ye),k.modelViewMatrix.multiplyMatrices(Se.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),le.onBeforeRender(v,j,Se,Te,k,Ye),le.transparent===!0&&le.side===yi&&le.forceSinglePass===!1?(le.side=ti,le.needsUpdate=!0,v.renderBufferDirect(Se,j,Te,le,k,Ye),le.side=ls,le.needsUpdate=!0,v.renderBufferDirect(Se,j,Te,le,k,Ye),le.side=yi):v.renderBufferDirect(Se,j,Te,le,k,Ye),k.onAfterRender(v,j,Se,Te,le,Ye)}function Bn(k,j,Se){j.isScene!==!0&&(j=Ge);const Te=re.get(k),le=d.state.lights,Ye=d.state.shadowsArray,Qe=le.state.version,it=ze.getParameters(k,le.state,Ye,j,Se),tt=ze.getProgramCacheKey(it);let gt=Te.programs;Te.environment=k.isMeshStandardMaterial?j.environment:null,Te.fog=j.fog,Te.envMap=(k.isMeshStandardMaterial?J:P).get(k.envMap||Te.environment),Te.envMapRotation=Te.environment!==null&&k.envMap===null?j.environmentRotation:k.envMapRotation,gt===void 0&&(k.addEventListener("dispose",ot),gt=new Map,Te.programs=gt);let _t=gt.get(tt);if(_t!==void 0){if(Te.currentProgram===_t&&Te.lightsStateVersion===Qe)return si(k,it),_t}else it.uniforms=ze.getUniforms(k),k.onBeforeCompile(it,v),_t=ze.acquireProgram(it,tt),gt.set(tt,_t),Te.uniforms=it.uniforms;const at=Te.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(at.clippingPlanes=$.uniform),si(k,it),Te.needsLights=qn(k),Te.lightsStateVersion=Qe,Te.needsLights&&(at.ambientLightColor.value=le.state.ambient,at.lightProbe.value=le.state.probe,at.directionalLights.value=le.state.directional,at.directionalLightShadows.value=le.state.directionalShadow,at.spotLights.value=le.state.spot,at.spotLightShadows.value=le.state.spotShadow,at.rectAreaLights.value=le.state.rectArea,at.ltc_1.value=le.state.rectAreaLTC1,at.ltc_2.value=le.state.rectAreaLTC2,at.pointLights.value=le.state.point,at.pointLightShadows.value=le.state.pointShadow,at.hemisphereLights.value=le.state.hemi,at.directionalShadowMap.value=le.state.directionalShadowMap,at.directionalShadowMatrix.value=le.state.directionalShadowMatrix,at.spotShadowMap.value=le.state.spotShadowMap,at.spotLightMatrix.value=le.state.spotLightMatrix,at.spotLightMap.value=le.state.spotLightMap,at.pointShadowMap.value=le.state.pointShadowMap,at.pointShadowMatrix.value=le.state.pointShadowMatrix),Te.currentProgram=_t,Te.uniformsList=null,_t}function _n(k){if(k.uniformsList===null){const j=k.currentProgram.getUniforms();k.uniformsList=Vc.seqWithValue(j.seq,k.uniforms)}return k.uniformsList}function si(k,j){const Se=re.get(k);Se.outputColorSpace=j.outputColorSpace,Se.batching=j.batching,Se.batchingColor=j.batchingColor,Se.instancing=j.instancing,Se.instancingColor=j.instancingColor,Se.instancingMorph=j.instancingMorph,Se.skinning=j.skinning,Se.morphTargets=j.morphTargets,Se.morphNormals=j.morphNormals,Se.morphColors=j.morphColors,Se.morphTargetsCount=j.morphTargetsCount,Se.numClippingPlanes=j.numClippingPlanes,Se.numIntersection=j.numClipIntersection,Se.vertexAlphas=j.vertexAlphas,Se.vertexTangents=j.vertexTangents,Se.toneMapping=j.toneMapping}function pn(k,j,Se,Te,le){j.isScene!==!0&&(j=Ge),N.resetTextureUnits();const Ye=j.fog,Qe=Te.isMeshStandardMaterial?j.environment:null,it=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ii,tt=(Te.isMeshStandardMaterial?J:P).get(Te.envMap||Qe),gt=Te.vertexColors===!0&&!!Se.attributes.color&&Se.attributes.color.itemSize===4,_t=!!Se.attributes.tangent&&(!!Te.normalMap||Te.anisotropy>0),at=!!Se.morphAttributes.position,At=!!Se.morphAttributes.normal,Rt=!!Se.morphAttributes.color;let an=nr;Te.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(an=v.toneMapping);const ln=Se.morphAttributes.position||Se.morphAttributes.normal||Se.morphAttributes.color,Ft=ln!==void 0?ln.length:0,xt=re.get(Te),wn=d.state.lights;if(xe===!0&&(te===!0||k!==T)){const rt=k===T&&Te.id===A;$.setState(Te,k,rt)}let Gt=!1;Te.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==wn.state.version||xt.outputColorSpace!==it||le.isBatchedMesh&&xt.batching===!1||!le.isBatchedMesh&&xt.batching===!0||le.isBatchedMesh&&xt.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&xt.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&xt.instancing===!1||!le.isInstancedMesh&&xt.instancing===!0||le.isSkinnedMesh&&xt.skinning===!1||!le.isSkinnedMesh&&xt.skinning===!0||le.isInstancedMesh&&xt.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&xt.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&xt.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&xt.instancingMorph===!1&&le.morphTexture!==null||xt.envMap!==tt||Te.fog===!0&&xt.fog!==Ye||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==$.numPlanes||xt.numIntersection!==$.numIntersection)||xt.vertexAlphas!==gt||xt.vertexTangents!==_t||xt.morphTargets!==at||xt.morphNormals!==At||xt.morphColors!==Rt||xt.toneMapping!==an||xt.morphTargetsCount!==Ft)&&(Gt=!0):(Gt=!0,xt.__version=Te.version);let Yn=xt.currentProgram;Gt===!0&&(Yn=Bn(Te,j,le));let Si=!1,ne=!1,Fe=!1;const Je=Yn.getUniforms(),et=xt.uniforms;if(Me.useProgram(Yn.program)&&(Si=!0,ne=!0,Fe=!0),Te.id!==A&&(A=Te.id,ne=!0),Si||T!==k){Me.buffers.depth.getReversed()?(M.copy(k.projectionMatrix),ig(M),sg(M),Je.setValue(H,"projectionMatrix",M)):Je.setValue(H,"projectionMatrix",k.projectionMatrix),Je.setValue(H,"viewMatrix",k.matrixWorldInverse);const dt=Je.map.cameraPosition;dt!==void 0&&dt.setValue(H,I.setFromMatrixPosition(k.matrixWorld)),Ne.logarithmicDepthBuffer&&Je.setValue(H,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(Te.isMeshPhongMaterial||Te.isMeshToonMaterial||Te.isMeshLambertMaterial||Te.isMeshBasicMaterial||Te.isMeshStandardMaterial||Te.isShaderMaterial)&&Je.setValue(H,"isOrthographic",k.isOrthographicCamera===!0),T!==k&&(T=k,ne=!0,Fe=!0)}if(le.isSkinnedMesh){Je.setOptional(H,le,"bindMatrix"),Je.setOptional(H,le,"bindMatrixInverse");const rt=le.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),Je.setValue(H,"boneTexture",rt.boneTexture,N))}le.isBatchedMesh&&(Je.setOptional(H,le,"batchingTexture"),Je.setValue(H,"batchingTexture",le._matricesTexture,N),Je.setOptional(H,le,"batchingIdTexture"),Je.setValue(H,"batchingIdTexture",le._indirectTexture,N),Je.setOptional(H,le,"batchingColorTexture"),le._colorsTexture!==null&&Je.setValue(H,"batchingColorTexture",le._colorsTexture,N));const ct=Se.morphAttributes;if((ct.position!==void 0||ct.normal!==void 0||ct.color!==void 0)&&ee.update(le,Se,Yn),(ne||xt.receiveShadow!==le.receiveShadow)&&(xt.receiveShadow=le.receiveShadow,Je.setValue(H,"receiveShadow",le.receiveShadow)),Te.isMeshGouraudMaterial&&Te.envMap!==null&&(et.envMap.value=tt,et.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),Te.isMeshStandardMaterial&&Te.envMap===null&&j.environment!==null&&(et.envMapIntensity.value=j.environmentIntensity),ne&&(Je.setValue(H,"toneMappingExposure",v.toneMappingExposure),xt.needsLights&&Qi(et,Fe),Ye&&Te.fog===!0&&He.refreshFogUniforms(et,Ye),He.refreshMaterialUniforms(et,Te,K,Z,d.state.transmissionRenderTarget[k.id]),Vc.upload(H,_n(xt),et,N)),Te.isShaderMaterial&&Te.uniformsNeedUpdate===!0&&(Vc.upload(H,_n(xt),et,N),Te.uniformsNeedUpdate=!1),Te.isSpriteMaterial&&Je.setValue(H,"center",le.center),Je.setValue(H,"modelViewMatrix",le.modelViewMatrix),Je.setValue(H,"normalMatrix",le.normalMatrix),Je.setValue(H,"modelMatrix",le.matrixWorld),Te.isShaderMaterial||Te.isRawShaderMaterial){const rt=Te.uniformsGroups;for(let dt=0,Ht=rt.length;dt<Ht;dt++){const fn=rt[dt];Y.update(fn,Yn),Y.bind(fn,Yn)}}return Yn}function Qi(k,j){k.ambientLightColor.needsUpdate=j,k.lightProbe.needsUpdate=j,k.directionalLights.needsUpdate=j,k.directionalLightShadows.needsUpdate=j,k.pointLights.needsUpdate=j,k.pointLightShadows.needsUpdate=j,k.spotLights.needsUpdate=j,k.spotLightShadows.needsUpdate=j,k.rectAreaLights.needsUpdate=j,k.hemisphereLights.needsUpdate=j}function qn(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(k,j,Se){re.get(k.texture).__webglTexture=j,re.get(k.depthTexture).__webglTexture=Se;const Te=re.get(k);Te.__hasExternalTextures=!0,Te.__autoAllocateDepthBuffer=Se===void 0,Te.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,j){const Se=re.get(k);Se.__webglFramebuffer=j,Se.__useDefaultFramebuffer=j===void 0};const Xt=H.createFramebuffer();this.setRenderTarget=function(k,j=0,Se=0){C=k,b=j,E=Se;let Te=!0,le=null,Ye=!1,Qe=!1;if(k){const tt=re.get(k);if(tt.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(H.FRAMEBUFFER,null),Te=!1;else if(tt.__webglFramebuffer===void 0)N.setupRenderTarget(k);else if(tt.__hasExternalTextures)N.rebindTextures(k,re.get(k.texture).__webglTexture,re.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){const at=k.depthTexture;if(tt.__boundDepthTexture!==at){if(at!==null&&re.has(at)&&(k.width!==at.image.width||k.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(k)}}const gt=k.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(Qe=!0);const _t=re.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(_t[j])?le=_t[j][Se]:le=_t[j],Ye=!0):k.samples>0&&N.useMultisampledRTT(k)===!1?le=re.get(k).__webglMultisampledFramebuffer:Array.isArray(_t)?le=_t[Se]:le=_t,F.copy(k.viewport),D.copy(k.scissor),U=k.scissorTest}else F.copy(ge).multiplyScalar(K).floor(),D.copy(Ce).multiplyScalar(K).floor(),U=Be;if(Se!==0&&(le=Xt),Me.bindFramebuffer(H.FRAMEBUFFER,le)&&Te&&Me.drawBuffers(k,le),Me.viewport(F),Me.scissor(D),Me.setScissorTest(U),Ye){const tt=re.get(k.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt.__webglTexture,Se)}else if(Qe){const tt=re.get(k.texture),gt=j;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,tt.__webglTexture,Se,gt)}else if(k!==null&&Se!==0){const tt=re.get(k.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,tt.__webglTexture,Se)}A=-1},this.readRenderTargetPixels=function(k,j,Se,Te,le,Ye,Qe){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=re.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Qe!==void 0&&(it=it[Qe]),it){Me.bindFramebuffer(H.FRAMEBUFFER,it);try{const tt=k.texture,gt=tt.format,_t=tt.type;if(!Ne.textureFormatReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=k.width-Te&&Se>=0&&Se<=k.height-le&&H.readPixels(j,Se,Te,le,Ue.convert(gt),Ue.convert(_t),Ye)}finally{const tt=C!==null?re.get(C).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(k,j,Se,Te,le,Ye,Qe){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=re.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Qe!==void 0&&(it=it[Qe]),it){const tt=k.texture,gt=tt.format,_t=tt.type;if(!Ne.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=k.width-Te&&Se>=0&&Se<=k.height-le){Me.bindFramebuffer(H.FRAMEBUFFER,it);const at=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,at),H.bufferData(H.PIXEL_PACK_BUFFER,Ye.byteLength,H.STREAM_READ),H.readPixels(j,Se,Te,le,Ue.convert(gt),Ue.convert(_t),0);const At=C!==null?re.get(C).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,At);const Rt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ng(H,Rt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,at),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ye),H.deleteBuffer(at),H.deleteSync(Rt),Ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,j=null,Se=0){k.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,k=arguments[1]);const Te=Math.pow(2,-Se),le=Math.floor(k.image.width*Te),Ye=Math.floor(k.image.height*Te),Qe=j!==null?j.x:0,it=j!==null?j.y:0;N.setTexture2D(k,0),H.copyTexSubImage2D(H.TEXTURE_2D,Se,0,0,Qe,it,le,Ye),Me.unbindTexture()};const zi=H.createFramebuffer(),Un=H.createFramebuffer();this.copyTextureToTexture=function(k,j,Se=null,Te=null,le=0,Ye=null){k.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),Te=arguments[0]||null,k=arguments[1],j=arguments[2],Ye=arguments[3]||0,Se=null),Ye===null&&(le!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ye=le,le=0):Ye=0);let Qe,it,tt,gt,_t,at,At,Rt,an;const ln=k.isCompressedTexture?k.mipmaps[Ye]:k.image;if(Se!==null)Qe=Se.max.x-Se.min.x,it=Se.max.y-Se.min.y,tt=Se.isBox3?Se.max.z-Se.min.z:1,gt=Se.min.x,_t=Se.min.y,at=Se.isBox3?Se.min.z:0;else{const ct=Math.pow(2,-le);Qe=Math.floor(ln.width*ct),it=Math.floor(ln.height*ct),k.isDataArrayTexture?tt=ln.depth:k.isData3DTexture?tt=Math.floor(ln.depth*ct):tt=1,gt=0,_t=0,at=0}Te!==null?(At=Te.x,Rt=Te.y,an=Te.z):(At=0,Rt=0,an=0);const Ft=Ue.convert(j.format),xt=Ue.convert(j.type);let wn;j.isData3DTexture?(N.setTexture3D(j,0),wn=H.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(N.setTexture2DArray(j,0),wn=H.TEXTURE_2D_ARRAY):(N.setTexture2D(j,0),wn=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment);const Gt=H.getParameter(H.UNPACK_ROW_LENGTH),Yn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Si=H.getParameter(H.UNPACK_SKIP_PIXELS),ne=H.getParameter(H.UNPACK_SKIP_ROWS),Fe=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ln.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ln.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,gt),H.pixelStorei(H.UNPACK_SKIP_ROWS,_t),H.pixelStorei(H.UNPACK_SKIP_IMAGES,at);const Je=k.isDataArrayTexture||k.isData3DTexture,et=j.isDataArrayTexture||j.isData3DTexture;if(k.isDepthTexture){const ct=re.get(k),rt=re.get(j),dt=re.get(ct.__renderTarget),Ht=re.get(rt.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,dt.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let fn=0;fn<tt;fn++)Je&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,re.get(k).__webglTexture,le,at+fn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,re.get(j).__webglTexture,Ye,an+fn)),H.blitFramebuffer(gt,_t,Qe,it,At,Rt,Qe,it,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(le!==0||k.isRenderTargetTexture||re.has(k)){const ct=re.get(k),rt=re.get(j);Me.bindFramebuffer(H.READ_FRAMEBUFFER,zi),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Un);for(let dt=0;dt<tt;dt++)Je?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ct.__webglTexture,le,at+dt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ct.__webglTexture,le),et?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,rt.__webglTexture,Ye,an+dt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,rt.__webglTexture,Ye),le!==0?H.blitFramebuffer(gt,_t,Qe,it,At,Rt,Qe,it,H.COLOR_BUFFER_BIT,H.NEAREST):et?H.copyTexSubImage3D(wn,Ye,At,Rt,an+dt,gt,_t,Qe,it):H.copyTexSubImage2D(wn,Ye,At,Rt,gt,_t,Qe,it);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else et?k.isDataTexture||k.isData3DTexture?H.texSubImage3D(wn,Ye,At,Rt,an,Qe,it,tt,Ft,xt,ln.data):j.isCompressedArrayTexture?H.compressedTexSubImage3D(wn,Ye,At,Rt,an,Qe,it,tt,Ft,ln.data):H.texSubImage3D(wn,Ye,At,Rt,an,Qe,it,tt,Ft,xt,ln):k.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ye,At,Rt,Qe,it,Ft,xt,ln.data):k.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ye,At,Rt,ln.width,ln.height,Ft,ln.data):H.texSubImage2D(H.TEXTURE_2D,Ye,At,Rt,Qe,it,Ft,xt,ln);H.pixelStorei(H.UNPACK_ROW_LENGTH,Gt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Yn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Si),H.pixelStorei(H.UNPACK_SKIP_ROWS,ne),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Fe),Ye===0&&j.generateMipmaps&&H.generateMipmap(wn),Me.unbindTexture()},this.copyTextureToTexture3D=function(k,j,Se=null,Te=null,le=0){return k.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Se=arguments[0]||null,Te=arguments[1]||null,k=arguments[2],j=arguments[3],le=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,j,Se,Te,le)},this.initRenderTarget=function(k){re.get(k).__webglFramebuffer===void 0&&N.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?N.setTextureCube(k,0):k.isData3DTexture?N.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?N.setTexture2DArray(k,0):N.setTexture2D(k,0),Me.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,Me.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=m=>{let d;const w=_=>{const v=_.context;if(d||v.state==="closed"||!v.createScriptProcessor)return;const R=v.createScriptProcessor(2048,2,2);R.onaudioprocess=({inputBuffer:b})=>{const E=b.getChannelData(0),C=b.getChannelData(1),A=new Float32Array(E.length*2);for(let T=0;T<E.length;++T)A[2*T]=E[T],A[2*T+1]=C[T];m(b.sampleRate,A.buffer)},_.connect(R),c.call(R,v.destination),d=()=>{R.onaudioprocess=null,_.disconnect(R),R.disconnect()}};o=w;for(const _ of r)w(_);return()=>{o===w&&(o=void 0),d?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:m,disconnect:d}=a;a.connect=function(w,..._){const v=this.context;if(w!==v.destination)return m.call(this,w,..._);let R=i.get(v);if(!R){try{R=v.createGain(),R.gain.value=n(),m.call(R,w)}catch{return m.call(this,w,..._)}i.set(v,R),r.add(R),o?.(R)}return m.call(this,R,..._),w},a.disconnect=function(...w){const _=i.get(this.context);if(!_||w[0]!==this.context.destination)return d.apply(this,w);try{d.call(this,_,...w.slice(1))}catch(v){if(v.name!=="InvalidAccessError")throw v;return d.apply(this,w)}try{return d.apply(this,w)}catch(v){if(v.name!=="InvalidAccessError")throw v}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let h;if(l){let w=function(R){let b=u.get(R);return b||(b={volume:m.get.call(R),muted:d.get.call(R)},u.set(R,b),f.add(new WeakRef(R))),b},_=function(R){const b=w(R),E=n(),C=b.volume*E,A=b.muted||E===0;m.get.call(R)!==C&&m.set.call(R,C),d.get.call(R)!==A&&d.set.call(R,A)};var x=w,y=_;const m=Object.getOwnPropertyDescriptor(l,"volume"),d=Object.getOwnPropertyDescriptor(l,"muted");for(const[R,b]of[["volume",m],["muted",d]])Object.defineProperty(l,R,{...b,set(E){const C=w(this);b.set.call(this,E),C[R]=b.get.call(this),_(this)}});const v=l.play;l.play=function(...R){return _(this),v.apply(this,R)},h=()=>{for(const R of document.querySelectorAll("audio, video"))w(R);for(const R of f){const b=R.deref();b?_(b):f.delete(R)}}}const p=()=>{for(const m of r)m.context.state==="closed"?r.delete(m):m.gain.value=n();h?.()};s.__summerSetBoardSilent=m=>{t!==m&&(t=m,p())},s.__summerSetGameAudio=(m,d)=>(e.muted=!!m,e.volume=Number.isFinite(d)?Math.max(0,Math.min(1,d)):1,s.__summerGameAudioState={...e},p(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function RM(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function CM(s){return RM(s)}const au=.28,eo=4,$d=(s,e)=>s+65536*e;function PM(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function LM(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(w,_,v)=>Math.max(0,Math.min(r-1,Math.floor((w-_)*r/Math.max(v-_,1e-5)))),l=w=>c(w,n.x,i.x),u=w=>c(w,n.z,i.z),f=new Mi;function h(w){f.a.fromBufferAttribute(e,t?t.getX(w):w),f.b.fromBufferAttribute(e,t?t.getX(w+1):w+1),f.c.fromBufferAttribute(e,t?t.getX(w+2):w+2)}const{start:p,count:x}=s.drawRange,y=Math.min(t?.count??e.count,p+x);for(let w=p;w+2<y;w+=3){h(w);const{a:_,b:v,c:R}=f,b=l(Math.min(_.x,v.x,R.x)),E=l(Math.max(_.x,v.x,R.x)),C=u(Math.min(_.z,v.z,R.z)),A=u(Math.max(_.z,v.z,R.z));if((E-b+1)*(A-C+1)>64)a.push(w);else for(let T=b;T<=E;T++)for(let F=C;F<=A;F++)o[T+F*r].push(w)}const m=new An,d=new mt;return(w,_)=>{m.copy(w).applyMatrix4(d.copy(_).invert());function v(E){return h(E),f.a.applyMatrix4(_),f.b.applyMatrix4(_),f.c.applyMatrix4(_),w.intersectsTriangle(f)}const R=l(m.max.x),b=u(m.max.z);for(let E=l(m.min.x);E<=R;E++)for(let C=u(m.min.z);C<=b;C++)if(o[E+C*r].some(v))return!0;return a.some(v)}}function d0(s,e){const t=new Map,n=[],i=[],r=new z,o=new z,a=new mt,c=new An,l=new WeakMap;let u=0,f=-1/0;function h(m,d,w,_,v,R){m.getCenter(r).applyMatrix4(d),m.getSize(o).multiplyScalar(.5);const b=d.elements,E=Math.abs(b[1])*o.x+Math.abs(b[5])*o.y+Math.abs(b[9])*o.z;if(E<.025&&R?.userData.collision!==!0||!Number.isFinite(E+r.x+r.y+r.z))return;const C=n[u]??={};C.x=r.x,C.z=r.z,C.bottom=r.y-E,C.top=r.y+E,C.playerOnly=v;const A=Math.hypot(b[0],b[2]),T=C.u=A>1e-5?b[0]/A:1,F=C.v=A>1e-5?b[2]/A:0,D=(ge,Ce)=>Math.abs(ge*b[0]+Ce*b[2])*o.x+Math.abs(ge*b[4]+Ce*b[6])*o.y+Math.abs(ge*b[8]+Ce*b[10])*o.z;if(C.width=D(T,F),C.depth=D(-F,T),!Number.isFinite(C.width+C.depth)||Math.max(C.width,C.depth)<.035)return;C.round=_||w&&Math.abs(C.width-C.depth)<.12*Math.max(C.width,C.depth),_&&(C.width=Math.min(E*.36,Math.max(C.width,C.depth)));const U=Math.abs(b[1])+Math.abs(b[9])>1e-4,B=R&&!w&&R.geometry.type!=="BoxGeometry";R&&(U||B&&Math.max(C.width,C.depth)>.65)&&(C.geometry=R.geometry,(C.matrix??=new mt).copy(d)),u++;const q=(C.round?C.width:Math.abs(T)*C.width+Math.abs(F)*C.depth)+au,X=(C.round?C.width:Math.abs(F)*C.width+Math.abs(T)*C.depth)+au,Z=Math.floor((C.x-q)/eo),K=Math.floor((C.x+q)/eo),oe=Math.floor((C.z-X)/eo),fe=Math.floor((C.z+X)/eo);if(!Number.isSafeInteger(Z)||!Number.isSafeInteger(oe)||!Number.isSafeInteger(K)||!Number.isSafeInteger(fe)||(K-Z+1)*(fe-oe+1)>64){i.push(C);return}for(let ge=Z;ge<=K;ge++)for(let Ce=oe;Ce<=fe;Ce++){const Be=$d(ge,Ce),ae=t.get(Be);ae?ae.push(C):t.set(Be,[C])}}function p(m,d){const w=m.geometry;if(!w.attributes.position||!w.drawRange.count)return;if(m.userData.collision!==!0){const v=R=>R.visible&&R.opacity>.05&&(!R.transparent||R.depthWrite||R.opacity>.8);if(Array.isArray(m.material)?!m.material.some(v):!v(m.material))return}if(w.boundingBox||w.computeBoundingBox(),!w.boundingBox||w.boundingBox.isEmpty())return;const _=w.type==="SphereGeometry"||w.type==="CylinderGeometry"||w.type==="CapsuleGeometry";if(m instanceof Oi)for(let v=0;v<m.count;v++)m.getMatrixAt(v,a),h(w.boundingBox,a.premultiply(m.matrixWorld),_,!1,d,m);else if(m instanceof Ia){const v=m.skeleton?.bones[0],R=m.skeleton?.boneInverses[0];v&&R&&m.bindMode===Tu?(v.updateWorldMatrix(!0,!1),a.multiplyMatrices(v.matrixWorld,R).multiply(m.bindMatrix)):a.copy(m.matrixWorld),h(w.boundingBox,a,!0,!0,d)}else h(w.boundingBox,m.matrixWorld,_,!1,d,m)}function x(m,d){if(!(!m.visible||m.userData.collision===!1||m.userData.decoration===!0)){m instanceof st&&p(m,d);for(const w of m.children)x(w,d)}}function y(m){f=m;for(const[d,w]of t)w.length?w.length=0:t.delete(d);for(let d=0;d<u;d++)n[d].geometry=void 0;i.length=u=0;for(const{node:d,playerOnly:w}of e)d.parent!==s||!d.visible||(d.updateWorldMatrix(!0,!0),x(d,w))}return(m,d,w,_,v,R)=>{if(!e.length)return!1;f!==m&&y(m);function b(E){if(!R&&E.playerOnly||_+.06>=E.top||_+v+.13<=E.bottom||PM(E,d,w)>=au)return!1;if(E.geometry&&E.matrix){const A=E.geometry;let T=l.get(A);return T||(T=LM(A),l.set(A,T)),c.min.set(d-.24,_+.06,w-.24),c.max.set(d+.24,_+v+.13,w+.24),T(c,E.matrix)}return!0}return!!t.get($d(Math.floor(d/eo),Math.floor(w/eo)))?.some(b)||i.some(b)}}function IM(){const s=document.querySelector("#app"),e=new AM({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new Xp,i=new Nn(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>bt.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:d0(n,[]),blocks(a,c,l,u){if(bt.collisions(a,c,l,u))return!0;for(const[f,h]of bt.parts)if(!Gf.has(f)&&h.value.blocks?.(a,c,l,u))return!0;return bt.solids(bt.time,a,c,l??bt.ground(a,c),u??1.62,l===void 0?void 0:bt.player?.position)}}}const bt=IM(),Gf=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),DM=new Set(["boat","rowing","rowingChallenge"]);function Zd(s,e){return Gf.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof Ze||t instanceof st))}function Jd(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===bt.scene&&n.removeFromParent()}function NM(){const s=new Map,e=[];let t=!1;const n=new Set(bt.scene.children),{ground:i,collisions:r,time:o}=bt,{background:a,fog:c,environment:l}=bt.scene,u=bt.player?.snapshot(),{enabled:f,type:h,autoUpdate:p,needsUpdate:x}=bt.renderer.shadowMap,y=bt.camera.clone(),m=bt.canvas.parentElement,d=new Set(Array.from(m.children));queueMicrotask(()=>{if(!t){for(const[R,b]of[...s].reverse())bt.parts.get(R)!==b&&Jd(b,R);Object.assign(bt,{ground:i,collisions:r,time:o}),Object.assign(bt.scene,{background:a,fog:c,environment:l}),Object.assign(bt.renderer.shadowMap,{enabled:f,type:h,autoUpdate:p,needsUpdate:x}),u&&bt.player?.restore(u),bt.camera.copy(y,!1);for(const R of[...bt.scene.children])n.has(R)||R.removeFromParent();for(const R of Array.from(m.children))d.has(R)||R.remove()}});function w(R,b,...E){if(s.has(R))throw new Error("Duplicate part: "+R);const C=bt.parts.get(R),A=C?.create===b&&C.args.length===E.length&&E.every((D,U)=>Object.is(D,C.args[U])),T=bt.scene.children.length,F=A?C:{create:b,args:E,value:b(...E),nodes:bt.scene.children.slice(T)};if(!A){const D=Zd(R,F);for(const U of D)U.userData.summerPart=R;bt.bridge&&e.push(...D)}return s.set(R,F),F.value}function _(R,b,E,C){for(const[U,B]of s){const q=bt.parts.get(U);if(!q||q===B||U==="player")continue;const X=q.value,Z=B.value;X.snapshot&&Z.restore&&Z.restore(X.snapshot())}R&&bt.player!==R&&(u?R.restore(u):bt.nativeCapture&&R.restore({...R.snapshot(),nativeCapture:!0}));const A=s.get("game"),T=A&&A!==bt.parts.get("game")?1/60:0;bt.bridge&&C?.(T,bt.bridge.getMode()==="play");const F=[];for(const[U,B]of s){if(Gf.has(U)||DM.has(U)||B.value.blocks||B.value.collision===!1)continue;const q=B.args.includes(bt.blocks);for(const X of B.nodes)F.push({node:X,playerOnly:q})}const D=d0(bt.scene,F);t=!0;for(const[U,B]of[...bt.parts].reverse())s.get(U)!==B&&Jd(B,U,!!R);bt.player=R,bt.parts=s,bt.solids=D,bt.build=E,bt.renderer.shadowMap.needsUpdate=!0,Object.assign(bt.options,b),bt.bridge?bt.bridge.refreshSceneTree():bt.bridge=CM(bt.options);for(const U of e)U.parent&&E(U);return n.size,cancelAnimationFrame(bt.frame),bt.bridge}function v(R){for(const b of R){const E=b.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[C,A]of bt.parts){if(C.toLowerCase().replace(/s$/,"")!==E)continue;const T=Zd(C,A)[0];if(T)return T}}}return{view:bt,part:w,commit:_,subject:v,current:()=>bt.parts===s}}function UM(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Jt;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const f=[];for(let h=0;h<s.length;++h){const p=s[h].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=s[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Qd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][h]);const x=Qd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function Qd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new cn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,p=u.count;h<p;h++)for(let x=0;x<t;x++){const y=u.getComponent(h,x);a.setComponent(h+f,x,y)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function ep(s,e){if(e===Am)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===tf||e===Dp){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===tf)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class p0 extends Do{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new BM(t)}),this.register(function(t){return new HM(t)}),this.register(function(t){return new $M(t)}),this.register(function(t){return new ZM(t)}),this.register(function(t){return new JM(t)}),this.register(function(t){return new GM(t)}),this.register(function(t){return new WM(t)}),this.register(function(t){return new XM(t)}),this.register(function(t){return new qM(t)}),this.register(function(t){return new zM(t)}),this.register(function(t){return new YM(t)}),this.register(function(t){return new VM(t)}),this.register(function(t){return new KM(t)}),this.register(function(t){return new jM(t)}),this.register(function(t){return new OM(t)}),this.register(function(t){return new QM(t)}),this.register(function(t){return new e2(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Ma.extractUrlBase(e);o=Ma.resolveURL(l,this.path)}else o=Ma.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new o0(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===m0){try{o[Ut.KHR_BINARY_GLTF]=new t2(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new p2(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Ut.KHR_MATERIALS_UNLIT:o[f]=new kM;break;case Ut.KHR_DRACO_MESH_COMPRESSION:o[f]=new n2(r,this.dracoLoader);break;case Ut.KHR_TEXTURE_TRANSFORM:o[f]=new i2;break;case Ut.KHR_MESH_QUANTIZATION:o[f]=new s2;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function FM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class OM{constructor(e){this.parser=e,this.name=Ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new ht(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],ii);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Sr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new a0(u),l.distance=f;break;case"spot":l=new R1(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,As(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class kM{constructor(){this.name=Ut.KHR_MATERIALS_UNLIT}getMaterialType(){return bn}extendParams(e,t,n){const i=[];e.color=new ht(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ii),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mn))}return Promise.all(i)}}class zM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class BM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new $e(a,a)}return Promise.all(r)}}class HM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ps}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class VM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class GM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ht(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ii)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class WM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class XM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ht().setRGB(a[0],a[1],a[2],ii),Promise.all(r)}}class qM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ps}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class YM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ht().setRGB(a[0],a[1],a[2],ii),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mn)),Promise.all(r)}}class jM{constructor(e){this.parser=e,this.name=Ut.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class KM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class $M{constructor(e){this.parser=e,this.name=Ut.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class ZM{constructor(e){this.parser=e,this.name=Ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class JM{constructor(e){this.parser=e,this.name=Ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class QM{constructor(e){this.name=Ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(p),u,f,h,i.mode,i.filter),p})})}else return null}}class e2{constructor(e){this.name=Ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Li.TRIANGLES&&l.mode!==Li.TRIANGLE_STRIP&&l.mode!==Li.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,p=[];for(const x of f){const y=new mt,m=new z,d=new hs,w=new z(1,1,1),_=new Oi(x.geometry,x.material,h);for(let v=0;v<h;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,v),c.SCALE&&w.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,y.compose(m,d,w));for(const v in c)if(v==="_COLOR_0"){const R=c[v];_.instanceColor=new sf(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);sn.prototype.copy.call(_,x),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const m0="glTF",ra=12,tp={JSON:1313821514,BIN:5130562};class t2{constructor(e){this.name=Ut.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==m0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ra,r=new DataView(e,ra);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===tp.JSON){const l=new Uint8Array(e,ra+o,a);this.content=n.decode(l)}else if(c===tp.BIN){const l=ra+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class n2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=hf[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=hf[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],p=mo[h.componentType];l[f]=p.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(p){for(const x in p.attributes){const y=p.attributes[x],m=c[x];m!==void 0&&(y.normalized=m)}f(p)},a,l,ii,h)})})}}class i2{constructor(){this.name=Ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class s2{constructor(){this.name=Ut.KHR_MESH_QUANTIZATION}}class g0 extends Fa{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,p=h*f,x=e*l,y=x-l,m=-2*p+3*h,d=p-h,w=1-m,_=d-h+f;for(let v=0;v!==a;v++){const R=o[y+v+a],b=o[y+v+c]*u,E=o[x+v+a],C=o[x+v]*u;r[v]=w*R+_*b+m*E+d*C}return r}}const r2=new hs;class o2 extends g0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return r2.fromArray(r).normalize().toArray(r),r}}const Li={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},np={9728:ni,9729:ci,9984:wp,9985:Fc,9986:da,9987:Rs},ip={33071:Qs,33648:Xc,10497:us},cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},a2={CUBICSPLINE:void 0,LINEAR:Ea,STEP:Sa},lu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function c2(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ls})),s.DefaultMaterial}function hr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function As(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function l2(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function u2(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function f2(s){let e;const t=s.extensions&&s.extensions[Ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uu(t.attributes):e=s.indices+":"+uu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+uu(s.targets[n]);return e}function uu(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function df(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h2(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const d2=new mt;class p2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new FM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Of(this.options.manager):this.textureLoader=new I1(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new o0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return hr(r,a,i),As(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ut.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Ma.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=cu[i.type],a=mo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new cn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=cu[i.type],l=mo[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0;let y,m;if(p&&p!==f){const d=Math.floor(h/p),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count;let _=t.cache.get(w);_||(y=new l(a,d*p,i.count*p/u),_=new Af(y,p/u),t.cache.add(w,_)),m=new br(_,c,h%p/u,x)}else a===null?y=new l(i.count*c):y=new l(a,h,i.count*c),m=new cn(y,c,x);if(i.sparse!==void 0){const d=cu.SCALAR,w=mo[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,R=new w(o[1],_,i.sparse.count*d),b=new l(o[2],v,i.sparse.count*c);a!==null&&(m=new cn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,C=R.length;E<C;E++){const A=R[E];if(m.setX(A,b[E*c]),c>=2&&m.setY(A,b[E*c+1]),c>=3&&m.setZ(A,b[E*c+2]),c>=4&&m.setW(A,b[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=np[h.magFilter]||ci,u.minFilter=np[h.minFilter]||Rs,u.wrapS=ip[h.wrapS]||us,u.wrapT=ip[h.wrapT]||us,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ni&&u.minFilter!==ci,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,p){let x=h;t.isImageBitmapLoader===!0&&(x=function(y){const m=new vn(y);m.needsUpdate=!0,h(m)}),t.load(Ma.resolveURL(f,r.path),x,void 0,p)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),As(f,o),f.userData.mimeType=o.mimeType||h2(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ut.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Kp,Ui.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Qc,Ui.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Pn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Ut.KHR_MATERIALS_UNLIT]){const f=i[Ut.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new ht(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],ii),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Mn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=yi);const u=r.alphaMode||lu.OPAQUE;if(u===lu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===lu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==bn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new $e(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==bn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==bn){const f=r.emissiveFactor;a.emissive=new ht().setRGB(f[0],f[1],f[2],ii)}return r.emissiveTexture!==void 0&&o!==bn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mn)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),As(f,r),t.associations.set(f,{materials:e}),r.extensions&&hr(i,f,r),f})}createUniqueName(e){const t=nn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return sp(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=f2(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Ut.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=sp(new Jt,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?c2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let p=0,x=u.length;p<x;p++){const y=u[p],m=o[p];let d;const w=l[p];if(m.mode===Li.TRIANGLES||m.mode===Li.TRIANGLE_STRIP||m.mode===Li.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Ia(y,w):new st(y,w),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Li.TRIANGLE_STRIP?d.geometry=ep(d.geometry,Dp):m.mode===Li.TRIANGLE_FAN&&(d.geometry=ep(d.geometry,tf));else if(m.mode===Li.LINES)d=new Lf(y,w);else if(m.mode===Li.LINE_STRIP)d=new Pf(y,w);else if(m.mode===Li.LINE_LOOP)d=new Dg(y,w);else if(m.mode===Li.POINTS)d=new If(y,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&u2(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),As(d,r),m.extensions&&hr(i,d,m),t.assignFinalMaterial(d),f.push(d)}for(let p=0,x=f.length;p<x;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&hr(i,f[0],r),f[0];const h=new Ze;r.extensions&&hr(i,h,r),t.associations.set(h,{meshes:e});for(let p=0,x=f.length;p<x;p++)h.add(f[p]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nn(Xn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new zf(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),As(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new mt;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Cf(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){const p=i.channels[f],x=i.samplers[p.sampler],y=p.target,m=y.node,d=i.parameters!==void 0?i.parameters[x.input]:x.input,w=i.parameters!==void 0?i.parameters[x.output]:x.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",w)),l.push(x),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],p=f[1],x=f[2],y=f[3],m=f[4],d=[];for(let w=0,_=h.length;w<_;w++){const v=h[w],R=p[w],b=x[w],E=y[w],C=m[w];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const A=n._createAnimationTracks(v,R,b,E,C);if(A)for(let T=0;T<A.length;T++)d.push(A[T])}return new y1(r,void 0,d)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,d2)});for(let p=0,x=f.length;p<x;p++)u.add(f[p]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new jp:l.length>1?u=new Ze:l.length===1?u=l[0]:u=new sn,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),As(u,r),r.extensions&&hr(n,u,r),r.matrix!==void 0){const f=new mt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Ze;n.name&&(r.name=i.createUniqueName(n.name)),As(r,n),n.extensions&&hr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,p]of i.associations)(h instanceof Ui||h instanceof vn)&&f.set(h,p);return u.traverse(h=>{const p=i.associations.get(h);p!=null&&f.set(h,p)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Xs[r.path]===Xs.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Xs[r.path]){case Xs.weights:l=So;break;case Xs.rotation:l=Eo;break;case Xs.position:case Xs.scale:l=To;break;default:switch(n.itemSize){case 1:l=So;break;case 2:case 3:default:l=To;break}break}const u=i.interpolation!==void 0?a2[i.interpolation]:Ea,f=this._getArrayFromAccessor(n);for(let h=0,p=c.length;h<p;h++){const x=new l(c[h]+"."+Xs[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=df(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Eo?o2:g0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function m2(s,e,t){const n=e.attributes,i=new An;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){const u=df(mo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new z,c=new z;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],p=h.min,x=h.max;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),h.normalized){const y=df(mo[h.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Ji;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function sp(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=hf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Wt.workingColorSpace!==ii&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),As(s,e),m2(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?l2(s,e.targets,t):s})}const Yi=Math.PI*2,yn=(s,e,t)=>Math.min(t,Math.max(e,s)),qs=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),ft=(s,e)=>s+Math.random()*(e-s);function to(s,e,t){let n=(e-s+Math.PI)%Yi;return n<0&&(n+=Yi),n-=Math.PI,s+n*t}function rp(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function oa(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Ys=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],op=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],g2=()=>{let s=Math.random();for(const e of op)if(s-=e.weight,s<=0)return e;return op[0]},fu="untitled-farm-save-v1",aa=[1,2,4,8],x2=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(g,L)=>{const O=document.createElement(g);return O.className=L,n.appendChild(O),O};let f=540,h=!1;const p=u("div","farm-wallet"),x=document.createElement("div");x.className="farm-coin",x.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,p.appendChild(x);const y=x.querySelector(".v"),m=document.createElement("div");m.className="farm-chip farm-lvl",m.textContent="🛖 Choza · nivel 1",p.appendChild(m);const d=u("div","farm-status"),w=document.createElement("div");w.className="farm-chip farm-clock";const _=h?"🌧️":"☀️";w.innerHTML=`<span class="clock-v">${_} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,d.appendChild(w);const v=w.querySelector(".clock-v"),R=document.createElement("div");R.className="farm-chip farm-pantry",d.appendChild(R);const b=document.createElement("div");b.className="farm-tools",d.appendChild(b);const E=(g,L,O)=>{const W=document.createElement("button");return W.type="button",W.className="farm-tool",W.textContent=g,W.title=L,W.addEventListener("pointerdown",Q=>Q.preventDefault()),W.addEventListener("click",()=>{Dr(),O()}),b.appendChild(W),W},C=E("⏸️","Pausar (P)",()=>dh(!vs)),A=E("⏩ 1x","Velocidad del tiempo (T)",()=>ph()),T=E("🎵","Sonido ambiente (M)",()=>mh());E("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){ah=!0;try{localStorage.removeItem(fu)}catch{}location.reload()}});const F=u("div","farm-chip farm-goal"),D=u("div","farm-toast"),U=u("div","farm-paused");U.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const B=u("div","farm-intro");B.innerHTML=`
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
    </div>`;const q=B.querySelector("#farm-intro-btn"),X=u("div","farm-seeds"),Z=u("div","farm-hint");Z.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const K=u("div","farm-prompt"),oe=[];Ys.forEach((g,L)=>{const O=document.createElement("button");O.type="button",O.className="farm-seed",O.innerHTML=`<span class="key">${L+1}</span><span class="ico">${g.icon}</span><span class="nm">${g.name}</span><span class="pr"><b>${g.cost} ${l}</b> → +${g.sell-g.cost}</span>`,O.addEventListener("pointerdown",W=>W.preventDefault()),O.addEventListener("click",()=>{xs=L,$a(),Dr()}),X.appendChild(O),oe.push(O)});const fe=g=>{const L=document.createElement("div");return L.className="farm-bubble",L.textContent=g,n.appendChild(L),L},ge=fe("⬆️"),Ce=(g,L,O,W=1,Q=1)=>{const ie=document.createElement("canvas");ie.width=g,ie.height=L,O(ie.getContext("2d"));const _e=new of(ie);return _e.colorSpace=Mn,_e.wrapS=_e.wrapT=us,_e.repeat.set(W,Q),_e.anisotropy=4,_e},Be=Ce(256,256,g=>{g.fillStyle="#8ccf5c",g.fillRect(0,0,256,256);for(let W=0;W<8;W+=2)g.fillStyle="rgba(255,255,255,0.055)",g.fillRect(0,W*32,256,32);for(let W=1;W<8;W+=2)g.fillStyle="rgba(20,80,20,0.05)",g.fillRect(0,W*32,256,32);const L=oa(7),O=["#7fc252","#97d769","#84c857","#a2dd75","#74b74c","#8fd260"];for(let W=0;W<1100;W++)g.fillStyle=O[Math.floor(L()*O.length)],g.globalAlpha=.35+L()*.4,g.fillRect(L()*256,L()*256,1.5+L()*2.5,2+L()*4);g.globalAlpha=1},15,12),ae=Ce(128,128,g=>{g.fillStyle="#7c4e2d",g.fillRect(0,0,128,128);const L=oa(21);for(let O=0;O<4;O++){const W=O*32;g.fillStyle="#61391f",g.fillRect(0,W+20,128,7),g.fillStyle="rgba(255,220,170,0.16)",g.fillRect(0,W+4,128,5)}for(let O=0;O<260;O++)g.fillStyle=L()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",g.fillRect(L()*128,L()*128,2,2)}),xe=(g,L,O,W,Q)=>Ce(128,128,ie=>{ie.fillStyle=g,ie.fillRect(0,0,128,128);for(let _e=0;_e<4;_e++){const Ie=_e*32;ie.fillStyle=O,ie.fillRect(0,Ie+1,128,4),ie.fillStyle=L,ie.fillRect(0,Ie+27,128,5);for(let se=-1;se<5;se++){const be=se*32+(_e%2?16:0);ie.fillStyle=L,ie.fillRect(be,Ie,3,32),ie.fillStyle="rgba(0,0,0,0.10)",ie.fillRect(be+3,Ie+1,5,30)}}},W,Q),te=(()=>{const g=document.createElement("canvas");g.width=256,g.height=96;const L=g.getContext("2d");L.fillStyle="#f9e9c4",L.fillRect(0,0,256,96),L.strokeStyle="#9a6634",L.lineWidth=10,L.strokeRect(5,5,246,86),L.fillStyle="#6b3f1c",L.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText("Mi Granja",128,52);const O=new of(g);return O.colorSpace=Mn,O})(),M={box:new Is(1,1,1),sph:new Po(1,16,12),puff:new Ff(1,1),cone:new el(1,1,12),cyl:new Fi(1,1,1,14),plane:new Ls(1,1),quad:new Ls(1,1).rotateX(-Math.PI/2),ring:new Ua(.46,.6,28)},ye=new Map,I=(g,L={})=>{const O=`${g}|${L.rough??.85}|${L.metal??0}|${L.emissive??""}|${L.ei??1}|${L.flat?1:0}|${L.map?.uuid??""}|${L.opacity??1}`;let W=ye.get(O);return W||(W=new Pn({color:g,roughness:L.rough??.85,metalness:L.metal??0,flatShading:!!L.flat,map:L.map??null}),L.emissive!==void 0&&(W.emissive=new ht(L.emissive),W.emissiveIntensity=L.ei??1),L.opacity!==void 0&&(W.transparent=!0,W.opacity=L.opacity),ye.set(O,W)),W},Oe=new Map,Ge=(g,L=1)=>{const O=g+"|"+L;let W=Oe.get(O);return W||(W=new bn({color:g,transparent:L<1,opacity:L}),Oe.set(O,W)),W},S=(g,L,O,W,Q,ie,_e=1,Ie=1,se=1,be={})=>{const Ve=new st(L,O);return Ve.position.set(W,Q,ie),Ve.scale.set(_e,Ie,se),be.r&&Ve.rotation.set(be.r[0],be.r[1],be.r[2]),Ve.castShadow=be.s!==!1,Ve.receiveShadow=!!be.rec,g.add(Ve),Ve},Ee=Ce(1,256,g=>{const L=g.createLinearGradient(0,0,0,256);L.addColorStop(0,"#7ec8f2"),L.addColorStop(.45,"#bfe8ff"),L.addColorStop(.78,"#eaf8ff"),L.addColorStop(1,"#f8fff0"),g.fillStyle=L,g.fillRect(0,0,1,256)});s.background=Ee,s.fog=new ir(14676991,28,78);const H=new Pa(15924223,8038490,1.25);s.add(H);const ue=new Sr(16773320,2.45);ue.position.set(-16,26,12),ue.target.position.set(1,0,-.5),ue.castShadow=!0,ue.shadow.mapSize.set(2048,2048),ue.shadow.camera.left=-22,ue.shadow.camera.right=22,ue.shadow.camera.top=20,ue.shadow.camera.bottom=-20,ue.shadow.camera.near=6,ue.shadow.camera.far=68,ue.shadow.bias=-6e-4,ue.shadow.normalBias=.03,s.add(ue,ue.target);const pe=new Sr(13625599,.45);pe.position.set(18,14,-10),s.add(pe),S(s,M.plane,I(16777215,{map:Be,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Ne=[I(9161067,{flat:!0,rough:1}),I(8241248,{flat:!0,rough:1}),I(9752692,{flat:!0,rough:1})];S(s,M.sph,Ne[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),S(s,M.sph,Ne[1],-8,-1,-17.5,11,4.6,6,{s:!1}),S(s,M.sph,Ne[2],20,-.8,-17,9,3.6,5,{s:!1}),S(s,M.sph,Ne[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),S(s,M.sph,Ne[2],-1,-.7,-20,14,3.6,6,{s:!1});const Me=I(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),Ke=[],re=(g,L,O,W,Q)=>{const ie=new Ze;ie.position.set(g,L,O),s.add(ie),S(ie,M.sph,Me,0,0,0,1.8*W,.7*W,1.1*W,{s:!1}),S(ie,M.sph,Me,-1.2*W,-.05*W,.2*W,1.2*W,.55*W,.9*W,{s:!1}),S(ie,M.sph,Me,1.25*W,-.05*W,-.1*W,1.3*W,.58*W,.95*W,{s:!1}),S(ie,M.sph,Me,.3*W,.22*W,-.1*W,1*W,.5*W,.8*W,{s:!1}),Ke.push({g:ie,baseX:g,sp:Q,phase:Math.random()*Math.PI*2})};re(-18,14,-28,1.2,.08),re(-2,15.5,-34,1.6,.05),re(16,13.5,-30,1.1,.07),re(28,16,-36,1.8,.04),re(-32,15,-35,1.4,.045);const N=I(14204810,{rough:1,flat:!0}),P=I(13610616,{rough:1,flat:!0});S(s,M.box,N,-3.8,.015,-.2,2.2,.03,4.2,{s:!1,rec:!0,r:[0,.08,0]}),S(s,M.box,P,-1.4,.015,2.2,2.6,.03,1.6,{s:!1,rec:!0,r:[0,-.12,0]}),S(s,M.box,N,-6.2,.015,-1.2,1.8,.03,3.8,{s:!1,rec:!0}),S(s,M.box,P,4.6,.015,3.2,3.2,.03,1.5,{s:!1,rec:!0,r:[0,.18,0]}),S(s,M.box,N,-9.2,.015,4.8,1.4,.03,2.6,{s:!1,rec:!0,r:[0,-.35,0]});const J=I(14275270,{rough:1,flat:!0});for(let g=0;g<5;g++)S(s,M.cyl,J,-4.6-g*.55,.03,1.1+g*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,g*.5,0]});const he=[],Ae=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],we=.3;let ze=!1;const He={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},ve=(g,L)=>{if(ze){const O=g-60,W=L-60;return!!(O<-2.75||O>2.75||W<-2.2||W>2.35||He.bed&&O>-2.8&&O<-1&&W>-2.5&&W<-.2||He.table&&Math.hypot(O-.2,W-.1)<.85||He.kitchen&&O>-3&&O<-1.4&&W>.9&&W<1.8||O>1.45&&O<2.8&&W>-2.3&&W<-1.2)}if(g<-11.4||g>14.6||L<-9.2||L>8)return!0;for(const O of Ae)if(g>O.x1-we&&g<O.x2+we&&L>O.z1-we&&L<O.z2+we)return!0;for(const O of he){const W=g-O.x,Q=L-O.z,ie=O.r+we;if(W*W+Q*Q<ie*ie)return!0}if(g>6.1&&g<12.9&&L>-3.6&&L<4.3){const O=g>6.78&&g<12.22&&L>-2.98&&L<3.62,W=g>8.86&&g<10.34&&L>3.3;if(!O&&!W)return!0}return!1},We=I(9067062),$=[I(5810251,{flat:!0,rough:1}),I(7060824,{flat:!0,rough:1}),I(4888132,{flat:!0,rough:1})],de=(g,L,O,W)=>{const Q=new Ze;Q.position.set(g,0,L),s.add(Q),S(Q,M.cyl,We,0,.8*O,0,.17*O,1.6*O,.17*O);const ie=$[W%3],_e=$[(W+1)%3];S(Q,M.puff,ie,0,2.3*O,0,1.15*O,.95*O,1.15*O),S(Q,M.puff,_e,.7*O,1.9*O,.25*O,.75*O,.65*O,.75*O,{s:!1}),S(Q,M.puff,ie,-.65*O,2*O,-.2*O,.72*O,.62*O,.72*O,{s:!1}),S(Q,M.puff,_e,.1*O,3*O,-.15*O,.68*O,.58*O,.68*O,{s:!1})};de(-15,-12,1.6,0),de(-9.5,-13.5,1.45,1),de(-3.8,-14.2,1.7,2),de(2.6,-14.6,1.5,0),de(8.5,-13.2,1.6,1),de(14.5,-12.6,1.8,2),de(19.5,-13.4,1.5,0),de(-11.2,-6.6,1.05,1),de(-2.2,-9.4,1.1,2),de(4.3,-9,1,0),de(13.7,-8.2,1.15,1),de(15.3,-3.4,.95,2),de(-13.4,.4,1.1,0),de(16.4,4.6,.95,1),he.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const G=oa(31),ee=[I(14272674,{rough:1}),I(13482131,{rough:1}),I(14865328,{rough:1})],ce=(g,L)=>S(s,M.cyl,ee[Math.floor(G()*3)],g+(G()-.5)*.14,.045,L+(G()-.5)*.1,.42+G()*.1,.09,.38+G()*.08,{r:[0,G()*3,0],s:!1,rec:!0});for(let g=-2.95;g<5.25;g+=.74)ce(-6.2,g);for(let g=-5.45;g<12.3;g+=.74)ce(g,5.6);ce(9.6,4.95),ce(9.6,4.35);const Pe=new Ze;Pe.position.set(-10.3,0,6.3),s.add(Pe);const Ue=new st(new Uf(1,30),I(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Ue.rotation.x=-Math.PI/2,Ue.position.y=.03,Ue.scale.set(1.85,1.25,1),Ue.receiveShadow=!0,Pe.add(Ue);const je=I(12105130,{flat:!0,rough:1});for(let g=0;g<7;g++){const L=g/7*Yi+.3;S(Pe,M.puff,g%2?je:I(13026232,{flat:!0,rough:1}),Math.cos(L)*1.9,.1,Math.sin(L)*1.3,.27,.18,.22,{s:!1})}for(let g=0;g<3;g++){const L=g*2.1+.5;S(Pe,M.cyl,I(5221964),Math.cos(L)*.9,.055,Math.sin(L)*.6,.26-g*.04,.02,.24,{s:!1})}S(Pe,M.sph,I(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),he.push({x:-10.3,z:6.3,r:1.8});const Y=new Ze;Y.visible=!1,s.add(Y),S(Y,M.sph,I(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),S(Y,M.sph,I(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),S(Y,M.cyl,I(7029800),0,.15,0,.018,.14,.018,{s:!1});const De=new st(M.ring,new bn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));De.rotation.x=-Math.PI/2,De.position.set(-9.6,.045,5.9),De.visible=!1,s.add(De);const me=I(5217863,{flat:!0,rough:1}),Re=I(6533974,{flat:!0,rough:1}),Xe=(g,L,O)=>{S(s,M.puff,me,g,.3*O,L,.5*O,.42*O,.48*O),S(s,M.puff,Re,g+.35*O,.26*O,L+.1*O,.36*O,.32*O,.36*O,{s:!1}),S(s,M.puff,me,g-.32*O,.24*O,L-.05*O,.34*O,.3*O,.34*O,{s:!1})};Xe(-8.5,-3.05,.85),Xe(-7.55,-3.2,.62),Xe(-10,-2.9,.95),Xe(13.4,5,.9),Xe(5.2,-3.5,.8),Xe(-.9,-3.6,.85),Xe(-5.4,7.4,.9),S(s,M.puff,je,-1.2,.16,7.5,.4,.26,.34,{s:!1}),he.push({x:-1.2,z:7.5,r:.3});const qe=oa(1337),ot=[16775408,16767050,16224179,16747100,12164336],St=ot.map(g=>I(g,{rough:.7,emissive:g,ei:.08})),Vt=I(5217855),Tt=(g,L)=>!(g<-11.2||g>14.4||L<-9||L>7.9||g>-9.9&&g<-2.6&&L>-9&&L<-2.3||g>-3.6&&g<4.7&&L>-2.1&&L<4.4||g>5.9&&g<13.1&&L>-3.9&&L<4.7||Math.abs(g+6.2)<.75&&L>-3.4&&L<6||Math.abs(L-5.6)<.75&&g>-6.9&&g<13||Math.hypot(g+10.3,L-6.3)<2.3||Math.abs(g-9.6)<.6&&L>3.8&&L<6.1);for(let g=0,L=0;g<46&&L<600;L++){const O=-11+qe()*25.2,W=-8.8+qe()*16.6;if(!Tt(O,W))continue;g++;const Q=.16+qe()*.14;S(s,M.cyl,Vt,O,Q/2,W,.018,Q,.018,{s:!1}),S(s,M.sph,St[Math.floor(qe()*ot.length)],O,Q+.04,W,.075,.06,.075,{s:!1})}const vt=new Ze;vt.position.set(-3.9,0,4.68),s.add(vt);for(const g of[-.55,.55])S(vt,M.box,I(9067060),g,.62,0,.1,1.24,.1);S(vt,M.box,I(10512954),0,1.18,0,1.6,.66,.1);const Dt=new st(M.plane,I(16777215,{map:te,rough:.9}));Dt.position.set(0,1.18,.056),Dt.scale.set(1.5,.58,1),vt.add(Dt),he.push({x:-3.9,z:4.68,r:.3});const Kt=new Ze;Kt.position.set(-6.2,0,-6),s.add(Kt);const bi=I(16642521),jt=I(8145962),ki=I(12235430),zn=I(12086071),wi=I(16767095,{emissive:16758346,ei:.7}),En=I(16777215,{map:xe("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),un=I(16777215,{map:xe("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),Bn=I(16777215,{map:xe("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),_n=(g,L,O,W,Q,ie,_e,Ie)=>{const se=new Ze;g.add(se);const be=O/2,Ve=Math.hypot(be,Q),pt=Math.atan2(Q,be),lt=S(se,M.box,_e,0,W+Q/2,ie+be/2,L,.16,Ve,{r:[pt,0,0]}),ut=S(se,M.box,_e,0,W+Q/2,ie-be/2,L,.16,Ve,{r:[-pt,0,0]}),wt=new nl;wt.moveTo(-be,0),wt.lineTo(be,0),wt.lineTo(0,Q),wt.closePath();const Nt=new Da(wt,{depth:L,bevelEnabled:!1});Nt.rotateY(Math.PI/2),Nt.translate(-L/2,0,0),S(se,Nt,bi,0,W,ie),S(se,M.box,I(Ie),0,W+Q+.05,ie,L+.14,.16,.3);for(const yt of[-1,1])S(se,M.cyl,wi,yt*(L/2+.012),W+Q*.4,ie,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:se,front:lt,back:ut}},si=(g,L,O,W,Q)=>{const ie=new Ze;ie.position.set(L,O,W),ie.scale.setScalar(Q),g.add(ie),S(ie,M.box,I(16775920),0,0,0,1.16,1.12,.12),S(ie,M.box,wi,0,0,.05,.92,.88,.08,{s:!1}),S(ie,M.box,jt,0,0,.1,.08,.9,.04,{s:!1}),S(ie,M.box,jt,0,0,.1,.94,.08,.04,{s:!1}),S(ie,M.box,I(11105343),0,-.66,.16,1.22,.2,.28);for(let _e=0;_e<4;_e++){const Ie=-.42+_e*.28;S(ie,M.sph,I([16739179,16767050,16224179,16777215][_e]),Ie,-.5,.22,.075,.075,.075,{s:!1}),S(ie,M.sph,I(5217855),Ie+.07,-.56,.2,.06,.05,.06,{s:!1})}};S(Kt,M.box,ki,0,.2,0,5.8,.4,4.6,{rec:!0}),S(Kt,M.box,bi,0,1.65,0,5.4,2.5,4.2);for(const g of[-1,1])for(const L of[-1,1])S(Kt,M.box,jt,g*2.7,1.65,L*2.1,.18,2.5,.18);S(Kt,M.box,jt,0,2.86,2.12,5.5,.16,.1),S(Kt,M.box,jt,0,1.46,2.16,1.18,1.92,.16);const pn=new Ze;pn.position.set(-.44,.4,2.25),Kt.add(pn),S(pn,M.box,zn,.44,.8,0,.88,1.6,.09),S(pn,M.cyl,zn,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),S(pn,M.box,I(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),S(pn,M.box,I(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),S(pn,M.sph,I(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),S(Kt,M.box,I(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),S(Kt,M.box,I(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),si(Kt,-1.65,1.95,2.15,1),si(Kt,1.65,1.95,2.15,1),S(Kt,M.cyl,jt,.95,.95,2.72,.05,1.6,.05),S(Kt,M.box,jt,.82,1.72,2.72,.3,.06,.06,{s:!1}),S(Kt,M.sph,I(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const Qi=_n(Kt,6,5,2.9,1.35,-.05,En,9324080),qn=new Ze;Kt.add(qn),S(qn,M.box,I(12015679),1.7,3.55,-.85,.55,1.6,.55),S(qn,M.box,I(9388591),1.7,4.42,-.85,.7,.16,.7);const Xt=new Ze;Kt.add(Xt),S(Xt,M.box,bi,0,3.65,-.05,4.6,1.5,3.5),S(Xt,M.box,I(15260093),0,2.97,1.86,5,.16,.5);for(const g of[-1,1])S(Xt,M.box,jt,g*2.3,3.65,1.7,.16,1.5,.16);for(const g of[-1,1])S(Xt,M.box,jt,g*2.3,3.65,-1.8,.16,1.5,.16);S(Xt,M.box,jt,0,4.38,1.73,4.7,.14,.1),si(Xt,-1.1,3.76,1.74,.84),si(Xt,1.1,3.76,1.74,.84);const zi=_n(Xt,5.6,4.6,4.48,1.5,-.15,un,10240809);S(Xt,M.box,I(12015679),1.45,5.12,-.85,.6,1.7,.6),S(Xt,M.box,I(9388591),1.45,6.04,-.85,.76,.18,.76);const Un=new Ze;Kt.add(Un);const k=I(15974734,{rough:.35,metal:.6});S(Un,M.box,k,0,6.06,-.15,5.2,.1,.14,{s:!1}),S(Un,M.cyl,I(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),S(Un,M.cone,k,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),S(Un,M.sph,k,0,7.04,-.15,.09,.09,.09,{s:!1});for(const g of[-.95,.95])S(Un,M.cyl,jt,g,1.15,2.72,.06,2.3,.06);for(let g=0;g<6;g++)S(Un,M.box,I(g%2?16774108:14833226),-.92+g*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let g=0;g<7;g++)S(Un,M.cone,I([16767050,14833226,6538685,16774108,16224179][g%5]),-1.02+g*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const j=new Ze;j.position.set(60,0,60),j.visible=!1,s.add(j);const Se=Ce(128,128,g=>{g.fillStyle="#d8b07a",g.fillRect(0,0,128,128);for(let L=0;L<8;L++)for(let O=0;O<2;O++)g.fillStyle=L%2===0?"#deb782":"#cfa46c",g.fillRect(O*64+(L%2?16:0),L*16,62,14),g.strokeStyle="rgba(120,75,35,0.25)",g.strokeRect(O*64+(L%2?16:0),L*16,62,14)},2,2),Te=Ce(128,128,g=>{g.fillStyle="#f6e7c8",g.fillRect(0,0,128,128);for(let L=0;L<220;L++)g.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",g.fillRect(Math.random()*128,Math.random()*128,2,2);g.fillStyle="#e8d3aa",g.fillRect(0,96,128,32),g.fillStyle="#c79a63",g.fillRect(0,94,128,4)},2,1),le=I(16777215,{map:Se,rough:1}),Ye=I(16777215,{map:Te,rough:1}),Qe=I(15983298,{rough:1}),it=I(12155466,{rough:1}),tt=I(9067062,{rough:1});S(j,M.box,le,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),S(j,M.box,Ye,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),S(j,M.box,Ye,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),S(j,M.box,Ye,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),S(j,M.box,Qe,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),S(j,M.box,Qe,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),S(j,M.box,Qe,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0});const gt=I(10119746,{rough:1});S(j,M.box,gt,0,.18,-2.53,6.1,.18,.06,{s:!1}),S(j,M.box,gt,-3.03,.18,0,.06,.18,5,{s:!1}),S(j,M.box,gt,3.03,.18,0,.06,.18,5,{s:!1}),S(j,M.box,gt,-1.9,.18,2.53,2.4,.18,.06,{s:!1}),S(j,M.box,gt,1.9,.18,2.53,2.4,.18,.06,{s:!1}),S(j,M.box,I(14266490,{rough:1}),0,1.02,-2.54,6,.06,.04,{s:!1}),S(j,M.box,I(14266490,{rough:1}),-3.04,1.02,0,.04,.06,5,{s:!1}),S(j,M.box,I(14266490,{rough:1}),3.04,1.02,0,.04,.06,5,{s:!1}),S(j,M.box,I(13208162),1.5,1.55,-2.53,.6,.9,.04,{s:!1}),S(j,M.box,I(15918799),1.5,1.55,-2.5,.48,.74,.03,{s:!1}),S(j,M.sph,I(15231610),1.5,1.45,-2.47,.1,.1,.03,{s:!1}),S(j,M.sph,I(15900853),1.62,1.55,-2.47,.07,.07,.03,{s:!1}),S(j,M.box,I(7250506),1.5,1.28,-2.47,.26,.16,.03,{s:!1}),S(j,M.box,tt,0,2.95,0,6.6,.18,.22,{s:!1}),S(j,M.box,tt,0,2.95,-1.2,6.6,.14,.16,{s:!1}),S(j,M.box,tt,0,2.95,1.2,6.6,.14,.16,{s:!1}),S(j,M.box,it,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),S(j,M.box,it,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),S(j,M.box,I(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),S(j,M.box,I(11065584,{emissive:13233407,ei:.7,rough:.2,metal:.05}),-3.04,1.7,-.8,.05,.95,.95,{s:!1}),S(j,M.box,I(16774863,{emissive:16771240,ei:.25,rough:.4}),-3.01,1.7,-.8,.04,.82,.82,{s:!1}),S(j,M.box,tt,-3.02,1.7,-.8,.1,1.08,.1,{s:!1}),S(j,M.box,tt,-3.02,1.7,-.8,.1,.1,1.08,{s:!1}),S(j,M.box,tt,-3.02,1.7,-1.28,.12,1.08,.1,{s:!1}),S(j,M.box,tt,-3.02,1.7,-.32,.12,1.08,.1,{s:!1}),S(j,M.box,tt,-3.02,2.2,-.8,.12,.1,1.08,{s:!1}),S(j,M.box,tt,-3.02,1.2,-.8,.12,.1,1.08,{s:!1}),S(j,M.box,I(11565642,{rough:1}),-2.92,1.14,-.8,.34,.08,1.2,{s:!1,rec:!0});for(const g of[-1,1]){const L=-.8+g*.24;S(j,M.box,I(11035962,{rough:.95}),-2.97,1.7,L,.07,.9,.42,{s:!1}),S(j,M.box,I(9392685,{rough:1}),-2.93,1.7,L,.02,.78,.06,{s:!1}),S(j,M.box,I(9392685,{rough:1}),-2.93,1.95,L,.02,.06,.3,{s:!1}),S(j,M.box,I(9392685,{rough:1}),-2.93,1.45,L,.02,.06,.3,{s:!1})}S(j,M.box,I(15902648,{rough:1}),-2.9,1.72,-1.23,.06,1,.22,{s:!1}),S(j,M.box,I(15902648,{rough:1}),-2.9,1.72,-.37,.06,1,.22,{s:!1}),S(j,M.box,I(15239584,{rough:1}),-2.88,2.18,-.8,.08,.12,1.02,{s:!1}),S(j,M.box,I(9067062),-.8,1.85,-2.53,1.1,.8,.06,{s:!1}),S(j,M.box,I(12575656),-.8,1.85,-2.5,.92,.62,.04,{s:!1}),S(j,M.sph,I(16043866),-.95,1.97,-2.47,.12,.12,.03,{s:!1}),S(j,M.box,I(7250506),-.65,1.73,-2.47,.35,.22,.03,{s:!1}),S(j,M.box,I(8308978),-.8,1.85,-2.48,.86,.28,.02,{s:!1}),S(j,M.box,I(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),S(j,M.cyl,I(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),S(j,M.sph,I(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),S(j,M.sph,I(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const _t=new st(M.box,I(13204050,{rough:1}));_t.position.set(0,.06,2.2),_t.scale.set(1.2,.04,.7),_t.receiveShadow=!0,j.add(_t);const at=new Ze;at.position.set(0,0,2.56),j.add(at),S(at,M.box,I(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),S(at,M.box,I(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),S(at,M.box,I(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),S(at,M.box,I(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),S(at,M.box,I(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),S(at,M.box,I(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),S(at,M.box,I(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),S(at,M.sph,I(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const At=new a0(16769704,0,12);At.position.set(0,2.6,0),j.add(At),S(j,M.sph,I(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const Rt=new Ze;Rt.position.set(2.1,0,-1.8),j.add(Rt),S(Rt,M.box,I(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const g of[-1,1])for(const L of[-1,1])S(Rt,M.box,I(8015406,{rough:1}),g*.45,.22,L*.28,.1,.44,.1,{s:!1});S(Rt,M.box,I(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),S(Rt,M.cyl,I(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const an={},Yn={bed:()=>{const g=new Ze;return g.position.set(-1.9,0,-1.4),j.add(g),S(g,M.box,I(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),S(g,M.box,I(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),S(g,M.box,I(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),S(g,M.box,I(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),S(g,M.box,I(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),g},table:()=>{const g=new Ze;return g.position.set(.2,0,.1),j.add(g),S(g,M.cyl,I(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),S(g,M.cyl,I(10119743),0,.28,0,.1,.56,.1,{s:!1}),S(g,M.sph,I(16773580),0,.68,0,.18,.12,.18,{s:!1}),S(g,M.sph,I(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),S(g,M.sph,I(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),g},lamp:()=>{const g=new Ze;return g.position.set(2.5,0,.9),j.add(g),S(g,M.cyl,I(10119743),0,.55,0,.08,1.1,.08,{s:!1}),S(g,M.cyl,I(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),S(g,M.sph,I(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),g},rug:()=>{const g=new Ze;return g.position.set(-.2,0,.2),j.add(g),S(g,M.cyl,I(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),S(g,M.cyl,I(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),g},kitchen:()=>{const g=new Ze;return g.position.set(-2.2,0,1.3),j.add(g),S(g,M.box,I(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),S(g,M.box,I(14140068),0,.92,0,1.45,.08,.75,{s:!1}),S(g,M.box,I(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),S(g,M.cyl,I(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),S(g,M.box,I(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),g}},Si=()=>{for(const g of Object.keys(He)){const L=He[g],O=!!an[g];L&&!O&&(an[g]=Yn[g]()),!L&&O&&(an[g].removeFromParent(),delete an[g])}};Si();const ne=new Ze;ne.position.set(-11.2,0,-5.6),s.add(ne),S(ne,M.box,I(15918799,{rough:1}),0,1.1,0,3.6,2.2,3),S(ne,M.box,I(14139285,{rough:1}),0,.1,1.55,1.1,.08,.55,{s:!1}),S(ne,M.box,I(8015663,{rough:1}),0,1,1.52,1.05,1.85,.1,{s:!1}),S(ne,M.box,I(11102527,{rough:.95}),0,.95,1.56,.86,1.65,.08,{s:!1}),S(ne,M.sph,I(16765802,{rough:.4}),.3,.95,1.62,.045,.045,.045,{s:!1}),S(ne,M.box,I(8015663),-1.05,1.25,1.52,.1,.85,.1,{s:!1}),S(ne,M.box,I(8015663),1.05,1.25,1.52,.1,.85,.1,{s:!1}),S(ne,M.box,I(16774064,{emissive:16768901,ei:.9}),1.15,1.35,0,.06,.6,.6,{s:!1}),S(ne,M.box,I(8015663),1.15,1.35,0,.1,.68,.08,{s:!1}),S(ne,M.box,I(8015663),1.15,1.35,0,.1,.08,.68,{s:!1}),S(ne,M.box,I(16774064,{emissive:16768901,ei:.7}),-1.15,1.35,0,.06,.55,.55,{s:!1}),S(ne,M.box,I(8015663),-1.15,1.35,0,.1,.62,.08,{s:!1}),S(ne,M.box,I(8015663),-1.15,1.35,0,.1,.08,.62,{s:!1}),S(ne,M.box,I(5212794,{rough:1}),-.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,.42]}),S(ne,M.box,I(5212794,{rough:1}),.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,-.42]}),S(ne,M.box,I(8015663),0,2.98,0,.14,.14,3.7,{s:!1}),S(ne,M.cyl,I(9067062),1.9,.7,1.2,.06,1.4,.06,{s:!1}),S(ne,M.box,I(16181192),1.9,1.45,1.2,1.2,.7,.08,{s:!1}),S(ne,M.box,I(13208162),1.9,1.45,1.16,1.32,.82,.04,{s:!1}),S(ne,M.cyl,I(14603974),0,3.2,0,.03,.8,.03,{s:!1}),S(ne,M.box,I(16767050,{rough:.8}),.28,3.45,0,.55,.32,.04,{s:!1}),Ae.push({x1:-11.2-1.8,x2:-11.2+1.8,z1:-5.6-1.6,z2:-5.6+1.6}),S(s,M.cyl,I(16181192,{rough:1}),-9.4,.03,-3.8,.9,.06,.9,{s:!1}),S(s,M.cyl,I(5212794,{rough:1}),-9.4,.04,-3.8,.72,.06,.72,{s:!1}),S(s,M.cyl,I(9067062),-9.4,.9,-3.4,.06,1.8,.06,{s:!1}),S(s,M.box,I(16773320),-9.4,1.75,-3.4,1.1,.7,.08,{s:!1}),S(s,M.box,I(5212794),-9.4,1.75,-3.44,1.2,.8,.04,{s:!1});const Fe=()=>{const g=new Ze;s.add(g);const L=I(15909775),O=I(5214155),W=I(6968898),Q=I(15190378),ie=I(7029800),_e=I(2761504),Ie=[],se=[];for(const pt of[-1,1]){const lt=new Ze;lt.position.set(pt*.1,.45,0),g.add(lt),S(lt,M.box,W,0,-.16,0,.14,.34,.16),S(lt,M.box,ie,0,-.36,.03,.16,.12,.22,{s:!1}),Ie.push(lt)}const be=new Ze;g.add(be),S(be,M.box,O,0,.68,0,.4,.4,.28),S(be,M.box,W,0,.5,0,.42,.12,.3);for(const pt of[-1,1]){const lt=new Ze;lt.position.set(pt*.28,.8,0),be.add(lt),S(lt,M.box,O,0,-.11,0,.12,.24,.14),S(lt,M.sph,L,0,-.27,0,.07,.07,.07,{s:!1}),se.push(lt)}const Ve=new Ze;Ve.position.set(0,.95,0),be.add(Ve),S(Ve,M.sph,L,0,.1,0,.2,.2,.18),S(Ve,M.cyl,Q,0,.24,0,.34,.04,.34),S(Ve,M.cyl,Q,0,.34,0,.18,.16,.18);for(const pt of[-1,1])S(Ve,M.sph,_e,pt*.07,.13,.16,.025,.03,.02,{s:!1});return g.visible=!1,{group:g,legs:Ie,arms:se,head:Ve}},Je=()=>{for(;Bo.length<oi.length;)Bo.push(Fe());for(let g=0;g<Bo.length;g++)Bo[g].group.visible=g<oi.length},et=()=>{if(oi.length>=Cr){Qt.error(),gn("Ya tienes el m?ximo de empleados (2)",1.6);return}if(mn<Pr){Qt.error(),rr=.5,gn(`Te faltan ${Pr-mn} ?? para contratar`,1.6);return}Vi(-Pr);const g={x:-9.8+oi.length*.8,z:-3.6,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ft(.5,1.5),tx:-9.6,tz:-3,cd:0};oi.push(g),Je(),hn(new z(g.x,1.8,g.z),"?? ?Contratado!","#ffe36e",22),Hn(new z(g.x,1,g.z),[16767050,9425770,16777215],14,3),Ka(),Qt.goal(),ks()},ct=fe("??"),rt=[],dt=I(6963750,{rough:1}),Ht=I(16777215,{map:ae,rough:1}),fn=[dt,dt,Ht,dt,dt,dt],li=I(16773258,{emissive:16767050,ei:.9,rough:.6});for(let g=0;g<3;g++)for(let L=0;L<4;L++){const O=.6+(L-1.5)*1.85,W=1.15+(g-1)*1.85,Q=new Ze;Q.position.set(O,0,W),s.add(Q);const ie=new st(M.box,fn);ie.position.set(0,.08,0),ie.scale.set(1.35,.16,1.35),ie.receiveShadow=!0,Q.add(ie);const _e=I(11039812);S(Q,M.box,_e,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),S(Q,M.box,_e,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),S(Q,M.box,_e,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),S(Q,M.box,_e,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Ie=new bn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),se=new st(M.ring,Ie);se.rotation.x=-Math.PI/2,se.position.y=.19,se.visible=!1,Q.add(se);const be=new bn({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),Ve=new st(M.sph,be);Ve.scale.set(.1,.15,.1),Ve.position.set(0,.25,0),Ve&&(Ve.visible=!1),Q.add(Ve);const pt=new Ze;pt.visible=!1,Q.add(pt),S(pt,M.box,li,0,.2,.75,1.6,.05,.06,{s:!1}),S(pt,M.box,li,0,.2,-.75,1.6,.05,.06,{s:!1}),S(pt,M.box,li,.75,.2,0,.06,.05,1.44,{s:!1}),S(pt,M.box,li,-.75,.2,0,.06,.05,1.44,{s:!1}),rt.push({x:O,z:W,col:L,row:g,group:Q,state:"empty",watered:!1,crop:Ys[0],stage:0,t:0,pop:1,cropGroup:null,glow:se,glowMat:Ie,waterDrop:Ve,sparkleT:ft(.4,1.4),frame:pt})}const Er=new Map,Uo=(g,L)=>{const O=g+L,W=Er.get(O);if(W)return W.clone();const Q=new Ze;if(g==="wheat")for(let ie=0;ie<8;ie++){const _e=ie/8*Yi+ie%2*.3,Ie=ie===0?0:.34+ie%3*.07,se=Math.cos(_e)*Ie,be=Math.sin(_e)*Ie,Ve=L===0?.18:L===1?.42:.64;S(Q,M.cyl,I(L===2?14659131:L===0?9425770:6271050),se,Ve/2,be,.026,Ve,.026,{s:!1}),L>=1&&S(Q,M.cone,I(L===2?15581519:7322965),se+.07,Ve*.55,be,.04,.2,.04,{s:!1,r:[0,0,-.7]}),L===2&&S(Q,M.sph,I(15779407),se,Ve+.05,be,.06,.13,.06,{s:!1})}else if(g==="carrot"){const ie=L===0?3:L===1?5:7,_e=L===0?.15:L===1?.3:.44;for(let Ie=0;Ie<ie;Ie++){const se=Ie/ie*Yi+.4,be=Ie===0?0:.08;S(Q,M.cone,I(L===2?4168252:L===1?6008906:9425770),Math.cos(se)*be,_e/2,Math.sin(se)*be,.055,_e,.055,{s:!1,r:[Math.sin(se)*.5,0,-Math.cos(se)*.5]})}L===2&&S(Q,M.sph,I(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(g==="pumpkin")if(L===0)S(Q,M.sph,I(7317578),0,.08,0,.2,.08,.2,{s:!1}),S(Q,M.cone,I(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),S(Q,M.cone,I(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(L===1){S(Q,M.sph,I(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let ie=0;ie<5;ie++){const _e=ie/5*Math.PI*2;S(Q,M.sph,I(15374895),Math.cos(_e)*.1,.28,Math.sin(_e)*.1,.16,.16,.16,{s:!1})}S(Q,M.sph,I(15904069),0,.32,0,.16,.14,.16,{s:!1}),S(Q,M.cyl,I(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let ie=0;ie<8;ie++){const _e=ie/8*Math.PI*2,Ie=ie%2===0?15763997:15105302;S(Q,M.sph,I(Ie),Math.cos(_e)*.16,.33,Math.sin(_e)*.16,.2,.28,.2,{s:!1})}S(Q,M.sph,I(16095786),0,.36,0,.2,.24,.2,{s:!1}),S(Q,M.sph,I(14249746),0,.18,0,.28,.1,.28,{s:!1}),S(Q,M.cyl,I(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),S(Q,M.cyl,I(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),S(Q,M.sph,I(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),S(Q,M.sph,I(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),S(Q,M.cyl,I(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(g==="melon")if(L===0)S(Q,M.sph,I(7317578),0,.08,0,.2,.08,.2,{s:!1}),S(Q,M.cone,I(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),S(Q,M.cone,I(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(L===1){S(Q,M.sph,I(7250506),0,.14,0,.38,.16,.38,{s:!1}),S(Q,M.sph,I(8832095),0,.3,0,.24,.2,.3,{s:!1}),S(Q,M.sph,I(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let ie=0;ie<3;ie++){const _e=ie/3*Math.PI*2;S(Q,M.box,I(5214008),Math.cos(_e)*.1,.31,Math.sin(_e)*.12,.03,.28,.18,{s:!1,r:[0,-_e,0]})}}else{S(Q,M.sph,I(6267462),0,.3,0,.46,.3,.56,{s:!1}),S(Q,M.sph,I(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),S(Q,M.sph,I(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let ie=0;ie<6;ie++){const _e=ie/6*Math.PI*2;S(Q,M.box,I(3108650),Math.cos(_e)*.2,.3,Math.sin(_e)*.26,.05,.46,.36,{s:!1,r:[0,-_e,0]})}S(Q,M.sph,I(14543016),0,.12,.34,.16,.08,.12,{s:!1}),S(Q,M.cyl,I(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),S(Q,M.sph,I(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),S(Q,M.sph,I(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const ie=L===1?.19:.24;if(L===0)for(let _e=0;_e<3;_e++){const Ie=_e*2.1;S(Q,M.sph,I(9425770),Math.cos(Ie)*.09,.07,Math.sin(Ie)*.09,.07,.06,.07,{s:!1})}else{for(let _e=0;_e<4;_e++){const Ie=_e*1.57+.5;S(Q,M.puff,I(4165436),Math.cos(Ie)*.2,.13,Math.sin(Ie)*.2,ie,ie*.72,ie,{s:!1})}S(Q,M.puff,I(5087302),0,.17,0,ie,ie*.7,ie,{s:!1});for(let _e=0;_e<3;_e++){const Ie=_e*2.1+1;S(Q,M.sph,I(16777215),Math.cos(Ie)*.3,.3,Math.sin(Ie)*.3,.045,.04,.045,{s:!1})}if(L===2)for(let _e=0;_e<6;_e++){const Ie=_e*1.05;S(Q,M.sph,I(14826299),Math.cos(Ie)*.27,.17,Math.sin(Ie)*.27,.08,.085,.08,{s:!1})}}}return Er.set(O,Q),Q.clone()},Ds=(g,L)=>{g.cropGroup&&g.cropGroup.removeFromParent();const O=Uo(g.crop.id,L);O.position.set(0,.16,0),O.scale.setScalar(.01),g.group.add(O),g.cropGroup=O,g.pop=0},Fn=new Ze;Fn.position.set(4.85,0,-1.35),s.add(Fn),S(Fn,M.cyl,I(10119743),0,.95,0,.07,1.9,.07),S(Fn,M.box,I(10119743),0,1.35,0,1.25,.08,.08),S(Fn,M.box,I(14046783),0,1.18,.02,.62,.5,.26),S(Fn,M.box,I(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),S(Fn,M.sph,I(14858359),0,1.64,0,.22,.23,.22),S(Fn,M.cyl,I(15780186),0,1.84,0,.38,.04,.38),S(Fn,M.cone,I(15780186),0,1.98,0,.22,.28,.22);for(const g of[-1,1])S(Fn,M.cone,I(15780186),g*.66,1.3,0,.08,.24,.08,{r:[0,0,g*Math.PI/2],s:!1}),S(Fn,M.sph,I(2761504),g*.07,1.67,.2,.026,.03,.02,{s:!1});he.push({x:4.85,z:-1.35,r:.3});const Fo=I(11565637),rl=I(13209430),Ns=(g,L,O,W)=>{const Q=Math.hypot(O-g,W-L),ie=Math.max(1,Math.round(Q/1.15));for(let be=0;be<=ie;be++){const Ve=be/ie;S(s,M.box,Fo,g+(O-g)*Ve,.5,L+(W-L)*Ve,.17,1,.17)}const _e=(g+O)/2,Ie=(L+W)/2,se=Math.atan2(O-g,W-L);for(const be of[.38,.74])S(s,M.box,rl,_e,be,Ie,.09,.12,Q,{r:[0,se,0]})};Ns(6.4,-3.3,12.6,-3.3),Ns(12.6,-3.3,12.6,4),Ns(6.4,-3.3,6.4,4),Ns(6.4,4,8.6,4),Ns(10.6,4,12.6,4);for(const g of[8.6,10.6])S(s,M.box,I(10119224),g,.72,4,.24,1.44,.24),S(s,M.sph,Fo,g,1.52,4,.17,.13,.17,{s:!1});Ae.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const es=new Ze;es.position.set(7.7,0,-2.15),s.add(es),S(es,M.box,I(13587264),0,.62,0,1.9,1.24,1.55),S(es,M.box,I(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),S(es,M.box,I(7028516),0,.4,.79,.5,.62,.06,{s:!1}),S(es,M.box,I(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),S(es,M.box,I(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),S(es,M.box,I(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const Us=I(15253850,{rough:1});S(s,M.cyl,Us,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),S(s,M.cyl,Us,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const Ei=new Ze;Ei.position.set(7.75,0,2.65),s.add(Ei);const Lt=I(10119743);for(const g of[-.6,.6])S(Ei,M.box,I(9067060),g,.18,0,.12,.36,.5);S(Ei,M.box,Lt,0,.36,0,1.55,.14,.62),S(Ei,M.box,Lt,0,.52,.28,1.55,.3,.07),S(Ei,M.box,Lt,0,.52,-.28,1.55,.3,.07),S(Ei,M.box,Lt,.76,.52,0,.07,.3,.56),S(Ei,M.box,Lt,-.76,.52,0,.07,.3,.56),S(Ei,M.box,I(7030054),0,.43,0,1.42,.06,.5,{s:!1});const ri=new Ze;ri.position.set(0,.48,0),Ei.add(ri),S(ri,M.sph,Us,-.35,.04,0,.32,.18,.24,{s:!1}),S(ri,M.sph,Us,.12,.06,.04,.36,.2,.26,{s:!1}),S(ri,M.sph,I(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const ui="./art/",ka={farmer:ui+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:ui+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:ui+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:ui+"chicken/3d_1782483095223.glb",dog:ui+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:ui+"pig/3d_1781346002611.glb"},Oo={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},w0=new p0,jf=new Map,ol=g=>{let L=jf.get(g);return L||(L=w0.loadAsync(ka[g]).then(O=>O.scene).catch(O=>(console.warn("[farm] no se pudo cargar",g,O),null)),jf.set(g,L)),L},al=(g,L)=>{if(g.traverse(Ie=>{Ie.isMesh&&(Ie.castShadow=!0,Ie.receiveShadow=!0)}),L.trimY!==void 0){const Ie=L.trimY;g.traverse(se=>{const be=se;if(!be.isMesh)return;const Ve=be.geometry.getAttribute("position"),pt=be.geometry.getIndex();if(!Ve||!pt)return;const lt=[];for(let ut=0;ut<pt.count;ut+=3){const wt=pt.getX(ut),Nt=pt.getX(ut+1),yt=pt.getX(ut+2);Ve.getY(wt)<Ie&&Ve.getY(Nt)<Ie&&Ve.getY(yt)<Ie||lt.push(wt,Nt,yt)}be.geometry.setIndex(lt),be.geometry.computeBoundingBox(),be.geometry.computeBoundingSphere()})}const O=new Ze;O.add(g),g.rotation.set(L.rotX??0,L.yaw??0,0),O.updateMatrixWorld(!0);let W=new An().setFromObject(O);const Q=W.getSize(new z),ie=L.h?L.h/Q.y:L.len?L.len/Q.z:L.w?L.w/Q.x:1;g.scale.setScalar(ie),O.updateMatrixWorld(!0),W=new An().setFromObject(O);const _e=W.getCenter(new z);return g.position.x-=_e.x,g.position.z-=_e.z,g.position.y-=W.min.y,O},cl=(g,L)=>al(g.clone(!0),L),Kf=(g,L)=>{const O=new Jt;for(const W of Object.keys(g.attributes))O.setAttribute(W,g.getAttribute(W));return O.setIndex(L),O.computeBoundingBox(),O.computeBoundingSphere(),O},S0=g=>{const L=Yt=>{if(Yt.isMesh)return Yt;for(const $n of Yt.children){const en=L($n);if(en)return en}return null},O=L(g);if(!O)return null;const W=O.geometry,Q=W.getAttribute("position"),ie=W.getIndex();if(!Q||!ie)return null;const _e=[[],[],[],[],[],[]];for(let Yt=0;Yt<ie.count;Yt+=3){const $n=ie.getX(Yt),en=ie.getX(Yt+1),V=ie.getX(Yt+2),ke=(Q.getX($n)+Q.getX(en)+Q.getX(V))/3,Mt=(Q.getY($n)+Q.getY(en)+Q.getY(V))/3;let qt=0;Mt>.335?qt=1:Math.abs(ke)>.29&&Mt>-.2&&Mt<.35?qt=ke>0?2:3:Mt<-.44&&(qt=ke>=0?4:5),_e[qt].push($n,en,V)}const Ie=O.material,se=new Ze,be=new Ze;be.position.set(0,-.44,0),se.add(be);const Ve=new st(Kf(W,_e[0]),Ie);Ve.position.set(0,.44,0),be.add(Ve);const pt=(Yt,$n,en,V)=>{const ke=new Ze;ke.position.set($n,en+.44,V);const Mt=new st(Kf(W,Yt),Ie);return Mt.position.set(-$n,-(en+.44),-V),ke.add(Mt),be.add(ke),ke},lt=pt(_e[1],0,.335,0),ut=pt(_e[2],.29,.115,0),wt=pt(_e[3],-.29,.115,0),Nt=pt(_e[4],.115,-.44,0),yt=pt(_e[5],-.115,-.44,0);return ut.rotation.z=-1.2,wt.rotation.z=1.2,{root:se,rig:{hips:be,head:lt,armL:ut,armR:wt,legL:Nt,legR:yt}}},E0=g=>{const L=lt=>{if(lt.isMesh)return lt;for(const ut of lt.children){const wt=L(ut);if(wt)return wt}return null},O=L(g);if(!O)return null;const W=O.geometry,Q=W.getAttribute("position"),ie=W.getIndex();if(!Q||!ie)return null;const _e=[[],[],[],[],[]];for(let lt=0;lt<ie.count;lt+=3){const ut=ie.getX(lt),wt=ie.getX(lt+1),Nt=ie.getX(lt+2),yt=Q.getY(ut),Yt=Q.getY(wt),$n=Q.getY(Nt);if(yt<-.38&&Yt<-.38&&$n<-.38)continue;const en=(Q.getX(ut)+Q.getX(wt)+Q.getX(Nt))/3,V=(yt+Yt+$n)/3,ke=(Q.getZ(ut)+Q.getZ(wt)+Q.getZ(Nt))/3;let Mt=0;V<-.17&&ke>.055&&ke<.34?Mt=en<0?1:2:V<-.2&&ke<-.235&&ke>-.46&&(Mt=en<0?3:4),_e[Mt].push(ut,wt,Nt)}const Ie=lt=>{const ut=new Jt;for(const wt of Object.keys(W.attributes))ut.setAttribute(wt,W.getAttribute(wt));return ut.setIndex(lt),ut.computeBoundingBox(),ut.computeBoundingSphere(),ut},se=O.material,be=new Ze;be.add(new st(Ie(_e[0]),se));const Ve=[],pt=new z;for(let lt=1;lt<=4;lt++){const ut=new An;for(const Yt of _e[lt])ut.expandByPoint(pt.fromBufferAttribute(Q,Yt));const wt=ut.getCenter(new z),Nt=new Ze;Nt.position.set(wt.x,-.11,wt.z);const yt=new st(Ie(_e[lt]),se);yt.position.set(-Nt.position.x,-Nt.position.y,-Nt.position.z),Nt.add(yt),be.add(Nt),Ve.push(Nt)}return{root:be,legs:Ve}},za=g=>{ol(g.kind).then(L=>{if(!L||qo)return;let O=null;if(g.kind==="cow"){const W=E0(L);W&&(O=al(W.root,{len:Oo.cow.len}),g.legs=W.legs)}O||(O=cl(L,Oo[g.kind]));for(const W of g.group.children)W.visible=!1;g.group.add(O),g.glb=O})},On=[],ll=(g,L,O,W)=>{const Q=new Ze,ie=I(16775920),_e=I(15787216),Ie=I(14698554),se=I(15899182),be=I(2761504);S(Q,M.sph,ie,0,.3,0,.2,.2,.26);for(const lt of[-1,1])S(Q,M.sph,_e,lt*.17,.31,-.02,.07,.11,.14,{s:!1});for(let lt=0;lt<3;lt++)S(Q,M.cone,lt===1?_e:ie,(lt-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+lt*.1,0,(lt-1)*.35]});const Ve=new Ze;Ve.position.set(0,.46,.15),Q.add(Ve),S(Ve,M.sph,ie,0,.06,.04,.13,.13,.13),S(Ve,M.sph,Ie,0,.19,.02,.055,.07,.09,{s:!1}),S(Ve,M.sph,Ie,0,-.04,.1,.035,.055,.035,{s:!1}),S(Ve,M.cone,se,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const lt of[-1,1])S(Ve,M.sph,be,lt*.085,.09,.085,.024,.024,.024,{s:!1});for(const lt of[-1,1])S(Q,M.cyl,se,lt*.07,.08,.02,.018,.16,.018,{s:!1});Q.position.set(g,0,L),s.add(Q);const pt={kind:"chicken",group:Q,glb:null,legs:null,gait:0,head:Ve,tail:null,fluff:null,x:g,z:L,yaw:ft(0,Yi),tx:g,tz:L,hasTarget:!1,wait:ft(.4,1.8),phase:ft(0,5),speed:1.15,timer:O,slot:W,eat:0,bubble:null};On.push(pt),za(pt)},$f=(g,L,O,W)=>{const Q=new Ze,ie=I(16249315,{rough:1,flat:!0}),_e=I(4207919),Ie=I(15781311,{rough:1}),se=I(1906452);S(Q,M.sph,Ie,0,.5,0,.24,.2,.3,{s:!1});const be=new Ze;Q.add(be),S(be,M.puff,ie,0,.55,0,.34,.3,.42),S(be,M.puff,ie,.2,.58,.1,.2,.2,.24,{s:!1}),S(be,M.puff,ie,-.2,.58,.08,.2,.2,.24,{s:!1}),S(be,M.puff,ie,.16,.6,-.2,.2,.2,.22,{s:!1}),S(be,M.puff,ie,-.16,.62,-.2,.2,.2,.22,{s:!1}),S(be,M.puff,ie,0,.78,-.02,.22,.18,.26,{s:!1});const Ve=new Ze;Ve.position.set(0,.64,.38),Q.add(Ve),S(Ve,M.sph,_e,0,0,.05,.15,.16,.17),S(Ve,M.puff,ie,0,.14,0,.11,.09,.11,{s:!1});for(const lt of[-1,1])S(Ve,M.sph,_e,lt*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,lt*.5]}),S(Ve,M.sph,I(16777215),lt*.07,.04,.2,.028,.032,.02,{s:!1}),S(Ve,M.sph,se,lt*.07,.04,.215,.016,.02,.012,{s:!1});for(const lt of[-1,1])for(const ut of[-1,1])S(Q,M.cyl,_e,lt*.15,.15,ut*.2,.055,.3,.055,{s:!1});Q.position.set(g,0,L),s.add(Q);const pt={kind:"sheep",group:Q,glb:null,legs:null,gait:0,head:Ve,tail:null,fluff:be,x:g,z:L,yaw:ft(0,Yi),tx:g,tz:L,hasTarget:!1,wait:ft(.6,2),phase:ft(0,5),speed:.85,timer:O,slot:W,eat:0,bubble:fe("🧶")};On.push(pt),za(pt)},T0=(g,L,O,W)=>{const Q=new Ze,ie=I(16775150),_e=I(3814192),Ie=I(15972022),se=I(15918018),be=I(2301210);S(Q,M.sph,ie,0,.84,0,.42,.36,.62),S(Q,M.sph,_e,.34,.98,.12,.1,.2,.26,{s:!1}),S(Q,M.sph,_e,-.36,.78,-.18,.08,.2,.24,{s:!1}),S(Q,M.sph,_e,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const ut of[-1,1])for(const wt of[-1,1])S(Q,M.cyl,ie,ut*.24,.26,wt*.4,.09,.52,.09),S(Q,M.cyl,_e,ut*.24,.055,wt*.4,.095,.11,.095,{s:!1});const Ve=new Ze;Ve.position.set(0,1.02,.56),Q.add(Ve),S(Ve,M.box,ie,0,.12,.14,.32,.3,.34),S(Ve,M.box,Ie,0,0,.36,.3,.19,.18);for(const ut of[-1,1])S(Ve,M.sph,be,ut*.068,.03,.455,.024,.03,.02,{s:!1}),S(Ve,M.sph,be,ut*.13,.18,.31,.03,.035,.03,{s:!1}),S(Ve,M.sph,ie,ut*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,ut*.35]}),S(Ve,M.cone,se,ut*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-ut*.35]});const pt=new Ze;pt.position.set(0,.9,-.58),Q.add(pt),S(pt,M.cyl,ie,0,-.22,0,.03,.46,.03,{s:!1}),S(pt,M.sph,_e,0,-.46,0,.06,.09,.06,{s:!1}),Q.position.set(g,0,L),s.add(Q);const lt={kind:"cow",group:Q,glb:null,legs:null,gait:0,head:Ve,tail:pt,fluff:null,x:g,z:L,yaw:ft(0,Yi),tx:g,tz:L,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.85,timer:O,slot:W,eat:0,bubble:fe("🥛")};On.push(lt),za(lt)},A0=(g,L,O,W)=>{const Q=new Ze,ie=I(16033720),_e=I(14713755),Ie=I(2761504);S(Q,M.sph,ie,0,.42,0,.3,.28,.44);for(const Ve of[-1,1])for(const pt of[-1,1])S(Q,M.cyl,_e,Ve*.16,.12,pt*.26,.07,.24,.07,{s:!1});const se=new Ze;se.position.set(0,.5,.34),Q.add(se),S(se,M.sph,ie,0,0,.05,.2,.19,.2),S(se,M.cyl,_e,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const Ve of[-1,1])S(se,M.cone,ie,Ve*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,Ve*-.35]}),S(se,M.sph,Ie,Ve*.085,.07,.16,.024,.028,.02,{s:!1});Q.position.set(g,0,L),s.add(Q);const be={kind:"pig",group:Q,glb:null,legs:null,gait:0,head:se,tail:null,fluff:null,x:g,z:L,yaw:ft(0,Yi),tx:g,tz:L,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.62,timer:O,slot:W,eat:0,bubble:fe("🍄")};On.push(be),za(be)};ll(8.45,1.55,3,0),ll(10.2,2.05,6.5,1),ll(11.8,-.85,10,2),$f(9.1,.55,5,3),$f(11.35,1,13,4),T0(10.55,-.55,6,5),A0(9.4,2.35,8,6);const R0=(g,L)=>!(g<7.1||g>11.9||L<-2.6||L>3.3||g<9.05&&L<-1.05||g>10.65&&L<-1.75||g<8.8&&L>2),Zf=(g,L,O,W,Q)=>{const ie=L-g.x,_e=O-g.z,Ie=Math.hypot(ie,_e);if(Ie<=.06)return!1;const se=Math.min(Ie,W*Q);return g.x+=ie/Ie*se,g.z+=_e/Ie*se,g.yaw=to(g.yaw,Math.atan2(ie,_e),1-Math.exp(-7*Q)),g.phase+=Q*W*4.4,!0},gs=new Ze;s.add(gs);const Jf=I(15909775),Qf=I(14240573),ul=I(4156853),eh=I(16042847),C0=I(7029800),fl=I(2366488),Ba=[],ko=[];for(const g of[-1,1]){const L=new Ze;L.position.set(g*.115,.52,0),gs.add(L),S(L,M.box,ul,0,-.2,0,.17,.4,.19),S(L,M.box,C0,0,-.44,.035,.19,.15,.27,{s:!1}),Ba.push(L)}const ts=new Ze;gs.add(ts),S(ts,M.box,ul,0,.76,0,.5,.46,.34),S(ts,M.box,Qf,0,.98,0,.54,.2,.36),S(ts,M.box,ul,0,.92,.18,.28,.24,.03,{s:!1});for(const g of[-1,1])S(ts,M.sph,I(16767050,{rough:.5}),g*.09,.97,.2,.03,.03,.02,{s:!1});for(const g of[-1,1]){const L=new Ze;L.position.set(g*.34,.97,0),ts.add(L),S(L,M.box,Qf,0,-.13,0,.15,.3,.17),S(L,M.sph,Jf,0,-.34,0,.085,.085,.085,{s:!1}),ko.push(L)}const ns=new Ze;ns.position.set(0,1.13,0),ts.add(ns),S(ns,M.sph,Jf,0,.12,0,.23,.23,.22);for(const g of[-1,1])S(ns,M.sph,fl,g*.082,.15,.195,.03,.036,.02,{s:!1}),S(ns,M.sph,I(16095898),g*.14,.08,.172,.048,.036,.03,{s:!1});S(ns,M.sph,I(15774084),0,.09,.225,.038,.034,.03,{s:!1}),S(ns,M.cyl,eh,0,.28,0,.43,.045,.43),S(ns,M.cyl,eh,0,.4,0,.21,.21,.21),S(ns,M.cyl,I(14240573),0,.325,0,.222,.06,.222,{s:!1}),gs.position.set(-3.25,0,3.85),gs.rotation.y=.85;let Fs=null,hl=null;ol("farmer").then(g=>{if(!g||qo)return;const L=S0(g),O=L?al(L.root,Oo.farmer):cl(g,Oo.farmer);for(const W of Ba)W.visible=!1;ts.visible=!1,gs.add(O),Fs=O,L&&(hl=L.rig)});const Bi=new Ze;s.add(Bi);const Ha=I(13208139),th=I(15982528),P0=I(4863011);S(Bi,M.sph,Ha,0,.38,0,.2,.19,.32),S(Bi,M.sph,th,0,.36,.2,.15,.15,.16,{s:!1});for(const g of[-1,1])for(const L of[-1,1])S(Bi,M.box,Ha,g*.11,.1,L*.2,.075,.2,.075,{s:!1});const Os=new Ze;Os.position.set(0,.56,.26),Bi.add(Os),S(Os,M.sph,Ha,0,0,0,.16,.15,.15),S(Os,M.sph,th,0,-.035,.14,.085,.07,.11,{s:!1}),S(Os,M.sph,fl,0,-.02,.24,.035,.03,.03,{s:!1});for(const g of[-1,1])S(Os,M.box,P0,g*.13,.09,-.03,.07,.17,.06,{r:[0,0,g*.3],s:!1}),S(Os,M.sph,fl,g*.07,.05,.13,.024,.028,.02,{s:!1});const Va=new Ze;Va.position.set(0,.45,-.3),Bi.add(Va),S(Va,M.box,Ha,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const Et={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};Bi.position.set(Et.x,0,Et.z);let Ga=null;ol("dog").then(g=>{if(!g||qo)return;const L=cl(g,Oo.dog);for(const O of Bi.children)O.visible=!1;Bi.add(L),Ga=L});const nh=[],ih=[16767050,16777215,16224179,9425919,16757611];for(let g=0;g<5;g++){const L=new Ze,O=I(ih[g],{rough:.6,emissive:ih[g],ei:.2}),W=S(L,M.quad,O,-.1,0,0,.22,1,.16,{s:!1}),Q=S(L,M.quad,O,.1,0,0,.22,1,.16,{s:!1});s.add(L),nh.push({g:L,w1:W,w2:Q,cx:ft(-1.5,4),cz:ft(0,5.2),r:ft(1.2,3),sp:ft(.4,.8),ph:ft(0,6)})}const dl=520,sh=15,is=new Float32Array(dl*6);{const g=oa(99);for(let L=0;L<dl;L++){const O=g()*34-15,W=g()*27-12,Q=g()*sh;is[L*6]=O,is[L*6+1]=Q,is[L*6+2]=W,is[L*6+3]=O+.06,is[L*6+4]=Q-.45,is[L*6+5]=W}}const rh=new Jt,pl=new cn(is,3);pl.setUsage(km),rh.setAttribute("position",pl);const oh=new Qc({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),Tr=new Lf(rh,oh);Tr.frustumCulled=!1,Tr.visible=!1,s.add(Tr);let mn=30,xs=0,vs=!1,zo=!0,Ar=0,ss=!0,fi=0,Rr=0,ah=!1,ch=!1;const oi=[],Bo=[],Cr=2,Pr=60;let Ho=0,Wa=0,Lr=0,lh=-1;const Ti={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0},Ot={state:"idle",t:0,x:-9.6,z:5.9};let rn=1,Vo=1,Xa=0,rr=0,Ai=0,qa=0,_s=0,Go=0,kt=0,Wo="",Ya=null;const jn={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0},Le={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},Hi=[],Ir=[],ja=[],ml=26,L0=22,I0=18,uh=26;let hi=null,Xo=null;const D0=g=>{if(!Xo)try{const L=g.createBuffer(1,Math.floor(g.sampleRate*2),g.sampleRate),O=L.getChannelData(0);for(let Ie=0;Ie<O.length;Ie++)O[Ie]=Math.random()*2-1;const W=g.createBufferSource();W.buffer=L,W.loop=!0;const Q=g.createBiquadFilter();Q.type="highpass",Q.frequency.value=380;const ie=g.createBiquadFilter();ie.type="lowpass",ie.frequency.value=1900;const _e=g.createGain();_e.gain.value=0,W.connect(Q).connect(ie).connect(_e).connect(g.destination),W.start(),Xo={src:W,gain:_e}}catch{Xo=null}},Dr=()=>{if(!hi)try{const g=window.AudioContext??window.webkitAudioContext;g&&(hi=new g)}catch{hi=null}return hi&&hi.state==="suspended"&&hi.resume().catch(()=>{}),hi&&D0(hi),hi},$t=(g,L=.12,O="sine",W=.07,Q=0,ie=0)=>{const _e=hi;if(!_e)return;const Ie=_e.currentTime+ie,se=_e.createOscillator(),be=_e.createGain();se.type=O,se.frequency.setValueAtTime(g,Ie),Q&&se.frequency.exponentialRampToValueAtTime(Math.max(30,g+Q),Ie+L),be.gain.setValueAtTime(1e-4,Ie),be.gain.exponentialRampToValueAtTime(W,Ie+.012),be.gain.exponentialRampToValueAtTime(1e-4,Ie+L),se.connect(be).connect(_e.destination),se.start(Ie),se.stop(Ie+L+.03)},rs=(g=.12,L=.05,O=0)=>{const W=hi;if(!W)return;const Q=W.currentTime+O,ie=Math.max(1,Math.floor(W.sampleRate*g)),_e=W.createBuffer(1,ie,W.sampleRate),Ie=_e.getChannelData(0);for(let Ve=0;Ve<ie;Ve++)Ie[Ve]=(Math.random()*2-1)*(1-Ve/ie);const se=W.createBufferSource();se.buffer=_e;const be=W.createGain();be.gain.value=L,se.connect(be).connect(W.destination),se.start(Q)},Qt={plant:()=>{rs(.08,.05),$t(300,.1,"triangle",.08,160)},harvest:(g=!1)=>{$t(660,.09,"triangle",.07),$t(880,.09,"triangle",.07,0,.07),$t(g?1320:1100,.16,"triangle",.075,0,.14),g&&$t(1760,.22,"sine",.06,0,.24)},egg:()=>{$t(520,.08,"sine",.07,220)},milk:()=>{$t(300,.12,"triangle",.08,180),$t(520,.1,"triangle",.06,0,.09)},shear:()=>{rs(.14,.06),rs(.09,.045,.1),$t(620,.1,"triangle",.06,120,.16)},feed:()=>{rs(.07,.06),rs(.07,.05,.1),rs(.07,.055,.2),$t(700,.12,"sine",.05,0,.26)},water:()=>{rs(.16,.05),$t(620,.1,"sine",.05,260,.03),$t(880,.14,"sine",.04,320,.11)},cast:()=>{rs(.09,.04),$t(420,.12,"sine",.05,240)},bite:()=>{$t(880,.08,"triangle",.07),$t(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((g,L)=>$t(g,.14,"triangle",.07,0,L*.08))},pet:()=>{$t(720,.09,"sine",.05,180),$t(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((g,L)=>{$t(g,.22,"triangle",.08,0,L*.09),$t(g*2,.18,"sine",.03,0,L*.09)})},goal:()=>{[784,988,1175].forEach((g,L)=>$t(g,.16,"sine",.06,0,L*.07))},error:()=>{$t(180,.1,"square",.035,-40)},ready:()=>{$t(880,.08,"sine",.035)}},Kn={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},N0=(g,L)=>{const O=hi;if(!O||!Xo)return;const W=ss&&O.state==="running"&&!document.hidden;if(Xo.gain.gain.setTargetAtTime(W&&h?.075:0,O.currentTime,.45),!W||vs)return;const Q=L>.38,ie=L<.22;if(Kn.bird-=g,Kn.bird<=0&&(Kn.bird=ft(2.4,6.8),Q&&!h)){const _e=ft(2200,3300),Ie=2+Math.floor(Math.random()*3);for(let se=0;se<Ie;se++)$t(_e+ft(-180,260),ft(.05,.09),"sine",ft(.009,.018),ft(420,950),se*ft(.09,.15))}if(Kn.cricket-=g,Kn.cricket<=0&&(Kn.cricket=ft(1.1,3),ie&&!h)){const _e=ft(3900,4500),Ie=3+Math.floor(Math.random()*3);for(let se=0;se<Ie;se++)$t(_e,.032,"sine",.007,0,se*.075)}if(Kn.moo-=g,Kn.moo<=0&&(Kn.moo=ft(10,22),!h)){const _e=On.find(Ie=>Ie.kind==="cow"&&Math.hypot(Ie.x-Le.x,Ie.z-Le.z)<12);if(_e){const Ie=yn(1-Math.hypot(_e.x-Le.x,_e.z-Le.z)/14,.2,1)*.03;$t(150,.17,"triangle",Ie,26),$t(134,.62,"triangle",Ie*1.15,-50,.14)}}if(Kn.cluck-=g,Kn.cluck<=0&&(Kn.cluck=ft(4,9),!h)){const _e=On.find(Ie=>Ie.kind==="chicken"&&Math.hypot(Ie.x-Le.x,Ie.z-Le.z)<8);if(_e){const Ie=yn(1-Math.hypot(_e.x-Le.x,_e.z-Le.z)/10,.25,1)*.022;$t(780,.055,"triangle",Ie,150),$t(650,.07,"triangle",Ie,-50,.1),Math.random()<.6&&$t(730,.055,"triangle",Ie,140,.24)}}if(Kn.wave-=g,Kn.wave<=0){Kn.wave=ft(2.6,5.4);const _e=Math.hypot(Le.x+10.3,Le.z-6.3);if(_e<10.5&&!h){const Ie=yn(1-_e/11.5,.2,1)*.03;rs(.9,Ie),rs(.65,Ie*.55,.32)}}};o("keydown",()=>{Dr()}),o("pointerdown",()=>{Dr()}),o("pointerdown",()=>{ze&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",g=>{ze&&document.pointerLockElement===t&&(Le.yaw-=g.movementX*.0032,Le.pitch=yn(Le.pitch-g.movementY*.0026,-1.2,1.2))});const gl=()=>{zo&&(zo=!1,B.classList.add("hide"),Dr(),window.setTimeout(()=>{B.isConnected&&(B.style.display="none")},480))};q.addEventListener("click",g=>{g.preventDefault(),g.stopPropagation(),gl()}),B.addEventListener("pointerdown",g=>{q.contains(g.target)||gl()}),o("keydown",g=>{zo&&(g.code==="Enter"||g.code==="Space"||g.code==="KeyE")&&(g.preventDefault(),gl())});let qo=!1;a.addEventListener("abort",()=>{qo=!0;try{hi?.close()}catch{}});const gn=(g,L=1.9)=>{D.textContent=g,qa=L,D.style.opacity="1"},hn=(g,L,O="#ffffff",W=20,Q=1.1)=>{Ir.length>34&&Ir.shift().el.remove();const ie=document.createElement("div");ie.className="farm-float",ie.textContent=L,ie.style.color=O,ie.style.fontSize=W+"px",n.appendChild(ie),Ir.push({el:ie,pos:g.clone(),life:Q,max:Q,vel:1.15})},Hn=(g,L,O=8,W=3)=>{for(let Q=0;Q<O;Q++){let ie=ja.find(se=>se.life<=0);if(!ie){if(ja.length>=96)break;const se=new st(M.box,Ge(L[0]));se.castShadow=!1,s.add(se),ie={mesh:se,v:new z,spin:new z,life:0,max:1},ja.push(ie)}ie.mesh.visible=!0,ie.mesh.material=Ge(L[Q%L.length]),ie.mesh.position.set(g.x+ft(-.15,.15),g.y+ft(-.1,.15),g.z+ft(-.15,.15));const _e=ft(0,Yi),Ie=ft(.4,1)*W;ie.v.set(Math.cos(_e)*Ie*.7,ft(.6,1.3)*W,Math.sin(_e)*Ie*.7),ie.spin.set(ft(-8,8),ft(-8,8),ft(-8,8)),ie.max=ie.life=ft(.55,.95),ie.mesh.scale.setScalar(ft(.06,.11))}},xl=()=>rn===1?150:rn===2?320:0,Nr=[{text:"Planta tu primer cultivo",done:()=>jn.planted>=1},{text:"Cosecha 3 cultivos",done:()=>jn.harvests>=3},{text:"Recoge 3 productos de tus animales",done:()=>jn.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>rn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>rn>=3}],fh=()=>{Go=1,F.innerHTML=_s<Nr.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${Nr[_s].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},hh=()=>{const g=Math.floor(f/1440)+1,L=Math.floor(f%1440),O=String(Math.floor(L/60)).padStart(2,"0"),W=String(L%60).padStart(2,"0"),Q=h?"🌧️":L>=360&&L<1140?"🌤️":"🌙";v.textContent=`${Q} Día ${g} · ${O}:${W}`},Ka=()=>{R.innerHTML=`<span>🌾<b>${Ti.wheat}</b></span><span>🥕<b>${Ti.carrot}</b></span><span>🍓<b>${Ti.berry}</b></span><span>🎃<b>${Ti.pumpkin}</b></span><span>🍈<b>${Ti.melon}</b></span><span>🐟<b>${Ti.fish}</b></span>`},$a=()=>{oe.forEach((g,L)=>{g.classList.toggle("sel",L===xs),g.classList.toggle("off",mn<Ys[L].cost)})},Za=()=>{C.textContent=vs?"▶️":"⏸️",C.title=vs?"Reanudar (P)":"Pausar (P)",A.textContent=`⏩ ${aa[Ar]}x`,A.classList.toggle("off",aa[Ar]===1),T.textContent=ss?"🎵":"🔇",T.classList.toggle("off",!ss),T.title=ss?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",U.style.display=vs?"block":"none"},dh=g=>{vs!==g&&(vs=g,Za())},ph=()=>{Ar=(Ar+1)%aa.length,Za(),gn(`Velocidad del tiempo: ${aa[Ar]}x ⏩`,1.2),Qt.ready()},mh=()=>{ss=!ss,Za(),gn(ss?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),ss&&Dr()},ks=()=>{(Rr>2||Rr<=0)&&(Rr=2)},Vi=g=>{mn+=g,Xa=1,g<0&&(rr=.35),y.textContent=String(mn),$a(),ks()},gh=()=>{Qi.group.visible=rn===1,qn.visible=rn===1,Xt.visible=rn>=2,Un.visible=rn>=3;const g=rn>=3?Bn:un;zi.front.material=g,zi.back.material=g,m.textContent=rn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${rn}`},U0=g=>{const L=Ys[xs];if(mn<L.cost){Qt.error(),rr=.5,gn(`Te faltan ${L.cost-mn} 🪙 para sembrar ${L.name.toLowerCase()}`);return}Vi(-L.cost),g.state="growing",g.watered=!1,g.waterDrop.visible=!1,g.crop=L,g.stage=0,g.t=0,Ds(g,0),jn.planted++,hn(new z(g.x,1,g.z),`${L.icon} ${L.name}`,"#fff8e8",15),Hn(new z(g.x,.3,g.z),[10119743,8146477,12552792],5,1.8),Qt.plant()},xh=g=>{const L=g.crop,O=Math.random()<.12,W=O?L.sell*2:L.sell;Vi(W),jn.harvests++,Ti[L.id]++,Ka(),O&&jn.golden++,g.state="empty",g.t=0,g.watered=!1,g.waterDrop.visible=!1,g.glow.visible=!1,g.cropGroup&&(g.cropGroup.removeFromParent(),g.cropGroup=null),hn(new z(g.x,1.25,g.z),O?`¡Dorada! +${W} 🪙`:`+${W} 🪙`,O?"#ffe36e":"#ffd84a",O?24:22),hn(new z(g.x,.85,g.z),L.icon,"#ffffff",20,.9),Hn(new z(g.x,.7,g.z),O?[16767050,16774056,16756778]:[16767050,16773560,9425770],O?18:11,2.8),Qt.harvest(O),O&&gn("¡Cosecha dorada! Ganas el doble ✨")},F0=()=>{if(rn>=3){Qt.error();return}const g=xl();if(mn<g){Qt.error(),gn(`Faltan ${g-mn} 🪙 para mejorar la casa`);return}Vi(-g),rn++,gh(),Vo=0,Qt.upgrade(),gn(rn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const L=new z(-6.2,2.6,-2.9);Hn(L,[16739179,16767050,6538685,16224179,9425770],28,5.6),Hn(new z(-7.8,4.6,-3),[16767050,16777215],14,4.6),Hn(new z(-4.6,4.6,-3),[16767050,16777215],14,4.6),hn(new z(-6.2,4.8+rn*1.1,-4.6),`¡Nivel ${rn}!`,"#ffe36e",28,1.6)},vh=g=>{if(g.timer>0){Qt.error();return}const L=new z(g.x,g.kind==="cow"?1.45:1.05,g.z);jn.animalGoods++,g.kind==="cow"?(Vi(14),g.timer=L0,hn(new z(g.x,2.35,g.z),"+14 🥛","#ffd84a",21),Hn(L,[16777215,16774089,12576511],9,2.2),Qt.milk()):g.kind==="pig"?(Vi(12),g.timer=I0,hn(new z(g.x,1.5,g.z),"+12 🍄","#ffd84a",21),Hn(L,[10119743,14266442,16033720],9,2.2),Qt.shear()):(Vi(18),g.timer=ml,hn(new z(g.x,1.6,g.z),"+18 🧶","#ffd84a",21),Hn(L,[16777215,16249315,15721161],11,2.2),Qt.shear()),hn(new z(g.x,g.kind==="cow"?2.4:2,g.z),"❤️","#ff6b81",19)},_h=()=>{if(Ai>0){Qt.error(),gn(`El comedero estará listo en ${Math.ceil(Ai)} s`);return}Ai=uh,ks(),ri.visible=!1,Qt.feed(),gn("¡A comer! 🐔🐑🐄",1.6);for(const g of On)g.eat=4.8,g.wait=0,g.hasTarget=!1,g.kind==="chicken"?g.timer=Math.max(.8,g.timer-5):g.kind==="cow"?g.timer=Math.max(0,g.timer-9):g.timer=Math.max(0,g.timer-10),hn(new z(g.x,g.kind==="cow"?1.9:g.kind==="sheep"?1.45:g.kind==="pig"?1.25:.95,g.z),"❤️","#ff6b81",g.kind==="chicken"?14:19,1.2);Hn(new z(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8)},yh=(g,L,O)=>{const W=new Ze;W.position.set(g,.1,L),W.scale.setScalar(.01),s.add(W),S(W,M.sph,I(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const Q=new st(M.ring,new bn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));Q.rotation.x=-Math.PI/2,Q.position.y=.02,Q.scale.setScalar(.28),W.add(Q),Hi.push({group:W,x:g,z:L,age:O})},O0=g=>{const L=yn(g.x+Math.sin(g.yaw)*.42,7.05,11.9),O=yn(g.z+Math.cos(g.yaw)*.42,-2.7,3.35);yh(L,O,0),Qt.egg(),ks()},Mh=g=>{g.watered||g.state!=="growing"||(g.watered=!0,g.waterDrop.visible=!0,g.t=Math.min(g.crop.grow,g.t+g.crop.grow*.3),ks(),hn(new z(g.x,1,g.z),"💧 ¡Regada!","#8fd3ff",16),Hn(new z(g.x,.45,g.z),[9425919,12576511,16777215],8,2),Qt.water())},k0=()=>{const g=Le.x+10.3,L=Le.z-6.3,O=Math.hypot(g,L)||1;Ot.state="cast",Ot.t=ft(1.3,2.9),Ot.x=-10.3+g/O*1,Ot.z=6.3+L/O*.72,Y.position.set(Ot.x,.07,Ot.z),Y.visible=!0,De.position.set(Ot.x,.045,Ot.z),De.visible=!0,Qt.cast(),gn("🎣 Lanzas el anzuelo… espera a que pique",1.8)},z0=()=>{const g=g2();Ot.state="idle",Ot.t=0,Y.visible=!1,De.visible=!1,Vi(g.value),jn.fish++,Ti.fish++,Ka(),hn(new z(Le.x,1.8,Le.z),`${g.icon} +${g.value} 🪙`,"#ffe36e",23),hn(new z(Le.x,1.35,Le.z),`${g.name}`,"#ffffff",16,1.3),Hn(new z(Le.x,1,Le.z),g.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],g.id==="dorado"?20:12,3),Qt.catch(),gn(g.id==="dorado"?`✨ ¡Pez dorado! +${g.value} 🪙`:`¡Has pescado ${g.name.toLowerCase()}! +${g.value} 🪙`,2.2)},B0=()=>{Et.happy=2.2,jn.pets++,hn(new z(Et.x,1.05,Et.z),"❤️","#ff6b81",24),hn(new z(Et.x,1.35,Et.z),"¡Guau!","#fff8e8",15,1.1),Hn(new z(Et.x,.7,Et.z),[16748453,16765404,16777215],9,2.3),Qt.pet(),ks()},Sn=(g,L,O=-1/0,W=1/0)=>typeof g=="number"&&Number.isFinite(g)?yn(g,O,W):L,Ja=()=>{if(!(ah||qo||!n.isConnected))try{localStorage.setItem(fu,JSON.stringify({v:1,savedAt:Date.now(),coins:mn,selected:xs,houseLevel:rn,feedT:Ai,goalIndex:_s,worldMinutes:f,isRaining:h,rainTimer:Ho,rainDuration:Wa,rainCheckTimer:Lr,ambientOn:ss,pantry:{...Ti},stats:{...jn},player:[Le.x,Le.z,Le.yaw],homeItems:{...He},workers:oi.map(g=>({x:+g.x.toFixed(2),z:+g.z.toFixed(2)})),plots:rt.map(g=>[g.state,g.crop.id,Math.round(g.t*100)/100,g.watered?1:0]),animals:On.map(g=>Math.round(Math.max(0,g.timer)*10)/10),eggs:Hi.map(g=>[g.x,g.z,g.age])}))}catch{}},H0=()=>{let g;try{const L=localStorage.getItem(fu);if(!L)return!1;const O=JSON.parse(L);if(!O||typeof O!="object")return!1;g=O}catch{return!1}if(!g||g.v!==1)return!1;try{mn=Math.round(Sn(g.coins,30,0,1e9)),xs=Math.round(Sn(g.selected,0,0,Ys.length-1)),rn=Math.round(Sn(g.houseLevel,1,1,3)),_s=Math.round(Sn(g.goalIndex,0,0,Nr.length)),Ai=Sn(g.feedT,0,0,uh),f=Sn(g.worldMinutes,540,0,1e9),h=g.isRaining===!0,Ho=Sn(g.rainTimer,0,0,7200),Wa=Sn(g.rainDuration,0,0,7200),Lr=Sn(g.rainCheckTimer,10,0,10),ss=g.ambientOn!==!1;const L=g.homeItems;if(L&&typeof L=="object"){const se=L;for(const be of Object.keys(He))He[be]=se[be]===!0}const O=g.pantry;if(O&&typeof O=="object"){const se=O;for(const be of Object.keys(Ti))Ti[be]=Math.round(Sn(se[be],0,0,1e9))}const W=g.stats;if(W&&typeof W=="object"){const se=W;for(const be of Object.keys(jn))jn[be]=Math.round(Sn(se[be],0,0,1e9))}if(Array.isArray(g.player)){const se=Sn(g.player[0],Le.x,-13,13),be=Sn(g.player[1],Le.z,-11,11);ve(se,be)||(Le.x=se,Le.z=be,Le.yaw=Sn(g.player[2],Le.yaw))}const Q=Array.isArray(g.plots)?g.plots:[];for(let se=0;se<rt.length&&se<Q.length;se++){const be=rt[se],Ve=Q[se];if(!Array.isArray(Ve))continue;const pt=Ve[0]==="growing"||Ve[0]==="ready"?Ve[0]:"empty",lt=Ys.find(wt=>wt.id===Ve[1]);if(pt==="empty"||!lt)continue;be.crop=lt,be.state=pt,be.watered=Ve[3]===1||Ve[3]===!0,be.t=Sn(Ve[2],0,0,lt.grow*6);const ut=lt.grow*(be.watered?.5:1);be.stage=pt==="ready"||be.t>=ut?2:be.t>=ut*.45?1:0,Ds(be,be.stage),be.glow.visible=pt==="ready",be.waterDrop.visible=be.watered&&pt==="growing"}const ie=Array.isArray(g.animals)?g.animals:[];On.forEach((se,be)=>{se.timer=Sn(ie[be],se.timer,0,600)});const _e=Array.isArray(g.eggs)?g.eggs:[];for(const se of _e.slice(0,8))Array.isArray(se)&&yh(Sn(se[0],9,7.05,11.9),Sn(se[1],.5,-2.7,3.35),Sn(se[2],0,0,60));const Ie=Array.isArray(g.workers)?g.workers:[];for(const se of Ie.slice(0,Cr)){if(!se||typeof se!="object")continue;const be=se;oi.push({x:Sn(be.x,-9.8,-13,13),z:Sn(be.z,-3.6,-10,10),yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ft(.3,1.2),tx:-9.6,tz:-3,cd:0})}return Je(),!0}catch{return!1}},vl=[{key:"bed",label:"Cama de paja",icon:"???",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"??",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"??",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"L?mpara",icon:"??",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"??",cost:120,level:3,x:-2.2,z:1.3}],V0=()=>{let g=null;const L=Ie=>{(!g||Ie.score<g.score)&&(g=Ie)};if(ze){const Ie=Math.hypot(Le.x-60,Le.z-62.15);Ie<1.2&&L({kind:"exit",plot:null,animal:null,score:Ie/1.2});const se=Math.hypot(Le.x-(60+2.1),Le.z-(60-1.8));se<1.2&&L({kind:"workbench",plot:null,animal:null,score:se/1.2+.05});for(const be of vl){if(He[be.key])continue;const Ve=Math.hypot(Le.x-(60+be.x),Le.z-(60+be.z));Ve<1.1&&L({kind:"homeitem",plot:null,animal:null,score:Ve/1.1+.1,item:be.key})}return g}for(const Ie of rt){const se=Math.max(Math.abs(Le.x-Ie.x)-.675,0),be=Math.max(Math.abs(Le.z-Ie.z)-.675,0),Ve=Math.hypot(se,be);Ve<.55&&L({kind:"plot",plot:Ie,animal:null,score:Ve/.55+.2})}const O=Math.hypot(Le.x+6.2,Le.z+3.05);O<1.35&&L({kind:"door",plot:null,animal:null,score:O/1.35+.1});const W=Math.hypot(Le.x-7.75,Le.z-2.65);W<1.45&&L({kind:"trough",plot:null,animal:null,score:W/1.45+.15});const Q=Math.hypot(Le.x+10.3,Le.z-6.3);if(Ot.state!=="idle"&&Q<3.6)return{kind:"pond",plot:null,animal:null,score:0};Q<3.05&&L({kind:"pond",plot:null,animal:null,score:Q/3.05*.5+.2});const ie=Math.hypot(Le.x-Et.x,Le.z-Et.z);ie<1.45&&L({kind:"dog",plot:null,animal:null,score:ie/1.45+.12});const _e=Math.hypot(Le.x- -9.4,Le.z- -3.8);_e<1.4&&L({kind:"hire",plot:null,animal:null,score:_e/1.4+.1});for(const Ie of On){if(Ie.kind==="chicken")continue;const se=Ie.kind==="cow"?1.5:1.05,be=Math.hypot(Le.x-Ie.x,Le.z-Ie.z);be<se&&L({kind:Ie.kind,plot:null,animal:Ie,score:be/se+.15})}return g},G0=()=>{ze=!0,j.visible=!0,Le.x=60,Le.z=60+1.4,Le.yaw=Math.PI,Le.pitch=0,Si(),gn("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},W0=()=>{ze=!1,j.visible=!1,Le.x=-6.2,Le.z=-2.2,Le.yaw=Math.PI,gn("🌿 De vuelta a la granja",1.2)},X0=g=>{const L=vl.find(O=>O.key===g);if(!(!L||He[g])){if(rn<L.level){Qt.error(),gn(`Necesitas casa nivel ${L.level} para construir esto`,1.8);return}if(mn<L.cost){Qt.error(),rr=.5,gn(`Te faltan ${L.cost-mn} 🪙 para ${L.label.toLowerCase()}`,1.6);return}Vi(-L.cost),He[g]=!0,Si(),Hn(new z(60+L.x,1,60+L.z),[16767050,16774056,9425770,16224179],16,3),hn(new z(60+L.x,1.5,60+L.z),`${L.icon} ¡Listo!`,"#ffe36e",22),Qt.upgrade(),ks()}},q0=()=>{const g=Ya;g&&((g.kind!=="pond"||Ot.state==="idle")&&(Le.act=1),g.kind==="plot"&&g.plot?g.plot.state==="empty"?U0(g.plot):g.plot.state==="ready"?xh(g.plot):g.plot.watered?gn("Esta parcela ya está regada 💧",1.2):Mh(g.plot):g.kind==="door"?G0():g.kind==="exit"?W0():g.kind==="workbench"?F0():g.kind==="homeitem"&&g.item?X0(g.item):g.animal?vh(g.animal):g.kind==="trough"?_h():g.kind==="dog"?B0():g.kind==="hire"?et():g.kind==="pond"&&(Ot.state==="idle"?k0():Ot.state==="bite"?z0():gn("Aún no pica… espera un poco 🎣",1.2)))},_l=[];for(let g=0;g<12;g++){const L=new Pn({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),O=new st(M.puff,L);O.visible=!1,O.castShadow=!1,s.add(O),_l.push({m:O,mt:L,v:new z,life:0,max:1})}let yl=0;ch=H0(),gh(),y.textContent=String(mn),$a(),fh(),hh(),Ka(),Za(),ch&&(gn("💾 Partida recuperada",2.2),Go=0),o("pagehide",()=>Ja()),o("beforeunload",()=>Ja()),document.addEventListener("visibilitychange",()=>{document.hidden&&Ja()},{signal:a});const Ml=new z,di=new z,Y0=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let bh=1,wh=1;const bl=(g,L,O)=>(Ml.set(g,L,O).project(e),{x:(Ml.x*.5+.5)*bh,y:(1-(Ml.y*.5+.5))*wh}),wl=(g,L,O,W,Q)=>{if(!g)return;if(!Q){g.style.display!=="none"&&(g.style.display="none");return}const ie=bl(L,O,W);g.style.display="block",g.style.transform=`translate(-50%,-100%) translate(${ie.x.toFixed(1)}px,${(ie.y+Math.sin(kt*4+L)*4).toFixed(1)}px)`},Qa=(g,L,O)=>oi.some((W,Q)=>Q!==O&&W.task===g&&W.target===L),j0=g=>{Je();for(let L=0;L<oi.length;L++){const O=oi[L],W=Bo[L];if(O.cd=Math.max(0,O.cd-g),O.task==="idle"&&(O.wait-=g,O.wait<=0&&O.cd<=0)){let se=!1;for(let be=0;be<rt.length;be++)if(rt[be].state==="ready"&&!Qa("harvest",be,L)){O.task="harvest",O.target=be,se=!0;break}if(!se){for(let be=0;be<Hi.length;be++)if(!Qa("egg",be,L)){O.task="egg",O.target=be,se=!0;break}}if(!se)for(let be=0;be<On.length;be++){const Ve=On[be];if(Ve.kind!=="chicken"&&Ve.timer<=0&&!Qa("animal",be,L)){O.task="animal",O.target=be,se=!0;break}}if(!se)for(let be=0;be<rt.length;be++){const Ve=rt[be];if(Ve.state==="growing"&&!Ve.watered&&!Qa("water",be,L)){O.task="water",O.target=be,se=!0;break}}se||(O.tx=-9.8+ft(-1.6,1.6),O.tz=-3.2+ft(-1.2,1.6),O.wait=ft(1.2,2.4),O.cd=.6)}let Q=O.tx,ie=O.tz,_e=.35,Ie=!1;if(O.task==="harvest"||O.task==="water"){const se=rt[O.target];!se||O.task==="harvest"&&se.state!=="ready"||O.task==="water"&&!(se.state==="growing"&&!se.watered)?(O.task="idle",O.wait=.2):(Q=se.x,ie=se.z+.55,_e=.55,Ie=Math.hypot(O.x-Q,O.z-ie)<_e)}else if(O.task==="animal"){const se=On[O.target];!se||se.kind==="chicken"||se.timer>0?(O.task="idle",O.wait=.2):(Q=se.x,ie=se.z+(se.kind==="cow"?.9:.7),_e=.8,Ie=Math.hypot(O.x-Q,O.z-ie)<_e)}else if(O.task==="egg"){const se=Hi[O.target];se?(Q=se.x,ie=se.z,_e=.6,Ie=Math.hypot(O.x-Q,O.z-ie)<_e):(O.task="idle",O.wait=.2)}if(Ie){if(O.move=qs(O.move,0,10,g),O.workT+=g,O.workT>.45){if(O.task==="harvest"){const se=rt[O.target];se&&se.state==="ready"&&(xh(se),hn(new z(se.x,1.8,se.z),"??","#fff2b8",16,.9))}else if(O.task==="water"){const se=rt[O.target];se&&se.state==="growing"&&!se.watered&&(Mh(se),hn(new z(se.x,1.8,se.z),"??","#cfefff",16,.9))}else if(O.task==="animal"){const se=On[O.target];se&&se.kind!=="chicken"&&se.timer<=0&&(vh(se),hn(new z(se.x,2.2,se.z),"??","#fff2b8",16,.9))}else if(O.task==="egg"){const se=Hi[O.target];se&&(Vi(6),jn.animalGoods++,hn(new z(se.x,.95,se.z),"+6 ??","#ffd84a",18),Hn(new z(se.x,.35,se.z),[16767050,16774872,16769902],7,2.2),Qt.egg(),se.group.removeFromParent(),Hi.splice(O.target,1))}O.task="idle",O.target=-1,O.workT=0,O.wait=ft(.4,1),O.cd=.4}}else{O.workT=0;const se=Q-O.x,be=ie-O.z,Ve=Math.hypot(se,be);if(Ve>_e){const lt=O.x,ut=O.z,wt=O.x+se/Ve*Math.min(Ve-_e*.5,2.4*g);ve(wt,O.z)||(O.x=wt);const Nt=O.z+be/Ve*Math.min(Ve-_e*.5,2.4*g);ve(O.x,Nt)||(O.z=Nt);const yt=Math.hypot(O.x-lt,O.z-ut);O.move=qs(O.move,yt>5e-4?1:0,10,g),O.phase+=yt*3.4,yt>1e-4&&(O.yaw=to(O.yaw,Math.atan2(se,be),1-Math.exp(-10*g)))}else O.move=qs(O.move,0,10,g),O.task==="idle"&&(O.wait-=g*.5)}if(W){W.group.visible=!ze,W.group.position.set(O.x,0,O.z),W.group.rotation.y=O.yaw;const se=Math.sin(O.phase)*.6*O.move;W.legs[0].rotation.x=se,W.legs[1].rotation.x=-se,W.arms[0].rotation.x=-se*.8,W.arms[1].rotation.x=se*.8,W.head.rotation.y=Math.sin(kt*.9+L)*.15*(1-O.move),W.group.position.y=Math.abs(Math.sin(O.phase))*.04*O.move}}};function K0(g){const L=yn(g,0,.05);!zo&&r.has("KeyP")&&dh(!vs),r.has("KeyT")&&ph(),r.has("KeyM")&&mh();const O=vs||zo,W=O?0:L*aa[Ar];kt+=W,f+=W*1.5,Math.floor(f)!==lh&&(lh=Math.floor(f),hh());const Q=.5-.5*Math.cos(f%1440/1440*Yi),ie=ze;ue.intensity=ie?.25:(1.55+.95*Q)*(1-.38*fi),H.intensity=ie?1.15:(.85+.45*Q)*(1-.22*fi),pe.intensity=ie?.15:(.25+.25*Q)*(1-.2*fi);const _e=yn(1-Q*1.15,0,.55);ie?(s.background=new ht(15984328),s.fog=null,H.color.setHSL(.1,.25,.95),H.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof ir||(s.fog=new ir(14676991,28,78)),s.fog.color.setHSL(.58,.35,yn(.9-_e*.55-fi*.12,.18,.92)),s.fog.near=26-fi*6,s.fog.far=78-fi*18,s.background=Ee,H.color.setHSL(.58,.25,yn(.92-_e*.45,.25,.95)),H.groundColor.setHSL(.28,.28,yn(.45-_e*.2,.12,.5))),Me.opacity=ie?0:1-fi*.35,Me.transparent=!0,Me.emissiveIntensity=.15+Q*.25,Me.color.setHSL(0,0,yn(1-_e*.35,.55,1)),Tr.visible=!ie&&fi>.01;const Ie=.1;Ho-=W;const se=10;if(Lr=Lr-W,Lr<=0&&(Lr=se,!h&&Math.random()<Ie*(se/60))){h=!0,Wa=ft(120,600),Ho=Wa;for(const ut of rt)ut.state==="growing"&&!ut.watered&&(ut.watered=!0,ut.waterDrop.visible=!0);gn("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos",2.4)}if(h&&Ho<=0&&(h=!1,gn("🌤️ Vuelve a salir el sol",1.8)),fi=qs(fi,h?1:0,2.2,L),Tr.visible=!ze&&fi>.01,At.intensity=ze?1.4:0,fi>.01&&W>0){const ut=15*W;for(let wt=0;wt<dl;wt++){let Nt=is[wt*6+1]-ut;Nt<0&&(Nt+=sh),is[wt*6+1]=Nt,is[wt*6+4]=Nt-.45}pl.needsUpdate=!0}Tr.visible&&(oh.opacity=.46*fi),N0(L,Q),Rr-=L,Rr<=0&&(Ja(),Rr=20);const be=Y0();bh=be.w,wh=be.h;const Ve=e.aspect||1,pt=ze?45:40;if(e.fov!==pt&&(e.fov=pt,e.near=.1,e.far=ze?40:160,e.updateProjectionMatrix()),ze){const Nt=Math.cos(Le.pitch);e.position.set(Le.x,1.62,Le.z),e.lookAt(Le.x+Math.sin(Le.yaw)*Nt*2.2,1.62+Math.sin(Le.pitch)*2.2,Le.z+Math.cos(Le.yaw)*Nt*2.2)}else{const ut=yn(13.6/(Math.tan(Xn.degToRad(pt/2))*Ve),26,46),wt=Xn.degToRad(50),Nt=2.2+(Le.x-2.2)*.06,yt=-.8+(Le.z+.8)*.05;e.position.set(Nt,.6+Math.sin(wt)*ut,yt+Math.cos(wt)*ut),e.lookAt(Nt,.6,yt)}e.updateMatrixWorld();const lt=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:-1;if(lt>=0&&lt!==xs&&(xs=lt,$a()),O){K.style.display="none",Wo="";for(const ut of rt)ut.frame.visible=!1;Ya=null}else{let ut=0;if(ze){let V=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(V-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(V+=1);let ke=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(ke+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(ke-=1),Le.yaw+=V*W*2.6,ke!==0){const Mt=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*ke,qt=Le.x,Cn=Le.z,Gi=Le.x+Math.sin(Le.yaw)*Mt*W;ve(Gi,Le.z)||(Le.x=Gi);const pi=Le.z+Math.cos(Le.yaw)*Mt*W;ve(Le.x,pi)||(Le.z=pi),ut=Math.hypot(Le.x-qt,Le.z-Cn)}}else{let V=0,ke=0;(i.has("KeyW")||i.has("ArrowUp"))&&(ke-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(ke+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(V-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(V+=1);const Mt=Math.hypot(V,ke);if(Mt>0){V/=Mt,ke/=Mt;const qt=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,Cn=Le.x,Gi=Le.z,pi=Le.x+V*qt*W;ve(pi,Le.z)||(Le.x=pi);const mi=Le.z+ke*qt*W;ve(Le.x,mi)||(Le.z=mi),ut=Math.hypot(Le.x-Cn,Le.z-Gi),Le.yaw=to(Le.yaw,Math.atan2(V,ke),1-Math.exp(-14*W))}}Le.phase+=ut*3.2,Le.move=qs(Le.move,ut>1e-4?1:0,12,W),Le.act=Math.max(0,Le.act-W*3.2),gs.position.set(Le.x,0,Le.z),gs.rotation.y=Le.yaw,gs.visible=!ze;const wt=Math.sin(Le.phase)*.7*Le.move;if(Ba[0].rotation.x=wt,Ba[1].rotation.x=-wt,ko[0].rotation.x=-wt*.85,ko[1].rotation.x=wt*.85,ko[0].rotation.z=.14+Math.sin(kt*1.8)*.025,ko[1].rotation.z=-.14-Math.sin(kt*1.8)*.025,ts.position.y=Math.abs(Math.sin(Le.phase))*.055*Le.move+Math.sin(kt*2)*.006,ts.rotation.x=Le.move*.06,ns.rotation.y=Math.sin(kt*.8)*.08*(1-Le.move),Fs){const V=Le.move;if(hl){const ke=hl,Mt=Math.sin(Le.phase),qt=Le.act>0?Math.sin(yn(1-Le.act,0,1)*Math.PI):0;ke.hips.position.y=-.44+Math.abs(Mt)*.045*V+Math.sin(kt*2.2)*.006,ke.hips.rotation.x=V*.08+qt*.2,ke.hips.rotation.z=Mt*.04*V,ke.legL.rotation.x=Mt*.72*V,ke.legR.rotation.x=-Mt*.72*V,ke.armL.rotation.x=-Mt*.62*V+Math.sin(kt*1.7)*.05*(1-V)-qt*1.5,ke.armR.rotation.x=Mt*.62*V-Math.sin(kt*1.7)*.05*(1-V)-qt*1.5,ke.armL.rotation.z=-1.2-qt*.25,ke.armR.rotation.z=1.2+qt*.25,ke.head.rotation.x=-.03*V+Math.sin(kt*1.3)*.03*(1-V)+qt*.22,ke.head.rotation.y=Math.sin(kt*.8)*.12*(1-V),Fs.position.y=0,Fs.rotation.set(0,0,0)}else Fs.position.y=Math.abs(Math.sin(Le.phase))*.07*V+Math.sin(kt*2)*.008,Fs.rotation.x=V*.1+Math.sin(Le.phase*2)*.025*V,Fs.rotation.z=Math.sin(Le.phase)*.055*V,Fs.rotation.y=Math.sin(kt*.8)*.06*(1-V)}{const V=Le.x-Et.x,ke=Le.z-Et.z,Mt=Math.hypot(V,ke);let qt=0;if(Mt>1.75){const mi=Math.min(6.4,2.5+(Mt-1.75)*1.9),gi=Et.x,Yo=Et.z,Sh=Et.x+V/Mt*mi*W;ve(Sh,Et.z)||(Et.x=Sh);const Eh=Et.z+ke/Mt*mi*W;ve(Et.x,Eh)||(Et.z=Eh),qt=Math.hypot(Et.x-gi,Et.z-Yo),Et.yaw=to(Et.yaw,Math.atan2(V,ke),1-Math.exp(-10*W)),Et.phase+=qt*4.2}else Mt>.5&&(Et.yaw=to(Et.yaw,Math.atan2(V,ke),1-Math.exp(-4*W)));if(Mt>11&&!ve(Le.x,Le.z)){const mi=Le.x-Math.sin(Le.yaw)*1.8,gi=Le.z-Math.cos(Le.yaw)*1.8;ve(mi,gi)||(Et.x=mi,Et.z=gi)}const Cn=qt>5e-4||Mt>1.75;Et.happy>0&&(Et.happy=Math.max(0,Et.happy-W));const Gi=Et.happy>0,pi=Gi?Math.abs(Math.sin(kt*9))*.22:0;Bi.position.set(Et.x,(Cn?Math.abs(Math.sin(Et.phase))*.07:0)+pi,Et.z),Bi.rotation.y=Et.yaw+(Gi?Math.sin(kt*9)*.35:0),Va.rotation.y=Math.sin(kt*(Gi?24:Cn?16:7))*(Gi?.7:Cn?.55:.35),Os.rotation.x=Cn?Math.sin(Et.phase*2)*.08:-.08+Math.sin(kt*2)*.03,Ga&&(Ga.rotation.z=Cn?Math.sin(Et.phase)*.06:0,Ga.rotation.x=Cn?Math.abs(Math.sin(Et.phase))*.06:Math.sin(kt*1.6)*.015)}const Nt=Math.hypot(Le.x+6.2,Le.z+3.1)<2.5;pn.rotation.y=qs(pn.rotation.y,Nt?1.25:0,7,W),Vo<1&&(Vo=Math.min(1,Vo+W*2.4),Kt.scale.setScalar(.9+.1*rp(Vo)));for(const V of rt){if(V.state==="growing"){V.t+=W;const ke=V.watered,Mt=1+(Q-.5)*1,qt=ke?V.crop.grow*.5*Mt:V.crop.grow*Mt,Cn=V.t>=qt?2:V.t>=qt*.45?1:0;Cn!==V.stage&&(V.stage=Cn,Ds(V,Cn)),V.t>=qt&&(V.state="ready",V.glow.visible=!0,hn(new z(V.x,1.05,V.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(Le.x-V.x,Le.z-V.z)<9&&Qt.ready())}V.cropGroup&&(V.pop<1&&(V.pop=Math.min(1,V.pop+W*4.6)),V.cropGroup.rotation.z=Math.sin(kt*1.7+V.col*1.3+V.row*.8)*(V.state==="ready"?.04:.022),V.cropGroup.position.y=.16+(V.state==="ready"?Math.sin(kt*2.6+V.col+V.row)*.02:0),V.cropGroup.scale.setScalar(Math.max(.01,rp(V.pop)))),V.state==="ready"&&(V.glowMat.opacity=.5+.3*Math.sin(kt*4+V.col+V.row),V.sparkleT-=W,V.sparkleT<=0&&(V.sparkleT=ft(1.2,2.4),Math.abs(V.x-Le.x)+Math.abs(V.z-Le.z)<11&&hn(new z(V.x+ft(-.3,.3),1.15,V.z+ft(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const V of On){V.kind==="chicken"?V.timer<=0?Hi.length<8?(O0(V),V.timer=ft(11,16)):V.timer=.6:V.timer-=W:V.eat<=0&&(V.timer=Math.max(0,V.timer-W));let ke=!1;const Mt=V.slot%5,qt=7.02+Mt*.29,Cn=1.92+Mt%2*.12;if(V.eat>0)V.eat-=W,ke=Zf(V,qt,Cn,V.kind==="chicken"?2.7:V.kind==="sheep"?2:V.kind==="pig"?1.25:1.5,W),ke||(V.yaw=to(V.yaw,0,1-Math.exp(-8*W)),V.head.rotation.x=.5+Math.sin(kt*7+V.slot)*.1);else if(V.wait>0)V.wait-=W;else if(V.hasTarget)ke=Zf(V,V.tx,V.tz,V.speed,W),ke||(V.hasTarget=!1,V.wait=ft(1.1,3.2));else{const pi=V.kind==="cow";for(let mi=0;mi<14&&!V.hasTarget;mi++){const gi=ft(pi?7.7:7.1,pi?11.3:11.9),Yo=ft(pi?-1.9:-2.6,pi?2.7:3.3);R0(gi,Yo)&&Math.hypot(gi-V.x,Yo-V.z)>.7&&(V.tx=gi,V.tz=Yo,V.hasTarget=!0)}V.hasTarget||(V.wait=.4)}const Gi=ke?Math.abs(Math.sin(V.phase))*(V.kind==="chicken"?.045:V.kind==="cow"?.05:.02):0;if(V.group.position.set(V.x,Gi,V.z),V.group.rotation.y=V.yaw,V.kind==="chicken"?(V.group.rotation.z=ke?Math.sin(V.phase)*.1:0,V.eat<=0&&(V.head.rotation.x=ke?Math.sin(V.phase*2)*.12:Math.max(0,Math.sin(kt*2.6+V.slot*1.9))**3*.85)):V.kind==="sheep"&&V.fluff?(V.fluff.scale.setScalar(.42+.58*yn(1-V.timer/ml,0,1)),V.head.rotation.x=ke?Math.sin(V.phase*2)*.08:.06*Math.sin(kt*1.4+V.slot)):(V.tail&&(V.tail.rotation.z=Math.sin(kt*4.5+V.slot)*.35),V.eat<=0&&(V.head.rotation.x=ke?Math.sin(V.phase*2)*.05:0)),V.glb){const mi=V.eat>0&&Math.hypot(V.x-qt,V.z-Cn)<.4?.23+Math.sin(kt*7+V.slot)*.05:ke?Math.sin(V.phase*2)*.045:Math.sin(kt*1.3+V.slot)*.015;if(V.glb.rotation.x=qs(V.glb.rotation.x,mi,10,W),V.kind==="sheep"&&V.glb.scale.setScalar(.84+.16*yn(1-V.timer/ml,0,1)),(V.kind==="cow"||V.kind==="pig")&&(V.glb.rotation.y=Math.sin(kt*1.1+V.slot)*.04),V.legs){V.gait=qs(V.gait,ke?1:0,9,W);const gi=Math.sin(V.phase*2)*.58*V.gait;V.legs[0].rotation.x=gi,V.legs[1].rotation.x=-gi,V.legs[2].rotation.x=-gi,V.legs[3].rotation.x=gi,V.glb.rotation.z=Math.sin(V.phase)*.035*V.gait}}}for(let V=Hi.length-1;V>=0;V--){const ke=Hi[V];ke.age+=W,ke.group.scale.setScalar(Math.min(1,.15+ke.age*3.2)*(1+Math.sin(ke.age*5)*.035)),ke.group.position.y=.1+Math.sin(ke.age*3+ke.x)*.015,Math.hypot(Le.x-ke.x,Le.z-ke.z)<.74&&(Vi(6),jn.animalGoods++,hn(new z(ke.x,.95,ke.z),"+6 🥚","#ffd84a",18),Hn(new z(ke.x,.35,ke.z),[16767050,16774872,16769902],7,2.2),Qt.egg(),ke.group.removeFromParent(),Hi.splice(V,1))}if(Ai>0&&(Ai-=W,Ai<=0&&(Ai=0,ri.visible=!0,ks())),ze||j0(W),Ot.state!=="idle"&&(Math.hypot(Le.x+10.3,Le.z-6.3)>3.7?(Ot.state="idle",Ot.t=0,Y.visible=!1,De.visible=!1):Ot.state==="cast"?(Ot.t-=W,Ot.t<=0&&(Ot.state="bite",Ot.t=.95,Qt.bite(),hn(new z(Ot.x,.7,Ot.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Ot.t-=W,Ot.t<=0&&(Ot.state="idle",Y.visible=!1,De.visible=!1,gn("Se escapó el pez… 🐟",1.6)))),Y.visible){Y.position.y=.06+Math.sin(kt*5.5)*.018+(Ot.state==="bite"?Math.abs(Math.sin(kt*22))*.07:0);const V=1.5+Math.sin(kt*(Ot.state==="bite"?12:4.2))*.25;De.scale.set(V,V,1),De.position.set(Ot.x,.045,Ot.z)}Ya=V0(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&q0(),r.has("KeyF")&&_h();let yt="",Yt=!1,$n=!1;for(const V of rt)V.frame.visible=!1;const en=Ya;if(en)if(en.kind==="plot"&&en.plot){const V=en.plot;if(V.frame.visible=!0,di.set(V.x,1.15,V.z),V.state==="empty"){const ke=Ys[xs];mn>=ke.cost?yt=`<kbd>E</kbd>Plantar ${ke.icon} ${ke.name}<span class="cost">${ke.cost} 🪙</span>`:(Yt=!0,yt=`Sin monedas para ${ke.icon} ${ke.name} (${ke.cost} 🪙)`)}else if(V.state==="growing"){const ke=Math.max(0,V.crop.grow-V.t),Mt=Math.round(yn(V.t/V.crop.grow,0,1)*100);V.watered?(Yt=!0,yt=`💧 ${V.crop.icon} ${V.crop.name} · ${Math.ceil(ke)} s<span class="bar"><i style="width:${Mt}%"></i></span>`):yt=`<kbd>E</kbd>Regar ${V.crop.icon} ${V.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${Mt}%"></i></span>`}else yt=`<kbd>E</kbd>Cosechar ${V.crop.icon} ${V.crop.name}<span class="gain">+${V.crop.sell} 🪙</span>`}else if(en.kind==="door")di.set(-6.2,2.8,-2.95),yt="<kbd>E</kbd>Entrar en la casa 🛖";else if(en.kind==="exit")di.set(60,1.1,62.15),yt="<kbd>E</kbd>Salir a la granja 🌿";else if(en.kind==="workbench"){di.set(62.1,1.3,58.2);const V=xl();rn>=3?(Yt=!0,yt="🏡 ¡Casa al máximo nivel!"):mn>=V?yt=`<kbd>E</kbd>Mejorar casa · nivel ${rn+1}<span class="cost">${V} 🪙</span>`:(Yt=!0,yt=`🛠️ Mejorar a nivel ${rn+1} · faltan ${V-mn} 🪙`)}else if(en.kind==="homeitem"&&en.item){const V=vl.find(ke=>ke.key===en.item);V&&(di.set(60+V.x,1.2,60+V.z),rn<V.level?(Yt=!0,yt=`${V.icon} ${V.label} · requiere nivel ${V.level}`):mn>=V.cost?yt=`<kbd>E</kbd>Construir ${V.icon} ${V.label}<span class="cost">${V.cost} 🪙</span>`:(Yt=!0,yt=`${V.icon} ${V.label} · faltan ${V.cost-mn} 🪙`))}else if(en.kind==="trough")di.set(7.75,1.3,2.65),Ai<=0?yt='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(Yt=!0,yt=`🌾 Comedero listo en ${Math.ceil(Ai)} s`);else if(en.animal){const V=en.animal;di.set(V.x,V.kind==="cow"?2.25:V.kind==="pig"?1.3:1.5,V.z),V.kind==="cow"?V.timer<=0?yt='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':(Yt=!0,yt=`🥛 Leche lista en ${Math.ceil(V.timer)} s`):V.kind==="pig"?V.timer<=0?yt='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':(Yt=!0,yt=`🐷 Trufa lista en ${Math.ceil(V.timer)} s`):V.timer<=0?yt='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':(Yt=!0,yt=`🧶 Lana lista en ${Math.ceil(V.timer)} s`)}else en.kind==="pond"?(di.set(Ot.x,.5,Ot.z),Ot.state==="idle"?yt="<kbd>E</kbd>Pescar en el estanque 🎣":Ot.state==="cast"?(Yt=!0,yt="🎣 Esperando que pique…"):($n=!0,yt="<kbd>E</kbd>¡Tira del anzuelo ahora!")):en.kind==="dog"?(di.set(Et.x,1.2,Et.z),yt="<kbd>E</kbd>Acariciar a Toby 🐶"):en.kind==="hire"&&(di.set(-9.4,1.9,-3.8),oi.length>=Cr?(Yt=!0,yt=`👷 Empleados: ${oi.length}/${Cr} (completo)`):mn>=Pr?yt=`<kbd>E</kbd>Contratar empleado ${oi.length}/${Cr}<span class="cost">${Pr} 🪙</span>`:(Yt=!0,yt=`👷 Contratar empleado · faltan ${Pr-mn} 🪙`));if(yt){const V=yt+(Yt?"|s":$n?"|a":"|n");V!==Wo&&(Wo=V,K.innerHTML=yt.replace(/🪙/g,l),K.classList.toggle("soft",Yt),K.classList.toggle("alert",$n),K.style.display="flex");const ke=bl(di.x,di.y,di.z);K.style.transform=`translate(-50%,-100%) translate(${ke.x.toFixed(1)}px,${(ke.y-12).toFixed(1)}px)`}else Wo!==""&&(Wo="",K.style.display="none");for(const V of On)V.bubble&&wl(V.bubble,V.x,V.kind==="cow"?2.85:V.kind==="pig"?1.45:2,V.z,!ze&&V.timer<=0&&V.eat<=0);wl(ge,-6.2,rn===1?4.8:6.6,-5.9,!ze&&rn<3&&mn>=xl()),wl(ct,-9.4,3.8,-3.8,!ze&&oi.length<Cr);for(const V of Ke)V.g.position.x=V.baseX+Math.sin(kt*V.sp+V.phase)*1.6;for(const V of nh){const ke=kt*V.sp+V.ph;V.g.position.set(V.cx+Math.cos(ke)*V.r+Math.sin(ke*2.3)*.4,.9+Math.sin(ke*3)*.25,V.cz+Math.sin(ke*1.4)*V.r*.7),V.g.rotation.y=Math.sin(ke)*.6;const Mt=Math.sin(kt*22+V.ph)*.85;V.w1.rotation.z=Mt,V.w2.rotation.z=-Mt}if(yl-=W,yl<=0){yl=.5;const V=_l.find(ke=>ke.life<=0);if(V){const ke=-6.2+(rn===1?1.7:1.45),Mt=rn===1?4.52:6.16;V.m.position.set(ke+ft(-.08,.08),Mt,-6-.85),V.v.set(ft(-.18,.26),ft(.75,1.05),ft(-.06,.1)),V.max=V.life=ft(2,2.8),V.m.visible=!0}}for(const V of _l){if(V.life<=0){V.m.visible&&(V.m.visible=!1);continue}V.life-=W;const ke=yn(1-V.life/V.max,0,1);V.m.position.addScaledVector(V.v,W),V.m.scale.setScalar(.2+ke*.85),V.mt.opacity=(1-ke)*.62,V.life<=0&&(V.m.visible=!1)}for(const V of ja){if(V.life<=0)continue;if(V.life-=W,V.life<=0){V.mesh.visible=!1;continue}V.v.y-=9.5*W,V.mesh.position.addScaledVector(V.v,W);const ke=.06;V.mesh.position.y<ke&&(V.mesh.position.y=ke,V.v.y*=-.35,V.v.x*=.6,V.v.z*=.6),V.mesh.rotation.x+=V.spin.x*W,V.mesh.rotation.y+=V.spin.y*W,V.mesh.rotation.z+=V.spin.z*W,V.mesh.scale.setScalar(Math.max(.005,V.mesh.scale.x*(1-W*.9)))}for(let V=Ir.length-1;V>=0;V--){const ke=Ir[V];if(ke.life-=W,ke.life<=0){ke.el.remove(),Ir.splice(V,1);continue}ke.pos.y+=ke.vel*W,ke.vel=Math.max(.25,ke.vel-W*.9);const Mt=bl(ke.pos.x,ke.pos.y,ke.pos.z),qt=1-ke.life/ke.max,Cn=qt<.16?.55+qt/.16*.6:1.15-Math.min(.15,(qt-.16)*.45);ke.el.style.transform=`translate(-50%,-50%) translate(${Mt.x.toFixed(1)}px,${Mt.y.toFixed(1)}px) scale(${Cn.toFixed(3)})`,ke.el.style.opacity=(qt>.7?yn((1-qt)/.3,0,1):1).toFixed(2)}if(_s<Nr.length&&Nr[_s].done()){const V=_s===Nr.length-1;_s++,fh(),gn(V?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),Qt.goal()}}Xa=Math.max(0,Xa-L*3.6),rr=Math.max(0,rr-L*2.2),x.style.transform=`scale(${(1+Xa*.16).toFixed(3)}) rotate(${(Math.sin(kt*55)*rr*7).toFixed(2)}deg)`,Go=Math.max(0,Go-L*2.5),F.style.transform=`translateX(-50%) scale(${(1+Go*.07).toFixed(3)})`,qa>0&&(qa-=L,D.style.opacity=yn(qa/.35,0,1).toFixed(2))}return{update:K0,state:()=>({coins:mn,seed:Ys[xs].id,houseLevel:rn,feedReady:Ai<=0,plots:rt.map(g=>g.state==="empty"?"empty":`${g.crop.id}:${g.state}:${Math.round(yn(g.state==="growing"?g.t/g.crop.grow:1,0,1)*100)}%`),animals:On.map(g=>`${g.kind}:${g.timer<=0?"ready":Math.ceil(g.timer)}`),eggs:Hi.length,player:[Number(Le.x.toFixed(2)),Number(Le.z.toFixed(2))],stats:jn,goal:_s,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:Ot.state,pantry:{...Ti}})}};function v2(s){const e=new Set;s.background instanceof vn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Oi&&e.add(t),t instanceof Ia&&t.skeleton&&e.add(t.skeleton),t instanceof Oa&&e.add(t),"geometry"in t&&t.geometry instanceof Jt&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Ui){e.add(n);for(const i of Object.values(n))i instanceof vn&&e.add(i);if(n instanceof Rn)for(const{value:i}of Object.values(n.uniforms))i instanceof vn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function _2(s,e,t){const n=new Xp;n.background=new ht(11458026);const i=new Nn(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(p,x){window.addEventListener(p,y=>{l.isConnected&&!l.hidden&&x(y)},{signal:r.signal})}let f;function h(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(p){console.warn(p)}v2(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const p=new Sr(16770493,2.3);p.position.set(4,8,3),n.add(new Pa(15004927,11575703,1.8),p)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:h,failed:!1}}catch(p){throw h(),p}}function y2(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>_2(s,i,n.aspect);let a=o(),c=a;const l=new Ze;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function h(){const b=!r();c.hud.hidden!==b&&(c.hud.hidden=b,b&&x());const E=c.scene,C=c.camera;t.background=E.background,t.environment=E.environment,t.fog=E.fog,C.getWorldPosition(n.position),C.getWorldQuaternion(n.quaternion),n.up.copy(C.up),(n.fov!==C.fov||n.zoom!==C.zoom||n.near!==C.near||n.far!==C.far)&&(n.fov=C.fov,n.zoom=C.zoom,n.near=C.near,n.far=C.far,n.updateProjectionMatrix())}function p(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function x(){c.keys.clear(),p()}function y(b){x(),c.scene.removeFromParent(),c.hud.remove(),c=b,l.add(c.scene),i.parentElement.append(c.hud),h()}try{y(a)}catch(b){throw a.dispose(),l.removeFromParent(),b}function m(b){if(b===(c!==a))return;const E=c;y(b?o():a),b||E.dispose(),e.parts.get("game")?.value===R&&e.bridge?.refreshSceneTree()}function d(){const b=c;y(o()),b===a&&(a=c),b.dispose(),e.parts.get("game")?.value===R&&e.bridge?.refreshSceneTree()}function w(b,E){if(!E)return c.keys.delete(b);c.keys.has(b)||(c.keys.add(b),c.pressed.add(b))}function _(b,E){const C=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=b*C,c.pointer.dy+=E*C}function v(b){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const E=i.getBoundingClientRect();!E.width||!E.height||(c.pointer.x=(b.clientX-E.left)*2/E.width-1,c.pointer.y=1-(b.clientY-E.top)*2/E.height)}window.addEventListener("summer:walk",b=>{const E=b.detail;if(!E||E.captured===!1)return x();E.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(E.dx)&&Number.isFinite(E.dy)&&_(E.dx,E.dy),!(typeof E.code!="string"||typeof E.down!="boolean")&&E.code!=="KeyN"&&(E.code==="MouseLeft"&&E.down?c.pressed.add("MouseLeft"):w(E.code,E.down))},{signal:f}),window.addEventListener("keydown",b=>{if(!r()||b.defaultPrevented||b.isComposing||b.metaKey||b.ctrlKey||b.altKey)return;const E=b.target===window?document.activeElement:b.target;if(!(E!==i&&E!==document.body&&E!==document.documentElement)){if(b.code==="Tab"||b.code==="Escape")return x();b.repeat||b.code==="KeyN"||(w(b.code,!0),(b.code==="Space"||b.code.startsWith("Arrow"))&&b.preventDefault())}},{signal:f}),window.addEventListener("keyup",b=>w(b.code,!1),{signal:f}),window.addEventListener("pointerdown",b=>{b.target!==i||b.button!==0||!r()||(v(b),w("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",b=>{b.target!==i||!r()||(v(b),_(b.movementX,b.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",b=>{b.button===0&&w("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",x,{signal:f,capture:!0}),window.addEventListener("blur",x,{signal:f}),window.addEventListener("focusin",b=>{b.target!==i&&x()},{signal:f}),window.addEventListener("summer:restart",d,{signal:f}),window.addEventListener("summer:settings",b=>{b.detail?.typing&&x()},{signal:f}),window.addEventListener("summer:scene",b=>{b.detail||x()},{signal:f}),document.addEventListener("visibilitychange",x,{signal:f});const R={collision:!1,testing:()=>c!==a,setMode:m,restart:d,update(b){c.pressed.has("KeyR")&&d(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(b)}catch(E){throw c.failed=!0,E}finally{p()}h()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(b){b.live!==void 0&&a.api.restore?.(b.live),b.test&&(y(o()),b.run!==void 0&&c.api.restore?.(b.run));for(const E of b.held??[])c.keys.add(E);c.pointer.x=b.x??0,c.pointer.y=b.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return R}const{cos:$s,sin:ei,exp:no,hypot:Wf}=Math,ca=Xn.smoothstep;function x0(s,e){return Wf((s+14)/24,(e+20)/13)+.027*ei(s*.45)*$s(e*.32)}function M2(s,e){const t=Wf(s,e),n=24*no(-(((s-51)/34)**2+((e+68)/28)**2))+27*no(-(((s+75)/42)**2+((e+82)/36)**2))+12*no(-(((s-74)/36)**2+((e+12)/26)**2))+18*no(-(((s+57)/28)**2+((e-14)/42)**2))+9*no(-(((s+1)/24)**2+((e+99)/17)**2)),i=ei(s*.083+e*.017)*$s(e*.098)+.54*ei(s*.21+e*.056)+.31*ei(e*.17),r=(.22*ei(s*.31+e*.19)+.11*ei(e*.4)+ca(t,18,90)*(4.9+2.4*i)+n)*ca(t,1,9),o=2.55*no(-((s/11)**2+((e-1)/6.9)**2)),a=x0(s,e),c=2.9*(1-ca(a,.64,1.13)),l=(5.6+.45*i)*(1-ca(a,.12,.86));return(r+o)*ca(a,.91,1.3)-c-l}function b2(s,e){const t=new Ze;t.name="Valley",s.add(t),s.fog=new ir(13097706,26,167);const n=new Sr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new Pa(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=yp,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new Of;function r(te,M=!0){const ye=i.load("./summer/"+te+".png");return ye.wrapS=ye.wrapT=us,ye.anisotropy=4,M&&(ye.colorSpace=Mn),ye.repeat.set(72,72),ye}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new Ls(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),h=new ht,p=te=>te*(.4+.6*Math.abs(te/180));for(let te=0;te<u.count;te++){const M=p(u.getX(te)),ye=p(u.getZ(te)),I=M2(M,ye);u.setXYZ(te,M,I,ye),l.attributes.uv.setXY(te,M/360,ye/360);const Oe=.5+.23*ei(M*.34+ei(ye*.54))+.22*$s(ye*.41+M*.19)+.1*ei(M*1.6+ye*.83);h.setRGB(.62+.7*Oe,1.13+.32*Oe,.38+.19*Oe),h.multiplyScalar(.95+.13*ei(M*.19+$s(ye*.21))+.12*ei(ye*.092+M*.14)),h.toArray(f,3*te)}const x=te=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(te)*Math.abs(te)*256/360/(.2+Math.sqrt(.04+Math.abs(te)/300)))));function y(te,M){const ye=x(te)+x(M)*257,I=(te-u.getX(ye))/(u.getX(ye+1)-u.getX(ye)),Oe=(M-u.getZ(ye))/(u.getZ(ye+257)-u.getZ(ye));return I+Oe<=1?u.getY(ye)*(1-I-Oe)+u.getY(ye+1)*I+u.getY(ye+257)*Oe:u.getY(ye+258)*(I+Oe-1)+u.getY(ye+1)*(1-Oe)+u.getY(ye+257)*(1-I)}l.setAttribute("color",new cn(f,3)),l.computeVertexNormals();const m=new Pn({map:o,roughness:1,vertexColors:!0});m.onBeforeCompile=te=>{te.uniforms.reliefMap={value:a},te.uniforms.rockMap={value:c},te.vertexShader=`varying vec3 landPos; varying float slope;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 landPos=position; slope=1.-abs(normal.y);`),te.fragmentShader=`uniform sampler2D reliefMap; uniform sampler2D rockMap; varying vec3 landPos; varying float slope;
`+te.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      `)};const d=new st(l,m);d.receiveShadow=!0,d.name="Meadow",t.add(d);let w=1277;const _=()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296,v=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],R=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],b=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],E=[[-8,-7,.86],[12,-13,1.2]],C=[];for(let te=0;te<135;te++){const M=_()*Math.PI*2,ye=32+_()*79,I=ye*ei(M),Oe=ye*$s(M);if(x0(I,Oe)<1.15||Math.abs(I)<14&&Oe<0)continue;const Ge=I>13&&Oe<0||I<-47?R:v;te<58?Ge.push([I,Oe,3+_()*6]):b.push([I,Oe,.5+_()*2.6]),te%4===0&&E.push([I+2,Oe+1,1.2+_()])}for(const te of[.41,1.72,2.35,3.81,5.74])for(let M=0;M<12;M++){const ye=te+_()*.115;C.push([-14+23.4*$s(ye),-20+12.6*ei(ye),.4+_()*.67])}const A=Array.from({length:8},(te,M)=>[$s(M*Math.PI/8),ei(M*Math.PI/8)]);function T(te,M,ye){const I=te==="rock_c",Oe=te==="broad_a",Ge=ye.max.y-ye.min.y,S=ye.getCenter(new z),Ee=new An,H=[],ue=new z;for(const Ne of M){if(Ne.material.alphaTest)continue;const Me=Ne.geometry.attributes.position;for(let Ke=0;Ke<Me.count;Ke++)ue.fromBufferAttribute(Me,Ke).applyMatrix4(Ne.matrixWorld),!I&&ue.y<=ye.min.y+.125*Ge&&Ee.expandByPoint(ue),(I||ue.y<=ye.min.y+Ge*(Oe?.36:.155))&&H.push(ue.clone())}Ee.isEmpty()?S.y=ye.min.y:(Ee.getCenter(S),S.y=Ee.min.y);const pe=A.map(([Ne,Me])=>{let Ke=1/0,re=-1/0;for(const P of H){const J=P.x-S.x,he=P.z-S.z;if(!I&&!Oe&&J*J+he*he>(.05*Ge)**2)continue;const Ae=J*Ne+he*Me;Ke=Math.min(Ke,Ae),re=Math.max(re,Ae)}const N=Ge*.016;return[Ne,Me,Math.min(Ke,-N),Math.max(re,N)]});return{center:S,outline:pe}}const F=new Map,D=(te,M)=>te*256+M,U=6;function B(te){const{x:M,z:ye,r:I}=te,Oe=I+5;for(let Ge=Math.floor((M-Oe)/U);Ge<=Math.floor((M+Oe)/U);Ge++)for(let S=Math.floor((ye-Oe)/U);S<=Math.floor((ye+Oe)/U);S++){const Ee=D(Ge,S),H=F.get(Ee);H?H.push(te):F.set(Ee,[te])}}const q=(te,M)=>F.get(D(Math.floor(te/U),Math.floor(M/U)));function X(te,M,ye=-1/0,I){const Oe=q(te,M);if(!Oe)return!1;for(const Ge of Oe){if(ye>=Ge.top)continue;const S=te-Ge.x,Ee=M-Ge.z;if(S*S+Ee*Ee>(Ge.r+.28)**2)continue;let H=!0;for(const[ue,pe,Ne,Me]of Ge.planes){const Ke=S*ue+Ee*pe;if(Ke<Ne-.28||Ke>Me+.28){H=!1;break}}if(H)return!0}return!1}function Z(te,M,ye,I,Oe=!1){const Ge=q(te,M);if(!Ge)return!0;for(const{x:S,z:Ee,r:H}of Ge){const ue=S-te,pe=Ee-M;if(Oe){if(ue*ue+pe*pe<(H+.75)**2)return!1}else if(Math.abs(ue*I-pe*ye)<3.2+H&&Math.abs(ue*ye+pe*I-.4)<3.1+H)return!1}return!0}const K=[],oe=new z,fe=[];function ge(te){if(!(oe.distanceToSquared(te)<4)){oe.copy(te);for(const M of fe)M()}}const Ce=new p0;let Be=!1;const ae=new Set;function xe(te,M){const ye=M.map(()=>_()*Math.PI*2);Ce.load("./summer/"+te+".glb",({scene:I})=>{I.updateMatrixWorld(!0);const Oe=[],Ge=[],S=new An;if(I.traverse(re=>{if(!(re instanceof st))return;const N=re.material;if(Be){re.geometry.dispose(),N.map?.dispose(),N.dispose();return}if(ae.add(N),re.parent?.name==="lod1"||re.name==="lod1"){Ge.push(re);return}Oe.push(re),S.expandByObject(re)}),Be||S.isEmpty())return;const Ee=T(te,Oe,S),H=M.map(([re,N,P],J)=>{const he=P/(S.max.y-S.min.y),Ae=ye[J],we=ei(Ae),ze=$s(Ae),He=te==="rock_c",ve=te==="cattails",We=y(re,N)-P*(He?.43:ve?.083:.038),$=new sn;if($.scale.setScalar(he),$.rotation.y=Ae,$.position.set(re,We-Ee.center.y*he,N),$.translateX(-Ee.center.x*he),$.translateZ(-Ee.center.z*he),$.updateMatrix(),!ve){const de=Ee.outline.map(([Pe,Ue,je,Y])=>[Pe*ze+Ue*we,Ue*ze-Pe*we,je*he,Y*he]),G=Pe=>Math.max(-de[Pe][2],de[Pe][3]),ee=Wf(G(0),G(4)),ce=We+(S.max.y-Ee.center.y)*he;if(B({x:re,z:N,r:ee,top:ce,planes:de}),He||te==="broad_a"||te==="fir_c"){const Pe=ee+.42;K.push(new An(new z(re-Pe,We-.42,N-Pe),new z(re+Pe,ce+.42,N+Pe)))}}return $.matrix}),ue=new mt,pe=new Uint8Array(M.length);function Ne(re,N){const P=re.material;P.alphaTest&&(P.alphaTest=.65,P.alphaToCoverage=!1,P.color.setRGB(.46,.66,.31),P.metalness=0,P.roughness=1);const J=new Oi(re.geometry,P,M.length);return J.name=te,J.castShadow=J.receiveShadow=!0,t.add(J),()=>{J.count=0;for(let he=0;he<H.length;he++)pe[he]===N&&J.setMatrixAt(J.count++,ue.multiplyMatrices(H[he],re.matrixWorld));J.visible=J.count>0,J.instanceMatrix.needsUpdate=!0,J.computeBoundingSphere()}}const Me=[...Oe.map(re=>Ne(re,0)),...Ge.map(re=>Ne(re,1))];function Ke(re=!1){let N=re;if(Ge.length)for(let P=0;P<M.length;P++){const[J,he,Ae]=M[P],we=Xn.clamp(Ae*6,24,46)+(pe[P]?-3:3),ze=(J-oe.x)**2+(he-oe.z)**2>we*we?1:0;ze!==pe[P]&&(pe[P]=ze,N=!0)}if(N)for(const P of Me)P()}Ke(!0),Ge.length&&fe.push(Ke),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return xe("broad_a",v),xe("fir_c",R),xe("rock_c",b),xe("bush_a",E),xe("cattails",C),{ground:y,blocks:X,clearSite:Z,avoidance:K,update:ge,dispose(){Be=!0,s.remove(t),n.shadow.dispose(),t.traverse(te=>{te instanceof st&&te.geometry.dispose(),te instanceof Oi&&te.dispose()});for(const te of ae){for(const M of Object.values(te))M instanceof vn&&M.dispose();te.dispose()}for(const te of[m,o,a,c])te.dispose()}}}function w2(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new Rf(e,256,256,Zc);t.wrapS=t.wrapT=us,t.magFilter=t.minFilter=ci,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let h=i-o,p=r-a;h=h*h*(3-2*h),p=p*p*(3-2*p);const x=e[c+u]+h*(e[l+u]-e[c+u]),y=e[c+f]+h*(e[l+f]-e[c+f]);return(x+p*(y-x))/127.5-1}return{tile:t,noise:n}}function S2(s){const n=new Jt,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let h=0;h<896;h++){const p=h*Math.PI*2/896,x=a(p),y=-o(p),m=.86+.14*o(p*3)-c(a(5*p-.42+.46*a(p*9)))*.38,d=1+.21*a(7*p-.6)+.14*a(18*p);for(let w=0;w<=82;w++){const _=175+3.55*w,v=x*_,R=y*_,b=v+s(v*.014,R*.014)*11,E=R+s(R*.011,v*.011)*14;let C=0;for(let X=0,Z=.016,K=1;X<5;X++,Z*=2.14,K*=.48)C+=(.39-c(s(b*Z+3.6*X,E*Z+37)))*K;const A=36*d*f(-(((_-246)/45)**2)),T=122*m*f(-(((_-368)/61)**2)),F=u(1,w/10),D=(l(A,T)*(1+C*.41)+C*14)*F-8*(1-F)-48*l(0,1-w*.5),U=h*83+w;if(i[U*3]=v,i[U*3+1]=D,i[U*3+2]=R,w===82)continue;const B=(h+1)%896*83+w,q=(h*82+w)*6;r[q]=U,r[q+1]=B,r[q+2]=B+1,r[q+3]=B+1,r[q+4]=U+1,r[q+5]=U}}return n.setAttribute("position",new cn(i,3)),n.setIndex(new cn(r,1)),n.computeVertexNormals(),n}const E2=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,v0=`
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
`,T2=v0+`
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
`,A2=v0+`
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
`;function R2(s){const{tile:e,noise:t}=w2(),n={value:0};function i(a){return new Rn({uniforms:{field:{value:e},time:n},vertexShader:E2,fragmentShader:a})}const r=new st(new Po(900,36,18),i(T2));r.material.side=ti,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new st(S2(t),i(A2));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const xr=-.75;function C2(s,e,t){const n=new Nn,i=new sr(640,384,{type:e.extensions.has("EXT_color_buffer_float")?Ro:fs}),r=new mt,o={value:0},a={value:new z(0,0,-100)},c={value:0},l=new Rn({uniforms:{glitterTint:{value:new ht(16777215)},lakeTint:{value:new ht(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:yi,forceSinglePass:!0,vertexShader:`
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
    `}),u=new st(new Ls(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,xr,-20),s.add(u);const f=P2(s,o,a),h=new z;let p=!1,x=-1;const y=new mt,m=new z,d=new z,w=new mt,_=new An().setFromObject(u),v=new mt,R=new Ks,b=new zt,E=new zt,C=new z,A=new z(0,1,0),T=new Jc;let F=-1/0;function D(U){o.value=U,t.updateWorldMatrix(!0,!1);const B=h.x,q=h.z;h.setFromMatrixPosition(t.matrixWorld);const X=Math.max(.001,U-x),Z=Math.hypot(h.x-B,h.z-q)/X,K=xr-h.y,oe=u.visible&&Math.abs(h.x+14)<28&&Math.abs(h.z+20)<17,fe=oe&&K>0;oe&&p!==fe&&x>=0&&Z<30&&a.value.set(h.x,h.z,U);const ge=oe&&K>-.56&&K<.7&&Z<30;if(c.value=Xn.damp(c.value,ge?Math.min(Z*.42,1):0,4,X),x=U,p=fe,f.update(fe?K:0),!u.visible||fe){F=-1/0;return}const Ce=t.matrixWorld,Be=t.projectionMatrix;if(U>=F&&!e.shadowMap.needsUpdate&&v.equals(Be)){const ye=U-F;if(ye<.2&&y.equals(Ce)||ye<1/30-.001&&h.distanceToSquared(m)<1&&C.setFromMatrixColumn(Ce,2).dot(d)>.993)return}if(T.setFromProjectionMatrix(w.multiplyMatrices(Be,t.matrixWorldInverse)),!T.intersectsBox(_))return;n.position.copy(h),n.position.y=2*xr-n.position.y,n.up.setFromMatrixColumn(Ce,1).reflect(A).negate(),C.setFromMatrixColumn(Ce,2).negate().reflect(A),n.lookAt(C.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(Be),R.set(A,-xr).applyMatrix4(n.matrixWorldInverse),b.set(R.normal.x,R.normal.y,R.normal.z,R.constant),E.set(Math.sign(b.x),Math.sign(b.y),1,1).applyMatrix4(t.projectionMatrixInverse);const ae=b.dot(E);if(ae<=1e-4)return;b.multiplyScalar(2/ae);const xe=n.projectionMatrix.elements;xe[2]=b.x,xe[6]=b.y,xe[10]=b.z+1,xe[14]=b.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const te=e.getRenderTarget(),M=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),y.copy(Ce),v.copy(Be),m.copy(h),d.setFromMatrixColumn(Ce,2),r.multiplyMatrices(Be,n.matrixWorldInverse),F=U}finally{e.setRenderTarget(te),e.shadowMap.autoUpdate=M,u.visible=!0}}return{level:xr,update:D,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function P2(s,e,t){const n=new Ze;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:xr}},transparent:!0,depthWrite:!1,blending:ba},o=new ir(1669245,.2,20);o.name="Water";const a=new ht(1669245),c=new ht(405582);let l=null;const u=new Rn({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `});let f;const h=new Rn({...r,vertexShader:`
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
    `}),p=new Oi(new Fi(.48,1.05,10,12,1,!0),h,48);let x=145;const y=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,m=new mt;for(let b=0;b<p.count;b++){const E=y()*Math.PI*2,C=Math.sqrt(y()),A=.25+y()*1.25;p.setMatrixAt(b,m.makeScale(A,1,A).setPosition(-15+22*C*Math.cos(E),xr-5,-23+12*C*Math.sin(E)))}p.frustumCulled=!1,n.add(p);const d=new Jt,w=new Float32Array(720*3);for(let b=0;b<w.length;b++)w[b]=y();d.setAttribute("position",new cn(w,3));const _=new Rn({...r,vertexShader:`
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
    `}),v=new If(d,_);v.frustumCulled=!1,n.add(v);function R(b){if(b<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,b/7.2)),o.far=Math.max(10,20-b*1.65),n.visible=!0;const E=s.getObjectByName("Meadow");E instanceof st?(f||(f=new st(E.geometry,u),n.add(f)),f.geometry=E.geometry,f.visible=E.visible):f&&(f.visible=!1)}return{update:R,dispose(){R(0),n.removeFromParent(),p.dispose(),p.geometry.dispose(),d.dispose();for(const b of[u,h,_])b.dispose()}}}const Ao=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},ap={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},L2=Xn.clamp,cp=s=>s.toFixed(2)+"s";function I2(s,e,t,n,i,r){const o=new Ze;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new Na(.24),c=new Ua(.95,1,48).rotateX(-Math.PI/2),l=new bn({color:16772523,toneMapped:!1}),u=new bn({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:yi}),f=document.createElement("canvas");f.width=f.height=64;const h=f.getContext("2d"),p=h.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,245,187,.95)"),p.addColorStop(.27,"rgba(255,188,88,.63)"),p.addColorStop(1,"rgba(255,145,40,0)"),h.fillStyle=p,h.fillRect(0,0,64,64);const x=new of(f);x.colorSpace=Mn;const y=new qp({map:x,depthWrite:!1,blending:ba,toneMapped:!1}),m=[1,.52].map(ue=>{const pe=new Ze,Ne=new st(a,l);Ne.scale.set(ue,ue*1.48,ue);const Me=new Ag(y),Ke=new st(c,u);return Ke.position.y=.07,Ke.visible=ue===1,pe.add(Ne,Me,Ke),pe.visible=!1,o.add(pe),{beacon:pe,jewel:Ne,glow:Me,ring:Ke,size:ue}}),d=new st(a,l);d.scale.set(.7,1.15,.7),d.visible=!1,o.add(d);const w=new Oi(a,l,14),_=new sn;w.frustumCulled=!1,w.visible=!1,o.add(w);let v=1;function R(ue){if(w.visible){if(v+=ue,v>=.64){w.visible=!1;return}for(let pe=0;pe<w.count;pe++){const Ne=pe*2.4,Me=(.36+2.2*v)*(.86+.26*Math.sin(pe));_.position.set(Math.cos(Ne)*Me,.85+v*(3.4+Math.sin(pe*5))-7*v*v,Math.sin(Ne)*Me),_.rotation.set(v*5,Ne,v*3),_.scale.setScalar((.64-v)*.46),_.updateMatrix(),w.setMatrixAt(pe,_.matrix)}w.instanceMatrix.needsUpdate=!0}}const b=document.createElement("div");b.hidden=!0,b.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(b);function E(ue,pe="#ffe3a4"){b.hidden!==!ue&&(b.hidden=!ue),b.textContent!==ue&&(b.textContent=ue),b.dataset.accent!==pe&&(b.dataset.accent=pe,b.style.color=pe)}let C="ready",A="sprint",T=!0,F=34,D=F,U=0,B=0,q=0,X=0,Z=0,K=!1,oe=0,fe=!1,ge=0;const Ce=()=>"summer.rowing.v1."+A;function Be(){try{const ue=Number(Ao.getItem(Ce()));oe=ue>0&&ue<=120?ue:0}catch{oe=0}}Be();function ae(){C==="rowing"&&i?.finishChallenge(),C="ready",D=F,B=U=X=q=Z=ge=0,K=fe=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),m.forEach(ue=>{ue.beacon.visible=!1}),w.visible=d.visible=!1,b.hidden=!0}function xe(ue){const pe=ue&&typeof ue=="object"?ue:void 0,Ne=pe?.route==="slalom"||pe?.route==="circuit"?pe.route:"sprint",Me=pe?.seconds,Ke=typeof Me=="number"&&Number.isFinite(Me)?L2(Me,3,120):34;(A!==Ne||T!==(ue!==!1))&&(A=Ne,T=ue!==!1,ae(),Be()),Ke!==F&&(D=Math.max(0,D+Ke-F),F=Ke)}function te(){C="rowing",e.setAttribute("data-rowing",""),B=U=q=0,D=F,n.setSparkBoost(0),i?.startChallenge()}function M(ue){const pe=r?.location();return T&&!!pe&&n.available()&&!n.isAboard()&&!n.canBoard(ue)&&ue.y>=t-.3&&ue.distanceToSquared(pe)<=3.5**2}function ye(ue){return C==="rowing"||!M(ue)?!1:(te(),Z=3,!0)}function I(ue){if(C=ue,e.removeAttribute("data-rowing"),X=6,i?.finishChallenge(),K=ue==="success"&&U>0&&(!oe||U<oe),K){oe=U;try{Ao.setItem(Ce(),String(oe))}catch{}}ue==="timeout"&&n.setSparkBoost(0)}const Oe=new AbortController,{signal:Ge}=Oe;function S(){if(!(!T||!n.available()||!n.isAboard())){if(!n.relaunch()){ge=2;return}ae()}}window.addEventListener("summer:restart",ae,{signal:Ge}),window.addEventListener("keydown",ue=>{ue.code!=="KeyR"||ue.repeat||ue.isComposing||ue.ctrlKey||ue.altKey||ue.metaKey||ue.defaultPrevented||ue.target instanceof HTMLElement&&ue.target.matches("input,textarea,[contenteditable=true]")||S()},{signal:Ge}),window.addEventListener("summer:walk",ue=>{const pe=ue.detail;pe?.code==="KeyR"&&pe.down&&pe.captured!==!1&&S()},{signal:Ge});function Ee(ue,pe,Ne,Me,Ke){if(xe(Ke),!T)return;const re=n.isAboard(),N=n.available()&&!document.hidden;re&&!fe&&(Z=4),e.hasAttribute("data-rowing")!==(C==="rowing")&&e.toggleAttribute("data-rowing",C==="rowing"),fe=re,C==="rowing"&&i?.syncChallenge?.(1-D/F);const P=!!Ke&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),J=N?pe:0,he=N&&M(Me),Ae=r?.location(),we=!re&&(C==="rowing"||P),ze=we||!Ae;d.visible=!re&&!n.canBoard(Me)&&(we||N&&(!!Ae||Me.z<-3)),d.visible&&(ze?d.position.fromArray(n.state().position):d.position.copy(Ae),d.position.y+=(ze?1.36:2.15)+.12*Math.sin(ue*3),d.rotation.y=ue*2);const He=ap[A],ve=He[B];if(Z=Math.max(0,Z-J),ge=Math.max(0,ge-J),q=Math.max(0,q-J),C==="rowing"&&(D=Math.max(0,D-J),B>0&&(U+=J),D||I("timeout")),N&&re&&ve&&(C==="ready"||C==="rowing")&&Math.hypot(Me.x-ve[0],Me.z-ve[1])<1.55){C==="ready"&&te(),B++,q=.75,n.setSparkBoost(Math.min(B,4)*.75);const We=B===He.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:B,final:We}})),w.position.set(ve[0],t,ve[1]),w.visible=!0,v=0,We&&I("success")}if(R(pe),m.forEach(({beacon:We,jewel:$,glow:de,ring:G,size:ee},ce)=>{const Pe=He[B+ce];if(We.visible=!!Pe&&(C==="ready"&&(re||P)||C==="rowing"),!We.visible)return;We.position.set(Pe[0],t,Pe[1]);const Ue=Math.sin(ue*4+ce*1.5);$.position.y=de.position.y=1.12+.16*Ue,$.rotation.set(.23*Math.sin(ue),ue*2,0),de.scale.setScalar((2.3+.25*Ue)*ee),G.scale.setScalar(1.39+.13*Ue)}),!N){b.hidden=!0;return}if(ge)return E("Clear the launch spot to retry","#ffc1a5");if(C==="success"||C==="timeout")if(X-=pe,X<=0)ae();else{const We=re?"   ·   R to retry":he?"   ·   E to retry":"";return C==="timeout"?E("Time’s up"+We,"#ffc1a5"):E((K?"Personal best   ":"Finished   ")+cp(U)+We,"#baffcf")}if(C==="rowing"){let We="";if(!re)We=n.canBoard(Me)?"":"Reach the boat";else{const[$,de]=He[B],G=n.state().heading,ee=Math.atan2(Me.x-$,Me.z-de)-G,ce=Math.atan2(Math.sin(ee),Math.cos(ee));We=Math.abs(ce)>.51?ce>0?"← Left":"Right →":q?"Boost":""}return E([B+" / "+He.length,Math.ceil(D)+"s",We].filter(Boolean).join("   ·   "),D<=6?"#ffc1a5":"#ffe3a4")}if(he)return E("E   ·   Start the rowing challenge");if(re&&Z)return E("Row through the gold spark"+(oe?"   ·   Best "+cp(oe):""));E("")}function H(){return{phase:C,route:A,seconds:F,remaining:D,elapsed:U,collected:B,feedback:q,resultTime:X,showIntro:Z,wasAboard:fe,record:K}}return{collision:!1,talk:ye,update:Ee,reset:ae,snapshot:H,state:()=>({phase:C,route:A,enabled:T,collected:B,total:ap[A].length,remaining:D,elapsed:U,best:oe}),restore(ue){C=ue.phase,A=ue.route??"sprint",F=ue.seconds??34,D=ue.remaining??F,U=ue.elapsed??0,B=ue.collected,q=ue.feedback,X=ue.resultTime,Z=ue.showIntro,fe=ue.wasAboard??n.isAboard(),K=ue.record??!1,Be(),w.visible=d.visible=!1,m.forEach(pe=>{pe.beacon.visible=!1}),e.toggleAttribute("data-rowing",C==="rowing"),C==="rowing"?(i?.syncChallenge?.(1-D/F),n.setSparkBoost(Math.min(B,4)*.75)):i?.finishChallenge()},dispose(){Oe.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),b.remove(),w.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),y.dispose(),x.dispose()}}}const Xf={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},hu=["base","walls","wood","roof"],D2=new Of;function N2(s){const[e,t,n]=Xf[s],i=new zt(1,1,1,0),r=new ht(t);let o=2;function a(u){const f=D2.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=Mn),f.wrapS=f.wrapT=us,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const lp=new Map;function La(s){const e=lp.get(s)??N2(s);return lp.set(s,e),e}function U2(s,e=16777215){const t=La(s),n=new Pn({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new $e(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Ct.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const Gc={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function F2(){Gc.cottage.forEach(La);const s=setTimeout(()=>Object.keys(Xf).forEach(La),1200);return()=>clearTimeout(s)}const du=new WeakMap;function O2(s,e="cottage",t,n){const r=(Object.hasOwn(Gc,e)?Gc[e]:Gc.cottage).map((c,l)=>{const u=t?.[hu[l]];return La(u&&Object.hasOwn(Xf,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=du.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new ht)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[hu[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new zt(c.roughness,c.metal,c.relief,u))}),!du.has(s)&&(du.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";hu.forEach((h,p)=>{l+=`uniform sampler2D base${p}, relief${p};
        uniform vec4 average${p}, tile${p};
`,u+=`if (abs(vFinish - ${p+1}.) < .5) {
        vec4 info = average${p}, tile = tile${p};
        vec3 texel = texture2D(base${p}, vMeters).rgb;
        vec3 shape = texture2D(relief${p}, vMeters).rgb;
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
      `)})}const la=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function k2(s,e,t,n,i){const r=new Ze;r.name="Rowboat";const o=new z(1.9,e,-12.6),a=1.25;for(let $=0;$<10&&!Me(o.x,o.z,a,!0);$++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=La("planks"),u=new Pn({map:c,color:2262916,roughness:.7}),f=new Pn({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),h=new Pn({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),p=new Pn({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),x=new Pn({color:"#e1cc9b",map:c,roughness:.75}),y=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],m=[];for(const[$,de,G,ee]of y)for(const[ce,Pe]of la)m.push(ce*$,G+ee*(Math.abs(Pe)/1.86)**2,Pe*de);const d=new Jt,w=[],_=[],v=la.length,R=[0];for(let $=0;$<v;$++){const[de,G]=la[$],[ee,ce]=la[($+1)%v];R.push(R[$]+Math.hypot(ee-de,ce-G))}const b=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[$,de]of[0,0,4,0,1,1,1,2].entries()){const G=w.length;for(let ee=0;ee<v;ee++){const ce=$*v+ee,Pe=$*v+(ee+1)%v;w.push(ce,ce+v,Pe+v,ce,Pe+v,Pe);const Ue=4*R[ee]/R[v],je=4*R[ee+1]/R[v],Y=b[$],De=b[$+1];_.push(Ue,Y,Ue,De,je,De,Ue,Y,je,De,je,Y)}d.addGroup(G,w.length-G,de)}for(const[$,de,G]of[[0,-.3,0],[y.length-1,.105,3]]){const ee=m.length/3;m.push(0,de,0);const ce=w.length;for(let Pe=0;Pe<v;Pe++){const Ue=$*v+Pe,je=$*v+(Pe+1)%v;$===0?w.push(ee,Ue,je):w.push(ee,je,Ue)}for(const Pe of w.slice(ce))_.push(m[3*Pe+2]/1.9,m[3*Pe]/.42);d.addGroup(ce,w.length-ce,G)}d.setAttribute("position",new Bt(m,3)),d.setIndex(w),d.computeVertexNormals();const E=d.toNonIndexed();E.setAttribute("uv",new Bt(_,2));const C=[u,f,h,p,x],A=new st(E,C);A.name="Painted hull",r.add(A);const T=[];function F($,de,G,ee,ce,Pe,Ue,je=r){const Y=new Is(ce,Pe,Ue),{position:De,normal:me,uv:Re}=Y.attributes,Xe=ce>Ue;for(let ot=0;ot<De.count;ot++){const St=Xe?De.getX(ot):De.getZ(ot),Vt=Xe?De.getZ(ot):De.getX(ot),Tt=De.getY(ot),vt=Math.abs(Xe?me.getX(ot):me.getZ(ot))>.5,Dt=Math.abs(me.getY(ot))<.5;Re.setXY(ot,(vt?Vt:St)/1.8+de*1.7+ee*.48,(Dt?Tt+Vt:Vt)/.37+de*2.1+ee*.65)}T.push(Y);const qe=new st(Y,$);qe.position.set(de,G,ee),je.add(qe)}for(const[$,de,G]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])F(h,0,.245,$,de,.045,G*.65),F(p,0,.3,$,de,.074,G);for(const[$,de]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])F(f,$,.12,-.015,.148,.033,de);const D=new nl;D.moveTo(.68,-.027),D.lineTo(.91,-.081),D.quadraticCurveTo(1.35,-.13,1.43,-.089),D.quadraticCurveTo(1.48,0,1.43,.089),D.quadraticCurveTo(1.35,.13,.91,.081),D.lineTo(.68,.027),D.closePath();const U=new Da(D,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),B=new Fi(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const $ of[U,B]){const{position:de,uv:G}=$.attributes;for(let ee=0;ee<de.count;ee++)G.setXY(ee,de.getX(ee)/1.8+.22,$===B?G.getX(ee)*.32:de.getZ(ee)/.37+.25)}const q=[-1,1].map($=>{const de=new Ze;de.name="Oar",de.rotation.order="YXZ";const G=new st(B,h);return G.position.x=.12,de.add(G,new st(U,f)),r.add(de),F(h,$*.755,.451,.09,.087,.052,.17),{pivot:de,side:$}}),X=new AbortController,{signal:Z}=X,K=document.createElement("div");K.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",K.hidden=!0,t.append(K),s.add(r);let oe="";function fe($){if($!==oe&&(oe=$,K.hidden=!$,!!$)){K.style.bottom=ge?"10px":"54px",K.replaceChildren();for(const de of $.split("|")){const[G,ee]=de.split(":"),ce=document.createElement("kbd");ce.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",K.childNodes.length&&(ce.style.marginLeft="12px"),ce.textContent=G,K.append(ce,ee)}}}let ge=!1,Ce=0,Be=0,ae=0,xe=0,te=0,M=!1,ye=!1,I=!1,Oe=!1,Ge=0,S=0;const Ee=()=>M&&!ye&&!I&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",$=>{const de=$.detail;ye=!!de?.underwater,I=!!de?.flying},{signal:Z});function H($){return!ge&&!I&&!ye&&Math.hypot($.x-r.position.x,$.z-r.position.z)<=2.85&&Math.abs($.y-e)<1.65}function ue($,de){const G=$-r.position.x,ee=de-r.position.z;if(G*G+ee*ee>5)return!1;const ce=Math.cos(r.rotation.y),Pe=Math.sin(r.rotation.y),Ue=G*ce-ee*Pe,je=G*Pe+ee*ce,Y=je-Xn.clamp(je,-1.02,.72);return Ue*Ue+Y*Y<1.07*1.07}const pe=new z;function Ne($){if(!ge)return!1;let de=!1,G=!1;e:for(let ee=1.32;ee<2.85;ee+=.24)for(let ce=0;ce<18;ce++){const Pe=r.rotation.y+ce*Math.PI/9,Ue=r.position.x+Math.cos(Pe)*ee,je=r.position.z-Math.sin(Pe)*ee,Y=n(Ue,je);if(!(ue(Ue,je)||Y>e+1.1||i(Ue,je,Math.max(Y,e-1.3),1.62))){if(Y>=e){$.set(Ue,Y,je),G=!0;break e}de||(pe.set(Ue,Math.max(Y,e-1.3),je),de=!0)}}return!G&&!de?!1:(G||$.copy(pe),ge=!1,t.removeAttribute("data-riding"),Ce=Be=xe=te=0,!0)}function Me($,de,G,ee=!1){const ce=Math.sin(G),Pe=Math.cos(G);for(const[Ue,je]of la){const Y=$+.8*(Ue*Pe+je*ce),De=de+.8*(je*Pe-Ue*ce);if(n(Y,De)>=e-.23||!ee&&i(Y,De,e-.3,1.6))return!1}return!0}function Ke($){const{position:de,interact:G,throttle:ee,steer:ce,dt:Pe}=$;if(M=$.active,Oe=H(de),G&&Ee()){if(Oe)ge=!0,t.setAttribute("data-riding","");else if(ge){if(Ne(de))return;Ge=2}}if(ge){if(Ee()){te=ce,xe=Xn.damp(xe,Math.max(Math.abs(ee),Math.abs(ce)*.7),6,Pe);const Ue=(5.4+.55*Be)*xe,je=ae;ae+=Pe*(ee<0?-1:1)*Ue;const Y=ce?Math.PI:2*Math.PI;xe>.28&&Math.floor(je/Y)!==Math.floor(ae/Y)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:xe})),Ce=Xn.damp(Ce,ee*(ee<0?2.05:3.8+Be),2.2,Pe);const De=r.rotation.y-ce*(1.1+Math.abs(Ce)*.14)*Pe,me=r.position.x-Math.sin(De)*Ce*Pe,Re=r.position.z-Math.cos(De)*Ce*Pe;(Math.abs(Ce)>.002||ce)&&(Me(me,Re,De)?(r.position.x=me,r.position.z=Re,r.rotation.y=De,S=0):(ee>0&&(S=1.25),Ce=0,ce&&Me(r.position.x,r.position.z,De)&&(r.rotation.y=De)))}else Ce=te=xe=0;return Ge=Math.max(0,Ge-Pe),S=Math.max(0,S-Pe),de.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const re=new Ua(.84,1,18).rotateX(-Math.PI/2),N=new bn({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),P=new Oi(re,N,40);P.frustumCulled=!1,P.count=0,s.add(P);const J=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),he=new sn;let Ae=0,we=0,ze=0;function He($){const de=Xn.clamp($-ze,0,.1);if(ze=$,ge&&xe>.15&&$-we>.064){we=$;const ee=Math.sin(r.rotation.y),ce=Math.cos(r.rotation.y);for(const{pivot:Pe,side:Ue}of q){const je=Pe.rotation.z<-.29,Y=Ue*(je?1.94:.61),De=je?-.32*Math.sin(ae):1.3,me=J[Ae++%J.length];me.x=r.position.x+Y*ce+De*ee,me.z=r.position.z-Y*ee+De*ce,me.dx=ce*Ue*.38+ee*Ce*.12,me.dz=-ee*Ue*.38+ce*Ce*.12,me.age=0}}let G=0;for(const ee of J){if(ee.age>=1.2)continue;ee.age+=de;const ce=Math.min(1,ee.age/1.2);he.position.set(ee.x+ee.dx*ce,e+.045,ee.z+ee.dz*ce),he.scale.setScalar((.055+ce*.72)*(1-ce)),he.updateMatrix(),P.setMatrixAt(G++,he.matrix)}P.count=G,P.visible=G>0,G&&(P.instanceMatrix.needsUpdate=!0)}function ve(){ge=Oe=!1,r.position.copy(o),r.rotation.y=a,Ce=Be=xe=ae=te=Ge=S=0;for(const $ of J)$.age=2;P.count=0,P.visible=!1,t.removeAttribute("data-riding"),fe("")}function We(){if(!ge||!Ee())return!1;const $=Math.sin(a),de=Math.cos(a);for(let G=0;G<=8;G++){const ee=o.x-G*.45*$,ce=o.z-G*.45*de;if(Me(ee,ce,a))return ve(),r.position.set(ee,e,ce),ge=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",ve,{signal:Z}),{control:Ke,canBoard:H,disembark:Ne,reset:ve,available:Ee,relaunch:We,blocks:($,de,G=e,ee=1.62)=>!ge&&G+ee>e-.49&&G<e+.58&&ue($,de),isAboard:()=>ge,setSparkBoost($){Be=$},snapshot:()=>({aboard:ge,position:r.position.clone(),heading:r.rotation.y,speed:Ce,stroke:ae,effort:xe,steer:te,sparkBoost:Be,underwater:ye,flying:I}),restore($){for(const de of J)de.age=2;P.count=0,P.visible=!1,Ge=S=0,r.position.copy($.position),r.rotation.y=$.heading,t.toggleAttribute("data-riding",$.aboard),{aboard:ge,speed:Ce,stroke:ae,effort:xe,steer:te,sparkBoost:Be=0,underwater:ye=!1,flying:I=!1}=$},state:()=>({aboard:ge,position:r.position.toArray(),heading:r.rotation.y}),update($,de=!1){t.hasAttribute("data-riding")!==ge&&t.toggleAttribute("data-riding",ge),Ee()?fe(ge?Ge?"S:Back into open water":S?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(de||t.clientWidth<410?"":"|Tab:Chat"):Oe?"E:Board rowboat":""):fe(""),r.position.y=e+.025*Math.sin($*1.35),r.rotation.x=.017*Math.sin($*1.1+.4),r.rotation.z=.024*Math.sin($*1.48)-(ge?te*xe*.022:0);for(const{pivot:G,side:ee}of q)if(ge){const ce=ae+(ee*te>0?Math.PI:0);G.position.set(ee*.766,.47,.09),G.rotation.y=(ee<0?Math.PI:0)+ee*Math.sin(ce)*xe*.58,G.rotation.z=-.14-Math.cos(ce)*xe*.3}else G.position.set(ee*.415,.378,.61),G.rotation.y=Math.PI/2,G.rotation.z=0;He($)},dispose(){X.abort(),t.removeAttribute("data-riding"),s.remove(r,P),re.dispose(),N.dispose(),P.dispose(),d.dispose(),K.remove(),E.dispose();for(const $ of T)$.dispose();U.dispose(),B.dispose();for(const $ of C)$.dispose()}}}const z2=`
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
`,B2=`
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
`;function H2(s,e){const t={value:0},n=new Rn({vertexShader:z2,fragmentShader:B2,side:yi,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,h=r()*2*Math.PI,p=Math.cos(h)*f,x=Math.sin(h)*f,y=r(),m=2+Math.floor(r()*6);for(let d=0;d<m;d++){const w=p+r()-.5,_=x+r()-.5,v=e(w,_);v<-.15||Math.hypot(e(w+.2,_)-v,e(w,_+.2)-v)>.095||o.push(w,v-.06,_,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?y:r())}}const a=new L1;a.setAttribute("position",new Bt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new G1(new Float32Array(o),8);a.setAttribute("root",new br(c,4,0)),a.setAttribute("tilt",new br(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new Ji(new z,35);const l=new st(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const Dc=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],V2=`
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
`,G2=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function W2(s,e){const t=e.parentElement,n=new AbortController,i=new zt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function h(R,b,E){const C=s.getObjectByName(R);if(!(C instanceof st)||r.has(C))return;const A=C.material;if(!(A instanceof Rn))return;const T=A.fragmentShader,F="#include <colorspace_fragment>";if(!T.includes(E)||!T.includes(F))return;A.uniforms.summerSky={value:i};const D=`uniform vec4 summerSky;
`+T.replace(F,b+`
`+F);A.fragmentShader=D,A.needsUpdate=!0,r.set(C,()=>{A.fragmentShader===D&&(A.fragmentShader=T,delete A.uniforms.summerSky,A.needsUpdate=!0)})}function p(){for(const[R,b]of r)R.parent||(b(),r.delete(R));h("Clouds",V2,"float cover = smoothstep"),h("High country",G2,"vec3 mist = mix"),h("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function x(){const R=s.getObjectByName("Valley"),b=R?.children.find(A=>A instanceof Sr),E=R?.children.find(A=>A instanceof Pa);if(!(b instanceof Sr&&E instanceof Pa))return;const C={lamp:b.color.clone(),power:b.intensity,high:E.color.clone(),low:E.groundColor.clone(),fill:E.intensity};return{group:R,apply(A){const T=Dc[A],F=T.id==="day"?C:T;b.color.set(F.lamp),b.intensity=F.power,E.color.set(F.high),E.groundColor.set(F.low),E.intensity=F.fill}}}let y,m,d;function w(R){if(f&&(p(),y?.group?.parent||(y=x())),s.fog instanceof ir&&s.fog.name!=="Water"&&s.fog!==m&&(m=s.fog,d={fog:m.color.clone(),near:m.near,far:m.far},c=-1),c===R)return;const b=Dc[R];y?.apply(R);const E=b.id==="day"?d:b;m&&E&&(m.color.set(E.fog),m.near=E.near,m.far=E.far);const C=s.getObjectByName("Lake");if(C instanceof st&&C.material instanceof Rn){const A=C.material.uniforms;A.glitterTint?.value.set(b.glitter),A.lakeTint?.value.set(b.water)}i.set(0,0,0,0).setComponent(R,1),c=R}function _(){}const v=R=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(R.child.name)&&(f=!0)};return s.addEventListener("childadded",v),s.addEventListener("childremoved",v),window.addEventListener("blur",_,{signal:n.signal}),window.addEventListener("summer:walk",R=>{const{code:b,down:E,captured:C}=R.detail??{};if(C===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(R,b){o=R;const E=Math.max(0,Dc.findIndex(C=>C.id===b));(E!==a||E===l||performance.now()>u)&&(l=-1),a=E,w(l>=0?l:a)},state:()=>Dc[a].id,dispose(){n.abort(),s.removeEventListener("childadded",v),s.removeEventListener("childremoved",v),c>0&&w(0);for(const R of r.values())R();r.clear()}}}const{sin:pu,cos:X2,PI:mu,hypot:q2}=Math,up=30;function Y2(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=fp(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=fp(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function fp(s,e,t,n){const i=new Ze;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((re,N)=>new z(re,up,30-N*21)),o=r.length-1,a=new Pn({color:6903148,flatShading:!0}),c=new Pn({color:8761973,flatShading:!0}),l=new bn({color:16764248}),u=new bn({color:16775900}),f=new bn({color:5893628}),h=new Na(1),p=new po(1,.018,5,40),x=new Fi(1,1.04,.42,12),y=new Fi(1,.5,2.6,12),m=new Ze,d=[4.9,4.8,4.45,4,3.7,3.35];for(const[re,N]of r.entries()){const P=new Ze,J=d[re];P.position.copy(N);const he=new st(y,a),Ae=new st(x,c);Ae.position.y=-.21,Ae.scale.set(J,1,J),he.position.y=-1.72,he.scale.set(J*1.04,1,J*1.04);const we=new st(p,re===o?l:u);we.scale.setScalar(J*.89),we.rotation.x=mu/2,P.add(he,Ae,we);for(let ze=0;ze<8;ze++){const He=ze*mu/4,ve=new st(h,ze%4===0?f:a);ve.position.set(X2(He)*J*.45,-2.5,pu(He)*J*.45),ve.scale.set(1.24,2+.8*pu(re*19+ze*4),1.24),P.add(ve)}i.add(P)}const w=new st(h,l),_=new st(p,u);w.scale.set(.48,.95,.48),_.scale.setScalar(1.08),m.add(w,_);const v=new st(p,f);v.rotation.x=mu/2;const R=new st(new Fi(.044,.024,1,6),f),b=new z(0,1,0),E=new z;i.add(m,v,R),s.add(i);const C=t.parentElement,A=document.createElement("div");A.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",C.append(A);const T=new AbortController,F={signal:T.signal};let D="available",U=!1,B=0,q=0,X,Z=0,K=!1,oe=0,fe=!1;const ge="summer.swing.relay.v1";try{oe=Number(Ao.getItem(ge))||0}catch{}const Ce=r[0].clone(),Be=Ce.clone(),ae=Ce.clone();let xe=0,te=0,M=0,ye=0,I=1;const Oe=()=>n.riding()||C.hasAttribute("data-rowing")||C.hasAttribute("data-hand")||C.hasAttribute("data-direction"),Ge=re=>re.toFixed(2)+"s";function S(){if(X){const re=n.snapshot();n.restore({...X,nativeCapture:re.nativeCapture,keys:[],playing:re.playing}),X=void 0}D="available",K=!1,C.removeAttribute("data-swing"),R.visible=!1}function Ee(){if(D=B===o?"finished":"ready",Z=0,B===o){if(fe=!oe||q<oe,fe){oe=q;try{Ao.setItem(ge,String(oe))}catch{}}return}Be.copy(Ce),ae.subVectors(r[B+1],Be),I=ae.length()/21.5,ae.normalize(),m.position.copy(Be).addScaledVector(ae,9*I),m.position.y+=7+1.25,v.position.copy(r[B+1]),v.position.y+=.1}function H(){X??=n.snapshot(),B=0,q=0,K=!1,Ce.copy(r[0]),C.setAttribute("data-swing",""),Ee();const re=n.snapshot(),N=Math.atan2(-ae.x,-ae.z);n.restore({...re,yaw:N,targetYaw:N,pitch:-.12,targetPitch:-.12})}function ue(re,N){if(re==="KeyQ"&&!N){K=!1;return}if(!(!N||!n.captured()&&!U||Oe())){if(re==="KeyR"&&X){H();return}re!=="KeyQ"||K||(D==="available"&&H(),K=!0,D==="ready"&&(D="tethered",xe=te=ye=Z=0,M=7))}}window.addEventListener("summer:walk",re=>{const N=re.detail;N?.captured===!1&&(K=!1),N?.code==="KeyB"&&N.down&&!U&&S(),N?.code&&ue(N.code,N.down)},F),window.addEventListener("keydown",re=>{!re.repeat&&!re.isComposing&&!re.ctrlKey&&!re.metaKey&&!re.altKey&&!re.defaultPrevented&&!(re.target instanceof HTMLElement&&re.target.matches("input,textarea,[contenteditable=true]"))&&ue(re.code,!0)},F),window.addEventListener("keyup",re=>ue(re.code,!1),F),window.addEventListener("blur",()=>{K=!1},F),window.addEventListener("summer:restart",()=>{X=void 0,S(),U&&H()},F);function pe(re){if(Z+=re,D==="missed"){Z>.53&&(Ce.copy(r[B]),Ee());return}if(D!=="tethered"&&D!=="coasting")return;D==="tethered"&&!K&&(D="coasting",ye+=4.6,M+=1.2);const N=9-xe,P=7-te,J=q2(N,P)||.001,he=(N*M+P*ye)/J,Ae=D==="tethered"&&J>9.4?Math.max(0,65*(J-9.4)-5*he):0;M+=re*Ae*N/J,ye+=re*(Ae*P/J-16),xe+=M*re;const we=te;te+=ye*re,Ce.copy(Be).addScaledVector(ae,xe*I),Ce.y+=te,D==="coasting"&&we>=0&&te<=0&&Math.abs(21.5-xe)*I<d[B+1]*.92?(Ce.y=up,B++,Ee()):(te<-7||Z>3.35||xe>27)&&(D="missed",Z=0)}function Ne(re,N){U!==N&&(U=N,S(),N&&!Oe()&&H()),X&&Oe()&&S();const P=U||n.captured();if(!!X&&P){D!=="finished"&&(B>0||D!=="ready")&&(q+=re);const ze=Math.ceil(re*120);for(let He=0;He<ze;He++)pe(re/ze)}if(X){const ze=n.snapshot();n.restore({...ze,position:Ce.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const he=D==="tethered"&&Z>=1.09&&Z<1.87;if(w.rotation.y+=re*2,m.visible=v.visible=!!X&&D!=="finished",v.scale.setScalar((d[B+1]??1)*(.62+.06*pu(6*Z))),R.visible=D==="tethered",R.visible&&(E.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),R.position.lerpVectors(E,m.position,.5),E.subVectors(m.position,E),R.scale.y=E.length(),R.quaternion.setFromUnitVectors(b,E.normalize()),R.material=he?l:f),A.hidden=!P||Oe(),A.hidden)return;const Ae=D==="available"?"Hold Q to swing across the sky islands":D==="finished"?(fe?"Personal best  ":"Finished  ")+Ge(q)+"   ·   R to retry":D==="missed"?"Missed   ·   Back to the last island":D==="tethered"?he?"Release Q now":Z<1.09?"Hold Q…":"Too late":D==="coasting"?"Coasting":"Hold Q to swing";A.style.color=he?"#ffe388":"#fff";const we=X&&D!=="finished"?B+" / "+o+"   ·   "+Ae+"   ·   "+Ge(q):Ae;A.textContent!==we&&(A.textContent=we)}function Me(){if(X)return{home:X,phase:D,index:B,elapsed:q,age:Z,record:fe,horizontal:xe,vertical:te,vx:M,vy:ye,start:Be.clone(),position:Ce.clone()}}function Ke(re){X=re.home,B=re.index,B<o&&(Ce.copy(re.start),Ee()),Ce.copy(re.position),{phase:D,elapsed:q,age:Z,record:fe,horizontal:xe,vertical:te,vx:M,vy:ye}=re,K=!1,C.setAttribute("data-swing",""),Ne(0,!1)}return{save:Me,resume:Ke,state:()=>({phase:D,index:B,total:o,elapsed:q,best:oe}),update:Ne,dispose(){T.abort(),S(),A.remove(),i.removeFromParent();for(const re of[a,c,l,u,f,h,p,x,y,R.geometry])re.dispose()}}}const Zt="#613925",Pi="#ac6739",Zs="#356564",as="#efc58b",_i="#84786c",ji="#ffebc4",vr="#4d4745",qf="#b54f32",_0=["",Zt,Pi,Zs,as,_i,ji,vr,qf];function ua(...s){return[new ht,...s.map((e,t)=>{const n=new ht(_0[t+1]),i=new ht(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const gu={cottage:ua(Zt,Pi,Zs,as,_i,ji,vr,qf),brick:ua("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:ua("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:ua("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:ua("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},j2=new Is,{sin:ai,cos:_r,atan2:Wc,hypot:hp}=Math,dr=Wc(1.84,2.7),os=.72,go=.35,Ii=s=>.86*(1-s*s/25),y0=.712,co=1.968,Yf=new WeakMap;function K2(s,e,t){const n=Yf.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*ai(n.age*11)+.07*ai(n.age*19);else if(!n.phase)return;const o=ai(s.rotation.y),a=_r(s.rotation.y),c=i*a-r*o,l=i*o+r*a-co,u=c*c+l*l,f=e.y-s.position.y,h=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);h&&!n.phase&&(n.swing=l<0?-1:1),n.open=h;const p=Xn.clamp(n.phase+t*(h?4:-2.1),0,1);if(n.phase===p)return;n.phase=p;const x=n.swing*Math.PI*.5*p*p*(3-2*p);return n.leaves[0].rotation.y=x,n.leaves[1].rotation.y=-x,!0}function $2(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??go,u=l+o+.13;function f(m,d){const w=Math.max(0,m),_=Math.max(0,d);return w===0&&_===0||w*w+_*_<n*n}if(s==="tower"){if(l>9.42)return!1;const m=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(m+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,Ii(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const m=Math.max(0,Ii(t));return u<m-.39?!1:r!==void 0&&l<m-.06&&u>m-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(os-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const h=i&&Yf.get(i);if(!h||l>=2.55)return!1;const p=h.leaves[0].rotation.y,x=y0-a,y=t-co;return f(Math.abs(x*_r(p)-y*ai(p)-.354)-.35,Math.abs(x*ai(p)+y*_r(p))-.061)}function Z2(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,Ii(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return go;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(go+n)*(3.14-t)/.98-n}}function M0(s,e="cottage",t,n=new Pn({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(gu,e)?gu[e]:gu.cottage;return O2(n,e,t,i),n}function J2(s,e,t){const n=s.children.find(i=>i instanceof st&&i.geometry.hasAttribute("finishStyle"));n instanceof st&&n.material instanceof Pn&&M0(s.name,e,t,n.material)}function Q2(s,e,t,n,i=0,r=0){const o=new Ze;o.name=s;const a=e||qf,c=M0(s,t,n);s==="house"&&(c.shadowSide=ls);const l=new Pn({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],h=[],p=[],x=new z,y=new ht,m=new z,d=new Zi;function w(D,U,B,q,X,Z=1,K=1,oe=1,fe=0,ge=0,Ce=1,Be=!1){y.set(U).multiplyScalar(Ce);const ae=D.attributes.position,xe=s==="bridge"&&U===e,te=Be?4:[Zt,Pi,Zs,as].includes(U)||xe?3:U===ji?2:U===_i||U===vr?1:U==="#98472d"?5:0,M=xe||Be&&e?0:Math.max(0,_0.indexOf(U)),ye=Z>=K&&Z>=oe?0:K>=oe?1:2,I=D instanceof Fi?D.parameters:void 0,Oe=I?Math.PI*(I.radiusTop+I.radiusBottom):0;d.set(0,ge,fe,"YZX");const Ge=new hs().setFromEuler(d);for(let S=0;S<(D.index?.count??ae.count);S++){const Ee=D.index?.getX(S)??S;x.fromBufferAttribute(ae,Ee),x.set(x.x*Z,x.y*K,x.z*oe),m.fromBufferAttribute(D.attributes.normal,Ee);const H=te===3&&!I;if(H){const Ne=m.x?0:m.y?1:2,Me=Ne===ye?(ye+1)%3:ye,Ke=x.getComponent(Me),re=x.getComponent(3-Ne-Me);h.push(Ke+B*.71+X,re+q*.37+B-X*.23,0)}const ue=Be&&fe&&m.y;if(x.applyQuaternion(Ge),!H)if(I&&Math.abs(m.y)<.9999)h.push(D.attributes.uv.getX(Ee),x.y+q,Oe);else if(ue){const Ne=Math.abs(x.x+B)*_r(dr)+(4.9-x.y-q)*ai(dr);h.push(x.z+X,-Ne*.325/.34,0)}else{m.applyQuaternion(Ge);const Ne=Math.abs(m.y)>.65,Me=Ne||Math.abs(m.z)>Math.abs(m.x)?x.x+B:x.z+X;h.push(Me,Ne?x.z+X:x.y+q,0)}p.push(te,M),u.push(x.x+B,x.y+q,x.z+X);let pe=1;if(s==="house"){const Ne=x.y+q;if(te===2&&(pe-=.2*Math.max(0,1-Math.abs(Ne-2.91)*1.7)),Ne<=.38&&te>0&&te<4){const Me=Math.max(Math.abs(x.x+B)/2.57,Math.abs(x.z+X)/1.98);pe-=.23*Math.min(1,Math.max(0,Me-.5)*2)}}f.push(y.r*pe,y.g*pe,y.b*pe)}}function _(D,U,B,q,X,Z,K,oe=0,fe=0,ge=1,Ce=!1){w(j2,D,U,B,q,X,Z,K,oe,fe,ge,Ce)}function v(D,U=c){const B=new Jt;B.setAttribute("position",new Bt(u,3)),B.setAttribute("color",new Bt(f,3)),U===c&&(B.setAttribute("finishUv",new Bt(h,3)),B.setAttribute("finishStyle",new Bt(p,2))),B.computeVertexNormals(),B.computeBoundingBox();const q=new st(B,U);return B.boundingBox.getCenter(q.position),B.center(),q.name=D,q.castShadow=q.receiveShadow=U===c,o.add(q),u.length=f.length=0,h.length=p.length=0,q}if(s==="bridge"){const D=Math.max(.32,i+.22);for(const U of[-5,5])_(_i,0,.025-D/2,U,2.96,D,.78);v("Stone abutments");for(const U of[-1.13,1.13])for(let B=-5;B<5;B++){const q=Ii(B+1)-Ii(B);_(Zt,U,Ii(B+.5)-.18,B+.5,hp(1,q)+.04,.34,.23,Wc(q,1),-Math.PI/2)}v("Arched supports");for(let U=0;U<4;U++){for(let B=0;B<8;B++){const q=-5+(U*8+B+.5)*10/32;_(e||Pi,0,Ii(q)+.05,q,.304,.12,2.72,Wc(-1.72*q,25),-Math.PI/2,.95+.11*ai(B*8))}v("Deck "+(U+1))}for(const U of[-1.22,1.22]){for(let B=-5;B<=5;B+=2){if(_(Zt,U,Ii(B)+.51,B,.15,1.18,.15),_(as,U,Ii(B)+1.1,B,.2,.07,.2),B===5)continue;const q=Ii(B+2)-Ii(B);for(const X of[.47,.96])_(Pi,U,Ii(B)+q*.5+X,B+1,hp(2,q),.1,.12,Wc(q,2),-Math.PI/2)}v("Handrail")}return o}if(s==="tower"){let D=function(B,q,X,Z,K,oe=!1){w(new Fi(Math.max(.01,Z),X,K,16,1,!1,Math.PI),B,0,q,0,1,1,1,0,0,1,oe)};const U=Math.max(1,i+.95);D(_i,.7-U/2,2.45,2.12,U),D(vr,.7,2.16,2.16,.18),v("Stone footing"),D(ji,2.05,2.05,1.85,2.6),_(Zt,0,1.25,2,.99,2.2,.24),_(Zs,0,1.19,2.14,.8,2,.07),_(_i,0,.17-U/2,2.28,1.3,U,.65),v("Gate"),D(_i,3.32,1.98,1.98,.23),D(ji,4.58,1.85,1.8,2.4),D(Zt,5.76,1.9,2.25,.42),v("Keep");for(let B=0;B<8;B++){const q=B*Math.PI/4;_(Zt,1.82*ai(q),4.65,1.82*_r(q),.62,1.36,.15,0,q)}v("Window recesses");for(let B=0;B<8;B++){const q=B*Math.PI/4;_(as,1.91*ai(q),4.65,1.91*_r(q),.36,1.11,.04,0,q)}v("Lanterns",l);for(let B=0;B<7;B++)D(a,6+B*.42,2.51-B*.34,1.98-B*.34,.48,!0);return D(as,9,.15,.01,.8),v("Spire"),o}const R=Math.max(i,r,.15)+.35;_(_i,0,(.29-R)/2,0,5.52,R+.29,4.3);for(let D=0;D<3;D++){const U=(D+1)*(go+r)/3-r;_(_i,0,(U-R)/2,2.975-D*.33,1.9,R+U,.34)}v("Stone footing");for(let D=0;D<16;D++){const U=(7*D%13-6)*.24;for(const[B,q]of[[-2.625,U],[U,2.625]])_(Pi,(B+q)/2,go-.035,(D-7.5)*.27,q-B-.004,.07,.266,0,0,.84+.12*ai(D*9+B))}v("Floorboards");for(const D of[-1,1]){let U=function(X,Z,K,oe){_(ji,(X+Z)/2,(oe+K)/2,D*1.98,Z-X,oe-K,.24)};const B=D>0?[[-2.7,-os],[os,2.7]]:[[-2.7,2.7]];for(const[X,Z]of B)U(X,Z,go,1.15),U(X,Z,2.23,2.92);for(const[X,Z]of[[-2.7,-2.18],[-1.18,-os],[os,1.18],[2.18,2.7]])U(X,Z,1.15,2.23);D>0?U(-os,os,2.55,2.92):U(-os,os,1.15,2.23);const q=D*2.56;_(ji,q,.75,0,.28,.8,3.72),_(ji,q,2.575,0,.28,.69,3.72),_(ji,q,1.69,-1.055,.28,1.08,1.61),_(ji,q,1.69,1.305,.28,1.08,1.11)}const b=new nl;b.moveTo(-2.7,0),b.lineTo(2.7,0),b.lineTo(0,1.84),b.closePath(),w(new Da(b,{depth:4.2,bevelEnabled:!1}),ji,0,2.91,-2.1),v("Lime plaster"),_(Pi,0,2.895,0,5.24,.08,4.04);for(const D of[-1,1]){for(const U of[-2.65,-.79,.79,2.65])_(Zt,U,1.64,D*2.12,.14,2.64,.14);for(const U of[.36,2.88]){if(D>0&&U<1)for(const B of[-1,1])_(Zt,B*1.77,U,2.12,2.1,.18,.17);else _(Zt,0,U,D*2.12,5.65,.18,.17);_(Zt,D*2.68,U,0,.16,.18,4.3)}_(Zt,D*1.39,3.44,2.13,1.56,.13,.13,-D*.72),_(Zt,D*.56,3.56,2.13,.11,1.35,.14)}for(const D of[-1.78,-.64,.64,1.78])_(Zt,0,2.8,D,5.18,.15,.15);v("Oak frame"),_(Zt,0,2.63,2.04,1.78,.16,.39);for(const D of[-1,1])_(Zt,D*.79,1.45,1.965,.14,2.2,.3);_(Pi,0,2.72,2.42,1.82,.11,.83),_(Zt,0,2.68,2.81,1.9,.13,.08),_(Pi,0,.36,2.025,1.45,.025,.44),v("Lintel and threshold");const E=[],C=os/5;for(const D of[-1,1]){const U=D*y0;for(let q=0;q<5;q++)_(Zs,D*(q+.5)*C,1.45,co,C,2.2,.07,0,0,.88+.05*q);for(const q of[-1,1]){const X=co+.045*q;for(const Z of[.49,1.2,2.39])_(Zs,D*.358,Z,X,.69,.095,.028);for(const Z of[.053,.66])_(Zs,D*Z,1.45,X,.066,2.16,.024);for(const Z of[.61,2.28]){_(vr,D*.48,Z,X+q*.02,.44,.045,.025);for(const K of[.29,.59])_(as,D*K,Z,X+q*.037,.023,.023,.012)}_(vr,D*.114,1.376,X,.074,.21,.026),_(as,D*.114,1.4,X+q*.045,.065,.065,.073)}const B=v("Painted door");B.geometry.translate(B.position.x-U,B.position.y,B.position.z-co),B.position.set(U,0,co),E.push(B)}for(const D of[-2.12,-.88])for(const U of[-1.78,-1.31])_(Zt,D,.704,U,.083,.73,.083);_(Zt,-1.5,.98,-1.54,1.36,.14,.54),_(Pi,-1.5,1.087,-1.54,1.47,.08,.65),_("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let D=0;D<4;D++)_(D%2?"#638e89":"#a76a39",-1.54+D*.059,1.137,-1.55+.035*ai(D*2),.115,.003,.056,0,D*.76);for(const D of[-.24,.24])_(as,-1.45+D,1.15,-1.51,.04,.04,.38,0,.09);for(let D=0;D<3;D++){const U=1.13+D*.065;_(["#4a725d","#96422a","#415677"][D],-1.97,U+.033,-1.57,.269,.065,.35,0,.12*D),_("#fee4a3",-1.97,U+.033,-1.57,.262,.044,.358,0,.12*D)}_(_i,1.6,.405,-1.51,1.24,.11,.69),_("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const D of[1.1,2.1])_(_i,D,.79,-1.54,.21,.71,.59);_(_i,1.6,1.22,-1.54,1.22,.21,.6),_(Zt,1.6,1.38,-1.51,1.24,.105,.7);for(const D of[-1,1])_(Zt,1.6,.56,-1.48,.76,.1,.12,.12*D,.38*D);_("#98472d",0,.358,-.08,2.16,.013,1.78);for(const D of[-1,1]){_("#ecc389",0,.366,-.08+.79*D,2.04,.003,.038),_("#ecc389",.995*D,.366,-.08,.038,.003,1.56);for(let U=0;U<15;U++)_("#ddad7a",-.98+U*.14,.357,-.08+.922*D,.048,.009,.076);for(let U=-3;U<=3;U++)_("#e69957",U*.247,.366,-.08+.58*D,.11,.003,.11,0,.785)}for(let D=0;D<3;D++){const U=.62-.17*D;_(["#ebba70","#69423b","#317674"][D],0,.367+D*.002,-.08,U,.002,U,0,.785)}v("Map table, kilim and fireplace");const A=new el(1,1,6);for(let D=0;D<5;D++){const U=.19+Math.sin((D+1)*.51)*.27;w(A,D%2?"#ffac36":"#ffce59",1.34+D*.13,.57+U/2,-1.53,.099,U,.123,.2*ai(D))}const T=v("Glowing coals",l);T.geometry.translate(0,T.position.y-.57,0),T.position.y=.57,Yf.set(o,{leaves:E,phase:0,swing:1,open:!1,hearth:T,age:0});function F(D){function U(B,q,X){function Z(K,oe,fe,ge,Ce,Be,ae){B?_(K,q*(2.56+ge),fe,X+oe,ae,Be,Ce):_(K,X+oe,fe,q*(1.98+ge),Ce,Be,ae)}if(D){Z("#aed6ce",0,1.69,0,.93,1,.018);return}for(const K of[-1,1]){Z(Zt,K*.49,1.69,0,.075,1.13,.34),Z(Zt,0,1.69+K*.525,0,1.08,.08,.34),Z(Zs,K*.675,1.69,.2,.29,1.05,.08);for(const oe of[1.38,2])Z(Zt,K*.675,oe,.26,.295,.055,.04)}Z(Pi,0,1.1,.05,1.16,.1,.46),Z(Zt,0,1.69,0,.055,1,.09),Z(Zt,0,1.69,0,.94,.055,.09)}for(const B of[-1,1]){U(!0,B,.25);for(const q of[-1.68,1.68])U(!1,B,q)}}F(!1),_(Zt,0,3.56,2.16,.96,.9,.16),v("Shutters"),F(!0),v("Glazing",new Pn({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const D of[-.2,.2])for(const U of[-.19,.19])_(as,D,3.56+U,2.25,.35,.33,.04);v("Hearth light",l);for(const D of[-1,1]){_(Zt,D*1.54,3.7,0,3.8,.16,5.04,-D*dr);for(const U of[-2.54,2.54])_(Pi,D*1.54,3.7,U,3.88,.19,.1,-D*dr)}v("Rafters");for(const D of[-1,1]){for(let U=0;U<11;U++){const B=(10.5-U)*.34,q=U%2*.5;for(let X=0;X<16+q;X++){const Z=Math.max(0,X-q)*.314,K=Math.min(16,X+1-q)*.314,oe=(Z+K)*.5-2.512;_(a,D*B*_r(dr),4.9-B*ai(dr),oe,.4,.085,K-Z-.004,-D*(dr+.075),0,1+.17*ai(U*7.8+X*32.5+D),!0)}}v("Clay shingles")}return _(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),_(_i,1.68,4.31,-.82,.56,1.97,.53),_(vr,1.68,5.25,-.82,.7,.14,.69),_(Zt,1.68,5.33,-.82,.43,.04,.41),v("Ridge and chimney"),o}function eb(s,e,t,n,i,r){return{update(o){},dispose(){}}}function tb(s){return{update(e,t=!1){},dispose(){}}}function nb(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new z,nearest:1/0})),i=new z,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function h(p,x,y,m){p.lerpVectors(x,y,(m-x.y)/(y.y-x.y))}return s.traverseVisible(p=>{if(!f||!(p instanceof st)||p instanceof Oi||p instanceof Ia)return;const x=p.geometry,y=x.getAttribute("position");if(!y)return;const m=x.index,d=x.drawRange.start,w=Math.min(m?.count??y.count,d+x.drawRange.count),_=3*Math.max(1,Math.ceil((w-d)/(3*Math.min(f,768))));function v(R,b){R.fromBufferAttribute(y,m?m.getX(b):b).applyMatrix4(p.matrixWorld)}for(let R=d;R+2<w&&f>0;R+=_){f--,v(i,R),v(r,R+1),v(o,R+2);const b=Math.min(i.y,r.y,o.y),E=Math.max(i.y,r.y,o.y);for(let C=0;C<n.length;C++){const A=n[C],T=e.min.y+u*(C+.45)/n.length;if(!(T>=b&&T<E)||(i.y>T==r.y>T?(h(a,i,o,T),h(c,r,o,T)):(h(a,i,r,T),i.y>T==o.y>T?h(c,r,o,T):h(c,i,o,T)),a.distanceToSquared(c)<4e-4))continue;const F=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(F)&&(F<A.nearest&&(A.nearest=F,A.target.copy(l)),A.lines.length<48&&A.lines.push(a.clone(),c.clone()))}}}),n.filter(p=>p.lines.length)}function dp(s,e,t=()=>0,n=[],i=!0){const r=new Ze;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new $e},u={value:0},f={value:0},h=new AbortController,p={};function x(ne){typeof ne?.call=="boolean"&&(p.call=ne.call),typeof ne?.micMuted=="boolean"&&(p.micMuted=ne.micMuted),typeof ne?.speaking=="boolean"&&(p.speaking=ne.speaking)}x(window.__summerHints),window.addEventListener("summer:settings",ne=>{x(ne.detail)},{signal:h.signal});const y=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,m=new st(new Po(1,40,26),new Rn({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:y,fragmentShader:`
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
    `})),d=new st(new Ls(2,2),new Rn({uniforms:{t:o,work:c,voice:f},vertexShader:y,transparent:!0,depthWrite:!1,blending:ba,fragmentShader:`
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
    `}));r.add(m,d),s.add(r);const w=new Jt,_=new cn(new Float32Array(1024*3),3),v=new cn(new Float32Array(1024),1),R=new cn(new Float32Array(1024),1);w.setAttribute("opacityScale",R),w.setAttribute("position",_),w.setAttribute("power",v);const b=new If(w,new Rn({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));b.name="Summer • stardust",b.visible=!1,b.frustumCulled=!1,b.renderOrder=2,s.add(b);const E=new Lf(new Jt,new Qc({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));E.name="Summer • survey",E.renderOrder=1,E.visible=!1,E.frustumCulled=!1,s.add(E);const C=new cn(new Float32Array(6*488),3);E.geometry.setAttribute("position",C);let A=0,T=0;function F(ne,Fe,Je=1){A>=v.count||Je<=0||Fe<=.001||(_.setXYZ(A,ne.x,ne.y,ne.z),v.setX(A,Fe),R.setX(A++,Je))}function D(ne,Fe){T>=C.count||(C.setXYZ(T++,ne.x,ne.y,ne.z),C.setXYZ(T++,Fe.x,Fe.y,Fe.z))}const{clamp:U,smoothstep:B,damp:q}=Xn,X=new z,Z=new z,K=new z,oe=new z,fe=new z,ge=new z,Ce=new z,Be=new z,ae=new z,xe=ne=>Math.max(-.75,t(ne.x,ne.z));let te=!1,M=Number(i),ye=0,I=0,Oe=0,Ge=0,S=0,Ee=0,H=0,ue=0,pe=-10,Ne=0,Me=!1,Ke=!1;const re=new z,N=new z,P=new z,J=new z,he=new mt,Ae=new mt;let we=-1/0;const ze=new z,He=new z;let ve=!1,We=0;const $=[];let de=[];const G=Array.from({length:28},()=>({at:new z,time:-1/0}));let ee=-1,ce=!1,Pe=0,Ue=6,je=0,Y=!1,De=0,me=-10;const Re=new z,Xe=new hs;let qe=!1;function ot(){if(qe)return!1;qe=!0;try{const ne="summer-world-first-flight";if(localStorage.getItem(ne))return!1;localStorage.setItem(ne,"1")}catch{}return!0}const St=[];let Vt=0,Tt=0,vt=0;const Dt=new Map;let Kt=0,bi=0,jt;const ki=new WeakMap,zn=[];let wi=!1,En;window.addEventListener("summer:locomotion",ne=>{wi=!!ne.detail?.riding},{signal:h.signal});const un=new Mr,Bn=new z,_n=new z;let si=!0;const pn=()=>{si=!0};s.addEventListener("childadded",pn),s.addEventListener("childremoved",pn),window.addEventListener("summer:terrain-ready",pn,{signal:h.signal});function Qi(){if(si){si=!1,zn.length=0,En=void 0;for(const ne of n)zn.push(ne);for(const ne of s.children){if(ne.userData.summerPart==="boat"&&ne.name==="Rowboat"&&(En=ne),!ne.visible||typeof ne.userData.summerLevelId!="string")continue;let Fe=ki.get(ne);Fe||(Fe=new An().setFromObject(ne).expandByScalar(.42),ki.set(ne,Fe)),Fe.isEmpty()||zn.push(Fe)}}}function qn(ne){for(const Fe of zn){if(!Fe.containsPoint(ne))continue;const{min:Je,max:et}=Fe,ct=ne.x-Je.x<et.x-ne.x?Je.x-.35:et.x+.35,rt=ne.z-Je.z<et.z-ne.z?Je.z-.35:et.z+.35;Math.abs(ne.x-ct)<Math.abs(ne.z-rt)?ne.x=ct:ne.z=rt}ne.y=Math.max(ne.y,xe(ne)+.78)}function Xt(ne){qn(ne);const Fe=r.position;un.direction.subVectors(ne,Fe).setY(0);const Je=un.direction.length();if(Je<.001)return;un.direction.divideScalar(Je),un.origin.copy(Fe);let et=Je;for(const ct of zn){if(ct.min.x>Fe.x+14||ct.max.x<Fe.x-14||ct.min.z>Fe.z+14||ct.max.z<Fe.z-14)continue;un.origin.y=ct.max.y-.01;const rt=ct.containsPoint(un.origin);if(!rt&&!un.intersectBox(ct,Bn))continue;const dt=rt?0:un.origin.distanceTo(Bn);dt>Je||dt>14||rt&&Fe.y<ct.max.y||(ne.y=Math.max(ne.y,ct.max.y+.85),Fe.y<ct.max.y+.1&&(et=Math.min(et,Math.max(0,dt-.4))))}et<Je&&(ne.x=Fe.x+un.direction.x*et,ne.z=Fe.z+un.direction.z*et)}function zi(){un.origin.copy(_n),un.direction.subVectors(r.position,_n);let ne=un.direction.length();if(!(ne<1e-6)){un.direction.divideScalar(ne);for(const Fe of zn){if(Fe.min.x>_n.x+ne||Fe.max.x<_n.x-ne||Fe.min.z>_n.z+ne||Fe.max.z<_n.z-ne||Fe.containsPoint(_n)||!un.intersectBox(Fe,Bn))continue;const Je=Bn.distanceTo(_n);if(!(Je>ne)){ne=Math.max(0,Je-.015),un.at(ne,r.position);for(const et of["x","y","z"])Math.min(Math.abs(Bn[et]-Fe.min[et]),Math.abs(Bn[et]-Fe.max[et]))<.001&&(Z[et]=0)}}}}function Un(){e.getWorldDirection(ge).setY(0).normalize(),Be.set(-ge.z,0,ge.x),X.copy(e.position).addScaledVector(ge,5).addScaledVector(Be,1.7),X.y=U(e.position.y-.37,xe(X)+1.25,xe(X)+2.8),Qi(),qn(X),r.position.copy(X),N.copy(X),ge.subVectors(e.position,X),ye=Math.atan2(ge.x,ge.z),te=!0}function k(ne,Fe){te||Un(),Ge=0,Vt=0,Tt=0,$.length=0,K.copy(ne),Fe?oe.copy(Fe).multiplyScalar(.5).clampScalar(.25,20):(oe.set(1.6,1,1.6),K.y+=oe.y),Ce.subVectors(e.position,K).setY(0),Ce.length()<.3&&Ce.set(1,0,0),Ce.normalize(),Be.set(-Ce.z,0,Ce.x);const Je=Be.dot(ge.subVectors(r.position,K))>=0?1:-1,et=Math.min(12,Math.max(oe.x,oe.z))+1.4;X.copy(K).addScaledVector(Ce,.88*et).addScaledVector(Be,.47*Je*et),X.y=Math.max(xe(X),K.y-oe.y)+1.1+Math.min(oe.y*.6,1.5),Qi(),qn(X);const ct=X.distanceTo(r.position);ce=ct>4&&Dt.size===0&&ot(),ve=ct>3&&Dt.size===0,We=0,ce?(e.getWorldDirection(J),ae.copy(e.position).addScaledVector(J,4.2),ae.y=Math.max(ae.y-.2,xe(ae)+1.25),qn(ae)):ve&&(ae.lerpVectors(r.position,X,.52).addScaledVector(Be,Je*Math.min(ct*.15,2.4)),ae.y=Math.max(xe(ae)+1.6,ae.y+Math.min(2.9,.32*ct)))}function j(ne,Fe){re.copy(ne),ue=vt+1.7}function Se(){ue=0}function Te(ne){te||Un(),!Me&&(X.copy(ne),Qi(),qn(X),N.copy(X),Ne=vt+2)}function le(ne,Fe){const Je=e.position;if(wi&&En?.visible){const dt=En.rotation.y;return X.copy(En.position),X.x+=1.31*Math.cos(dt)-.85*Math.sin(dt),X.z-=1.31*Math.sin(dt)+.85*Math.cos(dt),X.y+=1.52+.065*Math.sin(1.6*ne),6}const et=Fe&&!Ke&&Je.distanceToSquared(N)>625;if(Ke=Fe,(vt>=Ne||et)&&(Ne=vt+.3,P.subVectors(Je,N),et||Math.abs(P.y)<1.65&&P.setY(0).lengthSq()<1.12)){e.getWorldDirection(J).setY(0).normalize();const dt=J.z*P.x-J.x*P.z>0?1:-1;Be.set(-J.z,0,J.x),N.copy(Je).addScaledVector(J,et?6:.9).addScaledVector(Be,dt*(et?1.6:1.5)),N.y=U(Je.y-.37,xe(N)+1.25,xe(N)+2.8),qn(N),Ne=vt+1.3}const ct=.54-.4*Math.max(H,De);X.copy(N),X.x+=ct*(.52*Math.sin(.62*ne)+.18*Math.cos(1.22*ne)),X.z+=ct*.4*Math.sin(.88*ne),X.y+=.1*Math.sin(ne*1.6)+.11*H;const rt=2.4+1.35*H;return Xn.lerp(rt,5.4,B(X.distanceTo(r.position),1.8,8))}function Ye(ne){ne.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const Fe=new z;let Je,et=1/0;return ne.traverseVisible(ct=>{if(!(ct instanceof st)||ct instanceof Oi||ct instanceof Ia)return;const rt=ct.geometry;if(!rt.attributes.position||!rt.drawRange.count)return;rt.boundingSphere||rt.computeBoundingSphere();const dt=rt.boundingSphere;if(!dt)return;Fe.copy(dt.center).applyMatrix4(ct.matrixWorld);const Ht=Fe.distanceTo(e.position),fn=dt.radius*ct.matrixWorld.getMaxScaleOnAxis();if(Ht>80||fn<.01*Ht||fn>Math.min(12,.72*Ht)||(Fe.project(e),Math.abs(Fe.x)>1||Math.abs(Fe.y)>1||Math.abs(Fe.z)>1))return;const li=Fe.x**2+Fe.y**2+.005*Ht;li<et&&(Je=ct,et=li)}),Je}function Qe(ne){if(!(!ne||ne===r||ne===E||ne===b)){if(ne.userData.summerPart==="game"){const Fe=Ye(ne);if(!Fe)return;ne=Fe}ki.delete(ne),pn(),Dt.set(ne.userData.summerLevelId??ne.uuid,ne),bi=Math.min(.16,3/Dt.size)}}function it(ne){for(let Fe=ne;Fe;Fe=Fe.parent){if(!Fe.visible)return!1;if(Fe===s)return!0}return!1}function tt(){const ne=jt?K:r.position;let Fe=1/0,Je="";for(const[rt,dt]of Dt){if(!it(dt)){Dt.delete(rt);continue}const Ht=dt.getWorldPosition(fe).distanceToSquared(ne);if(!Number.isFinite(Ht)){Dt.delete(rt);continue}if(Ht<Fe&&(Fe=Ht,Je=rt),Dt.size>240)break}const et=Dt.get(Je);if(!et)return;Dt.delete(Je),et.updateWorldMatrix(!0,!0);const ct=new An().setFromObject(et);if(!(ct.isEmpty()||!Number.isFinite(ct.getSize(fe).lengthSq()))){jt=et,he.copy(et.matrixWorld),ue=0,k(ct.getCenter(fe),ct.getSize(new z)),de=Dt.size?[]:nb(et,ct,e.position);for(const rt of de)$.push(rt.target);if(!$.length){const dt=new Mr(e.position,new z().subVectors(K,e.position).normalize()).intersectBox(ct,new z);$.push(dt??K.clone())}we=vt,S=Math.max(1.45,.15*$.length+.66)+U(r.position.distanceTo(X)*.035,0,.82),ce&&(S+=.86),Dt.size&&(X.copy(K),X.y+=oe.y+1.7),Dt.size?Ft():Vt=ce?.64:Math.min(.34,r.position.distanceTo(X)*.04)}}const gt=new z;function _t(ne){if(ne.updateWorldMatrix(!0,!1),!ne.matrixWorld.equals(he)&&!(Math.abs(he.determinant())<1e-9||!Number.isFinite(ne.matrixWorld.determinant()))){Ae.copy(he).invert().premultiply(ne.matrixWorld),he.copy(ne.matrixWorld),gt.copy(K),K.applyMatrix4(Ae),ze.subVectors(K,gt),X.add(ze),ae.add(ze);for(const Fe of de)for(const Je of Fe.lines)Je.applyMatrix4(Ae);for(const Fe of $)Fe.applyMatrix4(Ae);for(const Fe of St)Fe.sent>=we&&Fe.goal.applyMatrix4(Ae)}}const at=new z,At=new z;function Rt(ne,Fe){return ne.copy(Fe).addScaledVector(ge.subVectors(e.position,Fe).normalize(),.018)}function an(){const ne=Ge/Math.max(.1,S-.28);for(let Fe=0;Fe<de.length;Fe++){const Je=de[Fe],et=(ne-.58*Fe/de.length)/.38;if(et<0||et>=1)continue;const ct=B(et,0,.45),rt=B(et,.55,1),dt=Math.sin(Math.PI*et);for(let Ht=0;Ht<Je.lines.length;Ht+=2){const fn=Je.lines[Ht],li=Je.lines[Ht+1];Rt(at,fn),Rt(At,li),fe.lerpVectors(at,At,ct),D(at.lerp(At,rt),fe),Ht%4===0&&F(fe,.52,dt)}F(Rt(fe,Je.target),1.1,dt)}Ge>=Vt&&!Dt.size&&Ge+.32<S&&Ft()}function ln(ne){if(ne&&(ee<0||vt-G[ee].time>.018)&&(ee=(ee+1)%G.length,G[ee].at.copy(r.position),G[ee].time=vt),ee<0)return;let Fe;for(let Je=0;Je<G.length;Je++){const et=G[(ee+G.length-Je)%G.length],ct=1-(vt-et.time)/.42;if(ct<=0)break;Fe&&Fe.distanceToSquared(et.at)>.001&&(ct>.5&&D(et.at,Fe),F(et.at,.24+.58*ct,ct*ct*.85)),Fe=et.at}}function Ft(){const ne=$[Tt%$.length]??K;St.length>=16&&St.shift(),St.push({goal:ne.clone(),sent:vt}),Tt++,Vt=Ge+(Tt<$.length?.16:.36)}function xt(){for(;St.length&&vt-St[0].sent>1.25;)St.shift();for(const{goal:ne,sent:Fe}of St){const Je=vt-Fe,et=Math.min(1,Je/.35),ct=U((Je-.35*.55)/(.35*1.2),0,1);if(ct<1){const dt=U(r.position.distanceTo(ne)*.28,.25,9);for(let Ht=0;Ht<=18;Ht++){const fn=ct+(et-ct)*Ht/18;fe.lerpVectors(r.position,ne,fn),fe.y+=2*dt*fn*(1-fn),Ht&&D(at,fe),at.copy(fe),F(fe,(.22+.61*(Ht/18)**5)*(1-ct),.7)}}const rt=(Je-.28)/.9;if(!(rt<=0||rt>=1)){F(ne,2.8*(1-rt),1-B(rt,.18,.8));for(let dt=0;dt<12;dt++){const Ht=(.2+.75*rt)*(.6+.18*Math.sin(dt*13));fe.copy(ne),fe.x+=Ht*Math.sin(2.4*dt),fe.z+=Ht*Math.cos(2.4*dt),fe.y+=Ht*(.55+Math.sin(3.8*dt))-rt*rt*.35,F(fe,.45,1-rt)}}}}const wn=ne=>Math.atan2(Math.sin(ne),Math.cos(ne));let Gt=-10;window.addEventListener("summer:walk",ne=>{const Fe=ne.detail;if(Fe?.code!=="MouseLeft"||!Fe.down||!te||!r.visible||Me||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(J),P.subVectors(r.position,e.position);const Je=J.dot(P);Je>0&&Je<14&&P.lengthSq()-Je*Je<.31**2&&(Gt=me=vt)},{signal:h.signal});function Yn(ne,Fe,Je){if(Je&&!M){Dt.clear();return}if(te||Un(),Fe=U(Fe,0,.05),Ge+=Fe,vt+=Fe,Je){Dt.clear(),M=Math.max(0,M-5*Fe),r.scale.setScalar(.225*M),r.visible=M>0,E.visible=b.visible=!1,Me&&N.copy(r.position),jt=void 0,Me=ve=!1,S=c.value=0,pe=-10,St.length=0,Z.setScalar(0);for(const Lt of G)Lt.time=-1/0;return}if(jt&&!it(jt)){jt=void 0,S=0,$.length=0,de.length=0,St.length=0,c.value=0;for(const Lt of G)Lt.time=-1/0;pe=-10,Me=ve=!1,N.copy(r.position)}for(let Lt=0;Lt<4&&Dt.size&&vt>=Kt;Lt++)tt(),Kt=Math.max(Kt,vt-Fe)+bi;const et=Ge<S;et&&jt&&_t(jt);const ct=!!p.call&&!!p.speaking,rt=!!p.call&&!p.micMuted;H=q(H,ct||rt?1:0,4,Fe),e.getWorldDirection(J),P.subVectors(r.position,e.position);const dt=P.length(),Ht=!et&&dt<14&&J.dot(P)>.974*dt;Ht&&!Y&&vt-me>3&&(me=vt),Y=Ht,De=q(De,Ht?1:0,7,Fe),u.value=1-B(vt-me,.08,1.16),f.value=q(f.value,ct?(.3+.5*Math.abs(Math.sin(ne*9.1)*Math.sin(ne*2.7+1)))*(.6+.4*Math.abs(Math.sin(ne*.9))):0,15,Fe),c.value=q(c.value,et?1:0,6,Fe),Me&&!et&&(pe=vt,He.copy(r.position),N.copy(X).addScaledVector(Be,X.dot(Be)>K.dot(Be)?.78:-.78),N.y=U(N.y,xe(N)+1.21,xe(N)+2.76),Ne=vt+2.2,jt=void 0,ve=!1),Me=et,M=Math.min(1,M+Fe*4),r.visible=!0;const fn=vt-pe,li=fn<.64?Math.sin(fn*Math.PI/.32)*Math.exp(-3*fn):0,Er=vt-Gt,Uo=!et&&Er<.52?Math.sin(Er*Math.PI/.52):0;Qi();let Ds=et?ce?3.65:5.8:le(ne,rt||ct);if(fe.copy(X),ve&&(We+=Fe,r.position.distanceTo(ae)<.72||We>(ce?.78:.34)?ve=!1:(fe.copy(ae),Ds=ce?4.2:7)),et&&!ve&&!Dt.size){const Lt=Math.max(oe.x,oe.z);Lt>7?(fe.set(K.x+Math.cos(Ge*1.5)*Lt*.5,0,K.z+Math.sin(Ge*1.5)*Lt*.5),fe.y=Math.max(xe(fe)+3.2+Lt*.07,K.y+oe.y+.78)):(fe.addScaledVector(Be,Math.min(1,Lt*.35)*Math.sin(Ge*1.5)),fe.y+=.18*Math.sin(Ge*2.6))}if(fe.y+=.055*Math.sin(ne*1.45)+.02*Math.sin(ne*2.7)+.28*li+.42*Uo,_n.copy(r.position),Xt(fe),Z.multiplyScalar(1-2*Ds*Fe).addScaledVector(ge.subVectors(fe,r.position),Ds*Ds*Fe),r.position.addScaledVector(Z,Fe),r.position.y=Math.max(r.position.y,xe(r.position)+.78),ge.subVectors(r.position,e.position),Math.abs(ge.y)<.7){const Lt=ge.setY(0).length();Lt<.66&&(Lt<.001&&ge.set(1,0,0),ge.normalize(),r.position.addScaledVector(ge,.66-Lt),Z.addScaledVector(ge,-Math.min(0,Z.dot(ge))))}zi();const Fn=Z.length();ge.subVectors(et?K:vt<ue?re:e.position,r.position),Ht||et||ct||rt||dt>8||Fn>1.5?Pe=0:vt>Ue&&(Pe=Math.sin(ne*1.9)>0?.88:-.91,je=vt+1.6+.4*Math.sin(ne),Ue=vt+7+2*Math.sin(.6*ne));const Fo=Math.atan2(ge.x,ge.z)+Pe*(1-B(vt-je,-.4,0)),rl=Fo+wn(Math.atan2(Z.x,Z.z)-Fo)*B(Fn,3,5),Ns=wn(rl-ye)*(1-Math.exp(-7*Fe));ye+=Ns;const es=U(-Math.atan2(ge.y,Math.hypot(ge.x,ge.z)),-.65,.68);I=q(I,es*(1-B(Fn,1,7))+.34*B(Fn,1,12)+.03*Math.sin(ne*1.1)+.38*li+.06*f.value,9,Fe),Oe=q(Oe,.045*Math.sin(ne*.9)+.14*H*Math.sin(.74*ne+1)-U(Ns/Math.max(Fe,.001)*.05,-.3,.3),5,Fe),m.rotation.set(I,ye,Oe,"YXZ"),Re.copy(ge).normalize().applyQuaternion(Xe.copy(m.quaternion).invert()),l.value.x=q(l.value.x,U(Re.x*1.7,-1,1),11,Fe),l.value.y=q(l.value.y,U(Re.y*1.7,-1,1),11,Fe),d.quaternion.copy(e.quaternion);const Us=.1*Uo*Math.cos(Er*Math.PI*4);r.scale.set(1-Us*.5,1+Us,1-Us*.5).multiplyScalar(.262*.86*M*(1+.012*Math.sin(2.3*ne))),d.scale.setScalar(3.25+.8*Uo+.15*Math.sin(ne*1.69)+.26*f.value+.64*Math.max(li,0)),o.value=ne;const Ei=Math.min(Math.abs(ne%7.6-2.4),Math.abs(ne%7.6-6.65));if(a.value=B(Ei,.018,.1),A=T=0,et&&an(),ln(et),xt(),Ee+=Fe*(1+2.5*c.value),fn<.62){const Lt=fn/.62;for(let ri=0;ri<16;ri++){const ui=ri*Math.PI/8,ka=.24+.68*Lt;fe.copy(He),fe.x+=Math.cos(ui)*ka,fe.y+=(.28+.24*Math.sin(ui*3))*Lt-.46*Lt*Lt,fe.z+=Math.sin(ui)*ka,F(fe,.48*(1-Lt),M*(1-Lt))}}for(let Lt=0;Lt<Math.floor(28*c.value);Lt++){const ri=Lt*2.4+Ee*(.4+.2*Math.cos(Lt*5))*(Lt%2?1:-1),ui=(.48+.16*Math.cos(Lt*7))*(1+.5*c.value);fe.set(Math.cos(ri)*ui,.35*Math.sin(Lt*2.8)+.1*Math.sin(ne*.8+Lt),Math.sin(ri)*ui),fe.addScaledVector(Z,-Math.min(.03+.16*(Lt/28),1.6/Math.max(.1,Fn))),fe.add(r.position),F(fe,.17+.29*c.value,M*(.55+.42*Math.sin(Lt*9+ne*2.4)))}E.visible=T>0,E.material.opacity=M*(.67+.12*Math.sin(ne*5)),E.geometry.setDrawRange(0,T),T&&(C.needsUpdate=!0),b.visible=A>0,w.setDrawRange(0,A),A&&(_.needsUpdate=v.needsUpdate=R.needsUpdate=!0)}function Si(){h.abort(),s.removeEventListener("childadded",pn),s.removeEventListener("childremoved",pn),E.removeFromParent(),E.geometry.dispose(),E.material.dispose(),b.removeFromParent(),w.dispose(),b.material.dispose(),r.removeFromParent(),m.geometry.dispose(),m.material.dispose(),d.geometry.dispose(),d.material.dispose()}return{update:Yn,begin:j,finish:Se,build:Qe,flyTo:Te,building:()=>Dt.size>0||Ge<S,dispose:Si,snapshot:()=>({placed:te,welcomed:qe,riding:wi,yaw:ye,pitch:I,roll:Oe,pos:r.position.clone(),home:(Me?X:N).clone()}),restore(ne){te=ne.placed,qe=ne.welcomed,wi=ne.riding??!1,ye=ne.yaw,I=ne.pitch,Oe=ne.roll,r.position.copy(ne.pos),N.copy(ne.home)}}}function ib(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=Xn,u=1.75*.28,f=1.75*.55,h=1.3,p=r-h,x=r+.24,y=new z(0,Math.max(n(0,0),p),0),m=()=>Math.max(0,r-y.y);let d=!1,w=0;const _=()=>!d&&te===void 0&&y.y<=p+.001,v=()=>_()&&e.position.y<r;let R=1.62,b=0,E=0,C=-1;const A=new Set,T=new AbortController,F={signal:T.signal};let D=!1,U=0,B=-.15,q=U,X=B,Z=0,K=0,oe=0,fe=0,ge=0,Ce=0,Be=0,ae=0,xe=!1,te,M=!1,ye,I=!1;const Oe=()=>document.pointerLockElement===t,Ge=()=>M||Oe(),S=()=>A.size>0||xe||ge>0||fe>0||Math.abs(E)>.001||Math.abs(Z)+Math.abs(oe)+Math.abs(K)>.01,Ee=document.createElement("div");Ee.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",Ee.hidden=!0,t.parentElement?.append(Ee);function H(G,ee){if(!Number.isFinite(G)||!Number.isFinite(ee))return;const ce=t.parentElement?.dataset,Pe=.0025*o(Number(ce?.sensitivity)||1,.1,5);q-=G*Pe,X=o(X+ee*Pe*(ce?.invertY==="true"?1:-1),-1.38,1.38)}function ue(){ye&&t.hasPointerCapture(ye.pointerId)&&t.releasePointerCapture(ye.pointerId),ye=void 0,I=!1}function pe(){A.clear(),Z=K=ge=0,(d||_())&&(oe=0),xe=!1,M=!1,Ee.hidden=!0,ue(),U=q,B=X,ze()}function Ne(){pe(),Oe()&&document.exitPointerLock()}function Me(G,ee){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(G)?(ee?A.has(G)||(A.add(G),G==="Space"&&!d&&!_()&&te===void 0&&(ge=.13),G==="KeyE"&&!d&&(xe=!0),G==="KeyG"&&!D&&te===void 0&&!v()&&(d=!d,oe=ge=0,d||(fe=Math.max(0,y.y-n(y.x,y.z))))):A.delete(G),!0):!1}window.addEventListener("summer:walk",G=>{const ee=G.detail;if(!ee||ee.captured===!1)return Ne();ee.captured===!0&&(M=!0,Ee.hidden=!1),M&&H(ee.dx??0,ee.dy??0),typeof ee.code=="string"&&typeof ee.down=="boolean"&&Me(ee.code,ee.down)},F);const Ke=G=>G.code||(G.key===" "?"Space":G.key.length===1?"Key"+G.key.toUpperCase():G.key);window.addEventListener("blur",Ne,F),window.addEventListener("focusin",G=>{G.target!==t&&Ne()},F),window.addEventListener("keydown",G=>{if(!D&&!Ge()||G.defaultPrevented||G.isComposing||G.metaKey||G.ctrlKey||G.altKey)return;const ee=G.target===window?document.activeElement:G.target;if(!(ee!==t&&ee!==document.body&&ee!==document.documentElement)){if(G.key==="Tab"||G.key==="Escape"){Ge()&&(G.preventDefault(),Ne());return}Me(Ke(G),!0)&&G.preventDefault()}},F),window.addEventListener("keyup",G=>Me(Ke(G),!1),F),document.addEventListener("pointerlockchange",()=>{if(!Oe())return pe();if(!D)return Ne();ue(),Ee.hidden=!1},F),document.addEventListener("mousemove",G=>{Oe()&&H(G.movementX,G.movementY)},F),t.addEventListener("pointerdown",G=>{if(!(!D||Ge()||!G.isPrimary||G.button!==0||ye)&&(ye=G,t.setPointerCapture(G.pointerId),G.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},F),t.addEventListener("pointermove",G=>{if(!ye||ye.pointerId!==G.pointerId||Ge())return;const ee=G.clientX-ye.clientX,ce=G.clientY-ye.clientY;!I&&Math.hypot(ee,ce)<=6||(I=!0,H(ee*1.6,ce*1.6),ye=G)},F),t.addEventListener("lostpointercapture",G=>{ye?.pointerId===G.pointerId&&ue()},F);const re=(G,ee)=>n(G,ee,y.y+R);function N(G,ee){return G*G+ee*ee<=10816&&!i(G,ee,y.y,R)&&re(G,ee)<=y.y+.45}function P(G,ee,ce){if(ce<=y.y||G*G+ee*ee>10816||re(G,ee)>ce||i(G,ee,ce,R)||i(y.x,y.z,y.y,R+ce-y.y))return!1;let Pe=y.y,Ue=ce;for(let je=0;je<7;je++){const Y=(Pe+Ue)*.5;i(G,ee,Y,R)?Pe=Y:Ue=Y}return E-=Ue-y.y,y.y=Ue,!0}function J(G,ee,ce){const Pe=y.x,Ue=y.z;if(N(Pe+G,Ue+ee)||P(Pe+G,Ue+ee,ce)){y.x+=G,y.z+=ee;return}let je=0,Y=0;for(let ot=0;ot<12;ot++){const St=ot*Math.PI/6,Vt=Math.cos(St),Tt=Math.sin(St);N(Pe+.13*Vt,Ue+.13*Tt)||(je+=Vt,Y+=Tt)}const De=je*je+Y*Y;if(De<.01)return;const me=G*je+ee*Y;if(me>0&&me*me>.955*De*(G*G+ee*ee))return;const Re=Math.max(0,me)/De,Xe=G-Re*je,qe=ee-Re*Y;N(Pe+Xe,Ue+qe)?(y.x+=Xe,y.z+=qe):N(Pe+G,Ue)?y.x+=G:N(Pe,Ue+ee)&&(y.z+=ee)}let he=0;function Ae(G){if(he-=G,he>0)return;he=.2;const{x:ee,y:ce,z:Pe}=y,Ue=re(ee,Pe);if(!i(ee,Pe,ce,R)&&Ue<=ce+.45)return!d&&!_()&&!S()&&!D&&!Ge()&&Math.abs(ce-Ue)>.005&&!i(ee,Pe,ce-.025,R);for(let je=0;je<=8;je+=.2){const Y=je?24:1;for(let De=0;De<Y;De++){const me=U+De*Math.PI*2/Y,Re=ee+je*Math.sin(me),Xe=Pe+je*Math.cos(me);if(Re*Re+Xe*Xe>10816)continue;const qe=re(Re,Xe),ot=d||_()||fe>0?Math.max(ce,qe):Math.max(p,qe);if(!i(Re,Xe,ot,R)){y.set(Re,ot,Xe),Z=oe=K=ge=E=0,fe=d?0:Math.max(0,ot-Math.max(qe,p)),ze();return}}}}function we(G,ee){const{x:ce,z:Pe}=y,Ue=y.y-G,je=R-ee,Y=Math.ceil(Math.max(Math.abs(Ue),Math.abs(Ue+je))/.18);for(let De=1;De<=Y;De++){if(!i(ce,Pe,G+Ue*De/Y,ee+je*De/Y))continue;let me=(De-1)/Y,Re=De/Y;for(let Xe=0;Xe<7;Xe++){const qe=(me+Re)*.5;i(ce,Pe,G+Ue*qe,ee+je*qe)?Re=qe:me=qe}y.y=G+Ue*me,R=ee+je*me,oe=0,Ue<0?fe=0:E=0;break}}function ze(){e.position.copy(y);const G=E>0&&i(y.x,y.z,y.y,R+E)?0:E;e.position.y+=(te===void 0?R+G:1.06)+Be,e.rotation.set(B+ae,U,0,"YXZ");const ee=Number(_())|Number(v())<<1|Number(d)<<2|+(te!==void 0)<<3;C!==ee&&(C=ee,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:_(),underwater:v(),flying:d,riding:te!==void 0}})))}ze();const He=(G,ee)=>Number(A.has(G))-Number(A.has(ee));function ve(G,ee,ce){D&&!ee&&Ne(),D=ee,D&&d&&(d=!1,oe=0,fe=Math.max(0,y.y-n(y.x,y.z))),G=o(G,0,.065);const Pe=He("KeyD","KeyA"),Ue=He("KeyS","KeyW"),je=ce?.({position:y,active:D||Ge(),interact:xe,throttle:-Ue,steer:Pe,dt:G});xe=!1;const Y=te;if(te=je,!(je===void 0&&Ae(G))&&!D&&!Ge()&&!S()&&!_()&&Y===void 0&&je===void 0)return;if(je!==void 0&&(Y===void 0?(U=q=je,B=X=-.23):(U+=je-Y,q+=je-Y)),q+=He("ArrowLeft","ArrowRight")*2.2*G,X=o(X+He("ArrowUp","ArrowDown")*1.6*G,-1.38,1.38),U=a(U,q,35,G),B=a(B,X,35,G),ae=a(ae,0,13,G),je!==void 0){Z=K=oe=fe=ge=Be=E=0,ze();return}Y!==void 0&&(R=_()?1.54:1.62);const me=A.has("ShiftLeft")||A.has("ShiftRight"),Re=_(),Xe=He("Space","KeyC"),qe=c(m(),u*.6,f),ot=d||Re&&(v()||B<-.48)?B:0,St=Xe||-Ue*Math.sin(ot),Vt=Ue*(Xe?1:Math.cos(ot)),vt=(d?me?15:6:l(me?5.2:2.25,me?4:2.5,qe))/Math.max(1,Math.hypot(Pe,Vt,St)),Dt=Math.cos(U),Kt=Math.sin(U),bi=d?9:Re?7:14;Z=a(Z,(Dt*Pe+Kt*Vt)*vt,bi,G),K=a(K,(Dt*Vt-Kt*Pe)*vt,bi,G);const jt=y.x,ki=y.z,zn=Math.ceil(Math.hypot(Z,K)*G/.075),wi=!d&&!Re&&!fe&&!oe?y.y+.32:y.y;for(let Xt=0;Xt<zn;Xt++)J(Z*G/zn,K*G/zn,wi);const En=y.y,un=R;let Bn=!1;const _n=re(y.x,y.z);if(d){oe=a(oe,St*vt,10,G);const Xt=Math.max(_n,p),zi=En+oe*G;y.y=o(zi,Xt,Math.max(70,Xt)),zi!==y.y&&(oe=0),R=a(R,1.62,8,G),fe=E=ge=0}else if(Re&&_n<=p){const Xt=r-_n,zi=l(1.54,.48,c(Xt,h,h+.88)),Un=En+R>r-.16?.68:.055;oe=a(oe,St?St*vt:Un,8,G);const k=En+R+oe*G,j=o(k,_n+zi,x);j!==k&&(oe=0),y.y=Math.max(_n,j-1.54),R=j-y.y,fe=E=ge=0}else{const Xt=Math.max(_n,p);Re&&(oe=0),ge>0&&fe===0&&!Re&&(oe=6.8,ge=0),ge=Math.max(0,ge-G),oe<=0&&fe===0&&Math.abs(En-Xt)<=.45?(y.y=Xt,Bn=!Re):(y.y=Math.max(Xt,En+(oe-12*G)*G),oe=y.y>Xt?oe-24*G:0),fe=Math.max(0,y.y-Xt),R=a(R,_()?1.54:1.62,8,G)}we(En,un);const si=En-y.y;Bn&&Math.abs(si)>.12&&(E+=si),E=a(o(E,-.35,.35),0,16,G);const pn=Math.hypot(y.x-jt,y.z-ki);if(d||_()||fe>0)w=0;else{w+=pn;const Xt=me?1.12:.76;w>=Xt&&(w%=Xt,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:m()>.02,sprint:me}})))}Ce+=pn;const Qi=d||fe>0?0:Math.min(1,pn/Math.max(1e-5,G*5.2));b+=G*2.3+pn*.85;const qn=(Math.sin(b)*.02+Math.sin(b*.57)*.014)*c(y.y+R-r,.04,.22);Be=a(Be,_()?qn:Math.sin(5*Ce)*.035*Qi,18,G),ze()}function We(){return{position:y.toArray(),eye:R,stroke:b,stepOffset:E,yaw:U,pitch:B,targetYaw:q,targetPitch:X,distance:Ce,bob:Be,kick:ae,vx:Z,vz:K,vy:oe,lift:fe,jump:ge,nativeCapture:M,playing:D,rideHeading:te,flight:d,keys:[...A]}}function $(G){y.fromArray(G.position),d=G.flight??!1,he=w=0,R=G.eye??1.62,b=G.stroke??0,E=G.stepOffset??0,{yaw:U,pitch:B,targetYaw:q,targetPitch:X,distance:Ce,bob:Be,kick:ae,vx:Z,vz:K,vy:oe,lift:fe,jump:ge,nativeCapture:M,playing:D,rideHeading:te}=G,A.clear();for(const ee of G.keys)A.add(ee);Ee.hidden=!Ge(),ze()}function de(){d=xe=!1,w=0,te=void 0,A.clear(),Z=K=oe=fe=ge=Ce=E=Be=ae=b=0,y.set(0,Math.max(n(0,0),p),0),U=q=0,B=X=-.15,R=_()?1.54:1.62,he=0,Ae(0),ze()}return{position:y,update:ve,captured:Ge,walking:S,swimming:_,waterDepth:m,underwater:v,flying:()=>d,riding:()=>te!==void 0,snapshot:We,restore:$,reset:de,cast(){D&&(ae=.019)},dispose(G=!1){T.abort(),ue(),!G&&Oe()&&document.exitPointerLock(),Ee.remove()}}}const{sin:lo,cos:pf,PI:ma,hypot:mf}=Math,{clamp:sb}=Xn;function Nc(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?sb(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function rb(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new z),u=(x,y)=>x*x+y*y<1e4&&e(x,y)>n+.14&&!t(x,y),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function h(x,y,m,d){if(!u(x,y))return!1;l[0].set(x,e(x,y),y);for(let w=1;w<=o;w++){const _=a==="circuit"?(w-1)*2*ma/o:a==="slalom"?w===1?0:w%2?-.58:.58:.37*lo((w-1)*1.2),v=lo(m+_),R=pf(m+_),b=l[w-1],E=w===1&&a!=="circuit"?4:d,C=l[w].set(b.x+E*v,0,b.z+E*R);if(!u(C.x,C.z))return!1;C.y=e(C.x,C.z);for(const T of[-c,c]){const F=C.x+R*T,D=C.z-v*T;if(!u(F,D)||Math.abs(e(F,D)-C.y)>.8)return!1}let A=b.y;for(let T=.21;T<E;T+=.21){const F=b.x+T*v,D=b.z+T*R,U=e(F,D);if(Math.abs(U-A)>.31||U<=n+.14||t(F,D))return!1;A=U}}return!0}const p=Math.atan2(r.x,r.z);for(const x of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const y of[5.6,4.3,3.5])if(h(i.x,i.z,p+x*ma/8,y))return l;f.sort(([x,y],[m,d])=>mf(x-i.x,y-i.z)-mf(m-i.x,d-i.z));for(const x of[5.6,4.3,3.5])for(const[y,m]of f)for(let d=0;d<16;d++)if(h(y,m,ma*.5+d*ma/8,x))return l;return[]}function ob(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new Ze;u.name="Sun run";const f=new bn({color:16755991}),h=new bn({color:16776160}),p=new bn({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),x=new bn({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),y=new po(1,.055,8,56),m=new po(.97,.019,6,56),d=new po(1,.108,6,56),w=new Na(1),_=new Ze;_.add(new st(y,f),new st(m,h),new st(d,x));const v=new st(y,p),R=new Ze;for(const ve of[!0,!1]){const We=new st(w,h);We.scale.set(ve?.105:.25,ve?.32:.085,.1),R.add(We)}_.add(R);const b=new sn,E=new Oi(w,h,26);E.frustumCulled=!1;const C=new Oi(w,f,9);C.frustumCulled=!1,u.add(_,v,E,C);const A=document.createElement("div");A.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const T=document.createElement("div");T.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const F=document.createElement("span"),D=document.createElement("span");F.style.color="#ffe095",T.append(F,D);const U=document.createElement("div");U.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",A.append(T,U);let B;function q(){if(!(document.hidden||!window.AudioContext))try{B??=new AudioContext,B.state==="suspended"&&B.resume().catch(()=>{})}catch{}}function X(ve,We=0){if(!B||B.state!=="running")return;const $=B.currentTime+We,de=B.createOscillator(),G=B.createGain();de.frequency.value=329.63*2**(ve/12),G.gain.setValueAtTime(1e-4,$),G.gain.exponentialRampToValueAtTime(.085,$+.009),G.gain.exponentialRampToValueAtTime(1e-4,$+.42),de.connect(G),G.connect(B.destination),de.onended=()=>{de.disconnect(),G.disconnect()},de.start($),de.stop($+.43)}let Z=Nc(!0),K,oe=!1,fe=0;const ge=ve=>a.toggleAttribute("data-racing",ve);let Ce=[],Be="idle",ae="",xe=0,te=0,M=0,ye=-10,I=0,Oe;const Ge=ve=>Math.max(0,ve).toFixed(2)+"s",S={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},Ee=new z,H=new z;function ue(ve,We){const $=Ce[We-1],de=Ce[We];ve.position.copy(de),ve.position.y+=Math.max(1.1,Z.radius),ve.rotation.y=Math.atan2($.x-de.x,$.z-de.z),ve.scale.setScalar(Z.radius)}function pe(){const ve=Ce[I],We=Ce[I+1];ue(_,I+1),v.visible=I+1<Z.count,v.visible&&ue(v,I+2);for(let $=0;$<C.count;$++)H.lerpVectors(ve,We,($+1)/(C.count+1)),b.position.set(H.x,i(H.x,H.z)+.15,H.z),b.rotation.set(0,_.rotation.y,0),b.scale.set(.045,.06,.135),b.updateMatrix(),C.setMatrixAt($,b.matrix);C.instanceMatrix.needsUpdate=!0}function Ne(){if(!(!Ce.length||c()||l())){if(oe){const[ve,We]=Ce,$=Math.atan2(ve.x-We.x,ve.z-We.z);n.restore({...n.snapshot(),position:ve.toArray(),yaw:$,targetYaw:$,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}Me()}}function Me(){Be="ready",te=I=M=0,ye=-10,_.visible=C.visible=!0,E.visible=!1,pe(),ge(!1),D.style.color="white",F.textContent=S[Z.layout],D.textContent="Run through the gold ring to start",U.textContent=""}function Ke(){Oe?.abort(),Oe=void 0,u.removeFromParent(),A.remove(),ge(!1),Be="idle",Ce=[],K=void 0,I=te=xe=0}function re(ve,We){if(K=ve,Z=Nc(ve),e.getWorldDirection(Ee),Ce=We??rb(Z,i,r,o,n.position,Ee),a.append(A),M=0,!Ce.length){Be="blocked",ge(!1),u.removeFromParent(),F.textContent="No clear route",D.textContent="Try fewer rings",U.textContent="";return}ae="summer.run."+JSON.stringify([Z,Ce.map(G=>[G.x.toFixed(1),G.z.toFixed(1)])]);try{xe=Number(Ao.getItem(ae))||0}catch{xe=0}if(u.parent||s.add(u),Me(),Oe)return;Oe=new AbortController;const{signal:$}=Oe,de=()=>{(oe||Be!=="ready")&&Ne()};window.addEventListener("keydown",G=>{G.repeat||G.isComposing||G.ctrlKey||G.altKey||G.metaKey||G.defaultPrevented||G.target instanceof HTMLElement&&G.target.matches("textarea,input,[contenteditable=true]")||!oe&&!n.captured()||(q(),G.code==="KeyR"&&de())},{signal:$}),window.addEventListener("summer:walk",G=>{const ee=G.detail;ee?.code==="KeyR"&&ee.down&&de(),ee?.down&&q()},{signal:$}),window.addEventListener("summer:restart",Ne,{signal:$}),t.addEventListener("pointerdown",q,{signal:$})}function N(ve){Be=ve?"expired":"finished",fe=M,ge(!1),_.visible=v.visible=C.visible=!1;const We=!ve&&(!xe||te<xe);if(We){xe=te;try{Ao.setItem(ae,String(xe))}catch{}}F.textContent=ve?"Time up":We?"Personal best":"Finished",D.textContent=Ge(te),U.textContent=(xe&&!We?"Best "+Ge(xe)+" · ":"")+"R to retry",ve?(X(3),X(-2,.15)):(X(12,.09),X(16,.19),X(19,.3),X(24,.46))}function P(ve,We){return ve.layout===We.layout&&ve.count===We.count&&ve.seconds===We.seconds&&ve.radius===We.radius}function J(ve){return ve.length&&ve.every((We,$)=>{if(r(We.x,We.z))return!1;if($===0)return!0;for(let de=.05;de<1;de+=.05)if(H.lerpVectors(ve[$-1],We,de),r(H.x,H.z))return!1;return!0})}function he(){if(Ce.length)return{rules:Z,route:Ce,phase:Be,index:I,elapsed:te,time:M,finishedAt:fe,progress:F.textContent,guide:U.textContent}}function Ae(ve,We){if(P(Nc(We),ve.rules)){if(!J(ve.route))return re(We);Ce!==ve.route&&re(We,ve.route),{phase:Be,index:I,elapsed:te,time:M,finishedAt:fe}=ve,Be==="running"?(ge(!0),F.textContent=ve.progress,pe()):(Be==="finished"||Be==="expired")&&(_.visible=v.visible=C.visible=!1,F.textContent=ve.progress,D.textContent=Ge(te),U.textContent=ve.guide)}}function we(ve,We,$=!1){const de=$!==oe;if(oe=$,!We){Be!=="idle"&&Ke();return}if(K!==We){const ce=Nc(We);P(ce,Z)&&J(Ce)?K=We:re(We)}M+=ve;const G=l()||c()||!oe&&(n.flying()||n.swimming());if(Be==="blocked"){A.hidden=G||M>5;return}if(de){if(oe&&!c())Ne();else if(Me(),!oe&&!ve)return}if(G){A.hidden=!0,Be==="running"&&!l()&&Me(),ge(!1);return}if((Be==="expired"||Be==="finished")&&!oe&&M-fe>5&&(Me(),M=12),Be==="running"&&!a.hasAttribute("data-racing")&&ge(!0),A.hidden=!1,Be==="running"||Be==="ready"){if(R.rotation.z=M*.84,R.position.y=.09*lo(M*3),x.opacity=.23+.08*pf(M*4),Be==="running"){te+=ve;const De=Z.seconds-te;if(D.textContent=Ge(Z.seconds?De:te),D.style.color=Z.seconds&&De<3?"#ffb99b":"white",Z.seconds&&De<=0){N(!0);return}}const ce=Ce[I+1],Pe=ce.x-n.position.x,Ue=ce.z-n.position.z,je=mf(Pe,Ue);e.getWorldDirection(Ee);const Y=Math.atan2(Ee.x*Ue-Ee.z*Pe,Ee.x*Pe+Ee.z*Ue);Be==="ready"&&!oe&&M>9&&(je>6||Math.abs(Y)>1)&&(A.hidden=!0),Math.abs(Y)>.78?U.textContent=Y<0?"← Turn left":"Turn right →":Be==="running"?U.textContent="Shift to sprint · R to retry":U.textContent="WASD to move · Shift to sprint"+(xe?" · Best "+Ge(xe):""),je<=Z.radius*.92&&Math.abs(n.position.y-ce.y)<1.6&&(ye=M,E.position.copy(_.position),E.rotation.copy(_.rotation),X([0,2,4,7,9,12,14,16][I%8]),n.cast(),Be="running",ge(!0),F.textContent=++I+" / "+Z.count,D.textContent=Ge(Z.seconds?Z.seconds-te:te),I===Z.count?N(!1):pe())}const ee=M-ye;if(E.visible=ee<.54,E.visible){const ce=ee/.54;for(let Pe=0;Pe<E.count;Pe++){const Ue=Pe*ma*2/E.count,je=Z.radius*(.8+ce*(.8+.3*lo(Pe*3)));b.position.set(pf(Ue)*je,lo(Ue)*je-ce*ce*.7,lo(Pe)*ce),b.rotation.set(ce,Ue,Ue+ce),b.scale.set(.17,.035,.06).multiplyScalar(1-ce),b.updateMatrix(),E.setMatrixAt(Pe,b.matrix)}E.instanceMatrix.needsUpdate=!0}}function ze(){Ke(),B&&B.close().catch(()=>{}),E.dispose(),C.dispose();for(const ve of[y,m,d,w,h,f,p,x])ve.dispose()}function He(){return{phase:Be,gate:I,total:Z.count,elapsed:te,best:xe}}return{update:we,state:He,save:he,resume:Ae,dispose:ze}}const fa=new z;function Ci(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;fa.copy(e),fa[n]=0,fa.normalize();const l=.5*o/(o+a),u=1-fa.angleTo(s)/c;return Math.sign(fa[t])===1?u*l:a/(o+a)+l+l*(1-u)}class ab extends Is{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,x=new z,y=.5/i;for(let m=0,d=0;m<u.length;m+=3,d+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*r,u[m+1]=l.y*Math.sign(a.y)+c.y*r,u[m+2]=l.z*Math.sign(a.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),h[d+0]=Ci(x,c,"z","y",r,n),h[d+1]=1-Ci(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),h[d+0]=1-Ci(x,c,"z","y",r,n),h[d+1]=1-Ci(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),h[d+0]=1-Ci(x,c,"x","z",r,e),h[d+1]=Ci(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),h[d+0]=1-Ci(x,c,"x","z",r,e),h[d+1]=1-Ci(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),h[d+0]=1-Ci(x,c,"x","y",r,e),h[d+1]=1-Ci(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),h[d+0]=Ci(x,c,"x","y",r,e),h[d+1]=1-Ci(x,c,"y","x",r,t);break}}}const pp={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},gf=Math.PI/180;function cb([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new ab(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new Po(.5,20,12):new Fi(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:h,normal:p,uv:x}=f.attributes,y=new ht(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),m=new Float32Array(h.count*3),d=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let w=0;w<h.count;w++){let _=x.getX(w),v=x.getY(w);if(u){const b=Math.floor(w*3/h.count),E=b===0?o:i,C=b===1?o:r;_*=E/l,v*=C/l,a==="planks"&&C>E&&([_,v]=[v,-_])}else s!=="ball"&&Math.abs(p.getY(w))>.9999?(_*=i/l,v*=o/l):(_*=d,v*=r/l);x.setXY(w,_+e*.317,v+n*.413);const R=.88+.12*(h.getY(w)/r+.5);m[3*w]=y.r*R,m[3*w+1]=y.g*R,m[3*w+2]=y.b*R}return f.setAttribute("color",new cn(m,3)),f.clearGroups(),f.rotateY(c*gf).translate(e,t,n)}function lb(s){const e=new Ze;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new Ze;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(pp,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(cb(a,c==="paint"?1:pp[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Pn({roughness:.7}):U2(a);l.vertexColors=!0;const u=new st(c.length===1?c[0]:UM(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return xf.delete(s),e}function ub(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const h=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:h,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*gf),cos:Math.cos(u*gf)})}return{radius:e,bodies:t}}const xf=new WeakMap;function b0(s){let e=xf.get(s);return e||(e=ub(s),xf.set(s,e)),e}function fb(s){return b0(s).radius}function hb(s,e,t,n,i=0,r=1.62){for(const o of b0(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const w=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-w*w))}const u=e-o.x,f=t-o.z,{sin:h,cos:p}=o,x=o.a*l,y=o.b*l,m=Math.abs(u*p-f*h),d=Math.abs(u*h+f*p);if(!(m>x+n||d>y+n)){if(o.box){if(m<=x&&d<=y||Math.max(0,m-x)**2+Math.max(0,d-y)**2<n*n)return!0}else if(x===y){if(m*m+d*d<=(x+n)**2)return!0}else if((m/(x+n))**2+(d/(y+n))**2<=1)return!0}}return!1}function db(s,e,t,n,i=-.75,r){const o=F2(),a=new Map;new z,new z,new z,new z,new z;const c=new W1;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(m,d,w,_,v=!1){let R=1/0,b=-1/0;const E=v?12:2;for(let T=-E;T<=E;T++){const F=2.76*T/E;for(let D=-E;D<=E;D++){const U=2.15*D/E,B=t(m+_*F+w*U,d-w*F+_*U);R=Math.min(R,B),b=Math.max(b,B)}}const C=t(m+3.14*w,d+3.14*_),A=Math.max(C,b-.2);return{lo:R,hi:b,entry:C,base:A}}function h(m,d,w=d){}function p(m){m.removeFromParent(),m.traverse(d=>{if(d instanceof st){d.geometry.dispose();for(const w of[d.material].flat())w.dispose()}})}function x(m,d,w,_){if(m!=="bridge"&&m!=="house"&&m!=="tower")return{y:m==="water"||m==="boat"?i:t(d,w),depth:0,drop:0};const v=Math.sin(_),R=Math.cos(_),{lo:b,hi:E,base:C,entry:A}=f(d,w,v,R,!0);let T=C,F=b;if(m==="bridge"){const D=[-5,5].map(U=>t(d+U*v,w+U*R));T=Math.max(i+.06,...D.map(U=>U-.11)),F=Math.min(...D);for(const U of[-1.48,1.48])for(const B of[-5.39,-4.61,4.61,5.39])F=Math.min(F,t(d+U*R+B*v,w-U*v+B*R))}else m==="tower"&&(T=Math.max(t(d,w),E-.5));return{y:T,depth:T-F,drop:C-A}}function y(m=[],d=!0){if(!Array.isArray(m))return;const w=new Set;for(const v of m){if(!(v?.kind==="prop"?Array.isArray(v.pieces)&&v.pieces.length&&v.pieces.every(b=>Array.isArray(b)&&["box","ball","cylinder","cone"].includes(b[0])&&b.length>=8&&b.slice(1,7).every(Number.isFinite)&&Math.min(b[4],b[5],b[6])>0&&typeof b[7]=="string"&&Number.isFinite(b[8]??0)):["house","tower","bridge"].includes(v?.kind))||!v.id||w.has(v.id)||![v.x,v.z,v.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");w.add(v.id)}const _=new Set(a.keys());for(const v of m){_.delete(v.id);const R=JSON.stringify(v),b=a.get(v.id);if(b?.key===R)continue;const E=JSON.stringify([v.kind,v.x,v.z,v.yaw,v.color,v.pieces,v.anchor]);if(b?.structure===E){J2(b.group,v.style,v.finishes),Object.assign(b.group.userData,{style:v.style,finishes:v.finishes}),d&&n.build(b.group),b.key=R;continue}const{x:C,z:A}=v,T=v.yaw??0,F=v.kind==="prop"?v.pieces:void 0,{y:D,depth:U,drop:B}=x(F&&v.anchor==="water"?"water":v.kind,C,A,T),q=F?lb(F):Q2(v.kind,v.color,v.style,v.finishes,U,B);q.userData.summerPart=v.kind,q.userData.summerLevelId=v.id,Object.assign(q.userData,{style:v.style,finishes:v.finishes,stepDrop:B}),F&&(q.userData.pieces=F,q.userData.radius=Math.max(.6,fb(F)+.28)),q.position.set(C,D,A),q.rotation.y=T,b&&p(b.group),s.add(q),a.set(v.id,{key:R,structure:E,group:q}),d&&n.build(q)}for(const v of _)p(a.get(v).group),a.delete(v)}return{sync:y,look:h,foundation:x,target:()=>l,baseHeight:(m,d,w,_=0)=>x(m,d,w,_).y,ids:()=>[...a.keys()],object:m=>a.get(m)?.group,floor(m,d,w){let _;for(const{group:v}of a.values()){const R=m-v.position.x,b=d-v.position.z;if(R*R+b*b>36)continue;const E=Math.sin(v.rotation.y),C=Math.cos(v.rotation.y),A=w===void 0?void 0:w-v.position.y,T=Z2(v.name,R*C-b*E,R*E+b*C,v.userData.stepDrop,A);T!==void 0&&(_=Math.max(_??-1/0,v.position.y+T))}return _},update(m){let d=!1;for(const{group:w}of a.values())K2(w,e.position,m)&&(d=!0);return d},blocks(m,d,w,_){for(const{group:v}of a.values()){const R=m-v.position.x,b=d-v.position.z;if(R*R+b*b>(v.userData.radius??6)**2)continue;const E=Math.sin(v.rotation.y),C=Math.cos(v.rotation.y),A=w===void 0?void 0:w-v.position.y;if(v.userData.pieces){if(hb(v.userData.pieces,R*C-b*E,R*E+b*C,.28,A,_))return!0}else if($2(v.name,R*C-b*E,R*E+b*C,.28,v,A,_))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:m}of a.values())p(m)}}}const pb=!1,mb=!1,gb="day",xb=[],vb={rings:pb,swing:mb,mood:gb,builds:xb};document.documentElement.dataset.summerSketch="true";const{view:dn,part:Wn,commit:mp,current:gp}=NM(),{scene:kn,renderer:io,canvas:js,camera:Jn}=dn,Uc=Wn("sound",tb,js.parentElement),so="levels/main.level.json",xp=x2,vp=void 0;if(xp!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),Uc.update(a,!0),n.update(dn.time+=o,o,a||!n.building())},e=function(o){if(!gp())return;dn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=Wn("game",y2,xp,dn),n=Wn("gameCompanion",dp,kn,Jn,void 0,void 0,!1);dn.ground=()=>0,dn.collisions=()=>!1,io.shadowMap.enabled=io.shadowMap.autoUpdate=!0;const i=mp(void 0,{activeScene:so,getState:()=>({game:t.state(),eye:Jn.position.toArray(),direction:Jn.getWorldDirection(new z).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),Uc.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:h.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:x.save(),race:p.save()}},e=function(E){c.restore(E.boat),l.restore(E.rowing);const C=E.relay&&!d.swing?E.relay.home:E.player;h.restore({...C,keys:[],playing:!1,nativeCapture:dn.nativeCapture}),d.swing&&E.relay&&x.resume(E.relay),!d.swing&&d.rings&&E.race&&p.resume(E.race,d.rings)},t=function(E,C){const A=dn.time+=E;h.update(E,C,c.control),x.update(E,C,d.swing),f.update(E)&&(io.shadowMap.needsUpdate=!0),f.look(A,C||h.captured()||h.walking(),h.captured()),m.update(C),Uc.update(C),p.update(E,!d.swing&&d.rings,C),i.update(A),o.update(A),u.update(A,E,C),c.update(A,C),l.update(A,E,C,h.position,d.rowing),y.update(C,d.mood),r.update(Jn.position),a.update(A);const T=new Set(d.builds?.map(B=>B.id)??[]),F=new Set([]);if(vp?.previousLevel!==d.activeScene||!T.equals(F)||vp?.irrigationCached===!1){d.irrigation={};for(const B of d.builds??[])if(B.kind==="plot"&&B.x!==void 0&&B.z!==void 0){const X=Math.hypot(B.x,B.z)<30&&Math.abs((B.y??0)-w)<5;d.irrigation[B.id]=X;const Z=f.object(B.id);Z&&(Z.traverse(K=>{K.userData&&K.userData.waterDrop&&(K.userData.waterDrop.visible=X),K.userData&&K.userData.glowMat&&(K.material.opacity=X?1:.7,K.material.needsUpdate=!0)}),B.watered=X)}}},n=function(E){if(!gp())return;dn.frame=requestAnimationFrame(n);const C=v.getMode()==="play";if(!C&&!h.captured()&&!h.walking()&&E>b&&E-b<32.333333333333336)return;const A=Math.min(.06,(E-b)/1e3);b=E,C||t(A,!1),v.tick(A,T=>t(T,!0))};dn.parts.has("game")&&(Jn.copy(new Nn(68,Jn.aspect,.08,1200),!1),kn.background=kn.environment=kn.fog=null);const i=Wn("mountains",R2,kn),r=Wn("valley",b2,kn,io),o=Wn("grass",H2,kn,r.ground),a=Wn("water",C2,kn,io,Jn),c=Wn("boat",k2,kn,a.level,js.parentElement,r.ground,dn.blocks),l=Wn("rowingChallenge",I2,kn,js.parentElement,a.level,c),u=Wn("summer",dp,kn,Jn,r.ground,r.avoidance),f=Wn("site",db,kn,Jn,r.ground,u,a.level,r.clearSite);dn.ground=(E,C,A)=>f.floor(E,C,A)??r.ground(E,C);const h=Wn("player",ib,kn,Jn,js,dn.support,dn.blocks,a.level),p=Wn("pulse",ob,kn,Jn,js,h,dn.support,dn.blocks,a.level),x=Wn("swing",Y2,kn,Jn,js,h),y=Wn("direction",W2,kn,js),m=Wn("hand",eb,kn,Jn,js,f,dn.place,dn.finish);let d=vb;const w=-.75;f.sync(d.builds,!1),d.irrigation=d.irrigation??{};let _;dn.bridge?.getMode()==="play"&&(_=s());const v=mp(h,{activeScene:so,getState:()=>({swimming:h.swimming(),underwater:h.underwater(),flying:h.flying(),swing:x.state(),mood:y.state(),rowing:l.state(),race:p.state(),player:h.position.toArray(),boat:c.state(),rings:d.rings,builds:f.ids(),eye:Jn.position.toArray(),direction:Jn.getWorldDirection(new z).toArray(),target:f.target()}),setMode(E){const C=E==="play";Uc.update(C),m.update(C),C&&(_&&(p.update(0,!d.swing&&d.rings,!1),x.update(0,!1,d.swing)),_??=s(),c.reset(),l.reset(),h.reset()),p.update(0,!d.swing&&d.rings,C),x.update(0,C,d.swing),C||(h.update(0,!1),_&&(e(_),_=void 0),f.look(dn.time,!1))},loadScene:R},u.build,t);window.addEventListener("summer:water-plot",E=>{const C=d.builds?.filter(A=>A.kind==="plot")??[];for(const A of C){d.irrigation||(d.irrigation={}),d.irrigation[A.id]=!0;const T=f.object(A.id);T&&T.traverse(F=>{F instanceof st&&(F.userData&&F.userData.glowMat&&(F.userData.glowMat.opacity=1),F.material&&(F.material.needsUpdate=!0))})}});async function R(E){const C=++dn.levelVersion;if(E.replace(/^\.\//,"")!==so)throw new Error("Unknown level "+E);const A=await fetch("./"+so,{cache:"no-store"});if(!A.ok)throw new Error("Cannot load "+so);const T=await A.json();if(C===dn.levelVersion){if(!Array.isArray(T?.builds))throw new Error("Incomplete level. Kept the current world.");if(dn.options.loadScene!==R)return dn.options.loadScene?.(so);f.sync(T.builds),io.shadowMap.needsUpdate=!0,d=T}}let b=performance.now();n(b)}document.querySelector("#summer-loader")?.remove();const _b=document.getElementById("loader-overlay"),yb=document.getElementById("loader-percent");document.getElementById("loader-subtext");const Mb=document.getElementById("loader-progress-fill");setTimeout(()=>{_b.classList.add("is-hidden")},1e3);let ha=0;const bb=setInterval(()=>{ha+=Math.random()*15,ha>=95&&(ha=95,clearInterval(bb)),yb.textContent=Math.round(ha)+"%",Mb.style.width=ha+"%"},200);
