(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ff="172",k0=0,mh=1,z0=2,cp=1,lp=2,Es=3,rs=0,Qn=1,xi=2,$s=0,ao=1,va=2,gh=3,xh=4,B0=5,pr=100,H0=101,V0=102,G0=103,W0=104,X0=200,q0=201,Y0=202,j0=203,uu=204,fu=205,K0=206,$0=207,Z0=208,J0=209,Q0=210,em=211,tm=212,nm=213,im=214,hu=0,du=1,pu=2,po=3,mu=4,gu=5,xu=6,vu=7,up=0,sm=1,rm=2,Zs=0,om=1,am=2,cm=3,lm=4,um=5,fm=6,hm=7,_u="attached",dm="detached",fp=300,mo=301,go=302,yu=303,Mu=304,Yc=306,os=1e3,js=1001,Vc=1002,ei=1003,hp=1004,la=1005,ai=1006,Dc=1007,As=1008,as=1009,dp=1010,pp=1011,_a=1012,hf=1013,_r=1014,Xi=1015,Eo=1016,df=1017,pf=1018,xo=1020,mp=35902,gp=1021,xp=1022,Li=1023,vp=1024,_p=1025,co=1026,vo=1027,jc=1028,mf=1029,yp=1030,gf=1031,xf=1033,Nc=33776,Uc=33777,Fc=33778,Oc=33779,bu=35840,wu=35841,Su=35842,Eu=35843,Tu=36196,Au=37492,Ru=37496,Cu=37808,Pu=37809,Lu=37810,Iu=37811,Du=37812,Nu=37813,Uu=37814,Fu=37815,Ou=37816,ku=37817,zu=37818,Bu=37819,Hu=37820,Vu=37821,kc=36492,Gu=36494,Wu=36495,Mp=36283,Xu=36284,qu=36285,Yu=36286,ya=2300,Ma=2301,xl=2302,vh=2400,_h=2401,yh=2402,pm=2500,mm=0,bp=1,ju=2,gm=3200,xm=3201,wp=0,vm=1,Ys="",vn="srgb",ti="srgb-linear",Gc="linear",sn="srgb",Dr=7680,Mh=519,_m=512,ym=513,Mm=514,Sp=515,bm=516,wm=517,Sm=518,Em=519,Ku=35044,Tm=35048,bh="300 es",Rs=2e3,Wc=2001;class To{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wh=1234567;const ha=Math.PI/180,_o=180/Math.PI;function Ii(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function vf(s,e){return(s%e+e)%e}function Am(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Rm(s,e,t){return s!==e?(t-s)/(e-s):0}function da(s,e,t){return(1-t)*s+t*e}function Cm(s,e,t,n){return da(s,e,1-Math.exp(-t*n))}function Pm(s,e=1){return e-Math.abs(vf(s,e*2)-e)}function Lm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Im(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Dm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Nm(s,e){return s+Math.random()*(e-s)}function Um(s){return s*(.5-Math.random())}function Fm(s){s!==void 0&&(wh=s);let e=wh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(s){return s*ha}function km(s){return s*_o}function zm(s){return(s&s-1)===0&&s!==0}function Bm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Hm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Vm(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Xn={DEG2RAD:ha,RAD2DEG:_o,generateUUID:Ii,clamp:Pt,euclideanModulo:vf,mapLinear:Am,inverseLerp:Rm,lerp:da,damp:Cm,pingpong:Pm,smoothstep:Lm,smootherstep:Im,randInt:Dm,randFloat:Nm,randFloatSpread:Um,seededRandom:Fm,degToRad:Om,radToDeg:km,isPowerOfTwo:zm,ceilPowerOfTwo:Bm,floorPowerOfTwo:Hm,setQuaternionFromProperEuler:Vm,normalize:Qt,denormalize:Wi};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class At{constructor(e,t,n,i,r,o,a,c,l){At.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],y=i[0],m=i[3],d=i[6],b=i[1],_=i[4],x=i[7],A=i[2],M=i[5],w=i[8];return r[0]=o*y+a*b+c*A,r[3]=o*m+a*_+c*M,r[6]=o*d+a*x+c*w,r[1]=l*y+u*b+f*A,r[4]=l*m+u*_+f*M,r[7]=l*d+u*x+f*w,r[2]=h*y+p*b+g*A,r[5]=h*m+p*_+g*M,r[8]=h*d+p*x+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,p=l*r-o*c,g=t*f+n*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=f*y,e[1]=(i*l-u*n)*y,e[2]=(a*n-i*o)*y,e[3]=h*y,e[4]=(u*t-i*c)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vl.makeScale(e,t)),this}rotate(e){return this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vl=new At;function Ep(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ba(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gm(){const s=ba("canvas");return s.style.display="block",s}const Sh={};function no(s){s in Sh||(Sh[s]=!0,console.warn(s))}function Wm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Xm(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qm(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Eh=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){const s={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===sn&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===sn&&(i.r=lo(i.r),i.g=lo(i.g),i.b=lo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ys?Gc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ti]:{primaries:e,whitePoint:n,transfer:Gc,toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:sn,toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),s}const Vt=Ym();function Cs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Nr;class jm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nr===void 0&&(Nr=ba("canvas")),Nr.width=e.width,Nr.height=e.height;const n=Nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ba("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cs(t[n]/255)*255):t[n]=Cs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Km=0;class Tp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(_l(i[o].image)):r.push(_l(i[o]))}else r=_l(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function _l(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $m=0;class gn extends To{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,n=js,i=js,r=ai,o=As,a=Li,c=as,l=gn.DEFAULT_ANISOTROPY,u=Ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ii(),this.name="",this.source=new Tp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case js:e.x=e.x<0?0:1;break;case Vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case js:e.y=e.y<0?0:1;break;case Vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=fp;gn.DEFAULT_ANISOTROPY=1;class Ot{constructor(e=0,t=0,n=0,i=1){Ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],g=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(p+1)/2,A=(d+1)/2,M=(u+h)/4,w=(f+y)/4,R=(g+m)/4;return _>x&&_>A?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=M/n,r=w/n):x>A?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=M/i,r=R/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=w/r,i=R/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-y)/b,this.z=(h-u)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zm extends To{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new gn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Tp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends Zm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ap extends gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ei,this.minFilter=ei,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jm extends gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ei,this.minFilter=ei,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(f!==y||c!==h||l!==p||u!==g){let m=1-a;const d=c*h+l*p+u*g+f*y,b=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){const A=Math.sqrt(_),M=Math.atan2(A,d*b);m=Math.sin(m*M)/A,a=Math.sin(a*M)/A}const x=a*b;if(c=c*m+h*x,l=l*m+p*x,u=u*m+g*x,f=f*m+y*x,m===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*p-l*h,e[t+1]=c*g+u*h+l*f-a*p,e[t+2]=l*g+u*p+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),h=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yl=new k,Ah=new cs;class En{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),Ja.subVectors(this.max,Vo),Ur.subVectors(e.a,Vo),Fr.subVectors(e.b,Vo),Or.subVectors(e.c,Vo),Us.subVectors(Fr,Ur),Fs.subVectors(Or,Fr),rr.subVectors(Ur,Or);let t=[0,-Us.z,Us.y,0,-Fs.z,Fs.y,0,-rr.z,rr.y,Us.z,0,-Us.x,Fs.z,0,-Fs.x,rr.z,0,-rr.x,-Us.y,Us.x,0,-Fs.y,Fs.x,0,-rr.y,rr.x,0];return!Ml(t,Ur,Fr,Or,Ja)||(t=[1,0,0,0,1,0,0,0,1],!Ml(t,Ur,Fr,Or,Ja))?!1:(Qa.crossVectors(Us,Fs),t=[Qa.x,Qa.y,Qa.z],Ml(t,Ur,Fr,Or,Ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _s=[new k,new k,new k,new k,new k,new k,new k,new k],zi=new k,Za=new En,Ur=new k,Fr=new k,Or=new k,Us=new k,Fs=new k,rr=new k,Vo=new k,Ja=new k,Qa=new k,or=new k;function Ml(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){or.fromArray(s,r);const a=i.x*Math.abs(or.x)+i.y*Math.abs(or.y)+i.z*Math.abs(or.z),c=e.dot(or),l=t.dot(or),u=n.dot(or);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Qm=new En,Go=new k,bl=new k;class Yi{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Qm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);const t=Go.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Go,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(bl)),this.expandByPoint(Go.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ys=new k,wl=new k,ec=new k,Os=new k,Sl=new k,tc=new k,El=new k;class yr{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){wl.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),Os.copy(this.origin).sub(wl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ec),a=Os.dot(this.direction),c=-Os.dot(ec),l=Os.lengthSq(),u=Math.abs(1-o*o);let f,h,p,g;if(u>0)if(f=o*c-a,h=o*a-c,g=r*u,f>=0)if(h>=-g)if(h<=g){const y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(wl).addScaledVector(ec,h),p}intersectSphere(e,t){ys.subVectors(e.center,this.origin);const n=ys.dot(this.direction),i=ys.dot(ys)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,i,r){Sl.subVectors(t,e),tc.subVectors(n,e),El.crossVectors(Sl,tc);let o=this.direction.dot(El),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Os.subVectors(this.origin,e);const c=a*this.direction.dot(tc.crossVectors(Os,tc));if(c<0)return null;const l=a*this.direction.dot(Sl.cross(Os));if(l<0||c+l>o)return null;const u=-a*Os.dot(El);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,n,i,r,o,a,c,l,u,f,h,p,g,y,m){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,h,p,g,y,m)}set(e,t,n,i,r,o,a,c,l,u,f,h,p,g,y,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/kr.setFromMatrixColumn(e,0).length(),r=1/kr.setFromMatrixColumn(e,1).length(),o=1/kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,p=o*f,g=a*u,y=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=h-y*l,t[9]=-a*c,t[2]=y-h*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,p=c*f,g=l*u,y=l*f;t[0]=h+y*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=y+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,p=c*f,g=l*u,y=l*f;t[0]=h-y*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,p=o*f,g=a*u,y=a*f;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+y,t[1]=c*f,t[5]=y*l+h,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,p=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+g,t[10]=h-y*f}else if(e.order==="XZY"){const h=o*c,p=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+y,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eg,e,tg)}lookAt(e,t,n){const i=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),ks.crossVectors(n,pi),ks.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),ks.crossVectors(n,pi)),ks.normalize(),nc.crossVectors(pi,ks),i[0]=ks.x,i[4]=nc.x,i[8]=pi.x,i[1]=ks.y,i[5]=nc.y,i[9]=pi.y,i[2]=ks.z,i[6]=nc.z,i[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],y=n[6],m=n[10],d=n[14],b=n[3],_=n[7],x=n[11],A=n[15],M=i[0],w=i[4],R=i[8],E=i[12],S=i[1],U=i[5],L=i[9],N=i[13],O=i[2],W=i[6],G=i[10],$=i[14],q=i[3],ie=i[7],ue=i[11],me=i[15];return r[0]=o*M+a*S+c*O+l*q,r[4]=o*w+a*U+c*W+l*ie,r[8]=o*R+a*L+c*G+l*ue,r[12]=o*E+a*N+c*$+l*me,r[1]=u*M+f*S+h*O+p*q,r[5]=u*w+f*U+h*W+p*ie,r[9]=u*R+f*L+h*G+p*ue,r[13]=u*E+f*N+h*$+p*me,r[2]=g*M+y*S+m*O+d*q,r[6]=g*w+y*U+m*W+d*ie,r[10]=g*R+y*L+m*G+d*ue,r[14]=g*E+y*N+m*$+d*me,r[3]=b*M+_*S+x*O+A*q,r[7]=b*w+_*U+x*W+A*ie,r[11]=b*R+_*L+x*G+A*ue,r[15]=b*E+_*N+x*$+A*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],y=e[7],m=e[11],d=e[15];return g*(+r*c*f-i*l*f-r*a*h+n*l*h+i*a*p-n*c*p)+y*(+t*c*p-t*l*h+r*o*h-i*o*p+i*l*u-r*c*u)+m*(+t*l*f-t*a*p-r*o*f+n*o*p+r*a*u-n*l*u)+d*(-i*a*u-t*c*f+t*a*h+i*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],y=e[13],m=e[14],d=e[15],b=f*m*l-y*h*l+y*c*p-a*m*p-f*c*d+a*h*d,_=g*h*l-u*m*l-g*c*p+o*m*p+u*c*d-o*h*d,x=u*y*l-g*f*l+g*a*p-o*y*p-u*a*d+o*f*d,A=g*f*c-u*y*c-g*a*h+o*y*h+u*a*m-o*f*m,M=t*b+n*_+i*x+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=b*w,e[1]=(y*h*r-f*m*r-y*i*p+n*m*p+f*i*d-n*h*d)*w,e[2]=(a*m*r-y*c*r+y*i*l-n*m*l-a*i*d+n*c*d)*w,e[3]=(f*c*r-a*h*r-f*i*l+n*h*l+a*i*p-n*c*p)*w,e[4]=_*w,e[5]=(u*m*r-g*h*r+g*i*p-t*m*p-u*i*d+t*h*d)*w,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*d-t*c*d)*w,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*p+t*c*p)*w,e[8]=x*w,e[9]=(g*f*r-u*y*r-g*n*p+t*y*p+u*n*d-t*f*d)*w,e[10]=(o*y*r-g*a*r+g*n*l-t*y*l-o*n*d+t*a*d)*w,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*p-t*a*p)*w,e[12]=A*w,e[13]=(u*y*i-g*f*i+g*n*h-t*y*h-u*n*m+t*f*m)*w,e[14]=(g*a*i-o*y*i-g*n*c+t*y*c+o*n*m-t*a*m)*w,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*h+t*a*h)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,p=r*u,g=r*f,y=o*u,m=o*f,d=a*f,b=c*l,_=c*u,x=c*f,A=n.x,M=n.y,w=n.z;return i[0]=(1-(y+d))*A,i[1]=(p+x)*A,i[2]=(g-_)*A,i[3]=0,i[4]=(p-x)*M,i[5]=(1-(h+d))*M,i[6]=(m+b)*M,i[7]=0,i[8]=(g+_)*w,i[9]=(m-b)*w,i[10]=(1-(h+y))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=kr.set(i[0],i[1],i[2]).length();const o=kr.set(i[4],i[5],i[6]).length(),a=kr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Bi.copy(this);const l=1/r,u=1/o,f=1/a;return Bi.elements[0]*=l,Bi.elements[1]*=l,Bi.elements[2]*=l,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=f,Bi.elements[9]*=f,Bi.elements[10]*=f,t.setFromRotationMatrix(Bi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Rs){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let p,g;if(a===Rs)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Wc)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Rs){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),h=(t+e)*l,p=(n+i)*u;let g,y;if(a===Rs)g=(o+r)*f,y=-2*f;else if(a===Wc)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const kr=new k,Bi=new pt,eg=new k(0,0,0),tg=new k(1,1,1),ks=new k,nc=new k,pi=new k,Rh=new pt,Ch=new cs;class qi{constructor(e=0,t=0,n=0,i=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class _f{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ng=0;const Ph=new k,zr=new cs,Ms=new pt,ic=new k,Wo=new k,ig=new k,sg=new cs,Lh=new k(1,0,0),Ih=new k(0,1,0),Dh=new k(0,0,1),Nh={type:"added"},rg={type:"removed"},Br={type:"childadded",child:null},Tl={type:"childremoved",child:null};class tn extends To{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new k,t=new qi,n=new cs,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new At}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _f,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ic.copy(e):ic.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(Wo,ic,this.up):Ms.lookAt(ic,Wo,this.up),this.quaternion.setFromRotationMatrix(Ms),i&&(Ms.extractRotation(i.matrixWorld),zr.setFromRotationMatrix(Ms),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nh),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rg),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nh),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,sg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}tn.DEFAULT_UP=new k(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hi=new k,bs=new k,Al=new k,ws=new k,Hr=new k,Vr=new k,Uh=new k,Rl=new k,Cl=new k,Pl=new k,Ll=new Ot,Il=new Ot,Dl=new Ot;class vi{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hi.subVectors(e,t),i.cross(Hi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Hi.subVectors(i,t),bs.subVectors(n,t),Al.subVectors(e,t);const o=Hi.dot(Hi),a=Hi.dot(bs),c=Hi.dot(Al),l=bs.dot(bs),u=bs.dot(Al),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ws.x),c.addScaledVector(o,ws.y),c.addScaledVector(a,ws.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ll.setScalar(0),Il.setScalar(0),Dl.setScalar(0),Ll.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ll,r.x),o.addScaledVector(Il,r.y),o.addScaledVector(Dl,r.z),o}static isFrontFacing(e,t,n,i){return Hi.subVectors(n,t),bs.subVectors(e,t),Hi.cross(bs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Hi.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return vi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Hr.subVectors(i,n),Vr.subVectors(r,n),Rl.subVectors(e,n);const c=Hr.dot(Rl),l=Vr.dot(Rl);if(c<=0&&l<=0)return t.copy(n);Cl.subVectors(e,i);const u=Hr.dot(Cl),f=Vr.dot(Cl);if(u>=0&&f<=u)return t.copy(i);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Hr,o);Pl.subVectors(e,r);const p=Hr.dot(Pl),g=Vr.dot(Pl);if(g>=0&&p<=g)return t.copy(r);const y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Vr,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Uh.subVectors(r,i),a=(f-u)/(f-u+(p-g)),t.copy(i).addScaledVector(Uh,a);const d=1/(m+y+h);return o=y*d,a=h*d,t.copy(n).addScaledVector(Hr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},sc={h:0,s:0,l:0};function Nl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class at{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Vt.workingColorSpace){if(e=vf(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nl(o,r,e+1/3),this.g=Nl(o,r,e),this.b=Nl(o,r,e-1/3)}return Vt.toWorkingColorSpace(this,i),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const n=Rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return Vt.fromWorkingColorSpace(Gn.copy(this),e),Math.round(Pt(Gn.r*255,0,255))*65536+Math.round(Pt(Gn.g*255,0,255))*256+Math.round(Pt(Gn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.fromWorkingColorSpace(Gn.copy(this),t);const n=Gn.r,i=Gn.g,r=Gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=vn){Vt.fromWorkingColorSpace(Gn.copy(this),e);const t=Gn.r,n=Gn.g,i=Gn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zs),this.setHSL(zs.h+e,zs.s+t,zs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zs),e.getHSL(sc);const n=da(zs.h,sc.h,t),i=da(zs.s,sc.s,t),r=da(zs.l,sc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new at;at.NAMES=Rp;let og=0;class Di extends To{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=ao,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=fu,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(n.blending=this.blending),this.side!==rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uu&&(n.blendSrc=this.blendSrc),this.blendDst!==fu&&(n.blendDst=this.blendDst),this.blendEquation!==pr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _n extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sn=new k,rc=new Ke;class an{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXY(t,rc.x,rc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ku&&(e.usage=this.usage),e}}class Cp extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Pp extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class kt extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ag=0;const Ti=new pt,Ul=new tn,Gr=new k,mi=new En,Xo=new En,Un=new k;class Jt extends To{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ep(e)?Pp:Cp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new At().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(mi.min,Xo.min),mi.expandByPoint(Un),Un.addVectors(mi.max,Xo.max),mi.expandByPoint(Un)):(mi.expandByPoint(Xo.min),mi.expandByPoint(Xo.max))}mi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Un.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Un));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Un.fromBufferAttribute(a,l),c&&(Gr.fromBufferAttribute(e,l),Un.add(Gr)),i=Math.max(i,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new k,c[R]=new k;const l=new k,u=new k,f=new k,h=new Ke,p=new Ke,g=new Ke,y=new k,m=new k;function d(R,E,S){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,S),h.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),u.sub(l),f.sub(l),p.sub(h),g.sub(h);const U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),a[R].add(y),a[E].add(y),a[S].add(y),c[R].add(m),c[E].add(m),c[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,E=b.length;R<E;++R){const S=b[R],U=S.start,L=S.count;for(let N=U,O=U+L;N<O;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const _=new k,x=new k,A=new k,M=new k;function w(R){A.fromBufferAttribute(i,R),M.copy(A);const E=a[R];_.copy(E),_.sub(A.multiplyScalar(A.dot(E))).normalize(),x.crossVectors(M,E);const U=x.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,U)}for(let R=0,E=b.length;R<E;++R){const S=b[R],U=S.start,L=S.count;for(let N=U,O=U+L;N<O;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,f=new k;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*u;for(let d=0;d<u;d++)h[g++]=l[p++]}return new an(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fh=new pt,ar=new yr,oc=new Yi,Oh=new k,ac=new k,cc=new k,lc=new k,Fl=new k,uc=new k,kh=new k,fc=new k;class st extends tn{constructor(e=new Jt,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){uc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Fl.fromBufferAttribute(f,e),o?uc.addScaledVector(Fl,u):uc.addScaledVector(Fl.sub(t),u))}t.add(uc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(oc.containsPoint(ar.origin)===!1&&(ar.intersectSphere(oc,Oh)===null||ar.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Fh.copy(r).invert(),ar.copy(e.ray).applyMatrix4(Fh),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){const m=h[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,A=_;x<A;x+=3){const M=a.getX(x),w=a.getX(x+1),R=a.getX(x+2);i=hc(this,d,e,n,l,u,f,M,w,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){const b=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);i=hc(this,o,e,n,l,u,f,b,_,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){const m=h[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,A=_;x<A;x+=3){const M=x,w=x+1,R=x+2;i=hc(this,d,e,n,l,u,f,M,w,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){const b=m,_=m+1,x=m+2;i=hc(this,o,e,n,l,u,f,b,_,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function cg(s,e,t,n,i,r,o,a){let c;if(e.side===Qn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===rs,a),c===null)return null;fc.copy(a),fc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(fc);return l<t.near||l>t.far?null:{distance:l,point:fc.clone(),object:s}}function hc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,ac),s.getVertexPosition(c,cc),s.getVertexPosition(l,lc);const u=cg(s,e,t,n,ac,cc,lc,kh);if(u){const f=new k;vi.getBarycoord(kh,ac,cc,lc,f),i&&(u.uv=vi.getInterpolatedAttribute(i,a,c,l,f,new Ke)),r&&(u.uv1=vi.getInterpolatedAttribute(r,a,c,l,f,new Ke)),o&&(u.normal=vi.getInterpolatedAttribute(o,a,c,l,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new k,materialIndex:0};vi.getNormal(ac,cc,lc,h.normal),u.face=h,u.barycoord=f}return u}class Ls extends Jt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(f,2));function g(y,m,d,b,_,x,A,M,w,R,E){const S=x/w,U=A/R,L=x/2,N=A/2,O=M/2,W=w+1,G=R+1;let $=0,q=0;const ie=new k;for(let ue=0;ue<G;ue++){const me=ue*U-N;for(let Ce=0;Ce<W;Ce++){const Fe=Ce*S-L;ie[y]=Fe*b,ie[m]=me*_,ie[d]=O,l.push(ie.x,ie.y,ie.z),ie[y]=0,ie[m]=0,ie[d]=M>0?1:-1,u.push(ie.x,ie.y,ie.z),f.push(Ce/w),f.push(1-ue/R),$+=1}}for(let ue=0;ue<R;ue++)for(let me=0;me<w;me++){const Ce=h+me+W*ue,Fe=h+me+W*(ue+1),se=h+(me+1)+W*(ue+1),ge=h+(me+1)+W*ue;c.push(Ce,Fe,ge),c.push(Fe,se,ge),q+=6}a.addGroup(p,q,E),p+=q,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Zn(s){const e={};for(let t=0;t<s.length;t++){const n=yo(s[t]);for(const i in n)e[i]=n[i]}return e}function lg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Lp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}const ug={clone:yo,merge:Zn};var fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ip extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Rs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bs=new k,zh=new Ke,Bh=new Ke;class Fn extends Ip{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,zh,Bh),t.subVectors(Bh,zh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wr=-90,Xr=1;class dg extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Fn(Wr,Xr,e,t);i.layers=this.layers,this.add(i);const r=new Fn(Wr,Xr,e,t);r.layers=this.layers,this.add(r);const o=new Fn(Wr,Xr,e,t);o.layers=this.layers,this.add(o);const a=new Fn(Wr,Xr,e,t);a.layers=this.layers,this.add(a);const c=new Fn(Wr,Xr,e,t);c.layers=this.layers,this.add(c);const l=new Fn(Wr,Xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Rs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Dp extends gn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:mo,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pg extends Qs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Dp(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ls(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qn,blending:$s});r.uniforms.tEquirect.value=t;const o=new st(i,r),a=t.minFilter;return t.minFilter===As&&(t.minFilter=ai),new dg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Js{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new at(e),this.near=t,this.far=n}clone(){return new Js(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Np extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class yf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kn=new k;class Mr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Up extends Di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qr;const qo=new k,Yr=new k,jr=new k,Kr=new Ke,Yo=new Ke,Fp=new pt,dc=new k,jo=new k,pc=new k,Hh=new Ke,Ol=new Ke,Vh=new Ke;class mg extends tn{constructor(e=new Up){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new Jt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yf(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Mr(n,3,0,!1)),qr.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=qr,this.material=e,this.center=new Ke(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Fp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-jr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;mc(dc.set(-.5,-.5,0),jr,o,Yr,i,r),mc(jo.set(.5,-.5,0),jr,o,Yr,i,r),mc(pc.set(.5,.5,0),jr,o,Yr,i,r),Hh.set(0,0),Ol.set(1,0),Vh.set(1,1);let a=e.ray.intersectTriangle(dc,jo,pc,!1,qo);if(a===null&&(mc(jo.set(-.5,.5,0),jr,o,Yr,i,r),Ol.set(0,1),a=e.ray.intersectTriangle(dc,pc,jo,!1,qo),a===null))return;const c=e.ray.origin.distanceTo(qo);c<e.near||c>e.far||t.push({distance:c,point:qo.clone(),uv:vi.getInterpolation(qo,dc,jo,pc,Hh,Ol,Vh,new Ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function mc(s,e,t,n,i,r){Kr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Yo.x=r*Kr.x-i*Kr.y,Yo.y=i*Kr.x+r*Kr.y):Yo.copy(Kr),s.copy(e),s.x+=Yo.x,s.y+=Yo.y,s.applyMatrix4(Fp)}const Gh=new k,Wh=new Ot,Xh=new Ot,gg=new k,qh=new pt,gc=new k,kl=new Yi,Yh=new pt,zl=new yr;class Ra extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new pt,this.bindMatrixInverse=new pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gc),this.boundingBox.expandByPoint(gc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gc),this.boundingSphere.expandByPoint(gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(i),e.ray.intersectsSphere(kl)!==!1&&(Yh.copy(i).invert(),zl.copy(e.ray).applyMatrix4(Yh),!(this.boundingBox!==null&&zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Wh.fromBufferAttribute(i.attributes.skinIndex,e),Xh.fromBufferAttribute(i.attributes.skinWeight,e),Gh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Xh.getComponent(r);if(o!==0){const a=Wh.getComponent(r);qh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(gg.copy(Gh).applyMatrix4(qh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Op extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Mf extends gn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=ei,u=ei,f,h){super(null,o,a,c,l,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jh=new pt,xg=new pt;class bf{constructor(e=[],t=[]){this.uuid=Ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new pt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:xg;jh.multiplyMatrices(a,t[r]),jh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new bf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Mf(t,e,e,Li,Xi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Op),this.bones.push(o),this.boneInverses.push(new pt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class $u extends an{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $r=new pt,Kh=new pt,xc=[],$h=new En,vg=new pt,Ko=new st,$o=new Yi;class Ui extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $u(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),$h.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union($h)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),$o.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union($o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(n),e.ray.intersectsSphere($o)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$r),Kh.multiplyMatrices(n,$r),Ko.matrixWorld=Kh,Ko.raycast(e,xc);for(let o=0,a=xc.length;o<a;o++){const c=xc[o];c.instanceId=r,c.object=this,t.push(c)}xc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $u(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mf(new Float32Array(i*this.count),i,this.count,jc,Xi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Bl=new k,_g=new k,yg=new At;class Ws{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Bl.subVectors(n,t).cross(_g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Bl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||yg.getNormalMatrix(e),i=this.coplanarPoint(Bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cr=new Yi,vc=new k;class Kc{constructor(e=new Ws,t=new Ws,n=new Ws,i=new Ws,r=new Ws,o=new Ws){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rs){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],h=i[7],p=i[8],g=i[9],y=i[10],m=i[11],d=i[12],b=i[13],_=i[14],x=i[15];if(n[0].setComponents(c-r,h-l,m-p,x-d).normalize(),n[1].setComponents(c+r,h+l,m+p,x+d).normalize(),n[2].setComponents(c+o,h+u,m+g,x+b).normalize(),n[3].setComponents(c-o,h-u,m-g,x-b).normalize(),n[4].setComponents(c-a,h-f,m-y,x-_).normalize(),t===Rs)n[5].setComponents(c+a,h+f,m+y,x+_).normalize();else if(t===Wc)n[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){return cr.center.set(0,0,0),cr.radius=.7071067811865476,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(vc.x=i.normal.x>0?e.max.x:e.min.x,vc.y=i.normal.y>0?e.max.y:e.min.y,vc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $c extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Xc=new k,qc=new k,Zh=new pt,Zo=new yr,_c=new Yi,Hl=new k,Jh=new k;class wf extends tn{constructor(e=new Jt,t=new $c){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Xc.fromBufferAttribute(t,i-1),qc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Xc.distanceTo(qc);e.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(i),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;Zh.copy(i).invert(),Zo.copy(e.ray).applyMatrix4(Zh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=l){const d=u.getX(y),b=u.getX(y+1),_=yc(this,e,Zo,c,d,b);_&&t.push(_)}if(this.isLineLoop){const y=u.getX(g-1),m=u.getX(p),d=yc(this,e,Zo,c,y,m);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=l){const d=yc(this,e,Zo,c,y,y+1);d&&t.push(d)}if(this.isLineLoop){const y=yc(this,e,Zo,c,g-1,p);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yc(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Xc.fromBufferAttribute(o,i),qc.fromBufferAttribute(o,r),t.distanceSqToSegment(Xc,qc,Hl,Jh)>n)return;Hl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Hl);if(!(c<e.near||c>e.far))return{distance:c,point:Jh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Qh=new k,ed=new k;class Sf extends wf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Qh.fromBufferAttribute(t,i),ed.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qh.distanceTo(ed);e.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mg extends wf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class kp extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const td=new pt,Zu=new yr,Mc=new Yi,bc=new k;class Ef extends tn{constructor(e=new Jt,t=new kp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(i),Mc.radius+=r,e.ray.intersectsSphere(Mc)===!1)return;td.copy(i).invert(),Zu.copy(e.ray).applyMatrix4(td);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=h,y=p;g<y;g++){const m=l.getX(g);bc.fromBufferAttribute(f,m),nd(bc,m,c,i,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,y=p;g<y;g++)bc.fromBufferAttribute(f,g),nd(bc,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function nd(s,e,t,n,i,r,o){const a=Zu.distanceSqToPoint(s);if(a<t){const c=new k;Zu.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class tt extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ju extends gn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zp extends gn{constructor(e,t,n,i,r,o,a,c,l,u=co){if(u!==co&&u!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===co&&(n=_r),n===void 0&&u===vo&&(n=xo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ei,this.minFilter=c!==void 0?c:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ls{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,p=(o-u)/h;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ke:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new k,i=[],r=[],o=[],a=new k,c=new pt;for(let p=0;p<=e;p++){const g=p/e;i[p]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Pt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Pt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Tf extends ls{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ke){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bg extends Tf{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Af(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,i(o,a,h,p)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const wc=new k,Vl=new Af,Gl=new Af,Wl=new Af;class wg extends ls{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(wc.subVectors(i[0],i[1]).add(i[0]),l=wc);const f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(wc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=wc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Vl.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,y,m),Gl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,y,m),Wl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Gl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Wl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Vl.calc(c),Gl.calc(c),Wl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function id(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Sg(s,e){const t=1-s;return t*t*e}function Eg(s,e){return 2*(1-s)*s*e}function Tg(s,e){return s*s*e}function pa(s,e,t,n){return Sg(s,e)+Eg(s,t)+Tg(s,n)}function Ag(s,e){const t=1-s;return t*t*t*e}function Rg(s,e){const t=1-s;return 3*t*t*s*e}function Cg(s,e){return 3*(1-s)*s*s*e}function Pg(s,e){return s*s*s*e}function ma(s,e,t,n,i){return Ag(s,e)+Rg(s,t)+Cg(s,n)+Pg(s,i)}class Bp extends ls{constructor(e=new Ke,t=new Ke,n=new Ke,i=new Ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ke){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(e,i.x,r.x,o.x,a.x),ma(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lg extends ls{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(e,i.x,r.x,o.x,a.x),ma(e,i.y,r.y,o.y,a.y),ma(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hp extends ls{constructor(e=new Ke,t=new Ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ke){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ig extends ls{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vp extends ls{constructor(e=new Ke,t=new Ke,n=new Ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ke){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(pa(e,i.x,r.x,o.x),pa(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dg extends ls{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(pa(e,i.x,r.x,o.x),pa(e,i.y,r.y,o.y),pa(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gp extends ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ke){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(id(a,c.x,l.x,u.x,f.x),id(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ke().fromArray(i))}return this}}var Qu=Object.freeze({__proto__:null,ArcCurve:bg,CatmullRomCurve3:wg,CubicBezierCurve:Bp,CubicBezierCurve3:Lg,EllipseCurve:Tf,LineCurve:Hp,LineCurve3:Ig,QuadraticBezierCurve:Vp,QuadraticBezierCurve3:Dg,SplineCurve:Gp});class Ng extends ls{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Qu[i.type]().fromJSON(i))}return this}}class sd extends Ng{constructor(e){super(),this.type="Path",this.currentPoint=new Ke,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hp(this.currentPoint.clone(),new Ke(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Vp(this.currentPoint.clone(),new Ke(e,t),new Ke(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Bp(this.currentPoint.clone(),new Ke(e,t),new Ke(n,i),new Ke(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Gp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Tf(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Rf extends Jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new k,u=new Ke;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=n+f/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ni extends Jt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],p=[];let g=0;const y=[],m=n/2;let d=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new kt(f,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(p,2));function b(){const x=new k,A=new k;let M=0;const w=(t-e)/n;for(let R=0;R<=r;R++){const E=[],S=R/r,U=S*(t-e)+e;for(let L=0;L<=i;L++){const N=L/i,O=N*c+a,W=Math.sin(O),G=Math.cos(O);A.x=U*W,A.y=-S*n+m,A.z=U*G,f.push(A.x,A.y,A.z),x.set(W,w,G).normalize(),h.push(x.x,x.y,x.z),p.push(N,1-S),E.push(g++)}y.push(E)}for(let R=0;R<i;R++)for(let E=0;E<r;E++){const S=y[E][R],U=y[E+1][R],L=y[E+1][R+1],N=y[E][R+1];(e>0||E!==0)&&(u.push(S,U,N),M+=3),(t>0||E!==r-1)&&(u.push(U,L,N),M+=3)}l.addGroup(d,M,0),d+=M}function _(x){const A=g,M=new Ke,w=new k;let R=0;const E=x===!0?e:t,S=x===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,m*S,0),h.push(0,S,0),p.push(.5,.5),g++;const U=g;for(let L=0;L<=i;L++){const O=L/i*c+a,W=Math.cos(O),G=Math.sin(O);w.x=E*G,w.y=m*S,w.z=E*W,f.push(w.x,w.y,w.z),h.push(0,S,0),M.x=W*.5+.5,M.y=G*.5*S+.5,p.push(M.x,M.y),g++}for(let L=0;L<i;L++){const N=A+L,O=U+L;x===!0?u.push(O,O+1,N):u.push(O+1,O,N),R+=3}l.addGroup(d,R,x===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zc extends Ni{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Zc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jc extends Jt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const _=new k,x=new k,A=new k;for(let M=0;M<t.length;M+=3)p(t[M+0],_),p(t[M+1],x),p(t[M+2],A),c(_,x,A,b)}function c(b,_,x,A){const M=A+1,w=[];for(let R=0;R<=M;R++){w[R]=[];const E=b.clone().lerp(x,R/M),S=_.clone().lerp(x,R/M),U=M-R;for(let L=0;L<=U;L++)L===0&&R===M?w[R][L]=E:w[R][L]=E.clone().lerp(S,L/U)}for(let R=0;R<M;R++)for(let E=0;E<2*(M-R)-1;E++){const S=Math.floor(E/2);E%2===0?(h(w[R][S+1]),h(w[R+1][S]),h(w[R][S])):(h(w[R][S+1]),h(w[R+1][S+1]),h(w[R+1][S]))}}function l(b){const _=new k;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(b),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function u(){const b=new k;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];const x=m(b)/2/Math.PI+.5,A=d(b)/Math.PI+.5;o.push(x,1-A)}g(),f()}function f(){for(let b=0;b<o.length;b+=6){const _=o[b+0],x=o[b+2],A=o[b+4],M=Math.max(_,x,A),w=Math.min(_,x,A);M>.9&&w<.1&&(_<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function p(b,_){const x=b*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){const b=new k,_=new k,x=new k,A=new k,M=new Ke,w=new Ke,R=new Ke;for(let E=0,S=0;E<r.length;E+=9,S+=6){b.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),M.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),A.copy(b).add(_).add(x).divideScalar(3);const U=m(A);y(M,S+0,b,U),y(w,S+2,_,U),y(R,S+4,x,U)}}function y(b,_,x,A){A<0&&b.x===1&&(o[_]=b.x-1),x.x===0&&x.z===0&&(o[_]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jc(e.vertices,e.indices,e.radius,e.details)}}class Qc extends sd{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new sd().fromJSON(i))}return this}}const Ug={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Wp(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,p;if(n&&(r=Bg(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let g=t;g<i;g+=t)f=s[g],h=s[g+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);p=Math.max(l-a,u-c),p=p!==0?32767/p:0}return wa(r,o,t,a,c,p,0),o}};function Wp(s,e,t,n,i){let r,o;if(i===Zg(s,e,t,n)>0)for(r=e;r<t;r+=n)o=rd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=rd(r,s[r],s[r+1],o);return o&&el(o,o.next)&&(Ea(o),o=o.next),o}function br(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(el(t,t.next)||mn(t.prev,t,t.next)===0)){if(Ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Xg(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Og(s,n,i,r):Fg(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ea(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=kg(br(s),e,t),wa(s,e,t,n,i,r,2)):o===2&&zg(s,e,t,n,i,r):wa(br(s),e,t,n,i,r,1);break}}}function Fg(s){const e=s.prev,t=s,n=s.next;if(mn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=i>r?i>o?i:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&io(i,a,r,c,o,l,g.x,g.y)&&mn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Og(s,e,t,n){const i=s.prev,r=s,o=s.next;if(mn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,h=o.y,p=a<c?a<l?a:l:c<l?c:l,g=u<f?u<h?u:h:f<h?f:h,y=a>c?a>l?a:l:c>l?c:l,m=u>f?u>h?u:h:f>h?f:h,d=ef(p,g,e,t,n),b=ef(y,m,e,t,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=d&&x&&x.z<=b;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&io(a,u,c,f,l,h,_.x,_.y)&&mn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&io(a,u,c,f,l,h,x.x,x.y)&&mn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&io(a,u,c,f,l,h,_.x,_.y)&&mn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&io(a,u,c,f,l,h,x.x,x.y)&&mn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function kg(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!el(i,r)&&Xp(i,n,n.next,r)&&Sa(i,r)&&Sa(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ea(n),Ea(n.next),n=s=r),n=n.next}while(n!==s);return br(n)}function zg(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jg(o,a)){let c=qp(o,a);o=br(o,o.next),c=br(c,c.next),wa(o,e,t,n,i,r,0),wa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Bg(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Wp(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Yg(l));for(i.sort(Hg),r=0;r<i.length;r++)t=Vg(i[r],t);return t}function Hg(s,e){return s.x-e.x}function Vg(s,e){const t=Gg(s,e);if(!t)return e;const n=qp(t,s);return br(n,n.next),br(t,t.next)}function Gg(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&io(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Sa(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&Wg(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function Wg(s,e){return mn(s.prev,s,e.prev)<0&&mn(e.next,s,s.next)<0}function Xg(s,e,t,n){let i=s;do i.z===0&&(i.z=ef(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qg(i)}function qg(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function ef(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Yg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function io(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function jg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Kg(s,e)&&(Sa(s,e)&&Sa(e,s)&&$g(s,e)&&(mn(s.prev,s,e.prev)||mn(s,e.prev,e))||el(s,e)&&mn(s.prev,s,s.next)>0&&mn(e.prev,e,e.next)>0)}function mn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function el(s,e){return s.x===e.x&&s.y===e.y}function Xp(s,e,t,n){const i=Ec(mn(s,e,t)),r=Ec(mn(s,e,n)),o=Ec(mn(t,n,s)),a=Ec(mn(t,n,e));return!!(i!==r&&o!==a||i===0&&Sc(s,t,e)||r===0&&Sc(s,n,e)||o===0&&Sc(t,s,n)||a===0&&Sc(t,e,n))}function Sc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ec(s){return s>0?1:s<0?-1:0}function Kg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Xp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Sa(s,e){return mn(s.prev,s,s.next)<0?mn(s,e,s.next)>=0&&mn(s,s.prev,e)>=0:mn(s,e,s.prev)<0||mn(s,s.next,e)<0}function $g(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function qp(s,e){const t=new tf(s.i,s.x,s.y),n=new tf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rd(s,e,t,n){const i=new tf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ea(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ga{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ga.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];od(e),ad(n,e);let o=e.length;t.forEach(od);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,ad(n,t[c]);const a=Ug.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function od(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ad(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ca extends Jt{constructor(e=new Qc([new Ke(.5,.5),new Ke(-.5,.5),new Ke(-.5,-.5),new Ke(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new kt(i,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Jg;let _,x=!1,A,M,w,R;d&&(_=d.getSpacedPoints(u),x=!0,h=!1,A=d.computeFrenetFrames(u,!1),M=new k,w=new k,R=new k),h||(m=0,p=0,g=0,y=0);const E=a.extractPoints(l);let S=E.shape;const U=E.holes;if(!ga.isClockWise(S)){S=S.reverse();for(let C=0,Se=U.length;C<Se;C++){const z=U[C];ga.isClockWise(z)&&(U[C]=z.reverse())}}const N=ga.triangulateShape(S,U),O=S;for(let C=0,Se=U.length;C<Se;C++){const z=U[C];S=S.concat(z)}function W(C,Se,z){return Se||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(Se,z)}const G=S.length,$=N.length;function q(C,Se,z){let ce,de,Le;const _e=C.x-Se.x,Ye=C.y-Se.y,ne=z.x-C.x,D=z.y-C.y,P=_e*_e+Ye*Ye,Z=_e*D-Ye*ne;if(Math.abs(Z)>Number.EPSILON){const le=Math.sqrt(P),Ee=Math.sqrt(ne*ne+D*D),Me=Se.x-Ye/le,ze=Se.y+_e/le,Oe=z.x-D/Ee,ye=z.y+ne/Ee,He=((Oe-Me)*D-(ye-ze)*ne)/(_e*D-Ye*ne);ce=Me+_e*He-C.x,de=ze+Ye*He-C.y;const K=ce*ce+de*de;if(K<=2)return new Ke(ce,de);Le=Math.sqrt(K/2)}else{let le=!1;_e>Number.EPSILON?ne>Number.EPSILON&&(le=!0):_e<-Number.EPSILON?ne<-Number.EPSILON&&(le=!0):Math.sign(Ye)===Math.sign(D)&&(le=!0),le?(ce=-Ye,de=_e,Le=Math.sqrt(P)):(ce=_e,de=Ye,Le=Math.sqrt(P/2))}return new Ke(ce/Le,de/Le)}const ie=[];for(let C=0,Se=O.length,z=Se-1,ce=C+1;C<Se;C++,z++,ce++)z===Se&&(z=0),ce===Se&&(ce=0),ie[C]=q(O[C],O[z],O[ce]);const ue=[];let me,Ce=ie.concat();for(let C=0,Se=U.length;C<Se;C++){const z=U[C];me=[];for(let ce=0,de=z.length,Le=de-1,_e=ce+1;ce<de;ce++,Le++,_e++)Le===de&&(Le=0),_e===de&&(_e=0),me[ce]=q(z[ce],z[Le],z[_e]);ue.push(me),Ce=Ce.concat(me)}for(let C=0;C<m;C++){const Se=C/m,z=p*Math.cos(Se*Math.PI/2),ce=g*Math.sin(Se*Math.PI/2)+y;for(let de=0,Le=O.length;de<Le;de++){const _e=W(O[de],ie[de],ce);T(_e.x,_e.y,-z)}for(let de=0,Le=U.length;de<Le;de++){const _e=U[de];me=ue[de];for(let Ye=0,ne=_e.length;Ye<ne;Ye++){const D=W(_e[Ye],me[Ye],ce);T(D.x,D.y,-z)}}}const Fe=g+y;for(let C=0;C<G;C++){const Se=h?W(S[C],Ce[C],Fe):S[C];x?(w.copy(A.normals[0]).multiplyScalar(Se.x),M.copy(A.binormals[0]).multiplyScalar(Se.y),R.copy(_[0]).add(w).add(M),T(R.x,R.y,R.z)):T(Se.x,Se.y,0)}for(let C=1;C<=u;C++)for(let Se=0;Se<G;Se++){const z=h?W(S[Se],Ce[Se],Fe):S[Se];x?(w.copy(A.normals[C]).multiplyScalar(z.x),M.copy(A.binormals[C]).multiplyScalar(z.y),R.copy(_[C]).add(w).add(M),T(R.x,R.y,R.z)):T(z.x,z.y,f/u*C)}for(let C=m-1;C>=0;C--){const Se=C/m,z=p*Math.cos(Se*Math.PI/2),ce=g*Math.sin(Se*Math.PI/2)+y;for(let de=0,Le=O.length;de<Le;de++){const _e=W(O[de],ie[de],ce);T(_e.x,_e.y,f+z)}for(let de=0,Le=U.length;de<Le;de++){const _e=U[de];me=ue[de];for(let Ye=0,ne=_e.length;Ye<ne;Ye++){const D=W(_e[Ye],me[Ye],ce);x?T(D.x,D.y+_[u-1].y,_[u-1].x+z):T(D.x,D.y,f+z)}}}se(),ge();function se(){const C=i.length/3;if(h){let Se=0,z=G*Se;for(let ce=0;ce<$;ce++){const de=N[ce];ve(de[2]+z,de[1]+z,de[0]+z)}Se=u+m*2,z=G*Se;for(let ce=0;ce<$;ce++){const de=N[ce];ve(de[0]+z,de[1]+z,de[2]+z)}}else{for(let Se=0;Se<$;Se++){const z=N[Se];ve(z[2],z[1],z[0])}for(let Se=0;Se<$;Se++){const z=N[Se];ve(z[0]+G*u,z[1]+G*u,z[2]+G*u)}}n.addGroup(C,i.length/3-C,0)}function ge(){const C=i.length/3;let Se=0;ee(O,Se),Se+=O.length;for(let z=0,ce=U.length;z<ce;z++){const de=U[z];ee(de,Se),Se+=de.length}n.addGroup(C,i.length/3-C,1)}function ee(C,Se){let z=C.length;for(;--z>=0;){const ce=z;let de=z-1;de<0&&(de=C.length-1);for(let Le=0,_e=u+m*2;Le<_e;Le++){const Ye=G*Le,ne=G*(Le+1),D=Se+ce+Ye,P=Se+de+Ye,Z=Se+de+ne,le=Se+ce+ne;B(D,P,Z,le)}}}function T(C,Se,z){c.push(C),c.push(Se),c.push(z)}function ve(C,Se,z){Ue(C),Ue(Se),Ue(z);const ce=i.length/3,de=b.generateTopUV(n,i,ce-3,ce-2,ce-1);Be(de[0]),Be(de[1]),Be(de[2])}function B(C,Se,z,ce){Ue(C),Ue(Se),Ue(ce),Ue(Se),Ue(z),Ue(ce);const de=i.length/3,Le=b.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);Be(Le[0]),Be(Le[1]),Be(Le[3]),Be(Le[1]),Be(Le[2]),Be(Le[3])}function Ue(C){i.push(c[C*3+0]),i.push(c[C*3+1]),i.push(c[C*3+2])}function Be(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Qu[i.type]().fromJSON(i)),new Ca(n,e.options)}}const Jg={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Ke(r,o),new Ke(a,c),new Ke(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],p=e[i*3+1],g=e[i*3+2],y=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ke(o,1-c),new Ke(l,1-f),new Ke(h,1-g),new Ke(y,1-d)]:[new Ke(a,1-c),new Ke(u,1-f),new Ke(p,1-g),new Ke(m,1-d)]}};function Qg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Cf extends Jc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Cf(e.radius,e.detail)}}class Pa extends Jc{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Pa(e.radius,e.detail)}}class Ps extends Jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,p=[],g=[],y=[],m=[];for(let d=0;d<u;d++){const b=d*h-o;for(let _=0;_<l;_++){const x=_*f-r;g.push(x,-b,0),y.push(0,0,1),m.push(_/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){const _=b+l*d,x=b+l*(d+1),A=b+1+l*(d+1),M=b+1+l*d;p.push(_,x,M),p.push(x,A,M)}this.setIndex(p),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.width,e.height,e.widthSegments,e.heightSegments)}}class La extends Jt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/i,p=new k,g=new Ke;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){const d=r+m/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}f+=h}for(let y=0;y<i;y++){const m=y*(n+1);for(let d=0;d<n;d++){const b=d+m,_=b,x=b+n+1,A=b+n+2,M=b+1;a.push(_,x,M),a.push(x,A,M)}}this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ao extends Jt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new k,h=new k,p=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){const b=[],_=d/n;let x=0;d===0&&o===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){const M=A/t;f.x=-e*Math.cos(i+M*r)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(i+M*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(M+x,1-_),b.push(l++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){const _=u[d][b+1],x=u[d][b],A=u[d+1][b],M=u[d+1][b+1];(d!==0||o>0)&&p.push(_,x,M),(d!==n-1||c<Math.PI)&&p.push(x,A,M)}this.setIndex(p),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class uo extends Jt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new k,f=new k,h=new k;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const y=g/i*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const y=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,d=(i+1)*(p-1)+g,b=(i+1)*p+g;o.push(y,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ln extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wp,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class us extends Ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class e1 extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class t1 extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Tc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function n1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function i1(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function cd(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Yp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Ia{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class s1 extends Ia{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case _h:r=e,a=2*t-n;break;case yh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _h:o=e,c=2*n-t;break;case yh:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,d=-h*m+2*h*y-h*g,b=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,_=(-1-p)*m+(1.5+p)*y+.5*g,x=p*m-p*y;for(let A=0;A!==a;++A)r[A]=d*o[u+A]+b*o[l+A]+_*o[c+A]+x*o[f+A];return r}}class r1 extends Ia{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class o1 extends Ia{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class fs{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tc(t,this.TimeBufferType),this.values=Tc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tc(e.times,Array),values:Tc(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new o1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new r1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new s1(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&n1(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){const y=t[f+g];if(y!==t[h+g]||y!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}fs.prototype.TimeBufferType=Float32Array;fs.prototype.ValueBufferType=Float32Array;fs.prototype.DefaultInterpolation=Ma;class Ro extends fs{constructor(e,t,n){super(e,t,n)}}Ro.prototype.ValueTypeName="bool";Ro.prototype.ValueBufferType=Array;Ro.prototype.DefaultInterpolation=ya;Ro.prototype.InterpolantFactoryMethodLinear=void 0;Ro.prototype.InterpolantFactoryMethodSmooth=void 0;class jp extends fs{}jp.prototype.ValueTypeName="color";class Mo extends fs{}Mo.prototype.ValueTypeName="number";class a1 extends Ia{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)cs.slerpFlat(r,0,o,l-a,o,l,c);return r}}class bo extends fs{InterpolantFactoryMethodLinear(e){return new a1(this.times,this.values,this.getValueSize(),e)}}bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;class Co extends fs{constructor(e,t,n){super(e,t,n)}}Co.prototype.ValueTypeName="string";Co.prototype.ValueBufferType=Array;Co.prototype.DefaultInterpolation=ya;Co.prototype.InterpolantFactoryMethodLinear=void 0;Co.prototype.InterpolantFactoryMethodSmooth=void 0;class wo extends fs{}wo.prototype.ValueTypeName="vector";class c1{constructor(e="",t=-1,n=[],i=pm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ii(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(u1(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(fs.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=i1(c);c=cd(c,1,u),l=cd(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Mo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=i[f];h||(i[f]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,p,g,y){if(p.length!==0){const m=[],d=[];Yp(p,m,d,g),m.length!==0&&y.push(new f(h,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const p={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let y=0;y<h[g].morphTargets.length;y++)p[h[g].morphTargets[y]]=-1;for(const y in p){const m=[],d=[];for(let b=0;b!==h[g].morphTargets.length;++b){const _=h[g];m.push(_.time),d.push(_.morphTarget===y?1:0)}i.push(new Mo(".morphTargetInfluence["+y+"]",m,d))}c=p.length*o}else{const p=".bones["+t[f].name+"]";n(wo,p+".position",h,"pos",i),n(bo,p+".quaternion",h,"rot",i),n(wo,p+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function l1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mo;case"vector":case"vector2":case"vector3":case"vector4":return wo;case"color":return jp;case"quaternion":return bo;case"bool":case"boolean":return Ro;case"string":return Co}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function u1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=l1(s.type);if(s.times===void 0){const t=[],n=[];Yp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Ks={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class f1{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}}const h1=new f1;class Po{constructor(e){this.manager=e!==void 0?e:h1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Po.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ss={};class d1 extends Error{constructor(e,t){super(e),this.response=t}}class Kp extends Po{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ks.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ss[e]!==void 0){Ss[e].push({onLoad:t,onProgress:n,onError:i});return}Ss[e]=[],Ss[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Ss[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0;let y=0;const m=new ReadableStream({start(d){b();function b(){f.read().then(({done:_,value:x})=>{if(_)d.close();else{y+=x.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:p});for(let M=0,w=u.length;M<w;M++){const R=u[M];R.onProgress&&R.onProgress(A)}d.enqueue(x),b()}},_=>{d.error(_)})}}});return new Response(m)}else throw new d1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Ks.add(e,l);const u=Ss[e];delete Ss[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=Ss[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ss[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class p1 extends Po{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ks.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=ba("img");function c(){u(),Ks.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Pf extends Po{constructor(e){super(e)}load(e,t,n,i){const r=new gn,o=new p1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Da extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ta extends Da{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Xl=new pt,ld=new k,ud=new k;class Lf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kc,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),Xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class m1 extends Lf{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=_o*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class g1 extends Da{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new m1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const fd=new pt,Jo=new k,ql=new k;class x1 extends Lf{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jo),ql.copy(n.position),ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ql),n.updateMatrixWorld(),i.makeTranslation(-Jo.x,-Jo.y,-Jo.z),fd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fd)}}class $p extends Da{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new x1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class If extends Ip{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class v1 extends Lf{constructor(){super(new If(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wr extends Da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new v1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class xa{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class _1 extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class y1 extends Po{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ks.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ks.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ks.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ks.add(e,c),r.manager.itemStart(e)}}class M1 extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Df="\\[\\]\\.:\\/",b1=new RegExp("["+Df+"]","g"),Nf="[^"+Df+"]",w1="[^"+Df.replace("\\.","")+"]",S1=/((?:WC+[\/:])*)/.source.replace("WC",Nf),E1=/(WCOD+)?/.source.replace("WCOD",w1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),A1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),R1=new RegExp("^"+S1+E1+T1+A1+"$"),C1=["material","materials","bones","map"];class P1{constructor(e,t,n){const i=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class en{constructor(e,t,n){this.path=t,this.parsedPath=n||en.parseTrackName(t),this.node=en.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new en.Composite(e,t,n):new en(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b1,"")}static parseTrackName(e){const t=R1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);C1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=en.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}en.Composite=P1;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class L1 extends yf{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const hd=new pt;class I1{constructor(e,t,n=0,i=1/0){this.ray=new yr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new _f,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hd),this}intersectObject(e,t=!0,n=[]){return nf(e,this,n,t),n.sort(dd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)nf(e[i],this,n,t);return n.sort(dd),n}}function dd(s,e){return s.distance-e.distance}function nf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)nf(r[o],e,t,!0)}}function pd(s,e,t,n){const i=D1(n);switch(t){case gp:return s*e;case vp:return s*e;case _p:return s*e*2;case jc:return s*e/i.components*i.byteLength;case mf:return s*e/i.components*i.byteLength;case yp:return s*e*2/i.components*i.byteLength;case gf:return s*e*2/i.components*i.byteLength;case xp:return s*e*3/i.components*i.byteLength;case Li:return s*e*4/i.components*i.byteLength;case xf:return s*e*4/i.components*i.byteLength;case Nc:case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wu:case Eu:return Math.max(s,16)*Math.max(e,8)/4;case bu:case Su:return Math.max(s,8)*Math.max(e,8)/2;case Tu:case Au:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ru:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Du:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ku:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Hu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case kc:case Gu:case Wu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Mp:case Xu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case qu:case Yu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D1(s){switch(s){case as:case dp:return{byteLength:1,components:1};case _a:case pp:case Eo:return{byteLength:2,components:1};case df:case pf:return{byteLength:2,components:4};case _r:case hf:case Xi:return{byteLength:4,components:1};case mp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ff}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ff);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function N1(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){const g=f[h],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){const y=f[p];s.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var U1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F1=`#ifdef USE_ALPHAHASH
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
#endif`,O1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H1=`#ifdef USE_AOMAP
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
#endif`,V1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G1=`#ifdef USE_BATCHING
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
#endif`,W1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j1=`#ifdef USE_IRIDESCENCE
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
#endif`,K1=`#ifdef USE_BUMPMAP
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sx=`#define PI 3.141592653589793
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
} // validated`,rx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ox=`vec3 transformedNormal = objectNormal;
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
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bx=`#ifdef USE_GRADIENTMAP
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
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tx=`uniform bool receiveShadow;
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
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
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
#endif`,Dx=`struct PhysicalMaterial {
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
}`,Nx=`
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ox=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wx=`#if defined( USE_POINTS_UV )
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
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,Zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iv=`#ifdef USE_NORMALMAP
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
#endif`,sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_v=`float getShadowMask() {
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Av=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uv=`uniform sampler2D t2D;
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ov=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`#include <common>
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
}`,Hv=`#if DEPTH_PACKING == 3200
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
}`,Vv=`#define DISTANCE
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
}`,Gv=`#define DISTANCE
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`uniform float scale;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Kv=`uniform vec3 diffuse;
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
}`,$v=`#define LAMBERT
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
}`,Zv=`#define LAMBERT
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
}`,Jv=`#define MATCAP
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
}`,Qv=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,a_=`#define TOON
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
}`,c_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,h_=`uniform float rotation;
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
}`,d_=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:U1,alphahash_pars_fragment:F1,alphamap_fragment:O1,alphamap_pars_fragment:k1,alphatest_fragment:z1,alphatest_pars_fragment:B1,aomap_fragment:H1,aomap_pars_fragment:V1,batching_pars_vertex:G1,batching_vertex:W1,begin_vertex:X1,beginnormal_vertex:q1,bsdfs:Y1,iridescence_fragment:j1,bumpmap_pars_fragment:K1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:J1,clipping_planes_vertex:Q1,color_fragment:ex,color_pars_fragment:tx,color_pars_vertex:nx,color_vertex:ix,common:sx,cube_uv_reflection_fragment:rx,defaultnormal_vertex:ox,displacementmap_pars_vertex:ax,displacementmap_vertex:cx,emissivemap_fragment:lx,emissivemap_pars_fragment:ux,colorspace_fragment:fx,colorspace_pars_fragment:hx,envmap_fragment:dx,envmap_common_pars_fragment:px,envmap_pars_fragment:mx,envmap_pars_vertex:gx,envmap_physical_pars_fragment:Ax,envmap_vertex:xx,fog_vertex:vx,fog_pars_vertex:_x,fog_fragment:yx,fog_pars_fragment:Mx,gradientmap_pars_fragment:bx,lightmap_pars_fragment:wx,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:Ex,lights_pars_begin:Tx,lights_toon_fragment:Rx,lights_toon_pars_fragment:Cx,lights_phong_fragment:Px,lights_phong_pars_fragment:Lx,lights_physical_fragment:Ix,lights_physical_pars_fragment:Dx,lights_fragment_begin:Nx,lights_fragment_maps:Ux,lights_fragment_end:Fx,logdepthbuf_fragment:Ox,logdepthbuf_pars_fragment:kx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:Bx,map_fragment:Hx,map_pars_fragment:Vx,map_particle_fragment:Gx,map_particle_pars_fragment:Wx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Yx,morphcolor_vertex:jx,morphnormal_vertex:Kx,morphtarget_pars_vertex:$x,morphtarget_vertex:Zx,normal_fragment_begin:Jx,normal_fragment_maps:Qx,normal_pars_fragment:ev,normal_pars_vertex:tv,normal_vertex:nv,normalmap_pars_fragment:iv,clearcoat_normal_fragment_begin:sv,clearcoat_normal_fragment_maps:rv,clearcoat_pars_fragment:ov,iridescence_pars_fragment:av,opaque_fragment:cv,packing:lv,premultiplied_alpha_fragment:uv,project_vertex:fv,dithering_fragment:hv,dithering_pars_fragment:dv,roughnessmap_fragment:pv,roughnessmap_pars_fragment:mv,shadowmap_pars_fragment:gv,shadowmap_pars_vertex:xv,shadowmap_vertex:vv,shadowmask_pars_fragment:_v,skinbase_vertex:yv,skinning_pars_vertex:Mv,skinning_vertex:bv,skinnormal_vertex:wv,specularmap_fragment:Sv,specularmap_pars_fragment:Ev,tonemapping_fragment:Tv,tonemapping_pars_fragment:Av,transmission_fragment:Rv,transmission_pars_fragment:Cv,uv_pars_fragment:Pv,uv_pars_vertex:Lv,uv_vertex:Iv,worldpos_vertex:Dv,background_vert:Nv,background_frag:Uv,backgroundCube_vert:Fv,backgroundCube_frag:Ov,cube_vert:kv,cube_frag:zv,depth_vert:Bv,depth_frag:Hv,distanceRGBA_vert:Vv,distanceRGBA_frag:Gv,equirect_vert:Wv,equirect_frag:Xv,linedashed_vert:qv,linedashed_frag:Yv,meshbasic_vert:jv,meshbasic_frag:Kv,meshlambert_vert:$v,meshlambert_frag:Zv,meshmatcap_vert:Jv,meshmatcap_frag:Qv,meshnormal_vert:e_,meshnormal_frag:t_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:c_,points_frag:l_,shadow_vert:u_,shadow_frag:f_,sprite_vert:h_,sprite_frag:d_},nt={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},ss={basic:{uniforms:Zn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Zn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new at(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Zn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Zn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Zn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new at(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Zn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Zn([nt.points,nt.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Zn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Zn([nt.common,nt.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Zn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Zn([nt.sprite,nt.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Zn([nt.common,nt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Zn([nt.lights,nt.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};ss.physical={uniforms:Zn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const Ac={r:0,b:0,g:0},lr=new qi,p_=new pt;function m_(s,e,t,n,i,r,o){const a=new at(0);let c=r===!0?0:1,l,u,f=null,h=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function y(_){let x=!1;const A=g(_);A===null?d(a,c):A&&A.isColor&&(d(A,1),x=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===Yc)?(u===void 0&&(u=new st(new Ls(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:yo(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),lr.copy(x.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(lr)),u.material.toneMapped=Vt.getTransfer(A.colorSpace)!==sn,(f!==A||h!==A.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,f=A,h=A.version,p=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new st(new Ps(2,2),new Tn({name:"BackgroundMaterial",uniforms:yo(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(A.colorSpace)!==sn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||h!==A.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,f=A,h=A.version,p=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,x){_.getRGB(Ac,Lp(s)),n.buffers.color.setClear(Ac.r,Ac.g,Ac.b,x,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:y,addToRenderList:m,dispose:b}}function g_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(S,U,L,N,O){let W=!1;const G=f(N,L,U);r!==G&&(r=G,l(r.object)),W=p(S,N,L,O),W&&g(S,N,L,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(S,U,L,N),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function f(S,U,L){const N=L.wireframe===!0;let O=n[S.id];O===void 0&&(O={},n[S.id]=O);let W=O[U.id];W===void 0&&(W={},O[U.id]=W);let G=W[N];return G===void 0&&(G=h(c()),W[N]=G),G}function h(S){const U=[],L=[],N=[];for(let O=0;O<t;O++)U[O]=0,L[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:N,object:S,attributes:{},index:null}}function p(S,U,L,N){const O=r.attributes,W=U.attributes;let G=0;const $=L.getAttributes();for(const q in $)if($[q].location>=0){const ue=O[q];let me=W[q];if(me===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),ue===void 0||ue.attribute!==me||me&&ue.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(S,U,L,N){const O={},W=U.attributes;let G=0;const $=L.getAttributes();for(const q in $)if($[q].location>=0){let ue=W[q];ue===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor));const me={};me.attribute=ue,ue&&ue.data&&(me.data=ue.data),O[q]=me,G++}r.attributes=O,r.attributesNum=G,r.index=N}function y(){const S=r.newAttributes;for(let U=0,L=S.length;U<L;U++)S[U]=0}function m(S){d(S,0)}function d(S,U){const L=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;L[S]=1,N[S]===0&&(s.enableVertexAttribArray(S),N[S]=1),O[S]!==U&&(s.vertexAttribDivisor(S,U),O[S]=U)}function b(){const S=r.newAttributes,U=r.enabledAttributes;for(let L=0,N=U.length;L<N;L++)U[L]!==S[L]&&(s.disableVertexAttribArray(L),U[L]=0)}function _(S,U,L,N,O,W,G){G===!0?s.vertexAttribIPointer(S,U,L,O,W):s.vertexAttribPointer(S,U,L,N,O,W)}function x(S,U,L,N){y();const O=N.attributes,W=L.getAttributes(),G=U.defaultAttributeValues;for(const $ in W){const q=W[$];if(q.location>=0){let ie=O[$];if(ie===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),ie!==void 0){const ue=ie.normalized,me=ie.itemSize,Ce=e.get(ie);if(Ce===void 0)continue;const Fe=Ce.buffer,se=Ce.type,ge=Ce.bytesPerElement,ee=se===s.INT||se===s.UNSIGNED_INT||ie.gpuType===hf;if(ie.isInterleavedBufferAttribute){const T=ie.data,ve=T.stride,B=ie.offset;if(T.isInstancedInterleavedBuffer){for(let Ue=0;Ue<q.locationSize;Ue++)d(q.location+Ue,T.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let Ue=0;Ue<q.locationSize;Ue++)m(q.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let Ue=0;Ue<q.locationSize;Ue++)_(q.location+Ue,me/q.locationSize,se,ue,ve*ge,(B+me/q.locationSize*Ue)*ge,ee)}else{if(ie.isInstancedBufferAttribute){for(let T=0;T<q.locationSize;T++)d(q.location+T,ie.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let T=0;T<q.locationSize;T++)m(q.location+T);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let T=0;T<q.locationSize;T++)_(q.location+T,me/q.locationSize,se,ue,me*ge,me/q.locationSize*T*ge,ee)}}else if(G!==void 0){const ue=G[$];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(q.location,ue);break;case 3:s.vertexAttrib3fv(q.location,ue);break;case 4:s.vertexAttrib4fv(q.location,ue);break;default:s.vertexAttrib1fv(q.location,ue)}}}}b()}function A(){R();for(const S in n){const U=n[S];for(const L in U){const N=U[L];for(const O in N)u(N[O].object),delete N[O];delete U[L]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;const U=n[S.id];for(const L in U){const N=U[L];for(const O in N)u(N[O].object),delete N[O];delete U[L]}delete n[S.id]}function w(S){for(const U in n){const L=n[U];if(L[S.id]===void 0)continue;const N=L[S.id];for(const O in N)u(N[O].object),delete N[O];delete L[S.id]}}function R(){E(),o=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function x_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,n,1)}function c(l,u,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y]*h[y];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function v_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Li&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const R=w===Eo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==as&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Xi&&!R)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:A,maxSamples:M}}function __(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Ws,a=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||i;return i=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{const b=r?0:n,_=b*4;let x=d.clippingState||null;c.value=x,x=u(g,h,_,p);for(let A=0;A!==_;++A)x[A]=t[A];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=c.value,g!==!0||m===null){const d=p+y*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,x=p;_!==y;++_,x+=4)o.copy(f[_]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function y_(s){let e=new WeakMap;function t(o,a){return a===yu?o.mapping=mo:a===Mu&&(o.mapping=go),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===yu||a===Mu)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new pg(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const so=4,md=[.125,.215,.35,.446,.526,.582],mr=20,Yl=new If,gd=new at;let jl=null,Kl=0,$l=0,Zl=!1;const dr=(1+Math.sqrt(5))/2,Zr=1/dr,xd=[new k(-dr,Zr,0),new k(dr,Zr,0),new k(-Zr,0,dr),new k(Zr,0,dr),new k(0,dr,-Zr),new k(0,dr,Zr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class vd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jl,Kl,$l),this._renderer.xr.enabled=Zl,e.scissorTest=!1,Rc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Eo,format:Li,colorSpace:ti,depthBuffer:!1},i=_d(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M_(r)),this._blurMaterial=b_(r,e,t)}return i}_compileMaterial(e){const t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Yl)}_sceneToCubeUV(e,t,n,i){const a=new Fn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(gd),u.toneMapping=Zs,u.autoClear=!1;const p=new _n({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),g=new st(new Ls,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(gd),y=!0);for(let d=0;d<6;d++){const b=d%3;b===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):b===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const _=this._cubeSize;Rc(i,b*_,d>2?_:0,_,_),u.setRenderTarget(i),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===mo||e.mapping===go;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Rc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Yl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xd[(i-r-1)%xd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new st(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mr-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):mr;m>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mr}`);const d=[];let b=0;for(let w=0;w<mr;++w){const R=w/y,E=Math.exp(-R*R/2);d.push(E),w===0?b+=E:w<m&&(b+=2*E)}for(let w=0;w<d.length;w++)d[w]=d[w]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-n;const x=this._sizeLods[i],A=3*x*(i>_-so?i-_+so:0),M=4*(this._cubeSize-x);Rc(t,A,M,3*x,2*x),c.setRenderTarget(t),c.render(f,Yl)}}function M_(s){const e=[],t=[],n=[];let i=s;const r=s-so+1+md.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-so?c=md[o-s+so-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,y=3,m=2,d=1,b=new Float32Array(y*g*p),_=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let M=0;M<p;M++){const w=M%3*2/3-1,R=M>2?0:-1,E=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];b.set(E,y*g*M),_.set(h,m*g*M);const S=[M,M,M,M,M,M];x.set(S,d*g*M)}const A=new Jt;A.setAttribute("position",new an(b,y)),A.setAttribute("uv",new an(_,m)),A.setAttribute("faceIndex",new an(x,d)),e.push(A),i>so&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _d(s,e,t){const n=new Qs(s,e,t);return n.texture.mapping=Yc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function b_(s,e,t){const n=new Float32Array(mr),i=new k(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Uf(),fragmentShader:`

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
		`,blending:$s,depthTest:!1,depthWrite:!1})}function yd(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uf(),fragmentShader:`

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
		`,blending:$s,depthTest:!1,depthWrite:!1})}function Md(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$s,depthTest:!1,depthWrite:!1})}function Uf(){return`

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
	`}function w_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===yu||c===Mu,u=c===mo||c===go;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new vd(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new vd(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function S_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function E_(s,e,t,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const p in h)e.update(h[p],s.ARRAY_BUFFER)}function l(f){const h=[],p=f.index,g=f.attributes.position;let y=0;if(p!==null){const b=p.array;y=p.version;for(let _=0,x=b.length;_<x;_+=3){const A=b[_+0],M=b[_+1],w=b[_+2];h.push(A,M,M,w,w,A)}}else if(g!==void 0){const b=g.array;y=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){const A=_+0,M=_+1,w=_+2;h.push(A,M,M,w,w,A)}}else return;const m=new(Ep(h)?Pp:Cp)(h,1);m.version=y;const d=r.get(f);d&&e.remove(d),r.set(f,m)}function u(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function T_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){s.drawElements(n,p,r,h*o),t.update(p,n,1)}function l(h,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,h*o,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(h,p,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)l(h[d]/o,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,y,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*y[b];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function A_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function R_(s,e,t){const n=new WeakMap,i=new Ot;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var p=S;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),y===!0&&(x=2),m===!0&&(x=3);let A=a.attributes.position.count*x,M=1;A>e.maxTextureSize&&(M=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const w=new Float32Array(A*M*4*f),R=new Ap(w,A,M,f);R.type=Xi,R.needsUpdate=!0;const E=x*4;for(let U=0;U<f;U++){const L=d[U],N=b[U],O=_[U],W=A*M*4*U;for(let G=0;G<L.count;G++){const $=G*E;g===!0&&(i.fromBufferAttribute(L,G),w[W+$+0]=i.x,w[W+$+1]=i.y,w[W+$+2]=i.z,w[W+$+3]=0),y===!0&&(i.fromBufferAttribute(N,G),w[W+$+4]=i.x,w[W+$+5]=i.y,w[W+$+6]=i.z,w[W+$+7]=0),m===!0&&(i.fromBufferAttribute(O,G),w[W+$+8]=i.x,w[W+$+9]=i.y,w[W+$+10]=i.z,w[W+$+11]=O.itemSize===4?i.w:1)}}h={count:f,texture:R,size:new Ke(A,M)},n.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const y=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",y),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function C_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Jp=new gn,bd=new zp(1,1),Qp=new Ap,e0=new Jm,t0=new Dp,wd=[],Sd=[],Ed=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function Lo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=wd[i];if(r===void 0&&(r=new Float32Array(i),wd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function In(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function tl(s,e){let t=Sd[e];t===void 0&&(t=new Int32Array(e),Sd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function P_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function L_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;s.uniform2fv(this.addr,e),Dn(t,e)}}function I_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;s.uniform3fv(this.addr,e),Dn(t,e)}}function D_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;s.uniform4fv(this.addr,e),Dn(t,e)}}function N_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;Ad.set(n),s.uniformMatrix2fv(this.addr,!1,Ad),Dn(t,n)}}function U_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;Td.set(n),s.uniformMatrix3fv(this.addr,!1,Td),Dn(t,n)}}function F_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;Ed.set(n),s.uniformMatrix4fv(this.addr,!1,Ed),Dn(t,n)}}function O_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function k_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;s.uniform2iv(this.addr,e),Dn(t,e)}}function z_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;s.uniform3iv(this.addr,e),Dn(t,e)}}function B_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;s.uniform4iv(this.addr,e),Dn(t,e)}}function H_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function V_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;s.uniform2uiv(this.addr,e),Dn(t,e)}}function G_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;s.uniform3uiv(this.addr,e),Dn(t,e)}}function W_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;s.uniform4uiv(this.addr,e),Dn(t,e)}}function X_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bd.compareFunction=Sp,r=bd):r=Jp,t.setTexture2D(e||r,i)}function q_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||e0,i)}function Y_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||t0,i)}function j_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Qp,i)}function K_(s){switch(s){case 5126:return P_;case 35664:return L_;case 35665:return I_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return k_;case 35668:case 35672:return z_;case 35669:case 35673:return B_;case 5125:return H_;case 36294:return V_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return j_}}function $_(s,e){s.uniform1fv(this.addr,e)}function Z_(s,e){const t=Lo(e,this.size,2);s.uniform2fv(this.addr,t)}function J_(s,e){const t=Lo(e,this.size,3);s.uniform3fv(this.addr,t)}function Q_(s,e){const t=Lo(e,this.size,4);s.uniform4fv(this.addr,t)}function ey(s,e){const t=Lo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ty(s,e){const t=Lo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ny(s,e){const t=Lo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function iy(s,e){s.uniform1iv(this.addr,e)}function sy(s,e){s.uniform2iv(this.addr,e)}function ry(s,e){s.uniform3iv(this.addr,e)}function oy(s,e){s.uniform4iv(this.addr,e)}function ay(s,e){s.uniform1uiv(this.addr,e)}function cy(s,e){s.uniform2uiv(this.addr,e)}function ly(s,e){s.uniform3uiv(this.addr,e)}function uy(s,e){s.uniform4uiv(this.addr,e)}function fy(s,e,t){const n=this.cache,i=e.length,r=tl(t,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Jp,r[o])}function hy(s,e,t){const n=this.cache,i=e.length,r=tl(t,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||e0,r[o])}function dy(s,e,t){const n=this.cache,i=e.length,r=tl(t,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||t0,r[o])}function py(s,e,t){const n=this.cache,i=e.length,r=tl(t,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Qp,r[o])}function my(s){switch(s){case 5126:return $_;case 35664:return Z_;case 35665:return J_;case 35666:return Q_;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return cy;case 36295:return ly;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}class gy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K_(t.type)}}class xy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=my(t.type)}}class vy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Jl=/(\w+)(\])?(\[|\.)?/g;function Rd(s,e){s.seq.push(e),s.map[e.id]=e}function _y(s,e,t){const n=s.name,i=n.length;for(Jl.lastIndex=0;;){const r=Jl.exec(n),o=Jl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Rd(t,l===void 0?new gy(a,s,e):new xy(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new vy(a),Rd(t,f)),t=f}}}class zc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);_y(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Cd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const yy=37297;let My=0;function by(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Pd=new At;function wy(s){Vt._getMatrix(Pd,Vt.workingColorSpace,s);const e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(s)){case Gc:return[e,"LinearTransferOETF"];case sn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ld(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+by(s.getShaderSource(e),o)}else return i}function Sy(s,e){const t=wy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ey(s,e){let t;switch(e){case om:t="Linear";break;case am:t="Reinhard";break;case cm:t="Cineon";break;case lm:t="ACESFilmic";break;case fm:t="AgX";break;case hm:t="Neutral";break;case um:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cc=new k;function Ty(){Vt.getLuminanceCoefficients(Cc);const s=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function Ry(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cy(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ua(s){return s!==""}function Id(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(s){return s.replace(Py,Iy)}const Ly=new Map;function Iy(s,e){let t=Tt[e];if(t===void 0){const n=Ly.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sf(t)}const Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(s){return s.replace(Dy,Ny)}function Ny(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ud(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Uy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===lp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Es&&(e="SHADOWMAP_TYPE_VSM"),e}function Fy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case mo:case go:e="ENVMAP_TYPE_CUBE";break;case Yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Oy(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case go:e="ENVMAP_MODE_REFRACTION";break}return e}function ky(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case up:e="ENVMAP_BLENDING_MULTIPLY";break;case sm:e="ENVMAP_BLENDING_MIX";break;case rm:e="ENVMAP_BLENDING_ADD";break}return e}function zy(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function By(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Uy(t),l=Fy(t),u=Oy(t),f=ky(t),h=zy(t),p=Ay(t),g=Ry(r),y=i.createProgram();let m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ua).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ua).join(`
`),d.length>0&&(d+=`
`)):(m=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),d=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zs?"#define TONE_MAPPING":"",t.toneMapping!==Zs?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Zs?Ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Sy("linearToOutputTexel",t.outputColorSpace),Ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),o=sf(o),o=Id(o,t),o=Dd(o,t),a=sf(a),a=Id(a,t),a=Dd(a,t),o=Nd(o),a=Nd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const _=b+m+o,x=b+d+a,A=Cd(i,i.VERTEX_SHADER,_),M=Cd(i,i.FRAGMENT_SHADER,x);i.attachShader(y,A),i.attachShader(y,M),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function w(U){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(y).trim(),N=i.getShaderInfoLog(A).trim(),O=i.getShaderInfoLog(M).trim();let W=!0,G=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,A,M);else{const $=Ld(i,A,"vertex"),q=Ld(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+L+`
`+$+`
`+q)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||O==="")&&(G=!1);G&&(U.diagnostics={runnable:W,programLog:L,vertexShader:{log:N,prefix:m},fragmentShader:{log:O,prefix:d}})}i.deleteShader(A),i.deleteShader(M),R=new zc(i,y),E=Cy(i,y)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(y,yy)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=My++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=M,this}let Hy=0;class Vy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Gy(e),t.set(e,n)),n}}class Gy{constructor(e){this.id=Hy++,this.code=e,this.usedTimes=0}}function Wy(s,e,t,n,i,r,o){const a=new _f,c=new Vy,l=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,U,L,N){const O=L.fog,W=N.geometry,G=E.isMeshStandardMaterial?L.environment:null,$=(E.isMeshStandardMaterial?t:e).get(E.envMap||G),q=$&&$.mapping===Yc?$.image.height:null,ie=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,me=ue!==void 0?ue.length:0;let Ce=0;W.morphAttributes.position!==void 0&&(Ce=1),W.morphAttributes.normal!==void 0&&(Ce=2),W.morphAttributes.color!==void 0&&(Ce=3);let Fe,se,ge,ee;if(ie){const St=ss[ie];Fe=St.vertexShader,se=St.fragmentShader}else Fe=E.vertexShader,se=E.fragmentShader,c.update(E),ge=c.getVertexShaderID(E),ee=c.getFragmentShaderID(E);const T=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),B=N.isInstancedMesh===!0,Ue=N.isBatchedMesh===!0,Be=!!E.map,C=!!E.matcap,Se=!!$,z=!!E.aoMap,ce=!!E.lightMap,de=!!E.bumpMap,Le=!!E.normalMap,_e=!!E.displacementMap,Ye=!!E.emissiveMap,ne=!!E.metalnessMap,D=!!E.roughnessMap,P=E.anisotropy>0,Z=E.clearcoat>0,le=E.dispersion>0,Ee=E.iridescence>0,Me=E.sheen>0,ze=E.transmission>0,Oe=P&&!!E.anisotropyMap,ye=Z&&!!E.clearcoatMap,He=Z&&!!E.clearcoatNormalMap,K=Z&&!!E.clearcoatRoughnessMap,fe=Ee&&!!E.iridescenceMap,V=Ee&&!!E.iridescenceThicknessMap,Q=Me&&!!E.sheenColorMap,oe=Me&&!!E.sheenRoughnessMap,Re=!!E.specularMap,Ne=!!E.specularColorMap,Xe=!!E.specularIntensityMap,X=ze&&!!E.transmissionMap,Pe=ze&&!!E.thicknessMap,pe=!!E.gradientMap,Ae=!!E.alphaMap,Ve=E.alphaTest>0,Ge=!!E.alphaHash,rt=!!E.extensions;let Mt=Zs;E.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Mt=s.toneMapping);const Ht={shaderID:ie,shaderType:E.type,shaderName:E.name,vertexShader:Fe,fragmentShader:se,defines:E.defines,customVertexShaderID:ge,customFragmentShaderID:ee,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Ue,batchingColor:Ue&&N._colorsTexture!==null,instancing:B,instancingColor:B&&N.instanceColor!==null,instancingMorph:B&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:T===null?s.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ti,alphaToCoverage:!!E.alphaToCoverage,map:Be,matcap:C,envMap:Se,envMapMode:Se&&$.mapping,envMapCubeUVHeight:q,aoMap:z,lightMap:ce,bumpMap:de,normalMap:Le,displacementMap:h&&_e,emissiveMap:Ye,normalMapObjectSpace:Le&&E.normalMapType===vm,normalMapTangentSpace:Le&&E.normalMapType===wp,metalnessMap:ne,roughnessMap:D,anisotropy:P,anisotropyMap:Oe,clearcoat:Z,clearcoatMap:ye,clearcoatNormalMap:He,clearcoatRoughnessMap:K,dispersion:le,iridescence:Ee,iridescenceMap:fe,iridescenceThicknessMap:V,sheen:Me,sheenColorMap:Q,sheenRoughnessMap:oe,specularMap:Re,specularColorMap:Ne,specularIntensityMap:Xe,transmission:ze,transmissionMap:X,thicknessMap:Pe,gradientMap:pe,opaque:E.transparent===!1&&E.blending===ao&&E.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Ve,alphaHash:Ge,combine:E.combine,mapUv:Be&&y(E.map.channel),aoMapUv:z&&y(E.aoMap.channel),lightMapUv:ce&&y(E.lightMap.channel),bumpMapUv:de&&y(E.bumpMap.channel),normalMapUv:Le&&y(E.normalMap.channel),displacementMapUv:_e&&y(E.displacementMap.channel),emissiveMapUv:Ye&&y(E.emissiveMap.channel),metalnessMapUv:ne&&y(E.metalnessMap.channel),roughnessMapUv:D&&y(E.roughnessMap.channel),anisotropyMapUv:Oe&&y(E.anisotropyMap.channel),clearcoatMapUv:ye&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:He&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:V&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:oe&&y(E.sheenRoughnessMap.channel),specularMapUv:Re&&y(E.specularMap.channel),specularColorMapUv:Ne&&y(E.specularColorMap.channel),specularIntensityMapUv:Xe&&y(E.specularIntensityMap.channel),transmissionMapUv:X&&y(E.transmissionMap.channel),thicknessMapUv:Pe&&y(E.thicknessMap.channel),alphaMapUv:Ae&&y(E.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Le||P),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(Be||Ae),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ce,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Be&&E.map.isVideoTexture===!0&&Vt.getTransfer(E.map.colorSpace)===sn,decodeVideoTextureEmissive:Ye&&E.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(E.emissiveMap.colorSpace)===sn,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xi,flipSided:E.side===Qn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:rt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&E.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function d(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const U in E.defines)S.push(U),S.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(b(S,E),_(S,E),S.push(s.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function b(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function _(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const S=g[E.type];let U;if(S){const L=ss[S];U=ug.clone(L.uniforms)}else U=E.uniforms;return U}function A(E,S){let U;for(let L=0,N=u.length;L<N;L++){const O=u[L];if(O.cacheKey===S){U=O,++U.usedTimes;break}}return U===void 0&&(U=new By(s,S,E,r),u.push(U)),U}function M(E){if(--E.usedTimes===0){const S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function w(E){c.remove(E)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:u,dispose:R}}function Xy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function qy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Fd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Od(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,p,g,y,m){let d=s[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},s[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=y,d.group=m),e++,d}function a(f,h,p,g,y,m){const d=o(f,h,p,g,y,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function c(f,h,p,g,y,m){const d=o(f,h,p,g,y,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,h){t.length>1&&t.sort(f||qy),n.length>1&&n.sort(h||Fd),i.length>1&&i.sort(h||Fd)}function u(){for(let f=e,h=s.length;f<h;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Yy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Od,s.set(n,[o])):i>=r.length?(o=new Od,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function jy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new at};break;case"SpotLight":t={position:new k,direction:new k,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function Ky(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let $y=0;function Zy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Jy(s){const e=new jy,t=Ky(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const i=new k,r=new pt,o=new pt;function a(l){let u=0,f=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,y=0,m=0,d=0,b=0,_=0,x=0,A=0,M=0,w=0;l.sort(Zy);for(let E=0,S=l.length;E<S;E++){const U=l[E],L=U.color,N=U.intensity,O=U.distance,W=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=L.r*N,f+=L.g*N,h+=L.b*N;else if(U.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(U.sh.coefficients[G],N);w++}else if(U.isDirectionalLight){const G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const $=U.shadow,q=t.get(U);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=U.shadow.matrix,b++}n.directional[p]=G,p++}else if(U.isSpotLight){const G=e.get(U);G.position.setFromMatrixPosition(U.matrixWorld),G.color.copy(L).multiplyScalar(N),G.distance=O,G.coneCos=Math.cos(U.angle),G.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),G.decay=U.decay,n.spot[y]=G;const $=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,$.updateMatrices(U),U.castShadow&&M++),n.spotLightMatrix[y]=$.matrix,U.castShadow){const q=t.get(U);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=W,x++}y++}else if(U.isRectAreaLight){const G=e.get(U);G.color.copy(L).multiplyScalar(N),G.halfWidth.set(U.width*.5,0,0),G.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=G,m++}else if(U.isPointLight){const G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),G.distance=U.distance,G.decay=U.decay,U.castShadow){const $=U.shadow,q=t.get(U);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=U.shadow.matrix,_++}n.point[g]=G,g++}else if(U.isHemisphereLight){const G=e.get(U);G.skyColor.copy(U.color).multiplyScalar(N),G.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[d]=G,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==b||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,R.directionalLength=p,R.pointLength=g,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=b,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=w,n.version=$y++)}function c(l,u){let f=0,h=0,p=0,g=0,y=0;const m=u.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){const _=l[d];if(_.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(_.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const x=n.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function kd(s){const e=new Jy(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Qy(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new kd(s),e.set(i,[a])):r>=o.length?(a=new kd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const eM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tM=`uniform sampler2D shadow_pass;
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
}`;function nM(s,e,t){let n=new Kc;const i=new Ke,r=new Ke,o=new Ot,a=new e1({depthPacking:xm}),c=new t1,l={},u=t.maxTextureSize,f={[rs]:Qn,[Qn]:rs,[xi]:xi},h=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:eM,fragmentShader:tM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Jt;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new st(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cp;let d=this.type;this.render=function(M,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const E=s.getRenderTarget(),S=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),L=s.state;L.setBlending($s),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=d!==Es&&this.type===Es,O=d===Es&&this.type!==Es;for(let W=0,G=M.length;W<G;W++){const $=M[W],q=$.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const ie=q.getFrameExtents();if(i.multiply(ie),r.copy(q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ie.x),i.x=r.x*ie.x,q.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ie.y),i.y=r.y*ie.y,q.mapSize.y=r.y)),q.map===null||N===!0||O===!0){const me=this.type!==Es?{minFilter:ei,magFilter:ei}:{};q.map!==null&&q.map.dispose(),q.map=new Qs(i.x,i.y,me),q.map.texture.name=$.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const ue=q.getViewportCount();for(let me=0;me<ue;me++){const Ce=q.getViewport(me);o.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),L.viewport(o),q.updateMatrices($,me),n=q.getFrustum(),x(w,R,q.camera,$,this.type)}q.isPointLightShadow!==!0&&this.type===Es&&b(q,R),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(E,S,U)};function b(M,w){const R=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Qs(i.x,i.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(w,null,R,h,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(w,null,R,p,y,null)}function _(M,w,R,E){let S=null;const U=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)S=U;else if(S=R.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const L=S.uuid,N=w.uuid;let O=l[L];O===void 0&&(O={},l[L]=O);let W=O[N];W===void 0&&(W=S.clone(),O[N]=W,w.addEventListener("dispose",A)),S=W}if(S.visible=w.visible,S.wireframe=w.wireframe,E===Es?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:f[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=s.properties.get(S);L.light=R}return S}function x(M,w,R,E,S){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===Es)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);const N=e.update(M),O=M.material;if(Array.isArray(O)){const W=N.groups;for(let G=0,$=W.length;G<$;G++){const q=W[G],ie=O[q.materialIndex];if(ie&&ie.visible){const ue=_(M,ie,E,S);M.onBeforeShadow(s,M,w,R,N,ue,q),s.renderBufferDirect(R,null,N,ue,M,q),M.onAfterShadow(s,M,w,R,N,ue,q)}}}else if(O.visible){const W=_(M,O,E,S);M.onBeforeShadow(s,M,w,R,N,W,null),s.renderBufferDirect(R,null,N,W,M,null),M.onAfterShadow(s,M,w,R,N,W,null)}}const L=M.children;for(let N=0,O=L.length;N<O;N++)x(L[N],w,R,E,S)}function A(M){M.target.removeEventListener("dispose",A);for(const R in l){const E=l[R],S=M.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const iM={[hu]:du,[pu]:xu,[mu]:vu,[po]:gu,[du]:hu,[xu]:pu,[vu]:mu,[gu]:po};function sM(s,e){function t(){let X=!1;const Pe=new Ot;let pe=null;const Ae=new Ot(0,0,0,0);return{setMask:function(Ve){pe!==Ve&&!X&&(s.colorMask(Ve,Ve,Ve,Ve),pe=Ve)},setLocked:function(Ve){X=Ve},setClear:function(Ve,Ge,rt,Mt,Ht){Ht===!0&&(Ve*=Mt,Ge*=Mt,rt*=Mt),Pe.set(Ve,Ge,rt,Mt),Ae.equals(Pe)===!1&&(s.clearColor(Ve,Ge,rt,Mt),Ae.copy(Pe))},reset:function(){X=!1,pe=null,Ae.set(-1,0,0,0)}}}function n(){let X=!1,Pe=!1,pe=null,Ae=null,Ve=null;return{setReversed:function(Ge){if(Pe!==Ge){const rt=e.get("EXT_clip_control");Pe?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);const Mt=Ve;Ve=null,this.setClear(Mt)}Pe=Ge},getReversed:function(){return Pe},setTest:function(Ge){Ge?T(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(Ge){pe!==Ge&&!X&&(s.depthMask(Ge),pe=Ge)},setFunc:function(Ge){if(Pe&&(Ge=iM[Ge]),Ae!==Ge){switch(Ge){case hu:s.depthFunc(s.NEVER);break;case du:s.depthFunc(s.ALWAYS);break;case pu:s.depthFunc(s.LESS);break;case po:s.depthFunc(s.LEQUAL);break;case mu:s.depthFunc(s.EQUAL);break;case gu:s.depthFunc(s.GEQUAL);break;case xu:s.depthFunc(s.GREATER);break;case vu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=Ge}},setLocked:function(Ge){X=Ge},setClear:function(Ge){Ve!==Ge&&(Pe&&(Ge=1-Ge),s.clearDepth(Ge),Ve=Ge)},reset:function(){X=!1,pe=null,Ae=null,Ve=null,Pe=!1}}}function i(){let X=!1,Pe=null,pe=null,Ae=null,Ve=null,Ge=null,rt=null,Mt=null,Ht=null;return{setTest:function(St){X||(St?T(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(St){Pe!==St&&!X&&(s.stencilMask(St),Pe=St)},setFunc:function(St,mt,Lt){(pe!==St||Ae!==mt||Ve!==Lt)&&(s.stencilFunc(St,mt,Lt),pe=St,Ae=mt,Ve=Lt)},setOp:function(St,mt,Lt){(Ge!==St||rt!==mt||Mt!==Lt)&&(s.stencilOp(St,mt,Lt),Ge=St,rt=mt,Mt=Lt)},setLocked:function(St){X=St},setClear:function(St){Ht!==St&&(s.clearStencil(St),Ht=St)},reset:function(){X=!1,Pe=null,pe=null,Ae=null,Ve=null,Ge=null,rt=null,Mt=null,Ht=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,p=[],g=null,y=!1,m=null,d=null,b=null,_=null,x=null,A=null,M=null,w=new at(0,0,0),R=0,E=!1,S=null,U=null,L=null,N=null,O=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,$=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=$>=2);let ie=null,ue={};const me=s.getParameter(s.SCISSOR_BOX),Ce=s.getParameter(s.VIEWPORT),Fe=new Ot().fromArray(me),se=new Ot().fromArray(Ce);function ge(X,Pe,pe,Ae){const Ve=new Uint8Array(4),Ge=s.createTexture();s.bindTexture(X,Ge),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let rt=0;rt<pe;rt++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Ve):s.texImage2D(Pe+rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ve);return Ge}const ee={};ee[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),T(s.DEPTH_TEST),o.setFunc(po),de(!1),Le(mh),T(s.CULL_FACE),z($s);function T(X){u[X]!==!0&&(s.enable(X),u[X]=!0)}function ve(X){u[X]!==!1&&(s.disable(X),u[X]=!1)}function B(X,Pe){return f[X]!==Pe?(s.bindFramebuffer(X,Pe),f[X]=Pe,X===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Pe),X===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Ue(X,Pe){let pe=p,Ae=!1;if(X){pe=h.get(Pe),pe===void 0&&(pe=[],h.set(Pe,pe));const Ve=X.textures;if(pe.length!==Ve.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let Ge=0,rt=Ve.length;Ge<rt;Ge++)pe[Ge]=s.COLOR_ATTACHMENT0+Ge;pe.length=Ve.length,Ae=!0}}else pe[0]!==s.BACK&&(pe[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(pe)}function Be(X){return g!==X?(s.useProgram(X),g=X,!0):!1}const C={[pr]:s.FUNC_ADD,[H0]:s.FUNC_SUBTRACT,[V0]:s.FUNC_REVERSE_SUBTRACT};C[G0]=s.MIN,C[W0]=s.MAX;const Se={[X0]:s.ZERO,[q0]:s.ONE,[Y0]:s.SRC_COLOR,[uu]:s.SRC_ALPHA,[Q0]:s.SRC_ALPHA_SATURATE,[Z0]:s.DST_COLOR,[K0]:s.DST_ALPHA,[j0]:s.ONE_MINUS_SRC_COLOR,[fu]:s.ONE_MINUS_SRC_ALPHA,[J0]:s.ONE_MINUS_DST_COLOR,[$0]:s.ONE_MINUS_DST_ALPHA,[em]:s.CONSTANT_COLOR,[tm]:s.ONE_MINUS_CONSTANT_COLOR,[nm]:s.CONSTANT_ALPHA,[im]:s.ONE_MINUS_CONSTANT_ALPHA};function z(X,Pe,pe,Ae,Ve,Ge,rt,Mt,Ht,St){if(X===$s){y===!0&&(ve(s.BLEND),y=!1);return}if(y===!1&&(T(s.BLEND),y=!0),X!==B0){if(X!==m||St!==E){if((d!==pr||x!==pr)&&(s.blendEquation(s.FUNC_ADD),d=pr,x=pr),St)switch(X){case ao:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case va:s.blendFunc(s.ONE,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ao:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case va:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}b=null,_=null,A=null,M=null,w.set(0,0,0),R=0,m=X,E=St}return}Ve=Ve||Pe,Ge=Ge||pe,rt=rt||Ae,(Pe!==d||Ve!==x)&&(s.blendEquationSeparate(C[Pe],C[Ve]),d=Pe,x=Ve),(pe!==b||Ae!==_||Ge!==A||rt!==M)&&(s.blendFuncSeparate(Se[pe],Se[Ae],Se[Ge],Se[rt]),b=pe,_=Ae,A=Ge,M=rt),(Mt.equals(w)===!1||Ht!==R)&&(s.blendColor(Mt.r,Mt.g,Mt.b,Ht),w.copy(Mt),R=Ht),m=X,E=!1}function ce(X,Pe){X.side===xi?ve(s.CULL_FACE):T(s.CULL_FACE);let pe=X.side===Qn;Pe&&(pe=!pe),de(pe),X.blending===ao&&X.transparent===!1?z($s):z(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const Ae=X.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ye(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?T(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function de(X){S!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),S=X)}function Le(X){X!==k0?(T(s.CULL_FACE),X!==U&&(X===mh?s.cullFace(s.BACK):X===z0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),U=X}function _e(X){X!==L&&(G&&s.lineWidth(X),L=X)}function Ye(X,Pe,pe){X?(T(s.POLYGON_OFFSET_FILL),(N!==Pe||O!==pe)&&(s.polygonOffset(Pe,pe),N=Pe,O=pe)):ve(s.POLYGON_OFFSET_FILL)}function ne(X){X?T(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function D(X){X===void 0&&(X=s.TEXTURE0+W-1),ie!==X&&(s.activeTexture(X),ie=X)}function P(X,Pe,pe){pe===void 0&&(ie===null?pe=s.TEXTURE0+W-1:pe=ie);let Ae=ue[pe];Ae===void 0&&(Ae={type:void 0,texture:void 0},ue[pe]=Ae),(Ae.type!==X||Ae.texture!==Pe)&&(ie!==pe&&(s.activeTexture(pe),ie=pe),s.bindTexture(X,Pe||ee[X]),Ae.type=X,Ae.texture=Pe)}function Z(){const X=ue[ie];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function le(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function He(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function K(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function V(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(X){Fe.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Fe.copy(X))}function oe(X){se.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),se.copy(X))}function Re(X,Pe){let pe=l.get(Pe);pe===void 0&&(pe=new WeakMap,l.set(Pe,pe));let Ae=pe.get(X);Ae===void 0&&(Ae=s.getUniformBlockIndex(Pe,X.name),pe.set(X,Ae))}function Ne(X,Pe){const Ae=l.get(Pe).get(X);c.get(Pe)!==Ae&&(s.uniformBlockBinding(Pe,Ae,X.__bindingPointIndex),c.set(Pe,Ae))}function Xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ie=null,ue={},f={},h=new WeakMap,p=[],g=null,y=!1,m=null,d=null,b=null,_=null,x=null,A=null,M=null,w=new at(0,0,0),R=0,E=!1,S=null,U=null,L=null,N=null,O=null,Fe.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:T,disable:ve,bindFramebuffer:B,drawBuffers:Ue,useProgram:Be,setBlending:z,setMaterial:ce,setFlipSided:de,setCullFace:Le,setLineWidth:_e,setPolygonOffset:Ye,setScissorTest:ne,activeTexture:D,bindTexture:P,unbindTexture:Z,compressedTexImage2D:le,compressedTexImage3D:Ee,texImage2D:fe,texImage3D:V,updateUBOMapping:Re,uniformBlockBinding:Ne,texStorage2D:He,texStorage3D:K,texSubImage2D:Me,texSubImage3D:ze,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ye,scissor:Q,viewport:oe,reset:Xe}}function rM(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,P){return p?new OffscreenCanvas(D,P):ba("canvas")}function y(D,P,Z){let le=1;const Ee=ne(D);if((Ee.width>Z||Ee.height>Z)&&(le=Z/Math.max(Ee.width,Ee.height)),le<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Me=Math.floor(le*Ee.width),ze=Math.floor(le*Ee.height);f===void 0&&(f=g(Me,ze));const Oe=P?g(Me,ze):f;return Oe.width=Me,Oe.height=ze,Oe.getContext("2d").drawImage(D,0,0,Me,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+Me+"x"+ze+")."),Oe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){s.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(D,P,Z,le,Ee=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Me=P;if(P===s.RED&&(Z===s.FLOAT&&(Me=s.R32F),Z===s.HALF_FLOAT&&(Me=s.R16F),Z===s.UNSIGNED_BYTE&&(Me=s.R8)),P===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.R8UI),Z===s.UNSIGNED_SHORT&&(Me=s.R16UI),Z===s.UNSIGNED_INT&&(Me=s.R32UI),Z===s.BYTE&&(Me=s.R8I),Z===s.SHORT&&(Me=s.R16I),Z===s.INT&&(Me=s.R32I)),P===s.RG&&(Z===s.FLOAT&&(Me=s.RG32F),Z===s.HALF_FLOAT&&(Me=s.RG16F),Z===s.UNSIGNED_BYTE&&(Me=s.RG8)),P===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RG8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RG16UI),Z===s.UNSIGNED_INT&&(Me=s.RG32UI),Z===s.BYTE&&(Me=s.RG8I),Z===s.SHORT&&(Me=s.RG16I),Z===s.INT&&(Me=s.RG32I)),P===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),Z===s.UNSIGNED_INT&&(Me=s.RGB32UI),Z===s.BYTE&&(Me=s.RGB8I),Z===s.SHORT&&(Me=s.RGB16I),Z===s.INT&&(Me=s.RGB32I)),P===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),Z===s.UNSIGNED_INT&&(Me=s.RGBA32UI),Z===s.BYTE&&(Me=s.RGBA8I),Z===s.SHORT&&(Me=s.RGBA16I),Z===s.INT&&(Me=s.RGBA32I)),P===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),P===s.RGBA){const ze=Ee?Gc:Vt.getTransfer(le);Z===s.FLOAT&&(Me=s.RGBA32F),Z===s.HALF_FLOAT&&(Me=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(Me=ze===sn?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function x(D,P){let Z;return D?P===null||P===_r||P===xo?Z=s.DEPTH24_STENCIL8:P===Xi?Z=s.DEPTH32F_STENCIL8:P===_a&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===_r||P===xo?Z=s.DEPTH_COMPONENT24:P===Xi?Z=s.DEPTH_COMPONENT32F:P===_a&&(Z=s.DEPTH_COMPONENT16),Z}function A(D,P){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==ei&&D.minFilter!==ai?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function M(D){const P=D.target;P.removeEventListener("dispose",M),R(P),P.isVideoTexture&&u.delete(P)}function w(D){const P=D.target;P.removeEventListener("dispose",w),S(P)}function R(D){const P=n.get(D);if(P.__webglInit===void 0)return;const Z=D.source,le=h.get(Z);if(le){const Ee=le[P.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&E(D),Object.keys(le).length===0&&h.delete(Z)}n.remove(D)}function E(D){const P=n.get(D);s.deleteTexture(P.__webglTexture);const Z=D.source,le=h.get(Z);delete le[P.__cacheKey],o.memory.textures--}function S(D){const P=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(P.__webglFramebuffer[le]))for(let Ee=0;Ee<P.__webglFramebuffer[le].length;Ee++)s.deleteFramebuffer(P.__webglFramebuffer[le][Ee]);else s.deleteFramebuffer(P.__webglFramebuffer[le]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[le])}else{if(Array.isArray(P.__webglFramebuffer))for(let le=0;le<P.__webglFramebuffer.length;le++)s.deleteFramebuffer(P.__webglFramebuffer[le]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let le=0;le<P.__webglColorRenderbuffer.length;le++)P.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[le]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const Z=D.textures;for(let le=0,Ee=Z.length;le<Ee;le++){const Me=n.get(Z[le]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(Z[le])}n.remove(D)}let U=0;function L(){U=0}function N(){const D=U;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),U+=1,D}function O(D){const P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function W(D,P){const Z=n.get(D);if(D.isVideoTexture&&_e(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){const le=D.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(Z,D,P);return}}t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+P)}function G(D,P){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){se(Z,D,P);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+P)}function $(D,P){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){se(Z,D,P);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+P)}function q(D,P){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){ge(Z,D,P);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+P)}const ie={[os]:s.REPEAT,[js]:s.CLAMP_TO_EDGE,[Vc]:s.MIRRORED_REPEAT},ue={[ei]:s.NEAREST,[hp]:s.NEAREST_MIPMAP_NEAREST,[la]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[Dc]:s.LINEAR_MIPMAP_NEAREST,[As]:s.LINEAR_MIPMAP_LINEAR},me={[_m]:s.NEVER,[Em]:s.ALWAYS,[ym]:s.LESS,[Sp]:s.LEQUAL,[Mm]:s.EQUAL,[Sm]:s.GEQUAL,[bm]:s.GREATER,[wm]:s.NOTEQUAL};function Ce(D,P){if(P.type===Xi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===ai||P.magFilter===Dc||P.magFilter===la||P.magFilter===As||P.minFilter===ai||P.minFilter===Dc||P.minFilter===la||P.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ie[P.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ie[P.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ie[P.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ue[P.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ue[P.minFilter]),P.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,me[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ei||P.minFilter!==la&&P.minFilter!==As||P.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Fe(D,P){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",M));const le=P.source;let Ee=h.get(le);Ee===void 0&&(Ee={},h.set(le,Ee));const Me=O(P);if(Me!==D.__cacheKey){Ee[Me]===void 0&&(Ee[Me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),Ee[Me].usedTimes++;const ze=Ee[D.__cacheKey];ze!==void 0&&(Ee[D.__cacheKey].usedTimes--,ze.usedTimes===0&&E(P)),D.__cacheKey=Me,D.__webglTexture=Ee[Me].texture}return Z}function se(D,P,Z){let le=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(le=s.TEXTURE_3D);const Ee=Fe(D,P),Me=P.source;t.bindTexture(le,D.__webglTexture,s.TEXTURE0+Z);const ze=n.get(Me);if(Me.version!==ze.__version||Ee===!0){t.activeTexture(s.TEXTURE0+Z);const Oe=Vt.getPrimaries(Vt.workingColorSpace),ye=P.colorSpace===Ys?null:Vt.getPrimaries(P.colorSpace),He=P.colorSpace===Ys||Oe===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let K=y(P.image,!1,i.maxTextureSize);K=Ye(P,K);const fe=r.convert(P.format,P.colorSpace),V=r.convert(P.type);let Q=_(P.internalFormat,fe,V,P.colorSpace,P.isVideoTexture);Ce(le,P);let oe;const Re=P.mipmaps,Ne=P.isVideoTexture!==!0,Xe=ze.__version===void 0||Ee===!0,X=Me.dataReady,Pe=A(P,K);if(P.isDepthTexture)Q=x(P.format===vo,P.type),Xe&&(Ne?t.texStorage2D(s.TEXTURE_2D,1,Q,K.width,K.height):t.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,fe,V,null));else if(P.isDataTexture)if(Re.length>0){Ne&&Xe&&t.texStorage2D(s.TEXTURE_2D,Pe,Q,Re[0].width,Re[0].height);for(let pe=0,Ae=Re.length;pe<Ae;pe++)oe=Re[pe],Ne?X&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,oe.width,oe.height,fe,V,oe.data):t.texImage2D(s.TEXTURE_2D,pe,Q,oe.width,oe.height,0,fe,V,oe.data);P.generateMipmaps=!1}else Ne?(Xe&&t.texStorage2D(s.TEXTURE_2D,Pe,Q,K.width,K.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,K.width,K.height,fe,V,K.data)):t.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,fe,V,K.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ne&&Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Q,Re[0].width,Re[0].height,K.depth);for(let pe=0,Ae=Re.length;pe<Ae;pe++)if(oe=Re[pe],P.format!==Li)if(fe!==null)if(Ne){if(X)if(P.layerUpdates.size>0){const Ve=pd(oe.width,oe.height,P.format,P.type);for(const Ge of P.layerUpdates){const rt=oe.data.subarray(Ge*Ve/oe.data.BYTES_PER_ELEMENT,(Ge+1)*Ve/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,Ge,oe.width,oe.height,1,fe,rt)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,oe.width,oe.height,K.depth,fe,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,Q,oe.width,oe.height,K.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,oe.width,oe.height,K.depth,fe,V,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,Q,oe.width,oe.height,K.depth,0,fe,V,oe.data)}else{Ne&&Xe&&t.texStorage2D(s.TEXTURE_2D,Pe,Q,Re[0].width,Re[0].height);for(let pe=0,Ae=Re.length;pe<Ae;pe++)oe=Re[pe],P.format!==Li?fe!==null?Ne?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,oe.width,oe.height,fe,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,Q,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?X&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,oe.width,oe.height,fe,V,oe.data):t.texImage2D(s.TEXTURE_2D,pe,Q,oe.width,oe.height,0,fe,V,oe.data)}else if(P.isDataArrayTexture)if(Ne){if(Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Q,K.width,K.height,K.depth),X)if(P.layerUpdates.size>0){const pe=pd(K.width,K.height,P.format,P.type);for(const Ae of P.layerUpdates){const Ve=K.data.subarray(Ae*pe/K.data.BYTES_PER_ELEMENT,(Ae+1)*pe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ae,K.width,K.height,1,fe,V,Ve)}P.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,fe,V,K.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,fe,V,K.data);else if(P.isData3DTexture)Ne?(Xe&&t.texStorage3D(s.TEXTURE_3D,Pe,Q,K.width,K.height,K.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,fe,V,K.data)):t.texImage3D(s.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,fe,V,K.data);else if(P.isFramebufferTexture){if(Xe)if(Ne)t.texStorage2D(s.TEXTURE_2D,Pe,Q,K.width,K.height);else{let pe=K.width,Ae=K.height;for(let Ve=0;Ve<Pe;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,Q,pe,Ae,0,fe,V,null),pe>>=1,Ae>>=1}}else if(Re.length>0){if(Ne&&Xe){const pe=ne(Re[0]);t.texStorage2D(s.TEXTURE_2D,Pe,Q,pe.width,pe.height)}for(let pe=0,Ae=Re.length;pe<Ae;pe++)oe=Re[pe],Ne?X&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,fe,V,oe):t.texImage2D(s.TEXTURE_2D,pe,Q,fe,V,oe);P.generateMipmaps=!1}else if(Ne){if(Xe){const pe=ne(K);t.texStorage2D(s.TEXTURE_2D,Pe,Q,pe.width,pe.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,V,K)}else t.texImage2D(s.TEXTURE_2D,0,Q,fe,V,K);m(P)&&d(le),ze.__version=Me.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ge(D,P,Z){if(P.image.length!==6)return;const le=Fe(D,P),Ee=P.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+Z);const Me=n.get(Ee);if(Ee.version!==Me.__version||le===!0){t.activeTexture(s.TEXTURE0+Z);const ze=Vt.getPrimaries(Vt.workingColorSpace),Oe=P.colorSpace===Ys?null:Vt.getPrimaries(P.colorSpace),ye=P.colorSpace===Ys||ze===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const He=P.isCompressedTexture||P.image[0].isCompressedTexture,K=P.image[0]&&P.image[0].isDataTexture,fe=[];for(let Ae=0;Ae<6;Ae++)!He&&!K?fe[Ae]=y(P.image[Ae],!0,i.maxCubemapSize):fe[Ae]=K?P.image[Ae].image:P.image[Ae],fe[Ae]=Ye(P,fe[Ae]);const V=fe[0],Q=r.convert(P.format,P.colorSpace),oe=r.convert(P.type),Re=_(P.internalFormat,Q,oe,P.colorSpace),Ne=P.isVideoTexture!==!0,Xe=Me.__version===void 0||le===!0,X=Ee.dataReady;let Pe=A(P,V);Ce(s.TEXTURE_CUBE_MAP,P);let pe;if(He){Ne&&Xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,Re,V.width,V.height);for(let Ae=0;Ae<6;Ae++){pe=fe[Ae].mipmaps;for(let Ve=0;Ve<pe.length;Ve++){const Ge=pe[Ve];P.format!==Li?Q!==null?Ne?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ve,0,0,Ge.width,Ge.height,Q,Ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ve,Re,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ve,0,0,Ge.width,Ge.height,Q,oe,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ve,Re,Ge.width,Ge.height,0,Q,oe,Ge.data)}}}else{if(pe=P.mipmaps,Ne&&Xe){pe.length>0&&Pe++;const Ae=ne(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,Re,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(K){Ne?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,fe[Ae].width,fe[Ae].height,Q,oe,fe[Ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Re,fe[Ae].width,fe[Ae].height,0,Q,oe,fe[Ae].data);for(let Ve=0;Ve<pe.length;Ve++){const rt=pe[Ve].image[Ae].image;Ne?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ve+1,0,0,rt.width,rt.height,Q,oe,rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ve+1,Re,rt.width,rt.height,0,Q,oe,rt.data)}}else{Ne?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Q,oe,fe[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Re,Q,oe,fe[Ae]);for(let Ve=0;Ve<pe.length;Ve++){const Ge=pe[Ve];Ne?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ve+1,0,0,Q,oe,Ge.image[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ve+1,Re,Q,oe,Ge.image[Ae])}}}m(P)&&d(s.TEXTURE_CUBE_MAP),Me.__version=Ee.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ee(D,P,Z,le,Ee,Me){const ze=r.convert(Z.format,Z.colorSpace),Oe=r.convert(Z.type),ye=_(Z.internalFormat,ze,Oe,Z.colorSpace),He=n.get(P),K=n.get(Z);if(K.__renderTarget=P,!He.__hasExternalTextures){const fe=Math.max(1,P.width>>Me),V=Math.max(1,P.height>>Me);Ee===s.TEXTURE_3D||Ee===s.TEXTURE_2D_ARRAY?t.texImage3D(Ee,Me,ye,fe,V,P.depth,0,ze,Oe,null):t.texImage2D(Ee,Me,ye,fe,V,0,ze,Oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Le(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,Ee,K.__webglTexture,0,de(P)):(Ee===s.TEXTURE_2D||Ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,Ee,K.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function T(D,P,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,D),P.depthBuffer){const le=P.depthTexture,Ee=le&&le.isDepthTexture?le.type:null,Me=x(P.stencilBuffer,Ee),ze=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=de(P);Le(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe,Me,P.width,P.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,Me,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Me,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,D)}else{const le=P.textures;for(let Ee=0;Ee<le.length;Ee++){const Me=le[Ee],ze=r.convert(Me.format,Me.colorSpace),Oe=r.convert(Me.type),ye=_(Me.internalFormat,ze,Oe,Me.colorSpace),He=de(P);Z&&Le(P)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,He,ye,P.width,P.height):Le(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,He,ye,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,ye,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(P.depthTexture);le.__renderTarget=P,(!le.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),W(P.depthTexture,0);const Ee=le.__webglTexture,Me=de(P);if(P.depthTexture.format===co)Le(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ee,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ee,0);else if(P.depthTexture.format===vo)Le(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ee,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function B(D){const P=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){const le=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),le){const Ee=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,le.removeEventListener("dispose",Ee)};le.addEventListener("dispose",Ee),P.__depthDisposeCallback=Ee}P.__boundDepthTexture=le}if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");ve(P.__webglFramebuffer,D)}else if(Z){P.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[le]),P.__webglDepthbuffer[le]===void 0)P.__webglDepthbuffer[le]=s.createRenderbuffer(),T(P.__webglDepthbuffer[le],D,!1);else{const Ee=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=P.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,Me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),T(P.__webglDepthbuffer,D,!1);else{const le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(D,P,Z){const le=n.get(D);P!==void 0&&ee(le.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&B(D)}function Be(D){const P=D.texture,Z=n.get(D),le=n.get(P);D.addEventListener("dispose",w);const Ee=D.textures,Me=D.isWebGLCubeRenderTarget===!0,ze=Ee.length>1;if(ze||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=P.version,o.memory.textures++),Me){Z.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer[Oe]=[];for(let ye=0;ye<P.mipmaps.length;ye++)Z.__webglFramebuffer[Oe][ye]=s.createFramebuffer()}else Z.__webglFramebuffer[Oe]=s.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Oe=0;Oe<P.mipmaps.length;Oe++)Z.__webglFramebuffer[Oe]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(ze)for(let Oe=0,ye=Ee.length;Oe<ye;Oe++){const He=n.get(Ee[Oe]);He.__webglTexture===void 0&&(He.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&Le(D)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Oe=0;Oe<Ee.length;Oe++){const ye=Ee[Oe];Z.__webglColorRenderbuffer[Oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Oe]);const He=r.convert(ye.format,ye.colorSpace),K=r.convert(ye.type),fe=_(ye.internalFormat,He,K,ye.colorSpace,D.isXRRenderTarget===!0),V=de(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,V,fe,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),T(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),Ce(s.TEXTURE_CUBE_MAP,P);for(let Oe=0;Oe<6;Oe++)if(P.mipmaps&&P.mipmaps.length>0)for(let ye=0;ye<P.mipmaps.length;ye++)ee(Z.__webglFramebuffer[Oe][ye],D,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ye);else ee(Z.__webglFramebuffer[Oe],D,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);m(P)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Oe=0,ye=Ee.length;Oe<ye;Oe++){const He=Ee[Oe],K=n.get(He);t.bindTexture(s.TEXTURE_2D,K.__webglTexture),Ce(s.TEXTURE_2D,He),ee(Z.__webglFramebuffer,D,He,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,0),m(He)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let Oe=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Oe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Oe,le.__webglTexture),Ce(Oe,P),P.mipmaps&&P.mipmaps.length>0)for(let ye=0;ye<P.mipmaps.length;ye++)ee(Z.__webglFramebuffer[ye],D,P,s.COLOR_ATTACHMENT0,Oe,ye);else ee(Z.__webglFramebuffer,D,P,s.COLOR_ATTACHMENT0,Oe,0);m(P)&&d(Oe),t.unbindTexture()}D.depthBuffer&&B(D)}function C(D){const P=D.textures;for(let Z=0,le=P.length;Z<le;Z++){const Ee=P[Z];if(m(Ee)){const Me=b(D),ze=n.get(Ee).__webglTexture;t.bindTexture(Me,ze),d(Me),t.unbindTexture()}}}const Se=[],z=[];function ce(D){if(D.samples>0){if(Le(D)===!1){const P=D.textures,Z=D.width,le=D.height;let Ee=s.COLOR_BUFFER_BIT;const Me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=n.get(D),Oe=P.length>1;if(Oe)for(let ye=0;ye<P.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ye=0;ye<P.length;ye++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Ee|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Ee|=s.STENCIL_BUFFER_BIT)),Oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[ye]);const He=n.get(P[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,He,0)}s.blitFramebuffer(0,0,Z,le,0,0,Z,le,Ee,s.NEAREST),c===!0&&(Se.length=0,z.length=0,Se.push(s.COLOR_ATTACHMENT0+ye),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Se.push(Me),z.push(Me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Oe)for(let ye=0;ye<P.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,ze.__webglColorRenderbuffer[ye]);const He=n.get(P[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,He,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const P=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function de(D){return Math.min(i.maxSamples,D.samples)}function Le(D){const P=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function _e(D){const P=o.render.frame;u.get(D)!==P&&(u.set(D,P),D.update())}function Ye(D,P){const Z=D.colorSpace,le=D.format,Ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==ti&&Z!==Ys&&(Vt.getTransfer(Z)===sn?(le!==Li||Ee!==as)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),P}function ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=q,this.rebindTextures=Ue,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Le}function oM(s,e){function t(n,i=Ys){let r;const o=Vt.getTransfer(i);if(n===as)return s.UNSIGNED_BYTE;if(n===df)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pf)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===dp)return s.BYTE;if(n===pp)return s.SHORT;if(n===_a)return s.UNSIGNED_SHORT;if(n===hf)return s.INT;if(n===_r)return s.UNSIGNED_INT;if(n===Xi)return s.FLOAT;if(n===Eo)return s.HALF_FLOAT;if(n===gp)return s.ALPHA;if(n===xp)return s.RGB;if(n===Li)return s.RGBA;if(n===vp)return s.LUMINANCE;if(n===_p)return s.LUMINANCE_ALPHA;if(n===co)return s.DEPTH_COMPONENT;if(n===vo)return s.DEPTH_STENCIL;if(n===jc)return s.RED;if(n===mf)return s.RED_INTEGER;if(n===yp)return s.RG;if(n===gf)return s.RG_INTEGER;if(n===xf)return s.RGBA_INTEGER;if(n===Nc||n===Uc||n===Fc||n===Oc)if(o===sn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bu||n===wu||n===Su||n===Eu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tu||n===Au||n===Ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tu||n===Au)return o===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ru)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cu||n===Pu||n===Lu||n===Iu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===ku||n===zu||n===Bu||n===Hu||n===Vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Iu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Du)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ou)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ku)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===Gu||n===Wu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return o===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mp||n===Xu||n===qu||n===Yu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const aM={type:"move"};class Ql{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(aM)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const cM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lM=`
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

}`;class uM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new gn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Tn({vertexShader:cM,fragmentShader:lM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fM extends To{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,g=null;const y=new uM,m=t.getContextAttributes();let d=null,b=null;const _=[],x=[],A=new Ke;let M=null;const w=new Fn;w.viewport=new Ot;const R=new Fn;R.viewport=new Ot;const E=[w,R],S=new M1;let U=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ge=_[se];return ge===void 0&&(ge=new Ql,_[se]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(se){let ge=_[se];return ge===void 0&&(ge=new Ql,_[se]=ge),ge.getGripSpace()},this.getHand=function(se){let ge=_[se];return ge===void 0&&(ge=new Ql,_[se]=ge),ge.getHandSpace()};function N(se){const ge=x.indexOf(se.inputSource);if(ge===-1)return;const ee=_[ge];ee!==void 0&&(ee.update(se.inputSource,se.frame,l||o),ee.dispatchEvent({type:se.type,data:se.inputSource}))}function O(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",W);for(let se=0;se<_.length;se++){const ge=x[se];ge!==null&&(x[se]=null,_[se].disconnect(ge))}U=null,L=null,y.reset(),e.setRenderTarget(d),p=null,h=null,f=null,i=null,b=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(se){if(i=se,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",O),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,T=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?vo:co,T=m.stencil?xo:_r);const B={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(B),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Qs(h.textureWidth,h.textureHeight,{format:Li,type:as,depthTexture:new zp(h.textureWidth,h.textureHeight,T,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Qs(p.framebufferWidth,p.framebufferHeight,{format:Li,type:as,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function W(se){for(let ge=0;ge<se.removed.length;ge++){const ee=se.removed[ge],T=x.indexOf(ee);T>=0&&(x[T]=null,_[T].disconnect(ee))}for(let ge=0;ge<se.added.length;ge++){const ee=se.added[ge];let T=x.indexOf(ee);if(T===-1){for(let B=0;B<_.length;B++)if(B>=x.length){x.push(ee),T=B;break}else if(x[B]===null){x[B]=ee,T=B;break}if(T===-1)break}const ve=_[T];ve&&ve.connect(ee)}}const G=new k,$=new k;function q(se,ge,ee){G.setFromMatrixPosition(ge.matrixWorld),$.setFromMatrixPosition(ee.matrixWorld);const T=G.distanceTo($),ve=ge.projectionMatrix.elements,B=ee.projectionMatrix.elements,Ue=ve[14]/(ve[10]-1),Be=ve[14]/(ve[10]+1),C=(ve[9]+1)/ve[5],Se=(ve[9]-1)/ve[5],z=(ve[8]-1)/ve[0],ce=(B[8]+1)/B[0],de=Ue*z,Le=Ue*ce,_e=T/(-z+ce),Ye=_e*-z;if(ge.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Ye),se.translateZ(_e),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),ve[10]===-1)se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{const ne=Ue+_e,D=Be+_e,P=de-Ye,Z=Le+(T-Ye),le=C*Be/D*ne,Ee=Se*Be/D*ne;se.projectionMatrix.makePerspective(P,Z,le,Ee,ne,D),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function ie(se,ge){ge===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ge.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(i===null)return;let ge=se.near,ee=se.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(ee=y.depthFar)),S.near=R.near=w.near=ge,S.far=R.far=w.far=ee,(U!==S.near||L!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,L=S.far),w.layers.mask=se.layers.mask|2,R.layers.mask=se.layers.mask|4,S.layers.mask=w.layers.mask|R.layers.mask;const T=se.parent,ve=S.cameras;ie(S,T);for(let B=0;B<ve.length;B++)ie(ve[B],T);ve.length===2?q(S,w,R):S.projectionMatrix.copy(w.projectionMatrix),ue(se,S,T)};function ue(se,ge,ee){ee===null?se.matrix.copy(ge.matrixWorld):(se.matrix.copy(ee.matrixWorld),se.matrix.invert(),se.matrix.multiply(ge.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=_o*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(se){c=se,h!==null&&(h.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let me=null;function Ce(se,ge){if(u=ge.getViewerPose(l||o),g=ge,u!==null){const ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let T=!1;ee.length!==S.cameras.length&&(S.cameras.length=0,T=!0);for(let B=0;B<ee.length;B++){const Ue=ee[B];let Be=null;if(p!==null)Be=p.getViewport(Ue);else{const Se=f.getViewSubImage(h,Ue);Be=Se.viewport,B===0&&(e.setRenderTargetTextures(b,Se.colorTexture,h.ignoreDepthValues?void 0:Se.depthStencilTexture),e.setRenderTarget(b))}let C=E[B];C===void 0&&(C=new Fn,C.layers.enable(B),C.viewport=new Ot,E[B]=C),C.matrix.fromArray(Ue.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(Ue.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(Be.x,Be.y,Be.width,Be.height),B===0&&(S.matrix.copy(C.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),T===!0&&S.cameras.push(C)}const ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")){const B=f.getDepthInformation(ee[0]);B&&B.isValid&&B.texture&&y.init(e,B,i.renderState)}}for(let ee=0;ee<_.length;ee++){const T=x[ee],ve=_[ee];T!==null&&ve!==void 0&&ve.update(T,ge,l||o)}me&&me(se,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}const Fe=new Zp;Fe.setAnimationLoop(Ce),this.setAnimationLoop=function(se){me=se},this.dispose=function(){}}}const ur=new qi,hM=new pt;function dM(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Lp(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,b,_,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,b,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Qn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Qn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const b=e.get(d),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,ur.copy(x),ur.x*=-1,ur.y*=-1,ur.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),m.envMapRotation.value.setFromMatrix4(hM.makeRotationFromEuler(ur)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){const b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function pM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){const x=_.program;n.uniformBlockBinding(b,x)}function l(b,_){let x=i[b.id];x===void 0&&(g(b),x=u(b),i[b.id]=x,b.addEventListener("dispose",m));const A=_.program;n.updateUBOMapping(b,A);const M=e.render.frame;r[b.id]!==M&&(h(b),r[b.id]=M)}function u(b){const _=f();b.__bindingPointIndex=_;const x=s.createBuffer(),A=b.__size,M=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,A,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const _=i[b.id],x=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,w=x.length;M<w;M++){const R=Array.isArray(x[M])?x[M]:[x[M]];for(let E=0,S=R.length;E<S;E++){const U=R[E];if(p(U,M,E,A)===!0){const L=U.__offset,N=Array.isArray(U.value)?U.value:[U.value];let O=0;for(let W=0;W<N.length;W++){const G=N[W],$=y(G);typeof G=="number"||typeof G=="boolean"?(U.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,L+O,U.__data)):G.isMatrix3?(U.__data[0]=G.elements[0],U.__data[1]=G.elements[1],U.__data[2]=G.elements[2],U.__data[3]=0,U.__data[4]=G.elements[3],U.__data[5]=G.elements[4],U.__data[6]=G.elements[5],U.__data[7]=0,U.__data[8]=G.elements[6],U.__data[9]=G.elements[7],U.__data[10]=G.elements[8],U.__data[11]=0):(G.toArray(U.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(b,_,x,A){const M=b.value,w=_+"_"+x;if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:A[w]=M.clone(),!0;{const R=A[w];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[w]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(b){const _=b.uniforms;let x=0;const A=16;for(let w=0,R=_.length;w<R;w++){const E=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,U=E.length;S<U;S++){const L=E[S],N=Array.isArray(L.value)?L.value:[L.value];for(let O=0,W=N.length;O<W;O++){const G=N[O],$=y(G),q=x%A,ie=q%$.boundary,ue=q+ie;x+=ie,ue!==0&&A-ue<$.storage&&(x+=A-ue),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=$.storage}}}const M=x%A;return M>0&&(x+=A-M),b.__size=x,b.__cache={},this}function y(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){const _=b.target;_.removeEventListener("dispose",m);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function d(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}class mM{constructor(e={}){const{canvas:t=Gm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,d=null;const b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=Zs,this.toneMappingExposure=1;const x=this;let A=!1,M=0,w=0,R=null,E=-1,S=null;const U=new Ot,L=new Ot;let N=null;const O=new at(0);let W=0,G=t.width,$=t.height,q=1,ie=null,ue=null;const me=new Ot(0,0,G,$),Ce=new Ot(0,0,G,$);let Fe=!1;const se=new Kc;let ge=!1,ee=!1;this.transmissionResolutionScale=1;const T=new pt,ve=new pt,B=new k,Ue=new Ot,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let C=!1;function Se(){return R===null?q:1}let z=n;function ce(F,J){return t.getContext(F,J)}try{const F={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ff}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),z===null){const J="webgl2";if(z=ce(J,F),z===null)throw ce(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let de,Le,_e,Ye,ne,D,P,Z,le,Ee,Me,ze,Oe,ye,He,K,fe,V,Q,oe,Re,Ne,Xe,X;function Pe(){de=new S_(z),de.init(),Ne=new oM(z,de),Le=new v_(z,de,e,Ne),_e=new sM(z,de),Le.reverseDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),Ye=new A_(z),ne=new Xy,D=new rM(z,de,_e,ne,Le,Ne,Ye),P=new y_(x),Z=new w_(x),le=new N1(z),Xe=new g_(z,le),Ee=new E_(z,le,Ye,Xe),Me=new C_(z,Ee,le,Ye),Q=new R_(z,Le,D),K=new __(ne),ze=new Wy(x,P,Z,de,Le,Xe,K),Oe=new dM(x,ne),ye=new Yy,He=new Qy(de),V=new m_(x,P,Z,_e,Me,p,c),fe=new nM(x,Me,Le),X=new pM(z,Ye,Le,_e),oe=new x_(z,de,Ye),Re=new T_(z,de,Ye),Ye.programs=ze.programs,x.capabilities=Le,x.extensions=de,x.properties=ne,x.renderLists=ye,x.shadowMap=fe,x.state=_e,x.info=Ye}Pe();const pe=new fM(x,z);this.xr=pe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const F=de.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=de.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(F){F!==void 0&&(q=F,this.setSize(G,$,!1))},this.getSize=function(F){return F.set(G,$)},this.setSize=function(F,J,be=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=F,$=J,t.width=Math.floor(F*q),t.height=Math.floor(J*q),be===!0&&(t.style.width=F+"px",t.style.height=J+"px"),this.setViewport(0,0,F,J)},this.getDrawingBufferSize=function(F){return F.set(G*q,$*q).floor()},this.setDrawingBufferSize=function(F,J,be){G=F,$=J,q=be,t.width=Math.floor(F*be),t.height=Math.floor(J*be),this.setViewport(0,0,F,J)},this.getCurrentViewport=function(F){return F.copy(U)},this.getViewport=function(F){return F.copy(me)},this.setViewport=function(F,J,be,we){F.isVector4?me.set(F.x,F.y,F.z,F.w):me.set(F,J,be,we),_e.viewport(U.copy(me).multiplyScalar(q).round())},this.getScissor=function(F){return F.copy(Ce)},this.setScissor=function(F,J,be,we){F.isVector4?Ce.set(F.x,F.y,F.z,F.w):Ce.set(F,J,be,we),_e.scissor(L.copy(Ce).multiplyScalar(q).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(F){_e.setScissorTest(Fe=F)},this.setOpaqueSort=function(F){ie=F},this.setTransparentSort=function(F){ue=F},this.getClearColor=function(F){return F.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor.apply(V,arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha.apply(V,arguments)},this.clear=function(F=!0,J=!0,be=!0){let we=0;if(F){let re=!1;if(R!==null){const We=R.texture.format;re=We===xf||We===gf||We===mf}if(re){const We=R.texture.type,Je=We===as||We===_r||We===_a||We===xo||We===df||We===pf,it=V.getClearColor(),ot=V.getClearAlpha(),ft=it.r,vt=it.g,lt=it.b;Je?(g[0]=ft,g[1]=vt,g[2]=lt,g[3]=ot,z.clearBufferuiv(z.COLOR,0,g)):(y[0]=ft,y[1]=vt,y[2]=lt,y[3]=ot,z.clearBufferiv(z.COLOR,0,y))}else we|=z.COLOR_BUFFER_BIT}J&&(we|=z.DEPTH_BUFFER_BIT),be&&(we|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(we)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),V.dispose(),ye.dispose(),He.dispose(),ne.dispose(),P.dispose(),Z.dispose(),Me.dispose(),Xe.dispose(),X.dispose(),ze.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Kt),pe.removeEventListener("sessionend",_i),qt.stop()};function Ae(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const F=Ye.autoReset,J=fe.enabled,be=fe.autoUpdate,we=fe.needsUpdate,re=fe.type;Pe(),Ye.autoReset=F,fe.enabled=J,fe.autoUpdate=be,fe.needsUpdate=we,fe.type=re}function Ge(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function rt(F){const J=F.target;J.removeEventListener("dispose",rt),Mt(J)}function Mt(F){Ht(F),ne.remove(F)}function Ht(F){const J=ne.get(F).programs;J!==void 0&&(J.forEach(function(be){ze.releaseProgram(be)}),F.isShaderMaterial&&ze.releaseShaderCache(F))}this.renderBufferDirect=function(F,J,be,we,re,We){J===null&&(J=Be);const Je=re.isMesh&&re.matrixWorld.determinant()<0,it=hn(F,J,be,we,re);_e.setMaterial(we,Je);let ot=be.index,ft=1;if(we.wireframe===!0){if(ot=Ee.getWireframeAttribute(be),ot===void 0)return;ft=2}const vt=be.drawRange,lt=be.attributes.position;let It=vt.start*ft,zt=(vt.start+vt.count)*ft;We!==null&&(It=Math.max(It,We.start*ft),zt=Math.min(zt,(We.start+We.count)*ft)),ot!==null?(It=Math.max(It,0),zt=Math.min(zt,ot.count)):lt!=null&&(It=Math.max(It,0),zt=Math.min(zt,lt.count));const dn=zt-It;if(dn<0||dn===1/0)return;Xe.setup(re,we,it,be,ot);let cn,Nt=oe;if(ot!==null&&(cn=le.get(ot),Nt=Re,Nt.setIndex(cn)),re.isMesh)we.wireframe===!0?(_e.setLineWidth(we.wireframeLinewidth*Se()),Nt.setMode(z.LINES)):Nt.setMode(z.TRIANGLES);else if(re.isLine){let ut=we.linewidth;ut===void 0&&(ut=1),_e.setLineWidth(ut*Se()),re.isLineSegments?Nt.setMode(z.LINES):re.isLineLoop?Nt.setMode(z.LINE_LOOP):Nt.setMode(z.LINE_STRIP)}else re.isPoints?Nt.setMode(z.POINTS):re.isSprite&&Nt.setMode(z.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Nt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Nt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const ut=re._multiDrawStarts,Yt=re._multiDrawCounts,Rt=re._multiDrawCount,Yn=ot?le.get(ot).bytesPerElement:1,Ki=ne.get(we).currentProgram.getUniforms();for(let he=0;he<Rt;he++)Ki.setValue(z,"_gl_DrawID",he),Nt.render(ut[he]/Yn,Yt[he])}else if(re.isInstancedMesh)Nt.renderInstances(It,dn,re.count);else if(be.isInstancedBufferGeometry){const ut=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,Yt=Math.min(be.instanceCount,ut);Nt.renderInstances(It,dn,Yt)}else Nt.render(It,dn)};function St(F,J,be){F.transparent===!0&&F.side===xi&&F.forceSinglePass===!1?(F.side=Qn,F.needsUpdate=!0,Hn(F,J,be),F.side=rs,F.needsUpdate=!0,Hn(F,J,be),F.side=xi):Hn(F,J,be)}this.compile=function(F,J,be=null){be===null&&(be=F),d=He.get(be),d.init(J),_.push(d),be.traverseVisible(function(re){re.isLight&&re.layers.test(J.layers)&&(d.pushLight(re),re.castShadow&&d.pushShadow(re))}),F!==be&&F.traverseVisible(function(re){re.isLight&&re.layers.test(J.layers)&&(d.pushLight(re),re.castShadow&&d.pushShadow(re))}),d.setupLights();const we=new Set;return F.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const We=re.material;if(We)if(Array.isArray(We))for(let Je=0;Je<We.length;Je++){const it=We[Je];St(it,be,re),we.add(it)}else St(We,be,re),we.add(We)}),_.pop(),d=null,we},this.compileAsync=function(F,J,be=null){const we=this.compile(F,J,be);return new Promise(re=>{function We(){if(we.forEach(function(Je){ne.get(Je).currentProgram.isReady()&&we.delete(Je)}),we.size===0){re(F);return}setTimeout(We,10)}de.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let mt=null;function Lt(F){mt&&mt(F)}function Kt(){qt.stop()}function _i(){qt.start()}const qt=new Zp;qt.setAnimationLoop(Lt),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(F){mt=F,pe.setAnimationLoop(F),F===null?qt.stop():qt.start()},pe.addEventListener("sessionstart",Kt),pe.addEventListener("sessionend",_i),this.render=function(F,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(J),J=pe.getCamera()),F.isScene===!0&&F.onBeforeRender(x,F,J,R),d=He.get(F,_.length),d.init(J),_.push(d),ve.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),se.setFromProjectionMatrix(ve),ee=this.localClippingEnabled,ge=K.init(this.clippingPlanes,ee),m=ye.get(F,b.length),m.init(),b.push(m),pe.enabled===!0&&pe.isPresenting===!0){const We=x.xr.getDepthSensingMesh();We!==null&&Fi(We,J,-1/0,x.sortObjects)}Fi(F,J,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ie,ue),C=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,C&&V.addToRenderList(m,F),this.info.render.frame++,ge===!0&&K.beginShadows();const be=d.state.shadowsArray;fe.render(be,F,J),ge===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();const we=m.opaque,re=m.transmissive;if(d.setupLights(),J.isArrayCamera){const We=J.cameras;if(re.length>0)for(let Je=0,it=We.length;Je<it;Je++){const ot=We[Je];yi(we,re,F,ot)}C&&V.render(F);for(let Je=0,it=We.length;Je<it;Je++){const ot=We[Je];Bn(m,F,ot,ot.viewport)}}else re.length>0&&yi(we,re,F,J),C&&V.render(F),Bn(m,F,J);R!==null&&w===0&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),F.isScene===!0&&F.onAfterRender(x,F,J),Xe.resetDefaultState(),E=-1,S=null,_.pop(),_.length>0?(d=_[_.length-1],ge===!0&&K.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Fi(F,J,be,we){if(F.visible===!1)return;if(F.layers.test(J.layers)){if(F.isGroup)be=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(J);else if(F.isLight)d.pushLight(F),F.castShadow&&d.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||se.intersectsSprite(F)){we&&Ue.setFromMatrixPosition(F.matrixWorld).applyMatrix4(ve);const Je=Me.update(F),it=F.material;it.visible&&m.push(F,Je,it,be,Ue.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||se.intersectsObject(F))){const Je=Me.update(F),it=F.material;if(we&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Ue.copy(F.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),Ue.copy(Je.boundingSphere.center)),Ue.applyMatrix4(F.matrixWorld).applyMatrix4(ve)),Array.isArray(it)){const ot=Je.groups;for(let ft=0,vt=ot.length;ft<vt;ft++){const lt=ot[ft],It=it[lt.materialIndex];It&&It.visible&&m.push(F,Je,It,be,Ue.z,lt)}}else it.visible&&m.push(F,Je,it,be,Ue.z,null)}}const We=F.children;for(let Je=0,it=We.length;Je<it;Je++)Fi(We[Je],J,be,we)}function Bn(F,J,be,we){const re=F.opaque,We=F.transmissive,Je=F.transparent;d.setupLightsView(be),ge===!0&&K.setGlobalState(x.clippingPlanes,be),we&&_e.viewport(U.copy(we)),re.length>0&&wn(re,J,be),We.length>0&&wn(We,J,be),Je.length>0&&wn(Je,J,be),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function yi(F,J,be,we){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[we.id]===void 0&&(d.state.transmissionRenderTarget[we.id]=new Qs(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Eo:as,minFilter:As,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));const We=d.state.transmissionRenderTarget[we.id],Je=we.viewport||U;We.setSize(Je.z*x.transmissionResolutionScale,Je.w*x.transmissionResolutionScale);const it=x.getRenderTarget();x.setRenderTarget(We),x.getClearColor(O),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),C&&V.render(be);const ot=x.toneMapping;x.toneMapping=Zs;const ft=we.viewport;if(we.viewport!==void 0&&(we.viewport=void 0),d.setupLightsView(we),ge===!0&&K.setGlobalState(x.clippingPlanes,we),wn(F,be,we),D.updateMultisampleRenderTarget(We),D.updateRenderTargetMipmap(We),de.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let lt=0,It=J.length;lt<It;lt++){const zt=J[lt],dn=zt.object,cn=zt.geometry,Nt=zt.material,ut=zt.group;if(Nt.side===xi&&dn.layers.test(we.layers)){const Yt=Nt.side;Nt.side=Qn,Nt.needsUpdate=!0,un(dn,be,we,cn,Nt,ut),Nt.side=Yt,Nt.needsUpdate=!0,vt=!0}}vt===!0&&(D.updateMultisampleRenderTarget(We),D.updateRenderTargetMipmap(We))}x.setRenderTarget(it),x.setClearColor(O,W),ft!==void 0&&(we.viewport=ft),x.toneMapping=ot}function wn(F,J,be){const we=J.isScene===!0?J.overrideMaterial:null;for(let re=0,We=F.length;re<We;re++){const Je=F[re],it=Je.object,ot=Je.geometry,ft=we===null?Je.material:we,vt=Je.group;it.layers.test(be.layers)&&un(it,J,be,ot,ft,vt)}}function un(F,J,be,we,re,We){F.onBeforeRender(x,J,be,we,re,We),F.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),re.onBeforeRender(x,J,be,we,F,We),re.transparent===!0&&re.side===xi&&re.forceSinglePass===!1?(re.side=Qn,re.needsUpdate=!0,x.renderBufferDirect(be,J,we,re,F,We),re.side=rs,re.needsUpdate=!0,x.renderBufferDirect(be,J,we,re,F,We),re.side=xi):x.renderBufferDirect(be,J,we,re,F,We),F.onAfterRender(x,J,be,we,re,We)}function Hn(F,J,be){J.isScene!==!0&&(J=Be);const we=ne.get(F),re=d.state.lights,We=d.state.shadowsArray,Je=re.state.version,it=ze.getParameters(F,re.state,We,J,be),ot=ze.getProgramCacheKey(it);let ft=we.programs;we.environment=F.isMeshStandardMaterial?J.environment:null,we.fog=J.fog,we.envMap=(F.isMeshStandardMaterial?Z:P).get(F.envMap||we.environment),we.envMapRotation=we.environment!==null&&F.envMap===null?J.environmentRotation:F.envMapRotation,ft===void 0&&(F.addEventListener("dispose",rt),ft=new Map,we.programs=ft);let vt=ft.get(ot);if(vt!==void 0){if(we.currentProgram===vt&&we.lightsStateVersion===Je)return ni(F,it),vt}else it.uniforms=ze.getUniforms(F),F.onBeforeCompile(it,x),vt=ze.acquireProgram(it,ot),ft.set(ot,vt),we.uniforms=it.uniforms;const lt=we.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(lt.clippingPlanes=K.uniform),ni(F,it),we.needsLights=qn(F),we.lightsStateVersion=Je,we.needsLights&&(lt.ambientLightColor.value=re.state.ambient,lt.lightProbe.value=re.state.probe,lt.directionalLights.value=re.state.directional,lt.directionalLightShadows.value=re.state.directionalShadow,lt.spotLights.value=re.state.spot,lt.spotLightShadows.value=re.state.spotShadow,lt.rectAreaLights.value=re.state.rectArea,lt.ltc_1.value=re.state.rectAreaLTC1,lt.ltc_2.value=re.state.rectAreaLTC2,lt.pointLights.value=re.state.point,lt.pointLightShadows.value=re.state.pointShadow,lt.hemisphereLights.value=re.state.hemi,lt.directionalShadowMap.value=re.state.directionalShadowMap,lt.directionalShadowMatrix.value=re.state.directionalShadowMatrix,lt.spotShadowMap.value=re.state.spotShadowMap,lt.spotLightMatrix.value=re.state.spotLightMatrix,lt.spotLightMap.value=re.state.spotLightMap,lt.pointShadowMap.value=re.state.pointShadowMap,lt.pointShadowMatrix.value=re.state.pointShadowMatrix),we.currentProgram=vt,we.uniformsList=null,vt}function xn(F){if(F.uniformsList===null){const J=F.currentProgram.getUniforms();F.uniformsList=zc.seqWithValue(J.seq,F.uniforms)}return F.uniformsList}function ni(F,J){const be=ne.get(F);be.outputColorSpace=J.outputColorSpace,be.batching=J.batching,be.batchingColor=J.batchingColor,be.instancing=J.instancing,be.instancingColor=J.instancingColor,be.instancingMorph=J.instancingMorph,be.skinning=J.skinning,be.morphTargets=J.morphTargets,be.morphNormals=J.morphNormals,be.morphColors=J.morphColors,be.morphTargetsCount=J.morphTargetsCount,be.numClippingPlanes=J.numClippingPlanes,be.numIntersection=J.numClipIntersection,be.vertexAlphas=J.vertexAlphas,be.vertexTangents=J.vertexTangents,be.toneMapping=J.toneMapping}function hn(F,J,be,we,re){J.isScene!==!0&&(J=Be),D.resetTextureUnits();const We=J.fog,Je=we.isMeshStandardMaterial?J.environment:null,it=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ti,ot=(we.isMeshStandardMaterial?Z:P).get(we.envMap||Je),ft=we.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,vt=!!be.attributes.tangent&&(!!we.normalMap||we.anisotropy>0),lt=!!be.morphAttributes.position,It=!!be.morphAttributes.normal,zt=!!be.morphAttributes.color;let dn=Zs;we.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(dn=x.toneMapping);const cn=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,Nt=cn!==void 0?cn.length:0,ut=ne.get(we),Yt=d.state.lights;if(ge===!0&&(ee===!0||F!==S)){const ht=F===S&&we.id===E;K.setState(we,F,ht)}let Rt=!1;we.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==Yt.state.version||ut.outputColorSpace!==it||re.isBatchedMesh&&ut.batching===!1||!re.isBatchedMesh&&ut.batching===!0||re.isBatchedMesh&&ut.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&ut.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&ut.instancing===!1||!re.isInstancedMesh&&ut.instancing===!0||re.isSkinnedMesh&&ut.skinning===!1||!re.isSkinnedMesh&&ut.skinning===!0||re.isInstancedMesh&&ut.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&ut.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&ut.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&ut.instancingMorph===!1&&re.morphTexture!==null||ut.envMap!==ot||we.fog===!0&&ut.fog!==We||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==K.numPlanes||ut.numIntersection!==K.numIntersection)||ut.vertexAlphas!==ft||ut.vertexTangents!==vt||ut.morphTargets!==lt||ut.morphNormals!==It||ut.morphColors!==zt||ut.toneMapping!==dn||ut.morphTargetsCount!==Nt)&&(Rt=!0):(Rt=!0,ut.__version=we.version);let Yn=ut.currentProgram;Rt===!0&&(Yn=Hn(we,J,re));let Ki=!1,he=!1,De=!1;const Ze=Yn.getUniforms(),et=ut.uniforms;if(_e.useProgram(Yn.program)&&(Ki=!0,he=!0,De=!0),we.id!==E&&(E=we.id,he=!0),Ki||S!==F){_e.buffers.depth.getReversed()?(T.copy(F.projectionMatrix),Xm(T),qm(T),Ze.setValue(z,"projectionMatrix",T)):Ze.setValue(z,"projectionMatrix",F.projectionMatrix),Ze.setValue(z,"viewMatrix",F.matrixWorldInverse);const xt=Ze.map.cameraPosition;xt!==void 0&&xt.setValue(z,B.setFromMatrixPosition(F.matrixWorld)),Le.logarithmicDepthBuffer&&Ze.setValue(z,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(we.isMeshPhongMaterial||we.isMeshToonMaterial||we.isMeshLambertMaterial||we.isMeshBasicMaterial||we.isMeshStandardMaterial||we.isShaderMaterial)&&Ze.setValue(z,"isOrthographic",F.isOrthographicCamera===!0),S!==F&&(S=F,he=!0,De=!0)}if(re.isSkinnedMesh){Ze.setOptional(z,re,"bindMatrix"),Ze.setOptional(z,re,"bindMatrixInverse");const ht=re.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),Ze.setValue(z,"boneTexture",ht.boneTexture,D))}re.isBatchedMesh&&(Ze.setOptional(z,re,"batchingTexture"),Ze.setValue(z,"batchingTexture",re._matricesTexture,D),Ze.setOptional(z,re,"batchingIdTexture"),Ze.setValue(z,"batchingIdTexture",re._indirectTexture,D),Ze.setOptional(z,re,"batchingColorTexture"),re._colorsTexture!==null&&Ze.setValue(z,"batchingColorTexture",re._colorsTexture,D));const Qe=be.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&Q.update(re,be,Yn),(he||ut.receiveShadow!==re.receiveShadow)&&(ut.receiveShadow=re.receiveShadow,Ze.setValue(z,"receiveShadow",re.receiveShadow)),we.isMeshGouraudMaterial&&we.envMap!==null&&(et.envMap.value=ot,et.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),we.isMeshStandardMaterial&&we.envMap===null&&J.environment!==null&&(et.envMapIntensity.value=J.environmentIntensity),he&&(Ze.setValue(z,"toneMappingExposure",x.toneMappingExposure),ut.needsLights&&ji(et,De),We&&we.fog===!0&&Oe.refreshFogUniforms(et,We),Oe.refreshMaterialUniforms(et,we,q,$,d.state.transmissionRenderTarget[F.id]),zc.upload(z,xn(ut),et,D)),we.isShaderMaterial&&we.uniformsNeedUpdate===!0&&(zc.upload(z,xn(ut),et,D),we.uniformsNeedUpdate=!1),we.isSpriteMaterial&&Ze.setValue(z,"center",re.center),Ze.setValue(z,"modelViewMatrix",re.modelViewMatrix),Ze.setValue(z,"normalMatrix",re.normalMatrix),Ze.setValue(z,"modelMatrix",re.matrixWorld),we.isShaderMaterial||we.isRawShaderMaterial){const ht=we.uniformsGroups;for(let xt=0,Ct=ht.length;xt<Ct;xt++){const jt=ht[xt];X.update(jt,Yn),X.bind(jt,Yn)}}return Yn}function ji(F,J){F.ambientLightColor.needsUpdate=J,F.lightProbe.needsUpdate=J,F.directionalLights.needsUpdate=J,F.directionalLightShadows.needsUpdate=J,F.pointLights.needsUpdate=J,F.pointLightShadows.needsUpdate=J,F.spotLights.needsUpdate=J,F.spotLightShadows.needsUpdate=J,F.rectAreaLights.needsUpdate=J,F.hemisphereLights.needsUpdate=J}function qn(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(F,J,be){ne.get(F.texture).__webglTexture=J,ne.get(F.depthTexture).__webglTexture=be;const we=ne.get(F);we.__hasExternalTextures=!0,we.__autoAllocateDepthBuffer=be===void 0,we.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),we.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,J){const be=ne.get(F);be.__webglFramebuffer=J,be.__useDefaultFramebuffer=J===void 0};const Gt=z.createFramebuffer();this.setRenderTarget=function(F,J=0,be=0){R=F,M=J,w=be;let we=!0,re=null,We=!1,Je=!1;if(F){const ot=ne.get(F);if(ot.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(z.FRAMEBUFFER,null),we=!1;else if(ot.__webglFramebuffer===void 0)D.setupRenderTarget(F);else if(ot.__hasExternalTextures)D.rebindTextures(F,ne.get(F.texture).__webglTexture,ne.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const lt=F.depthTexture;if(ot.__boundDepthTexture!==lt){if(lt!==null&&ne.has(lt)&&(F.width!==lt.image.width||F.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(F)}}const ft=F.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(Je=!0);const vt=ne.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(vt[J])?re=vt[J][be]:re=vt[J],We=!0):F.samples>0&&D.useMultisampledRTT(F)===!1?re=ne.get(F).__webglMultisampledFramebuffer:Array.isArray(vt)?re=vt[be]:re=vt,U.copy(F.viewport),L.copy(F.scissor),N=F.scissorTest}else U.copy(me).multiplyScalar(q).floor(),L.copy(Ce).multiplyScalar(q).floor(),N=Fe;if(be!==0&&(re=Gt),_e.bindFramebuffer(z.FRAMEBUFFER,re)&&we&&_e.drawBuffers(F,re),_e.viewport(U),_e.scissor(L),_e.setScissorTest(N),We){const ot=ne.get(F.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+J,ot.__webglTexture,be)}else if(Je){const ot=ne.get(F.texture),ft=J;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.__webglTexture,be,ft)}else if(F!==null&&be!==0){const ot=ne.get(F.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,be)}E=-1},this.readRenderTargetPixels=function(F,J,be,we,re,We,Je){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=ne.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Je!==void 0&&(it=it[Je]),it){_e.bindFramebuffer(z.FRAMEBUFFER,it);try{const ot=F.texture,ft=ot.format,vt=ot.type;if(!Le.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=F.width-we&&be>=0&&be<=F.height-re&&z.readPixels(J,be,we,re,Ne.convert(ft),Ne.convert(vt),We)}finally{const ot=R!==null?ne.get(R).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(F,J,be,we,re,We,Je){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=ne.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Je!==void 0&&(it=it[Je]),it){const ot=F.texture,ft=ot.format,vt=ot.type;if(!Le.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=F.width-we&&be>=0&&be<=F.height-re){_e.bindFramebuffer(z.FRAMEBUFFER,it);const lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.bufferData(z.PIXEL_PACK_BUFFER,We.byteLength,z.STREAM_READ),z.readPixels(J,be,we,re,Ne.convert(ft),Ne.convert(vt),0);const It=R!==null?ne.get(R).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,It);const zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Wm(z,zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,We),z.deleteBuffer(lt),z.deleteSync(zt),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,J=null,be=0){F.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,F=arguments[1]);const we=Math.pow(2,-be),re=Math.floor(F.image.width*we),We=Math.floor(F.image.height*we),Je=J!==null?J.x:0,it=J!==null?J.y:0;D.setTexture2D(F,0),z.copyTexSubImage2D(z.TEXTURE_2D,be,0,0,Je,it,re,We),_e.unbindTexture()};const Oi=z.createFramebuffer(),On=z.createFramebuffer();this.copyTextureToTexture=function(F,J,be=null,we=null,re=0,We=null){F.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),we=arguments[0]||null,F=arguments[1],J=arguments[2],We=arguments[3]||0,be=null),We===null&&(re!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),We=re,re=0):We=0);let Je,it,ot,ft,vt,lt,It,zt,dn;const cn=F.isCompressedTexture?F.mipmaps[We]:F.image;if(be!==null)Je=be.max.x-be.min.x,it=be.max.y-be.min.y,ot=be.isBox3?be.max.z-be.min.z:1,ft=be.min.x,vt=be.min.y,lt=be.isBox3?be.min.z:0;else{const Qe=Math.pow(2,-re);Je=Math.floor(cn.width*Qe),it=Math.floor(cn.height*Qe),F.isDataArrayTexture?ot=cn.depth:F.isData3DTexture?ot=Math.floor(cn.depth*Qe):ot=1,ft=0,vt=0,lt=0}we!==null?(It=we.x,zt=we.y,dn=we.z):(It=0,zt=0,dn=0);const Nt=Ne.convert(J.format),ut=Ne.convert(J.type);let Yt;J.isData3DTexture?(D.setTexture3D(J,0),Yt=z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(D.setTexture2DArray(J,0),Yt=z.TEXTURE_2D_ARRAY):(D.setTexture2D(J,0),Yt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,J.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,J.unpackAlignment);const Rt=z.getParameter(z.UNPACK_ROW_LENGTH),Yn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ki=z.getParameter(z.UNPACK_SKIP_PIXELS),he=z.getParameter(z.UNPACK_SKIP_ROWS),De=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,cn.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,cn.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ft),z.pixelStorei(z.UNPACK_SKIP_ROWS,vt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,lt);const Ze=F.isDataArrayTexture||F.isData3DTexture,et=J.isDataArrayTexture||J.isData3DTexture;if(F.isDepthTexture){const Qe=ne.get(F),ht=ne.get(J),xt=ne.get(Qe.__renderTarget),Ct=ne.get(ht.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,xt.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let jt=0;jt<ot;jt++)Ze&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(F).__webglTexture,re,lt+jt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(J).__webglTexture,We,dn+jt)),z.blitFramebuffer(ft,vt,Je,it,It,zt,Je,it,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(re!==0||F.isRenderTargetTexture||ne.has(F)){const Qe=ne.get(F),ht=ne.get(J);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Oi),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,On);for(let xt=0;xt<ot;xt++)Ze?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.__webglTexture,re,lt+xt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qe.__webglTexture,re),et?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.__webglTexture,We,dn+xt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ht.__webglTexture,We),re!==0?z.blitFramebuffer(ft,vt,Je,it,It,zt,Je,it,z.COLOR_BUFFER_BIT,z.NEAREST):et?z.copyTexSubImage3D(Yt,We,It,zt,dn+xt,ft,vt,Je,it):z.copyTexSubImage2D(Yt,We,It,zt,ft,vt,Je,it);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else et?F.isDataTexture||F.isData3DTexture?z.texSubImage3D(Yt,We,It,zt,dn,Je,it,ot,Nt,ut,cn.data):J.isCompressedArrayTexture?z.compressedTexSubImage3D(Yt,We,It,zt,dn,Je,it,ot,Nt,cn.data):z.texSubImage3D(Yt,We,It,zt,dn,Je,it,ot,Nt,ut,cn):F.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,We,It,zt,Je,it,Nt,ut,cn.data):F.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,We,It,zt,cn.width,cn.height,Nt,cn.data):z.texSubImage2D(z.TEXTURE_2D,We,It,zt,Je,it,Nt,ut,cn);z.pixelStorei(z.UNPACK_ROW_LENGTH,Rt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Yn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ki),z.pixelStorei(z.UNPACK_SKIP_ROWS,he),z.pixelStorei(z.UNPACK_SKIP_IMAGES,De),We===0&&J.generateMipmaps&&z.generateMipmap(Yt),_e.unbindTexture()},this.copyTextureToTexture3D=function(F,J,be=null,we=null,re=0){return F.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),be=arguments[0]||null,we=arguments[1]||null,F=arguments[2],J=arguments[3],re=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,J,be,we,re)},this.initRenderTarget=function(F){ne.get(F).__webglFramebuffer===void 0&&D.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?D.setTextureCube(F,0):F.isData3DTexture?D.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?D.setTexture2DArray(F,0):D.setTexture2D(F,0),_e.unbindTexture()},this.resetState=function(){M=0,w=0,R=null,_e.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=m=>{let d;const b=_=>{const x=_.context;if(d||x.state==="closed"||!x.createScriptProcessor)return;const A=x.createScriptProcessor(2048,2,2);A.onaudioprocess=({inputBuffer:M})=>{const w=M.getChannelData(0),R=M.getChannelData(1),E=new Float32Array(w.length*2);for(let S=0;S<w.length;++S)E[2*S]=w[S],E[2*S+1]=R[S];m(M.sampleRate,E.buffer)},_.connect(A),c.call(A,x.destination),d=()=>{A.onaudioprocess=null,_.disconnect(A),A.disconnect()}};o=b;for(const _ of r)b(_);return()=>{o===b&&(o=void 0),d?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:m,disconnect:d}=a;a.connect=function(b,..._){const x=this.context;if(b!==x.destination)return m.call(this,b,..._);let A=i.get(x);if(!A){try{A=x.createGain(),A.gain.value=n(),m.call(A,b)}catch{return m.call(this,b,..._)}i.set(x,A),r.add(A),o?.(A)}return m.call(this,A,..._),b},a.disconnect=function(...b){const _=i.get(this.context);if(!_||b[0]!==this.context.destination)return d.apply(this,b);try{d.call(this,_,...b.slice(1))}catch(x){if(x.name!=="InvalidAccessError")throw x;return d.apply(this,b)}try{return d.apply(this,b)}catch(x){if(x.name!=="InvalidAccessError")throw x}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let h;if(l){let b=function(A){let M=u.get(A);return M||(M={volume:m.get.call(A),muted:d.get.call(A)},u.set(A,M),f.add(new WeakRef(A))),M},_=function(A){const M=b(A),w=n(),R=M.volume*w,E=M.muted||w===0;m.get.call(A)!==R&&m.set.call(A,R),d.get.call(A)!==E&&d.set.call(A,E)};var g=b,y=_;const m=Object.getOwnPropertyDescriptor(l,"volume"),d=Object.getOwnPropertyDescriptor(l,"muted");for(const[A,M]of[["volume",m],["muted",d]])Object.defineProperty(l,A,{...M,set(w){const R=b(this);M.set.call(this,w),R[A]=M.get.call(this),_(this)}});const x=l.play;l.play=function(...A){return _(this),x.apply(this,A)},h=()=>{for(const A of document.querySelectorAll("audio, video"))b(A);for(const A of f){const M=A.deref();M?_(M):f.delete(A)}}}const p=()=>{for(const m of r)m.context.state==="closed"?r.delete(m):m.gain.value=n();h?.()};s.__summerSetBoardSilent=m=>{t!==m&&(t=m,p())},s.__summerSetGameAudio=(m,d)=>(e.muted=!!m,e.volume=Number.isFinite(d)?Math.max(0,Math.min(1,d)):1,s.__summerGameAudioState={...e},p(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function gM(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function xM(s){return gM(s)}const eu=.28,Jr=4,zd=(s,e)=>s+65536*e;function vM(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function _M(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(b,_,x)=>Math.max(0,Math.min(r-1,Math.floor((b-_)*r/Math.max(x-_,1e-5)))),l=b=>c(b,n.x,i.x),u=b=>c(b,n.z,i.z),f=new vi;function h(b){f.a.fromBufferAttribute(e,t?t.getX(b):b),f.b.fromBufferAttribute(e,t?t.getX(b+1):b+1),f.c.fromBufferAttribute(e,t?t.getX(b+2):b+2)}const{start:p,count:g}=s.drawRange,y=Math.min(t?.count??e.count,p+g);for(let b=p;b+2<y;b+=3){h(b);const{a:_,b:x,c:A}=f,M=l(Math.min(_.x,x.x,A.x)),w=l(Math.max(_.x,x.x,A.x)),R=u(Math.min(_.z,x.z,A.z)),E=u(Math.max(_.z,x.z,A.z));if((w-M+1)*(E-R+1)>64)a.push(b);else for(let S=M;S<=w;S++)for(let U=R;U<=E;U++)o[S+U*r].push(b)}const m=new En,d=new pt;return(b,_)=>{m.copy(b).applyMatrix4(d.copy(_).invert());function x(w){return h(w),f.a.applyMatrix4(_),f.b.applyMatrix4(_),f.c.applyMatrix4(_),b.intersectsTriangle(f)}const A=l(m.max.x),M=u(m.max.z);for(let w=l(m.min.x);w<=A;w++)for(let R=u(m.min.z);R<=M;R++)if(o[w+R*r].some(x))return!0;return a.some(x)}}function n0(s,e){const t=new Map,n=[],i=[],r=new k,o=new k,a=new pt,c=new En,l=new WeakMap;let u=0,f=-1/0;function h(m,d,b,_,x,A){m.getCenter(r).applyMatrix4(d),m.getSize(o).multiplyScalar(.5);const M=d.elements,w=Math.abs(M[1])*o.x+Math.abs(M[5])*o.y+Math.abs(M[9])*o.z;if(w<.025&&A?.userData.collision!==!0||!Number.isFinite(w+r.x+r.y+r.z))return;const R=n[u]??={};R.x=r.x,R.z=r.z,R.bottom=r.y-w,R.top=r.y+w,R.playerOnly=x;const E=Math.hypot(M[0],M[2]),S=R.u=E>1e-5?M[0]/E:1,U=R.v=E>1e-5?M[2]/E:0,L=(me,Ce)=>Math.abs(me*M[0]+Ce*M[2])*o.x+Math.abs(me*M[4]+Ce*M[6])*o.y+Math.abs(me*M[8]+Ce*M[10])*o.z;if(R.width=L(S,U),R.depth=L(-U,S),!Number.isFinite(R.width+R.depth)||Math.max(R.width,R.depth)<.035)return;R.round=_||b&&Math.abs(R.width-R.depth)<.12*Math.max(R.width,R.depth),_&&(R.width=Math.min(w*.36,Math.max(R.width,R.depth)));const N=Math.abs(M[1])+Math.abs(M[9])>1e-4,O=A&&!b&&A.geometry.type!=="BoxGeometry";A&&(N||O&&Math.max(R.width,R.depth)>.65)&&(R.geometry=A.geometry,(R.matrix??=new pt).copy(d)),u++;const W=(R.round?R.width:Math.abs(S)*R.width+Math.abs(U)*R.depth)+eu,G=(R.round?R.width:Math.abs(U)*R.width+Math.abs(S)*R.depth)+eu,$=Math.floor((R.x-W)/Jr),q=Math.floor((R.x+W)/Jr),ie=Math.floor((R.z-G)/Jr),ue=Math.floor((R.z+G)/Jr);if(!Number.isSafeInteger($)||!Number.isSafeInteger(ie)||!Number.isSafeInteger(q)||!Number.isSafeInteger(ue)||(q-$+1)*(ue-ie+1)>64){i.push(R);return}for(let me=$;me<=q;me++)for(let Ce=ie;Ce<=ue;Ce++){const Fe=zd(me,Ce),se=t.get(Fe);se?se.push(R):t.set(Fe,[R])}}function p(m,d){const b=m.geometry;if(!b.attributes.position||!b.drawRange.count)return;if(m.userData.collision!==!0){const x=A=>A.visible&&A.opacity>.05&&(!A.transparent||A.depthWrite||A.opacity>.8);if(Array.isArray(m.material)?!m.material.some(x):!x(m.material))return}if(b.boundingBox||b.computeBoundingBox(),!b.boundingBox||b.boundingBox.isEmpty())return;const _=b.type==="SphereGeometry"||b.type==="CylinderGeometry"||b.type==="CapsuleGeometry";if(m instanceof Ui)for(let x=0;x<m.count;x++)m.getMatrixAt(x,a),h(b.boundingBox,a.premultiply(m.matrixWorld),_,!1,d,m);else if(m instanceof Ra){const x=m.skeleton?.bones[0],A=m.skeleton?.boneInverses[0];x&&A&&m.bindMode===_u?(x.updateWorldMatrix(!0,!1),a.multiplyMatrices(x.matrixWorld,A).multiply(m.bindMatrix)):a.copy(m.matrixWorld),h(b.boundingBox,a,!0,!0,d)}else h(b.boundingBox,m.matrixWorld,_,!1,d,m)}function g(m,d){if(!(!m.visible||m.userData.collision===!1||m.userData.decoration===!0)){m instanceof st&&p(m,d);for(const b of m.children)g(b,d)}}function y(m){f=m;for(const[d,b]of t)b.length?b.length=0:t.delete(d);for(let d=0;d<u;d++)n[d].geometry=void 0;i.length=u=0;for(const{node:d,playerOnly:b}of e)d.parent!==s||!d.visible||(d.updateWorldMatrix(!0,!0),g(d,b))}return(m,d,b,_,x,A)=>{if(!e.length)return!1;f!==m&&y(m);function M(w){if(!A&&w.playerOnly||_+.06>=w.top||_+x+.13<=w.bottom||vM(w,d,b)>=eu)return!1;if(w.geometry&&w.matrix){const E=w.geometry;let S=l.get(E);return S||(S=_M(E),l.set(E,S)),c.min.set(d-.24,_+.06,b-.24),c.max.set(d+.24,_+x+.13,b+.24),S(c,w.matrix)}return!0}return!!t.get(zd(Math.floor(d/Jr),Math.floor(b/Jr)))?.some(M)||i.some(M)}}function yM(){const s=document.querySelector("#app"),e=new mM({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new Np,i=new Fn(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>_t.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:n0(n,[]),blocks(a,c,l,u){if(_t.collisions(a,c,l,u))return!0;for(const[f,h]of _t.parts)if(!Ff.has(f)&&h.value.blocks?.(a,c,l,u))return!0;return _t.solids(_t.time,a,c,l??_t.ground(a,c),u??1.62,l===void 0?void 0:_t.player?.position)}}}const _t=yM(),Ff=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),MM=new Set(["boat","rowing","rowingChallenge"]);function Bd(s,e){return Ff.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof tt||t instanceof st))}function Hd(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===_t.scene&&n.removeFromParent()}function bM(){const s=new Map,e=[];let t=!1;const n=new Set(_t.scene.children),{ground:i,collisions:r,time:o}=_t,{background:a,fog:c,environment:l}=_t.scene,u=_t.player?.snapshot(),{enabled:f,type:h,autoUpdate:p,needsUpdate:g}=_t.renderer.shadowMap,y=_t.camera.clone(),m=_t.canvas.parentElement,d=new Set(Array.from(m.children));queueMicrotask(()=>{if(!t){for(const[A,M]of[...s].reverse())_t.parts.get(A)!==M&&Hd(M,A);Object.assign(_t,{ground:i,collisions:r,time:o}),Object.assign(_t.scene,{background:a,fog:c,environment:l}),Object.assign(_t.renderer.shadowMap,{enabled:f,type:h,autoUpdate:p,needsUpdate:g}),u&&_t.player?.restore(u),_t.camera.copy(y,!1);for(const A of[..._t.scene.children])n.has(A)||A.removeFromParent();for(const A of Array.from(m.children))d.has(A)||A.remove()}});function b(A,M,...w){if(s.has(A))throw new Error("Duplicate part: "+A);const R=_t.parts.get(A),E=R?.create===M&&R.args.length===w.length&&w.every((L,N)=>Object.is(L,R.args[N])),S=_t.scene.children.length,U=E?R:{create:M,args:w,value:M(...w),nodes:_t.scene.children.slice(S)};if(!E){const L=Bd(A,U);for(const N of L)N.userData.summerPart=A;_t.bridge&&e.push(...L)}return s.set(A,U),U.value}function _(A,M,w,R){for(const[N,O]of s){const W=_t.parts.get(N);if(!W||W===O||N==="player")continue;const G=W.value,$=O.value;G.snapshot&&$.restore&&$.restore(G.snapshot())}A&&_t.player!==A&&(u?A.restore(u):_t.nativeCapture&&A.restore({...A.snapshot(),nativeCapture:!0}));const E=s.get("game"),S=E&&E!==_t.parts.get("game")?1/60:0;_t.bridge&&R?.(S,_t.bridge.getMode()==="play");const U=[];for(const[N,O]of s){if(Ff.has(N)||MM.has(N)||O.value.blocks||O.value.collision===!1)continue;const W=O.args.includes(_t.blocks);for(const G of O.nodes)U.push({node:G,playerOnly:W})}const L=n0(_t.scene,U);t=!0;for(const[N,O]of[..._t.parts].reverse())s.get(N)!==O&&Hd(O,N,!!A);_t.player=A,_t.parts=s,_t.solids=L,_t.build=w,_t.renderer.shadowMap.needsUpdate=!0,Object.assign(_t.options,M),_t.bridge?_t.bridge.refreshSceneTree():_t.bridge=xM(_t.options);for(const N of e)N.parent&&w(N);return n.size,cancelAnimationFrame(_t.frame),_t.bridge}function x(A){for(const M of A){const w=M.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[R,E]of _t.parts){if(R.toLowerCase().replace(/s$/,"")!==w)continue;const S=Bd(R,E)[0];if(S)return S}}}return{view:_t,part:b,commit:_,subject:x,current:()=>_t.parts===s}}function wM(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Jt;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const f=[];for(let h=0;h<s.length;++h){const p=s[h].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=s[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Vd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][h]);const g=Vd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Vd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new an(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){const y=u.getComponent(h,g);a.setComponent(h+f,g,y)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Gd(s,e){if(e===mm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ju||e===bp){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===ju)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class i0 extends Po{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new RM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new kM(t)}),this.register(function(t){return new zM(t)}),this.register(function(t){return new BM(t)}),this.register(function(t){return new LM(t)}),this.register(function(t){return new IM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new NM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new OM(t)}),this.register(function(t){return new FM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new HM(t)}),this.register(function(t){return new VM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=xa.extractUrlBase(e);o=xa.resolveURL(l,this.path)}else o=xa.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Kp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===s0){try{o[Ut.KHR_BINARY_GLTF]=new GM(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new nb(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Ut.KHR_MATERIALS_UNLIT:o[f]=new TM;break;case Ut.KHR_DRACO_MESH_COMPRESSION:o[f]=new WM(r,this.dracoLoader);break;case Ut.KHR_TEXTURE_TRANSFORM:o[f]=new XM;break;case Ut.KHR_MESH_QUANTIZATION:o[f]=new qM;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function SM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class EM{constructor(e){this.parser=e,this.name=Ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new at(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],ti);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new wr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $p(u),l.distance=f;break;case"spot":l=new g1(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ts(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class TM{constructor(){this.name=Ut.KHR_MATERIALS_UNLIT}getMaterialType(){return _n}extendParams(e,t,n){const i=[];e.color=new at(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ti),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,vn))}return Promise.all(i)}}class AM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class RM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(a,a)}return Promise.all(r)}}class CM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class PM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class LM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new at(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ti)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class IM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class DM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new at().setRGB(a[0],a[1],a[2],ti),Promise.all(r)}}class NM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class UM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new at().setRGB(a[0],a[1],a[2],ti),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vn)),Promise.all(r)}}class FM{constructor(e){this.parser=e,this.name=Ut.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class OM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class kM{constructor(e){this.parser=e,this.name=Ut.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class zM{constructor(e){this.parser=e,this.name=Ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class BM{constructor(e){this.parser=e,this.name=Ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class HM{constructor(e){this.name=Ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(p),u,f,h,i.mode,i.filter),p})})}else return null}}class VM{constructor(e){this.name=Ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Ci.TRIANGLES&&l.mode!==Ci.TRIANGLE_STRIP&&l.mode!==Ci.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,p=[];for(const g of f){const y=new pt,m=new k,d=new cs,b=new k(1,1,1),_=new Ui(g.geometry,g.material,h);for(let x=0;x<h;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,x),c.SCALE&&b.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,y.compose(m,d,b));for(const x in c)if(x==="_COLOR_0"){const A=c[x];_.instanceColor=new $u(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);tn.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const s0="glTF",Qo=12,Wd={JSON:1313821514,BIN:5130562};class GM{constructor(e){this.name=Ut.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==s0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Qo,r=new DataView(e,Qo);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Wd.JSON){const l=new Uint8Array(e,Qo+o,a);this.content=n.decode(l)}else if(c===Wd.BIN){const l=Qo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class WM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=rf[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=rf[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],p=fo[h.componentType];l[f]=p.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(p){for(const g in p.attributes){const y=p.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}f(p)},a,l,ti,h)})})}}class XM{constructor(){this.name=Ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class qM{constructor(){this.name=Ut.KHR_MESH_QUANTIZATION}}class r0 extends Ia{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,p=h*f,g=e*l,y=g-l,m=-2*p+3*h,d=p-h,b=1-m,_=d-h+f;for(let x=0;x!==a;x++){const A=o[y+x+a],M=o[y+x+c]*u,w=o[g+x+a],R=o[g+x]*u;r[x]=b*A+_*M+m*w+d*R}return r}}const YM=new cs;class jM extends r0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return YM.fromArray(r).normalize().toArray(r),r}}const Ci={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xd={9728:ei,9729:ai,9984:hp,9985:Dc,9986:la,9987:As},qd={33071:js,33648:Vc,10497:os},tu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},KM={CUBICSPLINE:void 0,LINEAR:Ma,STEP:ya},nu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $M(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rs})),s.DefaultMaterial}function fr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ts(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function JM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function QM(s){let e;const t=s.extensions&&s.extensions[Ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+iu(t.attributes):e=s.indices+":"+iu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+iu(s.targets[n]);return e}function iu(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function of(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const tb=new pt;class nb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new SM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Pf(this.options.manager):this.textureLoader=new y1(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return fr(r,a,i),Ts(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ut.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(xa.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=tu[i.type],a=fo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new an(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=tu[i.type],l=fo[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let y,m;if(p&&p!==f){const d=Math.floor(h/p),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count;let _=t.cache.get(b);_||(y=new l(a,d*p,i.count*p/u),_=new yf(y,p/u),t.cache.add(b,_)),m=new Mr(_,c,h%p/u,g)}else a===null?y=new l(i.count*c):y=new l(a,h,i.count*c),m=new an(y,c,g);if(i.sparse!==void 0){const d=tu.SCALAR,b=fo[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,A=new b(o[1],_,i.sparse.count*d),M=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new an(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,R=A.length;w<R;w++){const E=A[w];if(m.setX(E,M[w*c]),c>=2&&m.setY(E,M[w*c+1]),c>=3&&m.setZ(E,M[w*c+2]),c>=4&&m.setW(E,M[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Xd[h.magFilter]||ai,u.minFilter=Xd[h.minFilter]||As,u.wrapS=qd[h.wrapS]||os,u.wrapT=qd[h.wrapT]||os,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ei&&u.minFilter!==ai,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,p){let g=h;t.isImageBitmapLoader===!0&&(g=function(y){const m=new gn(y);m.needsUpdate=!0,h(m)}),t.load(xa.resolveURL(f,r.path),g,void 0,p)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Ts(f,o),f.userData.mimeType=o.mimeType||eb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ut.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new kp,Di.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new $c,Di.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ln}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Ut.KHR_MATERIALS_UNLIT]){const f=i[Ut.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new at(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],ti),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,vn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=xi);const u=r.alphaMode||nu.OPAQUE;if(u===nu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===nu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==_n&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==_n&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==_n){const f=r.emissiveFactor;a.emissive=new at().setRGB(f[0],f[1],f[2],ti)}return r.emissiveTexture!==void 0&&o!==_n&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vn)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),Ts(f,r),t.associations.set(f,{materials:e}),r.extensions&&fr(i,f,r),f})}createUniqueName(e){const t=en.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Yd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=QM(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Ut.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Yd(new Jt,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?$M(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let p=0,g=u.length;p<g;p++){const y=u[p],m=o[p];let d;const b=l[p];if(m.mode===Ci.TRIANGLES||m.mode===Ci.TRIANGLE_STRIP||m.mode===Ci.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Ra(y,b):new st(y,b),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Ci.TRIANGLE_STRIP?d.geometry=Gd(d.geometry,bp):m.mode===Ci.TRIANGLE_FAN&&(d.geometry=Gd(d.geometry,ju));else if(m.mode===Ci.LINES)d=new Sf(y,b);else if(m.mode===Ci.LINE_STRIP)d=new wf(y,b);else if(m.mode===Ci.LINE_LOOP)d=new Mg(y,b);else if(m.mode===Ci.POINTS)d=new Ef(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&JM(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Ts(d,r),m.extensions&&fr(i,d,m),t.assignFinalMaterial(d),f.push(d)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&fr(i,f[0],r),f[0];const h=new tt;r.extensions&&fr(i,h,r),t.associations.set(h,{meshes:e});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Fn(Xn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new If(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ts(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new pt;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new bf(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){const p=i.channels[f],g=i.samplers[p.sampler],y=p.target,m=y.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],p=f[1],g=f[2],y=f[3],m=f[4],d=[];for(let b=0,_=h.length;b<_;b++){const x=h[b],A=p[b],M=g[b],w=y[b],R=m[b];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const E=n._createAnimationTracks(x,A,M,w,R);if(E)for(let S=0;S<E.length;S++)d.push(E[S])}return new c1(r,void 0,d)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,tb)});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Op:l.length>1?u=new tt:l.length===1?u=l[0]:u=new tn,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Ts(u,r),r.extensions&&fr(n,u,r),r.matrix!==void 0){const f=new pt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new tt;n.name&&(r.name=i.createUniqueName(n.name)),Ts(r,n),n.extensions&&fr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,p]of i.associations)(h instanceof Di||h instanceof gn)&&f.set(h,p);return u.traverse(h=>{const p=i.associations.get(h);p!=null&&f.set(h,p)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Hs[r.path]===Hs.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Hs[r.path]){case Hs.weights:l=Mo;break;case Hs.rotation:l=bo;break;case Hs.position:case Hs.scale:l=wo;break;default:switch(n.itemSize){case 1:l=Mo;break;case 2:case 3:default:l=wo;break}break}const u=i.interpolation!==void 0?KM[i.interpolation]:Ma,f=this._getArrayFromAccessor(n);for(let h=0,p=c.length;h<p;h++){const g=new l(c[h]+"."+Hs[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=of(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof bo?jM:r0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ib(s,e,t){const n=e.attributes,i=new En;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){const u=of(fo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new k,c=new k;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){const y=of(fo[h.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Yi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Yd(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=rf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Vt.workingColorSpace!==ti&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Vt.workingColorSpace}" not supported.`),Ts(s,e),ib(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ZM(s,e.targets,t):s})}const Vi=Math.PI*2,bn=(s,e,t)=>Math.min(t,Math.max(e,s)),ea=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),dt=(s,e)=>s+Math.random()*(e-s);function ta(s,e,t){let n=(e-s+Math.PI)%Vi;return n<0&&(n+=Vi),n-=Math.PI,s+n*t}function jd(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function na(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Vs=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],Kd=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],sb=()=>{let s=Math.random();for(const e of Kd)if(s-=e.weight,s<=0)return e;return Kd[0]},su="untitled-farm-save-v1",ia=[1,2,4,8],rb=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(v,I)=>{const j=document.createElement(v);return j.className=I,n.appendChild(j),j};let f=540,h=!1;const p=u("div","farm-wallet"),g=document.createElement("div");g.className="farm-coin",g.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,p.appendChild(g);const y=g.querySelector(".v"),m=document.createElement("div");m.className="farm-chip farm-lvl",m.textContent="🛖 Choza · nivel 1",p.appendChild(m);const d=u("div","farm-status"),b=document.createElement("div");b.className="farm-chip farm-clock";const _=h?"🌧️":"☀️";b.innerHTML=`<span class="clock-v">${_} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,d.appendChild(b);const x=b.querySelector(".clock-v"),A=document.createElement("div");A.className="farm-chip farm-pantry",d.appendChild(A);const M=document.createElement("div");M.className="farm-tools",d.appendChild(M);const w=(v,I,j)=>{const Y=document.createElement("button");return Y.type="button",Y.className="farm-tool",Y.textContent=v,Y.title=I,Y.addEventListener("pointerdown",te=>te.preventDefault()),Y.addEventListener("click",()=>{Pr(),j()}),M.appendChild(Y),Y},R=w("⏸️","Pausar (P)",()=>sh(!gs)),E=w("⏩ 1x","Velocidad del tiempo (T)",()=>rh()),S=w("🎵","Sonido ambiente (M)",()=>oh());w("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){Jf=!0;try{localStorage.removeItem(su)}catch{}location.reload()}});const U=u("div","farm-chip farm-goal"),L=u("div","farm-toast"),N=u("div","farm-paused");N.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const O=u("div","farm-intro");O.innerHTML=`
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
    </div>`;const W=O.querySelector("#farm-intro-btn"),G=u("div","farm-seeds"),$=u("div","farm-hint");$.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const q=u("div","farm-prompt"),ie=[];Vs.forEach((v,I)=>{const j=document.createElement("button");j.type="button",j.className="farm-seed",j.innerHTML=`<span class="key">${I+1}</span><span class="ico">${v.icon}</span><span class="nm">${v.name}</span><span class="pr"><b>${v.cost} ${l}</b> → +${v.sell-v.cost}</span>`,j.addEventListener("pointerdown",Y=>Y.preventDefault()),j.addEventListener("click",()=>{ms=I,ja(),Pr()}),G.appendChild(j),ie.push(j)});const ue=v=>{const I=document.createElement("div");return I.className="farm-bubble",I.textContent=v,n.appendChild(I),I},me=ue("⬆️"),Ce=(v,I,j,Y=1,te=1)=>{const ae=document.createElement("canvas");ae.width=v,ae.height=I,j(ae.getContext("2d"));const xe=new Ju(ae);return xe.colorSpace=vn,xe.wrapS=xe.wrapT=os,xe.repeat.set(Y,te),xe.anisotropy=4,xe},Fe=Ce(256,256,v=>{v.fillStyle="#8ccf5c",v.fillRect(0,0,256,256);for(let Y=0;Y<8;Y+=2)v.fillStyle="rgba(255,255,255,0.055)",v.fillRect(0,Y*32,256,32);for(let Y=1;Y<8;Y+=2)v.fillStyle="rgba(20,80,20,0.05)",v.fillRect(0,Y*32,256,32);const I=na(7),j=["#7fc252","#97d769","#84c857","#a2dd75","#74b74c","#8fd260"];for(let Y=0;Y<1100;Y++)v.fillStyle=j[Math.floor(I()*j.length)],v.globalAlpha=.35+I()*.4,v.fillRect(I()*256,I()*256,1.5+I()*2.5,2+I()*4);v.globalAlpha=1},15,12),se=Ce(128,128,v=>{v.fillStyle="#7c4e2d",v.fillRect(0,0,128,128);const I=na(21);for(let j=0;j<4;j++){const Y=j*32;v.fillStyle="#61391f",v.fillRect(0,Y+20,128,7),v.fillStyle="rgba(255,220,170,0.16)",v.fillRect(0,Y+4,128,5)}for(let j=0;j<260;j++)v.fillStyle=I()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",v.fillRect(I()*128,I()*128,2,2)}),ge=(v,I,j,Y,te)=>Ce(128,128,ae=>{ae.fillStyle=v,ae.fillRect(0,0,128,128);for(let xe=0;xe<4;xe++){const Te=xe*32;ae.fillStyle=j,ae.fillRect(0,Te+1,128,4),ae.fillStyle=I,ae.fillRect(0,Te+27,128,5);for(let Ie=-1;Ie<5;Ie++){const je=Ie*32+(xe%2?16:0);ae.fillStyle=I,ae.fillRect(je,Te,3,32),ae.fillStyle="rgba(0,0,0,0.10)",ae.fillRect(je+3,Te+1,5,30)}}},Y,te),ee=(()=>{const v=document.createElement("canvas");v.width=256,v.height=96;const I=v.getContext("2d");I.fillStyle="#f9e9c4",I.fillRect(0,0,256,96),I.strokeStyle="#9a6634",I.lineWidth=10,I.strokeRect(5,5,246,86),I.fillStyle="#6b3f1c",I.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',I.textAlign="center",I.textBaseline="middle",I.fillText("Mi Granja",128,52);const j=new Ju(v);return j.colorSpace=vn,j})(),T={box:new Ls(1,1,1),sph:new Ao(1,16,12),puff:new Cf(1,1),cone:new Zc(1,1,12),cyl:new Ni(1,1,1,14),plane:new Ps(1,1),quad:new Ps(1,1).rotateX(-Math.PI/2),ring:new La(.46,.6,28)},ve=new Map,B=(v,I={})=>{const j=`${v}|${I.rough??.85}|${I.metal??0}|${I.emissive??""}|${I.ei??1}|${I.flat?1:0}|${I.map?.uuid??""}|${I.opacity??1}`;let Y=ve.get(j);return Y||(Y=new Ln({color:v,roughness:I.rough??.85,metalness:I.metal??0,flatShading:!!I.flat,map:I.map??null}),I.emissive!==void 0&&(Y.emissive=new at(I.emissive),Y.emissiveIntensity=I.ei??1),I.opacity!==void 0&&(Y.transparent=!0,Y.opacity=I.opacity),ve.set(j,Y)),Y},Ue=new Map,Be=(v,I=1)=>{const j=v+"|"+I;let Y=Ue.get(j);return Y||(Y=new _n({color:v,transparent:I<1,opacity:I}),Ue.set(j,Y)),Y},C=(v,I,j,Y,te,ae,xe=1,Te=1,Ie=1,je={})=>{const $e=new st(I,j);return $e.position.set(Y,te,ae),$e.scale.set(xe,Te,Ie),je.r&&$e.rotation.set(je.r[0],je.r[1],je.r[2]),$e.castShadow=je.s!==!1,$e.receiveShadow=!!je.rec,v.add($e),$e},Se=Ce(1,256,v=>{const I=v.createLinearGradient(0,0,0,256);I.addColorStop(0,"#7ec8f2"),I.addColorStop(.45,"#bfe8ff"),I.addColorStop(.78,"#eaf8ff"),I.addColorStop(1,"#f8fff0"),v.fillStyle=I,v.fillRect(0,0,1,256)});s.background=Se,s.fog=new Js(14676991,28,78);const z=new Ta(15924223,8038490,1.25);s.add(z);const ce=new wr(16773320,2.45);ce.position.set(-16,26,12),ce.target.position.set(1,0,-.5),ce.castShadow=!0,ce.shadow.mapSize.set(2048,2048),ce.shadow.camera.left=-22,ce.shadow.camera.right=22,ce.shadow.camera.top=20,ce.shadow.camera.bottom=-20,ce.shadow.camera.near=6,ce.shadow.camera.far=68,ce.shadow.bias=-6e-4,ce.shadow.normalBias=.03,s.add(ce,ce.target);const de=new wr(13625599,.45);de.position.set(18,14,-10),s.add(de),C(s,T.plane,B(16777215,{map:Fe,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Le=[B(9161067,{flat:!0,rough:1}),B(8241248,{flat:!0,rough:1}),B(9752692,{flat:!0,rough:1})];C(s,T.sph,Le[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),C(s,T.sph,Le[1],-8,-1,-17.5,11,4.6,6,{s:!1}),C(s,T.sph,Le[2],20,-.8,-17,9,3.6,5,{s:!1}),C(s,T.sph,Le[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),C(s,T.sph,Le[2],-1,-.7,-20,14,3.6,6,{s:!1});const _e=B(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),Ye=[],ne=(v,I,j,Y,te)=>{const ae=new tt;ae.position.set(v,I,j),s.add(ae),C(ae,T.sph,_e,0,0,0,1.8*Y,.7*Y,1.1*Y,{s:!1}),C(ae,T.sph,_e,-1.2*Y,-.05*Y,.2*Y,1.2*Y,.55*Y,.9*Y,{s:!1}),C(ae,T.sph,_e,1.25*Y,-.05*Y,-.1*Y,1.3*Y,.58*Y,.95*Y,{s:!1}),C(ae,T.sph,_e,.3*Y,.22*Y,-.1*Y,1*Y,.5*Y,.8*Y,{s:!1}),Ye.push({g:ae,baseX:v,sp:te,phase:Math.random()*Math.PI*2})};ne(-18,14,-28,1.2,.08),ne(-2,15.5,-34,1.6,.05),ne(16,13.5,-30,1.1,.07),ne(28,16,-36,1.8,.04),ne(-32,15,-35,1.4,.045);const D=B(14204810,{rough:1,flat:!0}),P=B(13610616,{rough:1,flat:!0});C(s,T.box,D,-3.8,.015,-.2,2.2,.03,4.2,{s:!1,rec:!0,r:[0,.08,0]}),C(s,T.box,P,-1.4,.015,2.2,2.6,.03,1.6,{s:!1,rec:!0,r:[0,-.12,0]}),C(s,T.box,D,-6.2,.015,-1.2,1.8,.03,3.8,{s:!1,rec:!0}),C(s,T.box,P,4.6,.015,3.2,3.2,.03,1.5,{s:!1,rec:!0,r:[0,.18,0]}),C(s,T.box,D,-9.2,.015,4.8,1.4,.03,2.6,{s:!1,rec:!0,r:[0,-.35,0]});const Z=B(14275270,{rough:1,flat:!0});for(let v=0;v<5;v++)C(s,T.cyl,Z,-4.6-v*.55,.03,1.1+v*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,v*.5,0]});const le=[],Ee=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],Me=.3;let ze=!1;const Oe={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},ye=(v,I)=>{if(ze){const j=v-60,Y=I-60;return!!(j<-2.75||j>2.75||Y<-2.2||Y>2.35||Oe.bed&&j>-2.8&&j<-1&&Y>-2.5&&Y<-.2||Oe.table&&Math.hypot(j-.2,Y-.1)<.85||Oe.kitchen&&j>-3&&j<-1.4&&Y>.9&&Y<1.8||j>1.45&&j<2.8&&Y>-2.3&&Y<-1.2)}if(v<-11.4||v>14.6||I<-9.2||I>8)return!0;for(const j of Ee)if(v>j.x1-Me&&v<j.x2+Me&&I>j.z1-Me&&I<j.z2+Me)return!0;for(const j of le){const Y=v-j.x,te=I-j.z,ae=j.r+Me;if(Y*Y+te*te<ae*ae)return!0}if(v>6.1&&v<12.9&&I>-3.6&&I<4.3){const j=v>6.78&&v<12.22&&I>-2.98&&I<3.62,Y=v>8.86&&v<10.34&&I>3.3;if(!j&&!Y)return!0}return!1},He=B(9067062),K=[B(5810251,{flat:!0,rough:1}),B(7060824,{flat:!0,rough:1}),B(4888132,{flat:!0,rough:1})],fe=(v,I,j,Y)=>{const te=new tt;te.position.set(v,0,I),s.add(te),C(te,T.cyl,He,0,.8*j,0,.17*j,1.6*j,.17*j);const ae=K[Y%3],xe=K[(Y+1)%3];C(te,T.puff,ae,0,2.3*j,0,1.15*j,.95*j,1.15*j),C(te,T.puff,xe,.7*j,1.9*j,.25*j,.75*j,.65*j,.75*j,{s:!1}),C(te,T.puff,ae,-.65*j,2*j,-.2*j,.72*j,.62*j,.72*j,{s:!1}),C(te,T.puff,xe,.1*j,3*j,-.15*j,.68*j,.58*j,.68*j,{s:!1})};fe(-15,-12,1.6,0),fe(-9.5,-13.5,1.45,1),fe(-3.8,-14.2,1.7,2),fe(2.6,-14.6,1.5,0),fe(8.5,-13.2,1.6,1),fe(14.5,-12.6,1.8,2),fe(19.5,-13.4,1.5,0),fe(-11.2,-6.6,1.05,1),fe(-2.2,-9.4,1.1,2),fe(4.3,-9,1,0),fe(13.7,-8.2,1.15,1),fe(15.3,-3.4,.95,2),fe(-13.4,.4,1.1,0),fe(16.4,4.6,.95,1),le.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const V=na(31),Q=[B(14272674,{rough:1}),B(13482131,{rough:1}),B(14865328,{rough:1})],oe=(v,I)=>C(s,T.cyl,Q[Math.floor(V()*3)],v+(V()-.5)*.14,.045,I+(V()-.5)*.1,.42+V()*.1,.09,.38+V()*.08,{r:[0,V()*3,0],s:!1,rec:!0});for(let v=-2.95;v<5.25;v+=.74)oe(-6.2,v);for(let v=-5.45;v<12.3;v+=.74)oe(v,5.6);oe(9.6,4.95),oe(9.6,4.35);const Re=new tt;Re.position.set(-10.3,0,6.3),s.add(Re);const Ne=new st(new Rf(1,30),B(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Ne.rotation.x=-Math.PI/2,Ne.position.y=.03,Ne.scale.set(1.85,1.25,1),Ne.receiveShadow=!0,Re.add(Ne);const Xe=B(12105130,{flat:!0,rough:1});for(let v=0;v<7;v++){const I=v/7*Vi+.3;C(Re,T.puff,v%2?Xe:B(13026232,{flat:!0,rough:1}),Math.cos(I)*1.9,.1,Math.sin(I)*1.3,.27,.18,.22,{s:!1})}for(let v=0;v<3;v++){const I=v*2.1+.5;C(Re,T.cyl,B(5221964),Math.cos(I)*.9,.055,Math.sin(I)*.6,.26-v*.04,.02,.24,{s:!1})}C(Re,T.sph,B(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),le.push({x:-10.3,z:6.3,r:1.8});const X=new tt;X.visible=!1,s.add(X),C(X,T.sph,B(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),C(X,T.sph,B(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),C(X,T.cyl,B(7029800),0,.15,0,.018,.14,.018,{s:!1});const Pe=new st(T.ring,new _n({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));Pe.rotation.x=-Math.PI/2,Pe.position.set(-9.6,.045,5.9),Pe.visible=!1,s.add(Pe);const pe=B(5217863,{flat:!0,rough:1}),Ae=B(6533974,{flat:!0,rough:1}),Ve=(v,I,j)=>{C(s,T.puff,pe,v,.3*j,I,.5*j,.42*j,.48*j),C(s,T.puff,Ae,v+.35*j,.26*j,I+.1*j,.36*j,.32*j,.36*j,{s:!1}),C(s,T.puff,pe,v-.32*j,.24*j,I-.05*j,.34*j,.3*j,.34*j,{s:!1})};Ve(-8.5,-3.05,.85),Ve(-7.55,-3.2,.62),Ve(-10,-2.9,.95),Ve(13.4,5,.9),Ve(5.2,-3.5,.8),Ve(-.9,-3.6,.85),Ve(-5.4,7.4,.9),C(s,T.puff,Xe,-1.2,.16,7.5,.4,.26,.34,{s:!1}),le.push({x:-1.2,z:7.5,r:.3});const Ge=na(1337),rt=[16775408,16767050,16224179,16747100,12164336],Mt=rt.map(v=>B(v,{rough:.7,emissive:v,ei:.08})),Ht=B(5217855),St=(v,I)=>!(v<-11.2||v>14.4||I<-9||I>7.9||v>-9.9&&v<-2.6&&I>-9&&I<-2.3||v>-3.6&&v<4.7&&I>-2.1&&I<4.4||v>5.9&&v<13.1&&I>-3.9&&I<4.7||Math.abs(v+6.2)<.75&&I>-3.4&&I<6||Math.abs(I-5.6)<.75&&v>-6.9&&v<13||Math.hypot(v+10.3,I-6.3)<2.3||Math.abs(v-9.6)<.6&&I>3.8&&I<6.1);for(let v=0,I=0;v<46&&I<600;I++){const j=-11+Ge()*25.2,Y=-8.8+Ge()*16.6;if(!St(j,Y))continue;v++;const te=.16+Ge()*.14;C(s,T.cyl,Ht,j,te/2,Y,.018,te,.018,{s:!1}),C(s,T.sph,Mt[Math.floor(Ge()*rt.length)],j,te+.04,Y,.075,.06,.075,{s:!1})}const mt=new tt;mt.position.set(-3.9,0,4.68),s.add(mt);for(const v of[-.55,.55])C(mt,T.box,B(9067060),v,.62,0,.1,1.24,.1);C(mt,T.box,B(10512954),0,1.18,0,1.6,.66,.1);const Lt=new st(T.plane,B(16777215,{map:ee,rough:.9}));Lt.position.set(0,1.18,.056),Lt.scale.set(1.5,.58,1),mt.add(Lt),le.push({x:-3.9,z:4.68,r:.3});const Kt=new tt;Kt.position.set(-6.2,0,-6),s.add(Kt);const _i=B(16642521),qt=B(8145962),Fi=B(12235430),Bn=B(12086071),yi=B(16767095,{emissive:16758346,ei:.7}),wn=B(16777215,{map:ge("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),un=B(16777215,{map:ge("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),Hn=B(16777215,{map:ge("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),xn=(v,I,j,Y,te,ae,xe,Te)=>{const Ie=new tt;v.add(Ie);const je=j/2,$e=Math.hypot(je,te),yt=Math.atan2(te,je),gt=C(Ie,T.box,xe,0,Y+te/2,ae+je/2,I,.16,$e,{r:[yt,0,0]}),ct=C(Ie,T.box,xe,0,Y+te/2,ae-je/2,I,.16,$e,{r:[-yt,0,0]}),bt=new Qc;bt.moveTo(-je,0),bt.lineTo(je,0),bt.lineTo(0,te),bt.closePath();const Wt=new Ca(bt,{depth:I,bevelEnabled:!1});Wt.rotateY(Math.PI/2),Wt.translate(-I/2,0,0),C(Ie,Wt,_i,0,Y,ae),C(Ie,T.box,B(Te),0,Y+te+.05,ae,I+.14,.16,.3);for(const Pn of[-1,1])C(Ie,T.cyl,yi,Pn*(I/2+.012),Y+te*.4,ae,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:Ie,front:gt,back:ct}},ni=(v,I,j,Y,te)=>{const ae=new tt;ae.position.set(I,j,Y),ae.scale.setScalar(te),v.add(ae),C(ae,T.box,B(16775920),0,0,0,1.16,1.12,.12),C(ae,T.box,yi,0,0,.05,.92,.88,.08,{s:!1}),C(ae,T.box,qt,0,0,.1,.08,.9,.04,{s:!1}),C(ae,T.box,qt,0,0,.1,.94,.08,.04,{s:!1}),C(ae,T.box,B(11105343),0,-.66,.16,1.22,.2,.28);for(let xe=0;xe<4;xe++){const Te=-.42+xe*.28;C(ae,T.sph,B([16739179,16767050,16224179,16777215][xe]),Te,-.5,.22,.075,.075,.075,{s:!1}),C(ae,T.sph,B(5217855),Te+.07,-.56,.2,.06,.05,.06,{s:!1})}};C(Kt,T.box,Fi,0,.2,0,5.8,.4,4.6,{rec:!0}),C(Kt,T.box,_i,0,1.65,0,5.4,2.5,4.2);for(const v of[-1,1])for(const I of[-1,1])C(Kt,T.box,qt,v*2.7,1.65,I*2.1,.18,2.5,.18);C(Kt,T.box,qt,0,2.86,2.12,5.5,.16,.1),C(Kt,T.box,qt,0,1.46,2.16,1.18,1.92,.16);const hn=new tt;hn.position.set(-.44,.4,2.25),Kt.add(hn),C(hn,T.box,Bn,.44,.8,0,.88,1.6,.09),C(hn,T.cyl,Bn,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),C(hn,T.box,B(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),C(hn,T.box,B(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),C(hn,T.sph,B(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),C(Kt,T.box,B(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),C(Kt,T.box,B(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),ni(Kt,-1.65,1.95,2.15,1),ni(Kt,1.65,1.95,2.15,1),C(Kt,T.cyl,qt,.95,.95,2.72,.05,1.6,.05),C(Kt,T.box,qt,.82,1.72,2.72,.3,.06,.06,{s:!1}),C(Kt,T.sph,B(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const ji=xn(Kt,6,5,2.9,1.35,-.05,wn,9324080),qn=new tt;Kt.add(qn),C(qn,T.box,B(12015679),1.7,3.55,-.85,.55,1.6,.55),C(qn,T.box,B(9388591),1.7,4.42,-.85,.7,.16,.7);const Gt=new tt;Kt.add(Gt),C(Gt,T.box,_i,0,3.65,-.05,4.6,1.5,3.5),C(Gt,T.box,B(15260093),0,2.97,1.86,5,.16,.5);for(const v of[-1,1])C(Gt,T.box,qt,v*2.3,3.65,1.7,.16,1.5,.16);for(const v of[-1,1])C(Gt,T.box,qt,v*2.3,3.65,-1.8,.16,1.5,.16);C(Gt,T.box,qt,0,4.38,1.73,4.7,.14,.1),ni(Gt,-1.1,3.76,1.74,.84),ni(Gt,1.1,3.76,1.74,.84);const Oi=xn(Gt,5.6,4.6,4.48,1.5,-.15,un,10240809);C(Gt,T.box,B(12015679),1.45,5.12,-.85,.6,1.7,.6),C(Gt,T.box,B(9388591),1.45,6.04,-.85,.76,.18,.76);const On=new tt;Kt.add(On);const F=B(15974734,{rough:.35,metal:.6});C(On,T.box,F,0,6.06,-.15,5.2,.1,.14,{s:!1}),C(On,T.cyl,B(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),C(On,T.cone,F,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),C(On,T.sph,F,0,7.04,-.15,.09,.09,.09,{s:!1});for(const v of[-.95,.95])C(On,T.cyl,qt,v,1.15,2.72,.06,2.3,.06);for(let v=0;v<6;v++)C(On,T.box,B(v%2?16774108:14833226),-.92+v*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let v=0;v<7;v++)C(On,T.cone,B([16767050,14833226,6538685,16774108,16224179][v%5]),-1.02+v*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const J=new tt;J.position.set(60,0,60),J.visible=!1,s.add(J);const be=B(14200954,{rough:1}),we=B(16181192,{rough:1}),re=B(15523e3,{rough:1}),We=B(12155466,{rough:1}),Je=B(9067062,{rough:1});C(J,T.box,be,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),C(J,T.box,we,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),C(J,T.box,we,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),C(J,T.box,we,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),C(J,T.box,re,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),C(J,T.box,re,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),C(J,T.box,re,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0}),C(J,T.box,Je,0,2.95,0,6.6,.18,.22,{s:!1}),C(J,T.box,Je,0,2.95,-1.2,6.6,.14,.16,{s:!1}),C(J,T.box,Je,0,2.95,1.2,6.6,.14,.16,{s:!1}),C(J,T.box,We,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),C(J,T.box,We,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),C(J,T.box,B(16774064,{emissive:16769146,ei:1.2,rough:.6}),-3.04,1.65,-.8,.06,.9,.9,{s:!1}),C(J,T.box,Je,-3.04,1.65,-.8,.1,.98,.08,{s:!1}),C(J,T.box,Je,-3.04,1.65,-.8,.1,.08,.98,{s:!1});const it=new st(T.box,B(13204050,{rough:1}));it.position.set(0,.06,2.2),it.scale.set(1.2,.04,.7),it.receiveShadow=!0,J.add(it);const ot=new $p(16769704,0,12);ot.position.set(0,2.6,0),J.add(ot),C(J,T.sph,B(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const ft=new tt;ft.position.set(2.1,0,-1.8),J.add(ft),C(ft,T.box,B(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const v of[-1,1])for(const I of[-1,1])C(ft,T.box,B(8015406,{rough:1}),v*.45,.22,I*.28,.1,.44,.1,{s:!1});C(ft,T.box,B(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),C(ft,T.cyl,B(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const vt={},Nt={bed:()=>{const v=new tt;return v.position.set(-1.9,0,-1.4),J.add(v),C(v,T.box,B(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),C(v,T.box,B(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),C(v,T.box,B(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),C(v,T.box,B(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),C(v,T.box,B(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),v},table:()=>{const v=new tt;return v.position.set(.2,0,.1),J.add(v),C(v,T.cyl,B(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),C(v,T.cyl,B(10119743),0,.28,0,.1,.56,.1,{s:!1}),C(v,T.sph,B(16773580),0,.68,0,.18,.12,.18,{s:!1}),C(v,T.sph,B(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),C(v,T.sph,B(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),v},lamp:()=>{const v=new tt;return v.position.set(2.5,0,.9),J.add(v),C(v,T.cyl,B(10119743),0,.55,0,.08,1.1,.08,{s:!1}),C(v,T.cyl,B(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),C(v,T.sph,B(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),v},rug:()=>{const v=new tt;return v.position.set(-.2,0,.2),J.add(v),C(v,T.cyl,B(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),C(v,T.cyl,B(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),v},kitchen:()=>{const v=new tt;return v.position.set(-2.2,0,1.3),J.add(v),C(v,T.box,B(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),C(v,T.box,B(14140068),0,.92,0,1.45,.08,.75,{s:!1}),C(v,T.box,B(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),C(v,T.cyl,B(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),C(v,T.box,B(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),v}},ut=()=>{for(const v of Object.keys(Oe)){const I=Oe[v],j=!!vt[v];I&&!j&&(vt[v]=Nt[v]()),!I&&j&&(vt[v].removeFromParent(),delete vt[v])}};ut();const Yt=[],Rt=B(6963750,{rough:1}),Yn=B(16777215,{map:se,rough:1}),Ki=[Rt,Rt,Yn,Rt,Rt,Rt],he=B(16773258,{emissive:16767050,ei:.9,rough:.6});for(let v=0;v<3;v++)for(let I=0;I<4;I++){const j=.6+(I-1.5)*1.85,Y=1.15+(v-1)*1.85,te=new tt;te.position.set(j,0,Y),s.add(te);const ae=new st(T.box,Ki);ae.position.set(0,.08,0),ae.scale.set(1.35,.16,1.35),ae.receiveShadow=!0,te.add(ae);const xe=B(11039812);C(te,T.box,xe,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),C(te,T.box,xe,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),C(te,T.box,xe,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),C(te,T.box,xe,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Te=new _n({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),Ie=new st(T.ring,Te);Ie.rotation.x=-Math.PI/2,Ie.position.y=.19,Ie.visible=!1,te.add(Ie);const je=new _n({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),$e=new st(T.sph,je);$e.scale.set(.1,.15,.1),$e.position.set(0,.25,0),$e&&($e.visible=!1),te.add($e);const yt=new tt;yt.visible=!1,te.add(yt),C(yt,T.box,he,0,.2,.75,1.6,.05,.06,{s:!1}),C(yt,T.box,he,0,.2,-.75,1.6,.05,.06,{s:!1}),C(yt,T.box,he,.75,.2,0,.06,.05,1.44,{s:!1}),C(yt,T.box,he,-.75,.2,0,.06,.05,1.44,{s:!1}),Yt.push({x:j,z:Y,col:I,row:v,group:te,state:"empty",watered:!1,crop:Vs[0],stage:0,t:0,pop:1,cropGroup:null,glow:Ie,glowMat:Te,waterDrop:$e,sparkleT:dt(.4,1.4),frame:yt})}const De=new Map,Ze=(v,I)=>{const j=v+I,Y=De.get(j);if(Y)return Y.clone();const te=new tt;if(v==="wheat")for(let ae=0;ae<8;ae++){const xe=ae/8*Vi+ae%2*.3,Te=ae===0?0:.34+ae%3*.07,Ie=Math.cos(xe)*Te,je=Math.sin(xe)*Te,$e=I===0?.18:I===1?.42:.64;C(te,T.cyl,B(I===2?14659131:I===0?9425770:6271050),Ie,$e/2,je,.026,$e,.026,{s:!1}),I>=1&&C(te,T.cone,B(I===2?15581519:7322965),Ie+.07,$e*.55,je,.04,.2,.04,{s:!1,r:[0,0,-.7]}),I===2&&C(te,T.sph,B(15779407),Ie,$e+.05,je,.06,.13,.06,{s:!1})}else if(v==="carrot"){const ae=I===0?3:I===1?5:7,xe=I===0?.15:I===1?.3:.44;for(let Te=0;Te<ae;Te++){const Ie=Te/ae*Vi+.4,je=Te===0?0:.08;C(te,T.cone,B(I===2?4168252:I===1?6008906:9425770),Math.cos(Ie)*je,xe/2,Math.sin(Ie)*je,.055,xe,.055,{s:!1,r:[Math.sin(Ie)*.5,0,-Math.cos(Ie)*.5]})}I===2&&C(te,T.sph,B(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(v==="pumpkin")if(I===0)C(te,T.sph,B(7317578),0,.08,0,.2,.08,.2,{s:!1}),C(te,T.cone,B(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),C(te,T.cone,B(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(I===1){C(te,T.sph,B(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let ae=0;ae<5;ae++){const xe=ae/5*Math.PI*2;C(te,T.sph,B(15374895),Math.cos(xe)*.1,.28,Math.sin(xe)*.1,.16,.16,.16,{s:!1})}C(te,T.sph,B(15904069),0,.32,0,.16,.14,.16,{s:!1}),C(te,T.cyl,B(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let ae=0;ae<8;ae++){const xe=ae/8*Math.PI*2,Te=ae%2===0?15763997:15105302;C(te,T.sph,B(Te),Math.cos(xe)*.16,.33,Math.sin(xe)*.16,.2,.28,.2,{s:!1})}C(te,T.sph,B(16095786),0,.36,0,.2,.24,.2,{s:!1}),C(te,T.sph,B(14249746),0,.18,0,.28,.1,.28,{s:!1}),C(te,T.cyl,B(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),C(te,T.cyl,B(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),C(te,T.sph,B(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),C(te,T.sph,B(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),C(te,T.cyl,B(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(v==="melon")if(I===0)C(te,T.sph,B(7317578),0,.08,0,.2,.08,.2,{s:!1}),C(te,T.cone,B(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),C(te,T.cone,B(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(I===1){C(te,T.sph,B(7250506),0,.14,0,.38,.16,.38,{s:!1}),C(te,T.sph,B(8832095),0,.3,0,.24,.2,.3,{s:!1}),C(te,T.sph,B(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let ae=0;ae<3;ae++){const xe=ae/3*Math.PI*2;C(te,T.box,B(5214008),Math.cos(xe)*.1,.31,Math.sin(xe)*.12,.03,.28,.18,{s:!1,r:[0,-xe,0]})}}else{C(te,T.sph,B(6267462),0,.3,0,.46,.3,.56,{s:!1}),C(te,T.sph,B(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),C(te,T.sph,B(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let ae=0;ae<6;ae++){const xe=ae/6*Math.PI*2;C(te,T.box,B(3108650),Math.cos(xe)*.2,.3,Math.sin(xe)*.26,.05,.46,.36,{s:!1,r:[0,-xe,0]})}C(te,T.sph,B(14543016),0,.12,.34,.16,.08,.12,{s:!1}),C(te,T.cyl,B(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),C(te,T.sph,B(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),C(te,T.sph,B(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const ae=I===1?.19:.24;if(I===0)for(let xe=0;xe<3;xe++){const Te=xe*2.1;C(te,T.sph,B(9425770),Math.cos(Te)*.09,.07,Math.sin(Te)*.09,.07,.06,.07,{s:!1})}else{for(let xe=0;xe<4;xe++){const Te=xe*1.57+.5;C(te,T.puff,B(4165436),Math.cos(Te)*.2,.13,Math.sin(Te)*.2,ae,ae*.72,ae,{s:!1})}C(te,T.puff,B(5087302),0,.17,0,ae,ae*.7,ae,{s:!1});for(let xe=0;xe<3;xe++){const Te=xe*2.1+1;C(te,T.sph,B(16777215),Math.cos(Te)*.3,.3,Math.sin(Te)*.3,.045,.04,.045,{s:!1})}if(I===2)for(let xe=0;xe<6;xe++){const Te=xe*1.05;C(te,T.sph,B(14826299),Math.cos(Te)*.27,.17,Math.sin(Te)*.27,.08,.085,.08,{s:!1})}}}return De.set(j,te),te.clone()},et=(v,I)=>{v.cropGroup&&v.cropGroup.removeFromParent();const j=Ze(v.crop.id,I);j.position.set(0,.16,0),j.scale.setScalar(.01),v.group.add(j),v.cropGroup=j,v.pop=0},Qe=new tt;Qe.position.set(4.85,0,-1.35),s.add(Qe),C(Qe,T.cyl,B(10119743),0,.95,0,.07,1.9,.07),C(Qe,T.box,B(10119743),0,1.35,0,1.25,.08,.08),C(Qe,T.box,B(14046783),0,1.18,.02,.62,.5,.26),C(Qe,T.box,B(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),C(Qe,T.sph,B(14858359),0,1.64,0,.22,.23,.22),C(Qe,T.cyl,B(15780186),0,1.84,0,.38,.04,.38),C(Qe,T.cone,B(15780186),0,1.98,0,.22,.28,.22);for(const v of[-1,1])C(Qe,T.cone,B(15780186),v*.66,1.3,0,.08,.24,.08,{r:[0,0,v*Math.PI/2],s:!1}),C(Qe,T.sph,B(2761504),v*.07,1.67,.2,.026,.03,.02,{s:!1});le.push({x:4.85,z:-1.35,r:.3});const ht=B(11565637),xt=B(13209430),Ct=(v,I,j,Y)=>{const te=Math.hypot(j-v,Y-I),ae=Math.max(1,Math.round(te/1.15));for(let je=0;je<=ae;je++){const $e=je/ae;C(s,T.box,ht,v+(j-v)*$e,.5,I+(Y-I)*$e,.17,1,.17)}const xe=(v+j)/2,Te=(I+Y)/2,Ie=Math.atan2(j-v,Y-I);for(const je of[.38,.74])C(s,T.box,xt,xe,je,Te,.09,.12,te,{r:[0,Ie,0]})};Ct(6.4,-3.3,12.6,-3.3),Ct(12.6,-3.3,12.6,4),Ct(6.4,-3.3,6.4,4),Ct(6.4,4,8.6,4),Ct(10.6,4,12.6,4);for(const v of[8.6,10.6])C(s,T.box,B(10119224),v,.72,4,.24,1.44,.24),C(s,T.sph,ht,v,1.52,4,.17,.13,.17,{s:!1});Ee.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const jt=new tt;jt.position.set(7.7,0,-2.15),s.add(jt),C(jt,T.box,B(13587264),0,.62,0,1.9,1.24,1.55),C(jt,T.box,B(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),C(jt,T.box,B(7028516),0,.4,.79,.5,.62,.06,{s:!1}),C(jt,T.box,B(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),C(jt,T.box,B(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),C(jt,T.box,B(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const ci=B(15253850,{rough:1});C(s,T.cyl,ci,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),C(s,T.cyl,ci,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const ii=new tt;ii.position.set(7.75,0,2.65),s.add(ii);const hs=B(10119743);for(const v of[-.6,.6])C(ii,T.box,B(9067060),v,.18,0,.12,.36,.5);C(ii,T.box,hs,0,.36,0,1.55,.14,.62),C(ii,T.box,hs,0,.52,.28,1.55,.3,.07),C(ii,T.box,hs,0,.52,-.28,1.55,.3,.07),C(ii,T.box,hs,.76,.52,0,.07,.3,.56),C(ii,T.box,hs,-.76,.52,0,.07,.3,.56),C(ii,T.box,B(7030054),0,.43,0,1.42,.06,.5,{s:!1});const Mi=new tt;Mi.position.set(0,.48,0),ii.add(Mi),C(Mi,T.sph,ci,-.35,.04,0,.32,.18,.24,{s:!1}),C(Mi,T.sph,ci,.12,.06,.04,.36,.2,.26,{s:!1}),C(Mi,T.sph,B(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const bi="./art/",Na={farmer:bi+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:bi+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:bi+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:bi+"chicken/3d_1782483095223.glb",dog:bi+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:bi+"pig/3d_1781346002611.glb"},er={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},Ua=new i0,Fa=new Map,tr=v=>{let I=Fa.get(v);return I||(I=Ua.loadAsync(Na[v]).then(j=>j.scene).catch(j=>(console.warn("[farm] no se pudo cargar",v,j),null)),Fa.set(v,I)),I},Io=(v,I)=>{if(v.traverse(Te=>{Te.isMesh&&(Te.castShadow=!0,Te.receiveShadow=!0)}),I.trimY!==void 0){const Te=I.trimY;v.traverse(Ie=>{const je=Ie;if(!je.isMesh)return;const $e=je.geometry.getAttribute("position"),yt=je.geometry.getIndex();if(!$e||!yt)return;const gt=[];for(let ct=0;ct<yt.count;ct+=3){const bt=yt.getX(ct),Wt=yt.getX(ct+1),Pn=yt.getX(ct+2);$e.getY(bt)<Te&&$e.getY(Wt)<Te&&$e.getY(Pn)<Te||gt.push(bt,Wt,Pn)}je.geometry.setIndex(gt),je.geometry.computeBoundingBox(),je.geometry.computeBoundingSphere()})}const j=new tt;j.add(v),v.rotation.set(I.rotX??0,I.yaw??0,0),j.updateMatrixWorld(!0);let Y=new En().setFromObject(j);const te=Y.getSize(new k),ae=I.h?I.h/te.y:I.len?I.len/te.z:I.w?I.w/te.x:1;v.scale.setScalar(ae),j.updateMatrixWorld(!0),Y=new En().setFromObject(j);const xe=Y.getCenter(new k);return v.position.x-=xe.x,v.position.z-=xe.z,v.position.y-=Y.min.y,j},Dt=(v,I)=>Io(v.clone(!0),I),ds=(v,I)=>{const j=new Jt;for(const Y of Object.keys(v.attributes))j.setAttribute(Y,v.getAttribute(Y));return j.setIndex(I),j.computeBoundingBox(),j.computeBoundingSphere(),j},Is=v=>{const I=Mn=>{if(Mn.isMesh)return Mn;for(const hi of Mn.children){const Et=I(hi);if(Et)return Et}return null},j=I(v);if(!j)return null;const Y=j.geometry,te=Y.getAttribute("position"),ae=Y.getIndex();if(!te||!ae)return null;const xe=[[],[],[],[],[],[]];for(let Mn=0;Mn<ae.count;Mn+=3){const hi=ae.getX(Mn),Et=ae.getX(Mn+1),pn=ae.getX(Mn+2),kn=(te.getX(hi)+te.getX(Et)+te.getX(pn))/3,rn=(te.getY(hi)+te.getY(Et)+te.getY(pn))/3;let H=0;rn>.335?H=1:Math.abs(kn)>.29&&rn>-.2&&rn<.35?H=kn>0?2:3:rn<-.44&&(H=kn>=0?4:5),xe[H].push(hi,Et,pn)}const Te=j.material,Ie=new tt,je=new tt;je.position.set(0,-.44,0),Ie.add(je);const $e=new st(ds(Y,xe[0]),Te);$e.position.set(0,.44,0),je.add($e);const yt=(Mn,hi,Et,pn)=>{const kn=new tt;kn.position.set(hi,Et+.44,pn);const rn=new st(ds(Y,Mn),Te);return rn.position.set(-hi,-(Et+.44),-pn),kn.add(rn),je.add(kn),kn},gt=yt(xe[1],0,.335,0),ct=yt(xe[2],.29,.115,0),bt=yt(xe[3],-.29,.115,0),Wt=yt(xe[4],.115,-.44,0),Pn=yt(xe[5],-.115,-.44,0);return ct.rotation.z=-1.2,bt.rotation.z=1.2,{root:Ie,rig:{hips:je,head:gt,armL:ct,armR:bt,legL:Wt,legR:Pn}}},Oa=v=>{const I=gt=>{if(gt.isMesh)return gt;for(const ct of gt.children){const bt=I(ct);if(bt)return bt}return null},j=I(v);if(!j)return null;const Y=j.geometry,te=Y.getAttribute("position"),ae=Y.getIndex();if(!te||!ae)return null;const xe=[[],[],[],[],[]];for(let gt=0;gt<ae.count;gt+=3){const ct=ae.getX(gt),bt=ae.getX(gt+1),Wt=ae.getX(gt+2),Pn=te.getY(ct),Mn=te.getY(bt),hi=te.getY(Wt);if(Pn<-.38&&Mn<-.38&&hi<-.38)continue;const Et=(te.getX(ct)+te.getX(bt)+te.getX(Wt))/3,pn=(Pn+Mn+hi)/3,kn=(te.getZ(ct)+te.getZ(bt)+te.getZ(Wt))/3;let rn=0;pn<-.17&&kn>.055&&kn<.34?rn=Et<0?1:2:pn<-.2&&kn<-.235&&kn>-.46&&(rn=Et<0?3:4),xe[rn].push(ct,bt,Wt)}const Te=gt=>{const ct=new Jt;for(const bt of Object.keys(Y.attributes))ct.setAttribute(bt,Y.getAttribute(bt));return ct.setIndex(gt),ct.computeBoundingBox(),ct.computeBoundingSphere(),ct},Ie=j.material,je=new tt;je.add(new st(Te(xe[0]),Ie));const $e=[],yt=new k;for(let gt=1;gt<=4;gt++){const ct=new En;for(const Mn of xe[gt])ct.expandByPoint(yt.fromBufferAttribute(te,Mn));const bt=ct.getCenter(new k),Wt=new tt;Wt.position.set(bt.x,-.11,bt.z);const Pn=new st(Te(xe[gt]),Ie);Pn.position.set(-Wt.position.x,-Wt.position.y,-Wt.position.z),Wt.add(Pn),je.add(Wt),$e.push(Wt)}return{root:je,legs:$e}},ka=v=>{tr(v.kind).then(I=>{if(!I||Bo)return;let j=null;if(v.kind==="cow"){const Y=Oa(I);Y&&(j=Io(Y.root,{len:er.cow.len}),v.legs=Y.legs)}j||(j=Dt(I,er[v.kind]));for(const Y of v.group.children)Y.visible=!1;v.group.add(j),v.glb=j})},li=[],nl=(v,I,j,Y)=>{const te=new tt,ae=B(16775920),xe=B(15787216),Te=B(14698554),Ie=B(15899182),je=B(2761504);C(te,T.sph,ae,0,.3,0,.2,.2,.26);for(const gt of[-1,1])C(te,T.sph,xe,gt*.17,.31,-.02,.07,.11,.14,{s:!1});for(let gt=0;gt<3;gt++)C(te,T.cone,gt===1?xe:ae,(gt-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+gt*.1,0,(gt-1)*.35]});const $e=new tt;$e.position.set(0,.46,.15),te.add($e),C($e,T.sph,ae,0,.06,.04,.13,.13,.13),C($e,T.sph,Te,0,.19,.02,.055,.07,.09,{s:!1}),C($e,T.sph,Te,0,-.04,.1,.035,.055,.035,{s:!1}),C($e,T.cone,Ie,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const gt of[-1,1])C($e,T.sph,je,gt*.085,.09,.085,.024,.024,.024,{s:!1});for(const gt of[-1,1])C(te,T.cyl,Ie,gt*.07,.08,.02,.018,.16,.018,{s:!1});te.position.set(v,0,I),s.add(te);const yt={kind:"chicken",group:te,glb:null,legs:null,gait:0,head:$e,tail:null,fluff:null,x:v,z:I,yaw:dt(0,Vi),tx:v,tz:I,hasTarget:!1,wait:dt(.4,1.8),phase:dt(0,5),speed:1.15,timer:j,slot:Y,eat:0,bubble:null};li.push(yt),ka(yt)},Hf=(v,I,j,Y)=>{const te=new tt,ae=B(16249315,{rough:1,flat:!0}),xe=B(4207919),Te=B(15781311,{rough:1}),Ie=B(1906452);C(te,T.sph,Te,0,.5,0,.24,.2,.3,{s:!1});const je=new tt;te.add(je),C(je,T.puff,ae,0,.55,0,.34,.3,.42),C(je,T.puff,ae,.2,.58,.1,.2,.2,.24,{s:!1}),C(je,T.puff,ae,-.2,.58,.08,.2,.2,.24,{s:!1}),C(je,T.puff,ae,.16,.6,-.2,.2,.2,.22,{s:!1}),C(je,T.puff,ae,-.16,.62,-.2,.2,.2,.22,{s:!1}),C(je,T.puff,ae,0,.78,-.02,.22,.18,.26,{s:!1});const $e=new tt;$e.position.set(0,.64,.38),te.add($e),C($e,T.sph,xe,0,0,.05,.15,.16,.17),C($e,T.puff,ae,0,.14,0,.11,.09,.11,{s:!1});for(const gt of[-1,1])C($e,T.sph,xe,gt*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,gt*.5]}),C($e,T.sph,B(16777215),gt*.07,.04,.2,.028,.032,.02,{s:!1}),C($e,T.sph,Ie,gt*.07,.04,.215,.016,.02,.012,{s:!1});for(const gt of[-1,1])for(const ct of[-1,1])C(te,T.cyl,xe,gt*.15,.15,ct*.2,.055,.3,.055,{s:!1});te.position.set(v,0,I),s.add(te);const yt={kind:"sheep",group:te,glb:null,legs:null,gait:0,head:$e,tail:null,fluff:je,x:v,z:I,yaw:dt(0,Vi),tx:v,tz:I,hasTarget:!1,wait:dt(.6,2),phase:dt(0,5),speed:.85,timer:j,slot:Y,eat:0,bubble:ue("🧶")};li.push(yt),ka(yt)},h0=(v,I,j,Y)=>{const te=new tt,ae=B(16775150),xe=B(3814192),Te=B(15972022),Ie=B(15918018),je=B(2301210);C(te,T.sph,ae,0,.84,0,.42,.36,.62),C(te,T.sph,xe,.34,.98,.12,.1,.2,.26,{s:!1}),C(te,T.sph,xe,-.36,.78,-.18,.08,.2,.24,{s:!1}),C(te,T.sph,xe,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const ct of[-1,1])for(const bt of[-1,1])C(te,T.cyl,ae,ct*.24,.26,bt*.4,.09,.52,.09),C(te,T.cyl,xe,ct*.24,.055,bt*.4,.095,.11,.095,{s:!1});const $e=new tt;$e.position.set(0,1.02,.56),te.add($e),C($e,T.box,ae,0,.12,.14,.32,.3,.34),C($e,T.box,Te,0,0,.36,.3,.19,.18);for(const ct of[-1,1])C($e,T.sph,je,ct*.068,.03,.455,.024,.03,.02,{s:!1}),C($e,T.sph,je,ct*.13,.18,.31,.03,.035,.03,{s:!1}),C($e,T.sph,ae,ct*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,ct*.35]}),C($e,T.cone,Ie,ct*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-ct*.35]});const yt=new tt;yt.position.set(0,.9,-.58),te.add(yt),C(yt,T.cyl,ae,0,-.22,0,.03,.46,.03,{s:!1}),C(yt,T.sph,xe,0,-.46,0,.06,.09,.06,{s:!1}),te.position.set(v,0,I),s.add(te);const gt={kind:"cow",group:te,glb:null,legs:null,gait:0,head:$e,tail:yt,fluff:null,x:v,z:I,yaw:dt(0,Vi),tx:v,tz:I,hasTarget:!1,wait:dt(.5,1.8),phase:dt(0,5),speed:.85,timer:j,slot:Y,eat:0,bubble:ue("🥛")};li.push(gt),ka(gt)},d0=(v,I,j,Y)=>{const te=new tt,ae=B(16033720),xe=B(14713755),Te=B(2761504);C(te,T.sph,ae,0,.42,0,.3,.28,.44);for(const $e of[-1,1])for(const yt of[-1,1])C(te,T.cyl,xe,$e*.16,.12,yt*.26,.07,.24,.07,{s:!1});const Ie=new tt;Ie.position.set(0,.5,.34),te.add(Ie),C(Ie,T.sph,ae,0,0,.05,.2,.19,.2),C(Ie,T.cyl,xe,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const $e of[-1,1])C(Ie,T.cone,ae,$e*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,$e*-.35]}),C(Ie,T.sph,Te,$e*.085,.07,.16,.024,.028,.02,{s:!1});te.position.set(v,0,I),s.add(te);const je={kind:"pig",group:te,glb:null,legs:null,gait:0,head:Ie,tail:null,fluff:null,x:v,z:I,yaw:dt(0,Vi),tx:v,tz:I,hasTarget:!1,wait:dt(.5,1.8),phase:dt(0,5),speed:.62,timer:j,slot:Y,eat:0,bubble:ue("🍄")};li.push(je),ka(je)};nl(8.45,1.55,3,0),nl(10.2,2.05,6.5,1),nl(11.8,-.85,10,2),Hf(9.1,.55,5,3),Hf(11.35,1,13,4),h0(10.55,-.55,6,5),d0(9.4,2.35,8,6);const p0=(v,I)=>!(v<7.1||v>11.9||I<-2.6||I>3.3||v<9.05&&I<-1.05||v>10.65&&I<-1.75||v<8.8&&I>2),Vf=(v,I,j,Y,te)=>{const ae=I-v.x,xe=j-v.z,Te=Math.hypot(ae,xe);if(Te<=.06)return!1;const Ie=Math.min(Te,Y*te);return v.x+=ae/Te*Ie,v.z+=xe/Te*Ie,v.yaw=ta(v.yaw,Math.atan2(ae,xe),1-Math.exp(-7*te)),v.phase+=te*Y*4.4,!0},ps=new tt;s.add(ps);const Gf=B(15909775),Wf=B(14240573),il=B(4156853),Xf=B(16042847),m0=B(7029800),sl=B(2366488),za=[],Do=[];for(const v of[-1,1]){const I=new tt;I.position.set(v*.115,.52,0),ps.add(I),C(I,T.box,il,0,-.2,0,.17,.4,.19),C(I,T.box,m0,0,-.44,.035,.19,.15,.27,{s:!1}),za.push(I)}const $i=new tt;ps.add($i),C($i,T.box,il,0,.76,0,.5,.46,.34),C($i,T.box,Wf,0,.98,0,.54,.2,.36),C($i,T.box,il,0,.92,.18,.28,.24,.03,{s:!1});for(const v of[-1,1])C($i,T.sph,B(16767050,{rough:.5}),v*.09,.97,.2,.03,.03,.02,{s:!1});for(const v of[-1,1]){const I=new tt;I.position.set(v*.34,.97,0),$i.add(I),C(I,T.box,Wf,0,-.13,0,.15,.3,.17),C(I,T.sph,Gf,0,-.34,0,.085,.085,.085,{s:!1}),Do.push(I)}const Zi=new tt;Zi.position.set(0,1.13,0),$i.add(Zi),C(Zi,T.sph,Gf,0,.12,0,.23,.23,.22);for(const v of[-1,1])C(Zi,T.sph,sl,v*.082,.15,.195,.03,.036,.02,{s:!1}),C(Zi,T.sph,B(16095898),v*.14,.08,.172,.048,.036,.03,{s:!1});C(Zi,T.sph,B(15774084),0,.09,.225,.038,.034,.03,{s:!1}),C(Zi,T.cyl,Xf,0,.28,0,.43,.045,.43),C(Zi,T.cyl,Xf,0,.4,0,.21,.21,.21),C(Zi,T.cyl,B(14240573),0,.325,0,.222,.06,.222,{s:!1}),ps.position.set(-3.25,0,3.85),ps.rotation.y=.85;let Ds=null,rl=null;tr("farmer").then(v=>{if(!v||Bo)return;const I=Is(v),j=I?Io(I.root,er.farmer):Dt(v,er.farmer);for(const Y of za)Y.visible=!1;$i.visible=!1,ps.add(j),Ds=j,I&&(rl=I.rig)});const ki=new tt;s.add(ki);const Ba=B(13208139),qf=B(15982528),g0=B(4863011);C(ki,T.sph,Ba,0,.38,0,.2,.19,.32),C(ki,T.sph,qf,0,.36,.2,.15,.15,.16,{s:!1});for(const v of[-1,1])for(const I of[-1,1])C(ki,T.box,Ba,v*.11,.1,I*.2,.075,.2,.075,{s:!1});const Ns=new tt;Ns.position.set(0,.56,.26),ki.add(Ns),C(Ns,T.sph,Ba,0,0,0,.16,.15,.15),C(Ns,T.sph,qf,0,-.035,.14,.085,.07,.11,{s:!1}),C(Ns,T.sph,sl,0,-.02,.24,.035,.03,.03,{s:!1});for(const v of[-1,1])C(Ns,T.box,g0,v*.13,.09,-.03,.07,.17,.06,{r:[0,0,v*.3],s:!1}),C(Ns,T.sph,sl,v*.07,.05,.13,.024,.028,.02,{s:!1});const Ha=new tt;Ha.position.set(0,.45,-.3),ki.add(Ha),C(Ha,T.box,Ba,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const wt={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};ki.position.set(wt.x,0,wt.z);let Va=null;tr("dog").then(v=>{if(!v||Bo)return;const I=Dt(v,er.dog);for(const j of ki.children)j.visible=!1;ki.add(I),Va=I});const Yf=[],jf=[16767050,16777215,16224179,9425919,16757611];for(let v=0;v<5;v++){const I=new tt,j=B(jf[v],{rough:.6,emissive:jf[v],ei:.2}),Y=C(I,T.quad,j,-.1,0,0,.22,1,.16,{s:!1}),te=C(I,T.quad,j,.1,0,0,.22,1,.16,{s:!1});s.add(I),Yf.push({g:I,w1:Y,w2:te,cx:dt(-1.5,4),cz:dt(0,5.2),r:dt(1.2,3),sp:dt(.4,.8),ph:dt(0,6)})}const ol=520,Kf=15,Ji=new Float32Array(ol*6);{const v=na(99);for(let I=0;I<ol;I++){const j=v()*34-15,Y=v()*27-12,te=v()*Kf;Ji[I*6]=j,Ji[I*6+1]=te,Ji[I*6+2]=Y,Ji[I*6+3]=j+.06,Ji[I*6+4]=te-.45,Ji[I*6+5]=Y}}const $f=new Jt,al=new an(Ji,3);al.setUsage(Tm),$f.setAttribute("position",al);const Zf=new $c({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),Sr=new Sf($f,Zf);Sr.frustumCulled=!1,Sr.visible=!1,s.add(Sr);let An=30,ms=0,gs=!1,No=!0,Er=0,Qi=!0,ui=0,Tr=0,Jf=!1,Qf=!1,Uo=0,Ga=0,Ar=0,eh=-1;const wi={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0},Ft={state:"idle",t:0,x:-9.6,z:5.9};let nn=1,Fo=1,Wa=0,Rr=0,Si=0,Xa=0,xs=0,Oo=0,Bt=0,ko="",qa=null;const si={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0},ke={x:-3.25,z:3.85,yaw:.85,phase:0,move:0,act:0},nr=[],Cr=[],Ya=[],cl=26,x0=22,v0=18,th=26;let fi=null,zo=null;const _0=v=>{if(!zo)try{const I=v.createBuffer(1,Math.floor(v.sampleRate*2),v.sampleRate),j=I.getChannelData(0);for(let Te=0;Te<j.length;Te++)j[Te]=Math.random()*2-1;const Y=v.createBufferSource();Y.buffer=I,Y.loop=!0;const te=v.createBiquadFilter();te.type="highpass",te.frequency.value=380;const ae=v.createBiquadFilter();ae.type="lowpass",ae.frequency.value=1900;const xe=v.createGain();xe.gain.value=0,Y.connect(te).connect(ae).connect(xe).connect(v.destination),Y.start(),zo={src:Y,gain:xe}}catch{zo=null}},Pr=()=>{if(!fi)try{const v=window.AudioContext??window.webkitAudioContext;v&&(fi=new v)}catch{fi=null}return fi&&fi.state==="suspended"&&fi.resume().catch(()=>{}),fi&&_0(fi),fi},$t=(v,I=.12,j="sine",Y=.07,te=0,ae=0)=>{const xe=fi;if(!xe)return;const Te=xe.currentTime+ae,Ie=xe.createOscillator(),je=xe.createGain();Ie.type=j,Ie.frequency.setValueAtTime(v,Te),te&&Ie.frequency.exponentialRampToValueAtTime(Math.max(30,v+te),Te+I),je.gain.setValueAtTime(1e-4,Te),je.gain.exponentialRampToValueAtTime(Y,Te+.012),je.gain.exponentialRampToValueAtTime(1e-4,Te+I),Ie.connect(je).connect(xe.destination),Ie.start(Te),Ie.stop(Te+I+.03)},es=(v=.12,I=.05,j=0)=>{const Y=fi;if(!Y)return;const te=Y.currentTime+j,ae=Math.max(1,Math.floor(Y.sampleRate*v)),xe=Y.createBuffer(1,ae,Y.sampleRate),Te=xe.getChannelData(0);for(let $e=0;$e<ae;$e++)Te[$e]=(Math.random()*2-1)*(1-$e/ae);const Ie=Y.createBufferSource();Ie.buffer=xe;const je=Y.createGain();je.gain.value=I,Ie.connect(je).connect(Y.destination),Ie.start(te)},ln={plant:()=>{es(.08,.05),$t(300,.1,"triangle",.08,160)},harvest:(v=!1)=>{$t(660,.09,"triangle",.07),$t(880,.09,"triangle",.07,0,.07),$t(v?1320:1100,.16,"triangle",.075,0,.14),v&&$t(1760,.22,"sine",.06,0,.24)},egg:()=>{$t(520,.08,"sine",.07,220)},milk:()=>{$t(300,.12,"triangle",.08,180),$t(520,.1,"triangle",.06,0,.09)},shear:()=>{es(.14,.06),es(.09,.045,.1),$t(620,.1,"triangle",.06,120,.16)},feed:()=>{es(.07,.06),es(.07,.05,.1),es(.07,.055,.2),$t(700,.12,"sine",.05,0,.26)},water:()=>{es(.16,.05),$t(620,.1,"sine",.05,260,.03),$t(880,.14,"sine",.04,320,.11)},cast:()=>{es(.09,.04),$t(420,.12,"sine",.05,240)},bite:()=>{$t(880,.08,"triangle",.07),$t(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((v,I)=>$t(v,.14,"triangle",.07,0,I*.08))},pet:()=>{$t(720,.09,"sine",.05,180),$t(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((v,I)=>{$t(v,.22,"triangle",.08,0,I*.09),$t(v*2,.18,"sine",.03,0,I*.09)})},goal:()=>{[784,988,1175].forEach((v,I)=>$t(v,.16,"sine",.06,0,I*.07))},error:()=>{$t(180,.1,"square",.035,-40)},ready:()=>{$t(880,.08,"sine",.035)}},jn={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},y0=(v,I)=>{const j=fi;if(!j||!zo)return;const Y=Qi&&j.state==="running"&&!document.hidden;if(zo.gain.gain.setTargetAtTime(Y&&h?.075:0,j.currentTime,.45),!Y||gs)return;const te=I>.38,ae=I<.22;if(jn.bird-=v,jn.bird<=0&&(jn.bird=dt(2.4,6.8),te&&!h)){const xe=dt(2200,3300),Te=2+Math.floor(Math.random()*3);for(let Ie=0;Ie<Te;Ie++)$t(xe+dt(-180,260),dt(.05,.09),"sine",dt(.009,.018),dt(420,950),Ie*dt(.09,.15))}if(jn.cricket-=v,jn.cricket<=0&&(jn.cricket=dt(1.1,3),ae&&!h)){const xe=dt(3900,4500),Te=3+Math.floor(Math.random()*3);for(let Ie=0;Ie<Te;Ie++)$t(xe,.032,"sine",.007,0,Ie*.075)}if(jn.moo-=v,jn.moo<=0&&(jn.moo=dt(10,22),!h)){const xe=li.find(Te=>Te.kind==="cow"&&Math.hypot(Te.x-ke.x,Te.z-ke.z)<12);if(xe){const Te=bn(1-Math.hypot(xe.x-ke.x,xe.z-ke.z)/14,.2,1)*.03;$t(150,.17,"triangle",Te,26),$t(134,.62,"triangle",Te*1.15,-50,.14)}}if(jn.cluck-=v,jn.cluck<=0&&(jn.cluck=dt(4,9),!h)){const xe=li.find(Te=>Te.kind==="chicken"&&Math.hypot(Te.x-ke.x,Te.z-ke.z)<8);if(xe){const Te=bn(1-Math.hypot(xe.x-ke.x,xe.z-ke.z)/10,.25,1)*.022;$t(780,.055,"triangle",Te,150),$t(650,.07,"triangle",Te,-50,.1),Math.random()<.6&&$t(730,.055,"triangle",Te,140,.24)}}if(jn.wave-=v,jn.wave<=0){jn.wave=dt(2.6,5.4);const xe=Math.hypot(ke.x+10.3,ke.z-6.3);if(xe<10.5&&!h){const Te=bn(1-xe/11.5,.2,1)*.03;es(.9,Te),es(.65,Te*.55,.32)}}};o("keydown",()=>{Pr()}),o("pointerdown",()=>{Pr()});const ll=()=>{No&&(No=!1,O.classList.add("hide"),Pr(),window.setTimeout(()=>{O.isConnected&&(O.style.display="none")},480))};W.addEventListener("click",v=>{v.preventDefault(),v.stopPropagation(),ll()}),O.addEventListener("pointerdown",v=>{W.contains(v.target)||ll()}),o("keydown",v=>{No&&(v.code==="Enter"||v.code==="Space"||v.code==="KeyE")&&(v.preventDefault(),ll())});let Bo=!1;a.addEventListener("abort",()=>{Bo=!0;try{fi?.close()}catch{}});const yn=(v,I=1.9)=>{L.textContent=v,Xa=I,L.style.opacity="1"},Rn=(v,I,j="#ffffff",Y=20,te=1.1)=>{Cr.length>34&&Cr.shift().el.remove();const ae=document.createElement("div");ae.className="farm-float",ae.textContent=I,ae.style.color=j,ae.style.fontSize=Y+"px",n.appendChild(ae),Cr.push({el:ae,pos:v.clone(),life:te,max:te,vel:1.15})},ri=(v,I,j=8,Y=3)=>{for(let te=0;te<j;te++){let ae=Ya.find(Ie=>Ie.life<=0);if(!ae){if(Ya.length>=96)break;const Ie=new st(T.box,Be(I[0]));Ie.castShadow=!1,s.add(Ie),ae={mesh:Ie,v:new k,spin:new k,life:0,max:1},Ya.push(ae)}ae.mesh.visible=!0,ae.mesh.material=Be(I[te%I.length]),ae.mesh.position.set(v.x+dt(-.15,.15),v.y+dt(-.1,.15),v.z+dt(-.15,.15));const xe=dt(0,Vi),Te=dt(.4,1)*Y;ae.v.set(Math.cos(xe)*Te*.7,dt(.6,1.3)*Y,Math.sin(xe)*Te*.7),ae.spin.set(dt(-8,8),dt(-8,8),dt(-8,8)),ae.max=ae.life=dt(.55,.95),ae.mesh.scale.setScalar(dt(.06,.11))}},ul=()=>nn===1?150:nn===2?320:0,Lr=[{text:"Planta tu primer cultivo",done:()=>si.planted>=1},{text:"Cosecha 3 cultivos",done:()=>si.harvests>=3},{text:"Recoge 3 productos de tus animales",done:()=>si.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>nn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>nn>=3}],nh=()=>{Oo=1,U.innerHTML=xs<Lr.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${Lr[xs].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},ih=()=>{const v=Math.floor(f/1440)+1,I=Math.floor(f%1440),j=String(Math.floor(I/60)).padStart(2,"0"),Y=String(I%60).padStart(2,"0"),te=h?"🌧️":I>=360&&I<1140?"🌤️":"🌙";x.textContent=`${te} Día ${v} · ${j}:${Y}`},fl=()=>{A.innerHTML=`<span>🌾<b>${wi.wheat}</b></span><span>🥕<b>${wi.carrot}</b></span><span>🍓<b>${wi.berry}</b></span><span>🎃<b>${wi.pumpkin}</b></span><span>🍈<b>${wi.melon}</b></span><span>🐟<b>${wi.fish}</b></span>`},ja=()=>{ie.forEach((v,I)=>{v.classList.toggle("sel",I===ms),v.classList.toggle("off",An<Vs[I].cost)})},Ka=()=>{R.textContent=gs?"▶️":"⏸️",R.title=gs?"Reanudar (P)":"Pausar (P)",E.textContent=`⏩ ${ia[Er]}x`,E.classList.toggle("off",ia[Er]===1),S.textContent=Qi?"🎵":"🔇",S.classList.toggle("off",!Qi),S.title=Qi?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",N.style.display=gs?"block":"none"},sh=v=>{gs!==v&&(gs=v,Ka())},rh=()=>{Er=(Er+1)%ia.length,Ka(),yn(`Velocidad del tiempo: ${ia[Er]}x ⏩`,1.2),ln.ready()},oh=()=>{Qi=!Qi,Ka(),yn(Qi?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),Qi&&Pr()},ir=()=>{(Tr>2||Tr<=0)&&(Tr=2)},vs=v=>{An+=v,Wa=1,v<0&&(Rr=.35),y.textContent=String(An),ja(),ir()},ah=()=>{ji.group.visible=nn===1,qn.visible=nn===1,Gt.visible=nn>=2,On.visible=nn>=3;const v=nn>=3?Hn:un;Oi.front.material=v,Oi.back.material=v,m.textContent=nn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${nn}`},M0=v=>{const I=Vs[ms];if(An<I.cost){ln.error(),Rr=.5,yn(`Te faltan ${I.cost-An} 🪙 para sembrar ${I.name.toLowerCase()}`);return}vs(-I.cost),v.state="growing",v.watered=!1,v.waterDrop.visible=!1,v.crop=I,v.stage=0,v.t=0,et(v,0),si.planted++,Rn(new k(v.x,1,v.z),`${I.icon} ${I.name}`,"#fff8e8",15),ri(new k(v.x,.3,v.z),[10119743,8146477,12552792],5,1.8),ln.plant()},b0=v=>{const I=v.crop,j=Math.random()<.12,Y=j?I.sell*2:I.sell;vs(Y),si.harvests++,wi[I.id]++,fl(),j&&si.golden++,v.state="empty",v.t=0,v.watered=!1,v.waterDrop.visible=!1,v.glow.visible=!1,v.cropGroup&&(v.cropGroup.removeFromParent(),v.cropGroup=null),Rn(new k(v.x,1.25,v.z),j?`¡Dorada! +${Y} 🪙`:`+${Y} 🪙`,j?"#ffe36e":"#ffd84a",j?24:22),Rn(new k(v.x,.85,v.z),I.icon,"#ffffff",20,.9),ri(new k(v.x,.7,v.z),j?[16767050,16774056,16756778]:[16767050,16773560,9425770],j?18:11,2.8),ln.harvest(j),j&&yn("¡Cosecha dorada! Ganas el doble ✨")},w0=()=>{if(nn>=3){ln.error();return}const v=ul();if(An<v){ln.error(),yn(`Faltan ${v-An} 🪙 para mejorar la casa`);return}vs(-v),nn++,ah(),Fo=0,ln.upgrade(),yn(nn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const I=new k(-6.2,2.6,-2.9);ri(I,[16739179,16767050,6538685,16224179,9425770],28,5.6),ri(new k(-7.8,4.6,-3),[16767050,16777215],14,4.6),ri(new k(-4.6,4.6,-3),[16767050,16777215],14,4.6),Rn(new k(-6.2,4.8+nn*1.1,-4.6),`¡Nivel ${nn}!`,"#ffe36e",28,1.6)},S0=v=>{if(v.timer>0){ln.error();return}const I=new k(v.x,v.kind==="cow"?1.45:1.05,v.z);si.animalGoods++,v.kind==="cow"?(vs(14),v.timer=x0,Rn(new k(v.x,2.35,v.z),"+14 🥛","#ffd84a",21),ri(I,[16777215,16774089,12576511],9,2.2),ln.milk()):v.kind==="pig"?(vs(12),v.timer=v0,Rn(new k(v.x,1.5,v.z),"+12 🍄","#ffd84a",21),ri(I,[10119743,14266442,16033720],9,2.2),ln.shear()):(vs(18),v.timer=cl,Rn(new k(v.x,1.6,v.z),"+18 🧶","#ffd84a",21),ri(I,[16777215,16249315,15721161],11,2.2),ln.shear()),Rn(new k(v.x,v.kind==="cow"?2.4:2,v.z),"❤️","#ff6b81",19)},ch=()=>{if(Si>0){ln.error(),yn(`El comedero estará listo en ${Math.ceil(Si)} s`);return}Si=th,ir(),Mi.visible=!1,ln.feed(),yn("¡A comer! 🐔🐑🐄",1.6);for(const v of li)v.eat=4.8,v.wait=0,v.hasTarget=!1,v.kind==="chicken"?v.timer=Math.max(.8,v.timer-5):v.kind==="cow"?v.timer=Math.max(0,v.timer-9):v.timer=Math.max(0,v.timer-10),Rn(new k(v.x,v.kind==="cow"?1.9:v.kind==="sheep"?1.45:v.kind==="pig"?1.25:.95,v.z),"❤️","#ff6b81",v.kind==="chicken"?14:19,1.2);ri(new k(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8)},lh=(v,I,j)=>{const Y=new tt;Y.position.set(v,.1,I),Y.scale.setScalar(.01),s.add(Y),C(Y,T.sph,B(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const te=new st(T.ring,new _n({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));te.rotation.x=-Math.PI/2,te.position.y=.02,te.scale.setScalar(.28),Y.add(te),nr.push({group:Y,x:v,z:I,age:j})},E0=v=>{const I=bn(v.x+Math.sin(v.yaw)*.42,7.05,11.9),j=bn(v.z+Math.cos(v.yaw)*.42,-2.7,3.35);lh(I,j,0),ln.egg(),ir()},T0=v=>{v.watered||v.state!=="growing"||(v.watered=!0,v.waterDrop.visible=!0,v.t=Math.min(v.crop.grow,v.t+v.crop.grow*.3),ir(),Rn(new k(v.x,1,v.z),"💧 ¡Regada!","#8fd3ff",16),ri(new k(v.x,.45,v.z),[9425919,12576511,16777215],8,2),ln.water())},A0=()=>{const v=ke.x+10.3,I=ke.z-6.3,j=Math.hypot(v,I)||1;Ft.state="cast",Ft.t=dt(1.3,2.9),Ft.x=-10.3+v/j*1,Ft.z=6.3+I/j*.72,X.position.set(Ft.x,.07,Ft.z),X.visible=!0,Pe.position.set(Ft.x,.045,Ft.z),Pe.visible=!0,ln.cast(),yn("🎣 Lanzas el anzuelo… espera a que pique",1.8)},R0=()=>{const v=sb();Ft.state="idle",Ft.t=0,X.visible=!1,Pe.visible=!1,vs(v.value),si.fish++,wi.fish++,fl(),Rn(new k(ke.x,1.8,ke.z),`${v.icon} +${v.value} 🪙`,"#ffe36e",23),Rn(new k(ke.x,1.35,ke.z),`${v.name}`,"#ffffff",16,1.3),ri(new k(ke.x,1,ke.z),v.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],v.id==="dorado"?20:12,3),ln.catch(),yn(v.id==="dorado"?`✨ ¡Pez dorado! +${v.value} 🪙`:`¡Has pescado ${v.name.toLowerCase()}! +${v.value} 🪙`,2.2)},C0=()=>{wt.happy=2.2,si.pets++,Rn(new k(wt.x,1.05,wt.z),"❤️","#ff6b81",24),Rn(new k(wt.x,1.35,wt.z),"¡Guau!","#fff8e8",15,1.1),ri(new k(wt.x,.7,wt.z),[16748453,16765404,16777215],9,2.3),ln.pet(),ir()},Cn=(v,I,j=-1/0,Y=1/0)=>typeof v=="number"&&Number.isFinite(v)?bn(v,j,Y):I,$a=()=>{if(!(Jf||Bo||!n.isConnected))try{localStorage.setItem(su,JSON.stringify({v:1,savedAt:Date.now(),coins:An,selected:ms,houseLevel:nn,feedT:Si,goalIndex:xs,worldMinutes:f,isRaining:h,rainTimer:Uo,rainDuration:Ga,rainCheckTimer:Ar,ambientOn:Qi,pantry:{...wi},stats:{...si},player:[ke.x,ke.z,ke.yaw],homeItems:{...Oe},plots:Yt.map(v=>[v.state,v.crop.id,Math.round(v.t*100)/100,v.watered?1:0]),animals:li.map(v=>Math.round(Math.max(0,v.timer)*10)/10),eggs:nr.map(v=>[v.x,v.z,v.age])}))}catch{}},P0=()=>{let v;try{const I=localStorage.getItem(su);if(!I)return!1;const j=JSON.parse(I);if(!j||typeof j!="object")return!1;v=j}catch{return!1}if(!v||v.v!==1)return!1;try{An=Math.round(Cn(v.coins,30,0,1e9)),ms=Math.round(Cn(v.selected,0,0,Vs.length-1)),nn=Math.round(Cn(v.houseLevel,1,1,3)),xs=Math.round(Cn(v.goalIndex,0,0,Lr.length)),Si=Cn(v.feedT,0,0,th),f=Cn(v.worldMinutes,540,0,1e9),h=v.isRaining===!0,Uo=Cn(v.rainTimer,0,0,7200),Ga=Cn(v.rainDuration,0,0,7200),Ar=Cn(v.rainCheckTimer,10,0,10),Qi=v.ambientOn!==!1;const I=v.homeItems;if(I&&typeof I=="object"){const Te=I;for(const Ie of Object.keys(Oe))Oe[Ie]=Te[Ie]===!0}const j=v.pantry;if(j&&typeof j=="object"){const Te=j;for(const Ie of Object.keys(wi))wi[Ie]=Math.round(Cn(Te[Ie],0,0,1e9))}const Y=v.stats;if(Y&&typeof Y=="object"){const Te=Y;for(const Ie of Object.keys(si))si[Ie]=Math.round(Cn(Te[Ie],0,0,1e9))}if(Array.isArray(v.player)){const Te=Cn(v.player[0],ke.x,-13,13),Ie=Cn(v.player[1],ke.z,-11,11);ye(Te,Ie)||(ke.x=Te,ke.z=Ie,ke.yaw=Cn(v.player[2],ke.yaw))}const te=Array.isArray(v.plots)?v.plots:[];for(let Te=0;Te<Yt.length&&Te<te.length;Te++){const Ie=Yt[Te],je=te[Te];if(!Array.isArray(je))continue;const $e=je[0]==="growing"||je[0]==="ready"?je[0]:"empty",yt=Vs.find(ct=>ct.id===je[1]);if($e==="empty"||!yt)continue;Ie.crop=yt,Ie.state=$e,Ie.watered=je[3]===1||je[3]===!0,Ie.t=Cn(je[2],0,0,yt.grow*6);const gt=yt.grow*(Ie.watered?.5:1);Ie.stage=$e==="ready"||Ie.t>=gt?2:Ie.t>=gt*.45?1:0,et(Ie,Ie.stage),Ie.glow.visible=$e==="ready",Ie.waterDrop.visible=Ie.watered&&$e==="growing"}const ae=Array.isArray(v.animals)?v.animals:[];li.forEach((Te,Ie)=>{Te.timer=Cn(ae[Ie],Te.timer,0,600)});const xe=Array.isArray(v.eggs)?v.eggs:[];for(const Te of xe.slice(0,8))Array.isArray(Te)&&lh(Cn(Te[0],9,7.05,11.9),Cn(Te[1],.5,-2.7,3.35),Cn(Te[2],0,0,60));return!0}catch{return!1}},hl=[{key:"bed",label:"Cama de paja",icon:"???",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"??",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"??",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"L?mpara",icon:"??",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"??",cost:120,level:3,x:-2.2,z:1.3}],L0=()=>{let v=null;const I=xe=>{(!v||xe.score<v.score)&&(v=xe)};if(ze){const xe=Math.hypot(ke.x-60,ke.z-62.15);xe<1.2&&I({kind:"exit",plot:null,animal:null,score:xe/1.2});const Te=Math.hypot(ke.x-(60+2.1),ke.z-(60-1.8));Te<1.2&&I({kind:"workbench",plot:null,animal:null,score:Te/1.2+.05});for(const Ie of hl){if(Oe[Ie.key])continue;const je=Math.hypot(ke.x-(60+Ie.x),ke.z-(60+Ie.z));je<1.1&&I({kind:"homeitem",plot:null,animal:null,score:je/1.1+.1,item:Ie.key})}return v}for(const xe of Yt){const Te=Math.max(Math.abs(ke.x-xe.x)-.675,0),Ie=Math.max(Math.abs(ke.z-xe.z)-.675,0),je=Math.hypot(Te,Ie);je<.55&&I({kind:"plot",plot:xe,animal:null,score:je/.55+.2})}const j=Math.hypot(ke.x+6.2,ke.z+3.05);j<1.35&&I({kind:"door",plot:null,animal:null,score:j/1.35+.1});const Y=Math.hypot(ke.x-7.75,ke.z-2.65);Y<1.45&&I({kind:"trough",plot:null,animal:null,score:Y/1.45+.15});const te=Math.hypot(ke.x+10.3,ke.z-6.3);if(Ft.state!=="idle"&&te<3.6)return{kind:"pond",plot:null,animal:null,score:0};te<3.05&&I({kind:"pond",plot:null,animal:null,score:te/3.05*.5+.2});const ae=Math.hypot(ke.x-wt.x,ke.z-wt.z);ae<1.45&&I({kind:"dog",plot:null,animal:null,score:ae/1.45+.12});for(const xe of li){if(xe.kind==="chicken")continue;const Te=xe.kind==="cow"?1.5:1.05,Ie=Math.hypot(ke.x-xe.x,ke.z-xe.z);Ie<Te&&I({kind:xe.kind,plot:null,animal:xe,score:Ie/Te+.15})}return v},I0=()=>{ze=!0,J.visible=!0,ke.x=60,ke.z=60+1.4,ke.yaw=Math.PI,ut(),yn("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},D0=()=>{ze=!1,J.visible=!1,ke.x=-6.2,ke.z=-2.2,ke.yaw=Math.PI,yn("🌿 De vuelta a la granja",1.2)},N0=v=>{const I=hl.find(j=>j.key===v);if(!(!I||Oe[v])){if(nn<I.level){ln.error(),yn(`Necesitas casa nivel ${I.level} para construir esto`,1.8);return}if(An<I.cost){ln.error(),Rr=.5,yn(`Te faltan ${I.cost-An} 🪙 para ${I.label.toLowerCase()}`,1.6);return}vs(-I.cost),Oe[v]=!0,ut(),ri(new k(60+I.x,1,60+I.z),[16767050,16774056,9425770,16224179],16,3),Rn(new k(60+I.x,1.5,60+I.z),`${I.icon} ¡Listo!`,"#ffe36e",22),ln.upgrade(),ir()}},U0=()=>{const v=qa;v&&((v.kind!=="pond"||Ft.state==="idle")&&(ke.act=1),v.kind==="plot"&&v.plot?v.plot.state==="empty"?M0(v.plot):v.plot.state==="ready"?b0(v.plot):v.plot.watered?yn("Esta parcela ya está regada 💧",1.2):T0(v.plot):v.kind==="door"?I0():v.kind==="exit"?D0():v.kind==="workbench"?w0():v.kind==="homeitem"&&v.item?N0(v.item):v.animal?S0(v.animal):v.kind==="trough"?ch():v.kind==="dog"?C0():v.kind==="pond"&&(Ft.state==="idle"?A0():Ft.state==="bite"?R0():yn("Aún no pica… espera un poco 🎣",1.2)))},dl=[];for(let v=0;v<12;v++){const I=new Ln({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),j=new st(T.puff,I);j.visible=!1,j.castShadow=!1,s.add(j),dl.push({m:j,mt:I,v:new k,life:0,max:1})}let pl=0;Qf=P0(),ah(),y.textContent=String(An),ja(),nh(),ih(),fl(),Ka(),Qf&&(yn("💾 Partida recuperada",2.2),Oo=0),o("pagehide",()=>$a()),o("beforeunload",()=>$a()),document.addEventListener("visibilitychange",()=>{document.hidden&&$a()},{signal:a});const ml=new k,Ei=new k,F0=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let uh=1,fh=1;const gl=(v,I,j)=>(ml.set(v,I,j).project(e),{x:(ml.x*.5+.5)*uh,y:(1-(ml.y*.5+.5))*fh}),hh=(v,I,j,Y,te)=>{if(!v)return;if(!te){v.style.display!=="none"&&(v.style.display="none");return}const ae=gl(I,j,Y);v.style.display="block",v.style.transform=`translate(-50%,-100%) translate(${ae.x.toFixed(1)}px,${(ae.y+Math.sin(Bt*4+I)*4).toFixed(1)}px)`};function O0(v){const I=bn(v,0,.05);!No&&r.has("KeyP")&&sh(!gs),r.has("KeyT")&&rh(),r.has("KeyM")&&oh();const j=gs||No,Y=j?0:I*ia[Er];Bt+=Y,f+=Y*1.5,Math.floor(f)!==eh&&(eh=Math.floor(f),ih());const te=.5-.5*Math.cos(f%1440/1440*Vi),ae=ze;ce.intensity=ae?.25:(1.55+.95*te)*(1-.38*ui),z.intensity=ae?1.15:(.85+.45*te)*(1-.22*ui),de.intensity=ae?.15:(.25+.25*te)*(1-.2*ui);const xe=bn(1-te*1.15,0,.55);ae?(s.background=new at(15984328),s.fog=null,z.color.setHSL(.1,.25,.95),z.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof Js||(s.fog=new Js(14676991,28,78)),s.fog.color.setHSL(.58,.35,bn(.9-xe*.55-ui*.12,.18,.92)),s.fog.near=26-ui*6,s.fog.far=78-ui*18,s.background=Se,z.color.setHSL(.58,.25,bn(.92-xe*.45,.25,.95)),z.groundColor.setHSL(.28,.28,bn(.45-xe*.2,.12,.5))),_e.opacity=ae?0:1-ui*.35,_e.transparent=!0,_e.emissiveIntensity=.15+te*.25,_e.color.setHSL(0,0,bn(1-xe*.35,.55,1)),Sr.visible=!ae&&ui>.01;const Te=.1;Uo-=Y;const Ie=10;if(Ar=Ar-Y,Ar<=0&&(Ar=Ie,!h&&Math.random()<Te*(Ie/60))){h=!0,Ga=dt(120,600),Uo=Ga;for(const ct of Yt)ct.state==="growing"&&!ct.watered&&(ct.watered=!0,ct.waterDrop.visible=!0);yn("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos",2.4)}if(h&&Uo<=0&&(h=!1,yn("🌤️ Vuelve a salir el sol",1.8)),ui=ea(ui,h?1:0,2.2,I),Sr.visible=!ze&&ui>.01,ot.intensity=ze?1.4:0,ui>.01&&Y>0){const ct=15*Y;for(let bt=0;bt<ol;bt++){let Wt=Ji[bt*6+1]-ct;Wt<0&&(Wt+=Kf),Ji[bt*6+1]=Wt,Ji[bt*6+4]=Wt-.45}al.needsUpdate=!0}Sr.visible&&(Zf.opacity=.46*ui),y0(I,te),Tr-=I,Tr<=0&&($a(),Tr=20);const je=F0();uh=je.w,fh=je.h;const $e=e.aspect||1,yt=ze?45:40;if(e.fov!==yt&&(e.fov=yt,e.near=.1,e.far=ze?40:160,e.updateProjectionMatrix()),ze)e.position.set(ke.x,1.62,ke.z),e.lookAt(ke.x+Math.sin(ke.yaw)*2.2,1.62-.05,ke.z+Math.cos(ke.yaw)*2.2);else{const ct=bn(13.6/(Math.tan(Xn.degToRad(yt/2))*$e),26,46),bt=Xn.degToRad(50),Wt=2.2+(ke.x-2.2)*.06,Pn=-.8+(ke.z+.8)*.05;e.position.set(Wt,.6+Math.sin(bt)*ct,Pn+Math.cos(bt)*ct),e.lookAt(Wt,.6,Pn)}e.updateMatrixWorld();const gt=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:-1;if(gt>=0&&gt!==ms&&(ms=gt,ja()),j){q.style.display="none",ko="";for(const ct of Yt)ct.frame.visible=!1;qa=null}else{let ct=0,bt=0;(i.has("KeyW")||i.has("ArrowUp"))&&(bt-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(bt+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(ct-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(ct+=1);const Wt=Math.hypot(ct,bt);let Pn=0;if(Wt>0){ct/=Wt,bt/=Wt;const H=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,qe=ke.x,Xt=ke.z,on=ke.x+ct*H*Y;ye(on,ke.z)||(ke.x=on);const Nn=ke.z+bt*H*Y;ye(ke.x,Nn)||(ke.z=Nn),Pn=Math.hypot(ke.x-qe,ke.z-Xt),ke.yaw=ta(ke.yaw,Math.atan2(ct,bt),1-Math.exp(-14*Y))}ke.phase+=Pn*3.2,ke.move=ea(ke.move,Pn>1e-4?1:0,12,Y),ke.act=Math.max(0,ke.act-Y*3.2),ps.position.set(ke.x,0,ke.z),ps.rotation.y=ke.yaw,ps.visible=!ze;const Mn=Math.sin(ke.phase)*.7*ke.move;if(za[0].rotation.x=Mn,za[1].rotation.x=-Mn,Do[0].rotation.x=-Mn*.85,Do[1].rotation.x=Mn*.85,Do[0].rotation.z=.14+Math.sin(Bt*1.8)*.025,Do[1].rotation.z=-.14-Math.sin(Bt*1.8)*.025,$i.position.y=Math.abs(Math.sin(ke.phase))*.055*ke.move+Math.sin(Bt*2)*.006,$i.rotation.x=ke.move*.06,Zi.rotation.y=Math.sin(Bt*.8)*.08*(1-ke.move),Ds){const H=ke.move;if(rl){const qe=rl,Xt=Math.sin(ke.phase),on=ke.act>0?Math.sin(bn(1-ke.act,0,1)*Math.PI):0;qe.hips.position.y=-.44+Math.abs(Xt)*.045*H+Math.sin(Bt*2.2)*.006,qe.hips.rotation.x=H*.08+on*.2,qe.hips.rotation.z=Xt*.04*H,qe.legL.rotation.x=Xt*.72*H,qe.legR.rotation.x=-Xt*.72*H,qe.armL.rotation.x=-Xt*.62*H+Math.sin(Bt*1.7)*.05*(1-H)-on*1.5,qe.armR.rotation.x=Xt*.62*H-Math.sin(Bt*1.7)*.05*(1-H)-on*1.5,qe.armL.rotation.z=-1.2-on*.25,qe.armR.rotation.z=1.2+on*.25,qe.head.rotation.x=-.03*H+Math.sin(Bt*1.3)*.03*(1-H)+on*.22,qe.head.rotation.y=Math.sin(Bt*.8)*.12*(1-H),Ds.position.y=0,Ds.rotation.set(0,0,0)}else Ds.position.y=Math.abs(Math.sin(ke.phase))*.07*H+Math.sin(Bt*2)*.008,Ds.rotation.x=H*.1+Math.sin(ke.phase*2)*.025*H,Ds.rotation.z=Math.sin(ke.phase)*.055*H,Ds.rotation.y=Math.sin(Bt*.8)*.06*(1-H)}{const H=ke.x-wt.x,qe=ke.z-wt.z,Xt=Math.hypot(H,qe);let on=0;if(Xt>1.75){const ts=Math.min(6.4,2.5+(Xt-1.75)*1.9),di=wt.x,Ho=wt.z,dh=wt.x+H/Xt*ts*Y;ye(dh,wt.z)||(wt.x=dh);const ph=wt.z+qe/Xt*ts*Y;ye(wt.x,ph)||(wt.z=ph),on=Math.hypot(wt.x-di,wt.z-Ho),wt.yaw=ta(wt.yaw,Math.atan2(H,qe),1-Math.exp(-10*Y)),wt.phase+=on*4.2}else Xt>.5&&(wt.yaw=ta(wt.yaw,Math.atan2(H,qe),1-Math.exp(-4*Y)));if(Xt>11&&!ye(ke.x,ke.z)){const ts=ke.x-Math.sin(ke.yaw)*1.8,di=ke.z-Math.cos(ke.yaw)*1.8;ye(ts,di)||(wt.x=ts,wt.z=di)}const Nn=on>5e-4||Xt>1.75;wt.happy>0&&(wt.happy=Math.max(0,wt.happy-Y));const Ir=wt.happy>0,sr=Ir?Math.abs(Math.sin(Bt*9))*.22:0;ki.position.set(wt.x,(Nn?Math.abs(Math.sin(wt.phase))*.07:0)+sr,wt.z),ki.rotation.y=wt.yaw+(Ir?Math.sin(Bt*9)*.35:0),Ha.rotation.y=Math.sin(Bt*(Ir?24:Nn?16:7))*(Ir?.7:Nn?.55:.35),Ns.rotation.x=Nn?Math.sin(wt.phase*2)*.08:-.08+Math.sin(Bt*2)*.03,Va&&(Va.rotation.z=Nn?Math.sin(wt.phase)*.06:0,Va.rotation.x=Nn?Math.abs(Math.sin(wt.phase))*.06:Math.sin(Bt*1.6)*.015)}const hi=Math.hypot(ke.x+6.2,ke.z+3.1)<2.5;hn.rotation.y=ea(hn.rotation.y,hi?1.25:0,7,Y),Fo<1&&(Fo=Math.min(1,Fo+Y*2.4),Kt.scale.setScalar(.9+.1*jd(Fo)));for(const H of Yt){if(H.state==="growing"){H.t+=Y;const qe=H.watered,Xt=1+(te-.5)*1,on=qe?H.crop.grow*.5*Xt:H.crop.grow*Xt,Nn=H.t>=on?2:H.t>=on*.45?1:0;Nn!==H.stage&&(H.stage=Nn,et(H,Nn)),H.t>=on&&(H.state="ready",H.glow.visible=!0,Rn(new k(H.x,1.05,H.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(ke.x-H.x,ke.z-H.z)<9&&ln.ready())}H.cropGroup&&(H.pop<1&&(H.pop=Math.min(1,H.pop+Y*4.6)),H.cropGroup.rotation.z=Math.sin(Bt*1.7+H.col*1.3+H.row*.8)*(H.state==="ready"?.04:.022),H.cropGroup.position.y=.16+(H.state==="ready"?Math.sin(Bt*2.6+H.col+H.row)*.02:0),H.cropGroup.scale.setScalar(Math.max(.01,jd(H.pop)))),H.state==="ready"&&(H.glowMat.opacity=.5+.3*Math.sin(Bt*4+H.col+H.row),H.sparkleT-=Y,H.sparkleT<=0&&(H.sparkleT=dt(1.2,2.4),Math.abs(H.x-ke.x)+Math.abs(H.z-ke.z)<11&&Rn(new k(H.x+dt(-.3,.3),1.15,H.z+dt(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const H of li){H.kind==="chicken"?H.timer<=0?nr.length<8?(E0(H),H.timer=dt(11,16)):H.timer=.6:H.timer-=Y:H.eat<=0&&(H.timer=Math.max(0,H.timer-Y));let qe=!1;const Xt=H.slot%5,on=7.02+Xt*.29,Nn=1.92+Xt%2*.12;if(H.eat>0)H.eat-=Y,qe=Vf(H,on,Nn,H.kind==="chicken"?2.7:H.kind==="sheep"?2:H.kind==="pig"?1.25:1.5,Y),qe||(H.yaw=ta(H.yaw,0,1-Math.exp(-8*Y)),H.head.rotation.x=.5+Math.sin(Bt*7+H.slot)*.1);else if(H.wait>0)H.wait-=Y;else if(H.hasTarget)qe=Vf(H,H.tx,H.tz,H.speed,Y),qe||(H.hasTarget=!1,H.wait=dt(1.1,3.2));else{const sr=H.kind==="cow";for(let ts=0;ts<14&&!H.hasTarget;ts++){const di=dt(sr?7.7:7.1,sr?11.3:11.9),Ho=dt(sr?-1.9:-2.6,sr?2.7:3.3);p0(di,Ho)&&Math.hypot(di-H.x,Ho-H.z)>.7&&(H.tx=di,H.tz=Ho,H.hasTarget=!0)}H.hasTarget||(H.wait=.4)}const Ir=qe?Math.abs(Math.sin(H.phase))*(H.kind==="chicken"?.045:H.kind==="cow"?.05:.02):0;if(H.group.position.set(H.x,Ir,H.z),H.group.rotation.y=H.yaw,H.kind==="chicken"?(H.group.rotation.z=qe?Math.sin(H.phase)*.1:0,H.eat<=0&&(H.head.rotation.x=qe?Math.sin(H.phase*2)*.12:Math.max(0,Math.sin(Bt*2.6+H.slot*1.9))**3*.85)):H.kind==="sheep"&&H.fluff?(H.fluff.scale.setScalar(.42+.58*bn(1-H.timer/cl,0,1)),H.head.rotation.x=qe?Math.sin(H.phase*2)*.08:.06*Math.sin(Bt*1.4+H.slot)):(H.tail&&(H.tail.rotation.z=Math.sin(Bt*4.5+H.slot)*.35),H.eat<=0&&(H.head.rotation.x=qe?Math.sin(H.phase*2)*.05:0)),H.glb){const ts=H.eat>0&&Math.hypot(H.x-on,H.z-Nn)<.4?.23+Math.sin(Bt*7+H.slot)*.05:qe?Math.sin(H.phase*2)*.045:Math.sin(Bt*1.3+H.slot)*.015;if(H.glb.rotation.x=ea(H.glb.rotation.x,ts,10,Y),H.kind==="sheep"&&H.glb.scale.setScalar(.84+.16*bn(1-H.timer/cl,0,1)),(H.kind==="cow"||H.kind==="pig")&&(H.glb.rotation.y=Math.sin(Bt*1.1+H.slot)*.04),H.legs){H.gait=ea(H.gait,qe?1:0,9,Y);const di=Math.sin(H.phase*2)*.58*H.gait;H.legs[0].rotation.x=di,H.legs[1].rotation.x=-di,H.legs[2].rotation.x=-di,H.legs[3].rotation.x=di,H.glb.rotation.z=Math.sin(H.phase)*.035*H.gait}}}for(let H=nr.length-1;H>=0;H--){const qe=nr[H];qe.age+=Y,qe.group.scale.setScalar(Math.min(1,.15+qe.age*3.2)*(1+Math.sin(qe.age*5)*.035)),qe.group.position.y=.1+Math.sin(qe.age*3+qe.x)*.015,Math.hypot(ke.x-qe.x,ke.z-qe.z)<.74&&(vs(6),si.animalGoods++,Rn(new k(qe.x,.95,qe.z),"+6 🥚","#ffd84a",18),ri(new k(qe.x,.35,qe.z),[16767050,16774872,16769902],7,2.2),ln.egg(),qe.group.removeFromParent(),nr.splice(H,1))}if(Si>0&&(Si-=Y,Si<=0&&(Si=0,Mi.visible=!0,ir())),Ft.state!=="idle"&&(Math.hypot(ke.x+10.3,ke.z-6.3)>3.7?(Ft.state="idle",Ft.t=0,X.visible=!1,Pe.visible=!1):Ft.state==="cast"?(Ft.t-=Y,Ft.t<=0&&(Ft.state="bite",Ft.t=.95,ln.bite(),Rn(new k(Ft.x,.7,Ft.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Ft.t-=Y,Ft.t<=0&&(Ft.state="idle",X.visible=!1,Pe.visible=!1,yn("Se escapó el pez… 🐟",1.6)))),X.visible){X.position.y=.06+Math.sin(Bt*5.5)*.018+(Ft.state==="bite"?Math.abs(Math.sin(Bt*22))*.07:0);const H=1.5+Math.sin(Bt*(Ft.state==="bite"?12:4.2))*.25;Pe.scale.set(H,H,1),Pe.position.set(Ft.x,.045,Ft.z)}qa=L0(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&U0(),r.has("KeyF")&&ch();let Et="",pn=!1,kn=!1;for(const H of Yt)H.frame.visible=!1;const rn=qa;if(rn)if(rn.kind==="plot"&&rn.plot){const H=rn.plot;if(H.frame.visible=!0,Ei.set(H.x,1.15,H.z),H.state==="empty"){const qe=Vs[ms];An>=qe.cost?Et=`<kbd>E</kbd>Plantar ${qe.icon} ${qe.name}<span class="cost">${qe.cost} 🪙</span>`:(pn=!0,Et=`Sin monedas para ${qe.icon} ${qe.name} (${qe.cost} 🪙)`)}else if(H.state==="growing"){const qe=Math.max(0,H.crop.grow-H.t),Xt=Math.round(bn(H.t/H.crop.grow,0,1)*100);H.watered?(pn=!0,Et=`💧 ${H.crop.icon} ${H.crop.name} · ${Math.ceil(qe)} s<span class="bar"><i style="width:${Xt}%"></i></span>`):Et=`<kbd>E</kbd>Regar ${H.crop.icon} ${H.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${Xt}%"></i></span>`}else Et=`<kbd>E</kbd>Cosechar ${H.crop.icon} ${H.crop.name}<span class="gain">+${H.crop.sell} 🪙</span>`}else if(rn.kind==="door")Ei.set(-6.2,2.8,-2.95),Et="<kbd>E</kbd>Entrar en la casa 🛖";else if(rn.kind==="exit")Ei.set(60,1.1,62.15),Et="<kbd>E</kbd>Salir a la granja 🌿";else if(rn.kind==="workbench"){Ei.set(62.1,1.3,58.2);const H=ul();nn>=3?(pn=!0,Et="🏡 ¡Casa al máximo nivel!"):An>=H?Et=`<kbd>E</kbd>Mejorar casa · nivel ${nn+1}<span class="cost">${H} 🪙</span>`:(pn=!0,Et=`🛠️ Mejorar a nivel ${nn+1} · faltan ${H-An} 🪙`)}else if(rn.kind==="homeitem"&&rn.item){const H=hl.find(qe=>qe.key===rn.item);H&&(Ei.set(60+H.x,1.2,60+H.z),nn<H.level?(pn=!0,Et=`${H.icon} ${H.label} · requiere nivel ${H.level}`):An>=H.cost?Et=`<kbd>E</kbd>Construir ${H.icon} ${H.label}<span class="cost">${H.cost} 🪙</span>`:(pn=!0,Et=`${H.icon} ${H.label} · faltan ${H.cost-An} 🪙`))}else if(rn.kind==="trough")Ei.set(7.75,1.3,2.65),Si<=0?Et='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(pn=!0,Et=`🌾 Comedero listo en ${Math.ceil(Si)} s`);else if(rn.animal){const H=rn.animal;Ei.set(H.x,H.kind==="cow"?2.25:H.kind==="pig"?1.3:1.5,H.z),H.kind==="cow"?H.timer<=0?Et='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':(pn=!0,Et=`🥛 Leche lista en ${Math.ceil(H.timer)} s`):H.kind==="pig"?H.timer<=0?Et='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':(pn=!0,Et=`🐷 Trufa lista en ${Math.ceil(H.timer)} s`):H.timer<=0?Et='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':(pn=!0,Et=`🧶 Lana lista en ${Math.ceil(H.timer)} s`)}else rn.kind==="pond"?(Ei.set(Ft.x,.5,Ft.z),Ft.state==="idle"?Et="<kbd>E</kbd>Pescar en el estanque 🎣":Ft.state==="cast"?(pn=!0,Et="🎣 Esperando que pique…"):(kn=!0,Et="<kbd>E</kbd>¡Tira del anzuelo ahora!")):rn.kind==="dog"&&(Ei.set(wt.x,1.2,wt.z),Et="<kbd>E</kbd>Acariciar a Toby 🐶");if(Et){const H=Et+(pn?"|s":kn?"|a":"|n");H!==ko&&(ko=H,q.innerHTML=Et.replace(/🪙/g,l),q.classList.toggle("soft",pn),q.classList.toggle("alert",kn),q.style.display="flex");const qe=gl(Ei.x,Ei.y,Ei.z);q.style.transform=`translate(-50%,-100%) translate(${qe.x.toFixed(1)}px,${(qe.y-12).toFixed(1)}px)`}else ko!==""&&(ko="",q.style.display="none");for(const H of li)H.bubble&&hh(H.bubble,H.x,H.kind==="cow"?2.85:H.kind==="pig"?1.45:2,H.z,!ze&&H.timer<=0&&H.eat<=0);hh(me,-6.2,nn===1?4.8:6.6,-5.9,!ze&&nn<3&&An>=ul());for(const H of Ye)H.g.position.x=H.baseX+Math.sin(Bt*H.sp+H.phase)*1.6;for(const H of Yf){const qe=Bt*H.sp+H.ph;H.g.position.set(H.cx+Math.cos(qe)*H.r+Math.sin(qe*2.3)*.4,.9+Math.sin(qe*3)*.25,H.cz+Math.sin(qe*1.4)*H.r*.7),H.g.rotation.y=Math.sin(qe)*.6;const Xt=Math.sin(Bt*22+H.ph)*.85;H.w1.rotation.z=Xt,H.w2.rotation.z=-Xt}if(pl-=Y,pl<=0){pl=.5;const H=dl.find(qe=>qe.life<=0);if(H){const qe=-6.2+(nn===1?1.7:1.45),Xt=nn===1?4.52:6.16;H.m.position.set(qe+dt(-.08,.08),Xt,-6-.85),H.v.set(dt(-.18,.26),dt(.75,1.05),dt(-.06,.1)),H.max=H.life=dt(2,2.8),H.m.visible=!0}}for(const H of dl){if(H.life<=0){H.m.visible&&(H.m.visible=!1);continue}H.life-=Y;const qe=bn(1-H.life/H.max,0,1);H.m.position.addScaledVector(H.v,Y),H.m.scale.setScalar(.2+qe*.85),H.mt.opacity=(1-qe)*.62,H.life<=0&&(H.m.visible=!1)}for(const H of Ya){if(H.life<=0)continue;if(H.life-=Y,H.life<=0){H.mesh.visible=!1;continue}H.v.y-=9.5*Y,H.mesh.position.addScaledVector(H.v,Y);const qe=.06;H.mesh.position.y<qe&&(H.mesh.position.y=qe,H.v.y*=-.35,H.v.x*=.6,H.v.z*=.6),H.mesh.rotation.x+=H.spin.x*Y,H.mesh.rotation.y+=H.spin.y*Y,H.mesh.rotation.z+=H.spin.z*Y,H.mesh.scale.setScalar(Math.max(.005,H.mesh.scale.x*(1-Y*.9)))}for(let H=Cr.length-1;H>=0;H--){const qe=Cr[H];if(qe.life-=Y,qe.life<=0){qe.el.remove(),Cr.splice(H,1);continue}qe.pos.y+=qe.vel*Y,qe.vel=Math.max(.25,qe.vel-Y*.9);const Xt=gl(qe.pos.x,qe.pos.y,qe.pos.z),on=1-qe.life/qe.max,Nn=on<.16?.55+on/.16*.6:1.15-Math.min(.15,(on-.16)*.45);qe.el.style.transform=`translate(-50%,-50%) translate(${Xt.x.toFixed(1)}px,${Xt.y.toFixed(1)}px) scale(${Nn.toFixed(3)})`,qe.el.style.opacity=(on>.7?bn((1-on)/.3,0,1):1).toFixed(2)}if(xs<Lr.length&&Lr[xs].done()){const H=xs===Lr.length-1;xs++,nh(),yn(H?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),ln.goal()}}Wa=Math.max(0,Wa-I*3.6),Rr=Math.max(0,Rr-I*2.2),g.style.transform=`scale(${(1+Wa*.16).toFixed(3)}) rotate(${(Math.sin(Bt*55)*Rr*7).toFixed(2)}deg)`,Oo=Math.max(0,Oo-I*2.5),U.style.transform=`translateX(-50%) scale(${(1+Oo*.07).toFixed(3)})`,Xa>0&&(Xa-=I,L.style.opacity=bn(Xa/.35,0,1).toFixed(2))}return{update:O0,state:()=>({coins:An,seed:Vs[ms].id,houseLevel:nn,feedReady:Si<=0,plots:Yt.map(v=>v.state==="empty"?"empty":`${v.crop.id}:${v.state}:${Math.round(bn(v.state==="growing"?v.t/v.crop.grow:1,0,1)*100)}%`),animals:li.map(v=>`${v.kind}:${v.timer<=0?"ready":Math.ceil(v.timer)}`),eggs:nr.length,player:[Number(ke.x.toFixed(2)),Number(ke.z.toFixed(2))],stats:si,goal:xs,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:Ft.state,pantry:{...wi}})}};function ob(s){const e=new Set;s.background instanceof gn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Ui&&e.add(t),t instanceof Ra&&t.skeleton&&e.add(t.skeleton),t instanceof Da&&e.add(t),"geometry"in t&&t.geometry instanceof Jt&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Di){e.add(n);for(const i of Object.values(n))i instanceof gn&&e.add(i);if(n instanceof Tn)for(const{value:i}of Object.values(n.uniforms))i instanceof gn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function ab(s,e,t){const n=new Np;n.background=new at(11458026);const i=new Fn(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(p,g){window.addEventListener(p,y=>{l.isConnected&&!l.hidden&&g(y)},{signal:r.signal})}let f;function h(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(p){console.warn(p)}ob(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const p=new wr(16770493,2.3);p.position.set(4,8,3),n.add(new Ta(15004927,11575703,1.8),p)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:h,failed:!1}}catch(p){throw h(),p}}function cb(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>ab(s,i,n.aspect);let a=o(),c=a;const l=new tt;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function h(){const M=!r();c.hud.hidden!==M&&(c.hud.hidden=M,M&&g());const w=c.scene,R=c.camera;t.background=w.background,t.environment=w.environment,t.fog=w.fog,R.getWorldPosition(n.position),R.getWorldQuaternion(n.quaternion),n.up.copy(R.up),(n.fov!==R.fov||n.zoom!==R.zoom||n.near!==R.near||n.far!==R.far)&&(n.fov=R.fov,n.zoom=R.zoom,n.near=R.near,n.far=R.far,n.updateProjectionMatrix())}function p(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function g(){c.keys.clear(),p()}function y(M){g(),c.scene.removeFromParent(),c.hud.remove(),c=M,l.add(c.scene),i.parentElement.append(c.hud),h()}try{y(a)}catch(M){throw a.dispose(),l.removeFromParent(),M}function m(M){if(M===(c!==a))return;const w=c;y(M?o():a),M||w.dispose(),e.parts.get("game")?.value===A&&e.bridge?.refreshSceneTree()}function d(){const M=c;y(o()),M===a&&(a=c),M.dispose(),e.parts.get("game")?.value===A&&e.bridge?.refreshSceneTree()}function b(M,w){if(!w)return c.keys.delete(M);c.keys.has(M)||(c.keys.add(M),c.pressed.add(M))}function _(M,w){const R=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=M*R,c.pointer.dy+=w*R}function x(M){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const w=i.getBoundingClientRect();!w.width||!w.height||(c.pointer.x=(M.clientX-w.left)*2/w.width-1,c.pointer.y=1-(M.clientY-w.top)*2/w.height)}window.addEventListener("summer:walk",M=>{const w=M.detail;if(!w||w.captured===!1)return g();w.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(w.dx)&&Number.isFinite(w.dy)&&_(w.dx,w.dy),!(typeof w.code!="string"||typeof w.down!="boolean")&&w.code!=="KeyN"&&(w.code==="MouseLeft"&&w.down?c.pressed.add("MouseLeft"):b(w.code,w.down))},{signal:f}),window.addEventListener("keydown",M=>{if(!r()||M.defaultPrevented||M.isComposing||M.metaKey||M.ctrlKey||M.altKey)return;const w=M.target===window?document.activeElement:M.target;if(!(w!==i&&w!==document.body&&w!==document.documentElement)){if(M.code==="Tab"||M.code==="Escape")return g();M.repeat||M.code==="KeyN"||(b(M.code,!0),(M.code==="Space"||M.code.startsWith("Arrow"))&&M.preventDefault())}},{signal:f}),window.addEventListener("keyup",M=>b(M.code,!1),{signal:f}),window.addEventListener("pointerdown",M=>{M.target!==i||M.button!==0||!r()||(x(M),b("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",M=>{M.target!==i||!r()||(x(M),_(M.movementX,M.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",M=>{M.button===0&&b("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",g,{signal:f,capture:!0}),window.addEventListener("blur",g,{signal:f}),window.addEventListener("focusin",M=>{M.target!==i&&g()},{signal:f}),window.addEventListener("summer:restart",d,{signal:f}),window.addEventListener("summer:settings",M=>{M.detail?.typing&&g()},{signal:f}),window.addEventListener("summer:scene",M=>{M.detail||g()},{signal:f}),document.addEventListener("visibilitychange",g,{signal:f});const A={collision:!1,testing:()=>c!==a,setMode:m,restart:d,update(M){c.pressed.has("KeyR")&&d(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(M)}catch(w){throw c.failed=!0,w}finally{p()}h()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(M){M.live!==void 0&&a.api.restore?.(M.live),M.test&&(y(o()),M.run!==void 0&&c.api.restore?.(M.run));for(const w of M.held??[])c.keys.add(w);c.pointer.x=M.x??0,c.pointer.y=M.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return A}const{cos:Xs,sin:Jn,exp:Qr,hypot:Of}=Math,sa=Xn.smoothstep;function o0(s,e){return Of((s+14)/24,(e+20)/13)+.027*Jn(s*.45)*Xs(e*.32)}function lb(s,e){const t=Of(s,e),n=24*Qr(-(((s-51)/34)**2+((e+68)/28)**2))+27*Qr(-(((s+75)/42)**2+((e+82)/36)**2))+12*Qr(-(((s-74)/36)**2+((e+12)/26)**2))+18*Qr(-(((s+57)/28)**2+((e-14)/42)**2))+9*Qr(-(((s+1)/24)**2+((e+99)/17)**2)),i=Jn(s*.083+e*.017)*Xs(e*.098)+.54*Jn(s*.21+e*.056)+.31*Jn(e*.17),r=(.22*Jn(s*.31+e*.19)+.11*Jn(e*.4)+sa(t,18,90)*(4.9+2.4*i)+n)*sa(t,1,9),o=2.55*Qr(-((s/11)**2+((e-1)/6.9)**2)),a=o0(s,e),c=2.9*(1-sa(a,.64,1.13)),l=(5.6+.45*i)*(1-sa(a,.12,.86));return(r+o)*sa(a,.91,1.3)-c-l}function ub(s,e){const t=new tt;t.name="Valley",s.add(t),s.fog=new Js(13097706,26,167);const n=new wr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new Ta(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=lp,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new Pf;function r(ee,T=!0){const ve=i.load("./summer/"+ee+".png");return ve.wrapS=ve.wrapT=os,ve.anisotropy=4,T&&(ve.colorSpace=vn),ve.repeat.set(72,72),ve}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new Ps(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),h=new at,p=ee=>ee*(.4+.6*Math.abs(ee/180));for(let ee=0;ee<u.count;ee++){const T=p(u.getX(ee)),ve=p(u.getZ(ee)),B=lb(T,ve);u.setXYZ(ee,T,B,ve),l.attributes.uv.setXY(ee,T/360,ve/360);const Ue=.5+.23*Jn(T*.34+Jn(ve*.54))+.22*Xs(ve*.41+T*.19)+.1*Jn(T*1.6+ve*.83);h.setRGB(.62+.7*Ue,1.13+.32*Ue,.38+.19*Ue),h.multiplyScalar(.95+.13*Jn(T*.19+Xs(ve*.21))+.12*Jn(ve*.092+T*.14)),h.toArray(f,3*ee)}const g=ee=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(ee)*Math.abs(ee)*256/360/(.2+Math.sqrt(.04+Math.abs(ee)/300)))));function y(ee,T){const ve=g(ee)+g(T)*257,B=(ee-u.getX(ve))/(u.getX(ve+1)-u.getX(ve)),Ue=(T-u.getZ(ve))/(u.getZ(ve+257)-u.getZ(ve));return B+Ue<=1?u.getY(ve)*(1-B-Ue)+u.getY(ve+1)*B+u.getY(ve+257)*Ue:u.getY(ve+258)*(B+Ue-1)+u.getY(ve+1)*(1-Ue)+u.getY(ve+257)*(1-B)}l.setAttribute("color",new an(f,3)),l.computeVertexNormals();const m=new Ln({map:o,roughness:1,vertexColors:!0});m.onBeforeCompile=ee=>{ee.uniforms.reliefMap={value:a},ee.uniforms.rockMap={value:c},ee.vertexShader=`varying vec3 landPos; varying float slope;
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
      `)};const d=new st(l,m);d.receiveShadow=!0,d.name="Meadow",t.add(d);let b=1277;const _=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,x=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],A=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],M=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],w=[[-8,-7,.86],[12,-13,1.2]],R=[];for(let ee=0;ee<135;ee++){const T=_()*Math.PI*2,ve=32+_()*79,B=ve*Jn(T),Ue=ve*Xs(T);if(o0(B,Ue)<1.15||Math.abs(B)<14&&Ue<0)continue;const Be=B>13&&Ue<0||B<-47?A:x;ee<58?Be.push([B,Ue,3+_()*6]):M.push([B,Ue,.5+_()*2.6]),ee%4===0&&w.push([B+2,Ue+1,1.2+_()])}for(const ee of[.41,1.72,2.35,3.81,5.74])for(let T=0;T<12;T++){const ve=ee+_()*.115;R.push([-14+23.4*Xs(ve),-20+12.6*Jn(ve),.4+_()*.67])}const E=Array.from({length:8},(ee,T)=>[Xs(T*Math.PI/8),Jn(T*Math.PI/8)]);function S(ee,T,ve){const B=ee==="rock_c",Ue=ee==="broad_a",Be=ve.max.y-ve.min.y,C=ve.getCenter(new k),Se=new En,z=[],ce=new k;for(const Le of T){if(Le.material.alphaTest)continue;const _e=Le.geometry.attributes.position;for(let Ye=0;Ye<_e.count;Ye++)ce.fromBufferAttribute(_e,Ye).applyMatrix4(Le.matrixWorld),!B&&ce.y<=ve.min.y+.125*Be&&Se.expandByPoint(ce),(B||ce.y<=ve.min.y+Be*(Ue?.36:.155))&&z.push(ce.clone())}Se.isEmpty()?C.y=ve.min.y:(Se.getCenter(C),C.y=Se.min.y);const de=E.map(([Le,_e])=>{let Ye=1/0,ne=-1/0;for(const P of z){const Z=P.x-C.x,le=P.z-C.z;if(!B&&!Ue&&Z*Z+le*le>(.05*Be)**2)continue;const Ee=Z*Le+le*_e;Ye=Math.min(Ye,Ee),ne=Math.max(ne,Ee)}const D=Be*.016;return[Le,_e,Math.min(Ye,-D),Math.max(ne,D)]});return{center:C,outline:de}}const U=new Map,L=(ee,T)=>ee*256+T,N=6;function O(ee){const{x:T,z:ve,r:B}=ee,Ue=B+5;for(let Be=Math.floor((T-Ue)/N);Be<=Math.floor((T+Ue)/N);Be++)for(let C=Math.floor((ve-Ue)/N);C<=Math.floor((ve+Ue)/N);C++){const Se=L(Be,C),z=U.get(Se);z?z.push(ee):U.set(Se,[ee])}}const W=(ee,T)=>U.get(L(Math.floor(ee/N),Math.floor(T/N)));function G(ee,T,ve=-1/0,B){const Ue=W(ee,T);if(!Ue)return!1;for(const Be of Ue){if(ve>=Be.top)continue;const C=ee-Be.x,Se=T-Be.z;if(C*C+Se*Se>(Be.r+.28)**2)continue;let z=!0;for(const[ce,de,Le,_e]of Be.planes){const Ye=C*ce+Se*de;if(Ye<Le-.28||Ye>_e+.28){z=!1;break}}if(z)return!0}return!1}function $(ee,T,ve,B,Ue=!1){const Be=W(ee,T);if(!Be)return!0;for(const{x:C,z:Se,r:z}of Be){const ce=C-ee,de=Se-T;if(Ue){if(ce*ce+de*de<(z+.75)**2)return!1}else if(Math.abs(ce*B-de*ve)<3.2+z&&Math.abs(ce*ve+de*B-.4)<3.1+z)return!1}return!0}const q=[],ie=new k,ue=[];function me(ee){if(!(ie.distanceToSquared(ee)<4)){ie.copy(ee);for(const T of ue)T()}}const Ce=new i0;let Fe=!1;const se=new Set;function ge(ee,T){const ve=T.map(()=>_()*Math.PI*2);Ce.load("./summer/"+ee+".glb",({scene:B})=>{B.updateMatrixWorld(!0);const Ue=[],Be=[],C=new En;if(B.traverse(ne=>{if(!(ne instanceof st))return;const D=ne.material;if(Fe){ne.geometry.dispose(),D.map?.dispose(),D.dispose();return}if(se.add(D),ne.parent?.name==="lod1"||ne.name==="lod1"){Be.push(ne);return}Ue.push(ne),C.expandByObject(ne)}),Fe||C.isEmpty())return;const Se=S(ee,Ue,C),z=T.map(([ne,D,P],Z)=>{const le=P/(C.max.y-C.min.y),Ee=ve[Z],Me=Jn(Ee),ze=Xs(Ee),Oe=ee==="rock_c",ye=ee==="cattails",He=y(ne,D)-P*(Oe?.43:ye?.083:.038),K=new tn;if(K.scale.setScalar(le),K.rotation.y=Ee,K.position.set(ne,He-Se.center.y*le,D),K.translateX(-Se.center.x*le),K.translateZ(-Se.center.z*le),K.updateMatrix(),!ye){const fe=Se.outline.map(([Re,Ne,Xe,X])=>[Re*ze+Ne*Me,Ne*ze-Re*Me,Xe*le,X*le]),V=Re=>Math.max(-fe[Re][2],fe[Re][3]),Q=Of(V(0),V(4)),oe=He+(C.max.y-Se.center.y)*le;if(O({x:ne,z:D,r:Q,top:oe,planes:fe}),Oe||ee==="broad_a"||ee==="fir_c"){const Re=Q+.42;q.push(new En(new k(ne-Re,He-.42,D-Re),new k(ne+Re,oe+.42,D+Re)))}}return K.matrix}),ce=new pt,de=new Uint8Array(T.length);function Le(ne,D){const P=ne.material;P.alphaTest&&(P.alphaTest=.65,P.alphaToCoverage=!1,P.color.setRGB(.46,.66,.31),P.metalness=0,P.roughness=1);const Z=new Ui(ne.geometry,P,T.length);return Z.name=ee,Z.castShadow=Z.receiveShadow=!0,t.add(Z),()=>{Z.count=0;for(let le=0;le<z.length;le++)de[le]===D&&Z.setMatrixAt(Z.count++,ce.multiplyMatrices(z[le],ne.matrixWorld));Z.visible=Z.count>0,Z.instanceMatrix.needsUpdate=!0,Z.computeBoundingSphere()}}const _e=[...Ue.map(ne=>Le(ne,0)),...Be.map(ne=>Le(ne,1))];function Ye(ne=!1){let D=ne;if(Be.length)for(let P=0;P<T.length;P++){const[Z,le,Ee]=T[P],Me=Xn.clamp(Ee*6,24,46)+(de[P]?-3:3),ze=(Z-ie.x)**2+(le-ie.z)**2>Me*Me?1:0;ze!==de[P]&&(de[P]=ze,D=!0)}if(D)for(const P of _e)P()}Ye(!0),Be.length&&ue.push(Ye),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return ge("broad_a",x),ge("fir_c",A),ge("rock_c",M),ge("bush_a",w),ge("cattails",R),{ground:y,blocks:G,clearSite:$,avoidance:q,update:me,dispose(){Fe=!0,s.remove(t),n.shadow.dispose(),t.traverse(ee=>{ee instanceof st&&ee.geometry.dispose(),ee instanceof Ui&&ee.dispose()});for(const ee of se){for(const T of Object.values(ee))T instanceof gn&&T.dispose();ee.dispose()}for(const ee of[m,o,a,c])ee.dispose()}}}function fb(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new Mf(e,256,256,jc);t.wrapS=t.wrapT=os,t.magFilter=t.minFilter=ai,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let h=i-o,p=r-a;h=h*h*(3-2*h),p=p*p*(3-2*p);const g=e[c+u]+h*(e[l+u]-e[c+u]),y=e[c+f]+h*(e[l+f]-e[c+f]);return(g+p*(y-g))/127.5-1}return{tile:t,noise:n}}function hb(s){const n=new Jt,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let h=0;h<896;h++){const p=h*Math.PI*2/896,g=a(p),y=-o(p),m=.86+.14*o(p*3)-c(a(5*p-.42+.46*a(p*9)))*.38,d=1+.21*a(7*p-.6)+.14*a(18*p);for(let b=0;b<=82;b++){const _=175+3.55*b,x=g*_,A=y*_,M=x+s(x*.014,A*.014)*11,w=A+s(A*.011,x*.011)*14;let R=0;for(let G=0,$=.016,q=1;G<5;G++,$*=2.14,q*=.48)R+=(.39-c(s(M*$+3.6*G,w*$+37)))*q;const E=36*d*f(-(((_-246)/45)**2)),S=122*m*f(-(((_-368)/61)**2)),U=u(1,b/10),L=(l(E,S)*(1+R*.41)+R*14)*U-8*(1-U)-48*l(0,1-b*.5),N=h*83+b;if(i[N*3]=x,i[N*3+1]=L,i[N*3+2]=A,b===82)continue;const O=(h+1)%896*83+b,W=(h*82+b)*6;r[W]=N,r[W+1]=O,r[W+2]=O+1,r[W+3]=O+1,r[W+4]=N+1,r[W+5]=N}}return n.setAttribute("position",new an(i,3)),n.setIndex(new an(r,1)),n.computeVertexNormals(),n}const db=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,a0=`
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
`,pb=a0+`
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
`,mb=a0+`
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
`;function gb(s){const{tile:e,noise:t}=fb(),n={value:0};function i(a){return new Tn({uniforms:{field:{value:e},time:n},vertexShader:db,fragmentShader:a})}const r=new st(new Ao(900,36,18),i(pb));r.material.side=Qn,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new st(hb(t),i(mb));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const gr=-.75;function xb(s,e,t){const n=new Fn,i=new Qs(640,384,{type:e.extensions.has("EXT_color_buffer_float")?Eo:as}),r=new pt,o={value:0},a={value:new k(0,0,-100)},c={value:0},l=new Tn({uniforms:{glitterTint:{value:new at(16777215)},lakeTint:{value:new at(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:xi,forceSinglePass:!0,vertexShader:`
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
    `}),u=new st(new Ps(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,gr,-20),s.add(u);const f=vb(s,o,a),h=new k;let p=!1,g=-1;const y=new pt,m=new k,d=new k,b=new pt,_=new En().setFromObject(u),x=new pt,A=new Ws,M=new Ot,w=new Ot,R=new k,E=new k(0,1,0),S=new Kc;let U=-1/0;function L(N){o.value=N,t.updateWorldMatrix(!0,!1);const O=h.x,W=h.z;h.setFromMatrixPosition(t.matrixWorld);const G=Math.max(.001,N-g),$=Math.hypot(h.x-O,h.z-W)/G,q=gr-h.y,ie=u.visible&&Math.abs(h.x+14)<28&&Math.abs(h.z+20)<17,ue=ie&&q>0;ie&&p!==ue&&g>=0&&$<30&&a.value.set(h.x,h.z,N);const me=ie&&q>-.56&&q<.7&&$<30;if(c.value=Xn.damp(c.value,me?Math.min($*.42,1):0,4,G),g=N,p=ue,f.update(ue?q:0),!u.visible||ue){U=-1/0;return}const Ce=t.matrixWorld,Fe=t.projectionMatrix;if(N>=U&&!e.shadowMap.needsUpdate&&x.equals(Fe)){const ve=N-U;if(ve<.2&&y.equals(Ce)||ve<1/30-.001&&h.distanceToSquared(m)<1&&R.setFromMatrixColumn(Ce,2).dot(d)>.993)return}if(S.setFromProjectionMatrix(b.multiplyMatrices(Fe,t.matrixWorldInverse)),!S.intersectsBox(_))return;n.position.copy(h),n.position.y=2*gr-n.position.y,n.up.setFromMatrixColumn(Ce,1).reflect(E).negate(),R.setFromMatrixColumn(Ce,2).negate().reflect(E),n.lookAt(R.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(Fe),A.set(E,-gr).applyMatrix4(n.matrixWorldInverse),M.set(A.normal.x,A.normal.y,A.normal.z,A.constant),w.set(Math.sign(M.x),Math.sign(M.y),1,1).applyMatrix4(t.projectionMatrixInverse);const se=M.dot(w);if(se<=1e-4)return;M.multiplyScalar(2/se);const ge=n.projectionMatrix.elements;ge[2]=M.x,ge[6]=M.y,ge[10]=M.z+1,ge[14]=M.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const ee=e.getRenderTarget(),T=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),y.copy(Ce),x.copy(Fe),m.copy(h),d.setFromMatrixColumn(Ce,2),r.multiplyMatrices(Fe,n.matrixWorldInverse),U=N}finally{e.setRenderTarget(ee),e.shadowMap.autoUpdate=T,u.visible=!0}}return{level:gr,update:L,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function vb(s,e,t){const n=new tt;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:gr}},transparent:!0,depthWrite:!1,blending:va},o=new Js(1669245,.2,20);o.name="Water";const a=new at(1669245),c=new at(405582);let l=null;const u=new Tn({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `});let f;const h=new Tn({...r,vertexShader:`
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
    `}),p=new Ui(new Ni(.48,1.05,10,12,1,!0),h,48);let g=145;const y=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,m=new pt;for(let M=0;M<p.count;M++){const w=y()*Math.PI*2,R=Math.sqrt(y()),E=.25+y()*1.25;p.setMatrixAt(M,m.makeScale(E,1,E).setPosition(-15+22*R*Math.cos(w),gr-5,-23+12*R*Math.sin(w)))}p.frustumCulled=!1,n.add(p);const d=new Jt,b=new Float32Array(720*3);for(let M=0;M<b.length;M++)b[M]=y();d.setAttribute("position",new an(b,3));const _=new Tn({...r,vertexShader:`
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
    `}),x=new Ef(d,_);x.frustumCulled=!1,n.add(x);function A(M){if(M<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,M/7.2)),o.far=Math.max(10,20-M*1.65),n.visible=!0;const w=s.getObjectByName("Meadow");w instanceof st?(f||(f=new st(w.geometry,u),n.add(f)),f.geometry=w.geometry,f.visible=w.visible):f&&(f.visible=!1)}return{update:A,dispose(){A(0),n.removeFromParent(),p.dispose(),p.geometry.dispose(),d.dispose();for(const M of[u,h,_])M.dispose()}}}const So=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},$d={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},_b=Xn.clamp,Zd=s=>s.toFixed(2)+"s";function yb(s,e,t,n,i,r){const o=new tt;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new Pa(.24),c=new La(.95,1,48).rotateX(-Math.PI/2),l=new _n({color:16772523,toneMapped:!1}),u=new _n({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:xi}),f=document.createElement("canvas");f.width=f.height=64;const h=f.getContext("2d"),p=h.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,245,187,.95)"),p.addColorStop(.27,"rgba(255,188,88,.63)"),p.addColorStop(1,"rgba(255,145,40,0)"),h.fillStyle=p,h.fillRect(0,0,64,64);const g=new Ju(f);g.colorSpace=vn;const y=new Up({map:g,depthWrite:!1,blending:va,toneMapped:!1}),m=[1,.52].map(ce=>{const de=new tt,Le=new st(a,l);Le.scale.set(ce,ce*1.48,ce);const _e=new mg(y),Ye=new st(c,u);return Ye.position.y=.07,Ye.visible=ce===1,de.add(Le,_e,Ye),de.visible=!1,o.add(de),{beacon:de,jewel:Le,glow:_e,ring:Ye,size:ce}}),d=new st(a,l);d.scale.set(.7,1.15,.7),d.visible=!1,o.add(d);const b=new Ui(a,l,14),_=new tn;b.frustumCulled=!1,b.visible=!1,o.add(b);let x=1;function A(ce){if(b.visible){if(x+=ce,x>=.64){b.visible=!1;return}for(let de=0;de<b.count;de++){const Le=de*2.4,_e=(.36+2.2*x)*(.86+.26*Math.sin(de));_.position.set(Math.cos(Le)*_e,.85+x*(3.4+Math.sin(de*5))-7*x*x,Math.sin(Le)*_e),_.rotation.set(x*5,Le,x*3),_.scale.setScalar((.64-x)*.46),_.updateMatrix(),b.setMatrixAt(de,_.matrix)}b.instanceMatrix.needsUpdate=!0}}const M=document.createElement("div");M.hidden=!0,M.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(M);function w(ce,de="#ffe3a4"){M.hidden!==!ce&&(M.hidden=!ce),M.textContent!==ce&&(M.textContent=ce),M.dataset.accent!==de&&(M.dataset.accent=de,M.style.color=de)}let R="ready",E="sprint",S=!0,U=34,L=U,N=0,O=0,W=0,G=0,$=0,q=!1,ie=0,ue=!1,me=0;const Ce=()=>"summer.rowing.v1."+E;function Fe(){try{const ce=Number(So.getItem(Ce()));ie=ce>0&&ce<=120?ce:0}catch{ie=0}}Fe();function se(){R==="rowing"&&i?.finishChallenge(),R="ready",L=U,O=N=G=W=$=me=0,q=ue=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),m.forEach(ce=>{ce.beacon.visible=!1}),b.visible=d.visible=!1,M.hidden=!0}function ge(ce){const de=ce&&typeof ce=="object"?ce:void 0,Le=de?.route==="slalom"||de?.route==="circuit"?de.route:"sprint",_e=de?.seconds,Ye=typeof _e=="number"&&Number.isFinite(_e)?_b(_e,3,120):34;(E!==Le||S!==(ce!==!1))&&(E=Le,S=ce!==!1,se(),Fe()),Ye!==U&&(L=Math.max(0,L+Ye-U),U=Ye)}function ee(){R="rowing",e.setAttribute("data-rowing",""),O=N=W=0,L=U,n.setSparkBoost(0),i?.startChallenge()}function T(ce){const de=r?.location();return S&&!!de&&n.available()&&!n.isAboard()&&!n.canBoard(ce)&&ce.y>=t-.3&&ce.distanceToSquared(de)<=3.5**2}function ve(ce){return R==="rowing"||!T(ce)?!1:(ee(),$=3,!0)}function B(ce){if(R=ce,e.removeAttribute("data-rowing"),G=6,i?.finishChallenge(),q=ce==="success"&&N>0&&(!ie||N<ie),q){ie=N;try{So.setItem(Ce(),String(ie))}catch{}}ce==="timeout"&&n.setSparkBoost(0)}const Ue=new AbortController,{signal:Be}=Ue;function C(){if(!(!S||!n.available()||!n.isAboard())){if(!n.relaunch()){me=2;return}se()}}window.addEventListener("summer:restart",se,{signal:Be}),window.addEventListener("keydown",ce=>{ce.code!=="KeyR"||ce.repeat||ce.isComposing||ce.ctrlKey||ce.altKey||ce.metaKey||ce.defaultPrevented||ce.target instanceof HTMLElement&&ce.target.matches("input,textarea,[contenteditable=true]")||C()},{signal:Be}),window.addEventListener("summer:walk",ce=>{const de=ce.detail;de?.code==="KeyR"&&de.down&&de.captured!==!1&&C()},{signal:Be});function Se(ce,de,Le,_e,Ye){if(ge(Ye),!S)return;const ne=n.isAboard(),D=n.available()&&!document.hidden;ne&&!ue&&($=4),e.hasAttribute("data-rowing")!==(R==="rowing")&&e.toggleAttribute("data-rowing",R==="rowing"),ue=ne,R==="rowing"&&i?.syncChallenge?.(1-L/U);const P=!!Ye&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),Z=D?de:0,le=D&&T(_e),Ee=r?.location(),Me=!ne&&(R==="rowing"||P),ze=Me||!Ee;d.visible=!ne&&!n.canBoard(_e)&&(Me||D&&(!!Ee||_e.z<-3)),d.visible&&(ze?d.position.fromArray(n.state().position):d.position.copy(Ee),d.position.y+=(ze?1.36:2.15)+.12*Math.sin(ce*3),d.rotation.y=ce*2);const Oe=$d[E],ye=Oe[O];if($=Math.max(0,$-Z),me=Math.max(0,me-Z),W=Math.max(0,W-Z),R==="rowing"&&(L=Math.max(0,L-Z),O>0&&(N+=Z),L||B("timeout")),D&&ne&&ye&&(R==="ready"||R==="rowing")&&Math.hypot(_e.x-ye[0],_e.z-ye[1])<1.55){R==="ready"&&ee(),O++,W=.75,n.setSparkBoost(Math.min(O,4)*.75);const He=O===Oe.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:O,final:He}})),b.position.set(ye[0],t,ye[1]),b.visible=!0,x=0,He&&B("success")}if(A(de),m.forEach(({beacon:He,jewel:K,glow:fe,ring:V,size:Q},oe)=>{const Re=Oe[O+oe];if(He.visible=!!Re&&(R==="ready"&&(ne||P)||R==="rowing"),!He.visible)return;He.position.set(Re[0],t,Re[1]);const Ne=Math.sin(ce*4+oe*1.5);K.position.y=fe.position.y=1.12+.16*Ne,K.rotation.set(.23*Math.sin(ce),ce*2,0),fe.scale.setScalar((2.3+.25*Ne)*Q),V.scale.setScalar(1.39+.13*Ne)}),!D){M.hidden=!0;return}if(me)return w("Clear the launch spot to retry","#ffc1a5");if(R==="success"||R==="timeout")if(G-=de,G<=0)se();else{const He=ne?"   ·   R to retry":le?"   ·   E to retry":"";return R==="timeout"?w("Time’s up"+He,"#ffc1a5"):w((q?"Personal best   ":"Finished   ")+Zd(N)+He,"#baffcf")}if(R==="rowing"){let He="";if(!ne)He=n.canBoard(_e)?"":"Reach the boat";else{const[K,fe]=Oe[O],V=n.state().heading,Q=Math.atan2(_e.x-K,_e.z-fe)-V,oe=Math.atan2(Math.sin(Q),Math.cos(Q));He=Math.abs(oe)>.51?oe>0?"← Left":"Right →":W?"Boost":""}return w([O+" / "+Oe.length,Math.ceil(L)+"s",He].filter(Boolean).join("   ·   "),L<=6?"#ffc1a5":"#ffe3a4")}if(le)return w("E   ·   Start the rowing challenge");if(ne&&$)return w("Row through the gold spark"+(ie?"   ·   Best "+Zd(ie):""));w("")}function z(){return{phase:R,route:E,seconds:U,remaining:L,elapsed:N,collected:O,feedback:W,resultTime:G,showIntro:$,wasAboard:ue,record:q}}return{collision:!1,talk:ve,update:Se,reset:se,snapshot:z,state:()=>({phase:R,route:E,enabled:S,collected:O,total:$d[E].length,remaining:L,elapsed:N,best:ie}),restore(ce){R=ce.phase,E=ce.route??"sprint",U=ce.seconds??34,L=ce.remaining??U,N=ce.elapsed??0,O=ce.collected,W=ce.feedback,G=ce.resultTime,$=ce.showIntro,ue=ce.wasAboard??n.isAboard(),q=ce.record??!1,Fe(),b.visible=d.visible=!1,m.forEach(de=>{de.beacon.visible=!1}),e.toggleAttribute("data-rowing",R==="rowing"),R==="rowing"?(i?.syncChallenge?.(1-L/U),n.setSparkBoost(Math.min(O,4)*.75)):i?.finishChallenge()},dispose(){Ue.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),M.remove(),b.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),y.dispose(),g.dispose()}}}const kf={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},ru=["base","walls","wood","roof"],Mb=new Pf;function bb(s){const[e,t,n]=kf[s],i=new Ot(1,1,1,0),r=new at(t);let o=2;function a(u){const f=Mb.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=vn),f.wrapS=f.wrapT=os,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const Jd=new Map;function Aa(s){const e=Jd.get(s)??bb(s);return Jd.set(s,e),e}function wb(s,e=16777215){const t=Aa(s),n=new Ln({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new Ke(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Tt.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const Bc={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function Sb(){Bc.cottage.forEach(Aa);const s=setTimeout(()=>Object.keys(kf).forEach(Aa),1200);return()=>clearTimeout(s)}const ou=new WeakMap;function Eb(s,e="cottage",t,n){const r=(Object.hasOwn(Bc,e)?Bc[e]:Bc.cottage).map((c,l)=>{const u=t?.[ru[l]];return Aa(u&&Object.hasOwn(kf,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=ou.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new at)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[ru[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new Ot(c.roughness,c.metal,c.relief,u))}),!ou.has(s)&&(ou.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";ru.forEach((h,p)=>{l+=`uniform sampler2D base${p}, relief${p};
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
      `)})}const ra=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function Tb(s,e,t,n,i){const r=new tt;r.name="Rowboat";const o=new k(1.9,e,-12.6),a=1.25;for(let K=0;K<10&&!_e(o.x,o.z,a,!0);K++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=Aa("planks"),u=new Ln({map:c,color:2262916,roughness:.7}),f=new Ln({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),h=new Ln({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),p=new Ln({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),g=new Ln({color:"#e1cc9b",map:c,roughness:.75}),y=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],m=[];for(const[K,fe,V,Q]of y)for(const[oe,Re]of ra)m.push(oe*K,V+Q*(Math.abs(Re)/1.86)**2,Re*fe);const d=new Jt,b=[],_=[],x=ra.length,A=[0];for(let K=0;K<x;K++){const[fe,V]=ra[K],[Q,oe]=ra[(K+1)%x];A.push(A[K]+Math.hypot(Q-fe,oe-V))}const M=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[K,fe]of[0,0,4,0,1,1,1,2].entries()){const V=b.length;for(let Q=0;Q<x;Q++){const oe=K*x+Q,Re=K*x+(Q+1)%x;b.push(oe,oe+x,Re+x,oe,Re+x,Re);const Ne=4*A[Q]/A[x],Xe=4*A[Q+1]/A[x],X=M[K],Pe=M[K+1];_.push(Ne,X,Ne,Pe,Xe,Pe,Ne,X,Xe,Pe,Xe,X)}d.addGroup(V,b.length-V,fe)}for(const[K,fe,V]of[[0,-.3,0],[y.length-1,.105,3]]){const Q=m.length/3;m.push(0,fe,0);const oe=b.length;for(let Re=0;Re<x;Re++){const Ne=K*x+Re,Xe=K*x+(Re+1)%x;K===0?b.push(Q,Ne,Xe):b.push(Q,Xe,Ne)}for(const Re of b.slice(oe))_.push(m[3*Re+2]/1.9,m[3*Re]/.42);d.addGroup(oe,b.length-oe,V)}d.setAttribute("position",new kt(m,3)),d.setIndex(b),d.computeVertexNormals();const w=d.toNonIndexed();w.setAttribute("uv",new kt(_,2));const R=[u,f,h,p,g],E=new st(w,R);E.name="Painted hull",r.add(E);const S=[];function U(K,fe,V,Q,oe,Re,Ne,Xe=r){const X=new Ls(oe,Re,Ne),{position:Pe,normal:pe,uv:Ae}=X.attributes,Ve=oe>Ne;for(let rt=0;rt<Pe.count;rt++){const Mt=Ve?Pe.getX(rt):Pe.getZ(rt),Ht=Ve?Pe.getZ(rt):Pe.getX(rt),St=Pe.getY(rt),mt=Math.abs(Ve?pe.getX(rt):pe.getZ(rt))>.5,Lt=Math.abs(pe.getY(rt))<.5;Ae.setXY(rt,(mt?Ht:Mt)/1.8+fe*1.7+Q*.48,(Lt?St+Ht:Ht)/.37+fe*2.1+Q*.65)}S.push(X);const Ge=new st(X,K);Ge.position.set(fe,V,Q),Xe.add(Ge)}for(const[K,fe,V]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])U(h,0,.245,K,fe,.045,V*.65),U(p,0,.3,K,fe,.074,V);for(const[K,fe]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])U(f,K,.12,-.015,.148,.033,fe);const L=new Qc;L.moveTo(.68,-.027),L.lineTo(.91,-.081),L.quadraticCurveTo(1.35,-.13,1.43,-.089),L.quadraticCurveTo(1.48,0,1.43,.089),L.quadraticCurveTo(1.35,.13,.91,.081),L.lineTo(.68,.027),L.closePath();const N=new Ca(L,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),O=new Ni(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const K of[N,O]){const{position:fe,uv:V}=K.attributes;for(let Q=0;Q<fe.count;Q++)V.setXY(Q,fe.getX(Q)/1.8+.22,K===O?V.getX(Q)*.32:fe.getZ(Q)/.37+.25)}const W=[-1,1].map(K=>{const fe=new tt;fe.name="Oar",fe.rotation.order="YXZ";const V=new st(O,h);return V.position.x=.12,fe.add(V,new st(N,f)),r.add(fe),U(h,K*.755,.451,.09,.087,.052,.17),{pivot:fe,side:K}}),G=new AbortController,{signal:$}=G,q=document.createElement("div");q.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",q.hidden=!0,t.append(q),s.add(r);let ie="";function ue(K){if(K!==ie&&(ie=K,q.hidden=!K,!!K)){q.style.bottom=me?"10px":"54px",q.replaceChildren();for(const fe of K.split("|")){const[V,Q]=fe.split(":"),oe=document.createElement("kbd");oe.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",q.childNodes.length&&(oe.style.marginLeft="12px"),oe.textContent=V,q.append(oe,Q)}}}let me=!1,Ce=0,Fe=0,se=0,ge=0,ee=0,T=!1,ve=!1,B=!1,Ue=!1,Be=0,C=0;const Se=()=>T&&!ve&&!B&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",K=>{const fe=K.detail;ve=!!fe?.underwater,B=!!fe?.flying},{signal:$});function z(K){return!me&&!B&&!ve&&Math.hypot(K.x-r.position.x,K.z-r.position.z)<=2.85&&Math.abs(K.y-e)<1.65}function ce(K,fe){const V=K-r.position.x,Q=fe-r.position.z;if(V*V+Q*Q>5)return!1;const oe=Math.cos(r.rotation.y),Re=Math.sin(r.rotation.y),Ne=V*oe-Q*Re,Xe=V*Re+Q*oe,X=Xe-Xn.clamp(Xe,-1.02,.72);return Ne*Ne+X*X<1.07*1.07}const de=new k;function Le(K){if(!me)return!1;let fe=!1,V=!1;e:for(let Q=1.32;Q<2.85;Q+=.24)for(let oe=0;oe<18;oe++){const Re=r.rotation.y+oe*Math.PI/9,Ne=r.position.x+Math.cos(Re)*Q,Xe=r.position.z-Math.sin(Re)*Q,X=n(Ne,Xe);if(!(ce(Ne,Xe)||X>e+1.1||i(Ne,Xe,Math.max(X,e-1.3),1.62))){if(X>=e){K.set(Ne,X,Xe),V=!0;break e}fe||(de.set(Ne,Math.max(X,e-1.3),Xe),fe=!0)}}return!V&&!fe?!1:(V||K.copy(de),me=!1,t.removeAttribute("data-riding"),Ce=Fe=ge=ee=0,!0)}function _e(K,fe,V,Q=!1){const oe=Math.sin(V),Re=Math.cos(V);for(const[Ne,Xe]of ra){const X=K+.8*(Ne*Re+Xe*oe),Pe=fe+.8*(Xe*Re-Ne*oe);if(n(X,Pe)>=e-.23||!Q&&i(X,Pe,e-.3,1.6))return!1}return!0}function Ye(K){const{position:fe,interact:V,throttle:Q,steer:oe,dt:Re}=K;if(T=K.active,Ue=z(fe),V&&Se()){if(Ue)me=!0,t.setAttribute("data-riding","");else if(me){if(Le(fe))return;Be=2}}if(me){if(Se()){ee=oe,ge=Xn.damp(ge,Math.max(Math.abs(Q),Math.abs(oe)*.7),6,Re);const Ne=(5.4+.55*Fe)*ge,Xe=se;se+=Re*(Q<0?-1:1)*Ne;const X=oe?Math.PI:2*Math.PI;ge>.28&&Math.floor(Xe/X)!==Math.floor(se/X)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:ge})),Ce=Xn.damp(Ce,Q*(Q<0?2.05:3.8+Fe),2.2,Re);const Pe=r.rotation.y-oe*(1.1+Math.abs(Ce)*.14)*Re,pe=r.position.x-Math.sin(Pe)*Ce*Re,Ae=r.position.z-Math.cos(Pe)*Ce*Re;(Math.abs(Ce)>.002||oe)&&(_e(pe,Ae,Pe)?(r.position.x=pe,r.position.z=Ae,r.rotation.y=Pe,C=0):(Q>0&&(C=1.25),Ce=0,oe&&_e(r.position.x,r.position.z,Pe)&&(r.rotation.y=Pe)))}else Ce=ee=ge=0;return Be=Math.max(0,Be-Re),C=Math.max(0,C-Re),fe.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const ne=new La(.84,1,18).rotateX(-Math.PI/2),D=new _n({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),P=new Ui(ne,D,40);P.frustumCulled=!1,P.count=0,s.add(P);const Z=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),le=new tn;let Ee=0,Me=0,ze=0;function Oe(K){const fe=Xn.clamp(K-ze,0,.1);if(ze=K,me&&ge>.15&&K-Me>.064){Me=K;const Q=Math.sin(r.rotation.y),oe=Math.cos(r.rotation.y);for(const{pivot:Re,side:Ne}of W){const Xe=Re.rotation.z<-.29,X=Ne*(Xe?1.94:.61),Pe=Xe?-.32*Math.sin(se):1.3,pe=Z[Ee++%Z.length];pe.x=r.position.x+X*oe+Pe*Q,pe.z=r.position.z-X*Q+Pe*oe,pe.dx=oe*Ne*.38+Q*Ce*.12,pe.dz=-Q*Ne*.38+oe*Ce*.12,pe.age=0}}let V=0;for(const Q of Z){if(Q.age>=1.2)continue;Q.age+=fe;const oe=Math.min(1,Q.age/1.2);le.position.set(Q.x+Q.dx*oe,e+.045,Q.z+Q.dz*oe),le.scale.setScalar((.055+oe*.72)*(1-oe)),le.updateMatrix(),P.setMatrixAt(V++,le.matrix)}P.count=V,P.visible=V>0,V&&(P.instanceMatrix.needsUpdate=!0)}function ye(){me=Ue=!1,r.position.copy(o),r.rotation.y=a,Ce=Fe=ge=se=ee=Be=C=0;for(const K of Z)K.age=2;P.count=0,P.visible=!1,t.removeAttribute("data-riding"),ue("")}function He(){if(!me||!Se())return!1;const K=Math.sin(a),fe=Math.cos(a);for(let V=0;V<=8;V++){const Q=o.x-V*.45*K,oe=o.z-V*.45*fe;if(_e(Q,oe,a))return ye(),r.position.set(Q,e,oe),me=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",ye,{signal:$}),{control:Ye,canBoard:z,disembark:Le,reset:ye,available:Se,relaunch:He,blocks:(K,fe,V=e,Q=1.62)=>!me&&V+Q>e-.49&&V<e+.58&&ce(K,fe),isAboard:()=>me,setSparkBoost(K){Fe=K},snapshot:()=>({aboard:me,position:r.position.clone(),heading:r.rotation.y,speed:Ce,stroke:se,effort:ge,steer:ee,sparkBoost:Fe,underwater:ve,flying:B}),restore(K){for(const fe of Z)fe.age=2;P.count=0,P.visible=!1,Be=C=0,r.position.copy(K.position),r.rotation.y=K.heading,t.toggleAttribute("data-riding",K.aboard),{aboard:me,speed:Ce,stroke:se,effort:ge,steer:ee,sparkBoost:Fe=0,underwater:ve=!1,flying:B=!1}=K},state:()=>({aboard:me,position:r.position.toArray(),heading:r.rotation.y}),update(K,fe=!1){t.hasAttribute("data-riding")!==me&&t.toggleAttribute("data-riding",me),Se()?ue(me?Be?"S:Back into open water":C?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(fe||t.clientWidth<410?"":"|Tab:Chat"):Ue?"E:Board rowboat":""):ue(""),r.position.y=e+.025*Math.sin(K*1.35),r.rotation.x=.017*Math.sin(K*1.1+.4),r.rotation.z=.024*Math.sin(K*1.48)-(me?ee*ge*.022:0);for(const{pivot:V,side:Q}of W)if(me){const oe=se+(Q*ee>0?Math.PI:0);V.position.set(Q*.766,.47,.09),V.rotation.y=(Q<0?Math.PI:0)+Q*Math.sin(oe)*ge*.58,V.rotation.z=-.14-Math.cos(oe)*ge*.3}else V.position.set(Q*.415,.378,.61),V.rotation.y=Math.PI/2,V.rotation.z=0;Oe(K)},dispose(){G.abort(),t.removeAttribute("data-riding"),s.remove(r,P),ne.dispose(),D.dispose(),P.dispose(),d.dispose(),q.remove(),w.dispose();for(const K of S)K.dispose();N.dispose(),O.dispose();for(const K of R)K.dispose()}}}const Ab=`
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
`,Rb=`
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
`;function Cb(s,e){const t={value:0},n=new Tn({vertexShader:Ab,fragmentShader:Rb,side:xi,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,h=r()*2*Math.PI,p=Math.cos(h)*f,g=Math.sin(h)*f,y=r(),m=2+Math.floor(r()*6);for(let d=0;d<m;d++){const b=p+r()-.5,_=g+r()-.5,x=e(b,_);x<-.15||Math.hypot(e(b+.2,_)-x,e(b,_+.2)-x)>.095||o.push(b,x-.06,_,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?y:r())}}const a=new _1;a.setAttribute("position",new kt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new L1(new Float32Array(o),8);a.setAttribute("root",new Mr(c,4,0)),a.setAttribute("tilt",new Mr(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new Yi(new k,35);const l=new st(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const Pc=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],Pb=`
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
`,Lb=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function Ib(s,e){const t=e.parentElement,n=new AbortController,i=new Ot(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function h(A,M,w){const R=s.getObjectByName(A);if(!(R instanceof st)||r.has(R))return;const E=R.material;if(!(E instanceof Tn))return;const S=E.fragmentShader,U="#include <colorspace_fragment>";if(!S.includes(w)||!S.includes(U))return;E.uniforms.summerSky={value:i};const L=`uniform vec4 summerSky;
`+S.replace(U,M+`
`+U);E.fragmentShader=L,E.needsUpdate=!0,r.set(R,()=>{E.fragmentShader===L&&(E.fragmentShader=S,delete E.uniforms.summerSky,E.needsUpdate=!0)})}function p(){for(const[A,M]of r)A.parent||(M(),r.delete(A));h("Clouds",Pb,"float cover = smoothstep"),h("High country",Lb,"vec3 mist = mix"),h("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function g(){const A=s.getObjectByName("Valley"),M=A?.children.find(E=>E instanceof wr),w=A?.children.find(E=>E instanceof Ta);if(!(M instanceof wr&&w instanceof Ta))return;const R={lamp:M.color.clone(),power:M.intensity,high:w.color.clone(),low:w.groundColor.clone(),fill:w.intensity};return{group:A,apply(E){const S=Pc[E],U=S.id==="day"?R:S;M.color.set(U.lamp),M.intensity=U.power,w.color.set(U.high),w.groundColor.set(U.low),w.intensity=U.fill}}}let y,m,d;function b(A){if(f&&(p(),y?.group?.parent||(y=g())),s.fog instanceof Js&&s.fog.name!=="Water"&&s.fog!==m&&(m=s.fog,d={fog:m.color.clone(),near:m.near,far:m.far},c=-1),c===A)return;const M=Pc[A];y?.apply(A);const w=M.id==="day"?d:M;m&&w&&(m.color.set(w.fog),m.near=w.near,m.far=w.far);const R=s.getObjectByName("Lake");if(R instanceof st&&R.material instanceof Tn){const E=R.material.uniforms;E.glitterTint?.value.set(M.glitter),E.lakeTint?.value.set(M.water)}i.set(0,0,0,0).setComponent(A,1),c=A}function _(){}const x=A=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(A.child.name)&&(f=!0)};return s.addEventListener("childadded",x),s.addEventListener("childremoved",x),window.addEventListener("blur",_,{signal:n.signal}),window.addEventListener("summer:walk",A=>{const{code:M,down:w,captured:R}=A.detail??{};if(R===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(A,M){o=A;const w=Math.max(0,Pc.findIndex(R=>R.id===M));(w!==a||w===l||performance.now()>u)&&(l=-1),a=w,b(l>=0?l:a)},state:()=>Pc[a].id,dispose(){n.abort(),s.removeEventListener("childadded",x),s.removeEventListener("childremoved",x),c>0&&b(0);for(const A of r.values())A();r.clear()}}}const{sin:au,cos:Db,PI:cu,hypot:Nb}=Math,Qd=30;function Ub(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=ep(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=ep(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function ep(s,e,t,n){const i=new tt;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((ne,D)=>new k(ne,Qd,30-D*21)),o=r.length-1,a=new Ln({color:6903148,flatShading:!0}),c=new Ln({color:8761973,flatShading:!0}),l=new _n({color:16764248}),u=new _n({color:16775900}),f=new _n({color:5893628}),h=new Pa(1),p=new uo(1,.018,5,40),g=new Ni(1,1.04,.42,12),y=new Ni(1,.5,2.6,12),m=new tt,d=[4.9,4.8,4.45,4,3.7,3.35];for(const[ne,D]of r.entries()){const P=new tt,Z=d[ne];P.position.copy(D);const le=new st(y,a),Ee=new st(g,c);Ee.position.y=-.21,Ee.scale.set(Z,1,Z),le.position.y=-1.72,le.scale.set(Z*1.04,1,Z*1.04);const Me=new st(p,ne===o?l:u);Me.scale.setScalar(Z*.89),Me.rotation.x=cu/2,P.add(le,Ee,Me);for(let ze=0;ze<8;ze++){const Oe=ze*cu/4,ye=new st(h,ze%4===0?f:a);ye.position.set(Db(Oe)*Z*.45,-2.5,au(Oe)*Z*.45),ye.scale.set(1.24,2+.8*au(ne*19+ze*4),1.24),P.add(ye)}i.add(P)}const b=new st(h,l),_=new st(p,u);b.scale.set(.48,.95,.48),_.scale.setScalar(1.08),m.add(b,_);const x=new st(p,f);x.rotation.x=cu/2;const A=new st(new Ni(.044,.024,1,6),f),M=new k(0,1,0),w=new k;i.add(m,x,A),s.add(i);const R=t.parentElement,E=document.createElement("div");E.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",R.append(E);const S=new AbortController,U={signal:S.signal};let L="available",N=!1,O=0,W=0,G,$=0,q=!1,ie=0,ue=!1;const me="summer.swing.relay.v1";try{ie=Number(So.getItem(me))||0}catch{}const Ce=r[0].clone(),Fe=Ce.clone(),se=Ce.clone();let ge=0,ee=0,T=0,ve=0,B=1;const Ue=()=>n.riding()||R.hasAttribute("data-rowing")||R.hasAttribute("data-hand")||R.hasAttribute("data-direction"),Be=ne=>ne.toFixed(2)+"s";function C(){if(G){const ne=n.snapshot();n.restore({...G,nativeCapture:ne.nativeCapture,keys:[],playing:ne.playing}),G=void 0}L="available",q=!1,R.removeAttribute("data-swing"),A.visible=!1}function Se(){if(L=O===o?"finished":"ready",$=0,O===o){if(ue=!ie||W<ie,ue){ie=W;try{So.setItem(me,String(ie))}catch{}}return}Fe.copy(Ce),se.subVectors(r[O+1],Fe),B=se.length()/21.5,se.normalize(),m.position.copy(Fe).addScaledVector(se,9*B),m.position.y+=7+1.25,x.position.copy(r[O+1]),x.position.y+=.1}function z(){G??=n.snapshot(),O=0,W=0,q=!1,Ce.copy(r[0]),R.setAttribute("data-swing",""),Se();const ne=n.snapshot(),D=Math.atan2(-se.x,-se.z);n.restore({...ne,yaw:D,targetYaw:D,pitch:-.12,targetPitch:-.12})}function ce(ne,D){if(ne==="KeyQ"&&!D){q=!1;return}if(!(!D||!n.captured()&&!N||Ue())){if(ne==="KeyR"&&G){z();return}ne!=="KeyQ"||q||(L==="available"&&z(),q=!0,L==="ready"&&(L="tethered",ge=ee=ve=$=0,T=7))}}window.addEventListener("summer:walk",ne=>{const D=ne.detail;D?.captured===!1&&(q=!1),D?.code==="KeyB"&&D.down&&!N&&C(),D?.code&&ce(D.code,D.down)},U),window.addEventListener("keydown",ne=>{!ne.repeat&&!ne.isComposing&&!ne.ctrlKey&&!ne.metaKey&&!ne.altKey&&!ne.defaultPrevented&&!(ne.target instanceof HTMLElement&&ne.target.matches("input,textarea,[contenteditable=true]"))&&ce(ne.code,!0)},U),window.addEventListener("keyup",ne=>ce(ne.code,!1),U),window.addEventListener("blur",()=>{q=!1},U),window.addEventListener("summer:restart",()=>{G=void 0,C(),N&&z()},U);function de(ne){if($+=ne,L==="missed"){$>.53&&(Ce.copy(r[O]),Se());return}if(L!=="tethered"&&L!=="coasting")return;L==="tethered"&&!q&&(L="coasting",ve+=4.6,T+=1.2);const D=9-ge,P=7-ee,Z=Nb(D,P)||.001,le=(D*T+P*ve)/Z,Ee=L==="tethered"&&Z>9.4?Math.max(0,65*(Z-9.4)-5*le):0;T+=ne*Ee*D/Z,ve+=ne*(Ee*P/Z-16),ge+=T*ne;const Me=ee;ee+=ve*ne,Ce.copy(Fe).addScaledVector(se,ge*B),Ce.y+=ee,L==="coasting"&&Me>=0&&ee<=0&&Math.abs(21.5-ge)*B<d[O+1]*.92?(Ce.y=Qd,O++,Se()):(ee<-7||$>3.35||ge>27)&&(L="missed",$=0)}function Le(ne,D){N!==D&&(N=D,C(),D&&!Ue()&&z()),G&&Ue()&&C();const P=N||n.captured();if(!!G&&P){L!=="finished"&&(O>0||L!=="ready")&&(W+=ne);const ze=Math.ceil(ne*120);for(let Oe=0;Oe<ze;Oe++)de(ne/ze)}if(G){const ze=n.snapshot();n.restore({...ze,position:Ce.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const le=L==="tethered"&&$>=1.09&&$<1.87;if(b.rotation.y+=ne*2,m.visible=x.visible=!!G&&L!=="finished",x.scale.setScalar((d[O+1]??1)*(.62+.06*au(6*$))),A.visible=L==="tethered",A.visible&&(w.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),A.position.lerpVectors(w,m.position,.5),w.subVectors(m.position,w),A.scale.y=w.length(),A.quaternion.setFromUnitVectors(M,w.normalize()),A.material=le?l:f),E.hidden=!P||Ue(),E.hidden)return;const Ee=L==="available"?"Hold Q to swing across the sky islands":L==="finished"?(ue?"Personal best  ":"Finished  ")+Be(W)+"   ·   R to retry":L==="missed"?"Missed   ·   Back to the last island":L==="tethered"?le?"Release Q now":$<1.09?"Hold Q…":"Too late":L==="coasting"?"Coasting":"Hold Q to swing";E.style.color=le?"#ffe388":"#fff";const Me=G&&L!=="finished"?O+" / "+o+"   ·   "+Ee+"   ·   "+Be(W):Ee;E.textContent!==Me&&(E.textContent=Me)}function _e(){if(G)return{home:G,phase:L,index:O,elapsed:W,age:$,record:ue,horizontal:ge,vertical:ee,vx:T,vy:ve,start:Fe.clone(),position:Ce.clone()}}function Ye(ne){G=ne.home,O=ne.index,O<o&&(Ce.copy(ne.start),Se()),Ce.copy(ne.position),{phase:L,elapsed:W,age:$,record:ue,horizontal:ge,vertical:ee,vx:T,vy:ve}=ne,q=!1,R.setAttribute("data-swing",""),Le(0,!1)}return{save:_e,resume:Ye,state:()=>({phase:L,index:O,total:o,elapsed:W,best:ie}),update:Le,dispose(){S.abort(),C(),E.remove(),i.removeFromParent();for(const ne of[a,c,l,u,f,h,p,g,y,A.geometry])ne.dispose()}}}const Zt="#613925",Ri="#ac6739",qs="#356564",is="#efc58b",gi="#84786c",Gi="#ffebc4",xr="#4d4745",zf="#b54f32",c0=["",Zt,Ri,qs,is,gi,Gi,xr,zf];function oa(...s){return[new at,...s.map((e,t)=>{const n=new at(c0[t+1]),i=new at(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const lu={cottage:oa(Zt,Ri,qs,is,gi,Gi,xr,zf),brick:oa("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:oa("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:oa("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:oa("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},Fb=new Ls,{sin:oi,cos:vr,atan2:Hc,hypot:tp}=Math,hr=Hc(1.84,2.7),ns=.72,ho=.35,Pi=s=>.86*(1-s*s/25),l0=.712,ro=1.968,Bf=new WeakMap;function Ob(s,e,t){const n=Bf.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*oi(n.age*11)+.07*oi(n.age*19);else if(!n.phase)return;const o=oi(s.rotation.y),a=vr(s.rotation.y),c=i*a-r*o,l=i*o+r*a-ro,u=c*c+l*l,f=e.y-s.position.y,h=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);h&&!n.phase&&(n.swing=l<0?-1:1),n.open=h;const p=Xn.clamp(n.phase+t*(h?4:-2.1),0,1);if(n.phase===p)return;n.phase=p;const g=n.swing*Math.PI*.5*p*p*(3-2*p);return n.leaves[0].rotation.y=g,n.leaves[1].rotation.y=-g,!0}function kb(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??ho,u=l+o+.13;function f(m,d){const b=Math.max(0,m),_=Math.max(0,d);return b===0&&_===0||b*b+_*_<n*n}if(s==="tower"){if(l>9.42)return!1;const m=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(m+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,Pi(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const m=Math.max(0,Pi(t));return u<m-.39?!1:r!==void 0&&l<m-.06&&u>m-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(ns-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const h=i&&Bf.get(i);if(!h||l>=2.55)return!1;const p=h.leaves[0].rotation.y,g=l0-a,y=t-ro;return f(Math.abs(g*vr(p)-y*oi(p)-.354)-.35,Math.abs(g*oi(p)+y*vr(p))-.061)}function zb(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,Pi(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return ho;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(ho+n)*(3.14-t)/.98-n}}function u0(s,e="cottage",t,n=new Ln({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(lu,e)?lu[e]:lu.cottage;return Eb(n,e,t,i),n}function Bb(s,e,t){const n=s.children.find(i=>i instanceof st&&i.geometry.hasAttribute("finishStyle"));n instanceof st&&n.material instanceof Ln&&u0(s.name,e,t,n.material)}function Hb(s,e,t,n,i=0,r=0){const o=new tt;o.name=s;const a=e||zf,c=u0(s,t,n);s==="house"&&(c.shadowSide=rs);const l=new Ln({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],h=[],p=[],g=new k,y=new at,m=new k,d=new qi;function b(L,N,O,W,G,$=1,q=1,ie=1,ue=0,me=0,Ce=1,Fe=!1){y.set(N).multiplyScalar(Ce);const se=L.attributes.position,ge=s==="bridge"&&N===e,ee=Fe?4:[Zt,Ri,qs,is].includes(N)||ge?3:N===Gi?2:N===gi||N===xr?1:N==="#98472d"?5:0,T=ge||Fe&&e?0:Math.max(0,c0.indexOf(N)),ve=$>=q&&$>=ie?0:q>=ie?1:2,B=L instanceof Ni?L.parameters:void 0,Ue=B?Math.PI*(B.radiusTop+B.radiusBottom):0;d.set(0,me,ue,"YZX");const Be=new cs().setFromEuler(d);for(let C=0;C<(L.index?.count??se.count);C++){const Se=L.index?.getX(C)??C;g.fromBufferAttribute(se,Se),g.set(g.x*$,g.y*q,g.z*ie),m.fromBufferAttribute(L.attributes.normal,Se);const z=ee===3&&!B;if(z){const Le=m.x?0:m.y?1:2,_e=Le===ve?(ve+1)%3:ve,Ye=g.getComponent(_e),ne=g.getComponent(3-Le-_e);h.push(Ye+O*.71+G,ne+W*.37+O-G*.23,0)}const ce=Fe&&ue&&m.y;if(g.applyQuaternion(Be),!z)if(B&&Math.abs(m.y)<.9999)h.push(L.attributes.uv.getX(Se),g.y+W,Ue);else if(ce){const Le=Math.abs(g.x+O)*vr(hr)+(4.9-g.y-W)*oi(hr);h.push(g.z+G,-Le*.325/.34,0)}else{m.applyQuaternion(Be);const Le=Math.abs(m.y)>.65,_e=Le||Math.abs(m.z)>Math.abs(m.x)?g.x+O:g.z+G;h.push(_e,Le?g.z+G:g.y+W,0)}p.push(ee,T),u.push(g.x+O,g.y+W,g.z+G);let de=1;if(s==="house"){const Le=g.y+W;if(ee===2&&(de-=.2*Math.max(0,1-Math.abs(Le-2.91)*1.7)),Le<=.38&&ee>0&&ee<4){const _e=Math.max(Math.abs(g.x+O)/2.57,Math.abs(g.z+G)/1.98);de-=.23*Math.min(1,Math.max(0,_e-.5)*2)}}f.push(y.r*de,y.g*de,y.b*de)}}function _(L,N,O,W,G,$,q,ie=0,ue=0,me=1,Ce=!1){b(Fb,L,N,O,W,G,$,q,ie,ue,me,Ce)}function x(L,N=c){const O=new Jt;O.setAttribute("position",new kt(u,3)),O.setAttribute("color",new kt(f,3)),N===c&&(O.setAttribute("finishUv",new kt(h,3)),O.setAttribute("finishStyle",new kt(p,2))),O.computeVertexNormals(),O.computeBoundingBox();const W=new st(O,N);return O.boundingBox.getCenter(W.position),O.center(),W.name=L,W.castShadow=W.receiveShadow=N===c,o.add(W),u.length=f.length=0,h.length=p.length=0,W}if(s==="bridge"){const L=Math.max(.32,i+.22);for(const N of[-5,5])_(gi,0,.025-L/2,N,2.96,L,.78);x("Stone abutments");for(const N of[-1.13,1.13])for(let O=-5;O<5;O++){const W=Pi(O+1)-Pi(O);_(Zt,N,Pi(O+.5)-.18,O+.5,tp(1,W)+.04,.34,.23,Hc(W,1),-Math.PI/2)}x("Arched supports");for(let N=0;N<4;N++){for(let O=0;O<8;O++){const W=-5+(N*8+O+.5)*10/32;_(e||Ri,0,Pi(W)+.05,W,.304,.12,2.72,Hc(-1.72*W,25),-Math.PI/2,.95+.11*oi(O*8))}x("Deck "+(N+1))}for(const N of[-1.22,1.22]){for(let O=-5;O<=5;O+=2){if(_(Zt,N,Pi(O)+.51,O,.15,1.18,.15),_(is,N,Pi(O)+1.1,O,.2,.07,.2),O===5)continue;const W=Pi(O+2)-Pi(O);for(const G of[.47,.96])_(Ri,N,Pi(O)+W*.5+G,O+1,tp(2,W),.1,.12,Hc(W,2),-Math.PI/2)}x("Handrail")}return o}if(s==="tower"){let L=function(O,W,G,$,q,ie=!1){b(new Ni(Math.max(.01,$),G,q,16,1,!1,Math.PI),O,0,W,0,1,1,1,0,0,1,ie)};const N=Math.max(1,i+.95);L(gi,.7-N/2,2.45,2.12,N),L(xr,.7,2.16,2.16,.18),x("Stone footing"),L(Gi,2.05,2.05,1.85,2.6),_(Zt,0,1.25,2,.99,2.2,.24),_(qs,0,1.19,2.14,.8,2,.07),_(gi,0,.17-N/2,2.28,1.3,N,.65),x("Gate"),L(gi,3.32,1.98,1.98,.23),L(Gi,4.58,1.85,1.8,2.4),L(Zt,5.76,1.9,2.25,.42),x("Keep");for(let O=0;O<8;O++){const W=O*Math.PI/4;_(Zt,1.82*oi(W),4.65,1.82*vr(W),.62,1.36,.15,0,W)}x("Window recesses");for(let O=0;O<8;O++){const W=O*Math.PI/4;_(is,1.91*oi(W),4.65,1.91*vr(W),.36,1.11,.04,0,W)}x("Lanterns",l);for(let O=0;O<7;O++)L(a,6+O*.42,2.51-O*.34,1.98-O*.34,.48,!0);return L(is,9,.15,.01,.8),x("Spire"),o}const A=Math.max(i,r,.15)+.35;_(gi,0,(.29-A)/2,0,5.52,A+.29,4.3);for(let L=0;L<3;L++){const N=(L+1)*(ho+r)/3-r;_(gi,0,(N-A)/2,2.975-L*.33,1.9,A+N,.34)}x("Stone footing");for(let L=0;L<16;L++){const N=(7*L%13-6)*.24;for(const[O,W]of[[-2.625,N],[N,2.625]])_(Ri,(O+W)/2,ho-.035,(L-7.5)*.27,W-O-.004,.07,.266,0,0,.84+.12*oi(L*9+O))}x("Floorboards");for(const L of[-1,1]){let N=function(G,$,q,ie){_(Gi,(G+$)/2,(ie+q)/2,L*1.98,$-G,ie-q,.24)};const O=L>0?[[-2.7,-ns],[ns,2.7]]:[[-2.7,2.7]];for(const[G,$]of O)N(G,$,ho,1.15),N(G,$,2.23,2.92);for(const[G,$]of[[-2.7,-2.18],[-1.18,-ns],[ns,1.18],[2.18,2.7]])N(G,$,1.15,2.23);L>0?N(-ns,ns,2.55,2.92):N(-ns,ns,1.15,2.23);const W=L*2.56;_(Gi,W,.75,0,.28,.8,3.72),_(Gi,W,2.575,0,.28,.69,3.72),_(Gi,W,1.69,-1.055,.28,1.08,1.61),_(Gi,W,1.69,1.305,.28,1.08,1.11)}const M=new Qc;M.moveTo(-2.7,0),M.lineTo(2.7,0),M.lineTo(0,1.84),M.closePath(),b(new Ca(M,{depth:4.2,bevelEnabled:!1}),Gi,0,2.91,-2.1),x("Lime plaster"),_(Ri,0,2.895,0,5.24,.08,4.04);for(const L of[-1,1]){for(const N of[-2.65,-.79,.79,2.65])_(Zt,N,1.64,L*2.12,.14,2.64,.14);for(const N of[.36,2.88]){if(L>0&&N<1)for(const O of[-1,1])_(Zt,O*1.77,N,2.12,2.1,.18,.17);else _(Zt,0,N,L*2.12,5.65,.18,.17);_(Zt,L*2.68,N,0,.16,.18,4.3)}_(Zt,L*1.39,3.44,2.13,1.56,.13,.13,-L*.72),_(Zt,L*.56,3.56,2.13,.11,1.35,.14)}for(const L of[-1.78,-.64,.64,1.78])_(Zt,0,2.8,L,5.18,.15,.15);x("Oak frame"),_(Zt,0,2.63,2.04,1.78,.16,.39);for(const L of[-1,1])_(Zt,L*.79,1.45,1.965,.14,2.2,.3);_(Ri,0,2.72,2.42,1.82,.11,.83),_(Zt,0,2.68,2.81,1.9,.13,.08),_(Ri,0,.36,2.025,1.45,.025,.44),x("Lintel and threshold");const w=[],R=ns/5;for(const L of[-1,1]){const N=L*l0;for(let W=0;W<5;W++)_(qs,L*(W+.5)*R,1.45,ro,R,2.2,.07,0,0,.88+.05*W);for(const W of[-1,1]){const G=ro+.045*W;for(const $ of[.49,1.2,2.39])_(qs,L*.358,$,G,.69,.095,.028);for(const $ of[.053,.66])_(qs,L*$,1.45,G,.066,2.16,.024);for(const $ of[.61,2.28]){_(xr,L*.48,$,G+W*.02,.44,.045,.025);for(const q of[.29,.59])_(is,L*q,$,G+W*.037,.023,.023,.012)}_(xr,L*.114,1.376,G,.074,.21,.026),_(is,L*.114,1.4,G+W*.045,.065,.065,.073)}const O=x("Painted door");O.geometry.translate(O.position.x-N,O.position.y,O.position.z-ro),O.position.set(N,0,ro),w.push(O)}for(const L of[-2.12,-.88])for(const N of[-1.78,-1.31])_(Zt,L,.704,N,.083,.73,.083);_(Zt,-1.5,.98,-1.54,1.36,.14,.54),_(Ri,-1.5,1.087,-1.54,1.47,.08,.65),_("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let L=0;L<4;L++)_(L%2?"#638e89":"#a76a39",-1.54+L*.059,1.137,-1.55+.035*oi(L*2),.115,.003,.056,0,L*.76);for(const L of[-.24,.24])_(is,-1.45+L,1.15,-1.51,.04,.04,.38,0,.09);for(let L=0;L<3;L++){const N=1.13+L*.065;_(["#4a725d","#96422a","#415677"][L],-1.97,N+.033,-1.57,.269,.065,.35,0,.12*L),_("#fee4a3",-1.97,N+.033,-1.57,.262,.044,.358,0,.12*L)}_(gi,1.6,.405,-1.51,1.24,.11,.69),_("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const L of[1.1,2.1])_(gi,L,.79,-1.54,.21,.71,.59);_(gi,1.6,1.22,-1.54,1.22,.21,.6),_(Zt,1.6,1.38,-1.51,1.24,.105,.7);for(const L of[-1,1])_(Zt,1.6,.56,-1.48,.76,.1,.12,.12*L,.38*L);_("#98472d",0,.358,-.08,2.16,.013,1.78);for(const L of[-1,1]){_("#ecc389",0,.366,-.08+.79*L,2.04,.003,.038),_("#ecc389",.995*L,.366,-.08,.038,.003,1.56);for(let N=0;N<15;N++)_("#ddad7a",-.98+N*.14,.357,-.08+.922*L,.048,.009,.076);for(let N=-3;N<=3;N++)_("#e69957",N*.247,.366,-.08+.58*L,.11,.003,.11,0,.785)}for(let L=0;L<3;L++){const N=.62-.17*L;_(["#ebba70","#69423b","#317674"][L],0,.367+L*.002,-.08,N,.002,N,0,.785)}x("Map table, kilim and fireplace");const E=new Zc(1,1,6);for(let L=0;L<5;L++){const N=.19+Math.sin((L+1)*.51)*.27;b(E,L%2?"#ffac36":"#ffce59",1.34+L*.13,.57+N/2,-1.53,.099,N,.123,.2*oi(L))}const S=x("Glowing coals",l);S.geometry.translate(0,S.position.y-.57,0),S.position.y=.57,Bf.set(o,{leaves:w,phase:0,swing:1,open:!1,hearth:S,age:0});function U(L){function N(O,W,G){function $(q,ie,ue,me,Ce,Fe,se){O?_(q,W*(2.56+me),ue,G+ie,se,Fe,Ce):_(q,G+ie,ue,W*(1.98+me),Ce,Fe,se)}if(L){$("#aed6ce",0,1.69,0,.93,1,.018);return}for(const q of[-1,1]){$(Zt,q*.49,1.69,0,.075,1.13,.34),$(Zt,0,1.69+q*.525,0,1.08,.08,.34),$(qs,q*.675,1.69,.2,.29,1.05,.08);for(const ie of[1.38,2])$(Zt,q*.675,ie,.26,.295,.055,.04)}$(Ri,0,1.1,.05,1.16,.1,.46),$(Zt,0,1.69,0,.055,1,.09),$(Zt,0,1.69,0,.94,.055,.09)}for(const O of[-1,1]){N(!0,O,.25);for(const W of[-1.68,1.68])N(!1,O,W)}}U(!1),_(Zt,0,3.56,2.16,.96,.9,.16),x("Shutters"),U(!0),x("Glazing",new Ln({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const L of[-.2,.2])for(const N of[-.19,.19])_(is,L,3.56+N,2.25,.35,.33,.04);x("Hearth light",l);for(const L of[-1,1]){_(Zt,L*1.54,3.7,0,3.8,.16,5.04,-L*hr);for(const N of[-2.54,2.54])_(Ri,L*1.54,3.7,N,3.88,.19,.1,-L*hr)}x("Rafters");for(const L of[-1,1]){for(let N=0;N<11;N++){const O=(10.5-N)*.34,W=N%2*.5;for(let G=0;G<16+W;G++){const $=Math.max(0,G-W)*.314,q=Math.min(16,G+1-W)*.314,ie=($+q)*.5-2.512;_(a,L*O*vr(hr),4.9-O*oi(hr),ie,.4,.085,q-$-.004,-L*(hr+.075),0,1+.17*oi(N*7.8+G*32.5+L),!0)}}x("Clay shingles")}return _(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),_(gi,1.68,4.31,-.82,.56,1.97,.53),_(xr,1.68,5.25,-.82,.7,.14,.69),_(Zt,1.68,5.33,-.82,.43,.04,.41),x("Ridge and chimney"),o}function Vb(s,e,t,n,i,r){return{update(o){},dispose(){}}}function Gb(s){return{update(e,t=!1){},dispose(){}}}function Wb(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new k,nearest:1/0})),i=new k,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function h(p,g,y,m){p.lerpVectors(g,y,(m-g.y)/(y.y-g.y))}return s.traverseVisible(p=>{if(!f||!(p instanceof st)||p instanceof Ui||p instanceof Ra)return;const g=p.geometry,y=g.getAttribute("position");if(!y)return;const m=g.index,d=g.drawRange.start,b=Math.min(m?.count??y.count,d+g.drawRange.count),_=3*Math.max(1,Math.ceil((b-d)/(3*Math.min(f,768))));function x(A,M){A.fromBufferAttribute(y,m?m.getX(M):M).applyMatrix4(p.matrixWorld)}for(let A=d;A+2<b&&f>0;A+=_){f--,x(i,A),x(r,A+1),x(o,A+2);const M=Math.min(i.y,r.y,o.y),w=Math.max(i.y,r.y,o.y);for(let R=0;R<n.length;R++){const E=n[R],S=e.min.y+u*(R+.45)/n.length;if(!(S>=M&&S<w)||(i.y>S==r.y>S?(h(a,i,o,S),h(c,r,o,S)):(h(a,i,r,S),i.y>S==o.y>S?h(c,r,o,S):h(c,i,o,S)),a.distanceToSquared(c)<4e-4))continue;const U=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(U)&&(U<E.nearest&&(E.nearest=U,E.target.copy(l)),E.lines.length<48&&E.lines.push(a.clone(),c.clone()))}}}),n.filter(p=>p.lines.length)}function np(s,e,t=()=>0,n=[],i=!0){const r=new tt;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new Ke},u={value:0},f={value:0},h=new AbortController,p={};function g(he){typeof he?.call=="boolean"&&(p.call=he.call),typeof he?.micMuted=="boolean"&&(p.micMuted=he.micMuted),typeof he?.speaking=="boolean"&&(p.speaking=he.speaking)}g(window.__summerHints),window.addEventListener("summer:settings",he=>{g(he.detail)},{signal:h.signal});const y=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,m=new st(new Ao(1,40,26),new Tn({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:y,fragmentShader:`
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
    `})),d=new st(new Ps(2,2),new Tn({uniforms:{t:o,work:c,voice:f},vertexShader:y,transparent:!0,depthWrite:!1,blending:va,fragmentShader:`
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
    `}));r.add(m,d),s.add(r);const b=new Jt,_=new an(new Float32Array(1024*3),3),x=new an(new Float32Array(1024),1),A=new an(new Float32Array(1024),1);b.setAttribute("opacityScale",A),b.setAttribute("position",_),b.setAttribute("power",x);const M=new Ef(b,new Tn({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));M.name="Summer • stardust",M.visible=!1,M.frustumCulled=!1,M.renderOrder=2,s.add(M);const w=new Sf(new Jt,new $c({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));w.name="Summer • survey",w.renderOrder=1,w.visible=!1,w.frustumCulled=!1,s.add(w);const R=new an(new Float32Array(6*488),3);w.geometry.setAttribute("position",R);let E=0,S=0;function U(he,De,Ze=1){E>=x.count||Ze<=0||De<=.001||(_.setXYZ(E,he.x,he.y,he.z),x.setX(E,De),A.setX(E++,Ze))}function L(he,De){S>=R.count||(R.setXYZ(S++,he.x,he.y,he.z),R.setXYZ(S++,De.x,De.y,De.z))}const{clamp:N,smoothstep:O,damp:W}=Xn,G=new k,$=new k,q=new k,ie=new k,ue=new k,me=new k,Ce=new k,Fe=new k,se=new k,ge=he=>Math.max(-.75,t(he.x,he.z));let ee=!1,T=Number(i),ve=0,B=0,Ue=0,Be=0,C=0,Se=0,z=0,ce=0,de=-10,Le=0,_e=!1,Ye=!1;const ne=new k,D=new k,P=new k,Z=new k,le=new pt,Ee=new pt;let Me=-1/0;const ze=new k,Oe=new k;let ye=!1,He=0;const K=[];let fe=[];const V=Array.from({length:28},()=>({at:new k,time:-1/0}));let Q=-1,oe=!1,Re=0,Ne=6,Xe=0,X=!1,Pe=0,pe=-10;const Ae=new k,Ve=new cs;let Ge=!1;function rt(){if(Ge)return!1;Ge=!0;try{const he="summer-world-first-flight";if(localStorage.getItem(he))return!1;localStorage.setItem(he,"1")}catch{}return!0}const Mt=[];let Ht=0,St=0,mt=0;const Lt=new Map;let Kt=0,_i=0,qt;const Fi=new WeakMap,Bn=[];let yi=!1,wn;window.addEventListener("summer:locomotion",he=>{yi=!!he.detail?.riding},{signal:h.signal});const un=new yr,Hn=new k,xn=new k;let ni=!0;const hn=()=>{ni=!0};s.addEventListener("childadded",hn),s.addEventListener("childremoved",hn),window.addEventListener("summer:terrain-ready",hn,{signal:h.signal});function ji(){if(ni){ni=!1,Bn.length=0,wn=void 0;for(const he of n)Bn.push(he);for(const he of s.children){if(he.userData.summerPart==="boat"&&he.name==="Rowboat"&&(wn=he),!he.visible||typeof he.userData.summerLevelId!="string")continue;let De=Fi.get(he);De||(De=new En().setFromObject(he).expandByScalar(.42),Fi.set(he,De)),De.isEmpty()||Bn.push(De)}}}function qn(he){for(const De of Bn){if(!De.containsPoint(he))continue;const{min:Ze,max:et}=De,Qe=he.x-Ze.x<et.x-he.x?Ze.x-.35:et.x+.35,ht=he.z-Ze.z<et.z-he.z?Ze.z-.35:et.z+.35;Math.abs(he.x-Qe)<Math.abs(he.z-ht)?he.x=Qe:he.z=ht}he.y=Math.max(he.y,ge(he)+.78)}function Gt(he){qn(he);const De=r.position;un.direction.subVectors(he,De).setY(0);const Ze=un.direction.length();if(Ze<.001)return;un.direction.divideScalar(Ze),un.origin.copy(De);let et=Ze;for(const Qe of Bn){if(Qe.min.x>De.x+14||Qe.max.x<De.x-14||Qe.min.z>De.z+14||Qe.max.z<De.z-14)continue;un.origin.y=Qe.max.y-.01;const ht=Qe.containsPoint(un.origin);if(!ht&&!un.intersectBox(Qe,Hn))continue;const xt=ht?0:un.origin.distanceTo(Hn);xt>Ze||xt>14||ht&&De.y<Qe.max.y||(he.y=Math.max(he.y,Qe.max.y+.85),De.y<Qe.max.y+.1&&(et=Math.min(et,Math.max(0,xt-.4))))}et<Ze&&(he.x=De.x+un.direction.x*et,he.z=De.z+un.direction.z*et)}function Oi(){un.origin.copy(xn),un.direction.subVectors(r.position,xn);let he=un.direction.length();if(!(he<1e-6)){un.direction.divideScalar(he);for(const De of Bn){if(De.min.x>xn.x+he||De.max.x<xn.x-he||De.min.z>xn.z+he||De.max.z<xn.z-he||De.containsPoint(xn)||!un.intersectBox(De,Hn))continue;const Ze=Hn.distanceTo(xn);if(!(Ze>he)){he=Math.max(0,Ze-.015),un.at(he,r.position);for(const et of["x","y","z"])Math.min(Math.abs(Hn[et]-De.min[et]),Math.abs(Hn[et]-De.max[et]))<.001&&($[et]=0)}}}}function On(){e.getWorldDirection(me).setY(0).normalize(),Fe.set(-me.z,0,me.x),G.copy(e.position).addScaledVector(me,5).addScaledVector(Fe,1.7),G.y=N(e.position.y-.37,ge(G)+1.25,ge(G)+2.8),ji(),qn(G),r.position.copy(G),D.copy(G),me.subVectors(e.position,G),ve=Math.atan2(me.x,me.z),ee=!0}function F(he,De){ee||On(),Be=0,Ht=0,St=0,K.length=0,q.copy(he),De?ie.copy(De).multiplyScalar(.5).clampScalar(.25,20):(ie.set(1.6,1,1.6),q.y+=ie.y),Ce.subVectors(e.position,q).setY(0),Ce.length()<.3&&Ce.set(1,0,0),Ce.normalize(),Fe.set(-Ce.z,0,Ce.x);const Ze=Fe.dot(me.subVectors(r.position,q))>=0?1:-1,et=Math.min(12,Math.max(ie.x,ie.z))+1.4;G.copy(q).addScaledVector(Ce,.88*et).addScaledVector(Fe,.47*Ze*et),G.y=Math.max(ge(G),q.y-ie.y)+1.1+Math.min(ie.y*.6,1.5),ji(),qn(G);const Qe=G.distanceTo(r.position);oe=Qe>4&&Lt.size===0&&rt(),ye=Qe>3&&Lt.size===0,He=0,oe?(e.getWorldDirection(Z),se.copy(e.position).addScaledVector(Z,4.2),se.y=Math.max(se.y-.2,ge(se)+1.25),qn(se)):ye&&(se.lerpVectors(r.position,G,.52).addScaledVector(Fe,Ze*Math.min(Qe*.15,2.4)),se.y=Math.max(ge(se)+1.6,se.y+Math.min(2.9,.32*Qe)))}function J(he,De){ne.copy(he),ce=mt+1.7}function be(){ce=0}function we(he){ee||On(),!_e&&(G.copy(he),ji(),qn(G),D.copy(G),Le=mt+2)}function re(he,De){const Ze=e.position;if(yi&&wn?.visible){const xt=wn.rotation.y;return G.copy(wn.position),G.x+=1.31*Math.cos(xt)-.85*Math.sin(xt),G.z-=1.31*Math.sin(xt)+.85*Math.cos(xt),G.y+=1.52+.065*Math.sin(1.6*he),6}const et=De&&!Ye&&Ze.distanceToSquared(D)>625;if(Ye=De,(mt>=Le||et)&&(Le=mt+.3,P.subVectors(Ze,D),et||Math.abs(P.y)<1.65&&P.setY(0).lengthSq()<1.12)){e.getWorldDirection(Z).setY(0).normalize();const xt=Z.z*P.x-Z.x*P.z>0?1:-1;Fe.set(-Z.z,0,Z.x),D.copy(Ze).addScaledVector(Z,et?6:.9).addScaledVector(Fe,xt*(et?1.6:1.5)),D.y=N(Ze.y-.37,ge(D)+1.25,ge(D)+2.8),qn(D),Le=mt+1.3}const Qe=.54-.4*Math.max(z,Pe);G.copy(D),G.x+=Qe*(.52*Math.sin(.62*he)+.18*Math.cos(1.22*he)),G.z+=Qe*.4*Math.sin(.88*he),G.y+=.1*Math.sin(he*1.6)+.11*z;const ht=2.4+1.35*z;return Xn.lerp(ht,5.4,O(G.distanceTo(r.position),1.8,8))}function We(he){he.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const De=new k;let Ze,et=1/0;return he.traverseVisible(Qe=>{if(!(Qe instanceof st)||Qe instanceof Ui||Qe instanceof Ra)return;const ht=Qe.geometry;if(!ht.attributes.position||!ht.drawRange.count)return;ht.boundingSphere||ht.computeBoundingSphere();const xt=ht.boundingSphere;if(!xt)return;De.copy(xt.center).applyMatrix4(Qe.matrixWorld);const Ct=De.distanceTo(e.position),jt=xt.radius*Qe.matrixWorld.getMaxScaleOnAxis();if(Ct>80||jt<.01*Ct||jt>Math.min(12,.72*Ct)||(De.project(e),Math.abs(De.x)>1||Math.abs(De.y)>1||Math.abs(De.z)>1))return;const ci=De.x**2+De.y**2+.005*Ct;ci<et&&(Ze=Qe,et=ci)}),Ze}function Je(he){if(!(!he||he===r||he===w||he===M)){if(he.userData.summerPart==="game"){const De=We(he);if(!De)return;he=De}Fi.delete(he),hn(),Lt.set(he.userData.summerLevelId??he.uuid,he),_i=Math.min(.16,3/Lt.size)}}function it(he){for(let De=he;De;De=De.parent){if(!De.visible)return!1;if(De===s)return!0}return!1}function ot(){const he=qt?q:r.position;let De=1/0,Ze="";for(const[ht,xt]of Lt){if(!it(xt)){Lt.delete(ht);continue}const Ct=xt.getWorldPosition(ue).distanceToSquared(he);if(!Number.isFinite(Ct)){Lt.delete(ht);continue}if(Ct<De&&(De=Ct,Ze=ht),Lt.size>240)break}const et=Lt.get(Ze);if(!et)return;Lt.delete(Ze),et.updateWorldMatrix(!0,!0);const Qe=new En().setFromObject(et);if(!(Qe.isEmpty()||!Number.isFinite(Qe.getSize(ue).lengthSq()))){qt=et,le.copy(et.matrixWorld),ce=0,F(Qe.getCenter(ue),Qe.getSize(new k)),fe=Lt.size?[]:Wb(et,Qe,e.position);for(const ht of fe)K.push(ht.target);if(!K.length){const xt=new yr(e.position,new k().subVectors(q,e.position).normalize()).intersectBox(Qe,new k);K.push(xt??q.clone())}Me=mt,C=Math.max(1.45,.15*K.length+.66)+N(r.position.distanceTo(G)*.035,0,.82),oe&&(C+=.86),Lt.size&&(G.copy(q),G.y+=ie.y+1.7),Lt.size?Nt():Ht=oe?.64:Math.min(.34,r.position.distanceTo(G)*.04)}}const ft=new k;function vt(he){if(he.updateWorldMatrix(!0,!1),!he.matrixWorld.equals(le)&&!(Math.abs(le.determinant())<1e-9||!Number.isFinite(he.matrixWorld.determinant()))){Ee.copy(le).invert().premultiply(he.matrixWorld),le.copy(he.matrixWorld),ft.copy(q),q.applyMatrix4(Ee),ze.subVectors(q,ft),G.add(ze),se.add(ze);for(const De of fe)for(const Ze of De.lines)Ze.applyMatrix4(Ee);for(const De of K)De.applyMatrix4(Ee);for(const De of Mt)De.sent>=Me&&De.goal.applyMatrix4(Ee)}}const lt=new k,It=new k;function zt(he,De){return he.copy(De).addScaledVector(me.subVectors(e.position,De).normalize(),.018)}function dn(){const he=Be/Math.max(.1,C-.28);for(let De=0;De<fe.length;De++){const Ze=fe[De],et=(he-.58*De/fe.length)/.38;if(et<0||et>=1)continue;const Qe=O(et,0,.45),ht=O(et,.55,1),xt=Math.sin(Math.PI*et);for(let Ct=0;Ct<Ze.lines.length;Ct+=2){const jt=Ze.lines[Ct],ci=Ze.lines[Ct+1];zt(lt,jt),zt(It,ci),ue.lerpVectors(lt,It,Qe),L(lt.lerp(It,ht),ue),Ct%4===0&&U(ue,.52,xt)}U(zt(ue,Ze.target),1.1,xt)}Be>=Ht&&!Lt.size&&Be+.32<C&&Nt()}function cn(he){if(he&&(Q<0||mt-V[Q].time>.018)&&(Q=(Q+1)%V.length,V[Q].at.copy(r.position),V[Q].time=mt),Q<0)return;let De;for(let Ze=0;Ze<V.length;Ze++){const et=V[(Q+V.length-Ze)%V.length],Qe=1-(mt-et.time)/.42;if(Qe<=0)break;De&&De.distanceToSquared(et.at)>.001&&(Qe>.5&&L(et.at,De),U(et.at,.24+.58*Qe,Qe*Qe*.85)),De=et.at}}function Nt(){const he=K[St%K.length]??q;Mt.length>=16&&Mt.shift(),Mt.push({goal:he.clone(),sent:mt}),St++,Ht=Be+(St<K.length?.16:.36)}function ut(){for(;Mt.length&&mt-Mt[0].sent>1.25;)Mt.shift();for(const{goal:he,sent:De}of Mt){const Ze=mt-De,et=Math.min(1,Ze/.35),Qe=N((Ze-.35*.55)/(.35*1.2),0,1);if(Qe<1){const xt=N(r.position.distanceTo(he)*.28,.25,9);for(let Ct=0;Ct<=18;Ct++){const jt=Qe+(et-Qe)*Ct/18;ue.lerpVectors(r.position,he,jt),ue.y+=2*xt*jt*(1-jt),Ct&&L(lt,ue),lt.copy(ue),U(ue,(.22+.61*(Ct/18)**5)*(1-Qe),.7)}}const ht=(Ze-.28)/.9;if(!(ht<=0||ht>=1)){U(he,2.8*(1-ht),1-O(ht,.18,.8));for(let xt=0;xt<12;xt++){const Ct=(.2+.75*ht)*(.6+.18*Math.sin(xt*13));ue.copy(he),ue.x+=Ct*Math.sin(2.4*xt),ue.z+=Ct*Math.cos(2.4*xt),ue.y+=Ct*(.55+Math.sin(3.8*xt))-ht*ht*.35,U(ue,.45,1-ht)}}}}const Yt=he=>Math.atan2(Math.sin(he),Math.cos(he));let Rt=-10;window.addEventListener("summer:walk",he=>{const De=he.detail;if(De?.code!=="MouseLeft"||!De.down||!ee||!r.visible||_e||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(Z),P.subVectors(r.position,e.position);const Ze=Z.dot(P);Ze>0&&Ze<14&&P.lengthSq()-Ze*Ze<.31**2&&(Rt=pe=mt)},{signal:h.signal});function Yn(he,De,Ze){if(Ze&&!T){Lt.clear();return}if(ee||On(),De=N(De,0,.05),Be+=De,mt+=De,Ze){Lt.clear(),T=Math.max(0,T-5*De),r.scale.setScalar(.225*T),r.visible=T>0,w.visible=M.visible=!1,_e&&D.copy(r.position),qt=void 0,_e=ye=!1,C=c.value=0,de=-10,Mt.length=0,$.setScalar(0);for(const Dt of V)Dt.time=-1/0;return}if(qt&&!it(qt)){qt=void 0,C=0,K.length=0,fe.length=0,Mt.length=0,c.value=0;for(const Dt of V)Dt.time=-1/0;de=-10,_e=ye=!1,D.copy(r.position)}for(let Dt=0;Dt<4&&Lt.size&&mt>=Kt;Dt++)ot(),Kt=Math.max(Kt,mt-De)+_i;const et=Be<C;et&&qt&&vt(qt);const Qe=!!p.call&&!!p.speaking,ht=!!p.call&&!p.micMuted;z=W(z,Qe||ht?1:0,4,De),e.getWorldDirection(Z),P.subVectors(r.position,e.position);const xt=P.length(),Ct=!et&&xt<14&&Z.dot(P)>.974*xt;Ct&&!X&&mt-pe>3&&(pe=mt),X=Ct,Pe=W(Pe,Ct?1:0,7,De),u.value=1-O(mt-pe,.08,1.16),f.value=W(f.value,Qe?(.3+.5*Math.abs(Math.sin(he*9.1)*Math.sin(he*2.7+1)))*(.6+.4*Math.abs(Math.sin(he*.9))):0,15,De),c.value=W(c.value,et?1:0,6,De),_e&&!et&&(de=mt,Oe.copy(r.position),D.copy(G).addScaledVector(Fe,G.dot(Fe)>q.dot(Fe)?.78:-.78),D.y=N(D.y,ge(D)+1.21,ge(D)+2.76),Le=mt+2.2,qt=void 0,ye=!1),_e=et,T=Math.min(1,T+De*4),r.visible=!0;const jt=mt-de,ci=jt<.64?Math.sin(jt*Math.PI/.32)*Math.exp(-3*jt):0,ii=mt-Rt,hs=!et&&ii<.52?Math.sin(ii*Math.PI/.52):0;ji();let Mi=et?oe?3.65:5.8:re(he,ht||Qe);if(ue.copy(G),ye&&(He+=De,r.position.distanceTo(se)<.72||He>(oe?.78:.34)?ye=!1:(ue.copy(se),Mi=oe?4.2:7)),et&&!ye&&!Lt.size){const Dt=Math.max(ie.x,ie.z);Dt>7?(ue.set(q.x+Math.cos(Be*1.5)*Dt*.5,0,q.z+Math.sin(Be*1.5)*Dt*.5),ue.y=Math.max(ge(ue)+3.2+Dt*.07,q.y+ie.y+.78)):(ue.addScaledVector(Fe,Math.min(1,Dt*.35)*Math.sin(Be*1.5)),ue.y+=.18*Math.sin(Be*2.6))}if(ue.y+=.055*Math.sin(he*1.45)+.02*Math.sin(he*2.7)+.28*ci+.42*hs,xn.copy(r.position),Gt(ue),$.multiplyScalar(1-2*Mi*De).addScaledVector(me.subVectors(ue,r.position),Mi*Mi*De),r.position.addScaledVector($,De),r.position.y=Math.max(r.position.y,ge(r.position)+.78),me.subVectors(r.position,e.position),Math.abs(me.y)<.7){const Dt=me.setY(0).length();Dt<.66&&(Dt<.001&&me.set(1,0,0),me.normalize(),r.position.addScaledVector(me,.66-Dt),$.addScaledVector(me,-Math.min(0,$.dot(me))))}Oi();const bi=$.length();me.subVectors(et?q:mt<ce?ne:e.position,r.position),Ct||et||Qe||ht||xt>8||bi>1.5?Re=0:mt>Ne&&(Re=Math.sin(he*1.9)>0?.88:-.91,Xe=mt+1.6+.4*Math.sin(he),Ne=mt+7+2*Math.sin(.6*he));const Na=Math.atan2(me.x,me.z)+Re*(1-O(mt-Xe,-.4,0)),er=Na+Yt(Math.atan2($.x,$.z)-Na)*O(bi,3,5),Ua=Yt(er-ve)*(1-Math.exp(-7*De));ve+=Ua;const Fa=N(-Math.atan2(me.y,Math.hypot(me.x,me.z)),-.65,.68);B=W(B,Fa*(1-O(bi,1,7))+.34*O(bi,1,12)+.03*Math.sin(he*1.1)+.38*ci+.06*f.value,9,De),Ue=W(Ue,.045*Math.sin(he*.9)+.14*z*Math.sin(.74*he+1)-N(Ua/Math.max(De,.001)*.05,-.3,.3),5,De),m.rotation.set(B,ve,Ue,"YXZ"),Ae.copy(me).normalize().applyQuaternion(Ve.copy(m.quaternion).invert()),l.value.x=W(l.value.x,N(Ae.x*1.7,-1,1),11,De),l.value.y=W(l.value.y,N(Ae.y*1.7,-1,1),11,De),d.quaternion.copy(e.quaternion);const tr=.1*hs*Math.cos(ii*Math.PI*4);r.scale.set(1-tr*.5,1+tr,1-tr*.5).multiplyScalar(.262*.86*T*(1+.012*Math.sin(2.3*he))),d.scale.setScalar(3.25+.8*hs+.15*Math.sin(he*1.69)+.26*f.value+.64*Math.max(ci,0)),o.value=he;const Io=Math.min(Math.abs(he%7.6-2.4),Math.abs(he%7.6-6.65));if(a.value=O(Io,.018,.1),E=S=0,et&&dn(),cn(et),ut(),Se+=De*(1+2.5*c.value),jt<.62){const Dt=jt/.62;for(let ds=0;ds<16;ds++){const Is=ds*Math.PI/8,Oa=.24+.68*Dt;ue.copy(Oe),ue.x+=Math.cos(Is)*Oa,ue.y+=(.28+.24*Math.sin(Is*3))*Dt-.46*Dt*Dt,ue.z+=Math.sin(Is)*Oa,U(ue,.48*(1-Dt),T*(1-Dt))}}for(let Dt=0;Dt<Math.floor(28*c.value);Dt++){const ds=Dt*2.4+Se*(.4+.2*Math.cos(Dt*5))*(Dt%2?1:-1),Is=(.48+.16*Math.cos(Dt*7))*(1+.5*c.value);ue.set(Math.cos(ds)*Is,.35*Math.sin(Dt*2.8)+.1*Math.sin(he*.8+Dt),Math.sin(ds)*Is),ue.addScaledVector($,-Math.min(.03+.16*(Dt/28),1.6/Math.max(.1,bi))),ue.add(r.position),U(ue,.17+.29*c.value,T*(.55+.42*Math.sin(Dt*9+he*2.4)))}w.visible=S>0,w.material.opacity=T*(.67+.12*Math.sin(he*5)),w.geometry.setDrawRange(0,S),S&&(R.needsUpdate=!0),M.visible=E>0,b.setDrawRange(0,E),E&&(_.needsUpdate=x.needsUpdate=A.needsUpdate=!0)}function Ki(){h.abort(),s.removeEventListener("childadded",hn),s.removeEventListener("childremoved",hn),w.removeFromParent(),w.geometry.dispose(),w.material.dispose(),M.removeFromParent(),b.dispose(),M.material.dispose(),r.removeFromParent(),m.geometry.dispose(),m.material.dispose(),d.geometry.dispose(),d.material.dispose()}return{update:Yn,begin:J,finish:be,build:Je,flyTo:we,building:()=>Lt.size>0||Be<C,dispose:Ki,snapshot:()=>({placed:ee,welcomed:Ge,riding:yi,yaw:ve,pitch:B,roll:Ue,pos:r.position.clone(),home:(_e?G:D).clone()}),restore(he){ee=he.placed,Ge=he.welcomed,yi=he.riding??!1,ve=he.yaw,B=he.pitch,Ue=he.roll,r.position.copy(he.pos),D.copy(he.home)}}}function Xb(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=Xn,u=1.75*.28,f=1.75*.55,h=1.3,p=r-h,g=r+.24,y=new k(0,Math.max(n(0,0),p),0),m=()=>Math.max(0,r-y.y);let d=!1,b=0;const _=()=>!d&&ee===void 0&&y.y<=p+.001,x=()=>_()&&e.position.y<r;let A=1.62,M=0,w=0,R=-1;const E=new Set,S=new AbortController,U={signal:S.signal};let L=!1,N=0,O=-.15,W=N,G=O,$=0,q=0,ie=0,ue=0,me=0,Ce=0,Fe=0,se=0,ge=!1,ee,T=!1,ve,B=!1;const Ue=()=>document.pointerLockElement===t,Be=()=>T||Ue(),C=()=>E.size>0||ge||me>0||ue>0||Math.abs(w)>.001||Math.abs($)+Math.abs(ie)+Math.abs(q)>.01,Se=document.createElement("div");Se.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",Se.hidden=!0,t.parentElement?.append(Se);function z(V,Q){if(!Number.isFinite(V)||!Number.isFinite(Q))return;const oe=t.parentElement?.dataset,Re=.0025*o(Number(oe?.sensitivity)||1,.1,5);W-=V*Re,G=o(G+Q*Re*(oe?.invertY==="true"?1:-1),-1.38,1.38)}function ce(){ve&&t.hasPointerCapture(ve.pointerId)&&t.releasePointerCapture(ve.pointerId),ve=void 0,B=!1}function de(){E.clear(),$=q=me=0,(d||_())&&(ie=0),ge=!1,T=!1,Se.hidden=!0,ce(),N=W,O=G,ze()}function Le(){de(),Ue()&&document.exitPointerLock()}function _e(V,Q){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(V)?(Q?E.has(V)||(E.add(V),V==="Space"&&!d&&!_()&&ee===void 0&&(me=.13),V==="KeyE"&&!d&&(ge=!0),V==="KeyG"&&!L&&ee===void 0&&!x()&&(d=!d,ie=me=0,d||(ue=Math.max(0,y.y-n(y.x,y.z))))):E.delete(V),!0):!1}window.addEventListener("summer:walk",V=>{const Q=V.detail;if(!Q||Q.captured===!1)return Le();Q.captured===!0&&(T=!0,Se.hidden=!1),T&&z(Q.dx??0,Q.dy??0),typeof Q.code=="string"&&typeof Q.down=="boolean"&&_e(Q.code,Q.down)},U);const Ye=V=>V.code||(V.key===" "?"Space":V.key.length===1?"Key"+V.key.toUpperCase():V.key);window.addEventListener("blur",Le,U),window.addEventListener("focusin",V=>{V.target!==t&&Le()},U),window.addEventListener("keydown",V=>{if(!L&&!Be()||V.defaultPrevented||V.isComposing||V.metaKey||V.ctrlKey||V.altKey)return;const Q=V.target===window?document.activeElement:V.target;if(!(Q!==t&&Q!==document.body&&Q!==document.documentElement)){if(V.key==="Tab"||V.key==="Escape"){Be()&&(V.preventDefault(),Le());return}_e(Ye(V),!0)&&V.preventDefault()}},U),window.addEventListener("keyup",V=>_e(Ye(V),!1),U),document.addEventListener("pointerlockchange",()=>{if(!Ue())return de();if(!L)return Le();ce(),Se.hidden=!1},U),document.addEventListener("mousemove",V=>{Ue()&&z(V.movementX,V.movementY)},U),t.addEventListener("pointerdown",V=>{if(!(!L||Be()||!V.isPrimary||V.button!==0||ve)&&(ve=V,t.setPointerCapture(V.pointerId),V.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},U),t.addEventListener("pointermove",V=>{if(!ve||ve.pointerId!==V.pointerId||Be())return;const Q=V.clientX-ve.clientX,oe=V.clientY-ve.clientY;!B&&Math.hypot(Q,oe)<=6||(B=!0,z(Q*1.6,oe*1.6),ve=V)},U),t.addEventListener("lostpointercapture",V=>{ve?.pointerId===V.pointerId&&ce()},U);const ne=(V,Q)=>n(V,Q,y.y+A);function D(V,Q){return V*V+Q*Q<=10816&&!i(V,Q,y.y,A)&&ne(V,Q)<=y.y+.45}function P(V,Q,oe){if(oe<=y.y||V*V+Q*Q>10816||ne(V,Q)>oe||i(V,Q,oe,A)||i(y.x,y.z,y.y,A+oe-y.y))return!1;let Re=y.y,Ne=oe;for(let Xe=0;Xe<7;Xe++){const X=(Re+Ne)*.5;i(V,Q,X,A)?Re=X:Ne=X}return w-=Ne-y.y,y.y=Ne,!0}function Z(V,Q,oe){const Re=y.x,Ne=y.z;if(D(Re+V,Ne+Q)||P(Re+V,Ne+Q,oe)){y.x+=V,y.z+=Q;return}let Xe=0,X=0;for(let rt=0;rt<12;rt++){const Mt=rt*Math.PI/6,Ht=Math.cos(Mt),St=Math.sin(Mt);D(Re+.13*Ht,Ne+.13*St)||(Xe+=Ht,X+=St)}const Pe=Xe*Xe+X*X;if(Pe<.01)return;const pe=V*Xe+Q*X;if(pe>0&&pe*pe>.955*Pe*(V*V+Q*Q))return;const Ae=Math.max(0,pe)/Pe,Ve=V-Ae*Xe,Ge=Q-Ae*X;D(Re+Ve,Ne+Ge)?(y.x+=Ve,y.z+=Ge):D(Re+V,Ne)?y.x+=V:D(Re,Ne+Q)&&(y.z+=Q)}let le=0;function Ee(V){if(le-=V,le>0)return;le=.2;const{x:Q,y:oe,z:Re}=y,Ne=ne(Q,Re);if(!i(Q,Re,oe,A)&&Ne<=oe+.45)return!d&&!_()&&!C()&&!L&&!Be()&&Math.abs(oe-Ne)>.005&&!i(Q,Re,oe-.025,A);for(let Xe=0;Xe<=8;Xe+=.2){const X=Xe?24:1;for(let Pe=0;Pe<X;Pe++){const pe=N+Pe*Math.PI*2/X,Ae=Q+Xe*Math.sin(pe),Ve=Re+Xe*Math.cos(pe);if(Ae*Ae+Ve*Ve>10816)continue;const Ge=ne(Ae,Ve),rt=d||_()||ue>0?Math.max(oe,Ge):Math.max(p,Ge);if(!i(Ae,Ve,rt,A)){y.set(Ae,rt,Ve),$=ie=q=me=w=0,ue=d?0:Math.max(0,rt-Math.max(Ge,p)),ze();return}}}}function Me(V,Q){const{x:oe,z:Re}=y,Ne=y.y-V,Xe=A-Q,X=Math.ceil(Math.max(Math.abs(Ne),Math.abs(Ne+Xe))/.18);for(let Pe=1;Pe<=X;Pe++){if(!i(oe,Re,V+Ne*Pe/X,Q+Xe*Pe/X))continue;let pe=(Pe-1)/X,Ae=Pe/X;for(let Ve=0;Ve<7;Ve++){const Ge=(pe+Ae)*.5;i(oe,Re,V+Ne*Ge,Q+Xe*Ge)?Ae=Ge:pe=Ge}y.y=V+Ne*pe,A=Q+Xe*pe,ie=0,Ne<0?ue=0:w=0;break}}function ze(){e.position.copy(y);const V=w>0&&i(y.x,y.z,y.y,A+w)?0:w;e.position.y+=(ee===void 0?A+V:1.06)+Fe,e.rotation.set(O+se,N,0,"YXZ");const Q=Number(_())|Number(x())<<1|Number(d)<<2|+(ee!==void 0)<<3;R!==Q&&(R=Q,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:_(),underwater:x(),flying:d,riding:ee!==void 0}})))}ze();const Oe=(V,Q)=>Number(E.has(V))-Number(E.has(Q));function ye(V,Q,oe){L&&!Q&&Le(),L=Q,L&&d&&(d=!1,ie=0,ue=Math.max(0,y.y-n(y.x,y.z))),V=o(V,0,.065);const Re=Oe("KeyD","KeyA"),Ne=Oe("KeyS","KeyW"),Xe=oe?.({position:y,active:L||Be(),interact:ge,throttle:-Ne,steer:Re,dt:V});ge=!1;const X=ee;if(ee=Xe,!(Xe===void 0&&Ee(V))&&!L&&!Be()&&!C()&&!_()&&X===void 0&&Xe===void 0)return;if(Xe!==void 0&&(X===void 0?(N=W=Xe,O=G=-.23):(N+=Xe-X,W+=Xe-X)),W+=Oe("ArrowLeft","ArrowRight")*2.2*V,G=o(G+Oe("ArrowUp","ArrowDown")*1.6*V,-1.38,1.38),N=a(N,W,35,V),O=a(O,G,35,V),se=a(se,0,13,V),Xe!==void 0){$=q=ie=ue=me=Fe=w=0,ze();return}X!==void 0&&(A=_()?1.54:1.62);const pe=E.has("ShiftLeft")||E.has("ShiftRight"),Ae=_(),Ve=Oe("Space","KeyC"),Ge=c(m(),u*.6,f),rt=d||Ae&&(x()||O<-.48)?O:0,Mt=Ve||-Ne*Math.sin(rt),Ht=Ne*(Ve?1:Math.cos(rt)),mt=(d?pe?15:6:l(pe?5.2:2.25,pe?4:2.5,Ge))/Math.max(1,Math.hypot(Re,Ht,Mt)),Lt=Math.cos(N),Kt=Math.sin(N),_i=d?9:Ae?7:14;$=a($,(Lt*Re+Kt*Ht)*mt,_i,V),q=a(q,(Lt*Ht-Kt*Re)*mt,_i,V);const qt=y.x,Fi=y.z,Bn=Math.ceil(Math.hypot($,q)*V/.075),yi=!d&&!Ae&&!ue&&!ie?y.y+.32:y.y;for(let Gt=0;Gt<Bn;Gt++)Z($*V/Bn,q*V/Bn,yi);const wn=y.y,un=A;let Hn=!1;const xn=ne(y.x,y.z);if(d){ie=a(ie,Mt*mt,10,V);const Gt=Math.max(xn,p),Oi=wn+ie*V;y.y=o(Oi,Gt,Math.max(70,Gt)),Oi!==y.y&&(ie=0),A=a(A,1.62,8,V),ue=w=me=0}else if(Ae&&xn<=p){const Gt=r-xn,Oi=l(1.54,.48,c(Gt,h,h+.88)),On=wn+A>r-.16?.68:.055;ie=a(ie,Mt?Mt*mt:On,8,V);const F=wn+A+ie*V,J=o(F,xn+Oi,g);J!==F&&(ie=0),y.y=Math.max(xn,J-1.54),A=J-y.y,ue=w=me=0}else{const Gt=Math.max(xn,p);Ae&&(ie=0),me>0&&ue===0&&!Ae&&(ie=6.8,me=0),me=Math.max(0,me-V),ie<=0&&ue===0&&Math.abs(wn-Gt)<=.45?(y.y=Gt,Hn=!Ae):(y.y=Math.max(Gt,wn+(ie-12*V)*V),ie=y.y>Gt?ie-24*V:0),ue=Math.max(0,y.y-Gt),A=a(A,_()?1.54:1.62,8,V)}Me(wn,un);const ni=wn-y.y;Hn&&Math.abs(ni)>.12&&(w+=ni),w=a(o(w,-.35,.35),0,16,V);const hn=Math.hypot(y.x-qt,y.z-Fi);if(d||_()||ue>0)b=0;else{b+=hn;const Gt=pe?1.12:.76;b>=Gt&&(b%=Gt,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:m()>.02,sprint:pe}})))}Ce+=hn;const ji=d||ue>0?0:Math.min(1,hn/Math.max(1e-5,V*5.2));M+=V*2.3+hn*.85;const qn=(Math.sin(M)*.02+Math.sin(M*.57)*.014)*c(y.y+A-r,.04,.22);Fe=a(Fe,_()?qn:Math.sin(5*Ce)*.035*ji,18,V),ze()}function He(){return{position:y.toArray(),eye:A,stroke:M,stepOffset:w,yaw:N,pitch:O,targetYaw:W,targetPitch:G,distance:Ce,bob:Fe,kick:se,vx:$,vz:q,vy:ie,lift:ue,jump:me,nativeCapture:T,playing:L,rideHeading:ee,flight:d,keys:[...E]}}function K(V){y.fromArray(V.position),d=V.flight??!1,le=b=0,A=V.eye??1.62,M=V.stroke??0,w=V.stepOffset??0,{yaw:N,pitch:O,targetYaw:W,targetPitch:G,distance:Ce,bob:Fe,kick:se,vx:$,vz:q,vy:ie,lift:ue,jump:me,nativeCapture:T,playing:L,rideHeading:ee}=V,E.clear();for(const Q of V.keys)E.add(Q);Se.hidden=!Be(),ze()}function fe(){d=ge=!1,b=0,ee=void 0,E.clear(),$=q=ie=ue=me=Ce=w=Fe=se=M=0,y.set(0,Math.max(n(0,0),p),0),N=W=0,O=G=-.15,A=_()?1.54:1.62,le=0,Ee(0),ze()}return{position:y,update:ye,captured:Be,walking:C,swimming:_,waterDepth:m,underwater:x,flying:()=>d,riding:()=>ee!==void 0,snapshot:He,restore:K,reset:fe,cast(){L&&(se=.019)},dispose(V=!1){S.abort(),ce(),!V&&Ue()&&document.exitPointerLock(),Se.remove()}}}const{sin:oo,cos:af,PI:fa,hypot:cf}=Math,{clamp:qb}=Xn;function Lc(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?qb(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function Yb(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new k),u=(g,y)=>g*g+y*y<1e4&&e(g,y)>n+.14&&!t(g,y),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function h(g,y,m,d){if(!u(g,y))return!1;l[0].set(g,e(g,y),y);for(let b=1;b<=o;b++){const _=a==="circuit"?(b-1)*2*fa/o:a==="slalom"?b===1?0:b%2?-.58:.58:.37*oo((b-1)*1.2),x=oo(m+_),A=af(m+_),M=l[b-1],w=b===1&&a!=="circuit"?4:d,R=l[b].set(M.x+w*x,0,M.z+w*A);if(!u(R.x,R.z))return!1;R.y=e(R.x,R.z);for(const S of[-c,c]){const U=R.x+A*S,L=R.z-x*S;if(!u(U,L)||Math.abs(e(U,L)-R.y)>.8)return!1}let E=M.y;for(let S=.21;S<w;S+=.21){const U=M.x+S*x,L=M.z+S*A,N=e(U,L);if(Math.abs(N-E)>.31||N<=n+.14||t(U,L))return!1;E=N}}return!0}const p=Math.atan2(r.x,r.z);for(const g of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const y of[5.6,4.3,3.5])if(h(i.x,i.z,p+g*fa/8,y))return l;f.sort(([g,y],[m,d])=>cf(g-i.x,y-i.z)-cf(m-i.x,d-i.z));for(const g of[5.6,4.3,3.5])for(const[y,m]of f)for(let d=0;d<16;d++)if(h(y,m,fa*.5+d*fa/8,g))return l;return[]}function jb(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new tt;u.name="Sun run";const f=new _n({color:16755991}),h=new _n({color:16776160}),p=new _n({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),g=new _n({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),y=new uo(1,.055,8,56),m=new uo(.97,.019,6,56),d=new uo(1,.108,6,56),b=new Pa(1),_=new tt;_.add(new st(y,f),new st(m,h),new st(d,g));const x=new st(y,p),A=new tt;for(const ye of[!0,!1]){const He=new st(b,h);He.scale.set(ye?.105:.25,ye?.32:.085,.1),A.add(He)}_.add(A);const M=new tn,w=new Ui(b,h,26);w.frustumCulled=!1;const R=new Ui(b,f,9);R.frustumCulled=!1,u.add(_,x,w,R);const E=document.createElement("div");E.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const S=document.createElement("div");S.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const U=document.createElement("span"),L=document.createElement("span");U.style.color="#ffe095",S.append(U,L);const N=document.createElement("div");N.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",E.append(S,N);let O;function W(){if(!(document.hidden||!window.AudioContext))try{O??=new AudioContext,O.state==="suspended"&&O.resume().catch(()=>{})}catch{}}function G(ye,He=0){if(!O||O.state!=="running")return;const K=O.currentTime+He,fe=O.createOscillator(),V=O.createGain();fe.frequency.value=329.63*2**(ye/12),V.gain.setValueAtTime(1e-4,K),V.gain.exponentialRampToValueAtTime(.085,K+.009),V.gain.exponentialRampToValueAtTime(1e-4,K+.42),fe.connect(V),V.connect(O.destination),fe.onended=()=>{fe.disconnect(),V.disconnect()},fe.start(K),fe.stop(K+.43)}let $=Lc(!0),q,ie=!1,ue=0;const me=ye=>a.toggleAttribute("data-racing",ye);let Ce=[],Fe="idle",se="",ge=0,ee=0,T=0,ve=-10,B=0,Ue;const Be=ye=>Math.max(0,ye).toFixed(2)+"s",C={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},Se=new k,z=new k;function ce(ye,He){const K=Ce[He-1],fe=Ce[He];ye.position.copy(fe),ye.position.y+=Math.max(1.1,$.radius),ye.rotation.y=Math.atan2(K.x-fe.x,K.z-fe.z),ye.scale.setScalar($.radius)}function de(){const ye=Ce[B],He=Ce[B+1];ce(_,B+1),x.visible=B+1<$.count,x.visible&&ce(x,B+2);for(let K=0;K<R.count;K++)z.lerpVectors(ye,He,(K+1)/(R.count+1)),M.position.set(z.x,i(z.x,z.z)+.15,z.z),M.rotation.set(0,_.rotation.y,0),M.scale.set(.045,.06,.135),M.updateMatrix(),R.setMatrixAt(K,M.matrix);R.instanceMatrix.needsUpdate=!0}function Le(){if(!(!Ce.length||c()||l())){if(ie){const[ye,He]=Ce,K=Math.atan2(ye.x-He.x,ye.z-He.z);n.restore({...n.snapshot(),position:ye.toArray(),yaw:K,targetYaw:K,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}_e()}}function _e(){Fe="ready",ee=B=T=0,ve=-10,_.visible=R.visible=!0,w.visible=!1,de(),me(!1),L.style.color="white",U.textContent=C[$.layout],L.textContent="Run through the gold ring to start",N.textContent=""}function Ye(){Ue?.abort(),Ue=void 0,u.removeFromParent(),E.remove(),me(!1),Fe="idle",Ce=[],q=void 0,B=ee=ge=0}function ne(ye,He){if(q=ye,$=Lc(ye),e.getWorldDirection(Se),Ce=He??Yb($,i,r,o,n.position,Se),a.append(E),T=0,!Ce.length){Fe="blocked",me(!1),u.removeFromParent(),U.textContent="No clear route",L.textContent="Try fewer rings",N.textContent="";return}se="summer.run."+JSON.stringify([$,Ce.map(V=>[V.x.toFixed(1),V.z.toFixed(1)])]);try{ge=Number(So.getItem(se))||0}catch{ge=0}if(u.parent||s.add(u),_e(),Ue)return;Ue=new AbortController;const{signal:K}=Ue,fe=()=>{(ie||Fe!=="ready")&&Le()};window.addEventListener("keydown",V=>{V.repeat||V.isComposing||V.ctrlKey||V.altKey||V.metaKey||V.defaultPrevented||V.target instanceof HTMLElement&&V.target.matches("textarea,input,[contenteditable=true]")||!ie&&!n.captured()||(W(),V.code==="KeyR"&&fe())},{signal:K}),window.addEventListener("summer:walk",V=>{const Q=V.detail;Q?.code==="KeyR"&&Q.down&&fe(),Q?.down&&W()},{signal:K}),window.addEventListener("summer:restart",Le,{signal:K}),t.addEventListener("pointerdown",W,{signal:K})}function D(ye){Fe=ye?"expired":"finished",ue=T,me(!1),_.visible=x.visible=R.visible=!1;const He=!ye&&(!ge||ee<ge);if(He){ge=ee;try{So.setItem(se,String(ge))}catch{}}U.textContent=ye?"Time up":He?"Personal best":"Finished",L.textContent=Be(ee),N.textContent=(ge&&!He?"Best "+Be(ge)+" · ":"")+"R to retry",ye?(G(3),G(-2,.15)):(G(12,.09),G(16,.19),G(19,.3),G(24,.46))}function P(ye,He){return ye.layout===He.layout&&ye.count===He.count&&ye.seconds===He.seconds&&ye.radius===He.radius}function Z(ye){return ye.length&&ye.every((He,K)=>{if(r(He.x,He.z))return!1;if(K===0)return!0;for(let fe=.05;fe<1;fe+=.05)if(z.lerpVectors(ye[K-1],He,fe),r(z.x,z.z))return!1;return!0})}function le(){if(Ce.length)return{rules:$,route:Ce,phase:Fe,index:B,elapsed:ee,time:T,finishedAt:ue,progress:U.textContent,guide:N.textContent}}function Ee(ye,He){if(P(Lc(He),ye.rules)){if(!Z(ye.route))return ne(He);Ce!==ye.route&&ne(He,ye.route),{phase:Fe,index:B,elapsed:ee,time:T,finishedAt:ue}=ye,Fe==="running"?(me(!0),U.textContent=ye.progress,de()):(Fe==="finished"||Fe==="expired")&&(_.visible=x.visible=R.visible=!1,U.textContent=ye.progress,L.textContent=Be(ee),N.textContent=ye.guide)}}function Me(ye,He,K=!1){const fe=K!==ie;if(ie=K,!He){Fe!=="idle"&&Ye();return}if(q!==He){const oe=Lc(He);P(oe,$)&&Z(Ce)?q=He:ne(He)}T+=ye;const V=l()||c()||!ie&&(n.flying()||n.swimming());if(Fe==="blocked"){E.hidden=V||T>5;return}if(fe){if(ie&&!c())Le();else if(_e(),!ie&&!ye)return}if(V){E.hidden=!0,Fe==="running"&&!l()&&_e(),me(!1);return}if((Fe==="expired"||Fe==="finished")&&!ie&&T-ue>5&&(_e(),T=12),Fe==="running"&&!a.hasAttribute("data-racing")&&me(!0),E.hidden=!1,Fe==="running"||Fe==="ready"){if(A.rotation.z=T*.84,A.position.y=.09*oo(T*3),g.opacity=.23+.08*af(T*4),Fe==="running"){ee+=ye;const Pe=$.seconds-ee;if(L.textContent=Be($.seconds?Pe:ee),L.style.color=$.seconds&&Pe<3?"#ffb99b":"white",$.seconds&&Pe<=0){D(!0);return}}const oe=Ce[B+1],Re=oe.x-n.position.x,Ne=oe.z-n.position.z,Xe=cf(Re,Ne);e.getWorldDirection(Se);const X=Math.atan2(Se.x*Ne-Se.z*Re,Se.x*Re+Se.z*Ne);Fe==="ready"&&!ie&&T>9&&(Xe>6||Math.abs(X)>1)&&(E.hidden=!0),Math.abs(X)>.78?N.textContent=X<0?"← Turn left":"Turn right →":Fe==="running"?N.textContent="Shift to sprint · R to retry":N.textContent="WASD to move · Shift to sprint"+(ge?" · Best "+Be(ge):""),Xe<=$.radius*.92&&Math.abs(n.position.y-oe.y)<1.6&&(ve=T,w.position.copy(_.position),w.rotation.copy(_.rotation),G([0,2,4,7,9,12,14,16][B%8]),n.cast(),Fe="running",me(!0),U.textContent=++B+" / "+$.count,L.textContent=Be($.seconds?$.seconds-ee:ee),B===$.count?D(!1):de())}const Q=T-ve;if(w.visible=Q<.54,w.visible){const oe=Q/.54;for(let Re=0;Re<w.count;Re++){const Ne=Re*fa*2/w.count,Xe=$.radius*(.8+oe*(.8+.3*oo(Re*3)));M.position.set(af(Ne)*Xe,oo(Ne)*Xe-oe*oe*.7,oo(Re)*oe),M.rotation.set(oe,Ne,Ne+oe),M.scale.set(.17,.035,.06).multiplyScalar(1-oe),M.updateMatrix(),w.setMatrixAt(Re,M.matrix)}w.instanceMatrix.needsUpdate=!0}}function ze(){Ye(),O&&O.close().catch(()=>{}),w.dispose(),R.dispose();for(const ye of[y,m,d,b,h,f,p,g])ye.dispose()}function Oe(){return{phase:Fe,gate:B,total:$.count,elapsed:ee,best:ge}}return{update:Me,state:Oe,save:le,resume:Ee,dispose:ze}}const aa=new k;function Ai(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;aa.copy(e),aa[n]=0,aa.normalize();const l=.5*o/(o+a),u=1-aa.angleTo(s)/c;return Math.sign(aa[t])===1?u*l:a/(o+a)+l+l*(1-u)}class Kb extends Ls{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new k,c=new k,l=new k(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,g=new k,y=.5/i;for(let m=0,d=0;m<u.length;m+=3,d+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*r,u[m+1]=l.y*Math.sign(a.y)+c.y*r,u[m+2]=l.z*Math.sign(a.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),h[d+0]=Ai(g,c,"z","y",r,n),h[d+1]=1-Ai(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),h[d+0]=1-Ai(g,c,"z","y",r,n),h[d+1]=1-Ai(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),h[d+0]=1-Ai(g,c,"x","z",r,e),h[d+1]=Ai(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),h[d+0]=1-Ai(g,c,"x","z",r,e),h[d+1]=1-Ai(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),h[d+0]=1-Ai(g,c,"x","y",r,e),h[d+1]=1-Ai(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),h[d+0]=Ai(g,c,"x","y",r,e),h[d+1]=1-Ai(g,c,"y","x",r,t);break}}}const ip={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},lf=Math.PI/180;function $b([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new Kb(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new Ao(.5,20,12):new Ni(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:h,normal:p,uv:g}=f.attributes,y=new at(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),m=new Float32Array(h.count*3),d=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let b=0;b<h.count;b++){let _=g.getX(b),x=g.getY(b);if(u){const M=Math.floor(b*3/h.count),w=M===0?o:i,R=M===1?o:r;_*=w/l,x*=R/l,a==="planks"&&R>w&&([_,x]=[x,-_])}else s!=="ball"&&Math.abs(p.getY(b))>.9999?(_*=i/l,x*=o/l):(_*=d,x*=r/l);g.setXY(b,_+e*.317,x+n*.413);const A=.88+.12*(h.getY(b)/r+.5);m[3*b]=y.r*A,m[3*b+1]=y.g*A,m[3*b+2]=y.b*A}return f.setAttribute("color",new an(m,3)),f.clearGroups(),f.rotateY(c*lf).translate(e,t,n)}function Zb(s){const e=new tt;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new tt;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(ip,a[7])?a[7]:"paint",l=o.get(c)??[];l.push($b(a,c==="paint"?1:ip[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Ln({roughness:.7}):wb(a);l.vertexColors=!0;const u=new st(c.length===1?c[0]:wM(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return uf.delete(s),e}function Jb(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const h=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:h,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*lf),cos:Math.cos(u*lf)})}return{radius:e,bodies:t}}const uf=new WeakMap;function f0(s){let e=uf.get(s);return e||(e=Jb(s),uf.set(s,e)),e}function Qb(s){return f0(s).radius}function e2(s,e,t,n,i=0,r=1.62){for(const o of f0(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const b=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-b*b))}const u=e-o.x,f=t-o.z,{sin:h,cos:p}=o,g=o.a*l,y=o.b*l,m=Math.abs(u*p-f*h),d=Math.abs(u*h+f*p);if(!(m>g+n||d>y+n)){if(o.box){if(m<=g&&d<=y||Math.max(0,m-g)**2+Math.max(0,d-y)**2<n*n)return!0}else if(g===y){if(m*m+d*d<=(g+n)**2)return!0}else if((m/(g+n))**2+(d/(y+n))**2<=1)return!0}}return!1}function t2(s,e,t,n,i=-.75,r){const o=Sb(),a=new Map;new k,new k,new k,new k,new k;const c=new I1;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(m,d,b,_,x=!1){let A=1/0,M=-1/0;const w=x?12:2;for(let S=-w;S<=w;S++){const U=2.76*S/w;for(let L=-w;L<=w;L++){const N=2.15*L/w,O=t(m+_*U+b*N,d-b*U+_*N);A=Math.min(A,O),M=Math.max(M,O)}}const R=t(m+3.14*b,d+3.14*_),E=Math.max(R,M-.2);return{lo:A,hi:M,entry:R,base:E}}function h(m,d,b=d){}function p(m){m.removeFromParent(),m.traverse(d=>{if(d instanceof st){d.geometry.dispose();for(const b of[d.material].flat())b.dispose()}})}function g(m,d,b,_){if(m!=="bridge"&&m!=="house"&&m!=="tower")return{y:m==="water"||m==="boat"?i:t(d,b),depth:0,drop:0};const x=Math.sin(_),A=Math.cos(_),{lo:M,hi:w,base:R,entry:E}=f(d,b,x,A,!0);let S=R,U=M;if(m==="bridge"){const L=[-5,5].map(N=>t(d+N*x,b+N*A));S=Math.max(i+.06,...L.map(N=>N-.11)),U=Math.min(...L);for(const N of[-1.48,1.48])for(const O of[-5.39,-4.61,4.61,5.39])U=Math.min(U,t(d+N*A+O*x,b-N*x+O*A))}else m==="tower"&&(S=Math.max(t(d,b),w-.5));return{y:S,depth:S-U,drop:R-E}}function y(m=[],d=!0){if(!Array.isArray(m))return;const b=new Set;for(const x of m){if(!(x?.kind==="prop"?Array.isArray(x.pieces)&&x.pieces.length&&x.pieces.every(M=>Array.isArray(M)&&["box","ball","cylinder","cone"].includes(M[0])&&M.length>=8&&M.slice(1,7).every(Number.isFinite)&&Math.min(M[4],M[5],M[6])>0&&typeof M[7]=="string"&&Number.isFinite(M[8]??0)):["house","tower","bridge"].includes(x?.kind))||!x.id||b.has(x.id)||![x.x,x.z,x.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");b.add(x.id)}const _=new Set(a.keys());for(const x of m){_.delete(x.id);const A=JSON.stringify(x),M=a.get(x.id);if(M?.key===A)continue;const w=JSON.stringify([x.kind,x.x,x.z,x.yaw,x.color,x.pieces,x.anchor]);if(M?.structure===w){Bb(M.group,x.style,x.finishes),Object.assign(M.group.userData,{style:x.style,finishes:x.finishes}),d&&n.build(M.group),M.key=A;continue}const{x:R,z:E}=x,S=x.yaw??0,U=x.kind==="prop"?x.pieces:void 0,{y:L,depth:N,drop:O}=g(U&&x.anchor==="water"?"water":x.kind,R,E,S),W=U?Zb(U):Hb(x.kind,x.color,x.style,x.finishes,N,O);W.userData.summerPart=x.kind,W.userData.summerLevelId=x.id,Object.assign(W.userData,{style:x.style,finishes:x.finishes,stepDrop:O}),U&&(W.userData.pieces=U,W.userData.radius=Math.max(.6,Qb(U)+.28)),W.position.set(R,L,E),W.rotation.y=S,M&&p(M.group),s.add(W),a.set(x.id,{key:A,structure:w,group:W}),d&&n.build(W)}for(const x of _)p(a.get(x).group),a.delete(x)}return{sync:y,look:h,foundation:g,target:()=>l,baseHeight:(m,d,b,_=0)=>g(m,d,b,_).y,ids:()=>[...a.keys()],object:m=>a.get(m)?.group,floor(m,d,b){let _;for(const{group:x}of a.values()){const A=m-x.position.x,M=d-x.position.z;if(A*A+M*M>36)continue;const w=Math.sin(x.rotation.y),R=Math.cos(x.rotation.y),E=b===void 0?void 0:b-x.position.y,S=zb(x.name,A*R-M*w,A*w+M*R,x.userData.stepDrop,E);S!==void 0&&(_=Math.max(_??-1/0,x.position.y+S))}return _},update(m){let d=!1;for(const{group:b}of a.values())Ob(b,e.position,m)&&(d=!0);return d},blocks(m,d,b,_){for(const{group:x}of a.values()){const A=m-x.position.x,M=d-x.position.z;if(A*A+M*M>(x.userData.radius??6)**2)continue;const w=Math.sin(x.rotation.y),R=Math.cos(x.rotation.y),E=b===void 0?void 0:b-x.position.y;if(x.userData.pieces){if(e2(x.userData.pieces,A*R-M*w,A*w+M*R,.28,E,_))return!0}else if(kb(x.name,A*R-M*w,A*w+M*R,.28,x,E,_))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:m}of a.values())p(m)}}}const n2=!1,i2=!1,s2="day",r2=[],o2={rings:n2,swing:i2,mood:s2,builds:r2};document.documentElement.dataset.summerSketch="true";const{view:fn,part:Wn,commit:sp,current:rp}=bM(),{scene:zn,renderer:eo,canvas:Gs,camera:$n}=fn,Ic=Wn("sound",Gb,Gs.parentElement),to="levels/main.level.json",op=rb,ap=void 0;if(op!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),Ic.update(a,!0),n.update(fn.time+=o,o,a||!n.building())},e=function(o){if(!rp())return;fn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=Wn("game",cb,op,fn),n=Wn("gameCompanion",np,zn,$n,void 0,void 0,!1);fn.ground=()=>0,fn.collisions=()=>!1,eo.shadowMap.enabled=eo.shadowMap.autoUpdate=!0;const i=sp(void 0,{activeScene:to,getState:()=>({game:t.state(),eye:$n.position.toArray(),direction:$n.getWorldDirection(new k).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),Ic.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:h.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:g.save(),race:p.save()}},e=function(w){c.restore(w.boat),l.restore(w.rowing);const R=w.relay&&!d.swing?w.relay.home:w.player;h.restore({...R,keys:[],playing:!1,nativeCapture:fn.nativeCapture}),d.swing&&w.relay&&g.resume(w.relay),!d.swing&&d.rings&&w.race&&p.resume(w.race,d.rings)},t=function(w,R){const E=fn.time+=w;h.update(w,R,c.control),g.update(w,R,d.swing),f.update(w)&&(eo.shadowMap.needsUpdate=!0),f.look(E,R||h.captured()||h.walking(),h.captured()),m.update(R),Ic.update(R),p.update(w,!d.swing&&d.rings,R),i.update(E),o.update(E),u.update(E,w,R),c.update(E,R),l.update(E,w,R,h.position,d.rowing),y.update(R,d.mood),r.update($n.position),a.update(E);const S=new Set(d.builds?.map(O=>O.id)??[]),U=new Set([]);if(ap?.previousLevel!==d.activeScene||!S.equals(U)||ap?.irrigationCached===!1){d.irrigation={};for(const O of d.builds??[])if(O.kind==="plot"&&O.x!==void 0&&O.z!==void 0){const G=Math.hypot(O.x,O.z)<30&&Math.abs((O.y??0)-b)<5;d.irrigation[O.id]=G;const $=f.object(O.id);$&&($.traverse(q=>{q.userData&&q.userData.waterDrop&&(q.userData.waterDrop.visible=G),q.userData&&q.userData.glowMat&&(q.material.opacity=G?1:.7,q.material.needsUpdate=!0)}),O.watered=G)}}},n=function(w){if(!rp())return;fn.frame=requestAnimationFrame(n);const R=x.getMode()==="play";if(!R&&!h.captured()&&!h.walking()&&w>M&&w-M<32.333333333333336)return;const E=Math.min(.06,(w-M)/1e3);M=w,R||t(E,!1),x.tick(E,S=>t(S,!0))};fn.parts.has("game")&&($n.copy(new Fn(68,$n.aspect,.08,1200),!1),zn.background=zn.environment=zn.fog=null);const i=Wn("mountains",gb,zn),r=Wn("valley",ub,zn,eo),o=Wn("grass",Cb,zn,r.ground),a=Wn("water",xb,zn,eo,$n),c=Wn("boat",Tb,zn,a.level,Gs.parentElement,r.ground,fn.blocks),l=Wn("rowingChallenge",yb,zn,Gs.parentElement,a.level,c),u=Wn("summer",np,zn,$n,r.ground,r.avoidance),f=Wn("site",t2,zn,$n,r.ground,u,a.level,r.clearSite);fn.ground=(w,R,E)=>f.floor(w,R,E)??r.ground(w,R);const h=Wn("player",Xb,zn,$n,Gs,fn.support,fn.blocks,a.level),p=Wn("pulse",jb,zn,$n,Gs,h,fn.support,fn.blocks,a.level),g=Wn("swing",Ub,zn,$n,Gs,h),y=Wn("direction",Ib,zn,Gs),m=Wn("hand",Vb,zn,$n,Gs,f,fn.place,fn.finish);let d=o2;const b=-.75;f.sync(d.builds,!1),d.irrigation=d.irrigation??{};let _;fn.bridge?.getMode()==="play"&&(_=s());const x=sp(h,{activeScene:to,getState:()=>({swimming:h.swimming(),underwater:h.underwater(),flying:h.flying(),swing:g.state(),mood:y.state(),rowing:l.state(),race:p.state(),player:h.position.toArray(),boat:c.state(),rings:d.rings,builds:f.ids(),eye:$n.position.toArray(),direction:$n.getWorldDirection(new k).toArray(),target:f.target()}),setMode(w){const R=w==="play";Ic.update(R),m.update(R),R&&(_&&(p.update(0,!d.swing&&d.rings,!1),g.update(0,!1,d.swing)),_??=s(),c.reset(),l.reset(),h.reset()),p.update(0,!d.swing&&d.rings,R),g.update(0,R,d.swing),R||(h.update(0,!1),_&&(e(_),_=void 0),f.look(fn.time,!1))},loadScene:A},u.build,t);window.addEventListener("summer:water-plot",w=>{const R=d.builds?.filter(E=>E.kind==="plot")??[];for(const E of R){d.irrigation||(d.irrigation={}),d.irrigation[E.id]=!0;const S=f.object(E.id);S&&S.traverse(U=>{U instanceof st&&(U.userData&&U.userData.glowMat&&(U.userData.glowMat.opacity=1),U.material&&(U.material.needsUpdate=!0))})}});async function A(w){const R=++fn.levelVersion;if(w.replace(/^\.\//,"")!==to)throw new Error("Unknown level "+w);const E=await fetch("./"+to,{cache:"no-store"});if(!E.ok)throw new Error("Cannot load "+to);const S=await E.json();if(R===fn.levelVersion){if(!Array.isArray(S?.builds))throw new Error("Incomplete level. Kept the current world.");if(fn.options.loadScene!==A)return fn.options.loadScene?.(to);f.sync(S.builds),eo.shadowMap.needsUpdate=!0,d=S}}let M=performance.now();n(M)}document.querySelector("#summer-loader")?.remove();const a2=document.getElementById("loader-overlay"),c2=document.getElementById("loader-percent");document.getElementById("loader-subtext");const l2=document.getElementById("loader-progress-fill");setTimeout(()=>{a2.classList.add("is-hidden")},1e3);let ca=0;const u2=setInterval(()=>{ca+=Math.random()*15,ca>=95&&(ca=95,clearInterval(u2)),c2.textContent=Math.round(ca)+"%",l2.style.width=ca+"%"},200);
