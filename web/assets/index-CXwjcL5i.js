(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lf="172",z0=0,ph=1,B0=2,ap=1,cp=2,Ts=3,os=0,Zn=1,gi=2,Zs=0,ao=1,_a=2,mh=3,gh=4,H0=5,pr=100,V0=101,G0=102,W0=103,X0=104,q0=200,Y0=201,j0=202,K0=203,cu=204,lu=205,$0=206,Z0=207,J0=208,Q0=209,em=210,tm=211,nm=212,im=213,sm=214,uu=0,fu=1,hu=2,po=3,du=4,pu=5,mu=6,gu=7,lp=0,rm=1,om=2,Js=0,am=1,cm=2,lm=3,um=4,fm=5,hm=6,dm=7,xu="attached",pm="detached",up=300,mo=301,go=302,vu=303,_u=304,Wc=306,as=1e3,Ks=1001,zc=1002,Jn=1003,fp=1004,ua=1005,si=1006,Pc=1007,Rs=1008,cs=1009,hp=1010,dp=1011,ya=1012,uf=1013,_r=1014,Xi=1015,Eo=1016,ff=1017,hf=1018,xo=1020,pp=35902,mp=1021,gp=1022,Ci=1023,xp=1024,vp=1025,co=1026,vo=1027,Xc=1028,df=1029,_p=1030,pf=1031,mf=1033,Lc=33776,Ic=33777,Dc=33778,Nc=33779,yu=35840,Mu=35841,bu=35842,wu=35843,Su=36196,Eu=37492,Tu=37496,Au=37808,Ru=37809,Cu=37810,Pu=37811,Lu=37812,Iu=37813,Du=37814,Nu=37815,Uu=37816,Fu=37817,Ou=37818,ku=37819,zu=37820,Bu=37821,Uc=36492,Hu=36494,Vu=36495,yp=36283,Gu=36284,Wu=36285,Xu=36286,Ma=2300,ba=2301,ml=2302,xh=2400,vh=2401,_h=2402,mm=2500,gm=0,Mp=1,qu=2,xm=3200,vm=3201,bp=0,_m=1,js="",vn="srgb",Qn="srgb-linear",Bc="linear",on="srgb",Dr=7680,yh=519,ym=512,Mm=513,bm=514,wp=515,wm=516,Sm=517,Em=518,Tm=519,Yu=35044,Am=35048,Mh="300 es",Cs=2e3,Hc=2001;class To{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bh=1234567;const da=Math.PI/180,_o=180/Math.PI;function Pi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Lt(s,e,t){return Math.max(e,Math.min(t,s))}function gf(s,e){return(s%e+e)%e}function Rm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Cm(s,e,t){return s!==e?(t-s)/(e-s):0}function pa(s,e,t){return(1-t)*s+t*e}function Pm(s,e,t,n){return pa(s,e,1-Math.exp(-t*n))}function Lm(s,e=1){return e-Math.abs(gf(s,e*2)-e)}function Im(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Dm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Nm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Um(s,e){return s+Math.random()*(e-s)}function Fm(s){return s*(.5-Math.random())}function Om(s){s!==void 0&&(bh=s);let e=bh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function km(s){return s*da}function zm(s){return s*_o}function Bm(s){return(s&s-1)===0&&s!==0}function Hm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Vm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Gm(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function en(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Vn={DEG2RAD:da,RAD2DEG:_o,generateUUID:Pi,clamp:Lt,euclideanModulo:gf,mapLinear:Rm,inverseLerp:Cm,lerp:pa,damp:Pm,pingpong:Lm,smoothstep:Im,smootherstep:Dm,randInt:Nm,randFloat:Um,randFloatSpread:Fm,seededRandom:Om,degToRad:km,radToDeg:zm,isPowerOfTwo:Bm,ceilPowerOfTwo:Hm,floorPowerOfTwo:Vm,setQuaternionFromProperEuler:Gm,normalize:en,denormalize:Wi};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pt{constructor(e,t,n,i,r,o,a,c,l){Pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],y=i[0],m=i[3],d=i[6],b=i[1],_=i[4],x=i[7],R=i[2],M=i[5],S=i[8];return r[0]=o*y+a*b+c*R,r[3]=o*m+a*_+c*M,r[6]=o*d+a*x+c*S,r[1]=l*y+u*b+f*R,r[4]=l*m+u*_+f*M,r[7]=l*d+u*x+f*S,r[2]=h*y+p*b+g*R,r[5]=h*m+p*_+g*M,r[8]=h*d+p*x+g*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,p=l*r-o*c,g=t*f+n*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=f*y,e[1]=(i*l-u*n)*y,e[2]=(a*n-i*o)*y,e[3]=h*y,e[4]=(u*t-i*c)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gl=new Pt;function Sp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function wa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wm(){const s=wa("canvas");return s.style.display="block",s}const wh={};function no(s){s in wh||(wh[s]=!0,console.warn(s))}function Xm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function qm(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ym(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Sh=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jm(){const s={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===on&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===on&&(i.r=lo(i.r),i.g=lo(i.g),i.b=lo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===js?Bc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qn]:{primaries:e,whitePoint:n,transfer:Bc,toXYZ:Sh,fromXYZ:Eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:on,toXYZ:Sh,fromXYZ:Eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),s}const Xt=jm();function Ps(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Nr;class Km{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nr===void 0&&(Nr=wa("canvas")),Nr.width=e.width,Nr.height=e.height;const n=Nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ps(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ps(t[n]/255)*255):t[n]=Ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $m=0;class Ep{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(xl(i[o].image)):r.push(xl(i[o]))}else r=xl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function xl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Km.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zm=0;class mn extends To{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,n=Ks,i=Ks,r=si,o=Rs,a=Ci,c=cs,l=mn.DEFAULT_ANISOTROPY,u=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Pi(),this.name="",this.source=new Ep(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==up)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case as:e.x=e.x-Math.floor(e.x);break;case Ks:e.x=e.x<0?0:1;break;case zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case as:e.y=e.y-Math.floor(e.y);break;case Ks:e.y=e.y<0?0:1;break;case zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=up;mn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,n=0,i=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],g=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(p+1)/2,R=(d+1)/2,M=(u+h)/4,S=(f+y)/4,C=(g+m)/4;return _>x&&_>R?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=M/n,r=S/n):x>R?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=M/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=S/r,i=C/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-y)/b,this.z=(h-u)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jm extends To{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Ep(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class er extends Jm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Tp extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qm extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(f!==y||c!==h||l!==p||u!==g){let m=1-a;const d=c*h+l*p+u*g+f*y,b=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){const R=Math.sqrt(_),M=Math.atan2(R,d*b);m=Math.sin(m*M)/R,a=Math.sin(a*M)/R}const x=a*b;if(c=c*m+h*x,l=l*m+p*x,u=u*m+g*x,f=f*m+y*x,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=R,l*=R,u*=R,f*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*p-l*h,e[t+1]=c*g+u*h+l*f-a*p,e[t+2]=l*g+u*p+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),h=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vl=new z,Th=new ls;class Sn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),Ka.subVectors(this.max,Go),Ur.subVectors(e.a,Go),Fr.subVectors(e.b,Go),Or.subVectors(e.c,Go),Fs.subVectors(Fr,Ur),Os.subVectors(Or,Fr),rr.subVectors(Ur,Or);let t=[0,-Fs.z,Fs.y,0,-Os.z,Os.y,0,-rr.z,rr.y,Fs.z,0,-Fs.x,Os.z,0,-Os.x,rr.z,0,-rr.x,-Fs.y,Fs.x,0,-Os.y,Os.x,0,-rr.y,rr.x,0];return!_l(t,Ur,Fr,Or,Ka)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,Ur,Fr,Or,Ka))?!1:($a.crossVectors(Fs,Os),t=[$a.x,$a.y,$a.z],_l(t,Ur,Fr,Or,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ys),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ys=[new z,new z,new z,new z,new z,new z,new z,new z],zi=new z,ja=new Sn,Ur=new z,Fr=new z,Or=new z,Fs=new z,Os=new z,rr=new z,Go=new z,Ka=new z,$a=new z,or=new z;function _l(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){or.fromArray(s,r);const a=i.x*Math.abs(or.x)+i.y*Math.abs(or.y)+i.z*Math.abs(or.z),c=e.dot(or),l=t.dot(or),u=n.dot(or);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const eg=new Sn,Wo=new z,yl=new z;class Yi{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):eg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);const t=Wo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Wo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(yl)),this.expandByPoint(Wo.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ms=new z,Ml=new z,Za=new z,ks=new z,bl=new z,Ja=new z,wl=new z;class yr{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ml.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),ks.copy(this.origin).sub(Ml);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Za),a=ks.dot(this.direction),c=-ks.dot(Za),l=ks.lengthSq(),u=Math.abs(1-o*o);let f,h,p,g;if(u>0)if(f=o*c-a,h=o*a-c,g=r*u,f>=0)if(h>=-g)if(h<=g){const y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ml).addScaledVector(Za,h),p}intersectSphere(e,t){Ms.subVectors(e.center,this.origin);const n=Ms.dot(this.direction),i=Ms.dot(Ms)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,n,i,r){bl.subVectors(t,e),Ja.subVectors(n,e),wl.crossVectors(bl,Ja);let o=this.direction.dot(wl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ks.subVectors(this.origin,e);const c=a*this.direction.dot(Ja.crossVectors(ks,Ja));if(c<0)return null;const l=a*this.direction.dot(bl.cross(ks));if(l<0||c+l>o)return null;const u=-a*ks.dot(wl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,n,i,r,o,a,c,l,u,f,h,p,g,y,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,h,p,g,y,m)}set(e,t,n,i,r,o,a,c,l,u,f,h,p,g,y,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/kr.setFromMatrixColumn(e,0).length(),r=1/kr.setFromMatrixColumn(e,1).length(),o=1/kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,p=o*f,g=a*u,y=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=h-y*l,t[9]=-a*c,t[2]=y-h*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,p=c*f,g=l*u,y=l*f;t[0]=h+y*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=y+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,p=c*f,g=l*u,y=l*f;t[0]=h-y*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,p=o*f,g=a*u,y=a*f;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+y,t[1]=c*f,t[5]=y*l+h,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,p=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+g,t[10]=h-y*f}else if(e.order==="XZY"){const h=o*c,p=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+y,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tg,e,ng)}lookAt(e,t,n){const i=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),zs.crossVectors(n,di),zs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),zs.crossVectors(n,di)),zs.normalize(),Qa.crossVectors(di,zs),i[0]=zs.x,i[4]=Qa.x,i[8]=di.x,i[1]=zs.y,i[5]=Qa.y,i[9]=di.y,i[2]=zs.z,i[6]=Qa.z,i[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],y=n[6],m=n[10],d=n[14],b=n[3],_=n[7],x=n[11],R=n[15],M=i[0],S=i[4],C=i[8],A=i[12],T=i[1],U=i[5],I=i[9],N=i[13],k=i[2],W=i[6],G=i[10],Z=i[14],K=i[3],ie=i[7],fe=i[11],me=i[15];return r[0]=o*M+a*T+c*k+l*K,r[4]=o*S+a*U+c*W+l*ie,r[8]=o*C+a*I+c*G+l*fe,r[12]=o*A+a*N+c*Z+l*me,r[1]=u*M+f*T+h*k+p*K,r[5]=u*S+f*U+h*W+p*ie,r[9]=u*C+f*I+h*G+p*fe,r[13]=u*A+f*N+h*Z+p*me,r[2]=g*M+y*T+m*k+d*K,r[6]=g*S+y*U+m*W+d*ie,r[10]=g*C+y*I+m*G+d*fe,r[14]=g*A+y*N+m*Z+d*me,r[3]=b*M+_*T+x*k+R*K,r[7]=b*S+_*U+x*W+R*ie,r[11]=b*C+_*I+x*G+R*fe,r[15]=b*A+_*N+x*Z+R*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],y=e[7],m=e[11],d=e[15];return g*(+r*c*f-i*l*f-r*a*h+n*l*h+i*a*p-n*c*p)+y*(+t*c*p-t*l*h+r*o*h-i*o*p+i*l*u-r*c*u)+m*(+t*l*f-t*a*p-r*o*f+n*o*p+r*a*u-n*l*u)+d*(-i*a*u-t*c*f+t*a*h+i*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],y=e[13],m=e[14],d=e[15],b=f*m*l-y*h*l+y*c*p-a*m*p-f*c*d+a*h*d,_=g*h*l-u*m*l-g*c*p+o*m*p+u*c*d-o*h*d,x=u*y*l-g*f*l+g*a*p-o*y*p-u*a*d+o*f*d,R=g*f*c-u*y*c-g*a*h+o*y*h+u*a*m-o*f*m,M=t*b+n*_+i*x+r*R;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return e[0]=b*S,e[1]=(y*h*r-f*m*r-y*i*p+n*m*p+f*i*d-n*h*d)*S,e[2]=(a*m*r-y*c*r+y*i*l-n*m*l-a*i*d+n*c*d)*S,e[3]=(f*c*r-a*h*r-f*i*l+n*h*l+a*i*p-n*c*p)*S,e[4]=_*S,e[5]=(u*m*r-g*h*r+g*i*p-t*m*p-u*i*d+t*h*d)*S,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*d-t*c*d)*S,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*p+t*c*p)*S,e[8]=x*S,e[9]=(g*f*r-u*y*r-g*n*p+t*y*p+u*n*d-t*f*d)*S,e[10]=(o*y*r-g*a*r+g*n*l-t*y*l-o*n*d+t*a*d)*S,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*p-t*a*p)*S,e[12]=R*S,e[13]=(u*y*i-g*f*i+g*n*h-t*y*h-u*n*m+t*f*m)*S,e[14]=(g*a*i-o*y*i-g*n*c+t*y*c+o*n*m-t*a*m)*S,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*h+t*a*h)*S,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,p=r*u,g=r*f,y=o*u,m=o*f,d=a*f,b=c*l,_=c*u,x=c*f,R=n.x,M=n.y,S=n.z;return i[0]=(1-(y+d))*R,i[1]=(p+x)*R,i[2]=(g-_)*R,i[3]=0,i[4]=(p-x)*M,i[5]=(1-(h+d))*M,i[6]=(m+b)*M,i[7]=0,i[8]=(g+_)*S,i[9]=(m-b)*S,i[10]=(1-(h+y))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=kr.set(i[0],i[1],i[2]).length();const o=kr.set(i[4],i[5],i[6]).length(),a=kr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Bi.copy(this);const l=1/r,u=1/o,f=1/a;return Bi.elements[0]*=l,Bi.elements[1]*=l,Bi.elements[2]*=l,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=f,Bi.elements[9]*=f,Bi.elements[10]*=f,t.setFromRotationMatrix(Bi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Cs){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let p,g;if(a===Cs)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Hc)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Cs){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),h=(t+e)*l,p=(n+i)*u;let g,y;if(a===Cs)g=(o+r)*f,y=-2*f;else if(a===Hc)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const kr=new z,Bi=new ht,tg=new z(0,0,0),ng=new z(1,1,1),zs=new z,Qa=new z,di=new z,Ah=new ht,Rh=new ls;class qi{constructor(e=0,t=0,n=0,i=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class xf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ig=0;const Ch=new z,zr=new ls,bs=new ht,ec=new z,Xo=new z,sg=new z,rg=new ls,Ph=new z(1,0,0),Lh=new z(0,1,0),Ih=new z(0,0,1),Dh={type:"added"},og={type:"removed"},Br={type:"childadded",child:null},Sl={type:"childremoved",child:null};class nn extends To{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new z,t=new qi,n=new ls,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Pt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ec.copy(e):ec.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Xo,ec,this.up):bs.lookAt(ec,Xo,this.up),this.quaternion.setFromRotationMatrix(bs),i&&(bs.extractRotation(i.matrixWorld),zr.setFromRotationMatrix(bs),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(og),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}nn.DEFAULT_UP=new z(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hi=new z,ws=new z,El=new z,Ss=new z,Hr=new z,Vr=new z,Nh=new z,Tl=new z,Al=new z,Rl=new z,Cl=new kt,Pl=new kt,Ll=new kt;class xi{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hi.subVectors(e,t),i.cross(Hi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Hi.subVectors(i,t),ws.subVectors(n,t),El.subVectors(e,t);const o=Hi.dot(Hi),a=Hi.dot(ws),c=Hi.dot(El),l=ws.dot(ws),u=ws.dot(El),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ss.x),c.addScaledVector(o,Ss.y),c.addScaledVector(a,Ss.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Cl.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Cl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Cl,r.x),o.addScaledVector(Pl,r.y),o.addScaledVector(Ll,r.z),o}static isFrontFacing(e,t,n,i){return Hi.subVectors(n,t),ws.subVectors(e,t),Hi.cross(ws).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Hi.cross(ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return xi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Hr.subVectors(i,n),Vr.subVectors(r,n),Tl.subVectors(e,n);const c=Hr.dot(Tl),l=Vr.dot(Tl);if(c<=0&&l<=0)return t.copy(n);Al.subVectors(e,i);const u=Hr.dot(Al),f=Vr.dot(Al);if(u>=0&&f<=u)return t.copy(i);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Hr,o);Rl.subVectors(e,r);const p=Hr.dot(Rl),g=Vr.dot(Rl);if(g>=0&&p<=g)return t.copy(r);const y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Vr,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Nh.subVectors(r,i),a=(f-u)/(f-u+(p-g)),t.copy(i).addScaledVector(Nh,a);const d=1/(m+y+h);return o=y*d,a=h*d,t.copy(n).addScaledVector(Hr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},tc={h:0,s:0,l:0};function Il(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ct{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Xt.workingColorSpace){if(e=gf(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Il(o,r,e+1/3),this.g=Il(o,r,e),this.b=Il(o,r,e-1/3)}return Xt.toWorkingColorSpace(this,i),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const n=Ap[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return Xt.fromWorkingColorSpace(Bn.copy(this),e),Math.round(Lt(Bn.r*255,0,255))*65536+Math.round(Lt(Bn.g*255,0,255))*256+Math.round(Lt(Bn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Bn.copy(this),t);const n=Bn.r,i=Bn.g,r=Bn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=vn){Xt.fromWorkingColorSpace(Bn.copy(this),e);const t=Bn.r,n=Bn.g,i=Bn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+t,Bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bs),e.getHSL(tc);const n=pa(Bs.h,tc.h,t),i=pa(Bs.s,tc.s,t),r=pa(Bs.l,tc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new ct;ct.NAMES=Ap;let ag=0;class Li extends To{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=ao,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=lu,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cu&&(n.blendSrc=this.blendSrc),this.blendDst!==lu&&(n.blendDst=this.blendDst),this.blendEquation!==pr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _n extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wn=new z,nc=new Ke;class cn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yu,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),i=en(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yu&&(e.usage=this.usage),e}}class Rp extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Cp extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class zt extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let cg=0;const Si=new ht,Dl=new nn,Gr=new z,pi=new Sn,qo=new Sn,Dn=new z;class Qt extends To{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sp(e)?Cp:Rp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(Dn.addVectors(pi.min,qo.min),pi.expandByPoint(Dn),Dn.addVectors(pi.max,qo.max),pi.expandByPoint(Dn)):(pi.expandByPoint(qo.min),pi.expandByPoint(qo.max))}pi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Dn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Dn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Dn.fromBufferAttribute(a,l),c&&(Gr.fromBufferAttribute(e,l),Dn.add(Gr)),i=Math.max(i,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new z,c[C]=new z;const l=new z,u=new z,f=new z,h=new Ke,p=new Ke,g=new Ke,y=new z,m=new z;function d(C,A,T){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,T),u.sub(l),f.sub(l),p.sub(h),g.sub(h);const U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),a[C].add(y),a[A].add(y),a[T].add(y),c[C].add(m),c[A].add(m),c[T].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,A=b.length;C<A;++C){const T=b[C],U=T.start,I=T.count;for(let N=U,k=U+I;N<k;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const _=new z,x=new z,R=new z,M=new z;function S(C){R.fromBufferAttribute(i,C),M.copy(R);const A=a[C];_.copy(A),_.sub(R.multiplyScalar(R.dot(A))).normalize(),x.crossVectors(M,A);const U=x.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,U)}for(let C=0,A=b.length;C<A;++C){const T=b[C],U=T.start,I=T.count;for(let N=U,k=U+I;N<k;N+=3)S(e.getX(N+0)),S(e.getX(N+1)),S(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*u;for(let d=0;d<u;d++)h[g++]=l[p++]}return new cn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uh=new ht,ar=new yr,ic=new Yi,Fh=new z,sc=new z,rc=new z,oc=new z,Nl=new z,ac=new z,Oh=new z,cc=new z;class rt extends nn{constructor(e=new Qt,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ac.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Nl.fromBufferAttribute(f,e),o?ac.addScaledVector(Nl,u):ac.addScaledVector(Nl.sub(t),u))}t.add(ac)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(ic.containsPoint(ar.origin)===!1&&(ar.intersectSphere(ic,Fh)===null||ar.origin.distanceToSquared(Fh)>(e.far-e.near)**2))&&(Uh.copy(r).invert(),ar.copy(e.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){const m=h[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,R=_;x<R;x+=3){const M=a.getX(x),S=a.getX(x+1),C=a.getX(x+2);i=lc(this,d,e,n,l,u,f,M,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){const b=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);i=lc(this,o,e,n,l,u,f,b,_,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){const m=h[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,R=_;x<R;x+=3){const M=x,S=x+1,C=x+2;i=lc(this,d,e,n,l,u,f,M,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){const b=m,_=m+1,x=m+2;i=lc(this,o,e,n,l,u,f,b,_,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function lg(s,e,t,n,i,r,o,a){let c;if(e.side===Zn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===os,a),c===null)return null;cc.copy(a),cc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(cc);return l<t.near||l>t.far?null:{distance:l,point:cc.clone(),object:s}}function lc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,sc),s.getVertexPosition(c,rc),s.getVertexPosition(l,oc);const u=lg(s,e,t,n,sc,rc,oc,Oh);if(u){const f=new z;xi.getBarycoord(Oh,sc,rc,oc,f),i&&(u.uv=xi.getInterpolatedAttribute(i,a,c,l,f,new Ke)),r&&(u.uv1=xi.getInterpolatedAttribute(r,a,c,l,f,new Ke)),o&&(u.normal=xi.getInterpolatedAttribute(o,a,c,l,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new z,materialIndex:0};xi.getNormal(sc,rc,oc,h.normal),u.face=h,u.barycoord=f}return u}class Is extends Qt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function g(y,m,d,b,_,x,R,M,S,C,A){const T=x/S,U=R/C,I=x/2,N=R/2,k=M/2,W=S+1,G=C+1;let Z=0,K=0;const ie=new z;for(let fe=0;fe<G;fe++){const me=fe*U-N;for(let Re=0;Re<W;Re++){const ke=Re*T-I;ie[y]=ke*b,ie[m]=me*_,ie[d]=k,l.push(ie.x,ie.y,ie.z),ie[y]=0,ie[m]=0,ie[d]=M>0?1:-1,u.push(ie.x,ie.y,ie.z),f.push(Re/S),f.push(1-fe/C),Z+=1}}for(let fe=0;fe<C;fe++)for(let me=0;me<S;me++){const Re=h+me+W*fe,ke=h+me+W*(fe+1),se=h+(me+1)+W*(fe+1),ge=h+(me+1)+W*fe;c.push(Re,ke,ge),c.push(ke,se,ge),K+=6}a.addGroup(p,K,A),p+=K,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Kn(s){const e={};for(let t=0;t<s.length;t++){const n=yo(s[t]);for(const i in n)e[i]=n[i]}return e}function ug(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Pp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xt.workingColorSpace}const fg={clone:yo,merge:Kn};var hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=ug(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Lp extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Cs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hs=new z,kh=new Ke,zh=new Ke;class Nn extends Lp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,kh,zh),t.subVectors(zh,kh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(da*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wr=-90,Xr=1;class pg extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Nn(Wr,Xr,e,t);i.layers=this.layers,this.add(i);const r=new Nn(Wr,Xr,e,t);r.layers=this.layers,this.add(r);const o=new Nn(Wr,Xr,e,t);o.layers=this.layers,this.add(o);const a=new Nn(Wr,Xr,e,t);a.layers=this.layers,this.add(a);const c=new Nn(Wr,Xr,e,t);c.layers=this.layers,this.add(c);const l=new Nn(Wr,Xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Cs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ip extends mn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:mo,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mg extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ip(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Is(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:Zs});r.uniforms.tEquirect.value=t;const o=new rt(i,r),a=t.minFilter;return t.minFilter===Rs&&(t.minFilter=si),new pg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Qs{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=n}clone(){return new Qs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dp extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yu,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Yn=new z;class Mr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array),i=en(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array),i=en(i,this.array),r=en(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Np extends Li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qr;const Yo=new z,Yr=new z,jr=new z,Kr=new Ke,jo=new Ke,Up=new ht,uc=new z,Ko=new z,fc=new z,Bh=new Ke,Ul=new Ke,Hh=new Ke;class gg extends nn{constructor(e=new Np){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new Qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vf(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Mr(n,3,0,!1)),qr.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=qr,this.material=e,this.center=new Ke(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Up.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-jr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;hc(uc.set(-.5,-.5,0),jr,o,Yr,i,r),hc(Ko.set(.5,-.5,0),jr,o,Yr,i,r),hc(fc.set(.5,.5,0),jr,o,Yr,i,r),Bh.set(0,0),Ul.set(1,0),Hh.set(1,1);let a=e.ray.intersectTriangle(uc,Ko,fc,!1,Yo);if(a===null&&(hc(Ko.set(-.5,.5,0),jr,o,Yr,i,r),Ul.set(0,1),a=e.ray.intersectTriangle(uc,fc,Ko,!1,Yo),a===null))return;const c=e.ray.origin.distanceTo(Yo);c<e.near||c>e.far||t.push({distance:c,point:Yo.clone(),uv:xi.getInterpolation(Yo,uc,Ko,fc,Bh,Ul,Hh,new Ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function hc(s,e,t,n,i,r){Kr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(jo.x=r*Kr.x-i*Kr.y,jo.y=i*Kr.x+r*Kr.y):jo.copy(Kr),s.copy(e),s.x+=jo.x,s.y+=jo.y,s.applyMatrix4(Up)}const Vh=new z,Gh=new kt,Wh=new kt,xg=new z,Xh=new ht,dc=new z,Fl=new Yi,qh=new ht,Ol=new yr;class Ca extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xu,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dc),this.boundingBox.expandByPoint(dc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dc),this.boundingSphere.expandByPoint(dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fl.copy(this.boundingSphere),Fl.applyMatrix4(i),e.ray.intersectsSphere(Fl)!==!1&&(qh.copy(i).invert(),Ol.copy(e.ray).applyMatrix4(qh),!(this.boundingBox!==null&&Ol.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ol)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Gh.fromBufferAttribute(i.attributes.skinIndex,e),Wh.fromBufferAttribute(i.attributes.skinWeight,e),Vh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Wh.getComponent(r);if(o!==0){const a=Gh.getComponent(r);Xh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xg.copy(Vh).applyMatrix4(Xh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Fp extends nn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class _f extends mn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Jn,u=Jn,f,h){super(null,o,a,c,l,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yh=new ht,vg=new ht;class yf{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:vg;Yh.multiplyMatrices(a,t[r]),Yh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new yf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new _f(t,e,e,Ci,Xi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Fp),this.bones.push(o),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ju extends cn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $r=new ht,jh=new ht,pc=[],Kh=new Sn,_g=new ht,$o=new rt,Zo=new Yi;class Di extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ju(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_g)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Kh.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(Kh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Zo.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(n),e.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$r),jh.multiplyMatrices(n,$r),$o.matrixWorld=jh,$o.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){const c=pc[o];c.instanceId=r,c.object=this,t.push(c)}pc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ju(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new _f(new Float32Array(i*this.count),i,this.count,Xc,Xi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const kl=new z,yg=new z,Mg=new Pt;class Xs{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=kl.subVectors(n,t).cross(yg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(kl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mg.getNormalMatrix(e),i=this.coplanarPoint(kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cr=new Yi,mc=new z;class qc{constructor(e=new Xs,t=new Xs,n=new Xs,i=new Xs,r=new Xs,o=new Xs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cs){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],h=i[7],p=i[8],g=i[9],y=i[10],m=i[11],d=i[12],b=i[13],_=i[14],x=i[15];if(n[0].setComponents(c-r,h-l,m-p,x-d).normalize(),n[1].setComponents(c+r,h+l,m+p,x+d).normalize(),n[2].setComponents(c+o,h+u,m+g,x+b).normalize(),n[3].setComponents(c-o,h-u,m-g,x-b).normalize(),n[4].setComponents(c-a,h-f,m-y,x-_).normalize(),t===Cs)n[5].setComponents(c+a,h+f,m+y,x+_).normalize();else if(t===Hc)n[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){return cr.center.set(0,0,0),cr.radius=.7071067811865476,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(mc.x=i.normal.x>0?e.max.x:e.min.x,mc.y=i.normal.y>0?e.max.y:e.min.y,mc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yc extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Vc=new z,Gc=new z,$h=new ht,Jo=new yr,gc=new Yi,zl=new z,Zh=new z;class Mf extends nn{constructor(e=new Qt,t=new Yc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Vc.fromBufferAttribute(t,i-1),Gc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vc.distanceTo(Gc);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(i),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;$h.copy(i).invert(),Jo.copy(e.ray).applyMatrix4($h);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=l){const d=u.getX(y),b=u.getX(y+1),_=xc(this,e,Jo,c,d,b);_&&t.push(_)}if(this.isLineLoop){const y=u.getX(g-1),m=u.getX(p),d=xc(this,e,Jo,c,y,m);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=l){const d=xc(this,e,Jo,c,y,y+1);d&&t.push(d)}if(this.isLineLoop){const y=xc(this,e,Jo,c,g-1,p);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xc(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Vc.fromBufferAttribute(o,i),Gc.fromBufferAttribute(o,r),t.distanceSqToSegment(Vc,Gc,zl,Zh)>n)return;zl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(zl);if(!(c<e.near||c>e.far))return{distance:c,point:Zh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Jh=new z,Qh=new z;class bf extends Mf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Jh.fromBufferAttribute(t,i),Qh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Jh.distanceTo(Qh);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bg extends Mf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Op extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ed=new ht,Ku=new yr,vc=new Yi,_c=new z;class wf extends nn{constructor(e=new Qt,t=new Op){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(i),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;ed.copy(i).invert(),Ku.copy(e.ray).applyMatrix4(ed);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=h,y=p;g<y;g++){const m=l.getX(g);_c.fromBufferAttribute(f,m),td(_c,m,c,i,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,y=p;g<y;g++)_c.fromBufferAttribute(f,g),td(_c,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function td(s,e,t,n,i,r,o){const a=Ku.distanceSqToPoint(s);if(a<t){const c=new z;Ku.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Qe extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class $u extends mn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kp extends mn{constructor(e,t,n,i,r,o,a,c,l,u=co){if(u!==co&&u!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===co&&(n=_r),n===void 0&&u===vo&&(n=xo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jn,this.minFilter=c!==void 0?c:Jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class us{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,p=(o-u)/h;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ke:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new z,i=[],r=[],o=[],a=new z,c=new ht;for(let p=0;p<=e;p++){const g=p/e;i[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Lt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Lt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Sf extends us{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ke){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class wg extends Sf{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ef(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,i(o,a,h,p)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const yc=new z,Bl=new Ef,Hl=new Ef,Vl=new Ef;class Sg extends us{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(yc.subVectors(i[0],i[1]).add(i[0]),l=yc);const f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(yc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=yc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Bl.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,y,m),Hl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,y,m),Vl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Hl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Vl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Bl.calc(c),Hl.calc(c),Vl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function nd(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Eg(s,e){const t=1-s;return t*t*e}function Tg(s,e){return 2*(1-s)*s*e}function Ag(s,e){return s*s*e}function ma(s,e,t,n){return Eg(s,e)+Tg(s,t)+Ag(s,n)}function Rg(s,e){const t=1-s;return t*t*t*e}function Cg(s,e){const t=1-s;return 3*t*t*s*e}function Pg(s,e){return 3*(1-s)*s*s*e}function Lg(s,e){return s*s*s*e}function ga(s,e,t,n,i){return Rg(s,e)+Cg(s,t)+Pg(s,n)+Lg(s,i)}class zp extends us{constructor(e=new Ke,t=new Ke,n=new Ke,i=new Ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ke){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ga(e,i.x,r.x,o.x,a.x),ga(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ig extends us{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ga(e,i.x,r.x,o.x,a.x),ga(e,i.y,r.y,o.y,a.y),ga(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bp extends us{constructor(e=new Ke,t=new Ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ke){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dg extends us{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hp extends us{constructor(e=new Ke,t=new Ke,n=new Ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ke){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ma(e,i.x,r.x,o.x),ma(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ng extends us{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ma(e,i.x,r.x,o.x),ma(e,i.y,r.y,o.y),ma(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vp extends us{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ke){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(nd(a,c.x,l.x,u.x,f.x),nd(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ke().fromArray(i))}return this}}var Zu=Object.freeze({__proto__:null,ArcCurve:wg,CatmullRomCurve3:Sg,CubicBezierCurve:zp,CubicBezierCurve3:Ig,EllipseCurve:Sf,LineCurve:Bp,LineCurve3:Dg,QuadraticBezierCurve:Hp,QuadraticBezierCurve3:Ng,SplineCurve:Vp});class Ug extends us{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Zu[i.type]().fromJSON(i))}return this}}class id extends Ug{constructor(e){super(),this.type="Path",this.currentPoint=new Ke,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Bp(this.currentPoint.clone(),new Ke(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Hp(this.currentPoint.clone(),new Ke(e,t),new Ke(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new zp(this.currentPoint.clone(),new Ke(e,t),new Ke(n,i),new Ke(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Vp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Sf(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Tf extends Qt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new z,u=new Ke;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=n+f/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ii extends Qt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],p=[];let g=0;const y=[],m=n/2;let d=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(p,2));function b(){const x=new z,R=new z;let M=0;const S=(t-e)/n;for(let C=0;C<=r;C++){const A=[],T=C/r,U=T*(t-e)+e;for(let I=0;I<=i;I++){const N=I/i,k=N*c+a,W=Math.sin(k),G=Math.cos(k);R.x=U*W,R.y=-T*n+m,R.z=U*G,f.push(R.x,R.y,R.z),x.set(W,S,G).normalize(),h.push(x.x,x.y,x.z),p.push(N,1-T),A.push(g++)}y.push(A)}for(let C=0;C<i;C++)for(let A=0;A<r;A++){const T=y[A][C],U=y[A+1][C],I=y[A+1][C+1],N=y[A][C+1];(e>0||A!==0)&&(u.push(T,U,N),M+=3),(t>0||A!==r-1)&&(u.push(U,I,N),M+=3)}l.addGroup(d,M,0),d+=M}function _(x){const R=g,M=new Ke,S=new z;let C=0;const A=x===!0?e:t,T=x===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,m*T,0),h.push(0,T,0),p.push(.5,.5),g++;const U=g;for(let I=0;I<=i;I++){const k=I/i*c+a,W=Math.cos(k),G=Math.sin(k);S.x=A*G,S.y=m*T,S.z=A*W,f.push(S.x,S.y,S.z),h.push(0,T,0),M.x=W*.5+.5,M.y=G*.5*T+.5,p.push(M.x,M.y),g++}for(let I=0;I<i;I++){const N=R+I,k=U+I;x===!0?u.push(k,k+1,N):u.push(k+1,k,N),C+=3}l.addGroup(d,C,x===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jc extends Ii{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new jc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kc extends Qt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const _=new z,x=new z,R=new z;for(let M=0;M<t.length;M+=3)p(t[M+0],_),p(t[M+1],x),p(t[M+2],R),c(_,x,R,b)}function c(b,_,x,R){const M=R+1,S=[];for(let C=0;C<=M;C++){S[C]=[];const A=b.clone().lerp(x,C/M),T=_.clone().lerp(x,C/M),U=M-C;for(let I=0;I<=U;I++)I===0&&C===M?S[C][I]=A:S[C][I]=A.clone().lerp(T,I/U)}for(let C=0;C<M;C++)for(let A=0;A<2*(M-C)-1;A++){const T=Math.floor(A/2);A%2===0?(h(S[C][T+1]),h(S[C+1][T]),h(S[C][T])):(h(S[C][T+1]),h(S[C+1][T+1]),h(S[C+1][T]))}}function l(b){const _=new z;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(b),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function u(){const b=new z;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];const x=m(b)/2/Math.PI+.5,R=d(b)/Math.PI+.5;o.push(x,1-R)}g(),f()}function f(){for(let b=0;b<o.length;b+=6){const _=o[b+0],x=o[b+2],R=o[b+4],M=Math.max(_,x,R),S=Math.min(_,x,R);M>.9&&S<.1&&(_<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),R<.2&&(o[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function p(b,_){const x=b*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){const b=new z,_=new z,x=new z,R=new z,M=new Ke,S=new Ke,C=new Ke;for(let A=0,T=0;A<r.length;A+=9,T+=6){b.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),x.set(r[A+6],r[A+7],r[A+8]),M.set(o[T+0],o[T+1]),S.set(o[T+2],o[T+3]),C.set(o[T+4],o[T+5]),R.copy(b).add(_).add(x).divideScalar(3);const U=m(R);y(M,T+0,b,U),y(S,T+2,_,U),y(C,T+4,x,U)}}function y(b,_,x,R){R<0&&b.x===1&&(o[_]=b.x-1),x.x===0&&x.z===0&&(o[_]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kc(e.vertices,e.indices,e.radius,e.details)}}class $c extends id{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new id().fromJSON(i))}return this}}const Fg={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Gp(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,p;if(n&&(r=Hg(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let g=t;g<i;g+=t)f=s[g],h=s[g+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);p=Math.max(l-a,u-c),p=p!==0?32767/p:0}return Sa(r,o,t,a,c,p,0),o}};function Gp(s,e,t,n,i){let r,o;if(i===Jg(s,e,t,n)>0)for(r=e;r<t;r+=n)o=sd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=sd(r,s[r],s[r+1],o);return o&&Zc(o,o.next)&&(Ta(o),o=o.next),o}function br(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Zc(t,t.next)||pn(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&qg(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?kg(s,n,i,r):Og(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ta(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=zg(br(s),e,t),Sa(s,e,t,n,i,r,2)):o===2&&Bg(s,e,t,n,i,r):Sa(br(s),e,t,n,i,r,1);break}}}function Og(s){const e=s.prev,t=s,n=s.next;if(pn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=i>r?i>o?i:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&io(i,a,r,c,o,l,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kg(s,e,t,n){const i=s.prev,r=s,o=s.next;if(pn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,h=o.y,p=a<c?a<l?a:l:c<l?c:l,g=u<f?u<h?u:h:f<h?f:h,y=a>c?a>l?a:l:c>l?c:l,m=u>f?u>h?u:h:f>h?f:h,d=Ju(p,g,e,t,n),b=Ju(y,m,e,t,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=d&&x&&x.z<=b;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&io(a,u,c,f,l,h,_.x,_.y)&&pn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&io(a,u,c,f,l,h,x.x,x.y)&&pn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&io(a,u,c,f,l,h,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&io(a,u,c,f,l,h,x.x,x.y)&&pn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function zg(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Zc(i,r)&&Wp(i,n,n.next,r)&&Ea(i,r)&&Ea(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ta(n),Ta(n.next),n=s=r),n=n.next}while(n!==s);return br(n)}function Bg(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kg(o,a)){let c=Xp(o,a);o=br(o,o.next),c=br(c,c.next),Sa(o,e,t,n,i,r,0),Sa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Hg(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Gp(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(jg(l));for(i.sort(Vg),r=0;r<i.length;r++)t=Gg(i[r],t);return t}function Vg(s,e){return s.x-e.x}function Gg(s,e){const t=Wg(s,e);if(!t)return e;const n=Xp(t,s);return br(n,n.next),br(t,t.next)}function Wg(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&io(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Ea(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&Xg(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function Xg(s,e){return pn(s.prev,s,e.prev)<0&&pn(e.next,s,s.next)<0}function qg(s,e,t,n){let i=s;do i.z===0&&(i.z=Ju(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Yg(i)}function Yg(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Ju(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function jg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function io(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Kg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!$g(s,e)&&(Ea(s,e)&&Ea(e,s)&&Zg(s,e)&&(pn(s.prev,s,e.prev)||pn(s,e.prev,e))||Zc(s,e)&&pn(s.prev,s,s.next)>0&&pn(e.prev,e,e.next)>0)}function pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Zc(s,e){return s.x===e.x&&s.y===e.y}function Wp(s,e,t,n){const i=bc(pn(s,e,t)),r=bc(pn(s,e,n)),o=bc(pn(t,n,s)),a=bc(pn(t,n,e));return!!(i!==r&&o!==a||i===0&&Mc(s,t,e)||r===0&&Mc(s,n,e)||o===0&&Mc(t,s,n)||a===0&&Mc(t,e,n))}function Mc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function bc(s){return s>0?1:s<0?-1:0}function $g(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Wp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ea(s,e){return pn(s.prev,s,s.next)<0?pn(s,e,s.next)>=0&&pn(s,s.prev,e)>=0:pn(s,e,s.prev)<0||pn(s,s.next,e)<0}function Zg(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Xp(s,e){const t=new Qu(s.i,s.x,s.y),n=new Qu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function sd(s,e,t,n){const i=new Qu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ta(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Qu(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class xa{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return xa.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];rd(e),od(n,e);let o=e.length;t.forEach(rd);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,od(n,t[c]);const a=Fg.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function rd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function od(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Pa extends Qt{constructor(e=new $c([new Ke(.5,.5),new Ke(-.5,.5),new Ke(-.5,-.5),new Ke(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new zt(i,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Qg;let _,x=!1,R,M,S,C;d&&(_=d.getSpacedPoints(u),x=!0,h=!1,R=d.computeFrenetFrames(u,!1),M=new z,S=new z,C=new z),h||(m=0,p=0,g=0,y=0);const A=a.extractPoints(l);let T=A.shape;const U=A.holes;if(!xa.isClockWise(T)){T=T.reverse();for(let E=0,we=U.length;E<we;E++){const B=U[E];xa.isClockWise(B)&&(U[E]=B.reverse())}}const N=xa.triangulateShape(T,U),k=T;for(let E=0,we=U.length;E<we;E++){const B=U[E];T=T.concat(B)}function W(E,we,B){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),E.clone().addScaledVector(we,B)}const G=T.length,Z=N.length;function K(E,we,B){let ce,de,Ie;const ye=E.x-we.x,Ye=E.y-we.y,ne=B.x-E.x,D=B.y-E.y,P=ye*ye+Ye*Ye,J=ye*D-Ye*ne;if(Math.abs(J)>Number.EPSILON){const ue=Math.sqrt(P),Ee=Math.sqrt(ne*ne+D*D),Me=we.x-Ye/ue,ze=we.y+ye/ue,Be=B.x-D/Ee,ve=B.y+ne/Ee,Ve=((Be-Me)*D-(ve-ze)*ne)/(ye*D-Ye*ne);ce=Me+ye*Ve-E.x,de=ze+Ye*Ve-E.y;const $=ce*ce+de*de;if($<=2)return new Ke(ce,de);Ie=Math.sqrt($/2)}else{let ue=!1;ye>Number.EPSILON?ne>Number.EPSILON&&(ue=!0):ye<-Number.EPSILON?ne<-Number.EPSILON&&(ue=!0):Math.sign(Ye)===Math.sign(D)&&(ue=!0),ue?(ce=-Ye,de=ye,Ie=Math.sqrt(P)):(ce=ye,de=Ye,Ie=Math.sqrt(P/2))}return new Ke(ce/Ie,de/Ie)}const ie=[];for(let E=0,we=k.length,B=we-1,ce=E+1;E<we;E++,B++,ce++)B===we&&(B=0),ce===we&&(ce=0),ie[E]=K(k[E],k[B],k[ce]);const fe=[];let me,Re=ie.concat();for(let E=0,we=U.length;E<we;E++){const B=U[E];me=[];for(let ce=0,de=B.length,Ie=de-1,ye=ce+1;ce<de;ce++,Ie++,ye++)Ie===de&&(Ie=0),ye===de&&(ye=0),me[ce]=K(B[ce],B[Ie],B[ye]);fe.push(me),Re=Re.concat(me)}for(let E=0;E<m;E++){const we=E/m,B=p*Math.cos(we*Math.PI/2),ce=g*Math.sin(we*Math.PI/2)+y;for(let de=0,Ie=k.length;de<Ie;de++){const ye=W(k[de],ie[de],ce);w(ye.x,ye.y,-B)}for(let de=0,Ie=U.length;de<Ie;de++){const ye=U[de];me=fe[de];for(let Ye=0,ne=ye.length;Ye<ne;Ye++){const D=W(ye[Ye],me[Ye],ce);w(D.x,D.y,-B)}}}const ke=g+y;for(let E=0;E<G;E++){const we=h?W(T[E],Re[E],ke):T[E];x?(S.copy(R.normals[0]).multiplyScalar(we.x),M.copy(R.binormals[0]).multiplyScalar(we.y),C.copy(_[0]).add(S).add(M),w(C.x,C.y,C.z)):w(we.x,we.y,0)}for(let E=1;E<=u;E++)for(let we=0;we<G;we++){const B=h?W(T[we],Re[we],ke):T[we];x?(S.copy(R.normals[E]).multiplyScalar(B.x),M.copy(R.binormals[E]).multiplyScalar(B.y),C.copy(_[E]).add(S).add(M),w(C.x,C.y,C.z)):w(B.x,B.y,f/u*E)}for(let E=m-1;E>=0;E--){const we=E/m,B=p*Math.cos(we*Math.PI/2),ce=g*Math.sin(we*Math.PI/2)+y;for(let de=0,Ie=k.length;de<Ie;de++){const ye=W(k[de],ie[de],ce);w(ye.x,ye.y,f+B)}for(let de=0,Ie=U.length;de<Ie;de++){const ye=U[de];me=fe[de];for(let Ye=0,ne=ye.length;Ye<ne;Ye++){const D=W(ye[Ye],me[Ye],ce);x?w(D.x,D.y+_[u-1].y,_[u-1].x+B):w(D.x,D.y,f+B)}}}se(),ge();function se(){const E=i.length/3;if(h){let we=0,B=G*we;for(let ce=0;ce<Z;ce++){const de=N[ce];_e(de[2]+B,de[1]+B,de[0]+B)}we=u+m*2,B=G*we;for(let ce=0;ce<Z;ce++){const de=N[ce];_e(de[0]+B,de[1]+B,de[2]+B)}}else{for(let we=0;we<Z;we++){const B=N[we];_e(B[2],B[1],B[0])}for(let we=0;we<Z;we++){const B=N[we];_e(B[0]+G*u,B[1]+G*u,B[2]+G*u)}}n.addGroup(E,i.length/3-E,0)}function ge(){const E=i.length/3;let we=0;ee(k,we),we+=k.length;for(let B=0,ce=U.length;B<ce;B++){const de=U[B];ee(de,we),we+=de.length}n.addGroup(E,i.length/3-E,1)}function ee(E,we){let B=E.length;for(;--B>=0;){const ce=B;let de=B-1;de<0&&(de=E.length-1);for(let Ie=0,ye=u+m*2;Ie<ye;Ie++){const Ye=G*Ie,ne=G*(Ie+1),D=we+ce+Ye,P=we+de+Ye,J=we+de+ne,ue=we+ce+ne;F(D,P,J,ue)}}}function w(E,we,B){c.push(E),c.push(we),c.push(B)}function _e(E,we,B){Fe(E),Fe(we),Fe(B);const ce=i.length/3,de=b.generateTopUV(n,i,ce-3,ce-2,ce-1);He(de[0]),He(de[1]),He(de[2])}function F(E,we,B,ce){Fe(E),Fe(we),Fe(ce),Fe(we),Fe(B),Fe(ce);const de=i.length/3,Ie=b.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);He(Ie[0]),He(Ie[1]),He(Ie[3]),He(Ie[1]),He(Ie[2]),He(Ie[3])}function Fe(E){i.push(c[E*3+0]),i.push(c[E*3+1]),i.push(c[E*3+2])}function He(E){r.push(E.x),r.push(E.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return e1(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Zu[i.type]().fromJSON(i)),new Pa(n,e.options)}}const Qg={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Ke(r,o),new Ke(a,c),new Ke(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],p=e[i*3+1],g=e[i*3+2],y=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ke(o,1-c),new Ke(l,1-f),new Ke(h,1-g),new Ke(y,1-d)]:[new Ke(a,1-c),new Ke(u,1-f),new Ke(p,1-g),new Ke(m,1-d)]}};function e1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Af extends Kc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Af(e.radius,e.detail)}}class La extends Kc{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new La(e.radius,e.detail)}}class Ls extends Qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,p=[],g=[],y=[],m=[];for(let d=0;d<u;d++){const b=d*h-o;for(let _=0;_<l;_++){const x=_*f-r;g.push(x,-b,0),y.push(0,0,1),m.push(_/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){const _=b+l*d,x=b+l*(d+1),R=b+1+l*(d+1),M=b+1+l*d;p.push(_,x,M),p.push(x,R,M)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ia extends Qt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/i,p=new z,g=new Ke;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){const d=r+m/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}f+=h}for(let y=0;y<i;y++){const m=y*(n+1);for(let d=0;d<n;d++){const b=d+m,_=b,x=b+n+1,R=b+n+2,M=b+1;a.push(_,x,M),a.push(x,R,M)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ao extends Qt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new z,h=new z,p=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){const b=[],_=d/n;let x=0;d===0&&o===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){const M=R/t;f.x=-e*Math.cos(i+M*r)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(i+M*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(M+x,1-_),b.push(l++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){const _=u[d][b+1],x=u[d][b],R=u[d+1][b],M=u[d+1][b+1];(d!==0||o>0)&&p.push(_,x,M),(d!==n-1||c<Math.PI)&&p.push(x,R,M)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class uo extends Qt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new z,f=new z,h=new z;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const y=g/i*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const y=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,d=(i+1)*(p-1)+g,b=(i+1)*p+g;o.push(y,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Pn extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bp,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fs extends Pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class t1 extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class n1 extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function wc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function i1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function s1(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ad(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function qp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Da{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class r1 extends Da{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case vh:r=e,a=2*t-n;break;case _h:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vh:o=e,c=2*n-t;break;case _h:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,d=-h*m+2*h*y-h*g,b=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,_=(-1-p)*m+(1.5+p)*y+.5*g,x=p*m-p*y;for(let R=0;R!==a;++R)r[R]=d*o[u+R]+b*o[l+R]+_*o[c+R]+x*o[f+R];return r}}class o1 extends Da{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class a1 extends Da{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class hs{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wc(t,this.TimeBufferType),this.values=wc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wc(e.times,Array),values:wc(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new a1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new o1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new r1(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ma:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&i1(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ml,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){const y=t[f+g];if(y!==t[h+g]||y!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}hs.prototype.TimeBufferType=Float32Array;hs.prototype.ValueBufferType=Float32Array;hs.prototype.DefaultInterpolation=ba;class Ro extends hs{constructor(e,t,n){super(e,t,n)}}Ro.prototype.ValueTypeName="bool";Ro.prototype.ValueBufferType=Array;Ro.prototype.DefaultInterpolation=Ma;Ro.prototype.InterpolantFactoryMethodLinear=void 0;Ro.prototype.InterpolantFactoryMethodSmooth=void 0;class Yp extends hs{}Yp.prototype.ValueTypeName="color";class Mo extends hs{}Mo.prototype.ValueTypeName="number";class c1 extends Da{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)ls.slerpFlat(r,0,o,l-a,o,l,c);return r}}class bo extends hs{InterpolantFactoryMethodLinear(e){return new c1(this.times,this.values,this.getValueSize(),e)}}bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;class Co extends hs{constructor(e,t,n){super(e,t,n)}}Co.prototype.ValueTypeName="string";Co.prototype.ValueBufferType=Array;Co.prototype.DefaultInterpolation=Ma;Co.prototype.InterpolantFactoryMethodLinear=void 0;Co.prototype.InterpolantFactoryMethodSmooth=void 0;class wo extends hs{}wo.prototype.ValueTypeName="vector";class l1{constructor(e="",t=-1,n=[],i=mm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Pi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(f1(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(hs.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=s1(c);c=ad(c,1,u),l=ad(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Mo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=i[f];h||(i[f]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,p,g,y){if(p.length!==0){const m=[],d=[];qp(p,m,d,g),m.length!==0&&y.push(new f(h,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const p={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let y=0;y<h[g].morphTargets.length;y++)p[h[g].morphTargets[y]]=-1;for(const y in p){const m=[],d=[];for(let b=0;b!==h[g].morphTargets.length;++b){const _=h[g];m.push(_.time),d.push(_.morphTarget===y?1:0)}i.push(new Mo(".morphTargetInfluence["+y+"]",m,d))}c=p.length*o}else{const p=".bones["+t[f].name+"]";n(wo,p+".position",h,"pos",i),n(bo,p+".quaternion",h,"rot",i),n(wo,p+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function u1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mo;case"vector":case"vector2":case"vector3":case"vector4":return wo;case"color":return Yp;case"quaternion":return bo;case"bool":case"boolean":return Ro;case"string":return Co}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function f1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=u1(s.type);if(s.times===void 0){const t=[],n=[];qp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const $s={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class h1{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}}const d1=new h1;class Po{constructor(e){this.manager=e!==void 0?e:d1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Po.DEFAULT_MATERIAL_NAME="__DEFAULT";const Es={};class p1 extends Error{constructor(e,t){super(e),this.response=t}}class jp extends Po{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=$s.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Es[e]!==void 0){Es[e].push({onLoad:t,onProgress:n,onError:i});return}Es[e]=[],Es[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Es[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0;let y=0;const m=new ReadableStream({start(d){b();function b(){f.read().then(({done:_,value:x})=>{if(_)d.close();else{y+=x.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:p});for(let M=0,S=u.length;M<S;M++){const C=u[M];C.onProgress&&C.onProgress(R)}d.enqueue(x),b()}},_=>{d.error(_)})}}});return new Response(m)}else throw new p1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{$s.add(e,l);const u=Es[e];delete Es[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=Es[e];if(u===void 0)throw this.manager.itemError(e),l;delete Es[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class m1 extends Po{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=$s.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=wa("img");function c(){u(),$s.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Rf extends Po{constructor(e){super(e)}load(e,t,n,i){const r=new mn,o=new m1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Na extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Aa extends Na{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Gl=new ht,cd=new z,ld=new z;class Cf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qc,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(cd),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class g1 extends Cf{constructor(){super(new Nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=_o*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class x1 extends Na{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new g1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ud=new ht,Qo=new z,Wl=new z;class v1 extends Cf{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qo),Wl.copy(n.position),Wl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wl),n.updateMatrixWorld(),i.makeTranslation(-Qo.x,-Qo.y,-Qo.z),ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud)}}class Kp extends Na{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new v1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Pf extends Lp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _1 extends Cf{constructor(){super(new Pf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wr extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new _1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class va{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class y1 extends Qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class M1 extends Po{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=$s.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return $s.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),$s.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});$s.add(e,c),r.manager.itemStart(e)}}class b1 extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Lf="\\[\\]\\.:\\/",w1=new RegExp("["+Lf+"]","g"),If="[^"+Lf+"]",S1="[^"+Lf.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",If),T1=/(WCOD+)?/.source.replace("WCOD",S1),A1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",If),R1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",If),C1=new RegExp("^"+E1+T1+A1+R1+"$"),P1=["material","materials","bones","map"];class L1{constructor(e,t,n){const i=n||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class tn{constructor(e,t,n){this.path=t,this.parsedPath=n||tn.parseTrackName(t),this.node=tn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new tn.Composite(e,t,n):new tn(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(w1,"")}static parseTrackName(e){const t=C1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);P1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=tn.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}tn.Composite=L1;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class I1 extends vf{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const fd=new ht;class D1{constructor(e,t,n=0,i=1/0){this.ray=new yr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new xf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(e,t=!0,n=[]){return ef(e,this,n,t),n.sort(hd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ef(e[i],this,n,t);return n.sort(hd),n}}function hd(s,e){return s.distance-e.distance}function ef(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)ef(r[o],e,t,!0)}}function dd(s,e,t,n){const i=N1(n);switch(t){case mp:return s*e;case xp:return s*e;case vp:return s*e*2;case Xc:return s*e/i.components*i.byteLength;case df:return s*e/i.components*i.byteLength;case _p:return s*e*2/i.components*i.byteLength;case pf:return s*e*2/i.components*i.byteLength;case gp:return s*e*3/i.components*i.byteLength;case Ci:return s*e*4/i.components*i.byteLength;case mf:return s*e*4/i.components*i.byteLength;case Lc:case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dc:case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mu:case wu:return Math.max(s,16)*Math.max(e,8)/4;case yu:case bu:return Math.max(s,8)*Math.max(e,8)/2;case Su:case Eu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Au:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Du:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Uu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ku:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Hu:case Vu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yp:case Gu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wu:case Xu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N1(s){switch(s){case cs:case hp:return{byteLength:1,components:1};case ya:case dp:case Eo:return{byteLength:2,components:1};case ff:case hf:return{byteLength:2,components:4};case _r:case uf:case Xi:return{byteLength:4,components:1};case pp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lf);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $p(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function U1(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){const g=f[h],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){const y=f[p];s.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var F1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O1=`#ifdef USE_ALPHAHASH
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
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V1=`#ifdef USE_AOMAP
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
#endif`,G1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W1=`#ifdef USE_BATCHING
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
#endif`,X1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K1=`#ifdef USE_IRIDESCENCE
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
#endif`,$1=`#ifdef USE_BUMPMAP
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rx=`#define PI 3.141592653589793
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
} // validated`,ox=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ax=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ax=`uniform bool receiveShadow;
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
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Nx=`struct PhysicalMaterial {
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
}`,Ux=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xx=`#if defined( USE_POINTS_UV )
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
#endif`,qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sv=`#ifdef USE_NORMALMAP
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
#endif`,rv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_v=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yv=`float getShadowMask() {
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
}`,Mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sv=`#ifdef USE_SKINNING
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
#endif`,Ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fv=`uniform sampler2D t2D;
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`#include <common>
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
}`,Vv=`#if DEPTH_PACKING == 3200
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
}`,Gv=`#define DISTANCE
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
}`,Wv=`#define DISTANCE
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`uniform float scale;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,$v=`uniform vec3 diffuse;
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
}`,Zv=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,Qv=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,n_=`#define NORMAL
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
}`,i_=`#define PHONG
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
}`,s_=`#define PHONG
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
}`,r_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,c_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,p_=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:F1,alphahash_pars_fragment:O1,alphamap_fragment:k1,alphamap_pars_fragment:z1,alphatest_fragment:B1,alphatest_pars_fragment:H1,aomap_fragment:V1,aomap_pars_fragment:G1,batching_pars_vertex:W1,batching_vertex:X1,begin_vertex:q1,beginnormal_vertex:Y1,bsdfs:j1,iridescence_fragment:K1,bumpmap_pars_fragment:$1,clipping_planes_fragment:Z1,clipping_planes_pars_fragment:J1,clipping_planes_pars_vertex:Q1,clipping_planes_vertex:ex,color_fragment:tx,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:sx,common:rx,cube_uv_reflection_fragment:ox,defaultnormal_vertex:ax,displacementmap_pars_vertex:cx,displacementmap_vertex:lx,emissivemap_fragment:ux,emissivemap_pars_fragment:fx,colorspace_fragment:hx,colorspace_pars_fragment:dx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Rx,envmap_vertex:vx,fog_vertex:_x,fog_pars_vertex:yx,fog_fragment:Mx,fog_pars_fragment:bx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Sx,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:Tx,lights_pars_begin:Ax,lights_toon_fragment:Cx,lights_toon_pars_fragment:Px,lights_phong_fragment:Lx,lights_phong_pars_fragment:Ix,lights_physical_fragment:Dx,lights_physical_pars_fragment:Nx,lights_fragment_begin:Ux,lights_fragment_maps:Fx,lights_fragment_end:Ox,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:Bx,logdepthbuf_vertex:Hx,map_fragment:Vx,map_pars_fragment:Gx,map_particle_fragment:Wx,map_particle_pars_fragment:Xx,metalnessmap_fragment:qx,metalnessmap_pars_fragment:Yx,morphinstance_vertex:jx,morphcolor_vertex:Kx,morphnormal_vertex:$x,morphtarget_pars_vertex:Zx,morphtarget_vertex:Jx,normal_fragment_begin:Qx,normal_fragment_maps:ev,normal_pars_fragment:tv,normal_pars_vertex:nv,normal_vertex:iv,normalmap_pars_fragment:sv,clearcoat_normal_fragment_begin:rv,clearcoat_normal_fragment_maps:ov,clearcoat_pars_fragment:av,iridescence_pars_fragment:cv,opaque_fragment:lv,packing:uv,premultiplied_alpha_fragment:fv,project_vertex:hv,dithering_fragment:dv,dithering_pars_fragment:pv,roughnessmap_fragment:mv,roughnessmap_pars_fragment:gv,shadowmap_pars_fragment:xv,shadowmap_pars_vertex:vv,shadowmap_vertex:_v,shadowmask_pars_fragment:yv,skinbase_vertex:Mv,skinning_pars_vertex:bv,skinning_vertex:wv,skinnormal_vertex:Sv,specularmap_fragment:Ev,specularmap_pars_fragment:Tv,tonemapping_fragment:Av,tonemapping_pars_fragment:Rv,transmission_fragment:Cv,transmission_pars_fragment:Pv,uv_pars_fragment:Lv,uv_pars_vertex:Iv,uv_vertex:Dv,worldpos_vertex:Nv,background_vert:Uv,background_frag:Fv,backgroundCube_vert:Ov,backgroundCube_frag:kv,cube_vert:zv,cube_frag:Bv,depth_vert:Hv,depth_frag:Vv,distanceRGBA_vert:Gv,distanceRGBA_frag:Wv,equirect_vert:Xv,equirect_frag:qv,linedashed_vert:Yv,linedashed_frag:jv,meshbasic_vert:Kv,meshbasic_frag:$v,meshlambert_vert:Zv,meshlambert_frag:Jv,meshmatcap_vert:Qv,meshmatcap_frag:e_,meshnormal_vert:t_,meshnormal_frag:n_,meshphong_vert:i_,meshphong_frag:s_,meshphysical_vert:r_,meshphysical_frag:o_,meshtoon_vert:a_,meshtoon_frag:c_,points_vert:l_,points_frag:u_,shadow_vert:f_,shadow_frag:h_,sprite_vert:d_,sprite_frag:p_},nt={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},rs={basic:{uniforms:Kn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Kn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new ct(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Kn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Kn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Kn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new ct(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Kn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Kn([nt.points,nt.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Kn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Kn([nt.common,nt.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Kn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Kn([nt.sprite,nt.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:Kn([nt.common,nt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:Kn([nt.lights,nt.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};rs.physical={uniforms:Kn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};const Sc={r:0,b:0,g:0},lr=new qi,m_=new ht;function g_(s,e,t,n,i,r,o){const a=new ct(0);let c=r===!0?0:1,l,u,f=null,h=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function y(_){let x=!1;const R=g(_);R===null?d(a,c):R&&R.isColor&&(d(R,1),x=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){const R=g(x);R&&(R.isCubeTexture||R.mapping===Wc)?(u===void 0&&(u=new rt(new Is(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:yo(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),lr.copy(x.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler(lr)),u.material.toneMapped=Xt.getTransfer(R.colorSpace)!==on,(f!==R||h!==R.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,f=R,h=R.version,p=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new rt(new Ls(2,2),new En({name:"BackgroundMaterial",uniforms:yo(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(R.colorSpace)!==on,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||h!==R.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,f=R,h=R.version,p=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,x){_.getRGB(Sc,Pp(s)),n.buffers.color.setClear(Sc.r,Sc.g,Sc.b,x,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:y,addToRenderList:m,dispose:b}}function x_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(T,U,I,N,k){let W=!1;const G=f(N,I,U);r!==G&&(r=G,l(r.object)),W=p(T,N,I,k),W&&g(T,N,I,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(T,U,I,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(T){return s.bindVertexArray(T)}function u(T){return s.deleteVertexArray(T)}function f(T,U,I){const N=I.wireframe===!0;let k=n[T.id];k===void 0&&(k={},n[T.id]=k);let W=k[U.id];W===void 0&&(W={},k[U.id]=W);let G=W[N];return G===void 0&&(G=h(c()),W[N]=G),G}function h(T){const U=[],I=[],N=[];for(let k=0;k<t;k++)U[k]=0,I[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:N,object:T,attributes:{},index:null}}function p(T,U,I,N){const k=r.attributes,W=U.attributes;let G=0;const Z=I.getAttributes();for(const K in Z)if(Z[K].location>=0){const fe=k[K];let me=W[K];if(me===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(me=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(me=T.instanceColor)),fe===void 0||fe.attribute!==me||me&&fe.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(T,U,I,N){const k={},W=U.attributes;let G=0;const Z=I.getAttributes();for(const K in Z)if(Z[K].location>=0){let fe=W[K];fe===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor));const me={};me.attribute=fe,fe&&fe.data&&(me.data=fe.data),k[K]=me,G++}r.attributes=k,r.attributesNum=G,r.index=N}function y(){const T=r.newAttributes;for(let U=0,I=T.length;U<I;U++)T[U]=0}function m(T){d(T,0)}function d(T,U){const I=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;I[T]=1,N[T]===0&&(s.enableVertexAttribArray(T),N[T]=1),k[T]!==U&&(s.vertexAttribDivisor(T,U),k[T]=U)}function b(){const T=r.newAttributes,U=r.enabledAttributes;for(let I=0,N=U.length;I<N;I++)U[I]!==T[I]&&(s.disableVertexAttribArray(I),U[I]=0)}function _(T,U,I,N,k,W,G){G===!0?s.vertexAttribIPointer(T,U,I,k,W):s.vertexAttribPointer(T,U,I,N,k,W)}function x(T,U,I,N){y();const k=N.attributes,W=I.getAttributes(),G=U.defaultAttributeValues;for(const Z in W){const K=W[Z];if(K.location>=0){let ie=k[Z];if(ie===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(ie=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(ie=T.instanceColor)),ie!==void 0){const fe=ie.normalized,me=ie.itemSize,Re=e.get(ie);if(Re===void 0)continue;const ke=Re.buffer,se=Re.type,ge=Re.bytesPerElement,ee=se===s.INT||se===s.UNSIGNED_INT||ie.gpuType===uf;if(ie.isInterleavedBufferAttribute){const w=ie.data,_e=w.stride,F=ie.offset;if(w.isInstancedInterleavedBuffer){for(let Fe=0;Fe<K.locationSize;Fe++)d(K.location+Fe,w.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let Fe=0;Fe<K.locationSize;Fe++)m(K.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,ke);for(let Fe=0;Fe<K.locationSize;Fe++)_(K.location+Fe,me/K.locationSize,se,fe,_e*ge,(F+me/K.locationSize*Fe)*ge,ee)}else{if(ie.isInstancedBufferAttribute){for(let w=0;w<K.locationSize;w++)d(K.location+w,ie.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let w=0;w<K.locationSize;w++)m(K.location+w);s.bindBuffer(s.ARRAY_BUFFER,ke);for(let w=0;w<K.locationSize;w++)_(K.location+w,me/K.locationSize,se,fe,me*ge,me/K.locationSize*w*ge,ee)}}else if(G!==void 0){const fe=G[Z];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(K.location,fe);break;case 3:s.vertexAttrib3fv(K.location,fe);break;case 4:s.vertexAttrib4fv(K.location,fe);break;default:s.vertexAttrib1fv(K.location,fe)}}}}b()}function R(){C();for(const T in n){const U=n[T];for(const I in U){const N=U[I];for(const k in N)u(N[k].object),delete N[k];delete U[I]}delete n[T]}}function M(T){if(n[T.id]===void 0)return;const U=n[T.id];for(const I in U){const N=U[I];for(const k in N)u(N[k].object),delete N[k];delete U[I]}delete n[T.id]}function S(T){for(const U in n){const I=n[U];if(I[T.id]===void 0)continue;const N=I[T.id];for(const k in N)u(N[k].object),delete N[k];delete I[T.id]}}function C(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function v_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,n,1)}function c(l,u,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y]*h[y];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function __(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Ci&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const C=S===Eo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==cs&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Xi&&!C)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:R,maxSamples:M}}function y_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Xs,a=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||i;return i=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{const b=r?0:n,_=b*4;let x=d.clippingState||null;c.value=x,x=u(g,h,_,p);for(let R=0;R!==_;++R)x[R]=t[R];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=c.value,g!==!0||m===null){const d=p+y*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,x=p;_!==y;++_,x+=4)o.copy(f[_]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function M_(s){let e=new WeakMap;function t(o,a){return a===vu?o.mapping=mo:a===_u&&(o.mapping=go),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===vu||a===_u)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new mg(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const so=4,pd=[.125,.215,.35,.446,.526,.582],mr=20,Xl=new Pf,md=new ct;let ql=null,Yl=0,jl=0,Kl=!1;const dr=(1+Math.sqrt(5))/2,Zr=1/dr,gd=[new z(-dr,Zr,0),new z(dr,Zr,0),new z(-Zr,0,dr),new z(Zr,0,dr),new z(0,dr,-Zr),new z(0,dr,Zr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class xd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ql,Yl,jl),this._renderer.xr.enabled=Kl,e.scissorTest=!1,Ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:si,minFilter:si,generateMipmaps:!1,type:Eo,format:Ci,colorSpace:Qn,depthBuffer:!1},i=vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b_(r)),this._blurMaterial=w_(r,e,t)}return i}_compileMaterial(e){const t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Xl)}_sceneToCubeUV(e,t,n,i){const a=new Nn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(md),u.toneMapping=Js,u.autoClear=!1;const p=new _n({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1}),g=new rt(new Is,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(md),y=!0);for(let d=0;d<6;d++){const b=d%3;b===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):b===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const _=this._cubeSize;Ec(i,b*_,d>2?_:0,_,_),u.setRenderTarget(i),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===mo||e.mapping===go;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ec(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Xl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gd[(i-r-1)%gd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new rt(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mr-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):mr;m>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mr}`);const d=[];let b=0;for(let S=0;S<mr;++S){const C=S/y,A=Math.exp(-C*C/2);d.push(A),S===0?b+=A:S<m&&(b+=2*A)}for(let S=0;S<d.length;S++)d[S]=d[S]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-n;const x=this._sizeLods[i],R=3*x*(i>_-so?i-_+so:0),M=4*(this._cubeSize-x);Ec(t,R,M,3*x,2*x),c.setRenderTarget(t),c.render(f,Xl)}}function b_(s){const e=[],t=[],n=[];let i=s;const r=s-so+1+pd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-so?c=pd[o-s+so-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,y=3,m=2,d=1,b=new Float32Array(y*g*p),_=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let M=0;M<p;M++){const S=M%3*2/3-1,C=M>2?0:-1,A=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];b.set(A,y*g*M),_.set(h,m*g*M);const T=[M,M,M,M,M,M];x.set(T,d*g*M)}const R=new Qt;R.setAttribute("position",new cn(b,y)),R.setAttribute("uv",new cn(_,m)),R.setAttribute("faceIndex",new cn(x,d)),e.push(R),i>so&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vd(s,e,t){const n=new er(s,e,t);return n.texture.mapping=Wc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ec(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function w_(s,e,t){const n=new Float32Array(mr),i=new z(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Df(),fragmentShader:`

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
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function _d(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Df(),fragmentShader:`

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
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function yd(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function Df(){return`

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
	`}function S_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===vu||c===_u,u=c===mo||c===go;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new xd(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new xd(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function E_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function T_(s,e,t,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const p in h)e.update(h[p],s.ARRAY_BUFFER)}function l(f){const h=[],p=f.index,g=f.attributes.position;let y=0;if(p!==null){const b=p.array;y=p.version;for(let _=0,x=b.length;_<x;_+=3){const R=b[_+0],M=b[_+1],S=b[_+2];h.push(R,M,M,S,S,R)}}else if(g!==void 0){const b=g.array;y=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){const R=_+0,M=_+1,S=_+2;h.push(R,M,M,S,S,R)}}else return;const m=new(Sp(h)?Cp:Rp)(h,1);m.version=y;const d=r.get(f);d&&e.remove(d),r.set(f,m)}function u(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function A_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){s.drawElements(n,p,r,h*o),t.update(p,n,1)}function l(h,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,h*o,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(h,p,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)l(h[d]/o,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,y,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*y[b];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function R_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function C_(s,e,t){const n=new WeakMap,i=new kt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let T=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",T)};var p=T;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),y===!0&&(x=2),m===!0&&(x=3);let R=a.attributes.position.count*x,M=1;R>e.maxTextureSize&&(M=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const S=new Float32Array(R*M*4*f),C=new Tp(S,R,M,f);C.type=Xi,C.needsUpdate=!0;const A=x*4;for(let U=0;U<f;U++){const I=d[U],N=b[U],k=_[U],W=R*M*4*U;for(let G=0;G<I.count;G++){const Z=G*A;g===!0&&(i.fromBufferAttribute(I,G),S[W+Z+0]=i.x,S[W+Z+1]=i.y,S[W+Z+2]=i.z,S[W+Z+3]=0),y===!0&&(i.fromBufferAttribute(N,G),S[W+Z+4]=i.x,S[W+Z+5]=i.y,S[W+Z+6]=i.z,S[W+Z+7]=0),m===!0&&(i.fromBufferAttribute(k,G),S[W+Z+8]=i.x,S[W+Z+9]=i.y,S[W+Z+10]=i.z,S[W+Z+11]=k.itemSize===4?i.w:1)}}h={count:f,texture:C,size:new Ke(R,M)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const y=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",y),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function P_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Zp=new mn,Md=new kp(1,1),Jp=new Tp,Qp=new Qm,e0=new Ip,bd=[],wd=[],Sd=new Float32Array(16),Ed=new Float32Array(9),Td=new Float32Array(4);function Lo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=bd[i];if(r===void 0&&(r=new Float32Array(i),bd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ln(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function In(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Jc(s,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function L_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function I_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;s.uniform2fv(this.addr,e),In(t,e)}}function D_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;s.uniform3fv(this.addr,e),In(t,e)}}function N_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;s.uniform4fv(this.addr,e),In(t,e)}}function U_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Ln(t,n))return;Td.set(n),s.uniformMatrix2fv(this.addr,!1,Td),In(t,n)}}function F_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Ln(t,n))return;Ed.set(n),s.uniformMatrix3fv(this.addr,!1,Ed),In(t,n)}}function O_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Ln(t,n))return;Sd.set(n),s.uniformMatrix4fv(this.addr,!1,Sd),In(t,n)}}function k_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function z_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;s.uniform2iv(this.addr,e),In(t,e)}}function B_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;s.uniform3iv(this.addr,e),In(t,e)}}function H_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;s.uniform4iv(this.addr,e),In(t,e)}}function V_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function G_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;s.uniform2uiv(this.addr,e),In(t,e)}}function W_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;s.uniform3uiv(this.addr,e),In(t,e)}}function X_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;s.uniform4uiv(this.addr,e),In(t,e)}}function q_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Md.compareFunction=wp,r=Md):r=Zp,t.setTexture2D(e||r,i)}function Y_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qp,i)}function j_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||e0,i)}function K_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jp,i)}function $_(s){switch(s){case 5126:return L_;case 35664:return I_;case 35665:return D_;case 35666:return N_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return k_;case 35667:case 35671:return z_;case 35668:case 35672:return B_;case 35669:case 35673:return H_;case 5125:return V_;case 36294:return G_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return K_}}function Z_(s,e){s.uniform1fv(this.addr,e)}function J_(s,e){const t=Lo(e,this.size,2);s.uniform2fv(this.addr,t)}function Q_(s,e){const t=Lo(e,this.size,3);s.uniform3fv(this.addr,t)}function ey(s,e){const t=Lo(e,this.size,4);s.uniform4fv(this.addr,t)}function ty(s,e){const t=Lo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ny(s,e){const t=Lo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function iy(s,e){const t=Lo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function sy(s,e){s.uniform1iv(this.addr,e)}function ry(s,e){s.uniform2iv(this.addr,e)}function oy(s,e){s.uniform3iv(this.addr,e)}function ay(s,e){s.uniform4iv(this.addr,e)}function cy(s,e){s.uniform1uiv(this.addr,e)}function ly(s,e){s.uniform2uiv(this.addr,e)}function uy(s,e){s.uniform3uiv(this.addr,e)}function fy(s,e){s.uniform4uiv(this.addr,e)}function hy(s,e,t){const n=this.cache,i=e.length,r=Jc(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Zp,r[o])}function dy(s,e,t){const n=this.cache,i=e.length,r=Jc(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Qp,r[o])}function py(s,e,t){const n=this.cache,i=e.length,r=Jc(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||e0,r[o])}function my(s,e,t){const n=this.cache,i=e.length,r=Jc(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Jp,r[o])}function gy(s){switch(s){case 5126:return Z_;case 35664:return J_;case 35665:return Q_;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return oy;case 35669:case 35673:return ay;case 5125:return cy;case 36294:return ly;case 36295:return uy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}class xy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$_(t.type)}}class vy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gy(t.type)}}class _y{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const $l=/(\w+)(\])?(\[|\.)?/g;function Ad(s,e){s.seq.push(e),s.map[e.id]=e}function yy(s,e,t){const n=s.name,i=n.length;for($l.lastIndex=0;;){const r=$l.exec(n),o=$l.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ad(t,l===void 0?new xy(a,s,e):new vy(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new _y(a),Ad(t,f)),t=f}}}class Fc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);yy(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Rd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const My=37297;let by=0;function wy(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Cd=new Pt;function Sy(s){Xt._getMatrix(Cd,Xt.workingColorSpace,s);const e=`mat3( ${Cd.elements.map(t=>t.toFixed(4))} )`;switch(Xt.getTransfer(s)){case Bc:return[e,"LinearTransferOETF"];case on:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Pd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+wy(s.getShaderSource(e),o)}else return i}function Ey(s,e){const t=Sy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ty(s,e){let t;switch(e){case am:t="Linear";break;case cm:t="Reinhard";break;case lm:t="Cineon";break;case um:t="ACESFilmic";break;case hm:t="AgX";break;case dm:t="Neutral";break;case fm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Tc=new z;function Ay(){Xt.getLuminanceCoefficients(Tc);const s=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function Cy(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Py(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function fa(s){return s!==""}function Ld(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Id(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(s){return s.replace(Ly,Dy)}const Iy=new Map;function Dy(s,e){let t=Ct[e];if(t===void 0){const n=Iy.get(e);if(n!==void 0)t=Ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tf(t)}const Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(s){return s.replace(Ny,Uy)}function Uy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Fy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ap?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ts&&(e="SHADOWMAP_TYPE_VSM"),e}function Oy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case mo:case go:e="ENVMAP_TYPE_CUBE";break;case Wc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ky(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case go:e="ENVMAP_MODE_REFRACTION";break}return e}function zy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case lp:e="ENVMAP_BLENDING_MULTIPLY";break;case rm:e="ENVMAP_BLENDING_MIX";break;case om:e="ENVMAP_BLENDING_ADD";break}return e}function By(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hy(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Fy(t),l=Oy(t),u=ky(t),f=zy(t),h=By(t),p=Ry(t),g=Cy(r),y=i.createProgram();let m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fa).join(`
`),d.length>0&&(d+=`
`)):(m=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),d=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Js?"#define TONE_MAPPING":"",t.toneMapping!==Js?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Js?Ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Ey("linearToOutputTexel",t.outputColorSpace),Ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),o=tf(o),o=Ld(o,t),o=Id(o,t),a=tf(a),a=Ld(a,t),a=Id(a,t),o=Dd(o),a=Dd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const _=b+m+o,x=b+d+a,R=Rd(i,i.VERTEX_SHADER,_),M=Rd(i,i.FRAGMENT_SHADER,x);i.attachShader(y,R),i.attachShader(y,M),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function S(U){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(y).trim(),N=i.getShaderInfoLog(R).trim(),k=i.getShaderInfoLog(M).trim();let W=!0,G=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,R,M);else{const Z=Pd(i,R,"vertex"),K=Pd(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+I+`
`+Z+`
`+K)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||k==="")&&(G=!1);G&&(U.diagnostics={runnable:W,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:d}})}i.deleteShader(R),i.deleteShader(M),C=new Fc(i,y),A=Py(i,y)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(y,My)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=by++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=M,this}let Vy=0;class Gy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Wy(e),t.set(e,n)),n}}class Wy{constructor(e){this.id=Vy++,this.code=e,this.usedTimes=0}}function Xy(s,e,t,n,i,r,o){const a=new xf,c=new Gy,l=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,T,U,I,N){const k=I.fog,W=N.geometry,G=A.isMeshStandardMaterial?I.environment:null,Z=(A.isMeshStandardMaterial?t:e).get(A.envMap||G),K=Z&&Z.mapping===Wc?Z.image.height:null,ie=g[A.type];A.precision!==null&&(p=i.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));const fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,me=fe!==void 0?fe.length:0;let Re=0;W.morphAttributes.position!==void 0&&(Re=1),W.morphAttributes.normal!==void 0&&(Re=2),W.morphAttributes.color!==void 0&&(Re=3);let ke,se,ge,ee;if(ie){const Tt=rs[ie];ke=Tt.vertexShader,se=Tt.fragmentShader}else ke=A.vertexShader,se=A.fragmentShader,c.update(A),ge=c.getVertexShaderID(A),ee=c.getFragmentShaderID(A);const w=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),F=N.isInstancedMesh===!0,Fe=N.isBatchedMesh===!0,He=!!A.map,E=!!A.matcap,we=!!Z,B=!!A.aoMap,ce=!!A.lightMap,de=!!A.bumpMap,Ie=!!A.normalMap,ye=!!A.displacementMap,Ye=!!A.emissiveMap,ne=!!A.metalnessMap,D=!!A.roughnessMap,P=A.anisotropy>0,J=A.clearcoat>0,ue=A.dispersion>0,Ee=A.iridescence>0,Me=A.sheen>0,ze=A.transmission>0,Be=P&&!!A.anisotropyMap,ve=J&&!!A.clearcoatMap,Ve=J&&!!A.clearcoatNormalMap,$=J&&!!A.clearcoatRoughnessMap,he=Ee&&!!A.iridescenceMap,V=Ee&&!!A.iridescenceThicknessMap,Q=Me&&!!A.sheenColorMap,re=Me&&!!A.sheenRoughnessMap,Ce=!!A.specularMap,Ue=!!A.specularColorMap,qe=!!A.specularIntensityMap,X=ze&&!!A.transmissionMap,Pe=ze&&!!A.thicknessMap,pe=!!A.gradientMap,Ae=!!A.alphaMap,Ge=A.alphaTest>0,We=!!A.alphaHash,ot=!!A.extensions;let bt=Js;A.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(bt=s.toneMapping);const Ht={shaderID:ie,shaderType:A.type,shaderName:A.name,vertexShader:ke,fragmentShader:se,defines:A.defines,customVertexShaderID:ge,customFragmentShaderID:ee,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&N._colorsTexture!==null,instancing:F,instancingColor:F&&N.instanceColor!==null,instancingMorph:F&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:w===null?s.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Qn,alphaToCoverage:!!A.alphaToCoverage,map:He,matcap:E,envMap:we,envMapMode:we&&Z.mapping,envMapCubeUVHeight:K,aoMap:B,lightMap:ce,bumpMap:de,normalMap:Ie,displacementMap:h&&ye,emissiveMap:Ye,normalMapObjectSpace:Ie&&A.normalMapType===_m,normalMapTangentSpace:Ie&&A.normalMapType===bp,metalnessMap:ne,roughnessMap:D,anisotropy:P,anisotropyMap:Be,clearcoat:J,clearcoatMap:ve,clearcoatNormalMap:Ve,clearcoatRoughnessMap:$,dispersion:ue,iridescence:Ee,iridescenceMap:he,iridescenceThicknessMap:V,sheen:Me,sheenColorMap:Q,sheenRoughnessMap:re,specularMap:Ce,specularColorMap:Ue,specularIntensityMap:qe,transmission:ze,transmissionMap:X,thicknessMap:Pe,gradientMap:pe,opaque:A.transparent===!1&&A.blending===ao&&A.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Ge,alphaHash:We,combine:A.combine,mapUv:He&&y(A.map.channel),aoMapUv:B&&y(A.aoMap.channel),lightMapUv:ce&&y(A.lightMap.channel),bumpMapUv:de&&y(A.bumpMap.channel),normalMapUv:Ie&&y(A.normalMap.channel),displacementMapUv:ye&&y(A.displacementMap.channel),emissiveMapUv:Ye&&y(A.emissiveMap.channel),metalnessMapUv:ne&&y(A.metalnessMap.channel),roughnessMapUv:D&&y(A.roughnessMap.channel),anisotropyMapUv:Be&&y(A.anisotropyMap.channel),clearcoatMapUv:ve&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:V&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:re&&y(A.sheenRoughnessMap.channel),specularMapUv:Ce&&y(A.specularMap.channel),specularColorMapUv:Ue&&y(A.specularColorMap.channel),specularIntensityMapUv:qe&&y(A.specularIntensityMap.channel),transmissionMapUv:X&&y(A.transmissionMap.channel),thicknessMapUv:Pe&&y(A.thicknessMap.channel),alphaMapUv:Ae&&y(A.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ie||P),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(He||Ae),fog:!!k,useFog:A.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Re,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:He&&A.map.isVideoTexture===!0&&Xt.getTransfer(A.map.colorSpace)===on,decodeVideoTextureEmissive:Ye&&A.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(A.emissiveMap.colorSpace)===on,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===gi,flipSided:A.side===Zn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ot&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&A.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function d(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const U in A.defines)T.push(U),T.push(A.defines[U]);return A.isRawShaderMaterial===!1&&(b(T,A),_(T,A),T.push(s.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function b(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function _(A,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),A.push(a.mask)}function x(A){const T=g[A.type];let U;if(T){const I=rs[T];U=fg.clone(I.uniforms)}else U=A.uniforms;return U}function R(A,T){let U;for(let I=0,N=u.length;I<N;I++){const k=u[I];if(k.cacheKey===T){U=k,++U.usedTimes;break}}return U===void 0&&(U=new Hy(s,T,A,r),u.push(U)),U}function M(A){if(--A.usedTimes===0){const T=u.indexOf(A);u[T]=u[u.length-1],u.pop(),A.destroy()}}function S(A){c.remove(A)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:R,releaseProgram:M,releaseShaderCache:S,programs:u,dispose:C}}function qy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Yy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ud(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,p,g,y,m){let d=s[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},s[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=y,d.group=m),e++,d}function a(f,h,p,g,y,m){const d=o(f,h,p,g,y,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function c(f,h,p,g,y,m){const d=o(f,h,p,g,y,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,h){t.length>1&&t.sort(f||Yy),n.length>1&&n.sort(h||Ud),i.length>1&&i.sort(h||Ud)}function u(){for(let f=e,h=s.length;f<h;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function jy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Fd,s.set(n,[o])):i>=r.length?(o=new Fd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ky(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ct};break;case"SpotLight":t={position:new z,direction:new z,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function $y(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Zy=0;function Jy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Qy(s){const e=new Ky,t=$y(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const i=new z,r=new ht,o=new ht;function a(l){let u=0,f=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,g=0,y=0,m=0,d=0,b=0,_=0,x=0,R=0,M=0,S=0;l.sort(Jy);for(let A=0,T=l.length;A<T;A++){const U=l[A],I=U.color,N=U.intensity,k=U.distance,W=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=I.r*N,f+=I.g*N,h+=I.b*N;else if(U.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(U.sh.coefficients[G],N);S++}else if(U.isDirectionalLight){const G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Z=U.shadow,K=t.get(U);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=U.shadow.matrix,b++}n.directional[p]=G,p++}else if(U.isSpotLight){const G=e.get(U);G.position.setFromMatrixPosition(U.matrixWorld),G.color.copy(I).multiplyScalar(N),G.distance=k,G.coneCos=Math.cos(U.angle),G.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),G.decay=U.decay,n.spot[y]=G;const Z=U.shadow;if(U.map&&(n.spotLightMap[R]=U.map,R++,Z.updateMatrices(U),U.castShadow&&M++),n.spotLightMatrix[y]=Z.matrix,U.castShadow){const K=t.get(U);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=W,x++}y++}else if(U.isRectAreaLight){const G=e.get(U);G.color.copy(I).multiplyScalar(N),G.halfWidth.set(U.width*.5,0,0),G.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=G,m++}else if(U.isPointLight){const G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),G.distance=U.distance,G.decay=U.decay,U.castShadow){const Z=U.shadow,K=t.get(U);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=U.shadow.matrix,_++}n.point[g]=G,g++}else if(U.isHemisphereLight){const G=e.get(U);G.skyColor.copy(U.color).multiplyScalar(N),G.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[d]=G,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==b||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==R||C.numLightProbes!==S)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+R-M,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,C.directionalLength=p,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=b,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=R,C.numLightProbes=S,n.version=Zy++)}function c(l,u){let f=0,h=0,p=0,g=0,y=0;const m=u.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){const _=l[d];if(_.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(_.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const x=n.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function Od(s){const e=new Qy(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function eM(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Od(s),e.set(i,[a])):r>=o.length?(a=new Od(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const tM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nM=`uniform sampler2D shadow_pass;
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
}`;function iM(s,e,t){let n=new qc;const i=new Ke,r=new Ke,o=new kt,a=new t1({depthPacking:vm}),c=new n1,l={},u=t.maxTextureSize,f={[os]:Zn,[Zn]:os,[gi]:gi},h=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:tM,fragmentShader:nM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Qt;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new rt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ap;let d=this.type;this.render=function(M,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const A=s.getRenderTarget(),T=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Zs),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=d!==Ts&&this.type===Ts,k=d===Ts&&this.type!==Ts;for(let W=0,G=M.length;W<G;W++){const Z=M[W],K=Z.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);const ie=K.getFrameExtents();if(i.multiply(ie),r.copy(K.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ie.x),i.x=r.x*ie.x,K.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ie.y),i.y=r.y*ie.y,K.mapSize.y=r.y)),K.map===null||N===!0||k===!0){const me=this.type!==Ts?{minFilter:Jn,magFilter:Jn}:{};K.map!==null&&K.map.dispose(),K.map=new er(i.x,i.y,me),K.map.texture.name=Z.name+".shadowMap",K.camera.updateProjectionMatrix()}s.setRenderTarget(K.map),s.clear();const fe=K.getViewportCount();for(let me=0;me<fe;me++){const Re=K.getViewport(me);o.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),I.viewport(o),K.updateMatrices(Z,me),n=K.getFrustum(),x(S,C,K.camera,Z,this.type)}K.isPointLightShadow!==!0&&this.type===Ts&&b(K,C),K.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(A,T,U)};function b(M,S){const C=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new er(i.x,i.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(S,null,C,h,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(S,null,C,p,y,null)}function _(M,S,C,A){let T=null;const U=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)T=U;else if(T=C.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const I=T.uuid,N=S.uuid;let k=l[I];k===void 0&&(k={},l[I]=k);let W=k[N];W===void 0&&(W=T.clone(),k[N]=W,S.addEventListener("dispose",R)),T=W}if(T.visible=S.visible,T.wireframe=S.wireframe,A===Ts?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:f[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const I=s.properties.get(T);I.light=C}return T}function x(M,S,C,A,T){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===Ts)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const N=e.update(M),k=M.material;if(Array.isArray(k)){const W=N.groups;for(let G=0,Z=W.length;G<Z;G++){const K=W[G],ie=k[K.materialIndex];if(ie&&ie.visible){const fe=_(M,ie,A,T);M.onBeforeShadow(s,M,S,C,N,fe,K),s.renderBufferDirect(C,null,N,fe,M,K),M.onAfterShadow(s,M,S,C,N,fe,K)}}}else if(k.visible){const W=_(M,k,A,T);M.onBeforeShadow(s,M,S,C,N,W,null),s.renderBufferDirect(C,null,N,W,M,null),M.onAfterShadow(s,M,S,C,N,W,null)}}const I=M.children;for(let N=0,k=I.length;N<k;N++)x(I[N],S,C,A,T)}function R(M){M.target.removeEventListener("dispose",R);for(const C in l){const A=l[C],T=M.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const sM={[uu]:fu,[hu]:mu,[du]:gu,[po]:pu,[fu]:uu,[mu]:hu,[gu]:du,[pu]:po};function rM(s,e){function t(){let X=!1;const Pe=new kt;let pe=null;const Ae=new kt(0,0,0,0);return{setMask:function(Ge){pe!==Ge&&!X&&(s.colorMask(Ge,Ge,Ge,Ge),pe=Ge)},setLocked:function(Ge){X=Ge},setClear:function(Ge,We,ot,bt,Ht){Ht===!0&&(Ge*=bt,We*=bt,ot*=bt),Pe.set(Ge,We,ot,bt),Ae.equals(Pe)===!1&&(s.clearColor(Ge,We,ot,bt),Ae.copy(Pe))},reset:function(){X=!1,pe=null,Ae.set(-1,0,0,0)}}}function n(){let X=!1,Pe=!1,pe=null,Ae=null,Ge=null;return{setReversed:function(We){if(Pe!==We){const ot=e.get("EXT_clip_control");Pe?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const bt=Ge;Ge=null,this.setClear(bt)}Pe=We},getReversed:function(){return Pe},setTest:function(We){We?w(s.DEPTH_TEST):_e(s.DEPTH_TEST)},setMask:function(We){pe!==We&&!X&&(s.depthMask(We),pe=We)},setFunc:function(We){if(Pe&&(We=sM[We]),Ae!==We){switch(We){case uu:s.depthFunc(s.NEVER);break;case fu:s.depthFunc(s.ALWAYS);break;case hu:s.depthFunc(s.LESS);break;case po:s.depthFunc(s.LEQUAL);break;case du:s.depthFunc(s.EQUAL);break;case pu:s.depthFunc(s.GEQUAL);break;case mu:s.depthFunc(s.GREATER);break;case gu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=We}},setLocked:function(We){X=We},setClear:function(We){Ge!==We&&(Pe&&(We=1-We),s.clearDepth(We),Ge=We)},reset:function(){X=!1,pe=null,Ae=null,Ge=null,Pe=!1}}}function i(){let X=!1,Pe=null,pe=null,Ae=null,Ge=null,We=null,ot=null,bt=null,Ht=null;return{setTest:function(Tt){X||(Tt?w(s.STENCIL_TEST):_e(s.STENCIL_TEST))},setMask:function(Tt){Pe!==Tt&&!X&&(s.stencilMask(Tt),Pe=Tt)},setFunc:function(Tt,mt,It){(pe!==Tt||Ae!==mt||Ge!==It)&&(s.stencilFunc(Tt,mt,It),pe=Tt,Ae=mt,Ge=It)},setOp:function(Tt,mt,It){(We!==Tt||ot!==mt||bt!==It)&&(s.stencilOp(Tt,mt,It),We=Tt,ot=mt,bt=It)},setLocked:function(Tt){X=Tt},setClear:function(Tt){Ht!==Tt&&(s.clearStencil(Tt),Ht=Tt)},reset:function(){X=!1,Pe=null,pe=null,Ae=null,Ge=null,We=null,ot=null,bt=null,Ht=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,p=[],g=null,y=!1,m=null,d=null,b=null,_=null,x=null,R=null,M=null,S=new ct(0,0,0),C=0,A=!1,T=null,U=null,I=null,N=null,k=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Z=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=Z>=1):K.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=Z>=2);let ie=null,fe={};const me=s.getParameter(s.SCISSOR_BOX),Re=s.getParameter(s.VIEWPORT),ke=new kt().fromArray(me),se=new kt().fromArray(Re);function ge(X,Pe,pe,Ae){const Ge=new Uint8Array(4),We=s.createTexture();s.bindTexture(X,We),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ot=0;ot<pe;ot++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Ge):s.texImage2D(Pe+ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ge);return We}const ee={};ee[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),w(s.DEPTH_TEST),o.setFunc(po),de(!1),Ie(ph),w(s.CULL_FACE),B(Zs);function w(X){u[X]!==!0&&(s.enable(X),u[X]=!0)}function _e(X){u[X]!==!1&&(s.disable(X),u[X]=!1)}function F(X,Pe){return f[X]!==Pe?(s.bindFramebuffer(X,Pe),f[X]=Pe,X===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Pe),X===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Fe(X,Pe){let pe=p,Ae=!1;if(X){pe=h.get(Pe),pe===void 0&&(pe=[],h.set(Pe,pe));const Ge=X.textures;if(pe.length!==Ge.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let We=0,ot=Ge.length;We<ot;We++)pe[We]=s.COLOR_ATTACHMENT0+We;pe.length=Ge.length,Ae=!0}}else pe[0]!==s.BACK&&(pe[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(pe)}function He(X){return g!==X?(s.useProgram(X),g=X,!0):!1}const E={[pr]:s.FUNC_ADD,[V0]:s.FUNC_SUBTRACT,[G0]:s.FUNC_REVERSE_SUBTRACT};E[W0]=s.MIN,E[X0]=s.MAX;const we={[q0]:s.ZERO,[Y0]:s.ONE,[j0]:s.SRC_COLOR,[cu]:s.SRC_ALPHA,[em]:s.SRC_ALPHA_SATURATE,[J0]:s.DST_COLOR,[$0]:s.DST_ALPHA,[K0]:s.ONE_MINUS_SRC_COLOR,[lu]:s.ONE_MINUS_SRC_ALPHA,[Q0]:s.ONE_MINUS_DST_COLOR,[Z0]:s.ONE_MINUS_DST_ALPHA,[tm]:s.CONSTANT_COLOR,[nm]:s.ONE_MINUS_CONSTANT_COLOR,[im]:s.CONSTANT_ALPHA,[sm]:s.ONE_MINUS_CONSTANT_ALPHA};function B(X,Pe,pe,Ae,Ge,We,ot,bt,Ht,Tt){if(X===Zs){y===!0&&(_e(s.BLEND),y=!1);return}if(y===!1&&(w(s.BLEND),y=!0),X!==H0){if(X!==m||Tt!==A){if((d!==pr||x!==pr)&&(s.blendEquation(s.FUNC_ADD),d=pr,x=pr),Tt)switch(X){case ao:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _a:s.blendFunc(s.ONE,s.ONE);break;case mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ao:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _a:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}b=null,_=null,R=null,M=null,S.set(0,0,0),C=0,m=X,A=Tt}return}Ge=Ge||Pe,We=We||pe,ot=ot||Ae,(Pe!==d||Ge!==x)&&(s.blendEquationSeparate(E[Pe],E[Ge]),d=Pe,x=Ge),(pe!==b||Ae!==_||We!==R||ot!==M)&&(s.blendFuncSeparate(we[pe],we[Ae],we[We],we[ot]),b=pe,_=Ae,R=We,M=ot),(bt.equals(S)===!1||Ht!==C)&&(s.blendColor(bt.r,bt.g,bt.b,Ht),S.copy(bt),C=Ht),m=X,A=!1}function ce(X,Pe){X.side===gi?_e(s.CULL_FACE):w(s.CULL_FACE);let pe=X.side===Zn;Pe&&(pe=!pe),de(pe),X.blending===ao&&X.transparent===!1?B(Zs):B(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const Ae=X.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ye(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?w(s.SAMPLE_ALPHA_TO_COVERAGE):_e(s.SAMPLE_ALPHA_TO_COVERAGE)}function de(X){T!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),T=X)}function Ie(X){X!==z0?(w(s.CULL_FACE),X!==U&&(X===ph?s.cullFace(s.BACK):X===B0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_e(s.CULL_FACE),U=X}function ye(X){X!==I&&(G&&s.lineWidth(X),I=X)}function Ye(X,Pe,pe){X?(w(s.POLYGON_OFFSET_FILL),(N!==Pe||k!==pe)&&(s.polygonOffset(Pe,pe),N=Pe,k=pe)):_e(s.POLYGON_OFFSET_FILL)}function ne(X){X?w(s.SCISSOR_TEST):_e(s.SCISSOR_TEST)}function D(X){X===void 0&&(X=s.TEXTURE0+W-1),ie!==X&&(s.activeTexture(X),ie=X)}function P(X,Pe,pe){pe===void 0&&(ie===null?pe=s.TEXTURE0+W-1:pe=ie);let Ae=fe[pe];Ae===void 0&&(Ae={type:void 0,texture:void 0},fe[pe]=Ae),(Ae.type!==X||Ae.texture!==Pe)&&(ie!==pe&&(s.activeTexture(pe),ie=pe),s.bindTexture(X,Pe||ee[X]),Ae.type=X,Ae.texture=Pe)}function J(){const X=fe[ie];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ue(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function V(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(X){ke.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),ke.copy(X))}function re(X){se.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),se.copy(X))}function Ce(X,Pe){let pe=l.get(Pe);pe===void 0&&(pe=new WeakMap,l.set(Pe,pe));let Ae=pe.get(X);Ae===void 0&&(Ae=s.getUniformBlockIndex(Pe,X.name),pe.set(X,Ae))}function Ue(X,Pe){const Ae=l.get(Pe).get(X);c.get(Pe)!==Ae&&(s.uniformBlockBinding(Pe,Ae,X.__bindingPointIndex),c.set(Pe,Ae))}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ie=null,fe={},f={},h=new WeakMap,p=[],g=null,y=!1,m=null,d=null,b=null,_=null,x=null,R=null,M=null,S=new ct(0,0,0),C=0,A=!1,T=null,U=null,I=null,N=null,k=null,ke.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:w,disable:_e,bindFramebuffer:F,drawBuffers:Fe,useProgram:He,setBlending:B,setMaterial:ce,setFlipSided:de,setCullFace:Ie,setLineWidth:ye,setPolygonOffset:Ye,setScissorTest:ne,activeTexture:D,bindTexture:P,unbindTexture:J,compressedTexImage2D:ue,compressedTexImage3D:Ee,texImage2D:he,texImage3D:V,updateUBOMapping:Ce,uniformBlockBinding:Ue,texStorage2D:Ve,texStorage3D:$,texSubImage2D:Me,texSubImage3D:ze,compressedTexSubImage2D:Be,compressedTexSubImage3D:ve,scissor:Q,viewport:re,reset:qe}}function oM(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,P){return p?new OffscreenCanvas(D,P):wa("canvas")}function y(D,P,J){let ue=1;const Ee=ne(D);if((Ee.width>J||Ee.height>J)&&(ue=J/Math.max(Ee.width,Ee.height)),ue<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Me=Math.floor(ue*Ee.width),ze=Math.floor(ue*Ee.height);f===void 0&&(f=g(Me,ze));const Be=P?g(Me,ze):f;return Be.width=Me,Be.height=ze,Be.getContext("2d").drawImage(D,0,0,Me,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+Me+"x"+ze+")."),Be}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){s.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(D,P,J,ue,Ee=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Me=P;if(P===s.RED&&(J===s.FLOAT&&(Me=s.R32F),J===s.HALF_FLOAT&&(Me=s.R16F),J===s.UNSIGNED_BYTE&&(Me=s.R8)),P===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(Me=s.R8UI),J===s.UNSIGNED_SHORT&&(Me=s.R16UI),J===s.UNSIGNED_INT&&(Me=s.R32UI),J===s.BYTE&&(Me=s.R8I),J===s.SHORT&&(Me=s.R16I),J===s.INT&&(Me=s.R32I)),P===s.RG&&(J===s.FLOAT&&(Me=s.RG32F),J===s.HALF_FLOAT&&(Me=s.RG16F),J===s.UNSIGNED_BYTE&&(Me=s.RG8)),P===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(Me=s.RG8UI),J===s.UNSIGNED_SHORT&&(Me=s.RG16UI),J===s.UNSIGNED_INT&&(Me=s.RG32UI),J===s.BYTE&&(Me=s.RG8I),J===s.SHORT&&(Me=s.RG16I),J===s.INT&&(Me=s.RG32I)),P===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),J===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),J===s.UNSIGNED_INT&&(Me=s.RGB32UI),J===s.BYTE&&(Me=s.RGB8I),J===s.SHORT&&(Me=s.RGB16I),J===s.INT&&(Me=s.RGB32I)),P===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),J===s.UNSIGNED_INT&&(Me=s.RGBA32UI),J===s.BYTE&&(Me=s.RGBA8I),J===s.SHORT&&(Me=s.RGBA16I),J===s.INT&&(Me=s.RGBA32I)),P===s.RGB&&J===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),P===s.RGBA){const ze=Ee?Bc:Xt.getTransfer(ue);J===s.FLOAT&&(Me=s.RGBA32F),J===s.HALF_FLOAT&&(Me=s.RGBA16F),J===s.UNSIGNED_BYTE&&(Me=ze===on?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function x(D,P){let J;return D?P===null||P===_r||P===xo?J=s.DEPTH24_STENCIL8:P===Xi?J=s.DEPTH32F_STENCIL8:P===ya&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===_r||P===xo?J=s.DEPTH_COMPONENT24:P===Xi?J=s.DEPTH_COMPONENT32F:P===ya&&(J=s.DEPTH_COMPONENT16),J}function R(D,P){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Jn&&D.minFilter!==si?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function M(D){const P=D.target;P.removeEventListener("dispose",M),C(P),P.isVideoTexture&&u.delete(P)}function S(D){const P=D.target;P.removeEventListener("dispose",S),T(P)}function C(D){const P=n.get(D);if(P.__webglInit===void 0)return;const J=D.source,ue=h.get(J);if(ue){const Ee=ue[P.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&A(D),Object.keys(ue).length===0&&h.delete(J)}n.remove(D)}function A(D){const P=n.get(D);s.deleteTexture(P.__webglTexture);const J=D.source,ue=h.get(J);delete ue[P.__cacheKey],o.memory.textures--}function T(D){const P=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(P.__webglFramebuffer[ue]))for(let Ee=0;Ee<P.__webglFramebuffer[ue].length;Ee++)s.deleteFramebuffer(P.__webglFramebuffer[ue][Ee]);else s.deleteFramebuffer(P.__webglFramebuffer[ue]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[ue])}else{if(Array.isArray(P.__webglFramebuffer))for(let ue=0;ue<P.__webglFramebuffer.length;ue++)s.deleteFramebuffer(P.__webglFramebuffer[ue]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ue=0;ue<P.__webglColorRenderbuffer.length;ue++)P.__webglColorRenderbuffer[ue]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[ue]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const J=D.textures;for(let ue=0,Ee=J.length;ue<Ee;ue++){const Me=n.get(J[ue]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(J[ue])}n.remove(D)}let U=0;function I(){U=0}function N(){const D=U;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),U+=1,D}function k(D){const P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function W(D,P){const J=n.get(D);if(D.isVideoTexture&&ye(D),D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){const ue=D.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(J,D,P);return}}t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+P)}function G(D,P){const J=n.get(D);if(D.version>0&&J.__version!==D.version){se(J,D,P);return}t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+P)}function Z(D,P){const J=n.get(D);if(D.version>0&&J.__version!==D.version){se(J,D,P);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+P)}function K(D,P){const J=n.get(D);if(D.version>0&&J.__version!==D.version){ge(J,D,P);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+P)}const ie={[as]:s.REPEAT,[Ks]:s.CLAMP_TO_EDGE,[zc]:s.MIRRORED_REPEAT},fe={[Jn]:s.NEAREST,[fp]:s.NEAREST_MIPMAP_NEAREST,[ua]:s.NEAREST_MIPMAP_LINEAR,[si]:s.LINEAR,[Pc]:s.LINEAR_MIPMAP_NEAREST,[Rs]:s.LINEAR_MIPMAP_LINEAR},me={[ym]:s.NEVER,[Tm]:s.ALWAYS,[Mm]:s.LESS,[wp]:s.LEQUAL,[bm]:s.EQUAL,[Em]:s.GEQUAL,[wm]:s.GREATER,[Sm]:s.NOTEQUAL};function Re(D,P){if(P.type===Xi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===si||P.magFilter===Pc||P.magFilter===ua||P.magFilter===Rs||P.minFilter===si||P.minFilter===Pc||P.minFilter===ua||P.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ie[P.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ie[P.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ie[P.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,fe[P.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,fe[P.minFilter]),P.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,me[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Jn||P.minFilter!==ua&&P.minFilter!==Rs||P.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function ke(D,P){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",M));const ue=P.source;let Ee=h.get(ue);Ee===void 0&&(Ee={},h.set(ue,Ee));const Me=k(P);if(Me!==D.__cacheKey){Ee[Me]===void 0&&(Ee[Me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),Ee[Me].usedTimes++;const ze=Ee[D.__cacheKey];ze!==void 0&&(Ee[D.__cacheKey].usedTimes--,ze.usedTimes===0&&A(P)),D.__cacheKey=Me,D.__webglTexture=Ee[Me].texture}return J}function se(D,P,J){let ue=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ue=s.TEXTURE_3D);const Ee=ke(D,P),Me=P.source;t.bindTexture(ue,D.__webglTexture,s.TEXTURE0+J);const ze=n.get(Me);if(Me.version!==ze.__version||Ee===!0){t.activeTexture(s.TEXTURE0+J);const Be=Xt.getPrimaries(Xt.workingColorSpace),ve=P.colorSpace===js?null:Xt.getPrimaries(P.colorSpace),Ve=P.colorSpace===js||Be===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let $=y(P.image,!1,i.maxTextureSize);$=Ye(P,$);const he=r.convert(P.format,P.colorSpace),V=r.convert(P.type);let Q=_(P.internalFormat,he,V,P.colorSpace,P.isVideoTexture);Re(ue,P);let re;const Ce=P.mipmaps,Ue=P.isVideoTexture!==!0,qe=ze.__version===void 0||Ee===!0,X=Me.dataReady,Pe=R(P,$);if(P.isDepthTexture)Q=x(P.format===vo,P.type),qe&&(Ue?t.texStorage2D(s.TEXTURE_2D,1,Q,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,Q,$.width,$.height,0,he,V,null));else if(P.isDataTexture)if(Ce.length>0){Ue&&qe&&t.texStorage2D(s.TEXTURE_2D,Pe,Q,Ce[0].width,Ce[0].height);for(let pe=0,Ae=Ce.length;pe<Ae;pe++)re=Ce[pe],Ue?X&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,re.width,re.height,he,V,re.data):t.texImage2D(s.TEXTURE_2D,pe,Q,re.width,re.height,0,he,V,re.data);P.generateMipmaps=!1}else Ue?(qe&&t.texStorage2D(s.TEXTURE_2D,Pe,Q,$.width,$.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,he,V,$.data)):t.texImage2D(s.TEXTURE_2D,0,Q,$.width,$.height,0,he,V,$.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ue&&qe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Q,Ce[0].width,Ce[0].height,$.depth);for(let pe=0,Ae=Ce.length;pe<Ae;pe++)if(re=Ce[pe],P.format!==Ci)if(he!==null)if(Ue){if(X)if(P.layerUpdates.size>0){const Ge=dd(re.width,re.height,P.format,P.type);for(const We of P.layerUpdates){const ot=re.data.subarray(We*Ge/re.data.BYTES_PER_ELEMENT,(We+1)*Ge/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,We,re.width,re.height,1,he,ot)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,$.depth,he,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,Q,re.width,re.height,$.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,$.depth,he,V,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,Q,re.width,re.height,$.depth,0,he,V,re.data)}else{Ue&&qe&&t.texStorage2D(s.TEXTURE_2D,Pe,Q,Ce[0].width,Ce[0].height);for(let pe=0,Ae=Ce.length;pe<Ae;pe++)re=Ce[pe],P.format!==Ci?he!==null?Ue?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,re.width,re.height,he,re.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,Q,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?X&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,re.width,re.height,he,V,re.data):t.texImage2D(s.TEXTURE_2D,pe,Q,re.width,re.height,0,he,V,re.data)}else if(P.isDataArrayTexture)if(Ue){if(qe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Q,$.width,$.height,$.depth),X)if(P.layerUpdates.size>0){const pe=dd($.width,$.height,P.format,P.type);for(const Ae of P.layerUpdates){const Ge=$.data.subarray(Ae*pe/$.data.BYTES_PER_ELEMENT,(Ae+1)*pe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ae,$.width,$.height,1,he,V,Ge)}P.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,he,V,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,$.width,$.height,$.depth,0,he,V,$.data);else if(P.isData3DTexture)Ue?(qe&&t.texStorage3D(s.TEXTURE_3D,Pe,Q,$.width,$.height,$.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,he,V,$.data)):t.texImage3D(s.TEXTURE_3D,0,Q,$.width,$.height,$.depth,0,he,V,$.data);else if(P.isFramebufferTexture){if(qe)if(Ue)t.texStorage2D(s.TEXTURE_2D,Pe,Q,$.width,$.height);else{let pe=$.width,Ae=$.height;for(let Ge=0;Ge<Pe;Ge++)t.texImage2D(s.TEXTURE_2D,Ge,Q,pe,Ae,0,he,V,null),pe>>=1,Ae>>=1}}else if(Ce.length>0){if(Ue&&qe){const pe=ne(Ce[0]);t.texStorage2D(s.TEXTURE_2D,Pe,Q,pe.width,pe.height)}for(let pe=0,Ae=Ce.length;pe<Ae;pe++)re=Ce[pe],Ue?X&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,he,V,re):t.texImage2D(s.TEXTURE_2D,pe,Q,he,V,re);P.generateMipmaps=!1}else if(Ue){if(qe){const pe=ne($);t.texStorage2D(s.TEXTURE_2D,Pe,Q,pe.width,pe.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,V,$)}else t.texImage2D(s.TEXTURE_2D,0,Q,he,V,$);m(P)&&d(ue),ze.__version=Me.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ge(D,P,J){if(P.image.length!==6)return;const ue=ke(D,P),Ee=P.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+J);const Me=n.get(Ee);if(Ee.version!==Me.__version||ue===!0){t.activeTexture(s.TEXTURE0+J);const ze=Xt.getPrimaries(Xt.workingColorSpace),Be=P.colorSpace===js?null:Xt.getPrimaries(P.colorSpace),ve=P.colorSpace===js||ze===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ve=P.isCompressedTexture||P.image[0].isCompressedTexture,$=P.image[0]&&P.image[0].isDataTexture,he=[];for(let Ae=0;Ae<6;Ae++)!Ve&&!$?he[Ae]=y(P.image[Ae],!0,i.maxCubemapSize):he[Ae]=$?P.image[Ae].image:P.image[Ae],he[Ae]=Ye(P,he[Ae]);const V=he[0],Q=r.convert(P.format,P.colorSpace),re=r.convert(P.type),Ce=_(P.internalFormat,Q,re,P.colorSpace),Ue=P.isVideoTexture!==!0,qe=Me.__version===void 0||ue===!0,X=Ee.dataReady;let Pe=R(P,V);Re(s.TEXTURE_CUBE_MAP,P);let pe;if(Ve){Ue&&qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,Ce,V.width,V.height);for(let Ae=0;Ae<6;Ae++){pe=he[Ae].mipmaps;for(let Ge=0;Ge<pe.length;Ge++){const We=pe[Ge];P.format!==Ci?Q!==null?Ue?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,0,0,We.width,We.height,Q,We.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,Ce,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,0,0,We.width,We.height,Q,re,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,Ce,We.width,We.height,0,Q,re,We.data)}}}else{if(pe=P.mipmaps,Ue&&qe){pe.length>0&&Pe++;const Ae=ne(he[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,Ce,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if($){Ue?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,he[Ae].width,he[Ae].height,Q,re,he[Ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ce,he[Ae].width,he[Ae].height,0,Q,re,he[Ae].data);for(let Ge=0;Ge<pe.length;Ge++){const ot=pe[Ge].image[Ae].image;Ue?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,0,0,ot.width,ot.height,Q,re,ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,Ce,ot.width,ot.height,0,Q,re,ot.data)}}else{Ue?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Q,re,he[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ce,Q,re,he[Ae]);for(let Ge=0;Ge<pe.length;Ge++){const We=pe[Ge];Ue?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,0,0,Q,re,We.image[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,Ce,Q,re,We.image[Ae])}}}m(P)&&d(s.TEXTURE_CUBE_MAP),Me.__version=Ee.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ee(D,P,J,ue,Ee,Me){const ze=r.convert(J.format,J.colorSpace),Be=r.convert(J.type),ve=_(J.internalFormat,ze,Be,J.colorSpace),Ve=n.get(P),$=n.get(J);if($.__renderTarget=P,!Ve.__hasExternalTextures){const he=Math.max(1,P.width>>Me),V=Math.max(1,P.height>>Me);Ee===s.TEXTURE_3D||Ee===s.TEXTURE_2D_ARRAY?t.texImage3D(Ee,Me,ve,he,V,P.depth,0,ze,Be,null):t.texImage2D(Ee,Me,ve,he,V,0,ze,Be,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Ie(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,Ee,$.__webglTexture,0,de(P)):(Ee===s.TEXTURE_2D||Ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,Ee,$.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function w(D,P,J){if(s.bindRenderbuffer(s.RENDERBUFFER,D),P.depthBuffer){const ue=P.depthTexture,Ee=ue&&ue.isDepthTexture?ue.type:null,Me=x(P.stencilBuffer,Ee),ze=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Be=de(P);Ie(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Be,Me,P.width,P.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Me,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Me,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,D)}else{const ue=P.textures;for(let Ee=0;Ee<ue.length;Ee++){const Me=ue[Ee],ze=r.convert(Me.format,Me.colorSpace),Be=r.convert(Me.type),ve=_(Me.internalFormat,ze,Be,Me.colorSpace),Ve=de(P);J&&Ie(P)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve,ve,P.width,P.height):Ie(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve,ve,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,ve,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _e(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ue=n.get(P.depthTexture);ue.__renderTarget=P,(!ue.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),W(P.depthTexture,0);const Ee=ue.__webglTexture,Me=de(P);if(P.depthTexture.format===co)Ie(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ee,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ee,0);else if(P.depthTexture.format===vo)Ie(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ee,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function F(D){const P=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){const ue=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ue){const Ee=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ue.removeEventListener("dispose",Ee)};ue.addEventListener("dispose",Ee),P.__depthDisposeCallback=Ee}P.__boundDepthTexture=ue}if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");_e(P.__webglFramebuffer,D)}else if(J){P.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[ue]),P.__webglDepthbuffer[ue]===void 0)P.__webglDepthbuffer[ue]=s.createRenderbuffer(),w(P.__webglDepthbuffer[ue],D,!1);else{const Ee=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=P.__webglDepthbuffer[ue];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,Me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),w(P.__webglDepthbuffer,D,!1);else{const ue=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,Ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(D,P,J){const ue=n.get(D);P!==void 0&&ee(ue.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&F(D)}function He(D){const P=D.texture,J=n.get(D),ue=n.get(P);D.addEventListener("dispose",S);const Ee=D.textures,Me=D.isWebGLCubeRenderTarget===!0,ze=Ee.length>1;if(ze||(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=P.version,o.memory.textures++),Me){J.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[Be]=[];for(let ve=0;ve<P.mipmaps.length;ve++)J.__webglFramebuffer[Be][ve]=s.createFramebuffer()}else J.__webglFramebuffer[Be]=s.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let Be=0;Be<P.mipmaps.length;Be++)J.__webglFramebuffer[Be]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(ze)for(let Be=0,ve=Ee.length;Be<ve;Be++){const Ve=n.get(Ee[Be]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&Ie(D)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Be=0;Be<Ee.length;Be++){const ve=Ee[Be];J.__webglColorRenderbuffer[Be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[Be]);const Ve=r.convert(ve.format,ve.colorSpace),$=r.convert(ve.type),he=_(ve.internalFormat,Ve,$,ve.colorSpace,D.isXRRenderTarget===!0),V=de(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,V,he,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,J.__webglColorRenderbuffer[Be])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),w(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),Re(s.TEXTURE_CUBE_MAP,P);for(let Be=0;Be<6;Be++)if(P.mipmaps&&P.mipmaps.length>0)for(let ve=0;ve<P.mipmaps.length;ve++)ee(J.__webglFramebuffer[Be][ve],D,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ve);else ee(J.__webglFramebuffer[Be],D,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);m(P)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Be=0,ve=Ee.length;Be<ve;Be++){const Ve=Ee[Be],$=n.get(Ve);t.bindTexture(s.TEXTURE_2D,$.__webglTexture),Re(s.TEXTURE_2D,Ve),ee(J.__webglFramebuffer,D,Ve,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,0),m(Ve)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let Be=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Be=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Be,ue.__webglTexture),Re(Be,P),P.mipmaps&&P.mipmaps.length>0)for(let ve=0;ve<P.mipmaps.length;ve++)ee(J.__webglFramebuffer[ve],D,P,s.COLOR_ATTACHMENT0,Be,ve);else ee(J.__webglFramebuffer,D,P,s.COLOR_ATTACHMENT0,Be,0);m(P)&&d(Be),t.unbindTexture()}D.depthBuffer&&F(D)}function E(D){const P=D.textures;for(let J=0,ue=P.length;J<ue;J++){const Ee=P[J];if(m(Ee)){const Me=b(D),ze=n.get(Ee).__webglTexture;t.bindTexture(Me,ze),d(Me),t.unbindTexture()}}}const we=[],B=[];function ce(D){if(D.samples>0){if(Ie(D)===!1){const P=D.textures,J=D.width,ue=D.height;let Ee=s.COLOR_BUFFER_BIT;const Me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=n.get(D),Be=P.length>1;if(Be)for(let ve=0;ve<P.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ve=0;ve<P.length;ve++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Ee|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Ee|=s.STENCIL_BUFFER_BIT)),Be){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[ve]);const Ve=n.get(P[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ve,0)}s.blitFramebuffer(0,0,J,ue,0,0,J,ue,Ee,s.NEAREST),c===!0&&(we.length=0,B.length=0,we.push(s.COLOR_ATTACHMENT0+ve),D.depthBuffer&&D.resolveDepthBuffer===!1&&(we.push(Me),B.push(Me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Be)for(let ve=0;ve<P.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,ze.__webglColorRenderbuffer[ve]);const Ve=n.get(P[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,Ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const P=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function de(D){return Math.min(i.maxSamples,D.samples)}function Ie(D){const P=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ye(D){const P=o.render.frame;u.get(D)!==P&&(u.set(D,P),D.update())}function Ye(D,P){const J=D.colorSpace,ue=D.format,Ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==Qn&&J!==js&&(Xt.getTransfer(J)===on?(ue!==Ci||Ee!==cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=K,this.rebindTextures=Fe,this.setupRenderTarget=He,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ie}function aM(s,e){function t(n,i=js){let r;const o=Xt.getTransfer(i);if(n===cs)return s.UNSIGNED_BYTE;if(n===ff)return s.UNSIGNED_SHORT_4_4_4_4;if(n===hf)return s.UNSIGNED_SHORT_5_5_5_1;if(n===pp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===hp)return s.BYTE;if(n===dp)return s.SHORT;if(n===ya)return s.UNSIGNED_SHORT;if(n===uf)return s.INT;if(n===_r)return s.UNSIGNED_INT;if(n===Xi)return s.FLOAT;if(n===Eo)return s.HALF_FLOAT;if(n===mp)return s.ALPHA;if(n===gp)return s.RGB;if(n===Ci)return s.RGBA;if(n===xp)return s.LUMINANCE;if(n===vp)return s.LUMINANCE_ALPHA;if(n===co)return s.DEPTH_COMPONENT;if(n===vo)return s.DEPTH_STENCIL;if(n===Xc)return s.RED;if(n===df)return s.RED_INTEGER;if(n===_p)return s.RG;if(n===pf)return s.RG_INTEGER;if(n===mf)return s.RGBA_INTEGER;if(n===Lc||n===Ic||n===Dc||n===Nc)if(o===on)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yu||n===Mu||n===bu||n===wu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Su||n===Eu||n===Tu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Su||n===Eu)return o===on?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Au||n===Ru||n===Cu||n===Pu||n===Lu||n===Iu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===ku||n===zu||n===Bu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Au)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ru)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Iu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Du)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ou)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ku)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bu)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Hu||n===Vu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return o===on?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yp||n===Gu||n===Wu||n===Xu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const cM={type:"move"};class Zl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cM)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const lM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uM=`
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

}`;class fM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new mn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new En({vertexShader:lM,fragmentShader:uM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hM extends To{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,g=null;const y=new fM,m=t.getContextAttributes();let d=null,b=null;const _=[],x=[],R=new Ke;let M=null;const S=new Nn;S.viewport=new kt;const C=new Nn;C.viewport=new kt;const A=[S,C],T=new b1;let U=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ge=_[se];return ge===void 0&&(ge=new Zl,_[se]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(se){let ge=_[se];return ge===void 0&&(ge=new Zl,_[se]=ge),ge.getGripSpace()},this.getHand=function(se){let ge=_[se];return ge===void 0&&(ge=new Zl,_[se]=ge),ge.getHandSpace()};function N(se){const ge=x.indexOf(se.inputSource);if(ge===-1)return;const ee=_[ge];ee!==void 0&&(ee.update(se.inputSource,se.frame,l||o),ee.dispatchEvent({type:se.type,data:se.inputSource}))}function k(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",W);for(let se=0;se<_.length;se++){const ge=x[se];ge!==null&&(x[se]=null,_[se].disconnect(ge))}U=null,I=null,y.reset(),e.setRenderTarget(d),p=null,h=null,f=null,i=null,b=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(se){if(i=se,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",k),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,w=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?vo:co,w=m.stencil?xo:_r);const F={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(F),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new er(h.textureWidth,h.textureHeight,{format:Ci,type:cs,depthTexture:new kp(h.textureWidth,h.textureHeight,w,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new er(p.framebufferWidth,p.framebufferHeight,{format:Ci,type:cs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function W(se){for(let ge=0;ge<se.removed.length;ge++){const ee=se.removed[ge],w=x.indexOf(ee);w>=0&&(x[w]=null,_[w].disconnect(ee))}for(let ge=0;ge<se.added.length;ge++){const ee=se.added[ge];let w=x.indexOf(ee);if(w===-1){for(let F=0;F<_.length;F++)if(F>=x.length){x.push(ee),w=F;break}else if(x[F]===null){x[F]=ee,w=F;break}if(w===-1)break}const _e=_[w];_e&&_e.connect(ee)}}const G=new z,Z=new z;function K(se,ge,ee){G.setFromMatrixPosition(ge.matrixWorld),Z.setFromMatrixPosition(ee.matrixWorld);const w=G.distanceTo(Z),_e=ge.projectionMatrix.elements,F=ee.projectionMatrix.elements,Fe=_e[14]/(_e[10]-1),He=_e[14]/(_e[10]+1),E=(_e[9]+1)/_e[5],we=(_e[9]-1)/_e[5],B=(_e[8]-1)/_e[0],ce=(F[8]+1)/F[0],de=Fe*B,Ie=Fe*ce,ye=w/(-B+ce),Ye=ye*-B;if(ge.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Ye),se.translateZ(ye),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),_e[10]===-1)se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{const ne=Fe+ye,D=He+ye,P=de-Ye,J=Ie+(w-Ye),ue=E*He/D*ne,Ee=we*He/D*ne;se.projectionMatrix.makePerspective(P,J,ue,Ee,ne,D),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function ie(se,ge){ge===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ge.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(i===null)return;let ge=se.near,ee=se.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(ee=y.depthFar)),T.near=C.near=S.near=ge,T.far=C.far=S.far=ee,(U!==T.near||I!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),U=T.near,I=T.far),S.layers.mask=se.layers.mask|2,C.layers.mask=se.layers.mask|4,T.layers.mask=S.layers.mask|C.layers.mask;const w=se.parent,_e=T.cameras;ie(T,w);for(let F=0;F<_e.length;F++)ie(_e[F],w);_e.length===2?K(T,S,C):T.projectionMatrix.copy(S.projectionMatrix),fe(se,T,w)};function fe(se,ge,ee){ee===null?se.matrix.copy(ge.matrixWorld):(se.matrix.copy(ee.matrixWorld),se.matrix.invert(),se.matrix.multiply(ge.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=_o*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(se){c=se,h!==null&&(h.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(T)};let me=null;function Re(se,ge){if(u=ge.getViewerPose(l||o),g=ge,u!==null){const ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let w=!1;ee.length!==T.cameras.length&&(T.cameras.length=0,w=!0);for(let F=0;F<ee.length;F++){const Fe=ee[F];let He=null;if(p!==null)He=p.getViewport(Fe);else{const we=f.getViewSubImage(h,Fe);He=we.viewport,F===0&&(e.setRenderTargetTextures(b,we.colorTexture,h.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(b))}let E=A[F];E===void 0&&(E=new Nn,E.layers.enable(F),E.viewport=new kt,A[F]=E),E.matrix.fromArray(Fe.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.projectionMatrix.fromArray(Fe.projectionMatrix),E.projectionMatrixInverse.copy(E.projectionMatrix).invert(),E.viewport.set(He.x,He.y,He.width,He.height),F===0&&(T.matrix.copy(E.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),w===!0&&T.cameras.push(E)}const _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")){const F=f.getDepthInformation(ee[0]);F&&F.isValid&&F.texture&&y.init(e,F,i.renderState)}}for(let ee=0;ee<_.length;ee++){const w=x[ee],_e=_[ee];w!==null&&_e!==void 0&&_e.update(w,ge,l||o)}me&&me(se,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}const ke=new $p;ke.setAnimationLoop(Re),this.setAnimationLoop=function(se){me=se},this.dispose=function(){}}}const ur=new qi,dM=new ht;function pM(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Pp(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,b,_,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,b,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Zn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Zn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const b=e.get(d),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,ur.copy(x),ur.x*=-1,ur.y*=-1,ur.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),m.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(ur)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Zn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){const b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){const x=_.program;n.uniformBlockBinding(b,x)}function l(b,_){let x=i[b.id];x===void 0&&(g(b),x=u(b),i[b.id]=x,b.addEventListener("dispose",m));const R=_.program;n.updateUBOMapping(b,R);const M=e.render.frame;r[b.id]!==M&&(h(b),r[b.id]=M)}function u(b){const _=f();b.__bindingPointIndex=_;const x=s.createBuffer(),R=b.__size,M=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,R,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const _=i[b.id],x=b.uniforms,R=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,S=x.length;M<S;M++){const C=Array.isArray(x[M])?x[M]:[x[M]];for(let A=0,T=C.length;A<T;A++){const U=C[A];if(p(U,M,A,R)===!0){const I=U.__offset,N=Array.isArray(U.value)?U.value:[U.value];let k=0;for(let W=0;W<N.length;W++){const G=N[W],Z=y(G);typeof G=="number"||typeof G=="boolean"?(U.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,I+k,U.__data)):G.isMatrix3?(U.__data[0]=G.elements[0],U.__data[1]=G.elements[1],U.__data[2]=G.elements[2],U.__data[3]=0,U.__data[4]=G.elements[3],U.__data[5]=G.elements[4],U.__data[6]=G.elements[5],U.__data[7]=0,U.__data[8]=G.elements[6],U.__data[9]=G.elements[7],U.__data[10]=G.elements[8],U.__data[11]=0):(G.toArray(U.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(b,_,x,R){const M=b.value,S=_+"_"+x;if(R[S]===void 0)return typeof M=="number"||typeof M=="boolean"?R[S]=M:R[S]=M.clone(),!0;{const C=R[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return R[S]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(b){const _=b.uniforms;let x=0;const R=16;for(let S=0,C=_.length;S<C;S++){const A=Array.isArray(_[S])?_[S]:[_[S]];for(let T=0,U=A.length;T<U;T++){const I=A[T],N=Array.isArray(I.value)?I.value:[I.value];for(let k=0,W=N.length;k<W;k++){const G=N[k],Z=y(G),K=x%R,ie=K%Z.boundary,fe=K+ie;x+=ie,fe!==0&&R-fe<Z.storage&&(x+=R-fe),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Z.storage}}}const M=x%R;return M>0&&(x+=R-M),b.__size=x,b.__cache={},this}function y(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){const _=b.target;_.removeEventListener("dispose",m);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function d(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}class gM{constructor(e={}){const{canvas:t=Wm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,d=null;const b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=Js,this.toneMappingExposure=1;const x=this;let R=!1,M=0,S=0,C=null,A=-1,T=null;const U=new kt,I=new kt;let N=null;const k=new ct(0);let W=0,G=t.width,Z=t.height,K=1,ie=null,fe=null;const me=new kt(0,0,G,Z),Re=new kt(0,0,G,Z);let ke=!1;const se=new qc;let ge=!1,ee=!1;this.transmissionResolutionScale=1;const w=new ht,_e=new ht,F=new z,Fe=new kt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let E=!1;function we(){return C===null?K:1}let B=n;function ce(O,q){return t.getContext(O,q)}try{const O={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lf}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",We,!1),B===null){const q="webgl2";if(B=ce(q,O),B===null)throw ce(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let de,Ie,ye,Ye,ne,D,P,J,ue,Ee,Me,ze,Be,ve,Ve,$,he,V,Q,re,Ce,Ue,qe,X;function Pe(){de=new E_(B),de.init(),Ue=new aM(B,de),Ie=new __(B,de,e,Ue),ye=new rM(B,de),Ie.reverseDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),Ye=new R_(B),ne=new qy,D=new oM(B,de,ye,ne,Ie,Ue,Ye),P=new M_(x),J=new S_(x),ue=new U1(B),qe=new x_(B,ue),Ee=new T_(B,ue,Ye,qe),Me=new P_(B,Ee,ue,Ye),Q=new C_(B,Ie,D),$=new y_(ne),ze=new Xy(x,P,J,de,Ie,qe,$),Be=new pM(x,ne),ve=new jy,Ve=new eM(de),V=new g_(x,P,J,ye,Me,p,c),he=new iM(x,Me,Ie),X=new mM(B,Ye,Ie,ye),re=new v_(B,de,Ye),Ce=new A_(B,de,Ye),Ye.programs=ze.programs,x.capabilities=Ie,x.extensions=de,x.properties=ne,x.renderLists=ve,x.shadowMap=he,x.state=ye,x.info=Ye}Pe();const pe=new hM(x,B);this.xr=pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const O=de.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=de.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(O){O!==void 0&&(K=O,this.setSize(G,Z,!1))},this.getSize=function(O){return O.set(G,Z)},this.setSize=function(O,q,be=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=O,Z=q,t.width=Math.floor(O*K),t.height=Math.floor(q*K),be===!0&&(t.style.width=O+"px",t.style.height=q+"px"),this.setViewport(0,0,O,q)},this.getDrawingBufferSize=function(O){return O.set(G*K,Z*K).floor()},this.setDrawingBufferSize=function(O,q,be){G=O,Z=q,K=be,t.width=Math.floor(O*be),t.height=Math.floor(q*be),this.setViewport(0,0,O,q)},this.getCurrentViewport=function(O){return O.copy(U)},this.getViewport=function(O){return O.copy(me)},this.setViewport=function(O,q,be,Se){O.isVector4?me.set(O.x,O.y,O.z,O.w):me.set(O,q,be,Se),ye.viewport(U.copy(me).multiplyScalar(K).round())},this.getScissor=function(O){return O.copy(Re)},this.setScissor=function(O,q,be,Se){O.isVector4?Re.set(O.x,O.y,O.z,O.w):Re.set(O,q,be,Se),ye.scissor(I.copy(Re).multiplyScalar(K).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(O){ye.setScissorTest(ke=O)},this.setOpaqueSort=function(O){ie=O},this.setTransparentSort=function(O){fe=O},this.getClearColor=function(O){return O.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor.apply(V,arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha.apply(V,arguments)},this.clear=function(O=!0,q=!0,be=!0){let Se=0;if(O){let oe=!1;if(C!==null){const Xe=C.texture.format;oe=Xe===mf||Xe===pf||Xe===df}if(oe){const Xe=C.texture.type,Je=Xe===cs||Xe===_r||Xe===ya||Xe===xo||Xe===ff||Xe===hf,st=V.getClearColor(),tt=V.getClearAlpha(),dt=st.r,vt=st.g,at=st.b;Je?(g[0]=dt,g[1]=vt,g[2]=at,g[3]=tt,B.clearBufferuiv(B.COLOR,0,g)):(y[0]=dt,y[1]=vt,y[2]=at,y[3]=tt,B.clearBufferiv(B.COLOR,0,y))}else Se|=B.COLOR_BUFFER_BIT}q&&(Se|=B.DEPTH_BUFFER_BIT),be&&(Se|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",We,!1),V.dispose(),ve.dispose(),Ve.dispose(),ne.dispose(),P.dispose(),J.dispose(),Me.dispose(),qe.dispose(),X.dispose(),ze.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Kt),pe.removeEventListener("sessionend",vi),jt.stop()};function Ae(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const O=Ye.autoReset,q=he.enabled,be=he.autoUpdate,Se=he.needsUpdate,oe=he.type;Pe(),Ye.autoReset=O,he.enabled=q,he.autoUpdate=be,he.needsUpdate=Se,he.type=oe}function We(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function ot(O){const q=O.target;q.removeEventListener("dispose",ot),bt(q)}function bt(O){Ht(O),ne.remove(O)}function Ht(O){const q=ne.get(O).programs;q!==void 0&&(q.forEach(function(be){ze.releaseProgram(be)}),O.isShaderMaterial&&ze.releaseShaderCache(O))}this.renderBufferDirect=function(O,q,be,Se,oe,Xe){q===null&&(q=He);const Je=oe.isMesh&&oe.matrixWorld.determinant()<0,st=dn(O,q,be,Se,oe);ye.setMaterial(Se,Je);let tt=be.index,dt=1;if(Se.wireframe===!0){if(tt=Ee.getWireframeAttribute(be),tt===void 0)return;dt=2}const vt=be.drawRange,at=be.attributes.position;let At=vt.start*dt,Rt=(vt.start+vt.count)*dt;Xe!==null&&(At=Math.max(At,Xe.start*dt),Rt=Math.min(Rt,(Xe.start+Xe.count)*dt)),tt!==null?(At=Math.max(At,0),Rt=Math.min(Rt,tt.count)):at!=null&&(At=Math.max(At,0),Rt=Math.min(Rt,at.count));const an=Rt-At;if(an<0||an===1/0)return;qe.setup(oe,Se,st,be,tt);let ln,Ut=re;if(tt!==null&&(ln=ue.get(tt),Ut=Ce,Ut.setIndex(ln)),oe.isMesh)Se.wireframe===!0?(ye.setLineWidth(Se.wireframeLinewidth*we()),Ut.setMode(B.LINES)):Ut.setMode(B.TRIANGLES);else if(oe.isLine){let pt=Se.linewidth;pt===void 0&&(pt=1),ye.setLineWidth(pt*we()),oe.isLineSegments?Ut.setMode(B.LINES):oe.isLineLoop?Ut.setMode(B.LINE_LOOP):Ut.setMode(B.LINE_STRIP)}else oe.isPoints?Ut.setMode(B.POINTS):oe.isSprite&&Ut.setMode(B.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Ut.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Ut.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const pt=oe._multiDrawStarts,yn=oe._multiDrawCounts,Vt=oe._multiDrawCount,Wn=tt?ue.get(tt).bytesPerElement:1,yi=ne.get(Se).currentProgram.getUniforms();for(let le=0;le<Vt;le++)yi.setValue(B,"_gl_DrawID",le),Ut.render(pt[le]/Wn,yn[le])}else if(oe.isInstancedMesh)Ut.renderInstances(At,an,oe.count);else if(be.isInstancedBufferGeometry){const pt=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,yn=Math.min(be.instanceCount,pt);Ut.renderInstances(At,an,yn)}else Ut.render(At,an)};function Tt(O,q,be){O.transparent===!0&&O.side===gi&&O.forceSinglePass===!1?(O.side=Zn,O.needsUpdate=!0,kn(O,q,be),O.side=os,O.needsUpdate=!0,kn(O,q,be),O.side=gi):kn(O,q,be)}this.compile=function(O,q,be=null){be===null&&(be=O),d=Ve.get(be),d.init(q),_.push(d),be.traverseVisible(function(oe){oe.isLight&&oe.layers.test(q.layers)&&(d.pushLight(oe),oe.castShadow&&d.pushShadow(oe))}),O!==be&&O.traverseVisible(function(oe){oe.isLight&&oe.layers.test(q.layers)&&(d.pushLight(oe),oe.castShadow&&d.pushShadow(oe))}),d.setupLights();const Se=new Set;return O.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Xe=oe.material;if(Xe)if(Array.isArray(Xe))for(let Je=0;Je<Xe.length;Je++){const st=Xe[Je];Tt(st,be,oe),Se.add(st)}else Tt(Xe,be,oe),Se.add(Xe)}),_.pop(),d=null,Se},this.compileAsync=function(O,q,be=null){const Se=this.compile(O,q,be);return new Promise(oe=>{function Xe(){if(Se.forEach(function(Je){ne.get(Je).currentProgram.isReady()&&Se.delete(Je)}),Se.size===0){oe(O);return}setTimeout(Xe,10)}de.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let mt=null;function It(O){mt&&mt(O)}function Kt(){jt.stop()}function vi(){jt.start()}const jt=new $p;jt.setAnimationLoop(It),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(O){mt=O,pe.setAnimationLoop(O),O===null?jt.stop():jt.start()},pe.addEventListener("sessionstart",Kt),pe.addEventListener("sessionend",vi),this.render=function(O,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(q),q=pe.getCamera()),O.isScene===!0&&O.onBeforeRender(x,O,q,C),d=Ve.get(O,_.length),d.init(q),_.push(d),_e.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),se.setFromProjectionMatrix(_e),ee=this.localClippingEnabled,ge=$.init(this.clippingPlanes,ee),m=ve.get(O,b.length),m.init(),b.push(m),pe.enabled===!0&&pe.isPresenting===!0){const Xe=x.xr.getDepthSensingMesh();Xe!==null&&Ni(Xe,q,-1/0,x.sortObjects)}Ni(O,q,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ie,fe),E=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,E&&V.addToRenderList(m,O),this.info.render.frame++,ge===!0&&$.beginShadows();const be=d.state.shadowsArray;he.render(be,O,q),ge===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const Se=m.opaque,oe=m.transmissive;if(d.setupLights(),q.isArrayCamera){const Xe=q.cameras;if(oe.length>0)for(let Je=0,st=Xe.length;Je<st;Je++){const tt=Xe[Je];_i(Se,oe,O,tt)}E&&V.render(O);for(let Je=0,st=Xe.length;Je<st;Je++){const tt=Xe[Je];On(m,O,tt,tt.viewport)}}else oe.length>0&&_i(Se,oe,O,q),E&&V.render(O),On(m,O,q);C!==null&&S===0&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),O.isScene===!0&&O.onAfterRender(x,O,q),qe.resetDefaultState(),A=-1,T=null,_.pop(),_.length>0?(d=_[_.length-1],ge===!0&&$.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ni(O,q,be,Se){if(O.visible===!1)return;if(O.layers.test(q.layers)){if(O.isGroup)be=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(q);else if(O.isLight)d.pushLight(O),O.castShadow&&d.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||se.intersectsSprite(O)){Se&&Fe.setFromMatrixPosition(O.matrixWorld).applyMatrix4(_e);const Je=Me.update(O),st=O.material;st.visible&&m.push(O,Je,st,be,Fe.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||se.intersectsObject(O))){const Je=Me.update(O),st=O.material;if(Se&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Fe.copy(O.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),Fe.copy(Je.boundingSphere.center)),Fe.applyMatrix4(O.matrixWorld).applyMatrix4(_e)),Array.isArray(st)){const tt=Je.groups;for(let dt=0,vt=tt.length;dt<vt;dt++){const at=tt[dt],At=st[at.materialIndex];At&&At.visible&&m.push(O,Je,At,be,Fe.z,at)}}else st.visible&&m.push(O,Je,st,be,Fe.z,null)}}const Xe=O.children;for(let Je=0,st=Xe.length;Je<st;Je++)Ni(Xe[Je],q,be,Se)}function On(O,q,be,Se){const oe=O.opaque,Xe=O.transmissive,Je=O.transparent;d.setupLightsView(be),ge===!0&&$.setGlobalState(x.clippingPlanes,be),Se&&ye.viewport(U.copy(Se)),oe.length>0&&bn(oe,q,be),Xe.length>0&&bn(Xe,q,be),Je.length>0&&bn(Je,q,be),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function _i(O,q,be,Se){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Se.id]===void 0&&(d.state.transmissionRenderTarget[Se.id]=new er(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Eo:cs,minFilter:Rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));const Xe=d.state.transmissionRenderTarget[Se.id],Je=Se.viewport||U;Xe.setSize(Je.z*x.transmissionResolutionScale,Je.w*x.transmissionResolutionScale);const st=x.getRenderTarget();x.setRenderTarget(Xe),x.getClearColor(k),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),E&&V.render(be);const tt=x.toneMapping;x.toneMapping=Js;const dt=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),d.setupLightsView(Se),ge===!0&&$.setGlobalState(x.clippingPlanes,Se),bn(O,be,Se),D.updateMultisampleRenderTarget(Xe),D.updateRenderTargetMipmap(Xe),de.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let at=0,At=q.length;at<At;at++){const Rt=q[at],an=Rt.object,ln=Rt.geometry,Ut=Rt.material,pt=Rt.group;if(Ut.side===gi&&an.layers.test(Se.layers)){const yn=Ut.side;Ut.side=Zn,Ut.needsUpdate=!0,fn(an,be,Se,ln,Ut,pt),Ut.side=yn,Ut.needsUpdate=!0,vt=!0}}vt===!0&&(D.updateMultisampleRenderTarget(Xe),D.updateRenderTargetMipmap(Xe))}x.setRenderTarget(st),x.setClearColor(k,W),dt!==void 0&&(Se.viewport=dt),x.toneMapping=tt}function bn(O,q,be){const Se=q.isScene===!0?q.overrideMaterial:null;for(let oe=0,Xe=O.length;oe<Xe;oe++){const Je=O[oe],st=Je.object,tt=Je.geometry,dt=Se===null?Je.material:Se,vt=Je.group;st.layers.test(be.layers)&&fn(st,q,be,tt,dt,vt)}}function fn(O,q,be,Se,oe,Xe){O.onBeforeRender(x,q,be,Se,oe,Xe),O.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),oe.onBeforeRender(x,q,be,Se,O,Xe),oe.transparent===!0&&oe.side===gi&&oe.forceSinglePass===!1?(oe.side=Zn,oe.needsUpdate=!0,x.renderBufferDirect(be,q,Se,oe,O,Xe),oe.side=os,oe.needsUpdate=!0,x.renderBufferDirect(be,q,Se,oe,O,Xe),oe.side=gi):x.renderBufferDirect(be,q,Se,oe,O,Xe),O.onAfterRender(x,q,be,Se,oe,Xe)}function kn(O,q,be){q.isScene!==!0&&(q=He);const Se=ne.get(O),oe=d.state.lights,Xe=d.state.shadowsArray,Je=oe.state.version,st=ze.getParameters(O,oe.state,Xe,q,be),tt=ze.getProgramCacheKey(st);let dt=Se.programs;Se.environment=O.isMeshStandardMaterial?q.environment:null,Se.fog=q.fog,Se.envMap=(O.isMeshStandardMaterial?J:P).get(O.envMap||Se.environment),Se.envMapRotation=Se.environment!==null&&O.envMap===null?q.environmentRotation:O.envMapRotation,dt===void 0&&(O.addEventListener("dispose",ot),dt=new Map,Se.programs=dt);let vt=dt.get(tt);if(vt!==void 0){if(Se.currentProgram===vt&&Se.lightsStateVersion===Je)return ei(O,st),vt}else st.uniforms=ze.getUniforms(O),O.onBeforeCompile(st,x),vt=ze.acquireProgram(st,tt),dt.set(tt,vt),Se.uniforms=st.uniforms;const at=Se.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(at.clippingPlanes=$.uniform),ei(O,st),Se.needsLights=Gn(O),Se.lightsStateVersion=Je,Se.needsLights&&(at.ambientLightColor.value=oe.state.ambient,at.lightProbe.value=oe.state.probe,at.directionalLights.value=oe.state.directional,at.directionalLightShadows.value=oe.state.directionalShadow,at.spotLights.value=oe.state.spot,at.spotLightShadows.value=oe.state.spotShadow,at.rectAreaLights.value=oe.state.rectArea,at.ltc_1.value=oe.state.rectAreaLTC1,at.ltc_2.value=oe.state.rectAreaLTC2,at.pointLights.value=oe.state.point,at.pointLightShadows.value=oe.state.pointShadow,at.hemisphereLights.value=oe.state.hemi,at.directionalShadowMap.value=oe.state.directionalShadowMap,at.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,at.spotShadowMap.value=oe.state.spotShadowMap,at.spotLightMatrix.value=oe.state.spotLightMatrix,at.spotLightMap.value=oe.state.spotLightMap,at.pointShadowMap.value=oe.state.pointShadowMap,at.pointShadowMatrix.value=oe.state.pointShadowMatrix),Se.currentProgram=vt,Se.uniformsList=null,vt}function gn(O){if(O.uniformsList===null){const q=O.currentProgram.getUniforms();O.uniformsList=Fc.seqWithValue(q.seq,O.uniforms)}return O.uniformsList}function ei(O,q){const be=ne.get(O);be.outputColorSpace=q.outputColorSpace,be.batching=q.batching,be.batchingColor=q.batchingColor,be.instancing=q.instancing,be.instancingColor=q.instancingColor,be.instancingMorph=q.instancingMorph,be.skinning=q.skinning,be.morphTargets=q.morphTargets,be.morphNormals=q.morphNormals,be.morphColors=q.morphColors,be.morphTargetsCount=q.morphTargetsCount,be.numClippingPlanes=q.numClippingPlanes,be.numIntersection=q.numClipIntersection,be.vertexAlphas=q.vertexAlphas,be.vertexTangents=q.vertexTangents,be.toneMapping=q.toneMapping}function dn(O,q,be,Se,oe){q.isScene!==!0&&(q=He),D.resetTextureUnits();const Xe=q.fog,Je=Se.isMeshStandardMaterial?q.environment:null,st=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Qn,tt=(Se.isMeshStandardMaterial?J:P).get(Se.envMap||Je),dt=Se.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,vt=!!be.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),at=!!be.morphAttributes.position,At=!!be.morphAttributes.normal,Rt=!!be.morphAttributes.color;let an=Js;Se.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(an=x.toneMapping);const ln=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,Ut=ln!==void 0?ln.length:0,pt=ne.get(Se),yn=d.state.lights;if(ge===!0&&(ee===!0||O!==T)){const ut=O===T&&Se.id===A;$.setState(Se,O,ut)}let Vt=!1;Se.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==yn.state.version||pt.outputColorSpace!==st||oe.isBatchedMesh&&pt.batching===!1||!oe.isBatchedMesh&&pt.batching===!0||oe.isBatchedMesh&&pt.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&pt.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&pt.instancing===!1||!oe.isInstancedMesh&&pt.instancing===!0||oe.isSkinnedMesh&&pt.skinning===!1||!oe.isSkinnedMesh&&pt.skinning===!0||oe.isInstancedMesh&&pt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&pt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&pt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&pt.instancingMorph===!1&&oe.morphTexture!==null||pt.envMap!==tt||Se.fog===!0&&pt.fog!==Xe||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==$.numPlanes||pt.numIntersection!==$.numIntersection)||pt.vertexAlphas!==dt||pt.vertexTangents!==vt||pt.morphTargets!==at||pt.morphNormals!==At||pt.morphColors!==Rt||pt.toneMapping!==an||pt.morphTargetsCount!==Ut)&&(Vt=!0):(Vt=!0,pt.__version=Se.version);let Wn=pt.currentProgram;Vt===!0&&(Wn=kn(Se,q,oe));let yi=!1,le=!1,De=!1;const Ze=Wn.getUniforms(),et=pt.uniforms;if(ye.useProgram(Wn.program)&&(yi=!0,le=!0,De=!0),Se.id!==A&&(A=Se.id,le=!0),yi||T!==O){ye.buffers.depth.getReversed()?(w.copy(O.projectionMatrix),qm(w),Ym(w),Ze.setValue(B,"projectionMatrix",w)):Ze.setValue(B,"projectionMatrix",O.projectionMatrix),Ze.setValue(B,"viewMatrix",O.matrixWorldInverse);const xt=Ze.map.cameraPosition;xt!==void 0&&xt.setValue(B,F.setFromMatrixPosition(O.matrixWorld)),Ie.logarithmicDepthBuffer&&Ze.setValue(B,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&Ze.setValue(B,"isOrthographic",O.isOrthographicCamera===!0),T!==O&&(T=O,le=!0,De=!0)}if(oe.isSkinnedMesh){Ze.setOptional(B,oe,"bindMatrix"),Ze.setOptional(B,oe,"bindMatrixInverse");const ut=oe.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Ze.setValue(B,"boneTexture",ut.boneTexture,D))}oe.isBatchedMesh&&(Ze.setOptional(B,oe,"batchingTexture"),Ze.setValue(B,"batchingTexture",oe._matricesTexture,D),Ze.setOptional(B,oe,"batchingIdTexture"),Ze.setValue(B,"batchingIdTexture",oe._indirectTexture,D),Ze.setOptional(B,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Ze.setValue(B,"batchingColorTexture",oe._colorsTexture,D));const it=be.morphAttributes;if((it.position!==void 0||it.normal!==void 0||it.color!==void 0)&&Q.update(oe,be,Wn),(le||pt.receiveShadow!==oe.receiveShadow)&&(pt.receiveShadow=oe.receiveShadow,Ze.setValue(B,"receiveShadow",oe.receiveShadow)),Se.isMeshGouraudMaterial&&Se.envMap!==null&&(et.envMap.value=tt,et.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),Se.isMeshStandardMaterial&&Se.envMap===null&&q.environment!==null&&(et.envMapIntensity.value=q.environmentIntensity),le&&(Ze.setValue(B,"toneMappingExposure",x.toneMappingExposure),pt.needsLights&&ji(et,De),Xe&&Se.fog===!0&&Be.refreshFogUniforms(et,Xe),Be.refreshMaterialUniforms(et,Se,K,Z,d.state.transmissionRenderTarget[O.id]),Fc.upload(B,gn(pt),et,D)),Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(Fc.upload(B,gn(pt),et,D),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&Ze.setValue(B,"center",oe.center),Ze.setValue(B,"modelViewMatrix",oe.modelViewMatrix),Ze.setValue(B,"normalMatrix",oe.normalMatrix),Ze.setValue(B,"modelMatrix",oe.matrixWorld),Se.isShaderMaterial||Se.isRawShaderMaterial){const ut=Se.uniformsGroups;for(let xt=0,Dt=ut.length;xt<Dt;xt++){const Gt=ut[xt];X.update(Gt,Wn),X.bind(Gt,Wn)}}return Wn}function ji(O,q){O.ambientLightColor.needsUpdate=q,O.lightProbe.needsUpdate=q,O.directionalLights.needsUpdate=q,O.directionalLightShadows.needsUpdate=q,O.pointLights.needsUpdate=q,O.pointLightShadows.needsUpdate=q,O.spotLights.needsUpdate=q,O.spotLightShadows.needsUpdate=q,O.rectAreaLights.needsUpdate=q,O.hemisphereLights.needsUpdate=q}function Gn(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(O,q,be){ne.get(O.texture).__webglTexture=q,ne.get(O.depthTexture).__webglTexture=be;const Se=ne.get(O);Se.__hasExternalTextures=!0,Se.__autoAllocateDepthBuffer=be===void 0,Se.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,q){const be=ne.get(O);be.__webglFramebuffer=q,be.__useDefaultFramebuffer=q===void 0};const qt=B.createFramebuffer();this.setRenderTarget=function(O,q=0,be=0){C=O,M=q,S=be;let Se=!0,oe=null,Xe=!1,Je=!1;if(O){const tt=ne.get(O);if(tt.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(B.FRAMEBUFFER,null),Se=!1;else if(tt.__webglFramebuffer===void 0)D.setupRenderTarget(O);else if(tt.__hasExternalTextures)D.rebindTextures(O,ne.get(O.texture).__webglTexture,ne.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){const at=O.depthTexture;if(tt.__boundDepthTexture!==at){if(at!==null&&ne.has(at)&&(O.width!==at.image.width||O.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(O)}}const dt=O.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Je=!0);const vt=ne.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(vt[q])?oe=vt[q][be]:oe=vt[q],Xe=!0):O.samples>0&&D.useMultisampledRTT(O)===!1?oe=ne.get(O).__webglMultisampledFramebuffer:Array.isArray(vt)?oe=vt[be]:oe=vt,U.copy(O.viewport),I.copy(O.scissor),N=O.scissorTest}else U.copy(me).multiplyScalar(K).floor(),I.copy(Re).multiplyScalar(K).floor(),N=ke;if(be!==0&&(oe=qt),ye.bindFramebuffer(B.FRAMEBUFFER,oe)&&Se&&ye.drawBuffers(O,oe),ye.viewport(U),ye.scissor(I),ye.setScissorTest(N),Xe){const tt=ne.get(O.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,tt.__webglTexture,be)}else if(Je){const tt=ne.get(O.texture),dt=q;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,tt.__webglTexture,be,dt)}else if(O!==null&&be!==0){const tt=ne.get(O.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tt.__webglTexture,be)}A=-1},this.readRenderTargetPixels=function(O,q,be,Se,oe,Xe,Je){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=ne.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Je!==void 0&&(st=st[Je]),st){ye.bindFramebuffer(B.FRAMEBUFFER,st);try{const tt=O.texture,dt=tt.format,vt=tt.type;if(!Ie.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=O.width-Se&&be>=0&&be<=O.height-oe&&B.readPixels(q,be,Se,oe,Ue.convert(dt),Ue.convert(vt),Xe)}finally{const tt=C!==null?ne.get(C).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(O,q,be,Se,oe,Xe,Je){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=ne.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Je!==void 0&&(st=st[Je]),st){const tt=O.texture,dt=tt.format,vt=tt.type;if(!Ie.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=O.width-Se&&be>=0&&be<=O.height-oe){ye.bindFramebuffer(B.FRAMEBUFFER,st);const at=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,at),B.bufferData(B.PIXEL_PACK_BUFFER,Xe.byteLength,B.STREAM_READ),B.readPixels(q,be,Se,oe,Ue.convert(dt),Ue.convert(vt),0);const At=C!==null?ne.get(C).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,At);const Rt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Xm(B,Rt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,at),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Xe),B.deleteBuffer(at),B.deleteSync(Rt),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,q=null,be=0){O.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,O=arguments[1]);const Se=Math.pow(2,-be),oe=Math.floor(O.image.width*Se),Xe=Math.floor(O.image.height*Se),Je=q!==null?q.x:0,st=q!==null?q.y:0;D.setTexture2D(O,0),B.copyTexSubImage2D(B.TEXTURE_2D,be,0,0,Je,st,oe,Xe),ye.unbindTexture()};const Ui=B.createFramebuffer(),Un=B.createFramebuffer();this.copyTextureToTexture=function(O,q,be=null,Se=null,oe=0,Xe=null){O.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),Se=arguments[0]||null,O=arguments[1],q=arguments[2],Xe=arguments[3]||0,be=null),Xe===null&&(oe!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Xe=oe,oe=0):Xe=0);let Je,st,tt,dt,vt,at,At,Rt,an;const ln=O.isCompressedTexture?O.mipmaps[Xe]:O.image;if(be!==null)Je=be.max.x-be.min.x,st=be.max.y-be.min.y,tt=be.isBox3?be.max.z-be.min.z:1,dt=be.min.x,vt=be.min.y,at=be.isBox3?be.min.z:0;else{const it=Math.pow(2,-oe);Je=Math.floor(ln.width*it),st=Math.floor(ln.height*it),O.isDataArrayTexture?tt=ln.depth:O.isData3DTexture?tt=Math.floor(ln.depth*it):tt=1,dt=0,vt=0,at=0}Se!==null?(At=Se.x,Rt=Se.y,an=Se.z):(At=0,Rt=0,an=0);const Ut=Ue.convert(q.format),pt=Ue.convert(q.type);let yn;q.isData3DTexture?(D.setTexture3D(q,0),yn=B.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(D.setTexture2DArray(q,0),yn=B.TEXTURE_2D_ARRAY):(D.setTexture2D(q,0),yn=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);const Vt=B.getParameter(B.UNPACK_ROW_LENGTH),Wn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),yi=B.getParameter(B.UNPACK_SKIP_PIXELS),le=B.getParameter(B.UNPACK_SKIP_ROWS),De=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ln.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ln.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,dt),B.pixelStorei(B.UNPACK_SKIP_ROWS,vt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,at);const Ze=O.isDataArrayTexture||O.isData3DTexture,et=q.isDataArrayTexture||q.isData3DTexture;if(O.isDepthTexture){const it=ne.get(O),ut=ne.get(q),xt=ne.get(it.__renderTarget),Dt=ne.get(ut.__renderTarget);ye.bindFramebuffer(B.READ_FRAMEBUFFER,xt.__webglFramebuffer),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Gt=0;Gt<tt;Gt++)Ze&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ne.get(O).__webglTexture,oe,at+Gt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ne.get(q).__webglTexture,Xe,an+Gt)),B.blitFramebuffer(dt,vt,Je,st,At,Rt,Je,st,B.DEPTH_BUFFER_BIT,B.NEAREST);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(oe!==0||O.isRenderTargetTexture||ne.has(O)){const it=ne.get(O),ut=ne.get(q);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Ui),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,Un);for(let xt=0;xt<tt;xt++)Ze?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,it.__webglTexture,oe,at+xt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,it.__webglTexture,oe),et?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ut.__webglTexture,Xe,an+xt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ut.__webglTexture,Xe),oe!==0?B.blitFramebuffer(dt,vt,Je,st,At,Rt,Je,st,B.COLOR_BUFFER_BIT,B.NEAREST):et?B.copyTexSubImage3D(yn,Xe,At,Rt,an+xt,dt,vt,Je,st):B.copyTexSubImage2D(yn,Xe,At,Rt,dt,vt,Je,st);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else et?O.isDataTexture||O.isData3DTexture?B.texSubImage3D(yn,Xe,At,Rt,an,Je,st,tt,Ut,pt,ln.data):q.isCompressedArrayTexture?B.compressedTexSubImage3D(yn,Xe,At,Rt,an,Je,st,tt,Ut,ln.data):B.texSubImage3D(yn,Xe,At,Rt,an,Je,st,tt,Ut,pt,ln):O.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Xe,At,Rt,Je,st,Ut,pt,ln.data):O.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Xe,At,Rt,ln.width,ln.height,Ut,ln.data):B.texSubImage2D(B.TEXTURE_2D,Xe,At,Rt,Je,st,Ut,pt,ln);B.pixelStorei(B.UNPACK_ROW_LENGTH,Vt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Wn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,yi),B.pixelStorei(B.UNPACK_SKIP_ROWS,le),B.pixelStorei(B.UNPACK_SKIP_IMAGES,De),Xe===0&&q.generateMipmaps&&B.generateMipmap(yn),ye.unbindTexture()},this.copyTextureToTexture3D=function(O,q,be=null,Se=null,oe=0){return O.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),be=arguments[0]||null,Se=arguments[1]||null,O=arguments[2],q=arguments[3],oe=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,q,be,Se,oe)},this.initRenderTarget=function(O){ne.get(O).__webglFramebuffer===void 0&&D.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?D.setTextureCube(O,0):O.isData3DTexture?D.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?D.setTexture2DArray(O,0):D.setTexture2D(O,0),ye.unbindTexture()},this.resetState=function(){M=0,S=0,C=null,ye.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xt._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=m=>{let d;const b=_=>{const x=_.context;if(d||x.state==="closed"||!x.createScriptProcessor)return;const R=x.createScriptProcessor(2048,2,2);R.onaudioprocess=({inputBuffer:M})=>{const S=M.getChannelData(0),C=M.getChannelData(1),A=new Float32Array(S.length*2);for(let T=0;T<S.length;++T)A[2*T]=S[T],A[2*T+1]=C[T];m(M.sampleRate,A.buffer)},_.connect(R),c.call(R,x.destination),d=()=>{R.onaudioprocess=null,_.disconnect(R),R.disconnect()}};o=b;for(const _ of r)b(_);return()=>{o===b&&(o=void 0),d?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:m,disconnect:d}=a;a.connect=function(b,..._){const x=this.context;if(b!==x.destination)return m.call(this,b,..._);let R=i.get(x);if(!R){try{R=x.createGain(),R.gain.value=n(),m.call(R,b)}catch{return m.call(this,b,..._)}i.set(x,R),r.add(R),o?.(R)}return m.call(this,R,..._),b},a.disconnect=function(...b){const _=i.get(this.context);if(!_||b[0]!==this.context.destination)return d.apply(this,b);try{d.call(this,_,...b.slice(1))}catch(x){if(x.name!=="InvalidAccessError")throw x;return d.apply(this,b)}try{return d.apply(this,b)}catch(x){if(x.name!=="InvalidAccessError")throw x}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let h;if(l){let b=function(R){let M=u.get(R);return M||(M={volume:m.get.call(R),muted:d.get.call(R)},u.set(R,M),f.add(new WeakRef(R))),M},_=function(R){const M=b(R),S=n(),C=M.volume*S,A=M.muted||S===0;m.get.call(R)!==C&&m.set.call(R,C),d.get.call(R)!==A&&d.set.call(R,A)};var g=b,y=_;const m=Object.getOwnPropertyDescriptor(l,"volume"),d=Object.getOwnPropertyDescriptor(l,"muted");for(const[R,M]of[["volume",m],["muted",d]])Object.defineProperty(l,R,{...M,set(S){const C=b(this);M.set.call(this,S),C[R]=M.get.call(this),_(this)}});const x=l.play;l.play=function(...R){return _(this),x.apply(this,R)},h=()=>{for(const R of document.querySelectorAll("audio, video"))b(R);for(const R of f){const M=R.deref();M?_(M):f.delete(R)}}}const p=()=>{for(const m of r)m.context.state==="closed"?r.delete(m):m.gain.value=n();h?.()};s.__summerSetBoardSilent=m=>{t!==m&&(t=m,p())},s.__summerSetGameAudio=(m,d)=>(e.muted=!!m,e.volume=Number.isFinite(d)?Math.max(0,Math.min(1,d)):1,s.__summerGameAudioState={...e},p(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function xM(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function vM(s){return xM(s)}const Jl=.28,Jr=4,kd=(s,e)=>s+65536*e;function _M(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function yM(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(b,_,x)=>Math.max(0,Math.min(r-1,Math.floor((b-_)*r/Math.max(x-_,1e-5)))),l=b=>c(b,n.x,i.x),u=b=>c(b,n.z,i.z),f=new xi;function h(b){f.a.fromBufferAttribute(e,t?t.getX(b):b),f.b.fromBufferAttribute(e,t?t.getX(b+1):b+1),f.c.fromBufferAttribute(e,t?t.getX(b+2):b+2)}const{start:p,count:g}=s.drawRange,y=Math.min(t?.count??e.count,p+g);for(let b=p;b+2<y;b+=3){h(b);const{a:_,b:x,c:R}=f,M=l(Math.min(_.x,x.x,R.x)),S=l(Math.max(_.x,x.x,R.x)),C=u(Math.min(_.z,x.z,R.z)),A=u(Math.max(_.z,x.z,R.z));if((S-M+1)*(A-C+1)>64)a.push(b);else for(let T=M;T<=S;T++)for(let U=C;U<=A;U++)o[T+U*r].push(b)}const m=new Sn,d=new ht;return(b,_)=>{m.copy(b).applyMatrix4(d.copy(_).invert());function x(S){return h(S),f.a.applyMatrix4(_),f.b.applyMatrix4(_),f.c.applyMatrix4(_),b.intersectsTriangle(f)}const R=l(m.max.x),M=u(m.max.z);for(let S=l(m.min.x);S<=R;S++)for(let C=u(m.min.z);C<=M;C++)if(o[S+C*r].some(x))return!0;return a.some(x)}}function t0(s,e){const t=new Map,n=[],i=[],r=new z,o=new z,a=new ht,c=new Sn,l=new WeakMap;let u=0,f=-1/0;function h(m,d,b,_,x,R){m.getCenter(r).applyMatrix4(d),m.getSize(o).multiplyScalar(.5);const M=d.elements,S=Math.abs(M[1])*o.x+Math.abs(M[5])*o.y+Math.abs(M[9])*o.z;if(S<.025&&R?.userData.collision!==!0||!Number.isFinite(S+r.x+r.y+r.z))return;const C=n[u]??={};C.x=r.x,C.z=r.z,C.bottom=r.y-S,C.top=r.y+S,C.playerOnly=x;const A=Math.hypot(M[0],M[2]),T=C.u=A>1e-5?M[0]/A:1,U=C.v=A>1e-5?M[2]/A:0,I=(me,Re)=>Math.abs(me*M[0]+Re*M[2])*o.x+Math.abs(me*M[4]+Re*M[6])*o.y+Math.abs(me*M[8]+Re*M[10])*o.z;if(C.width=I(T,U),C.depth=I(-U,T),!Number.isFinite(C.width+C.depth)||Math.max(C.width,C.depth)<.035)return;C.round=_||b&&Math.abs(C.width-C.depth)<.12*Math.max(C.width,C.depth),_&&(C.width=Math.min(S*.36,Math.max(C.width,C.depth)));const N=Math.abs(M[1])+Math.abs(M[9])>1e-4,k=R&&!b&&R.geometry.type!=="BoxGeometry";R&&(N||k&&Math.max(C.width,C.depth)>.65)&&(C.geometry=R.geometry,(C.matrix??=new ht).copy(d)),u++;const W=(C.round?C.width:Math.abs(T)*C.width+Math.abs(U)*C.depth)+Jl,G=(C.round?C.width:Math.abs(U)*C.width+Math.abs(T)*C.depth)+Jl,Z=Math.floor((C.x-W)/Jr),K=Math.floor((C.x+W)/Jr),ie=Math.floor((C.z-G)/Jr),fe=Math.floor((C.z+G)/Jr);if(!Number.isSafeInteger(Z)||!Number.isSafeInteger(ie)||!Number.isSafeInteger(K)||!Number.isSafeInteger(fe)||(K-Z+1)*(fe-ie+1)>64){i.push(C);return}for(let me=Z;me<=K;me++)for(let Re=ie;Re<=fe;Re++){const ke=kd(me,Re),se=t.get(ke);se?se.push(C):t.set(ke,[C])}}function p(m,d){const b=m.geometry;if(!b.attributes.position||!b.drawRange.count)return;if(m.userData.collision!==!0){const x=R=>R.visible&&R.opacity>.05&&(!R.transparent||R.depthWrite||R.opacity>.8);if(Array.isArray(m.material)?!m.material.some(x):!x(m.material))return}if(b.boundingBox||b.computeBoundingBox(),!b.boundingBox||b.boundingBox.isEmpty())return;const _=b.type==="SphereGeometry"||b.type==="CylinderGeometry"||b.type==="CapsuleGeometry";if(m instanceof Di)for(let x=0;x<m.count;x++)m.getMatrixAt(x,a),h(b.boundingBox,a.premultiply(m.matrixWorld),_,!1,d,m);else if(m instanceof Ca){const x=m.skeleton?.bones[0],R=m.skeleton?.boneInverses[0];x&&R&&m.bindMode===xu?(x.updateWorldMatrix(!0,!1),a.multiplyMatrices(x.matrixWorld,R).multiply(m.bindMatrix)):a.copy(m.matrixWorld),h(b.boundingBox,a,!0,!0,d)}else h(b.boundingBox,m.matrixWorld,_,!1,d,m)}function g(m,d){if(!(!m.visible||m.userData.collision===!1||m.userData.decoration===!0)){m instanceof rt&&p(m,d);for(const b of m.children)g(b,d)}}function y(m){f=m;for(const[d,b]of t)b.length?b.length=0:t.delete(d);for(let d=0;d<u;d++)n[d].geometry=void 0;i.length=u=0;for(const{node:d,playerOnly:b}of e)d.parent!==s||!d.visible||(d.updateWorldMatrix(!0,!0),g(d,b))}return(m,d,b,_,x,R)=>{if(!e.length)return!1;f!==m&&y(m);function M(S){if(!R&&S.playerOnly||_+.06>=S.top||_+x+.13<=S.bottom||_M(S,d,b)>=Jl)return!1;if(S.geometry&&S.matrix){const A=S.geometry;let T=l.get(A);return T||(T=yM(A),l.set(A,T)),c.min.set(d-.24,_+.06,b-.24),c.max.set(d+.24,_+x+.13,b+.24),T(c,S.matrix)}return!0}return!!t.get(kd(Math.floor(d/Jr),Math.floor(b/Jr)))?.some(M)||i.some(M)}}function MM(){const s=document.querySelector("#app"),e=new gM({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new Dp,i=new Nn(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>yt.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:t0(n,[]),blocks(a,c,l,u){if(yt.collisions(a,c,l,u))return!0;for(const[f,h]of yt.parts)if(!Nf.has(f)&&h.value.blocks?.(a,c,l,u))return!0;return yt.solids(yt.time,a,c,l??yt.ground(a,c),u??1.62,l===void 0?void 0:yt.player?.position)}}}const yt=MM(),Nf=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),bM=new Set(["boat","rowing","rowingChallenge"]);function zd(s,e){return Nf.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof Qe||t instanceof rt))}function Bd(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===yt.scene&&n.removeFromParent()}function wM(){const s=new Map,e=[];let t=!1;const n=new Set(yt.scene.children),{ground:i,collisions:r,time:o}=yt,{background:a,fog:c,environment:l}=yt.scene,u=yt.player?.snapshot(),{enabled:f,type:h,autoUpdate:p,needsUpdate:g}=yt.renderer.shadowMap,y=yt.camera.clone(),m=yt.canvas.parentElement,d=new Set(Array.from(m.children));queueMicrotask(()=>{if(!t){for(const[R,M]of[...s].reverse())yt.parts.get(R)!==M&&Bd(M,R);Object.assign(yt,{ground:i,collisions:r,time:o}),Object.assign(yt.scene,{background:a,fog:c,environment:l}),Object.assign(yt.renderer.shadowMap,{enabled:f,type:h,autoUpdate:p,needsUpdate:g}),u&&yt.player?.restore(u),yt.camera.copy(y,!1);for(const R of[...yt.scene.children])n.has(R)||R.removeFromParent();for(const R of Array.from(m.children))d.has(R)||R.remove()}});function b(R,M,...S){if(s.has(R))throw new Error("Duplicate part: "+R);const C=yt.parts.get(R),A=C?.create===M&&C.args.length===S.length&&S.every((I,N)=>Object.is(I,C.args[N])),T=yt.scene.children.length,U=A?C:{create:M,args:S,value:M(...S),nodes:yt.scene.children.slice(T)};if(!A){const I=zd(R,U);for(const N of I)N.userData.summerPart=R;yt.bridge&&e.push(...I)}return s.set(R,U),U.value}function _(R,M,S,C){for(const[N,k]of s){const W=yt.parts.get(N);if(!W||W===k||N==="player")continue;const G=W.value,Z=k.value;G.snapshot&&Z.restore&&Z.restore(G.snapshot())}R&&yt.player!==R&&(u?R.restore(u):yt.nativeCapture&&R.restore({...R.snapshot(),nativeCapture:!0}));const A=s.get("game"),T=A&&A!==yt.parts.get("game")?1/60:0;yt.bridge&&C?.(T,yt.bridge.getMode()==="play");const U=[];for(const[N,k]of s){if(Nf.has(N)||bM.has(N)||k.value.blocks||k.value.collision===!1)continue;const W=k.args.includes(yt.blocks);for(const G of k.nodes)U.push({node:G,playerOnly:W})}const I=t0(yt.scene,U);t=!0;for(const[N,k]of[...yt.parts].reverse())s.get(N)!==k&&Bd(k,N,!!R);yt.player=R,yt.parts=s,yt.solids=I,yt.build=S,yt.renderer.shadowMap.needsUpdate=!0,Object.assign(yt.options,M),yt.bridge?yt.bridge.refreshSceneTree():yt.bridge=vM(yt.options);for(const N of e)N.parent&&S(N);return n.size,cancelAnimationFrame(yt.frame),yt.bridge}function x(R){for(const M of R){const S=M.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[C,A]of yt.parts){if(C.toLowerCase().replace(/s$/,"")!==S)continue;const T=zd(C,A)[0];if(T)return T}}}return{view:yt,part:b,commit:_,subject:x,current:()=>yt.parts===s}}function SM(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Qt;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const f=[];for(let h=0;h<s.length;++h){const p=s[h].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=s[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Hd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][h]);const g=Hd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Hd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new cn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){const y=u.getComponent(h,g);a.setComponent(h+f,g,y)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Vd(s,e){if(e===gm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===qu||e===Mp){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===qu)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class n0 extends Po{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new CM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new zM(t)}),this.register(function(t){return new BM(t)}),this.register(function(t){return new HM(t)}),this.register(function(t){return new IM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new NM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new FM(t)}),this.register(function(t){return new LM(t)}),this.register(function(t){return new kM(t)}),this.register(function(t){return new OM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new VM(t)}),this.register(function(t){return new GM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=va.extractUrlBase(e);o=va.resolveURL(l,this.path)}else o=va.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new jp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===i0){try{o[Nt.KHR_BINARY_GLTF]=new WM(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ib(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Nt.KHR_MATERIALS_UNLIT:o[f]=new AM;break;case Nt.KHR_DRACO_MESH_COMPRESSION:o[f]=new XM(r,this.dracoLoader);break;case Nt.KHR_TEXTURE_TRANSFORM:o[f]=new qM;break;case Nt.KHR_MESH_QUANTIZATION:o[f]=new YM;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function EM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class TM{constructor(e){this.parser=e,this.name=Nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new ct(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Qn);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new wr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Kp(u),l.distance=f;break;case"spot":l=new x1(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,As(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class AM{constructor(){this.name=Nt.KHR_MATERIALS_UNLIT}getMaterialType(){return _n}extendParams(e,t,n){const i=[];e.color=new ct(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,vn))}return Promise.all(i)}}class RM{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class CM{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(a,a)}return Promise.all(r)}}class PM{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fs}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class LM{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class IM{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ct(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Qn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class DM{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class NM{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ct().setRGB(a[0],a[1],a[2],Qn),Promise.all(r)}}class UM{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fs}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class FM{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ct().setRGB(a[0],a[1],a[2],Qn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vn)),Promise.all(r)}}class OM{constructor(e){this.parser=e,this.name=Nt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class kM{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class zM{constructor(e){this.parser=e,this.name=Nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class BM{constructor(e){this.parser=e,this.name=Nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class HM{constructor(e){this.parser=e,this.name=Nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class VM{constructor(e){this.name=Nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(p),u,f,h,i.mode,i.filter),p})})}else return null}}class GM{constructor(e){this.name=Nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Ai.TRIANGLES&&l.mode!==Ai.TRIANGLE_STRIP&&l.mode!==Ai.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,p=[];for(const g of f){const y=new ht,m=new z,d=new ls,b=new z(1,1,1),_=new Di(g.geometry,g.material,h);for(let x=0;x<h;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,x),c.SCALE&&b.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,y.compose(m,d,b));for(const x in c)if(x==="_COLOR_0"){const R=c[x];_.instanceColor=new ju(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);nn.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const i0="glTF",ea=12,Gd={JSON:1313821514,BIN:5130562};class WM{constructor(e){this.name=Nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==i0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ea,r=new DataView(e,ea);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Gd.JSON){const l=new Uint8Array(e,ea+o,a);this.content=n.decode(l)}else if(c===Gd.BIN){const l=ea+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class XM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=nf[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=nf[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],p=fo[h.componentType];l[f]=p.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(p){for(const g in p.attributes){const y=p.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}f(p)},a,l,Qn,h)})})}}class qM{constructor(){this.name=Nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class YM{constructor(){this.name=Nt.KHR_MESH_QUANTIZATION}}class s0 extends Da{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,p=h*f,g=e*l,y=g-l,m=-2*p+3*h,d=p-h,b=1-m,_=d-h+f;for(let x=0;x!==a;x++){const R=o[y+x+a],M=o[y+x+c]*u,S=o[g+x+a],C=o[g+x]*u;r[x]=b*R+_*M+m*S+d*C}return r}}const jM=new ls;class KM extends s0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return jM.fromArray(r).normalize().toArray(r),r}}const Ai={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wd={9728:Jn,9729:si,9984:fp,9985:Pc,9986:ua,9987:Rs},Xd={33071:Ks,33648:zc,10497:as},Ql={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$M={CUBICSPLINE:void 0,LINEAR:ba,STEP:Ma},eu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ZM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:os})),s.DefaultMaterial}function fr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function As(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function JM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function QM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function eb(s){let e;const t=s.extensions&&s.extensions[Nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tu(t.attributes):e=s.indices+":"+tu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+tu(s.targets[n]);return e}function tu(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function sf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const nb=new ht;class ib{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new EM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Rf(this.options.manager):this.textureLoader=new M1(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return fr(r,a,i),As(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Nt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(va.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ql[i.type],a=fo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new cn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Ql[i.type],l=fo[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let y,m;if(p&&p!==f){const d=Math.floor(h/p),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count;let _=t.cache.get(b);_||(y=new l(a,d*p,i.count*p/u),_=new vf(y,p/u),t.cache.add(b,_)),m=new Mr(_,c,h%p/u,g)}else a===null?y=new l(i.count*c):y=new l(a,h,i.count*c),m=new cn(y,c,g);if(i.sparse!==void 0){const d=Ql.SCALAR,b=fo[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,R=new b(o[1],_,i.sparse.count*d),M=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new cn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,C=R.length;S<C;S++){const A=R[S];if(m.setX(A,M[S*c]),c>=2&&m.setY(A,M[S*c+1]),c>=3&&m.setZ(A,M[S*c+2]),c>=4&&m.setW(A,M[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Wd[h.magFilter]||si,u.minFilter=Wd[h.minFilter]||Rs,u.wrapS=Xd[h.wrapS]||as,u.wrapT=Xd[h.wrapT]||as,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Jn&&u.minFilter!==si,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,p){let g=h;t.isImageBitmapLoader===!0&&(g=function(y){const m=new mn(y);m.needsUpdate=!0,h(m)}),t.load(va.resolveURL(f,r.path),g,void 0,p)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),As(f,o),f.userData.mimeType=o.mimeType||tb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Nt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Op,Li.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Yc,Li.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Pn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Nt.KHR_MATERIALS_UNLIT]){const f=i[Nt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new ct(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Qn),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,vn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gi);const u=r.alphaMode||eu.OPAQUE;if(u===eu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===eu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==_n&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==_n&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==_n){const f=r.emissiveFactor;a.emissive=new ct().setRGB(f[0],f[1],f[2],Qn)}return r.emissiveTexture!==void 0&&o!==_n&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vn)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),As(f,r),t.associations.set(f,{materials:e}),r.extensions&&fr(i,f,r),f})}createUniqueName(e){const t=tn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return qd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=eb(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Nt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=qd(new Qt,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?ZM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let p=0,g=u.length;p<g;p++){const y=u[p],m=o[p];let d;const b=l[p];if(m.mode===Ai.TRIANGLES||m.mode===Ai.TRIANGLE_STRIP||m.mode===Ai.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Ca(y,b):new rt(y,b),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Ai.TRIANGLE_STRIP?d.geometry=Vd(d.geometry,Mp):m.mode===Ai.TRIANGLE_FAN&&(d.geometry=Vd(d.geometry,qu));else if(m.mode===Ai.LINES)d=new bf(y,b);else if(m.mode===Ai.LINE_STRIP)d=new Mf(y,b);else if(m.mode===Ai.LINE_LOOP)d=new bg(y,b);else if(m.mode===Ai.POINTS)d=new wf(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&QM(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),As(d,r),m.extensions&&fr(i,d,m),t.assignFinalMaterial(d),f.push(d)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&fr(i,f[0],r),f[0];const h=new Qe;r.extensions&&fr(i,h,r),t.associations.set(h,{meshes:e});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nn(Vn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Pf(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),As(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new ht;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new yf(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){const p=i.channels[f],g=i.samplers[p.sampler],y=p.target,m=y.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],p=f[1],g=f[2],y=f[3],m=f[4],d=[];for(let b=0,_=h.length;b<_;b++){const x=h[b],R=p[b],M=g[b],S=y[b],C=m[b];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const A=n._createAnimationTracks(x,R,M,S,C);if(A)for(let T=0;T<A.length;T++)d.push(A[T])}return new l1(r,void 0,d)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,nb)});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Fp:l.length>1?u=new Qe:l.length===1?u=l[0]:u=new nn,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),As(u,r),r.extensions&&fr(n,u,r),r.matrix!==void 0){const f=new ht;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Qe;n.name&&(r.name=i.createUniqueName(n.name)),As(r,n),n.extensions&&fr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,p]of i.associations)(h instanceof Li||h instanceof mn)&&f.set(h,p);return u.traverse(h=>{const p=i.associations.get(h);p!=null&&f.set(h,p)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Vs[r.path]===Vs.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Vs[r.path]){case Vs.weights:l=Mo;break;case Vs.rotation:l=bo;break;case Vs.position:case Vs.scale:l=wo;break;default:switch(n.itemSize){case 1:l=Mo;break;case 2:case 3:default:l=wo;break}break}const u=i.interpolation!==void 0?$M[i.interpolation]:ba,f=this._getArrayFromAccessor(n);for(let h=0,p=c.length;h<p;h++){const g=new l(c[h]+"."+Vs[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=sf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof bo?KM:s0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function sb(s,e,t){const n=e.attributes,i=new Sn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){const u=sf(fo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new z,c=new z;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){const y=sf(fo[h.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Yi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function qd(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=nf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Xt.workingColorSpace!==Qn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xt.workingColorSpace}" not supported.`),As(s,e),sb(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?JM(s,e.targets,t):s})}const Vi=Math.PI*2,xn=(s,e,t)=>Math.min(t,Math.max(e,s)),ta=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),ft=(s,e)=>s+Math.random()*(e-s);function na(s,e,t){let n=(e-s+Math.PI)%Vi;return n<0&&(n+=Vi),n-=Math.PI,s+n*t}function Yd(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function ia(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Gs=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],jd=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],rb=()=>{let s=Math.random();for(const e of jd)if(s-=e.weight,s<=0)return e;return jd[0]},nu="untitled-farm-save-v1",sa=[1,2,4,8],ob=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(v,L)=>{const Y=document.createElement(v);return Y.className=L,n.appendChild(Y),Y};let f=540,h=!1;const p=u("div","farm-wallet"),g=document.createElement("div");g.className="farm-coin",g.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,p.appendChild(g);const y=g.querySelector(".v"),m=document.createElement("div");m.className="farm-chip farm-lvl",m.textContent="🛖 Choza · nivel 1",p.appendChild(m);const d=u("div","farm-status"),b=document.createElement("div");b.className="farm-chip farm-clock";const _=h?"🌧️":"☀️";b.innerHTML=`<span class="clock-v">${_} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,d.appendChild(b);const x=b.querySelector(".clock-v"),R=document.createElement("div");R.className="farm-chip farm-pantry",d.appendChild(R);const M=document.createElement("div");M.className="farm-tools",d.appendChild(M);const S=(v,L,Y)=>{const j=document.createElement("button");return j.type="button",j.className="farm-tool",j.textContent=v,j.title=L,j.addEventListener("pointerdown",te=>te.preventDefault()),j.addEventListener("click",()=>{Lr(),Y()}),M.appendChild(j),j},C=S("⏸️","Pausar (P)",()=>ih(!xs)),A=S("⏩ 1x","Velocidad del tiempo (T)",()=>sh()),T=S("🎵","Sonido ambiente (M)",()=>rh());S("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){Zf=!0;try{localStorage.removeItem(nu)}catch{}location.reload()}});const U=u("div","farm-chip farm-goal"),I=u("div","farm-toast"),N=u("div","farm-paused");N.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const k=u("div","farm-intro");k.innerHTML=`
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
    </div>`;const W=k.querySelector("#farm-intro-btn"),G=u("div","farm-seeds"),Z=u("div","farm-hint");Z.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const K=u("div","farm-prompt"),ie=[];Gs.forEach((v,L)=>{const Y=document.createElement("button");Y.type="button",Y.className="farm-seed",Y.innerHTML=`<span class="key">${L+1}</span><span class="ico">${v.icon}</span><span class="nm">${v.name}</span><span class="pr"><b>${v.cost} ${l}</b> → +${v.sell-v.cost}</span>`,Y.addEventListener("pointerdown",j=>j.preventDefault()),Y.addEventListener("click",()=>{gs=L,Xa(),Lr()}),G.appendChild(Y),ie.push(Y)});const fe=v=>{const L=document.createElement("div");return L.className="farm-bubble",L.textContent=v,n.appendChild(L),L},me=fe("⬆️"),Re=(v,L,Y,j=1,te=1)=>{const ae=document.createElement("canvas");ae.width=v,ae.height=L,Y(ae.getContext("2d"));const xe=new $u(ae);return xe.colorSpace=vn,xe.wrapS=xe.wrapT=as,xe.repeat.set(j,te),xe.anisotropy=4,xe},ke=Re(256,256,v=>{v.fillStyle="#8ccf5c",v.fillRect(0,0,256,256);for(let j=0;j<8;j+=2)v.fillStyle="rgba(255,255,255,0.055)",v.fillRect(0,j*32,256,32);for(let j=1;j<8;j+=2)v.fillStyle="rgba(20,80,20,0.05)",v.fillRect(0,j*32,256,32);const L=ia(7),Y=["#7fc252","#97d769","#84c857","#a2dd75","#74b74c","#8fd260"];for(let j=0;j<1100;j++)v.fillStyle=Y[Math.floor(L()*Y.length)],v.globalAlpha=.35+L()*.4,v.fillRect(L()*256,L()*256,1.5+L()*2.5,2+L()*4);v.globalAlpha=1},15,12),se=Re(128,128,v=>{v.fillStyle="#7c4e2d",v.fillRect(0,0,128,128);const L=ia(21);for(let Y=0;Y<4;Y++){const j=Y*32;v.fillStyle="#61391f",v.fillRect(0,j+20,128,7),v.fillStyle="rgba(255,220,170,0.16)",v.fillRect(0,j+4,128,5)}for(let Y=0;Y<260;Y++)v.fillStyle=L()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",v.fillRect(L()*128,L()*128,2,2)}),ge=(v,L,Y,j,te)=>Re(128,128,ae=>{ae.fillStyle=v,ae.fillRect(0,0,128,128);for(let xe=0;xe<4;xe++){const Te=xe*32;ae.fillStyle=Y,ae.fillRect(0,Te+1,128,4),ae.fillStyle=L,ae.fillRect(0,Te+27,128,5);for(let Ne=-1;Ne<5;Ne++){const je=Ne*32+(xe%2?16:0);ae.fillStyle=L,ae.fillRect(je,Te,3,32),ae.fillStyle="rgba(0,0,0,0.10)",ae.fillRect(je+3,Te+1,5,30)}}},j,te),ee=(()=>{const v=document.createElement("canvas");v.width=256,v.height=96;const L=v.getContext("2d");L.fillStyle="#f9e9c4",L.fillRect(0,0,256,96),L.strokeStyle="#9a6634",L.lineWidth=10,L.strokeRect(5,5,246,86),L.fillStyle="#6b3f1c",L.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText("Mi Granja",128,52);const Y=new $u(v);return Y.colorSpace=vn,Y})(),w={box:new Is(1,1,1),sph:new Ao(1,16,12),puff:new Af(1,1),cone:new jc(1,1,12),cyl:new Ii(1,1,1,14),plane:new Ls(1,1),quad:new Ls(1,1).rotateX(-Math.PI/2),ring:new Ia(.46,.6,28)},_e=new Map,F=(v,L={})=>{const Y=`${v}|${L.rough??.85}|${L.metal??0}|${L.emissive??""}|${L.ei??1}|${L.flat?1:0}|${L.map?.uuid??""}|${L.opacity??1}`;let j=_e.get(Y);return j||(j=new Pn({color:v,roughness:L.rough??.85,metalness:L.metal??0,flatShading:!!L.flat,map:L.map??null}),L.emissive!==void 0&&(j.emissive=new ct(L.emissive),j.emissiveIntensity=L.ei??1),L.opacity!==void 0&&(j.transparent=!0,j.opacity=L.opacity),_e.set(Y,j)),j},Fe=new Map,He=(v,L=1)=>{const Y=v+"|"+L;let j=Fe.get(Y);return j||(j=new _n({color:v,transparent:L<1,opacity:L}),Fe.set(Y,j)),j},E=(v,L,Y,j,te,ae,xe=1,Te=1,Ne=1,je={})=>{const $e=new rt(L,Y);return $e.position.set(j,te,ae),$e.scale.set(xe,Te,Ne),je.r&&$e.rotation.set(je.r[0],je.r[1],je.r[2]),$e.castShadow=je.s!==!1,$e.receiveShadow=!!je.rec,v.add($e),$e},we=Re(1,256,v=>{const L=v.createLinearGradient(0,0,0,256);L.addColorStop(0,"#7ec8f2"),L.addColorStop(.45,"#bfe8ff"),L.addColorStop(.78,"#eaf8ff"),L.addColorStop(1,"#f8fff0"),v.fillStyle=L,v.fillRect(0,0,1,256)});s.background=we,s.fog=new Qs(14676991,28,78);const B=new Aa(15924223,8038490,1.25);s.add(B);const ce=new wr(16773320,2.45);ce.position.set(-16,26,12),ce.target.position.set(1,0,-.5),ce.castShadow=!0,ce.shadow.mapSize.set(2048,2048),ce.shadow.camera.left=-22,ce.shadow.camera.right=22,ce.shadow.camera.top=20,ce.shadow.camera.bottom=-20,ce.shadow.camera.near=6,ce.shadow.camera.far=68,ce.shadow.bias=-6e-4,ce.shadow.normalBias=.03,s.add(ce,ce.target);const de=new wr(13625599,.45);de.position.set(18,14,-10),s.add(de),E(s,w.plane,F(16777215,{map:ke,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Ie=[F(9161067,{flat:!0,rough:1}),F(8241248,{flat:!0,rough:1}),F(9752692,{flat:!0,rough:1})];E(s,w.sph,Ie[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),E(s,w.sph,Ie[1],-8,-1,-17.5,11,4.6,6,{s:!1}),E(s,w.sph,Ie[2],20,-.8,-17,9,3.6,5,{s:!1}),E(s,w.sph,Ie[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),E(s,w.sph,Ie[2],-1,-.7,-20,14,3.6,6,{s:!1});const ye=F(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),Ye=[],ne=(v,L,Y,j,te)=>{const ae=new Qe;ae.position.set(v,L,Y),s.add(ae),E(ae,w.sph,ye,0,0,0,1.8*j,.7*j,1.1*j,{s:!1}),E(ae,w.sph,ye,-1.2*j,-.05*j,.2*j,1.2*j,.55*j,.9*j,{s:!1}),E(ae,w.sph,ye,1.25*j,-.05*j,-.1*j,1.3*j,.58*j,.95*j,{s:!1}),E(ae,w.sph,ye,.3*j,.22*j,-.1*j,1*j,.5*j,.8*j,{s:!1}),Ye.push({g:ae,baseX:v,sp:te,phase:Math.random()*Math.PI*2})};ne(-18,14,-28,1.2,.08),ne(-2,15.5,-34,1.6,.05),ne(16,13.5,-30,1.1,.07),ne(28,16,-36,1.8,.04),ne(-32,15,-35,1.4,.045);const D=F(14204810,{rough:1,flat:!0}),P=F(13610616,{rough:1,flat:!0});E(s,w.box,D,-3.8,.015,-.2,2.2,.03,4.2,{s:!1,rec:!0,r:[0,.08,0]}),E(s,w.box,P,-1.4,.015,2.2,2.6,.03,1.6,{s:!1,rec:!0,r:[0,-.12,0]}),E(s,w.box,D,-6.2,.015,-1.2,1.8,.03,3.8,{s:!1,rec:!0}),E(s,w.box,P,4.6,.015,3.2,3.2,.03,1.5,{s:!1,rec:!0,r:[0,.18,0]}),E(s,w.box,D,-9.2,.015,4.8,1.4,.03,2.6,{s:!1,rec:!0,r:[0,-.35,0]});const J=F(14275270,{rough:1,flat:!0});for(let v=0;v<5;v++)E(s,w.cyl,J,-4.6-v*.55,.03,1.1+v*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,v*.5,0]});const ue=[],Ee=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],Me=.3;let ze=!1;const Be={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},ve=(v,L)=>{if(ze){const Y=v-60,j=L-60;return!!(Y<-2.75||Y>2.75||j<-2.2||j>2.35||Be.bed&&Y>-2.8&&Y<-1&&j>-2.5&&j<-.2||Be.table&&Math.hypot(Y-.2,j-.1)<.85||Be.kitchen&&Y>-3&&Y<-1.4&&j>.9&&j<1.8||Y>1.45&&Y<2.8&&j>-2.3&&j<-1.2)}if(v<-11.4||v>14.6||L<-9.2||L>8)return!0;for(const Y of Ee)if(v>Y.x1-Me&&v<Y.x2+Me&&L>Y.z1-Me&&L<Y.z2+Me)return!0;for(const Y of ue){const j=v-Y.x,te=L-Y.z,ae=Y.r+Me;if(j*j+te*te<ae*ae)return!0}if(v>6.1&&v<12.9&&L>-3.6&&L<4.3){const Y=v>6.78&&v<12.22&&L>-2.98&&L<3.62,j=v>8.86&&v<10.34&&L>3.3;if(!Y&&!j)return!0}return!1},Ve=F(9067062),$=[F(5810251,{flat:!0,rough:1}),F(7060824,{flat:!0,rough:1}),F(4888132,{flat:!0,rough:1})],he=(v,L,Y,j)=>{const te=new Qe;te.position.set(v,0,L),s.add(te),E(te,w.cyl,Ve,0,.8*Y,0,.17*Y,1.6*Y,.17*Y);const ae=$[j%3],xe=$[(j+1)%3];E(te,w.puff,ae,0,2.3*Y,0,1.15*Y,.95*Y,1.15*Y),E(te,w.puff,xe,.7*Y,1.9*Y,.25*Y,.75*Y,.65*Y,.75*Y,{s:!1}),E(te,w.puff,ae,-.65*Y,2*Y,-.2*Y,.72*Y,.62*Y,.72*Y,{s:!1}),E(te,w.puff,xe,.1*Y,3*Y,-.15*Y,.68*Y,.58*Y,.68*Y,{s:!1})};he(-15,-12,1.6,0),he(-9.5,-13.5,1.45,1),he(-3.8,-14.2,1.7,2),he(2.6,-14.6,1.5,0),he(8.5,-13.2,1.6,1),he(14.5,-12.6,1.8,2),he(19.5,-13.4,1.5,0),he(-11.2,-6.6,1.05,1),he(-2.2,-9.4,1.1,2),he(4.3,-9,1,0),he(13.7,-8.2,1.15,1),he(15.3,-3.4,.95,2),he(-13.4,.4,1.1,0),he(16.4,4.6,.95,1),ue.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const V=ia(31),Q=[F(14272674,{rough:1}),F(13482131,{rough:1}),F(14865328,{rough:1})],re=(v,L)=>E(s,w.cyl,Q[Math.floor(V()*3)],v+(V()-.5)*.14,.045,L+(V()-.5)*.1,.42+V()*.1,.09,.38+V()*.08,{r:[0,V()*3,0],s:!1,rec:!0});for(let v=-2.95;v<5.25;v+=.74)re(-6.2,v);for(let v=-5.45;v<12.3;v+=.74)re(v,5.6);re(9.6,4.95),re(9.6,4.35);const Ce=new Qe;Ce.position.set(-10.3,0,6.3),s.add(Ce);const Ue=new rt(new Tf(1,30),F(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Ue.rotation.x=-Math.PI/2,Ue.position.y=.03,Ue.scale.set(1.85,1.25,1),Ue.receiveShadow=!0,Ce.add(Ue);const qe=F(12105130,{flat:!0,rough:1});for(let v=0;v<7;v++){const L=v/7*Vi+.3;E(Ce,w.puff,v%2?qe:F(13026232,{flat:!0,rough:1}),Math.cos(L)*1.9,.1,Math.sin(L)*1.3,.27,.18,.22,{s:!1})}for(let v=0;v<3;v++){const L=v*2.1+.5;E(Ce,w.cyl,F(5221964),Math.cos(L)*.9,.055,Math.sin(L)*.6,.26-v*.04,.02,.24,{s:!1})}E(Ce,w.sph,F(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),ue.push({x:-10.3,z:6.3,r:1.8});const X=new Qe;X.visible=!1,s.add(X),E(X,w.sph,F(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),E(X,w.sph,F(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),E(X,w.cyl,F(7029800),0,.15,0,.018,.14,.018,{s:!1});const Pe=new rt(w.ring,new _n({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));Pe.rotation.x=-Math.PI/2,Pe.position.set(-9.6,.045,5.9),Pe.visible=!1,s.add(Pe);const pe=F(5217863,{flat:!0,rough:1}),Ae=F(6533974,{flat:!0,rough:1}),Ge=(v,L,Y)=>{E(s,w.puff,pe,v,.3*Y,L,.5*Y,.42*Y,.48*Y),E(s,w.puff,Ae,v+.35*Y,.26*Y,L+.1*Y,.36*Y,.32*Y,.36*Y,{s:!1}),E(s,w.puff,pe,v-.32*Y,.24*Y,L-.05*Y,.34*Y,.3*Y,.34*Y,{s:!1})};Ge(-8.5,-3.05,.85),Ge(-7.55,-3.2,.62),Ge(-10,-2.9,.95),Ge(13.4,5,.9),Ge(5.2,-3.5,.8),Ge(-.9,-3.6,.85),Ge(-5.4,7.4,.9),E(s,w.puff,qe,-1.2,.16,7.5,.4,.26,.34,{s:!1}),ue.push({x:-1.2,z:7.5,r:.3});const We=ia(1337),ot=[16775408,16767050,16224179,16747100,12164336],bt=ot.map(v=>F(v,{rough:.7,emissive:v,ei:.08})),Ht=F(5217855),Tt=(v,L)=>!(v<-11.2||v>14.4||L<-9||L>7.9||v>-9.9&&v<-2.6&&L>-9&&L<-2.3||v>-3.6&&v<4.7&&L>-2.1&&L<4.4||v>5.9&&v<13.1&&L>-3.9&&L<4.7||Math.abs(v+6.2)<.75&&L>-3.4&&L<6||Math.abs(L-5.6)<.75&&v>-6.9&&v<13||Math.hypot(v+10.3,L-6.3)<2.3||Math.abs(v-9.6)<.6&&L>3.8&&L<6.1);for(let v=0,L=0;v<46&&L<600;L++){const Y=-11+We()*25.2,j=-8.8+We()*16.6;if(!Tt(Y,j))continue;v++;const te=.16+We()*.14;E(s,w.cyl,Ht,Y,te/2,j,.018,te,.018,{s:!1}),E(s,w.sph,bt[Math.floor(We()*ot.length)],Y,te+.04,j,.075,.06,.075,{s:!1})}const mt=new Qe;mt.position.set(-3.9,0,4.68),s.add(mt);for(const v of[-.55,.55])E(mt,w.box,F(9067060),v,.62,0,.1,1.24,.1);E(mt,w.box,F(10512954),0,1.18,0,1.6,.66,.1);const It=new rt(w.plane,F(16777215,{map:ee,rough:.9}));It.position.set(0,1.18,.056),It.scale.set(1.5,.58,1),mt.add(It),ue.push({x:-3.9,z:4.68,r:.3});const Kt=new Qe;Kt.position.set(-6.2,0,-6),s.add(Kt);const vi=F(16642521),jt=F(8145962),Ni=F(12235430),On=F(12086071),_i=F(16767095,{emissive:16758346,ei:.7}),bn=F(16777215,{map:ge("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),fn=F(16777215,{map:ge("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),kn=F(16777215,{map:ge("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),gn=(v,L,Y,j,te,ae,xe,Te)=>{const Ne=new Qe;v.add(Ne);const je=Y/2,$e=Math.hypot(je,te),Mt=Math.atan2(te,je),gt=E(Ne,w.box,xe,0,j+te/2,ae+je/2,L,.16,$e,{r:[Mt,0,0]}),lt=E(Ne,w.box,xe,0,j+te/2,ae-je/2,L,.16,$e,{r:[-Mt,0,0]}),Et=new $c;Et.moveTo(-je,0),Et.lineTo(je,0),Et.lineTo(0,te),Et.closePath();const Wt=new Pa(Et,{depth:L,bevelEnabled:!1});Wt.rotateY(Math.PI/2),Wt.translate(-L/2,0,0),E(Ne,Wt,vi,0,j,ae),E(Ne,w.box,F(Te),0,j+te+.05,ae,L+.14,.16,.3);for(const wt of[-1,1])E(Ne,w.cyl,_i,wt*(L/2+.012),j+te*.4,ae,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:Ne,front:gt,back:lt}},ei=(v,L,Y,j,te)=>{const ae=new Qe;ae.position.set(L,Y,j),ae.scale.setScalar(te),v.add(ae),E(ae,w.box,F(16775920),0,0,0,1.16,1.12,.12),E(ae,w.box,_i,0,0,.05,.92,.88,.08,{s:!1}),E(ae,w.box,jt,0,0,.1,.08,.9,.04,{s:!1}),E(ae,w.box,jt,0,0,.1,.94,.08,.04,{s:!1}),E(ae,w.box,F(11105343),0,-.66,.16,1.22,.2,.28);for(let xe=0;xe<4;xe++){const Te=-.42+xe*.28;E(ae,w.sph,F([16739179,16767050,16224179,16777215][xe]),Te,-.5,.22,.075,.075,.075,{s:!1}),E(ae,w.sph,F(5217855),Te+.07,-.56,.2,.06,.05,.06,{s:!1})}};E(Kt,w.box,Ni,0,.2,0,5.8,.4,4.6,{rec:!0}),E(Kt,w.box,vi,0,1.65,0,5.4,2.5,4.2);for(const v of[-1,1])for(const L of[-1,1])E(Kt,w.box,jt,v*2.7,1.65,L*2.1,.18,2.5,.18);E(Kt,w.box,jt,0,2.86,2.12,5.5,.16,.1),E(Kt,w.box,jt,0,1.46,2.16,1.18,1.92,.16);const dn=new Qe;dn.position.set(-.44,.4,2.25),Kt.add(dn),E(dn,w.box,On,.44,.8,0,.88,1.6,.09),E(dn,w.cyl,On,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),E(dn,w.box,F(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),E(dn,w.box,F(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),E(dn,w.sph,F(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),E(Kt,w.box,F(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),E(Kt,w.box,F(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),ei(Kt,-1.65,1.95,2.15,1),ei(Kt,1.65,1.95,2.15,1),E(Kt,w.cyl,jt,.95,.95,2.72,.05,1.6,.05),E(Kt,w.box,jt,.82,1.72,2.72,.3,.06,.06,{s:!1}),E(Kt,w.sph,F(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const ji=gn(Kt,6,5,2.9,1.35,-.05,bn,9324080),Gn=new Qe;Kt.add(Gn),E(Gn,w.box,F(12015679),1.7,3.55,-.85,.55,1.6,.55),E(Gn,w.box,F(9388591),1.7,4.42,-.85,.7,.16,.7);const qt=new Qe;Kt.add(qt),E(qt,w.box,vi,0,3.65,-.05,4.6,1.5,3.5),E(qt,w.box,F(15260093),0,2.97,1.86,5,.16,.5);for(const v of[-1,1])E(qt,w.box,jt,v*2.3,3.65,1.7,.16,1.5,.16);for(const v of[-1,1])E(qt,w.box,jt,v*2.3,3.65,-1.8,.16,1.5,.16);E(qt,w.box,jt,0,4.38,1.73,4.7,.14,.1),ei(qt,-1.1,3.76,1.74,.84),ei(qt,1.1,3.76,1.74,.84);const Ui=gn(qt,5.6,4.6,4.48,1.5,-.15,fn,10240809);E(qt,w.box,F(12015679),1.45,5.12,-.85,.6,1.7,.6),E(qt,w.box,F(9388591),1.45,6.04,-.85,.76,.18,.76);const Un=new Qe;Kt.add(Un);const O=F(15974734,{rough:.35,metal:.6});E(Un,w.box,O,0,6.06,-.15,5.2,.1,.14,{s:!1}),E(Un,w.cyl,F(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),E(Un,w.cone,O,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),E(Un,w.sph,O,0,7.04,-.15,.09,.09,.09,{s:!1});for(const v of[-.95,.95])E(Un,w.cyl,jt,v,1.15,2.72,.06,2.3,.06);for(let v=0;v<6;v++)E(Un,w.box,F(v%2?16774108:14833226),-.92+v*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let v=0;v<7;v++)E(Un,w.cone,F([16767050,14833226,6538685,16774108,16224179][v%5]),-1.02+v*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const q=new Qe;q.position.set(60,0,60),q.visible=!1,s.add(q);const be=Re(128,128,v=>{v.fillStyle="#d8b07a",v.fillRect(0,0,128,128);for(let L=0;L<8;L++)for(let Y=0;Y<2;Y++)v.fillStyle=L%2===0?"#deb782":"#cfa46c",v.fillRect(Y*64+(L%2?16:0),L*16,62,14),v.strokeStyle="rgba(120,75,35,0.25)",v.strokeRect(Y*64+(L%2?16:0),L*16,62,14)},2,2),Se=Re(128,128,v=>{v.fillStyle="#f6e7c8",v.fillRect(0,0,128,128);for(let L=0;L<220;L++)v.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",v.fillRect(Math.random()*128,Math.random()*128,2,2);v.fillStyle="#e8d3aa",v.fillRect(0,96,128,32),v.fillStyle="#c79a63",v.fillRect(0,94,128,4)},2,1),oe=F(16777215,{map:be,rough:1}),Xe=F(16777215,{map:Se,rough:1}),Je=F(15983298,{rough:1}),st=F(12155466,{rough:1}),tt=F(9067062,{rough:1});E(q,w.box,oe,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),E(q,w.box,Xe,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),E(q,w.box,Xe,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),E(q,w.box,Xe,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),E(q,w.box,Je,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),E(q,w.box,Je,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),E(q,w.box,Je,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0});const dt=F(10119746,{rough:1});E(q,w.box,dt,0,.18,-2.53,6.1,.18,.06,{s:!1}),E(q,w.box,dt,-3.03,.18,0,.06,.18,5,{s:!1}),E(q,w.box,dt,3.03,.18,0,.06,.18,5,{s:!1}),E(q,w.box,dt,-1.9,.18,2.53,2.4,.18,.06,{s:!1}),E(q,w.box,dt,1.9,.18,2.53,2.4,.18,.06,{s:!1}),E(q,w.box,F(14266490,{rough:1}),0,1.02,-2.54,6,.06,.04,{s:!1}),E(q,w.box,F(14266490,{rough:1}),-3.04,1.02,0,.04,.06,5,{s:!1}),E(q,w.box,F(14266490,{rough:1}),3.04,1.02,0,.04,.06,5,{s:!1}),E(q,w.box,F(13208162),1.5,1.55,-2.53,.6,.9,.04,{s:!1}),E(q,w.box,F(15918799),1.5,1.55,-2.5,.48,.74,.03,{s:!1}),E(q,w.sph,F(15231610),1.5,1.45,-2.47,.1,.1,.03,{s:!1}),E(q,w.sph,F(15900853),1.62,1.55,-2.47,.07,.07,.03,{s:!1}),E(q,w.box,F(7250506),1.5,1.28,-2.47,.26,.16,.03,{s:!1}),E(q,w.box,tt,0,2.95,0,6.6,.18,.22,{s:!1}),E(q,w.box,tt,0,2.95,-1.2,6.6,.14,.16,{s:!1}),E(q,w.box,tt,0,2.95,1.2,6.6,.14,.16,{s:!1}),E(q,w.box,st,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),E(q,w.box,st,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),E(q,w.box,F(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),E(q,w.box,F(11065584,{emissive:13233407,ei:.7,rough:.2,metal:.05}),-3.04,1.7,-.8,.05,.95,.95,{s:!1}),E(q,w.box,F(16774863,{emissive:16771240,ei:.25,rough:.4}),-3.01,1.7,-.8,.04,.82,.82,{s:!1}),E(q,w.box,tt,-3.02,1.7,-.8,.1,1.08,.1,{s:!1}),E(q,w.box,tt,-3.02,1.7,-.8,.1,.1,1.08,{s:!1}),E(q,w.box,tt,-3.02,1.7,-1.28,.12,1.08,.1,{s:!1}),E(q,w.box,tt,-3.02,1.7,-.32,.12,1.08,.1,{s:!1}),E(q,w.box,tt,-3.02,2.2,-.8,.12,.1,1.08,{s:!1}),E(q,w.box,tt,-3.02,1.2,-.8,.12,.1,1.08,{s:!1}),E(q,w.box,F(11565642,{rough:1}),-2.92,1.14,-.8,.34,.08,1.2,{s:!1,rec:!0});for(const v of[-1,1]){const L=-.8+v*.24;E(q,w.box,F(11035962,{rough:.95}),-2.97,1.7,L,.07,.9,.42,{s:!1}),E(q,w.box,F(9392685,{rough:1}),-2.93,1.7,L,.02,.78,.06,{s:!1}),E(q,w.box,F(9392685,{rough:1}),-2.93,1.95,L,.02,.06,.3,{s:!1}),E(q,w.box,F(9392685,{rough:1}),-2.93,1.45,L,.02,.06,.3,{s:!1})}E(q,w.box,F(15902648,{rough:1}),-2.9,1.72,-1.23,.06,1,.22,{s:!1}),E(q,w.box,F(15902648,{rough:1}),-2.9,1.72,-.37,.06,1,.22,{s:!1}),E(q,w.box,F(15239584,{rough:1}),-2.88,2.18,-.8,.08,.12,1.02,{s:!1}),E(q,w.box,F(9067062),-.8,1.85,-2.53,1.1,.8,.06,{s:!1}),E(q,w.box,F(12575656),-.8,1.85,-2.5,.92,.62,.04,{s:!1}),E(q,w.sph,F(16043866),-.95,1.97,-2.47,.12,.12,.03,{s:!1}),E(q,w.box,F(7250506),-.65,1.73,-2.47,.35,.22,.03,{s:!1}),E(q,w.box,F(8308978),-.8,1.85,-2.48,.86,.28,.02,{s:!1}),E(q,w.box,F(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),E(q,w.cyl,F(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),E(q,w.sph,F(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),E(q,w.sph,F(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const vt=new rt(w.box,F(13204050,{rough:1}));vt.position.set(0,.06,2.2),vt.scale.set(1.2,.04,.7),vt.receiveShadow=!0,q.add(vt);const at=new Qe;at.position.set(0,0,2.56),q.add(at),E(at,w.box,F(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),E(at,w.box,F(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),E(at,w.box,F(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),E(at,w.box,F(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),E(at,w.box,F(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),E(at,w.box,F(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),E(at,w.box,F(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),E(at,w.sph,F(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const At=new Kp(16769704,0,12);At.position.set(0,2.6,0),q.add(At),E(q,w.sph,F(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const Rt=new Qe;Rt.position.set(2.1,0,-1.8),q.add(Rt),E(Rt,w.box,F(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const v of[-1,1])for(const L of[-1,1])E(Rt,w.box,F(8015406,{rough:1}),v*.45,.22,L*.28,.1,.44,.1,{s:!1});E(Rt,w.box,F(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),E(Rt,w.cyl,F(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const an={},Wn={bed:()=>{const v=new Qe;return v.position.set(-1.9,0,-1.4),q.add(v),E(v,w.box,F(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),E(v,w.box,F(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),E(v,w.box,F(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),E(v,w.box,F(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),E(v,w.box,F(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),v},table:()=>{const v=new Qe;return v.position.set(.2,0,.1),q.add(v),E(v,w.cyl,F(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),E(v,w.cyl,F(10119743),0,.28,0,.1,.56,.1,{s:!1}),E(v,w.sph,F(16773580),0,.68,0,.18,.12,.18,{s:!1}),E(v,w.sph,F(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),E(v,w.sph,F(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),v},lamp:()=>{const v=new Qe;return v.position.set(2.5,0,.9),q.add(v),E(v,w.cyl,F(10119743),0,.55,0,.08,1.1,.08,{s:!1}),E(v,w.cyl,F(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),E(v,w.sph,F(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),v},rug:()=>{const v=new Qe;return v.position.set(-.2,0,.2),q.add(v),E(v,w.cyl,F(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),E(v,w.cyl,F(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),v},kitchen:()=>{const v=new Qe;return v.position.set(-2.2,0,1.3),q.add(v),E(v,w.box,F(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),E(v,w.box,F(14140068),0,.92,0,1.45,.08,.75,{s:!1}),E(v,w.box,F(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),E(v,w.cyl,F(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),E(v,w.box,F(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),v}},yi=()=>{for(const v of Object.keys(Be)){const L=Be[v],Y=!!an[v];L&&!Y&&(an[v]=Wn[v]()),!L&&Y&&(an[v].removeFromParent(),delete an[v])}};yi();const le=[],De=F(6963750,{rough:1}),Ze=F(16777215,{map:se,rough:1}),et=[De,De,Ze,De,De,De],it=F(16773258,{emissive:16767050,ei:.9,rough:.6});for(let v=0;v<3;v++)for(let L=0;L<4;L++){const Y=.6+(L-1.5)*1.85,j=1.15+(v-1)*1.85,te=new Qe;te.position.set(Y,0,j),s.add(te);const ae=new rt(w.box,et);ae.position.set(0,.08,0),ae.scale.set(1.35,.16,1.35),ae.receiveShadow=!0,te.add(ae);const xe=F(11039812);E(te,w.box,xe,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),E(te,w.box,xe,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),E(te,w.box,xe,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),E(te,w.box,xe,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Te=new _n({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),Ne=new rt(w.ring,Te);Ne.rotation.x=-Math.PI/2,Ne.position.y=.19,Ne.visible=!1,te.add(Ne);const je=new _n({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),$e=new rt(w.sph,je);$e.scale.set(.1,.15,.1),$e.position.set(0,.25,0),$e&&($e.visible=!1),te.add($e);const Mt=new Qe;Mt.visible=!1,te.add(Mt),E(Mt,w.box,it,0,.2,.75,1.6,.05,.06,{s:!1}),E(Mt,w.box,it,0,.2,-.75,1.6,.05,.06,{s:!1}),E(Mt,w.box,it,.75,.2,0,.06,.05,1.44,{s:!1}),E(Mt,w.box,it,-.75,.2,0,.06,.05,1.44,{s:!1}),le.push({x:Y,z:j,col:L,row:v,group:te,state:"empty",watered:!1,crop:Gs[0],stage:0,t:0,pop:1,cropGroup:null,glow:Ne,glowMat:Te,waterDrop:$e,sparkleT:ft(.4,1.4),frame:Mt})}const ut=new Map,xt=(v,L)=>{const Y=v+L,j=ut.get(Y);if(j)return j.clone();const te=new Qe;if(v==="wheat")for(let ae=0;ae<8;ae++){const xe=ae/8*Vi+ae%2*.3,Te=ae===0?0:.34+ae%3*.07,Ne=Math.cos(xe)*Te,je=Math.sin(xe)*Te,$e=L===0?.18:L===1?.42:.64;E(te,w.cyl,F(L===2?14659131:L===0?9425770:6271050),Ne,$e/2,je,.026,$e,.026,{s:!1}),L>=1&&E(te,w.cone,F(L===2?15581519:7322965),Ne+.07,$e*.55,je,.04,.2,.04,{s:!1,r:[0,0,-.7]}),L===2&&E(te,w.sph,F(15779407),Ne,$e+.05,je,.06,.13,.06,{s:!1})}else if(v==="carrot"){const ae=L===0?3:L===1?5:7,xe=L===0?.15:L===1?.3:.44;for(let Te=0;Te<ae;Te++){const Ne=Te/ae*Vi+.4,je=Te===0?0:.08;E(te,w.cone,F(L===2?4168252:L===1?6008906:9425770),Math.cos(Ne)*je,xe/2,Math.sin(Ne)*je,.055,xe,.055,{s:!1,r:[Math.sin(Ne)*.5,0,-Math.cos(Ne)*.5]})}L===2&&E(te,w.sph,F(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(v==="pumpkin")if(L===0)E(te,w.sph,F(7317578),0,.08,0,.2,.08,.2,{s:!1}),E(te,w.cone,F(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),E(te,w.cone,F(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(L===1){E(te,w.sph,F(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let ae=0;ae<5;ae++){const xe=ae/5*Math.PI*2;E(te,w.sph,F(15374895),Math.cos(xe)*.1,.28,Math.sin(xe)*.1,.16,.16,.16,{s:!1})}E(te,w.sph,F(15904069),0,.32,0,.16,.14,.16,{s:!1}),E(te,w.cyl,F(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let ae=0;ae<8;ae++){const xe=ae/8*Math.PI*2,Te=ae%2===0?15763997:15105302;E(te,w.sph,F(Te),Math.cos(xe)*.16,.33,Math.sin(xe)*.16,.2,.28,.2,{s:!1})}E(te,w.sph,F(16095786),0,.36,0,.2,.24,.2,{s:!1}),E(te,w.sph,F(14249746),0,.18,0,.28,.1,.28,{s:!1}),E(te,w.cyl,F(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),E(te,w.cyl,F(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),E(te,w.sph,F(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),E(te,w.sph,F(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),E(te,w.cyl,F(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(v==="melon")if(L===0)E(te,w.sph,F(7317578),0,.08,0,.2,.08,.2,{s:!1}),E(te,w.cone,F(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),E(te,w.cone,F(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(L===1){E(te,w.sph,F(7250506),0,.14,0,.38,.16,.38,{s:!1}),E(te,w.sph,F(8832095),0,.3,0,.24,.2,.3,{s:!1}),E(te,w.sph,F(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let ae=0;ae<3;ae++){const xe=ae/3*Math.PI*2;E(te,w.box,F(5214008),Math.cos(xe)*.1,.31,Math.sin(xe)*.12,.03,.28,.18,{s:!1,r:[0,-xe,0]})}}else{E(te,w.sph,F(6267462),0,.3,0,.46,.3,.56,{s:!1}),E(te,w.sph,F(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),E(te,w.sph,F(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let ae=0;ae<6;ae++){const xe=ae/6*Math.PI*2;E(te,w.box,F(3108650),Math.cos(xe)*.2,.3,Math.sin(xe)*.26,.05,.46,.36,{s:!1,r:[0,-xe,0]})}E(te,w.sph,F(14543016),0,.12,.34,.16,.08,.12,{s:!1}),E(te,w.cyl,F(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),E(te,w.sph,F(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),E(te,w.sph,F(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const ae=L===1?.19:.24;if(L===0)for(let xe=0;xe<3;xe++){const Te=xe*2.1;E(te,w.sph,F(9425770),Math.cos(Te)*.09,.07,Math.sin(Te)*.09,.07,.06,.07,{s:!1})}else{for(let xe=0;xe<4;xe++){const Te=xe*1.57+.5;E(te,w.puff,F(4165436),Math.cos(Te)*.2,.13,Math.sin(Te)*.2,ae,ae*.72,ae,{s:!1})}E(te,w.puff,F(5087302),0,.17,0,ae,ae*.7,ae,{s:!1});for(let xe=0;xe<3;xe++){const Te=xe*2.1+1;E(te,w.sph,F(16777215),Math.cos(Te)*.3,.3,Math.sin(Te)*.3,.045,.04,.045,{s:!1})}if(L===2)for(let xe=0;xe<6;xe++){const Te=xe*1.05;E(te,w.sph,F(14826299),Math.cos(Te)*.27,.17,Math.sin(Te)*.27,.08,.085,.08,{s:!1})}}}return ut.set(Y,te),te.clone()},Dt=(v,L)=>{v.cropGroup&&v.cropGroup.removeFromParent();const Y=xt(v.crop.id,L);Y.position.set(0,.16,0),Y.scale.setScalar(.01),v.group.add(Y),v.cropGroup=Y,v.pop=0},Gt=new Qe;Gt.position.set(4.85,0,-1.35),s.add(Gt),E(Gt,w.cyl,F(10119743),0,.95,0,.07,1.9,.07),E(Gt,w.box,F(10119743),0,1.35,0,1.25,.08,.08),E(Gt,w.box,F(14046783),0,1.18,.02,.62,.5,.26),E(Gt,w.box,F(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),E(Gt,w.sph,F(14858359),0,1.64,0,.22,.23,.22),E(Gt,w.cyl,F(15780186),0,1.84,0,.38,.04,.38),E(Gt,w.cone,F(15780186),0,1.98,0,.22,.28,.22);for(const v of[-1,1])E(Gt,w.cone,F(15780186),v*.66,1.3,0,.08,.24,.08,{r:[0,0,v*Math.PI/2],s:!1}),E(Gt,w.sph,F(2761504),v*.07,1.67,.2,.026,.03,.02,{s:!1});ue.push({x:4.85,z:-1.35,r:.3});const Fi=F(11565637),Io=F(13209430),ds=(v,L,Y,j)=>{const te=Math.hypot(Y-v,j-L),ae=Math.max(1,Math.round(te/1.15));for(let je=0;je<=ae;je++){const $e=je/ae;E(s,w.box,Fi,v+(Y-v)*$e,.5,L+(j-L)*$e,.17,1,.17)}const xe=(v+Y)/2,Te=(L+j)/2,Ne=Math.atan2(Y-v,j-L);for(const je of[.38,.74])E(s,w.box,Io,xe,je,Te,.09,.12,te,{r:[0,Ne,0]})};ds(6.4,-3.3,12.6,-3.3),ds(12.6,-3.3,12.6,4),ds(6.4,-3.3,6.4,4),ds(6.4,4,8.6,4),ds(10.6,4,12.6,4);for(const v of[8.6,10.6])E(s,w.box,F(10119224),v,.72,4,.24,1.44,.24),E(s,w.sph,Fi,v,1.52,4,.17,.13,.17,{s:!1});Ee.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const ri=new Qe;ri.position.set(7.7,0,-2.15),s.add(ri),E(ri,w.box,F(13587264),0,.62,0,1.9,1.24,1.55),E(ri,w.box,F(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),E(ri,w.box,F(7028516),0,.4,.79,.5,.62,.06,{s:!1}),E(ri,w.box,F(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),E(ri,w.box,F(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),E(ri,w.box,F(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const Ki=F(15253850,{rough:1});E(s,w.cyl,Ki,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),E(s,w.cyl,Ki,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const oi=new Qe;oi.position.set(7.75,0,2.65),s.add(oi);const tr=F(10119743);for(const v of[-.6,.6])E(oi,w.box,F(9067060),v,.18,0,.12,.36,.5);E(oi,w.box,tr,0,.36,0,1.55,.14,.62),E(oi,w.box,tr,0,.52,.28,1.55,.3,.07),E(oi,w.box,tr,0,.52,-.28,1.55,.3,.07),E(oi,w.box,tr,.76,.52,0,.07,.3,.56),E(oi,w.box,tr,-.76,.52,0,.07,.3,.56),E(oi,w.box,F(7030054),0,.43,0,1.42,.06,.5,{s:!1});const $i=new Qe;$i.position.set(0,.48,0),oi.add($i),E($i,w.sph,Ki,-.35,.04,0,.32,.18,.24,{s:!1}),E($i,w.sph,Ki,.12,.06,.04,.36,.2,.26,{s:!1}),E($i,w.sph,F(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const Ds="./art/",Do={farmer:Ds+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:Ds+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:Ds+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:Ds+"chicken/3d_1782483095223.glb",dog:Ds+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:Ds+"pig/3d_1781346002611.glb"},nr={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},Ft=new n0,ps=new Map,Zi=v=>{let L=ps.get(v);return L||(L=Ft.loadAsync(Do[v]).then(Y=>Y.scene).catch(Y=>(console.warn("[farm] no se pudo cargar",v,Y),null)),ps.set(v,L)),L},Sr=(v,L)=>{if(v.traverse(Te=>{Te.isMesh&&(Te.castShadow=!0,Te.receiveShadow=!0)}),L.trimY!==void 0){const Te=L.trimY;v.traverse(Ne=>{const je=Ne;if(!je.isMesh)return;const $e=je.geometry.getAttribute("position"),Mt=je.geometry.getIndex();if(!$e||!Mt)return;const gt=[];for(let lt=0;lt<Mt.count;lt+=3){const Et=Mt.getX(lt),Wt=Mt.getX(lt+1),wt=Mt.getX(lt+2);$e.getY(Et)<Te&&$e.getY(Wt)<Te&&$e.getY(wt)<Te||gt.push(Et,Wt,wt)}je.geometry.setIndex(gt),je.geometry.computeBoundingBox(),je.geometry.computeBoundingSphere()})}const Y=new Qe;Y.add(v),v.rotation.set(L.rotX??0,L.yaw??0,0),Y.updateMatrixWorld(!0);let j=new Sn().setFromObject(Y);const te=j.getSize(new z),ae=L.h?L.h/te.y:L.len?L.len/te.z:L.w?L.w/te.x:1;v.scale.setScalar(ae),Y.updateMatrixWorld(!0),j=new Sn().setFromObject(Y);const xe=j.getCenter(new z);return v.position.x-=xe.x,v.position.z-=xe.z,v.position.y-=j.min.y,Y},Qc=(v,L)=>Sr(v.clone(!0),L),zf=(v,L)=>{const Y=new Qt;for(const j of Object.keys(v.attributes))Y.setAttribute(j,v.getAttribute(j));return Y.setIndex(L),Y.computeBoundingBox(),Y.computeBoundingSphere(),Y},f0=v=>{const L=Zt=>{if(Zt.isMesh)return Zt;for(const qn of Zt.children){const rn=L(qn);if(rn)return rn}return null},Y=L(v);if(!Y)return null;const j=Y.geometry,te=j.getAttribute("position"),ae=j.getIndex();if(!te||!ae)return null;const xe=[[],[],[],[],[],[]];for(let Zt=0;Zt<ae.count;Zt+=3){const qn=ae.getX(Zt),rn=ae.getX(Zt+1),H=ae.getX(Zt+2),Oe=(te.getX(qn)+te.getX(rn)+te.getX(H))/3,_t=(te.getY(qn)+te.getY(rn)+te.getY(H))/3;let Yt=0;_t>.335?Yt=1:Math.abs(Oe)>.29&&_t>-.2&&_t<.35?Yt=Oe>0?2:3:_t<-.44&&(Yt=Oe>=0?4:5),xe[Yt].push(qn,rn,H)}const Te=Y.material,Ne=new Qe,je=new Qe;je.position.set(0,-.44,0),Ne.add(je);const $e=new rt(zf(j,xe[0]),Te);$e.position.set(0,.44,0),je.add($e);const Mt=(Zt,qn,rn,H)=>{const Oe=new Qe;Oe.position.set(qn,rn+.44,H);const _t=new rt(zf(j,Zt),Te);return _t.position.set(-qn,-(rn+.44),-H),Oe.add(_t),je.add(Oe),Oe},gt=Mt(xe[1],0,.335,0),lt=Mt(xe[2],.29,.115,0),Et=Mt(xe[3],-.29,.115,0),Wt=Mt(xe[4],.115,-.44,0),wt=Mt(xe[5],-.115,-.44,0);return lt.rotation.z=-1.2,Et.rotation.z=1.2,{root:Ne,rig:{hips:je,head:gt,armL:lt,armR:Et,legL:Wt,legR:wt}}},h0=v=>{const L=gt=>{if(gt.isMesh)return gt;for(const lt of gt.children){const Et=L(lt);if(Et)return Et}return null},Y=L(v);if(!Y)return null;const j=Y.geometry,te=j.getAttribute("position"),ae=j.getIndex();if(!te||!ae)return null;const xe=[[],[],[],[],[]];for(let gt=0;gt<ae.count;gt+=3){const lt=ae.getX(gt),Et=ae.getX(gt+1),Wt=ae.getX(gt+2),wt=te.getY(lt),Zt=te.getY(Et),qn=te.getY(Wt);if(wt<-.38&&Zt<-.38&&qn<-.38)continue;const rn=(te.getX(lt)+te.getX(Et)+te.getX(Wt))/3,H=(wt+Zt+qn)/3,Oe=(te.getZ(lt)+te.getZ(Et)+te.getZ(Wt))/3;let _t=0;H<-.17&&Oe>.055&&Oe<.34?_t=rn<0?1:2:H<-.2&&Oe<-.235&&Oe>-.46&&(_t=rn<0?3:4),xe[_t].push(lt,Et,Wt)}const Te=gt=>{const lt=new Qt;for(const Et of Object.keys(j.attributes))lt.setAttribute(Et,j.getAttribute(Et));return lt.setIndex(gt),lt.computeBoundingBox(),lt.computeBoundingSphere(),lt},Ne=Y.material,je=new Qe;je.add(new rt(Te(xe[0]),Ne));const $e=[],Mt=new z;for(let gt=1;gt<=4;gt++){const lt=new Sn;for(const Zt of xe[gt])lt.expandByPoint(Mt.fromBufferAttribute(te,Zt));const Et=lt.getCenter(new z),Wt=new Qe;Wt.position.set(Et.x,-.11,Et.z);const wt=new rt(Te(xe[gt]),Ne);wt.position.set(-Wt.position.x,-Wt.position.y,-Wt.position.z),Wt.add(wt),je.add(Wt),$e.push(Wt)}return{root:je,legs:$e}},Ua=v=>{Zi(v.kind).then(L=>{if(!L||Ho)return;let Y=null;if(v.kind==="cow"){const j=h0(L);j&&(Y=Sr(j.root,{len:nr.cow.len}),v.legs=j.legs)}Y||(Y=Qc(L,nr[v.kind]));for(const j of v.group.children)j.visible=!1;v.group.add(Y),v.glb=Y})},ai=[],el=(v,L,Y,j)=>{const te=new Qe,ae=F(16775920),xe=F(15787216),Te=F(14698554),Ne=F(15899182),je=F(2761504);E(te,w.sph,ae,0,.3,0,.2,.2,.26);for(const gt of[-1,1])E(te,w.sph,xe,gt*.17,.31,-.02,.07,.11,.14,{s:!1});for(let gt=0;gt<3;gt++)E(te,w.cone,gt===1?xe:ae,(gt-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+gt*.1,0,(gt-1)*.35]});const $e=new Qe;$e.position.set(0,.46,.15),te.add($e),E($e,w.sph,ae,0,.06,.04,.13,.13,.13),E($e,w.sph,Te,0,.19,.02,.055,.07,.09,{s:!1}),E($e,w.sph,Te,0,-.04,.1,.035,.055,.035,{s:!1}),E($e,w.cone,Ne,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const gt of[-1,1])E($e,w.sph,je,gt*.085,.09,.085,.024,.024,.024,{s:!1});for(const gt of[-1,1])E(te,w.cyl,Ne,gt*.07,.08,.02,.018,.16,.018,{s:!1});te.position.set(v,0,L),s.add(te);const Mt={kind:"chicken",group:te,glb:null,legs:null,gait:0,head:$e,tail:null,fluff:null,x:v,z:L,yaw:ft(0,Vi),tx:v,tz:L,hasTarget:!1,wait:ft(.4,1.8),phase:ft(0,5),speed:1.15,timer:Y,slot:j,eat:0,bubble:null};ai.push(Mt),Ua(Mt)},Bf=(v,L,Y,j)=>{const te=new Qe,ae=F(16249315,{rough:1,flat:!0}),xe=F(4207919),Te=F(15781311,{rough:1}),Ne=F(1906452);E(te,w.sph,Te,0,.5,0,.24,.2,.3,{s:!1});const je=new Qe;te.add(je),E(je,w.puff,ae,0,.55,0,.34,.3,.42),E(je,w.puff,ae,.2,.58,.1,.2,.2,.24,{s:!1}),E(je,w.puff,ae,-.2,.58,.08,.2,.2,.24,{s:!1}),E(je,w.puff,ae,.16,.6,-.2,.2,.2,.22,{s:!1}),E(je,w.puff,ae,-.16,.62,-.2,.2,.2,.22,{s:!1}),E(je,w.puff,ae,0,.78,-.02,.22,.18,.26,{s:!1});const $e=new Qe;$e.position.set(0,.64,.38),te.add($e),E($e,w.sph,xe,0,0,.05,.15,.16,.17),E($e,w.puff,ae,0,.14,0,.11,.09,.11,{s:!1});for(const gt of[-1,1])E($e,w.sph,xe,gt*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,gt*.5]}),E($e,w.sph,F(16777215),gt*.07,.04,.2,.028,.032,.02,{s:!1}),E($e,w.sph,Ne,gt*.07,.04,.215,.016,.02,.012,{s:!1});for(const gt of[-1,1])for(const lt of[-1,1])E(te,w.cyl,xe,gt*.15,.15,lt*.2,.055,.3,.055,{s:!1});te.position.set(v,0,L),s.add(te);const Mt={kind:"sheep",group:te,glb:null,legs:null,gait:0,head:$e,tail:null,fluff:je,x:v,z:L,yaw:ft(0,Vi),tx:v,tz:L,hasTarget:!1,wait:ft(.6,2),phase:ft(0,5),speed:.85,timer:Y,slot:j,eat:0,bubble:fe("🧶")};ai.push(Mt),Ua(Mt)},d0=(v,L,Y,j)=>{const te=new Qe,ae=F(16775150),xe=F(3814192),Te=F(15972022),Ne=F(15918018),je=F(2301210);E(te,w.sph,ae,0,.84,0,.42,.36,.62),E(te,w.sph,xe,.34,.98,.12,.1,.2,.26,{s:!1}),E(te,w.sph,xe,-.36,.78,-.18,.08,.2,.24,{s:!1}),E(te,w.sph,xe,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const lt of[-1,1])for(const Et of[-1,1])E(te,w.cyl,ae,lt*.24,.26,Et*.4,.09,.52,.09),E(te,w.cyl,xe,lt*.24,.055,Et*.4,.095,.11,.095,{s:!1});const $e=new Qe;$e.position.set(0,1.02,.56),te.add($e),E($e,w.box,ae,0,.12,.14,.32,.3,.34),E($e,w.box,Te,0,0,.36,.3,.19,.18);for(const lt of[-1,1])E($e,w.sph,je,lt*.068,.03,.455,.024,.03,.02,{s:!1}),E($e,w.sph,je,lt*.13,.18,.31,.03,.035,.03,{s:!1}),E($e,w.sph,ae,lt*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,lt*.35]}),E($e,w.cone,Ne,lt*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-lt*.35]});const Mt=new Qe;Mt.position.set(0,.9,-.58),te.add(Mt),E(Mt,w.cyl,ae,0,-.22,0,.03,.46,.03,{s:!1}),E(Mt,w.sph,xe,0,-.46,0,.06,.09,.06,{s:!1}),te.position.set(v,0,L),s.add(te);const gt={kind:"cow",group:te,glb:null,legs:null,gait:0,head:$e,tail:Mt,fluff:null,x:v,z:L,yaw:ft(0,Vi),tx:v,tz:L,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.85,timer:Y,slot:j,eat:0,bubble:fe("🥛")};ai.push(gt),Ua(gt)},p0=(v,L,Y,j)=>{const te=new Qe,ae=F(16033720),xe=F(14713755),Te=F(2761504);E(te,w.sph,ae,0,.42,0,.3,.28,.44);for(const $e of[-1,1])for(const Mt of[-1,1])E(te,w.cyl,xe,$e*.16,.12,Mt*.26,.07,.24,.07,{s:!1});const Ne=new Qe;Ne.position.set(0,.5,.34),te.add(Ne),E(Ne,w.sph,ae,0,0,.05,.2,.19,.2),E(Ne,w.cyl,xe,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const $e of[-1,1])E(Ne,w.cone,ae,$e*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,$e*-.35]}),E(Ne,w.sph,Te,$e*.085,.07,.16,.024,.028,.02,{s:!1});te.position.set(v,0,L),s.add(te);const je={kind:"pig",group:te,glb:null,legs:null,gait:0,head:Ne,tail:null,fluff:null,x:v,z:L,yaw:ft(0,Vi),tx:v,tz:L,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.62,timer:Y,slot:j,eat:0,bubble:fe("🍄")};ai.push(je),Ua(je)};el(8.45,1.55,3,0),el(10.2,2.05,6.5,1),el(11.8,-.85,10,2),Bf(9.1,.55,5,3),Bf(11.35,1,13,4),d0(10.55,-.55,6,5),p0(9.4,2.35,8,6);const m0=(v,L)=>!(v<7.1||v>11.9||L<-2.6||L>3.3||v<9.05&&L<-1.05||v>10.65&&L<-1.75||v<8.8&&L>2),Hf=(v,L,Y,j,te)=>{const ae=L-v.x,xe=Y-v.z,Te=Math.hypot(ae,xe);if(Te<=.06)return!1;const Ne=Math.min(Te,j*te);return v.x+=ae/Te*Ne,v.z+=xe/Te*Ne,v.yaw=na(v.yaw,Math.atan2(ae,xe),1-Math.exp(-7*te)),v.phase+=te*j*4.4,!0},ms=new Qe;s.add(ms);const Vf=F(15909775),Gf=F(14240573),tl=F(4156853),Wf=F(16042847),g0=F(7029800),nl=F(2366488),Fa=[],No=[];for(const v of[-1,1]){const L=new Qe;L.position.set(v*.115,.52,0),ms.add(L),E(L,w.box,tl,0,-.2,0,.17,.4,.19),E(L,w.box,g0,0,-.44,.035,.19,.15,.27,{s:!1}),Fa.push(L)}const Ji=new Qe;ms.add(Ji),E(Ji,w.box,tl,0,.76,0,.5,.46,.34),E(Ji,w.box,Gf,0,.98,0,.54,.2,.36),E(Ji,w.box,tl,0,.92,.18,.28,.24,.03,{s:!1});for(const v of[-1,1])E(Ji,w.sph,F(16767050,{rough:.5}),v*.09,.97,.2,.03,.03,.02,{s:!1});for(const v of[-1,1]){const L=new Qe;L.position.set(v*.34,.97,0),Ji.add(L),E(L,w.box,Gf,0,-.13,0,.15,.3,.17),E(L,w.sph,Vf,0,-.34,0,.085,.085,.085,{s:!1}),No.push(L)}const Qi=new Qe;Qi.position.set(0,1.13,0),Ji.add(Qi),E(Qi,w.sph,Vf,0,.12,0,.23,.23,.22);for(const v of[-1,1])E(Qi,w.sph,nl,v*.082,.15,.195,.03,.036,.02,{s:!1}),E(Qi,w.sph,F(16095898),v*.14,.08,.172,.048,.036,.03,{s:!1});E(Qi,w.sph,F(15774084),0,.09,.225,.038,.034,.03,{s:!1}),E(Qi,w.cyl,Wf,0,.28,0,.43,.045,.43),E(Qi,w.cyl,Wf,0,.4,0,.21,.21,.21),E(Qi,w.cyl,F(14240573),0,.325,0,.222,.06,.222,{s:!1}),ms.position.set(-3.25,0,3.85),ms.rotation.y=.85;let Ns=null,il=null;Zi("farmer").then(v=>{if(!v||Ho)return;const L=f0(v),Y=L?Sr(L.root,nr.farmer):Qc(v,nr.farmer);for(const j of Fa)j.visible=!1;Ji.visible=!1,ms.add(Y),Ns=Y,L&&(il=L.rig)});const Oi=new Qe;s.add(Oi);const Oa=F(13208139),Xf=F(15982528),x0=F(4863011);E(Oi,w.sph,Oa,0,.38,0,.2,.19,.32),E(Oi,w.sph,Xf,0,.36,.2,.15,.15,.16,{s:!1});for(const v of[-1,1])for(const L of[-1,1])E(Oi,w.box,Oa,v*.11,.1,L*.2,.075,.2,.075,{s:!1});const Us=new Qe;Us.position.set(0,.56,.26),Oi.add(Us),E(Us,w.sph,Oa,0,0,0,.16,.15,.15),E(Us,w.sph,Xf,0,-.035,.14,.085,.07,.11,{s:!1}),E(Us,w.sph,nl,0,-.02,.24,.035,.03,.03,{s:!1});for(const v of[-1,1])E(Us,w.box,x0,v*.13,.09,-.03,.07,.17,.06,{r:[0,0,v*.3],s:!1}),E(Us,w.sph,nl,v*.07,.05,.13,.024,.028,.02,{s:!1});const ka=new Qe;ka.position.set(0,.45,-.3),Oi.add(ka),E(ka,w.box,Oa,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const St={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};Oi.position.set(St.x,0,St.z);let za=null;Zi("dog").then(v=>{if(!v||Ho)return;const L=Qc(v,nr.dog);for(const Y of Oi.children)Y.visible=!1;Oi.add(L),za=L});const qf=[],Yf=[16767050,16777215,16224179,9425919,16757611];for(let v=0;v<5;v++){const L=new Qe,Y=F(Yf[v],{rough:.6,emissive:Yf[v],ei:.2}),j=E(L,w.quad,Y,-.1,0,0,.22,1,.16,{s:!1}),te=E(L,w.quad,Y,.1,0,0,.22,1,.16,{s:!1});s.add(L),qf.push({g:L,w1:j,w2:te,cx:ft(-1.5,4),cz:ft(0,5.2),r:ft(1.2,3),sp:ft(.4,.8),ph:ft(0,6)})}const sl=520,jf=15,es=new Float32Array(sl*6);{const v=ia(99);for(let L=0;L<sl;L++){const Y=v()*34-15,j=v()*27-12,te=v()*jf;es[L*6]=Y,es[L*6+1]=te,es[L*6+2]=j,es[L*6+3]=Y+.06,es[L*6+4]=te-.45,es[L*6+5]=j}}const Kf=new Qt,rl=new cn(es,3);rl.setUsage(Am),Kf.setAttribute("position",rl);const $f=new Yc({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),Er=new bf(Kf,$f);Er.frustumCulled=!1,Er.visible=!1,s.add(Er);let Tn=30,gs=0,xs=!1,Uo=!0,Tr=0,ts=!0,ci=0,Ar=0,Zf=!1,Jf=!1,Fo=0,Ba=0,Rr=0,Qf=-1;const Mi={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0},Ot={state:"idle",t:0,x:-9.6,z:5.9};let sn=1,Oo=1,Ha=0,Cr=0,bi=0,Va=0,vs=0,ko=0,Bt=0,zo="",Ga=null;const ti={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0},Le={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},ir=[],Pr=[],Wa=[],ol=26,v0=22,_0=18,eh=26;let li=null,Bo=null;const y0=v=>{if(!Bo)try{const L=v.createBuffer(1,Math.floor(v.sampleRate*2),v.sampleRate),Y=L.getChannelData(0);for(let Te=0;Te<Y.length;Te++)Y[Te]=Math.random()*2-1;const j=v.createBufferSource();j.buffer=L,j.loop=!0;const te=v.createBiquadFilter();te.type="highpass",te.frequency.value=380;const ae=v.createBiquadFilter();ae.type="lowpass",ae.frequency.value=1900;const xe=v.createGain();xe.gain.value=0,j.connect(te).connect(ae).connect(xe).connect(v.destination),j.start(),Bo={src:j,gain:xe}}catch{Bo=null}},Lr=()=>{if(!li)try{const v=window.AudioContext??window.webkitAudioContext;v&&(li=new v)}catch{li=null}return li&&li.state==="suspended"&&li.resume().catch(()=>{}),li&&y0(li),li},$t=(v,L=.12,Y="sine",j=.07,te=0,ae=0)=>{const xe=li;if(!xe)return;const Te=xe.currentTime+ae,Ne=xe.createOscillator(),je=xe.createGain();Ne.type=Y,Ne.frequency.setValueAtTime(v,Te),te&&Ne.frequency.exponentialRampToValueAtTime(Math.max(30,v+te),Te+L),je.gain.setValueAtTime(1e-4,Te),je.gain.exponentialRampToValueAtTime(j,Te+.012),je.gain.exponentialRampToValueAtTime(1e-4,Te+L),Ne.connect(je).connect(xe.destination),Ne.start(Te),Ne.stop(Te+L+.03)},ns=(v=.12,L=.05,Y=0)=>{const j=li;if(!j)return;const te=j.currentTime+Y,ae=Math.max(1,Math.floor(j.sampleRate*v)),xe=j.createBuffer(1,ae,j.sampleRate),Te=xe.getChannelData(0);for(let $e=0;$e<ae;$e++)Te[$e]=(Math.random()*2-1)*(1-$e/ae);const Ne=j.createBufferSource();Ne.buffer=xe;const je=j.createGain();je.gain.value=L,Ne.connect(je).connect(j.destination),Ne.start(te)},un={plant:()=>{ns(.08,.05),$t(300,.1,"triangle",.08,160)},harvest:(v=!1)=>{$t(660,.09,"triangle",.07),$t(880,.09,"triangle",.07,0,.07),$t(v?1320:1100,.16,"triangle",.075,0,.14),v&&$t(1760,.22,"sine",.06,0,.24)},egg:()=>{$t(520,.08,"sine",.07,220)},milk:()=>{$t(300,.12,"triangle",.08,180),$t(520,.1,"triangle",.06,0,.09)},shear:()=>{ns(.14,.06),ns(.09,.045,.1),$t(620,.1,"triangle",.06,120,.16)},feed:()=>{ns(.07,.06),ns(.07,.05,.1),ns(.07,.055,.2),$t(700,.12,"sine",.05,0,.26)},water:()=>{ns(.16,.05),$t(620,.1,"sine",.05,260,.03),$t(880,.14,"sine",.04,320,.11)},cast:()=>{ns(.09,.04),$t(420,.12,"sine",.05,240)},bite:()=>{$t(880,.08,"triangle",.07),$t(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((v,L)=>$t(v,.14,"triangle",.07,0,L*.08))},pet:()=>{$t(720,.09,"sine",.05,180),$t(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((v,L)=>{$t(v,.22,"triangle",.08,0,L*.09),$t(v*2,.18,"sine",.03,0,L*.09)})},goal:()=>{[784,988,1175].forEach((v,L)=>$t(v,.16,"sine",.06,0,L*.07))},error:()=>{$t(180,.1,"square",.035,-40)},ready:()=>{$t(880,.08,"sine",.035)}},Xn={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},M0=(v,L)=>{const Y=li;if(!Y||!Bo)return;const j=ts&&Y.state==="running"&&!document.hidden;if(Bo.gain.gain.setTargetAtTime(j&&h?.075:0,Y.currentTime,.45),!j||xs)return;const te=L>.38,ae=L<.22;if(Xn.bird-=v,Xn.bird<=0&&(Xn.bird=ft(2.4,6.8),te&&!h)){const xe=ft(2200,3300),Te=2+Math.floor(Math.random()*3);for(let Ne=0;Ne<Te;Ne++)$t(xe+ft(-180,260),ft(.05,.09),"sine",ft(.009,.018),ft(420,950),Ne*ft(.09,.15))}if(Xn.cricket-=v,Xn.cricket<=0&&(Xn.cricket=ft(1.1,3),ae&&!h)){const xe=ft(3900,4500),Te=3+Math.floor(Math.random()*3);for(let Ne=0;Ne<Te;Ne++)$t(xe,.032,"sine",.007,0,Ne*.075)}if(Xn.moo-=v,Xn.moo<=0&&(Xn.moo=ft(10,22),!h)){const xe=ai.find(Te=>Te.kind==="cow"&&Math.hypot(Te.x-Le.x,Te.z-Le.z)<12);if(xe){const Te=xn(1-Math.hypot(xe.x-Le.x,xe.z-Le.z)/14,.2,1)*.03;$t(150,.17,"triangle",Te,26),$t(134,.62,"triangle",Te*1.15,-50,.14)}}if(Xn.cluck-=v,Xn.cluck<=0&&(Xn.cluck=ft(4,9),!h)){const xe=ai.find(Te=>Te.kind==="chicken"&&Math.hypot(Te.x-Le.x,Te.z-Le.z)<8);if(xe){const Te=xn(1-Math.hypot(xe.x-Le.x,xe.z-Le.z)/10,.25,1)*.022;$t(780,.055,"triangle",Te,150),$t(650,.07,"triangle",Te,-50,.1),Math.random()<.6&&$t(730,.055,"triangle",Te,140,.24)}}if(Xn.wave-=v,Xn.wave<=0){Xn.wave=ft(2.6,5.4);const xe=Math.hypot(Le.x+10.3,Le.z-6.3);if(xe<10.5&&!h){const Te=xn(1-xe/11.5,.2,1)*.03;ns(.9,Te),ns(.65,Te*.55,.32)}}};o("keydown",()=>{Lr()}),o("pointerdown",()=>{Lr()}),o("pointerdown",()=>{ze&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",v=>{ze&&document.pointerLockElement===t&&(Le.yaw-=v.movementX*.0032,Le.pitch=xn(Le.pitch-v.movementY*.0026,-1.2,1.2))});const al=()=>{Uo&&(Uo=!1,k.classList.add("hide"),Lr(),window.setTimeout(()=>{k.isConnected&&(k.style.display="none")},480))};W.addEventListener("click",v=>{v.preventDefault(),v.stopPropagation(),al()}),k.addEventListener("pointerdown",v=>{W.contains(v.target)||al()}),o("keydown",v=>{Uo&&(v.code==="Enter"||v.code==="Space"||v.code==="KeyE")&&(v.preventDefault(),al())});let Ho=!1;a.addEventListener("abort",()=>{Ho=!0;try{li?.close()}catch{}});const Mn=(v,L=1.9)=>{I.textContent=v,Va=L,I.style.opacity="1"},An=(v,L,Y="#ffffff",j=20,te=1.1)=>{Pr.length>34&&Pr.shift().el.remove();const ae=document.createElement("div");ae.className="farm-float",ae.textContent=L,ae.style.color=Y,ae.style.fontSize=j+"px",n.appendChild(ae),Pr.push({el:ae,pos:v.clone(),life:te,max:te,vel:1.15})},ni=(v,L,Y=8,j=3)=>{for(let te=0;te<Y;te++){let ae=Wa.find(Ne=>Ne.life<=0);if(!ae){if(Wa.length>=96)break;const Ne=new rt(w.box,He(L[0]));Ne.castShadow=!1,s.add(Ne),ae={mesh:Ne,v:new z,spin:new z,life:0,max:1},Wa.push(ae)}ae.mesh.visible=!0,ae.mesh.material=He(L[te%L.length]),ae.mesh.position.set(v.x+ft(-.15,.15),v.y+ft(-.1,.15),v.z+ft(-.15,.15));const xe=ft(0,Vi),Te=ft(.4,1)*j;ae.v.set(Math.cos(xe)*Te*.7,ft(.6,1.3)*j,Math.sin(xe)*Te*.7),ae.spin.set(ft(-8,8),ft(-8,8),ft(-8,8)),ae.max=ae.life=ft(.55,.95),ae.mesh.scale.setScalar(ft(.06,.11))}},cl=()=>sn===1?150:sn===2?320:0,Ir=[{text:"Planta tu primer cultivo",done:()=>ti.planted>=1},{text:"Cosecha 3 cultivos",done:()=>ti.harvests>=3},{text:"Recoge 3 productos de tus animales",done:()=>ti.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>sn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>sn>=3}],th=()=>{ko=1,U.innerHTML=vs<Ir.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${Ir[vs].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},nh=()=>{const v=Math.floor(f/1440)+1,L=Math.floor(f%1440),Y=String(Math.floor(L/60)).padStart(2,"0"),j=String(L%60).padStart(2,"0"),te=h?"🌧️":L>=360&&L<1140?"🌤️":"🌙";x.textContent=`${te} Día ${v} · ${Y}:${j}`},ll=()=>{R.innerHTML=`<span>🌾<b>${Mi.wheat}</b></span><span>🥕<b>${Mi.carrot}</b></span><span>🍓<b>${Mi.berry}</b></span><span>🎃<b>${Mi.pumpkin}</b></span><span>🍈<b>${Mi.melon}</b></span><span>🐟<b>${Mi.fish}</b></span>`},Xa=()=>{ie.forEach((v,L)=>{v.classList.toggle("sel",L===gs),v.classList.toggle("off",Tn<Gs[L].cost)})},qa=()=>{C.textContent=xs?"▶️":"⏸️",C.title=xs?"Reanudar (P)":"Pausar (P)",A.textContent=`⏩ ${sa[Tr]}x`,A.classList.toggle("off",sa[Tr]===1),T.textContent=ts?"🎵":"🔇",T.classList.toggle("off",!ts),T.title=ts?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",N.style.display=xs?"block":"none"},ih=v=>{xs!==v&&(xs=v,qa())},sh=()=>{Tr=(Tr+1)%sa.length,qa(),Mn(`Velocidad del tiempo: ${sa[Tr]}x ⏩`,1.2),un.ready()},rh=()=>{ts=!ts,qa(),Mn(ts?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),ts&&Lr()},sr=()=>{(Ar>2||Ar<=0)&&(Ar=2)},_s=v=>{Tn+=v,Ha=1,v<0&&(Cr=.35),y.textContent=String(Tn),Xa(),sr()},oh=()=>{ji.group.visible=sn===1,Gn.visible=sn===1,qt.visible=sn>=2,Un.visible=sn>=3;const v=sn>=3?kn:fn;Ui.front.material=v,Ui.back.material=v,m.textContent=sn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${sn}`},b0=v=>{const L=Gs[gs];if(Tn<L.cost){un.error(),Cr=.5,Mn(`Te faltan ${L.cost-Tn} 🪙 para sembrar ${L.name.toLowerCase()}`);return}_s(-L.cost),v.state="growing",v.watered=!1,v.waterDrop.visible=!1,v.crop=L,v.stage=0,v.t=0,Dt(v,0),ti.planted++,An(new z(v.x,1,v.z),`${L.icon} ${L.name}`,"#fff8e8",15),ni(new z(v.x,.3,v.z),[10119743,8146477,12552792],5,1.8),un.plant()},w0=v=>{const L=v.crop,Y=Math.random()<.12,j=Y?L.sell*2:L.sell;_s(j),ti.harvests++,Mi[L.id]++,ll(),Y&&ti.golden++,v.state="empty",v.t=0,v.watered=!1,v.waterDrop.visible=!1,v.glow.visible=!1,v.cropGroup&&(v.cropGroup.removeFromParent(),v.cropGroup=null),An(new z(v.x,1.25,v.z),Y?`¡Dorada! +${j} 🪙`:`+${j} 🪙`,Y?"#ffe36e":"#ffd84a",Y?24:22),An(new z(v.x,.85,v.z),L.icon,"#ffffff",20,.9),ni(new z(v.x,.7,v.z),Y?[16767050,16774056,16756778]:[16767050,16773560,9425770],Y?18:11,2.8),un.harvest(Y),Y&&Mn("¡Cosecha dorada! Ganas el doble ✨")},S0=()=>{if(sn>=3){un.error();return}const v=cl();if(Tn<v){un.error(),Mn(`Faltan ${v-Tn} 🪙 para mejorar la casa`);return}_s(-v),sn++,oh(),Oo=0,un.upgrade(),Mn(sn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const L=new z(-6.2,2.6,-2.9);ni(L,[16739179,16767050,6538685,16224179,9425770],28,5.6),ni(new z(-7.8,4.6,-3),[16767050,16777215],14,4.6),ni(new z(-4.6,4.6,-3),[16767050,16777215],14,4.6),An(new z(-6.2,4.8+sn*1.1,-4.6),`¡Nivel ${sn}!`,"#ffe36e",28,1.6)},E0=v=>{if(v.timer>0){un.error();return}const L=new z(v.x,v.kind==="cow"?1.45:1.05,v.z);ti.animalGoods++,v.kind==="cow"?(_s(14),v.timer=v0,An(new z(v.x,2.35,v.z),"+14 🥛","#ffd84a",21),ni(L,[16777215,16774089,12576511],9,2.2),un.milk()):v.kind==="pig"?(_s(12),v.timer=_0,An(new z(v.x,1.5,v.z),"+12 🍄","#ffd84a",21),ni(L,[10119743,14266442,16033720],9,2.2),un.shear()):(_s(18),v.timer=ol,An(new z(v.x,1.6,v.z),"+18 🧶","#ffd84a",21),ni(L,[16777215,16249315,15721161],11,2.2),un.shear()),An(new z(v.x,v.kind==="cow"?2.4:2,v.z),"❤️","#ff6b81",19)},ah=()=>{if(bi>0){un.error(),Mn(`El comedero estará listo en ${Math.ceil(bi)} s`);return}bi=eh,sr(),$i.visible=!1,un.feed(),Mn("¡A comer! 🐔🐑🐄",1.6);for(const v of ai)v.eat=4.8,v.wait=0,v.hasTarget=!1,v.kind==="chicken"?v.timer=Math.max(.8,v.timer-5):v.kind==="cow"?v.timer=Math.max(0,v.timer-9):v.timer=Math.max(0,v.timer-10),An(new z(v.x,v.kind==="cow"?1.9:v.kind==="sheep"?1.45:v.kind==="pig"?1.25:.95,v.z),"❤️","#ff6b81",v.kind==="chicken"?14:19,1.2);ni(new z(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8)},ch=(v,L,Y)=>{const j=new Qe;j.position.set(v,.1,L),j.scale.setScalar(.01),s.add(j),E(j,w.sph,F(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const te=new rt(w.ring,new _n({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));te.rotation.x=-Math.PI/2,te.position.y=.02,te.scale.setScalar(.28),j.add(te),ir.push({group:j,x:v,z:L,age:Y})},T0=v=>{const L=xn(v.x+Math.sin(v.yaw)*.42,7.05,11.9),Y=xn(v.z+Math.cos(v.yaw)*.42,-2.7,3.35);ch(L,Y,0),un.egg(),sr()},A0=v=>{v.watered||v.state!=="growing"||(v.watered=!0,v.waterDrop.visible=!0,v.t=Math.min(v.crop.grow,v.t+v.crop.grow*.3),sr(),An(new z(v.x,1,v.z),"💧 ¡Regada!","#8fd3ff",16),ni(new z(v.x,.45,v.z),[9425919,12576511,16777215],8,2),un.water())},R0=()=>{const v=Le.x+10.3,L=Le.z-6.3,Y=Math.hypot(v,L)||1;Ot.state="cast",Ot.t=ft(1.3,2.9),Ot.x=-10.3+v/Y*1,Ot.z=6.3+L/Y*.72,X.position.set(Ot.x,.07,Ot.z),X.visible=!0,Pe.position.set(Ot.x,.045,Ot.z),Pe.visible=!0,un.cast(),Mn("🎣 Lanzas el anzuelo… espera a que pique",1.8)},C0=()=>{const v=rb();Ot.state="idle",Ot.t=0,X.visible=!1,Pe.visible=!1,_s(v.value),ti.fish++,Mi.fish++,ll(),An(new z(Le.x,1.8,Le.z),`${v.icon} +${v.value} 🪙`,"#ffe36e",23),An(new z(Le.x,1.35,Le.z),`${v.name}`,"#ffffff",16,1.3),ni(new z(Le.x,1,Le.z),v.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],v.id==="dorado"?20:12,3),un.catch(),Mn(v.id==="dorado"?`✨ ¡Pez dorado! +${v.value} 🪙`:`¡Has pescado ${v.name.toLowerCase()}! +${v.value} 🪙`,2.2)},P0=()=>{St.happy=2.2,ti.pets++,An(new z(St.x,1.05,St.z),"❤️","#ff6b81",24),An(new z(St.x,1.35,St.z),"¡Guau!","#fff8e8",15,1.1),ni(new z(St.x,.7,St.z),[16748453,16765404,16777215],9,2.3),un.pet(),sr()},Rn=(v,L,Y=-1/0,j=1/0)=>typeof v=="number"&&Number.isFinite(v)?xn(v,Y,j):L,Ya=()=>{if(!(Zf||Ho||!n.isConnected))try{localStorage.setItem(nu,JSON.stringify({v:1,savedAt:Date.now(),coins:Tn,selected:gs,houseLevel:sn,feedT:bi,goalIndex:vs,worldMinutes:f,isRaining:h,rainTimer:Fo,rainDuration:Ba,rainCheckTimer:Rr,ambientOn:ts,pantry:{...Mi},stats:{...ti},player:[Le.x,Le.z,Le.yaw],homeItems:{...Be},plots:le.map(v=>[v.state,v.crop.id,Math.round(v.t*100)/100,v.watered?1:0]),animals:ai.map(v=>Math.round(Math.max(0,v.timer)*10)/10),eggs:ir.map(v=>[v.x,v.z,v.age])}))}catch{}},L0=()=>{let v;try{const L=localStorage.getItem(nu);if(!L)return!1;const Y=JSON.parse(L);if(!Y||typeof Y!="object")return!1;v=Y}catch{return!1}if(!v||v.v!==1)return!1;try{Tn=Math.round(Rn(v.coins,30,0,1e9)),gs=Math.round(Rn(v.selected,0,0,Gs.length-1)),sn=Math.round(Rn(v.houseLevel,1,1,3)),vs=Math.round(Rn(v.goalIndex,0,0,Ir.length)),bi=Rn(v.feedT,0,0,eh),f=Rn(v.worldMinutes,540,0,1e9),h=v.isRaining===!0,Fo=Rn(v.rainTimer,0,0,7200),Ba=Rn(v.rainDuration,0,0,7200),Rr=Rn(v.rainCheckTimer,10,0,10),ts=v.ambientOn!==!1;const L=v.homeItems;if(L&&typeof L=="object"){const Te=L;for(const Ne of Object.keys(Be))Be[Ne]=Te[Ne]===!0}const Y=v.pantry;if(Y&&typeof Y=="object"){const Te=Y;for(const Ne of Object.keys(Mi))Mi[Ne]=Math.round(Rn(Te[Ne],0,0,1e9))}const j=v.stats;if(j&&typeof j=="object"){const Te=j;for(const Ne of Object.keys(ti))ti[Ne]=Math.round(Rn(Te[Ne],0,0,1e9))}if(Array.isArray(v.player)){const Te=Rn(v.player[0],Le.x,-13,13),Ne=Rn(v.player[1],Le.z,-11,11);ve(Te,Ne)||(Le.x=Te,Le.z=Ne,Le.yaw=Rn(v.player[2],Le.yaw))}const te=Array.isArray(v.plots)?v.plots:[];for(let Te=0;Te<le.length&&Te<te.length;Te++){const Ne=le[Te],je=te[Te];if(!Array.isArray(je))continue;const $e=je[0]==="growing"||je[0]==="ready"?je[0]:"empty",Mt=Gs.find(lt=>lt.id===je[1]);if($e==="empty"||!Mt)continue;Ne.crop=Mt,Ne.state=$e,Ne.watered=je[3]===1||je[3]===!0,Ne.t=Rn(je[2],0,0,Mt.grow*6);const gt=Mt.grow*(Ne.watered?.5:1);Ne.stage=$e==="ready"||Ne.t>=gt?2:Ne.t>=gt*.45?1:0,Dt(Ne,Ne.stage),Ne.glow.visible=$e==="ready",Ne.waterDrop.visible=Ne.watered&&$e==="growing"}const ae=Array.isArray(v.animals)?v.animals:[];ai.forEach((Te,Ne)=>{Te.timer=Rn(ae[Ne],Te.timer,0,600)});const xe=Array.isArray(v.eggs)?v.eggs:[];for(const Te of xe.slice(0,8))Array.isArray(Te)&&ch(Rn(Te[0],9,7.05,11.9),Rn(Te[1],.5,-2.7,3.35),Rn(Te[2],0,0,60));return!0}catch{return!1}},ul=[{key:"bed",label:"Cama de paja",icon:"???",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"??",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"??",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"L?mpara",icon:"??",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"??",cost:120,level:3,x:-2.2,z:1.3}],I0=()=>{let v=null;const L=xe=>{(!v||xe.score<v.score)&&(v=xe)};if(ze){const xe=Math.hypot(Le.x-60,Le.z-62.15);xe<1.2&&L({kind:"exit",plot:null,animal:null,score:xe/1.2});const Te=Math.hypot(Le.x-(60+2.1),Le.z-(60-1.8));Te<1.2&&L({kind:"workbench",plot:null,animal:null,score:Te/1.2+.05});for(const Ne of ul){if(Be[Ne.key])continue;const je=Math.hypot(Le.x-(60+Ne.x),Le.z-(60+Ne.z));je<1.1&&L({kind:"homeitem",plot:null,animal:null,score:je/1.1+.1,item:Ne.key})}return v}for(const xe of le){const Te=Math.max(Math.abs(Le.x-xe.x)-.675,0),Ne=Math.max(Math.abs(Le.z-xe.z)-.675,0),je=Math.hypot(Te,Ne);je<.55&&L({kind:"plot",plot:xe,animal:null,score:je/.55+.2})}const Y=Math.hypot(Le.x+6.2,Le.z+3.05);Y<1.35&&L({kind:"door",plot:null,animal:null,score:Y/1.35+.1});const j=Math.hypot(Le.x-7.75,Le.z-2.65);j<1.45&&L({kind:"trough",plot:null,animal:null,score:j/1.45+.15});const te=Math.hypot(Le.x+10.3,Le.z-6.3);if(Ot.state!=="idle"&&te<3.6)return{kind:"pond",plot:null,animal:null,score:0};te<3.05&&L({kind:"pond",plot:null,animal:null,score:te/3.05*.5+.2});const ae=Math.hypot(Le.x-St.x,Le.z-St.z);ae<1.45&&L({kind:"dog",plot:null,animal:null,score:ae/1.45+.12});for(const xe of ai){if(xe.kind==="chicken")continue;const Te=xe.kind==="cow"?1.5:1.05,Ne=Math.hypot(Le.x-xe.x,Le.z-xe.z);Ne<Te&&L({kind:xe.kind,plot:null,animal:xe,score:Ne/Te+.15})}return v},D0=()=>{ze=!0,q.visible=!0,Le.x=60,Le.z=60+1.4,Le.yaw=Math.PI,Le.pitch=0,yi(),Mn("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},N0=()=>{ze=!1,q.visible=!1,Le.x=-6.2,Le.z=-2.2,Le.yaw=Math.PI,Mn("🌿 De vuelta a la granja",1.2)},U0=v=>{const L=ul.find(Y=>Y.key===v);if(!(!L||Be[v])){if(sn<L.level){un.error(),Mn(`Necesitas casa nivel ${L.level} para construir esto`,1.8);return}if(Tn<L.cost){un.error(),Cr=.5,Mn(`Te faltan ${L.cost-Tn} 🪙 para ${L.label.toLowerCase()}`,1.6);return}_s(-L.cost),Be[v]=!0,yi(),ni(new z(60+L.x,1,60+L.z),[16767050,16774056,9425770,16224179],16,3),An(new z(60+L.x,1.5,60+L.z),`${L.icon} ¡Listo!`,"#ffe36e",22),un.upgrade(),sr()}},F0=()=>{const v=Ga;v&&((v.kind!=="pond"||Ot.state==="idle")&&(Le.act=1),v.kind==="plot"&&v.plot?v.plot.state==="empty"?b0(v.plot):v.plot.state==="ready"?w0(v.plot):v.plot.watered?Mn("Esta parcela ya está regada 💧",1.2):A0(v.plot):v.kind==="door"?D0():v.kind==="exit"?N0():v.kind==="workbench"?S0():v.kind==="homeitem"&&v.item?U0(v.item):v.animal?E0(v.animal):v.kind==="trough"?ah():v.kind==="dog"?P0():v.kind==="pond"&&(Ot.state==="idle"?R0():Ot.state==="bite"?C0():Mn("Aún no pica… espera un poco 🎣",1.2)))},fl=[];for(let v=0;v<12;v++){const L=new Pn({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),Y=new rt(w.puff,L);Y.visible=!1,Y.castShadow=!1,s.add(Y),fl.push({m:Y,mt:L,v:new z,life:0,max:1})}let hl=0;Jf=L0(),oh(),y.textContent=String(Tn),Xa(),th(),nh(),ll(),qa(),Jf&&(Mn("💾 Partida recuperada",2.2),ko=0),o("pagehide",()=>Ya()),o("beforeunload",()=>Ya()),document.addEventListener("visibilitychange",()=>{document.hidden&&Ya()},{signal:a});const dl=new z,wi=new z,O0=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let lh=1,uh=1;const pl=(v,L,Y)=>(dl.set(v,L,Y).project(e),{x:(dl.x*.5+.5)*lh,y:(1-(dl.y*.5+.5))*uh}),fh=(v,L,Y,j,te)=>{if(!v)return;if(!te){v.style.display!=="none"&&(v.style.display="none");return}const ae=pl(L,Y,j);v.style.display="block",v.style.transform=`translate(-50%,-100%) translate(${ae.x.toFixed(1)}px,${(ae.y+Math.sin(Bt*4+L)*4).toFixed(1)}px)`};function k0(v){const L=xn(v,0,.05);!Uo&&r.has("KeyP")&&ih(!xs),r.has("KeyT")&&sh(),r.has("KeyM")&&rh();const Y=xs||Uo,j=Y?0:L*sa[Tr];Bt+=j,f+=j*1.5,Math.floor(f)!==Qf&&(Qf=Math.floor(f),nh());const te=.5-.5*Math.cos(f%1440/1440*Vi),ae=ze;ce.intensity=ae?.25:(1.55+.95*te)*(1-.38*ci),B.intensity=ae?1.15:(.85+.45*te)*(1-.22*ci),de.intensity=ae?.15:(.25+.25*te)*(1-.2*ci);const xe=xn(1-te*1.15,0,.55);ae?(s.background=new ct(15984328),s.fog=null,B.color.setHSL(.1,.25,.95),B.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof Qs||(s.fog=new Qs(14676991,28,78)),s.fog.color.setHSL(.58,.35,xn(.9-xe*.55-ci*.12,.18,.92)),s.fog.near=26-ci*6,s.fog.far=78-ci*18,s.background=we,B.color.setHSL(.58,.25,xn(.92-xe*.45,.25,.95)),B.groundColor.setHSL(.28,.28,xn(.45-xe*.2,.12,.5))),ye.opacity=ae?0:1-ci*.35,ye.transparent=!0,ye.emissiveIntensity=.15+te*.25,ye.color.setHSL(0,0,xn(1-xe*.35,.55,1)),Er.visible=!ae&&ci>.01;const Te=.1;Fo-=j;const Ne=10;if(Rr=Rr-j,Rr<=0&&(Rr=Ne,!h&&Math.random()<Te*(Ne/60))){h=!0,Ba=ft(120,600),Fo=Ba;for(const lt of le)lt.state==="growing"&&!lt.watered&&(lt.watered=!0,lt.waterDrop.visible=!0);Mn("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos",2.4)}if(h&&Fo<=0&&(h=!1,Mn("🌤️ Vuelve a salir el sol",1.8)),ci=ta(ci,h?1:0,2.2,L),Er.visible=!ze&&ci>.01,At.intensity=ze?1.4:0,ci>.01&&j>0){const lt=15*j;for(let Et=0;Et<sl;Et++){let Wt=es[Et*6+1]-lt;Wt<0&&(Wt+=jf),es[Et*6+1]=Wt,es[Et*6+4]=Wt-.45}rl.needsUpdate=!0}Er.visible&&($f.opacity=.46*ci),M0(L,te),Ar-=L,Ar<=0&&(Ya(),Ar=20);const je=O0();lh=je.w,uh=je.h;const $e=e.aspect||1,Mt=ze?45:40;if(e.fov!==Mt&&(e.fov=Mt,e.near=.1,e.far=ze?40:160,e.updateProjectionMatrix()),ze){const Wt=Math.cos(Le.pitch);e.position.set(Le.x,1.62,Le.z),e.lookAt(Le.x+Math.sin(Le.yaw)*Wt*2.2,1.62+Math.sin(Le.pitch)*2.2,Le.z+Math.cos(Le.yaw)*Wt*2.2)}else{const lt=xn(13.6/(Math.tan(Vn.degToRad(Mt/2))*$e),26,46),Et=Vn.degToRad(50),Wt=2.2+(Le.x-2.2)*.06,wt=-.8+(Le.z+.8)*.05;e.position.set(Wt,.6+Math.sin(Et)*lt,wt+Math.cos(Et)*lt),e.lookAt(Wt,.6,wt)}e.updateMatrixWorld();const gt=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:-1;if(gt>=0&&gt!==gs&&(gs=gt,Xa()),Y){K.style.display="none",zo="";for(const lt of le)lt.frame.visible=!1;Ga=null}else{let lt=0;if(ze){let H=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(H-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(H+=1);let Oe=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(Oe+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Oe-=1),Le.yaw+=H*j*2.6,Oe!==0){const _t=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*Oe,Yt=Le.x,Cn=Le.z,ki=Le.x+Math.sin(Le.yaw)*_t*j;ve(ki,Le.z)||(Le.x=ki);const ui=Le.z+Math.cos(Le.yaw)*_t*j;ve(Le.x,ui)||(Le.z=ui),lt=Math.hypot(Le.x-Yt,Le.z-Cn)}}else{let H=0,Oe=0;(i.has("KeyW")||i.has("ArrowUp"))&&(Oe-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Oe+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(H-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(H+=1);const _t=Math.hypot(H,Oe);if(_t>0){H/=_t,Oe/=_t;const Yt=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,Cn=Le.x,ki=Le.z,ui=Le.x+H*Yt*j;ve(ui,Le.z)||(Le.x=ui);const fi=Le.z+Oe*Yt*j;ve(Le.x,fi)||(Le.z=fi),lt=Math.hypot(Le.x-Cn,Le.z-ki),Le.yaw=na(Le.yaw,Math.atan2(H,Oe),1-Math.exp(-14*j))}}Le.phase+=lt*3.2,Le.move=ta(Le.move,lt>1e-4?1:0,12,j),Le.act=Math.max(0,Le.act-j*3.2),ms.position.set(Le.x,0,Le.z),ms.rotation.y=Le.yaw,ms.visible=!ze;const Et=Math.sin(Le.phase)*.7*Le.move;if(Fa[0].rotation.x=Et,Fa[1].rotation.x=-Et,No[0].rotation.x=-Et*.85,No[1].rotation.x=Et*.85,No[0].rotation.z=.14+Math.sin(Bt*1.8)*.025,No[1].rotation.z=-.14-Math.sin(Bt*1.8)*.025,Ji.position.y=Math.abs(Math.sin(Le.phase))*.055*Le.move+Math.sin(Bt*2)*.006,Ji.rotation.x=Le.move*.06,Qi.rotation.y=Math.sin(Bt*.8)*.08*(1-Le.move),Ns){const H=Le.move;if(il){const Oe=il,_t=Math.sin(Le.phase),Yt=Le.act>0?Math.sin(xn(1-Le.act,0,1)*Math.PI):0;Oe.hips.position.y=-.44+Math.abs(_t)*.045*H+Math.sin(Bt*2.2)*.006,Oe.hips.rotation.x=H*.08+Yt*.2,Oe.hips.rotation.z=_t*.04*H,Oe.legL.rotation.x=_t*.72*H,Oe.legR.rotation.x=-_t*.72*H,Oe.armL.rotation.x=-_t*.62*H+Math.sin(Bt*1.7)*.05*(1-H)-Yt*1.5,Oe.armR.rotation.x=_t*.62*H-Math.sin(Bt*1.7)*.05*(1-H)-Yt*1.5,Oe.armL.rotation.z=-1.2-Yt*.25,Oe.armR.rotation.z=1.2+Yt*.25,Oe.head.rotation.x=-.03*H+Math.sin(Bt*1.3)*.03*(1-H)+Yt*.22,Oe.head.rotation.y=Math.sin(Bt*.8)*.12*(1-H),Ns.position.y=0,Ns.rotation.set(0,0,0)}else Ns.position.y=Math.abs(Math.sin(Le.phase))*.07*H+Math.sin(Bt*2)*.008,Ns.rotation.x=H*.1+Math.sin(Le.phase*2)*.025*H,Ns.rotation.z=Math.sin(Le.phase)*.055*H,Ns.rotation.y=Math.sin(Bt*.8)*.06*(1-H)}{const H=Le.x-St.x,Oe=Le.z-St.z,_t=Math.hypot(H,Oe);let Yt=0;if(_t>1.75){const fi=Math.min(6.4,2.5+(_t-1.75)*1.9),hi=St.x,Vo=St.z,hh=St.x+H/_t*fi*j;ve(hh,St.z)||(St.x=hh);const dh=St.z+Oe/_t*fi*j;ve(St.x,dh)||(St.z=dh),Yt=Math.hypot(St.x-hi,St.z-Vo),St.yaw=na(St.yaw,Math.atan2(H,Oe),1-Math.exp(-10*j)),St.phase+=Yt*4.2}else _t>.5&&(St.yaw=na(St.yaw,Math.atan2(H,Oe),1-Math.exp(-4*j)));if(_t>11&&!ve(Le.x,Le.z)){const fi=Le.x-Math.sin(Le.yaw)*1.8,hi=Le.z-Math.cos(Le.yaw)*1.8;ve(fi,hi)||(St.x=fi,St.z=hi)}const Cn=Yt>5e-4||_t>1.75;St.happy>0&&(St.happy=Math.max(0,St.happy-j));const ki=St.happy>0,ui=ki?Math.abs(Math.sin(Bt*9))*.22:0;Oi.position.set(St.x,(Cn?Math.abs(Math.sin(St.phase))*.07:0)+ui,St.z),Oi.rotation.y=St.yaw+(ki?Math.sin(Bt*9)*.35:0),ka.rotation.y=Math.sin(Bt*(ki?24:Cn?16:7))*(ki?.7:Cn?.55:.35),Us.rotation.x=Cn?Math.sin(St.phase*2)*.08:-.08+Math.sin(Bt*2)*.03,za&&(za.rotation.z=Cn?Math.sin(St.phase)*.06:0,za.rotation.x=Cn?Math.abs(Math.sin(St.phase))*.06:Math.sin(Bt*1.6)*.015)}const Wt=Math.hypot(Le.x+6.2,Le.z+3.1)<2.5;dn.rotation.y=ta(dn.rotation.y,Wt?1.25:0,7,j),Oo<1&&(Oo=Math.min(1,Oo+j*2.4),Kt.scale.setScalar(.9+.1*Yd(Oo)));for(const H of le){if(H.state==="growing"){H.t+=j;const Oe=H.watered,_t=1+(te-.5)*1,Yt=Oe?H.crop.grow*.5*_t:H.crop.grow*_t,Cn=H.t>=Yt?2:H.t>=Yt*.45?1:0;Cn!==H.stage&&(H.stage=Cn,Dt(H,Cn)),H.t>=Yt&&(H.state="ready",H.glow.visible=!0,An(new z(H.x,1.05,H.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(Le.x-H.x,Le.z-H.z)<9&&un.ready())}H.cropGroup&&(H.pop<1&&(H.pop=Math.min(1,H.pop+j*4.6)),H.cropGroup.rotation.z=Math.sin(Bt*1.7+H.col*1.3+H.row*.8)*(H.state==="ready"?.04:.022),H.cropGroup.position.y=.16+(H.state==="ready"?Math.sin(Bt*2.6+H.col+H.row)*.02:0),H.cropGroup.scale.setScalar(Math.max(.01,Yd(H.pop)))),H.state==="ready"&&(H.glowMat.opacity=.5+.3*Math.sin(Bt*4+H.col+H.row),H.sparkleT-=j,H.sparkleT<=0&&(H.sparkleT=ft(1.2,2.4),Math.abs(H.x-Le.x)+Math.abs(H.z-Le.z)<11&&An(new z(H.x+ft(-.3,.3),1.15,H.z+ft(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const H of ai){H.kind==="chicken"?H.timer<=0?ir.length<8?(T0(H),H.timer=ft(11,16)):H.timer=.6:H.timer-=j:H.eat<=0&&(H.timer=Math.max(0,H.timer-j));let Oe=!1;const _t=H.slot%5,Yt=7.02+_t*.29,Cn=1.92+_t%2*.12;if(H.eat>0)H.eat-=j,Oe=Hf(H,Yt,Cn,H.kind==="chicken"?2.7:H.kind==="sheep"?2:H.kind==="pig"?1.25:1.5,j),Oe||(H.yaw=na(H.yaw,0,1-Math.exp(-8*j)),H.head.rotation.x=.5+Math.sin(Bt*7+H.slot)*.1);else if(H.wait>0)H.wait-=j;else if(H.hasTarget)Oe=Hf(H,H.tx,H.tz,H.speed,j),Oe||(H.hasTarget=!1,H.wait=ft(1.1,3.2));else{const ui=H.kind==="cow";for(let fi=0;fi<14&&!H.hasTarget;fi++){const hi=ft(ui?7.7:7.1,ui?11.3:11.9),Vo=ft(ui?-1.9:-2.6,ui?2.7:3.3);m0(hi,Vo)&&Math.hypot(hi-H.x,Vo-H.z)>.7&&(H.tx=hi,H.tz=Vo,H.hasTarget=!0)}H.hasTarget||(H.wait=.4)}const ki=Oe?Math.abs(Math.sin(H.phase))*(H.kind==="chicken"?.045:H.kind==="cow"?.05:.02):0;if(H.group.position.set(H.x,ki,H.z),H.group.rotation.y=H.yaw,H.kind==="chicken"?(H.group.rotation.z=Oe?Math.sin(H.phase)*.1:0,H.eat<=0&&(H.head.rotation.x=Oe?Math.sin(H.phase*2)*.12:Math.max(0,Math.sin(Bt*2.6+H.slot*1.9))**3*.85)):H.kind==="sheep"&&H.fluff?(H.fluff.scale.setScalar(.42+.58*xn(1-H.timer/ol,0,1)),H.head.rotation.x=Oe?Math.sin(H.phase*2)*.08:.06*Math.sin(Bt*1.4+H.slot)):(H.tail&&(H.tail.rotation.z=Math.sin(Bt*4.5+H.slot)*.35),H.eat<=0&&(H.head.rotation.x=Oe?Math.sin(H.phase*2)*.05:0)),H.glb){const fi=H.eat>0&&Math.hypot(H.x-Yt,H.z-Cn)<.4?.23+Math.sin(Bt*7+H.slot)*.05:Oe?Math.sin(H.phase*2)*.045:Math.sin(Bt*1.3+H.slot)*.015;if(H.glb.rotation.x=ta(H.glb.rotation.x,fi,10,j),H.kind==="sheep"&&H.glb.scale.setScalar(.84+.16*xn(1-H.timer/ol,0,1)),(H.kind==="cow"||H.kind==="pig")&&(H.glb.rotation.y=Math.sin(Bt*1.1+H.slot)*.04),H.legs){H.gait=ta(H.gait,Oe?1:0,9,j);const hi=Math.sin(H.phase*2)*.58*H.gait;H.legs[0].rotation.x=hi,H.legs[1].rotation.x=-hi,H.legs[2].rotation.x=-hi,H.legs[3].rotation.x=hi,H.glb.rotation.z=Math.sin(H.phase)*.035*H.gait}}}for(let H=ir.length-1;H>=0;H--){const Oe=ir[H];Oe.age+=j,Oe.group.scale.setScalar(Math.min(1,.15+Oe.age*3.2)*(1+Math.sin(Oe.age*5)*.035)),Oe.group.position.y=.1+Math.sin(Oe.age*3+Oe.x)*.015,Math.hypot(Le.x-Oe.x,Le.z-Oe.z)<.74&&(_s(6),ti.animalGoods++,An(new z(Oe.x,.95,Oe.z),"+6 🥚","#ffd84a",18),ni(new z(Oe.x,.35,Oe.z),[16767050,16774872,16769902],7,2.2),un.egg(),Oe.group.removeFromParent(),ir.splice(H,1))}if(bi>0&&(bi-=j,bi<=0&&(bi=0,$i.visible=!0,sr())),Ot.state!=="idle"&&(Math.hypot(Le.x+10.3,Le.z-6.3)>3.7?(Ot.state="idle",Ot.t=0,X.visible=!1,Pe.visible=!1):Ot.state==="cast"?(Ot.t-=j,Ot.t<=0&&(Ot.state="bite",Ot.t=.95,un.bite(),An(new z(Ot.x,.7,Ot.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Ot.t-=j,Ot.t<=0&&(Ot.state="idle",X.visible=!1,Pe.visible=!1,Mn("Se escapó el pez… 🐟",1.6)))),X.visible){X.position.y=.06+Math.sin(Bt*5.5)*.018+(Ot.state==="bite"?Math.abs(Math.sin(Bt*22))*.07:0);const H=1.5+Math.sin(Bt*(Ot.state==="bite"?12:4.2))*.25;Pe.scale.set(H,H,1),Pe.position.set(Ot.x,.045,Ot.z)}Ga=I0(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&F0(),r.has("KeyF")&&ah();let wt="",Zt=!1,qn=!1;for(const H of le)H.frame.visible=!1;const rn=Ga;if(rn)if(rn.kind==="plot"&&rn.plot){const H=rn.plot;if(H.frame.visible=!0,wi.set(H.x,1.15,H.z),H.state==="empty"){const Oe=Gs[gs];Tn>=Oe.cost?wt=`<kbd>E</kbd>Plantar ${Oe.icon} ${Oe.name}<span class="cost">${Oe.cost} 🪙</span>`:(Zt=!0,wt=`Sin monedas para ${Oe.icon} ${Oe.name} (${Oe.cost} 🪙)`)}else if(H.state==="growing"){const Oe=Math.max(0,H.crop.grow-H.t),_t=Math.round(xn(H.t/H.crop.grow,0,1)*100);H.watered?(Zt=!0,wt=`💧 ${H.crop.icon} ${H.crop.name} · ${Math.ceil(Oe)} s<span class="bar"><i style="width:${_t}%"></i></span>`):wt=`<kbd>E</kbd>Regar ${H.crop.icon} ${H.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${_t}%"></i></span>`}else wt=`<kbd>E</kbd>Cosechar ${H.crop.icon} ${H.crop.name}<span class="gain">+${H.crop.sell} 🪙</span>`}else if(rn.kind==="door")wi.set(-6.2,2.8,-2.95),wt="<kbd>E</kbd>Entrar en la casa 🛖";else if(rn.kind==="exit")wi.set(60,1.1,62.15),wt="<kbd>E</kbd>Salir a la granja 🌿";else if(rn.kind==="workbench"){wi.set(62.1,1.3,58.2);const H=cl();sn>=3?(Zt=!0,wt="🏡 ¡Casa al máximo nivel!"):Tn>=H?wt=`<kbd>E</kbd>Mejorar casa · nivel ${sn+1}<span class="cost">${H} 🪙</span>`:(Zt=!0,wt=`🛠️ Mejorar a nivel ${sn+1} · faltan ${H-Tn} 🪙`)}else if(rn.kind==="homeitem"&&rn.item){const H=ul.find(Oe=>Oe.key===rn.item);H&&(wi.set(60+H.x,1.2,60+H.z),sn<H.level?(Zt=!0,wt=`${H.icon} ${H.label} · requiere nivel ${H.level}`):Tn>=H.cost?wt=`<kbd>E</kbd>Construir ${H.icon} ${H.label}<span class="cost">${H.cost} 🪙</span>`:(Zt=!0,wt=`${H.icon} ${H.label} · faltan ${H.cost-Tn} 🪙`))}else if(rn.kind==="trough")wi.set(7.75,1.3,2.65),bi<=0?wt='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(Zt=!0,wt=`🌾 Comedero listo en ${Math.ceil(bi)} s`);else if(rn.animal){const H=rn.animal;wi.set(H.x,H.kind==="cow"?2.25:H.kind==="pig"?1.3:1.5,H.z),H.kind==="cow"?H.timer<=0?wt='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':(Zt=!0,wt=`🥛 Leche lista en ${Math.ceil(H.timer)} s`):H.kind==="pig"?H.timer<=0?wt='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':(Zt=!0,wt=`🐷 Trufa lista en ${Math.ceil(H.timer)} s`):H.timer<=0?wt='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':(Zt=!0,wt=`🧶 Lana lista en ${Math.ceil(H.timer)} s`)}else rn.kind==="pond"?(wi.set(Ot.x,.5,Ot.z),Ot.state==="idle"?wt="<kbd>E</kbd>Pescar en el estanque 🎣":Ot.state==="cast"?(Zt=!0,wt="🎣 Esperando que pique…"):(qn=!0,wt="<kbd>E</kbd>¡Tira del anzuelo ahora!")):rn.kind==="dog"&&(wi.set(St.x,1.2,St.z),wt="<kbd>E</kbd>Acariciar a Toby 🐶");if(wt){const H=wt+(Zt?"|s":qn?"|a":"|n");H!==zo&&(zo=H,K.innerHTML=wt.replace(/🪙/g,l),K.classList.toggle("soft",Zt),K.classList.toggle("alert",qn),K.style.display="flex");const Oe=pl(wi.x,wi.y,wi.z);K.style.transform=`translate(-50%,-100%) translate(${Oe.x.toFixed(1)}px,${(Oe.y-12).toFixed(1)}px)`}else zo!==""&&(zo="",K.style.display="none");for(const H of ai)H.bubble&&fh(H.bubble,H.x,H.kind==="cow"?2.85:H.kind==="pig"?1.45:2,H.z,!ze&&H.timer<=0&&H.eat<=0);fh(me,-6.2,sn===1?4.8:6.6,-5.9,!ze&&sn<3&&Tn>=cl());for(const H of Ye)H.g.position.x=H.baseX+Math.sin(Bt*H.sp+H.phase)*1.6;for(const H of qf){const Oe=Bt*H.sp+H.ph;H.g.position.set(H.cx+Math.cos(Oe)*H.r+Math.sin(Oe*2.3)*.4,.9+Math.sin(Oe*3)*.25,H.cz+Math.sin(Oe*1.4)*H.r*.7),H.g.rotation.y=Math.sin(Oe)*.6;const _t=Math.sin(Bt*22+H.ph)*.85;H.w1.rotation.z=_t,H.w2.rotation.z=-_t}if(hl-=j,hl<=0){hl=.5;const H=fl.find(Oe=>Oe.life<=0);if(H){const Oe=-6.2+(sn===1?1.7:1.45),_t=sn===1?4.52:6.16;H.m.position.set(Oe+ft(-.08,.08),_t,-6-.85),H.v.set(ft(-.18,.26),ft(.75,1.05),ft(-.06,.1)),H.max=H.life=ft(2,2.8),H.m.visible=!0}}for(const H of fl){if(H.life<=0){H.m.visible&&(H.m.visible=!1);continue}H.life-=j;const Oe=xn(1-H.life/H.max,0,1);H.m.position.addScaledVector(H.v,j),H.m.scale.setScalar(.2+Oe*.85),H.mt.opacity=(1-Oe)*.62,H.life<=0&&(H.m.visible=!1)}for(const H of Wa){if(H.life<=0)continue;if(H.life-=j,H.life<=0){H.mesh.visible=!1;continue}H.v.y-=9.5*j,H.mesh.position.addScaledVector(H.v,j);const Oe=.06;H.mesh.position.y<Oe&&(H.mesh.position.y=Oe,H.v.y*=-.35,H.v.x*=.6,H.v.z*=.6),H.mesh.rotation.x+=H.spin.x*j,H.mesh.rotation.y+=H.spin.y*j,H.mesh.rotation.z+=H.spin.z*j,H.mesh.scale.setScalar(Math.max(.005,H.mesh.scale.x*(1-j*.9)))}for(let H=Pr.length-1;H>=0;H--){const Oe=Pr[H];if(Oe.life-=j,Oe.life<=0){Oe.el.remove(),Pr.splice(H,1);continue}Oe.pos.y+=Oe.vel*j,Oe.vel=Math.max(.25,Oe.vel-j*.9);const _t=pl(Oe.pos.x,Oe.pos.y,Oe.pos.z),Yt=1-Oe.life/Oe.max,Cn=Yt<.16?.55+Yt/.16*.6:1.15-Math.min(.15,(Yt-.16)*.45);Oe.el.style.transform=`translate(-50%,-50%) translate(${_t.x.toFixed(1)}px,${_t.y.toFixed(1)}px) scale(${Cn.toFixed(3)})`,Oe.el.style.opacity=(Yt>.7?xn((1-Yt)/.3,0,1):1).toFixed(2)}if(vs<Ir.length&&Ir[vs].done()){const H=vs===Ir.length-1;vs++,th(),Mn(H?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),un.goal()}}Ha=Math.max(0,Ha-L*3.6),Cr=Math.max(0,Cr-L*2.2),g.style.transform=`scale(${(1+Ha*.16).toFixed(3)}) rotate(${(Math.sin(Bt*55)*Cr*7).toFixed(2)}deg)`,ko=Math.max(0,ko-L*2.5),U.style.transform=`translateX(-50%) scale(${(1+ko*.07).toFixed(3)})`,Va>0&&(Va-=L,I.style.opacity=xn(Va/.35,0,1).toFixed(2))}return{update:k0,state:()=>({coins:Tn,seed:Gs[gs].id,houseLevel:sn,feedReady:bi<=0,plots:le.map(v=>v.state==="empty"?"empty":`${v.crop.id}:${v.state}:${Math.round(xn(v.state==="growing"?v.t/v.crop.grow:1,0,1)*100)}%`),animals:ai.map(v=>`${v.kind}:${v.timer<=0?"ready":Math.ceil(v.timer)}`),eggs:ir.length,player:[Number(Le.x.toFixed(2)),Number(Le.z.toFixed(2))],stats:ti,goal:vs,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:Ot.state,pantry:{...Mi}})}};function ab(s){const e=new Set;s.background instanceof mn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Di&&e.add(t),t instanceof Ca&&t.skeleton&&e.add(t.skeleton),t instanceof Na&&e.add(t),"geometry"in t&&t.geometry instanceof Qt&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Li){e.add(n);for(const i of Object.values(n))i instanceof mn&&e.add(i);if(n instanceof En)for(const{value:i}of Object.values(n.uniforms))i instanceof mn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function cb(s,e,t){const n=new Dp;n.background=new ct(11458026);const i=new Nn(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(p,g){window.addEventListener(p,y=>{l.isConnected&&!l.hidden&&g(y)},{signal:r.signal})}let f;function h(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(p){console.warn(p)}ab(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const p=new wr(16770493,2.3);p.position.set(4,8,3),n.add(new Aa(15004927,11575703,1.8),p)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:h,failed:!1}}catch(p){throw h(),p}}function lb(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>cb(s,i,n.aspect);let a=o(),c=a;const l=new Qe;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function h(){const M=!r();c.hud.hidden!==M&&(c.hud.hidden=M,M&&g());const S=c.scene,C=c.camera;t.background=S.background,t.environment=S.environment,t.fog=S.fog,C.getWorldPosition(n.position),C.getWorldQuaternion(n.quaternion),n.up.copy(C.up),(n.fov!==C.fov||n.zoom!==C.zoom||n.near!==C.near||n.far!==C.far)&&(n.fov=C.fov,n.zoom=C.zoom,n.near=C.near,n.far=C.far,n.updateProjectionMatrix())}function p(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function g(){c.keys.clear(),p()}function y(M){g(),c.scene.removeFromParent(),c.hud.remove(),c=M,l.add(c.scene),i.parentElement.append(c.hud),h()}try{y(a)}catch(M){throw a.dispose(),l.removeFromParent(),M}function m(M){if(M===(c!==a))return;const S=c;y(M?o():a),M||S.dispose(),e.parts.get("game")?.value===R&&e.bridge?.refreshSceneTree()}function d(){const M=c;y(o()),M===a&&(a=c),M.dispose(),e.parts.get("game")?.value===R&&e.bridge?.refreshSceneTree()}function b(M,S){if(!S)return c.keys.delete(M);c.keys.has(M)||(c.keys.add(M),c.pressed.add(M))}function _(M,S){const C=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=M*C,c.pointer.dy+=S*C}function x(M){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const S=i.getBoundingClientRect();!S.width||!S.height||(c.pointer.x=(M.clientX-S.left)*2/S.width-1,c.pointer.y=1-(M.clientY-S.top)*2/S.height)}window.addEventListener("summer:walk",M=>{const S=M.detail;if(!S||S.captured===!1)return g();S.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(S.dx)&&Number.isFinite(S.dy)&&_(S.dx,S.dy),!(typeof S.code!="string"||typeof S.down!="boolean")&&S.code!=="KeyN"&&(S.code==="MouseLeft"&&S.down?c.pressed.add("MouseLeft"):b(S.code,S.down))},{signal:f}),window.addEventListener("keydown",M=>{if(!r()||M.defaultPrevented||M.isComposing||M.metaKey||M.ctrlKey||M.altKey)return;const S=M.target===window?document.activeElement:M.target;if(!(S!==i&&S!==document.body&&S!==document.documentElement)){if(M.code==="Tab"||M.code==="Escape")return g();M.repeat||M.code==="KeyN"||(b(M.code,!0),(M.code==="Space"||M.code.startsWith("Arrow"))&&M.preventDefault())}},{signal:f}),window.addEventListener("keyup",M=>b(M.code,!1),{signal:f}),window.addEventListener("pointerdown",M=>{M.target!==i||M.button!==0||!r()||(x(M),b("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",M=>{M.target!==i||!r()||(x(M),_(M.movementX,M.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",M=>{M.button===0&&b("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",g,{signal:f,capture:!0}),window.addEventListener("blur",g,{signal:f}),window.addEventListener("focusin",M=>{M.target!==i&&g()},{signal:f}),window.addEventListener("summer:restart",d,{signal:f}),window.addEventListener("summer:settings",M=>{M.detail?.typing&&g()},{signal:f}),window.addEventListener("summer:scene",M=>{M.detail||g()},{signal:f}),document.addEventListener("visibilitychange",g,{signal:f});const R={collision:!1,testing:()=>c!==a,setMode:m,restart:d,update(M){c.pressed.has("KeyR")&&d(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(M)}catch(S){throw c.failed=!0,S}finally{p()}h()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(M){M.live!==void 0&&a.api.restore?.(M.live),M.test&&(y(o()),M.run!==void 0&&c.api.restore?.(M.run));for(const S of M.held??[])c.keys.add(S);c.pointer.x=M.x??0,c.pointer.y=M.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return R}const{cos:qs,sin:$n,exp:Qr,hypot:Uf}=Math,ra=Vn.smoothstep;function r0(s,e){return Uf((s+14)/24,(e+20)/13)+.027*$n(s*.45)*qs(e*.32)}function ub(s,e){const t=Uf(s,e),n=24*Qr(-(((s-51)/34)**2+((e+68)/28)**2))+27*Qr(-(((s+75)/42)**2+((e+82)/36)**2))+12*Qr(-(((s-74)/36)**2+((e+12)/26)**2))+18*Qr(-(((s+57)/28)**2+((e-14)/42)**2))+9*Qr(-(((s+1)/24)**2+((e+99)/17)**2)),i=$n(s*.083+e*.017)*qs(e*.098)+.54*$n(s*.21+e*.056)+.31*$n(e*.17),r=(.22*$n(s*.31+e*.19)+.11*$n(e*.4)+ra(t,18,90)*(4.9+2.4*i)+n)*ra(t,1,9),o=2.55*Qr(-((s/11)**2+((e-1)/6.9)**2)),a=r0(s,e),c=2.9*(1-ra(a,.64,1.13)),l=(5.6+.45*i)*(1-ra(a,.12,.86));return(r+o)*ra(a,.91,1.3)-c-l}function fb(s,e){const t=new Qe;t.name="Valley",s.add(t),s.fog=new Qs(13097706,26,167);const n=new wr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new Aa(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=cp,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new Rf;function r(ee,w=!0){const _e=i.load("./summer/"+ee+".png");return _e.wrapS=_e.wrapT=as,_e.anisotropy=4,w&&(_e.colorSpace=vn),_e.repeat.set(72,72),_e}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new Ls(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),h=new ct,p=ee=>ee*(.4+.6*Math.abs(ee/180));for(let ee=0;ee<u.count;ee++){const w=p(u.getX(ee)),_e=p(u.getZ(ee)),F=ub(w,_e);u.setXYZ(ee,w,F,_e),l.attributes.uv.setXY(ee,w/360,_e/360);const Fe=.5+.23*$n(w*.34+$n(_e*.54))+.22*qs(_e*.41+w*.19)+.1*$n(w*1.6+_e*.83);h.setRGB(.62+.7*Fe,1.13+.32*Fe,.38+.19*Fe),h.multiplyScalar(.95+.13*$n(w*.19+qs(_e*.21))+.12*$n(_e*.092+w*.14)),h.toArray(f,3*ee)}const g=ee=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(ee)*Math.abs(ee)*256/360/(.2+Math.sqrt(.04+Math.abs(ee)/300)))));function y(ee,w){const _e=g(ee)+g(w)*257,F=(ee-u.getX(_e))/(u.getX(_e+1)-u.getX(_e)),Fe=(w-u.getZ(_e))/(u.getZ(_e+257)-u.getZ(_e));return F+Fe<=1?u.getY(_e)*(1-F-Fe)+u.getY(_e+1)*F+u.getY(_e+257)*Fe:u.getY(_e+258)*(F+Fe-1)+u.getY(_e+1)*(1-Fe)+u.getY(_e+257)*(1-F)}l.setAttribute("color",new cn(f,3)),l.computeVertexNormals();const m=new Pn({map:o,roughness:1,vertexColors:!0});m.onBeforeCompile=ee=>{ee.uniforms.reliefMap={value:a},ee.uniforms.rockMap={value:c},ee.vertexShader=`varying vec3 landPos; varying float slope;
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
      `)};const d=new rt(l,m);d.receiveShadow=!0,d.name="Meadow",t.add(d);let b=1277;const _=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,x=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],R=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],M=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],S=[[-8,-7,.86],[12,-13,1.2]],C=[];for(let ee=0;ee<135;ee++){const w=_()*Math.PI*2,_e=32+_()*79,F=_e*$n(w),Fe=_e*qs(w);if(r0(F,Fe)<1.15||Math.abs(F)<14&&Fe<0)continue;const He=F>13&&Fe<0||F<-47?R:x;ee<58?He.push([F,Fe,3+_()*6]):M.push([F,Fe,.5+_()*2.6]),ee%4===0&&S.push([F+2,Fe+1,1.2+_()])}for(const ee of[.41,1.72,2.35,3.81,5.74])for(let w=0;w<12;w++){const _e=ee+_()*.115;C.push([-14+23.4*qs(_e),-20+12.6*$n(_e),.4+_()*.67])}const A=Array.from({length:8},(ee,w)=>[qs(w*Math.PI/8),$n(w*Math.PI/8)]);function T(ee,w,_e){const F=ee==="rock_c",Fe=ee==="broad_a",He=_e.max.y-_e.min.y,E=_e.getCenter(new z),we=new Sn,B=[],ce=new z;for(const Ie of w){if(Ie.material.alphaTest)continue;const ye=Ie.geometry.attributes.position;for(let Ye=0;Ye<ye.count;Ye++)ce.fromBufferAttribute(ye,Ye).applyMatrix4(Ie.matrixWorld),!F&&ce.y<=_e.min.y+.125*He&&we.expandByPoint(ce),(F||ce.y<=_e.min.y+He*(Fe?.36:.155))&&B.push(ce.clone())}we.isEmpty()?E.y=_e.min.y:(we.getCenter(E),E.y=we.min.y);const de=A.map(([Ie,ye])=>{let Ye=1/0,ne=-1/0;for(const P of B){const J=P.x-E.x,ue=P.z-E.z;if(!F&&!Fe&&J*J+ue*ue>(.05*He)**2)continue;const Ee=J*Ie+ue*ye;Ye=Math.min(Ye,Ee),ne=Math.max(ne,Ee)}const D=He*.016;return[Ie,ye,Math.min(Ye,-D),Math.max(ne,D)]});return{center:E,outline:de}}const U=new Map,I=(ee,w)=>ee*256+w,N=6;function k(ee){const{x:w,z:_e,r:F}=ee,Fe=F+5;for(let He=Math.floor((w-Fe)/N);He<=Math.floor((w+Fe)/N);He++)for(let E=Math.floor((_e-Fe)/N);E<=Math.floor((_e+Fe)/N);E++){const we=I(He,E),B=U.get(we);B?B.push(ee):U.set(we,[ee])}}const W=(ee,w)=>U.get(I(Math.floor(ee/N),Math.floor(w/N)));function G(ee,w,_e=-1/0,F){const Fe=W(ee,w);if(!Fe)return!1;for(const He of Fe){if(_e>=He.top)continue;const E=ee-He.x,we=w-He.z;if(E*E+we*we>(He.r+.28)**2)continue;let B=!0;for(const[ce,de,Ie,ye]of He.planes){const Ye=E*ce+we*de;if(Ye<Ie-.28||Ye>ye+.28){B=!1;break}}if(B)return!0}return!1}function Z(ee,w,_e,F,Fe=!1){const He=W(ee,w);if(!He)return!0;for(const{x:E,z:we,r:B}of He){const ce=E-ee,de=we-w;if(Fe){if(ce*ce+de*de<(B+.75)**2)return!1}else if(Math.abs(ce*F-de*_e)<3.2+B&&Math.abs(ce*_e+de*F-.4)<3.1+B)return!1}return!0}const K=[],ie=new z,fe=[];function me(ee){if(!(ie.distanceToSquared(ee)<4)){ie.copy(ee);for(const w of fe)w()}}const Re=new n0;let ke=!1;const se=new Set;function ge(ee,w){const _e=w.map(()=>_()*Math.PI*2);Re.load("./summer/"+ee+".glb",({scene:F})=>{F.updateMatrixWorld(!0);const Fe=[],He=[],E=new Sn;if(F.traverse(ne=>{if(!(ne instanceof rt))return;const D=ne.material;if(ke){ne.geometry.dispose(),D.map?.dispose(),D.dispose();return}if(se.add(D),ne.parent?.name==="lod1"||ne.name==="lod1"){He.push(ne);return}Fe.push(ne),E.expandByObject(ne)}),ke||E.isEmpty())return;const we=T(ee,Fe,E),B=w.map(([ne,D,P],J)=>{const ue=P/(E.max.y-E.min.y),Ee=_e[J],Me=$n(Ee),ze=qs(Ee),Be=ee==="rock_c",ve=ee==="cattails",Ve=y(ne,D)-P*(Be?.43:ve?.083:.038),$=new nn;if($.scale.setScalar(ue),$.rotation.y=Ee,$.position.set(ne,Ve-we.center.y*ue,D),$.translateX(-we.center.x*ue),$.translateZ(-we.center.z*ue),$.updateMatrix(),!ve){const he=we.outline.map(([Ce,Ue,qe,X])=>[Ce*ze+Ue*Me,Ue*ze-Ce*Me,qe*ue,X*ue]),V=Ce=>Math.max(-he[Ce][2],he[Ce][3]),Q=Uf(V(0),V(4)),re=Ve+(E.max.y-we.center.y)*ue;if(k({x:ne,z:D,r:Q,top:re,planes:he}),Be||ee==="broad_a"||ee==="fir_c"){const Ce=Q+.42;K.push(new Sn(new z(ne-Ce,Ve-.42,D-Ce),new z(ne+Ce,re+.42,D+Ce)))}}return $.matrix}),ce=new ht,de=new Uint8Array(w.length);function Ie(ne,D){const P=ne.material;P.alphaTest&&(P.alphaTest=.65,P.alphaToCoverage=!1,P.color.setRGB(.46,.66,.31),P.metalness=0,P.roughness=1);const J=new Di(ne.geometry,P,w.length);return J.name=ee,J.castShadow=J.receiveShadow=!0,t.add(J),()=>{J.count=0;for(let ue=0;ue<B.length;ue++)de[ue]===D&&J.setMatrixAt(J.count++,ce.multiplyMatrices(B[ue],ne.matrixWorld));J.visible=J.count>0,J.instanceMatrix.needsUpdate=!0,J.computeBoundingSphere()}}const ye=[...Fe.map(ne=>Ie(ne,0)),...He.map(ne=>Ie(ne,1))];function Ye(ne=!1){let D=ne;if(He.length)for(let P=0;P<w.length;P++){const[J,ue,Ee]=w[P],Me=Vn.clamp(Ee*6,24,46)+(de[P]?-3:3),ze=(J-ie.x)**2+(ue-ie.z)**2>Me*Me?1:0;ze!==de[P]&&(de[P]=ze,D=!0)}if(D)for(const P of ye)P()}Ye(!0),He.length&&fe.push(Ye),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return ge("broad_a",x),ge("fir_c",R),ge("rock_c",M),ge("bush_a",S),ge("cattails",C),{ground:y,blocks:G,clearSite:Z,avoidance:K,update:me,dispose(){ke=!0,s.remove(t),n.shadow.dispose(),t.traverse(ee=>{ee instanceof rt&&ee.geometry.dispose(),ee instanceof Di&&ee.dispose()});for(const ee of se){for(const w of Object.values(ee))w instanceof mn&&w.dispose();ee.dispose()}for(const ee of[m,o,a,c])ee.dispose()}}}function hb(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new _f(e,256,256,Xc);t.wrapS=t.wrapT=as,t.magFilter=t.minFilter=si,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let h=i-o,p=r-a;h=h*h*(3-2*h),p=p*p*(3-2*p);const g=e[c+u]+h*(e[l+u]-e[c+u]),y=e[c+f]+h*(e[l+f]-e[c+f]);return(g+p*(y-g))/127.5-1}return{tile:t,noise:n}}function db(s){const n=new Qt,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let h=0;h<896;h++){const p=h*Math.PI*2/896,g=a(p),y=-o(p),m=.86+.14*o(p*3)-c(a(5*p-.42+.46*a(p*9)))*.38,d=1+.21*a(7*p-.6)+.14*a(18*p);for(let b=0;b<=82;b++){const _=175+3.55*b,x=g*_,R=y*_,M=x+s(x*.014,R*.014)*11,S=R+s(R*.011,x*.011)*14;let C=0;for(let G=0,Z=.016,K=1;G<5;G++,Z*=2.14,K*=.48)C+=(.39-c(s(M*Z+3.6*G,S*Z+37)))*K;const A=36*d*f(-(((_-246)/45)**2)),T=122*m*f(-(((_-368)/61)**2)),U=u(1,b/10),I=(l(A,T)*(1+C*.41)+C*14)*U-8*(1-U)-48*l(0,1-b*.5),N=h*83+b;if(i[N*3]=x,i[N*3+1]=I,i[N*3+2]=R,b===82)continue;const k=(h+1)%896*83+b,W=(h*82+b)*6;r[W]=N,r[W+1]=k,r[W+2]=k+1,r[W+3]=k+1,r[W+4]=N+1,r[W+5]=N}}return n.setAttribute("position",new cn(i,3)),n.setIndex(new cn(r,1)),n.computeVertexNormals(),n}const pb=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,o0=`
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
`,mb=o0+`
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
`,gb=o0+`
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
`;function xb(s){const{tile:e,noise:t}=hb(),n={value:0};function i(a){return new En({uniforms:{field:{value:e},time:n},vertexShader:pb,fragmentShader:a})}const r=new rt(new Ao(900,36,18),i(mb));r.material.side=Zn,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new rt(db(t),i(gb));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const gr=-.75;function vb(s,e,t){const n=new Nn,i=new er(640,384,{type:e.extensions.has("EXT_color_buffer_float")?Eo:cs}),r=new ht,o={value:0},a={value:new z(0,0,-100)},c={value:0},l=new En({uniforms:{glitterTint:{value:new ct(16777215)},lakeTint:{value:new ct(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:gi,forceSinglePass:!0,vertexShader:`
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
    `}),u=new rt(new Ls(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,gr,-20),s.add(u);const f=_b(s,o,a),h=new z;let p=!1,g=-1;const y=new ht,m=new z,d=new z,b=new ht,_=new Sn().setFromObject(u),x=new ht,R=new Xs,M=new kt,S=new kt,C=new z,A=new z(0,1,0),T=new qc;let U=-1/0;function I(N){o.value=N,t.updateWorldMatrix(!0,!1);const k=h.x,W=h.z;h.setFromMatrixPosition(t.matrixWorld);const G=Math.max(.001,N-g),Z=Math.hypot(h.x-k,h.z-W)/G,K=gr-h.y,ie=u.visible&&Math.abs(h.x+14)<28&&Math.abs(h.z+20)<17,fe=ie&&K>0;ie&&p!==fe&&g>=0&&Z<30&&a.value.set(h.x,h.z,N);const me=ie&&K>-.56&&K<.7&&Z<30;if(c.value=Vn.damp(c.value,me?Math.min(Z*.42,1):0,4,G),g=N,p=fe,f.update(fe?K:0),!u.visible||fe){U=-1/0;return}const Re=t.matrixWorld,ke=t.projectionMatrix;if(N>=U&&!e.shadowMap.needsUpdate&&x.equals(ke)){const _e=N-U;if(_e<.2&&y.equals(Re)||_e<1/30-.001&&h.distanceToSquared(m)<1&&C.setFromMatrixColumn(Re,2).dot(d)>.993)return}if(T.setFromProjectionMatrix(b.multiplyMatrices(ke,t.matrixWorldInverse)),!T.intersectsBox(_))return;n.position.copy(h),n.position.y=2*gr-n.position.y,n.up.setFromMatrixColumn(Re,1).reflect(A).negate(),C.setFromMatrixColumn(Re,2).negate().reflect(A),n.lookAt(C.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(ke),R.set(A,-gr).applyMatrix4(n.matrixWorldInverse),M.set(R.normal.x,R.normal.y,R.normal.z,R.constant),S.set(Math.sign(M.x),Math.sign(M.y),1,1).applyMatrix4(t.projectionMatrixInverse);const se=M.dot(S);if(se<=1e-4)return;M.multiplyScalar(2/se);const ge=n.projectionMatrix.elements;ge[2]=M.x,ge[6]=M.y,ge[10]=M.z+1,ge[14]=M.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const ee=e.getRenderTarget(),w=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),y.copy(Re),x.copy(ke),m.copy(h),d.setFromMatrixColumn(Re,2),r.multiplyMatrices(ke,n.matrixWorldInverse),U=N}finally{e.setRenderTarget(ee),e.shadowMap.autoUpdate=w,u.visible=!0}}return{level:gr,update:I,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function _b(s,e,t){const n=new Qe;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:gr}},transparent:!0,depthWrite:!1,blending:_a},o=new Qs(1669245,.2,20);o.name="Water";const a=new ct(1669245),c=new ct(405582);let l=null;const u=new En({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `});let f;const h=new En({...r,vertexShader:`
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
    `}),p=new Di(new Ii(.48,1.05,10,12,1,!0),h,48);let g=145;const y=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,m=new ht;for(let M=0;M<p.count;M++){const S=y()*Math.PI*2,C=Math.sqrt(y()),A=.25+y()*1.25;p.setMatrixAt(M,m.makeScale(A,1,A).setPosition(-15+22*C*Math.cos(S),gr-5,-23+12*C*Math.sin(S)))}p.frustumCulled=!1,n.add(p);const d=new Qt,b=new Float32Array(720*3);for(let M=0;M<b.length;M++)b[M]=y();d.setAttribute("position",new cn(b,3));const _=new En({...r,vertexShader:`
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
    `}),x=new wf(d,_);x.frustumCulled=!1,n.add(x);function R(M){if(M<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,M/7.2)),o.far=Math.max(10,20-M*1.65),n.visible=!0;const S=s.getObjectByName("Meadow");S instanceof rt?(f||(f=new rt(S.geometry,u),n.add(f)),f.geometry=S.geometry,f.visible=S.visible):f&&(f.visible=!1)}return{update:R,dispose(){R(0),n.removeFromParent(),p.dispose(),p.geometry.dispose(),d.dispose();for(const M of[u,h,_])M.dispose()}}}const So=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},Kd={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},yb=Vn.clamp,$d=s=>s.toFixed(2)+"s";function Mb(s,e,t,n,i,r){const o=new Qe;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new La(.24),c=new Ia(.95,1,48).rotateX(-Math.PI/2),l=new _n({color:16772523,toneMapped:!1}),u=new _n({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:gi}),f=document.createElement("canvas");f.width=f.height=64;const h=f.getContext("2d"),p=h.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,245,187,.95)"),p.addColorStop(.27,"rgba(255,188,88,.63)"),p.addColorStop(1,"rgba(255,145,40,0)"),h.fillStyle=p,h.fillRect(0,0,64,64);const g=new $u(f);g.colorSpace=vn;const y=new Np({map:g,depthWrite:!1,blending:_a,toneMapped:!1}),m=[1,.52].map(ce=>{const de=new Qe,Ie=new rt(a,l);Ie.scale.set(ce,ce*1.48,ce);const ye=new gg(y),Ye=new rt(c,u);return Ye.position.y=.07,Ye.visible=ce===1,de.add(Ie,ye,Ye),de.visible=!1,o.add(de),{beacon:de,jewel:Ie,glow:ye,ring:Ye,size:ce}}),d=new rt(a,l);d.scale.set(.7,1.15,.7),d.visible=!1,o.add(d);const b=new Di(a,l,14),_=new nn;b.frustumCulled=!1,b.visible=!1,o.add(b);let x=1;function R(ce){if(b.visible){if(x+=ce,x>=.64){b.visible=!1;return}for(let de=0;de<b.count;de++){const Ie=de*2.4,ye=(.36+2.2*x)*(.86+.26*Math.sin(de));_.position.set(Math.cos(Ie)*ye,.85+x*(3.4+Math.sin(de*5))-7*x*x,Math.sin(Ie)*ye),_.rotation.set(x*5,Ie,x*3),_.scale.setScalar((.64-x)*.46),_.updateMatrix(),b.setMatrixAt(de,_.matrix)}b.instanceMatrix.needsUpdate=!0}}const M=document.createElement("div");M.hidden=!0,M.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(M);function S(ce,de="#ffe3a4"){M.hidden!==!ce&&(M.hidden=!ce),M.textContent!==ce&&(M.textContent=ce),M.dataset.accent!==de&&(M.dataset.accent=de,M.style.color=de)}let C="ready",A="sprint",T=!0,U=34,I=U,N=0,k=0,W=0,G=0,Z=0,K=!1,ie=0,fe=!1,me=0;const Re=()=>"summer.rowing.v1."+A;function ke(){try{const ce=Number(So.getItem(Re()));ie=ce>0&&ce<=120?ce:0}catch{ie=0}}ke();function se(){C==="rowing"&&i?.finishChallenge(),C="ready",I=U,k=N=G=W=Z=me=0,K=fe=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),m.forEach(ce=>{ce.beacon.visible=!1}),b.visible=d.visible=!1,M.hidden=!0}function ge(ce){const de=ce&&typeof ce=="object"?ce:void 0,Ie=de?.route==="slalom"||de?.route==="circuit"?de.route:"sprint",ye=de?.seconds,Ye=typeof ye=="number"&&Number.isFinite(ye)?yb(ye,3,120):34;(A!==Ie||T!==(ce!==!1))&&(A=Ie,T=ce!==!1,se(),ke()),Ye!==U&&(I=Math.max(0,I+Ye-U),U=Ye)}function ee(){C="rowing",e.setAttribute("data-rowing",""),k=N=W=0,I=U,n.setSparkBoost(0),i?.startChallenge()}function w(ce){const de=r?.location();return T&&!!de&&n.available()&&!n.isAboard()&&!n.canBoard(ce)&&ce.y>=t-.3&&ce.distanceToSquared(de)<=3.5**2}function _e(ce){return C==="rowing"||!w(ce)?!1:(ee(),Z=3,!0)}function F(ce){if(C=ce,e.removeAttribute("data-rowing"),G=6,i?.finishChallenge(),K=ce==="success"&&N>0&&(!ie||N<ie),K){ie=N;try{So.setItem(Re(),String(ie))}catch{}}ce==="timeout"&&n.setSparkBoost(0)}const Fe=new AbortController,{signal:He}=Fe;function E(){if(!(!T||!n.available()||!n.isAboard())){if(!n.relaunch()){me=2;return}se()}}window.addEventListener("summer:restart",se,{signal:He}),window.addEventListener("keydown",ce=>{ce.code!=="KeyR"||ce.repeat||ce.isComposing||ce.ctrlKey||ce.altKey||ce.metaKey||ce.defaultPrevented||ce.target instanceof HTMLElement&&ce.target.matches("input,textarea,[contenteditable=true]")||E()},{signal:He}),window.addEventListener("summer:walk",ce=>{const de=ce.detail;de?.code==="KeyR"&&de.down&&de.captured!==!1&&E()},{signal:He});function we(ce,de,Ie,ye,Ye){if(ge(Ye),!T)return;const ne=n.isAboard(),D=n.available()&&!document.hidden;ne&&!fe&&(Z=4),e.hasAttribute("data-rowing")!==(C==="rowing")&&e.toggleAttribute("data-rowing",C==="rowing"),fe=ne,C==="rowing"&&i?.syncChallenge?.(1-I/U);const P=!!Ye&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),J=D?de:0,ue=D&&w(ye),Ee=r?.location(),Me=!ne&&(C==="rowing"||P),ze=Me||!Ee;d.visible=!ne&&!n.canBoard(ye)&&(Me||D&&(!!Ee||ye.z<-3)),d.visible&&(ze?d.position.fromArray(n.state().position):d.position.copy(Ee),d.position.y+=(ze?1.36:2.15)+.12*Math.sin(ce*3),d.rotation.y=ce*2);const Be=Kd[A],ve=Be[k];if(Z=Math.max(0,Z-J),me=Math.max(0,me-J),W=Math.max(0,W-J),C==="rowing"&&(I=Math.max(0,I-J),k>0&&(N+=J),I||F("timeout")),D&&ne&&ve&&(C==="ready"||C==="rowing")&&Math.hypot(ye.x-ve[0],ye.z-ve[1])<1.55){C==="ready"&&ee(),k++,W=.75,n.setSparkBoost(Math.min(k,4)*.75);const Ve=k===Be.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:k,final:Ve}})),b.position.set(ve[0],t,ve[1]),b.visible=!0,x=0,Ve&&F("success")}if(R(de),m.forEach(({beacon:Ve,jewel:$,glow:he,ring:V,size:Q},re)=>{const Ce=Be[k+re];if(Ve.visible=!!Ce&&(C==="ready"&&(ne||P)||C==="rowing"),!Ve.visible)return;Ve.position.set(Ce[0],t,Ce[1]);const Ue=Math.sin(ce*4+re*1.5);$.position.y=he.position.y=1.12+.16*Ue,$.rotation.set(.23*Math.sin(ce),ce*2,0),he.scale.setScalar((2.3+.25*Ue)*Q),V.scale.setScalar(1.39+.13*Ue)}),!D){M.hidden=!0;return}if(me)return S("Clear the launch spot to retry","#ffc1a5");if(C==="success"||C==="timeout")if(G-=de,G<=0)se();else{const Ve=ne?"   ·   R to retry":ue?"   ·   E to retry":"";return C==="timeout"?S("Time’s up"+Ve,"#ffc1a5"):S((K?"Personal best   ":"Finished   ")+$d(N)+Ve,"#baffcf")}if(C==="rowing"){let Ve="";if(!ne)Ve=n.canBoard(ye)?"":"Reach the boat";else{const[$,he]=Be[k],V=n.state().heading,Q=Math.atan2(ye.x-$,ye.z-he)-V,re=Math.atan2(Math.sin(Q),Math.cos(Q));Ve=Math.abs(re)>.51?re>0?"← Left":"Right →":W?"Boost":""}return S([k+" / "+Be.length,Math.ceil(I)+"s",Ve].filter(Boolean).join("   ·   "),I<=6?"#ffc1a5":"#ffe3a4")}if(ue)return S("E   ·   Start the rowing challenge");if(ne&&Z)return S("Row through the gold spark"+(ie?"   ·   Best "+$d(ie):""));S("")}function B(){return{phase:C,route:A,seconds:U,remaining:I,elapsed:N,collected:k,feedback:W,resultTime:G,showIntro:Z,wasAboard:fe,record:K}}return{collision:!1,talk:_e,update:we,reset:se,snapshot:B,state:()=>({phase:C,route:A,enabled:T,collected:k,total:Kd[A].length,remaining:I,elapsed:N,best:ie}),restore(ce){C=ce.phase,A=ce.route??"sprint",U=ce.seconds??34,I=ce.remaining??U,N=ce.elapsed??0,k=ce.collected,W=ce.feedback,G=ce.resultTime,Z=ce.showIntro,fe=ce.wasAboard??n.isAboard(),K=ce.record??!1,ke(),b.visible=d.visible=!1,m.forEach(de=>{de.beacon.visible=!1}),e.toggleAttribute("data-rowing",C==="rowing"),C==="rowing"?(i?.syncChallenge?.(1-I/U),n.setSparkBoost(Math.min(k,4)*.75)):i?.finishChallenge()},dispose(){Fe.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),M.remove(),b.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),y.dispose(),g.dispose()}}}const Ff={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},iu=["base","walls","wood","roof"],bb=new Rf;function wb(s){const[e,t,n]=Ff[s],i=new kt(1,1,1,0),r=new ct(t);let o=2;function a(u){const f=bb.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=vn),f.wrapS=f.wrapT=as,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const Zd=new Map;function Ra(s){const e=Zd.get(s)??wb(s);return Zd.set(s,e),e}function Sb(s,e=16777215){const t=Ra(s),n=new Pn({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new Ke(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Ct.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const Oc={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function Eb(){Oc.cottage.forEach(Ra);const s=setTimeout(()=>Object.keys(Ff).forEach(Ra),1200);return()=>clearTimeout(s)}const su=new WeakMap;function Tb(s,e="cottage",t,n){const r=(Object.hasOwn(Oc,e)?Oc[e]:Oc.cottage).map((c,l)=>{const u=t?.[iu[l]];return Ra(u&&Object.hasOwn(Ff,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=su.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new ct)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[iu[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new kt(c.roughness,c.metal,c.relief,u))}),!su.has(s)&&(su.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";iu.forEach((h,p)=>{l+=`uniform sampler2D base${p}, relief${p};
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
      `)})}const oa=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function Ab(s,e,t,n,i){const r=new Qe;r.name="Rowboat";const o=new z(1.9,e,-12.6),a=1.25;for(let $=0;$<10&&!ye(o.x,o.z,a,!0);$++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=Ra("planks"),u=new Pn({map:c,color:2262916,roughness:.7}),f=new Pn({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),h=new Pn({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),p=new Pn({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),g=new Pn({color:"#e1cc9b",map:c,roughness:.75}),y=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],m=[];for(const[$,he,V,Q]of y)for(const[re,Ce]of oa)m.push(re*$,V+Q*(Math.abs(Ce)/1.86)**2,Ce*he);const d=new Qt,b=[],_=[],x=oa.length,R=[0];for(let $=0;$<x;$++){const[he,V]=oa[$],[Q,re]=oa[($+1)%x];R.push(R[$]+Math.hypot(Q-he,re-V))}const M=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[$,he]of[0,0,4,0,1,1,1,2].entries()){const V=b.length;for(let Q=0;Q<x;Q++){const re=$*x+Q,Ce=$*x+(Q+1)%x;b.push(re,re+x,Ce+x,re,Ce+x,Ce);const Ue=4*R[Q]/R[x],qe=4*R[Q+1]/R[x],X=M[$],Pe=M[$+1];_.push(Ue,X,Ue,Pe,qe,Pe,Ue,X,qe,Pe,qe,X)}d.addGroup(V,b.length-V,he)}for(const[$,he,V]of[[0,-.3,0],[y.length-1,.105,3]]){const Q=m.length/3;m.push(0,he,0);const re=b.length;for(let Ce=0;Ce<x;Ce++){const Ue=$*x+Ce,qe=$*x+(Ce+1)%x;$===0?b.push(Q,Ue,qe):b.push(Q,qe,Ue)}for(const Ce of b.slice(re))_.push(m[3*Ce+2]/1.9,m[3*Ce]/.42);d.addGroup(re,b.length-re,V)}d.setAttribute("position",new zt(m,3)),d.setIndex(b),d.computeVertexNormals();const S=d.toNonIndexed();S.setAttribute("uv",new zt(_,2));const C=[u,f,h,p,g],A=new rt(S,C);A.name="Painted hull",r.add(A);const T=[];function U($,he,V,Q,re,Ce,Ue,qe=r){const X=new Is(re,Ce,Ue),{position:Pe,normal:pe,uv:Ae}=X.attributes,Ge=re>Ue;for(let ot=0;ot<Pe.count;ot++){const bt=Ge?Pe.getX(ot):Pe.getZ(ot),Ht=Ge?Pe.getZ(ot):Pe.getX(ot),Tt=Pe.getY(ot),mt=Math.abs(Ge?pe.getX(ot):pe.getZ(ot))>.5,It=Math.abs(pe.getY(ot))<.5;Ae.setXY(ot,(mt?Ht:bt)/1.8+he*1.7+Q*.48,(It?Tt+Ht:Ht)/.37+he*2.1+Q*.65)}T.push(X);const We=new rt(X,$);We.position.set(he,V,Q),qe.add(We)}for(const[$,he,V]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])U(h,0,.245,$,he,.045,V*.65),U(p,0,.3,$,he,.074,V);for(const[$,he]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])U(f,$,.12,-.015,.148,.033,he);const I=new $c;I.moveTo(.68,-.027),I.lineTo(.91,-.081),I.quadraticCurveTo(1.35,-.13,1.43,-.089),I.quadraticCurveTo(1.48,0,1.43,.089),I.quadraticCurveTo(1.35,.13,.91,.081),I.lineTo(.68,.027),I.closePath();const N=new Pa(I,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),k=new Ii(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const $ of[N,k]){const{position:he,uv:V}=$.attributes;for(let Q=0;Q<he.count;Q++)V.setXY(Q,he.getX(Q)/1.8+.22,$===k?V.getX(Q)*.32:he.getZ(Q)/.37+.25)}const W=[-1,1].map($=>{const he=new Qe;he.name="Oar",he.rotation.order="YXZ";const V=new rt(k,h);return V.position.x=.12,he.add(V,new rt(N,f)),r.add(he),U(h,$*.755,.451,.09,.087,.052,.17),{pivot:he,side:$}}),G=new AbortController,{signal:Z}=G,K=document.createElement("div");K.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",K.hidden=!0,t.append(K),s.add(r);let ie="";function fe($){if($!==ie&&(ie=$,K.hidden=!$,!!$)){K.style.bottom=me?"10px":"54px",K.replaceChildren();for(const he of $.split("|")){const[V,Q]=he.split(":"),re=document.createElement("kbd");re.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",K.childNodes.length&&(re.style.marginLeft="12px"),re.textContent=V,K.append(re,Q)}}}let me=!1,Re=0,ke=0,se=0,ge=0,ee=0,w=!1,_e=!1,F=!1,Fe=!1,He=0,E=0;const we=()=>w&&!_e&&!F&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",$=>{const he=$.detail;_e=!!he?.underwater,F=!!he?.flying},{signal:Z});function B($){return!me&&!F&&!_e&&Math.hypot($.x-r.position.x,$.z-r.position.z)<=2.85&&Math.abs($.y-e)<1.65}function ce($,he){const V=$-r.position.x,Q=he-r.position.z;if(V*V+Q*Q>5)return!1;const re=Math.cos(r.rotation.y),Ce=Math.sin(r.rotation.y),Ue=V*re-Q*Ce,qe=V*Ce+Q*re,X=qe-Vn.clamp(qe,-1.02,.72);return Ue*Ue+X*X<1.07*1.07}const de=new z;function Ie($){if(!me)return!1;let he=!1,V=!1;e:for(let Q=1.32;Q<2.85;Q+=.24)for(let re=0;re<18;re++){const Ce=r.rotation.y+re*Math.PI/9,Ue=r.position.x+Math.cos(Ce)*Q,qe=r.position.z-Math.sin(Ce)*Q,X=n(Ue,qe);if(!(ce(Ue,qe)||X>e+1.1||i(Ue,qe,Math.max(X,e-1.3),1.62))){if(X>=e){$.set(Ue,X,qe),V=!0;break e}he||(de.set(Ue,Math.max(X,e-1.3),qe),he=!0)}}return!V&&!he?!1:(V||$.copy(de),me=!1,t.removeAttribute("data-riding"),Re=ke=ge=ee=0,!0)}function ye($,he,V,Q=!1){const re=Math.sin(V),Ce=Math.cos(V);for(const[Ue,qe]of oa){const X=$+.8*(Ue*Ce+qe*re),Pe=he+.8*(qe*Ce-Ue*re);if(n(X,Pe)>=e-.23||!Q&&i(X,Pe,e-.3,1.6))return!1}return!0}function Ye($){const{position:he,interact:V,throttle:Q,steer:re,dt:Ce}=$;if(w=$.active,Fe=B(he),V&&we()){if(Fe)me=!0,t.setAttribute("data-riding","");else if(me){if(Ie(he))return;He=2}}if(me){if(we()){ee=re,ge=Vn.damp(ge,Math.max(Math.abs(Q),Math.abs(re)*.7),6,Ce);const Ue=(5.4+.55*ke)*ge,qe=se;se+=Ce*(Q<0?-1:1)*Ue;const X=re?Math.PI:2*Math.PI;ge>.28&&Math.floor(qe/X)!==Math.floor(se/X)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:ge})),Re=Vn.damp(Re,Q*(Q<0?2.05:3.8+ke),2.2,Ce);const Pe=r.rotation.y-re*(1.1+Math.abs(Re)*.14)*Ce,pe=r.position.x-Math.sin(Pe)*Re*Ce,Ae=r.position.z-Math.cos(Pe)*Re*Ce;(Math.abs(Re)>.002||re)&&(ye(pe,Ae,Pe)?(r.position.x=pe,r.position.z=Ae,r.rotation.y=Pe,E=0):(Q>0&&(E=1.25),Re=0,re&&ye(r.position.x,r.position.z,Pe)&&(r.rotation.y=Pe)))}else Re=ee=ge=0;return He=Math.max(0,He-Ce),E=Math.max(0,E-Ce),he.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const ne=new Ia(.84,1,18).rotateX(-Math.PI/2),D=new _n({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),P=new Di(ne,D,40);P.frustumCulled=!1,P.count=0,s.add(P);const J=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),ue=new nn;let Ee=0,Me=0,ze=0;function Be($){const he=Vn.clamp($-ze,0,.1);if(ze=$,me&&ge>.15&&$-Me>.064){Me=$;const Q=Math.sin(r.rotation.y),re=Math.cos(r.rotation.y);for(const{pivot:Ce,side:Ue}of W){const qe=Ce.rotation.z<-.29,X=Ue*(qe?1.94:.61),Pe=qe?-.32*Math.sin(se):1.3,pe=J[Ee++%J.length];pe.x=r.position.x+X*re+Pe*Q,pe.z=r.position.z-X*Q+Pe*re,pe.dx=re*Ue*.38+Q*Re*.12,pe.dz=-Q*Ue*.38+re*Re*.12,pe.age=0}}let V=0;for(const Q of J){if(Q.age>=1.2)continue;Q.age+=he;const re=Math.min(1,Q.age/1.2);ue.position.set(Q.x+Q.dx*re,e+.045,Q.z+Q.dz*re),ue.scale.setScalar((.055+re*.72)*(1-re)),ue.updateMatrix(),P.setMatrixAt(V++,ue.matrix)}P.count=V,P.visible=V>0,V&&(P.instanceMatrix.needsUpdate=!0)}function ve(){me=Fe=!1,r.position.copy(o),r.rotation.y=a,Re=ke=ge=se=ee=He=E=0;for(const $ of J)$.age=2;P.count=0,P.visible=!1,t.removeAttribute("data-riding"),fe("")}function Ve(){if(!me||!we())return!1;const $=Math.sin(a),he=Math.cos(a);for(let V=0;V<=8;V++){const Q=o.x-V*.45*$,re=o.z-V*.45*he;if(ye(Q,re,a))return ve(),r.position.set(Q,e,re),me=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",ve,{signal:Z}),{control:Ye,canBoard:B,disembark:Ie,reset:ve,available:we,relaunch:Ve,blocks:($,he,V=e,Q=1.62)=>!me&&V+Q>e-.49&&V<e+.58&&ce($,he),isAboard:()=>me,setSparkBoost($){ke=$},snapshot:()=>({aboard:me,position:r.position.clone(),heading:r.rotation.y,speed:Re,stroke:se,effort:ge,steer:ee,sparkBoost:ke,underwater:_e,flying:F}),restore($){for(const he of J)he.age=2;P.count=0,P.visible=!1,He=E=0,r.position.copy($.position),r.rotation.y=$.heading,t.toggleAttribute("data-riding",$.aboard),{aboard:me,speed:Re,stroke:se,effort:ge,steer:ee,sparkBoost:ke=0,underwater:_e=!1,flying:F=!1}=$},state:()=>({aboard:me,position:r.position.toArray(),heading:r.rotation.y}),update($,he=!1){t.hasAttribute("data-riding")!==me&&t.toggleAttribute("data-riding",me),we()?fe(me?He?"S:Back into open water":E?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(he||t.clientWidth<410?"":"|Tab:Chat"):Fe?"E:Board rowboat":""):fe(""),r.position.y=e+.025*Math.sin($*1.35),r.rotation.x=.017*Math.sin($*1.1+.4),r.rotation.z=.024*Math.sin($*1.48)-(me?ee*ge*.022:0);for(const{pivot:V,side:Q}of W)if(me){const re=se+(Q*ee>0?Math.PI:0);V.position.set(Q*.766,.47,.09),V.rotation.y=(Q<0?Math.PI:0)+Q*Math.sin(re)*ge*.58,V.rotation.z=-.14-Math.cos(re)*ge*.3}else V.position.set(Q*.415,.378,.61),V.rotation.y=Math.PI/2,V.rotation.z=0;Be($)},dispose(){G.abort(),t.removeAttribute("data-riding"),s.remove(r,P),ne.dispose(),D.dispose(),P.dispose(),d.dispose(),K.remove(),S.dispose();for(const $ of T)$.dispose();N.dispose(),k.dispose();for(const $ of C)$.dispose()}}}const Rb=`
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
`,Cb=`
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
`;function Pb(s,e){const t={value:0},n=new En({vertexShader:Rb,fragmentShader:Cb,side:gi,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,h=r()*2*Math.PI,p=Math.cos(h)*f,g=Math.sin(h)*f,y=r(),m=2+Math.floor(r()*6);for(let d=0;d<m;d++){const b=p+r()-.5,_=g+r()-.5,x=e(b,_);x<-.15||Math.hypot(e(b+.2,_)-x,e(b,_+.2)-x)>.095||o.push(b,x-.06,_,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?y:r())}}const a=new y1;a.setAttribute("position",new zt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new I1(new Float32Array(o),8);a.setAttribute("root",new Mr(c,4,0)),a.setAttribute("tilt",new Mr(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new Yi(new z,35);const l=new rt(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const Ac=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],Lb=`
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
`,Ib=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function Db(s,e){const t=e.parentElement,n=new AbortController,i=new kt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function h(R,M,S){const C=s.getObjectByName(R);if(!(C instanceof rt)||r.has(C))return;const A=C.material;if(!(A instanceof En))return;const T=A.fragmentShader,U="#include <colorspace_fragment>";if(!T.includes(S)||!T.includes(U))return;A.uniforms.summerSky={value:i};const I=`uniform vec4 summerSky;
`+T.replace(U,M+`
`+U);A.fragmentShader=I,A.needsUpdate=!0,r.set(C,()=>{A.fragmentShader===I&&(A.fragmentShader=T,delete A.uniforms.summerSky,A.needsUpdate=!0)})}function p(){for(const[R,M]of r)R.parent||(M(),r.delete(R));h("Clouds",Lb,"float cover = smoothstep"),h("High country",Ib,"vec3 mist = mix"),h("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function g(){const R=s.getObjectByName("Valley"),M=R?.children.find(A=>A instanceof wr),S=R?.children.find(A=>A instanceof Aa);if(!(M instanceof wr&&S instanceof Aa))return;const C={lamp:M.color.clone(),power:M.intensity,high:S.color.clone(),low:S.groundColor.clone(),fill:S.intensity};return{group:R,apply(A){const T=Ac[A],U=T.id==="day"?C:T;M.color.set(U.lamp),M.intensity=U.power,S.color.set(U.high),S.groundColor.set(U.low),S.intensity=U.fill}}}let y,m,d;function b(R){if(f&&(p(),y?.group?.parent||(y=g())),s.fog instanceof Qs&&s.fog.name!=="Water"&&s.fog!==m&&(m=s.fog,d={fog:m.color.clone(),near:m.near,far:m.far},c=-1),c===R)return;const M=Ac[R];y?.apply(R);const S=M.id==="day"?d:M;m&&S&&(m.color.set(S.fog),m.near=S.near,m.far=S.far);const C=s.getObjectByName("Lake");if(C instanceof rt&&C.material instanceof En){const A=C.material.uniforms;A.glitterTint?.value.set(M.glitter),A.lakeTint?.value.set(M.water)}i.set(0,0,0,0).setComponent(R,1),c=R}function _(){}const x=R=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(R.child.name)&&(f=!0)};return s.addEventListener("childadded",x),s.addEventListener("childremoved",x),window.addEventListener("blur",_,{signal:n.signal}),window.addEventListener("summer:walk",R=>{const{code:M,down:S,captured:C}=R.detail??{};if(C===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(R,M){o=R;const S=Math.max(0,Ac.findIndex(C=>C.id===M));(S!==a||S===l||performance.now()>u)&&(l=-1),a=S,b(l>=0?l:a)},state:()=>Ac[a].id,dispose(){n.abort(),s.removeEventListener("childadded",x),s.removeEventListener("childremoved",x),c>0&&b(0);for(const R of r.values())R();r.clear()}}}const{sin:ru,cos:Nb,PI:ou,hypot:Ub}=Math,Jd=30;function Fb(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=Qd(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=Qd(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function Qd(s,e,t,n){const i=new Qe;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((ne,D)=>new z(ne,Jd,30-D*21)),o=r.length-1,a=new Pn({color:6903148,flatShading:!0}),c=new Pn({color:8761973,flatShading:!0}),l=new _n({color:16764248}),u=new _n({color:16775900}),f=new _n({color:5893628}),h=new La(1),p=new uo(1,.018,5,40),g=new Ii(1,1.04,.42,12),y=new Ii(1,.5,2.6,12),m=new Qe,d=[4.9,4.8,4.45,4,3.7,3.35];for(const[ne,D]of r.entries()){const P=new Qe,J=d[ne];P.position.copy(D);const ue=new rt(y,a),Ee=new rt(g,c);Ee.position.y=-.21,Ee.scale.set(J,1,J),ue.position.y=-1.72,ue.scale.set(J*1.04,1,J*1.04);const Me=new rt(p,ne===o?l:u);Me.scale.setScalar(J*.89),Me.rotation.x=ou/2,P.add(ue,Ee,Me);for(let ze=0;ze<8;ze++){const Be=ze*ou/4,ve=new rt(h,ze%4===0?f:a);ve.position.set(Nb(Be)*J*.45,-2.5,ru(Be)*J*.45),ve.scale.set(1.24,2+.8*ru(ne*19+ze*4),1.24),P.add(ve)}i.add(P)}const b=new rt(h,l),_=new rt(p,u);b.scale.set(.48,.95,.48),_.scale.setScalar(1.08),m.add(b,_);const x=new rt(p,f);x.rotation.x=ou/2;const R=new rt(new Ii(.044,.024,1,6),f),M=new z(0,1,0),S=new z;i.add(m,x,R),s.add(i);const C=t.parentElement,A=document.createElement("div");A.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",C.append(A);const T=new AbortController,U={signal:T.signal};let I="available",N=!1,k=0,W=0,G,Z=0,K=!1,ie=0,fe=!1;const me="summer.swing.relay.v1";try{ie=Number(So.getItem(me))||0}catch{}const Re=r[0].clone(),ke=Re.clone(),se=Re.clone();let ge=0,ee=0,w=0,_e=0,F=1;const Fe=()=>n.riding()||C.hasAttribute("data-rowing")||C.hasAttribute("data-hand")||C.hasAttribute("data-direction"),He=ne=>ne.toFixed(2)+"s";function E(){if(G){const ne=n.snapshot();n.restore({...G,nativeCapture:ne.nativeCapture,keys:[],playing:ne.playing}),G=void 0}I="available",K=!1,C.removeAttribute("data-swing"),R.visible=!1}function we(){if(I=k===o?"finished":"ready",Z=0,k===o){if(fe=!ie||W<ie,fe){ie=W;try{So.setItem(me,String(ie))}catch{}}return}ke.copy(Re),se.subVectors(r[k+1],ke),F=se.length()/21.5,se.normalize(),m.position.copy(ke).addScaledVector(se,9*F),m.position.y+=7+1.25,x.position.copy(r[k+1]),x.position.y+=.1}function B(){G??=n.snapshot(),k=0,W=0,K=!1,Re.copy(r[0]),C.setAttribute("data-swing",""),we();const ne=n.snapshot(),D=Math.atan2(-se.x,-se.z);n.restore({...ne,yaw:D,targetYaw:D,pitch:-.12,targetPitch:-.12})}function ce(ne,D){if(ne==="KeyQ"&&!D){K=!1;return}if(!(!D||!n.captured()&&!N||Fe())){if(ne==="KeyR"&&G){B();return}ne!=="KeyQ"||K||(I==="available"&&B(),K=!0,I==="ready"&&(I="tethered",ge=ee=_e=Z=0,w=7))}}window.addEventListener("summer:walk",ne=>{const D=ne.detail;D?.captured===!1&&(K=!1),D?.code==="KeyB"&&D.down&&!N&&E(),D?.code&&ce(D.code,D.down)},U),window.addEventListener("keydown",ne=>{!ne.repeat&&!ne.isComposing&&!ne.ctrlKey&&!ne.metaKey&&!ne.altKey&&!ne.defaultPrevented&&!(ne.target instanceof HTMLElement&&ne.target.matches("input,textarea,[contenteditable=true]"))&&ce(ne.code,!0)},U),window.addEventListener("keyup",ne=>ce(ne.code,!1),U),window.addEventListener("blur",()=>{K=!1},U),window.addEventListener("summer:restart",()=>{G=void 0,E(),N&&B()},U);function de(ne){if(Z+=ne,I==="missed"){Z>.53&&(Re.copy(r[k]),we());return}if(I!=="tethered"&&I!=="coasting")return;I==="tethered"&&!K&&(I="coasting",_e+=4.6,w+=1.2);const D=9-ge,P=7-ee,J=Ub(D,P)||.001,ue=(D*w+P*_e)/J,Ee=I==="tethered"&&J>9.4?Math.max(0,65*(J-9.4)-5*ue):0;w+=ne*Ee*D/J,_e+=ne*(Ee*P/J-16),ge+=w*ne;const Me=ee;ee+=_e*ne,Re.copy(ke).addScaledVector(se,ge*F),Re.y+=ee,I==="coasting"&&Me>=0&&ee<=0&&Math.abs(21.5-ge)*F<d[k+1]*.92?(Re.y=Jd,k++,we()):(ee<-7||Z>3.35||ge>27)&&(I="missed",Z=0)}function Ie(ne,D){N!==D&&(N=D,E(),D&&!Fe()&&B()),G&&Fe()&&E();const P=N||n.captured();if(!!G&&P){I!=="finished"&&(k>0||I!=="ready")&&(W+=ne);const ze=Math.ceil(ne*120);for(let Be=0;Be<ze;Be++)de(ne/ze)}if(G){const ze=n.snapshot();n.restore({...ze,position:Re.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const ue=I==="tethered"&&Z>=1.09&&Z<1.87;if(b.rotation.y+=ne*2,m.visible=x.visible=!!G&&I!=="finished",x.scale.setScalar((d[k+1]??1)*(.62+.06*ru(6*Z))),R.visible=I==="tethered",R.visible&&(S.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),R.position.lerpVectors(S,m.position,.5),S.subVectors(m.position,S),R.scale.y=S.length(),R.quaternion.setFromUnitVectors(M,S.normalize()),R.material=ue?l:f),A.hidden=!P||Fe(),A.hidden)return;const Ee=I==="available"?"Hold Q to swing across the sky islands":I==="finished"?(fe?"Personal best  ":"Finished  ")+He(W)+"   ·   R to retry":I==="missed"?"Missed   ·   Back to the last island":I==="tethered"?ue?"Release Q now":Z<1.09?"Hold Q…":"Too late":I==="coasting"?"Coasting":"Hold Q to swing";A.style.color=ue?"#ffe388":"#fff";const Me=G&&I!=="finished"?k+" / "+o+"   ·   "+Ee+"   ·   "+He(W):Ee;A.textContent!==Me&&(A.textContent=Me)}function ye(){if(G)return{home:G,phase:I,index:k,elapsed:W,age:Z,record:fe,horizontal:ge,vertical:ee,vx:w,vy:_e,start:ke.clone(),position:Re.clone()}}function Ye(ne){G=ne.home,k=ne.index,k<o&&(Re.copy(ne.start),we()),Re.copy(ne.position),{phase:I,elapsed:W,age:Z,record:fe,horizontal:ge,vertical:ee,vx:w,vy:_e}=ne,K=!1,C.setAttribute("data-swing",""),Ie(0,!1)}return{save:ye,resume:Ye,state:()=>({phase:I,index:k,total:o,elapsed:W,best:ie}),update:Ie,dispose(){T.abort(),E(),A.remove(),i.removeFromParent();for(const ne of[a,c,l,u,f,h,p,g,y,R.geometry])ne.dispose()}}}const Jt="#613925",Ti="#ac6739",Ys="#356564",ss="#efc58b",mi="#84786c",Gi="#ffebc4",xr="#4d4745",Of="#b54f32",a0=["",Jt,Ti,Ys,ss,mi,Gi,xr,Of];function aa(...s){return[new ct,...s.map((e,t)=>{const n=new ct(a0[t+1]),i=new ct(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const au={cottage:aa(Jt,Ti,Ys,ss,mi,Gi,xr,Of),brick:aa("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:aa("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:aa("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:aa("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},Ob=new Is,{sin:ii,cos:vr,atan2:kc,hypot:ep}=Math,hr=kc(1.84,2.7),is=.72,ho=.35,Ri=s=>.86*(1-s*s/25),c0=.712,ro=1.968,kf=new WeakMap;function kb(s,e,t){const n=kf.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*ii(n.age*11)+.07*ii(n.age*19);else if(!n.phase)return;const o=ii(s.rotation.y),a=vr(s.rotation.y),c=i*a-r*o,l=i*o+r*a-ro,u=c*c+l*l,f=e.y-s.position.y,h=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);h&&!n.phase&&(n.swing=l<0?-1:1),n.open=h;const p=Vn.clamp(n.phase+t*(h?4:-2.1),0,1);if(n.phase===p)return;n.phase=p;const g=n.swing*Math.PI*.5*p*p*(3-2*p);return n.leaves[0].rotation.y=g,n.leaves[1].rotation.y=-g,!0}function zb(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??ho,u=l+o+.13;function f(m,d){const b=Math.max(0,m),_=Math.max(0,d);return b===0&&_===0||b*b+_*_<n*n}if(s==="tower"){if(l>9.42)return!1;const m=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(m+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,Ri(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const m=Math.max(0,Ri(t));return u<m-.39?!1:r!==void 0&&l<m-.06&&u>m-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(is-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const h=i&&kf.get(i);if(!h||l>=2.55)return!1;const p=h.leaves[0].rotation.y,g=c0-a,y=t-ro;return f(Math.abs(g*vr(p)-y*ii(p)-.354)-.35,Math.abs(g*ii(p)+y*vr(p))-.061)}function Bb(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,Ri(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return ho;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(ho+n)*(3.14-t)/.98-n}}function l0(s,e="cottage",t,n=new Pn({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(au,e)?au[e]:au.cottage;return Tb(n,e,t,i),n}function Hb(s,e,t){const n=s.children.find(i=>i instanceof rt&&i.geometry.hasAttribute("finishStyle"));n instanceof rt&&n.material instanceof Pn&&l0(s.name,e,t,n.material)}function Vb(s,e,t,n,i=0,r=0){const o=new Qe;o.name=s;const a=e||Of,c=l0(s,t,n);s==="house"&&(c.shadowSide=os);const l=new Pn({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],h=[],p=[],g=new z,y=new ct,m=new z,d=new qi;function b(I,N,k,W,G,Z=1,K=1,ie=1,fe=0,me=0,Re=1,ke=!1){y.set(N).multiplyScalar(Re);const se=I.attributes.position,ge=s==="bridge"&&N===e,ee=ke?4:[Jt,Ti,Ys,ss].includes(N)||ge?3:N===Gi?2:N===mi||N===xr?1:N==="#98472d"?5:0,w=ge||ke&&e?0:Math.max(0,a0.indexOf(N)),_e=Z>=K&&Z>=ie?0:K>=ie?1:2,F=I instanceof Ii?I.parameters:void 0,Fe=F?Math.PI*(F.radiusTop+F.radiusBottom):0;d.set(0,me,fe,"YZX");const He=new ls().setFromEuler(d);for(let E=0;E<(I.index?.count??se.count);E++){const we=I.index?.getX(E)??E;g.fromBufferAttribute(se,we),g.set(g.x*Z,g.y*K,g.z*ie),m.fromBufferAttribute(I.attributes.normal,we);const B=ee===3&&!F;if(B){const Ie=m.x?0:m.y?1:2,ye=Ie===_e?(_e+1)%3:_e,Ye=g.getComponent(ye),ne=g.getComponent(3-Ie-ye);h.push(Ye+k*.71+G,ne+W*.37+k-G*.23,0)}const ce=ke&&fe&&m.y;if(g.applyQuaternion(He),!B)if(F&&Math.abs(m.y)<.9999)h.push(I.attributes.uv.getX(we),g.y+W,Fe);else if(ce){const Ie=Math.abs(g.x+k)*vr(hr)+(4.9-g.y-W)*ii(hr);h.push(g.z+G,-Ie*.325/.34,0)}else{m.applyQuaternion(He);const Ie=Math.abs(m.y)>.65,ye=Ie||Math.abs(m.z)>Math.abs(m.x)?g.x+k:g.z+G;h.push(ye,Ie?g.z+G:g.y+W,0)}p.push(ee,w),u.push(g.x+k,g.y+W,g.z+G);let de=1;if(s==="house"){const Ie=g.y+W;if(ee===2&&(de-=.2*Math.max(0,1-Math.abs(Ie-2.91)*1.7)),Ie<=.38&&ee>0&&ee<4){const ye=Math.max(Math.abs(g.x+k)/2.57,Math.abs(g.z+G)/1.98);de-=.23*Math.min(1,Math.max(0,ye-.5)*2)}}f.push(y.r*de,y.g*de,y.b*de)}}function _(I,N,k,W,G,Z,K,ie=0,fe=0,me=1,Re=!1){b(Ob,I,N,k,W,G,Z,K,ie,fe,me,Re)}function x(I,N=c){const k=new Qt;k.setAttribute("position",new zt(u,3)),k.setAttribute("color",new zt(f,3)),N===c&&(k.setAttribute("finishUv",new zt(h,3)),k.setAttribute("finishStyle",new zt(p,2))),k.computeVertexNormals(),k.computeBoundingBox();const W=new rt(k,N);return k.boundingBox.getCenter(W.position),k.center(),W.name=I,W.castShadow=W.receiveShadow=N===c,o.add(W),u.length=f.length=0,h.length=p.length=0,W}if(s==="bridge"){const I=Math.max(.32,i+.22);for(const N of[-5,5])_(mi,0,.025-I/2,N,2.96,I,.78);x("Stone abutments");for(const N of[-1.13,1.13])for(let k=-5;k<5;k++){const W=Ri(k+1)-Ri(k);_(Jt,N,Ri(k+.5)-.18,k+.5,ep(1,W)+.04,.34,.23,kc(W,1),-Math.PI/2)}x("Arched supports");for(let N=0;N<4;N++){for(let k=0;k<8;k++){const W=-5+(N*8+k+.5)*10/32;_(e||Ti,0,Ri(W)+.05,W,.304,.12,2.72,kc(-1.72*W,25),-Math.PI/2,.95+.11*ii(k*8))}x("Deck "+(N+1))}for(const N of[-1.22,1.22]){for(let k=-5;k<=5;k+=2){if(_(Jt,N,Ri(k)+.51,k,.15,1.18,.15),_(ss,N,Ri(k)+1.1,k,.2,.07,.2),k===5)continue;const W=Ri(k+2)-Ri(k);for(const G of[.47,.96])_(Ti,N,Ri(k)+W*.5+G,k+1,ep(2,W),.1,.12,kc(W,2),-Math.PI/2)}x("Handrail")}return o}if(s==="tower"){let I=function(k,W,G,Z,K,ie=!1){b(new Ii(Math.max(.01,Z),G,K,16,1,!1,Math.PI),k,0,W,0,1,1,1,0,0,1,ie)};const N=Math.max(1,i+.95);I(mi,.7-N/2,2.45,2.12,N),I(xr,.7,2.16,2.16,.18),x("Stone footing"),I(Gi,2.05,2.05,1.85,2.6),_(Jt,0,1.25,2,.99,2.2,.24),_(Ys,0,1.19,2.14,.8,2,.07),_(mi,0,.17-N/2,2.28,1.3,N,.65),x("Gate"),I(mi,3.32,1.98,1.98,.23),I(Gi,4.58,1.85,1.8,2.4),I(Jt,5.76,1.9,2.25,.42),x("Keep");for(let k=0;k<8;k++){const W=k*Math.PI/4;_(Jt,1.82*ii(W),4.65,1.82*vr(W),.62,1.36,.15,0,W)}x("Window recesses");for(let k=0;k<8;k++){const W=k*Math.PI/4;_(ss,1.91*ii(W),4.65,1.91*vr(W),.36,1.11,.04,0,W)}x("Lanterns",l);for(let k=0;k<7;k++)I(a,6+k*.42,2.51-k*.34,1.98-k*.34,.48,!0);return I(ss,9,.15,.01,.8),x("Spire"),o}const R=Math.max(i,r,.15)+.35;_(mi,0,(.29-R)/2,0,5.52,R+.29,4.3);for(let I=0;I<3;I++){const N=(I+1)*(ho+r)/3-r;_(mi,0,(N-R)/2,2.975-I*.33,1.9,R+N,.34)}x("Stone footing");for(let I=0;I<16;I++){const N=(7*I%13-6)*.24;for(const[k,W]of[[-2.625,N],[N,2.625]])_(Ti,(k+W)/2,ho-.035,(I-7.5)*.27,W-k-.004,.07,.266,0,0,.84+.12*ii(I*9+k))}x("Floorboards");for(const I of[-1,1]){let N=function(G,Z,K,ie){_(Gi,(G+Z)/2,(ie+K)/2,I*1.98,Z-G,ie-K,.24)};const k=I>0?[[-2.7,-is],[is,2.7]]:[[-2.7,2.7]];for(const[G,Z]of k)N(G,Z,ho,1.15),N(G,Z,2.23,2.92);for(const[G,Z]of[[-2.7,-2.18],[-1.18,-is],[is,1.18],[2.18,2.7]])N(G,Z,1.15,2.23);I>0?N(-is,is,2.55,2.92):N(-is,is,1.15,2.23);const W=I*2.56;_(Gi,W,.75,0,.28,.8,3.72),_(Gi,W,2.575,0,.28,.69,3.72),_(Gi,W,1.69,-1.055,.28,1.08,1.61),_(Gi,W,1.69,1.305,.28,1.08,1.11)}const M=new $c;M.moveTo(-2.7,0),M.lineTo(2.7,0),M.lineTo(0,1.84),M.closePath(),b(new Pa(M,{depth:4.2,bevelEnabled:!1}),Gi,0,2.91,-2.1),x("Lime plaster"),_(Ti,0,2.895,0,5.24,.08,4.04);for(const I of[-1,1]){for(const N of[-2.65,-.79,.79,2.65])_(Jt,N,1.64,I*2.12,.14,2.64,.14);for(const N of[.36,2.88]){if(I>0&&N<1)for(const k of[-1,1])_(Jt,k*1.77,N,2.12,2.1,.18,.17);else _(Jt,0,N,I*2.12,5.65,.18,.17);_(Jt,I*2.68,N,0,.16,.18,4.3)}_(Jt,I*1.39,3.44,2.13,1.56,.13,.13,-I*.72),_(Jt,I*.56,3.56,2.13,.11,1.35,.14)}for(const I of[-1.78,-.64,.64,1.78])_(Jt,0,2.8,I,5.18,.15,.15);x("Oak frame"),_(Jt,0,2.63,2.04,1.78,.16,.39);for(const I of[-1,1])_(Jt,I*.79,1.45,1.965,.14,2.2,.3);_(Ti,0,2.72,2.42,1.82,.11,.83),_(Jt,0,2.68,2.81,1.9,.13,.08),_(Ti,0,.36,2.025,1.45,.025,.44),x("Lintel and threshold");const S=[],C=is/5;for(const I of[-1,1]){const N=I*c0;for(let W=0;W<5;W++)_(Ys,I*(W+.5)*C,1.45,ro,C,2.2,.07,0,0,.88+.05*W);for(const W of[-1,1]){const G=ro+.045*W;for(const Z of[.49,1.2,2.39])_(Ys,I*.358,Z,G,.69,.095,.028);for(const Z of[.053,.66])_(Ys,I*Z,1.45,G,.066,2.16,.024);for(const Z of[.61,2.28]){_(xr,I*.48,Z,G+W*.02,.44,.045,.025);for(const K of[.29,.59])_(ss,I*K,Z,G+W*.037,.023,.023,.012)}_(xr,I*.114,1.376,G,.074,.21,.026),_(ss,I*.114,1.4,G+W*.045,.065,.065,.073)}const k=x("Painted door");k.geometry.translate(k.position.x-N,k.position.y,k.position.z-ro),k.position.set(N,0,ro),S.push(k)}for(const I of[-2.12,-.88])for(const N of[-1.78,-1.31])_(Jt,I,.704,N,.083,.73,.083);_(Jt,-1.5,.98,-1.54,1.36,.14,.54),_(Ti,-1.5,1.087,-1.54,1.47,.08,.65),_("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let I=0;I<4;I++)_(I%2?"#638e89":"#a76a39",-1.54+I*.059,1.137,-1.55+.035*ii(I*2),.115,.003,.056,0,I*.76);for(const I of[-.24,.24])_(ss,-1.45+I,1.15,-1.51,.04,.04,.38,0,.09);for(let I=0;I<3;I++){const N=1.13+I*.065;_(["#4a725d","#96422a","#415677"][I],-1.97,N+.033,-1.57,.269,.065,.35,0,.12*I),_("#fee4a3",-1.97,N+.033,-1.57,.262,.044,.358,0,.12*I)}_(mi,1.6,.405,-1.51,1.24,.11,.69),_("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const I of[1.1,2.1])_(mi,I,.79,-1.54,.21,.71,.59);_(mi,1.6,1.22,-1.54,1.22,.21,.6),_(Jt,1.6,1.38,-1.51,1.24,.105,.7);for(const I of[-1,1])_(Jt,1.6,.56,-1.48,.76,.1,.12,.12*I,.38*I);_("#98472d",0,.358,-.08,2.16,.013,1.78);for(const I of[-1,1]){_("#ecc389",0,.366,-.08+.79*I,2.04,.003,.038),_("#ecc389",.995*I,.366,-.08,.038,.003,1.56);for(let N=0;N<15;N++)_("#ddad7a",-.98+N*.14,.357,-.08+.922*I,.048,.009,.076);for(let N=-3;N<=3;N++)_("#e69957",N*.247,.366,-.08+.58*I,.11,.003,.11,0,.785)}for(let I=0;I<3;I++){const N=.62-.17*I;_(["#ebba70","#69423b","#317674"][I],0,.367+I*.002,-.08,N,.002,N,0,.785)}x("Map table, kilim and fireplace");const A=new jc(1,1,6);for(let I=0;I<5;I++){const N=.19+Math.sin((I+1)*.51)*.27;b(A,I%2?"#ffac36":"#ffce59",1.34+I*.13,.57+N/2,-1.53,.099,N,.123,.2*ii(I))}const T=x("Glowing coals",l);T.geometry.translate(0,T.position.y-.57,0),T.position.y=.57,kf.set(o,{leaves:S,phase:0,swing:1,open:!1,hearth:T,age:0});function U(I){function N(k,W,G){function Z(K,ie,fe,me,Re,ke,se){k?_(K,W*(2.56+me),fe,G+ie,se,ke,Re):_(K,G+ie,fe,W*(1.98+me),Re,ke,se)}if(I){Z("#aed6ce",0,1.69,0,.93,1,.018);return}for(const K of[-1,1]){Z(Jt,K*.49,1.69,0,.075,1.13,.34),Z(Jt,0,1.69+K*.525,0,1.08,.08,.34),Z(Ys,K*.675,1.69,.2,.29,1.05,.08);for(const ie of[1.38,2])Z(Jt,K*.675,ie,.26,.295,.055,.04)}Z(Ti,0,1.1,.05,1.16,.1,.46),Z(Jt,0,1.69,0,.055,1,.09),Z(Jt,0,1.69,0,.94,.055,.09)}for(const k of[-1,1]){N(!0,k,.25);for(const W of[-1.68,1.68])N(!1,k,W)}}U(!1),_(Jt,0,3.56,2.16,.96,.9,.16),x("Shutters"),U(!0),x("Glazing",new Pn({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const I of[-.2,.2])for(const N of[-.19,.19])_(ss,I,3.56+N,2.25,.35,.33,.04);x("Hearth light",l);for(const I of[-1,1]){_(Jt,I*1.54,3.7,0,3.8,.16,5.04,-I*hr);for(const N of[-2.54,2.54])_(Ti,I*1.54,3.7,N,3.88,.19,.1,-I*hr)}x("Rafters");for(const I of[-1,1]){for(let N=0;N<11;N++){const k=(10.5-N)*.34,W=N%2*.5;for(let G=0;G<16+W;G++){const Z=Math.max(0,G-W)*.314,K=Math.min(16,G+1-W)*.314,ie=(Z+K)*.5-2.512;_(a,I*k*vr(hr),4.9-k*ii(hr),ie,.4,.085,K-Z-.004,-I*(hr+.075),0,1+.17*ii(N*7.8+G*32.5+I),!0)}}x("Clay shingles")}return _(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),_(mi,1.68,4.31,-.82,.56,1.97,.53),_(xr,1.68,5.25,-.82,.7,.14,.69),_(Jt,1.68,5.33,-.82,.43,.04,.41),x("Ridge and chimney"),o}function Gb(s,e,t,n,i,r){return{update(o){},dispose(){}}}function Wb(s){return{update(e,t=!1){},dispose(){}}}function Xb(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new z,nearest:1/0})),i=new z,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function h(p,g,y,m){p.lerpVectors(g,y,(m-g.y)/(y.y-g.y))}return s.traverseVisible(p=>{if(!f||!(p instanceof rt)||p instanceof Di||p instanceof Ca)return;const g=p.geometry,y=g.getAttribute("position");if(!y)return;const m=g.index,d=g.drawRange.start,b=Math.min(m?.count??y.count,d+g.drawRange.count),_=3*Math.max(1,Math.ceil((b-d)/(3*Math.min(f,768))));function x(R,M){R.fromBufferAttribute(y,m?m.getX(M):M).applyMatrix4(p.matrixWorld)}for(let R=d;R+2<b&&f>0;R+=_){f--,x(i,R),x(r,R+1),x(o,R+2);const M=Math.min(i.y,r.y,o.y),S=Math.max(i.y,r.y,o.y);for(let C=0;C<n.length;C++){const A=n[C],T=e.min.y+u*(C+.45)/n.length;if(!(T>=M&&T<S)||(i.y>T==r.y>T?(h(a,i,o,T),h(c,r,o,T)):(h(a,i,r,T),i.y>T==o.y>T?h(c,r,o,T):h(c,i,o,T)),a.distanceToSquared(c)<4e-4))continue;const U=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(U)&&(U<A.nearest&&(A.nearest=U,A.target.copy(l)),A.lines.length<48&&A.lines.push(a.clone(),c.clone()))}}}),n.filter(p=>p.lines.length)}function tp(s,e,t=()=>0,n=[],i=!0){const r=new Qe;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new Ke},u={value:0},f={value:0},h=new AbortController,p={};function g(le){typeof le?.call=="boolean"&&(p.call=le.call),typeof le?.micMuted=="boolean"&&(p.micMuted=le.micMuted),typeof le?.speaking=="boolean"&&(p.speaking=le.speaking)}g(window.__summerHints),window.addEventListener("summer:settings",le=>{g(le.detail)},{signal:h.signal});const y=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,m=new rt(new Ao(1,40,26),new En({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:y,fragmentShader:`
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
    `})),d=new rt(new Ls(2,2),new En({uniforms:{t:o,work:c,voice:f},vertexShader:y,transparent:!0,depthWrite:!1,blending:_a,fragmentShader:`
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
    `}));r.add(m,d),s.add(r);const b=new Qt,_=new cn(new Float32Array(1024*3),3),x=new cn(new Float32Array(1024),1),R=new cn(new Float32Array(1024),1);b.setAttribute("opacityScale",R),b.setAttribute("position",_),b.setAttribute("power",x);const M=new wf(b,new En({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));M.name="Summer • stardust",M.visible=!1,M.frustumCulled=!1,M.renderOrder=2,s.add(M);const S=new bf(new Qt,new Yc({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));S.name="Summer • survey",S.renderOrder=1,S.visible=!1,S.frustumCulled=!1,s.add(S);const C=new cn(new Float32Array(6*488),3);S.geometry.setAttribute("position",C);let A=0,T=0;function U(le,De,Ze=1){A>=x.count||Ze<=0||De<=.001||(_.setXYZ(A,le.x,le.y,le.z),x.setX(A,De),R.setX(A++,Ze))}function I(le,De){T>=C.count||(C.setXYZ(T++,le.x,le.y,le.z),C.setXYZ(T++,De.x,De.y,De.z))}const{clamp:N,smoothstep:k,damp:W}=Vn,G=new z,Z=new z,K=new z,ie=new z,fe=new z,me=new z,Re=new z,ke=new z,se=new z,ge=le=>Math.max(-.75,t(le.x,le.z));let ee=!1,w=Number(i),_e=0,F=0,Fe=0,He=0,E=0,we=0,B=0,ce=0,de=-10,Ie=0,ye=!1,Ye=!1;const ne=new z,D=new z,P=new z,J=new z,ue=new ht,Ee=new ht;let Me=-1/0;const ze=new z,Be=new z;let ve=!1,Ve=0;const $=[];let he=[];const V=Array.from({length:28},()=>({at:new z,time:-1/0}));let Q=-1,re=!1,Ce=0,Ue=6,qe=0,X=!1,Pe=0,pe=-10;const Ae=new z,Ge=new ls;let We=!1;function ot(){if(We)return!1;We=!0;try{const le="summer-world-first-flight";if(localStorage.getItem(le))return!1;localStorage.setItem(le,"1")}catch{}return!0}const bt=[];let Ht=0,Tt=0,mt=0;const It=new Map;let Kt=0,vi=0,jt;const Ni=new WeakMap,On=[];let _i=!1,bn;window.addEventListener("summer:locomotion",le=>{_i=!!le.detail?.riding},{signal:h.signal});const fn=new yr,kn=new z,gn=new z;let ei=!0;const dn=()=>{ei=!0};s.addEventListener("childadded",dn),s.addEventListener("childremoved",dn),window.addEventListener("summer:terrain-ready",dn,{signal:h.signal});function ji(){if(ei){ei=!1,On.length=0,bn=void 0;for(const le of n)On.push(le);for(const le of s.children){if(le.userData.summerPart==="boat"&&le.name==="Rowboat"&&(bn=le),!le.visible||typeof le.userData.summerLevelId!="string")continue;let De=Ni.get(le);De||(De=new Sn().setFromObject(le).expandByScalar(.42),Ni.set(le,De)),De.isEmpty()||On.push(De)}}}function Gn(le){for(const De of On){if(!De.containsPoint(le))continue;const{min:Ze,max:et}=De,it=le.x-Ze.x<et.x-le.x?Ze.x-.35:et.x+.35,ut=le.z-Ze.z<et.z-le.z?Ze.z-.35:et.z+.35;Math.abs(le.x-it)<Math.abs(le.z-ut)?le.x=it:le.z=ut}le.y=Math.max(le.y,ge(le)+.78)}function qt(le){Gn(le);const De=r.position;fn.direction.subVectors(le,De).setY(0);const Ze=fn.direction.length();if(Ze<.001)return;fn.direction.divideScalar(Ze),fn.origin.copy(De);let et=Ze;for(const it of On){if(it.min.x>De.x+14||it.max.x<De.x-14||it.min.z>De.z+14||it.max.z<De.z-14)continue;fn.origin.y=it.max.y-.01;const ut=it.containsPoint(fn.origin);if(!ut&&!fn.intersectBox(it,kn))continue;const xt=ut?0:fn.origin.distanceTo(kn);xt>Ze||xt>14||ut&&De.y<it.max.y||(le.y=Math.max(le.y,it.max.y+.85),De.y<it.max.y+.1&&(et=Math.min(et,Math.max(0,xt-.4))))}et<Ze&&(le.x=De.x+fn.direction.x*et,le.z=De.z+fn.direction.z*et)}function Ui(){fn.origin.copy(gn),fn.direction.subVectors(r.position,gn);let le=fn.direction.length();if(!(le<1e-6)){fn.direction.divideScalar(le);for(const De of On){if(De.min.x>gn.x+le||De.max.x<gn.x-le||De.min.z>gn.z+le||De.max.z<gn.z-le||De.containsPoint(gn)||!fn.intersectBox(De,kn))continue;const Ze=kn.distanceTo(gn);if(!(Ze>le)){le=Math.max(0,Ze-.015),fn.at(le,r.position);for(const et of["x","y","z"])Math.min(Math.abs(kn[et]-De.min[et]),Math.abs(kn[et]-De.max[et]))<.001&&(Z[et]=0)}}}}function Un(){e.getWorldDirection(me).setY(0).normalize(),ke.set(-me.z,0,me.x),G.copy(e.position).addScaledVector(me,5).addScaledVector(ke,1.7),G.y=N(e.position.y-.37,ge(G)+1.25,ge(G)+2.8),ji(),Gn(G),r.position.copy(G),D.copy(G),me.subVectors(e.position,G),_e=Math.atan2(me.x,me.z),ee=!0}function O(le,De){ee||Un(),He=0,Ht=0,Tt=0,$.length=0,K.copy(le),De?ie.copy(De).multiplyScalar(.5).clampScalar(.25,20):(ie.set(1.6,1,1.6),K.y+=ie.y),Re.subVectors(e.position,K).setY(0),Re.length()<.3&&Re.set(1,0,0),Re.normalize(),ke.set(-Re.z,0,Re.x);const Ze=ke.dot(me.subVectors(r.position,K))>=0?1:-1,et=Math.min(12,Math.max(ie.x,ie.z))+1.4;G.copy(K).addScaledVector(Re,.88*et).addScaledVector(ke,.47*Ze*et),G.y=Math.max(ge(G),K.y-ie.y)+1.1+Math.min(ie.y*.6,1.5),ji(),Gn(G);const it=G.distanceTo(r.position);re=it>4&&It.size===0&&ot(),ve=it>3&&It.size===0,Ve=0,re?(e.getWorldDirection(J),se.copy(e.position).addScaledVector(J,4.2),se.y=Math.max(se.y-.2,ge(se)+1.25),Gn(se)):ve&&(se.lerpVectors(r.position,G,.52).addScaledVector(ke,Ze*Math.min(it*.15,2.4)),se.y=Math.max(ge(se)+1.6,se.y+Math.min(2.9,.32*it)))}function q(le,De){ne.copy(le),ce=mt+1.7}function be(){ce=0}function Se(le){ee||Un(),!ye&&(G.copy(le),ji(),Gn(G),D.copy(G),Ie=mt+2)}function oe(le,De){const Ze=e.position;if(_i&&bn?.visible){const xt=bn.rotation.y;return G.copy(bn.position),G.x+=1.31*Math.cos(xt)-.85*Math.sin(xt),G.z-=1.31*Math.sin(xt)+.85*Math.cos(xt),G.y+=1.52+.065*Math.sin(1.6*le),6}const et=De&&!Ye&&Ze.distanceToSquared(D)>625;if(Ye=De,(mt>=Ie||et)&&(Ie=mt+.3,P.subVectors(Ze,D),et||Math.abs(P.y)<1.65&&P.setY(0).lengthSq()<1.12)){e.getWorldDirection(J).setY(0).normalize();const xt=J.z*P.x-J.x*P.z>0?1:-1;ke.set(-J.z,0,J.x),D.copy(Ze).addScaledVector(J,et?6:.9).addScaledVector(ke,xt*(et?1.6:1.5)),D.y=N(Ze.y-.37,ge(D)+1.25,ge(D)+2.8),Gn(D),Ie=mt+1.3}const it=.54-.4*Math.max(B,Pe);G.copy(D),G.x+=it*(.52*Math.sin(.62*le)+.18*Math.cos(1.22*le)),G.z+=it*.4*Math.sin(.88*le),G.y+=.1*Math.sin(le*1.6)+.11*B;const ut=2.4+1.35*B;return Vn.lerp(ut,5.4,k(G.distanceTo(r.position),1.8,8))}function Xe(le){le.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const De=new z;let Ze,et=1/0;return le.traverseVisible(it=>{if(!(it instanceof rt)||it instanceof Di||it instanceof Ca)return;const ut=it.geometry;if(!ut.attributes.position||!ut.drawRange.count)return;ut.boundingSphere||ut.computeBoundingSphere();const xt=ut.boundingSphere;if(!xt)return;De.copy(xt.center).applyMatrix4(it.matrixWorld);const Dt=De.distanceTo(e.position),Gt=xt.radius*it.matrixWorld.getMaxScaleOnAxis();if(Dt>80||Gt<.01*Dt||Gt>Math.min(12,.72*Dt)||(De.project(e),Math.abs(De.x)>1||Math.abs(De.y)>1||Math.abs(De.z)>1))return;const Fi=De.x**2+De.y**2+.005*Dt;Fi<et&&(Ze=it,et=Fi)}),Ze}function Je(le){if(!(!le||le===r||le===S||le===M)){if(le.userData.summerPart==="game"){const De=Xe(le);if(!De)return;le=De}Ni.delete(le),dn(),It.set(le.userData.summerLevelId??le.uuid,le),vi=Math.min(.16,3/It.size)}}function st(le){for(let De=le;De;De=De.parent){if(!De.visible)return!1;if(De===s)return!0}return!1}function tt(){const le=jt?K:r.position;let De=1/0,Ze="";for(const[ut,xt]of It){if(!st(xt)){It.delete(ut);continue}const Dt=xt.getWorldPosition(fe).distanceToSquared(le);if(!Number.isFinite(Dt)){It.delete(ut);continue}if(Dt<De&&(De=Dt,Ze=ut),It.size>240)break}const et=It.get(Ze);if(!et)return;It.delete(Ze),et.updateWorldMatrix(!0,!0);const it=new Sn().setFromObject(et);if(!(it.isEmpty()||!Number.isFinite(it.getSize(fe).lengthSq()))){jt=et,ue.copy(et.matrixWorld),ce=0,O(it.getCenter(fe),it.getSize(new z)),he=It.size?[]:Xb(et,it,e.position);for(const ut of he)$.push(ut.target);if(!$.length){const xt=new yr(e.position,new z().subVectors(K,e.position).normalize()).intersectBox(it,new z);$.push(xt??K.clone())}Me=mt,E=Math.max(1.45,.15*$.length+.66)+N(r.position.distanceTo(G)*.035,0,.82),re&&(E+=.86),It.size&&(G.copy(K),G.y+=ie.y+1.7),It.size?Ut():Ht=re?.64:Math.min(.34,r.position.distanceTo(G)*.04)}}const dt=new z;function vt(le){if(le.updateWorldMatrix(!0,!1),!le.matrixWorld.equals(ue)&&!(Math.abs(ue.determinant())<1e-9||!Number.isFinite(le.matrixWorld.determinant()))){Ee.copy(ue).invert().premultiply(le.matrixWorld),ue.copy(le.matrixWorld),dt.copy(K),K.applyMatrix4(Ee),ze.subVectors(K,dt),G.add(ze),se.add(ze);for(const De of he)for(const Ze of De.lines)Ze.applyMatrix4(Ee);for(const De of $)De.applyMatrix4(Ee);for(const De of bt)De.sent>=Me&&De.goal.applyMatrix4(Ee)}}const at=new z,At=new z;function Rt(le,De){return le.copy(De).addScaledVector(me.subVectors(e.position,De).normalize(),.018)}function an(){const le=He/Math.max(.1,E-.28);for(let De=0;De<he.length;De++){const Ze=he[De],et=(le-.58*De/he.length)/.38;if(et<0||et>=1)continue;const it=k(et,0,.45),ut=k(et,.55,1),xt=Math.sin(Math.PI*et);for(let Dt=0;Dt<Ze.lines.length;Dt+=2){const Gt=Ze.lines[Dt],Fi=Ze.lines[Dt+1];Rt(at,Gt),Rt(At,Fi),fe.lerpVectors(at,At,it),I(at.lerp(At,ut),fe),Dt%4===0&&U(fe,.52,xt)}U(Rt(fe,Ze.target),1.1,xt)}He>=Ht&&!It.size&&He+.32<E&&Ut()}function ln(le){if(le&&(Q<0||mt-V[Q].time>.018)&&(Q=(Q+1)%V.length,V[Q].at.copy(r.position),V[Q].time=mt),Q<0)return;let De;for(let Ze=0;Ze<V.length;Ze++){const et=V[(Q+V.length-Ze)%V.length],it=1-(mt-et.time)/.42;if(it<=0)break;De&&De.distanceToSquared(et.at)>.001&&(it>.5&&I(et.at,De),U(et.at,.24+.58*it,it*it*.85)),De=et.at}}function Ut(){const le=$[Tt%$.length]??K;bt.length>=16&&bt.shift(),bt.push({goal:le.clone(),sent:mt}),Tt++,Ht=He+(Tt<$.length?.16:.36)}function pt(){for(;bt.length&&mt-bt[0].sent>1.25;)bt.shift();for(const{goal:le,sent:De}of bt){const Ze=mt-De,et=Math.min(1,Ze/.35),it=N((Ze-.35*.55)/(.35*1.2),0,1);if(it<1){const xt=N(r.position.distanceTo(le)*.28,.25,9);for(let Dt=0;Dt<=18;Dt++){const Gt=it+(et-it)*Dt/18;fe.lerpVectors(r.position,le,Gt),fe.y+=2*xt*Gt*(1-Gt),Dt&&I(at,fe),at.copy(fe),U(fe,(.22+.61*(Dt/18)**5)*(1-it),.7)}}const ut=(Ze-.28)/.9;if(!(ut<=0||ut>=1)){U(le,2.8*(1-ut),1-k(ut,.18,.8));for(let xt=0;xt<12;xt++){const Dt=(.2+.75*ut)*(.6+.18*Math.sin(xt*13));fe.copy(le),fe.x+=Dt*Math.sin(2.4*xt),fe.z+=Dt*Math.cos(2.4*xt),fe.y+=Dt*(.55+Math.sin(3.8*xt))-ut*ut*.35,U(fe,.45,1-ut)}}}}const yn=le=>Math.atan2(Math.sin(le),Math.cos(le));let Vt=-10;window.addEventListener("summer:walk",le=>{const De=le.detail;if(De?.code!=="MouseLeft"||!De.down||!ee||!r.visible||ye||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(J),P.subVectors(r.position,e.position);const Ze=J.dot(P);Ze>0&&Ze<14&&P.lengthSq()-Ze*Ze<.31**2&&(Vt=pe=mt)},{signal:h.signal});function Wn(le,De,Ze){if(Ze&&!w){It.clear();return}if(ee||Un(),De=N(De,0,.05),He+=De,mt+=De,Ze){It.clear(),w=Math.max(0,w-5*De),r.scale.setScalar(.225*w),r.visible=w>0,S.visible=M.visible=!1,ye&&D.copy(r.position),jt=void 0,ye=ve=!1,E=c.value=0,de=-10,bt.length=0,Z.setScalar(0);for(const Ft of V)Ft.time=-1/0;return}if(jt&&!st(jt)){jt=void 0,E=0,$.length=0,he.length=0,bt.length=0,c.value=0;for(const Ft of V)Ft.time=-1/0;de=-10,ye=ve=!1,D.copy(r.position)}for(let Ft=0;Ft<4&&It.size&&mt>=Kt;Ft++)tt(),Kt=Math.max(Kt,mt-De)+vi;const et=He<E;et&&jt&&vt(jt);const it=!!p.call&&!!p.speaking,ut=!!p.call&&!p.micMuted;B=W(B,it||ut?1:0,4,De),e.getWorldDirection(J),P.subVectors(r.position,e.position);const xt=P.length(),Dt=!et&&xt<14&&J.dot(P)>.974*xt;Dt&&!X&&mt-pe>3&&(pe=mt),X=Dt,Pe=W(Pe,Dt?1:0,7,De),u.value=1-k(mt-pe,.08,1.16),f.value=W(f.value,it?(.3+.5*Math.abs(Math.sin(le*9.1)*Math.sin(le*2.7+1)))*(.6+.4*Math.abs(Math.sin(le*.9))):0,15,De),c.value=W(c.value,et?1:0,6,De),ye&&!et&&(de=mt,Be.copy(r.position),D.copy(G).addScaledVector(ke,G.dot(ke)>K.dot(ke)?.78:-.78),D.y=N(D.y,ge(D)+1.21,ge(D)+2.76),Ie=mt+2.2,jt=void 0,ve=!1),ye=et,w=Math.min(1,w+De*4),r.visible=!0;const Gt=mt-de,Fi=Gt<.64?Math.sin(Gt*Math.PI/.32)*Math.exp(-3*Gt):0,Io=mt-Vt,ds=!et&&Io<.52?Math.sin(Io*Math.PI/.52):0;ji();let ri=et?re?3.65:5.8:oe(le,ut||it);if(fe.copy(G),ve&&(Ve+=De,r.position.distanceTo(se)<.72||Ve>(re?.78:.34)?ve=!1:(fe.copy(se),ri=re?4.2:7)),et&&!ve&&!It.size){const Ft=Math.max(ie.x,ie.z);Ft>7?(fe.set(K.x+Math.cos(He*1.5)*Ft*.5,0,K.z+Math.sin(He*1.5)*Ft*.5),fe.y=Math.max(ge(fe)+3.2+Ft*.07,K.y+ie.y+.78)):(fe.addScaledVector(ke,Math.min(1,Ft*.35)*Math.sin(He*1.5)),fe.y+=.18*Math.sin(He*2.6))}if(fe.y+=.055*Math.sin(le*1.45)+.02*Math.sin(le*2.7)+.28*Fi+.42*ds,gn.copy(r.position),qt(fe),Z.multiplyScalar(1-2*ri*De).addScaledVector(me.subVectors(fe,r.position),ri*ri*De),r.position.addScaledVector(Z,De),r.position.y=Math.max(r.position.y,ge(r.position)+.78),me.subVectors(r.position,e.position),Math.abs(me.y)<.7){const Ft=me.setY(0).length();Ft<.66&&(Ft<.001&&me.set(1,0,0),me.normalize(),r.position.addScaledVector(me,.66-Ft),Z.addScaledVector(me,-Math.min(0,Z.dot(me))))}Ui();const Ki=Z.length();me.subVectors(et?K:mt<ce?ne:e.position,r.position),Dt||et||it||ut||xt>8||Ki>1.5?Ce=0:mt>Ue&&(Ce=Math.sin(le*1.9)>0?.88:-.91,qe=mt+1.6+.4*Math.sin(le),Ue=mt+7+2*Math.sin(.6*le));const oi=Math.atan2(me.x,me.z)+Ce*(1-k(mt-qe,-.4,0)),tr=oi+yn(Math.atan2(Z.x,Z.z)-oi)*k(Ki,3,5),$i=yn(tr-_e)*(1-Math.exp(-7*De));_e+=$i;const Ds=N(-Math.atan2(me.y,Math.hypot(me.x,me.z)),-.65,.68);F=W(F,Ds*(1-k(Ki,1,7))+.34*k(Ki,1,12)+.03*Math.sin(le*1.1)+.38*Fi+.06*f.value,9,De),Fe=W(Fe,.045*Math.sin(le*.9)+.14*B*Math.sin(.74*le+1)-N($i/Math.max(De,.001)*.05,-.3,.3),5,De),m.rotation.set(F,_e,Fe,"YXZ"),Ae.copy(me).normalize().applyQuaternion(Ge.copy(m.quaternion).invert()),l.value.x=W(l.value.x,N(Ae.x*1.7,-1,1),11,De),l.value.y=W(l.value.y,N(Ae.y*1.7,-1,1),11,De),d.quaternion.copy(e.quaternion);const Do=.1*ds*Math.cos(Io*Math.PI*4);r.scale.set(1-Do*.5,1+Do,1-Do*.5).multiplyScalar(.262*.86*w*(1+.012*Math.sin(2.3*le))),d.scale.setScalar(3.25+.8*ds+.15*Math.sin(le*1.69)+.26*f.value+.64*Math.max(Fi,0)),o.value=le;const nr=Math.min(Math.abs(le%7.6-2.4),Math.abs(le%7.6-6.65));if(a.value=k(nr,.018,.1),A=T=0,et&&an(),ln(et),pt(),we+=De*(1+2.5*c.value),Gt<.62){const Ft=Gt/.62;for(let ps=0;ps<16;ps++){const Zi=ps*Math.PI/8,Sr=.24+.68*Ft;fe.copy(Be),fe.x+=Math.cos(Zi)*Sr,fe.y+=(.28+.24*Math.sin(Zi*3))*Ft-.46*Ft*Ft,fe.z+=Math.sin(Zi)*Sr,U(fe,.48*(1-Ft),w*(1-Ft))}}for(let Ft=0;Ft<Math.floor(28*c.value);Ft++){const ps=Ft*2.4+we*(.4+.2*Math.cos(Ft*5))*(Ft%2?1:-1),Zi=(.48+.16*Math.cos(Ft*7))*(1+.5*c.value);fe.set(Math.cos(ps)*Zi,.35*Math.sin(Ft*2.8)+.1*Math.sin(le*.8+Ft),Math.sin(ps)*Zi),fe.addScaledVector(Z,-Math.min(.03+.16*(Ft/28),1.6/Math.max(.1,Ki))),fe.add(r.position),U(fe,.17+.29*c.value,w*(.55+.42*Math.sin(Ft*9+le*2.4)))}S.visible=T>0,S.material.opacity=w*(.67+.12*Math.sin(le*5)),S.geometry.setDrawRange(0,T),T&&(C.needsUpdate=!0),M.visible=A>0,b.setDrawRange(0,A),A&&(_.needsUpdate=x.needsUpdate=R.needsUpdate=!0)}function yi(){h.abort(),s.removeEventListener("childadded",dn),s.removeEventListener("childremoved",dn),S.removeFromParent(),S.geometry.dispose(),S.material.dispose(),M.removeFromParent(),b.dispose(),M.material.dispose(),r.removeFromParent(),m.geometry.dispose(),m.material.dispose(),d.geometry.dispose(),d.material.dispose()}return{update:Wn,begin:q,finish:be,build:Je,flyTo:Se,building:()=>It.size>0||He<E,dispose:yi,snapshot:()=>({placed:ee,welcomed:We,riding:_i,yaw:_e,pitch:F,roll:Fe,pos:r.position.clone(),home:(ye?G:D).clone()}),restore(le){ee=le.placed,We=le.welcomed,_i=le.riding??!1,_e=le.yaw,F=le.pitch,Fe=le.roll,r.position.copy(le.pos),D.copy(le.home)}}}function qb(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=Vn,u=1.75*.28,f=1.75*.55,h=1.3,p=r-h,g=r+.24,y=new z(0,Math.max(n(0,0),p),0),m=()=>Math.max(0,r-y.y);let d=!1,b=0;const _=()=>!d&&ee===void 0&&y.y<=p+.001,x=()=>_()&&e.position.y<r;let R=1.62,M=0,S=0,C=-1;const A=new Set,T=new AbortController,U={signal:T.signal};let I=!1,N=0,k=-.15,W=N,G=k,Z=0,K=0,ie=0,fe=0,me=0,Re=0,ke=0,se=0,ge=!1,ee,w=!1,_e,F=!1;const Fe=()=>document.pointerLockElement===t,He=()=>w||Fe(),E=()=>A.size>0||ge||me>0||fe>0||Math.abs(S)>.001||Math.abs(Z)+Math.abs(ie)+Math.abs(K)>.01,we=document.createElement("div");we.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",we.hidden=!0,t.parentElement?.append(we);function B(V,Q){if(!Number.isFinite(V)||!Number.isFinite(Q))return;const re=t.parentElement?.dataset,Ce=.0025*o(Number(re?.sensitivity)||1,.1,5);W-=V*Ce,G=o(G+Q*Ce*(re?.invertY==="true"?1:-1),-1.38,1.38)}function ce(){_e&&t.hasPointerCapture(_e.pointerId)&&t.releasePointerCapture(_e.pointerId),_e=void 0,F=!1}function de(){A.clear(),Z=K=me=0,(d||_())&&(ie=0),ge=!1,w=!1,we.hidden=!0,ce(),N=W,k=G,ze()}function Ie(){de(),Fe()&&document.exitPointerLock()}function ye(V,Q){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(V)?(Q?A.has(V)||(A.add(V),V==="Space"&&!d&&!_()&&ee===void 0&&(me=.13),V==="KeyE"&&!d&&(ge=!0),V==="KeyG"&&!I&&ee===void 0&&!x()&&(d=!d,ie=me=0,d||(fe=Math.max(0,y.y-n(y.x,y.z))))):A.delete(V),!0):!1}window.addEventListener("summer:walk",V=>{const Q=V.detail;if(!Q||Q.captured===!1)return Ie();Q.captured===!0&&(w=!0,we.hidden=!1),w&&B(Q.dx??0,Q.dy??0),typeof Q.code=="string"&&typeof Q.down=="boolean"&&ye(Q.code,Q.down)},U);const Ye=V=>V.code||(V.key===" "?"Space":V.key.length===1?"Key"+V.key.toUpperCase():V.key);window.addEventListener("blur",Ie,U),window.addEventListener("focusin",V=>{V.target!==t&&Ie()},U),window.addEventListener("keydown",V=>{if(!I&&!He()||V.defaultPrevented||V.isComposing||V.metaKey||V.ctrlKey||V.altKey)return;const Q=V.target===window?document.activeElement:V.target;if(!(Q!==t&&Q!==document.body&&Q!==document.documentElement)){if(V.key==="Tab"||V.key==="Escape"){He()&&(V.preventDefault(),Ie());return}ye(Ye(V),!0)&&V.preventDefault()}},U),window.addEventListener("keyup",V=>ye(Ye(V),!1),U),document.addEventListener("pointerlockchange",()=>{if(!Fe())return de();if(!I)return Ie();ce(),we.hidden=!1},U),document.addEventListener("mousemove",V=>{Fe()&&B(V.movementX,V.movementY)},U),t.addEventListener("pointerdown",V=>{if(!(!I||He()||!V.isPrimary||V.button!==0||_e)&&(_e=V,t.setPointerCapture(V.pointerId),V.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},U),t.addEventListener("pointermove",V=>{if(!_e||_e.pointerId!==V.pointerId||He())return;const Q=V.clientX-_e.clientX,re=V.clientY-_e.clientY;!F&&Math.hypot(Q,re)<=6||(F=!0,B(Q*1.6,re*1.6),_e=V)},U),t.addEventListener("lostpointercapture",V=>{_e?.pointerId===V.pointerId&&ce()},U);const ne=(V,Q)=>n(V,Q,y.y+R);function D(V,Q){return V*V+Q*Q<=10816&&!i(V,Q,y.y,R)&&ne(V,Q)<=y.y+.45}function P(V,Q,re){if(re<=y.y||V*V+Q*Q>10816||ne(V,Q)>re||i(V,Q,re,R)||i(y.x,y.z,y.y,R+re-y.y))return!1;let Ce=y.y,Ue=re;for(let qe=0;qe<7;qe++){const X=(Ce+Ue)*.5;i(V,Q,X,R)?Ce=X:Ue=X}return S-=Ue-y.y,y.y=Ue,!0}function J(V,Q,re){const Ce=y.x,Ue=y.z;if(D(Ce+V,Ue+Q)||P(Ce+V,Ue+Q,re)){y.x+=V,y.z+=Q;return}let qe=0,X=0;for(let ot=0;ot<12;ot++){const bt=ot*Math.PI/6,Ht=Math.cos(bt),Tt=Math.sin(bt);D(Ce+.13*Ht,Ue+.13*Tt)||(qe+=Ht,X+=Tt)}const Pe=qe*qe+X*X;if(Pe<.01)return;const pe=V*qe+Q*X;if(pe>0&&pe*pe>.955*Pe*(V*V+Q*Q))return;const Ae=Math.max(0,pe)/Pe,Ge=V-Ae*qe,We=Q-Ae*X;D(Ce+Ge,Ue+We)?(y.x+=Ge,y.z+=We):D(Ce+V,Ue)?y.x+=V:D(Ce,Ue+Q)&&(y.z+=Q)}let ue=0;function Ee(V){if(ue-=V,ue>0)return;ue=.2;const{x:Q,y:re,z:Ce}=y,Ue=ne(Q,Ce);if(!i(Q,Ce,re,R)&&Ue<=re+.45)return!d&&!_()&&!E()&&!I&&!He()&&Math.abs(re-Ue)>.005&&!i(Q,Ce,re-.025,R);for(let qe=0;qe<=8;qe+=.2){const X=qe?24:1;for(let Pe=0;Pe<X;Pe++){const pe=N+Pe*Math.PI*2/X,Ae=Q+qe*Math.sin(pe),Ge=Ce+qe*Math.cos(pe);if(Ae*Ae+Ge*Ge>10816)continue;const We=ne(Ae,Ge),ot=d||_()||fe>0?Math.max(re,We):Math.max(p,We);if(!i(Ae,Ge,ot,R)){y.set(Ae,ot,Ge),Z=ie=K=me=S=0,fe=d?0:Math.max(0,ot-Math.max(We,p)),ze();return}}}}function Me(V,Q){const{x:re,z:Ce}=y,Ue=y.y-V,qe=R-Q,X=Math.ceil(Math.max(Math.abs(Ue),Math.abs(Ue+qe))/.18);for(let Pe=1;Pe<=X;Pe++){if(!i(re,Ce,V+Ue*Pe/X,Q+qe*Pe/X))continue;let pe=(Pe-1)/X,Ae=Pe/X;for(let Ge=0;Ge<7;Ge++){const We=(pe+Ae)*.5;i(re,Ce,V+Ue*We,Q+qe*We)?Ae=We:pe=We}y.y=V+Ue*pe,R=Q+qe*pe,ie=0,Ue<0?fe=0:S=0;break}}function ze(){e.position.copy(y);const V=S>0&&i(y.x,y.z,y.y,R+S)?0:S;e.position.y+=(ee===void 0?R+V:1.06)+ke,e.rotation.set(k+se,N,0,"YXZ");const Q=Number(_())|Number(x())<<1|Number(d)<<2|+(ee!==void 0)<<3;C!==Q&&(C=Q,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:_(),underwater:x(),flying:d,riding:ee!==void 0}})))}ze();const Be=(V,Q)=>Number(A.has(V))-Number(A.has(Q));function ve(V,Q,re){I&&!Q&&Ie(),I=Q,I&&d&&(d=!1,ie=0,fe=Math.max(0,y.y-n(y.x,y.z))),V=o(V,0,.065);const Ce=Be("KeyD","KeyA"),Ue=Be("KeyS","KeyW"),qe=re?.({position:y,active:I||He(),interact:ge,throttle:-Ue,steer:Ce,dt:V});ge=!1;const X=ee;if(ee=qe,!(qe===void 0&&Ee(V))&&!I&&!He()&&!E()&&!_()&&X===void 0&&qe===void 0)return;if(qe!==void 0&&(X===void 0?(N=W=qe,k=G=-.23):(N+=qe-X,W+=qe-X)),W+=Be("ArrowLeft","ArrowRight")*2.2*V,G=o(G+Be("ArrowUp","ArrowDown")*1.6*V,-1.38,1.38),N=a(N,W,35,V),k=a(k,G,35,V),se=a(se,0,13,V),qe!==void 0){Z=K=ie=fe=me=ke=S=0,ze();return}X!==void 0&&(R=_()?1.54:1.62);const pe=A.has("ShiftLeft")||A.has("ShiftRight"),Ae=_(),Ge=Be("Space","KeyC"),We=c(m(),u*.6,f),ot=d||Ae&&(x()||k<-.48)?k:0,bt=Ge||-Ue*Math.sin(ot),Ht=Ue*(Ge?1:Math.cos(ot)),mt=(d?pe?15:6:l(pe?5.2:2.25,pe?4:2.5,We))/Math.max(1,Math.hypot(Ce,Ht,bt)),It=Math.cos(N),Kt=Math.sin(N),vi=d?9:Ae?7:14;Z=a(Z,(It*Ce+Kt*Ht)*mt,vi,V),K=a(K,(It*Ht-Kt*Ce)*mt,vi,V);const jt=y.x,Ni=y.z,On=Math.ceil(Math.hypot(Z,K)*V/.075),_i=!d&&!Ae&&!fe&&!ie?y.y+.32:y.y;for(let qt=0;qt<On;qt++)J(Z*V/On,K*V/On,_i);const bn=y.y,fn=R;let kn=!1;const gn=ne(y.x,y.z);if(d){ie=a(ie,bt*mt,10,V);const qt=Math.max(gn,p),Ui=bn+ie*V;y.y=o(Ui,qt,Math.max(70,qt)),Ui!==y.y&&(ie=0),R=a(R,1.62,8,V),fe=S=me=0}else if(Ae&&gn<=p){const qt=r-gn,Ui=l(1.54,.48,c(qt,h,h+.88)),Un=bn+R>r-.16?.68:.055;ie=a(ie,bt?bt*mt:Un,8,V);const O=bn+R+ie*V,q=o(O,gn+Ui,g);q!==O&&(ie=0),y.y=Math.max(gn,q-1.54),R=q-y.y,fe=S=me=0}else{const qt=Math.max(gn,p);Ae&&(ie=0),me>0&&fe===0&&!Ae&&(ie=6.8,me=0),me=Math.max(0,me-V),ie<=0&&fe===0&&Math.abs(bn-qt)<=.45?(y.y=qt,kn=!Ae):(y.y=Math.max(qt,bn+(ie-12*V)*V),ie=y.y>qt?ie-24*V:0),fe=Math.max(0,y.y-qt),R=a(R,_()?1.54:1.62,8,V)}Me(bn,fn);const ei=bn-y.y;kn&&Math.abs(ei)>.12&&(S+=ei),S=a(o(S,-.35,.35),0,16,V);const dn=Math.hypot(y.x-jt,y.z-Ni);if(d||_()||fe>0)b=0;else{b+=dn;const qt=pe?1.12:.76;b>=qt&&(b%=qt,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:m()>.02,sprint:pe}})))}Re+=dn;const ji=d||fe>0?0:Math.min(1,dn/Math.max(1e-5,V*5.2));M+=V*2.3+dn*.85;const Gn=(Math.sin(M)*.02+Math.sin(M*.57)*.014)*c(y.y+R-r,.04,.22);ke=a(ke,_()?Gn:Math.sin(5*Re)*.035*ji,18,V),ze()}function Ve(){return{position:y.toArray(),eye:R,stroke:M,stepOffset:S,yaw:N,pitch:k,targetYaw:W,targetPitch:G,distance:Re,bob:ke,kick:se,vx:Z,vz:K,vy:ie,lift:fe,jump:me,nativeCapture:w,playing:I,rideHeading:ee,flight:d,keys:[...A]}}function $(V){y.fromArray(V.position),d=V.flight??!1,ue=b=0,R=V.eye??1.62,M=V.stroke??0,S=V.stepOffset??0,{yaw:N,pitch:k,targetYaw:W,targetPitch:G,distance:Re,bob:ke,kick:se,vx:Z,vz:K,vy:ie,lift:fe,jump:me,nativeCapture:w,playing:I,rideHeading:ee}=V,A.clear();for(const Q of V.keys)A.add(Q);we.hidden=!He(),ze()}function he(){d=ge=!1,b=0,ee=void 0,A.clear(),Z=K=ie=fe=me=Re=S=ke=se=M=0,y.set(0,Math.max(n(0,0),p),0),N=W=0,k=G=-.15,R=_()?1.54:1.62,ue=0,Ee(0),ze()}return{position:y,update:ve,captured:He,walking:E,swimming:_,waterDepth:m,underwater:x,flying:()=>d,riding:()=>ee!==void 0,snapshot:Ve,restore:$,reset:he,cast(){I&&(se=.019)},dispose(V=!1){T.abort(),ce(),!V&&Fe()&&document.exitPointerLock(),we.remove()}}}const{sin:oo,cos:rf,PI:ha,hypot:of}=Math,{clamp:Yb}=Vn;function Rc(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?Yb(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function jb(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new z),u=(g,y)=>g*g+y*y<1e4&&e(g,y)>n+.14&&!t(g,y),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function h(g,y,m,d){if(!u(g,y))return!1;l[0].set(g,e(g,y),y);for(let b=1;b<=o;b++){const _=a==="circuit"?(b-1)*2*ha/o:a==="slalom"?b===1?0:b%2?-.58:.58:.37*oo((b-1)*1.2),x=oo(m+_),R=rf(m+_),M=l[b-1],S=b===1&&a!=="circuit"?4:d,C=l[b].set(M.x+S*x,0,M.z+S*R);if(!u(C.x,C.z))return!1;C.y=e(C.x,C.z);for(const T of[-c,c]){const U=C.x+R*T,I=C.z-x*T;if(!u(U,I)||Math.abs(e(U,I)-C.y)>.8)return!1}let A=M.y;for(let T=.21;T<S;T+=.21){const U=M.x+T*x,I=M.z+T*R,N=e(U,I);if(Math.abs(N-A)>.31||N<=n+.14||t(U,I))return!1;A=N}}return!0}const p=Math.atan2(r.x,r.z);for(const g of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const y of[5.6,4.3,3.5])if(h(i.x,i.z,p+g*ha/8,y))return l;f.sort(([g,y],[m,d])=>of(g-i.x,y-i.z)-of(m-i.x,d-i.z));for(const g of[5.6,4.3,3.5])for(const[y,m]of f)for(let d=0;d<16;d++)if(h(y,m,ha*.5+d*ha/8,g))return l;return[]}function Kb(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new Qe;u.name="Sun run";const f=new _n({color:16755991}),h=new _n({color:16776160}),p=new _n({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),g=new _n({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),y=new uo(1,.055,8,56),m=new uo(.97,.019,6,56),d=new uo(1,.108,6,56),b=new La(1),_=new Qe;_.add(new rt(y,f),new rt(m,h),new rt(d,g));const x=new rt(y,p),R=new Qe;for(const ve of[!0,!1]){const Ve=new rt(b,h);Ve.scale.set(ve?.105:.25,ve?.32:.085,.1),R.add(Ve)}_.add(R);const M=new nn,S=new Di(b,h,26);S.frustumCulled=!1;const C=new Di(b,f,9);C.frustumCulled=!1,u.add(_,x,S,C);const A=document.createElement("div");A.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const T=document.createElement("div");T.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const U=document.createElement("span"),I=document.createElement("span");U.style.color="#ffe095",T.append(U,I);const N=document.createElement("div");N.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",A.append(T,N);let k;function W(){if(!(document.hidden||!window.AudioContext))try{k??=new AudioContext,k.state==="suspended"&&k.resume().catch(()=>{})}catch{}}function G(ve,Ve=0){if(!k||k.state!=="running")return;const $=k.currentTime+Ve,he=k.createOscillator(),V=k.createGain();he.frequency.value=329.63*2**(ve/12),V.gain.setValueAtTime(1e-4,$),V.gain.exponentialRampToValueAtTime(.085,$+.009),V.gain.exponentialRampToValueAtTime(1e-4,$+.42),he.connect(V),V.connect(k.destination),he.onended=()=>{he.disconnect(),V.disconnect()},he.start($),he.stop($+.43)}let Z=Rc(!0),K,ie=!1,fe=0;const me=ve=>a.toggleAttribute("data-racing",ve);let Re=[],ke="idle",se="",ge=0,ee=0,w=0,_e=-10,F=0,Fe;const He=ve=>Math.max(0,ve).toFixed(2)+"s",E={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},we=new z,B=new z;function ce(ve,Ve){const $=Re[Ve-1],he=Re[Ve];ve.position.copy(he),ve.position.y+=Math.max(1.1,Z.radius),ve.rotation.y=Math.atan2($.x-he.x,$.z-he.z),ve.scale.setScalar(Z.radius)}function de(){const ve=Re[F],Ve=Re[F+1];ce(_,F+1),x.visible=F+1<Z.count,x.visible&&ce(x,F+2);for(let $=0;$<C.count;$++)B.lerpVectors(ve,Ve,($+1)/(C.count+1)),M.position.set(B.x,i(B.x,B.z)+.15,B.z),M.rotation.set(0,_.rotation.y,0),M.scale.set(.045,.06,.135),M.updateMatrix(),C.setMatrixAt($,M.matrix);C.instanceMatrix.needsUpdate=!0}function Ie(){if(!(!Re.length||c()||l())){if(ie){const[ve,Ve]=Re,$=Math.atan2(ve.x-Ve.x,ve.z-Ve.z);n.restore({...n.snapshot(),position:ve.toArray(),yaw:$,targetYaw:$,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}ye()}}function ye(){ke="ready",ee=F=w=0,_e=-10,_.visible=C.visible=!0,S.visible=!1,de(),me(!1),I.style.color="white",U.textContent=E[Z.layout],I.textContent="Run through the gold ring to start",N.textContent=""}function Ye(){Fe?.abort(),Fe=void 0,u.removeFromParent(),A.remove(),me(!1),ke="idle",Re=[],K=void 0,F=ee=ge=0}function ne(ve,Ve){if(K=ve,Z=Rc(ve),e.getWorldDirection(we),Re=Ve??jb(Z,i,r,o,n.position,we),a.append(A),w=0,!Re.length){ke="blocked",me(!1),u.removeFromParent(),U.textContent="No clear route",I.textContent="Try fewer rings",N.textContent="";return}se="summer.run."+JSON.stringify([Z,Re.map(V=>[V.x.toFixed(1),V.z.toFixed(1)])]);try{ge=Number(So.getItem(se))||0}catch{ge=0}if(u.parent||s.add(u),ye(),Fe)return;Fe=new AbortController;const{signal:$}=Fe,he=()=>{(ie||ke!=="ready")&&Ie()};window.addEventListener("keydown",V=>{V.repeat||V.isComposing||V.ctrlKey||V.altKey||V.metaKey||V.defaultPrevented||V.target instanceof HTMLElement&&V.target.matches("textarea,input,[contenteditable=true]")||!ie&&!n.captured()||(W(),V.code==="KeyR"&&he())},{signal:$}),window.addEventListener("summer:walk",V=>{const Q=V.detail;Q?.code==="KeyR"&&Q.down&&he(),Q?.down&&W()},{signal:$}),window.addEventListener("summer:restart",Ie,{signal:$}),t.addEventListener("pointerdown",W,{signal:$})}function D(ve){ke=ve?"expired":"finished",fe=w,me(!1),_.visible=x.visible=C.visible=!1;const Ve=!ve&&(!ge||ee<ge);if(Ve){ge=ee;try{So.setItem(se,String(ge))}catch{}}U.textContent=ve?"Time up":Ve?"Personal best":"Finished",I.textContent=He(ee),N.textContent=(ge&&!Ve?"Best "+He(ge)+" · ":"")+"R to retry",ve?(G(3),G(-2,.15)):(G(12,.09),G(16,.19),G(19,.3),G(24,.46))}function P(ve,Ve){return ve.layout===Ve.layout&&ve.count===Ve.count&&ve.seconds===Ve.seconds&&ve.radius===Ve.radius}function J(ve){return ve.length&&ve.every((Ve,$)=>{if(r(Ve.x,Ve.z))return!1;if($===0)return!0;for(let he=.05;he<1;he+=.05)if(B.lerpVectors(ve[$-1],Ve,he),r(B.x,B.z))return!1;return!0})}function ue(){if(Re.length)return{rules:Z,route:Re,phase:ke,index:F,elapsed:ee,time:w,finishedAt:fe,progress:U.textContent,guide:N.textContent}}function Ee(ve,Ve){if(P(Rc(Ve),ve.rules)){if(!J(ve.route))return ne(Ve);Re!==ve.route&&ne(Ve,ve.route),{phase:ke,index:F,elapsed:ee,time:w,finishedAt:fe}=ve,ke==="running"?(me(!0),U.textContent=ve.progress,de()):(ke==="finished"||ke==="expired")&&(_.visible=x.visible=C.visible=!1,U.textContent=ve.progress,I.textContent=He(ee),N.textContent=ve.guide)}}function Me(ve,Ve,$=!1){const he=$!==ie;if(ie=$,!Ve){ke!=="idle"&&Ye();return}if(K!==Ve){const re=Rc(Ve);P(re,Z)&&J(Re)?K=Ve:ne(Ve)}w+=ve;const V=l()||c()||!ie&&(n.flying()||n.swimming());if(ke==="blocked"){A.hidden=V||w>5;return}if(he){if(ie&&!c())Ie();else if(ye(),!ie&&!ve)return}if(V){A.hidden=!0,ke==="running"&&!l()&&ye(),me(!1);return}if((ke==="expired"||ke==="finished")&&!ie&&w-fe>5&&(ye(),w=12),ke==="running"&&!a.hasAttribute("data-racing")&&me(!0),A.hidden=!1,ke==="running"||ke==="ready"){if(R.rotation.z=w*.84,R.position.y=.09*oo(w*3),g.opacity=.23+.08*rf(w*4),ke==="running"){ee+=ve;const Pe=Z.seconds-ee;if(I.textContent=He(Z.seconds?Pe:ee),I.style.color=Z.seconds&&Pe<3?"#ffb99b":"white",Z.seconds&&Pe<=0){D(!0);return}}const re=Re[F+1],Ce=re.x-n.position.x,Ue=re.z-n.position.z,qe=of(Ce,Ue);e.getWorldDirection(we);const X=Math.atan2(we.x*Ue-we.z*Ce,we.x*Ce+we.z*Ue);ke==="ready"&&!ie&&w>9&&(qe>6||Math.abs(X)>1)&&(A.hidden=!0),Math.abs(X)>.78?N.textContent=X<0?"← Turn left":"Turn right →":ke==="running"?N.textContent="Shift to sprint · R to retry":N.textContent="WASD to move · Shift to sprint"+(ge?" · Best "+He(ge):""),qe<=Z.radius*.92&&Math.abs(n.position.y-re.y)<1.6&&(_e=w,S.position.copy(_.position),S.rotation.copy(_.rotation),G([0,2,4,7,9,12,14,16][F%8]),n.cast(),ke="running",me(!0),U.textContent=++F+" / "+Z.count,I.textContent=He(Z.seconds?Z.seconds-ee:ee),F===Z.count?D(!1):de())}const Q=w-_e;if(S.visible=Q<.54,S.visible){const re=Q/.54;for(let Ce=0;Ce<S.count;Ce++){const Ue=Ce*ha*2/S.count,qe=Z.radius*(.8+re*(.8+.3*oo(Ce*3)));M.position.set(rf(Ue)*qe,oo(Ue)*qe-re*re*.7,oo(Ce)*re),M.rotation.set(re,Ue,Ue+re),M.scale.set(.17,.035,.06).multiplyScalar(1-re),M.updateMatrix(),S.setMatrixAt(Ce,M.matrix)}S.instanceMatrix.needsUpdate=!0}}function ze(){Ye(),k&&k.close().catch(()=>{}),S.dispose(),C.dispose();for(const ve of[y,m,d,b,h,f,p,g])ve.dispose()}function Be(){return{phase:ke,gate:F,total:Z.count,elapsed:ee,best:ge}}return{update:Me,state:Be,save:ue,resume:Ee,dispose:ze}}const ca=new z;function Ei(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;ca.copy(e),ca[n]=0,ca.normalize();const l=.5*o/(o+a),u=1-ca.angleTo(s)/c;return Math.sign(ca[t])===1?u*l:a/(o+a)+l+l*(1-u)}class $b extends Is{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,g=new z,y=.5/i;for(let m=0,d=0;m<u.length;m+=3,d+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*r,u[m+1]=l.y*Math.sign(a.y)+c.y*r,u[m+2]=l.z*Math.sign(a.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),h[d+0]=Ei(g,c,"z","y",r,n),h[d+1]=1-Ei(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),h[d+0]=1-Ei(g,c,"z","y",r,n),h[d+1]=1-Ei(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),h[d+0]=1-Ei(g,c,"x","z",r,e),h[d+1]=Ei(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),h[d+0]=1-Ei(g,c,"x","z",r,e),h[d+1]=1-Ei(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),h[d+0]=1-Ei(g,c,"x","y",r,e),h[d+1]=1-Ei(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),h[d+0]=Ei(g,c,"x","y",r,e),h[d+1]=1-Ei(g,c,"y","x",r,t);break}}}const np={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},af=Math.PI/180;function Zb([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new $b(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new Ao(.5,20,12):new Ii(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:h,normal:p,uv:g}=f.attributes,y=new ct(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),m=new Float32Array(h.count*3),d=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let b=0;b<h.count;b++){let _=g.getX(b),x=g.getY(b);if(u){const M=Math.floor(b*3/h.count),S=M===0?o:i,C=M===1?o:r;_*=S/l,x*=C/l,a==="planks"&&C>S&&([_,x]=[x,-_])}else s!=="ball"&&Math.abs(p.getY(b))>.9999?(_*=i/l,x*=o/l):(_*=d,x*=r/l);g.setXY(b,_+e*.317,x+n*.413);const R=.88+.12*(h.getY(b)/r+.5);m[3*b]=y.r*R,m[3*b+1]=y.g*R,m[3*b+2]=y.b*R}return f.setAttribute("color",new cn(m,3)),f.clearGroups(),f.rotateY(c*af).translate(e,t,n)}function Jb(s){const e=new Qe;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new Qe;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(np,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(Zb(a,c==="paint"?1:np[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Pn({roughness:.7}):Sb(a);l.vertexColors=!0;const u=new rt(c.length===1?c[0]:SM(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return cf.delete(s),e}function Qb(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const h=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:h,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*af),cos:Math.cos(u*af)})}return{radius:e,bodies:t}}const cf=new WeakMap;function u0(s){let e=cf.get(s);return e||(e=Qb(s),cf.set(s,e)),e}function e2(s){return u0(s).radius}function t2(s,e,t,n,i=0,r=1.62){for(const o of u0(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const b=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-b*b))}const u=e-o.x,f=t-o.z,{sin:h,cos:p}=o,g=o.a*l,y=o.b*l,m=Math.abs(u*p-f*h),d=Math.abs(u*h+f*p);if(!(m>g+n||d>y+n)){if(o.box){if(m<=g&&d<=y||Math.max(0,m-g)**2+Math.max(0,d-y)**2<n*n)return!0}else if(g===y){if(m*m+d*d<=(g+n)**2)return!0}else if((m/(g+n))**2+(d/(y+n))**2<=1)return!0}}return!1}function n2(s,e,t,n,i=-.75,r){const o=Eb(),a=new Map;new z,new z,new z,new z,new z;const c=new D1;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(m,d,b,_,x=!1){let R=1/0,M=-1/0;const S=x?12:2;for(let T=-S;T<=S;T++){const U=2.76*T/S;for(let I=-S;I<=S;I++){const N=2.15*I/S,k=t(m+_*U+b*N,d-b*U+_*N);R=Math.min(R,k),M=Math.max(M,k)}}const C=t(m+3.14*b,d+3.14*_),A=Math.max(C,M-.2);return{lo:R,hi:M,entry:C,base:A}}function h(m,d,b=d){}function p(m){m.removeFromParent(),m.traverse(d=>{if(d instanceof rt){d.geometry.dispose();for(const b of[d.material].flat())b.dispose()}})}function g(m,d,b,_){if(m!=="bridge"&&m!=="house"&&m!=="tower")return{y:m==="water"||m==="boat"?i:t(d,b),depth:0,drop:0};const x=Math.sin(_),R=Math.cos(_),{lo:M,hi:S,base:C,entry:A}=f(d,b,x,R,!0);let T=C,U=M;if(m==="bridge"){const I=[-5,5].map(N=>t(d+N*x,b+N*R));T=Math.max(i+.06,...I.map(N=>N-.11)),U=Math.min(...I);for(const N of[-1.48,1.48])for(const k of[-5.39,-4.61,4.61,5.39])U=Math.min(U,t(d+N*R+k*x,b-N*x+k*R))}else m==="tower"&&(T=Math.max(t(d,b),S-.5));return{y:T,depth:T-U,drop:C-A}}function y(m=[],d=!0){if(!Array.isArray(m))return;const b=new Set;for(const x of m){if(!(x?.kind==="prop"?Array.isArray(x.pieces)&&x.pieces.length&&x.pieces.every(M=>Array.isArray(M)&&["box","ball","cylinder","cone"].includes(M[0])&&M.length>=8&&M.slice(1,7).every(Number.isFinite)&&Math.min(M[4],M[5],M[6])>0&&typeof M[7]=="string"&&Number.isFinite(M[8]??0)):["house","tower","bridge"].includes(x?.kind))||!x.id||b.has(x.id)||![x.x,x.z,x.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");b.add(x.id)}const _=new Set(a.keys());for(const x of m){_.delete(x.id);const R=JSON.stringify(x),M=a.get(x.id);if(M?.key===R)continue;const S=JSON.stringify([x.kind,x.x,x.z,x.yaw,x.color,x.pieces,x.anchor]);if(M?.structure===S){Hb(M.group,x.style,x.finishes),Object.assign(M.group.userData,{style:x.style,finishes:x.finishes}),d&&n.build(M.group),M.key=R;continue}const{x:C,z:A}=x,T=x.yaw??0,U=x.kind==="prop"?x.pieces:void 0,{y:I,depth:N,drop:k}=g(U&&x.anchor==="water"?"water":x.kind,C,A,T),W=U?Jb(U):Vb(x.kind,x.color,x.style,x.finishes,N,k);W.userData.summerPart=x.kind,W.userData.summerLevelId=x.id,Object.assign(W.userData,{style:x.style,finishes:x.finishes,stepDrop:k}),U&&(W.userData.pieces=U,W.userData.radius=Math.max(.6,e2(U)+.28)),W.position.set(C,I,A),W.rotation.y=T,M&&p(M.group),s.add(W),a.set(x.id,{key:R,structure:S,group:W}),d&&n.build(W)}for(const x of _)p(a.get(x).group),a.delete(x)}return{sync:y,look:h,foundation:g,target:()=>l,baseHeight:(m,d,b,_=0)=>g(m,d,b,_).y,ids:()=>[...a.keys()],object:m=>a.get(m)?.group,floor(m,d,b){let _;for(const{group:x}of a.values()){const R=m-x.position.x,M=d-x.position.z;if(R*R+M*M>36)continue;const S=Math.sin(x.rotation.y),C=Math.cos(x.rotation.y),A=b===void 0?void 0:b-x.position.y,T=Bb(x.name,R*C-M*S,R*S+M*C,x.userData.stepDrop,A);T!==void 0&&(_=Math.max(_??-1/0,x.position.y+T))}return _},update(m){let d=!1;for(const{group:b}of a.values())kb(b,e.position,m)&&(d=!0);return d},blocks(m,d,b,_){for(const{group:x}of a.values()){const R=m-x.position.x,M=d-x.position.z;if(R*R+M*M>(x.userData.radius??6)**2)continue;const S=Math.sin(x.rotation.y),C=Math.cos(x.rotation.y),A=b===void 0?void 0:b-x.position.y;if(x.userData.pieces){if(t2(x.userData.pieces,R*C-M*S,R*S+M*C,.28,A,_))return!0}else if(zb(x.name,R*C-M*S,R*S+M*C,.28,x,A,_))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:m}of a.values())p(m)}}}const i2=!1,s2=!1,r2="day",o2=[],a2={rings:i2,swing:s2,mood:r2,builds:o2};document.documentElement.dataset.summerSketch="true";const{view:hn,part:Hn,commit:ip,current:sp}=wM(),{scene:Fn,renderer:eo,canvas:Ws,camera:jn}=hn,Cc=Hn("sound",Wb,Ws.parentElement),to="levels/main.level.json",rp=ob,op=void 0;if(rp!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),Cc.update(a,!0),n.update(hn.time+=o,o,a||!n.building())},e=function(o){if(!sp())return;hn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=Hn("game",lb,rp,hn),n=Hn("gameCompanion",tp,Fn,jn,void 0,void 0,!1);hn.ground=()=>0,hn.collisions=()=>!1,eo.shadowMap.enabled=eo.shadowMap.autoUpdate=!0;const i=ip(void 0,{activeScene:to,getState:()=>({game:t.state(),eye:jn.position.toArray(),direction:jn.getWorldDirection(new z).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),Cc.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:h.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:g.save(),race:p.save()}},e=function(S){c.restore(S.boat),l.restore(S.rowing);const C=S.relay&&!d.swing?S.relay.home:S.player;h.restore({...C,keys:[],playing:!1,nativeCapture:hn.nativeCapture}),d.swing&&S.relay&&g.resume(S.relay),!d.swing&&d.rings&&S.race&&p.resume(S.race,d.rings)},t=function(S,C){const A=hn.time+=S;h.update(S,C,c.control),g.update(S,C,d.swing),f.update(S)&&(eo.shadowMap.needsUpdate=!0),f.look(A,C||h.captured()||h.walking(),h.captured()),m.update(C),Cc.update(C),p.update(S,!d.swing&&d.rings,C),i.update(A),o.update(A),u.update(A,S,C),c.update(A,C),l.update(A,S,C,h.position,d.rowing),y.update(C,d.mood),r.update(jn.position),a.update(A);const T=new Set(d.builds?.map(k=>k.id)??[]),U=new Set([]);if(op?.previousLevel!==d.activeScene||!T.equals(U)||op?.irrigationCached===!1){d.irrigation={};for(const k of d.builds??[])if(k.kind==="plot"&&k.x!==void 0&&k.z!==void 0){const G=Math.hypot(k.x,k.z)<30&&Math.abs((k.y??0)-b)<5;d.irrigation[k.id]=G;const Z=f.object(k.id);Z&&(Z.traverse(K=>{K.userData&&K.userData.waterDrop&&(K.userData.waterDrop.visible=G),K.userData&&K.userData.glowMat&&(K.material.opacity=G?1:.7,K.material.needsUpdate=!0)}),k.watered=G)}}},n=function(S){if(!sp())return;hn.frame=requestAnimationFrame(n);const C=x.getMode()==="play";if(!C&&!h.captured()&&!h.walking()&&S>M&&S-M<32.333333333333336)return;const A=Math.min(.06,(S-M)/1e3);M=S,C||t(A,!1),x.tick(A,T=>t(T,!0))};hn.parts.has("game")&&(jn.copy(new Nn(68,jn.aspect,.08,1200),!1),Fn.background=Fn.environment=Fn.fog=null);const i=Hn("mountains",xb,Fn),r=Hn("valley",fb,Fn,eo),o=Hn("grass",Pb,Fn,r.ground),a=Hn("water",vb,Fn,eo,jn),c=Hn("boat",Ab,Fn,a.level,Ws.parentElement,r.ground,hn.blocks),l=Hn("rowingChallenge",Mb,Fn,Ws.parentElement,a.level,c),u=Hn("summer",tp,Fn,jn,r.ground,r.avoidance),f=Hn("site",n2,Fn,jn,r.ground,u,a.level,r.clearSite);hn.ground=(S,C,A)=>f.floor(S,C,A)??r.ground(S,C);const h=Hn("player",qb,Fn,jn,Ws,hn.support,hn.blocks,a.level),p=Hn("pulse",Kb,Fn,jn,Ws,h,hn.support,hn.blocks,a.level),g=Hn("swing",Fb,Fn,jn,Ws,h),y=Hn("direction",Db,Fn,Ws),m=Hn("hand",Gb,Fn,jn,Ws,f,hn.place,hn.finish);let d=a2;const b=-.75;f.sync(d.builds,!1),d.irrigation=d.irrigation??{};let _;hn.bridge?.getMode()==="play"&&(_=s());const x=ip(h,{activeScene:to,getState:()=>({swimming:h.swimming(),underwater:h.underwater(),flying:h.flying(),swing:g.state(),mood:y.state(),rowing:l.state(),race:p.state(),player:h.position.toArray(),boat:c.state(),rings:d.rings,builds:f.ids(),eye:jn.position.toArray(),direction:jn.getWorldDirection(new z).toArray(),target:f.target()}),setMode(S){const C=S==="play";Cc.update(C),m.update(C),C&&(_&&(p.update(0,!d.swing&&d.rings,!1),g.update(0,!1,d.swing)),_??=s(),c.reset(),l.reset(),h.reset()),p.update(0,!d.swing&&d.rings,C),g.update(0,C,d.swing),C||(h.update(0,!1),_&&(e(_),_=void 0),f.look(hn.time,!1))},loadScene:R},u.build,t);window.addEventListener("summer:water-plot",S=>{const C=d.builds?.filter(A=>A.kind==="plot")??[];for(const A of C){d.irrigation||(d.irrigation={}),d.irrigation[A.id]=!0;const T=f.object(A.id);T&&T.traverse(U=>{U instanceof rt&&(U.userData&&U.userData.glowMat&&(U.userData.glowMat.opacity=1),U.material&&(U.material.needsUpdate=!0))})}});async function R(S){const C=++hn.levelVersion;if(S.replace(/^\.\//,"")!==to)throw new Error("Unknown level "+S);const A=await fetch("./"+to,{cache:"no-store"});if(!A.ok)throw new Error("Cannot load "+to);const T=await A.json();if(C===hn.levelVersion){if(!Array.isArray(T?.builds))throw new Error("Incomplete level. Kept the current world.");if(hn.options.loadScene!==R)return hn.options.loadScene?.(to);f.sync(T.builds),eo.shadowMap.needsUpdate=!0,d=T}}let M=performance.now();n(M)}document.querySelector("#summer-loader")?.remove();const c2=document.getElementById("loader-overlay"),l2=document.getElementById("loader-percent");document.getElementById("loader-subtext");const u2=document.getElementById("loader-progress-fill");setTimeout(()=>{c2.classList.add("is-hidden")},1e3);let la=0;const f2=setInterval(()=>{la+=Math.random()*15,la>=95&&(la=95,clearInterval(f2)),l2.textContent=Math.round(la)+"%",u2.style.width=la+"%"},200);
