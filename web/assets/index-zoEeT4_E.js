(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cf="172",k0=0,dh=1,z0=2,op=1,ap=2,Rs=3,rs=0,Qn=1,gi=2,Qs=0,ao=1,xa=2,ph=3,mh=4,B0=5,pr=100,H0=101,V0=102,G0=103,W0=104,X0=200,q0=201,Y0=202,j0=203,au=204,cu=205,K0=206,$0=207,Z0=208,J0=209,Q0=210,em=211,tm=212,nm=213,im=214,lu=0,uu=1,fu=2,po=3,hu=4,du=5,pu=6,mu=7,cp=0,sm=1,rm=2,er=0,om=1,am=2,cm=3,lm=4,um=5,fm=6,hm=7,gu="attached",dm="detached",lp=300,mo=301,go=302,xu=303,vu=304,Vc=306,os=1e3,Zs=1001,Oc=1002,ei=1003,up=1004,ca=1005,oi=1006,Rc=1007,Ps=1008,as=1009,fp=1010,hp=1011,va=1012,lf=1013,_r=1014,Wi=1015,Eo=1016,uf=1017,ff=1018,xo=1020,dp=35902,pp=1021,mp=1022,Ci=1023,gp=1024,xp=1025,co=1026,vo=1027,Gc=1028,hf=1029,vp=1030,df=1031,pf=1033,Cc=33776,Pc=33777,Lc=33778,Ic=33779,_u=35840,yu=35841,Mu=35842,bu=35843,wu=36196,Su=37492,Eu=37496,Tu=37808,Au=37809,Ru=37810,Cu=37811,Pu=37812,Lu=37813,Iu=37814,Du=37815,Nu=37816,Uu=37817,Fu=37818,Ou=37819,ku=37820,zu=37821,Dc=36492,Bu=36494,Hu=36495,_p=36283,Vu=36284,Gu=36285,Wu=36286,_a=2300,ya=2301,pl=2302,gh=2400,xh=2401,vh=2402,pm=2500,mm=0,yp=1,Xu=2,gm=3200,xm=3201,Mp=0,vm=1,$s="",vn="srgb",ti="srgb-linear",kc="linear",rn="srgb",Dr=7680,_h=519,_m=512,ym=513,Mm=514,bp=515,bm=516,wm=517,Sm=518,Em=519,qu=35044,Tm=35048,yh="300 es",Ls=2e3,zc=2001;class To{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mh=1234567;const fa=Math.PI/180,_o=180/Math.PI;function Pi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function It(s,e,t){return Math.max(e,Math.min(t,s))}function mf(s,e){return(s%e+e)%e}function Am(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Rm(s,e,t){return s!==e?(t-s)/(e-s):0}function ha(s,e,t){return(1-t)*s+t*e}function Cm(s,e,t,n){return ha(s,e,1-Math.exp(-t*n))}function Pm(s,e=1){return e-Math.abs(mf(s,e*2)-e)}function Lm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Im(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Dm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Nm(s,e){return s+Math.random()*(e-s)}function Um(s){return s*(.5-Math.random())}function Fm(s){s!==void 0&&(Mh=s);let e=Mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(s){return s*fa}function km(s){return s*_o}function zm(s){return(s&s-1)===0&&s!==0}function Bm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Hm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Vm(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Gi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Xn={DEG2RAD:fa,RAD2DEG:_o,generateUUID:Pi,clamp:It,euclideanModulo:mf,mapLinear:Am,inverseLerp:Rm,lerp:ha,damp:Cm,pingpong:Pm,smoothstep:Lm,smootherstep:Im,randInt:Dm,randFloat:Nm,randFloatSpread:Um,seededRandom:Fm,degToRad:Om,radToDeg:km,isPowerOfTwo:zm,ceilPowerOfTwo:Bm,floorPowerOfTwo:Hm,setQuaternionFromProperEuler:Vm,normalize:Qt,denormalize:Gi};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pt{constructor(e,t,n,i,r,o,a,c,l){Pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],y=i[0],m=i[3],d=i[6],b=i[1],_=i[4],x=i[7],A=i[2],M=i[5],w=i[8];return r[0]=o*y+a*b+c*A,r[3]=o*m+a*_+c*M,r[6]=o*d+a*x+c*w,r[1]=l*y+u*b+f*A,r[4]=l*m+u*_+f*M,r[7]=l*d+u*x+f*w,r[2]=h*y+p*b+g*A,r[5]=h*m+p*_+g*M,r[8]=h*d+p*x+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,p=l*r-o*c,g=t*f+n*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=f*y,e[1]=(i*l-u*n)*y,e[2]=(a*n-i*o)*y,e[3]=h*y,e[4]=(u*t-i*c)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ml.makeScale(e,t)),this}rotate(e){return this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ml=new Pt;function wp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ma(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gm(){const s=Ma("canvas");return s.style.display="block",s}const bh={};function no(s){s in bh||(bh[s]=!0,console.warn(s))}function Wm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Xm(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qm(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const wh=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){const s={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rn&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rn&&(i.r=lo(i.r),i.g=lo(i.g),i.b=lo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$s?kc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ti]:{primaries:e,whitePoint:n,transfer:kc,toXYZ:wh,fromXYZ:Sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:rn,toXYZ:wh,fromXYZ:Sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),s}const Wt=Ym();function Is(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Nr;class jm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nr===void 0&&(Nr=Ma("canvas")),Nr.width=e.width,Nr.height=e.height;const n=Nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ma("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Is(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Is(t[n]/255)*255):t[n]=Is(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Km=0;class Sp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(gl(i[o].image)):r.push(gl(i[o]))}else r=gl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function gl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $m=0;class mn extends To{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,n=Zs,i=Zs,r=oi,o=Ps,a=Ci,c=as,l=mn.DEFAULT_ANISOTROPY,u=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Pi(),this.name="",this.source=new Sp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case Zs:e.x=e.x<0?0:1;break;case Oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case Zs:e.y=e.y<0?0:1;break;case Oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=lp;mn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,n=0,i=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],g=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(p+1)/2,A=(d+1)/2,M=(u+h)/4,w=(f+y)/4,C=(g+m)/4;return _>x&&_>A?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=M/n,r=w/n):x>A?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=M/i,r=C/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=w/r,i=C/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-y)/b,this.z=(h-u)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zm extends To{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Sp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends Zm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ep extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ei,this.minFilter=ei,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jm extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ei,this.minFilter=ei,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(f!==y||c!==h||l!==p||u!==g){let m=1-a;const d=c*h+l*p+u*g+f*y,b=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){const A=Math.sqrt(_),M=Math.atan2(A,d*b);m=Math.sin(m*M)/A,a=Math.sin(a*M)/A}const x=a*b;if(c=c*m+h*x,l=l*m+p*x,u=u*m+g*x,f=f*m+y*x,m===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*p-l*h,e[t+1]=c*g+u*h+l*f-a*p,e[t+2]=l*g+u*p+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),h=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xl=new z,Eh=new cs;class Sn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(r,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),Ya.subVectors(this.max,Ho),Ur.subVectors(e.a,Ho),Fr.subVectors(e.b,Ho),Or.subVectors(e.c,Ho),ks.subVectors(Fr,Ur),zs.subVectors(Or,Fr),rr.subVectors(Ur,Or);let t=[0,-ks.z,ks.y,0,-zs.z,zs.y,0,-rr.z,rr.y,ks.z,0,-ks.x,zs.z,0,-zs.x,rr.z,0,-rr.x,-ks.y,ks.x,0,-zs.y,zs.x,0,-rr.y,rr.x,0];return!vl(t,Ur,Fr,Or,Ya)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,Ur,Fr,Or,Ya))?!1:(ja.crossVectors(ks,zs),t=[ja.x,ja.y,ja.z],vl(t,Ur,Fr,Or,Ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bs=[new z,new z,new z,new z,new z,new z,new z,new z],ki=new z,qa=new Sn,Ur=new z,Fr=new z,Or=new z,ks=new z,zs=new z,rr=new z,Ho=new z,Ya=new z,ja=new z,or=new z;function vl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){or.fromArray(s,r);const a=i.x*Math.abs(or.x)+i.y*Math.abs(or.y)+i.z*Math.abs(or.z),c=e.dot(or),l=t.dot(or),u=n.dot(or);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Qm=new Sn,Vo=new z,_l=new z;class qi{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Qm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const t=Vo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(_l)),this.expandByPoint(Vo.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ws=new z,yl=new z,Ka=new z,Bs=new z,Ml=new z,$a=new z,bl=new z;class yr{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){yl.copy(e).add(t).multiplyScalar(.5),Ka.copy(t).sub(e).normalize(),Bs.copy(this.origin).sub(yl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ka),a=Bs.dot(this.direction),c=-Bs.dot(Ka),l=Bs.lengthSq(),u=Math.abs(1-o*o);let f,h,p,g;if(u>0)if(f=o*c-a,h=o*a-c,g=r*u,f>=0)if(h>=-g)if(h<=g){const y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(yl).addScaledVector(Ka,h),p}intersectSphere(e,t){ws.subVectors(e.center,this.origin);const n=ws.dot(this.direction),i=ws.dot(ws)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,n,i,r){Ml.subVectors(t,e),$a.subVectors(n,e),bl.crossVectors(Ml,$a);let o=this.direction.dot(bl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bs.subVectors(this.origin,e);const c=a*this.direction.dot($a.crossVectors(Bs,$a));if(c<0)return null;const l=a*this.direction.dot(Ml.cross(Bs));if(l<0||c+l>o)return null;const u=-a*Bs.dot(bl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,n,i,r,o,a,c,l,u,f,h,p,g,y,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,h,p,g,y,m)}set(e,t,n,i,r,o,a,c,l,u,f,h,p,g,y,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/kr.setFromMatrixColumn(e,0).length(),r=1/kr.setFromMatrixColumn(e,1).length(),o=1/kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,p=o*f,g=a*u,y=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=h-y*l,t[9]=-a*c,t[2]=y-h*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,p=c*f,g=l*u,y=l*f;t[0]=h+y*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=y+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,p=c*f,g=l*u,y=l*f;t[0]=h-y*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,p=o*f,g=a*u,y=a*f;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+y,t[1]=c*f,t[5]=y*l+h,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,p=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+g,t[10]=h-y*f}else if(e.order==="XZY"){const h=o*c,p=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+y,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eg,e,tg)}lookAt(e,t,n){const i=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Hs.crossVectors(n,di),Hs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Hs.crossVectors(n,di)),Hs.normalize(),Za.crossVectors(di,Hs),i[0]=Hs.x,i[4]=Za.x,i[8]=di.x,i[1]=Hs.y,i[5]=Za.y,i[9]=di.y,i[2]=Hs.z,i[6]=Za.z,i[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],y=n[6],m=n[10],d=n[14],b=n[3],_=n[7],x=n[11],A=n[15],M=i[0],w=i[4],C=i[8],T=i[12],E=i[1],U=i[5],I=i[9],N=i[13],k=i[2],W=i[6],G=i[10],$=i[14],j=i[3],ie=i[7],ue=i[11],me=i[15];return r[0]=o*M+a*E+c*k+l*j,r[4]=o*w+a*U+c*W+l*ie,r[8]=o*C+a*I+c*G+l*ue,r[12]=o*T+a*N+c*$+l*me,r[1]=u*M+f*E+h*k+p*j,r[5]=u*w+f*U+h*W+p*ie,r[9]=u*C+f*I+h*G+p*ue,r[13]=u*T+f*N+h*$+p*me,r[2]=g*M+y*E+m*k+d*j,r[6]=g*w+y*U+m*W+d*ie,r[10]=g*C+y*I+m*G+d*ue,r[14]=g*T+y*N+m*$+d*me,r[3]=b*M+_*E+x*k+A*j,r[7]=b*w+_*U+x*W+A*ie,r[11]=b*C+_*I+x*G+A*ue,r[15]=b*T+_*N+x*$+A*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],y=e[7],m=e[11],d=e[15];return g*(+r*c*f-i*l*f-r*a*h+n*l*h+i*a*p-n*c*p)+y*(+t*c*p-t*l*h+r*o*h-i*o*p+i*l*u-r*c*u)+m*(+t*l*f-t*a*p-r*o*f+n*o*p+r*a*u-n*l*u)+d*(-i*a*u-t*c*f+t*a*h+i*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],y=e[13],m=e[14],d=e[15],b=f*m*l-y*h*l+y*c*p-a*m*p-f*c*d+a*h*d,_=g*h*l-u*m*l-g*c*p+o*m*p+u*c*d-o*h*d,x=u*y*l-g*f*l+g*a*p-o*y*p-u*a*d+o*f*d,A=g*f*c-u*y*c-g*a*h+o*y*h+u*a*m-o*f*m,M=t*b+n*_+i*x+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=b*w,e[1]=(y*h*r-f*m*r-y*i*p+n*m*p+f*i*d-n*h*d)*w,e[2]=(a*m*r-y*c*r+y*i*l-n*m*l-a*i*d+n*c*d)*w,e[3]=(f*c*r-a*h*r-f*i*l+n*h*l+a*i*p-n*c*p)*w,e[4]=_*w,e[5]=(u*m*r-g*h*r+g*i*p-t*m*p-u*i*d+t*h*d)*w,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*d-t*c*d)*w,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*p+t*c*p)*w,e[8]=x*w,e[9]=(g*f*r-u*y*r-g*n*p+t*y*p+u*n*d-t*f*d)*w,e[10]=(o*y*r-g*a*r+g*n*l-t*y*l-o*n*d+t*a*d)*w,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*p-t*a*p)*w,e[12]=A*w,e[13]=(u*y*i-g*f*i+g*n*h-t*y*h-u*n*m+t*f*m)*w,e[14]=(g*a*i-o*y*i-g*n*c+t*y*c+o*n*m-t*a*m)*w,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*h+t*a*h)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,p=r*u,g=r*f,y=o*u,m=o*f,d=a*f,b=c*l,_=c*u,x=c*f,A=n.x,M=n.y,w=n.z;return i[0]=(1-(y+d))*A,i[1]=(p+x)*A,i[2]=(g-_)*A,i[3]=0,i[4]=(p-x)*M,i[5]=(1-(h+d))*M,i[6]=(m+b)*M,i[7]=0,i[8]=(g+_)*w,i[9]=(m-b)*w,i[10]=(1-(h+y))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=kr.set(i[0],i[1],i[2]).length();const o=kr.set(i[4],i[5],i[6]).length(),a=kr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],zi.copy(this);const l=1/r,u=1/o,f=1/a;return zi.elements[0]*=l,zi.elements[1]*=l,zi.elements[2]*=l,zi.elements[4]*=u,zi.elements[5]*=u,zi.elements[6]*=u,zi.elements[8]*=f,zi.elements[9]*=f,zi.elements[10]*=f,t.setFromRotationMatrix(zi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ls){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let p,g;if(a===Ls)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===zc)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ls){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),h=(t+e)*l,p=(n+i)*u;let g,y;if(a===Ls)g=(o+r)*f,y=-2*f;else if(a===zc)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const kr=new z,zi=new ht,eg=new z(0,0,0),tg=new z(1,1,1),Hs=new z,Za=new z,di=new z,Th=new ht,Ah=new cs;class Xi{constructor(e=0,t=0,n=0,i=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Th,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class gf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ng=0;const Rh=new z,zr=new cs,Ss=new ht,Ja=new z,Go=new z,ig=new z,sg=new cs,Ch=new z(1,0,0),Ph=new z(0,1,0),Lh=new z(0,0,1),Ih={type:"added"},rg={type:"removed"},Br={type:"childadded",child:null},wl={type:"childremoved",child:null};class tn extends To{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new z,t=new Xi,n=new cs,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Pt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Go,Ja,this.up):Ss.lookAt(Ja,Go,this.up),this.quaternion.setFromRotationMatrix(Ss),i&&(Ss.extractRotation(i.matrixWorld),zr.setFromRotationMatrix(Ss),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ih),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rg),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ih),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,e,ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,sg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}tn.DEFAULT_UP=new z(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new z,Es=new z,Sl=new z,Ts=new z,Hr=new z,Vr=new z,Dh=new z,El=new z,Tl=new z,Al=new z,Rl=new kt,Cl=new kt,Pl=new kt;class xi{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bi.subVectors(e,t),i.cross(Bi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Bi.subVectors(i,t),Es.subVectors(n,t),Sl.subVectors(e,t);const o=Bi.dot(Bi),a=Bi.dot(Es),c=Bi.dot(Sl),l=Es.dot(Es),u=Es.dot(Sl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ts.x),c.addScaledVector(o,Ts.y),c.addScaledVector(a,Ts.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Cl,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(e,t,n,i){return Bi.subVectors(n,t),Es.subVectors(e,t),Bi.cross(Es).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Bi.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return xi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Hr.subVectors(i,n),Vr.subVectors(r,n),El.subVectors(e,n);const c=Hr.dot(El),l=Vr.dot(El);if(c<=0&&l<=0)return t.copy(n);Tl.subVectors(e,i);const u=Hr.dot(Tl),f=Vr.dot(Tl);if(u>=0&&f<=u)return t.copy(i);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Hr,o);Al.subVectors(e,r);const p=Hr.dot(Al),g=Vr.dot(Al);if(g>=0&&p<=g)return t.copy(r);const y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Vr,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Dh.subVectors(r,i),a=(f-u)/(f-u+(p-g)),t.copy(i).addScaledVector(Dh,a);const d=1/(m+y+h);return o=y*d,a=h*d,t.copy(n).addScaledVector(Hr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Ll(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ct{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Wt.workingColorSpace){if(e=mf(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ll(o,r,e+1/3),this.g=Ll(o,r,e),this.b=Ll(o,r,e-1/3)}return Wt.toWorkingColorSpace(this,i),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const n=Tp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return Wt.fromWorkingColorSpace(Gn.copy(this),e),Math.round(It(Gn.r*255,0,255))*65536+Math.round(It(Gn.g*255,0,255))*256+Math.round(It(Gn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Gn.copy(this),t);const n=Gn.r,i=Gn.g,r=Gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=vn){Wt.fromWorkingColorSpace(Gn.copy(this),e);const t=Gn.r,n=Gn.g,i=Gn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Vs),this.setHSL(Vs.h+e,Vs.s+t,Vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vs),e.getHSL(Qa);const n=ha(Vs.h,Qa.h,t),i=ha(Vs.s,Qa.s,t),r=ha(Vs.l,Qa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new ct;ct.NAMES=Tp;let og=0;class Li extends To{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=ao,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=cu,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(n.blending=this.blending),this.side!==rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==au&&(n.blendSrc=this.blendSrc),this.blendDst!==cu&&(n.blendDst=this.blendDst),this.blendEquation!==pr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _n extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wn=new z,ec=new Ke;class on{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qu,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qu&&(e.usage=this.usage),e}}class Ap extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Rp extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class zt extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ag=0;const Si=new ht,Il=new tn,Gr=new z,pi=new Sn,Wo=new Sn,Nn=new z;class Jt extends To{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wp(e)?Rp:Ap)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(pi.min,Wo.min),pi.expandByPoint(Nn),Nn.addVectors(pi.max,Wo.max),pi.expandByPoint(Nn)):(pi.expandByPoint(Wo.min),pi.expandByPoint(Wo.max))}pi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Nn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Nn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Nn.fromBufferAttribute(a,l),c&&(Gr.fromBufferAttribute(e,l),Nn.add(Gr)),i=Math.max(i,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new z,c[C]=new z;const l=new z,u=new z,f=new z,h=new Ke,p=new Ke,g=new Ke,y=new z,m=new z;function d(C,T,E){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,E),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,E),u.sub(l),f.sub(l),p.sub(h),g.sub(h);const U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),a[C].add(y),a[T].add(y),a[E].add(y),c[C].add(m),c[T].add(m),c[E].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,T=b.length;C<T;++C){const E=b[C],U=E.start,I=E.count;for(let N=U,k=U+I;N<k;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const _=new z,x=new z,A=new z,M=new z;function w(C){A.fromBufferAttribute(i,C),M.copy(A);const T=a[C];_.copy(T),_.sub(A.multiplyScalar(A.dot(T))).normalize(),x.crossVectors(M,T);const U=x.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,U)}for(let C=0,T=b.length;C<T;++C){const E=b[C],U=E.start,I=E.count;for(let N=U,k=U+I;N<k;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*u;for(let d=0;d<u;d++)h[g++]=l[p++]}return new on(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nh=new ht,ar=new yr,tc=new qi,Uh=new z,nc=new z,ic=new z,sc=new z,Dl=new z,rc=new z,Fh=new z,oc=new z;class st extends tn{constructor(e=new Jt,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){rc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Dl.fromBufferAttribute(f,e),o?rc.addScaledVector(Dl,u):rc.addScaledVector(Dl.sub(t),u))}t.add(rc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(tc.containsPoint(ar.origin)===!1&&(ar.intersectSphere(tc,Uh)===null||ar.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Nh.copy(r).invert(),ar.copy(e.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){const m=h[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,A=_;x<A;x+=3){const M=a.getX(x),w=a.getX(x+1),C=a.getX(x+2);i=ac(this,d,e,n,l,u,f,M,w,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){const b=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);i=ac(this,o,e,n,l,u,f,b,_,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){const m=h[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,A=_;x<A;x+=3){const M=x,w=x+1,C=x+2;i=ac(this,d,e,n,l,u,f,M,w,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){const b=m,_=m+1,x=m+2;i=ac(this,o,e,n,l,u,f,b,_,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function cg(s,e,t,n,i,r,o,a){let c;if(e.side===Qn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===rs,a),c===null)return null;oc.copy(a),oc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(oc);return l<t.near||l>t.far?null:{distance:l,point:oc.clone(),object:s}}function ac(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,nc),s.getVertexPosition(c,ic),s.getVertexPosition(l,sc);const u=cg(s,e,t,n,nc,ic,sc,Fh);if(u){const f=new z;xi.getBarycoord(Fh,nc,ic,sc,f),i&&(u.uv=xi.getInterpolatedAttribute(i,a,c,l,f,new Ke)),r&&(u.uv1=xi.getInterpolatedAttribute(r,a,c,l,f,new Ke)),o&&(u.normal=xi.getInterpolatedAttribute(o,a,c,l,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new z,materialIndex:0};xi.getNormal(nc,ic,sc,h.normal),u.face=h,u.barycoord=f}return u}class Ns extends Jt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function g(y,m,d,b,_,x,A,M,w,C,T){const E=x/w,U=A/C,I=x/2,N=A/2,k=M/2,W=w+1,G=C+1;let $=0,j=0;const ie=new z;for(let ue=0;ue<G;ue++){const me=ue*U-N;for(let Re=0;Re<W;Re++){const ke=Re*E-I;ie[y]=ke*b,ie[m]=me*_,ie[d]=k,l.push(ie.x,ie.y,ie.z),ie[y]=0,ie[m]=0,ie[d]=M>0?1:-1,u.push(ie.x,ie.y,ie.z),f.push(Re/w),f.push(1-ue/C),$+=1}}for(let ue=0;ue<C;ue++)for(let me=0;me<w;me++){const Re=h+me+W*ue,ke=h+me+W*(ue+1),se=h+(me+1)+W*(ue+1),ge=h+(me+1)+W*ue;c.push(Re,ke,ge),c.push(ke,se,ge),j+=6}a.addGroup(p,j,T),p+=j,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Zn(s){const e={};for(let t=0;t<s.length;t++){const n=yo(s[t]);for(const i in n)e[i]=n[i]}return e}function lg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Cp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}const ug={clone:yo,merge:Zn};var fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Pp extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Ls}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gs=new z,Oh=new Ke,kh=new Ke;class Un extends Pp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,kh),t.subVectors(kh,Oh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wr=-90,Xr=1;class dg extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Un(Wr,Xr,e,t);i.layers=this.layers,this.add(i);const r=new Un(Wr,Xr,e,t);r.layers=this.layers,this.add(r);const o=new Un(Wr,Xr,e,t);o.layers=this.layers,this.add(o);const a=new Un(Wr,Xr,e,t);a.layers=this.layers,this.add(a);const c=new Un(Wr,Xr,e,t);c.layers=this.layers,this.add(c);const l=new Un(Wr,Xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ls)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Lp extends mn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:mo,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pg extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Lp(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:oi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ns(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qn,blending:Qs});r.uniforms.tEquirect.value=t;const o=new st(i,r),a=t.minFilter;return t.minFilter===Ps&&(t.minFilter=oi),new dg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class tr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=n}clone(){return new tr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ip extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class xf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qu,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kn=new z;class Mr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Dp extends Li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qr;const Xo=new z,Yr=new z,jr=new z,Kr=new Ke,qo=new Ke,Np=new ht,cc=new z,Yo=new z,lc=new z,zh=new Ke,Nl=new Ke,Bh=new Ke;class mg extends tn{constructor(e=new Dp){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new Jt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xf(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Mr(n,3,0,!1)),qr.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=qr,this.material=e,this.center=new Ke(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-jr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;uc(cc.set(-.5,-.5,0),jr,o,Yr,i,r),uc(Yo.set(.5,-.5,0),jr,o,Yr,i,r),uc(lc.set(.5,.5,0),jr,o,Yr,i,r),zh.set(0,0),Nl.set(1,0),Bh.set(1,1);let a=e.ray.intersectTriangle(cc,Yo,lc,!1,Xo);if(a===null&&(uc(Yo.set(-.5,.5,0),jr,o,Yr,i,r),Nl.set(0,1),a=e.ray.intersectTriangle(cc,lc,Yo,!1,Xo),a===null))return;const c=e.ray.origin.distanceTo(Xo);c<e.near||c>e.far||t.push({distance:c,point:Xo.clone(),uv:xi.getInterpolation(Xo,cc,Yo,lc,zh,Nl,Bh,new Ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function uc(s,e,t,n,i,r){Kr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(qo.x=r*Kr.x-i*Kr.y,qo.y=i*Kr.x+r*Kr.y):qo.copy(Kr),s.copy(e),s.x+=qo.x,s.y+=qo.y,s.applyMatrix4(Np)}const Hh=new z,Vh=new kt,Gh=new kt,gg=new z,Wh=new ht,fc=new z,Ul=new qi,Xh=new ht,Fl=new yr;class Aa extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gu,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fc),this.boundingBox.expandByPoint(fc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fc),this.boundingSphere.expandByPoint(fc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(i),e.ray.intersectsSphere(Ul)!==!1&&(Xh.copy(i).invert(),Fl.copy(e.ray).applyMatrix4(Xh),!(this.boundingBox!==null&&Fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Vh.fromBufferAttribute(i.attributes.skinIndex,e),Gh.fromBufferAttribute(i.attributes.skinWeight,e),Hh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Gh.getComponent(r);if(o!==0){const a=Vh.getComponent(r);Wh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(gg.copy(Hh).applyMatrix4(Wh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Up extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class vf extends mn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=ei,u=ei,f,h){super(null,o,a,c,l,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qh=new ht,xg=new ht;class _f{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:xg;qh.multiplyMatrices(a,t[r]),qh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new _f(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new vf(t,e,e,Ci,Wi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Up),this.bones.push(o),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Yu extends on{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $r=new ht,Yh=new ht,hc=[],jh=new Sn,vg=new ht,jo=new st,Ko=new qi;class Di extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),jh.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(jh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Ko.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$r),Yh.multiplyMatrices(n,$r),jo.matrixWorld=Yh,jo.raycast(e,hc);for(let o=0,a=hc.length;o<a;o++){const c=hc[o];c.instanceId=r,c.object=this,t.push(c)}hc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vf(new Float32Array(i*this.count),i,this.count,Gc,Wi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Ol=new z,_g=new z,yg=new Pt;class Ys{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ol.subVectors(n,t).cross(_g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ol),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||yg.getNormalMatrix(e),i=this.coplanarPoint(Ol).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cr=new qi,dc=new z;class Wc{constructor(e=new Ys,t=new Ys,n=new Ys,i=new Ys,r=new Ys,o=new Ys){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ls){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],h=i[7],p=i[8],g=i[9],y=i[10],m=i[11],d=i[12],b=i[13],_=i[14],x=i[15];if(n[0].setComponents(c-r,h-l,m-p,x-d).normalize(),n[1].setComponents(c+r,h+l,m+p,x+d).normalize(),n[2].setComponents(c+o,h+u,m+g,x+b).normalize(),n[3].setComponents(c-o,h-u,m-g,x-b).normalize(),n[4].setComponents(c-a,h-f,m-y,x-_).normalize(),t===Ls)n[5].setComponents(c+a,h+f,m+y,x+_).normalize();else if(t===zc)n[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){return cr.center.set(0,0,0),cr.radius=.7071067811865476,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(dc.x=i.normal.x>0?e.max.x:e.min.x,dc.y=i.normal.y>0?e.max.y:e.min.y,dc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xc extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Bc=new z,Hc=new z,Kh=new ht,$o=new yr,pc=new qi,kl=new z,$h=new z;class yf extends tn{constructor(e=new Jt,t=new Xc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Bc.fromBufferAttribute(t,i-1),Hc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Bc.distanceTo(Hc);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(i),pc.radius+=r,e.ray.intersectsSphere(pc)===!1)return;Kh.copy(i).invert(),$o.copy(e.ray).applyMatrix4(Kh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=l){const d=u.getX(y),b=u.getX(y+1),_=mc(this,e,$o,c,d,b);_&&t.push(_)}if(this.isLineLoop){const y=u.getX(g-1),m=u.getX(p),d=mc(this,e,$o,c,y,m);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=l){const d=mc(this,e,$o,c,y,y+1);d&&t.push(d)}if(this.isLineLoop){const y=mc(this,e,$o,c,g-1,p);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mc(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Bc.fromBufferAttribute(o,i),Hc.fromBufferAttribute(o,r),t.distanceSqToSegment(Bc,Hc,kl,$h)>n)return;kl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(kl);if(!(c<e.near||c>e.far))return{distance:c,point:$h.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Zh=new z,Jh=new z;class Mf extends yf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Zh.fromBufferAttribute(t,i),Jh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zh.distanceTo(Jh);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mg extends yf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Fp extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Qh=new ht,ju=new yr,gc=new qi,xc=new z;class bf extends tn{constructor(e=new Jt,t=new Fp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(i),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;Qh.copy(i).invert(),ju.copy(e.ray).applyMatrix4(Qh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=h,y=p;g<y;g++){const m=l.getX(g);xc.fromBufferAttribute(f,m),ed(xc,m,c,i,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,y=p;g<y;g++)xc.fromBufferAttribute(f,g),ed(xc,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ed(s,e,t,n,i,r,o){const a=ju.distanceSqToPoint(s);if(a<t){const c=new z;ju.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class et extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ku extends mn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Op extends mn{constructor(e,t,n,i,r,o,a,c,l,u=co){if(u!==co&&u!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===co&&(n=_r),n===void 0&&u===vo&&(n=xo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ei,this.minFilter=c!==void 0?c:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ls{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,p=(o-u)/h;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ke:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new z,i=[],r=[],o=[],a=new z,c=new ht;for(let p=0;p<=e;p++){const g=p/e;i[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(It(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(It(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class wf extends ls{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ke){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bg extends wf{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sf(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,i(o,a,h,p)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const vc=new z,zl=new Sf,Bl=new Sf,Hl=new Sf;class wg extends ls{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(vc.subVectors(i[0],i[1]).add(i[0]),l=vc);const f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(vc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=vc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),zl.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,y,m),Bl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,y,m),Hl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Bl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Hl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(zl.calc(c),Bl.calc(c),Hl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function td(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Sg(s,e){const t=1-s;return t*t*e}function Eg(s,e){return 2*(1-s)*s*e}function Tg(s,e){return s*s*e}function da(s,e,t,n){return Sg(s,e)+Eg(s,t)+Tg(s,n)}function Ag(s,e){const t=1-s;return t*t*t*e}function Rg(s,e){const t=1-s;return 3*t*t*s*e}function Cg(s,e){return 3*(1-s)*s*s*e}function Pg(s,e){return s*s*s*e}function pa(s,e,t,n,i){return Ag(s,e)+Rg(s,t)+Cg(s,n)+Pg(s,i)}class kp extends ls{constructor(e=new Ke,t=new Ke,n=new Ke,i=new Ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ke){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pa(e,i.x,r.x,o.x,a.x),pa(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lg extends ls{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pa(e,i.x,r.x,o.x,a.x),pa(e,i.y,r.y,o.y,a.y),pa(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zp extends ls{constructor(e=new Ke,t=new Ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ke){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ig extends ls{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bp extends ls{constructor(e=new Ke,t=new Ke,n=new Ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ke){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(da(e,i.x,r.x,o.x),da(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dg extends ls{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(da(e,i.x,r.x,o.x),da(e,i.y,r.y,o.y),da(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hp extends ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ke){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(td(a,c.x,l.x,u.x,f.x),td(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ke().fromArray(i))}return this}}var $u=Object.freeze({__proto__:null,ArcCurve:bg,CatmullRomCurve3:wg,CubicBezierCurve:kp,CubicBezierCurve3:Lg,EllipseCurve:wf,LineCurve:zp,LineCurve3:Ig,QuadraticBezierCurve:Bp,QuadraticBezierCurve3:Dg,SplineCurve:Hp});class Ng extends ls{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $u[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new $u[i.type]().fromJSON(i))}return this}}class nd extends Ng{constructor(e){super(),this.type="Path",this.currentPoint=new Ke,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new zp(this.currentPoint.clone(),new Ke(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Bp(this.currentPoint.clone(),new Ke(e,t),new Ke(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new kp(this.currentPoint.clone(),new Ke(e,t),new Ke(n,i),new Ke(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Hp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new wf(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ef extends Jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new z,u=new Ke;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=n+f/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ef(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ii extends Jt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],p=[];let g=0;const y=[],m=n/2;let d=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(p,2));function b(){const x=new z,A=new z;let M=0;const w=(t-e)/n;for(let C=0;C<=r;C++){const T=[],E=C/r,U=E*(t-e)+e;for(let I=0;I<=i;I++){const N=I/i,k=N*c+a,W=Math.sin(k),G=Math.cos(k);A.x=U*W,A.y=-E*n+m,A.z=U*G,f.push(A.x,A.y,A.z),x.set(W,w,G).normalize(),h.push(x.x,x.y,x.z),p.push(N,1-E),T.push(g++)}y.push(T)}for(let C=0;C<i;C++)for(let T=0;T<r;T++){const E=y[T][C],U=y[T+1][C],I=y[T+1][C+1],N=y[T][C+1];(e>0||T!==0)&&(u.push(E,U,N),M+=3),(t>0||T!==r-1)&&(u.push(U,I,N),M+=3)}l.addGroup(d,M,0),d+=M}function _(x){const A=g,M=new Ke,w=new z;let C=0;const T=x===!0?e:t,E=x===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,m*E,0),h.push(0,E,0),p.push(.5,.5),g++;const U=g;for(let I=0;I<=i;I++){const k=I/i*c+a,W=Math.cos(k),G=Math.sin(k);w.x=T*G,w.y=m*E,w.z=T*W,f.push(w.x,w.y,w.z),h.push(0,E,0),M.x=W*.5+.5,M.y=G*.5*E+.5,p.push(M.x,M.y),g++}for(let I=0;I<i;I++){const N=A+I,k=U+I;x===!0?u.push(k,k+1,N):u.push(k+1,k,N),C+=3}l.addGroup(d,C,x===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qc extends Ii{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new qc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yc extends Jt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const _=new z,x=new z,A=new z;for(let M=0;M<t.length;M+=3)p(t[M+0],_),p(t[M+1],x),p(t[M+2],A),c(_,x,A,b)}function c(b,_,x,A){const M=A+1,w=[];for(let C=0;C<=M;C++){w[C]=[];const T=b.clone().lerp(x,C/M),E=_.clone().lerp(x,C/M),U=M-C;for(let I=0;I<=U;I++)I===0&&C===M?w[C][I]=T:w[C][I]=T.clone().lerp(E,I/U)}for(let C=0;C<M;C++)for(let T=0;T<2*(M-C)-1;T++){const E=Math.floor(T/2);T%2===0?(h(w[C][E+1]),h(w[C+1][E]),h(w[C][E])):(h(w[C][E+1]),h(w[C+1][E+1]),h(w[C+1][E]))}}function l(b){const _=new z;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(b),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function u(){const b=new z;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];const x=m(b)/2/Math.PI+.5,A=d(b)/Math.PI+.5;o.push(x,1-A)}g(),f()}function f(){for(let b=0;b<o.length;b+=6){const _=o[b+0],x=o[b+2],A=o[b+4],M=Math.max(_,x,A),w=Math.min(_,x,A);M>.9&&w<.1&&(_<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function p(b,_){const x=b*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){const b=new z,_=new z,x=new z,A=new z,M=new Ke,w=new Ke,C=new Ke;for(let T=0,E=0;T<r.length;T+=9,E+=6){b.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),x.set(r[T+6],r[T+7],r[T+8]),M.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),C.set(o[E+4],o[E+5]),A.copy(b).add(_).add(x).divideScalar(3);const U=m(A);y(M,E+0,b,U),y(w,E+2,_,U),y(C,E+4,x,U)}}function y(b,_,x,A){A<0&&b.x===1&&(o[_]=b.x-1),x.x===0&&x.z===0&&(o[_]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yc(e.vertices,e.indices,e.radius,e.details)}}class jc extends nd{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new nd().fromJSON(i))}return this}}const Ug={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Vp(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,p;if(n&&(r=Bg(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let g=t;g<i;g+=t)f=s[g],h=s[g+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);p=Math.max(l-a,u-c),p=p!==0?32767/p:0}return ba(r,o,t,a,c,p,0),o}};function Vp(s,e,t,n,i){let r,o;if(i===Zg(s,e,t,n)>0)for(r=e;r<t;r+=n)o=id(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=id(r,s[r],s[r+1],o);return o&&Kc(o,o.next)&&(Sa(o),o=o.next),o}function br(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Kc(t,t.next)||pn(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Xg(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Og(s,n,i,r):Fg(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Sa(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=kg(br(s),e,t),ba(s,e,t,n,i,r,2)):o===2&&zg(s,e,t,n,i,r):ba(br(s),e,t,n,i,r,1);break}}}function Fg(s){const e=s.prev,t=s,n=s.next;if(pn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=i>r?i>o?i:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&io(i,a,r,c,o,l,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Og(s,e,t,n){const i=s.prev,r=s,o=s.next;if(pn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,h=o.y,p=a<c?a<l?a:l:c<l?c:l,g=u<f?u<h?u:h:f<h?f:h,y=a>c?a>l?a:l:c>l?c:l,m=u>f?u>h?u:h:f>h?f:h,d=Zu(p,g,e,t,n),b=Zu(y,m,e,t,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=d&&x&&x.z<=b;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&io(a,u,c,f,l,h,_.x,_.y)&&pn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&io(a,u,c,f,l,h,x.x,x.y)&&pn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&io(a,u,c,f,l,h,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&io(a,u,c,f,l,h,x.x,x.y)&&pn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function kg(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Kc(i,r)&&Gp(i,n,n.next,r)&&wa(i,r)&&wa(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Sa(n),Sa(n.next),n=s=r),n=n.next}while(n!==s);return br(n)}function zg(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jg(o,a)){let c=Wp(o,a);o=br(o,o.next),c=br(c,c.next),ba(o,e,t,n,i,r,0),ba(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Bg(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Vp(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Yg(l));for(i.sort(Hg),r=0;r<i.length;r++)t=Vg(i[r],t);return t}function Hg(s,e){return s.x-e.x}function Vg(s,e){const t=Gg(s,e);if(!t)return e;const n=Wp(t,s);return br(n,n.next),br(t,t.next)}function Gg(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&io(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),wa(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&Wg(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function Wg(s,e){return pn(s.prev,s,e.prev)<0&&pn(e.next,s,s.next)<0}function Xg(s,e,t,n){let i=s;do i.z===0&&(i.z=Zu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qg(i)}function qg(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Zu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Yg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function io(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function jg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Kg(s,e)&&(wa(s,e)&&wa(e,s)&&$g(s,e)&&(pn(s.prev,s,e.prev)||pn(s,e.prev,e))||Kc(s,e)&&pn(s.prev,s,s.next)>0&&pn(e.prev,e,e.next)>0)}function pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Kc(s,e){return s.x===e.x&&s.y===e.y}function Gp(s,e,t,n){const i=yc(pn(s,e,t)),r=yc(pn(s,e,n)),o=yc(pn(t,n,s)),a=yc(pn(t,n,e));return!!(i!==r&&o!==a||i===0&&_c(s,t,e)||r===0&&_c(s,n,e)||o===0&&_c(t,s,n)||a===0&&_c(t,e,n))}function _c(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function yc(s){return s>0?1:s<0?-1:0}function Kg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Gp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function wa(s,e){return pn(s.prev,s,s.next)<0?pn(s,e,s.next)>=0&&pn(s,s.prev,e)>=0:pn(s,e,s.prev)<0||pn(s,s.next,e)<0}function $g(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Wp(s,e){const t=new Ju(s.i,s.x,s.y),n=new Ju(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function id(s,e,t,n){const i=new Ju(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Sa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ju(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ma{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ma.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];sd(e),rd(n,e);let o=e.length;t.forEach(sd);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,rd(n,t[c]);const a=Ug.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function sd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function rd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ra extends Jt{constructor(e=new jc([new Ke(.5,.5),new Ke(-.5,.5),new Ke(-.5,-.5),new Ke(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new zt(i,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Jg;let _,x=!1,A,M,w,C;d&&(_=d.getSpacedPoints(u),x=!0,h=!1,A=d.computeFrenetFrames(u,!1),M=new z,w=new z,C=new z),h||(m=0,p=0,g=0,y=0);const T=a.extractPoints(l);let E=T.shape;const U=T.holes;if(!ma.isClockWise(E)){E=E.reverse();for(let R=0,we=U.length;R<we;R++){const B=U[R];ma.isClockWise(B)&&(U[R]=B.reverse())}}const N=ma.triangulateShape(E,U),k=E;for(let R=0,we=U.length;R<we;R++){const B=U[R];E=E.concat(B)}function W(R,we,B){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(we,B)}const G=E.length,$=N.length;function j(R,we,B){let ce,de,Ie;const ye=R.x-we.x,Ye=R.y-we.y,ne=B.x-R.x,D=B.y-R.y,P=ye*ye+Ye*Ye,J=ye*D-Ye*ne;if(Math.abs(J)>Number.EPSILON){const le=Math.sqrt(P),Ee=Math.sqrt(ne*ne+D*D),Me=we.x-Ye/le,ze=we.y+ye/le,Be=B.x-D/Ee,ve=B.y+ne/Ee,Ve=((Be-Me)*D-(ve-ze)*ne)/(ye*D-Ye*ne);ce=Me+ye*Ve-R.x,de=ze+Ye*Ve-R.y;const K=ce*ce+de*de;if(K<=2)return new Ke(ce,de);Ie=Math.sqrt(K/2)}else{let le=!1;ye>Number.EPSILON?ne>Number.EPSILON&&(le=!0):ye<-Number.EPSILON?ne<-Number.EPSILON&&(le=!0):Math.sign(Ye)===Math.sign(D)&&(le=!0),le?(ce=-Ye,de=ye,Ie=Math.sqrt(P)):(ce=ye,de=Ye,Ie=Math.sqrt(P/2))}return new Ke(ce/Ie,de/Ie)}const ie=[];for(let R=0,we=k.length,B=we-1,ce=R+1;R<we;R++,B++,ce++)B===we&&(B=0),ce===we&&(ce=0),ie[R]=j(k[R],k[B],k[ce]);const ue=[];let me,Re=ie.concat();for(let R=0,we=U.length;R<we;R++){const B=U[R];me=[];for(let ce=0,de=B.length,Ie=de-1,ye=ce+1;ce<de;ce++,Ie++,ye++)Ie===de&&(Ie=0),ye===de&&(ye=0),me[ce]=j(B[ce],B[Ie],B[ye]);ue.push(me),Re=Re.concat(me)}for(let R=0;R<m;R++){const we=R/m,B=p*Math.cos(we*Math.PI/2),ce=g*Math.sin(we*Math.PI/2)+y;for(let de=0,Ie=k.length;de<Ie;de++){const ye=W(k[de],ie[de],ce);S(ye.x,ye.y,-B)}for(let de=0,Ie=U.length;de<Ie;de++){const ye=U[de];me=ue[de];for(let Ye=0,ne=ye.length;Ye<ne;Ye++){const D=W(ye[Ye],me[Ye],ce);S(D.x,D.y,-B)}}}const ke=g+y;for(let R=0;R<G;R++){const we=h?W(E[R],Re[R],ke):E[R];x?(w.copy(A.normals[0]).multiplyScalar(we.x),M.copy(A.binormals[0]).multiplyScalar(we.y),C.copy(_[0]).add(w).add(M),S(C.x,C.y,C.z)):S(we.x,we.y,0)}for(let R=1;R<=u;R++)for(let we=0;we<G;we++){const B=h?W(E[we],Re[we],ke):E[we];x?(w.copy(A.normals[R]).multiplyScalar(B.x),M.copy(A.binormals[R]).multiplyScalar(B.y),C.copy(_[R]).add(w).add(M),S(C.x,C.y,C.z)):S(B.x,B.y,f/u*R)}for(let R=m-1;R>=0;R--){const we=R/m,B=p*Math.cos(we*Math.PI/2),ce=g*Math.sin(we*Math.PI/2)+y;for(let de=0,Ie=k.length;de<Ie;de++){const ye=W(k[de],ie[de],ce);S(ye.x,ye.y,f+B)}for(let de=0,Ie=U.length;de<Ie;de++){const ye=U[de];me=ue[de];for(let Ye=0,ne=ye.length;Ye<ne;Ye++){const D=W(ye[Ye],me[Ye],ce);x?S(D.x,D.y+_[u-1].y,_[u-1].x+B):S(D.x,D.y,f+B)}}}se(),ge();function se(){const R=i.length/3;if(h){let we=0,B=G*we;for(let ce=0;ce<$;ce++){const de=N[ce];_e(de[2]+B,de[1]+B,de[0]+B)}we=u+m*2,B=G*we;for(let ce=0;ce<$;ce++){const de=N[ce];_e(de[0]+B,de[1]+B,de[2]+B)}}else{for(let we=0;we<$;we++){const B=N[we];_e(B[2],B[1],B[0])}for(let we=0;we<$;we++){const B=N[we];_e(B[0]+G*u,B[1]+G*u,B[2]+G*u)}}n.addGroup(R,i.length/3-R,0)}function ge(){const R=i.length/3;let we=0;ee(k,we),we+=k.length;for(let B=0,ce=U.length;B<ce;B++){const de=U[B];ee(de,we),we+=de.length}n.addGroup(R,i.length/3-R,1)}function ee(R,we){let B=R.length;for(;--B>=0;){const ce=B;let de=B-1;de<0&&(de=R.length-1);for(let Ie=0,ye=u+m*2;Ie<ye;Ie++){const Ye=G*Ie,ne=G*(Ie+1),D=we+ce+Ye,P=we+de+Ye,J=we+de+ne,le=we+ce+ne;O(D,P,J,le)}}}function S(R,we,B){c.push(R),c.push(we),c.push(B)}function _e(R,we,B){Fe(R),Fe(we),Fe(B);const ce=i.length/3,de=b.generateTopUV(n,i,ce-3,ce-2,ce-1);He(de[0]),He(de[1]),He(de[2])}function O(R,we,B,ce){Fe(R),Fe(we),Fe(ce),Fe(we),Fe(B),Fe(ce);const de=i.length/3,Ie=b.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);He(Ie[0]),He(Ie[1]),He(Ie[3]),He(Ie[1]),He(Ie[2]),He(Ie[3])}function Fe(R){i.push(c[R*3+0]),i.push(c[R*3+1]),i.push(c[R*3+2])}function He(R){r.push(R.x),r.push(R.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new $u[i.type]().fromJSON(i)),new Ra(n,e.options)}}const Jg={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Ke(r,o),new Ke(a,c),new Ke(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],p=e[i*3+1],g=e[i*3+2],y=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ke(o,1-c),new Ke(l,1-f),new Ke(h,1-g),new Ke(y,1-d)]:[new Ke(a,1-c),new Ke(u,1-f),new Ke(p,1-g),new Ke(m,1-d)]}};function Qg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Tf extends Yc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tf(e.radius,e.detail)}}class Ca extends Yc{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ca(e.radius,e.detail)}}class Ds extends Jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,p=[],g=[],y=[],m=[];for(let d=0;d<u;d++){const b=d*h-o;for(let _=0;_<l;_++){const x=_*f-r;g.push(x,-b,0),y.push(0,0,1),m.push(_/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){const _=b+l*d,x=b+l*(d+1),A=b+1+l*(d+1),M=b+1+l*d;p.push(_,x,M),p.push(x,A,M)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pa extends Jt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/i,p=new z,g=new Ke;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){const d=r+m/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}f+=h}for(let y=0;y<i;y++){const m=y*(n+1);for(let d=0;d<n;d++){const b=d+m,_=b,x=b+n+1,A=b+n+2,M=b+1;a.push(_,x,M),a.push(x,A,M)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ao extends Jt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new z,h=new z,p=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){const b=[],_=d/n;let x=0;d===0&&o===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){const M=A/t;f.x=-e*Math.cos(i+M*r)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(i+M*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(M+x,1-_),b.push(l++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){const _=u[d][b+1],x=u[d][b],A=u[d+1][b],M=u[d+1][b+1];(d!==0||o>0)&&p.push(_,x,M),(d!==n-1||c<Math.PI)&&p.push(x,A,M)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class uo extends Jt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new z,f=new z,h=new z;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const y=g/i*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const y=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,d=(i+1)*(p-1)+g,b=(i+1)*p+g;o.push(y,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ln extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mp,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class us extends Ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class e1 extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class t1 extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Mc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function n1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function i1(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function od(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Xp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class La{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class s1 extends La{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case xh:r=e,a=2*t-n;break;case vh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xh:o=e,c=2*n-t;break;case vh:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,d=-h*m+2*h*y-h*g,b=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,_=(-1-p)*m+(1.5+p)*y+.5*g,x=p*m-p*y;for(let A=0;A!==a;++A)r[A]=d*o[u+A]+b*o[l+A]+_*o[c+A]+x*o[f+A];return r}}class r1 extends La{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class o1 extends La{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class fs{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mc(t,this.TimeBufferType),this.values=Mc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mc(e.times,Array),values:Mc(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new o1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new r1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new s1(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _a:t=this.InterpolantFactoryMethodDiscrete;break;case ya:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&n1(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===pl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){const y=t[f+g];if(y!==t[h+g]||y!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}fs.prototype.TimeBufferType=Float32Array;fs.prototype.ValueBufferType=Float32Array;fs.prototype.DefaultInterpolation=ya;class Ro extends fs{constructor(e,t,n){super(e,t,n)}}Ro.prototype.ValueTypeName="bool";Ro.prototype.ValueBufferType=Array;Ro.prototype.DefaultInterpolation=_a;Ro.prototype.InterpolantFactoryMethodLinear=void 0;Ro.prototype.InterpolantFactoryMethodSmooth=void 0;class qp extends fs{}qp.prototype.ValueTypeName="color";class Mo extends fs{}Mo.prototype.ValueTypeName="number";class a1 extends La{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)cs.slerpFlat(r,0,o,l-a,o,l,c);return r}}class bo extends fs{InterpolantFactoryMethodLinear(e){return new a1(this.times,this.values,this.getValueSize(),e)}}bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;class Co extends fs{constructor(e,t,n){super(e,t,n)}}Co.prototype.ValueTypeName="string";Co.prototype.ValueBufferType=Array;Co.prototype.DefaultInterpolation=_a;Co.prototype.InterpolantFactoryMethodLinear=void 0;Co.prototype.InterpolantFactoryMethodSmooth=void 0;class wo extends fs{}wo.prototype.ValueTypeName="vector";class c1{constructor(e="",t=-1,n=[],i=pm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Pi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(u1(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(fs.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=i1(c);c=od(c,1,u),l=od(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Mo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=i[f];h||(i[f]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,p,g,y){if(p.length!==0){const m=[],d=[];Xp(p,m,d,g),m.length!==0&&y.push(new f(h,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const p={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let y=0;y<h[g].morphTargets.length;y++)p[h[g].morphTargets[y]]=-1;for(const y in p){const m=[],d=[];for(let b=0;b!==h[g].morphTargets.length;++b){const _=h[g];m.push(_.time),d.push(_.morphTarget===y?1:0)}i.push(new Mo(".morphTargetInfluence["+y+"]",m,d))}c=p.length*o}else{const p=".bones["+t[f].name+"]";n(wo,p+".position",h,"pos",i),n(bo,p+".quaternion",h,"rot",i),n(wo,p+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function l1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mo;case"vector":case"vector2":case"vector3":case"vector4":return wo;case"color":return qp;case"quaternion":return bo;case"bool":case"boolean":return Ro;case"string":return Co}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function u1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=l1(s.type);if(s.times===void 0){const t=[],n=[];Xp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Js={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class f1{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}}const h1=new f1;class Po{constructor(e){this.manager=e!==void 0?e:h1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Po.DEFAULT_MATERIAL_NAME="__DEFAULT";const As={};class d1 extends Error{constructor(e,t){super(e),this.response=t}}class Yp extends Po{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Js.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(As[e]!==void 0){As[e].push({onLoad:t,onProgress:n,onError:i});return}As[e]=[],As[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=As[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0;let y=0;const m=new ReadableStream({start(d){b();function b(){f.read().then(({done:_,value:x})=>{if(_)d.close();else{y+=x.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:p});for(let M=0,w=u.length;M<w;M++){const C=u[M];C.onProgress&&C.onProgress(A)}d.enqueue(x),b()}},_=>{d.error(_)})}}});return new Response(m)}else throw new d1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Js.add(e,l);const u=As[e];delete As[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=As[e];if(u===void 0)throw this.manager.itemError(e),l;delete As[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class p1 extends Po{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Js.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Ma("img");function c(){u(),Js.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Af extends Po{constructor(e){super(e)}load(e,t,n,i){const r=new mn,o=new p1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Ia extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ea extends Ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vl=new ht,ad=new z,cd=new z;class Rf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wc,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cd),t.updateMatrixWorld(),Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class m1 extends Rf{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=_o*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class g1 extends Ia{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new m1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ld=new ht,Zo=new z,Gl=new z;class x1 extends Rf{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zo),Gl.copy(n.position),Gl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gl),n.updateMatrixWorld(),i.makeTranslation(-Zo.x,-Zo.y,-Zo.z),ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ld)}}class jp extends Ia{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new x1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Cf extends Pp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class v1 extends Rf{constructor(){super(new Cf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wr extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new v1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ga{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class _1 extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class y1 extends Po{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Js.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Js.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Js.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Js.add(e,c),r.manager.itemStart(e)}}class M1 extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Pf="\\[\\]\\.:\\/",b1=new RegExp("["+Pf+"]","g"),Lf="[^"+Pf+"]",w1="[^"+Pf.replace("\\.","")+"]",S1=/((?:WC+[\/:])*)/.source.replace("WC",Lf),E1=/(WCOD+)?/.source.replace("WCOD",w1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),A1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),R1=new RegExp("^"+S1+E1+T1+A1+"$"),C1=["material","materials","bones","map"];class P1{constructor(e,t,n){const i=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class en{constructor(e,t,n){this.path=t,this.parsedPath=n||en.parseTrackName(t),this.node=en.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new en.Composite(e,t,n):new en(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b1,"")}static parseTrackName(e){const t=R1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);C1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=en.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}en.Composite=P1;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class L1 extends xf{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const ud=new ht;class I1{constructor(e,t,n=0,i=1/0){this.ray=new yr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new gf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ud.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ud),this}intersectObject(e,t=!0,n=[]){return Qu(e,this,n,t),n.sort(fd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Qu(e[i],this,n,t);return n.sort(fd),n}}function fd(s,e){return s.distance-e.distance}function Qu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Qu(r[o],e,t,!0)}}function hd(s,e,t,n){const i=D1(n);switch(t){case pp:return s*e;case gp:return s*e;case xp:return s*e*2;case Gc:return s*e/i.components*i.byteLength;case hf:return s*e/i.components*i.byteLength;case vp:return s*e*2/i.components*i.byteLength;case df:return s*e*2/i.components*i.byteLength;case mp:return s*e*3/i.components*i.byteLength;case Ci:return s*e*4/i.components*i.byteLength;case pf:return s*e*4/i.components*i.byteLength;case Cc:case Pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yu:case bu:return Math.max(s,16)*Math.max(e,8)/4;case _u:case Mu:return Math.max(s,8)*Math.max(e,8)/2;case wu:case Su:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Eu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Au:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Du:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ku:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case zu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Dc:case Bu:case Hu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case _p:case Vu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Gu:case Wu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D1(s){switch(s){case as:case fp:return{byteLength:1,components:1};case va:case hp:case Eo:return{byteLength:2,components:1};case uf:case ff:return{byteLength:2,components:4};case _r:case lf:case Wi:return{byteLength:4,components:1};case dp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cf);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function N1(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){const g=f[h],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){const y=f[p];s.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var U1=`#ifdef USE_ALPHAHASH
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
}`,Ct={alphahash_fragment:U1,alphahash_pars_fragment:F1,alphamap_fragment:O1,alphamap_pars_fragment:k1,alphatest_fragment:z1,alphatest_pars_fragment:B1,aomap_fragment:H1,aomap_pars_fragment:V1,batching_pars_vertex:G1,batching_vertex:W1,begin_vertex:X1,beginnormal_vertex:q1,bsdfs:Y1,iridescence_fragment:j1,bumpmap_pars_fragment:K1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:J1,clipping_planes_vertex:Q1,color_fragment:ex,color_pars_fragment:tx,color_pars_vertex:nx,color_vertex:ix,common:sx,cube_uv_reflection_fragment:rx,defaultnormal_vertex:ox,displacementmap_pars_vertex:ax,displacementmap_vertex:cx,emissivemap_fragment:lx,emissivemap_pars_fragment:ux,colorspace_fragment:fx,colorspace_pars_fragment:hx,envmap_fragment:dx,envmap_common_pars_fragment:px,envmap_pars_fragment:mx,envmap_pars_vertex:gx,envmap_physical_pars_fragment:Ax,envmap_vertex:xx,fog_vertex:vx,fog_pars_vertex:_x,fog_fragment:yx,fog_pars_fragment:Mx,gradientmap_pars_fragment:bx,lightmap_pars_fragment:wx,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:Ex,lights_pars_begin:Tx,lights_toon_fragment:Rx,lights_toon_pars_fragment:Cx,lights_phong_fragment:Px,lights_phong_pars_fragment:Lx,lights_physical_fragment:Ix,lights_physical_pars_fragment:Dx,lights_fragment_begin:Nx,lights_fragment_maps:Ux,lights_fragment_end:Fx,logdepthbuf_fragment:Ox,logdepthbuf_pars_fragment:kx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:Bx,map_fragment:Hx,map_pars_fragment:Vx,map_particle_fragment:Gx,map_particle_pars_fragment:Wx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Yx,morphcolor_vertex:jx,morphnormal_vertex:Kx,morphtarget_pars_vertex:$x,morphtarget_vertex:Zx,normal_fragment_begin:Jx,normal_fragment_maps:Qx,normal_pars_fragment:ev,normal_pars_vertex:tv,normal_vertex:nv,normalmap_pars_fragment:iv,clearcoat_normal_fragment_begin:sv,clearcoat_normal_fragment_maps:rv,clearcoat_pars_fragment:ov,iridescence_pars_fragment:av,opaque_fragment:cv,packing:lv,premultiplied_alpha_fragment:uv,project_vertex:fv,dithering_fragment:hv,dithering_pars_fragment:dv,roughnessmap_fragment:pv,roughnessmap_pars_fragment:mv,shadowmap_pars_fragment:gv,shadowmap_pars_vertex:xv,shadowmap_vertex:vv,shadowmask_pars_fragment:_v,skinbase_vertex:yv,skinning_pars_vertex:Mv,skinning_vertex:bv,skinnormal_vertex:wv,specularmap_fragment:Sv,specularmap_pars_fragment:Ev,tonemapping_fragment:Tv,tonemapping_pars_fragment:Av,transmission_fragment:Rv,transmission_pars_fragment:Cv,uv_pars_fragment:Pv,uv_pars_vertex:Lv,uv_vertex:Iv,worldpos_vertex:Dv,background_vert:Nv,background_frag:Uv,backgroundCube_vert:Fv,backgroundCube_frag:Ov,cube_vert:kv,cube_frag:zv,depth_vert:Bv,depth_frag:Hv,distanceRGBA_vert:Vv,distanceRGBA_frag:Gv,equirect_vert:Wv,equirect_frag:Xv,linedashed_vert:qv,linedashed_frag:Yv,meshbasic_vert:jv,meshbasic_frag:Kv,meshlambert_vert:$v,meshlambert_frag:Zv,meshmatcap_vert:Jv,meshmatcap_frag:Qv,meshnormal_vert:e_,meshnormal_frag:t_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:c_,points_frag:l_,shadow_vert:u_,shadow_frag:f_,sprite_vert:h_,sprite_frag:d_},tt={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},ss={basic:{uniforms:Zn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Zn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new ct(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Zn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Zn([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Zn([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new ct(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Zn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Zn([tt.points,tt.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Zn([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Zn([tt.common,tt.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Zn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Zn([tt.sprite,tt.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:Zn([tt.common,tt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:Zn([tt.lights,tt.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};ss.physical={uniforms:Zn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};const bc={r:0,b:0,g:0},lr=new Xi,p_=new ht;function m_(s,e,t,n,i,r,o){const a=new ct(0);let c=r===!0?0:1,l,u,f=null,h=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function y(_){let x=!1;const A=g(_);A===null?d(a,c):A&&A.isColor&&(d(A,1),x=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===Vc)?(u===void 0&&(u=new st(new Ns(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:yo(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),lr.copy(x.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(lr)),u.material.toneMapped=Wt.getTransfer(A.colorSpace)!==rn,(f!==A||h!==A.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,f=A,h=A.version,p=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new st(new Ds(2,2),new En({name:"BackgroundMaterial",uniforms:yo(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(A.colorSpace)!==rn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||h!==A.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,f=A,h=A.version,p=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,x){_.getRGB(bc,Cp(s)),n.buffers.color.setClear(bc.r,bc.g,bc.b,x,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:y,addToRenderList:m,dispose:b}}function g_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(E,U,I,N,k){let W=!1;const G=f(N,I,U);r!==G&&(r=G,l(r.object)),W=p(E,N,I,k),W&&g(E,N,I,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(E,U,I,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(E){return s.bindVertexArray(E)}function u(E){return s.deleteVertexArray(E)}function f(E,U,I){const N=I.wireframe===!0;let k=n[E.id];k===void 0&&(k={},n[E.id]=k);let W=k[U.id];W===void 0&&(W={},k[U.id]=W);let G=W[N];return G===void 0&&(G=h(c()),W[N]=G),G}function h(E){const U=[],I=[],N=[];for(let k=0;k<t;k++)U[k]=0,I[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:N,object:E,attributes:{},index:null}}function p(E,U,I,N){const k=r.attributes,W=U.attributes;let G=0;const $=I.getAttributes();for(const j in $)if($[j].location>=0){const ue=k[j];let me=W[j];if(me===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(me=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(me=E.instanceColor)),ue===void 0||ue.attribute!==me||me&&ue.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(E,U,I,N){const k={},W=U.attributes;let G=0;const $=I.getAttributes();for(const j in $)if($[j].location>=0){let ue=W[j];ue===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor));const me={};me.attribute=ue,ue&&ue.data&&(me.data=ue.data),k[j]=me,G++}r.attributes=k,r.attributesNum=G,r.index=N}function y(){const E=r.newAttributes;for(let U=0,I=E.length;U<I;U++)E[U]=0}function m(E){d(E,0)}function d(E,U){const I=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;I[E]=1,N[E]===0&&(s.enableVertexAttribArray(E),N[E]=1),k[E]!==U&&(s.vertexAttribDivisor(E,U),k[E]=U)}function b(){const E=r.newAttributes,U=r.enabledAttributes;for(let I=0,N=U.length;I<N;I++)U[I]!==E[I]&&(s.disableVertexAttribArray(I),U[I]=0)}function _(E,U,I,N,k,W,G){G===!0?s.vertexAttribIPointer(E,U,I,k,W):s.vertexAttribPointer(E,U,I,N,k,W)}function x(E,U,I,N){y();const k=N.attributes,W=I.getAttributes(),G=U.defaultAttributeValues;for(const $ in W){const j=W[$];if(j.location>=0){let ie=k[$];if(ie===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(ie=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(ie=E.instanceColor)),ie!==void 0){const ue=ie.normalized,me=ie.itemSize,Re=e.get(ie);if(Re===void 0)continue;const ke=Re.buffer,se=Re.type,ge=Re.bytesPerElement,ee=se===s.INT||se===s.UNSIGNED_INT||ie.gpuType===lf;if(ie.isInterleavedBufferAttribute){const S=ie.data,_e=S.stride,O=ie.offset;if(S.isInstancedInterleavedBuffer){for(let Fe=0;Fe<j.locationSize;Fe++)d(j.location+Fe,S.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=S.meshPerAttribute*S.count)}else for(let Fe=0;Fe<j.locationSize;Fe++)m(j.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,ke);for(let Fe=0;Fe<j.locationSize;Fe++)_(j.location+Fe,me/j.locationSize,se,ue,_e*ge,(O+me/j.locationSize*Fe)*ge,ee)}else{if(ie.isInstancedBufferAttribute){for(let S=0;S<j.locationSize;S++)d(j.location+S,ie.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let S=0;S<j.locationSize;S++)m(j.location+S);s.bindBuffer(s.ARRAY_BUFFER,ke);for(let S=0;S<j.locationSize;S++)_(j.location+S,me/j.locationSize,se,ue,me*ge,me/j.locationSize*S*ge,ee)}}else if(G!==void 0){const ue=G[$];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(j.location,ue);break;case 3:s.vertexAttrib3fv(j.location,ue);break;case 4:s.vertexAttrib4fv(j.location,ue);break;default:s.vertexAttrib1fv(j.location,ue)}}}}b()}function A(){C();for(const E in n){const U=n[E];for(const I in U){const N=U[I];for(const k in N)u(N[k].object),delete N[k];delete U[I]}delete n[E]}}function M(E){if(n[E.id]===void 0)return;const U=n[E.id];for(const I in U){const N=U[I];for(const k in N)u(N[k].object),delete N[k];delete U[I]}delete n[E.id]}function w(E){for(const U in n){const I=n[U];if(I[E.id]===void 0)continue;const N=I[E.id];for(const k in N)u(N[k].object),delete N[k];delete I[E.id]}}function C(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function x_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,n,1)}function c(l,u,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y]*h[y];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function v_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Ci&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===Eo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==as&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Wi&&!C)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:A,maxSamples:M}}function __(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Ys,a=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||i;return i=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{const b=r?0:n,_=b*4;let x=d.clippingState||null;c.value=x,x=u(g,h,_,p);for(let A=0;A!==_;++A)x[A]=t[A];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=c.value,g!==!0||m===null){const d=p+y*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,x=p;_!==y;++_,x+=4)o.copy(f[_]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function y_(s){let e=new WeakMap;function t(o,a){return a===xu?o.mapping=mo:a===vu&&(o.mapping=go),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===xu||a===vu)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new pg(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const so=4,dd=[.125,.215,.35,.446,.526,.582],mr=20,Wl=new Cf,pd=new ct;let Xl=null,ql=0,Yl=0,jl=!1;const dr=(1+Math.sqrt(5))/2,Zr=1/dr,md=[new z(-dr,Zr,0),new z(dr,Zr,0),new z(-Zr,0,dr),new z(Zr,0,dr),new z(0,dr,-Zr),new z(0,dr,Zr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class gd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=jl,e.scissorTest=!1,wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Eo,format:Ci,colorSpace:ti,depthBuffer:!1},i=xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M_(r)),this._blurMaterial=b_(r,e,t)}return i}_compileMaterial(e){const t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Wl)}_sceneToCubeUV(e,t,n,i){const a=new Un(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(pd),u.toneMapping=er,u.autoClear=!1;const p=new _n({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),g=new st(new Ns,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(pd),y=!0);for(let d=0;d<6;d++){const b=d%3;b===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):b===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const _=this._cubeSize;wc(i,b*_,d>2?_:0,_,_),u.setRenderTarget(i),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===mo||e.mapping===go;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;wc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Wl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=md[(i-r-1)%md.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new st(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mr-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):mr;m>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mr}`);const d=[];let b=0;for(let w=0;w<mr;++w){const C=w/y,T=Math.exp(-C*C/2);d.push(T),w===0?b+=T:w<m&&(b+=2*T)}for(let w=0;w<d.length;w++)d[w]=d[w]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-n;const x=this._sizeLods[i],A=3*x*(i>_-so?i-_+so:0),M=4*(this._cubeSize-x);wc(t,A,M,3*x,2*x),c.setRenderTarget(t),c.render(f,Wl)}}function M_(s){const e=[],t=[],n=[];let i=s;const r=s-so+1+dd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-so?c=dd[o-s+so-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,y=3,m=2,d=1,b=new Float32Array(y*g*p),_=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let M=0;M<p;M++){const w=M%3*2/3-1,C=M>2?0:-1,T=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];b.set(T,y*g*M),_.set(h,m*g*M);const E=[M,M,M,M,M,M];x.set(E,d*g*M)}const A=new Jt;A.setAttribute("position",new on(b,y)),A.setAttribute("uv",new on(_,m)),A.setAttribute("faceIndex",new on(x,d)),e.push(A),i>so&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xd(s,e,t){const n=new nr(s,e,t);return n.texture.mapping=Vc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function b_(s,e,t){const n=new Float32Array(mr),i=new z(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:If(),fragmentShader:`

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
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function vd(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:If(),fragmentShader:`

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
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function _d(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function If(){return`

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
	`}function w_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===xu||c===vu,u=c===mo||c===go;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new gd(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new gd(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function S_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function E_(s,e,t,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const p in h)e.update(h[p],s.ARRAY_BUFFER)}function l(f){const h=[],p=f.index,g=f.attributes.position;let y=0;if(p!==null){const b=p.array;y=p.version;for(let _=0,x=b.length;_<x;_+=3){const A=b[_+0],M=b[_+1],w=b[_+2];h.push(A,M,M,w,w,A)}}else if(g!==void 0){const b=g.array;y=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){const A=_+0,M=_+1,w=_+2;h.push(A,M,M,w,w,A)}}else return;const m=new(wp(h)?Rp:Ap)(h,1);m.version=y;const d=r.get(f);d&&e.remove(d),r.set(f,m)}function u(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function T_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){s.drawElements(n,p,r,h*o),t.update(p,n,1)}function l(h,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,h*o,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(h,p,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)l(h[d]/o,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,y,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*y[b];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function A_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function R_(s,e,t){const n=new WeakMap,i=new kt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let E=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",E)};var p=E;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),y===!0&&(x=2),m===!0&&(x=3);let A=a.attributes.position.count*x,M=1;A>e.maxTextureSize&&(M=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const w=new Float32Array(A*M*4*f),C=new Ep(w,A,M,f);C.type=Wi,C.needsUpdate=!0;const T=x*4;for(let U=0;U<f;U++){const I=d[U],N=b[U],k=_[U],W=A*M*4*U;for(let G=0;G<I.count;G++){const $=G*T;g===!0&&(i.fromBufferAttribute(I,G),w[W+$+0]=i.x,w[W+$+1]=i.y,w[W+$+2]=i.z,w[W+$+3]=0),y===!0&&(i.fromBufferAttribute(N,G),w[W+$+4]=i.x,w[W+$+5]=i.y,w[W+$+6]=i.z,w[W+$+7]=0),m===!0&&(i.fromBufferAttribute(k,G),w[W+$+8]=i.x,w[W+$+9]=i.y,w[W+$+10]=i.z,w[W+$+11]=k.itemSize===4?i.w:1)}}h={count:f,texture:C,size:new Ke(A,M)},n.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const y=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",y),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function C_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const $p=new mn,yd=new Op(1,1),Zp=new Ep,Jp=new Jm,Qp=new Lp,Md=[],bd=[],wd=new Float32Array(16),Sd=new Float32Array(9),Ed=new Float32Array(4);function Lo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Md[i];if(r===void 0&&(r=new Float32Array(i),Md[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function In(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function $c(s,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function P_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function L_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;s.uniform2fv(this.addr,e),Dn(t,e)}}function I_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;s.uniform3fv(this.addr,e),Dn(t,e)}}function D_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;s.uniform4fv(this.addr,e),Dn(t,e)}}function N_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;Ed.set(n),s.uniformMatrix2fv(this.addr,!1,Ed),Dn(t,n)}}function U_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;Sd.set(n),s.uniformMatrix3fv(this.addr,!1,Sd),Dn(t,n)}}function F_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;wd.set(n),s.uniformMatrix4fv(this.addr,!1,wd),Dn(t,n)}}function O_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function k_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;s.uniform2iv(this.addr,e),Dn(t,e)}}function z_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;s.uniform3iv(this.addr,e),Dn(t,e)}}function B_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;s.uniform4iv(this.addr,e),Dn(t,e)}}function H_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function V_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;s.uniform2uiv(this.addr,e),Dn(t,e)}}function G_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;s.uniform3uiv(this.addr,e),Dn(t,e)}}function W_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;s.uniform4uiv(this.addr,e),Dn(t,e)}}function X_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(yd.compareFunction=bp,r=yd):r=$p,t.setTexture2D(e||r,i)}function q_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Jp,i)}function Y_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Qp,i)}function j_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Zp,i)}function K_(s){switch(s){case 5126:return P_;case 35664:return L_;case 35665:return I_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return k_;case 35668:case 35672:return z_;case 35669:case 35673:return B_;case 5125:return H_;case 36294:return V_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return j_}}function $_(s,e){s.uniform1fv(this.addr,e)}function Z_(s,e){const t=Lo(e,this.size,2);s.uniform2fv(this.addr,t)}function J_(s,e){const t=Lo(e,this.size,3);s.uniform3fv(this.addr,t)}function Q_(s,e){const t=Lo(e,this.size,4);s.uniform4fv(this.addr,t)}function ey(s,e){const t=Lo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ty(s,e){const t=Lo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ny(s,e){const t=Lo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function iy(s,e){s.uniform1iv(this.addr,e)}function sy(s,e){s.uniform2iv(this.addr,e)}function ry(s,e){s.uniform3iv(this.addr,e)}function oy(s,e){s.uniform4iv(this.addr,e)}function ay(s,e){s.uniform1uiv(this.addr,e)}function cy(s,e){s.uniform2uiv(this.addr,e)}function ly(s,e){s.uniform3uiv(this.addr,e)}function uy(s,e){s.uniform4uiv(this.addr,e)}function fy(s,e,t){const n=this.cache,i=e.length,r=$c(t,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||$p,r[o])}function hy(s,e,t){const n=this.cache,i=e.length,r=$c(t,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Jp,r[o])}function dy(s,e,t){const n=this.cache,i=e.length,r=$c(t,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Qp,r[o])}function py(s,e,t){const n=this.cache,i=e.length,r=$c(t,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Zp,r[o])}function my(s){switch(s){case 5126:return $_;case 35664:return Z_;case 35665:return J_;case 35666:return Q_;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return cy;case 36295:return ly;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}class gy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K_(t.type)}}class xy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=my(t.type)}}class vy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Kl=/(\w+)(\])?(\[|\.)?/g;function Td(s,e){s.seq.push(e),s.map[e.id]=e}function _y(s,e,t){const n=s.name,i=n.length;for(Kl.lastIndex=0;;){const r=Kl.exec(n),o=Kl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Td(t,l===void 0?new gy(a,s,e):new xy(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new vy(a),Td(t,f)),t=f}}}class Nc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);_y(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Ad(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const yy=37297;let My=0;function by(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Rd=new Pt;function wy(s){Wt._getMatrix(Rd,Wt.workingColorSpace,s);const e=`mat3( ${Rd.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(s)){case kc:return[e,"LinearTransferOETF"];case rn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Cd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+by(s.getShaderSource(e),o)}else return i}function Sy(s,e){const t=wy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ey(s,e){let t;switch(e){case om:t="Linear";break;case am:t="Reinhard";break;case cm:t="Cineon";break;case lm:t="ACESFilmic";break;case fm:t="AgX";break;case hm:t="Neutral";break;case um:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sc=new z;function Ty(){Wt.getLuminanceCoefficients(Sc);const s=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function Ry(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cy(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function la(s){return s!==""}function Pd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ld(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function ef(s){return s.replace(Py,Iy)}const Ly=new Map;function Iy(s,e){let t=Ct[e];if(t===void 0){const n=Ly.get(e);if(n!==void 0)t=Ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ef(t)}const Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(s){return s.replace(Dy,Ny)}function Ny(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Dd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Uy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===op?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ap?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Rs&&(e="SHADOWMAP_TYPE_VSM"),e}function Fy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case mo:case go:e="ENVMAP_TYPE_CUBE";break;case Vc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Oy(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case go:e="ENVMAP_MODE_REFRACTION";break}return e}function ky(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case cp:e="ENVMAP_BLENDING_MULTIPLY";break;case sm:e="ENVMAP_BLENDING_MIX";break;case rm:e="ENVMAP_BLENDING_ADD";break}return e}function zy(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function By(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Uy(t),l=Fy(t),u=Oy(t),f=ky(t),h=zy(t),p=Ay(t),g=Ry(r),y=i.createProgram();let m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(la).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(la).join(`
`),d.length>0&&(d+=`
`)):(m=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),d=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?Ct.tonemapping_pars_fragment:"",t.toneMapping!==er?Ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Sy("linearToOutputTexel",t.outputColorSpace),Ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=ef(o),o=Pd(o,t),o=Ld(o,t),a=ef(a),a=Pd(a,t),a=Ld(a,t),o=Id(o),a=Id(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const _=b+m+o,x=b+d+a,A=Ad(i,i.VERTEX_SHADER,_),M=Ad(i,i.FRAGMENT_SHADER,x);i.attachShader(y,A),i.attachShader(y,M),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function w(U){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(y).trim(),N=i.getShaderInfoLog(A).trim(),k=i.getShaderInfoLog(M).trim();let W=!0,G=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,A,M);else{const $=Cd(i,A,"vertex"),j=Cd(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+I+`
`+$+`
`+j)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||k==="")&&(G=!1);G&&(U.diagnostics={runnable:W,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:d}})}i.deleteShader(A),i.deleteShader(M),C=new Nc(i,y),T=Cy(i,y)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(y,yy)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=My++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=M,this}let Hy=0;class Vy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Gy(e),t.set(e,n)),n}}class Gy{constructor(e){this.id=Hy++,this.code=e,this.usedTimes=0}}function Wy(s,e,t,n,i,r,o){const a=new gf,c=new Vy,l=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,E,U,I,N){const k=I.fog,W=N.geometry,G=T.isMeshStandardMaterial?I.environment:null,$=(T.isMeshStandardMaterial?t:e).get(T.envMap||G),j=$&&$.mapping===Vc?$.image.height:null,ie=g[T.type];T.precision!==null&&(p=i.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,me=ue!==void 0?ue.length:0;let Re=0;W.morphAttributes.position!==void 0&&(Re=1),W.morphAttributes.normal!==void 0&&(Re=2),W.morphAttributes.color!==void 0&&(Re=3);let ke,se,ge,ee;if(ie){const Rt=ss[ie];ke=Rt.vertexShader,se=Rt.fragmentShader}else ke=T.vertexShader,se=T.fragmentShader,c.update(T),ge=c.getVertexShaderID(T),ee=c.getFragmentShaderID(T);const S=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),O=N.isInstancedMesh===!0,Fe=N.isBatchedMesh===!0,He=!!T.map,R=!!T.matcap,we=!!$,B=!!T.aoMap,ce=!!T.lightMap,de=!!T.bumpMap,Ie=!!T.normalMap,ye=!!T.displacementMap,Ye=!!T.emissiveMap,ne=!!T.metalnessMap,D=!!T.roughnessMap,P=T.anisotropy>0,J=T.clearcoat>0,le=T.dispersion>0,Ee=T.iridescence>0,Me=T.sheen>0,ze=T.transmission>0,Be=P&&!!T.anisotropyMap,ve=J&&!!T.clearcoatMap,Ve=J&&!!T.clearcoatNormalMap,K=J&&!!T.clearcoatRoughnessMap,fe=Ee&&!!T.iridescenceMap,V=Ee&&!!T.iridescenceThicknessMap,Q=Me&&!!T.sheenColorMap,re=Me&&!!T.sheenRoughnessMap,Ce=!!T.specularMap,Ne=!!T.specularColorMap,qe=!!T.specularIntensityMap,X=ze&&!!T.transmissionMap,Pe=ze&&!!T.thicknessMap,pe=!!T.gradientMap,Ae=!!T.alphaMap,Ge=T.alphaTest>0,We=!!T.alphaHash,ot=!!T.extensions;let bt=er;T.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(bt=s.toneMapping);const Vt={shaderID:ie,shaderType:T.type,shaderName:T.name,vertexShader:ke,fragmentShader:se,defines:T.defines,customVertexShaderID:ge,customFragmentShaderID:ee,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&N._colorsTexture!==null,instancing:O,instancingColor:O&&N.instanceColor!==null,instancingMorph:O&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:S===null?s.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:ti,alphaToCoverage:!!T.alphaToCoverage,map:He,matcap:R,envMap:we,envMapMode:we&&$.mapping,envMapCubeUVHeight:j,aoMap:B,lightMap:ce,bumpMap:de,normalMap:Ie,displacementMap:h&&ye,emissiveMap:Ye,normalMapObjectSpace:Ie&&T.normalMapType===vm,normalMapTangentSpace:Ie&&T.normalMapType===Mp,metalnessMap:ne,roughnessMap:D,anisotropy:P,anisotropyMap:Be,clearcoat:J,clearcoatMap:ve,clearcoatNormalMap:Ve,clearcoatRoughnessMap:K,dispersion:le,iridescence:Ee,iridescenceMap:fe,iridescenceThicknessMap:V,sheen:Me,sheenColorMap:Q,sheenRoughnessMap:re,specularMap:Ce,specularColorMap:Ne,specularIntensityMap:qe,transmission:ze,transmissionMap:X,thicknessMap:Pe,gradientMap:pe,opaque:T.transparent===!1&&T.blending===ao&&T.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Ge,alphaHash:We,combine:T.combine,mapUv:He&&y(T.map.channel),aoMapUv:B&&y(T.aoMap.channel),lightMapUv:ce&&y(T.lightMap.channel),bumpMapUv:de&&y(T.bumpMap.channel),normalMapUv:Ie&&y(T.normalMap.channel),displacementMapUv:ye&&y(T.displacementMap.channel),emissiveMapUv:Ye&&y(T.emissiveMap.channel),metalnessMapUv:ne&&y(T.metalnessMap.channel),roughnessMapUv:D&&y(T.roughnessMap.channel),anisotropyMapUv:Be&&y(T.anisotropyMap.channel),clearcoatMapUv:ve&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:V&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:re&&y(T.sheenRoughnessMap.channel),specularMapUv:Ce&&y(T.specularMap.channel),specularColorMapUv:Ne&&y(T.specularColorMap.channel),specularIntensityMapUv:qe&&y(T.specularIntensityMap.channel),transmissionMapUv:X&&y(T.transmissionMap.channel),thicknessMapUv:Pe&&y(T.thicknessMap.channel),alphaMapUv:Ae&&y(T.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ie||P),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(He||Ae),fog:!!k,useFog:T.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Re,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:He&&T.map.isVideoTexture===!0&&Wt.getTransfer(T.map.colorSpace)===rn,decodeVideoTextureEmissive:Ye&&T.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(T.emissiveMap.colorSpace)===rn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===gi,flipSided:T.side===Qn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ot&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&T.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function d(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const U in T.defines)E.push(U),E.push(T.defines[U]);return T.isRawShaderMaterial===!1&&(b(E,T),_(E,T),E.push(s.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function b(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function _(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){const E=g[T.type];let U;if(E){const I=ss[E];U=ug.clone(I.uniforms)}else U=T.uniforms;return U}function A(T,E){let U;for(let I=0,N=u.length;I<N;I++){const k=u[I];if(k.cacheKey===E){U=k,++U.usedTimes;break}}return U===void 0&&(U=new By(s,E,T,r),u.push(U)),U}function M(T){if(--T.usedTimes===0){const E=u.indexOf(T);u[E]=u[u.length-1],u.pop(),T.destroy()}}function w(T){c.remove(T)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:u,dispose:C}}function Xy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function qy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Nd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ud(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,p,g,y,m){let d=s[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},s[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=y,d.group=m),e++,d}function a(f,h,p,g,y,m){const d=o(f,h,p,g,y,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function c(f,h,p,g,y,m){const d=o(f,h,p,g,y,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,h){t.length>1&&t.sort(f||qy),n.length>1&&n.sort(h||Nd),i.length>1&&i.sort(h||Nd)}function u(){for(let f=e,h=s.length;f<h;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Yy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Ud,s.set(n,[o])):i>=r.length?(o=new Ud,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function jy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ct};break;case"SpotLight":t={position:new z,direction:new z,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function Ky(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let $y=0;function Zy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Jy(s){const e=new jy,t=Ky(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const i=new z,r=new ht,o=new ht;function a(l){let u=0,f=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,y=0,m=0,d=0,b=0,_=0,x=0,A=0,M=0,w=0;l.sort(Zy);for(let T=0,E=l.length;T<E;T++){const U=l[T],I=U.color,N=U.intensity,k=U.distance,W=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=I.r*N,f+=I.g*N,h+=I.b*N;else if(U.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(U.sh.coefficients[G],N);w++}else if(U.isDirectionalLight){const G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const $=U.shadow,j=t.get(U);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=U.shadow.matrix,b++}n.directional[p]=G,p++}else if(U.isSpotLight){const G=e.get(U);G.position.setFromMatrixPosition(U.matrixWorld),G.color.copy(I).multiplyScalar(N),G.distance=k,G.coneCos=Math.cos(U.angle),G.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),G.decay=U.decay,n.spot[y]=G;const $=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,$.updateMatrices(U),U.castShadow&&M++),n.spotLightMatrix[y]=$.matrix,U.castShadow){const j=t.get(U);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=W,x++}y++}else if(U.isRectAreaLight){const G=e.get(U);G.color.copy(I).multiplyScalar(N),G.halfWidth.set(U.width*.5,0,0),G.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=G,m++}else if(U.isPointLight){const G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),G.distance=U.distance,G.decay=U.decay,U.castShadow){const $=U.shadow,j=t.get(U);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=U.shadow.matrix,_++}n.point[g]=G,g++}else if(U.isHemisphereLight){const G=e.get(U);G.skyColor.copy(U.color).multiplyScalar(N),G.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[d]=G,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=tt.LTC_FLOAT_1,n.rectAreaLTC2=tt.LTC_FLOAT_2):(n.rectAreaLTC1=tt.LTC_HALF_1,n.rectAreaLTC2=tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==b||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==A||C.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,C.directionalLength=p,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=b,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=A,C.numLightProbes=w,n.version=$y++)}function c(l,u){let f=0,h=0,p=0,g=0,y=0;const m=u.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){const _=l[d];if(_.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(_.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const x=n.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function Fd(s){const e=new Jy(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Qy(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Fd(s),e.set(i,[a])):r>=o.length?(a=new Fd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const eM=`void main() {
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
}`;function nM(s,e,t){let n=new Wc;const i=new Ke,r=new Ke,o=new kt,a=new e1({depthPacking:xm}),c=new t1,l={},u=t.maxTextureSize,f={[rs]:Qn,[Qn]:rs,[gi]:gi},h=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:eM,fragmentShader:tM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Jt;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new st(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=op;let d=this.type;this.render=function(M,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const T=s.getRenderTarget(),E=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Qs),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=d!==Rs&&this.type===Rs,k=d===Rs&&this.type!==Rs;for(let W=0,G=M.length;W<G;W++){const $=M[W],j=$.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const ie=j.getFrameExtents();if(i.multiply(ie),r.copy(j.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ie.x),i.x=r.x*ie.x,j.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ie.y),i.y=r.y*ie.y,j.mapSize.y=r.y)),j.map===null||N===!0||k===!0){const me=this.type!==Rs?{minFilter:ei,magFilter:ei}:{};j.map!==null&&j.map.dispose(),j.map=new nr(i.x,i.y,me),j.map.texture.name=$.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const ue=j.getViewportCount();for(let me=0;me<ue;me++){const Re=j.getViewport(me);o.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),I.viewport(o),j.updateMatrices($,me),n=j.getFrustum(),x(w,C,j.camera,$,this.type)}j.isPointLightShadow!==!0&&this.type===Rs&&b(j,C),j.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(T,E,U)};function b(M,w){const C=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new nr(i.x,i.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(w,null,C,h,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(w,null,C,p,y,null)}function _(M,w,C,T){let E=null;const U=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)E=U;else if(E=C.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const I=E.uuid,N=w.uuid;let k=l[I];k===void 0&&(k={},l[I]=k);let W=k[N];W===void 0&&(W=E.clone(),k[N]=W,w.addEventListener("dispose",A)),E=W}if(E.visible=w.visible,E.wireframe=w.wireframe,T===Rs?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=s.properties.get(E);I.light=C}return E}function x(M,w,C,T,E){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===Rs)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const N=e.update(M),k=M.material;if(Array.isArray(k)){const W=N.groups;for(let G=0,$=W.length;G<$;G++){const j=W[G],ie=k[j.materialIndex];if(ie&&ie.visible){const ue=_(M,ie,T,E);M.onBeforeShadow(s,M,w,C,N,ue,j),s.renderBufferDirect(C,null,N,ue,M,j),M.onAfterShadow(s,M,w,C,N,ue,j)}}}else if(k.visible){const W=_(M,k,T,E);M.onBeforeShadow(s,M,w,C,N,W,null),s.renderBufferDirect(C,null,N,W,M,null),M.onAfterShadow(s,M,w,C,N,W,null)}}const I=M.children;for(let N=0,k=I.length;N<k;N++)x(I[N],w,C,T,E)}function A(M){M.target.removeEventListener("dispose",A);for(const C in l){const T=l[C],E=M.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const iM={[lu]:uu,[fu]:pu,[hu]:mu,[po]:du,[uu]:lu,[pu]:fu,[mu]:hu,[du]:po};function sM(s,e){function t(){let X=!1;const Pe=new kt;let pe=null;const Ae=new kt(0,0,0,0);return{setMask:function(Ge){pe!==Ge&&!X&&(s.colorMask(Ge,Ge,Ge,Ge),pe=Ge)},setLocked:function(Ge){X=Ge},setClear:function(Ge,We,ot,bt,Vt){Vt===!0&&(Ge*=bt,We*=bt,ot*=bt),Pe.set(Ge,We,ot,bt),Ae.equals(Pe)===!1&&(s.clearColor(Ge,We,ot,bt),Ae.copy(Pe))},reset:function(){X=!1,pe=null,Ae.set(-1,0,0,0)}}}function n(){let X=!1,Pe=!1,pe=null,Ae=null,Ge=null;return{setReversed:function(We){if(Pe!==We){const ot=e.get("EXT_clip_control");Pe?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const bt=Ge;Ge=null,this.setClear(bt)}Pe=We},getReversed:function(){return Pe},setTest:function(We){We?S(s.DEPTH_TEST):_e(s.DEPTH_TEST)},setMask:function(We){pe!==We&&!X&&(s.depthMask(We),pe=We)},setFunc:function(We){if(Pe&&(We=iM[We]),Ae!==We){switch(We){case lu:s.depthFunc(s.NEVER);break;case uu:s.depthFunc(s.ALWAYS);break;case fu:s.depthFunc(s.LESS);break;case po:s.depthFunc(s.LEQUAL);break;case hu:s.depthFunc(s.EQUAL);break;case du:s.depthFunc(s.GEQUAL);break;case pu:s.depthFunc(s.GREATER);break;case mu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=We}},setLocked:function(We){X=We},setClear:function(We){Ge!==We&&(Pe&&(We=1-We),s.clearDepth(We),Ge=We)},reset:function(){X=!1,pe=null,Ae=null,Ge=null,Pe=!1}}}function i(){let X=!1,Pe=null,pe=null,Ae=null,Ge=null,We=null,ot=null,bt=null,Vt=null;return{setTest:function(Rt){X||(Rt?S(s.STENCIL_TEST):_e(s.STENCIL_TEST))},setMask:function(Rt){Pe!==Rt&&!X&&(s.stencilMask(Rt),Pe=Rt)},setFunc:function(Rt,gt,Dt){(pe!==Rt||Ae!==gt||Ge!==Dt)&&(s.stencilFunc(Rt,gt,Dt),pe=Rt,Ae=gt,Ge=Dt)},setOp:function(Rt,gt,Dt){(We!==Rt||ot!==gt||bt!==Dt)&&(s.stencilOp(Rt,gt,Dt),We=Rt,ot=gt,bt=Dt)},setLocked:function(Rt){X=Rt},setClear:function(Rt){Vt!==Rt&&(s.clearStencil(Rt),Vt=Rt)},reset:function(){X=!1,Pe=null,pe=null,Ae=null,Ge=null,We=null,ot=null,bt=null,Vt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,p=[],g=null,y=!1,m=null,d=null,b=null,_=null,x=null,A=null,M=null,w=new ct(0,0,0),C=0,T=!1,E=null,U=null,I=null,N=null,k=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,$=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=$>=1):j.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=$>=2);let ie=null,ue={};const me=s.getParameter(s.SCISSOR_BOX),Re=s.getParameter(s.VIEWPORT),ke=new kt().fromArray(me),se=new kt().fromArray(Re);function ge(X,Pe,pe,Ae){const Ge=new Uint8Array(4),We=s.createTexture();s.bindTexture(X,We),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ot=0;ot<pe;ot++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Ge):s.texImage2D(Pe+ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ge);return We}const ee={};ee[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),S(s.DEPTH_TEST),o.setFunc(po),de(!1),Ie(dh),S(s.CULL_FACE),B(Qs);function S(X){u[X]!==!0&&(s.enable(X),u[X]=!0)}function _e(X){u[X]!==!1&&(s.disable(X),u[X]=!1)}function O(X,Pe){return f[X]!==Pe?(s.bindFramebuffer(X,Pe),f[X]=Pe,X===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Pe),X===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Fe(X,Pe){let pe=p,Ae=!1;if(X){pe=h.get(Pe),pe===void 0&&(pe=[],h.set(Pe,pe));const Ge=X.textures;if(pe.length!==Ge.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let We=0,ot=Ge.length;We<ot;We++)pe[We]=s.COLOR_ATTACHMENT0+We;pe.length=Ge.length,Ae=!0}}else pe[0]!==s.BACK&&(pe[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(pe)}function He(X){return g!==X?(s.useProgram(X),g=X,!0):!1}const R={[pr]:s.FUNC_ADD,[H0]:s.FUNC_SUBTRACT,[V0]:s.FUNC_REVERSE_SUBTRACT};R[G0]=s.MIN,R[W0]=s.MAX;const we={[X0]:s.ZERO,[q0]:s.ONE,[Y0]:s.SRC_COLOR,[au]:s.SRC_ALPHA,[Q0]:s.SRC_ALPHA_SATURATE,[Z0]:s.DST_COLOR,[K0]:s.DST_ALPHA,[j0]:s.ONE_MINUS_SRC_COLOR,[cu]:s.ONE_MINUS_SRC_ALPHA,[J0]:s.ONE_MINUS_DST_COLOR,[$0]:s.ONE_MINUS_DST_ALPHA,[em]:s.CONSTANT_COLOR,[tm]:s.ONE_MINUS_CONSTANT_COLOR,[nm]:s.CONSTANT_ALPHA,[im]:s.ONE_MINUS_CONSTANT_ALPHA};function B(X,Pe,pe,Ae,Ge,We,ot,bt,Vt,Rt){if(X===Qs){y===!0&&(_e(s.BLEND),y=!1);return}if(y===!1&&(S(s.BLEND),y=!0),X!==B0){if(X!==m||Rt!==T){if((d!==pr||x!==pr)&&(s.blendEquation(s.FUNC_ADD),d=pr,x=pr),Rt)switch(X){case ao:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xa:s.blendFunc(s.ONE,s.ONE);break;case ph:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ao:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xa:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ph:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}b=null,_=null,A=null,M=null,w.set(0,0,0),C=0,m=X,T=Rt}return}Ge=Ge||Pe,We=We||pe,ot=ot||Ae,(Pe!==d||Ge!==x)&&(s.blendEquationSeparate(R[Pe],R[Ge]),d=Pe,x=Ge),(pe!==b||Ae!==_||We!==A||ot!==M)&&(s.blendFuncSeparate(we[pe],we[Ae],we[We],we[ot]),b=pe,_=Ae,A=We,M=ot),(bt.equals(w)===!1||Vt!==C)&&(s.blendColor(bt.r,bt.g,bt.b,Vt),w.copy(bt),C=Vt),m=X,T=!1}function ce(X,Pe){X.side===gi?_e(s.CULL_FACE):S(s.CULL_FACE);let pe=X.side===Qn;Pe&&(pe=!pe),de(pe),X.blending===ao&&X.transparent===!1?B(Qs):B(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const Ae=X.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ye(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?S(s.SAMPLE_ALPHA_TO_COVERAGE):_e(s.SAMPLE_ALPHA_TO_COVERAGE)}function de(X){E!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),E=X)}function Ie(X){X!==k0?(S(s.CULL_FACE),X!==U&&(X===dh?s.cullFace(s.BACK):X===z0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_e(s.CULL_FACE),U=X}function ye(X){X!==I&&(G&&s.lineWidth(X),I=X)}function Ye(X,Pe,pe){X?(S(s.POLYGON_OFFSET_FILL),(N!==Pe||k!==pe)&&(s.polygonOffset(Pe,pe),N=Pe,k=pe)):_e(s.POLYGON_OFFSET_FILL)}function ne(X){X?S(s.SCISSOR_TEST):_e(s.SCISSOR_TEST)}function D(X){X===void 0&&(X=s.TEXTURE0+W-1),ie!==X&&(s.activeTexture(X),ie=X)}function P(X,Pe,pe){pe===void 0&&(ie===null?pe=s.TEXTURE0+W-1:pe=ie);let Ae=ue[pe];Ae===void 0&&(Ae={type:void 0,texture:void 0},ue[pe]=Ae),(Ae.type!==X||Ae.texture!==Pe)&&(ie!==pe&&(s.activeTexture(pe),ie=pe),s.bindTexture(X,Pe||ee[X]),Ae.type=X,Ae.texture=Pe)}function J(){const X=ue[ie];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function le(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function K(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function V(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(X){ke.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),ke.copy(X))}function re(X){se.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),se.copy(X))}function Ce(X,Pe){let pe=l.get(Pe);pe===void 0&&(pe=new WeakMap,l.set(Pe,pe));let Ae=pe.get(X);Ae===void 0&&(Ae=s.getUniformBlockIndex(Pe,X.name),pe.set(X,Ae))}function Ne(X,Pe){const Ae=l.get(Pe).get(X);c.get(Pe)!==Ae&&(s.uniformBlockBinding(Pe,Ae,X.__bindingPointIndex),c.set(Pe,Ae))}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ie=null,ue={},f={},h=new WeakMap,p=[],g=null,y=!1,m=null,d=null,b=null,_=null,x=null,A=null,M=null,w=new ct(0,0,0),C=0,T=!1,E=null,U=null,I=null,N=null,k=null,ke.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:S,disable:_e,bindFramebuffer:O,drawBuffers:Fe,useProgram:He,setBlending:B,setMaterial:ce,setFlipSided:de,setCullFace:Ie,setLineWidth:ye,setPolygonOffset:Ye,setScissorTest:ne,activeTexture:D,bindTexture:P,unbindTexture:J,compressedTexImage2D:le,compressedTexImage3D:Ee,texImage2D:fe,texImage3D:V,updateUBOMapping:Ce,uniformBlockBinding:Ne,texStorage2D:Ve,texStorage3D:K,texSubImage2D:Me,texSubImage3D:ze,compressedTexSubImage2D:Be,compressedTexSubImage3D:ve,scissor:Q,viewport:re,reset:qe}}function rM(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,P){return p?new OffscreenCanvas(D,P):Ma("canvas")}function y(D,P,J){let le=1;const Ee=ne(D);if((Ee.width>J||Ee.height>J)&&(le=J/Math.max(Ee.width,Ee.height)),le<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Me=Math.floor(le*Ee.width),ze=Math.floor(le*Ee.height);f===void 0&&(f=g(Me,ze));const Be=P?g(Me,ze):f;return Be.width=Me,Be.height=ze,Be.getContext("2d").drawImage(D,0,0,Me,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+Me+"x"+ze+")."),Be}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){s.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(D,P,J,le,Ee=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Me=P;if(P===s.RED&&(J===s.FLOAT&&(Me=s.R32F),J===s.HALF_FLOAT&&(Me=s.R16F),J===s.UNSIGNED_BYTE&&(Me=s.R8)),P===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(Me=s.R8UI),J===s.UNSIGNED_SHORT&&(Me=s.R16UI),J===s.UNSIGNED_INT&&(Me=s.R32UI),J===s.BYTE&&(Me=s.R8I),J===s.SHORT&&(Me=s.R16I),J===s.INT&&(Me=s.R32I)),P===s.RG&&(J===s.FLOAT&&(Me=s.RG32F),J===s.HALF_FLOAT&&(Me=s.RG16F),J===s.UNSIGNED_BYTE&&(Me=s.RG8)),P===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(Me=s.RG8UI),J===s.UNSIGNED_SHORT&&(Me=s.RG16UI),J===s.UNSIGNED_INT&&(Me=s.RG32UI),J===s.BYTE&&(Me=s.RG8I),J===s.SHORT&&(Me=s.RG16I),J===s.INT&&(Me=s.RG32I)),P===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),J===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),J===s.UNSIGNED_INT&&(Me=s.RGB32UI),J===s.BYTE&&(Me=s.RGB8I),J===s.SHORT&&(Me=s.RGB16I),J===s.INT&&(Me=s.RGB32I)),P===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),J===s.UNSIGNED_INT&&(Me=s.RGBA32UI),J===s.BYTE&&(Me=s.RGBA8I),J===s.SHORT&&(Me=s.RGBA16I),J===s.INT&&(Me=s.RGBA32I)),P===s.RGB&&J===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),P===s.RGBA){const ze=Ee?kc:Wt.getTransfer(le);J===s.FLOAT&&(Me=s.RGBA32F),J===s.HALF_FLOAT&&(Me=s.RGBA16F),J===s.UNSIGNED_BYTE&&(Me=ze===rn?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function x(D,P){let J;return D?P===null||P===_r||P===xo?J=s.DEPTH24_STENCIL8:P===Wi?J=s.DEPTH32F_STENCIL8:P===va&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===_r||P===xo?J=s.DEPTH_COMPONENT24:P===Wi?J=s.DEPTH_COMPONENT32F:P===va&&(J=s.DEPTH_COMPONENT16),J}function A(D,P){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==ei&&D.minFilter!==oi?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function M(D){const P=D.target;P.removeEventListener("dispose",M),C(P),P.isVideoTexture&&u.delete(P)}function w(D){const P=D.target;P.removeEventListener("dispose",w),E(P)}function C(D){const P=n.get(D);if(P.__webglInit===void 0)return;const J=D.source,le=h.get(J);if(le){const Ee=le[P.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&T(D),Object.keys(le).length===0&&h.delete(J)}n.remove(D)}function T(D){const P=n.get(D);s.deleteTexture(P.__webglTexture);const J=D.source,le=h.get(J);delete le[P.__cacheKey],o.memory.textures--}function E(D){const P=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(P.__webglFramebuffer[le]))for(let Ee=0;Ee<P.__webglFramebuffer[le].length;Ee++)s.deleteFramebuffer(P.__webglFramebuffer[le][Ee]);else s.deleteFramebuffer(P.__webglFramebuffer[le]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[le])}else{if(Array.isArray(P.__webglFramebuffer))for(let le=0;le<P.__webglFramebuffer.length;le++)s.deleteFramebuffer(P.__webglFramebuffer[le]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let le=0;le<P.__webglColorRenderbuffer.length;le++)P.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[le]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const J=D.textures;for(let le=0,Ee=J.length;le<Ee;le++){const Me=n.get(J[le]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(J[le])}n.remove(D)}let U=0;function I(){U=0}function N(){const D=U;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),U+=1,D}function k(D){const P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function W(D,P){const J=n.get(D);if(D.isVideoTexture&&ye(D),D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){const le=D.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(J,D,P);return}}t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+P)}function G(D,P){const J=n.get(D);if(D.version>0&&J.__version!==D.version){se(J,D,P);return}t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+P)}function $(D,P){const J=n.get(D);if(D.version>0&&J.__version!==D.version){se(J,D,P);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+P)}function j(D,P){const J=n.get(D);if(D.version>0&&J.__version!==D.version){ge(J,D,P);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+P)}const ie={[os]:s.REPEAT,[Zs]:s.CLAMP_TO_EDGE,[Oc]:s.MIRRORED_REPEAT},ue={[ei]:s.NEAREST,[up]:s.NEAREST_MIPMAP_NEAREST,[ca]:s.NEAREST_MIPMAP_LINEAR,[oi]:s.LINEAR,[Rc]:s.LINEAR_MIPMAP_NEAREST,[Ps]:s.LINEAR_MIPMAP_LINEAR},me={[_m]:s.NEVER,[Em]:s.ALWAYS,[ym]:s.LESS,[bp]:s.LEQUAL,[Mm]:s.EQUAL,[Sm]:s.GEQUAL,[bm]:s.GREATER,[wm]:s.NOTEQUAL};function Re(D,P){if(P.type===Wi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===oi||P.magFilter===Rc||P.magFilter===ca||P.magFilter===Ps||P.minFilter===oi||P.minFilter===Rc||P.minFilter===ca||P.minFilter===Ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ie[P.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ie[P.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ie[P.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ue[P.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ue[P.minFilter]),P.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,me[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ei||P.minFilter!==ca&&P.minFilter!==Ps||P.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function ke(D,P){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",M));const le=P.source;let Ee=h.get(le);Ee===void 0&&(Ee={},h.set(le,Ee));const Me=k(P);if(Me!==D.__cacheKey){Ee[Me]===void 0&&(Ee[Me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),Ee[Me].usedTimes++;const ze=Ee[D.__cacheKey];ze!==void 0&&(Ee[D.__cacheKey].usedTimes--,ze.usedTimes===0&&T(P)),D.__cacheKey=Me,D.__webglTexture=Ee[Me].texture}return J}function se(D,P,J){let le=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(le=s.TEXTURE_3D);const Ee=ke(D,P),Me=P.source;t.bindTexture(le,D.__webglTexture,s.TEXTURE0+J);const ze=n.get(Me);if(Me.version!==ze.__version||Ee===!0){t.activeTexture(s.TEXTURE0+J);const Be=Wt.getPrimaries(Wt.workingColorSpace),ve=P.colorSpace===$s?null:Wt.getPrimaries(P.colorSpace),Ve=P.colorSpace===$s||Be===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let K=y(P.image,!1,i.maxTextureSize);K=Ye(P,K);const fe=r.convert(P.format,P.colorSpace),V=r.convert(P.type);let Q=_(P.internalFormat,fe,V,P.colorSpace,P.isVideoTexture);Re(le,P);let re;const Ce=P.mipmaps,Ne=P.isVideoTexture!==!0,qe=ze.__version===void 0||Ee===!0,X=Me.dataReady,Pe=A(P,K);if(P.isDepthTexture)Q=x(P.format===vo,P.type),qe&&(Ne?t.texStorage2D(s.TEXTURE_2D,1,Q,K.width,K.height):t.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,fe,V,null));else if(P.isDataTexture)if(Ce.length>0){Ne&&qe&&t.texStorage2D(s.TEXTURE_2D,Pe,Q,Ce[0].width,Ce[0].height);for(let pe=0,Ae=Ce.length;pe<Ae;pe++)re=Ce[pe],Ne?X&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,re.width,re.height,fe,V,re.data):t.texImage2D(s.TEXTURE_2D,pe,Q,re.width,re.height,0,fe,V,re.data);P.generateMipmaps=!1}else Ne?(qe&&t.texStorage2D(s.TEXTURE_2D,Pe,Q,K.width,K.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,K.width,K.height,fe,V,K.data)):t.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,fe,V,K.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ne&&qe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Q,Ce[0].width,Ce[0].height,K.depth);for(let pe=0,Ae=Ce.length;pe<Ae;pe++)if(re=Ce[pe],P.format!==Ci)if(fe!==null)if(Ne){if(X)if(P.layerUpdates.size>0){const Ge=hd(re.width,re.height,P.format,P.type);for(const We of P.layerUpdates){const ot=re.data.subarray(We*Ge/re.data.BYTES_PER_ELEMENT,(We+1)*Ge/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,We,re.width,re.height,1,fe,ot)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,K.depth,fe,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,Q,re.width,re.height,K.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,K.depth,fe,V,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,Q,re.width,re.height,K.depth,0,fe,V,re.data)}else{Ne&&qe&&t.texStorage2D(s.TEXTURE_2D,Pe,Q,Ce[0].width,Ce[0].height);for(let pe=0,Ae=Ce.length;pe<Ae;pe++)re=Ce[pe],P.format!==Ci?fe!==null?Ne?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,re.width,re.height,fe,re.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,Q,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?X&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,re.width,re.height,fe,V,re.data):t.texImage2D(s.TEXTURE_2D,pe,Q,re.width,re.height,0,fe,V,re.data)}else if(P.isDataArrayTexture)if(Ne){if(qe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Q,K.width,K.height,K.depth),X)if(P.layerUpdates.size>0){const pe=hd(K.width,K.height,P.format,P.type);for(const Ae of P.layerUpdates){const Ge=K.data.subarray(Ae*pe/K.data.BYTES_PER_ELEMENT,(Ae+1)*pe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ae,K.width,K.height,1,fe,V,Ge)}P.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,fe,V,K.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,fe,V,K.data);else if(P.isData3DTexture)Ne?(qe&&t.texStorage3D(s.TEXTURE_3D,Pe,Q,K.width,K.height,K.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,fe,V,K.data)):t.texImage3D(s.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,fe,V,K.data);else if(P.isFramebufferTexture){if(qe)if(Ne)t.texStorage2D(s.TEXTURE_2D,Pe,Q,K.width,K.height);else{let pe=K.width,Ae=K.height;for(let Ge=0;Ge<Pe;Ge++)t.texImage2D(s.TEXTURE_2D,Ge,Q,pe,Ae,0,fe,V,null),pe>>=1,Ae>>=1}}else if(Ce.length>0){if(Ne&&qe){const pe=ne(Ce[0]);t.texStorage2D(s.TEXTURE_2D,Pe,Q,pe.width,pe.height)}for(let pe=0,Ae=Ce.length;pe<Ae;pe++)re=Ce[pe],Ne?X&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,fe,V,re):t.texImage2D(s.TEXTURE_2D,pe,Q,fe,V,re);P.generateMipmaps=!1}else if(Ne){if(qe){const pe=ne(K);t.texStorage2D(s.TEXTURE_2D,Pe,Q,pe.width,pe.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,V,K)}else t.texImage2D(s.TEXTURE_2D,0,Q,fe,V,K);m(P)&&d(le),ze.__version=Me.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ge(D,P,J){if(P.image.length!==6)return;const le=ke(D,P),Ee=P.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+J);const Me=n.get(Ee);if(Ee.version!==Me.__version||le===!0){t.activeTexture(s.TEXTURE0+J);const ze=Wt.getPrimaries(Wt.workingColorSpace),Be=P.colorSpace===$s?null:Wt.getPrimaries(P.colorSpace),ve=P.colorSpace===$s||ze===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ve=P.isCompressedTexture||P.image[0].isCompressedTexture,K=P.image[0]&&P.image[0].isDataTexture,fe=[];for(let Ae=0;Ae<6;Ae++)!Ve&&!K?fe[Ae]=y(P.image[Ae],!0,i.maxCubemapSize):fe[Ae]=K?P.image[Ae].image:P.image[Ae],fe[Ae]=Ye(P,fe[Ae]);const V=fe[0],Q=r.convert(P.format,P.colorSpace),re=r.convert(P.type),Ce=_(P.internalFormat,Q,re,P.colorSpace),Ne=P.isVideoTexture!==!0,qe=Me.__version===void 0||le===!0,X=Ee.dataReady;let Pe=A(P,V);Re(s.TEXTURE_CUBE_MAP,P);let pe;if(Ve){Ne&&qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,Ce,V.width,V.height);for(let Ae=0;Ae<6;Ae++){pe=fe[Ae].mipmaps;for(let Ge=0;Ge<pe.length;Ge++){const We=pe[Ge];P.format!==Ci?Q!==null?Ne?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,0,0,We.width,We.height,Q,We.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,Ce,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,0,0,We.width,We.height,Q,re,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,Ce,We.width,We.height,0,Q,re,We.data)}}}else{if(pe=P.mipmaps,Ne&&qe){pe.length>0&&Pe++;const Ae=ne(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,Ce,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(K){Ne?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,fe[Ae].width,fe[Ae].height,Q,re,fe[Ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ce,fe[Ae].width,fe[Ae].height,0,Q,re,fe[Ae].data);for(let Ge=0;Ge<pe.length;Ge++){const ot=pe[Ge].image[Ae].image;Ne?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,0,0,ot.width,ot.height,Q,re,ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,Ce,ot.width,ot.height,0,Q,re,ot.data)}}else{Ne?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Q,re,fe[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ce,Q,re,fe[Ae]);for(let Ge=0;Ge<pe.length;Ge++){const We=pe[Ge];Ne?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,0,0,Q,re,We.image[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,Ce,Q,re,We.image[Ae])}}}m(P)&&d(s.TEXTURE_CUBE_MAP),Me.__version=Ee.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ee(D,P,J,le,Ee,Me){const ze=r.convert(J.format,J.colorSpace),Be=r.convert(J.type),ve=_(J.internalFormat,ze,Be,J.colorSpace),Ve=n.get(P),K=n.get(J);if(K.__renderTarget=P,!Ve.__hasExternalTextures){const fe=Math.max(1,P.width>>Me),V=Math.max(1,P.height>>Me);Ee===s.TEXTURE_3D||Ee===s.TEXTURE_2D_ARRAY?t.texImage3D(Ee,Me,ve,fe,V,P.depth,0,ze,Be,null):t.texImage2D(Ee,Me,ve,fe,V,0,ze,Be,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Ie(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,Ee,K.__webglTexture,0,de(P)):(Ee===s.TEXTURE_2D||Ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,Ee,K.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function S(D,P,J){if(s.bindRenderbuffer(s.RENDERBUFFER,D),P.depthBuffer){const le=P.depthTexture,Ee=le&&le.isDepthTexture?le.type:null,Me=x(P.stencilBuffer,Ee),ze=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Be=de(P);Ie(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Be,Me,P.width,P.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Me,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Me,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,D)}else{const le=P.textures;for(let Ee=0;Ee<le.length;Ee++){const Me=le[Ee],ze=r.convert(Me.format,Me.colorSpace),Be=r.convert(Me.type),ve=_(Me.internalFormat,ze,Be,Me.colorSpace),Ve=de(P);J&&Ie(P)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve,ve,P.width,P.height):Ie(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve,ve,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,ve,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _e(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(P.depthTexture);le.__renderTarget=P,(!le.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),W(P.depthTexture,0);const Ee=le.__webglTexture,Me=de(P);if(P.depthTexture.format===co)Ie(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ee,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ee,0);else if(P.depthTexture.format===vo)Ie(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ee,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function O(D){const P=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){const le=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),le){const Ee=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,le.removeEventListener("dispose",Ee)};le.addEventListener("dispose",Ee),P.__depthDisposeCallback=Ee}P.__boundDepthTexture=le}if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");_e(P.__webglFramebuffer,D)}else if(J){P.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[le]),P.__webglDepthbuffer[le]===void 0)P.__webglDepthbuffer[le]=s.createRenderbuffer(),S(P.__webglDepthbuffer[le],D,!1);else{const Ee=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=P.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,Me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),S(P.__webglDepthbuffer,D,!1);else{const le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(D,P,J){const le=n.get(D);P!==void 0&&ee(le.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&O(D)}function He(D){const P=D.texture,J=n.get(D),le=n.get(P);D.addEventListener("dispose",w);const Ee=D.textures,Me=D.isWebGLCubeRenderTarget===!0,ze=Ee.length>1;if(ze||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=P.version,o.memory.textures++),Me){J.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[Be]=[];for(let ve=0;ve<P.mipmaps.length;ve++)J.__webglFramebuffer[Be][ve]=s.createFramebuffer()}else J.__webglFramebuffer[Be]=s.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let Be=0;Be<P.mipmaps.length;Be++)J.__webglFramebuffer[Be]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(ze)for(let Be=0,ve=Ee.length;Be<ve;Be++){const Ve=n.get(Ee[Be]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&Ie(D)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Be=0;Be<Ee.length;Be++){const ve=Ee[Be];J.__webglColorRenderbuffer[Be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[Be]);const Ve=r.convert(ve.format,ve.colorSpace),K=r.convert(ve.type),fe=_(ve.internalFormat,Ve,K,ve.colorSpace,D.isXRRenderTarget===!0),V=de(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,V,fe,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,J.__webglColorRenderbuffer[Be])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),S(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),Re(s.TEXTURE_CUBE_MAP,P);for(let Be=0;Be<6;Be++)if(P.mipmaps&&P.mipmaps.length>0)for(let ve=0;ve<P.mipmaps.length;ve++)ee(J.__webglFramebuffer[Be][ve],D,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ve);else ee(J.__webglFramebuffer[Be],D,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);m(P)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Be=0,ve=Ee.length;Be<ve;Be++){const Ve=Ee[Be],K=n.get(Ve);t.bindTexture(s.TEXTURE_2D,K.__webglTexture),Re(s.TEXTURE_2D,Ve),ee(J.__webglFramebuffer,D,Ve,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,0),m(Ve)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let Be=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Be=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Be,le.__webglTexture),Re(Be,P),P.mipmaps&&P.mipmaps.length>0)for(let ve=0;ve<P.mipmaps.length;ve++)ee(J.__webglFramebuffer[ve],D,P,s.COLOR_ATTACHMENT0,Be,ve);else ee(J.__webglFramebuffer,D,P,s.COLOR_ATTACHMENT0,Be,0);m(P)&&d(Be),t.unbindTexture()}D.depthBuffer&&O(D)}function R(D){const P=D.textures;for(let J=0,le=P.length;J<le;J++){const Ee=P[J];if(m(Ee)){const Me=b(D),ze=n.get(Ee).__webglTexture;t.bindTexture(Me,ze),d(Me),t.unbindTexture()}}}const we=[],B=[];function ce(D){if(D.samples>0){if(Ie(D)===!1){const P=D.textures,J=D.width,le=D.height;let Ee=s.COLOR_BUFFER_BIT;const Me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=n.get(D),Be=P.length>1;if(Be)for(let ve=0;ve<P.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ve=0;ve<P.length;ve++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Ee|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Ee|=s.STENCIL_BUFFER_BIT)),Be){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[ve]);const Ve=n.get(P[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ve,0)}s.blitFramebuffer(0,0,J,le,0,0,J,le,Ee,s.NEAREST),c===!0&&(we.length=0,B.length=0,we.push(s.COLOR_ATTACHMENT0+ve),D.depthBuffer&&D.resolveDepthBuffer===!1&&(we.push(Me),B.push(Me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Be)for(let ve=0;ve<P.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,ze.__webglColorRenderbuffer[ve]);const Ve=n.get(P[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,Ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const P=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function de(D){return Math.min(i.maxSamples,D.samples)}function Ie(D){const P=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ye(D){const P=o.render.frame;u.get(D)!==P&&(u.set(D,P),D.update())}function Ye(D,P){const J=D.colorSpace,le=D.format,Ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==ti&&J!==$s&&(Wt.getTransfer(J)===rn?(le!==Ci||Ee!==as)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=j,this.rebindTextures=Fe,this.setupRenderTarget=He,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ie}function oM(s,e){function t(n,i=$s){let r;const o=Wt.getTransfer(i);if(n===as)return s.UNSIGNED_BYTE;if(n===uf)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ff)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fp)return s.BYTE;if(n===hp)return s.SHORT;if(n===va)return s.UNSIGNED_SHORT;if(n===lf)return s.INT;if(n===_r)return s.UNSIGNED_INT;if(n===Wi)return s.FLOAT;if(n===Eo)return s.HALF_FLOAT;if(n===pp)return s.ALPHA;if(n===mp)return s.RGB;if(n===Ci)return s.RGBA;if(n===gp)return s.LUMINANCE;if(n===xp)return s.LUMINANCE_ALPHA;if(n===co)return s.DEPTH_COMPONENT;if(n===vo)return s.DEPTH_STENCIL;if(n===Gc)return s.RED;if(n===hf)return s.RED_INTEGER;if(n===vp)return s.RG;if(n===df)return s.RG_INTEGER;if(n===pf)return s.RGBA_INTEGER;if(n===Cc||n===Pc||n===Lc||n===Ic)if(o===rn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ic)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_u||n===yu||n===Mu||n===bu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_u)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wu||n===Su||n===Eu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wu||n===Su)return o===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eu)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tu||n===Au||n===Ru||n===Cu||n===Pu||n===Lu||n===Iu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===ku||n===zu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tu)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Au)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ru)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cu)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pu)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lu)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Iu)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Du)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nu)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uu)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fu)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ou)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ku)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zu)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Bu||n===Hu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return o===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_p||n===Vu||n===Gu||n===Wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const aM={type:"move"};class $l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(aM)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const cM=`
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

}`;class uM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new mn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new En({vertexShader:cM,fragmentShader:lM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fM extends To{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,g=null;const y=new uM,m=t.getContextAttributes();let d=null,b=null;const _=[],x=[],A=new Ke;let M=null;const w=new Un;w.viewport=new kt;const C=new Un;C.viewport=new kt;const T=[w,C],E=new M1;let U=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ge=_[se];return ge===void 0&&(ge=new $l,_[se]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(se){let ge=_[se];return ge===void 0&&(ge=new $l,_[se]=ge),ge.getGripSpace()},this.getHand=function(se){let ge=_[se];return ge===void 0&&(ge=new $l,_[se]=ge),ge.getHandSpace()};function N(se){const ge=x.indexOf(se.inputSource);if(ge===-1)return;const ee=_[ge];ee!==void 0&&(ee.update(se.inputSource,se.frame,l||o),ee.dispatchEvent({type:se.type,data:se.inputSource}))}function k(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",W);for(let se=0;se<_.length;se++){const ge=x[se];ge!==null&&(x[se]=null,_[se].disconnect(ge))}U=null,I=null,y.reset(),e.setRenderTarget(d),p=null,h=null,f=null,i=null,b=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(se){if(i=se,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",k),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,S=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?vo:co,S=m.stencil?xo:_r);const O={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(O),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new nr(h.textureWidth,h.textureHeight,{format:Ci,type:as,depthTexture:new Op(h.textureWidth,h.textureHeight,S,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new nr(p.framebufferWidth,p.framebufferHeight,{format:Ci,type:as,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function W(se){for(let ge=0;ge<se.removed.length;ge++){const ee=se.removed[ge],S=x.indexOf(ee);S>=0&&(x[S]=null,_[S].disconnect(ee))}for(let ge=0;ge<se.added.length;ge++){const ee=se.added[ge];let S=x.indexOf(ee);if(S===-1){for(let O=0;O<_.length;O++)if(O>=x.length){x.push(ee),S=O;break}else if(x[O]===null){x[O]=ee,S=O;break}if(S===-1)break}const _e=_[S];_e&&_e.connect(ee)}}const G=new z,$=new z;function j(se,ge,ee){G.setFromMatrixPosition(ge.matrixWorld),$.setFromMatrixPosition(ee.matrixWorld);const S=G.distanceTo($),_e=ge.projectionMatrix.elements,O=ee.projectionMatrix.elements,Fe=_e[14]/(_e[10]-1),He=_e[14]/(_e[10]+1),R=(_e[9]+1)/_e[5],we=(_e[9]-1)/_e[5],B=(_e[8]-1)/_e[0],ce=(O[8]+1)/O[0],de=Fe*B,Ie=Fe*ce,ye=S/(-B+ce),Ye=ye*-B;if(ge.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Ye),se.translateZ(ye),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),_e[10]===-1)se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{const ne=Fe+ye,D=He+ye,P=de-Ye,J=Ie+(S-Ye),le=R*He/D*ne,Ee=we*He/D*ne;se.projectionMatrix.makePerspective(P,J,le,Ee,ne,D),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function ie(se,ge){ge===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ge.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(i===null)return;let ge=se.near,ee=se.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(ee=y.depthFar)),E.near=C.near=w.near=ge,E.far=C.far=w.far=ee,(U!==E.near||I!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),U=E.near,I=E.far),w.layers.mask=se.layers.mask|2,C.layers.mask=se.layers.mask|4,E.layers.mask=w.layers.mask|C.layers.mask;const S=se.parent,_e=E.cameras;ie(E,S);for(let O=0;O<_e.length;O++)ie(_e[O],S);_e.length===2?j(E,w,C):E.projectionMatrix.copy(w.projectionMatrix),ue(se,E,S)};function ue(se,ge,ee){ee===null?se.matrix.copy(ge.matrixWorld):(se.matrix.copy(ee.matrixWorld),se.matrix.invert(),se.matrix.multiply(ge.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=_o*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(se){c=se,h!==null&&(h.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let me=null;function Re(se,ge){if(u=ge.getViewerPose(l||o),g=ge,u!==null){const ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let S=!1;ee.length!==E.cameras.length&&(E.cameras.length=0,S=!0);for(let O=0;O<ee.length;O++){const Fe=ee[O];let He=null;if(p!==null)He=p.getViewport(Fe);else{const we=f.getViewSubImage(h,Fe);He=we.viewport,O===0&&(e.setRenderTargetTextures(b,we.colorTexture,h.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(b))}let R=T[O];R===void 0&&(R=new Un,R.layers.enable(O),R.viewport=new kt,T[O]=R),R.matrix.fromArray(Fe.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(Fe.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(He.x,He.y,He.width,He.height),O===0&&(E.matrix.copy(R.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),S===!0&&E.cameras.push(R)}const _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")){const O=f.getDepthInformation(ee[0]);O&&O.isValid&&O.texture&&y.init(e,O,i.renderState)}}for(let ee=0;ee<_.length;ee++){const S=x[ee],_e=_[ee];S!==null&&_e!==void 0&&_e.update(S,ge,l||o)}me&&me(se,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}const ke=new Kp;ke.setAnimationLoop(Re),this.setAnimationLoop=function(se){me=se},this.dispose=function(){}}}const ur=new Xi,hM=new ht;function dM(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Cp(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,b,_,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,b,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Qn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Qn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const b=e.get(d),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,ur.copy(x),ur.x*=-1,ur.y*=-1,ur.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),m.envMapRotation.value.setFromMatrix4(hM.makeRotationFromEuler(ur)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){const b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function pM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){const x=_.program;n.uniformBlockBinding(b,x)}function l(b,_){let x=i[b.id];x===void 0&&(g(b),x=u(b),i[b.id]=x,b.addEventListener("dispose",m));const A=_.program;n.updateUBOMapping(b,A);const M=e.render.frame;r[b.id]!==M&&(h(b),r[b.id]=M)}function u(b){const _=f();b.__bindingPointIndex=_;const x=s.createBuffer(),A=b.__size,M=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,A,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const _=i[b.id],x=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,w=x.length;M<w;M++){const C=Array.isArray(x[M])?x[M]:[x[M]];for(let T=0,E=C.length;T<E;T++){const U=C[T];if(p(U,M,T,A)===!0){const I=U.__offset,N=Array.isArray(U.value)?U.value:[U.value];let k=0;for(let W=0;W<N.length;W++){const G=N[W],$=y(G);typeof G=="number"||typeof G=="boolean"?(U.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,I+k,U.__data)):G.isMatrix3?(U.__data[0]=G.elements[0],U.__data[1]=G.elements[1],U.__data[2]=G.elements[2],U.__data[3]=0,U.__data[4]=G.elements[3],U.__data[5]=G.elements[4],U.__data[6]=G.elements[5],U.__data[7]=0,U.__data[8]=G.elements[6],U.__data[9]=G.elements[7],U.__data[10]=G.elements[8],U.__data[11]=0):(G.toArray(U.__data,k),k+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(b,_,x,A){const M=b.value,w=_+"_"+x;if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:A[w]=M.clone(),!0;{const C=A[w];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return A[w]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(b){const _=b.uniforms;let x=0;const A=16;for(let w=0,C=_.length;w<C;w++){const T=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,U=T.length;E<U;E++){const I=T[E],N=Array.isArray(I.value)?I.value:[I.value];for(let k=0,W=N.length;k<W;k++){const G=N[k],$=y(G),j=x%A,ie=j%$.boundary,ue=j+ie;x+=ie,ue!==0&&A-ue<$.storage&&(x+=A-ue),I.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=$.storage}}}const M=x%A;return M>0&&(x+=A-M),b.__size=x,b.__cache={},this}function y(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){const _=b.target;_.removeEventListener("dispose",m);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function d(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}class mM{constructor(e={}){const{canvas:t=Gm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,d=null;const b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=er,this.toneMappingExposure=1;const x=this;let A=!1,M=0,w=0,C=null,T=-1,E=null;const U=new kt,I=new kt;let N=null;const k=new ct(0);let W=0,G=t.width,$=t.height,j=1,ie=null,ue=null;const me=new kt(0,0,G,$),Re=new kt(0,0,G,$);let ke=!1;const se=new Wc;let ge=!1,ee=!1;this.transmissionResolutionScale=1;const S=new ht,_e=new ht,O=new z,Fe=new kt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let R=!1;function we(){return C===null?j:1}let B=n;function ce(F,Z){return t.getContext(F,Z)}try{const F={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cf}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",We,!1),B===null){const Z="webgl2";if(B=ce(Z,F),B===null)throw ce(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let de,Ie,ye,Ye,ne,D,P,J,le,Ee,Me,ze,Be,ve,Ve,K,fe,V,Q,re,Ce,Ne,qe,X;function Pe(){de=new S_(B),de.init(),Ne=new oM(B,de),Ie=new v_(B,de,e,Ne),ye=new sM(B,de),Ie.reverseDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),Ye=new A_(B),ne=new Xy,D=new rM(B,de,ye,ne,Ie,Ne,Ye),P=new y_(x),J=new w_(x),le=new N1(B),qe=new g_(B,le),Ee=new E_(B,le,Ye,qe),Me=new C_(B,Ee,le,Ye),Q=new R_(B,Ie,D),K=new __(ne),ze=new Wy(x,P,J,de,Ie,qe,K),Be=new dM(x,ne),ve=new Yy,Ve=new Qy(de),V=new m_(x,P,J,ye,Me,p,c),fe=new nM(x,Me,Ie),X=new pM(B,Ye,Ie,ye),re=new x_(B,de,Ye),Ce=new T_(B,de,Ye),Ye.programs=ze.programs,x.capabilities=Ie,x.extensions=de,x.properties=ne,x.renderLists=ve,x.shadowMap=fe,x.state=ye,x.info=Ye}Pe();const pe=new fM(x,B);this.xr=pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const F=de.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=de.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(F){F!==void 0&&(j=F,this.setSize(G,$,!1))},this.getSize=function(F){return F.set(G,$)},this.setSize=function(F,Z,be=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=F,$=Z,t.width=Math.floor(F*j),t.height=Math.floor(Z*j),be===!0&&(t.style.width=F+"px",t.style.height=Z+"px"),this.setViewport(0,0,F,Z)},this.getDrawingBufferSize=function(F){return F.set(G*j,$*j).floor()},this.setDrawingBufferSize=function(F,Z,be){G=F,$=Z,j=be,t.width=Math.floor(F*be),t.height=Math.floor(Z*be),this.setViewport(0,0,F,Z)},this.getCurrentViewport=function(F){return F.copy(U)},this.getViewport=function(F){return F.copy(me)},this.setViewport=function(F,Z,be,Se){F.isVector4?me.set(F.x,F.y,F.z,F.w):me.set(F,Z,be,Se),ye.viewport(U.copy(me).multiplyScalar(j).round())},this.getScissor=function(F){return F.copy(Re)},this.setScissor=function(F,Z,be,Se){F.isVector4?Re.set(F.x,F.y,F.z,F.w):Re.set(F,Z,be,Se),ye.scissor(I.copy(Re).multiplyScalar(j).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(F){ye.setScissorTest(ke=F)},this.setOpaqueSort=function(F){ie=F},this.setTransparentSort=function(F){ue=F},this.getClearColor=function(F){return F.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor.apply(V,arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha.apply(V,arguments)},this.clear=function(F=!0,Z=!0,be=!0){let Se=0;if(F){let oe=!1;if(C!==null){const Xe=C.texture.format;oe=Xe===pf||Xe===df||Xe===hf}if(oe){const Xe=C.texture.type,Qe=Xe===as||Xe===_r||Xe===va||Xe===xo||Xe===uf||Xe===ff,nt=V.getClearColor(),it=V.getClearAlpha(),xt=nt.r,ut=nt.g,at=nt.b;Qe?(g[0]=xt,g[1]=ut,g[2]=at,g[3]=it,B.clearBufferuiv(B.COLOR,0,g)):(y[0]=xt,y[1]=ut,y[2]=at,y[3]=it,B.clearBufferiv(B.COLOR,0,y))}else Se|=B.COLOR_BUFFER_BIT}Z&&(Se|=B.DEPTH_BUFFER_BIT),be&&(Se|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",We,!1),V.dispose(),ve.dispose(),Ve.dispose(),ne.dispose(),P.dispose(),J.dispose(),Me.dispose(),qe.dispose(),X.dispose(),ze.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",jt),pe.removeEventListener("sessionend",vi),Yt.stop()};function Ae(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const F=Ye.autoReset,Z=fe.enabled,be=fe.autoUpdate,Se=fe.needsUpdate,oe=fe.type;Pe(),Ye.autoReset=F,fe.enabled=Z,fe.autoUpdate=be,fe.needsUpdate=Se,fe.type=oe}function We(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ot(F){const Z=F.target;Z.removeEventListener("dispose",ot),bt(Z)}function bt(F){Vt(F),ne.remove(F)}function Vt(F){const Z=ne.get(F).programs;Z!==void 0&&(Z.forEach(function(be){ze.releaseProgram(be)}),F.isShaderMaterial&&ze.releaseShaderCache(F))}this.renderBufferDirect=function(F,Z,be,Se,oe,Xe){Z===null&&(Z=He);const Qe=oe.isMesh&&oe.matrixWorld.determinant()<0,nt=hn(F,Z,be,Se,oe);ye.setMaterial(Se,Qe);let it=be.index,xt=1;if(Se.wireframe===!0){if(it=Ee.getWireframeAttribute(be),it===void 0)return;xt=2}const ut=be.drawRange,at=be.attributes.position;let St=ut.start*xt,Lt=(ut.start+ut.count)*xt;Xe!==null&&(St=Math.max(St,Xe.start*xt),Lt=Math.min(Lt,(Xe.start+Xe.count)*xt)),it!==null?(St=Math.max(St,0),Lt=Math.min(Lt,it.count)):at!=null&&(St=Math.max(St,0),Lt=Math.min(Lt,at.count));const dn=Lt-St;if(dn<0||dn===1/0)return;qe.setup(oe,Se,nt,be,it);let an,Ft=re;if(it!==null&&(an=le.get(it),Ft=Ce,Ft.setIndex(an)),oe.isMesh)Se.wireframe===!0?(ye.setLineWidth(Se.wireframeLinewidth*we()),Ft.setMode(B.LINES)):Ft.setMode(B.TRIANGLES);else if(oe.isLine){let dt=Se.linewidth;dt===void 0&&(dt=1),ye.setLineWidth(dt*we()),oe.isLineSegments?Ft.setMode(B.LINES):oe.isLineLoop?Ft.setMode(B.LINE_LOOP):Ft.setMode(B.LINE_STRIP)}else oe.isPoints?Ft.setMode(B.POINTS):oe.isSprite&&Ft.setMode(B.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Ft.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Ft.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const dt=oe._multiDrawStarts,yn=oe._multiDrawCounts,Bt=oe._multiDrawCount,On=it?le.get(it).bytesPerElement:1,Tn=ne.get(Se).currentProgram.getUniforms();for(let he=0;he<Bt;he++)Tn.setValue(B,"_gl_DrawID",he),Ft.render(dt[he]/On,yn[he])}else if(oe.isInstancedMesh)Ft.renderInstances(St,dn,oe.count);else if(be.isInstancedBufferGeometry){const dt=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,yn=Math.min(be.instanceCount,dt);Ft.renderInstances(St,dn,yn)}else Ft.render(St,dn)};function Rt(F,Z,be){F.transparent===!0&&F.side===gi&&F.forceSinglePass===!1?(F.side=Qn,F.needsUpdate=!0,Bn(F,Z,be),F.side=rs,F.needsUpdate=!0,Bn(F,Z,be),F.side=gi):Bn(F,Z,be)}this.compile=function(F,Z,be=null){be===null&&(be=F),d=Ve.get(be),d.init(Z),_.push(d),be.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(d.pushLight(oe),oe.castShadow&&d.pushShadow(oe))}),F!==be&&F.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(d.pushLight(oe),oe.castShadow&&d.pushShadow(oe))}),d.setupLights();const Se=new Set;return F.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Xe=oe.material;if(Xe)if(Array.isArray(Xe))for(let Qe=0;Qe<Xe.length;Qe++){const nt=Xe[Qe];Rt(nt,be,oe),Se.add(nt)}else Rt(Xe,be,oe),Se.add(Xe)}),_.pop(),d=null,Se},this.compileAsync=function(F,Z,be=null){const Se=this.compile(F,Z,be);return new Promise(oe=>{function Xe(){if(Se.forEach(function(Qe){ne.get(Qe).currentProgram.isReady()&&Se.delete(Qe)}),Se.size===0){oe(F);return}setTimeout(Xe,10)}de.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let gt=null;function Dt(F){gt&&gt(F)}function jt(){Yt.stop()}function vi(){Yt.start()}const Yt=new Kp;Yt.setAnimationLoop(Dt),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(F){gt=F,pe.setAnimationLoop(F),F===null?Yt.stop():Yt.start()},pe.addEventListener("sessionstart",jt),pe.addEventListener("sessionend",vi),this.render=function(F,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(Z),Z=pe.getCamera()),F.isScene===!0&&F.onBeforeRender(x,F,Z,C),d=Ve.get(F,_.length),d.init(Z),_.push(d),_e.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),se.setFromProjectionMatrix(_e),ee=this.localClippingEnabled,ge=K.init(this.clippingPlanes,ee),m=ve.get(F,b.length),m.init(),b.push(m),pe.enabled===!0&&pe.isPresenting===!0){const Xe=x.xr.getDepthSensingMesh();Xe!==null&&Ni(Xe,Z,-1/0,x.sortObjects)}Ni(F,Z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ie,ue),R=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,R&&V.addToRenderList(m,F),this.info.render.frame++,ge===!0&&K.beginShadows();const be=d.state.shadowsArray;fe.render(be,F,Z),ge===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();const Se=m.opaque,oe=m.transmissive;if(d.setupLights(),Z.isArrayCamera){const Xe=Z.cameras;if(oe.length>0)for(let Qe=0,nt=Xe.length;Qe<nt;Qe++){const it=Xe[Qe];_i(Se,oe,F,it)}R&&V.render(F);for(let Qe=0,nt=Xe.length;Qe<nt;Qe++){const it=Xe[Qe];zn(m,F,it,it.viewport)}}else oe.length>0&&_i(Se,oe,F,Z),R&&V.render(F),zn(m,F,Z);C!==null&&w===0&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),F.isScene===!0&&F.onAfterRender(x,F,Z),qe.resetDefaultState(),T=-1,E=null,_.pop(),_.length>0?(d=_[_.length-1],ge===!0&&K.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ni(F,Z,be,Se){if(F.visible===!1)return;if(F.layers.test(Z.layers)){if(F.isGroup)be=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Z);else if(F.isLight)d.pushLight(F),F.castShadow&&d.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||se.intersectsSprite(F)){Se&&Fe.setFromMatrixPosition(F.matrixWorld).applyMatrix4(_e);const Qe=Me.update(F),nt=F.material;nt.visible&&m.push(F,Qe,nt,be,Fe.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||se.intersectsObject(F))){const Qe=Me.update(F),nt=F.material;if(Se&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Fe.copy(F.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),Fe.copy(Qe.boundingSphere.center)),Fe.applyMatrix4(F.matrixWorld).applyMatrix4(_e)),Array.isArray(nt)){const it=Qe.groups;for(let xt=0,ut=it.length;xt<ut;xt++){const at=it[xt],St=nt[at.materialIndex];St&&St.visible&&m.push(F,Qe,St,be,Fe.z,at)}}else nt.visible&&m.push(F,Qe,nt,be,Fe.z,null)}}const Xe=F.children;for(let Qe=0,nt=Xe.length;Qe<nt;Qe++)Ni(Xe[Qe],Z,be,Se)}function zn(F,Z,be,Se){const oe=F.opaque,Xe=F.transmissive,Qe=F.transparent;d.setupLightsView(be),ge===!0&&K.setGlobalState(x.clippingPlanes,be),Se&&ye.viewport(U.copy(Se)),oe.length>0&&bn(oe,Z,be),Xe.length>0&&bn(Xe,Z,be),Qe.length>0&&bn(Qe,Z,be),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function _i(F,Z,be,Se){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Se.id]===void 0&&(d.state.transmissionRenderTarget[Se.id]=new nr(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Eo:as,minFilter:Ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));const Xe=d.state.transmissionRenderTarget[Se.id],Qe=Se.viewport||U;Xe.setSize(Qe.z*x.transmissionResolutionScale,Qe.w*x.transmissionResolutionScale);const nt=x.getRenderTarget();x.setRenderTarget(Xe),x.getClearColor(k),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),R&&V.render(be);const it=x.toneMapping;x.toneMapping=er;const xt=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),d.setupLightsView(Se),ge===!0&&K.setGlobalState(x.clippingPlanes,Se),bn(F,be,Se),D.updateMultisampleRenderTarget(Xe),D.updateRenderTargetMipmap(Xe),de.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let at=0,St=Z.length;at<St;at++){const Lt=Z[at],dn=Lt.object,an=Lt.geometry,Ft=Lt.material,dt=Lt.group;if(Ft.side===gi&&dn.layers.test(Se.layers)){const yn=Ft.side;Ft.side=Qn,Ft.needsUpdate=!0,un(dn,be,Se,an,Ft,dt),Ft.side=yn,Ft.needsUpdate=!0,ut=!0}}ut===!0&&(D.updateMultisampleRenderTarget(Xe),D.updateRenderTargetMipmap(Xe))}x.setRenderTarget(nt),x.setClearColor(k,W),xt!==void 0&&(Se.viewport=xt),x.toneMapping=it}function bn(F,Z,be){const Se=Z.isScene===!0?Z.overrideMaterial:null;for(let oe=0,Xe=F.length;oe<Xe;oe++){const Qe=F[oe],nt=Qe.object,it=Qe.geometry,xt=Se===null?Qe.material:Se,ut=Qe.group;nt.layers.test(be.layers)&&un(nt,Z,be,it,xt,ut)}}function un(F,Z,be,Se,oe,Xe){F.onBeforeRender(x,Z,be,Se,oe,Xe),F.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),oe.onBeforeRender(x,Z,be,Se,F,Xe),oe.transparent===!0&&oe.side===gi&&oe.forceSinglePass===!1?(oe.side=Qn,oe.needsUpdate=!0,x.renderBufferDirect(be,Z,Se,oe,F,Xe),oe.side=rs,oe.needsUpdate=!0,x.renderBufferDirect(be,Z,Se,oe,F,Xe),oe.side=gi):x.renderBufferDirect(be,Z,Se,oe,F,Xe),F.onAfterRender(x,Z,be,Se,oe,Xe)}function Bn(F,Z,be){Z.isScene!==!0&&(Z=He);const Se=ne.get(F),oe=d.state.lights,Xe=d.state.shadowsArray,Qe=oe.state.version,nt=ze.getParameters(F,oe.state,Xe,Z,be),it=ze.getProgramCacheKey(nt);let xt=Se.programs;Se.environment=F.isMeshStandardMaterial?Z.environment:null,Se.fog=Z.fog,Se.envMap=(F.isMeshStandardMaterial?J:P).get(F.envMap||Se.environment),Se.envMapRotation=Se.environment!==null&&F.envMap===null?Z.environmentRotation:F.envMapRotation,xt===void 0&&(F.addEventListener("dispose",ot),xt=new Map,Se.programs=xt);let ut=xt.get(it);if(ut!==void 0){if(Se.currentProgram===ut&&Se.lightsStateVersion===Qe)return ni(F,nt),ut}else nt.uniforms=ze.getUniforms(F),F.onBeforeCompile(nt,x),ut=ze.acquireProgram(nt,it),xt.set(it,ut),Se.uniforms=nt.uniforms;const at=Se.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(at.clippingPlanes=K.uniform),ni(F,nt),Se.needsLights=qn(F),Se.lightsStateVersion=Qe,Se.needsLights&&(at.ambientLightColor.value=oe.state.ambient,at.lightProbe.value=oe.state.probe,at.directionalLights.value=oe.state.directional,at.directionalLightShadows.value=oe.state.directionalShadow,at.spotLights.value=oe.state.spot,at.spotLightShadows.value=oe.state.spotShadow,at.rectAreaLights.value=oe.state.rectArea,at.ltc_1.value=oe.state.rectAreaLTC1,at.ltc_2.value=oe.state.rectAreaLTC2,at.pointLights.value=oe.state.point,at.pointLightShadows.value=oe.state.pointShadow,at.hemisphereLights.value=oe.state.hemi,at.directionalShadowMap.value=oe.state.directionalShadowMap,at.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,at.spotShadowMap.value=oe.state.spotShadowMap,at.spotLightMatrix.value=oe.state.spotLightMatrix,at.spotLightMap.value=oe.state.spotLightMap,at.pointShadowMap.value=oe.state.pointShadowMap,at.pointShadowMatrix.value=oe.state.pointShadowMatrix),Se.currentProgram=ut,Se.uniformsList=null,ut}function gn(F){if(F.uniformsList===null){const Z=F.currentProgram.getUniforms();F.uniformsList=Nc.seqWithValue(Z.seq,F.uniforms)}return F.uniformsList}function ni(F,Z){const be=ne.get(F);be.outputColorSpace=Z.outputColorSpace,be.batching=Z.batching,be.batchingColor=Z.batchingColor,be.instancing=Z.instancing,be.instancingColor=Z.instancingColor,be.instancingMorph=Z.instancingMorph,be.skinning=Z.skinning,be.morphTargets=Z.morphTargets,be.morphNormals=Z.morphNormals,be.morphColors=Z.morphColors,be.morphTargetsCount=Z.morphTargetsCount,be.numClippingPlanes=Z.numClippingPlanes,be.numIntersection=Z.numClipIntersection,be.vertexAlphas=Z.vertexAlphas,be.vertexTangents=Z.vertexTangents,be.toneMapping=Z.toneMapping}function hn(F,Z,be,Se,oe){Z.isScene!==!0&&(Z=He),D.resetTextureUnits();const Xe=Z.fog,Qe=Se.isMeshStandardMaterial?Z.environment:null,nt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ti,it=(Se.isMeshStandardMaterial?J:P).get(Se.envMap||Qe),xt=Se.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,ut=!!be.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),at=!!be.morphAttributes.position,St=!!be.morphAttributes.normal,Lt=!!be.morphAttributes.color;let dn=er;Se.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(dn=x.toneMapping);const an=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,Ft=an!==void 0?an.length:0,dt=ne.get(Se),yn=d.state.lights;if(ge===!0&&(ee===!0||F!==E)){const pt=F===E&&Se.id===T;K.setState(Se,F,pt)}let Bt=!1;Se.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==yn.state.version||dt.outputColorSpace!==nt||oe.isBatchedMesh&&dt.batching===!1||!oe.isBatchedMesh&&dt.batching===!0||oe.isBatchedMesh&&dt.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&dt.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&dt.instancing===!1||!oe.isInstancedMesh&&dt.instancing===!0||oe.isSkinnedMesh&&dt.skinning===!1||!oe.isSkinnedMesh&&dt.skinning===!0||oe.isInstancedMesh&&dt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&dt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&dt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&dt.instancingMorph===!1&&oe.morphTexture!==null||dt.envMap!==it||Se.fog===!0&&dt.fog!==Xe||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==K.numPlanes||dt.numIntersection!==K.numIntersection)||dt.vertexAlphas!==xt||dt.vertexTangents!==ut||dt.morphTargets!==at||dt.morphNormals!==St||dt.morphColors!==Lt||dt.toneMapping!==dn||dt.morphTargetsCount!==Ft)&&(Bt=!0):(Bt=!0,dt.__version=Se.version);let On=dt.currentProgram;Bt===!0&&(On=Bn(Se,Z,oe));let Tn=!1,he=!1,Ue=!1;const Ze=On.getUniforms(),Je=dt.uniforms;if(ye.useProgram(On.program)&&(Tn=!0,he=!0,Ue=!0),Se.id!==T&&(T=Se.id,he=!0),Tn||E!==F){ye.buffers.depth.getReversed()?(S.copy(F.projectionMatrix),Xm(S),qm(S),Ze.setValue(B,"projectionMatrix",S)):Ze.setValue(B,"projectionMatrix",F.projectionMatrix),Ze.setValue(B,"viewMatrix",F.matrixWorldInverse);const mt=Ze.map.cameraPosition;mt!==void 0&&mt.setValue(B,O.setFromMatrixPosition(F.matrixWorld)),Ie.logarithmicDepthBuffer&&Ze.setValue(B,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&Ze.setValue(B,"isOrthographic",F.isOrthographicCamera===!0),E!==F&&(E=F,he=!0,Ue=!0)}if(oe.isSkinnedMesh){Ze.setOptional(B,oe,"bindMatrix"),Ze.setOptional(B,oe,"bindMatrixInverse");const pt=oe.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),Ze.setValue(B,"boneTexture",pt.boneTexture,D))}oe.isBatchedMesh&&(Ze.setOptional(B,oe,"batchingTexture"),Ze.setValue(B,"batchingTexture",oe._matricesTexture,D),Ze.setOptional(B,oe,"batchingIdTexture"),Ze.setValue(B,"batchingIdTexture",oe._indirectTexture,D),Ze.setOptional(B,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Ze.setValue(B,"batchingColorTexture",oe._colorsTexture,D));const rt=be.morphAttributes;if((rt.position!==void 0||rt.normal!==void 0||rt.color!==void 0)&&Q.update(oe,be,On),(he||dt.receiveShadow!==oe.receiveShadow)&&(dt.receiveShadow=oe.receiveShadow,Ze.setValue(B,"receiveShadow",oe.receiveShadow)),Se.isMeshGouraudMaterial&&Se.envMap!==null&&(Je.envMap.value=it,Je.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),Se.isMeshStandardMaterial&&Se.envMap===null&&Z.environment!==null&&(Je.envMapIntensity.value=Z.environmentIntensity),he&&(Ze.setValue(B,"toneMappingExposure",x.toneMappingExposure),dt.needsLights&&Yi(Je,Ue),Xe&&Se.fog===!0&&Be.refreshFogUniforms(Je,Xe),Be.refreshMaterialUniforms(Je,Se,j,$,d.state.transmissionRenderTarget[F.id]),Nc.upload(B,gn(dt),Je,D)),Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(Nc.upload(B,gn(dt),Je,D),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&Ze.setValue(B,"center",oe.center),Ze.setValue(B,"modelViewMatrix",oe.modelViewMatrix),Ze.setValue(B,"normalMatrix",oe.normalMatrix),Ze.setValue(B,"modelMatrix",oe.matrixWorld),Se.isShaderMaterial||Se.isRawShaderMaterial){const pt=Se.uniformsGroups;for(let mt=0,wt=pt.length;mt<wt;mt++){const cn=pt[mt];X.update(cn,On),X.bind(cn,On)}}return On}function Yi(F,Z){F.ambientLightColor.needsUpdate=Z,F.lightProbe.needsUpdate=Z,F.directionalLights.needsUpdate=Z,F.directionalLightShadows.needsUpdate=Z,F.pointLights.needsUpdate=Z,F.pointLightShadows.needsUpdate=Z,F.spotLights.needsUpdate=Z,F.spotLightShadows.needsUpdate=Z,F.rectAreaLights.needsUpdate=Z,F.hemisphereLights.needsUpdate=Z}function qn(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(F,Z,be){ne.get(F.texture).__webglTexture=Z,ne.get(F.depthTexture).__webglTexture=be;const Se=ne.get(F);Se.__hasExternalTextures=!0,Se.__autoAllocateDepthBuffer=be===void 0,Se.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,Z){const be=ne.get(F);be.__webglFramebuffer=Z,be.__useDefaultFramebuffer=Z===void 0};const Xt=B.createFramebuffer();this.setRenderTarget=function(F,Z=0,be=0){C=F,M=Z,w=be;let Se=!0,oe=null,Xe=!1,Qe=!1;if(F){const it=ne.get(F);if(it.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(B.FRAMEBUFFER,null),Se=!1;else if(it.__webglFramebuffer===void 0)D.setupRenderTarget(F);else if(it.__hasExternalTextures)D.rebindTextures(F,ne.get(F.texture).__webglTexture,ne.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const at=F.depthTexture;if(it.__boundDepthTexture!==at){if(at!==null&&ne.has(at)&&(F.width!==at.image.width||F.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(F)}}const xt=F.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(Qe=!0);const ut=ne.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(ut[Z])?oe=ut[Z][be]:oe=ut[Z],Xe=!0):F.samples>0&&D.useMultisampledRTT(F)===!1?oe=ne.get(F).__webglMultisampledFramebuffer:Array.isArray(ut)?oe=ut[be]:oe=ut,U.copy(F.viewport),I.copy(F.scissor),N=F.scissorTest}else U.copy(me).multiplyScalar(j).floor(),I.copy(Re).multiplyScalar(j).floor(),N=ke;if(be!==0&&(oe=Xt),ye.bindFramebuffer(B.FRAMEBUFFER,oe)&&Se&&ye.drawBuffers(F,oe),ye.viewport(U),ye.scissor(I),ye.setScissorTest(N),Xe){const it=ne.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Z,it.__webglTexture,be)}else if(Qe){const it=ne.get(F.texture),xt=Z;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,it.__webglTexture,be,xt)}else if(F!==null&&be!==0){const it=ne.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,it.__webglTexture,be)}T=-1},this.readRenderTargetPixels=function(F,Z,be,Se,oe,Xe,Qe){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=ne.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Qe!==void 0&&(nt=nt[Qe]),nt){ye.bindFramebuffer(B.FRAMEBUFFER,nt);try{const it=F.texture,xt=it.format,ut=it.type;if(!Ie.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=F.width-Se&&be>=0&&be<=F.height-oe&&B.readPixels(Z,be,Se,oe,Ne.convert(xt),Ne.convert(ut),Xe)}finally{const it=C!==null?ne.get(C).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(F,Z,be,Se,oe,Xe,Qe){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=ne.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Qe!==void 0&&(nt=nt[Qe]),nt){const it=F.texture,xt=it.format,ut=it.type;if(!Ie.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=F.width-Se&&be>=0&&be<=F.height-oe){ye.bindFramebuffer(B.FRAMEBUFFER,nt);const at=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,at),B.bufferData(B.PIXEL_PACK_BUFFER,Xe.byteLength,B.STREAM_READ),B.readPixels(Z,be,Se,oe,Ne.convert(xt),Ne.convert(ut),0);const St=C!==null?ne.get(C).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,St);const Lt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Wm(B,Lt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,at),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Xe),B.deleteBuffer(at),B.deleteSync(Lt),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,Z=null,be=0){F.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,F=arguments[1]);const Se=Math.pow(2,-be),oe=Math.floor(F.image.width*Se),Xe=Math.floor(F.image.height*Se),Qe=Z!==null?Z.x:0,nt=Z!==null?Z.y:0;D.setTexture2D(F,0),B.copyTexSubImage2D(B.TEXTURE_2D,be,0,0,Qe,nt,oe,Xe),ye.unbindTexture()};const Ui=B.createFramebuffer(),Fn=B.createFramebuffer();this.copyTextureToTexture=function(F,Z,be=null,Se=null,oe=0,Xe=null){F.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),Se=arguments[0]||null,F=arguments[1],Z=arguments[2],Xe=arguments[3]||0,be=null),Xe===null&&(oe!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Xe=oe,oe=0):Xe=0);let Qe,nt,it,xt,ut,at,St,Lt,dn;const an=F.isCompressedTexture?F.mipmaps[Xe]:F.image;if(be!==null)Qe=be.max.x-be.min.x,nt=be.max.y-be.min.y,it=be.isBox3?be.max.z-be.min.z:1,xt=be.min.x,ut=be.min.y,at=be.isBox3?be.min.z:0;else{const rt=Math.pow(2,-oe);Qe=Math.floor(an.width*rt),nt=Math.floor(an.height*rt),F.isDataArrayTexture?it=an.depth:F.isData3DTexture?it=Math.floor(an.depth*rt):it=1,xt=0,ut=0,at=0}Se!==null?(St=Se.x,Lt=Se.y,dn=Se.z):(St=0,Lt=0,dn=0);const Ft=Ne.convert(Z.format),dt=Ne.convert(Z.type);let yn;Z.isData3DTexture?(D.setTexture3D(Z,0),yn=B.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(D.setTexture2DArray(Z,0),yn=B.TEXTURE_2D_ARRAY):(D.setTexture2D(Z,0),yn=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);const Bt=B.getParameter(B.UNPACK_ROW_LENGTH),On=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Tn=B.getParameter(B.UNPACK_SKIP_PIXELS),he=B.getParameter(B.UNPACK_SKIP_ROWS),Ue=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,an.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,an.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,xt),B.pixelStorei(B.UNPACK_SKIP_ROWS,ut),B.pixelStorei(B.UNPACK_SKIP_IMAGES,at);const Ze=F.isDataArrayTexture||F.isData3DTexture,Je=Z.isDataArrayTexture||Z.isData3DTexture;if(F.isDepthTexture){const rt=ne.get(F),pt=ne.get(Z),mt=ne.get(rt.__renderTarget),wt=ne.get(pt.__renderTarget);ye.bindFramebuffer(B.READ_FRAMEBUFFER,mt.__webglFramebuffer),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let cn=0;cn<it;cn++)Ze&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ne.get(F).__webglTexture,oe,at+cn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ne.get(Z).__webglTexture,Xe,dn+cn)),B.blitFramebuffer(xt,ut,Qe,nt,St,Lt,Qe,nt,B.DEPTH_BUFFER_BIT,B.NEAREST);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(oe!==0||F.isRenderTargetTexture||ne.has(F)){const rt=ne.get(F),pt=ne.get(Z);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Ui),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,Fn);for(let mt=0;mt<it;mt++)Ze?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rt.__webglTexture,oe,at+mt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rt.__webglTexture,oe),Je?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pt.__webglTexture,Xe,dn+mt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pt.__webglTexture,Xe),oe!==0?B.blitFramebuffer(xt,ut,Qe,nt,St,Lt,Qe,nt,B.COLOR_BUFFER_BIT,B.NEAREST):Je?B.copyTexSubImage3D(yn,Xe,St,Lt,dn+mt,xt,ut,Qe,nt):B.copyTexSubImage2D(yn,Xe,St,Lt,xt,ut,Qe,nt);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Je?F.isDataTexture||F.isData3DTexture?B.texSubImage3D(yn,Xe,St,Lt,dn,Qe,nt,it,Ft,dt,an.data):Z.isCompressedArrayTexture?B.compressedTexSubImage3D(yn,Xe,St,Lt,dn,Qe,nt,it,Ft,an.data):B.texSubImage3D(yn,Xe,St,Lt,dn,Qe,nt,it,Ft,dt,an):F.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Xe,St,Lt,Qe,nt,Ft,dt,an.data):F.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Xe,St,Lt,an.width,an.height,Ft,an.data):B.texSubImage2D(B.TEXTURE_2D,Xe,St,Lt,Qe,nt,Ft,dt,an);B.pixelStorei(B.UNPACK_ROW_LENGTH,Bt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,On),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Tn),B.pixelStorei(B.UNPACK_SKIP_ROWS,he),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ue),Xe===0&&Z.generateMipmaps&&B.generateMipmap(yn),ye.unbindTexture()},this.copyTextureToTexture3D=function(F,Z,be=null,Se=null,oe=0){return F.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),be=arguments[0]||null,Se=arguments[1]||null,F=arguments[2],Z=arguments[3],oe=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,Z,be,Se,oe)},this.initRenderTarget=function(F){ne.get(F).__webglFramebuffer===void 0&&D.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?D.setTextureCube(F,0):F.isData3DTexture?D.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?D.setTexture2DArray(F,0):D.setTexture2D(F,0),ye.unbindTexture()},this.resetState=function(){M=0,w=0,C=null,ye.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ls}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=m=>{let d;const b=_=>{const x=_.context;if(d||x.state==="closed"||!x.createScriptProcessor)return;const A=x.createScriptProcessor(2048,2,2);A.onaudioprocess=({inputBuffer:M})=>{const w=M.getChannelData(0),C=M.getChannelData(1),T=new Float32Array(w.length*2);for(let E=0;E<w.length;++E)T[2*E]=w[E],T[2*E+1]=C[E];m(M.sampleRate,T.buffer)},_.connect(A),c.call(A,x.destination),d=()=>{A.onaudioprocess=null,_.disconnect(A),A.disconnect()}};o=b;for(const _ of r)b(_);return()=>{o===b&&(o=void 0),d?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:m,disconnect:d}=a;a.connect=function(b,..._){const x=this.context;if(b!==x.destination)return m.call(this,b,..._);let A=i.get(x);if(!A){try{A=x.createGain(),A.gain.value=n(),m.call(A,b)}catch{return m.call(this,b,..._)}i.set(x,A),r.add(A),o?.(A)}return m.call(this,A,..._),b},a.disconnect=function(...b){const _=i.get(this.context);if(!_||b[0]!==this.context.destination)return d.apply(this,b);try{d.call(this,_,...b.slice(1))}catch(x){if(x.name!=="InvalidAccessError")throw x;return d.apply(this,b)}try{return d.apply(this,b)}catch(x){if(x.name!=="InvalidAccessError")throw x}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let h;if(l){let b=function(A){let M=u.get(A);return M||(M={volume:m.get.call(A),muted:d.get.call(A)},u.set(A,M),f.add(new WeakRef(A))),M},_=function(A){const M=b(A),w=n(),C=M.volume*w,T=M.muted||w===0;m.get.call(A)!==C&&m.set.call(A,C),d.get.call(A)!==T&&d.set.call(A,T)};var g=b,y=_;const m=Object.getOwnPropertyDescriptor(l,"volume"),d=Object.getOwnPropertyDescriptor(l,"muted");for(const[A,M]of[["volume",m],["muted",d]])Object.defineProperty(l,A,{...M,set(w){const C=b(this);M.set.call(this,w),C[A]=M.get.call(this),_(this)}});const x=l.play;l.play=function(...A){return _(this),x.apply(this,A)},h=()=>{for(const A of document.querySelectorAll("audio, video"))b(A);for(const A of f){const M=A.deref();M?_(M):f.delete(A)}}}const p=()=>{for(const m of r)m.context.state==="closed"?r.delete(m):m.gain.value=n();h?.()};s.__summerSetBoardSilent=m=>{t!==m&&(t=m,p())},s.__summerSetGameAudio=(m,d)=>(e.muted=!!m,e.volume=Number.isFinite(d)?Math.max(0,Math.min(1,d)):1,s.__summerGameAudioState={...e},p(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function gM(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function xM(s){return gM(s)}const Zl=.28,Jr=4,Od=(s,e)=>s+65536*e;function vM(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function _M(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(b,_,x)=>Math.max(0,Math.min(r-1,Math.floor((b-_)*r/Math.max(x-_,1e-5)))),l=b=>c(b,n.x,i.x),u=b=>c(b,n.z,i.z),f=new xi;function h(b){f.a.fromBufferAttribute(e,t?t.getX(b):b),f.b.fromBufferAttribute(e,t?t.getX(b+1):b+1),f.c.fromBufferAttribute(e,t?t.getX(b+2):b+2)}const{start:p,count:g}=s.drawRange,y=Math.min(t?.count??e.count,p+g);for(let b=p;b+2<y;b+=3){h(b);const{a:_,b:x,c:A}=f,M=l(Math.min(_.x,x.x,A.x)),w=l(Math.max(_.x,x.x,A.x)),C=u(Math.min(_.z,x.z,A.z)),T=u(Math.max(_.z,x.z,A.z));if((w-M+1)*(T-C+1)>64)a.push(b);else for(let E=M;E<=w;E++)for(let U=C;U<=T;U++)o[E+U*r].push(b)}const m=new Sn,d=new ht;return(b,_)=>{m.copy(b).applyMatrix4(d.copy(_).invert());function x(w){return h(w),f.a.applyMatrix4(_),f.b.applyMatrix4(_),f.c.applyMatrix4(_),b.intersectsTriangle(f)}const A=l(m.max.x),M=u(m.max.z);for(let w=l(m.min.x);w<=A;w++)for(let C=u(m.min.z);C<=M;C++)if(o[w+C*r].some(x))return!0;return a.some(x)}}function e0(s,e){const t=new Map,n=[],i=[],r=new z,o=new z,a=new ht,c=new Sn,l=new WeakMap;let u=0,f=-1/0;function h(m,d,b,_,x,A){m.getCenter(r).applyMatrix4(d),m.getSize(o).multiplyScalar(.5);const M=d.elements,w=Math.abs(M[1])*o.x+Math.abs(M[5])*o.y+Math.abs(M[9])*o.z;if(w<.025&&A?.userData.collision!==!0||!Number.isFinite(w+r.x+r.y+r.z))return;const C=n[u]??={};C.x=r.x,C.z=r.z,C.bottom=r.y-w,C.top=r.y+w,C.playerOnly=x;const T=Math.hypot(M[0],M[2]),E=C.u=T>1e-5?M[0]/T:1,U=C.v=T>1e-5?M[2]/T:0,I=(me,Re)=>Math.abs(me*M[0]+Re*M[2])*o.x+Math.abs(me*M[4]+Re*M[6])*o.y+Math.abs(me*M[8]+Re*M[10])*o.z;if(C.width=I(E,U),C.depth=I(-U,E),!Number.isFinite(C.width+C.depth)||Math.max(C.width,C.depth)<.035)return;C.round=_||b&&Math.abs(C.width-C.depth)<.12*Math.max(C.width,C.depth),_&&(C.width=Math.min(w*.36,Math.max(C.width,C.depth)));const N=Math.abs(M[1])+Math.abs(M[9])>1e-4,k=A&&!b&&A.geometry.type!=="BoxGeometry";A&&(N||k&&Math.max(C.width,C.depth)>.65)&&(C.geometry=A.geometry,(C.matrix??=new ht).copy(d)),u++;const W=(C.round?C.width:Math.abs(E)*C.width+Math.abs(U)*C.depth)+Zl,G=(C.round?C.width:Math.abs(U)*C.width+Math.abs(E)*C.depth)+Zl,$=Math.floor((C.x-W)/Jr),j=Math.floor((C.x+W)/Jr),ie=Math.floor((C.z-G)/Jr),ue=Math.floor((C.z+G)/Jr);if(!Number.isSafeInteger($)||!Number.isSafeInteger(ie)||!Number.isSafeInteger(j)||!Number.isSafeInteger(ue)||(j-$+1)*(ue-ie+1)>64){i.push(C);return}for(let me=$;me<=j;me++)for(let Re=ie;Re<=ue;Re++){const ke=Od(me,Re),se=t.get(ke);se?se.push(C):t.set(ke,[C])}}function p(m,d){const b=m.geometry;if(!b.attributes.position||!b.drawRange.count)return;if(m.userData.collision!==!0){const x=A=>A.visible&&A.opacity>.05&&(!A.transparent||A.depthWrite||A.opacity>.8);if(Array.isArray(m.material)?!m.material.some(x):!x(m.material))return}if(b.boundingBox||b.computeBoundingBox(),!b.boundingBox||b.boundingBox.isEmpty())return;const _=b.type==="SphereGeometry"||b.type==="CylinderGeometry"||b.type==="CapsuleGeometry";if(m instanceof Di)for(let x=0;x<m.count;x++)m.getMatrixAt(x,a),h(b.boundingBox,a.premultiply(m.matrixWorld),_,!1,d,m);else if(m instanceof Aa){const x=m.skeleton?.bones[0],A=m.skeleton?.boneInverses[0];x&&A&&m.bindMode===gu?(x.updateWorldMatrix(!0,!1),a.multiplyMatrices(x.matrixWorld,A).multiply(m.bindMatrix)):a.copy(m.matrixWorld),h(b.boundingBox,a,!0,!0,d)}else h(b.boundingBox,m.matrixWorld,_,!1,d,m)}function g(m,d){if(!(!m.visible||m.userData.collision===!1||m.userData.decoration===!0)){m instanceof st&&p(m,d);for(const b of m.children)g(b,d)}}function y(m){f=m;for(const[d,b]of t)b.length?b.length=0:t.delete(d);for(let d=0;d<u;d++)n[d].geometry=void 0;i.length=u=0;for(const{node:d,playerOnly:b}of e)d.parent!==s||!d.visible||(d.updateWorldMatrix(!0,!0),g(d,b))}return(m,d,b,_,x,A)=>{if(!e.length)return!1;f!==m&&y(m);function M(w){if(!A&&w.playerOnly||_+.06>=w.top||_+x+.13<=w.bottom||vM(w,d,b)>=Zl)return!1;if(w.geometry&&w.matrix){const T=w.geometry;let E=l.get(T);return E||(E=_M(T),l.set(T,E)),c.min.set(d-.24,_+.06,b-.24),c.max.set(d+.24,_+x+.13,b+.24),E(c,w.matrix)}return!0}return!!t.get(Od(Math.floor(d/Jr),Math.floor(b/Jr)))?.some(M)||i.some(M)}}function yM(){const s=document.querySelector("#app"),e=new mM({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new Ip,i=new Un(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>yt.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:e0(n,[]),blocks(a,c,l,u){if(yt.collisions(a,c,l,u))return!0;for(const[f,h]of yt.parts)if(!Df.has(f)&&h.value.blocks?.(a,c,l,u))return!0;return yt.solids(yt.time,a,c,l??yt.ground(a,c),u??1.62,l===void 0?void 0:yt.player?.position)}}}const yt=yM(),Df=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),MM=new Set(["boat","rowing","rowingChallenge"]);function kd(s,e){return Df.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof et||t instanceof st))}function zd(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===yt.scene&&n.removeFromParent()}function bM(){const s=new Map,e=[];let t=!1;const n=new Set(yt.scene.children),{ground:i,collisions:r,time:o}=yt,{background:a,fog:c,environment:l}=yt.scene,u=yt.player?.snapshot(),{enabled:f,type:h,autoUpdate:p,needsUpdate:g}=yt.renderer.shadowMap,y=yt.camera.clone(),m=yt.canvas.parentElement,d=new Set(Array.from(m.children));queueMicrotask(()=>{if(!t){for(const[A,M]of[...s].reverse())yt.parts.get(A)!==M&&zd(M,A);Object.assign(yt,{ground:i,collisions:r,time:o}),Object.assign(yt.scene,{background:a,fog:c,environment:l}),Object.assign(yt.renderer.shadowMap,{enabled:f,type:h,autoUpdate:p,needsUpdate:g}),u&&yt.player?.restore(u),yt.camera.copy(y,!1);for(const A of[...yt.scene.children])n.has(A)||A.removeFromParent();for(const A of Array.from(m.children))d.has(A)||A.remove()}});function b(A,M,...w){if(s.has(A))throw new Error("Duplicate part: "+A);const C=yt.parts.get(A),T=C?.create===M&&C.args.length===w.length&&w.every((I,N)=>Object.is(I,C.args[N])),E=yt.scene.children.length,U=T?C:{create:M,args:w,value:M(...w),nodes:yt.scene.children.slice(E)};if(!T){const I=kd(A,U);for(const N of I)N.userData.summerPart=A;yt.bridge&&e.push(...I)}return s.set(A,U),U.value}function _(A,M,w,C){for(const[N,k]of s){const W=yt.parts.get(N);if(!W||W===k||N==="player")continue;const G=W.value,$=k.value;G.snapshot&&$.restore&&$.restore(G.snapshot())}A&&yt.player!==A&&(u?A.restore(u):yt.nativeCapture&&A.restore({...A.snapshot(),nativeCapture:!0}));const T=s.get("game"),E=T&&T!==yt.parts.get("game")?1/60:0;yt.bridge&&C?.(E,yt.bridge.getMode()==="play");const U=[];for(const[N,k]of s){if(Df.has(N)||MM.has(N)||k.value.blocks||k.value.collision===!1)continue;const W=k.args.includes(yt.blocks);for(const G of k.nodes)U.push({node:G,playerOnly:W})}const I=e0(yt.scene,U);t=!0;for(const[N,k]of[...yt.parts].reverse())s.get(N)!==k&&zd(k,N,!!A);yt.player=A,yt.parts=s,yt.solids=I,yt.build=w,yt.renderer.shadowMap.needsUpdate=!0,Object.assign(yt.options,M),yt.bridge?yt.bridge.refreshSceneTree():yt.bridge=xM(yt.options);for(const N of e)N.parent&&w(N);return n.size,cancelAnimationFrame(yt.frame),yt.bridge}function x(A){for(const M of A){const w=M.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[C,T]of yt.parts){if(C.toLowerCase().replace(/s$/,"")!==w)continue;const E=kd(C,T)[0];if(E)return E}}}return{view:yt,part:b,commit:_,subject:x,current:()=>yt.parts===s}}function wM(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Jt;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const f=[];for(let h=0;h<s.length;++h){const p=s[h].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=s[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Bd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][h]);const g=Bd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Bd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new on(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){const y=u.getComponent(h,g);a.setComponent(h+f,g,y)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Hd(s,e){if(e===mm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Xu||e===yp){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Xu)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class t0 extends Po{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new RM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new kM(t)}),this.register(function(t){return new zM(t)}),this.register(function(t){return new BM(t)}),this.register(function(t){return new LM(t)}),this.register(function(t){return new IM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new NM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new OM(t)}),this.register(function(t){return new FM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new HM(t)}),this.register(function(t){return new VM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=ga.extractUrlBase(e);o=ga.resolveURL(l,this.path)}else o=ga.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Yp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===n0){try{o[Ut.KHR_BINARY_GLTF]=new GM(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new nb(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Ut.KHR_MATERIALS_UNLIT:o[f]=new TM;break;case Ut.KHR_DRACO_MESH_COMPRESSION:o[f]=new WM(r,this.dracoLoader);break;case Ut.KHR_TEXTURE_TRANSFORM:o[f]=new XM;break;case Ut.KHR_MESH_QUANTIZATION:o[f]=new qM;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function SM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class EM{constructor(e){this.parser=e,this.name=Ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new ct(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],ti);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new wr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new jp(u),l.distance=f;break;case"spot":l=new g1(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Cs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class TM{constructor(){this.name=Ut.KHR_MATERIALS_UNLIT}getMaterialType(){return _n}extendParams(e,t,n){const i=[];e.color=new ct(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ti),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,vn))}return Promise.all(i)}}class AM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class RM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(a,a)}return Promise.all(r)}}class CM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class PM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class LM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ct(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ti)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class IM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class DM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ct().setRGB(a[0],a[1],a[2],ti),Promise.all(r)}}class NM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class UM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ct().setRGB(a[0],a[1],a[2],ti),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vn)),Promise.all(r)}}class FM{constructor(e){this.parser=e,this.name=Ut.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class OM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:us}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class kM{constructor(e){this.parser=e,this.name=Ut.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class zM{constructor(e){this.parser=e,this.name=Ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class BM{constructor(e){this.parser=e,this.name=Ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class HM{constructor(e){this.name=Ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(p),u,f,h,i.mode,i.filter),p})})}else return null}}class VM{constructor(e){this.name=Ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Ai.TRIANGLES&&l.mode!==Ai.TRIANGLE_STRIP&&l.mode!==Ai.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,p=[];for(const g of f){const y=new ht,m=new z,d=new cs,b=new z(1,1,1),_=new Di(g.geometry,g.material,h);for(let x=0;x<h;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,x),c.SCALE&&b.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,y.compose(m,d,b));for(const x in c)if(x==="_COLOR_0"){const A=c[x];_.instanceColor=new Yu(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);tn.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const n0="glTF",Jo=12,Vd={JSON:1313821514,BIN:5130562};class GM{constructor(e){this.name=Ut.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==n0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Jo,r=new DataView(e,Jo);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Vd.JSON){const l=new Uint8Array(e,Jo+o,a);this.content=n.decode(l)}else if(c===Vd.BIN){const l=Jo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class WM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=tf[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=tf[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],p=fo[h.componentType];l[f]=p.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(p){for(const g in p.attributes){const y=p.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}f(p)},a,l,ti,h)})})}}class XM{constructor(){this.name=Ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class qM{constructor(){this.name=Ut.KHR_MESH_QUANTIZATION}}class i0 extends La{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,p=h*f,g=e*l,y=g-l,m=-2*p+3*h,d=p-h,b=1-m,_=d-h+f;for(let x=0;x!==a;x++){const A=o[y+x+a],M=o[y+x+c]*u,w=o[g+x+a],C=o[g+x]*u;r[x]=b*A+_*M+m*w+d*C}return r}}const YM=new cs;class jM extends i0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return YM.fromArray(r).normalize().toArray(r),r}}const Ai={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gd={9728:ei,9729:oi,9984:up,9985:Rc,9986:ca,9987:Ps},Wd={33071:Zs,33648:Oc,10497:os},Jl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},KM={CUBICSPLINE:void 0,LINEAR:ya,STEP:_a},Ql={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $M(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rs})),s.DefaultMaterial}function fr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Cs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function JM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function QM(s){let e;const t=s.extensions&&s.extensions[Ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eu(t.attributes):e=s.indices+":"+eu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+eu(s.targets[n]);return e}function eu(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function nf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const tb=new ht;class nb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new SM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Af(this.options.manager):this.textureLoader=new y1(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return fr(r,a,i),Cs(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ut.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(ga.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Jl[i.type],a=fo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new on(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Jl[i.type],l=fo[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let y,m;if(p&&p!==f){const d=Math.floor(h/p),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count;let _=t.cache.get(b);_||(y=new l(a,d*p,i.count*p/u),_=new xf(y,p/u),t.cache.add(b,_)),m=new Mr(_,c,h%p/u,g)}else a===null?y=new l(i.count*c):y=new l(a,h,i.count*c),m=new on(y,c,g);if(i.sparse!==void 0){const d=Jl.SCALAR,b=fo[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,A=new b(o[1],_,i.sparse.count*d),M=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new on(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,C=A.length;w<C;w++){const T=A[w];if(m.setX(T,M[w*c]),c>=2&&m.setY(T,M[w*c+1]),c>=3&&m.setZ(T,M[w*c+2]),c>=4&&m.setW(T,M[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Gd[h.magFilter]||oi,u.minFilter=Gd[h.minFilter]||Ps,u.wrapS=Wd[h.wrapS]||os,u.wrapT=Wd[h.wrapT]||os,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ei&&u.minFilter!==oi,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,p){let g=h;t.isImageBitmapLoader===!0&&(g=function(y){const m=new mn(y);m.needsUpdate=!0,h(m)}),t.load(ga.resolveURL(f,r.path),g,void 0,p)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Cs(f,o),f.userData.mimeType=o.mimeType||eb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ut.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Fp,Li.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Xc,Li.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ln}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Ut.KHR_MATERIALS_UNLIT]){const f=i[Ut.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new ct(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],ti),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,vn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gi);const u=r.alphaMode||Ql.OPAQUE;if(u===Ql.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ql.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==_n&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==_n&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==_n){const f=r.emissiveFactor;a.emissive=new ct().setRGB(f[0],f[1],f[2],ti)}return r.emissiveTexture!==void 0&&o!==_n&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vn)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),Cs(f,r),t.associations.set(f,{materials:e}),r.extensions&&fr(i,f,r),f})}createUniqueName(e){const t=en.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Xd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=QM(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Ut.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Xd(new Jt,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?$M(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let p=0,g=u.length;p<g;p++){const y=u[p],m=o[p];let d;const b=l[p];if(m.mode===Ai.TRIANGLES||m.mode===Ai.TRIANGLE_STRIP||m.mode===Ai.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Aa(y,b):new st(y,b),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Ai.TRIANGLE_STRIP?d.geometry=Hd(d.geometry,yp):m.mode===Ai.TRIANGLE_FAN&&(d.geometry=Hd(d.geometry,Xu));else if(m.mode===Ai.LINES)d=new Mf(y,b);else if(m.mode===Ai.LINE_STRIP)d=new yf(y,b);else if(m.mode===Ai.LINE_LOOP)d=new Mg(y,b);else if(m.mode===Ai.POINTS)d=new bf(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&JM(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Cs(d,r),m.extensions&&fr(i,d,m),t.assignFinalMaterial(d),f.push(d)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&fr(i,f[0],r),f[0];const h=new et;r.extensions&&fr(i,h,r),t.associations.set(h,{meshes:e});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Un(Xn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Cf(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Cs(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new ht;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new _f(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){const p=i.channels[f],g=i.samplers[p.sampler],y=p.target,m=y.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],p=f[1],g=f[2],y=f[3],m=f[4],d=[];for(let b=0,_=h.length;b<_;b++){const x=h[b],A=p[b],M=g[b],w=y[b],C=m[b];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const T=n._createAnimationTracks(x,A,M,w,C);if(T)for(let E=0;E<T.length;E++)d.push(T[E])}return new c1(r,void 0,d)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,tb)});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Up:l.length>1?u=new et:l.length===1?u=l[0]:u=new tn,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Cs(u,r),r.extensions&&fr(n,u,r),r.matrix!==void 0){const f=new ht;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new et;n.name&&(r.name=i.createUniqueName(n.name)),Cs(r,n),n.extensions&&fr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,p]of i.associations)(h instanceof Li||h instanceof mn)&&f.set(h,p);return u.traverse(h=>{const p=i.associations.get(h);p!=null&&f.set(h,p)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Ws[r.path]===Ws.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Ws[r.path]){case Ws.weights:l=Mo;break;case Ws.rotation:l=bo;break;case Ws.position:case Ws.scale:l=wo;break;default:switch(n.itemSize){case 1:l=Mo;break;case 2:case 3:default:l=wo;break}break}const u=i.interpolation!==void 0?KM[i.interpolation]:ya,f=this._getArrayFromAccessor(n);for(let h=0,p=c.length;h<p;h++){const g=new l(c[h]+"."+Ws[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=nf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof bo?jM:i0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ib(s,e,t){const n=e.attributes,i=new Sn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){const u=nf(fo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new z,c=new z;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){const y=nf(fo[h.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new qi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Xd(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=tf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Wt.workingColorSpace!==ti&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),Cs(s,e),ib(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ZM(s,e.targets,t):s})}const Hi=Math.PI*2,xn=(s,e,t)=>Math.min(t,Math.max(e,s)),Qo=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),ft=(s,e)=>s+Math.random()*(e-s);function ea(s,e,t){let n=(e-s+Math.PI)%Hi;return n<0&&(n+=Hi),n-=Math.PI,s+n*t}function qd(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function ta(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Xs=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],Yd=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],sb=()=>{let s=Math.random();for(const e of Yd)if(s-=e.weight,s<=0)return e;return Yd[0]},tu="untitled-farm-save-v1",na=[1,2,4,8],rb=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(v,L)=>{const q=document.createElement(v);return q.className=L,n.appendChild(q),q};let f=540,h=!1;const p=u("div","farm-wallet"),g=document.createElement("div");g.className="farm-coin",g.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,p.appendChild(g);const y=g.querySelector(".v"),m=document.createElement("div");m.className="farm-chip farm-lvl",m.textContent="🛖 Choza · nivel 1",p.appendChild(m);const d=u("div","farm-status"),b=document.createElement("div");b.className="farm-chip farm-clock";const _=h?"🌧️":"☀️";b.innerHTML=`<span class="clock-v">${_} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,d.appendChild(b);const x=b.querySelector(".clock-v"),A=document.createElement("div");A.className="farm-chip farm-pantry",d.appendChild(A);const M=document.createElement("div");M.className="farm-tools",d.appendChild(M);const w=(v,L,q)=>{const Y=document.createElement("button");return Y.type="button",Y.className="farm-tool",Y.textContent=v,Y.title=L,Y.addEventListener("pointerdown",te=>te.preventDefault()),Y.addEventListener("click",()=>{Lr(),q()}),M.appendChild(Y),Y},C=w("⏸️","Pausar (P)",()=>nh(!_s)),T=w("⏩ 1x","Velocidad del tiempo (T)",()=>ih()),E=w("🎵","Sonido ambiente (M)",()=>sh());w("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){$f=!0;try{localStorage.removeItem(tu)}catch{}location.reload()}});const U=u("div","farm-chip farm-goal"),I=u("div","farm-toast"),N=u("div","farm-paused");N.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const k=u("div","farm-intro");k.innerHTML=`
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
    </div>`;const W=k.querySelector("#farm-intro-btn"),G=u("div","farm-seeds"),$=u("div","farm-hint");$.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const j=u("div","farm-prompt"),ie=[];Xs.forEach((v,L)=>{const q=document.createElement("button");q.type="button",q.className="farm-seed",q.innerHTML=`<span class="key">${L+1}</span><span class="ico">${v.icon}</span><span class="nm">${v.name}</span><span class="pr"><b>${v.cost} ${l}</b> → +${v.sell-v.cost}</span>`,q.addEventListener("pointerdown",Y=>Y.preventDefault()),q.addEventListener("click",()=>{vs=L,Ga(),Lr()}),G.appendChild(q),ie.push(q)});const ue=v=>{const L=document.createElement("div");return L.className="farm-bubble",L.textContent=v,n.appendChild(L),L},me=ue("⬆️"),Re=(v,L,q,Y=1,te=1)=>{const ae=document.createElement("canvas");ae.width=v,ae.height=L,q(ae.getContext("2d"));const xe=new Ku(ae);return xe.colorSpace=vn,xe.wrapS=xe.wrapT=os,xe.repeat.set(Y,te),xe.anisotropy=4,xe},ke=Re(256,256,v=>{v.fillStyle="#8ccf5c",v.fillRect(0,0,256,256);for(let Y=0;Y<8;Y+=2)v.fillStyle="rgba(255,255,255,0.055)",v.fillRect(0,Y*32,256,32);for(let Y=1;Y<8;Y+=2)v.fillStyle="rgba(20,80,20,0.05)",v.fillRect(0,Y*32,256,32);const L=ta(7),q=["#7fc252","#97d769","#84c857","#a2dd75","#74b74c","#8fd260"];for(let Y=0;Y<1100;Y++)v.fillStyle=q[Math.floor(L()*q.length)],v.globalAlpha=.35+L()*.4,v.fillRect(L()*256,L()*256,1.5+L()*2.5,2+L()*4);v.globalAlpha=1},15,12),se=Re(128,128,v=>{v.fillStyle="#7c4e2d",v.fillRect(0,0,128,128);const L=ta(21);for(let q=0;q<4;q++){const Y=q*32;v.fillStyle="#61391f",v.fillRect(0,Y+20,128,7),v.fillStyle="rgba(255,220,170,0.16)",v.fillRect(0,Y+4,128,5)}for(let q=0;q<260;q++)v.fillStyle=L()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",v.fillRect(L()*128,L()*128,2,2)}),ge=(v,L,q,Y,te)=>Re(128,128,ae=>{ae.fillStyle=v,ae.fillRect(0,0,128,128);for(let xe=0;xe<4;xe++){const Te=xe*32;ae.fillStyle=q,ae.fillRect(0,Te+1,128,4),ae.fillStyle=L,ae.fillRect(0,Te+27,128,5);for(let De=-1;De<5;De++){const je=De*32+(xe%2?16:0);ae.fillStyle=L,ae.fillRect(je,Te,3,32),ae.fillStyle="rgba(0,0,0,0.10)",ae.fillRect(je+3,Te+1,5,30)}}},Y,te),ee=(()=>{const v=document.createElement("canvas");v.width=256,v.height=96;const L=v.getContext("2d");L.fillStyle="#f9e9c4",L.fillRect(0,0,256,96),L.strokeStyle="#9a6634",L.lineWidth=10,L.strokeRect(5,5,246,86),L.fillStyle="#6b3f1c",L.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText("Mi Granja",128,52);const q=new Ku(v);return q.colorSpace=vn,q})(),S={box:new Ns(1,1,1),sph:new Ao(1,16,12),puff:new Tf(1,1),cone:new qc(1,1,12),cyl:new Ii(1,1,1,14),plane:new Ds(1,1),quad:new Ds(1,1).rotateX(-Math.PI/2),ring:new Pa(.46,.6,28)},_e=new Map,O=(v,L={})=>{const q=`${v}|${L.rough??.85}|${L.metal??0}|${L.emissive??""}|${L.ei??1}|${L.flat?1:0}|${L.map?.uuid??""}|${L.opacity??1}`;let Y=_e.get(q);return Y||(Y=new Ln({color:v,roughness:L.rough??.85,metalness:L.metal??0,flatShading:!!L.flat,map:L.map??null}),L.emissive!==void 0&&(Y.emissive=new ct(L.emissive),Y.emissiveIntensity=L.ei??1),L.opacity!==void 0&&(Y.transparent=!0,Y.opacity=L.opacity),_e.set(q,Y)),Y},Fe=new Map,He=(v,L=1)=>{const q=v+"|"+L;let Y=Fe.get(q);return Y||(Y=new _n({color:v,transparent:L<1,opacity:L}),Fe.set(q,Y)),Y},R=(v,L,q,Y,te,ae,xe=1,Te=1,De=1,je={})=>{const $e=new st(L,q);return $e.position.set(Y,te,ae),$e.scale.set(xe,Te,De),je.r&&$e.rotation.set(je.r[0],je.r[1],je.r[2]),$e.castShadow=je.s!==!1,$e.receiveShadow=!!je.rec,v.add($e),$e},we=Re(1,256,v=>{const L=v.createLinearGradient(0,0,0,256);L.addColorStop(0,"#7ec8f2"),L.addColorStop(.45,"#bfe8ff"),L.addColorStop(.78,"#eaf8ff"),L.addColorStop(1,"#f8fff0"),v.fillStyle=L,v.fillRect(0,0,1,256)});s.background=we,s.fog=new tr(14676991,28,78);const B=new Ea(15924223,8038490,1.25);s.add(B);const ce=new wr(16773320,2.45);ce.position.set(-16,26,12),ce.target.position.set(1,0,-.5),ce.castShadow=!0,ce.shadow.mapSize.set(2048,2048),ce.shadow.camera.left=-22,ce.shadow.camera.right=22,ce.shadow.camera.top=20,ce.shadow.camera.bottom=-20,ce.shadow.camera.near=6,ce.shadow.camera.far=68,ce.shadow.bias=-6e-4,ce.shadow.normalBias=.03,s.add(ce,ce.target);const de=new wr(13625599,.45);de.position.set(18,14,-10),s.add(de),R(s,S.plane,O(16777215,{map:ke,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Ie=[O(9161067,{flat:!0,rough:1}),O(8241248,{flat:!0,rough:1}),O(9752692,{flat:!0,rough:1})];R(s,S.sph,Ie[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),R(s,S.sph,Ie[1],-8,-1,-17.5,11,4.6,6,{s:!1}),R(s,S.sph,Ie[2],20,-.8,-17,9,3.6,5,{s:!1}),R(s,S.sph,Ie[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),R(s,S.sph,Ie[2],-1,-.7,-20,14,3.6,6,{s:!1});const ye=O(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),Ye=[],ne=(v,L,q,Y,te)=>{const ae=new et;ae.position.set(v,L,q),s.add(ae),R(ae,S.sph,ye,0,0,0,1.8*Y,.7*Y,1.1*Y,{s:!1}),R(ae,S.sph,ye,-1.2*Y,-.05*Y,.2*Y,1.2*Y,.55*Y,.9*Y,{s:!1}),R(ae,S.sph,ye,1.25*Y,-.05*Y,-.1*Y,1.3*Y,.58*Y,.95*Y,{s:!1}),R(ae,S.sph,ye,.3*Y,.22*Y,-.1*Y,1*Y,.5*Y,.8*Y,{s:!1}),Ye.push({g:ae,baseX:v,sp:te,phase:Math.random()*Math.PI*2})};ne(-18,14,-28,1.2,.08),ne(-2,15.5,-34,1.6,.05),ne(16,13.5,-30,1.1,.07),ne(28,16,-36,1.8,.04),ne(-32,15,-35,1.4,.045);const D=O(14204810,{rough:1,flat:!0}),P=O(13610616,{rough:1,flat:!0});R(s,S.box,D,-3.8,.015,-.2,2.2,.03,4.2,{s:!1,rec:!0,r:[0,.08,0]}),R(s,S.box,P,-1.4,.015,2.2,2.6,.03,1.6,{s:!1,rec:!0,r:[0,-.12,0]}),R(s,S.box,D,-6.2,.015,-1.2,1.8,.03,3.8,{s:!1,rec:!0}),R(s,S.box,P,4.6,.015,3.2,3.2,.03,1.5,{s:!1,rec:!0,r:[0,.18,0]}),R(s,S.box,D,-9.2,.015,4.8,1.4,.03,2.6,{s:!1,rec:!0,r:[0,-.35,0]});const J=O(14275270,{rough:1,flat:!0});for(let v=0;v<5;v++)R(s,S.cyl,J,-4.6-v*.55,.03,1.1+v*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,v*.5,0]});const le=[],Ee=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],Me=.3;let ze=!1;const Be={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},ve=(v,L)=>{if(ze){const q=v-60,Y=L-60;return!!(q<-2.75||q>2.75||Y<-2.2||Y>2.35||Be.bed&&q>-2.8&&q<-1&&Y>-2.5&&Y<-.2||Be.table&&Math.hypot(q-.2,Y-.1)<.85||Be.kitchen&&q>-3&&q<-1.4&&Y>.9&&Y<1.8||q>1.45&&q<2.8&&Y>-2.3&&Y<-1.2)}if(v<-11.4||v>14.6||L<-9.2||L>8)return!0;for(const q of Ee)if(v>q.x1-Me&&v<q.x2+Me&&L>q.z1-Me&&L<q.z2+Me)return!0;for(const q of le){const Y=v-q.x,te=L-q.z,ae=q.r+Me;if(Y*Y+te*te<ae*ae)return!0}if(v>6.1&&v<12.9&&L>-3.6&&L<4.3){const q=v>6.78&&v<12.22&&L>-2.98&&L<3.62,Y=v>8.86&&v<10.34&&L>3.3;if(!q&&!Y)return!0}return!1},Ve=O(9067062),K=[O(5810251,{flat:!0,rough:1}),O(7060824,{flat:!0,rough:1}),O(4888132,{flat:!0,rough:1})],fe=(v,L,q,Y)=>{const te=new et;te.position.set(v,0,L),s.add(te),R(te,S.cyl,Ve,0,.8*q,0,.17*q,1.6*q,.17*q);const ae=K[Y%3],xe=K[(Y+1)%3];R(te,S.puff,ae,0,2.3*q,0,1.15*q,.95*q,1.15*q),R(te,S.puff,xe,.7*q,1.9*q,.25*q,.75*q,.65*q,.75*q,{s:!1}),R(te,S.puff,ae,-.65*q,2*q,-.2*q,.72*q,.62*q,.72*q,{s:!1}),R(te,S.puff,xe,.1*q,3*q,-.15*q,.68*q,.58*q,.68*q,{s:!1})};fe(-15,-12,1.6,0),fe(-9.5,-13.5,1.45,1),fe(-3.8,-14.2,1.7,2),fe(2.6,-14.6,1.5,0),fe(8.5,-13.2,1.6,1),fe(14.5,-12.6,1.8,2),fe(19.5,-13.4,1.5,0),fe(-11.2,-6.6,1.05,1),fe(-2.2,-9.4,1.1,2),fe(4.3,-9,1,0),fe(13.7,-8.2,1.15,1),fe(15.3,-3.4,.95,2),fe(-13.4,.4,1.1,0),fe(16.4,4.6,.95,1),le.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const V=ta(31),Q=[O(14272674,{rough:1}),O(13482131,{rough:1}),O(14865328,{rough:1})],re=(v,L)=>R(s,S.cyl,Q[Math.floor(V()*3)],v+(V()-.5)*.14,.045,L+(V()-.5)*.1,.42+V()*.1,.09,.38+V()*.08,{r:[0,V()*3,0],s:!1,rec:!0});for(let v=-2.95;v<5.25;v+=.74)re(-6.2,v);for(let v=-5.45;v<12.3;v+=.74)re(v,5.6);re(9.6,4.95),re(9.6,4.35);const Ce=new et;Ce.position.set(-10.3,0,6.3),s.add(Ce);const Ne=new st(new Ef(1,30),O(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Ne.rotation.x=-Math.PI/2,Ne.position.y=.03,Ne.scale.set(1.85,1.25,1),Ne.receiveShadow=!0,Ce.add(Ne);const qe=O(12105130,{flat:!0,rough:1});for(let v=0;v<7;v++){const L=v/7*Hi+.3;R(Ce,S.puff,v%2?qe:O(13026232,{flat:!0,rough:1}),Math.cos(L)*1.9,.1,Math.sin(L)*1.3,.27,.18,.22,{s:!1})}for(let v=0;v<3;v++){const L=v*2.1+.5;R(Ce,S.cyl,O(5221964),Math.cos(L)*.9,.055,Math.sin(L)*.6,.26-v*.04,.02,.24,{s:!1})}R(Ce,S.sph,O(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),le.push({x:-10.3,z:6.3,r:1.8});const X=new et;X.visible=!1,s.add(X),R(X,S.sph,O(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),R(X,S.sph,O(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),R(X,S.cyl,O(7029800),0,.15,0,.018,.14,.018,{s:!1});const Pe=new st(S.ring,new _n({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));Pe.rotation.x=-Math.PI/2,Pe.position.set(-9.6,.045,5.9),Pe.visible=!1,s.add(Pe);const pe=O(5217863,{flat:!0,rough:1}),Ae=O(6533974,{flat:!0,rough:1}),Ge=(v,L,q)=>{R(s,S.puff,pe,v,.3*q,L,.5*q,.42*q,.48*q),R(s,S.puff,Ae,v+.35*q,.26*q,L+.1*q,.36*q,.32*q,.36*q,{s:!1}),R(s,S.puff,pe,v-.32*q,.24*q,L-.05*q,.34*q,.3*q,.34*q,{s:!1})};Ge(-8.5,-3.05,.85),Ge(-7.55,-3.2,.62),Ge(-10,-2.9,.95),Ge(13.4,5,.9),Ge(5.2,-3.5,.8),Ge(-.9,-3.6,.85),Ge(-5.4,7.4,.9),R(s,S.puff,qe,-1.2,.16,7.5,.4,.26,.34,{s:!1}),le.push({x:-1.2,z:7.5,r:.3});const We=ta(1337),ot=[16775408,16767050,16224179,16747100,12164336],bt=ot.map(v=>O(v,{rough:.7,emissive:v,ei:.08})),Vt=O(5217855),Rt=(v,L)=>!(v<-11.2||v>14.4||L<-9||L>7.9||v>-9.9&&v<-2.6&&L>-9&&L<-2.3||v>-3.6&&v<4.7&&L>-2.1&&L<4.4||v>5.9&&v<13.1&&L>-3.9&&L<4.7||Math.abs(v+6.2)<.75&&L>-3.4&&L<6||Math.abs(L-5.6)<.75&&v>-6.9&&v<13||Math.hypot(v+10.3,L-6.3)<2.3||Math.abs(v-9.6)<.6&&L>3.8&&L<6.1);for(let v=0,L=0;v<46&&L<600;L++){const q=-11+We()*25.2,Y=-8.8+We()*16.6;if(!Rt(q,Y))continue;v++;const te=.16+We()*.14;R(s,S.cyl,Vt,q,te/2,Y,.018,te,.018,{s:!1}),R(s,S.sph,bt[Math.floor(We()*ot.length)],q,te+.04,Y,.075,.06,.075,{s:!1})}const gt=new et;gt.position.set(-3.9,0,4.68),s.add(gt);for(const v of[-.55,.55])R(gt,S.box,O(9067060),v,.62,0,.1,1.24,.1);R(gt,S.box,O(10512954),0,1.18,0,1.6,.66,.1);const Dt=new st(S.plane,O(16777215,{map:ee,rough:.9}));Dt.position.set(0,1.18,.056),Dt.scale.set(1.5,.58,1),gt.add(Dt),le.push({x:-3.9,z:4.68,r:.3});const jt=new et;jt.position.set(-6.2,0,-6),s.add(jt);const vi=O(16642521),Yt=O(8145962),Ni=O(12235430),zn=O(12086071),_i=O(16767095,{emissive:16758346,ei:.7}),bn=O(16777215,{map:ge("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),un=O(16777215,{map:ge("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),Bn=O(16777215,{map:ge("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),gn=(v,L,q,Y,te,ae,xe,Te)=>{const De=new et;v.add(De);const je=q/2,$e=Math.hypot(je,te),Mt=Math.atan2(te,je),vt=R(De,S.box,xe,0,Y+te/2,ae+je/2,L,.16,$e,{r:[Mt,0,0]}),lt=R(De,S.box,xe,0,Y+te/2,ae-je/2,L,.16,$e,{r:[-Mt,0,0]}),At=new jc;At.moveTo(-je,0),At.lineTo(je,0),At.lineTo(0,te),At.closePath();const Gt=new Ra(At,{depth:L,bevelEnabled:!1});Gt.rotateY(Math.PI/2),Gt.translate(-L/2,0,0),R(De,Gt,vi,0,Y,ae),R(De,S.box,O(Te),0,Y+te+.05,ae,L+.14,.16,.3);for(const Et of[-1,1])R(De,S.cyl,_i,Et*(L/2+.012),Y+te*.4,ae,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:De,front:vt,back:lt}},ni=(v,L,q,Y,te)=>{const ae=new et;ae.position.set(L,q,Y),ae.scale.setScalar(te),v.add(ae),R(ae,S.box,O(16775920),0,0,0,1.16,1.12,.12),R(ae,S.box,_i,0,0,.05,.92,.88,.08,{s:!1}),R(ae,S.box,Yt,0,0,.1,.08,.9,.04,{s:!1}),R(ae,S.box,Yt,0,0,.1,.94,.08,.04,{s:!1}),R(ae,S.box,O(11105343),0,-.66,.16,1.22,.2,.28);for(let xe=0;xe<4;xe++){const Te=-.42+xe*.28;R(ae,S.sph,O([16739179,16767050,16224179,16777215][xe]),Te,-.5,.22,.075,.075,.075,{s:!1}),R(ae,S.sph,O(5217855),Te+.07,-.56,.2,.06,.05,.06,{s:!1})}};R(jt,S.box,Ni,0,.2,0,5.8,.4,4.6,{rec:!0}),R(jt,S.box,vi,0,1.65,0,5.4,2.5,4.2);for(const v of[-1,1])for(const L of[-1,1])R(jt,S.box,Yt,v*2.7,1.65,L*2.1,.18,2.5,.18);R(jt,S.box,Yt,0,2.86,2.12,5.5,.16,.1),R(jt,S.box,Yt,0,1.46,2.16,1.18,1.92,.16);const hn=new et;hn.position.set(-.44,.4,2.25),jt.add(hn),R(hn,S.box,zn,.44,.8,0,.88,1.6,.09),R(hn,S.cyl,zn,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),R(hn,S.box,O(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),R(hn,S.box,O(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),R(hn,S.sph,O(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),R(jt,S.box,O(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),R(jt,S.box,O(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),ni(jt,-1.65,1.95,2.15,1),ni(jt,1.65,1.95,2.15,1),R(jt,S.cyl,Yt,.95,.95,2.72,.05,1.6,.05),R(jt,S.box,Yt,.82,1.72,2.72,.3,.06,.06,{s:!1}),R(jt,S.sph,O(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const Yi=gn(jt,6,5,2.9,1.35,-.05,bn,9324080),qn=new et;jt.add(qn),R(qn,S.box,O(12015679),1.7,3.55,-.85,.55,1.6,.55),R(qn,S.box,O(9388591),1.7,4.42,-.85,.7,.16,.7);const Xt=new et;jt.add(Xt),R(Xt,S.box,vi,0,3.65,-.05,4.6,1.5,3.5),R(Xt,S.box,O(15260093),0,2.97,1.86,5,.16,.5);for(const v of[-1,1])R(Xt,S.box,Yt,v*2.3,3.65,1.7,.16,1.5,.16);for(const v of[-1,1])R(Xt,S.box,Yt,v*2.3,3.65,-1.8,.16,1.5,.16);R(Xt,S.box,Yt,0,4.38,1.73,4.7,.14,.1),ni(Xt,-1.1,3.76,1.74,.84),ni(Xt,1.1,3.76,1.74,.84);const Ui=gn(Xt,5.6,4.6,4.48,1.5,-.15,un,10240809);R(Xt,S.box,O(12015679),1.45,5.12,-.85,.6,1.7,.6),R(Xt,S.box,O(9388591),1.45,6.04,-.85,.76,.18,.76);const Fn=new et;jt.add(Fn);const F=O(15974734,{rough:.35,metal:.6});R(Fn,S.box,F,0,6.06,-.15,5.2,.1,.14,{s:!1}),R(Fn,S.cyl,O(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),R(Fn,S.cone,F,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),R(Fn,S.sph,F,0,7.04,-.15,.09,.09,.09,{s:!1});for(const v of[-.95,.95])R(Fn,S.cyl,Yt,v,1.15,2.72,.06,2.3,.06);for(let v=0;v<6;v++)R(Fn,S.box,O(v%2?16774108:14833226),-.92+v*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let v=0;v<7;v++)R(Fn,S.cone,O([16767050,14833226,6538685,16774108,16224179][v%5]),-1.02+v*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const Z=new et;Z.position.set(60,0,60),Z.visible=!1,s.add(Z);const be=Re(128,128,v=>{v.fillStyle="#d8b07a",v.fillRect(0,0,128,128);for(let L=0;L<8;L++)for(let q=0;q<2;q++)v.fillStyle=L%2===0?"#deb782":"#cfa46c",v.fillRect(q*64+(L%2?16:0),L*16,62,14),v.strokeStyle="rgba(120,75,35,0.25)",v.strokeRect(q*64+(L%2?16:0),L*16,62,14)},2,2),Se=Re(128,128,v=>{v.fillStyle="#f6e7c8",v.fillRect(0,0,128,128);for(let L=0;L<220;L++)v.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",v.fillRect(Math.random()*128,Math.random()*128,2,2);v.fillStyle="#e8d3aa",v.fillRect(0,96,128,32),v.fillStyle="#c79a63",v.fillRect(0,94,128,4)},2,1),oe=O(16777215,{map:be,rough:1}),Xe=O(16777215,{map:Se,rough:1}),Qe=O(15983298,{rough:1}),nt=O(12155466,{rough:1}),it=O(9067062,{rough:1});R(Z,S.box,oe,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),R(Z,S.box,Xe,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),R(Z,S.box,Xe,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),R(Z,S.box,Xe,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),R(Z,S.box,Qe,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),R(Z,S.box,Qe,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),R(Z,S.box,Qe,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0}),R(Z,S.box,it,0,2.95,0,6.6,.18,.22,{s:!1}),R(Z,S.box,it,0,2.95,-1.2,6.6,.14,.16,{s:!1}),R(Z,S.box,it,0,2.95,1.2,6.6,.14,.16,{s:!1}),R(Z,S.box,nt,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),R(Z,S.box,nt,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),R(Z,S.box,O(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),R(Z,S.box,O(16774064,{emissive:16769146,ei:1.2,rough:.6}),-3.04,1.65,-.8,.06,.9,.9,{s:!1}),R(Z,S.box,it,-3.04,1.65,-.8,.1,.98,.08,{s:!1}),R(Z,S.box,it,-3.04,1.65,-.8,.1,.08,.98,{s:!1}),R(Z,S.box,O(9067062),0,1.8,-2.53,1.1,.8,.06,{s:!1}),R(Z,S.box,O(12575656),0,1.8,-2.5,.92,.62,.04,{s:!1}),R(Z,S.sph,O(16043866),-.15,1.92,-2.47,.12,.12,.03,{s:!1}),R(Z,S.box,O(7250506),.15,1.68,-2.47,.35,.22,.03,{s:!1}),R(Z,S.box,O(8308978),0,1.8,-2.48,.86,.28,.02,{s:!1}),R(Z,S.box,O(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),R(Z,S.cyl,O(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),R(Z,S.sph,O(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),R(Z,S.sph,O(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const xt=new st(S.box,O(13204050,{rough:1}));xt.position.set(0,.06,2.2),xt.scale.set(1.2,.04,.7),xt.receiveShadow=!0,Z.add(xt);const ut=new et;ut.position.set(0,0,2.56),Z.add(ut),R(ut,S.box,O(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),R(ut,S.box,O(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),R(ut,S.box,O(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),R(ut,S.box,O(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),R(ut,S.box,O(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),R(ut,S.box,O(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),R(ut,S.box,O(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),R(ut,S.sph,O(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const at=new jp(16769704,0,12);at.position.set(0,2.6,0),Z.add(at),R(Z,S.sph,O(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const St=new et;St.position.set(2.1,0,-1.8),Z.add(St),R(St,S.box,O(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const v of[-1,1])for(const L of[-1,1])R(St,S.box,O(8015406,{rough:1}),v*.45,.22,L*.28,.1,.44,.1,{s:!1});R(St,S.box,O(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),R(St,S.cyl,O(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const Lt={},Bt={bed:()=>{const v=new et;return v.position.set(-1.9,0,-1.4),Z.add(v),R(v,S.box,O(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),R(v,S.box,O(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),R(v,S.box,O(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),R(v,S.box,O(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),R(v,S.box,O(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),v},table:()=>{const v=new et;return v.position.set(.2,0,.1),Z.add(v),R(v,S.cyl,O(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),R(v,S.cyl,O(10119743),0,.28,0,.1,.56,.1,{s:!1}),R(v,S.sph,O(16773580),0,.68,0,.18,.12,.18,{s:!1}),R(v,S.sph,O(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),R(v,S.sph,O(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),v},lamp:()=>{const v=new et;return v.position.set(2.5,0,.9),Z.add(v),R(v,S.cyl,O(10119743),0,.55,0,.08,1.1,.08,{s:!1}),R(v,S.cyl,O(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),R(v,S.sph,O(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),v},rug:()=>{const v=new et;return v.position.set(-.2,0,.2),Z.add(v),R(v,S.cyl,O(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),R(v,S.cyl,O(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),v},kitchen:()=>{const v=new et;return v.position.set(-2.2,0,1.3),Z.add(v),R(v,S.box,O(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),R(v,S.box,O(14140068),0,.92,0,1.45,.08,.75,{s:!1}),R(v,S.box,O(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),R(v,S.cyl,O(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),R(v,S.box,O(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),v}},On=()=>{for(const v of Object.keys(Be)){const L=Be[v],q=!!Lt[v];L&&!q&&(Lt[v]=Bt[v]()),!L&&q&&(Lt[v].removeFromParent(),delete Lt[v])}};On();const Tn=[],he=O(6963750,{rough:1}),Ue=O(16777215,{map:se,rough:1}),Ze=[he,he,Ue,he,he,he],Je=O(16773258,{emissive:16767050,ei:.9,rough:.6});for(let v=0;v<3;v++)for(let L=0;L<4;L++){const q=.6+(L-1.5)*1.85,Y=1.15+(v-1)*1.85,te=new et;te.position.set(q,0,Y),s.add(te);const ae=new st(S.box,Ze);ae.position.set(0,.08,0),ae.scale.set(1.35,.16,1.35),ae.receiveShadow=!0,te.add(ae);const xe=O(11039812);R(te,S.box,xe,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),R(te,S.box,xe,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),R(te,S.box,xe,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),R(te,S.box,xe,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Te=new _n({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),De=new st(S.ring,Te);De.rotation.x=-Math.PI/2,De.position.y=.19,De.visible=!1,te.add(De);const je=new _n({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),$e=new st(S.sph,je);$e.scale.set(.1,.15,.1),$e.position.set(0,.25,0),$e&&($e.visible=!1),te.add($e);const Mt=new et;Mt.visible=!1,te.add(Mt),R(Mt,S.box,Je,0,.2,.75,1.6,.05,.06,{s:!1}),R(Mt,S.box,Je,0,.2,-.75,1.6,.05,.06,{s:!1}),R(Mt,S.box,Je,.75,.2,0,.06,.05,1.44,{s:!1}),R(Mt,S.box,Je,-.75,.2,0,.06,.05,1.44,{s:!1}),Tn.push({x:q,z:Y,col:L,row:v,group:te,state:"empty",watered:!1,crop:Xs[0],stage:0,t:0,pop:1,cropGroup:null,glow:De,glowMat:Te,waterDrop:$e,sparkleT:ft(.4,1.4),frame:Mt})}const rt=new Map,pt=(v,L)=>{const q=v+L,Y=rt.get(q);if(Y)return Y.clone();const te=new et;if(v==="wheat")for(let ae=0;ae<8;ae++){const xe=ae/8*Hi+ae%2*.3,Te=ae===0?0:.34+ae%3*.07,De=Math.cos(xe)*Te,je=Math.sin(xe)*Te,$e=L===0?.18:L===1?.42:.64;R(te,S.cyl,O(L===2?14659131:L===0?9425770:6271050),De,$e/2,je,.026,$e,.026,{s:!1}),L>=1&&R(te,S.cone,O(L===2?15581519:7322965),De+.07,$e*.55,je,.04,.2,.04,{s:!1,r:[0,0,-.7]}),L===2&&R(te,S.sph,O(15779407),De,$e+.05,je,.06,.13,.06,{s:!1})}else if(v==="carrot"){const ae=L===0?3:L===1?5:7,xe=L===0?.15:L===1?.3:.44;for(let Te=0;Te<ae;Te++){const De=Te/ae*Hi+.4,je=Te===0?0:.08;R(te,S.cone,O(L===2?4168252:L===1?6008906:9425770),Math.cos(De)*je,xe/2,Math.sin(De)*je,.055,xe,.055,{s:!1,r:[Math.sin(De)*.5,0,-Math.cos(De)*.5]})}L===2&&R(te,S.sph,O(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(v==="pumpkin")if(L===0)R(te,S.sph,O(7317578),0,.08,0,.2,.08,.2,{s:!1}),R(te,S.cone,O(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),R(te,S.cone,O(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(L===1){R(te,S.sph,O(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let ae=0;ae<5;ae++){const xe=ae/5*Math.PI*2;R(te,S.sph,O(15374895),Math.cos(xe)*.1,.28,Math.sin(xe)*.1,.16,.16,.16,{s:!1})}R(te,S.sph,O(15904069),0,.32,0,.16,.14,.16,{s:!1}),R(te,S.cyl,O(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let ae=0;ae<8;ae++){const xe=ae/8*Math.PI*2,Te=ae%2===0?15763997:15105302;R(te,S.sph,O(Te),Math.cos(xe)*.16,.33,Math.sin(xe)*.16,.2,.28,.2,{s:!1})}R(te,S.sph,O(16095786),0,.36,0,.2,.24,.2,{s:!1}),R(te,S.sph,O(14249746),0,.18,0,.28,.1,.28,{s:!1}),R(te,S.cyl,O(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),R(te,S.cyl,O(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),R(te,S.sph,O(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),R(te,S.sph,O(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),R(te,S.cyl,O(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(v==="melon")if(L===0)R(te,S.sph,O(7317578),0,.08,0,.2,.08,.2,{s:!1}),R(te,S.cone,O(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),R(te,S.cone,O(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(L===1){R(te,S.sph,O(7250506),0,.14,0,.38,.16,.38,{s:!1}),R(te,S.sph,O(8832095),0,.3,0,.24,.2,.3,{s:!1}),R(te,S.sph,O(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let ae=0;ae<3;ae++){const xe=ae/3*Math.PI*2;R(te,S.box,O(5214008),Math.cos(xe)*.1,.31,Math.sin(xe)*.12,.03,.28,.18,{s:!1,r:[0,-xe,0]})}}else{R(te,S.sph,O(6267462),0,.3,0,.46,.3,.56,{s:!1}),R(te,S.sph,O(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),R(te,S.sph,O(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let ae=0;ae<6;ae++){const xe=ae/6*Math.PI*2;R(te,S.box,O(3108650),Math.cos(xe)*.2,.3,Math.sin(xe)*.26,.05,.46,.36,{s:!1,r:[0,-xe,0]})}R(te,S.sph,O(14543016),0,.12,.34,.16,.08,.12,{s:!1}),R(te,S.cyl,O(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),R(te,S.sph,O(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),R(te,S.sph,O(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const ae=L===1?.19:.24;if(L===0)for(let xe=0;xe<3;xe++){const Te=xe*2.1;R(te,S.sph,O(9425770),Math.cos(Te)*.09,.07,Math.sin(Te)*.09,.07,.06,.07,{s:!1})}else{for(let xe=0;xe<4;xe++){const Te=xe*1.57+.5;R(te,S.puff,O(4165436),Math.cos(Te)*.2,.13,Math.sin(Te)*.2,ae,ae*.72,ae,{s:!1})}R(te,S.puff,O(5087302),0,.17,0,ae,ae*.7,ae,{s:!1});for(let xe=0;xe<3;xe++){const Te=xe*2.1+1;R(te,S.sph,O(16777215),Math.cos(Te)*.3,.3,Math.sin(Te)*.3,.045,.04,.045,{s:!1})}if(L===2)for(let xe=0;xe<6;xe++){const Te=xe*1.05;R(te,S.sph,O(14826299),Math.cos(Te)*.27,.17,Math.sin(Te)*.27,.08,.085,.08,{s:!1})}}}return rt.set(q,te),te.clone()},mt=(v,L)=>{v.cropGroup&&v.cropGroup.removeFromParent();const q=pt(v.crop.id,L);q.position.set(0,.16,0),q.scale.setScalar(.01),v.group.add(q),v.cropGroup=q,v.pop=0},wt=new et;wt.position.set(4.85,0,-1.35),s.add(wt),R(wt,S.cyl,O(10119743),0,.95,0,.07,1.9,.07),R(wt,S.box,O(10119743),0,1.35,0,1.25,.08,.08),R(wt,S.box,O(14046783),0,1.18,.02,.62,.5,.26),R(wt,S.box,O(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),R(wt,S.sph,O(14858359),0,1.64,0,.22,.23,.22),R(wt,S.cyl,O(15780186),0,1.84,0,.38,.04,.38),R(wt,S.cone,O(15780186),0,1.98,0,.22,.28,.22);for(const v of[-1,1])R(wt,S.cone,O(15780186),v*.66,1.3,0,.08,.24,.08,{r:[0,0,v*Math.PI/2],s:!1}),R(wt,S.sph,O(2761504),v*.07,1.67,.2,.026,.03,.02,{s:!1});le.push({x:4.85,z:-1.35,r:.3});const cn=O(11565637),ji=O(13209430),hs=(v,L,q,Y)=>{const te=Math.hypot(q-v,Y-L),ae=Math.max(1,Math.round(te/1.15));for(let je=0;je<=ae;je++){const $e=je/ae;R(s,S.box,cn,v+(q-v)*$e,.5,L+(Y-L)*$e,.17,1,.17)}const xe=(v+q)/2,Te=(L+Y)/2,De=Math.atan2(q-v,Y-L);for(const je of[.38,.74])R(s,S.box,ji,xe,je,Te,.09,.12,te,{r:[0,De,0]})};hs(6.4,-3.3,12.6,-3.3),hs(12.6,-3.3,12.6,4),hs(6.4,-3.3,6.4,4),hs(6.4,4,8.6,4),hs(10.6,4,12.6,4);for(const v of[8.6,10.6])R(s,S.box,O(10119224),v,.72,4,.24,1.44,.24),R(s,S.sph,cn,v,1.52,4,.17,.13,.17,{s:!1});Ee.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const yi=new et;yi.position.set(7.7,0,-2.15),s.add(yi),R(yi,S.box,O(13587264),0,.62,0,1.9,1.24,1.55),R(yi,S.box,O(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),R(yi,S.box,O(7028516),0,.4,.79,.5,.62,.06,{s:!1}),R(yi,S.box,O(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),R(yi,S.box,O(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),R(yi,S.box,O(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const ds=O(15253850,{rough:1});R(s,S.cyl,ds,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),R(s,S.cyl,ds,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const Hn=new et;Hn.position.set(7.75,0,2.65),s.add(Hn);const Us=O(10119743);for(const v of[-.6,.6])R(Hn,S.box,O(9067060),v,.18,0,.12,.36,.5);R(Hn,S.box,Us,0,.36,0,1.55,.14,.62),R(Hn,S.box,Us,0,.52,.28,1.55,.3,.07),R(Hn,S.box,Us,0,.52,-.28,1.55,.3,.07),R(Hn,S.box,Us,.76,.52,0,.07,.3,.56),R(Hn,S.box,Us,-.76,.52,0,.07,.3,.56),R(Hn,S.box,O(7030054),0,.43,0,1.42,.06,.5,{s:!1});const ps=new et;ps.position.set(0,.48,0),Hn.add(ps),R(ps,S.sph,ds,-.35,.04,0,.32,.18,.24,{s:!1}),R(ps,S.sph,ds,.12,.06,.04,.36,.2,.26,{s:!1}),R(ps,S.sph,O(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const ms="./art/",Zc={farmer:ms+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:ms+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:ms+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:ms+"chicken/3d_1782483095223.glb",dog:ms+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:ms+"pig/3d_1781346002611.glb"},gs={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},Jc=new t0,Nt=new Map,Ki=v=>{let L=Nt.get(v);return L||(L=Jc.loadAsync(Zc[v]).then(q=>q.scene).catch(q=>(console.warn("[farm] no se pudo cargar",v,q),null)),Nt.set(v,L)),L},$i=(v,L)=>{if(v.traverse(Te=>{Te.isMesh&&(Te.castShadow=!0,Te.receiveShadow=!0)}),L.trimY!==void 0){const Te=L.trimY;v.traverse(De=>{const je=De;if(!je.isMesh)return;const $e=je.geometry.getAttribute("position"),Mt=je.geometry.getIndex();if(!$e||!Mt)return;const vt=[];for(let lt=0;lt<Mt.count;lt+=3){const At=Mt.getX(lt),Gt=Mt.getX(lt+1),Et=Mt.getX(lt+2);$e.getY(At)<Te&&$e.getY(Gt)<Te&&$e.getY(Et)<Te||vt.push(At,Gt,Et)}je.geometry.setIndex(vt),je.geometry.computeBoundingBox(),je.geometry.computeBoundingSphere()})}const q=new et;q.add(v),v.rotation.set(L.rotX??0,L.yaw??0,0),q.updateMatrixWorld(!0);let Y=new Sn().setFromObject(q);const te=Y.getSize(new z),ae=L.h?L.h/te.y:L.len?L.len/te.z:L.w?L.w/te.x:1;v.scale.setScalar(ae),q.updateMatrixWorld(!0),Y=new Sn().setFromObject(q);const xe=Y.getCenter(new z);return v.position.x-=xe.x,v.position.z-=xe.z,v.position.y-=Y.min.y,q},Sr=(v,L)=>$i(v.clone(!0),L),kf=(v,L)=>{const q=new Jt;for(const Y of Object.keys(v.attributes))q.setAttribute(Y,v.getAttribute(Y));return q.setIndex(L),q.computeBoundingBox(),q.computeBoundingSphere(),q},u0=v=>{const L=$t=>{if($t.isMesh)return $t;for(const jn of $t.children){const sn=L(jn);if(sn)return sn}return null},q=L(v);if(!q)return null;const Y=q.geometry,te=Y.getAttribute("position"),ae=Y.getIndex();if(!te||!ae)return null;const xe=[[],[],[],[],[],[]];for(let $t=0;$t<ae.count;$t+=3){const jn=ae.getX($t),sn=ae.getX($t+1),H=ae.getX($t+2),Oe=(te.getX(jn)+te.getX(sn)+te.getX(H))/3,_t=(te.getY(jn)+te.getY(sn)+te.getY(H))/3;let qt=0;_t>.335?qt=1:Math.abs(Oe)>.29&&_t>-.2&&_t<.35?qt=Oe>0?2:3:_t<-.44&&(qt=Oe>=0?4:5),xe[qt].push(jn,sn,H)}const Te=q.material,De=new et,je=new et;je.position.set(0,-.44,0),De.add(je);const $e=new st(kf(Y,xe[0]),Te);$e.position.set(0,.44,0),je.add($e);const Mt=($t,jn,sn,H)=>{const Oe=new et;Oe.position.set(jn,sn+.44,H);const _t=new st(kf(Y,$t),Te);return _t.position.set(-jn,-(sn+.44),-H),Oe.add(_t),je.add(Oe),Oe},vt=Mt(xe[1],0,.335,0),lt=Mt(xe[2],.29,.115,0),At=Mt(xe[3],-.29,.115,0),Gt=Mt(xe[4],.115,-.44,0),Et=Mt(xe[5],-.115,-.44,0);return lt.rotation.z=-1.2,At.rotation.z=1.2,{root:De,rig:{hips:je,head:vt,armL:lt,armR:At,legL:Gt,legR:Et}}},f0=v=>{const L=vt=>{if(vt.isMesh)return vt;for(const lt of vt.children){const At=L(lt);if(At)return At}return null},q=L(v);if(!q)return null;const Y=q.geometry,te=Y.getAttribute("position"),ae=Y.getIndex();if(!te||!ae)return null;const xe=[[],[],[],[],[]];for(let vt=0;vt<ae.count;vt+=3){const lt=ae.getX(vt),At=ae.getX(vt+1),Gt=ae.getX(vt+2),Et=te.getY(lt),$t=te.getY(At),jn=te.getY(Gt);if(Et<-.38&&$t<-.38&&jn<-.38)continue;const sn=(te.getX(lt)+te.getX(At)+te.getX(Gt))/3,H=(Et+$t+jn)/3,Oe=(te.getZ(lt)+te.getZ(At)+te.getZ(Gt))/3;let _t=0;H<-.17&&Oe>.055&&Oe<.34?_t=sn<0?1:2:H<-.2&&Oe<-.235&&Oe>-.46&&(_t=sn<0?3:4),xe[_t].push(lt,At,Gt)}const Te=vt=>{const lt=new Jt;for(const At of Object.keys(Y.attributes))lt.setAttribute(At,Y.getAttribute(At));return lt.setIndex(vt),lt.computeBoundingBox(),lt.computeBoundingSphere(),lt},De=q.material,je=new et;je.add(new st(Te(xe[0]),De));const $e=[],Mt=new z;for(let vt=1;vt<=4;vt++){const lt=new Sn;for(const $t of xe[vt])lt.expandByPoint(Mt.fromBufferAttribute(te,$t));const At=lt.getCenter(new z),Gt=new et;Gt.position.set(At.x,-.11,At.z);const Et=new st(Te(xe[vt]),De);Et.position.set(-Gt.position.x,-Gt.position.y,-Gt.position.z),Gt.add(Et),je.add(Gt),$e.push(Gt)}return{root:je,legs:$e}},Da=v=>{Ki(v.kind).then(L=>{if(!L||zo)return;let q=null;if(v.kind==="cow"){const Y=f0(L);Y&&(q=$i(Y.root,{len:gs.cow.len}),v.legs=Y.legs)}q||(q=Sr(L,gs[v.kind]));for(const Y of v.group.children)Y.visible=!1;v.group.add(q),v.glb=q})},ai=[],Qc=(v,L,q,Y)=>{const te=new et,ae=O(16775920),xe=O(15787216),Te=O(14698554),De=O(15899182),je=O(2761504);R(te,S.sph,ae,0,.3,0,.2,.2,.26);for(const vt of[-1,1])R(te,S.sph,xe,vt*.17,.31,-.02,.07,.11,.14,{s:!1});for(let vt=0;vt<3;vt++)R(te,S.cone,vt===1?xe:ae,(vt-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+vt*.1,0,(vt-1)*.35]});const $e=new et;$e.position.set(0,.46,.15),te.add($e),R($e,S.sph,ae,0,.06,.04,.13,.13,.13),R($e,S.sph,Te,0,.19,.02,.055,.07,.09,{s:!1}),R($e,S.sph,Te,0,-.04,.1,.035,.055,.035,{s:!1}),R($e,S.cone,De,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const vt of[-1,1])R($e,S.sph,je,vt*.085,.09,.085,.024,.024,.024,{s:!1});for(const vt of[-1,1])R(te,S.cyl,De,vt*.07,.08,.02,.018,.16,.018,{s:!1});te.position.set(v,0,L),s.add(te);const Mt={kind:"chicken",group:te,glb:null,legs:null,gait:0,head:$e,tail:null,fluff:null,x:v,z:L,yaw:ft(0,Hi),tx:v,tz:L,hasTarget:!1,wait:ft(.4,1.8),phase:ft(0,5),speed:1.15,timer:q,slot:Y,eat:0,bubble:null};ai.push(Mt),Da(Mt)},zf=(v,L,q,Y)=>{const te=new et,ae=O(16249315,{rough:1,flat:!0}),xe=O(4207919),Te=O(15781311,{rough:1}),De=O(1906452);R(te,S.sph,Te,0,.5,0,.24,.2,.3,{s:!1});const je=new et;te.add(je),R(je,S.puff,ae,0,.55,0,.34,.3,.42),R(je,S.puff,ae,.2,.58,.1,.2,.2,.24,{s:!1}),R(je,S.puff,ae,-.2,.58,.08,.2,.2,.24,{s:!1}),R(je,S.puff,ae,.16,.6,-.2,.2,.2,.22,{s:!1}),R(je,S.puff,ae,-.16,.62,-.2,.2,.2,.22,{s:!1}),R(je,S.puff,ae,0,.78,-.02,.22,.18,.26,{s:!1});const $e=new et;$e.position.set(0,.64,.38),te.add($e),R($e,S.sph,xe,0,0,.05,.15,.16,.17),R($e,S.puff,ae,0,.14,0,.11,.09,.11,{s:!1});for(const vt of[-1,1])R($e,S.sph,xe,vt*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,vt*.5]}),R($e,S.sph,O(16777215),vt*.07,.04,.2,.028,.032,.02,{s:!1}),R($e,S.sph,De,vt*.07,.04,.215,.016,.02,.012,{s:!1});for(const vt of[-1,1])for(const lt of[-1,1])R(te,S.cyl,xe,vt*.15,.15,lt*.2,.055,.3,.055,{s:!1});te.position.set(v,0,L),s.add(te);const Mt={kind:"sheep",group:te,glb:null,legs:null,gait:0,head:$e,tail:null,fluff:je,x:v,z:L,yaw:ft(0,Hi),tx:v,tz:L,hasTarget:!1,wait:ft(.6,2),phase:ft(0,5),speed:.85,timer:q,slot:Y,eat:0,bubble:ue("🧶")};ai.push(Mt),Da(Mt)},h0=(v,L,q,Y)=>{const te=new et,ae=O(16775150),xe=O(3814192),Te=O(15972022),De=O(15918018),je=O(2301210);R(te,S.sph,ae,0,.84,0,.42,.36,.62),R(te,S.sph,xe,.34,.98,.12,.1,.2,.26,{s:!1}),R(te,S.sph,xe,-.36,.78,-.18,.08,.2,.24,{s:!1}),R(te,S.sph,xe,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const lt of[-1,1])for(const At of[-1,1])R(te,S.cyl,ae,lt*.24,.26,At*.4,.09,.52,.09),R(te,S.cyl,xe,lt*.24,.055,At*.4,.095,.11,.095,{s:!1});const $e=new et;$e.position.set(0,1.02,.56),te.add($e),R($e,S.box,ae,0,.12,.14,.32,.3,.34),R($e,S.box,Te,0,0,.36,.3,.19,.18);for(const lt of[-1,1])R($e,S.sph,je,lt*.068,.03,.455,.024,.03,.02,{s:!1}),R($e,S.sph,je,lt*.13,.18,.31,.03,.035,.03,{s:!1}),R($e,S.sph,ae,lt*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,lt*.35]}),R($e,S.cone,De,lt*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-lt*.35]});const Mt=new et;Mt.position.set(0,.9,-.58),te.add(Mt),R(Mt,S.cyl,ae,0,-.22,0,.03,.46,.03,{s:!1}),R(Mt,S.sph,xe,0,-.46,0,.06,.09,.06,{s:!1}),te.position.set(v,0,L),s.add(te);const vt={kind:"cow",group:te,glb:null,legs:null,gait:0,head:$e,tail:Mt,fluff:null,x:v,z:L,yaw:ft(0,Hi),tx:v,tz:L,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.85,timer:q,slot:Y,eat:0,bubble:ue("🥛")};ai.push(vt),Da(vt)},d0=(v,L,q,Y)=>{const te=new et,ae=O(16033720),xe=O(14713755),Te=O(2761504);R(te,S.sph,ae,0,.42,0,.3,.28,.44);for(const $e of[-1,1])for(const Mt of[-1,1])R(te,S.cyl,xe,$e*.16,.12,Mt*.26,.07,.24,.07,{s:!1});const De=new et;De.position.set(0,.5,.34),te.add(De),R(De,S.sph,ae,0,0,.05,.2,.19,.2),R(De,S.cyl,xe,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const $e of[-1,1])R(De,S.cone,ae,$e*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,$e*-.35]}),R(De,S.sph,Te,$e*.085,.07,.16,.024,.028,.02,{s:!1});te.position.set(v,0,L),s.add(te);const je={kind:"pig",group:te,glb:null,legs:null,gait:0,head:De,tail:null,fluff:null,x:v,z:L,yaw:ft(0,Hi),tx:v,tz:L,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.62,timer:q,slot:Y,eat:0,bubble:ue("🍄")};ai.push(je),Da(je)};Qc(8.45,1.55,3,0),Qc(10.2,2.05,6.5,1),Qc(11.8,-.85,10,2),zf(9.1,.55,5,3),zf(11.35,1,13,4),h0(10.55,-.55,6,5),d0(9.4,2.35,8,6);const p0=(v,L)=>!(v<7.1||v>11.9||L<-2.6||L>3.3||v<9.05&&L<-1.05||v>10.65&&L<-1.75||v<8.8&&L>2),Bf=(v,L,q,Y,te)=>{const ae=L-v.x,xe=q-v.z,Te=Math.hypot(ae,xe);if(Te<=.06)return!1;const De=Math.min(Te,Y*te);return v.x+=ae/Te*De,v.z+=xe/Te*De,v.yaw=ea(v.yaw,Math.atan2(ae,xe),1-Math.exp(-7*te)),v.phase+=te*Y*4.4,!0},xs=new et;s.add(xs);const Hf=O(15909775),Vf=O(14240573),el=O(4156853),Gf=O(16042847),m0=O(7029800),tl=O(2366488),Na=[],Io=[];for(const v of[-1,1]){const L=new et;L.position.set(v*.115,.52,0),xs.add(L),R(L,S.box,el,0,-.2,0,.17,.4,.19),R(L,S.box,m0,0,-.44,.035,.19,.15,.27,{s:!1}),Na.push(L)}const Zi=new et;xs.add(Zi),R(Zi,S.box,el,0,.76,0,.5,.46,.34),R(Zi,S.box,Vf,0,.98,0,.54,.2,.36),R(Zi,S.box,el,0,.92,.18,.28,.24,.03,{s:!1});for(const v of[-1,1])R(Zi,S.sph,O(16767050,{rough:.5}),v*.09,.97,.2,.03,.03,.02,{s:!1});for(const v of[-1,1]){const L=new et;L.position.set(v*.34,.97,0),Zi.add(L),R(L,S.box,Vf,0,-.13,0,.15,.3,.17),R(L,S.sph,Hf,0,-.34,0,.085,.085,.085,{s:!1}),Io.push(L)}const Ji=new et;Ji.position.set(0,1.13,0),Zi.add(Ji),R(Ji,S.sph,Hf,0,.12,0,.23,.23,.22);for(const v of[-1,1])R(Ji,S.sph,tl,v*.082,.15,.195,.03,.036,.02,{s:!1}),R(Ji,S.sph,O(16095898),v*.14,.08,.172,.048,.036,.03,{s:!1});R(Ji,S.sph,O(15774084),0,.09,.225,.038,.034,.03,{s:!1}),R(Ji,S.cyl,Gf,0,.28,0,.43,.045,.43),R(Ji,S.cyl,Gf,0,.4,0,.21,.21,.21),R(Ji,S.cyl,O(14240573),0,.325,0,.222,.06,.222,{s:!1}),xs.position.set(-3.25,0,3.85),xs.rotation.y=.85;let Fs=null,nl=null;Ki("farmer").then(v=>{if(!v||zo)return;const L=u0(v),q=L?$i(L.root,gs.farmer):Sr(v,gs.farmer);for(const Y of Na)Y.visible=!1;Zi.visible=!1,xs.add(q),Fs=q,L&&(nl=L.rig)});const Fi=new et;s.add(Fi);const Ua=O(13208139),Wf=O(15982528),g0=O(4863011);R(Fi,S.sph,Ua,0,.38,0,.2,.19,.32),R(Fi,S.sph,Wf,0,.36,.2,.15,.15,.16,{s:!1});for(const v of[-1,1])for(const L of[-1,1])R(Fi,S.box,Ua,v*.11,.1,L*.2,.075,.2,.075,{s:!1});const Os=new et;Os.position.set(0,.56,.26),Fi.add(Os),R(Os,S.sph,Ua,0,0,0,.16,.15,.15),R(Os,S.sph,Wf,0,-.035,.14,.085,.07,.11,{s:!1}),R(Os,S.sph,tl,0,-.02,.24,.035,.03,.03,{s:!1});for(const v of[-1,1])R(Os,S.box,g0,v*.13,.09,-.03,.07,.17,.06,{r:[0,0,v*.3],s:!1}),R(Os,S.sph,tl,v*.07,.05,.13,.024,.028,.02,{s:!1});const Fa=new et;Fa.position.set(0,.45,-.3),Fi.add(Fa),R(Fa,S.box,Ua,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const Tt={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};Fi.position.set(Tt.x,0,Tt.z);let Oa=null;Ki("dog").then(v=>{if(!v||zo)return;const L=Sr(v,gs.dog);for(const q of Fi.children)q.visible=!1;Fi.add(L),Oa=L});const Xf=[],qf=[16767050,16777215,16224179,9425919,16757611];for(let v=0;v<5;v++){const L=new et,q=O(qf[v],{rough:.6,emissive:qf[v],ei:.2}),Y=R(L,S.quad,q,-.1,0,0,.22,1,.16,{s:!1}),te=R(L,S.quad,q,.1,0,0,.22,1,.16,{s:!1});s.add(L),Xf.push({g:L,w1:Y,w2:te,cx:ft(-1.5,4),cz:ft(0,5.2),r:ft(1.2,3),sp:ft(.4,.8),ph:ft(0,6)})}const il=520,Yf=15,Qi=new Float32Array(il*6);{const v=ta(99);for(let L=0;L<il;L++){const q=v()*34-15,Y=v()*27-12,te=v()*Yf;Qi[L*6]=q,Qi[L*6+1]=te,Qi[L*6+2]=Y,Qi[L*6+3]=q+.06,Qi[L*6+4]=te-.45,Qi[L*6+5]=Y}}const jf=new Jt,sl=new on(Qi,3);sl.setUsage(Tm),jf.setAttribute("position",sl);const Kf=new Xc({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),Er=new Mf(jf,Kf);Er.frustumCulled=!1,Er.visible=!1,s.add(Er);let An=30,vs=0,_s=!1,Do=!0,Tr=0,es=!0,ci=0,Ar=0,$f=!1,Zf=!1,No=0,ka=0,Rr=0,Jf=-1;const Mi={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0},Ot={state:"idle",t:0,x:-9.6,z:5.9};let nn=1,Uo=1,za=0,Cr=0,bi=0,Ba=0,ys=0,Fo=0,Ht=0,Oo="",Ha=null;const ii={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0},Le={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},ir=[],Pr=[],Va=[],rl=26,x0=22,v0=18,Qf=26;let li=null,ko=null;const _0=v=>{if(!ko)try{const L=v.createBuffer(1,Math.floor(v.sampleRate*2),v.sampleRate),q=L.getChannelData(0);for(let Te=0;Te<q.length;Te++)q[Te]=Math.random()*2-1;const Y=v.createBufferSource();Y.buffer=L,Y.loop=!0;const te=v.createBiquadFilter();te.type="highpass",te.frequency.value=380;const ae=v.createBiquadFilter();ae.type="lowpass",ae.frequency.value=1900;const xe=v.createGain();xe.gain.value=0,Y.connect(te).connect(ae).connect(xe).connect(v.destination),Y.start(),ko={src:Y,gain:xe}}catch{ko=null}},Lr=()=>{if(!li)try{const v=window.AudioContext??window.webkitAudioContext;v&&(li=new v)}catch{li=null}return li&&li.state==="suspended"&&li.resume().catch(()=>{}),li&&_0(li),li},Kt=(v,L=.12,q="sine",Y=.07,te=0,ae=0)=>{const xe=li;if(!xe)return;const Te=xe.currentTime+ae,De=xe.createOscillator(),je=xe.createGain();De.type=q,De.frequency.setValueAtTime(v,Te),te&&De.frequency.exponentialRampToValueAtTime(Math.max(30,v+te),Te+L),je.gain.setValueAtTime(1e-4,Te),je.gain.exponentialRampToValueAtTime(Y,Te+.012),je.gain.exponentialRampToValueAtTime(1e-4,Te+L),De.connect(je).connect(xe.destination),De.start(Te),De.stop(Te+L+.03)},ts=(v=.12,L=.05,q=0)=>{const Y=li;if(!Y)return;const te=Y.currentTime+q,ae=Math.max(1,Math.floor(Y.sampleRate*v)),xe=Y.createBuffer(1,ae,Y.sampleRate),Te=xe.getChannelData(0);for(let $e=0;$e<ae;$e++)Te[$e]=(Math.random()*2-1)*(1-$e/ae);const De=Y.createBufferSource();De.buffer=xe;const je=Y.createGain();je.gain.value=L,De.connect(je).connect(Y.destination),De.start(te)},ln={plant:()=>{ts(.08,.05),Kt(300,.1,"triangle",.08,160)},harvest:(v=!1)=>{Kt(660,.09,"triangle",.07),Kt(880,.09,"triangle",.07,0,.07),Kt(v?1320:1100,.16,"triangle",.075,0,.14),v&&Kt(1760,.22,"sine",.06,0,.24)},egg:()=>{Kt(520,.08,"sine",.07,220)},milk:()=>{Kt(300,.12,"triangle",.08,180),Kt(520,.1,"triangle",.06,0,.09)},shear:()=>{ts(.14,.06),ts(.09,.045,.1),Kt(620,.1,"triangle",.06,120,.16)},feed:()=>{ts(.07,.06),ts(.07,.05,.1),ts(.07,.055,.2),Kt(700,.12,"sine",.05,0,.26)},water:()=>{ts(.16,.05),Kt(620,.1,"sine",.05,260,.03),Kt(880,.14,"sine",.04,320,.11)},cast:()=>{ts(.09,.04),Kt(420,.12,"sine",.05,240)},bite:()=>{Kt(880,.08,"triangle",.07),Kt(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((v,L)=>Kt(v,.14,"triangle",.07,0,L*.08))},pet:()=>{Kt(720,.09,"sine",.05,180),Kt(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((v,L)=>{Kt(v,.22,"triangle",.08,0,L*.09),Kt(v*2,.18,"sine",.03,0,L*.09)})},goal:()=>{[784,988,1175].forEach((v,L)=>Kt(v,.16,"sine",.06,0,L*.07))},error:()=>{Kt(180,.1,"square",.035,-40)},ready:()=>{Kt(880,.08,"sine",.035)}},Yn={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},y0=(v,L)=>{const q=li;if(!q||!ko)return;const Y=es&&q.state==="running"&&!document.hidden;if(ko.gain.gain.setTargetAtTime(Y&&h?.075:0,q.currentTime,.45),!Y||_s)return;const te=L>.38,ae=L<.22;if(Yn.bird-=v,Yn.bird<=0&&(Yn.bird=ft(2.4,6.8),te&&!h)){const xe=ft(2200,3300),Te=2+Math.floor(Math.random()*3);for(let De=0;De<Te;De++)Kt(xe+ft(-180,260),ft(.05,.09),"sine",ft(.009,.018),ft(420,950),De*ft(.09,.15))}if(Yn.cricket-=v,Yn.cricket<=0&&(Yn.cricket=ft(1.1,3),ae&&!h)){const xe=ft(3900,4500),Te=3+Math.floor(Math.random()*3);for(let De=0;De<Te;De++)Kt(xe,.032,"sine",.007,0,De*.075)}if(Yn.moo-=v,Yn.moo<=0&&(Yn.moo=ft(10,22),!h)){const xe=ai.find(Te=>Te.kind==="cow"&&Math.hypot(Te.x-Le.x,Te.z-Le.z)<12);if(xe){const Te=xn(1-Math.hypot(xe.x-Le.x,xe.z-Le.z)/14,.2,1)*.03;Kt(150,.17,"triangle",Te,26),Kt(134,.62,"triangle",Te*1.15,-50,.14)}}if(Yn.cluck-=v,Yn.cluck<=0&&(Yn.cluck=ft(4,9),!h)){const xe=ai.find(Te=>Te.kind==="chicken"&&Math.hypot(Te.x-Le.x,Te.z-Le.z)<8);if(xe){const Te=xn(1-Math.hypot(xe.x-Le.x,xe.z-Le.z)/10,.25,1)*.022;Kt(780,.055,"triangle",Te,150),Kt(650,.07,"triangle",Te,-50,.1),Math.random()<.6&&Kt(730,.055,"triangle",Te,140,.24)}}if(Yn.wave-=v,Yn.wave<=0){Yn.wave=ft(2.6,5.4);const xe=Math.hypot(Le.x+10.3,Le.z-6.3);if(xe<10.5&&!h){const Te=xn(1-xe/11.5,.2,1)*.03;ts(.9,Te),ts(.65,Te*.55,.32)}}};o("keydown",()=>{Lr()}),o("pointerdown",()=>{Lr()}),o("pointerdown",()=>{ze&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",v=>{ze&&document.pointerLockElement===t&&(Le.yaw-=v.movementX*.0032,Le.pitch=xn(Le.pitch-v.movementY*.0026,-1.2,1.2))});const ol=()=>{Do&&(Do=!1,k.classList.add("hide"),Lr(),window.setTimeout(()=>{k.isConnected&&(k.style.display="none")},480))};W.addEventListener("click",v=>{v.preventDefault(),v.stopPropagation(),ol()}),k.addEventListener("pointerdown",v=>{W.contains(v.target)||ol()}),o("keydown",v=>{Do&&(v.code==="Enter"||v.code==="Space"||v.code==="KeyE")&&(v.preventDefault(),ol())});let zo=!1;a.addEventListener("abort",()=>{zo=!0;try{li?.close()}catch{}});const Mn=(v,L=1.9)=>{I.textContent=v,Ba=L,I.style.opacity="1"},Rn=(v,L,q="#ffffff",Y=20,te=1.1)=>{Pr.length>34&&Pr.shift().el.remove();const ae=document.createElement("div");ae.className="farm-float",ae.textContent=L,ae.style.color=q,ae.style.fontSize=Y+"px",n.appendChild(ae),Pr.push({el:ae,pos:v.clone(),life:te,max:te,vel:1.15})},si=(v,L,q=8,Y=3)=>{for(let te=0;te<q;te++){let ae=Va.find(De=>De.life<=0);if(!ae){if(Va.length>=96)break;const De=new st(S.box,He(L[0]));De.castShadow=!1,s.add(De),ae={mesh:De,v:new z,spin:new z,life:0,max:1},Va.push(ae)}ae.mesh.visible=!0,ae.mesh.material=He(L[te%L.length]),ae.mesh.position.set(v.x+ft(-.15,.15),v.y+ft(-.1,.15),v.z+ft(-.15,.15));const xe=ft(0,Hi),Te=ft(.4,1)*Y;ae.v.set(Math.cos(xe)*Te*.7,ft(.6,1.3)*Y,Math.sin(xe)*Te*.7),ae.spin.set(ft(-8,8),ft(-8,8),ft(-8,8)),ae.max=ae.life=ft(.55,.95),ae.mesh.scale.setScalar(ft(.06,.11))}},al=()=>nn===1?150:nn===2?320:0,Ir=[{text:"Planta tu primer cultivo",done:()=>ii.planted>=1},{text:"Cosecha 3 cultivos",done:()=>ii.harvests>=3},{text:"Recoge 3 productos de tus animales",done:()=>ii.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>nn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>nn>=3}],eh=()=>{Fo=1,U.innerHTML=ys<Ir.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${Ir[ys].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},th=()=>{const v=Math.floor(f/1440)+1,L=Math.floor(f%1440),q=String(Math.floor(L/60)).padStart(2,"0"),Y=String(L%60).padStart(2,"0"),te=h?"🌧️":L>=360&&L<1140?"🌤️":"🌙";x.textContent=`${te} Día ${v} · ${q}:${Y}`},cl=()=>{A.innerHTML=`<span>🌾<b>${Mi.wheat}</b></span><span>🥕<b>${Mi.carrot}</b></span><span>🍓<b>${Mi.berry}</b></span><span>🎃<b>${Mi.pumpkin}</b></span><span>🍈<b>${Mi.melon}</b></span><span>🐟<b>${Mi.fish}</b></span>`},Ga=()=>{ie.forEach((v,L)=>{v.classList.toggle("sel",L===vs),v.classList.toggle("off",An<Xs[L].cost)})},Wa=()=>{C.textContent=_s?"▶️":"⏸️",C.title=_s?"Reanudar (P)":"Pausar (P)",T.textContent=`⏩ ${na[Tr]}x`,T.classList.toggle("off",na[Tr]===1),E.textContent=es?"🎵":"🔇",E.classList.toggle("off",!es),E.title=es?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",N.style.display=_s?"block":"none"},nh=v=>{_s!==v&&(_s=v,Wa())},ih=()=>{Tr=(Tr+1)%na.length,Wa(),Mn(`Velocidad del tiempo: ${na[Tr]}x ⏩`,1.2),ln.ready()},sh=()=>{es=!es,Wa(),Mn(es?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),es&&Lr()},sr=()=>{(Ar>2||Ar<=0)&&(Ar=2)},Ms=v=>{An+=v,za=1,v<0&&(Cr=.35),y.textContent=String(An),Ga(),sr()},rh=()=>{Yi.group.visible=nn===1,qn.visible=nn===1,Xt.visible=nn>=2,Fn.visible=nn>=3;const v=nn>=3?Bn:un;Ui.front.material=v,Ui.back.material=v,m.textContent=nn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${nn}`},M0=v=>{const L=Xs[vs];if(An<L.cost){ln.error(),Cr=.5,Mn(`Te faltan ${L.cost-An} 🪙 para sembrar ${L.name.toLowerCase()}`);return}Ms(-L.cost),v.state="growing",v.watered=!1,v.waterDrop.visible=!1,v.crop=L,v.stage=0,v.t=0,mt(v,0),ii.planted++,Rn(new z(v.x,1,v.z),`${L.icon} ${L.name}`,"#fff8e8",15),si(new z(v.x,.3,v.z),[10119743,8146477,12552792],5,1.8),ln.plant()},b0=v=>{const L=v.crop,q=Math.random()<.12,Y=q?L.sell*2:L.sell;Ms(Y),ii.harvests++,Mi[L.id]++,cl(),q&&ii.golden++,v.state="empty",v.t=0,v.watered=!1,v.waterDrop.visible=!1,v.glow.visible=!1,v.cropGroup&&(v.cropGroup.removeFromParent(),v.cropGroup=null),Rn(new z(v.x,1.25,v.z),q?`¡Dorada! +${Y} 🪙`:`+${Y} 🪙`,q?"#ffe36e":"#ffd84a",q?24:22),Rn(new z(v.x,.85,v.z),L.icon,"#ffffff",20,.9),si(new z(v.x,.7,v.z),q?[16767050,16774056,16756778]:[16767050,16773560,9425770],q?18:11,2.8),ln.harvest(q),q&&Mn("¡Cosecha dorada! Ganas el doble ✨")},w0=()=>{if(nn>=3){ln.error();return}const v=al();if(An<v){ln.error(),Mn(`Faltan ${v-An} 🪙 para mejorar la casa`);return}Ms(-v),nn++,rh(),Uo=0,ln.upgrade(),Mn(nn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const L=new z(-6.2,2.6,-2.9);si(L,[16739179,16767050,6538685,16224179,9425770],28,5.6),si(new z(-7.8,4.6,-3),[16767050,16777215],14,4.6),si(new z(-4.6,4.6,-3),[16767050,16777215],14,4.6),Rn(new z(-6.2,4.8+nn*1.1,-4.6),`¡Nivel ${nn}!`,"#ffe36e",28,1.6)},S0=v=>{if(v.timer>0){ln.error();return}const L=new z(v.x,v.kind==="cow"?1.45:1.05,v.z);ii.animalGoods++,v.kind==="cow"?(Ms(14),v.timer=x0,Rn(new z(v.x,2.35,v.z),"+14 🥛","#ffd84a",21),si(L,[16777215,16774089,12576511],9,2.2),ln.milk()):v.kind==="pig"?(Ms(12),v.timer=v0,Rn(new z(v.x,1.5,v.z),"+12 🍄","#ffd84a",21),si(L,[10119743,14266442,16033720],9,2.2),ln.shear()):(Ms(18),v.timer=rl,Rn(new z(v.x,1.6,v.z),"+18 🧶","#ffd84a",21),si(L,[16777215,16249315,15721161],11,2.2),ln.shear()),Rn(new z(v.x,v.kind==="cow"?2.4:2,v.z),"❤️","#ff6b81",19)},oh=()=>{if(bi>0){ln.error(),Mn(`El comedero estará listo en ${Math.ceil(bi)} s`);return}bi=Qf,sr(),ps.visible=!1,ln.feed(),Mn("¡A comer! 🐔🐑🐄",1.6);for(const v of ai)v.eat=4.8,v.wait=0,v.hasTarget=!1,v.kind==="chicken"?v.timer=Math.max(.8,v.timer-5):v.kind==="cow"?v.timer=Math.max(0,v.timer-9):v.timer=Math.max(0,v.timer-10),Rn(new z(v.x,v.kind==="cow"?1.9:v.kind==="sheep"?1.45:v.kind==="pig"?1.25:.95,v.z),"❤️","#ff6b81",v.kind==="chicken"?14:19,1.2);si(new z(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8)},ah=(v,L,q)=>{const Y=new et;Y.position.set(v,.1,L),Y.scale.setScalar(.01),s.add(Y),R(Y,S.sph,O(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const te=new st(S.ring,new _n({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));te.rotation.x=-Math.PI/2,te.position.y=.02,te.scale.setScalar(.28),Y.add(te),ir.push({group:Y,x:v,z:L,age:q})},E0=v=>{const L=xn(v.x+Math.sin(v.yaw)*.42,7.05,11.9),q=xn(v.z+Math.cos(v.yaw)*.42,-2.7,3.35);ah(L,q,0),ln.egg(),sr()},T0=v=>{v.watered||v.state!=="growing"||(v.watered=!0,v.waterDrop.visible=!0,v.t=Math.min(v.crop.grow,v.t+v.crop.grow*.3),sr(),Rn(new z(v.x,1,v.z),"💧 ¡Regada!","#8fd3ff",16),si(new z(v.x,.45,v.z),[9425919,12576511,16777215],8,2),ln.water())},A0=()=>{const v=Le.x+10.3,L=Le.z-6.3,q=Math.hypot(v,L)||1;Ot.state="cast",Ot.t=ft(1.3,2.9),Ot.x=-10.3+v/q*1,Ot.z=6.3+L/q*.72,X.position.set(Ot.x,.07,Ot.z),X.visible=!0,Pe.position.set(Ot.x,.045,Ot.z),Pe.visible=!0,ln.cast(),Mn("🎣 Lanzas el anzuelo… espera a que pique",1.8)},R0=()=>{const v=sb();Ot.state="idle",Ot.t=0,X.visible=!1,Pe.visible=!1,Ms(v.value),ii.fish++,Mi.fish++,cl(),Rn(new z(Le.x,1.8,Le.z),`${v.icon} +${v.value} 🪙`,"#ffe36e",23),Rn(new z(Le.x,1.35,Le.z),`${v.name}`,"#ffffff",16,1.3),si(new z(Le.x,1,Le.z),v.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],v.id==="dorado"?20:12,3),ln.catch(),Mn(v.id==="dorado"?`✨ ¡Pez dorado! +${v.value} 🪙`:`¡Has pescado ${v.name.toLowerCase()}! +${v.value} 🪙`,2.2)},C0=()=>{Tt.happy=2.2,ii.pets++,Rn(new z(Tt.x,1.05,Tt.z),"❤️","#ff6b81",24),Rn(new z(Tt.x,1.35,Tt.z),"¡Guau!","#fff8e8",15,1.1),si(new z(Tt.x,.7,Tt.z),[16748453,16765404,16777215],9,2.3),ln.pet(),sr()},Cn=(v,L,q=-1/0,Y=1/0)=>typeof v=="number"&&Number.isFinite(v)?xn(v,q,Y):L,Xa=()=>{if(!($f||zo||!n.isConnected))try{localStorage.setItem(tu,JSON.stringify({v:1,savedAt:Date.now(),coins:An,selected:vs,houseLevel:nn,feedT:bi,goalIndex:ys,worldMinutes:f,isRaining:h,rainTimer:No,rainDuration:ka,rainCheckTimer:Rr,ambientOn:es,pantry:{...Mi},stats:{...ii},player:[Le.x,Le.z,Le.yaw],homeItems:{...Be},plots:Tn.map(v=>[v.state,v.crop.id,Math.round(v.t*100)/100,v.watered?1:0]),animals:ai.map(v=>Math.round(Math.max(0,v.timer)*10)/10),eggs:ir.map(v=>[v.x,v.z,v.age])}))}catch{}},P0=()=>{let v;try{const L=localStorage.getItem(tu);if(!L)return!1;const q=JSON.parse(L);if(!q||typeof q!="object")return!1;v=q}catch{return!1}if(!v||v.v!==1)return!1;try{An=Math.round(Cn(v.coins,30,0,1e9)),vs=Math.round(Cn(v.selected,0,0,Xs.length-1)),nn=Math.round(Cn(v.houseLevel,1,1,3)),ys=Math.round(Cn(v.goalIndex,0,0,Ir.length)),bi=Cn(v.feedT,0,0,Qf),f=Cn(v.worldMinutes,540,0,1e9),h=v.isRaining===!0,No=Cn(v.rainTimer,0,0,7200),ka=Cn(v.rainDuration,0,0,7200),Rr=Cn(v.rainCheckTimer,10,0,10),es=v.ambientOn!==!1;const L=v.homeItems;if(L&&typeof L=="object"){const Te=L;for(const De of Object.keys(Be))Be[De]=Te[De]===!0}const q=v.pantry;if(q&&typeof q=="object"){const Te=q;for(const De of Object.keys(Mi))Mi[De]=Math.round(Cn(Te[De],0,0,1e9))}const Y=v.stats;if(Y&&typeof Y=="object"){const Te=Y;for(const De of Object.keys(ii))ii[De]=Math.round(Cn(Te[De],0,0,1e9))}if(Array.isArray(v.player)){const Te=Cn(v.player[0],Le.x,-13,13),De=Cn(v.player[1],Le.z,-11,11);ve(Te,De)||(Le.x=Te,Le.z=De,Le.yaw=Cn(v.player[2],Le.yaw))}const te=Array.isArray(v.plots)?v.plots:[];for(let Te=0;Te<Tn.length&&Te<te.length;Te++){const De=Tn[Te],je=te[Te];if(!Array.isArray(je))continue;const $e=je[0]==="growing"||je[0]==="ready"?je[0]:"empty",Mt=Xs.find(lt=>lt.id===je[1]);if($e==="empty"||!Mt)continue;De.crop=Mt,De.state=$e,De.watered=je[3]===1||je[3]===!0,De.t=Cn(je[2],0,0,Mt.grow*6);const vt=Mt.grow*(De.watered?.5:1);De.stage=$e==="ready"||De.t>=vt?2:De.t>=vt*.45?1:0,mt(De,De.stage),De.glow.visible=$e==="ready",De.waterDrop.visible=De.watered&&$e==="growing"}const ae=Array.isArray(v.animals)?v.animals:[];ai.forEach((Te,De)=>{Te.timer=Cn(ae[De],Te.timer,0,600)});const xe=Array.isArray(v.eggs)?v.eggs:[];for(const Te of xe.slice(0,8))Array.isArray(Te)&&ah(Cn(Te[0],9,7.05,11.9),Cn(Te[1],.5,-2.7,3.35),Cn(Te[2],0,0,60));return!0}catch{return!1}},ll=[{key:"bed",label:"Cama de paja",icon:"???",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"??",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"??",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"L?mpara",icon:"??",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"??",cost:120,level:3,x:-2.2,z:1.3}],L0=()=>{let v=null;const L=xe=>{(!v||xe.score<v.score)&&(v=xe)};if(ze){const xe=Math.hypot(Le.x-60,Le.z-62.15);xe<1.2&&L({kind:"exit",plot:null,animal:null,score:xe/1.2});const Te=Math.hypot(Le.x-(60+2.1),Le.z-(60-1.8));Te<1.2&&L({kind:"workbench",plot:null,animal:null,score:Te/1.2+.05});for(const De of ll){if(Be[De.key])continue;const je=Math.hypot(Le.x-(60+De.x),Le.z-(60+De.z));je<1.1&&L({kind:"homeitem",plot:null,animal:null,score:je/1.1+.1,item:De.key})}return v}for(const xe of Tn){const Te=Math.max(Math.abs(Le.x-xe.x)-.675,0),De=Math.max(Math.abs(Le.z-xe.z)-.675,0),je=Math.hypot(Te,De);je<.55&&L({kind:"plot",plot:xe,animal:null,score:je/.55+.2})}const q=Math.hypot(Le.x+6.2,Le.z+3.05);q<1.35&&L({kind:"door",plot:null,animal:null,score:q/1.35+.1});const Y=Math.hypot(Le.x-7.75,Le.z-2.65);Y<1.45&&L({kind:"trough",plot:null,animal:null,score:Y/1.45+.15});const te=Math.hypot(Le.x+10.3,Le.z-6.3);if(Ot.state!=="idle"&&te<3.6)return{kind:"pond",plot:null,animal:null,score:0};te<3.05&&L({kind:"pond",plot:null,animal:null,score:te/3.05*.5+.2});const ae=Math.hypot(Le.x-Tt.x,Le.z-Tt.z);ae<1.45&&L({kind:"dog",plot:null,animal:null,score:ae/1.45+.12});for(const xe of ai){if(xe.kind==="chicken")continue;const Te=xe.kind==="cow"?1.5:1.05,De=Math.hypot(Le.x-xe.x,Le.z-xe.z);De<Te&&L({kind:xe.kind,plot:null,animal:xe,score:De/Te+.15})}return v},I0=()=>{ze=!0,Z.visible=!0,Le.x=60,Le.z=60+1.4,Le.yaw=Math.PI,Le.pitch=0,On(),Mn("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},D0=()=>{ze=!1,Z.visible=!1,Le.x=-6.2,Le.z=-2.2,Le.yaw=Math.PI,Mn("🌿 De vuelta a la granja",1.2)},N0=v=>{const L=ll.find(q=>q.key===v);if(!(!L||Be[v])){if(nn<L.level){ln.error(),Mn(`Necesitas casa nivel ${L.level} para construir esto`,1.8);return}if(An<L.cost){ln.error(),Cr=.5,Mn(`Te faltan ${L.cost-An} 🪙 para ${L.label.toLowerCase()}`,1.6);return}Ms(-L.cost),Be[v]=!0,On(),si(new z(60+L.x,1,60+L.z),[16767050,16774056,9425770,16224179],16,3),Rn(new z(60+L.x,1.5,60+L.z),`${L.icon} ¡Listo!`,"#ffe36e",22),ln.upgrade(),sr()}},U0=()=>{const v=Ha;v&&((v.kind!=="pond"||Ot.state==="idle")&&(Le.act=1),v.kind==="plot"&&v.plot?v.plot.state==="empty"?M0(v.plot):v.plot.state==="ready"?b0(v.plot):v.plot.watered?Mn("Esta parcela ya está regada 💧",1.2):T0(v.plot):v.kind==="door"?I0():v.kind==="exit"?D0():v.kind==="workbench"?w0():v.kind==="homeitem"&&v.item?N0(v.item):v.animal?S0(v.animal):v.kind==="trough"?oh():v.kind==="dog"?C0():v.kind==="pond"&&(Ot.state==="idle"?A0():Ot.state==="bite"?R0():Mn("Aún no pica… espera un poco 🎣",1.2)))},ul=[];for(let v=0;v<12;v++){const L=new Ln({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),q=new st(S.puff,L);q.visible=!1,q.castShadow=!1,s.add(q),ul.push({m:q,mt:L,v:new z,life:0,max:1})}let fl=0;Zf=P0(),rh(),y.textContent=String(An),Ga(),eh(),th(),cl(),Wa(),Zf&&(Mn("💾 Partida recuperada",2.2),Fo=0),o("pagehide",()=>Xa()),o("beforeunload",()=>Xa()),document.addEventListener("visibilitychange",()=>{document.hidden&&Xa()},{signal:a});const hl=new z,wi=new z,F0=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let ch=1,lh=1;const dl=(v,L,q)=>(hl.set(v,L,q).project(e),{x:(hl.x*.5+.5)*ch,y:(1-(hl.y*.5+.5))*lh}),uh=(v,L,q,Y,te)=>{if(!v)return;if(!te){v.style.display!=="none"&&(v.style.display="none");return}const ae=dl(L,q,Y);v.style.display="block",v.style.transform=`translate(-50%,-100%) translate(${ae.x.toFixed(1)}px,${(ae.y+Math.sin(Ht*4+L)*4).toFixed(1)}px)`};function O0(v){const L=xn(v,0,.05);!Do&&r.has("KeyP")&&nh(!_s),r.has("KeyT")&&ih(),r.has("KeyM")&&sh();const q=_s||Do,Y=q?0:L*na[Tr];Ht+=Y,f+=Y*1.5,Math.floor(f)!==Jf&&(Jf=Math.floor(f),th());const te=.5-.5*Math.cos(f%1440/1440*Hi),ae=ze;ce.intensity=ae?.25:(1.55+.95*te)*(1-.38*ci),B.intensity=ae?1.15:(.85+.45*te)*(1-.22*ci),de.intensity=ae?.15:(.25+.25*te)*(1-.2*ci);const xe=xn(1-te*1.15,0,.55);ae?(s.background=new ct(15984328),s.fog=null,B.color.setHSL(.1,.25,.95),B.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof tr||(s.fog=new tr(14676991,28,78)),s.fog.color.setHSL(.58,.35,xn(.9-xe*.55-ci*.12,.18,.92)),s.fog.near=26-ci*6,s.fog.far=78-ci*18,s.background=we,B.color.setHSL(.58,.25,xn(.92-xe*.45,.25,.95)),B.groundColor.setHSL(.28,.28,xn(.45-xe*.2,.12,.5))),ye.opacity=ae?0:1-ci*.35,ye.transparent=!0,ye.emissiveIntensity=.15+te*.25,ye.color.setHSL(0,0,xn(1-xe*.35,.55,1)),Er.visible=!ae&&ci>.01;const Te=.1;No-=Y;const De=10;if(Rr=Rr-Y,Rr<=0&&(Rr=De,!h&&Math.random()<Te*(De/60))){h=!0,ka=ft(120,600),No=ka;for(const lt of Tn)lt.state==="growing"&&!lt.watered&&(lt.watered=!0,lt.waterDrop.visible=!0);Mn("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos",2.4)}if(h&&No<=0&&(h=!1,Mn("🌤️ Vuelve a salir el sol",1.8)),ci=Qo(ci,h?1:0,2.2,L),Er.visible=!ze&&ci>.01,at.intensity=ze?1.4:0,ci>.01&&Y>0){const lt=15*Y;for(let At=0;At<il;At++){let Gt=Qi[At*6+1]-lt;Gt<0&&(Gt+=Yf),Qi[At*6+1]=Gt,Qi[At*6+4]=Gt-.45}sl.needsUpdate=!0}Er.visible&&(Kf.opacity=.46*ci),y0(L,te),Ar-=L,Ar<=0&&(Xa(),Ar=20);const je=F0();ch=je.w,lh=je.h;const $e=e.aspect||1,Mt=ze?45:40;if(e.fov!==Mt&&(e.fov=Mt,e.near=.1,e.far=ze?40:160,e.updateProjectionMatrix()),ze){const Gt=Math.cos(Le.pitch);e.position.set(Le.x,1.62,Le.z),e.lookAt(Le.x+Math.sin(Le.yaw)*Gt*2.2,1.62+Math.sin(Le.pitch)*2.2,Le.z+Math.cos(Le.yaw)*Gt*2.2)}else{const lt=xn(13.6/(Math.tan(Xn.degToRad(Mt/2))*$e),26,46),At=Xn.degToRad(50),Gt=2.2+(Le.x-2.2)*.06,Et=-.8+(Le.z+.8)*.05;e.position.set(Gt,.6+Math.sin(At)*lt,Et+Math.cos(At)*lt),e.lookAt(Gt,.6,Et)}e.updateMatrixWorld();const vt=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:-1;if(vt>=0&&vt!==vs&&(vs=vt,Ga()),q){j.style.display="none",Oo="";for(const lt of Tn)lt.frame.visible=!1;Ha=null}else{let lt=0;if(ze){let H=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(H-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(H+=1);let Oe=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(Oe+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Oe-=1),Le.yaw+=H*Y*2.6,Oe!==0){const _t=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*Oe,qt=Le.x,Pn=Le.z,Oi=Le.x+Math.sin(Le.yaw)*_t*Y;ve(Oi,Le.z)||(Le.x=Oi);const ui=Le.z+Math.cos(Le.yaw)*_t*Y;ve(Le.x,ui)||(Le.z=ui),lt=Math.hypot(Le.x-qt,Le.z-Pn)}}else{let H=0,Oe=0;(i.has("KeyW")||i.has("ArrowUp"))&&(Oe-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Oe+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(H-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(H+=1);const _t=Math.hypot(H,Oe);if(_t>0){H/=_t,Oe/=_t;const qt=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,Pn=Le.x,Oi=Le.z,ui=Le.x+H*qt*Y;ve(ui,Le.z)||(Le.x=ui);const fi=Le.z+Oe*qt*Y;ve(Le.x,fi)||(Le.z=fi),lt=Math.hypot(Le.x-Pn,Le.z-Oi),Le.yaw=ea(Le.yaw,Math.atan2(H,Oe),1-Math.exp(-14*Y))}}Le.phase+=lt*3.2,Le.move=Qo(Le.move,lt>1e-4?1:0,12,Y),Le.act=Math.max(0,Le.act-Y*3.2),xs.position.set(Le.x,0,Le.z),xs.rotation.y=Le.yaw,xs.visible=!ze;const At=Math.sin(Le.phase)*.7*Le.move;if(Na[0].rotation.x=At,Na[1].rotation.x=-At,Io[0].rotation.x=-At*.85,Io[1].rotation.x=At*.85,Io[0].rotation.z=.14+Math.sin(Ht*1.8)*.025,Io[1].rotation.z=-.14-Math.sin(Ht*1.8)*.025,Zi.position.y=Math.abs(Math.sin(Le.phase))*.055*Le.move+Math.sin(Ht*2)*.006,Zi.rotation.x=Le.move*.06,Ji.rotation.y=Math.sin(Ht*.8)*.08*(1-Le.move),Fs){const H=Le.move;if(nl){const Oe=nl,_t=Math.sin(Le.phase),qt=Le.act>0?Math.sin(xn(1-Le.act,0,1)*Math.PI):0;Oe.hips.position.y=-.44+Math.abs(_t)*.045*H+Math.sin(Ht*2.2)*.006,Oe.hips.rotation.x=H*.08+qt*.2,Oe.hips.rotation.z=_t*.04*H,Oe.legL.rotation.x=_t*.72*H,Oe.legR.rotation.x=-_t*.72*H,Oe.armL.rotation.x=-_t*.62*H+Math.sin(Ht*1.7)*.05*(1-H)-qt*1.5,Oe.armR.rotation.x=_t*.62*H-Math.sin(Ht*1.7)*.05*(1-H)-qt*1.5,Oe.armL.rotation.z=-1.2-qt*.25,Oe.armR.rotation.z=1.2+qt*.25,Oe.head.rotation.x=-.03*H+Math.sin(Ht*1.3)*.03*(1-H)+qt*.22,Oe.head.rotation.y=Math.sin(Ht*.8)*.12*(1-H),Fs.position.y=0,Fs.rotation.set(0,0,0)}else Fs.position.y=Math.abs(Math.sin(Le.phase))*.07*H+Math.sin(Ht*2)*.008,Fs.rotation.x=H*.1+Math.sin(Le.phase*2)*.025*H,Fs.rotation.z=Math.sin(Le.phase)*.055*H,Fs.rotation.y=Math.sin(Ht*.8)*.06*(1-H)}{const H=Le.x-Tt.x,Oe=Le.z-Tt.z,_t=Math.hypot(H,Oe);let qt=0;if(_t>1.75){const fi=Math.min(6.4,2.5+(_t-1.75)*1.9),hi=Tt.x,Bo=Tt.z,fh=Tt.x+H/_t*fi*Y;ve(fh,Tt.z)||(Tt.x=fh);const hh=Tt.z+Oe/_t*fi*Y;ve(Tt.x,hh)||(Tt.z=hh),qt=Math.hypot(Tt.x-hi,Tt.z-Bo),Tt.yaw=ea(Tt.yaw,Math.atan2(H,Oe),1-Math.exp(-10*Y)),Tt.phase+=qt*4.2}else _t>.5&&(Tt.yaw=ea(Tt.yaw,Math.atan2(H,Oe),1-Math.exp(-4*Y)));if(_t>11&&!ve(Le.x,Le.z)){const fi=Le.x-Math.sin(Le.yaw)*1.8,hi=Le.z-Math.cos(Le.yaw)*1.8;ve(fi,hi)||(Tt.x=fi,Tt.z=hi)}const Pn=qt>5e-4||_t>1.75;Tt.happy>0&&(Tt.happy=Math.max(0,Tt.happy-Y));const Oi=Tt.happy>0,ui=Oi?Math.abs(Math.sin(Ht*9))*.22:0;Fi.position.set(Tt.x,(Pn?Math.abs(Math.sin(Tt.phase))*.07:0)+ui,Tt.z),Fi.rotation.y=Tt.yaw+(Oi?Math.sin(Ht*9)*.35:0),Fa.rotation.y=Math.sin(Ht*(Oi?24:Pn?16:7))*(Oi?.7:Pn?.55:.35),Os.rotation.x=Pn?Math.sin(Tt.phase*2)*.08:-.08+Math.sin(Ht*2)*.03,Oa&&(Oa.rotation.z=Pn?Math.sin(Tt.phase)*.06:0,Oa.rotation.x=Pn?Math.abs(Math.sin(Tt.phase))*.06:Math.sin(Ht*1.6)*.015)}const Gt=Math.hypot(Le.x+6.2,Le.z+3.1)<2.5;hn.rotation.y=Qo(hn.rotation.y,Gt?1.25:0,7,Y),Uo<1&&(Uo=Math.min(1,Uo+Y*2.4),jt.scale.setScalar(.9+.1*qd(Uo)));for(const H of Tn){if(H.state==="growing"){H.t+=Y;const Oe=H.watered,_t=1+(te-.5)*1,qt=Oe?H.crop.grow*.5*_t:H.crop.grow*_t,Pn=H.t>=qt?2:H.t>=qt*.45?1:0;Pn!==H.stage&&(H.stage=Pn,mt(H,Pn)),H.t>=qt&&(H.state="ready",H.glow.visible=!0,Rn(new z(H.x,1.05,H.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(Le.x-H.x,Le.z-H.z)<9&&ln.ready())}H.cropGroup&&(H.pop<1&&(H.pop=Math.min(1,H.pop+Y*4.6)),H.cropGroup.rotation.z=Math.sin(Ht*1.7+H.col*1.3+H.row*.8)*(H.state==="ready"?.04:.022),H.cropGroup.position.y=.16+(H.state==="ready"?Math.sin(Ht*2.6+H.col+H.row)*.02:0),H.cropGroup.scale.setScalar(Math.max(.01,qd(H.pop)))),H.state==="ready"&&(H.glowMat.opacity=.5+.3*Math.sin(Ht*4+H.col+H.row),H.sparkleT-=Y,H.sparkleT<=0&&(H.sparkleT=ft(1.2,2.4),Math.abs(H.x-Le.x)+Math.abs(H.z-Le.z)<11&&Rn(new z(H.x+ft(-.3,.3),1.15,H.z+ft(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const H of ai){H.kind==="chicken"?H.timer<=0?ir.length<8?(E0(H),H.timer=ft(11,16)):H.timer=.6:H.timer-=Y:H.eat<=0&&(H.timer=Math.max(0,H.timer-Y));let Oe=!1;const _t=H.slot%5,qt=7.02+_t*.29,Pn=1.92+_t%2*.12;if(H.eat>0)H.eat-=Y,Oe=Bf(H,qt,Pn,H.kind==="chicken"?2.7:H.kind==="sheep"?2:H.kind==="pig"?1.25:1.5,Y),Oe||(H.yaw=ea(H.yaw,0,1-Math.exp(-8*Y)),H.head.rotation.x=.5+Math.sin(Ht*7+H.slot)*.1);else if(H.wait>0)H.wait-=Y;else if(H.hasTarget)Oe=Bf(H,H.tx,H.tz,H.speed,Y),Oe||(H.hasTarget=!1,H.wait=ft(1.1,3.2));else{const ui=H.kind==="cow";for(let fi=0;fi<14&&!H.hasTarget;fi++){const hi=ft(ui?7.7:7.1,ui?11.3:11.9),Bo=ft(ui?-1.9:-2.6,ui?2.7:3.3);p0(hi,Bo)&&Math.hypot(hi-H.x,Bo-H.z)>.7&&(H.tx=hi,H.tz=Bo,H.hasTarget=!0)}H.hasTarget||(H.wait=.4)}const Oi=Oe?Math.abs(Math.sin(H.phase))*(H.kind==="chicken"?.045:H.kind==="cow"?.05:.02):0;if(H.group.position.set(H.x,Oi,H.z),H.group.rotation.y=H.yaw,H.kind==="chicken"?(H.group.rotation.z=Oe?Math.sin(H.phase)*.1:0,H.eat<=0&&(H.head.rotation.x=Oe?Math.sin(H.phase*2)*.12:Math.max(0,Math.sin(Ht*2.6+H.slot*1.9))**3*.85)):H.kind==="sheep"&&H.fluff?(H.fluff.scale.setScalar(.42+.58*xn(1-H.timer/rl,0,1)),H.head.rotation.x=Oe?Math.sin(H.phase*2)*.08:.06*Math.sin(Ht*1.4+H.slot)):(H.tail&&(H.tail.rotation.z=Math.sin(Ht*4.5+H.slot)*.35),H.eat<=0&&(H.head.rotation.x=Oe?Math.sin(H.phase*2)*.05:0)),H.glb){const fi=H.eat>0&&Math.hypot(H.x-qt,H.z-Pn)<.4?.23+Math.sin(Ht*7+H.slot)*.05:Oe?Math.sin(H.phase*2)*.045:Math.sin(Ht*1.3+H.slot)*.015;if(H.glb.rotation.x=Qo(H.glb.rotation.x,fi,10,Y),H.kind==="sheep"&&H.glb.scale.setScalar(.84+.16*xn(1-H.timer/rl,0,1)),(H.kind==="cow"||H.kind==="pig")&&(H.glb.rotation.y=Math.sin(Ht*1.1+H.slot)*.04),H.legs){H.gait=Qo(H.gait,Oe?1:0,9,Y);const hi=Math.sin(H.phase*2)*.58*H.gait;H.legs[0].rotation.x=hi,H.legs[1].rotation.x=-hi,H.legs[2].rotation.x=-hi,H.legs[3].rotation.x=hi,H.glb.rotation.z=Math.sin(H.phase)*.035*H.gait}}}for(let H=ir.length-1;H>=0;H--){const Oe=ir[H];Oe.age+=Y,Oe.group.scale.setScalar(Math.min(1,.15+Oe.age*3.2)*(1+Math.sin(Oe.age*5)*.035)),Oe.group.position.y=.1+Math.sin(Oe.age*3+Oe.x)*.015,Math.hypot(Le.x-Oe.x,Le.z-Oe.z)<.74&&(Ms(6),ii.animalGoods++,Rn(new z(Oe.x,.95,Oe.z),"+6 🥚","#ffd84a",18),si(new z(Oe.x,.35,Oe.z),[16767050,16774872,16769902],7,2.2),ln.egg(),Oe.group.removeFromParent(),ir.splice(H,1))}if(bi>0&&(bi-=Y,bi<=0&&(bi=0,ps.visible=!0,sr())),Ot.state!=="idle"&&(Math.hypot(Le.x+10.3,Le.z-6.3)>3.7?(Ot.state="idle",Ot.t=0,X.visible=!1,Pe.visible=!1):Ot.state==="cast"?(Ot.t-=Y,Ot.t<=0&&(Ot.state="bite",Ot.t=.95,ln.bite(),Rn(new z(Ot.x,.7,Ot.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Ot.t-=Y,Ot.t<=0&&(Ot.state="idle",X.visible=!1,Pe.visible=!1,Mn("Se escapó el pez… 🐟",1.6)))),X.visible){X.position.y=.06+Math.sin(Ht*5.5)*.018+(Ot.state==="bite"?Math.abs(Math.sin(Ht*22))*.07:0);const H=1.5+Math.sin(Ht*(Ot.state==="bite"?12:4.2))*.25;Pe.scale.set(H,H,1),Pe.position.set(Ot.x,.045,Ot.z)}Ha=L0(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&U0(),r.has("KeyF")&&oh();let Et="",$t=!1,jn=!1;for(const H of Tn)H.frame.visible=!1;const sn=Ha;if(sn)if(sn.kind==="plot"&&sn.plot){const H=sn.plot;if(H.frame.visible=!0,wi.set(H.x,1.15,H.z),H.state==="empty"){const Oe=Xs[vs];An>=Oe.cost?Et=`<kbd>E</kbd>Plantar ${Oe.icon} ${Oe.name}<span class="cost">${Oe.cost} 🪙</span>`:($t=!0,Et=`Sin monedas para ${Oe.icon} ${Oe.name} (${Oe.cost} 🪙)`)}else if(H.state==="growing"){const Oe=Math.max(0,H.crop.grow-H.t),_t=Math.round(xn(H.t/H.crop.grow,0,1)*100);H.watered?($t=!0,Et=`💧 ${H.crop.icon} ${H.crop.name} · ${Math.ceil(Oe)} s<span class="bar"><i style="width:${_t}%"></i></span>`):Et=`<kbd>E</kbd>Regar ${H.crop.icon} ${H.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${_t}%"></i></span>`}else Et=`<kbd>E</kbd>Cosechar ${H.crop.icon} ${H.crop.name}<span class="gain">+${H.crop.sell} 🪙</span>`}else if(sn.kind==="door")wi.set(-6.2,2.8,-2.95),Et="<kbd>E</kbd>Entrar en la casa 🛖";else if(sn.kind==="exit")wi.set(60,1.1,62.15),Et="<kbd>E</kbd>Salir a la granja 🌿";else if(sn.kind==="workbench"){wi.set(62.1,1.3,58.2);const H=al();nn>=3?($t=!0,Et="🏡 ¡Casa al máximo nivel!"):An>=H?Et=`<kbd>E</kbd>Mejorar casa · nivel ${nn+1}<span class="cost">${H} 🪙</span>`:($t=!0,Et=`🛠️ Mejorar a nivel ${nn+1} · faltan ${H-An} 🪙`)}else if(sn.kind==="homeitem"&&sn.item){const H=ll.find(Oe=>Oe.key===sn.item);H&&(wi.set(60+H.x,1.2,60+H.z),nn<H.level?($t=!0,Et=`${H.icon} ${H.label} · requiere nivel ${H.level}`):An>=H.cost?Et=`<kbd>E</kbd>Construir ${H.icon} ${H.label}<span class="cost">${H.cost} 🪙</span>`:($t=!0,Et=`${H.icon} ${H.label} · faltan ${H.cost-An} 🪙`))}else if(sn.kind==="trough")wi.set(7.75,1.3,2.65),bi<=0?Et='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':($t=!0,Et=`🌾 Comedero listo en ${Math.ceil(bi)} s`);else if(sn.animal){const H=sn.animal;wi.set(H.x,H.kind==="cow"?2.25:H.kind==="pig"?1.3:1.5,H.z),H.kind==="cow"?H.timer<=0?Et='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':($t=!0,Et=`🥛 Leche lista en ${Math.ceil(H.timer)} s`):H.kind==="pig"?H.timer<=0?Et='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':($t=!0,Et=`🐷 Trufa lista en ${Math.ceil(H.timer)} s`):H.timer<=0?Et='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':($t=!0,Et=`🧶 Lana lista en ${Math.ceil(H.timer)} s`)}else sn.kind==="pond"?(wi.set(Ot.x,.5,Ot.z),Ot.state==="idle"?Et="<kbd>E</kbd>Pescar en el estanque 🎣":Ot.state==="cast"?($t=!0,Et="🎣 Esperando que pique…"):(jn=!0,Et="<kbd>E</kbd>¡Tira del anzuelo ahora!")):sn.kind==="dog"&&(wi.set(Tt.x,1.2,Tt.z),Et="<kbd>E</kbd>Acariciar a Toby 🐶");if(Et){const H=Et+($t?"|s":jn?"|a":"|n");H!==Oo&&(Oo=H,j.innerHTML=Et.replace(/🪙/g,l),j.classList.toggle("soft",$t),j.classList.toggle("alert",jn),j.style.display="flex");const Oe=dl(wi.x,wi.y,wi.z);j.style.transform=`translate(-50%,-100%) translate(${Oe.x.toFixed(1)}px,${(Oe.y-12).toFixed(1)}px)`}else Oo!==""&&(Oo="",j.style.display="none");for(const H of ai)H.bubble&&uh(H.bubble,H.x,H.kind==="cow"?2.85:H.kind==="pig"?1.45:2,H.z,!ze&&H.timer<=0&&H.eat<=0);uh(me,-6.2,nn===1?4.8:6.6,-5.9,!ze&&nn<3&&An>=al());for(const H of Ye)H.g.position.x=H.baseX+Math.sin(Ht*H.sp+H.phase)*1.6;for(const H of Xf){const Oe=Ht*H.sp+H.ph;H.g.position.set(H.cx+Math.cos(Oe)*H.r+Math.sin(Oe*2.3)*.4,.9+Math.sin(Oe*3)*.25,H.cz+Math.sin(Oe*1.4)*H.r*.7),H.g.rotation.y=Math.sin(Oe)*.6;const _t=Math.sin(Ht*22+H.ph)*.85;H.w1.rotation.z=_t,H.w2.rotation.z=-_t}if(fl-=Y,fl<=0){fl=.5;const H=ul.find(Oe=>Oe.life<=0);if(H){const Oe=-6.2+(nn===1?1.7:1.45),_t=nn===1?4.52:6.16;H.m.position.set(Oe+ft(-.08,.08),_t,-6-.85),H.v.set(ft(-.18,.26),ft(.75,1.05),ft(-.06,.1)),H.max=H.life=ft(2,2.8),H.m.visible=!0}}for(const H of ul){if(H.life<=0){H.m.visible&&(H.m.visible=!1);continue}H.life-=Y;const Oe=xn(1-H.life/H.max,0,1);H.m.position.addScaledVector(H.v,Y),H.m.scale.setScalar(.2+Oe*.85),H.mt.opacity=(1-Oe)*.62,H.life<=0&&(H.m.visible=!1)}for(const H of Va){if(H.life<=0)continue;if(H.life-=Y,H.life<=0){H.mesh.visible=!1;continue}H.v.y-=9.5*Y,H.mesh.position.addScaledVector(H.v,Y);const Oe=.06;H.mesh.position.y<Oe&&(H.mesh.position.y=Oe,H.v.y*=-.35,H.v.x*=.6,H.v.z*=.6),H.mesh.rotation.x+=H.spin.x*Y,H.mesh.rotation.y+=H.spin.y*Y,H.mesh.rotation.z+=H.spin.z*Y,H.mesh.scale.setScalar(Math.max(.005,H.mesh.scale.x*(1-Y*.9)))}for(let H=Pr.length-1;H>=0;H--){const Oe=Pr[H];if(Oe.life-=Y,Oe.life<=0){Oe.el.remove(),Pr.splice(H,1);continue}Oe.pos.y+=Oe.vel*Y,Oe.vel=Math.max(.25,Oe.vel-Y*.9);const _t=dl(Oe.pos.x,Oe.pos.y,Oe.pos.z),qt=1-Oe.life/Oe.max,Pn=qt<.16?.55+qt/.16*.6:1.15-Math.min(.15,(qt-.16)*.45);Oe.el.style.transform=`translate(-50%,-50%) translate(${_t.x.toFixed(1)}px,${_t.y.toFixed(1)}px) scale(${Pn.toFixed(3)})`,Oe.el.style.opacity=(qt>.7?xn((1-qt)/.3,0,1):1).toFixed(2)}if(ys<Ir.length&&Ir[ys].done()){const H=ys===Ir.length-1;ys++,eh(),Mn(H?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),ln.goal()}}za=Math.max(0,za-L*3.6),Cr=Math.max(0,Cr-L*2.2),g.style.transform=`scale(${(1+za*.16).toFixed(3)}) rotate(${(Math.sin(Ht*55)*Cr*7).toFixed(2)}deg)`,Fo=Math.max(0,Fo-L*2.5),U.style.transform=`translateX(-50%) scale(${(1+Fo*.07).toFixed(3)})`,Ba>0&&(Ba-=L,I.style.opacity=xn(Ba/.35,0,1).toFixed(2))}return{update:O0,state:()=>({coins:An,seed:Xs[vs].id,houseLevel:nn,feedReady:bi<=0,plots:Tn.map(v=>v.state==="empty"?"empty":`${v.crop.id}:${v.state}:${Math.round(xn(v.state==="growing"?v.t/v.crop.grow:1,0,1)*100)}%`),animals:ai.map(v=>`${v.kind}:${v.timer<=0?"ready":Math.ceil(v.timer)}`),eggs:ir.length,player:[Number(Le.x.toFixed(2)),Number(Le.z.toFixed(2))],stats:ii,goal:ys,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:Ot.state,pantry:{...Mi}})}};function ob(s){const e=new Set;s.background instanceof mn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Di&&e.add(t),t instanceof Aa&&t.skeleton&&e.add(t.skeleton),t instanceof Ia&&e.add(t),"geometry"in t&&t.geometry instanceof Jt&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Li){e.add(n);for(const i of Object.values(n))i instanceof mn&&e.add(i);if(n instanceof En)for(const{value:i}of Object.values(n.uniforms))i instanceof mn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function ab(s,e,t){const n=new Ip;n.background=new ct(11458026);const i=new Un(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(p,g){window.addEventListener(p,y=>{l.isConnected&&!l.hidden&&g(y)},{signal:r.signal})}let f;function h(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(p){console.warn(p)}ob(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const p=new wr(16770493,2.3);p.position.set(4,8,3),n.add(new Ea(15004927,11575703,1.8),p)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:h,failed:!1}}catch(p){throw h(),p}}function cb(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>ab(s,i,n.aspect);let a=o(),c=a;const l=new et;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function h(){const M=!r();c.hud.hidden!==M&&(c.hud.hidden=M,M&&g());const w=c.scene,C=c.camera;t.background=w.background,t.environment=w.environment,t.fog=w.fog,C.getWorldPosition(n.position),C.getWorldQuaternion(n.quaternion),n.up.copy(C.up),(n.fov!==C.fov||n.zoom!==C.zoom||n.near!==C.near||n.far!==C.far)&&(n.fov=C.fov,n.zoom=C.zoom,n.near=C.near,n.far=C.far,n.updateProjectionMatrix())}function p(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function g(){c.keys.clear(),p()}function y(M){g(),c.scene.removeFromParent(),c.hud.remove(),c=M,l.add(c.scene),i.parentElement.append(c.hud),h()}try{y(a)}catch(M){throw a.dispose(),l.removeFromParent(),M}function m(M){if(M===(c!==a))return;const w=c;y(M?o():a),M||w.dispose(),e.parts.get("game")?.value===A&&e.bridge?.refreshSceneTree()}function d(){const M=c;y(o()),M===a&&(a=c),M.dispose(),e.parts.get("game")?.value===A&&e.bridge?.refreshSceneTree()}function b(M,w){if(!w)return c.keys.delete(M);c.keys.has(M)||(c.keys.add(M),c.pressed.add(M))}function _(M,w){const C=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=M*C,c.pointer.dy+=w*C}function x(M){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const w=i.getBoundingClientRect();!w.width||!w.height||(c.pointer.x=(M.clientX-w.left)*2/w.width-1,c.pointer.y=1-(M.clientY-w.top)*2/w.height)}window.addEventListener("summer:walk",M=>{const w=M.detail;if(!w||w.captured===!1)return g();w.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(w.dx)&&Number.isFinite(w.dy)&&_(w.dx,w.dy),!(typeof w.code!="string"||typeof w.down!="boolean")&&w.code!=="KeyN"&&(w.code==="MouseLeft"&&w.down?c.pressed.add("MouseLeft"):b(w.code,w.down))},{signal:f}),window.addEventListener("keydown",M=>{if(!r()||M.defaultPrevented||M.isComposing||M.metaKey||M.ctrlKey||M.altKey)return;const w=M.target===window?document.activeElement:M.target;if(!(w!==i&&w!==document.body&&w!==document.documentElement)){if(M.code==="Tab"||M.code==="Escape")return g();M.repeat||M.code==="KeyN"||(b(M.code,!0),(M.code==="Space"||M.code.startsWith("Arrow"))&&M.preventDefault())}},{signal:f}),window.addEventListener("keyup",M=>b(M.code,!1),{signal:f}),window.addEventListener("pointerdown",M=>{M.target!==i||M.button!==0||!r()||(x(M),b("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",M=>{M.target!==i||!r()||(x(M),_(M.movementX,M.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",M=>{M.button===0&&b("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",g,{signal:f,capture:!0}),window.addEventListener("blur",g,{signal:f}),window.addEventListener("focusin",M=>{M.target!==i&&g()},{signal:f}),window.addEventListener("summer:restart",d,{signal:f}),window.addEventListener("summer:settings",M=>{M.detail?.typing&&g()},{signal:f}),window.addEventListener("summer:scene",M=>{M.detail||g()},{signal:f}),document.addEventListener("visibilitychange",g,{signal:f});const A={collision:!1,testing:()=>c!==a,setMode:m,restart:d,update(M){c.pressed.has("KeyR")&&d(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(M)}catch(w){throw c.failed=!0,w}finally{p()}h()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(M){M.live!==void 0&&a.api.restore?.(M.live),M.test&&(y(o()),M.run!==void 0&&c.api.restore?.(M.run));for(const w of M.held??[])c.keys.add(w);c.pointer.x=M.x??0,c.pointer.y=M.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return A}const{cos:js,sin:Jn,exp:Qr,hypot:Nf}=Math,ia=Xn.smoothstep;function s0(s,e){return Nf((s+14)/24,(e+20)/13)+.027*Jn(s*.45)*js(e*.32)}function lb(s,e){const t=Nf(s,e),n=24*Qr(-(((s-51)/34)**2+((e+68)/28)**2))+27*Qr(-(((s+75)/42)**2+((e+82)/36)**2))+12*Qr(-(((s-74)/36)**2+((e+12)/26)**2))+18*Qr(-(((s+57)/28)**2+((e-14)/42)**2))+9*Qr(-(((s+1)/24)**2+((e+99)/17)**2)),i=Jn(s*.083+e*.017)*js(e*.098)+.54*Jn(s*.21+e*.056)+.31*Jn(e*.17),r=(.22*Jn(s*.31+e*.19)+.11*Jn(e*.4)+ia(t,18,90)*(4.9+2.4*i)+n)*ia(t,1,9),o=2.55*Qr(-((s/11)**2+((e-1)/6.9)**2)),a=s0(s,e),c=2.9*(1-ia(a,.64,1.13)),l=(5.6+.45*i)*(1-ia(a,.12,.86));return(r+o)*ia(a,.91,1.3)-c-l}function ub(s,e){const t=new et;t.name="Valley",s.add(t),s.fog=new tr(13097706,26,167);const n=new wr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new Ea(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=ap,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new Af;function r(ee,S=!0){const _e=i.load("./summer/"+ee+".png");return _e.wrapS=_e.wrapT=os,_e.anisotropy=4,S&&(_e.colorSpace=vn),_e.repeat.set(72,72),_e}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new Ds(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),h=new ct,p=ee=>ee*(.4+.6*Math.abs(ee/180));for(let ee=0;ee<u.count;ee++){const S=p(u.getX(ee)),_e=p(u.getZ(ee)),O=lb(S,_e);u.setXYZ(ee,S,O,_e),l.attributes.uv.setXY(ee,S/360,_e/360);const Fe=.5+.23*Jn(S*.34+Jn(_e*.54))+.22*js(_e*.41+S*.19)+.1*Jn(S*1.6+_e*.83);h.setRGB(.62+.7*Fe,1.13+.32*Fe,.38+.19*Fe),h.multiplyScalar(.95+.13*Jn(S*.19+js(_e*.21))+.12*Jn(_e*.092+S*.14)),h.toArray(f,3*ee)}const g=ee=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(ee)*Math.abs(ee)*256/360/(.2+Math.sqrt(.04+Math.abs(ee)/300)))));function y(ee,S){const _e=g(ee)+g(S)*257,O=(ee-u.getX(_e))/(u.getX(_e+1)-u.getX(_e)),Fe=(S-u.getZ(_e))/(u.getZ(_e+257)-u.getZ(_e));return O+Fe<=1?u.getY(_e)*(1-O-Fe)+u.getY(_e+1)*O+u.getY(_e+257)*Fe:u.getY(_e+258)*(O+Fe-1)+u.getY(_e+1)*(1-Fe)+u.getY(_e+257)*(1-O)}l.setAttribute("color",new on(f,3)),l.computeVertexNormals();const m=new Ln({map:o,roughness:1,vertexColors:!0});m.onBeforeCompile=ee=>{ee.uniforms.reliefMap={value:a},ee.uniforms.rockMap={value:c},ee.vertexShader=`varying vec3 landPos; varying float slope;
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
      `)};const d=new st(l,m);d.receiveShadow=!0,d.name="Meadow",t.add(d);let b=1277;const _=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,x=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],A=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],M=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],w=[[-8,-7,.86],[12,-13,1.2]],C=[];for(let ee=0;ee<135;ee++){const S=_()*Math.PI*2,_e=32+_()*79,O=_e*Jn(S),Fe=_e*js(S);if(s0(O,Fe)<1.15||Math.abs(O)<14&&Fe<0)continue;const He=O>13&&Fe<0||O<-47?A:x;ee<58?He.push([O,Fe,3+_()*6]):M.push([O,Fe,.5+_()*2.6]),ee%4===0&&w.push([O+2,Fe+1,1.2+_()])}for(const ee of[.41,1.72,2.35,3.81,5.74])for(let S=0;S<12;S++){const _e=ee+_()*.115;C.push([-14+23.4*js(_e),-20+12.6*Jn(_e),.4+_()*.67])}const T=Array.from({length:8},(ee,S)=>[js(S*Math.PI/8),Jn(S*Math.PI/8)]);function E(ee,S,_e){const O=ee==="rock_c",Fe=ee==="broad_a",He=_e.max.y-_e.min.y,R=_e.getCenter(new z),we=new Sn,B=[],ce=new z;for(const Ie of S){if(Ie.material.alphaTest)continue;const ye=Ie.geometry.attributes.position;for(let Ye=0;Ye<ye.count;Ye++)ce.fromBufferAttribute(ye,Ye).applyMatrix4(Ie.matrixWorld),!O&&ce.y<=_e.min.y+.125*He&&we.expandByPoint(ce),(O||ce.y<=_e.min.y+He*(Fe?.36:.155))&&B.push(ce.clone())}we.isEmpty()?R.y=_e.min.y:(we.getCenter(R),R.y=we.min.y);const de=T.map(([Ie,ye])=>{let Ye=1/0,ne=-1/0;for(const P of B){const J=P.x-R.x,le=P.z-R.z;if(!O&&!Fe&&J*J+le*le>(.05*He)**2)continue;const Ee=J*Ie+le*ye;Ye=Math.min(Ye,Ee),ne=Math.max(ne,Ee)}const D=He*.016;return[Ie,ye,Math.min(Ye,-D),Math.max(ne,D)]});return{center:R,outline:de}}const U=new Map,I=(ee,S)=>ee*256+S,N=6;function k(ee){const{x:S,z:_e,r:O}=ee,Fe=O+5;for(let He=Math.floor((S-Fe)/N);He<=Math.floor((S+Fe)/N);He++)for(let R=Math.floor((_e-Fe)/N);R<=Math.floor((_e+Fe)/N);R++){const we=I(He,R),B=U.get(we);B?B.push(ee):U.set(we,[ee])}}const W=(ee,S)=>U.get(I(Math.floor(ee/N),Math.floor(S/N)));function G(ee,S,_e=-1/0,O){const Fe=W(ee,S);if(!Fe)return!1;for(const He of Fe){if(_e>=He.top)continue;const R=ee-He.x,we=S-He.z;if(R*R+we*we>(He.r+.28)**2)continue;let B=!0;for(const[ce,de,Ie,ye]of He.planes){const Ye=R*ce+we*de;if(Ye<Ie-.28||Ye>ye+.28){B=!1;break}}if(B)return!0}return!1}function $(ee,S,_e,O,Fe=!1){const He=W(ee,S);if(!He)return!0;for(const{x:R,z:we,r:B}of He){const ce=R-ee,de=we-S;if(Fe){if(ce*ce+de*de<(B+.75)**2)return!1}else if(Math.abs(ce*O-de*_e)<3.2+B&&Math.abs(ce*_e+de*O-.4)<3.1+B)return!1}return!0}const j=[],ie=new z,ue=[];function me(ee){if(!(ie.distanceToSquared(ee)<4)){ie.copy(ee);for(const S of ue)S()}}const Re=new t0;let ke=!1;const se=new Set;function ge(ee,S){const _e=S.map(()=>_()*Math.PI*2);Re.load("./summer/"+ee+".glb",({scene:O})=>{O.updateMatrixWorld(!0);const Fe=[],He=[],R=new Sn;if(O.traverse(ne=>{if(!(ne instanceof st))return;const D=ne.material;if(ke){ne.geometry.dispose(),D.map?.dispose(),D.dispose();return}if(se.add(D),ne.parent?.name==="lod1"||ne.name==="lod1"){He.push(ne);return}Fe.push(ne),R.expandByObject(ne)}),ke||R.isEmpty())return;const we=E(ee,Fe,R),B=S.map(([ne,D,P],J)=>{const le=P/(R.max.y-R.min.y),Ee=_e[J],Me=Jn(Ee),ze=js(Ee),Be=ee==="rock_c",ve=ee==="cattails",Ve=y(ne,D)-P*(Be?.43:ve?.083:.038),K=new tn;if(K.scale.setScalar(le),K.rotation.y=Ee,K.position.set(ne,Ve-we.center.y*le,D),K.translateX(-we.center.x*le),K.translateZ(-we.center.z*le),K.updateMatrix(),!ve){const fe=we.outline.map(([Ce,Ne,qe,X])=>[Ce*ze+Ne*Me,Ne*ze-Ce*Me,qe*le,X*le]),V=Ce=>Math.max(-fe[Ce][2],fe[Ce][3]),Q=Nf(V(0),V(4)),re=Ve+(R.max.y-we.center.y)*le;if(k({x:ne,z:D,r:Q,top:re,planes:fe}),Be||ee==="broad_a"||ee==="fir_c"){const Ce=Q+.42;j.push(new Sn(new z(ne-Ce,Ve-.42,D-Ce),new z(ne+Ce,re+.42,D+Ce)))}}return K.matrix}),ce=new ht,de=new Uint8Array(S.length);function Ie(ne,D){const P=ne.material;P.alphaTest&&(P.alphaTest=.65,P.alphaToCoverage=!1,P.color.setRGB(.46,.66,.31),P.metalness=0,P.roughness=1);const J=new Di(ne.geometry,P,S.length);return J.name=ee,J.castShadow=J.receiveShadow=!0,t.add(J),()=>{J.count=0;for(let le=0;le<B.length;le++)de[le]===D&&J.setMatrixAt(J.count++,ce.multiplyMatrices(B[le],ne.matrixWorld));J.visible=J.count>0,J.instanceMatrix.needsUpdate=!0,J.computeBoundingSphere()}}const ye=[...Fe.map(ne=>Ie(ne,0)),...He.map(ne=>Ie(ne,1))];function Ye(ne=!1){let D=ne;if(He.length)for(let P=0;P<S.length;P++){const[J,le,Ee]=S[P],Me=Xn.clamp(Ee*6,24,46)+(de[P]?-3:3),ze=(J-ie.x)**2+(le-ie.z)**2>Me*Me?1:0;ze!==de[P]&&(de[P]=ze,D=!0)}if(D)for(const P of ye)P()}Ye(!0),He.length&&ue.push(Ye),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return ge("broad_a",x),ge("fir_c",A),ge("rock_c",M),ge("bush_a",w),ge("cattails",C),{ground:y,blocks:G,clearSite:$,avoidance:j,update:me,dispose(){ke=!0,s.remove(t),n.shadow.dispose(),t.traverse(ee=>{ee instanceof st&&ee.geometry.dispose(),ee instanceof Di&&ee.dispose()});for(const ee of se){for(const S of Object.values(ee))S instanceof mn&&S.dispose();ee.dispose()}for(const ee of[m,o,a,c])ee.dispose()}}}function fb(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new vf(e,256,256,Gc);t.wrapS=t.wrapT=os,t.magFilter=t.minFilter=oi,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let h=i-o,p=r-a;h=h*h*(3-2*h),p=p*p*(3-2*p);const g=e[c+u]+h*(e[l+u]-e[c+u]),y=e[c+f]+h*(e[l+f]-e[c+f]);return(g+p*(y-g))/127.5-1}return{tile:t,noise:n}}function hb(s){const n=new Jt,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let h=0;h<896;h++){const p=h*Math.PI*2/896,g=a(p),y=-o(p),m=.86+.14*o(p*3)-c(a(5*p-.42+.46*a(p*9)))*.38,d=1+.21*a(7*p-.6)+.14*a(18*p);for(let b=0;b<=82;b++){const _=175+3.55*b,x=g*_,A=y*_,M=x+s(x*.014,A*.014)*11,w=A+s(A*.011,x*.011)*14;let C=0;for(let G=0,$=.016,j=1;G<5;G++,$*=2.14,j*=.48)C+=(.39-c(s(M*$+3.6*G,w*$+37)))*j;const T=36*d*f(-(((_-246)/45)**2)),E=122*m*f(-(((_-368)/61)**2)),U=u(1,b/10),I=(l(T,E)*(1+C*.41)+C*14)*U-8*(1-U)-48*l(0,1-b*.5),N=h*83+b;if(i[N*3]=x,i[N*3+1]=I,i[N*3+2]=A,b===82)continue;const k=(h+1)%896*83+b,W=(h*82+b)*6;r[W]=N,r[W+1]=k,r[W+2]=k+1,r[W+3]=k+1,r[W+4]=N+1,r[W+5]=N}}return n.setAttribute("position",new on(i,3)),n.setIndex(new on(r,1)),n.computeVertexNormals(),n}const db=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,r0=`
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
`,pb=r0+`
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
`,mb=r0+`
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
`;function gb(s){const{tile:e,noise:t}=fb(),n={value:0};function i(a){return new En({uniforms:{field:{value:e},time:n},vertexShader:db,fragmentShader:a})}const r=new st(new Ao(900,36,18),i(pb));r.material.side=Qn,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new st(hb(t),i(mb));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const gr=-.75;function xb(s,e,t){const n=new Un,i=new nr(640,384,{type:e.extensions.has("EXT_color_buffer_float")?Eo:as}),r=new ht,o={value:0},a={value:new z(0,0,-100)},c={value:0},l=new En({uniforms:{glitterTint:{value:new ct(16777215)},lakeTint:{value:new ct(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:gi,forceSinglePass:!0,vertexShader:`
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
    `}),u=new st(new Ds(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,gr,-20),s.add(u);const f=vb(s,o,a),h=new z;let p=!1,g=-1;const y=new ht,m=new z,d=new z,b=new ht,_=new Sn().setFromObject(u),x=new ht,A=new Ys,M=new kt,w=new kt,C=new z,T=new z(0,1,0),E=new Wc;let U=-1/0;function I(N){o.value=N,t.updateWorldMatrix(!0,!1);const k=h.x,W=h.z;h.setFromMatrixPosition(t.matrixWorld);const G=Math.max(.001,N-g),$=Math.hypot(h.x-k,h.z-W)/G,j=gr-h.y,ie=u.visible&&Math.abs(h.x+14)<28&&Math.abs(h.z+20)<17,ue=ie&&j>0;ie&&p!==ue&&g>=0&&$<30&&a.value.set(h.x,h.z,N);const me=ie&&j>-.56&&j<.7&&$<30;if(c.value=Xn.damp(c.value,me?Math.min($*.42,1):0,4,G),g=N,p=ue,f.update(ue?j:0),!u.visible||ue){U=-1/0;return}const Re=t.matrixWorld,ke=t.projectionMatrix;if(N>=U&&!e.shadowMap.needsUpdate&&x.equals(ke)){const _e=N-U;if(_e<.2&&y.equals(Re)||_e<1/30-.001&&h.distanceToSquared(m)<1&&C.setFromMatrixColumn(Re,2).dot(d)>.993)return}if(E.setFromProjectionMatrix(b.multiplyMatrices(ke,t.matrixWorldInverse)),!E.intersectsBox(_))return;n.position.copy(h),n.position.y=2*gr-n.position.y,n.up.setFromMatrixColumn(Re,1).reflect(T).negate(),C.setFromMatrixColumn(Re,2).negate().reflect(T),n.lookAt(C.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(ke),A.set(T,-gr).applyMatrix4(n.matrixWorldInverse),M.set(A.normal.x,A.normal.y,A.normal.z,A.constant),w.set(Math.sign(M.x),Math.sign(M.y),1,1).applyMatrix4(t.projectionMatrixInverse);const se=M.dot(w);if(se<=1e-4)return;M.multiplyScalar(2/se);const ge=n.projectionMatrix.elements;ge[2]=M.x,ge[6]=M.y,ge[10]=M.z+1,ge[14]=M.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const ee=e.getRenderTarget(),S=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),y.copy(Re),x.copy(ke),m.copy(h),d.setFromMatrixColumn(Re,2),r.multiplyMatrices(ke,n.matrixWorldInverse),U=N}finally{e.setRenderTarget(ee),e.shadowMap.autoUpdate=S,u.visible=!0}}return{level:gr,update:I,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function vb(s,e,t){const n=new et;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:gr}},transparent:!0,depthWrite:!1,blending:xa},o=new tr(1669245,.2,20);o.name="Water";const a=new ct(1669245),c=new ct(405582);let l=null;const u=new En({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `}),p=new Di(new Ii(.48,1.05,10,12,1,!0),h,48);let g=145;const y=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,m=new ht;for(let M=0;M<p.count;M++){const w=y()*Math.PI*2,C=Math.sqrt(y()),T=.25+y()*1.25;p.setMatrixAt(M,m.makeScale(T,1,T).setPosition(-15+22*C*Math.cos(w),gr-5,-23+12*C*Math.sin(w)))}p.frustumCulled=!1,n.add(p);const d=new Jt,b=new Float32Array(720*3);for(let M=0;M<b.length;M++)b[M]=y();d.setAttribute("position",new on(b,3));const _=new En({...r,vertexShader:`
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
    `}),x=new bf(d,_);x.frustumCulled=!1,n.add(x);function A(M){if(M<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,M/7.2)),o.far=Math.max(10,20-M*1.65),n.visible=!0;const w=s.getObjectByName("Meadow");w instanceof st?(f||(f=new st(w.geometry,u),n.add(f)),f.geometry=w.geometry,f.visible=w.visible):f&&(f.visible=!1)}return{update:A,dispose(){A(0),n.removeFromParent(),p.dispose(),p.geometry.dispose(),d.dispose();for(const M of[u,h,_])M.dispose()}}}const So=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},jd={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},_b=Xn.clamp,Kd=s=>s.toFixed(2)+"s";function yb(s,e,t,n,i,r){const o=new et;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new Ca(.24),c=new Pa(.95,1,48).rotateX(-Math.PI/2),l=new _n({color:16772523,toneMapped:!1}),u=new _n({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:gi}),f=document.createElement("canvas");f.width=f.height=64;const h=f.getContext("2d"),p=h.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,245,187,.95)"),p.addColorStop(.27,"rgba(255,188,88,.63)"),p.addColorStop(1,"rgba(255,145,40,0)"),h.fillStyle=p,h.fillRect(0,0,64,64);const g=new Ku(f);g.colorSpace=vn;const y=new Dp({map:g,depthWrite:!1,blending:xa,toneMapped:!1}),m=[1,.52].map(ce=>{const de=new et,Ie=new st(a,l);Ie.scale.set(ce,ce*1.48,ce);const ye=new mg(y),Ye=new st(c,u);return Ye.position.y=.07,Ye.visible=ce===1,de.add(Ie,ye,Ye),de.visible=!1,o.add(de),{beacon:de,jewel:Ie,glow:ye,ring:Ye,size:ce}}),d=new st(a,l);d.scale.set(.7,1.15,.7),d.visible=!1,o.add(d);const b=new Di(a,l,14),_=new tn;b.frustumCulled=!1,b.visible=!1,o.add(b);let x=1;function A(ce){if(b.visible){if(x+=ce,x>=.64){b.visible=!1;return}for(let de=0;de<b.count;de++){const Ie=de*2.4,ye=(.36+2.2*x)*(.86+.26*Math.sin(de));_.position.set(Math.cos(Ie)*ye,.85+x*(3.4+Math.sin(de*5))-7*x*x,Math.sin(Ie)*ye),_.rotation.set(x*5,Ie,x*3),_.scale.setScalar((.64-x)*.46),_.updateMatrix(),b.setMatrixAt(de,_.matrix)}b.instanceMatrix.needsUpdate=!0}}const M=document.createElement("div");M.hidden=!0,M.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(M);function w(ce,de="#ffe3a4"){M.hidden!==!ce&&(M.hidden=!ce),M.textContent!==ce&&(M.textContent=ce),M.dataset.accent!==de&&(M.dataset.accent=de,M.style.color=de)}let C="ready",T="sprint",E=!0,U=34,I=U,N=0,k=0,W=0,G=0,$=0,j=!1,ie=0,ue=!1,me=0;const Re=()=>"summer.rowing.v1."+T;function ke(){try{const ce=Number(So.getItem(Re()));ie=ce>0&&ce<=120?ce:0}catch{ie=0}}ke();function se(){C==="rowing"&&i?.finishChallenge(),C="ready",I=U,k=N=G=W=$=me=0,j=ue=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),m.forEach(ce=>{ce.beacon.visible=!1}),b.visible=d.visible=!1,M.hidden=!0}function ge(ce){const de=ce&&typeof ce=="object"?ce:void 0,Ie=de?.route==="slalom"||de?.route==="circuit"?de.route:"sprint",ye=de?.seconds,Ye=typeof ye=="number"&&Number.isFinite(ye)?_b(ye,3,120):34;(T!==Ie||E!==(ce!==!1))&&(T=Ie,E=ce!==!1,se(),ke()),Ye!==U&&(I=Math.max(0,I+Ye-U),U=Ye)}function ee(){C="rowing",e.setAttribute("data-rowing",""),k=N=W=0,I=U,n.setSparkBoost(0),i?.startChallenge()}function S(ce){const de=r?.location();return E&&!!de&&n.available()&&!n.isAboard()&&!n.canBoard(ce)&&ce.y>=t-.3&&ce.distanceToSquared(de)<=3.5**2}function _e(ce){return C==="rowing"||!S(ce)?!1:(ee(),$=3,!0)}function O(ce){if(C=ce,e.removeAttribute("data-rowing"),G=6,i?.finishChallenge(),j=ce==="success"&&N>0&&(!ie||N<ie),j){ie=N;try{So.setItem(Re(),String(ie))}catch{}}ce==="timeout"&&n.setSparkBoost(0)}const Fe=new AbortController,{signal:He}=Fe;function R(){if(!(!E||!n.available()||!n.isAboard())){if(!n.relaunch()){me=2;return}se()}}window.addEventListener("summer:restart",se,{signal:He}),window.addEventListener("keydown",ce=>{ce.code!=="KeyR"||ce.repeat||ce.isComposing||ce.ctrlKey||ce.altKey||ce.metaKey||ce.defaultPrevented||ce.target instanceof HTMLElement&&ce.target.matches("input,textarea,[contenteditable=true]")||R()},{signal:He}),window.addEventListener("summer:walk",ce=>{const de=ce.detail;de?.code==="KeyR"&&de.down&&de.captured!==!1&&R()},{signal:He});function we(ce,de,Ie,ye,Ye){if(ge(Ye),!E)return;const ne=n.isAboard(),D=n.available()&&!document.hidden;ne&&!ue&&($=4),e.hasAttribute("data-rowing")!==(C==="rowing")&&e.toggleAttribute("data-rowing",C==="rowing"),ue=ne,C==="rowing"&&i?.syncChallenge?.(1-I/U);const P=!!Ye&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),J=D?de:0,le=D&&S(ye),Ee=r?.location(),Me=!ne&&(C==="rowing"||P),ze=Me||!Ee;d.visible=!ne&&!n.canBoard(ye)&&(Me||D&&(!!Ee||ye.z<-3)),d.visible&&(ze?d.position.fromArray(n.state().position):d.position.copy(Ee),d.position.y+=(ze?1.36:2.15)+.12*Math.sin(ce*3),d.rotation.y=ce*2);const Be=jd[T],ve=Be[k];if($=Math.max(0,$-J),me=Math.max(0,me-J),W=Math.max(0,W-J),C==="rowing"&&(I=Math.max(0,I-J),k>0&&(N+=J),I||O("timeout")),D&&ne&&ve&&(C==="ready"||C==="rowing")&&Math.hypot(ye.x-ve[0],ye.z-ve[1])<1.55){C==="ready"&&ee(),k++,W=.75,n.setSparkBoost(Math.min(k,4)*.75);const Ve=k===Be.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:k,final:Ve}})),b.position.set(ve[0],t,ve[1]),b.visible=!0,x=0,Ve&&O("success")}if(A(de),m.forEach(({beacon:Ve,jewel:K,glow:fe,ring:V,size:Q},re)=>{const Ce=Be[k+re];if(Ve.visible=!!Ce&&(C==="ready"&&(ne||P)||C==="rowing"),!Ve.visible)return;Ve.position.set(Ce[0],t,Ce[1]);const Ne=Math.sin(ce*4+re*1.5);K.position.y=fe.position.y=1.12+.16*Ne,K.rotation.set(.23*Math.sin(ce),ce*2,0),fe.scale.setScalar((2.3+.25*Ne)*Q),V.scale.setScalar(1.39+.13*Ne)}),!D){M.hidden=!0;return}if(me)return w("Clear the launch spot to retry","#ffc1a5");if(C==="success"||C==="timeout")if(G-=de,G<=0)se();else{const Ve=ne?"   ·   R to retry":le?"   ·   E to retry":"";return C==="timeout"?w("Time’s up"+Ve,"#ffc1a5"):w((j?"Personal best   ":"Finished   ")+Kd(N)+Ve,"#baffcf")}if(C==="rowing"){let Ve="";if(!ne)Ve=n.canBoard(ye)?"":"Reach the boat";else{const[K,fe]=Be[k],V=n.state().heading,Q=Math.atan2(ye.x-K,ye.z-fe)-V,re=Math.atan2(Math.sin(Q),Math.cos(Q));Ve=Math.abs(re)>.51?re>0?"← Left":"Right →":W?"Boost":""}return w([k+" / "+Be.length,Math.ceil(I)+"s",Ve].filter(Boolean).join("   ·   "),I<=6?"#ffc1a5":"#ffe3a4")}if(le)return w("E   ·   Start the rowing challenge");if(ne&&$)return w("Row through the gold spark"+(ie?"   ·   Best "+Kd(ie):""));w("")}function B(){return{phase:C,route:T,seconds:U,remaining:I,elapsed:N,collected:k,feedback:W,resultTime:G,showIntro:$,wasAboard:ue,record:j}}return{collision:!1,talk:_e,update:we,reset:se,snapshot:B,state:()=>({phase:C,route:T,enabled:E,collected:k,total:jd[T].length,remaining:I,elapsed:N,best:ie}),restore(ce){C=ce.phase,T=ce.route??"sprint",U=ce.seconds??34,I=ce.remaining??U,N=ce.elapsed??0,k=ce.collected,W=ce.feedback,G=ce.resultTime,$=ce.showIntro,ue=ce.wasAboard??n.isAboard(),j=ce.record??!1,ke(),b.visible=d.visible=!1,m.forEach(de=>{de.beacon.visible=!1}),e.toggleAttribute("data-rowing",C==="rowing"),C==="rowing"?(i?.syncChallenge?.(1-I/U),n.setSparkBoost(Math.min(k,4)*.75)):i?.finishChallenge()},dispose(){Fe.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),M.remove(),b.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),y.dispose(),g.dispose()}}}const Uf={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},nu=["base","walls","wood","roof"],Mb=new Af;function bb(s){const[e,t,n]=Uf[s],i=new kt(1,1,1,0),r=new ct(t);let o=2;function a(u){const f=Mb.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=vn),f.wrapS=f.wrapT=os,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const $d=new Map;function Ta(s){const e=$d.get(s)??bb(s);return $d.set(s,e),e}function wb(s,e=16777215){const t=Ta(s),n=new Ln({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new Ke(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Ct.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const Uc={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function Sb(){Uc.cottage.forEach(Ta);const s=setTimeout(()=>Object.keys(Uf).forEach(Ta),1200);return()=>clearTimeout(s)}const iu=new WeakMap;function Eb(s,e="cottage",t,n){const r=(Object.hasOwn(Uc,e)?Uc[e]:Uc.cottage).map((c,l)=>{const u=t?.[nu[l]];return Ta(u&&Object.hasOwn(Uf,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=iu.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new ct)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[nu[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new kt(c.roughness,c.metal,c.relief,u))}),!iu.has(s)&&(iu.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";nu.forEach((h,p)=>{l+=`uniform sampler2D base${p}, relief${p};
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
      `)})}const sa=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function Tb(s,e,t,n,i){const r=new et;r.name="Rowboat";const o=new z(1.9,e,-12.6),a=1.25;for(let K=0;K<10&&!ye(o.x,o.z,a,!0);K++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=Ta("planks"),u=new Ln({map:c,color:2262916,roughness:.7}),f=new Ln({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),h=new Ln({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),p=new Ln({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),g=new Ln({color:"#e1cc9b",map:c,roughness:.75}),y=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],m=[];for(const[K,fe,V,Q]of y)for(const[re,Ce]of sa)m.push(re*K,V+Q*(Math.abs(Ce)/1.86)**2,Ce*fe);const d=new Jt,b=[],_=[],x=sa.length,A=[0];for(let K=0;K<x;K++){const[fe,V]=sa[K],[Q,re]=sa[(K+1)%x];A.push(A[K]+Math.hypot(Q-fe,re-V))}const M=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[K,fe]of[0,0,4,0,1,1,1,2].entries()){const V=b.length;for(let Q=0;Q<x;Q++){const re=K*x+Q,Ce=K*x+(Q+1)%x;b.push(re,re+x,Ce+x,re,Ce+x,Ce);const Ne=4*A[Q]/A[x],qe=4*A[Q+1]/A[x],X=M[K],Pe=M[K+1];_.push(Ne,X,Ne,Pe,qe,Pe,Ne,X,qe,Pe,qe,X)}d.addGroup(V,b.length-V,fe)}for(const[K,fe,V]of[[0,-.3,0],[y.length-1,.105,3]]){const Q=m.length/3;m.push(0,fe,0);const re=b.length;for(let Ce=0;Ce<x;Ce++){const Ne=K*x+Ce,qe=K*x+(Ce+1)%x;K===0?b.push(Q,Ne,qe):b.push(Q,qe,Ne)}for(const Ce of b.slice(re))_.push(m[3*Ce+2]/1.9,m[3*Ce]/.42);d.addGroup(re,b.length-re,V)}d.setAttribute("position",new zt(m,3)),d.setIndex(b),d.computeVertexNormals();const w=d.toNonIndexed();w.setAttribute("uv",new zt(_,2));const C=[u,f,h,p,g],T=new st(w,C);T.name="Painted hull",r.add(T);const E=[];function U(K,fe,V,Q,re,Ce,Ne,qe=r){const X=new Ns(re,Ce,Ne),{position:Pe,normal:pe,uv:Ae}=X.attributes,Ge=re>Ne;for(let ot=0;ot<Pe.count;ot++){const bt=Ge?Pe.getX(ot):Pe.getZ(ot),Vt=Ge?Pe.getZ(ot):Pe.getX(ot),Rt=Pe.getY(ot),gt=Math.abs(Ge?pe.getX(ot):pe.getZ(ot))>.5,Dt=Math.abs(pe.getY(ot))<.5;Ae.setXY(ot,(gt?Vt:bt)/1.8+fe*1.7+Q*.48,(Dt?Rt+Vt:Vt)/.37+fe*2.1+Q*.65)}E.push(X);const We=new st(X,K);We.position.set(fe,V,Q),qe.add(We)}for(const[K,fe,V]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])U(h,0,.245,K,fe,.045,V*.65),U(p,0,.3,K,fe,.074,V);for(const[K,fe]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])U(f,K,.12,-.015,.148,.033,fe);const I=new jc;I.moveTo(.68,-.027),I.lineTo(.91,-.081),I.quadraticCurveTo(1.35,-.13,1.43,-.089),I.quadraticCurveTo(1.48,0,1.43,.089),I.quadraticCurveTo(1.35,.13,.91,.081),I.lineTo(.68,.027),I.closePath();const N=new Ra(I,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),k=new Ii(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const K of[N,k]){const{position:fe,uv:V}=K.attributes;for(let Q=0;Q<fe.count;Q++)V.setXY(Q,fe.getX(Q)/1.8+.22,K===k?V.getX(Q)*.32:fe.getZ(Q)/.37+.25)}const W=[-1,1].map(K=>{const fe=new et;fe.name="Oar",fe.rotation.order="YXZ";const V=new st(k,h);return V.position.x=.12,fe.add(V,new st(N,f)),r.add(fe),U(h,K*.755,.451,.09,.087,.052,.17),{pivot:fe,side:K}}),G=new AbortController,{signal:$}=G,j=document.createElement("div");j.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",j.hidden=!0,t.append(j),s.add(r);let ie="";function ue(K){if(K!==ie&&(ie=K,j.hidden=!K,!!K)){j.style.bottom=me?"10px":"54px",j.replaceChildren();for(const fe of K.split("|")){const[V,Q]=fe.split(":"),re=document.createElement("kbd");re.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",j.childNodes.length&&(re.style.marginLeft="12px"),re.textContent=V,j.append(re,Q)}}}let me=!1,Re=0,ke=0,se=0,ge=0,ee=0,S=!1,_e=!1,O=!1,Fe=!1,He=0,R=0;const we=()=>S&&!_e&&!O&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",K=>{const fe=K.detail;_e=!!fe?.underwater,O=!!fe?.flying},{signal:$});function B(K){return!me&&!O&&!_e&&Math.hypot(K.x-r.position.x,K.z-r.position.z)<=2.85&&Math.abs(K.y-e)<1.65}function ce(K,fe){const V=K-r.position.x,Q=fe-r.position.z;if(V*V+Q*Q>5)return!1;const re=Math.cos(r.rotation.y),Ce=Math.sin(r.rotation.y),Ne=V*re-Q*Ce,qe=V*Ce+Q*re,X=qe-Xn.clamp(qe,-1.02,.72);return Ne*Ne+X*X<1.07*1.07}const de=new z;function Ie(K){if(!me)return!1;let fe=!1,V=!1;e:for(let Q=1.32;Q<2.85;Q+=.24)for(let re=0;re<18;re++){const Ce=r.rotation.y+re*Math.PI/9,Ne=r.position.x+Math.cos(Ce)*Q,qe=r.position.z-Math.sin(Ce)*Q,X=n(Ne,qe);if(!(ce(Ne,qe)||X>e+1.1||i(Ne,qe,Math.max(X,e-1.3),1.62))){if(X>=e){K.set(Ne,X,qe),V=!0;break e}fe||(de.set(Ne,Math.max(X,e-1.3),qe),fe=!0)}}return!V&&!fe?!1:(V||K.copy(de),me=!1,t.removeAttribute("data-riding"),Re=ke=ge=ee=0,!0)}function ye(K,fe,V,Q=!1){const re=Math.sin(V),Ce=Math.cos(V);for(const[Ne,qe]of sa){const X=K+.8*(Ne*Ce+qe*re),Pe=fe+.8*(qe*Ce-Ne*re);if(n(X,Pe)>=e-.23||!Q&&i(X,Pe,e-.3,1.6))return!1}return!0}function Ye(K){const{position:fe,interact:V,throttle:Q,steer:re,dt:Ce}=K;if(S=K.active,Fe=B(fe),V&&we()){if(Fe)me=!0,t.setAttribute("data-riding","");else if(me){if(Ie(fe))return;He=2}}if(me){if(we()){ee=re,ge=Xn.damp(ge,Math.max(Math.abs(Q),Math.abs(re)*.7),6,Ce);const Ne=(5.4+.55*ke)*ge,qe=se;se+=Ce*(Q<0?-1:1)*Ne;const X=re?Math.PI:2*Math.PI;ge>.28&&Math.floor(qe/X)!==Math.floor(se/X)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:ge})),Re=Xn.damp(Re,Q*(Q<0?2.05:3.8+ke),2.2,Ce);const Pe=r.rotation.y-re*(1.1+Math.abs(Re)*.14)*Ce,pe=r.position.x-Math.sin(Pe)*Re*Ce,Ae=r.position.z-Math.cos(Pe)*Re*Ce;(Math.abs(Re)>.002||re)&&(ye(pe,Ae,Pe)?(r.position.x=pe,r.position.z=Ae,r.rotation.y=Pe,R=0):(Q>0&&(R=1.25),Re=0,re&&ye(r.position.x,r.position.z,Pe)&&(r.rotation.y=Pe)))}else Re=ee=ge=0;return He=Math.max(0,He-Ce),R=Math.max(0,R-Ce),fe.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const ne=new Pa(.84,1,18).rotateX(-Math.PI/2),D=new _n({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),P=new Di(ne,D,40);P.frustumCulled=!1,P.count=0,s.add(P);const J=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),le=new tn;let Ee=0,Me=0,ze=0;function Be(K){const fe=Xn.clamp(K-ze,0,.1);if(ze=K,me&&ge>.15&&K-Me>.064){Me=K;const Q=Math.sin(r.rotation.y),re=Math.cos(r.rotation.y);for(const{pivot:Ce,side:Ne}of W){const qe=Ce.rotation.z<-.29,X=Ne*(qe?1.94:.61),Pe=qe?-.32*Math.sin(se):1.3,pe=J[Ee++%J.length];pe.x=r.position.x+X*re+Pe*Q,pe.z=r.position.z-X*Q+Pe*re,pe.dx=re*Ne*.38+Q*Re*.12,pe.dz=-Q*Ne*.38+re*Re*.12,pe.age=0}}let V=0;for(const Q of J){if(Q.age>=1.2)continue;Q.age+=fe;const re=Math.min(1,Q.age/1.2);le.position.set(Q.x+Q.dx*re,e+.045,Q.z+Q.dz*re),le.scale.setScalar((.055+re*.72)*(1-re)),le.updateMatrix(),P.setMatrixAt(V++,le.matrix)}P.count=V,P.visible=V>0,V&&(P.instanceMatrix.needsUpdate=!0)}function ve(){me=Fe=!1,r.position.copy(o),r.rotation.y=a,Re=ke=ge=se=ee=He=R=0;for(const K of J)K.age=2;P.count=0,P.visible=!1,t.removeAttribute("data-riding"),ue("")}function Ve(){if(!me||!we())return!1;const K=Math.sin(a),fe=Math.cos(a);for(let V=0;V<=8;V++){const Q=o.x-V*.45*K,re=o.z-V*.45*fe;if(ye(Q,re,a))return ve(),r.position.set(Q,e,re),me=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",ve,{signal:$}),{control:Ye,canBoard:B,disembark:Ie,reset:ve,available:we,relaunch:Ve,blocks:(K,fe,V=e,Q=1.62)=>!me&&V+Q>e-.49&&V<e+.58&&ce(K,fe),isAboard:()=>me,setSparkBoost(K){ke=K},snapshot:()=>({aboard:me,position:r.position.clone(),heading:r.rotation.y,speed:Re,stroke:se,effort:ge,steer:ee,sparkBoost:ke,underwater:_e,flying:O}),restore(K){for(const fe of J)fe.age=2;P.count=0,P.visible=!1,He=R=0,r.position.copy(K.position),r.rotation.y=K.heading,t.toggleAttribute("data-riding",K.aboard),{aboard:me,speed:Re,stroke:se,effort:ge,steer:ee,sparkBoost:ke=0,underwater:_e=!1,flying:O=!1}=K},state:()=>({aboard:me,position:r.position.toArray(),heading:r.rotation.y}),update(K,fe=!1){t.hasAttribute("data-riding")!==me&&t.toggleAttribute("data-riding",me),we()?ue(me?He?"S:Back into open water":R?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(fe||t.clientWidth<410?"":"|Tab:Chat"):Fe?"E:Board rowboat":""):ue(""),r.position.y=e+.025*Math.sin(K*1.35),r.rotation.x=.017*Math.sin(K*1.1+.4),r.rotation.z=.024*Math.sin(K*1.48)-(me?ee*ge*.022:0);for(const{pivot:V,side:Q}of W)if(me){const re=se+(Q*ee>0?Math.PI:0);V.position.set(Q*.766,.47,.09),V.rotation.y=(Q<0?Math.PI:0)+Q*Math.sin(re)*ge*.58,V.rotation.z=-.14-Math.cos(re)*ge*.3}else V.position.set(Q*.415,.378,.61),V.rotation.y=Math.PI/2,V.rotation.z=0;Be(K)},dispose(){G.abort(),t.removeAttribute("data-riding"),s.remove(r,P),ne.dispose(),D.dispose(),P.dispose(),d.dispose(),j.remove(),w.dispose();for(const K of E)K.dispose();N.dispose(),k.dispose();for(const K of C)K.dispose()}}}const Ab=`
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
`;function Cb(s,e){const t={value:0},n=new En({vertexShader:Ab,fragmentShader:Rb,side:gi,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,h=r()*2*Math.PI,p=Math.cos(h)*f,g=Math.sin(h)*f,y=r(),m=2+Math.floor(r()*6);for(let d=0;d<m;d++){const b=p+r()-.5,_=g+r()-.5,x=e(b,_);x<-.15||Math.hypot(e(b+.2,_)-x,e(b,_+.2)-x)>.095||o.push(b,x-.06,_,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?y:r())}}const a=new _1;a.setAttribute("position",new zt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new L1(new Float32Array(o),8);a.setAttribute("root",new Mr(c,4,0)),a.setAttribute("tilt",new Mr(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new qi(new z,35);const l=new st(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const Ec=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],Pb=`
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
`;function Ib(s,e){const t=e.parentElement,n=new AbortController,i=new kt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function h(A,M,w){const C=s.getObjectByName(A);if(!(C instanceof st)||r.has(C))return;const T=C.material;if(!(T instanceof En))return;const E=T.fragmentShader,U="#include <colorspace_fragment>";if(!E.includes(w)||!E.includes(U))return;T.uniforms.summerSky={value:i};const I=`uniform vec4 summerSky;
`+E.replace(U,M+`
`+U);T.fragmentShader=I,T.needsUpdate=!0,r.set(C,()=>{T.fragmentShader===I&&(T.fragmentShader=E,delete T.uniforms.summerSky,T.needsUpdate=!0)})}function p(){for(const[A,M]of r)A.parent||(M(),r.delete(A));h("Clouds",Pb,"float cover = smoothstep"),h("High country",Lb,"vec3 mist = mix"),h("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function g(){const A=s.getObjectByName("Valley"),M=A?.children.find(T=>T instanceof wr),w=A?.children.find(T=>T instanceof Ea);if(!(M instanceof wr&&w instanceof Ea))return;const C={lamp:M.color.clone(),power:M.intensity,high:w.color.clone(),low:w.groundColor.clone(),fill:w.intensity};return{group:A,apply(T){const E=Ec[T],U=E.id==="day"?C:E;M.color.set(U.lamp),M.intensity=U.power,w.color.set(U.high),w.groundColor.set(U.low),w.intensity=U.fill}}}let y,m,d;function b(A){if(f&&(p(),y?.group?.parent||(y=g())),s.fog instanceof tr&&s.fog.name!=="Water"&&s.fog!==m&&(m=s.fog,d={fog:m.color.clone(),near:m.near,far:m.far},c=-1),c===A)return;const M=Ec[A];y?.apply(A);const w=M.id==="day"?d:M;m&&w&&(m.color.set(w.fog),m.near=w.near,m.far=w.far);const C=s.getObjectByName("Lake");if(C instanceof st&&C.material instanceof En){const T=C.material.uniforms;T.glitterTint?.value.set(M.glitter),T.lakeTint?.value.set(M.water)}i.set(0,0,0,0).setComponent(A,1),c=A}function _(){}const x=A=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(A.child.name)&&(f=!0)};return s.addEventListener("childadded",x),s.addEventListener("childremoved",x),window.addEventListener("blur",_,{signal:n.signal}),window.addEventListener("summer:walk",A=>{const{code:M,down:w,captured:C}=A.detail??{};if(C===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(A,M){o=A;const w=Math.max(0,Ec.findIndex(C=>C.id===M));(w!==a||w===l||performance.now()>u)&&(l=-1),a=w,b(l>=0?l:a)},state:()=>Ec[a].id,dispose(){n.abort(),s.removeEventListener("childadded",x),s.removeEventListener("childremoved",x),c>0&&b(0);for(const A of r.values())A();r.clear()}}}const{sin:su,cos:Db,PI:ru,hypot:Nb}=Math,Zd=30;function Ub(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=Jd(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=Jd(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function Jd(s,e,t,n){const i=new et;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((ne,D)=>new z(ne,Zd,30-D*21)),o=r.length-1,a=new Ln({color:6903148,flatShading:!0}),c=new Ln({color:8761973,flatShading:!0}),l=new _n({color:16764248}),u=new _n({color:16775900}),f=new _n({color:5893628}),h=new Ca(1),p=new uo(1,.018,5,40),g=new Ii(1,1.04,.42,12),y=new Ii(1,.5,2.6,12),m=new et,d=[4.9,4.8,4.45,4,3.7,3.35];for(const[ne,D]of r.entries()){const P=new et,J=d[ne];P.position.copy(D);const le=new st(y,a),Ee=new st(g,c);Ee.position.y=-.21,Ee.scale.set(J,1,J),le.position.y=-1.72,le.scale.set(J*1.04,1,J*1.04);const Me=new st(p,ne===o?l:u);Me.scale.setScalar(J*.89),Me.rotation.x=ru/2,P.add(le,Ee,Me);for(let ze=0;ze<8;ze++){const Be=ze*ru/4,ve=new st(h,ze%4===0?f:a);ve.position.set(Db(Be)*J*.45,-2.5,su(Be)*J*.45),ve.scale.set(1.24,2+.8*su(ne*19+ze*4),1.24),P.add(ve)}i.add(P)}const b=new st(h,l),_=new st(p,u);b.scale.set(.48,.95,.48),_.scale.setScalar(1.08),m.add(b,_);const x=new st(p,f);x.rotation.x=ru/2;const A=new st(new Ii(.044,.024,1,6),f),M=new z(0,1,0),w=new z;i.add(m,x,A),s.add(i);const C=t.parentElement,T=document.createElement("div");T.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",C.append(T);const E=new AbortController,U={signal:E.signal};let I="available",N=!1,k=0,W=0,G,$=0,j=!1,ie=0,ue=!1;const me="summer.swing.relay.v1";try{ie=Number(So.getItem(me))||0}catch{}const Re=r[0].clone(),ke=Re.clone(),se=Re.clone();let ge=0,ee=0,S=0,_e=0,O=1;const Fe=()=>n.riding()||C.hasAttribute("data-rowing")||C.hasAttribute("data-hand")||C.hasAttribute("data-direction"),He=ne=>ne.toFixed(2)+"s";function R(){if(G){const ne=n.snapshot();n.restore({...G,nativeCapture:ne.nativeCapture,keys:[],playing:ne.playing}),G=void 0}I="available",j=!1,C.removeAttribute("data-swing"),A.visible=!1}function we(){if(I=k===o?"finished":"ready",$=0,k===o){if(ue=!ie||W<ie,ue){ie=W;try{So.setItem(me,String(ie))}catch{}}return}ke.copy(Re),se.subVectors(r[k+1],ke),O=se.length()/21.5,se.normalize(),m.position.copy(ke).addScaledVector(se,9*O),m.position.y+=7+1.25,x.position.copy(r[k+1]),x.position.y+=.1}function B(){G??=n.snapshot(),k=0,W=0,j=!1,Re.copy(r[0]),C.setAttribute("data-swing",""),we();const ne=n.snapshot(),D=Math.atan2(-se.x,-se.z);n.restore({...ne,yaw:D,targetYaw:D,pitch:-.12,targetPitch:-.12})}function ce(ne,D){if(ne==="KeyQ"&&!D){j=!1;return}if(!(!D||!n.captured()&&!N||Fe())){if(ne==="KeyR"&&G){B();return}ne!=="KeyQ"||j||(I==="available"&&B(),j=!0,I==="ready"&&(I="tethered",ge=ee=_e=$=0,S=7))}}window.addEventListener("summer:walk",ne=>{const D=ne.detail;D?.captured===!1&&(j=!1),D?.code==="KeyB"&&D.down&&!N&&R(),D?.code&&ce(D.code,D.down)},U),window.addEventListener("keydown",ne=>{!ne.repeat&&!ne.isComposing&&!ne.ctrlKey&&!ne.metaKey&&!ne.altKey&&!ne.defaultPrevented&&!(ne.target instanceof HTMLElement&&ne.target.matches("input,textarea,[contenteditable=true]"))&&ce(ne.code,!0)},U),window.addEventListener("keyup",ne=>ce(ne.code,!1),U),window.addEventListener("blur",()=>{j=!1},U),window.addEventListener("summer:restart",()=>{G=void 0,R(),N&&B()},U);function de(ne){if($+=ne,I==="missed"){$>.53&&(Re.copy(r[k]),we());return}if(I!=="tethered"&&I!=="coasting")return;I==="tethered"&&!j&&(I="coasting",_e+=4.6,S+=1.2);const D=9-ge,P=7-ee,J=Nb(D,P)||.001,le=(D*S+P*_e)/J,Ee=I==="tethered"&&J>9.4?Math.max(0,65*(J-9.4)-5*le):0;S+=ne*Ee*D/J,_e+=ne*(Ee*P/J-16),ge+=S*ne;const Me=ee;ee+=_e*ne,Re.copy(ke).addScaledVector(se,ge*O),Re.y+=ee,I==="coasting"&&Me>=0&&ee<=0&&Math.abs(21.5-ge)*O<d[k+1]*.92?(Re.y=Zd,k++,we()):(ee<-7||$>3.35||ge>27)&&(I="missed",$=0)}function Ie(ne,D){N!==D&&(N=D,R(),D&&!Fe()&&B()),G&&Fe()&&R();const P=N||n.captured();if(!!G&&P){I!=="finished"&&(k>0||I!=="ready")&&(W+=ne);const ze=Math.ceil(ne*120);for(let Be=0;Be<ze;Be++)de(ne/ze)}if(G){const ze=n.snapshot();n.restore({...ze,position:Re.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const le=I==="tethered"&&$>=1.09&&$<1.87;if(b.rotation.y+=ne*2,m.visible=x.visible=!!G&&I!=="finished",x.scale.setScalar((d[k+1]??1)*(.62+.06*su(6*$))),A.visible=I==="tethered",A.visible&&(w.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),A.position.lerpVectors(w,m.position,.5),w.subVectors(m.position,w),A.scale.y=w.length(),A.quaternion.setFromUnitVectors(M,w.normalize()),A.material=le?l:f),T.hidden=!P||Fe(),T.hidden)return;const Ee=I==="available"?"Hold Q to swing across the sky islands":I==="finished"?(ue?"Personal best  ":"Finished  ")+He(W)+"   ·   R to retry":I==="missed"?"Missed   ·   Back to the last island":I==="tethered"?le?"Release Q now":$<1.09?"Hold Q…":"Too late":I==="coasting"?"Coasting":"Hold Q to swing";T.style.color=le?"#ffe388":"#fff";const Me=G&&I!=="finished"?k+" / "+o+"   ·   "+Ee+"   ·   "+He(W):Ee;T.textContent!==Me&&(T.textContent=Me)}function ye(){if(G)return{home:G,phase:I,index:k,elapsed:W,age:$,record:ue,horizontal:ge,vertical:ee,vx:S,vy:_e,start:ke.clone(),position:Re.clone()}}function Ye(ne){G=ne.home,k=ne.index,k<o&&(Re.copy(ne.start),we()),Re.copy(ne.position),{phase:I,elapsed:W,age:$,record:ue,horizontal:ge,vertical:ee,vx:S,vy:_e}=ne,j=!1,C.setAttribute("data-swing",""),Ie(0,!1)}return{save:ye,resume:Ye,state:()=>({phase:I,index:k,total:o,elapsed:W,best:ie}),update:Ie,dispose(){E.abort(),R(),T.remove(),i.removeFromParent();for(const ne of[a,c,l,u,f,h,p,g,y,A.geometry])ne.dispose()}}}const Zt="#613925",Ti="#ac6739",Ks="#356564",is="#efc58b",mi="#84786c",Vi="#ffebc4",xr="#4d4745",Ff="#b54f32",o0=["",Zt,Ti,Ks,is,mi,Vi,xr,Ff];function ra(...s){return[new ct,...s.map((e,t)=>{const n=new ct(o0[t+1]),i=new ct(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const ou={cottage:ra(Zt,Ti,Ks,is,mi,Vi,xr,Ff),brick:ra("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:ra("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:ra("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:ra("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},Fb=new Ns,{sin:ri,cos:vr,atan2:Fc,hypot:Qd}=Math,hr=Fc(1.84,2.7),ns=.72,ho=.35,Ri=s=>.86*(1-s*s/25),a0=.712,ro=1.968,Of=new WeakMap;function Ob(s,e,t){const n=Of.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*ri(n.age*11)+.07*ri(n.age*19);else if(!n.phase)return;const o=ri(s.rotation.y),a=vr(s.rotation.y),c=i*a-r*o,l=i*o+r*a-ro,u=c*c+l*l,f=e.y-s.position.y,h=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);h&&!n.phase&&(n.swing=l<0?-1:1),n.open=h;const p=Xn.clamp(n.phase+t*(h?4:-2.1),0,1);if(n.phase===p)return;n.phase=p;const g=n.swing*Math.PI*.5*p*p*(3-2*p);return n.leaves[0].rotation.y=g,n.leaves[1].rotation.y=-g,!0}function kb(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??ho,u=l+o+.13;function f(m,d){const b=Math.max(0,m),_=Math.max(0,d);return b===0&&_===0||b*b+_*_<n*n}if(s==="tower"){if(l>9.42)return!1;const m=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(m+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,Ri(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const m=Math.max(0,Ri(t));return u<m-.39?!1:r!==void 0&&l<m-.06&&u>m-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(ns-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const h=i&&Of.get(i);if(!h||l>=2.55)return!1;const p=h.leaves[0].rotation.y,g=a0-a,y=t-ro;return f(Math.abs(g*vr(p)-y*ri(p)-.354)-.35,Math.abs(g*ri(p)+y*vr(p))-.061)}function zb(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,Ri(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return ho;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(ho+n)*(3.14-t)/.98-n}}function c0(s,e="cottage",t,n=new Ln({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(ou,e)?ou[e]:ou.cottage;return Eb(n,e,t,i),n}function Bb(s,e,t){const n=s.children.find(i=>i instanceof st&&i.geometry.hasAttribute("finishStyle"));n instanceof st&&n.material instanceof Ln&&c0(s.name,e,t,n.material)}function Hb(s,e,t,n,i=0,r=0){const o=new et;o.name=s;const a=e||Ff,c=c0(s,t,n);s==="house"&&(c.shadowSide=rs);const l=new Ln({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],h=[],p=[],g=new z,y=new ct,m=new z,d=new Xi;function b(I,N,k,W,G,$=1,j=1,ie=1,ue=0,me=0,Re=1,ke=!1){y.set(N).multiplyScalar(Re);const se=I.attributes.position,ge=s==="bridge"&&N===e,ee=ke?4:[Zt,Ti,Ks,is].includes(N)||ge?3:N===Vi?2:N===mi||N===xr?1:N==="#98472d"?5:0,S=ge||ke&&e?0:Math.max(0,o0.indexOf(N)),_e=$>=j&&$>=ie?0:j>=ie?1:2,O=I instanceof Ii?I.parameters:void 0,Fe=O?Math.PI*(O.radiusTop+O.radiusBottom):0;d.set(0,me,ue,"YZX");const He=new cs().setFromEuler(d);for(let R=0;R<(I.index?.count??se.count);R++){const we=I.index?.getX(R)??R;g.fromBufferAttribute(se,we),g.set(g.x*$,g.y*j,g.z*ie),m.fromBufferAttribute(I.attributes.normal,we);const B=ee===3&&!O;if(B){const Ie=m.x?0:m.y?1:2,ye=Ie===_e?(_e+1)%3:_e,Ye=g.getComponent(ye),ne=g.getComponent(3-Ie-ye);h.push(Ye+k*.71+G,ne+W*.37+k-G*.23,0)}const ce=ke&&ue&&m.y;if(g.applyQuaternion(He),!B)if(O&&Math.abs(m.y)<.9999)h.push(I.attributes.uv.getX(we),g.y+W,Fe);else if(ce){const Ie=Math.abs(g.x+k)*vr(hr)+(4.9-g.y-W)*ri(hr);h.push(g.z+G,-Ie*.325/.34,0)}else{m.applyQuaternion(He);const Ie=Math.abs(m.y)>.65,ye=Ie||Math.abs(m.z)>Math.abs(m.x)?g.x+k:g.z+G;h.push(ye,Ie?g.z+G:g.y+W,0)}p.push(ee,S),u.push(g.x+k,g.y+W,g.z+G);let de=1;if(s==="house"){const Ie=g.y+W;if(ee===2&&(de-=.2*Math.max(0,1-Math.abs(Ie-2.91)*1.7)),Ie<=.38&&ee>0&&ee<4){const ye=Math.max(Math.abs(g.x+k)/2.57,Math.abs(g.z+G)/1.98);de-=.23*Math.min(1,Math.max(0,ye-.5)*2)}}f.push(y.r*de,y.g*de,y.b*de)}}function _(I,N,k,W,G,$,j,ie=0,ue=0,me=1,Re=!1){b(Fb,I,N,k,W,G,$,j,ie,ue,me,Re)}function x(I,N=c){const k=new Jt;k.setAttribute("position",new zt(u,3)),k.setAttribute("color",new zt(f,3)),N===c&&(k.setAttribute("finishUv",new zt(h,3)),k.setAttribute("finishStyle",new zt(p,2))),k.computeVertexNormals(),k.computeBoundingBox();const W=new st(k,N);return k.boundingBox.getCenter(W.position),k.center(),W.name=I,W.castShadow=W.receiveShadow=N===c,o.add(W),u.length=f.length=0,h.length=p.length=0,W}if(s==="bridge"){const I=Math.max(.32,i+.22);for(const N of[-5,5])_(mi,0,.025-I/2,N,2.96,I,.78);x("Stone abutments");for(const N of[-1.13,1.13])for(let k=-5;k<5;k++){const W=Ri(k+1)-Ri(k);_(Zt,N,Ri(k+.5)-.18,k+.5,Qd(1,W)+.04,.34,.23,Fc(W,1),-Math.PI/2)}x("Arched supports");for(let N=0;N<4;N++){for(let k=0;k<8;k++){const W=-5+(N*8+k+.5)*10/32;_(e||Ti,0,Ri(W)+.05,W,.304,.12,2.72,Fc(-1.72*W,25),-Math.PI/2,.95+.11*ri(k*8))}x("Deck "+(N+1))}for(const N of[-1.22,1.22]){for(let k=-5;k<=5;k+=2){if(_(Zt,N,Ri(k)+.51,k,.15,1.18,.15),_(is,N,Ri(k)+1.1,k,.2,.07,.2),k===5)continue;const W=Ri(k+2)-Ri(k);for(const G of[.47,.96])_(Ti,N,Ri(k)+W*.5+G,k+1,Qd(2,W),.1,.12,Fc(W,2),-Math.PI/2)}x("Handrail")}return o}if(s==="tower"){let I=function(k,W,G,$,j,ie=!1){b(new Ii(Math.max(.01,$),G,j,16,1,!1,Math.PI),k,0,W,0,1,1,1,0,0,1,ie)};const N=Math.max(1,i+.95);I(mi,.7-N/2,2.45,2.12,N),I(xr,.7,2.16,2.16,.18),x("Stone footing"),I(Vi,2.05,2.05,1.85,2.6),_(Zt,0,1.25,2,.99,2.2,.24),_(Ks,0,1.19,2.14,.8,2,.07),_(mi,0,.17-N/2,2.28,1.3,N,.65),x("Gate"),I(mi,3.32,1.98,1.98,.23),I(Vi,4.58,1.85,1.8,2.4),I(Zt,5.76,1.9,2.25,.42),x("Keep");for(let k=0;k<8;k++){const W=k*Math.PI/4;_(Zt,1.82*ri(W),4.65,1.82*vr(W),.62,1.36,.15,0,W)}x("Window recesses");for(let k=0;k<8;k++){const W=k*Math.PI/4;_(is,1.91*ri(W),4.65,1.91*vr(W),.36,1.11,.04,0,W)}x("Lanterns",l);for(let k=0;k<7;k++)I(a,6+k*.42,2.51-k*.34,1.98-k*.34,.48,!0);return I(is,9,.15,.01,.8),x("Spire"),o}const A=Math.max(i,r,.15)+.35;_(mi,0,(.29-A)/2,0,5.52,A+.29,4.3);for(let I=0;I<3;I++){const N=(I+1)*(ho+r)/3-r;_(mi,0,(N-A)/2,2.975-I*.33,1.9,A+N,.34)}x("Stone footing");for(let I=0;I<16;I++){const N=(7*I%13-6)*.24;for(const[k,W]of[[-2.625,N],[N,2.625]])_(Ti,(k+W)/2,ho-.035,(I-7.5)*.27,W-k-.004,.07,.266,0,0,.84+.12*ri(I*9+k))}x("Floorboards");for(const I of[-1,1]){let N=function(G,$,j,ie){_(Vi,(G+$)/2,(ie+j)/2,I*1.98,$-G,ie-j,.24)};const k=I>0?[[-2.7,-ns],[ns,2.7]]:[[-2.7,2.7]];for(const[G,$]of k)N(G,$,ho,1.15),N(G,$,2.23,2.92);for(const[G,$]of[[-2.7,-2.18],[-1.18,-ns],[ns,1.18],[2.18,2.7]])N(G,$,1.15,2.23);I>0?N(-ns,ns,2.55,2.92):N(-ns,ns,1.15,2.23);const W=I*2.56;_(Vi,W,.75,0,.28,.8,3.72),_(Vi,W,2.575,0,.28,.69,3.72),_(Vi,W,1.69,-1.055,.28,1.08,1.61),_(Vi,W,1.69,1.305,.28,1.08,1.11)}const M=new jc;M.moveTo(-2.7,0),M.lineTo(2.7,0),M.lineTo(0,1.84),M.closePath(),b(new Ra(M,{depth:4.2,bevelEnabled:!1}),Vi,0,2.91,-2.1),x("Lime plaster"),_(Ti,0,2.895,0,5.24,.08,4.04);for(const I of[-1,1]){for(const N of[-2.65,-.79,.79,2.65])_(Zt,N,1.64,I*2.12,.14,2.64,.14);for(const N of[.36,2.88]){if(I>0&&N<1)for(const k of[-1,1])_(Zt,k*1.77,N,2.12,2.1,.18,.17);else _(Zt,0,N,I*2.12,5.65,.18,.17);_(Zt,I*2.68,N,0,.16,.18,4.3)}_(Zt,I*1.39,3.44,2.13,1.56,.13,.13,-I*.72),_(Zt,I*.56,3.56,2.13,.11,1.35,.14)}for(const I of[-1.78,-.64,.64,1.78])_(Zt,0,2.8,I,5.18,.15,.15);x("Oak frame"),_(Zt,0,2.63,2.04,1.78,.16,.39);for(const I of[-1,1])_(Zt,I*.79,1.45,1.965,.14,2.2,.3);_(Ti,0,2.72,2.42,1.82,.11,.83),_(Zt,0,2.68,2.81,1.9,.13,.08),_(Ti,0,.36,2.025,1.45,.025,.44),x("Lintel and threshold");const w=[],C=ns/5;for(const I of[-1,1]){const N=I*a0;for(let W=0;W<5;W++)_(Ks,I*(W+.5)*C,1.45,ro,C,2.2,.07,0,0,.88+.05*W);for(const W of[-1,1]){const G=ro+.045*W;for(const $ of[.49,1.2,2.39])_(Ks,I*.358,$,G,.69,.095,.028);for(const $ of[.053,.66])_(Ks,I*$,1.45,G,.066,2.16,.024);for(const $ of[.61,2.28]){_(xr,I*.48,$,G+W*.02,.44,.045,.025);for(const j of[.29,.59])_(is,I*j,$,G+W*.037,.023,.023,.012)}_(xr,I*.114,1.376,G,.074,.21,.026),_(is,I*.114,1.4,G+W*.045,.065,.065,.073)}const k=x("Painted door");k.geometry.translate(k.position.x-N,k.position.y,k.position.z-ro),k.position.set(N,0,ro),w.push(k)}for(const I of[-2.12,-.88])for(const N of[-1.78,-1.31])_(Zt,I,.704,N,.083,.73,.083);_(Zt,-1.5,.98,-1.54,1.36,.14,.54),_(Ti,-1.5,1.087,-1.54,1.47,.08,.65),_("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let I=0;I<4;I++)_(I%2?"#638e89":"#a76a39",-1.54+I*.059,1.137,-1.55+.035*ri(I*2),.115,.003,.056,0,I*.76);for(const I of[-.24,.24])_(is,-1.45+I,1.15,-1.51,.04,.04,.38,0,.09);for(let I=0;I<3;I++){const N=1.13+I*.065;_(["#4a725d","#96422a","#415677"][I],-1.97,N+.033,-1.57,.269,.065,.35,0,.12*I),_("#fee4a3",-1.97,N+.033,-1.57,.262,.044,.358,0,.12*I)}_(mi,1.6,.405,-1.51,1.24,.11,.69),_("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const I of[1.1,2.1])_(mi,I,.79,-1.54,.21,.71,.59);_(mi,1.6,1.22,-1.54,1.22,.21,.6),_(Zt,1.6,1.38,-1.51,1.24,.105,.7);for(const I of[-1,1])_(Zt,1.6,.56,-1.48,.76,.1,.12,.12*I,.38*I);_("#98472d",0,.358,-.08,2.16,.013,1.78);for(const I of[-1,1]){_("#ecc389",0,.366,-.08+.79*I,2.04,.003,.038),_("#ecc389",.995*I,.366,-.08,.038,.003,1.56);for(let N=0;N<15;N++)_("#ddad7a",-.98+N*.14,.357,-.08+.922*I,.048,.009,.076);for(let N=-3;N<=3;N++)_("#e69957",N*.247,.366,-.08+.58*I,.11,.003,.11,0,.785)}for(let I=0;I<3;I++){const N=.62-.17*I;_(["#ebba70","#69423b","#317674"][I],0,.367+I*.002,-.08,N,.002,N,0,.785)}x("Map table, kilim and fireplace");const T=new qc(1,1,6);for(let I=0;I<5;I++){const N=.19+Math.sin((I+1)*.51)*.27;b(T,I%2?"#ffac36":"#ffce59",1.34+I*.13,.57+N/2,-1.53,.099,N,.123,.2*ri(I))}const E=x("Glowing coals",l);E.geometry.translate(0,E.position.y-.57,0),E.position.y=.57,Of.set(o,{leaves:w,phase:0,swing:1,open:!1,hearth:E,age:0});function U(I){function N(k,W,G){function $(j,ie,ue,me,Re,ke,se){k?_(j,W*(2.56+me),ue,G+ie,se,ke,Re):_(j,G+ie,ue,W*(1.98+me),Re,ke,se)}if(I){$("#aed6ce",0,1.69,0,.93,1,.018);return}for(const j of[-1,1]){$(Zt,j*.49,1.69,0,.075,1.13,.34),$(Zt,0,1.69+j*.525,0,1.08,.08,.34),$(Ks,j*.675,1.69,.2,.29,1.05,.08);for(const ie of[1.38,2])$(Zt,j*.675,ie,.26,.295,.055,.04)}$(Ti,0,1.1,.05,1.16,.1,.46),$(Zt,0,1.69,0,.055,1,.09),$(Zt,0,1.69,0,.94,.055,.09)}for(const k of[-1,1]){N(!0,k,.25);for(const W of[-1.68,1.68])N(!1,k,W)}}U(!1),_(Zt,0,3.56,2.16,.96,.9,.16),x("Shutters"),U(!0),x("Glazing",new Ln({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const I of[-.2,.2])for(const N of[-.19,.19])_(is,I,3.56+N,2.25,.35,.33,.04);x("Hearth light",l);for(const I of[-1,1]){_(Zt,I*1.54,3.7,0,3.8,.16,5.04,-I*hr);for(const N of[-2.54,2.54])_(Ti,I*1.54,3.7,N,3.88,.19,.1,-I*hr)}x("Rafters");for(const I of[-1,1]){for(let N=0;N<11;N++){const k=(10.5-N)*.34,W=N%2*.5;for(let G=0;G<16+W;G++){const $=Math.max(0,G-W)*.314,j=Math.min(16,G+1-W)*.314,ie=($+j)*.5-2.512;_(a,I*k*vr(hr),4.9-k*ri(hr),ie,.4,.085,j-$-.004,-I*(hr+.075),0,1+.17*ri(N*7.8+G*32.5+I),!0)}}x("Clay shingles")}return _(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),_(mi,1.68,4.31,-.82,.56,1.97,.53),_(xr,1.68,5.25,-.82,.7,.14,.69),_(Zt,1.68,5.33,-.82,.43,.04,.41),x("Ridge and chimney"),o}function Vb(s,e,t,n,i,r){return{update(o){},dispose(){}}}function Gb(s){return{update(e,t=!1){},dispose(){}}}function Wb(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new z,nearest:1/0})),i=new z,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function h(p,g,y,m){p.lerpVectors(g,y,(m-g.y)/(y.y-g.y))}return s.traverseVisible(p=>{if(!f||!(p instanceof st)||p instanceof Di||p instanceof Aa)return;const g=p.geometry,y=g.getAttribute("position");if(!y)return;const m=g.index,d=g.drawRange.start,b=Math.min(m?.count??y.count,d+g.drawRange.count),_=3*Math.max(1,Math.ceil((b-d)/(3*Math.min(f,768))));function x(A,M){A.fromBufferAttribute(y,m?m.getX(M):M).applyMatrix4(p.matrixWorld)}for(let A=d;A+2<b&&f>0;A+=_){f--,x(i,A),x(r,A+1),x(o,A+2);const M=Math.min(i.y,r.y,o.y),w=Math.max(i.y,r.y,o.y);for(let C=0;C<n.length;C++){const T=n[C],E=e.min.y+u*(C+.45)/n.length;if(!(E>=M&&E<w)||(i.y>E==r.y>E?(h(a,i,o,E),h(c,r,o,E)):(h(a,i,r,E),i.y>E==o.y>E?h(c,r,o,E):h(c,i,o,E)),a.distanceToSquared(c)<4e-4))continue;const U=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(U)&&(U<T.nearest&&(T.nearest=U,T.target.copy(l)),T.lines.length<48&&T.lines.push(a.clone(),c.clone()))}}}),n.filter(p=>p.lines.length)}function ep(s,e,t=()=>0,n=[],i=!0){const r=new et;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new Ke},u={value:0},f={value:0},h=new AbortController,p={};function g(he){typeof he?.call=="boolean"&&(p.call=he.call),typeof he?.micMuted=="boolean"&&(p.micMuted=he.micMuted),typeof he?.speaking=="boolean"&&(p.speaking=he.speaking)}g(window.__summerHints),window.addEventListener("summer:settings",he=>{g(he.detail)},{signal:h.signal});const y=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,m=new st(new Ao(1,40,26),new En({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:y,fragmentShader:`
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
    `})),d=new st(new Ds(2,2),new En({uniforms:{t:o,work:c,voice:f},vertexShader:y,transparent:!0,depthWrite:!1,blending:xa,fragmentShader:`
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
    `}));r.add(m,d),s.add(r);const b=new Jt,_=new on(new Float32Array(1024*3),3),x=new on(new Float32Array(1024),1),A=new on(new Float32Array(1024),1);b.setAttribute("opacityScale",A),b.setAttribute("position",_),b.setAttribute("power",x);const M=new bf(b,new En({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));M.name="Summer • stardust",M.visible=!1,M.frustumCulled=!1,M.renderOrder=2,s.add(M);const w=new Mf(new Jt,new Xc({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));w.name="Summer • survey",w.renderOrder=1,w.visible=!1,w.frustumCulled=!1,s.add(w);const C=new on(new Float32Array(6*488),3);w.geometry.setAttribute("position",C);let T=0,E=0;function U(he,Ue,Ze=1){T>=x.count||Ze<=0||Ue<=.001||(_.setXYZ(T,he.x,he.y,he.z),x.setX(T,Ue),A.setX(T++,Ze))}function I(he,Ue){E>=C.count||(C.setXYZ(E++,he.x,he.y,he.z),C.setXYZ(E++,Ue.x,Ue.y,Ue.z))}const{clamp:N,smoothstep:k,damp:W}=Xn,G=new z,$=new z,j=new z,ie=new z,ue=new z,me=new z,Re=new z,ke=new z,se=new z,ge=he=>Math.max(-.75,t(he.x,he.z));let ee=!1,S=Number(i),_e=0,O=0,Fe=0,He=0,R=0,we=0,B=0,ce=0,de=-10,Ie=0,ye=!1,Ye=!1;const ne=new z,D=new z,P=new z,J=new z,le=new ht,Ee=new ht;let Me=-1/0;const ze=new z,Be=new z;let ve=!1,Ve=0;const K=[];let fe=[];const V=Array.from({length:28},()=>({at:new z,time:-1/0}));let Q=-1,re=!1,Ce=0,Ne=6,qe=0,X=!1,Pe=0,pe=-10;const Ae=new z,Ge=new cs;let We=!1;function ot(){if(We)return!1;We=!0;try{const he="summer-world-first-flight";if(localStorage.getItem(he))return!1;localStorage.setItem(he,"1")}catch{}return!0}const bt=[];let Vt=0,Rt=0,gt=0;const Dt=new Map;let jt=0,vi=0,Yt;const Ni=new WeakMap,zn=[];let _i=!1,bn;window.addEventListener("summer:locomotion",he=>{_i=!!he.detail?.riding},{signal:h.signal});const un=new yr,Bn=new z,gn=new z;let ni=!0;const hn=()=>{ni=!0};s.addEventListener("childadded",hn),s.addEventListener("childremoved",hn),window.addEventListener("summer:terrain-ready",hn,{signal:h.signal});function Yi(){if(ni){ni=!1,zn.length=0,bn=void 0;for(const he of n)zn.push(he);for(const he of s.children){if(he.userData.summerPart==="boat"&&he.name==="Rowboat"&&(bn=he),!he.visible||typeof he.userData.summerLevelId!="string")continue;let Ue=Ni.get(he);Ue||(Ue=new Sn().setFromObject(he).expandByScalar(.42),Ni.set(he,Ue)),Ue.isEmpty()||zn.push(Ue)}}}function qn(he){for(const Ue of zn){if(!Ue.containsPoint(he))continue;const{min:Ze,max:Je}=Ue,rt=he.x-Ze.x<Je.x-he.x?Ze.x-.35:Je.x+.35,pt=he.z-Ze.z<Je.z-he.z?Ze.z-.35:Je.z+.35;Math.abs(he.x-rt)<Math.abs(he.z-pt)?he.x=rt:he.z=pt}he.y=Math.max(he.y,ge(he)+.78)}function Xt(he){qn(he);const Ue=r.position;un.direction.subVectors(he,Ue).setY(0);const Ze=un.direction.length();if(Ze<.001)return;un.direction.divideScalar(Ze),un.origin.copy(Ue);let Je=Ze;for(const rt of zn){if(rt.min.x>Ue.x+14||rt.max.x<Ue.x-14||rt.min.z>Ue.z+14||rt.max.z<Ue.z-14)continue;un.origin.y=rt.max.y-.01;const pt=rt.containsPoint(un.origin);if(!pt&&!un.intersectBox(rt,Bn))continue;const mt=pt?0:un.origin.distanceTo(Bn);mt>Ze||mt>14||pt&&Ue.y<rt.max.y||(he.y=Math.max(he.y,rt.max.y+.85),Ue.y<rt.max.y+.1&&(Je=Math.min(Je,Math.max(0,mt-.4))))}Je<Ze&&(he.x=Ue.x+un.direction.x*Je,he.z=Ue.z+un.direction.z*Je)}function Ui(){un.origin.copy(gn),un.direction.subVectors(r.position,gn);let he=un.direction.length();if(!(he<1e-6)){un.direction.divideScalar(he);for(const Ue of zn){if(Ue.min.x>gn.x+he||Ue.max.x<gn.x-he||Ue.min.z>gn.z+he||Ue.max.z<gn.z-he||Ue.containsPoint(gn)||!un.intersectBox(Ue,Bn))continue;const Ze=Bn.distanceTo(gn);if(!(Ze>he)){he=Math.max(0,Ze-.015),un.at(he,r.position);for(const Je of["x","y","z"])Math.min(Math.abs(Bn[Je]-Ue.min[Je]),Math.abs(Bn[Je]-Ue.max[Je]))<.001&&($[Je]=0)}}}}function Fn(){e.getWorldDirection(me).setY(0).normalize(),ke.set(-me.z,0,me.x),G.copy(e.position).addScaledVector(me,5).addScaledVector(ke,1.7),G.y=N(e.position.y-.37,ge(G)+1.25,ge(G)+2.8),Yi(),qn(G),r.position.copy(G),D.copy(G),me.subVectors(e.position,G),_e=Math.atan2(me.x,me.z),ee=!0}function F(he,Ue){ee||Fn(),He=0,Vt=0,Rt=0,K.length=0,j.copy(he),Ue?ie.copy(Ue).multiplyScalar(.5).clampScalar(.25,20):(ie.set(1.6,1,1.6),j.y+=ie.y),Re.subVectors(e.position,j).setY(0),Re.length()<.3&&Re.set(1,0,0),Re.normalize(),ke.set(-Re.z,0,Re.x);const Ze=ke.dot(me.subVectors(r.position,j))>=0?1:-1,Je=Math.min(12,Math.max(ie.x,ie.z))+1.4;G.copy(j).addScaledVector(Re,.88*Je).addScaledVector(ke,.47*Ze*Je),G.y=Math.max(ge(G),j.y-ie.y)+1.1+Math.min(ie.y*.6,1.5),Yi(),qn(G);const rt=G.distanceTo(r.position);re=rt>4&&Dt.size===0&&ot(),ve=rt>3&&Dt.size===0,Ve=0,re?(e.getWorldDirection(J),se.copy(e.position).addScaledVector(J,4.2),se.y=Math.max(se.y-.2,ge(se)+1.25),qn(se)):ve&&(se.lerpVectors(r.position,G,.52).addScaledVector(ke,Ze*Math.min(rt*.15,2.4)),se.y=Math.max(ge(se)+1.6,se.y+Math.min(2.9,.32*rt)))}function Z(he,Ue){ne.copy(he),ce=gt+1.7}function be(){ce=0}function Se(he){ee||Fn(),!ye&&(G.copy(he),Yi(),qn(G),D.copy(G),Ie=gt+2)}function oe(he,Ue){const Ze=e.position;if(_i&&bn?.visible){const mt=bn.rotation.y;return G.copy(bn.position),G.x+=1.31*Math.cos(mt)-.85*Math.sin(mt),G.z-=1.31*Math.sin(mt)+.85*Math.cos(mt),G.y+=1.52+.065*Math.sin(1.6*he),6}const Je=Ue&&!Ye&&Ze.distanceToSquared(D)>625;if(Ye=Ue,(gt>=Ie||Je)&&(Ie=gt+.3,P.subVectors(Ze,D),Je||Math.abs(P.y)<1.65&&P.setY(0).lengthSq()<1.12)){e.getWorldDirection(J).setY(0).normalize();const mt=J.z*P.x-J.x*P.z>0?1:-1;ke.set(-J.z,0,J.x),D.copy(Ze).addScaledVector(J,Je?6:.9).addScaledVector(ke,mt*(Je?1.6:1.5)),D.y=N(Ze.y-.37,ge(D)+1.25,ge(D)+2.8),qn(D),Ie=gt+1.3}const rt=.54-.4*Math.max(B,Pe);G.copy(D),G.x+=rt*(.52*Math.sin(.62*he)+.18*Math.cos(1.22*he)),G.z+=rt*.4*Math.sin(.88*he),G.y+=.1*Math.sin(he*1.6)+.11*B;const pt=2.4+1.35*B;return Xn.lerp(pt,5.4,k(G.distanceTo(r.position),1.8,8))}function Xe(he){he.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const Ue=new z;let Ze,Je=1/0;return he.traverseVisible(rt=>{if(!(rt instanceof st)||rt instanceof Di||rt instanceof Aa)return;const pt=rt.geometry;if(!pt.attributes.position||!pt.drawRange.count)return;pt.boundingSphere||pt.computeBoundingSphere();const mt=pt.boundingSphere;if(!mt)return;Ue.copy(mt.center).applyMatrix4(rt.matrixWorld);const wt=Ue.distanceTo(e.position),cn=mt.radius*rt.matrixWorld.getMaxScaleOnAxis();if(wt>80||cn<.01*wt||cn>Math.min(12,.72*wt)||(Ue.project(e),Math.abs(Ue.x)>1||Math.abs(Ue.y)>1||Math.abs(Ue.z)>1))return;const ji=Ue.x**2+Ue.y**2+.005*wt;ji<Je&&(Ze=rt,Je=ji)}),Ze}function Qe(he){if(!(!he||he===r||he===w||he===M)){if(he.userData.summerPart==="game"){const Ue=Xe(he);if(!Ue)return;he=Ue}Ni.delete(he),hn(),Dt.set(he.userData.summerLevelId??he.uuid,he),vi=Math.min(.16,3/Dt.size)}}function nt(he){for(let Ue=he;Ue;Ue=Ue.parent){if(!Ue.visible)return!1;if(Ue===s)return!0}return!1}function it(){const he=Yt?j:r.position;let Ue=1/0,Ze="";for(const[pt,mt]of Dt){if(!nt(mt)){Dt.delete(pt);continue}const wt=mt.getWorldPosition(ue).distanceToSquared(he);if(!Number.isFinite(wt)){Dt.delete(pt);continue}if(wt<Ue&&(Ue=wt,Ze=pt),Dt.size>240)break}const Je=Dt.get(Ze);if(!Je)return;Dt.delete(Ze),Je.updateWorldMatrix(!0,!0);const rt=new Sn().setFromObject(Je);if(!(rt.isEmpty()||!Number.isFinite(rt.getSize(ue).lengthSq()))){Yt=Je,le.copy(Je.matrixWorld),ce=0,F(rt.getCenter(ue),rt.getSize(new z)),fe=Dt.size?[]:Wb(Je,rt,e.position);for(const pt of fe)K.push(pt.target);if(!K.length){const mt=new yr(e.position,new z().subVectors(j,e.position).normalize()).intersectBox(rt,new z);K.push(mt??j.clone())}Me=gt,R=Math.max(1.45,.15*K.length+.66)+N(r.position.distanceTo(G)*.035,0,.82),re&&(R+=.86),Dt.size&&(G.copy(j),G.y+=ie.y+1.7),Dt.size?Ft():Vt=re?.64:Math.min(.34,r.position.distanceTo(G)*.04)}}const xt=new z;function ut(he){if(he.updateWorldMatrix(!0,!1),!he.matrixWorld.equals(le)&&!(Math.abs(le.determinant())<1e-9||!Number.isFinite(he.matrixWorld.determinant()))){Ee.copy(le).invert().premultiply(he.matrixWorld),le.copy(he.matrixWorld),xt.copy(j),j.applyMatrix4(Ee),ze.subVectors(j,xt),G.add(ze),se.add(ze);for(const Ue of fe)for(const Ze of Ue.lines)Ze.applyMatrix4(Ee);for(const Ue of K)Ue.applyMatrix4(Ee);for(const Ue of bt)Ue.sent>=Me&&Ue.goal.applyMatrix4(Ee)}}const at=new z,St=new z;function Lt(he,Ue){return he.copy(Ue).addScaledVector(me.subVectors(e.position,Ue).normalize(),.018)}function dn(){const he=He/Math.max(.1,R-.28);for(let Ue=0;Ue<fe.length;Ue++){const Ze=fe[Ue],Je=(he-.58*Ue/fe.length)/.38;if(Je<0||Je>=1)continue;const rt=k(Je,0,.45),pt=k(Je,.55,1),mt=Math.sin(Math.PI*Je);for(let wt=0;wt<Ze.lines.length;wt+=2){const cn=Ze.lines[wt],ji=Ze.lines[wt+1];Lt(at,cn),Lt(St,ji),ue.lerpVectors(at,St,rt),I(at.lerp(St,pt),ue),wt%4===0&&U(ue,.52,mt)}U(Lt(ue,Ze.target),1.1,mt)}He>=Vt&&!Dt.size&&He+.32<R&&Ft()}function an(he){if(he&&(Q<0||gt-V[Q].time>.018)&&(Q=(Q+1)%V.length,V[Q].at.copy(r.position),V[Q].time=gt),Q<0)return;let Ue;for(let Ze=0;Ze<V.length;Ze++){const Je=V[(Q+V.length-Ze)%V.length],rt=1-(gt-Je.time)/.42;if(rt<=0)break;Ue&&Ue.distanceToSquared(Je.at)>.001&&(rt>.5&&I(Je.at,Ue),U(Je.at,.24+.58*rt,rt*rt*.85)),Ue=Je.at}}function Ft(){const he=K[Rt%K.length]??j;bt.length>=16&&bt.shift(),bt.push({goal:he.clone(),sent:gt}),Rt++,Vt=He+(Rt<K.length?.16:.36)}function dt(){for(;bt.length&&gt-bt[0].sent>1.25;)bt.shift();for(const{goal:he,sent:Ue}of bt){const Ze=gt-Ue,Je=Math.min(1,Ze/.35),rt=N((Ze-.35*.55)/(.35*1.2),0,1);if(rt<1){const mt=N(r.position.distanceTo(he)*.28,.25,9);for(let wt=0;wt<=18;wt++){const cn=rt+(Je-rt)*wt/18;ue.lerpVectors(r.position,he,cn),ue.y+=2*mt*cn*(1-cn),wt&&I(at,ue),at.copy(ue),U(ue,(.22+.61*(wt/18)**5)*(1-rt),.7)}}const pt=(Ze-.28)/.9;if(!(pt<=0||pt>=1)){U(he,2.8*(1-pt),1-k(pt,.18,.8));for(let mt=0;mt<12;mt++){const wt=(.2+.75*pt)*(.6+.18*Math.sin(mt*13));ue.copy(he),ue.x+=wt*Math.sin(2.4*mt),ue.z+=wt*Math.cos(2.4*mt),ue.y+=wt*(.55+Math.sin(3.8*mt))-pt*pt*.35,U(ue,.45,1-pt)}}}}const yn=he=>Math.atan2(Math.sin(he),Math.cos(he));let Bt=-10;window.addEventListener("summer:walk",he=>{const Ue=he.detail;if(Ue?.code!=="MouseLeft"||!Ue.down||!ee||!r.visible||ye||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(J),P.subVectors(r.position,e.position);const Ze=J.dot(P);Ze>0&&Ze<14&&P.lengthSq()-Ze*Ze<.31**2&&(Bt=pe=gt)},{signal:h.signal});function On(he,Ue,Ze){if(Ze&&!S){Dt.clear();return}if(ee||Fn(),Ue=N(Ue,0,.05),He+=Ue,gt+=Ue,Ze){Dt.clear(),S=Math.max(0,S-5*Ue),r.scale.setScalar(.225*S),r.visible=S>0,w.visible=M.visible=!1,ye&&D.copy(r.position),Yt=void 0,ye=ve=!1,R=c.value=0,de=-10,bt.length=0,$.setScalar(0);for(const Nt of V)Nt.time=-1/0;return}if(Yt&&!nt(Yt)){Yt=void 0,R=0,K.length=0,fe.length=0,bt.length=0,c.value=0;for(const Nt of V)Nt.time=-1/0;de=-10,ye=ve=!1,D.copy(r.position)}for(let Nt=0;Nt<4&&Dt.size&&gt>=jt;Nt++)it(),jt=Math.max(jt,gt-Ue)+vi;const Je=He<R;Je&&Yt&&ut(Yt);const rt=!!p.call&&!!p.speaking,pt=!!p.call&&!p.micMuted;B=W(B,rt||pt?1:0,4,Ue),e.getWorldDirection(J),P.subVectors(r.position,e.position);const mt=P.length(),wt=!Je&&mt<14&&J.dot(P)>.974*mt;wt&&!X&&gt-pe>3&&(pe=gt),X=wt,Pe=W(Pe,wt?1:0,7,Ue),u.value=1-k(gt-pe,.08,1.16),f.value=W(f.value,rt?(.3+.5*Math.abs(Math.sin(he*9.1)*Math.sin(he*2.7+1)))*(.6+.4*Math.abs(Math.sin(he*.9))):0,15,Ue),c.value=W(c.value,Je?1:0,6,Ue),ye&&!Je&&(de=gt,Be.copy(r.position),D.copy(G).addScaledVector(ke,G.dot(ke)>j.dot(ke)?.78:-.78),D.y=N(D.y,ge(D)+1.21,ge(D)+2.76),Ie=gt+2.2,Yt=void 0,ve=!1),ye=Je,S=Math.min(1,S+Ue*4),r.visible=!0;const cn=gt-de,ji=cn<.64?Math.sin(cn*Math.PI/.32)*Math.exp(-3*cn):0,hs=gt-Bt,yi=!Je&&hs<.52?Math.sin(hs*Math.PI/.52):0;Yi();let ds=Je?re?3.65:5.8:oe(he,pt||rt);if(ue.copy(G),ve&&(Ve+=Ue,r.position.distanceTo(se)<.72||Ve>(re?.78:.34)?ve=!1:(ue.copy(se),ds=re?4.2:7)),Je&&!ve&&!Dt.size){const Nt=Math.max(ie.x,ie.z);Nt>7?(ue.set(j.x+Math.cos(He*1.5)*Nt*.5,0,j.z+Math.sin(He*1.5)*Nt*.5),ue.y=Math.max(ge(ue)+3.2+Nt*.07,j.y+ie.y+.78)):(ue.addScaledVector(ke,Math.min(1,Nt*.35)*Math.sin(He*1.5)),ue.y+=.18*Math.sin(He*2.6))}if(ue.y+=.055*Math.sin(he*1.45)+.02*Math.sin(he*2.7)+.28*ji+.42*yi,gn.copy(r.position),Xt(ue),$.multiplyScalar(1-2*ds*Ue).addScaledVector(me.subVectors(ue,r.position),ds*ds*Ue),r.position.addScaledVector($,Ue),r.position.y=Math.max(r.position.y,ge(r.position)+.78),me.subVectors(r.position,e.position),Math.abs(me.y)<.7){const Nt=me.setY(0).length();Nt<.66&&(Nt<.001&&me.set(1,0,0),me.normalize(),r.position.addScaledVector(me,.66-Nt),$.addScaledVector(me,-Math.min(0,$.dot(me))))}Ui();const Hn=$.length();me.subVectors(Je?j:gt<ce?ne:e.position,r.position),wt||Je||rt||pt||mt>8||Hn>1.5?Ce=0:gt>Ne&&(Ce=Math.sin(he*1.9)>0?.88:-.91,qe=gt+1.6+.4*Math.sin(he),Ne=gt+7+2*Math.sin(.6*he));const Us=Math.atan2(me.x,me.z)+Ce*(1-k(gt-qe,-.4,0)),ps=Us+yn(Math.atan2($.x,$.z)-Us)*k(Hn,3,5),ms=yn(ps-_e)*(1-Math.exp(-7*Ue));_e+=ms;const Zc=N(-Math.atan2(me.y,Math.hypot(me.x,me.z)),-.65,.68);O=W(O,Zc*(1-k(Hn,1,7))+.34*k(Hn,1,12)+.03*Math.sin(he*1.1)+.38*ji+.06*f.value,9,Ue),Fe=W(Fe,.045*Math.sin(he*.9)+.14*B*Math.sin(.74*he+1)-N(ms/Math.max(Ue,.001)*.05,-.3,.3),5,Ue),m.rotation.set(O,_e,Fe,"YXZ"),Ae.copy(me).normalize().applyQuaternion(Ge.copy(m.quaternion).invert()),l.value.x=W(l.value.x,N(Ae.x*1.7,-1,1),11,Ue),l.value.y=W(l.value.y,N(Ae.y*1.7,-1,1),11,Ue),d.quaternion.copy(e.quaternion);const gs=.1*yi*Math.cos(hs*Math.PI*4);r.scale.set(1-gs*.5,1+gs,1-gs*.5).multiplyScalar(.262*.86*S*(1+.012*Math.sin(2.3*he))),d.scale.setScalar(3.25+.8*yi+.15*Math.sin(he*1.69)+.26*f.value+.64*Math.max(ji,0)),o.value=he;const Jc=Math.min(Math.abs(he%7.6-2.4),Math.abs(he%7.6-6.65));if(a.value=k(Jc,.018,.1),T=E=0,Je&&dn(),an(Je),dt(),we+=Ue*(1+2.5*c.value),cn<.62){const Nt=cn/.62;for(let Ki=0;Ki<16;Ki++){const $i=Ki*Math.PI/8,Sr=.24+.68*Nt;ue.copy(Be),ue.x+=Math.cos($i)*Sr,ue.y+=(.28+.24*Math.sin($i*3))*Nt-.46*Nt*Nt,ue.z+=Math.sin($i)*Sr,U(ue,.48*(1-Nt),S*(1-Nt))}}for(let Nt=0;Nt<Math.floor(28*c.value);Nt++){const Ki=Nt*2.4+we*(.4+.2*Math.cos(Nt*5))*(Nt%2?1:-1),$i=(.48+.16*Math.cos(Nt*7))*(1+.5*c.value);ue.set(Math.cos(Ki)*$i,.35*Math.sin(Nt*2.8)+.1*Math.sin(he*.8+Nt),Math.sin(Ki)*$i),ue.addScaledVector($,-Math.min(.03+.16*(Nt/28),1.6/Math.max(.1,Hn))),ue.add(r.position),U(ue,.17+.29*c.value,S*(.55+.42*Math.sin(Nt*9+he*2.4)))}w.visible=E>0,w.material.opacity=S*(.67+.12*Math.sin(he*5)),w.geometry.setDrawRange(0,E),E&&(C.needsUpdate=!0),M.visible=T>0,b.setDrawRange(0,T),T&&(_.needsUpdate=x.needsUpdate=A.needsUpdate=!0)}function Tn(){h.abort(),s.removeEventListener("childadded",hn),s.removeEventListener("childremoved",hn),w.removeFromParent(),w.geometry.dispose(),w.material.dispose(),M.removeFromParent(),b.dispose(),M.material.dispose(),r.removeFromParent(),m.geometry.dispose(),m.material.dispose(),d.geometry.dispose(),d.material.dispose()}return{update:On,begin:Z,finish:be,build:Qe,flyTo:Se,building:()=>Dt.size>0||He<R,dispose:Tn,snapshot:()=>({placed:ee,welcomed:We,riding:_i,yaw:_e,pitch:O,roll:Fe,pos:r.position.clone(),home:(ye?G:D).clone()}),restore(he){ee=he.placed,We=he.welcomed,_i=he.riding??!1,_e=he.yaw,O=he.pitch,Fe=he.roll,r.position.copy(he.pos),D.copy(he.home)}}}function Xb(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=Xn,u=1.75*.28,f=1.75*.55,h=1.3,p=r-h,g=r+.24,y=new z(0,Math.max(n(0,0),p),0),m=()=>Math.max(0,r-y.y);let d=!1,b=0;const _=()=>!d&&ee===void 0&&y.y<=p+.001,x=()=>_()&&e.position.y<r;let A=1.62,M=0,w=0,C=-1;const T=new Set,E=new AbortController,U={signal:E.signal};let I=!1,N=0,k=-.15,W=N,G=k,$=0,j=0,ie=0,ue=0,me=0,Re=0,ke=0,se=0,ge=!1,ee,S=!1,_e,O=!1;const Fe=()=>document.pointerLockElement===t,He=()=>S||Fe(),R=()=>T.size>0||ge||me>0||ue>0||Math.abs(w)>.001||Math.abs($)+Math.abs(ie)+Math.abs(j)>.01,we=document.createElement("div");we.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",we.hidden=!0,t.parentElement?.append(we);function B(V,Q){if(!Number.isFinite(V)||!Number.isFinite(Q))return;const re=t.parentElement?.dataset,Ce=.0025*o(Number(re?.sensitivity)||1,.1,5);W-=V*Ce,G=o(G+Q*Ce*(re?.invertY==="true"?1:-1),-1.38,1.38)}function ce(){_e&&t.hasPointerCapture(_e.pointerId)&&t.releasePointerCapture(_e.pointerId),_e=void 0,O=!1}function de(){T.clear(),$=j=me=0,(d||_())&&(ie=0),ge=!1,S=!1,we.hidden=!0,ce(),N=W,k=G,ze()}function Ie(){de(),Fe()&&document.exitPointerLock()}function ye(V,Q){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(V)?(Q?T.has(V)||(T.add(V),V==="Space"&&!d&&!_()&&ee===void 0&&(me=.13),V==="KeyE"&&!d&&(ge=!0),V==="KeyG"&&!I&&ee===void 0&&!x()&&(d=!d,ie=me=0,d||(ue=Math.max(0,y.y-n(y.x,y.z))))):T.delete(V),!0):!1}window.addEventListener("summer:walk",V=>{const Q=V.detail;if(!Q||Q.captured===!1)return Ie();Q.captured===!0&&(S=!0,we.hidden=!1),S&&B(Q.dx??0,Q.dy??0),typeof Q.code=="string"&&typeof Q.down=="boolean"&&ye(Q.code,Q.down)},U);const Ye=V=>V.code||(V.key===" "?"Space":V.key.length===1?"Key"+V.key.toUpperCase():V.key);window.addEventListener("blur",Ie,U),window.addEventListener("focusin",V=>{V.target!==t&&Ie()},U),window.addEventListener("keydown",V=>{if(!I&&!He()||V.defaultPrevented||V.isComposing||V.metaKey||V.ctrlKey||V.altKey)return;const Q=V.target===window?document.activeElement:V.target;if(!(Q!==t&&Q!==document.body&&Q!==document.documentElement)){if(V.key==="Tab"||V.key==="Escape"){He()&&(V.preventDefault(),Ie());return}ye(Ye(V),!0)&&V.preventDefault()}},U),window.addEventListener("keyup",V=>ye(Ye(V),!1),U),document.addEventListener("pointerlockchange",()=>{if(!Fe())return de();if(!I)return Ie();ce(),we.hidden=!1},U),document.addEventListener("mousemove",V=>{Fe()&&B(V.movementX,V.movementY)},U),t.addEventListener("pointerdown",V=>{if(!(!I||He()||!V.isPrimary||V.button!==0||_e)&&(_e=V,t.setPointerCapture(V.pointerId),V.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},U),t.addEventListener("pointermove",V=>{if(!_e||_e.pointerId!==V.pointerId||He())return;const Q=V.clientX-_e.clientX,re=V.clientY-_e.clientY;!O&&Math.hypot(Q,re)<=6||(O=!0,B(Q*1.6,re*1.6),_e=V)},U),t.addEventListener("lostpointercapture",V=>{_e?.pointerId===V.pointerId&&ce()},U);const ne=(V,Q)=>n(V,Q,y.y+A);function D(V,Q){return V*V+Q*Q<=10816&&!i(V,Q,y.y,A)&&ne(V,Q)<=y.y+.45}function P(V,Q,re){if(re<=y.y||V*V+Q*Q>10816||ne(V,Q)>re||i(V,Q,re,A)||i(y.x,y.z,y.y,A+re-y.y))return!1;let Ce=y.y,Ne=re;for(let qe=0;qe<7;qe++){const X=(Ce+Ne)*.5;i(V,Q,X,A)?Ce=X:Ne=X}return w-=Ne-y.y,y.y=Ne,!0}function J(V,Q,re){const Ce=y.x,Ne=y.z;if(D(Ce+V,Ne+Q)||P(Ce+V,Ne+Q,re)){y.x+=V,y.z+=Q;return}let qe=0,X=0;for(let ot=0;ot<12;ot++){const bt=ot*Math.PI/6,Vt=Math.cos(bt),Rt=Math.sin(bt);D(Ce+.13*Vt,Ne+.13*Rt)||(qe+=Vt,X+=Rt)}const Pe=qe*qe+X*X;if(Pe<.01)return;const pe=V*qe+Q*X;if(pe>0&&pe*pe>.955*Pe*(V*V+Q*Q))return;const Ae=Math.max(0,pe)/Pe,Ge=V-Ae*qe,We=Q-Ae*X;D(Ce+Ge,Ne+We)?(y.x+=Ge,y.z+=We):D(Ce+V,Ne)?y.x+=V:D(Ce,Ne+Q)&&(y.z+=Q)}let le=0;function Ee(V){if(le-=V,le>0)return;le=.2;const{x:Q,y:re,z:Ce}=y,Ne=ne(Q,Ce);if(!i(Q,Ce,re,A)&&Ne<=re+.45)return!d&&!_()&&!R()&&!I&&!He()&&Math.abs(re-Ne)>.005&&!i(Q,Ce,re-.025,A);for(let qe=0;qe<=8;qe+=.2){const X=qe?24:1;for(let Pe=0;Pe<X;Pe++){const pe=N+Pe*Math.PI*2/X,Ae=Q+qe*Math.sin(pe),Ge=Ce+qe*Math.cos(pe);if(Ae*Ae+Ge*Ge>10816)continue;const We=ne(Ae,Ge),ot=d||_()||ue>0?Math.max(re,We):Math.max(p,We);if(!i(Ae,Ge,ot,A)){y.set(Ae,ot,Ge),$=ie=j=me=w=0,ue=d?0:Math.max(0,ot-Math.max(We,p)),ze();return}}}}function Me(V,Q){const{x:re,z:Ce}=y,Ne=y.y-V,qe=A-Q,X=Math.ceil(Math.max(Math.abs(Ne),Math.abs(Ne+qe))/.18);for(let Pe=1;Pe<=X;Pe++){if(!i(re,Ce,V+Ne*Pe/X,Q+qe*Pe/X))continue;let pe=(Pe-1)/X,Ae=Pe/X;for(let Ge=0;Ge<7;Ge++){const We=(pe+Ae)*.5;i(re,Ce,V+Ne*We,Q+qe*We)?Ae=We:pe=We}y.y=V+Ne*pe,A=Q+qe*pe,ie=0,Ne<0?ue=0:w=0;break}}function ze(){e.position.copy(y);const V=w>0&&i(y.x,y.z,y.y,A+w)?0:w;e.position.y+=(ee===void 0?A+V:1.06)+ke,e.rotation.set(k+se,N,0,"YXZ");const Q=Number(_())|Number(x())<<1|Number(d)<<2|+(ee!==void 0)<<3;C!==Q&&(C=Q,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:_(),underwater:x(),flying:d,riding:ee!==void 0}})))}ze();const Be=(V,Q)=>Number(T.has(V))-Number(T.has(Q));function ve(V,Q,re){I&&!Q&&Ie(),I=Q,I&&d&&(d=!1,ie=0,ue=Math.max(0,y.y-n(y.x,y.z))),V=o(V,0,.065);const Ce=Be("KeyD","KeyA"),Ne=Be("KeyS","KeyW"),qe=re?.({position:y,active:I||He(),interact:ge,throttle:-Ne,steer:Ce,dt:V});ge=!1;const X=ee;if(ee=qe,!(qe===void 0&&Ee(V))&&!I&&!He()&&!R()&&!_()&&X===void 0&&qe===void 0)return;if(qe!==void 0&&(X===void 0?(N=W=qe,k=G=-.23):(N+=qe-X,W+=qe-X)),W+=Be("ArrowLeft","ArrowRight")*2.2*V,G=o(G+Be("ArrowUp","ArrowDown")*1.6*V,-1.38,1.38),N=a(N,W,35,V),k=a(k,G,35,V),se=a(se,0,13,V),qe!==void 0){$=j=ie=ue=me=ke=w=0,ze();return}X!==void 0&&(A=_()?1.54:1.62);const pe=T.has("ShiftLeft")||T.has("ShiftRight"),Ae=_(),Ge=Be("Space","KeyC"),We=c(m(),u*.6,f),ot=d||Ae&&(x()||k<-.48)?k:0,bt=Ge||-Ne*Math.sin(ot),Vt=Ne*(Ge?1:Math.cos(ot)),gt=(d?pe?15:6:l(pe?5.2:2.25,pe?4:2.5,We))/Math.max(1,Math.hypot(Ce,Vt,bt)),Dt=Math.cos(N),jt=Math.sin(N),vi=d?9:Ae?7:14;$=a($,(Dt*Ce+jt*Vt)*gt,vi,V),j=a(j,(Dt*Vt-jt*Ce)*gt,vi,V);const Yt=y.x,Ni=y.z,zn=Math.ceil(Math.hypot($,j)*V/.075),_i=!d&&!Ae&&!ue&&!ie?y.y+.32:y.y;for(let Xt=0;Xt<zn;Xt++)J($*V/zn,j*V/zn,_i);const bn=y.y,un=A;let Bn=!1;const gn=ne(y.x,y.z);if(d){ie=a(ie,bt*gt,10,V);const Xt=Math.max(gn,p),Ui=bn+ie*V;y.y=o(Ui,Xt,Math.max(70,Xt)),Ui!==y.y&&(ie=0),A=a(A,1.62,8,V),ue=w=me=0}else if(Ae&&gn<=p){const Xt=r-gn,Ui=l(1.54,.48,c(Xt,h,h+.88)),Fn=bn+A>r-.16?.68:.055;ie=a(ie,bt?bt*gt:Fn,8,V);const F=bn+A+ie*V,Z=o(F,gn+Ui,g);Z!==F&&(ie=0),y.y=Math.max(gn,Z-1.54),A=Z-y.y,ue=w=me=0}else{const Xt=Math.max(gn,p);Ae&&(ie=0),me>0&&ue===0&&!Ae&&(ie=6.8,me=0),me=Math.max(0,me-V),ie<=0&&ue===0&&Math.abs(bn-Xt)<=.45?(y.y=Xt,Bn=!Ae):(y.y=Math.max(Xt,bn+(ie-12*V)*V),ie=y.y>Xt?ie-24*V:0),ue=Math.max(0,y.y-Xt),A=a(A,_()?1.54:1.62,8,V)}Me(bn,un);const ni=bn-y.y;Bn&&Math.abs(ni)>.12&&(w+=ni),w=a(o(w,-.35,.35),0,16,V);const hn=Math.hypot(y.x-Yt,y.z-Ni);if(d||_()||ue>0)b=0;else{b+=hn;const Xt=pe?1.12:.76;b>=Xt&&(b%=Xt,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:m()>.02,sprint:pe}})))}Re+=hn;const Yi=d||ue>0?0:Math.min(1,hn/Math.max(1e-5,V*5.2));M+=V*2.3+hn*.85;const qn=(Math.sin(M)*.02+Math.sin(M*.57)*.014)*c(y.y+A-r,.04,.22);ke=a(ke,_()?qn:Math.sin(5*Re)*.035*Yi,18,V),ze()}function Ve(){return{position:y.toArray(),eye:A,stroke:M,stepOffset:w,yaw:N,pitch:k,targetYaw:W,targetPitch:G,distance:Re,bob:ke,kick:se,vx:$,vz:j,vy:ie,lift:ue,jump:me,nativeCapture:S,playing:I,rideHeading:ee,flight:d,keys:[...T]}}function K(V){y.fromArray(V.position),d=V.flight??!1,le=b=0,A=V.eye??1.62,M=V.stroke??0,w=V.stepOffset??0,{yaw:N,pitch:k,targetYaw:W,targetPitch:G,distance:Re,bob:ke,kick:se,vx:$,vz:j,vy:ie,lift:ue,jump:me,nativeCapture:S,playing:I,rideHeading:ee}=V,T.clear();for(const Q of V.keys)T.add(Q);we.hidden=!He(),ze()}function fe(){d=ge=!1,b=0,ee=void 0,T.clear(),$=j=ie=ue=me=Re=w=ke=se=M=0,y.set(0,Math.max(n(0,0),p),0),N=W=0,k=G=-.15,A=_()?1.54:1.62,le=0,Ee(0),ze()}return{position:y,update:ve,captured:He,walking:R,swimming:_,waterDepth:m,underwater:x,flying:()=>d,riding:()=>ee!==void 0,snapshot:Ve,restore:K,reset:fe,cast(){I&&(se=.019)},dispose(V=!1){E.abort(),ce(),!V&&Fe()&&document.exitPointerLock(),we.remove()}}}const{sin:oo,cos:sf,PI:ua,hypot:rf}=Math,{clamp:qb}=Xn;function Tc(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?qb(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function Yb(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new z),u=(g,y)=>g*g+y*y<1e4&&e(g,y)>n+.14&&!t(g,y),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function h(g,y,m,d){if(!u(g,y))return!1;l[0].set(g,e(g,y),y);for(let b=1;b<=o;b++){const _=a==="circuit"?(b-1)*2*ua/o:a==="slalom"?b===1?0:b%2?-.58:.58:.37*oo((b-1)*1.2),x=oo(m+_),A=sf(m+_),M=l[b-1],w=b===1&&a!=="circuit"?4:d,C=l[b].set(M.x+w*x,0,M.z+w*A);if(!u(C.x,C.z))return!1;C.y=e(C.x,C.z);for(const E of[-c,c]){const U=C.x+A*E,I=C.z-x*E;if(!u(U,I)||Math.abs(e(U,I)-C.y)>.8)return!1}let T=M.y;for(let E=.21;E<w;E+=.21){const U=M.x+E*x,I=M.z+E*A,N=e(U,I);if(Math.abs(N-T)>.31||N<=n+.14||t(U,I))return!1;T=N}}return!0}const p=Math.atan2(r.x,r.z);for(const g of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const y of[5.6,4.3,3.5])if(h(i.x,i.z,p+g*ua/8,y))return l;f.sort(([g,y],[m,d])=>rf(g-i.x,y-i.z)-rf(m-i.x,d-i.z));for(const g of[5.6,4.3,3.5])for(const[y,m]of f)for(let d=0;d<16;d++)if(h(y,m,ua*.5+d*ua/8,g))return l;return[]}function jb(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new et;u.name="Sun run";const f=new _n({color:16755991}),h=new _n({color:16776160}),p=new _n({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),g=new _n({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),y=new uo(1,.055,8,56),m=new uo(.97,.019,6,56),d=new uo(1,.108,6,56),b=new Ca(1),_=new et;_.add(new st(y,f),new st(m,h),new st(d,g));const x=new st(y,p),A=new et;for(const ve of[!0,!1]){const Ve=new st(b,h);Ve.scale.set(ve?.105:.25,ve?.32:.085,.1),A.add(Ve)}_.add(A);const M=new tn,w=new Di(b,h,26);w.frustumCulled=!1;const C=new Di(b,f,9);C.frustumCulled=!1,u.add(_,x,w,C);const T=document.createElement("div");T.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const E=document.createElement("div");E.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const U=document.createElement("span"),I=document.createElement("span");U.style.color="#ffe095",E.append(U,I);const N=document.createElement("div");N.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",T.append(E,N);let k;function W(){if(!(document.hidden||!window.AudioContext))try{k??=new AudioContext,k.state==="suspended"&&k.resume().catch(()=>{})}catch{}}function G(ve,Ve=0){if(!k||k.state!=="running")return;const K=k.currentTime+Ve,fe=k.createOscillator(),V=k.createGain();fe.frequency.value=329.63*2**(ve/12),V.gain.setValueAtTime(1e-4,K),V.gain.exponentialRampToValueAtTime(.085,K+.009),V.gain.exponentialRampToValueAtTime(1e-4,K+.42),fe.connect(V),V.connect(k.destination),fe.onended=()=>{fe.disconnect(),V.disconnect()},fe.start(K),fe.stop(K+.43)}let $=Tc(!0),j,ie=!1,ue=0;const me=ve=>a.toggleAttribute("data-racing",ve);let Re=[],ke="idle",se="",ge=0,ee=0,S=0,_e=-10,O=0,Fe;const He=ve=>Math.max(0,ve).toFixed(2)+"s",R={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},we=new z,B=new z;function ce(ve,Ve){const K=Re[Ve-1],fe=Re[Ve];ve.position.copy(fe),ve.position.y+=Math.max(1.1,$.radius),ve.rotation.y=Math.atan2(K.x-fe.x,K.z-fe.z),ve.scale.setScalar($.radius)}function de(){const ve=Re[O],Ve=Re[O+1];ce(_,O+1),x.visible=O+1<$.count,x.visible&&ce(x,O+2);for(let K=0;K<C.count;K++)B.lerpVectors(ve,Ve,(K+1)/(C.count+1)),M.position.set(B.x,i(B.x,B.z)+.15,B.z),M.rotation.set(0,_.rotation.y,0),M.scale.set(.045,.06,.135),M.updateMatrix(),C.setMatrixAt(K,M.matrix);C.instanceMatrix.needsUpdate=!0}function Ie(){if(!(!Re.length||c()||l())){if(ie){const[ve,Ve]=Re,K=Math.atan2(ve.x-Ve.x,ve.z-Ve.z);n.restore({...n.snapshot(),position:ve.toArray(),yaw:K,targetYaw:K,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}ye()}}function ye(){ke="ready",ee=O=S=0,_e=-10,_.visible=C.visible=!0,w.visible=!1,de(),me(!1),I.style.color="white",U.textContent=R[$.layout],I.textContent="Run through the gold ring to start",N.textContent=""}function Ye(){Fe?.abort(),Fe=void 0,u.removeFromParent(),T.remove(),me(!1),ke="idle",Re=[],j=void 0,O=ee=ge=0}function ne(ve,Ve){if(j=ve,$=Tc(ve),e.getWorldDirection(we),Re=Ve??Yb($,i,r,o,n.position,we),a.append(T),S=0,!Re.length){ke="blocked",me(!1),u.removeFromParent(),U.textContent="No clear route",I.textContent="Try fewer rings",N.textContent="";return}se="summer.run."+JSON.stringify([$,Re.map(V=>[V.x.toFixed(1),V.z.toFixed(1)])]);try{ge=Number(So.getItem(se))||0}catch{ge=0}if(u.parent||s.add(u),ye(),Fe)return;Fe=new AbortController;const{signal:K}=Fe,fe=()=>{(ie||ke!=="ready")&&Ie()};window.addEventListener("keydown",V=>{V.repeat||V.isComposing||V.ctrlKey||V.altKey||V.metaKey||V.defaultPrevented||V.target instanceof HTMLElement&&V.target.matches("textarea,input,[contenteditable=true]")||!ie&&!n.captured()||(W(),V.code==="KeyR"&&fe())},{signal:K}),window.addEventListener("summer:walk",V=>{const Q=V.detail;Q?.code==="KeyR"&&Q.down&&fe(),Q?.down&&W()},{signal:K}),window.addEventListener("summer:restart",Ie,{signal:K}),t.addEventListener("pointerdown",W,{signal:K})}function D(ve){ke=ve?"expired":"finished",ue=S,me(!1),_.visible=x.visible=C.visible=!1;const Ve=!ve&&(!ge||ee<ge);if(Ve){ge=ee;try{So.setItem(se,String(ge))}catch{}}U.textContent=ve?"Time up":Ve?"Personal best":"Finished",I.textContent=He(ee),N.textContent=(ge&&!Ve?"Best "+He(ge)+" · ":"")+"R to retry",ve?(G(3),G(-2,.15)):(G(12,.09),G(16,.19),G(19,.3),G(24,.46))}function P(ve,Ve){return ve.layout===Ve.layout&&ve.count===Ve.count&&ve.seconds===Ve.seconds&&ve.radius===Ve.radius}function J(ve){return ve.length&&ve.every((Ve,K)=>{if(r(Ve.x,Ve.z))return!1;if(K===0)return!0;for(let fe=.05;fe<1;fe+=.05)if(B.lerpVectors(ve[K-1],Ve,fe),r(B.x,B.z))return!1;return!0})}function le(){if(Re.length)return{rules:$,route:Re,phase:ke,index:O,elapsed:ee,time:S,finishedAt:ue,progress:U.textContent,guide:N.textContent}}function Ee(ve,Ve){if(P(Tc(Ve),ve.rules)){if(!J(ve.route))return ne(Ve);Re!==ve.route&&ne(Ve,ve.route),{phase:ke,index:O,elapsed:ee,time:S,finishedAt:ue}=ve,ke==="running"?(me(!0),U.textContent=ve.progress,de()):(ke==="finished"||ke==="expired")&&(_.visible=x.visible=C.visible=!1,U.textContent=ve.progress,I.textContent=He(ee),N.textContent=ve.guide)}}function Me(ve,Ve,K=!1){const fe=K!==ie;if(ie=K,!Ve){ke!=="idle"&&Ye();return}if(j!==Ve){const re=Tc(Ve);P(re,$)&&J(Re)?j=Ve:ne(Ve)}S+=ve;const V=l()||c()||!ie&&(n.flying()||n.swimming());if(ke==="blocked"){T.hidden=V||S>5;return}if(fe){if(ie&&!c())Ie();else if(ye(),!ie&&!ve)return}if(V){T.hidden=!0,ke==="running"&&!l()&&ye(),me(!1);return}if((ke==="expired"||ke==="finished")&&!ie&&S-ue>5&&(ye(),S=12),ke==="running"&&!a.hasAttribute("data-racing")&&me(!0),T.hidden=!1,ke==="running"||ke==="ready"){if(A.rotation.z=S*.84,A.position.y=.09*oo(S*3),g.opacity=.23+.08*sf(S*4),ke==="running"){ee+=ve;const Pe=$.seconds-ee;if(I.textContent=He($.seconds?Pe:ee),I.style.color=$.seconds&&Pe<3?"#ffb99b":"white",$.seconds&&Pe<=0){D(!0);return}}const re=Re[O+1],Ce=re.x-n.position.x,Ne=re.z-n.position.z,qe=rf(Ce,Ne);e.getWorldDirection(we);const X=Math.atan2(we.x*Ne-we.z*Ce,we.x*Ce+we.z*Ne);ke==="ready"&&!ie&&S>9&&(qe>6||Math.abs(X)>1)&&(T.hidden=!0),Math.abs(X)>.78?N.textContent=X<0?"← Turn left":"Turn right →":ke==="running"?N.textContent="Shift to sprint · R to retry":N.textContent="WASD to move · Shift to sprint"+(ge?" · Best "+He(ge):""),qe<=$.radius*.92&&Math.abs(n.position.y-re.y)<1.6&&(_e=S,w.position.copy(_.position),w.rotation.copy(_.rotation),G([0,2,4,7,9,12,14,16][O%8]),n.cast(),ke="running",me(!0),U.textContent=++O+" / "+$.count,I.textContent=He($.seconds?$.seconds-ee:ee),O===$.count?D(!1):de())}const Q=S-_e;if(w.visible=Q<.54,w.visible){const re=Q/.54;for(let Ce=0;Ce<w.count;Ce++){const Ne=Ce*ua*2/w.count,qe=$.radius*(.8+re*(.8+.3*oo(Ce*3)));M.position.set(sf(Ne)*qe,oo(Ne)*qe-re*re*.7,oo(Ce)*re),M.rotation.set(re,Ne,Ne+re),M.scale.set(.17,.035,.06).multiplyScalar(1-re),M.updateMatrix(),w.setMatrixAt(Ce,M.matrix)}w.instanceMatrix.needsUpdate=!0}}function ze(){Ye(),k&&k.close().catch(()=>{}),w.dispose(),C.dispose();for(const ve of[y,m,d,b,h,f,p,g])ve.dispose()}function Be(){return{phase:ke,gate:O,total:$.count,elapsed:ee,best:ge}}return{update:Me,state:Be,save:le,resume:Ee,dispose:ze}}const oa=new z;function Ei(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;oa.copy(e),oa[n]=0,oa.normalize();const l=.5*o/(o+a),u=1-oa.angleTo(s)/c;return Math.sign(oa[t])===1?u*l:a/(o+a)+l+l*(1-u)}class Kb extends Ns{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,g=new z,y=.5/i;for(let m=0,d=0;m<u.length;m+=3,d+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*r,u[m+1]=l.y*Math.sign(a.y)+c.y*r,u[m+2]=l.z*Math.sign(a.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),h[d+0]=Ei(g,c,"z","y",r,n),h[d+1]=1-Ei(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),h[d+0]=1-Ei(g,c,"z","y",r,n),h[d+1]=1-Ei(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),h[d+0]=1-Ei(g,c,"x","z",r,e),h[d+1]=Ei(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),h[d+0]=1-Ei(g,c,"x","z",r,e),h[d+1]=1-Ei(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),h[d+0]=1-Ei(g,c,"x","y",r,e),h[d+1]=1-Ei(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),h[d+0]=Ei(g,c,"x","y",r,e),h[d+1]=1-Ei(g,c,"y","x",r,t);break}}}const tp={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},of=Math.PI/180;function $b([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new Kb(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new Ao(.5,20,12):new Ii(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:h,normal:p,uv:g}=f.attributes,y=new ct(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),m=new Float32Array(h.count*3),d=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let b=0;b<h.count;b++){let _=g.getX(b),x=g.getY(b);if(u){const M=Math.floor(b*3/h.count),w=M===0?o:i,C=M===1?o:r;_*=w/l,x*=C/l,a==="planks"&&C>w&&([_,x]=[x,-_])}else s!=="ball"&&Math.abs(p.getY(b))>.9999?(_*=i/l,x*=o/l):(_*=d,x*=r/l);g.setXY(b,_+e*.317,x+n*.413);const A=.88+.12*(h.getY(b)/r+.5);m[3*b]=y.r*A,m[3*b+1]=y.g*A,m[3*b+2]=y.b*A}return f.setAttribute("color",new on(m,3)),f.clearGroups(),f.rotateY(c*of).translate(e,t,n)}function Zb(s){const e=new et;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new et;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(tp,a[7])?a[7]:"paint",l=o.get(c)??[];l.push($b(a,c==="paint"?1:tp[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Ln({roughness:.7}):wb(a);l.vertexColors=!0;const u=new st(c.length===1?c[0]:wM(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return af.delete(s),e}function Jb(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const h=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:h,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*of),cos:Math.cos(u*of)})}return{radius:e,bodies:t}}const af=new WeakMap;function l0(s){let e=af.get(s);return e||(e=Jb(s),af.set(s,e)),e}function Qb(s){return l0(s).radius}function e2(s,e,t,n,i=0,r=1.62){for(const o of l0(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const b=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-b*b))}const u=e-o.x,f=t-o.z,{sin:h,cos:p}=o,g=o.a*l,y=o.b*l,m=Math.abs(u*p-f*h),d=Math.abs(u*h+f*p);if(!(m>g+n||d>y+n)){if(o.box){if(m<=g&&d<=y||Math.max(0,m-g)**2+Math.max(0,d-y)**2<n*n)return!0}else if(g===y){if(m*m+d*d<=(g+n)**2)return!0}else if((m/(g+n))**2+(d/(y+n))**2<=1)return!0}}return!1}function t2(s,e,t,n,i=-.75,r){const o=Sb(),a=new Map;new z,new z,new z,new z,new z;const c=new I1;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(m,d,b,_,x=!1){let A=1/0,M=-1/0;const w=x?12:2;for(let E=-w;E<=w;E++){const U=2.76*E/w;for(let I=-w;I<=w;I++){const N=2.15*I/w,k=t(m+_*U+b*N,d-b*U+_*N);A=Math.min(A,k),M=Math.max(M,k)}}const C=t(m+3.14*b,d+3.14*_),T=Math.max(C,M-.2);return{lo:A,hi:M,entry:C,base:T}}function h(m,d,b=d){}function p(m){m.removeFromParent(),m.traverse(d=>{if(d instanceof st){d.geometry.dispose();for(const b of[d.material].flat())b.dispose()}})}function g(m,d,b,_){if(m!=="bridge"&&m!=="house"&&m!=="tower")return{y:m==="water"||m==="boat"?i:t(d,b),depth:0,drop:0};const x=Math.sin(_),A=Math.cos(_),{lo:M,hi:w,base:C,entry:T}=f(d,b,x,A,!0);let E=C,U=M;if(m==="bridge"){const I=[-5,5].map(N=>t(d+N*x,b+N*A));E=Math.max(i+.06,...I.map(N=>N-.11)),U=Math.min(...I);for(const N of[-1.48,1.48])for(const k of[-5.39,-4.61,4.61,5.39])U=Math.min(U,t(d+N*A+k*x,b-N*x+k*A))}else m==="tower"&&(E=Math.max(t(d,b),w-.5));return{y:E,depth:E-U,drop:C-T}}function y(m=[],d=!0){if(!Array.isArray(m))return;const b=new Set;for(const x of m){if(!(x?.kind==="prop"?Array.isArray(x.pieces)&&x.pieces.length&&x.pieces.every(M=>Array.isArray(M)&&["box","ball","cylinder","cone"].includes(M[0])&&M.length>=8&&M.slice(1,7).every(Number.isFinite)&&Math.min(M[4],M[5],M[6])>0&&typeof M[7]=="string"&&Number.isFinite(M[8]??0)):["house","tower","bridge"].includes(x?.kind))||!x.id||b.has(x.id)||![x.x,x.z,x.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");b.add(x.id)}const _=new Set(a.keys());for(const x of m){_.delete(x.id);const A=JSON.stringify(x),M=a.get(x.id);if(M?.key===A)continue;const w=JSON.stringify([x.kind,x.x,x.z,x.yaw,x.color,x.pieces,x.anchor]);if(M?.structure===w){Bb(M.group,x.style,x.finishes),Object.assign(M.group.userData,{style:x.style,finishes:x.finishes}),d&&n.build(M.group),M.key=A;continue}const{x:C,z:T}=x,E=x.yaw??0,U=x.kind==="prop"?x.pieces:void 0,{y:I,depth:N,drop:k}=g(U&&x.anchor==="water"?"water":x.kind,C,T,E),W=U?Zb(U):Hb(x.kind,x.color,x.style,x.finishes,N,k);W.userData.summerPart=x.kind,W.userData.summerLevelId=x.id,Object.assign(W.userData,{style:x.style,finishes:x.finishes,stepDrop:k}),U&&(W.userData.pieces=U,W.userData.radius=Math.max(.6,Qb(U)+.28)),W.position.set(C,I,T),W.rotation.y=E,M&&p(M.group),s.add(W),a.set(x.id,{key:A,structure:w,group:W}),d&&n.build(W)}for(const x of _)p(a.get(x).group),a.delete(x)}return{sync:y,look:h,foundation:g,target:()=>l,baseHeight:(m,d,b,_=0)=>g(m,d,b,_).y,ids:()=>[...a.keys()],object:m=>a.get(m)?.group,floor(m,d,b){let _;for(const{group:x}of a.values()){const A=m-x.position.x,M=d-x.position.z;if(A*A+M*M>36)continue;const w=Math.sin(x.rotation.y),C=Math.cos(x.rotation.y),T=b===void 0?void 0:b-x.position.y,E=zb(x.name,A*C-M*w,A*w+M*C,x.userData.stepDrop,T);E!==void 0&&(_=Math.max(_??-1/0,x.position.y+E))}return _},update(m){let d=!1;for(const{group:b}of a.values())Ob(b,e.position,m)&&(d=!0);return d},blocks(m,d,b,_){for(const{group:x}of a.values()){const A=m-x.position.x,M=d-x.position.z;if(A*A+M*M>(x.userData.radius??6)**2)continue;const w=Math.sin(x.rotation.y),C=Math.cos(x.rotation.y),T=b===void 0?void 0:b-x.position.y;if(x.userData.pieces){if(e2(x.userData.pieces,A*C-M*w,A*w+M*C,.28,T,_))return!0}else if(kb(x.name,A*C-M*w,A*w+M*C,.28,x,T,_))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:m}of a.values())p(m)}}}const n2=!1,i2=!1,s2="day",r2=[],o2={rings:n2,swing:i2,mood:s2,builds:r2};document.documentElement.dataset.summerSketch="true";const{view:fn,part:Wn,commit:np,current:ip}=bM(),{scene:kn,renderer:eo,canvas:qs,camera:$n}=fn,Ac=Wn("sound",Gb,qs.parentElement),to="levels/main.level.json",sp=rb,rp=void 0;if(sp!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),Ac.update(a,!0),n.update(fn.time+=o,o,a||!n.building())},e=function(o){if(!ip())return;fn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=Wn("game",cb,sp,fn),n=Wn("gameCompanion",ep,kn,$n,void 0,void 0,!1);fn.ground=()=>0,fn.collisions=()=>!1,eo.shadowMap.enabled=eo.shadowMap.autoUpdate=!0;const i=np(void 0,{activeScene:to,getState:()=>({game:t.state(),eye:$n.position.toArray(),direction:$n.getWorldDirection(new z).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),Ac.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:h.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:g.save(),race:p.save()}},e=function(w){c.restore(w.boat),l.restore(w.rowing);const C=w.relay&&!d.swing?w.relay.home:w.player;h.restore({...C,keys:[],playing:!1,nativeCapture:fn.nativeCapture}),d.swing&&w.relay&&g.resume(w.relay),!d.swing&&d.rings&&w.race&&p.resume(w.race,d.rings)},t=function(w,C){const T=fn.time+=w;h.update(w,C,c.control),g.update(w,C,d.swing),f.update(w)&&(eo.shadowMap.needsUpdate=!0),f.look(T,C||h.captured()||h.walking(),h.captured()),m.update(C),Ac.update(C),p.update(w,!d.swing&&d.rings,C),i.update(T),o.update(T),u.update(T,w,C),c.update(T,C),l.update(T,w,C,h.position,d.rowing),y.update(C,d.mood),r.update($n.position),a.update(T);const E=new Set(d.builds?.map(k=>k.id)??[]),U=new Set([]);if(rp?.previousLevel!==d.activeScene||!E.equals(U)||rp?.irrigationCached===!1){d.irrigation={};for(const k of d.builds??[])if(k.kind==="plot"&&k.x!==void 0&&k.z!==void 0){const G=Math.hypot(k.x,k.z)<30&&Math.abs((k.y??0)-b)<5;d.irrigation[k.id]=G;const $=f.object(k.id);$&&($.traverse(j=>{j.userData&&j.userData.waterDrop&&(j.userData.waterDrop.visible=G),j.userData&&j.userData.glowMat&&(j.material.opacity=G?1:.7,j.material.needsUpdate=!0)}),k.watered=G)}}},n=function(w){if(!ip())return;fn.frame=requestAnimationFrame(n);const C=x.getMode()==="play";if(!C&&!h.captured()&&!h.walking()&&w>M&&w-M<32.333333333333336)return;const T=Math.min(.06,(w-M)/1e3);M=w,C||t(T,!1),x.tick(T,E=>t(E,!0))};fn.parts.has("game")&&($n.copy(new Un(68,$n.aspect,.08,1200),!1),kn.background=kn.environment=kn.fog=null);const i=Wn("mountains",gb,kn),r=Wn("valley",ub,kn,eo),o=Wn("grass",Cb,kn,r.ground),a=Wn("water",xb,kn,eo,$n),c=Wn("boat",Tb,kn,a.level,qs.parentElement,r.ground,fn.blocks),l=Wn("rowingChallenge",yb,kn,qs.parentElement,a.level,c),u=Wn("summer",ep,kn,$n,r.ground,r.avoidance),f=Wn("site",t2,kn,$n,r.ground,u,a.level,r.clearSite);fn.ground=(w,C,T)=>f.floor(w,C,T)??r.ground(w,C);const h=Wn("player",Xb,kn,$n,qs,fn.support,fn.blocks,a.level),p=Wn("pulse",jb,kn,$n,qs,h,fn.support,fn.blocks,a.level),g=Wn("swing",Ub,kn,$n,qs,h),y=Wn("direction",Ib,kn,qs),m=Wn("hand",Vb,kn,$n,qs,f,fn.place,fn.finish);let d=o2;const b=-.75;f.sync(d.builds,!1),d.irrigation=d.irrigation??{};let _;fn.bridge?.getMode()==="play"&&(_=s());const x=np(h,{activeScene:to,getState:()=>({swimming:h.swimming(),underwater:h.underwater(),flying:h.flying(),swing:g.state(),mood:y.state(),rowing:l.state(),race:p.state(),player:h.position.toArray(),boat:c.state(),rings:d.rings,builds:f.ids(),eye:$n.position.toArray(),direction:$n.getWorldDirection(new z).toArray(),target:f.target()}),setMode(w){const C=w==="play";Ac.update(C),m.update(C),C&&(_&&(p.update(0,!d.swing&&d.rings,!1),g.update(0,!1,d.swing)),_??=s(),c.reset(),l.reset(),h.reset()),p.update(0,!d.swing&&d.rings,C),g.update(0,C,d.swing),C||(h.update(0,!1),_&&(e(_),_=void 0),f.look(fn.time,!1))},loadScene:A},u.build,t);window.addEventListener("summer:water-plot",w=>{const C=d.builds?.filter(T=>T.kind==="plot")??[];for(const T of C){d.irrigation||(d.irrigation={}),d.irrigation[T.id]=!0;const E=f.object(T.id);E&&E.traverse(U=>{U instanceof st&&(U.userData&&U.userData.glowMat&&(U.userData.glowMat.opacity=1),U.material&&(U.material.needsUpdate=!0))})}});async function A(w){const C=++fn.levelVersion;if(w.replace(/^\.\//,"")!==to)throw new Error("Unknown level "+w);const T=await fetch("./"+to,{cache:"no-store"});if(!T.ok)throw new Error("Cannot load "+to);const E=await T.json();if(C===fn.levelVersion){if(!Array.isArray(E?.builds))throw new Error("Incomplete level. Kept the current world.");if(fn.options.loadScene!==A)return fn.options.loadScene?.(to);f.sync(E.builds),eo.shadowMap.needsUpdate=!0,d=E}}let M=performance.now();n(M)}document.querySelector("#summer-loader")?.remove();const a2=document.getElementById("loader-overlay"),c2=document.getElementById("loader-percent");document.getElementById("loader-subtext");const l2=document.getElementById("loader-progress-fill");setTimeout(()=>{a2.classList.add("is-hidden")},1e3);let aa=0;const u2=setInterval(()=>{aa+=Math.random()*15,aa>=95&&(aa=95,clearInterval(u2)),c2.textContent=Math.round(aa)+"%",l2.style.width=aa+"%"},200);
