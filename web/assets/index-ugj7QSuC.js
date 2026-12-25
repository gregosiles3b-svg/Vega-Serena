(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ph="172",Rg=0,Bd=1,Cg=2,D0=1,N0=2,Ys=3,Es=0,gi=1,Pi=2,br=0,No=1,ja=2,Hd=3,Vd=4,Pg=5,Fr=100,Lg=101,Ig=102,Dg=103,Ng=104,Ug=200,kg=201,Fg=202,zg=203,mu=204,gu=205,Og=206,Bg=207,Hg=208,Vg=209,Gg=210,Wg=211,Xg=212,qg=213,Yg=214,xu=0,vu=1,yu=2,Bo=3,_u=4,bu=5,Mu=6,wu=7,U0=0,jg=1,$g=2,Mr=0,Kg=1,Zg=2,Jg=3,Qg=4,e1=5,t1=6,n1=7,Su="attached",i1="detached",k0=300,Ho=301,Vo=302,Eu=303,Tu=304,Ul=306,Ts=1e3,yr=1001,Pl=1002,xi=1003,F0=1004,Oa=1005,bi=1006,_l=1007,$s=1008,As=1009,z0=1010,O0=1011,$a=1012,mh=1013,Vr=1014,cs=1015,Zo=1016,gh=1017,xh=1018,Go=1020,B0=35902,H0=1021,V0=1022,Hi=1023,G0=1024,W0=1025,Uo=1026,Wo=1027,kl=1028,vh=1029,X0=1030,yh=1031,_h=1033,bl=33776,Ml=33777,wl=33778,Sl=33779,Au=35840,Ru=35841,Cu=35842,Pu=35843,Lu=36196,Iu=37492,Du=37496,Nu=37808,Uu=37809,ku=37810,Fu=37811,zu=37812,Ou=37813,Bu=37814,Hu=37815,Vu=37816,Gu=37817,Wu=37818,Xu=37819,qu=37820,Yu=37821,El=36492,ju=36494,$u=36495,q0=36283,Ku=36284,Zu=36285,Ju=36286,Ka=2300,Za=2301,Mf=2302,Gd=2400,Wd=2401,Xd=2402,s1=2500,r1=0,Y0=1,Qu=2,o1=3200,a1=3201,j0=0,c1=1,vr="",An="srgb",vi="srgb-linear",Ll="linear",pn="srgb",so=7680,qd=519,l1=512,f1=513,u1=514,$0=515,h1=516,d1=517,p1=518,m1=519,eh=35044,g1=35048,Yd="300 es",Ks=2e3,Il=2001;class Jo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jd=1234567;const Va=Math.PI/180,Xo=180/Math.PI;function Vi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(si[s&255]+si[s>>8&255]+si[s>>16&255]+si[s>>24&255]+"-"+si[e&255]+si[e>>8&255]+"-"+si[e>>16&15|64]+si[e>>24&255]+"-"+si[t&63|128]+si[t>>8&255]+"-"+si[t>>16&255]+si[t>>24&255]+si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]).toLowerCase()}function Bt(s,e,t){return Math.max(e,Math.min(t,s))}function bh(s,e){return(s%e+e)%e}function x1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function v1(s,e,t){return s!==e?(t-s)/(e-s):0}function Ga(s,e,t){return(1-t)*s+t*e}function y1(s,e,t,n){return Ga(s,e,1-Math.exp(-t*n))}function _1(s,e=1){return e-Math.abs(bh(s,e*2)-e)}function b1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function M1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function w1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function S1(s,e){return s+Math.random()*(e-s)}function E1(s){return s*(.5-Math.random())}function T1(s){s!==void 0&&(jd=s);let e=jd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A1(s){return s*Va}function R1(s){return s*Xo}function C1(s){return(s&s-1)===0&&s!==0}function P1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function L1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function I1(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),v=o((n-e)/2);switch(i){case"XYX":s.set(a*f,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*f,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*f,a*l);break;case"XZX":s.set(a*f,c*v,c*m,a*l);break;case"YXY":s.set(c*m,a*f,c*v,a*l);break;case"ZYZ":s.set(c*v,c*m,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function as(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ai={DEG2RAD:Va,RAD2DEG:Xo,generateUUID:Vi,clamp:Bt,euclideanModulo:bh,mapLinear:x1,inverseLerp:v1,lerp:Ga,damp:y1,pingpong:_1,smoothstep:b1,smootherstep:M1,randInt:w1,randFloat:S1,randFloatSpread:E1,seededRandom:T1,degToRad:A1,radToDeg:R1,isPowerOfTwo:C1,ceilPowerOfTwo:P1,floorPowerOfTwo:L1,setQuaternionFromProperEuler:I1,normalize:cn,denormalize:as};class st{constructor(e=0,t=0){st.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(e,t,n,i,r,o,a,c,l){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=i,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],d=n[2],m=n[5],v=n[8],M=i[0],x=i[3],p=i[6],S=i[1],b=i[4],y=i[7],L=i[2],w=i[5],R=i[8];return r[0]=o*M+a*S+c*L,r[3]=o*x+a*b+c*w,r[6]=o*p+a*y+c*R,r[1]=l*M+f*S+u*L,r[4]=l*x+f*b+u*w,r[7]=l*p+f*y+u*R,r[2]=d*M+m*S+v*L,r[5]=d*x+m*b+v*w,r[8]=d*p+m*y+v*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,d=a*c-f*r,m=l*r-o*c,v=t*u+n*d+i*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/v;return e[0]=u*M,e[1]=(i*l-f*n)*M,e[2]=(a*n-i*o)*M,e[3]=d*M,e[4]=(f*t-i*c)*M,e[5]=(i*r-a*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wf.makeScale(e,t)),this}rotate(e){return this.premultiply(wf.makeRotation(-e)),this}translate(e,t){return this.premultiply(wf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wf=new Ft;function K0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ja(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function D1(){const s=Ja("canvas");return s.style.display="block",s}const $d={};function Co(s){s in $d||($d[s]=!0,console.warn(s))}function N1(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function U1(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function k1(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Kd=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F1(){const s={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pn&&(i.r=Zs(i.r),i.g=Zs(i.g),i.b=Zs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pn&&(i.r=ko(i.r),i.g=ko(i.g),i.b=ko(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vr?Ll:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[vi]:{primaries:e,whitePoint:n,transfer:Ll,toXYZ:Kd,fromXYZ:Zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:pn,toXYZ:Kd,fromXYZ:Zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),s}const en=F1();function Zs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ko(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ro;class z1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ro===void 0&&(ro=Ja("canvas")),ro.width=e.width,ro.height=e.height;const n=ro.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ro}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ja("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Zs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zs(t[n]/255)*255):t[n]=Zs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let O1=0;class Z0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Sf(i[o].image)):r.push(Sf(i[o]))}else r=Sf(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Sf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?z1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let B1=0;class Pn extends Jo{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,n=yr,i=yr,r=bi,o=$s,a=Hi,c=As,l=Pn.DEFAULT_ANISOTROPY,f=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Vi(),this.name="",this.source=new Z0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==k0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=k0;Pn.DEFAULT_ANISOTROPY=1;class Yt{constructor(e=0,t=0,n=0,i=1){Yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],f=c[4],u=c[8],d=c[1],m=c[5],v=c[9],M=c[2],x=c[6],p=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-M)<.01&&Math.abs(v-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+M)<.1&&Math.abs(v+x)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,y=(m+1)/2,L=(p+1)/2,w=(f+d)/4,R=(u+M)/4,I=(v+x)/4;return b>y&&b>L?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=w/n,r=R/n):y>L?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=I/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=R/r,i=I/r),this.set(n,i,r,t),this}let S=Math.sqrt((x-v)*(x-v)+(u-M)*(u-M)+(d-f)*(d-f));return Math.abs(S)<.001&&(S=1),this.x=(x-v)/S,this.y=(u-M)/S,this.z=(d-f)/S,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this.w=Bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this.w=Bt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class H1 extends Jo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Z0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Er extends H1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class J0 extends Pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xi,this.minFilter=xi,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class V1 extends Pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xi,this.minFilter=xi,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rs{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],f=n[i+2],u=n[i+3];const d=r[o+0],m=r[o+1],v=r[o+2],M=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=v,e[t+3]=M;return}if(u!==M||c!==d||l!==m||f!==v){let x=1-a;const p=c*d+l*m+f*v+u*M,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const L=Math.sqrt(b),w=Math.atan2(L,p*S);x=Math.sin(x*w)/L,a=Math.sin(a*w)/L}const y=a*S;if(c=c*x+d*y,l=l*x+m*y,f=f*x+v*y,u=u*x+M*y,x===1-a){const L=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=L,l*=L,f*=L,u*=L}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],f=n[i+3],u=r[o],d=r[o+1],m=r[o+2],v=r[o+3];return e[t]=a*v+f*u+c*m-l*d,e[t+1]=c*v+f*d+l*u-a*m,e[t+2]=l*v+f*m+a*d-c*u,e[t+3]=f*v-a*u-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(i/2),u=a(r/2),d=c(n/2),m=c(i/2),v=c(r/2);switch(o){case"XYZ":this._x=d*f*u+l*m*v,this._y=l*m*u-d*f*v,this._z=l*f*v+d*m*u,this._w=l*f*u-d*m*v;break;case"YXZ":this._x=d*f*u+l*m*v,this._y=l*m*u-d*f*v,this._z=l*f*v-d*m*u,this._w=l*f*u+d*m*v;break;case"ZXY":this._x=d*f*u-l*m*v,this._y=l*m*u+d*f*v,this._z=l*f*v+d*m*u,this._w=l*f*u-d*m*v;break;case"ZYX":this._x=d*f*u-l*m*v,this._y=l*m*u+d*f*v,this._z=l*f*v-d*m*u,this._w=l*f*u+d*m*v;break;case"YZX":this._x=d*f*u+l*m*v,this._y=l*m*u+d*f*v,this._z=l*f*v-d*m*u,this._w=l*f*u-d*m*v;break;case"XZY":this._x=d*f*u-l*m*v,this._y=l*m*u-d*f*v,this._z=l*f*v+d*m*u,this._w=l*f*u+d*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],d=n+a+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>u){const m=2*Math.sqrt(1+n-a-u);this._w=(f-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>u){const m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+f)/m}else{const m=2*Math.sqrt(1+u-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+i*l-r*c,this._y=i*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-i*a,this._w=o*f-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,d=Math.sin(t*f)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),f=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*f,this.y=n+c*f+a*l-r*u,this.z=i+c*u+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ef.copy(this).projectOnVector(e),this.sub(Ef)}reflect(e){return this.sub(Ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ef=new O,Jd=new Rs;class Hn{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ns.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ns.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ns.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ns):ns.fromBufferAttribute(r,o),ns.applyMatrix4(e.matrixWorld),this.expandByPoint(ns);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zc.copy(n.boundingBox)),zc.applyMatrix4(e.matrixWorld),this.union(zc)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ns),ns.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),Oc.subVectors(this.max,_a),oo.subVectors(e.a,_a),ao.subVectors(e.b,_a),co.subVectors(e.c,_a),or.subVectors(ao,oo),ar.subVectors(co,ao),Rr.subVectors(oo,co);let t=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Rr.z,Rr.y,or.z,0,-or.x,ar.z,0,-ar.x,Rr.z,0,-Rr.x,-or.y,or.x,0,-ar.y,ar.x,0,-Rr.y,Rr.x,0];return!Tf(t,oo,ao,co,Oc)||(t=[1,0,0,0,1,0,0,0,1],!Tf(t,oo,ao,co,Oc))?!1:(Bc.crossVectors(or,ar),t=[Bc.x,Bc.y,Bc.z],Tf(t,oo,ao,co,Oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ns).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ns).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hs=[new O,new O,new O,new O,new O,new O,new O,new O],ns=new O,zc=new Hn,oo=new O,ao=new O,co=new O,or=new O,ar=new O,Rr=new O,_a=new O,Oc=new O,Bc=new O,Cr=new O;function Tf(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Cr.fromArray(s,r);const a=i.x*Math.abs(Cr.x)+i.y*Math.abs(Cr.y)+i.z*Math.abs(Cr.z),c=e.dot(Cr),l=t.dot(Cr),f=n.dot(Cr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const G1=new Hn,ba=new O,Af=new O;class fs{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):G1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);const t=ba.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ba,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(Af)),this.expandByPoint(ba.copy(e.center).sub(Af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vs=new O,Rf=new O,Hc=new O,cr=new O,Cf=new O,Vc=new O,Pf=new O;class Gr{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vs.copy(this.origin).addScaledVector(this.direction,t),Vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Rf.copy(e).add(t).multiplyScalar(.5),Hc.copy(t).sub(e).normalize(),cr.copy(this.origin).sub(Rf);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Hc),a=cr.dot(this.direction),c=-cr.dot(Hc),l=cr.lengthSq(),f=Math.abs(1-o*o);let u,d,m,v;if(f>0)if(u=o*c-a,d=o*a-c,v=r*f,u>=0)if(d>=-v)if(d<=v){const M=1/f;u*=M,d*=M,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-v?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=v?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Rf).addScaledVector(Hc,d),m}intersectSphere(e,t){Vs.subVectors(e.center,this.origin);const n=Vs.dot(this.direction),i=Vs.dot(Vs)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vs)!==null}intersectTriangle(e,t,n,i,r){Cf.subVectors(t,e),Vc.subVectors(n,e),Pf.crossVectors(Cf,Vc);let o=this.direction.dot(Pf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cr.subVectors(this.origin,e);const c=a*this.direction.dot(Vc.crossVectors(cr,Vc));if(c<0)return null;const l=a*this.direction.dot(Cf.cross(cr));if(l<0||c+l>o)return null;const f=-a*cr.dot(Pf);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,t,n,i,r,o,a,c,l,f,u,d,m,v,M,x){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,f,u,d,m,v,M,x)}set(e,t,n,i,r,o,a,c,l,f,u,d,m,v,M,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=d,p[3]=m,p[7]=v,p[11]=M,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/lo.setFromMatrixColumn(e,0).length(),r=1/lo.setFromMatrixColumn(e,1).length(),o=1/lo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*f,m=o*u,v=a*f,M=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=m+v*l,t[5]=d-M*l,t[9]=-a*c,t[2]=M-d*l,t[6]=v+m*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*f,m=c*u,v=l*f,M=l*u;t[0]=d+M*a,t[4]=v*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=m*a-v,t[6]=M+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*f,m=c*u,v=l*f,M=l*u;t[0]=d-M*a,t[4]=-o*u,t[8]=v+m*a,t[1]=m+v*a,t[5]=o*f,t[9]=M-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*f,m=o*u,v=a*f,M=a*u;t[0]=c*f,t[4]=v*l-m,t[8]=d*l+M,t[1]=c*u,t[5]=M*l+d,t[9]=m*l-v,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,m=o*l,v=a*c,M=a*l;t[0]=c*f,t[4]=M-d*u,t[8]=v*u+m,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=m*u+v,t[10]=d-M*u}else if(e.order==="XZY"){const d=o*c,m=o*l,v=a*c,M=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=d*u+M,t[5]=o*f,t[9]=m*u-v,t[2]=v*u-m,t[6]=a*f,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W1,e,X1)}lookAt(e,t,n){const i=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),lr.crossVectors(n,Ai),lr.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),lr.crossVectors(n,Ai)),lr.normalize(),Gc.crossVectors(Ai,lr),i[0]=lr.x,i[4]=Gc.x,i[8]=Ai.x,i[1]=lr.y,i[5]=Gc.y,i[9]=Ai.y,i[2]=lr.z,i[6]=Gc.z,i[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],d=n[9],m=n[13],v=n[2],M=n[6],x=n[10],p=n[14],S=n[3],b=n[7],y=n[11],L=n[15],w=i[0],R=i[4],I=i[8],P=i[12],C=i[1],z=i[5],N=i[9],k=i[13],H=i[2],X=i[6],W=i[10],q=i[14],j=i[3],oe=i[7],ce=i[11],pe=i[15];return r[0]=o*w+a*C+c*H+l*j,r[4]=o*R+a*z+c*X+l*oe,r[8]=o*I+a*N+c*W+l*ce,r[12]=o*P+a*k+c*q+l*pe,r[1]=f*w+u*C+d*H+m*j,r[5]=f*R+u*z+d*X+m*oe,r[9]=f*I+u*N+d*W+m*ce,r[13]=f*P+u*k+d*q+m*pe,r[2]=v*w+M*C+x*H+p*j,r[6]=v*R+M*z+x*X+p*oe,r[10]=v*I+M*N+x*W+p*ce,r[14]=v*P+M*k+x*q+p*pe,r[3]=S*w+b*C+y*H+L*j,r[7]=S*R+b*z+y*X+L*oe,r[11]=S*I+b*N+y*W+L*ce,r[15]=S*P+b*k+y*q+L*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],d=e[10],m=e[14],v=e[3],M=e[7],x=e[11],p=e[15];return v*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*m-n*c*m)+M*(+t*c*m-t*l*d+r*o*d-i*o*m+i*l*f-r*c*f)+x*(+t*l*u-t*a*m-r*o*u+n*o*m+r*a*f-n*l*f)+p*(-i*a*f-t*c*u+t*a*d+i*o*u-n*o*d+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],d=e[10],m=e[11],v=e[12],M=e[13],x=e[14],p=e[15],S=u*x*l-M*d*l+M*c*m-a*x*m-u*c*p+a*d*p,b=v*d*l-f*x*l-v*c*m+o*x*m+f*c*p-o*d*p,y=f*M*l-v*u*l+v*a*m-o*M*m-f*a*p+o*u*p,L=v*u*c-f*M*c-v*a*d+o*M*d+f*a*x-o*u*x,w=t*S+n*b+i*y+r*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=S*R,e[1]=(M*d*r-u*x*r-M*i*m+n*x*m+u*i*p-n*d*p)*R,e[2]=(a*x*r-M*c*r+M*i*l-n*x*l-a*i*p+n*c*p)*R,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*m-n*c*m)*R,e[4]=b*R,e[5]=(f*x*r-v*d*r+v*i*m-t*x*m-f*i*p+t*d*p)*R,e[6]=(v*c*r-o*x*r-v*i*l+t*x*l+o*i*p-t*c*p)*R,e[7]=(o*d*r-f*c*r+f*i*l-t*d*l-o*i*m+t*c*m)*R,e[8]=y*R,e[9]=(v*u*r-f*M*r-v*n*m+t*M*m+f*n*p-t*u*p)*R,e[10]=(o*M*r-v*a*r+v*n*l-t*M*l-o*n*p+t*a*p)*R,e[11]=(f*a*r-o*u*r-f*n*l+t*u*l+o*n*m-t*a*m)*R,e[12]=L*R,e[13]=(f*M*i-v*u*i+v*n*d-t*M*d-f*n*x+t*u*x)*R,e[14]=(v*a*i-o*M*i-v*n*c+t*M*c+o*n*x-t*a*x)*R,e[15]=(o*u*i-f*a*i+f*n*c-t*u*c-o*n*d+t*a*d)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,f*a+n,f*c-i*o,0,l*c-i*a,f*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,u=a+a,d=r*l,m=r*f,v=r*u,M=o*f,x=o*u,p=a*u,S=c*l,b=c*f,y=c*u,L=n.x,w=n.y,R=n.z;return i[0]=(1-(M+p))*L,i[1]=(m+y)*L,i[2]=(v-b)*L,i[3]=0,i[4]=(m-y)*w,i[5]=(1-(d+p))*w,i[6]=(x+S)*w,i[7]=0,i[8]=(v+b)*R,i[9]=(x-S)*R,i[10]=(1-(d+M))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=lo.set(i[0],i[1],i[2]).length();const o=lo.set(i[4],i[5],i[6]).length(),a=lo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],is.copy(this);const l=1/r,f=1/o,u=1/a;return is.elements[0]*=l,is.elements[1]*=l,is.elements[2]*=l,is.elements[4]*=f,is.elements[5]*=f,is.elements[6]*=f,is.elements[8]*=u,is.elements[9]*=u,is.elements[10]*=u,t.setFromRotationMatrix(is),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ks){const c=this.elements,l=2*r/(t-e),f=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let m,v;if(a===Ks)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Il)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ks){const c=this.elements,l=1/(t-e),f=1/(n-i),u=1/(o-r),d=(t+e)*l,m=(n+i)*f;let v,M;if(a===Ks)v=(o+r)*u,M=-2*u;else if(a===Il)v=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=M,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const lo=new O,is=new Mt,W1=new O(0,0,0),X1=new O(1,1,1),lr=new O,Gc=new O,Ai=new O,Qd=new Mt,ep=new Rs;class ls{constructor(e=0,t=0,n=0,i=ls.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],f=i[9],u=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ep.setFromEuler(this),this.setFromQuaternion(ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ls.DEFAULT_ORDER="XYZ";class Mh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let q1=0;const tp=new O,fo=new Rs,Gs=new Mt,Wc=new O,Ma=new O,Y1=new O,j1=new Rs,np=new O(1,0,0),ip=new O(0,1,0),sp=new O(0,0,1),rp={type:"added"},$1={type:"removed"},uo={type:"childadded",child:null},Lf={type:"childremoved",child:null};class fn extends Jo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new O,t=new ls,n=new Rs,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Ft}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(np,e)}rotateY(e){return this.rotateOnAxis(ip,e)}rotateZ(e){return this.rotateOnAxis(sp,e)}translateOnAxis(e,t){return tp.copy(e).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(np,e)}translateY(e){return this.translateOnAxis(ip,e)}translateZ(e){return this.translateOnAxis(sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wc.copy(e):Wc.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gs.lookAt(Ma,Wc,this.up):Gs.lookAt(Wc,Ma,this.up),this.quaternion.setFromRotationMatrix(Gs),i&&(Gs.extractRotation(i.matrixWorld),fo.setFromRotationMatrix(Gs),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rp),uo.child=e,this.dispatchEvent(uo),uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($1),Lf.child=e,this.dispatchEvent(Lf),Lf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rp),uo.child=e,this.dispatchEvent(uo),uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,Y1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,j1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=i,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}fn.DEFAULT_UP=new O(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ss=new O,Ws=new O,If=new O,Xs=new O,ho=new O,po=new O,op=new O,Df=new O,Nf=new O,Uf=new O,kf=new Yt,Ff=new Yt,zf=new Yt;class Li{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ss.subVectors(e,t),i.cross(ss);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ss.subVectors(i,t),Ws.subVectors(n,t),If.subVectors(e,t);const o=ss.dot(ss),a=ss.dot(Ws),c=ss.dot(If),l=Ws.dot(Ws),f=Ws.dot(If),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,m=(l*c-a*f)*d,v=(o*f-a*c)*d;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xs)===null?!1:Xs.x>=0&&Xs.y>=0&&Xs.x+Xs.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xs.x),c.addScaledVector(o,Xs.y),c.addScaledVector(a,Xs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return kf.setScalar(0),Ff.setScalar(0),zf.setScalar(0),kf.fromBufferAttribute(e,t),Ff.fromBufferAttribute(e,n),zf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(kf,r.x),o.addScaledVector(Ff,r.y),o.addScaledVector(zf,r.z),o}static isFrontFacing(e,t,n,i){return ss.subVectors(n,t),Ws.subVectors(e,t),ss.cross(Ws).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ss.subVectors(this.c,this.b),Ws.subVectors(this.a,this.b),ss.cross(Ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Li.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;ho.subVectors(i,n),po.subVectors(r,n),Df.subVectors(e,n);const c=ho.dot(Df),l=po.dot(Df);if(c<=0&&l<=0)return t.copy(n);Nf.subVectors(e,i);const f=ho.dot(Nf),u=po.dot(Nf);if(f>=0&&u<=f)return t.copy(i);const d=c*u-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ho,o);Uf.subVectors(e,r);const m=ho.dot(Uf),v=po.dot(Uf);if(v>=0&&m<=v)return t.copy(r);const M=m*l-c*v;if(M<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(po,a);const x=f*v-m*u;if(x<=0&&u-f>=0&&m-v>=0)return op.subVectors(r,i),a=(u-f)/(u-f+(m-v)),t.copy(i).addScaledVector(op,a);const p=1/(x+M+d);return o=M*p,a=d*p,t.copy(n).addScaledVector(ho,o).addScaledVector(po,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},Xc={h:0,s:0,l:0};function Of(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class vt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,en.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=en.workingColorSpace){return this.r=e,this.g=t,this.b=n,en.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=en.workingColorSpace){if(e=bh(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Of(o,r,e+1/3),this.g=Of(o,r,e),this.b=Of(o,r,e-1/3)}return en.toWorkingColorSpace(this,i),this}setStyle(e,t=An){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){const n=Q0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}copyLinearToSRGB(e){return this.r=ko(e.r),this.g=ko(e.g),this.b=ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return en.fromWorkingColorSpace(ri.copy(this),e),Math.round(Bt(ri.r*255,0,255))*65536+Math.round(Bt(ri.g*255,0,255))*256+Math.round(Bt(ri.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=en.workingColorSpace){en.fromWorkingColorSpace(ri.copy(this),t);const n=ri.r,i=ri.g,r=ri.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=en.workingColorSpace){return en.fromWorkingColorSpace(ri.copy(this),t),e.r=ri.r,e.g=ri.g,e.b=ri.b,e}getStyle(e=An){en.fromWorkingColorSpace(ri.copy(this),e);const t=ri.r,n=ri.g,i=ri.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+t,fr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fr),e.getHSL(Xc);const n=Ga(fr.h,Xc.h,t),i=Ga(fr.s,Xc.s,t),r=Ga(fr.l,Xc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ri=new vt;vt.NAMES=Q0;let K1=0;class Gi extends Jo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=No,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=gu,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==No&&(n.blending=this.blending),this.side!==Es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mu&&(n.blendSrc=this.blendSrc),this.blendDst!==gu&&(n.blendDst=this.blendDst),this.blendEquation!==Fr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==so&&(n.stencilFail=this.stencilFail),this.stencilZFail!==so&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==so&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rn extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=U0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bn=new O,qc=new st;class yn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=cs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qc.fromBufferAttribute(this,t),qc.applyMatrix3(e),this.setXY(t,qc.x,qc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix3(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=as(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=as(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=as(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=as(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=as(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eh&&(e.usage=this.usage),e}}class em extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class tm extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class jt extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Z1=0;const ki=new Mt,Bf=new fn,mo=new O,Ri=new Hn,wa=new Hn,Kn=new O;class an extends Jo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K0(e)?tm:em)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,n){return ki.makeTranslation(e,t,n),this.applyMatrix4(ki),this}scale(e,t,n){return ki.makeScale(e,t,n),this.applyMatrix4(ki),this}lookAt(e){return Bf.lookAt(e),Bf.updateMatrix(),this.applyMatrix4(Bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Kn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Kn),Kn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Kn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];wa.setFromBufferAttribute(a),this.morphTargetsRelative?(Kn.addVectors(Ri.min,wa.min),Ri.expandByPoint(Kn),Kn.addVectors(Ri.max,wa.max),Ri.expandByPoint(Kn)):(Ri.expandByPoint(wa.min),Ri.expandByPoint(wa.max))}Ri.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Kn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Kn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Kn.fromBufferAttribute(a,l),c&&(mo.fromBufferAttribute(e,l),Kn.add(mo)),i=Math.max(i,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new O,c[I]=new O;const l=new O,f=new O,u=new O,d=new st,m=new st,v=new st,M=new O,x=new O;function p(I,P,C){l.fromBufferAttribute(n,I),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,C),f.sub(l),u.sub(l),m.sub(d),v.sub(d);const z=1/(m.x*v.y-v.x*m.y);isFinite(z)&&(M.copy(f).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(z),x.copy(u).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(z),a[I].add(M),a[P].add(M),a[C].add(M),c[I].add(x),c[P].add(x),c[C].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,P=S.length;I<P;++I){const C=S[I],z=C.start,N=C.count;for(let k=z,H=z+N;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new O,y=new O,L=new O,w=new O;function R(I){L.fromBufferAttribute(i,I),w.copy(L);const P=a[I];b.copy(P),b.sub(L.multiplyScalar(L.dot(P))).normalize(),y.crossVectors(w,P);const z=y.dot(c[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,z)}for(let I=0,P=S.length;I<P;++I){const C=S[I],z=C.start,N=C.count;for(let k=z,H=z+N;k<H;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const i=new O,r=new O,o=new O,a=new O,c=new O,l=new O,f=new O,u=new O;if(e)for(let d=0,m=e.count;d<m;d+=3){const v=e.getX(d+0),M=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,v),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,x),f.subVectors(o,r),u.subVectors(i,r),f.cross(u),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(f),c.add(f),l.add(f),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),u.subVectors(i,r),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kn.fromBufferAttribute(e,t),Kn.normalize(),e.setXYZ(t,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,d=new l.constructor(c.length*f);let m=0,v=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?m=c[M]*a.data.stride+a.offset:m=c[M]*f;for(let p=0;p<f;p++)d[v++]=l[m++]}return new yn(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){const d=l[f],m=e(d,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,d=l.length;u<d;u++){const m=l[u];f.push(m.toJSON(e.data))}f.length>0&&(i[c]=f,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const f=i[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],u=r[l];for(let d=0,m=u.length;d<m;d++)f.push(u[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ap=new Mt,Pr=new Gr,Yc=new fs,cp=new O,jc=new O,$c=new O,Kc=new O,Hf=new O,Zc=new O,lp=new O,Jc=new O;class lt extends fn{constructor(e=new an,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Zc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],u=r[c];f!==0&&(Hf.fromBufferAttribute(u,e),o?Zc.addScaledVector(Hf,f):Zc.addScaledVector(Hf.sub(t),f))}t.add(Zc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(r),Pr.copy(e.ray).recast(e.near),!(Yc.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Yc,cp)===null||Pr.origin.distanceToSquared(cp)>(e.far-e.near)**2))&&(ap.copy(r).invert(),Pr.copy(e.ray).applyMatrix4(ap),!(n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){const x=d[v],p=o[x.materialIndex],S=Math.max(x.start,m.start),b=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let y=S,L=b;y<L;y+=3){const w=a.getX(y),R=a.getX(y+1),I=a.getX(y+2);i=Qc(this,p,e,n,l,f,u,w,R,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{const v=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let x=v,p=M;x<p;x+=3){const S=a.getX(x),b=a.getX(x+1),y=a.getX(x+2);i=Qc(this,o,e,n,l,f,u,S,b,y),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){const x=d[v],p=o[x.materialIndex],S=Math.max(x.start,m.start),b=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let y=S,L=b;y<L;y+=3){const w=y,R=y+1,I=y+2;i=Qc(this,p,e,n,l,f,u,w,R,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{const v=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let x=v,p=M;x<p;x+=3){const S=x,b=x+1,y=x+2;i=Qc(this,o,e,n,l,f,u,S,b,y),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}}function J1(s,e,t,n,i,r,o,a){let c;if(e.side===gi?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Es,a),c===null)return null;Jc.copy(a),Jc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Jc);return l<t.near||l>t.far?null:{distance:l,point:Jc.clone(),object:s}}function Qc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,jc),s.getVertexPosition(c,$c),s.getVertexPosition(l,Kc);const f=J1(s,e,t,n,jc,$c,Kc,lp);if(f){const u=new O;Li.getBarycoord(lp,jc,$c,Kc,u),i&&(f.uv=Li.getInterpolatedAttribute(i,a,c,l,u,new st)),r&&(f.uv1=Li.getInterpolatedAttribute(r,a,c,l,u,new st)),o&&(f.normal=Li.getInterpolatedAttribute(o,a,c,l,u,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new O,materialIndex:0};Li.getNormal(jc,$c,Kc,d.normal),f.face=d,f.barycoord=u}return f}class Qs extends an{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],u=[];let d=0,m=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,i,o,2),v("x","z","y",1,-1,e,n,-t,i,o,3),v("x","y","z",1,-1,e,t,n,i,r,4),v("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(u,2));function v(M,x,p,S,b,y,L,w,R,I,P){const C=y/R,z=L/I,N=y/2,k=L/2,H=w/2,X=R+1,W=I+1;let q=0,j=0;const oe=new O;for(let ce=0;ce<W;ce++){const pe=ce*z-k;for(let Ne=0;Ne<X;Ne++){const We=Ne*C-N;oe[M]=We*S,oe[x]=pe*b,oe[p]=H,l.push(oe.x,oe.y,oe.z),oe[M]=0,oe[x]=0,oe[p]=w>0?1:-1,f.push(oe.x,oe.y,oe.z),u.push(Ne/R),u.push(1-ce/I),q+=1}}for(let ce=0;ce<I;ce++)for(let pe=0;pe<R;pe++){const Ne=d+pe+X*ce,We=d+pe+X*(ce+1),se=d+(pe+1)+X*(ce+1),xe=d+(pe+1)+X*ce;c.push(Ne,We,xe),c.push(We,se,xe),j+=6}a.addGroup(m,j,P),m+=j,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pi(s){const e={};for(let t=0;t<s.length;t++){const n=qo(s[t]);for(const i in n)e[i]=n[i]}return e}function Q1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function nm(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:en.workingColorSpace}const ex={clone:qo,merge:pi};var tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vn extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qo(e.uniforms),this.uniformsGroups=Q1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class im extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ks}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ur=new O,fp=new st,up=new st;class Zn extends im{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,fp,up),t.subVectors(up,fp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Va*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const go=-90,xo=1;class ix extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Zn(go,xo,e,t);i.layers=this.layers,this.add(i);const r=new Zn(go,xo,e,t);r.layers=this.layers,this.add(r);const o=new Zn(go,xo,e,t);o.layers=this.layers,this.add(o);const a=new Zn(go,xo,e,t);a.layers=this.layers,this.add(a);const c=new Zn(go,xo,e,t);c.layers=this.layers,this.add(c);const l=new Zn(go,xo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ks)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Il)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(u,d,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class sm extends Pn{constructor(e,t,n,i,r,o,a,c,l,f){e=e!==void 0?e:[],t=t!==void 0?t:Ho,super(e,t,n,i,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sx extends Er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new sm(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qs(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:qo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gi,blending:br});r.uniforms.tEquirect.value=t;const o=new lt(i,r),a=t.minFilter;return t.minFilter===$s&&(t.minFilter=bi),new ix(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class wr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(e),this.near=t,this.far=n}clone(){return new wr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class rm extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class wh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hi=new O;class Wr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=as(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=as(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=as(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=as(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=as(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Wr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class om extends Gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let vo;const Sa=new O,yo=new O,_o=new O,bo=new st,Ea=new st,am=new Mt,el=new O,Ta=new O,tl=new O,hp=new st,Vf=new st,dp=new st;class rx extends fn{constructor(e=new om){if(super(),this.isSprite=!0,this.type="Sprite",vo===void 0){vo=new an;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wh(t,5);vo.setIndex([0,1,2,0,2,3]),vo.setAttribute("position",new Wr(n,3,0,!1)),vo.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=vo,this.material=e,this.center=new st(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yo.setFromMatrixScale(this.matrixWorld),am.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_o.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yo.multiplyScalar(-_o.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;nl(el.set(-.5,-.5,0),_o,o,yo,i,r),nl(Ta.set(.5,-.5,0),_o,o,yo,i,r),nl(tl.set(.5,.5,0),_o,o,yo,i,r),hp.set(0,0),Vf.set(1,0),dp.set(1,1);let a=e.ray.intersectTriangle(el,Ta,tl,!1,Sa);if(a===null&&(nl(Ta.set(-.5,.5,0),_o,o,yo,i,r),Vf.set(0,1),a=e.ray.intersectTriangle(el,tl,Ta,!1,Sa),a===null))return;const c=e.ray.origin.distanceTo(Sa);c<e.near||c>e.far||t.push({distance:c,point:Sa.clone(),uv:Li.getInterpolation(Sa,el,Ta,tl,hp,Vf,dp,new st),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function nl(s,e,t,n,i,r){bo.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ea.x=r*bo.x-i*bo.y,Ea.y=i*bo.x+r*bo.y):Ea.copy(bo),s.copy(e),s.x+=Ea.x,s.y+=Ea.y,s.applyMatrix4(am)}const pp=new O,mp=new Yt,gp=new Yt,ox=new O,xp=new Mt,il=new O,Gf=new fs,vp=new Mt,Wf=new Gr;class sc extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Su,this.bindMatrix=new Mt,this.bindMatrixInverse=new Mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,il),this.boundingBox.expandByPoint(il)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fs),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,il),this.boundingSphere.expandByPoint(il)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gf.copy(this.boundingSphere),Gf.applyMatrix4(i),e.ray.intersectsSphere(Gf)!==!1&&(vp.copy(i).invert(),Wf.copy(e.ray).applyMatrix4(vp),!(this.boundingBox!==null&&Wf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===i1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;mp.fromBufferAttribute(i.attributes.skinIndex,e),gp.fromBufferAttribute(i.attributes.skinWeight,e),pp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=gp.getComponent(r);if(o!==0){const a=mp.getComponent(r);xp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ox.copy(pp).applyMatrix4(xp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class cm extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Sh extends Pn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=xi,f=xi,u,d){super(null,o,a,c,l,f,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yp=new Mt,ax=new Mt;class Eh{constructor(e=[],t=[]){this.uuid=Vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:ax;yp.multiplyMatrices(a,t[r]),yp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Eh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Sh(t,e,e,Hi,cs);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new cm),this.bones.push(o),this.boneInverses.push(new Mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class th extends yn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Mo=new Mt,_p=new Mt,sl=[],bp=new Hn,cx=new Mt,Aa=new lt,Ra=new fs;class Xi extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new th(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mo),bp.copy(e.boundingBox).applyMatrix4(Mo),this.boundingBox.union(bp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mo),Ra.copy(e.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(Ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),e.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Mo),_p.multiplyMatrices(n,Mo),Aa.matrixWorld=_p,Aa.raycast(e,sl);for(let o=0,a=sl.length;o<a;o++){const c=sl[o];c.instanceId=r,c.object=this,t.push(c)}sl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new th(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sh(new Float32Array(i*this.count),i,this.count,kl,cs));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Xf=new O,lx=new O,fx=new Ft;class mr{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Xf.subVectors(n,t).cross(lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Xf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fx.getNormalMatrix(e),i=this.coplanarPoint(Xf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Lr=new fs,rl=new O;class Fl{constructor(e=new mr,t=new mr,n=new mr,i=new mr,r=new mr,o=new mr){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ks){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],f=i[5],u=i[6],d=i[7],m=i[8],v=i[9],M=i[10],x=i[11],p=i[12],S=i[13],b=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,x-m,y-p).normalize(),n[1].setComponents(c+r,d+l,x+m,y+p).normalize(),n[2].setComponents(c+o,d+f,x+v,y+S).normalize(),n[3].setComponents(c-o,d-f,x-v,y-S).normalize(),n[4].setComponents(c-a,d-u,x-M,y-b).normalize(),t===Ks)n[5].setComponents(c+a,d+u,x+M,y+b).normalize();else if(t===Il)n[5].setComponents(a,u,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(rl.x=i.normal.x>0?e.max.x:e.min.x,rl.y=i.normal.y>0?e.max.y:e.min.y,rl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zl extends Gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Dl=new O,Nl=new O,Mp=new Mt,Ca=new Gr,ol=new fs,qf=new O,wp=new O;class Th extends fn{constructor(e=new an,t=new zl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Dl.fromBufferAttribute(t,i-1),Nl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Dl.distanceTo(Nl);e.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(i),ol.radius+=r,e.ray.intersectsSphere(ol)===!1)return;Mp.copy(i).invert(),Ca.copy(e.ray).applyMatrix4(Mp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){const m=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let M=m,x=v-1;M<x;M+=l){const p=f.getX(M),S=f.getX(M+1),b=al(this,e,Ca,c,p,S);b&&t.push(b)}if(this.isLineLoop){const M=f.getX(v-1),x=f.getX(m),p=al(this,e,Ca,c,M,x);p&&t.push(p)}}else{const m=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let M=m,x=v-1;M<x;M+=l){const p=al(this,e,Ca,c,M,M+1);p&&t.push(p)}if(this.isLineLoop){const M=al(this,e,Ca,c,v-1,m);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function al(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Dl.fromBufferAttribute(o,i),Nl.fromBufferAttribute(o,r),t.distanceSqToSegment(Dl,Nl,qf,wp)>n)return;qf.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(qf);if(!(c<e.near||c>e.far))return{distance:c,point:wp.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Sp=new O,Ep=new O;class Ah extends Th{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Sp.fromBufferAttribute(t,i),Ep.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sp.distanceTo(Ep);e.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ux extends Th{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class lm extends Gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Tp=new Mt,nh=new Gr,cl=new fs,ll=new O;class Rh extends fn{constructor(e=new an,t=new lm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(i),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;Tp.copy(i).invert(),nh.copy(e.ray).applyMatrix4(Tp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let v=d,M=m;v<M;v++){const x=l.getX(v);ll.fromBufferAttribute(u,x),Ap(ll,x,c,i,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,M=m;v<M;v++)ll.fromBufferAttribute(u,v),Ap(ll,v,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ap(s,e,t,n,i,r,o){const a=nh.distanceSqToPoint(s);if(a<t){const c=new O;nh.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class it extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Tl extends Pn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fm extends Pn{constructor(e,t,n,i,r,o,a,c,l,f=Uo){if(f!==Uo&&f!==Wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Uo&&(n=Vr),n===void 0&&f===Wo&&(n=Go),super(null,i,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xi,this.minFilter=c!==void 0?c:xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Cs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const f=n[i],d=n[i+1]-f,m=(o-f)/d;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new st:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new O,i=[],r=[],o=[],a=new O,c=new Mt;for(let m=0;m<=e;m++){const v=m/e;i[m]=this.getTangentAt(v,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const f=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Bt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,v))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(Bt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(i[v],m*v)),o[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ch extends Cs{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new st){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*f-m*u+this.aX,l=d*u+m*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class hx extends Ch{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ph(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,u){let d=(o-r)/l-(a-r)/(l+f)+(a-o)/f,m=(a-o)/f-(c-o)/(f+u)+(c-a)/u;d*=f,m*=f,i(o,a,d,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const fl=new O,Yf=new Ph,jf=new Ph,$f=new Ph;class dx extends Cs{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=i[(a-1)%r]:(fl.subVectors(i[0],i[1]).add(i[0]),l=fl);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?f=i[(a+2)%r]:(fl.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=fl),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(u),m),M=Math.pow(u.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m);M<1e-4&&(M=1),v<1e-4&&(v=M),x<1e-4&&(x=M),Yf.initNonuniformCatmullRom(l.x,u.x,d.x,f.x,v,M,x),jf.initNonuniformCatmullRom(l.y,u.y,d.y,f.y,v,M,x),$f.initNonuniformCatmullRom(l.z,u.z,d.z,f.z,v,M,x)}else this.curveType==="catmullrom"&&(Yf.initCatmullRom(l.x,u.x,d.x,f.x,this.tension),jf.initCatmullRom(l.y,u.y,d.y,f.y,this.tension),$f.initCatmullRom(l.z,u.z,d.z,f.z,this.tension));return n.set(Yf.calc(c),jf.calc(c),$f.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Rp(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function px(s,e){const t=1-s;return t*t*e}function mx(s,e){return 2*(1-s)*s*e}function gx(s,e){return s*s*e}function Wa(s,e,t,n){return px(s,e)+mx(s,t)+gx(s,n)}function xx(s,e){const t=1-s;return t*t*t*e}function vx(s,e){const t=1-s;return 3*t*t*s*e}function yx(s,e){return 3*(1-s)*s*s*e}function _x(s,e){return s*s*s*e}function Xa(s,e,t,n,i){return xx(s,e)+vx(s,t)+yx(s,n)+_x(s,i)}class um extends Cs{constructor(e=new st,t=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new st){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xa(e,i.x,r.x,o.x,a.x),Xa(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bx extends Cs{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xa(e,i.x,r.x,o.x,a.x),Xa(e,i.y,r.y,o.y,a.y),Xa(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hm extends Cs{constructor(e=new st,t=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new st){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new st){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mx extends Cs{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dm extends Cs{constructor(e=new st,t=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new st){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Wa(e,i.x,r.x,o.x),Wa(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wx extends Cs{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Wa(e,i.x,r.x,o.x),Wa(e,i.y,r.y,o.y),Wa(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pm extends Cs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new st){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],f=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Rp(a,c.x,l.x,f.x,u.x),Rp(a,c.y,l.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new st().fromArray(i))}return this}}var ih=Object.freeze({__proto__:null,ArcCurve:hx,CatmullRomCurve3:dx,CubicBezierCurve:um,CubicBezierCurve3:bx,EllipseCurve:Ch,LineCurve:hm,LineCurve3:Mx,QuadraticBezierCurve:dm,QuadraticBezierCurve3:wx,SplineCurve:pm});class Sx extends Cs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ih[i.type]().fromJSON(i))}return this}}class Cp extends Sx{constructor(e){super(),this.type="Path",this.currentPoint=new st,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new hm(this.currentPoint.clone(),new st(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new dm(this.currentPoint.clone(),new st(e,t),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new um(this.currentPoint.clone(),new st(e,t),new st(n,i),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new pm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Ch(e,t,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Lh extends an{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new O,f=new st;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const m=n+u/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wi extends an{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const f=[],u=[],d=[],m=[];let v=0;const M=[],x=n/2;let p=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(m,2));function S(){const y=new O,L=new O;let w=0;const R=(t-e)/n;for(let I=0;I<=r;I++){const P=[],C=I/r,z=C*(t-e)+e;for(let N=0;N<=i;N++){const k=N/i,H=k*c+a,X=Math.sin(H),W=Math.cos(H);L.x=z*X,L.y=-C*n+x,L.z=z*W,u.push(L.x,L.y,L.z),y.set(X,R,W).normalize(),d.push(y.x,y.y,y.z),m.push(k,1-C),P.push(v++)}M.push(P)}for(let I=0;I<i;I++)for(let P=0;P<r;P++){const C=M[P][I],z=M[P+1][I],N=M[P+1][I+1],k=M[P][I+1];(e>0||P!==0)&&(f.push(C,z,k),w+=3),(t>0||P!==r-1)&&(f.push(z,N,k),w+=3)}l.addGroup(p,w,0),p+=w}function b(y){const L=v,w=new st,R=new O;let I=0;const P=y===!0?e:t,C=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,x*C,0),d.push(0,C,0),m.push(.5,.5),v++;const z=v;for(let N=0;N<=i;N++){const H=N/i*c+a,X=Math.cos(H),W=Math.sin(H);R.x=P*W,R.y=x*C,R.z=P*X,u.push(R.x,R.y,R.z),d.push(0,C,0),w.x=X*.5+.5,w.y=W*.5*C+.5,m.push(w.x,w.y),v++}for(let N=0;N<i;N++){const k=L+N,H=z+N;y===!0?f.push(H,H+1,k):f.push(H+1,H,k),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ol extends Wi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ol(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bl extends an{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),f(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new O,y=new O,L=new O;for(let w=0;w<t.length;w+=3)m(t[w+0],b),m(t[w+1],y),m(t[w+2],L),c(b,y,L,S)}function c(S,b,y,L){const w=L+1,R=[];for(let I=0;I<=w;I++){R[I]=[];const P=S.clone().lerp(y,I/w),C=b.clone().lerp(y,I/w),z=w-I;for(let N=0;N<=z;N++)N===0&&I===w?R[I][N]=P:R[I][N]=P.clone().lerp(C,N/z)}for(let I=0;I<w;I++)for(let P=0;P<2*(w-I)-1;P++){const C=Math.floor(P/2);P%2===0?(d(R[I][C+1]),d(R[I+1][C]),d(R[I][C])):(d(R[I][C+1]),d(R[I+1][C+1]),d(R[I+1][C]))}}function l(S){const b=new O;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(S),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function f(){const S=new O;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const y=x(S)/2/Math.PI+.5,L=p(S)/Math.PI+.5;o.push(y,1-L)}v(),u()}function u(){for(let S=0;S<o.length;S+=6){const b=o[S+0],y=o[S+2],L=o[S+4],w=Math.max(b,y,L),R=Math.min(b,y,L);w>.9&&R<.1&&(b<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),L<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function m(S,b){const y=S*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function v(){const S=new O,b=new O,y=new O,L=new O,w=new st,R=new st,I=new st;for(let P=0,C=0;P<r.length;P+=9,C+=6){S.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),w.set(o[C+0],o[C+1]),R.set(o[C+2],o[C+3]),I.set(o[C+4],o[C+5]),L.copy(S).add(b).add(y).divideScalar(3);const z=x(L);M(w,C+0,S,z),M(R,C+2,b,z),M(I,C+4,y,z)}}function M(S,b,y,L){L<0&&S.x===1&&(o[b]=S.x-1),y.x===0&&y.z===0&&(o[b]=L/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.vertices,e.indices,e.radius,e.details)}}class Hl extends Cp{constructor(e){super(e),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Cp().fromJSON(i))}return this}}const Ex={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=mm(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,u,d,m;if(n&&(r=Px(s,e,r,t)),s.length>80*t){a=l=s[0],c=f=s[1];for(let v=t;v<i;v+=t)u=s[v],d=s[v+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>f&&(f=d);m=Math.max(l-a,f-c),m=m!==0?32767/m:0}return Qa(r,o,t,a,c,m,0),o}};function mm(s,e,t,n,i){let r,o;if(i===Hx(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Pp(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Pp(r,s[r],s[r+1],o);return o&&Vl(o,o.next)&&(tc(o),o=o.next),o}function Xr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Vl(t,t.next)||Cn(t.prev,t,t.next)===0)){if(tc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Ux(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Ax(s,n,i,r):Tx(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),tc(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Rx(Xr(s),e,t),Qa(s,e,t,n,i,r,2)):o===2&&Cx(s,e,t,n,i,r):Qa(Xr(s),e,t,n,i,r,1);break}}}function Tx(s){const e=s.prev,t=s,n=s.next;if(Cn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,f=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let v=n.next;for(;v!==e;){if(v.x>=f&&v.x<=d&&v.y>=u&&v.y<=m&&Po(i,a,r,c,o,l,v.x,v.y)&&Cn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Ax(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Cn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,f=i.y,u=r.y,d=o.y,m=a<c?a<l?a:l:c<l?c:l,v=f<u?f<d?f:d:u<d?u:d,M=a>c?a>l?a:l:c>l?c:l,x=f>u?f>d?f:d:u>d?u:d,p=sh(m,v,e,t,n),S=sh(M,x,e,t,n);let b=s.prevZ,y=s.nextZ;for(;b&&b.z>=p&&y&&y.z<=S;){if(b.x>=m&&b.x<=M&&b.y>=v&&b.y<=x&&b!==i&&b!==o&&Po(a,f,c,u,l,d,b.x,b.y)&&Cn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=m&&y.x<=M&&y.y>=v&&y.y<=x&&y!==i&&y!==o&&Po(a,f,c,u,l,d,y.x,y.y)&&Cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=m&&b.x<=M&&b.y>=v&&b.y<=x&&b!==i&&b!==o&&Po(a,f,c,u,l,d,b.x,b.y)&&Cn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=m&&y.x<=M&&y.y>=v&&y.y<=x&&y!==i&&y!==o&&Po(a,f,c,u,l,d,y.x,y.y)&&Cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Rx(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Vl(i,r)&&gm(i,n,n.next,r)&&ec(i,r)&&ec(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),tc(n),tc(n.next),n=s=r),n=n.next}while(n!==s);return Xr(n)}function Cx(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zx(o,a)){let c=xm(o,a);o=Xr(o,o.next),c=Xr(c,c.next),Qa(o,e,t,n,i,r,0),Qa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Px(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=mm(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Fx(l));for(i.sort(Lx),r=0;r<i.length;r++)t=Ix(i[r],t);return t}function Lx(s,e){return s.x-e.x}function Ix(s,e){const t=Dx(s,e);if(!t)return e;const n=xm(t,s);return Xr(n,n.next),Xr(t,t.next)}function Dx(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let f=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Po(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),ec(t,s)&&(u<f||u===f&&(t.x>i.x||t.x===i.x&&Nx(i,t)))&&(i=t,f=u)),t=t.next;while(t!==a);return i}function Nx(s,e){return Cn(s.prev,s,e.prev)<0&&Cn(e.next,s,s.next)<0}function Ux(s,e,t,n){let i=s;do i.z===0&&(i.z=sh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,kx(i)}function kx(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function sh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Fx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Po(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function zx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Ox(s,e)&&(ec(s,e)&&ec(e,s)&&Bx(s,e)&&(Cn(s.prev,s,e.prev)||Cn(s,e.prev,e))||Vl(s,e)&&Cn(s.prev,s,s.next)>0&&Cn(e.prev,e,e.next)>0)}function Cn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Vl(s,e){return s.x===e.x&&s.y===e.y}function gm(s,e,t,n){const i=hl(Cn(s,e,t)),r=hl(Cn(s,e,n)),o=hl(Cn(t,n,s)),a=hl(Cn(t,n,e));return!!(i!==r&&o!==a||i===0&&ul(s,t,e)||r===0&&ul(s,n,e)||o===0&&ul(t,s,n)||a===0&&ul(t,e,n))}function ul(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function hl(s){return s>0?1:s<0?-1:0}function Ox(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&gm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ec(s,e){return Cn(s.prev,s,s.next)<0?Cn(s,e,s.next)>=0&&Cn(s,s.prev,e)>=0:Cn(s,e,s.prev)<0||Cn(s,s.next,e)<0}function Bx(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function xm(s,e){const t=new rh(s.i,s.x,s.y),n=new rh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Pp(s,e,t,n){const i=new rh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function tc(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function rh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class qa{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return qa.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Lp(e),Ip(n,e);let o=e.length;t.forEach(Lp);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Ip(n,t[c]);const a=Ex.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Lp(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ip(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class rc extends an{constructor(e=new Hl([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new jt(i,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:m-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Vx;let b,y=!1,L,w,R,I;p&&(b=p.getSpacedPoints(f),y=!0,d=!1,L=p.computeFrenetFrames(f,!1),w=new O,R=new O,I=new O),d||(x=0,m=0,v=0,M=0);const P=a.extractPoints(l);let C=P.shape;const z=P.holes;if(!qa.isClockWise(C)){C=C.reverse();for(let he=0,Te=z.length;he<Te;he++){const g=z[he];qa.isClockWise(g)&&(z[he]=g.reverse())}}const k=qa.triangulateShape(C,z),H=C;for(let he=0,Te=z.length;he<Te;he++){const g=z[he];C=C.concat(g)}function X(he,Te,g){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Te,g)}const W=C.length,q=k.length;function j(he,Te,g){let ge,A,Fe;const Se=he.x-Te.x,E=he.y-Te.y,re=g.x-he.x,U=g.y-he.y,D=Se*Se+E*E,K=Se*U-E*re;if(Math.abs(K)>Number.EPSILON){const le=Math.sqrt(D),Ae=Math.sqrt(re*re+U*U),_e=Te.x-E/le,Je=Te.y+Se/le,$e=g.x-U/Ae,Me=g.y+re/Ae,Ze=(($e-_e)*U-(Me-Je)*re)/(Se*U-E*re);ge=_e+Se*Ze-he.x,A=Je+E*Ze-he.y;const $=ge*ge+A*A;if($<=2)return new st(ge,A);Fe=Math.sqrt($/2)}else{let le=!1;Se>Number.EPSILON?re>Number.EPSILON&&(le=!0):Se<-Number.EPSILON?re<-Number.EPSILON&&(le=!0):Math.sign(E)===Math.sign(U)&&(le=!0),le?(ge=-E,A=Se,Fe=Math.sqrt(D)):(ge=Se,A=E,Fe=Math.sqrt(D/2))}return new st(ge/Fe,A/Fe)}const oe=[];for(let he=0,Te=H.length,g=Te-1,ge=he+1;he<Te;he++,g++,ge++)g===Te&&(g=0),ge===Te&&(ge=0),oe[he]=j(H[he],H[g],H[ge]);const ce=[];let pe,Ne=oe.concat();for(let he=0,Te=z.length;he<Te;he++){const g=z[he];pe=[];for(let ge=0,A=g.length,Fe=A-1,Se=ge+1;ge<A;ge++,Fe++,Se++)Fe===A&&(Fe=0),Se===A&&(Se=0),pe[ge]=j(g[ge],g[Fe],g[Se]);ce.push(pe),Ne=Ne.concat(pe)}for(let he=0;he<x;he++){const Te=he/x,g=m*Math.cos(Te*Math.PI/2),ge=v*Math.sin(Te*Math.PI/2)+M;for(let A=0,Fe=H.length;A<Fe;A++){const Se=X(H[A],oe[A],ge);ie(Se.x,Se.y,-g)}for(let A=0,Fe=z.length;A<Fe;A++){const Se=z[A];pe=ce[A];for(let E=0,re=Se.length;E<re;E++){const U=X(Se[E],pe[E],ge);ie(U.x,U.y,-g)}}}const We=v+M;for(let he=0;he<W;he++){const Te=d?X(C[he],Ne[he],We):C[he];y?(R.copy(L.normals[0]).multiplyScalar(Te.x),w.copy(L.binormals[0]).multiplyScalar(Te.y),I.copy(b[0]).add(R).add(w),ie(I.x,I.y,I.z)):ie(Te.x,Te.y,0)}for(let he=1;he<=f;he++)for(let Te=0;Te<W;Te++){const g=d?X(C[Te],Ne[Te],We):C[Te];y?(R.copy(L.normals[he]).multiplyScalar(g.x),w.copy(L.binormals[he]).multiplyScalar(g.y),I.copy(b[he]).add(R).add(w),ie(I.x,I.y,I.z)):ie(g.x,g.y,u/f*he)}for(let he=x-1;he>=0;he--){const Te=he/x,g=m*Math.cos(Te*Math.PI/2),ge=v*Math.sin(Te*Math.PI/2)+M;for(let A=0,Fe=H.length;A<Fe;A++){const Se=X(H[A],oe[A],ge);ie(Se.x,Se.y,u+g)}for(let A=0,Fe=z.length;A<Fe;A++){const Se=z[A];pe=ce[A];for(let E=0,re=Se.length;E<re;E++){const U=X(Se[E],pe[E],ge);y?ie(U.x,U.y+b[f-1].y,b[f-1].x+g):ie(U.x,U.y,u+g)}}}se(),xe();function se(){const he=i.length/3;if(d){let Te=0,g=W*Te;for(let ge=0;ge<q;ge++){const A=k[ge];ye(A[2]+g,A[1]+g,A[0]+g)}Te=f+x*2,g=W*Te;for(let ge=0;ge<q;ge++){const A=k[ge];ye(A[0]+g,A[1]+g,A[2]+g)}}else{for(let Te=0;Te<q;Te++){const g=k[Te];ye(g[2],g[1],g[0])}for(let Te=0;Te<q;Te++){const g=k[Te];ye(g[0]+W*f,g[1]+W*f,g[2]+W*f)}}n.addGroup(he,i.length/3-he,0)}function xe(){const he=i.length/3;let Te=0;ee(H,Te),Te+=H.length;for(let g=0,ge=z.length;g<ge;g++){const A=z[g];ee(A,Te),Te+=A.length}n.addGroup(he,i.length/3-he,1)}function ee(he,Te){let g=he.length;for(;--g>=0;){const ge=g;let A=g-1;A<0&&(A=he.length-1);for(let Fe=0,Se=f+x*2;Fe<Se;Fe++){const E=W*Fe,re=W*(Fe+1),U=Te+ge+E,D=Te+A+E,K=Te+A+re,le=Te+ge+re;Ue(U,D,K,le)}}}function ie(he,Te,g){c.push(he),c.push(Te),c.push(g)}function ye(he,Te,g){Ge(he),Ge(Te),Ge(g);const ge=i.length/3,A=S.generateTopUV(n,i,ge-3,ge-2,ge-1);je(A[0]),je(A[1]),je(A[2])}function Ue(he,Te,g,ge){Ge(he),Ge(Te),Ge(ge),Ge(Te),Ge(g),Ge(ge);const A=i.length/3,Fe=S.generateSideWallUV(n,i,A-6,A-3,A-2,A-1);je(Fe[0]),je(Fe[1]),je(Fe[3]),je(Fe[1]),je(Fe[2]),je(Fe[3])}function Ge(he){i.push(c[he*3+0]),i.push(c[he*3+1]),i.push(c[he*3+2])}function je(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gx(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ih[i.type]().fromJSON(i)),new rc(n,e.options)}}const Vx={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],f=e[i*3+1];return[new st(r,o),new st(a,c),new st(l,f)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],f=e[n*3+1],u=e[n*3+2],d=e[i*3],m=e[i*3+1],v=e[i*3+2],M=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new st(o,1-c),new st(l,1-u),new st(d,1-v),new st(M,1-p)]:[new st(a,1-c),new st(f,1-u),new st(m,1-v),new st(x,1-p)]}};function Gx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ih extends Bl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ih(e.radius,e.detail)}}class oc extends Bl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new oc(e.radius,e.detail)}}class Js extends an{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,f=c+1,u=e/a,d=t/c,m=[],v=[],M=[],x=[];for(let p=0;p<f;p++){const S=p*d-o;for(let b=0;b<l;b++){const y=b*u-r;v.push(y,-S,0),M.push(0,0,1),x.push(b/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const b=S+l*p,y=S+l*(p+1),L=S+1+l*(p+1),w=S+1+l*p;m.push(b,y,w),m.push(y,L,w)}this.setIndex(m),this.setAttribute("position",new jt(v,3)),this.setAttribute("normal",new jt(M,3)),this.setAttribute("uv",new jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.width,e.height,e.widthSegments,e.heightSegments)}}class ac extends an{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],f=[];let u=e;const d=(t-e)/i,m=new O,v=new st;for(let M=0;M<=i;M++){for(let x=0;x<=n;x++){const p=r+x/n*o;m.x=u*Math.cos(p),m.y=u*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,f.push(v.x,v.y)}u+=d}for(let M=0;M<i;M++){const x=M*(n+1);for(let p=0;p<n;p++){const S=p+x,b=S,y=S+n+1,L=S+n+2,w=S+1;a.push(b,y,w),a.push(y,L,w)}}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ac(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qr extends an{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new O,d=new O,m=[],v=[],M=[],x=[];for(let p=0;p<=n;p++){const S=[],b=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let L=0;L<=t;L++){const w=L/t;u.x=-e*Math.cos(i+w*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(i+w*r)*Math.sin(o+b*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),x.push(w+y,1-b),S.push(l++)}f.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const b=f[p][S+1],y=f[p][S],L=f[p+1][S],w=f[p+1][S+1];(p!==0||o>0)&&m.push(b,y,w),(p!==n-1||c<Math.PI)&&m.push(y,L,w)}this.setIndex(m),this.setAttribute("position",new jt(v,3)),this.setAttribute("normal",new jt(M,3)),this.setAttribute("uv",new jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fo extends an{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],f=new O,u=new O,d=new O;for(let m=0;m<=n;m++)for(let v=0;v<=i;v++){const M=v/i*r,x=m/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(M),u.y=(e+t*Math.cos(x))*Math.sin(M),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(v/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=i;v++){const M=(i+1)*m+v-1,x=(i+1)*(m-1)+v-1,p=(i+1)*(m-1)+v,S=(i+1)*m+v;o.push(M,x,S),o.push(x,p,S)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class qn extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=j0,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ps extends qn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Wx extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xx extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function dl(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function qx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yx(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Dp(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function vm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class cc{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class jx extends cc{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gd,endingEnd:Gd}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wd:r=e,a=2*t-n;break;case Xd:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wd:o=e,c=2*n-t;break;case Xd:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,v=(n-t)/(i-t),M=v*v,x=M*v,p=-d*x+2*d*M-d*v,S=(1+d)*x+(-1.5-2*d)*M+(-.5+d)*v+1,b=(-1-m)*x+(1.5+m)*M+.5*v,y=m*x-m*M;for(let L=0;L!==a;++L)r[L]=p*o[f+L]+S*o[l+L]+b*o[c+L]+y*o[u+L];return r}}class $x extends cc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(i-t),u=1-f;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*f;return r}}class Kx extends cc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ls{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dl(t,this.TimeBufferType),this.values=dl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dl(e.times,Array),values:dl(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $x(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ka:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case Mf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Mf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&qx(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Mf,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,d=u-n,m=u+n;for(let v=0;v!==n;++v){const M=t[u+v];if(M!==t[d+v]||M!==t[m+v]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Ls.prototype.TimeBufferType=Float32Array;Ls.prototype.ValueBufferType=Float32Array;Ls.prototype.DefaultInterpolation=Za;class Qo extends Ls{constructor(e,t,n){super(e,t,n)}}Qo.prototype.ValueTypeName="bool";Qo.prototype.ValueBufferType=Array;Qo.prototype.DefaultInterpolation=Ka;Qo.prototype.InterpolantFactoryMethodLinear=void 0;Qo.prototype.InterpolantFactoryMethodSmooth=void 0;class ym extends Ls{}ym.prototype.ValueTypeName="color";class Yo extends Ls{}Yo.prototype.ValueTypeName="number";class Zx extends cc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let f=l+a;l!==f;l+=4)Rs.slerpFlat(r,0,o,l-a,o,l,c);return r}}class jo extends Ls{InterpolantFactoryMethodLinear(e){return new Zx(this.times,this.values,this.getValueSize(),e)}}jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;class ea extends Ls{constructor(e,t,n){super(e,t,n)}}ea.prototype.ValueTypeName="string";ea.prototype.ValueBufferType=Array;ea.prototype.DefaultInterpolation=Ka;ea.prototype.InterpolantFactoryMethodLinear=void 0;ea.prototype.InterpolantFactoryMethodSmooth=void 0;class $o extends Ls{}$o.prototype.ValueTypeName="vector";class Jx{constructor(e="",t=-1,n=[],i=s1){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Vi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ev(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Ls.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const f=Yx(c);c=Dp(c,1,f),l=Dp(l,1,f),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Yo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],f=l.name.match(r);if(f&&f.length>1){const u=f[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,m,v,M){if(m.length!==0){const x=[],p=[];vm(m,x,p,v),x.length!==0&&M.push(new u(d,x,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const m={};let v;for(v=0;v<d.length;v++)if(d[v].morphTargets)for(let M=0;M<d[v].morphTargets.length;M++)m[d[v].morphTargets[M]]=-1;for(const M in m){const x=[],p=[];for(let S=0;S!==d[v].morphTargets.length;++S){const b=d[v];x.push(b.time),p.push(b.morphTarget===M?1:0)}i.push(new Yo(".morphTargetInfluence["+M+"]",x,p))}c=m.length*o}else{const m=".bones["+t[u].name+"]";n($o,m+".position",d,"pos",i),n(jo,m+".quaternion",d,"rot",i),n($o,m+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Qx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yo;case"vector":case"vector2":case"vector3":case"vector4":return $o;case"color":return ym;case"quaternion":return jo;case"bool":case"boolean":return Qo;case"string":return ea}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ev(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Qx(s.type);if(s.times===void 0){const t=[],n=[];vm(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const _r={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class tv{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){a++,r===!1&&i.onStart!==void 0&&i.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){const m=l[u],v=l[u+1];if(m.global&&(m.lastIndex=0),m.test(f))return v}return null}}}const nv=new tv;class ta{constructor(e){this.manager=e!==void 0?e:nv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ta.DEFAULT_MATERIAL_NAME="__DEFAULT";const qs={};class iv extends Error{constructor(e,t){super(e),this.response=t}}class _m extends ta{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=_r.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(qs[e]!==void 0){qs[e].push({onLoad:t,onProgress:n,onError:i});return}qs[e]=[],qs[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const f=qs[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=d?parseInt(d):0,v=m!==0;let M=0;const x=new ReadableStream({start(p){S();function S(){u.read().then(({done:b,value:y})=>{if(b)p.close();else{M+=y.byteLength;const L=new ProgressEvent("progress",{lengthComputable:v,loaded:M,total:m});for(let w=0,R=f.length;w<R;w++){const I=f[w];I.onProgress&&I.onProgress(L)}p.enqueue(y),S()}},b=>{p.error(b)})}}});return new Response(x)}else throw new iv(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(d);return l.arrayBuffer().then(v=>m.decode(v))}}}).then(l=>{_r.add(e,l);const f=qs[e];delete qs[e];for(let u=0,d=f.length;u<d;u++){const m=f[u];m.onLoad&&m.onLoad(l)}}).catch(l=>{const f=qs[e];if(f===void 0)throw this.manager.itemError(e),l;delete qs[e];for(let u=0,d=f.length;u<d;u++){const m=f[u];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class sv extends ta{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=_r.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Ja("img");function c(){f(),_r.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){f(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Dh extends ta{constructor(e){super(e)}load(e,t,n,i){const r=new Pn,o=new sv(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class lc extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class nc extends lc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Kf=new Mt,Np=new O,Up=new O;class Nh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fl,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Np.setFromMatrixPosition(e.matrixWorld),t.position.copy(Np),Up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Up),t.updateMatrixWorld(),Kf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class rv extends Nh{constructor(){super(new Zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Xo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ov extends lc{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new rv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const kp=new Mt,Pa=new O,Zf=new O;class av extends Nh{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pa),Zf.copy(n.position),Zf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zf),n.updateMatrixWorld(),i.makeTranslation(-Pa.x,-Pa.y,-Pa.z),kp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kp)}}class bm extends lc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new av}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Uh extends im{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class cv extends Nh{constructor(){super(new Uh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sr extends lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new cv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ya{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class lv extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class fv extends ta{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=_r.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _r.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),_r.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});_r.add(e,c),r.manager.itemStart(e)}}class uv extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const kh="\\[\\]\\.:\\/",hv=new RegExp("["+kh+"]","g"),Fh="[^"+kh+"]",dv="[^"+kh.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",Fh),mv=/(WCOD+)?/.source.replace("WCOD",dv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),vv=new RegExp("^"+pv+mv+gv+xv+"$"),yv=["material","materials","bones","map"];class _v{constructor(e,t,n){const i=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ln{constructor(e,t,n){this.path=t,this.parsedPath=n||ln.parseTrackName(t),this.node=ln.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ln.Composite(e,t,n):new ln(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hv,"")}static parseTrackName(e){const t=vv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);yv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ln.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ln.Composite=_v;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class bv extends wh{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Fp=new Mt;class Mv{constructor(e,t,n=0,i=1/0){this.ray=new Gr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Mh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fp),this}intersectObject(e,t=!0,n=[]){return oh(e,this,n,t),n.sort(zp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)oh(e[i],this,n,t);return n.sort(zp),n}}function zp(s,e){return s.distance-e.distance}function oh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)oh(r[o],e,t,!0)}}function Op(s,e,t,n){const i=wv(n);switch(t){case H0:return s*e;case G0:return s*e;case W0:return s*e*2;case kl:return s*e/i.components*i.byteLength;case vh:return s*e/i.components*i.byteLength;case X0:return s*e*2/i.components*i.byteLength;case yh:return s*e*2/i.components*i.byteLength;case V0:return s*e*3/i.components*i.byteLength;case Hi:return s*e*4/i.components*i.byteLength;case _h:return s*e*4/i.components*i.byteLength;case bl:case Ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wl:case Sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ru:case Pu:return Math.max(s,16)*Math.max(e,8)/4;case Au:case Cu:return Math.max(s,8)*Math.max(e,8)/2;case Lu:case Iu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Du:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ku:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Gu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case qu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case El:case ju:case $u:return Math.ceil(s/4)*Math.ceil(e/4)*16;case q0:case Ku:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Zu:case Ju:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wv(s){switch(s){case As:case z0:return{byteLength:1,components:1};case $a:case O0:case Zo:return{byteLength:2,components:1};case gh:case xh:return{byteLength:2,components:4};case Vr:case mh:case cs:return{byteLength:4,components:1};case B0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ph);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mm(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Sv(s){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,f),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const f=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,f);else{u.sort((m,v)=>m.start-v.start);let d=0;for(let m=1;m<u.length;m++){const v=u[d],M=u[m];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++d,u[d]=M)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){const M=u[m];s.bufferSubData(l,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tv=`#ifdef USE_ALPHAHASH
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
#endif`,Av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lv=`#ifdef USE_AOMAP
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
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dv=`#ifdef USE_BATCHING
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
#endif`,Nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ov=`#ifdef USE_BUMPMAP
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jv=`#define PI 3.141592653589793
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
} // validated`,$v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kv=`vec3 transformedNormal = objectNormal;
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
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ty="gl_FragColor = linearToOutputTexel( gl_FragColor );",ny=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hy=`#ifdef USE_GRADIENTMAP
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
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gy=`uniform bool receiveShadow;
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
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,My=`PhysicalMaterial material;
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
#endif`,wy=`struct PhysicalMaterial {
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
}`,Sy=`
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ty=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ay=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ry=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ny=`#if defined( USE_POINTS_UV )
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
#endif`,Uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`#ifdef USE_MORPHTARGETS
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
#endif`,Hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yy=`#ifdef USE_NORMALMAP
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
#endif`,jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,f_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`#include <common>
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
}`,L_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`uniform float scale;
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
}`,F_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,G_=`#define MATCAP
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
}`,W_=`#define NORMAL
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
}`,X_=`#define NORMAL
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
}`,q_=`#define PHONG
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
}`,Y_=`#define PHONG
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
}`,j_=`#define STANDARD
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
}`,$_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,Z_=`#define TOON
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
}`,J_=`uniform float size;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,t2=`uniform vec3 color;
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
}`,n2=`uniform float rotation;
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
}`,i2=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Ev,alphahash_pars_fragment:Tv,alphamap_fragment:Av,alphamap_pars_fragment:Rv,alphatest_fragment:Cv,alphatest_pars_fragment:Pv,aomap_fragment:Lv,aomap_pars_fragment:Iv,batching_pars_vertex:Dv,batching_vertex:Nv,begin_vertex:Uv,beginnormal_vertex:kv,bsdfs:Fv,iridescence_fragment:zv,bumpmap_pars_fragment:Ov,clipping_planes_fragment:Bv,clipping_planes_pars_fragment:Hv,clipping_planes_pars_vertex:Vv,clipping_planes_vertex:Gv,color_fragment:Wv,color_pars_fragment:Xv,color_pars_vertex:qv,color_vertex:Yv,common:jv,cube_uv_reflection_fragment:$v,defaultnormal_vertex:Kv,displacementmap_pars_vertex:Zv,displacementmap_vertex:Jv,emissivemap_fragment:Qv,emissivemap_pars_fragment:ey,colorspace_fragment:ty,colorspace_pars_fragment:ny,envmap_fragment:iy,envmap_common_pars_fragment:sy,envmap_pars_fragment:ry,envmap_pars_vertex:oy,envmap_physical_pars_fragment:xy,envmap_vertex:ay,fog_vertex:cy,fog_pars_vertex:ly,fog_fragment:fy,fog_pars_fragment:uy,gradientmap_pars_fragment:hy,lightmap_pars_fragment:dy,lights_lambert_fragment:py,lights_lambert_pars_fragment:my,lights_pars_begin:gy,lights_toon_fragment:vy,lights_toon_pars_fragment:yy,lights_phong_fragment:_y,lights_phong_pars_fragment:by,lights_physical_fragment:My,lights_physical_pars_fragment:wy,lights_fragment_begin:Sy,lights_fragment_maps:Ey,lights_fragment_end:Ty,logdepthbuf_fragment:Ay,logdepthbuf_pars_fragment:Ry,logdepthbuf_pars_vertex:Cy,logdepthbuf_vertex:Py,map_fragment:Ly,map_pars_fragment:Iy,map_particle_fragment:Dy,map_particle_pars_fragment:Ny,metalnessmap_fragment:Uy,metalnessmap_pars_fragment:ky,morphinstance_vertex:Fy,morphcolor_vertex:zy,morphnormal_vertex:Oy,morphtarget_pars_vertex:By,morphtarget_vertex:Hy,normal_fragment_begin:Vy,normal_fragment_maps:Gy,normal_pars_fragment:Wy,normal_pars_vertex:Xy,normal_vertex:qy,normalmap_pars_fragment:Yy,clearcoat_normal_fragment_begin:jy,clearcoat_normal_fragment_maps:$y,clearcoat_pars_fragment:Ky,iridescence_pars_fragment:Zy,opaque_fragment:Jy,packing:Qy,premultiplied_alpha_fragment:e_,project_vertex:t_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:a_,shadowmap_vertex:c_,shadowmask_pars_fragment:l_,skinbase_vertex:f_,skinning_pars_vertex:u_,skinning_vertex:h_,skinnormal_vertex:d_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:x_,transmission_fragment:v_,transmission_pars_fragment:y_,uv_pars_fragment:__,uv_pars_vertex:b_,uv_vertex:M_,worldpos_vertex:w_,background_vert:S_,background_frag:E_,backgroundCube_vert:T_,backgroundCube_frag:A_,cube_vert:R_,cube_frag:C_,depth_vert:P_,depth_frag:L_,distanceRGBA_vert:I_,distanceRGBA_frag:D_,equirect_vert:N_,equirect_frag:U_,linedashed_vert:k_,linedashed_frag:F_,meshbasic_vert:z_,meshbasic_frag:O_,meshlambert_vert:B_,meshlambert_frag:H_,meshmatcap_vert:V_,meshmatcap_frag:G_,meshnormal_vert:W_,meshnormal_frag:X_,meshphong_vert:q_,meshphong_frag:Y_,meshphysical_vert:j_,meshphysical_frag:$_,meshtoon_vert:K_,meshtoon_frag:Z_,points_vert:J_,points_frag:Q_,shadow_vert:e2,shadow_frag:t2,sprite_vert:n2,sprite_frag:i2},ct={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Ss={basic:{uniforms:pi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:pi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new vt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:pi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:pi([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:pi([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new vt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:pi([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:pi([ct.points,ct.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:pi([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:pi([ct.common,ct.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:pi([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:pi([ct.sprite,ct.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:pi([ct.common,ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:pi([ct.lights,ct.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Ss.physical={uniforms:pi([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const pl={r:0,b:0,g:0},Ir=new ls,s2=new Mt;function r2(s,e,t,n,i,r,o){const a=new vt(0);let c=r===!0?0:1,l,f,u=null,d=0,m=null;function v(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function M(b){let y=!1;const L=v(b);L===null?p(a,c):L&&L.isColor&&(p(L,1),y=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,y){const L=v(y);L&&(L.isCubeTexture||L.mapping===Ul)?(f===void 0&&(f=new lt(new Qs(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:qo(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Ir.copy(y.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),f.material.uniforms.envMap.value=L,f.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(s2.makeRotationFromEuler(Ir)),f.material.toneMapped=en.getTransfer(L.colorSpace)!==pn,(u!==L||d!==L.version||m!==s.toneMapping)&&(f.material.needsUpdate=!0,u=L,d=L.version,m=s.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new lt(new Js(2,2),new Vn({name:"BackgroundMaterial",uniforms:qo(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=en.getTransfer(L.colorSpace)!==pn,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,u=L,d=L.version,m=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(pl,nm(s)),n.buffers.color.setClear(pl.r,pl.g,pl.b,y,o)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:M,addToRenderList:x,dispose:S}}function o2(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(C,z,N,k,H){let X=!1;const W=u(k,N,z);r!==W&&(r=W,l(r.object)),X=m(C,k,N,H),X&&v(C,k,N,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(C,z,N,k),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(C){return s.bindVertexArray(C)}function f(C){return s.deleteVertexArray(C)}function u(C,z,N){const k=N.wireframe===!0;let H=n[C.id];H===void 0&&(H={},n[C.id]=H);let X=H[z.id];X===void 0&&(X={},H[z.id]=X);let W=X[k];return W===void 0&&(W=d(c()),X[k]=W),W}function d(C){const z=[],N=[],k=[];for(let H=0;H<t;H++)z[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:k,object:C,attributes:{},index:null}}function m(C,z,N,k){const H=r.attributes,X=z.attributes;let W=0;const q=N.getAttributes();for(const j in q)if(q[j].location>=0){const ce=H[j];let pe=X[j];if(pe===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(pe=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(pe=C.instanceColor)),ce===void 0||ce.attribute!==pe||pe&&ce.data!==pe.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function v(C,z,N,k){const H={},X=z.attributes;let W=0;const q=N.getAttributes();for(const j in q)if(q[j].location>=0){let ce=X[j];ce===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor));const pe={};pe.attribute=ce,ce&&ce.data&&(pe.data=ce.data),H[j]=pe,W++}r.attributes=H,r.attributesNum=W,r.index=k}function M(){const C=r.newAttributes;for(let z=0,N=C.length;z<N;z++)C[z]=0}function x(C){p(C,0)}function p(C,z){const N=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;N[C]=1,k[C]===0&&(s.enableVertexAttribArray(C),k[C]=1),H[C]!==z&&(s.vertexAttribDivisor(C,z),H[C]=z)}function S(){const C=r.newAttributes,z=r.enabledAttributes;for(let N=0,k=z.length;N<k;N++)z[N]!==C[N]&&(s.disableVertexAttribArray(N),z[N]=0)}function b(C,z,N,k,H,X,W){W===!0?s.vertexAttribIPointer(C,z,N,H,X):s.vertexAttribPointer(C,z,N,k,H,X)}function y(C,z,N,k){M();const H=k.attributes,X=N.getAttributes(),W=z.defaultAttributeValues;for(const q in X){const j=X[q];if(j.location>=0){let oe=H[q];if(oe===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor)),oe!==void 0){const ce=oe.normalized,pe=oe.itemSize,Ne=e.get(oe);if(Ne===void 0)continue;const We=Ne.buffer,se=Ne.type,xe=Ne.bytesPerElement,ee=se===s.INT||se===s.UNSIGNED_INT||oe.gpuType===mh;if(oe.isInterleavedBufferAttribute){const ie=oe.data,ye=ie.stride,Ue=oe.offset;if(ie.isInstancedInterleavedBuffer){for(let Ge=0;Ge<j.locationSize;Ge++)p(j.location+Ge,ie.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ge=0;Ge<j.locationSize;Ge++)x(j.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,We);for(let Ge=0;Ge<j.locationSize;Ge++)b(j.location+Ge,pe/j.locationSize,se,ce,ye*xe,(Ue+pe/j.locationSize*Ge)*xe,ee)}else{if(oe.isInstancedBufferAttribute){for(let ie=0;ie<j.locationSize;ie++)p(j.location+ie,oe.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ie=0;ie<j.locationSize;ie++)x(j.location+ie);s.bindBuffer(s.ARRAY_BUFFER,We);for(let ie=0;ie<j.locationSize;ie++)b(j.location+ie,pe/j.locationSize,se,ce,pe*xe,pe/j.locationSize*ie*xe,ee)}}else if(W!==void 0){const ce=W[q];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(j.location,ce);break;case 3:s.vertexAttrib3fv(j.location,ce);break;case 4:s.vertexAttrib4fv(j.location,ce);break;default:s.vertexAttrib1fv(j.location,ce)}}}}S()}function L(){I();for(const C in n){const z=n[C];for(const N in z){const k=z[N];for(const H in k)f(k[H].object),delete k[H];delete z[N]}delete n[C]}}function w(C){if(n[C.id]===void 0)return;const z=n[C.id];for(const N in z){const k=z[N];for(const H in k)f(k[H].object),delete k[H];delete z[N]}delete n[C.id]}function R(C){for(const z in n){const N=n[z];if(N[C.id]===void 0)continue;const k=N[C.id];for(const H in k)f(k[H].object),delete k[H];delete N[C.id]}}function I(){P(),o=!0,r!==i&&(r=i,l(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:P,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:x,disableUnusedAttributes:S}}function a2(s,e,t){let n;function i(l){n=l}function r(l,f){s.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,u){u!==0&&(s.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=f[v];t.update(m,n,1)}function c(l,f,u,d){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)o(l[v],f[v],d[v]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,f,0,d,0,u);let v=0;for(let M=0;M<u;M++)v+=f[M]*d[M];t.update(v,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function c2(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Hi&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const I=R===Zo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==As&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==cs&&!I)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:L,maxSamples:w}}function l2(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new mr,a=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||n!==0||i;return i=d,n=u.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,m){const v=u.clippingPlanes,M=u.clipIntersection,x=u.clipShadows,p=s.get(u);if(!i||v===null||v.length===0||r&&!x)r?f(null):l();else{const S=r?0:n,b=S*4;let y=p.clippingState||null;c.value=y,y=f(v,d,b,m);for(let L=0;L!==b;++L)y[L]=t[L];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,d,m,v){const M=u!==null?u.length:0;let x=null;if(M!==0){if(x=c.value,v!==!0||x===null){const p=m+M*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,y=m;b!==M;++b,y+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(x,y),x[y+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}function f2(s){let e=new WeakMap;function t(o,a){return a===Eu?o.mapping=Ho:a===Tu&&(o.mapping=Vo),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Eu||a===Tu)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new sx(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Lo=4,Bp=[.125,.215,.35,.446,.526,.582],zr=20,Jf=new Uh,Hp=new vt;let Qf=null,eu=0,tu=0,nu=!1;const kr=(1+Math.sqrt(5))/2,wo=1/kr,Vp=[new O(-kr,wo,0),new O(kr,wo,0),new O(-wo,0,kr),new O(wo,0,kr),new O(0,kr,-wo),new O(0,kr,wo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class Gp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Qf=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),tu=this._renderer.getActiveMipmapLevel(),nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qf,eu,tu),this._renderer.xr.enabled=nu,e.scissorTest=!1,ml(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ho||e.mapping===Vo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qf=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),tu=this._renderer.getActiveMipmapLevel(),nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Zo,format:Hi,colorSpace:vi,depthBuffer:!1},i=Wp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u2(r)),this._blurMaterial=h2(r,e,t)}return i}_compileMaterial(e){const t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Jf)}_sceneToCubeUV(e,t,n,i){const a=new Zn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Hp),f.toneMapping=Mr,f.autoClear=!1;const m=new Rn({name:"PMREM.Background",side:gi,depthWrite:!1,depthTest:!1}),v=new lt(new Qs,m);let M=!1;const x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,M=!0):(m.color.copy(Hp),M=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const b=this._cubeSize;ml(i,S*b,p>2?b:0,b,b),f.setRenderTarget(i),M&&f.render(v,a),f.render(e,a)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ho||e.mapping===Vo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xp());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;ml(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Jf)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vp[(i-r-1)%Vp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new lt(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*zr-1),M=r/v,x=isFinite(r)?1+Math.floor(f*M):zr;x>zr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${zr}`);const p=[];let S=0;for(let R=0;R<zr;++R){const I=R/M,P=Math.exp(-I*I/2);p.push(P),R===0?S+=P:R<x&&(S+=2*P)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=v,d.mipInt.value=b-n;const y=this._sizeLods[i],L=3*y*(i>b-Lo?i-b+Lo:0),w=4*(this._cubeSize-y);ml(t,L,w,3*y,2*y),c.setRenderTarget(t),c.render(u,Jf)}}function u2(s){const e=[],t=[],n=[];let i=s;const r=s-Lo+1+Bp.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Lo?c=Bp[o-s+Lo-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],m=6,v=6,M=3,x=2,p=1,S=new Float32Array(M*v*m),b=new Float32Array(x*v*m),y=new Float32Array(p*v*m);for(let w=0;w<m;w++){const R=w%3*2/3-1,I=w>2?0:-1,P=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];S.set(P,M*v*w),b.set(d,x*v*w);const C=[w,w,w,w,w,w];y.set(C,p*v*w)}const L=new an;L.setAttribute("position",new yn(S,M)),L.setAttribute("uv",new yn(b,x)),L.setAttribute("faceIndex",new yn(y,p)),e.push(L),i>Lo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wp(s,e,t){const n=new Er(s,e,t);return n.texture.mapping=Ul,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ml(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function h2(s,e,t){const n=new Float32Array(zr),i=new O(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zh(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function Xp(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function qp(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function d2(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Eu||c===Tu,f=c===Ho||c===Vo;if(l||f){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Gp(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const m=a.image;return l&&m&&m.height>0||f&&m&&i(m)?(t===null&&(t=new Gp(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function p2(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Co("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function m2(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete i[d.id];const m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const m in d)e.update(d[m],s.ARRAY_BUFFER)}function l(u){const d=[],m=u.index,v=u.attributes.position;let M=0;if(m!==null){const S=m.array;M=m.version;for(let b=0,y=S.length;b<y;b+=3){const L=S[b+0],w=S[b+1],R=S[b+2];d.push(L,w,w,R,R,L)}}else if(v!==void 0){const S=v.array;M=v.version;for(let b=0,y=S.length/3-1;b<y;b+=3){const L=b+0,w=b+1,R=b+2;d.push(L,w,w,R,R,L)}}else return;const x=new(K0(d)?tm:em)(d,1);x.version=M;const p=r.get(u);p&&e.remove(p),r.set(u,x)}function f(u){const d=r.get(u);if(d){const m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function g2(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){s.drawElements(n,m,r,d*o),t.update(m,n,1)}function l(d,m,v){v!==0&&(s.drawElementsInstanced(n,m,r,d*o,v),t.update(m,n,v))}function f(d,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,v);let x=0;for(let p=0;p<v;p++)x+=m[p];t.update(x,n,1)}function u(d,m,v,M){if(v===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],M[p]);else{x.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,M,0,v);let p=0;for(let S=0;S<v;S++)p+=m[S]*M[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function x2(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function v2(s,e,t){const n=new WeakMap,i=new Yt;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let C=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",C)};var m=C;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),M===!0&&(y=2),x===!0&&(y=3);let L=a.attributes.position.count*y,w=1;L>e.maxTextureSize&&(w=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const R=new Float32Array(L*w*4*u),I=new J0(R,L,w,u);I.type=cs,I.needsUpdate=!0;const P=y*4;for(let z=0;z<u;z++){const N=p[z],k=S[z],H=b[z],X=L*w*4*z;for(let W=0;W<N.count;W++){const q=W*P;v===!0&&(i.fromBufferAttribute(N,W),R[X+q+0]=i.x,R[X+q+1]=i.y,R[X+q+2]=i.z,R[X+q+3]=0),M===!0&&(i.fromBufferAttribute(k,W),R[X+q+4]=i.x,R[X+q+5]=i.y,R[X+q+6]=i.z,R[X+q+7]=0),x===!0&&(i.fromBufferAttribute(H,W),R[X+q+8]=i.x,R[X+q+9]=i.y,R[X+q+10]=i.z,R[X+q+11]=H.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new st(L,w)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let v=0;for(let x=0;x<l.length;x++)v+=l[x];const M=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(s,"morphTargetBaseInfluence",M),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function y2(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,f=c.geometry,u=e.get(c,f);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const wm=new Pn,Yp=new fm(1,1),Sm=new J0,Em=new V1,Tm=new sm,jp=[],$p=[],Kp=new Float32Array(16),Zp=new Float32Array(9),Jp=new Float32Array(4);function na(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=jp[i];if(r===void 0&&(r=new Float32Array(i),jp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Yn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Gl(s,e){let t=$p[e];t===void 0&&(t=new Int32Array(e),$p[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function _2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function b2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;s.uniform2fv(this.addr,e),jn(t,e)}}function M2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yn(t,e))return;s.uniform3fv(this.addr,e),jn(t,e)}}function w2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;s.uniform4fv(this.addr,e),jn(t,e)}}function S2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jn(t,e)}else{if(Yn(t,n))return;Jp.set(n),s.uniformMatrix2fv(this.addr,!1,Jp),jn(t,n)}}function E2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jn(t,e)}else{if(Yn(t,n))return;Zp.set(n),s.uniformMatrix3fv(this.addr,!1,Zp),jn(t,n)}}function T2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jn(t,e)}else{if(Yn(t,n))return;Kp.set(n),s.uniformMatrix4fv(this.addr,!1,Kp),jn(t,n)}}function A2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function R2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;s.uniform2iv(this.addr,e),jn(t,e)}}function C2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yn(t,e))return;s.uniform3iv(this.addr,e),jn(t,e)}}function P2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;s.uniform4iv(this.addr,e),jn(t,e)}}function L2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function I2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;s.uniform2uiv(this.addr,e),jn(t,e)}}function D2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yn(t,e))return;s.uniform3uiv(this.addr,e),jn(t,e)}}function N2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;s.uniform4uiv(this.addr,e),jn(t,e)}}function U2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Yp.compareFunction=$0,r=Yp):r=wm,t.setTexture2D(e||r,i)}function k2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Em,i)}function F2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Tm,i)}function z2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Sm,i)}function O2(s){switch(s){case 5126:return _2;case 35664:return b2;case 35665:return M2;case 35666:return w2;case 35674:return S2;case 35675:return E2;case 35676:return T2;case 5124:case 35670:return A2;case 35667:case 35671:return R2;case 35668:case 35672:return C2;case 35669:case 35673:return P2;case 5125:return L2;case 36294:return I2;case 36295:return D2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return U2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return F2;case 36289:case 36303:case 36311:case 36292:return z2}}function B2(s,e){s.uniform1fv(this.addr,e)}function H2(s,e){const t=na(e,this.size,2);s.uniform2fv(this.addr,t)}function V2(s,e){const t=na(e,this.size,3);s.uniform3fv(this.addr,t)}function G2(s,e){const t=na(e,this.size,4);s.uniform4fv(this.addr,t)}function W2(s,e){const t=na(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function X2(s,e){const t=na(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function q2(s,e){const t=na(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Y2(s,e){s.uniform1iv(this.addr,e)}function j2(s,e){s.uniform2iv(this.addr,e)}function $2(s,e){s.uniform3iv(this.addr,e)}function K2(s,e){s.uniform4iv(this.addr,e)}function Z2(s,e){s.uniform1uiv(this.addr,e)}function J2(s,e){s.uniform2uiv(this.addr,e)}function Q2(s,e){s.uniform3uiv(this.addr,e)}function eb(s,e){s.uniform4uiv(this.addr,e)}function tb(s,e,t){const n=this.cache,i=e.length,r=Gl(t,i);Yn(n,r)||(s.uniform1iv(this.addr,r),jn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||wm,r[o])}function nb(s,e,t){const n=this.cache,i=e.length,r=Gl(t,i);Yn(n,r)||(s.uniform1iv(this.addr,r),jn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Em,r[o])}function ib(s,e,t){const n=this.cache,i=e.length,r=Gl(t,i);Yn(n,r)||(s.uniform1iv(this.addr,r),jn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Tm,r[o])}function sb(s,e,t){const n=this.cache,i=e.length,r=Gl(t,i);Yn(n,r)||(s.uniform1iv(this.addr,r),jn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Sm,r[o])}function rb(s){switch(s){case 5126:return B2;case 35664:return H2;case 35665:return V2;case 35666:return G2;case 35674:return W2;case 35675:return X2;case 35676:return q2;case 5124:case 35670:return Y2;case 35667:case 35671:return j2;case 35668:case 35672:return $2;case 35669:case 35673:return K2;case 5125:return Z2;case 36294:return J2;case 36295:return Q2;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}class ob{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=O2(t.type)}}class ab{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rb(t.type)}}class cb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const iu=/(\w+)(\])?(\[|\.)?/g;function Qp(s,e){s.seq.push(e),s.map[e.id]=e}function lb(s,e,t){const n=s.name,i=n.length;for(iu.lastIndex=0;;){const r=iu.exec(n),o=iu.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Qp(t,l===void 0?new ob(a,s,e):new ab(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new cb(a),Qp(t,u)),t=u}}}class Al{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);lb(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function e0(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const fb=37297;let ub=0;function hb(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const t0=new Ft;function db(s){en._getMatrix(t0,en.workingColorSpace,s);const e=`mat3( ${t0.elements.map(t=>t.toFixed(4))} )`;switch(en.getTransfer(s)){case Ll:return[e,"LinearTransferOETF"];case pn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function n0(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+hb(s.getShaderSource(e),o)}else return i}function pb(s,e){const t=db(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mb(s,e){let t;switch(e){case Kg:t="Linear";break;case Zg:t="Reinhard";break;case Jg:t="Cineon";break;case Qg:t="ACESFilmic";break;case t1:t="AgX";break;case n1:t="Neutral";break;case e1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gl=new O;function gb(){en.getLuminanceCoefficients(gl);const s=gl.x.toFixed(4),e=gl.y.toFixed(4),t=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function vb(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yb(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ba(s){return s!==""}function i0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function s0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _b=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(s){return s.replace(_b,Mb)}const bb=new Map;function Mb(s,e){let t=kt[e];if(t===void 0){const n=bb.get(e);if(n!==void 0)t=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}const wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(s){return s.replace(wb,Sb)}function Sb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function o0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Eb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===D0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===N0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ys&&(e="SHADOWMAP_TYPE_VSM"),e}function Tb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ho:case Vo:e="ENVMAP_TYPE_CUBE";break;case Ul:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ab(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vo:e="ENVMAP_MODE_REFRACTION";break}return e}function Rb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case U0:e="ENVMAP_BLENDING_MULTIPLY";break;case jg:e="ENVMAP_BLENDING_MIX";break;case $g:e="ENVMAP_BLENDING_ADD";break}return e}function Cb(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pb(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Eb(t),l=Tb(t),f=Ab(t),u=Rb(t),d=Cb(t),m=xb(t),v=vb(r),M=i.createProgram();let x,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ba).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ba).join(`
`),p.length>0&&(p+=`
`)):(x=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),p=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mr?"#define TONE_MAPPING":"",t.toneMapping!==Mr?kt.tonemapping_pars_fragment:"",t.toneMapping!==Mr?mb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,pb("linearToOutputTexel",t.outputColorSpace),gb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),o=ah(o),o=i0(o,t),o=s0(o,t),a=ah(a),a=i0(a,t),a=s0(a,t),o=r0(o),a=r0(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=S+x+o,y=S+p+a,L=e0(i,i.VERTEX_SHADER,b),w=e0(i,i.FRAGMENT_SHADER,y);i.attachShader(M,L),i.attachShader(M,w),t.index0AttributeName!==void 0?i.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function R(z){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(M).trim(),k=i.getShaderInfoLog(L).trim(),H=i.getShaderInfoLog(w).trim();let X=!0,W=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,L,w);else{const q=n0(i,L,"vertex"),j=n0(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+q+`
`+j)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||H==="")&&(W=!1);W&&(z.diagnostics={runnable:X,programLog:N,vertexShader:{log:k,prefix:x},fragmentShader:{log:H,prefix:p}})}i.deleteShader(L),i.deleteShader(w),I=new Al(i,M),P=yb(i,M)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let P;this.getAttributes=function(){return P===void 0&&R(this),P};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(M,fb)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ub++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=w,this}let Lb=0;class Ib{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Db(e),t.set(e,n)),n}}class Db{constructor(e){this.id=Lb++,this.code=e,this.usedTimes=0}}function Nb(s,e,t,n,i,r,o){const a=new Mh,c=new Ib,l=new Set,f=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let m=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(P){return l.add(P),P===0?"uv":`uv${P}`}function x(P,C,z,N,k){const H=N.fog,X=k.geometry,W=P.isMeshStandardMaterial?N.environment:null,q=(P.isMeshStandardMaterial?t:e).get(P.envMap||W),j=q&&q.mapping===Ul?q.image.height:null,oe=v[P.type];P.precision!==null&&(m=i.getMaxPrecision(P.precision),m!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",m,"instead."));const ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pe=ce!==void 0?ce.length:0;let Ne=0;X.morphAttributes.position!==void 0&&(Ne=1),X.morphAttributes.normal!==void 0&&(Ne=2),X.morphAttributes.color!==void 0&&(Ne=3);let We,se,xe,ee;if(oe){const St=Ss[oe];We=St.vertexShader,se=St.fragmentShader}else We=P.vertexShader,se=P.fragmentShader,c.update(P),xe=c.getVertexShaderID(P),ee=c.getFragmentShaderID(P);const ie=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),Ue=k.isInstancedMesh===!0,Ge=k.isBatchedMesh===!0,je=!!P.map,he=!!P.matcap,Te=!!q,g=!!P.aoMap,ge=!!P.lightMap,A=!!P.bumpMap,Fe=!!P.normalMap,Se=!!P.displacementMap,E=!!P.emissiveMap,re=!!P.metalnessMap,U=!!P.roughnessMap,D=P.anisotropy>0,K=P.clearcoat>0,le=P.dispersion>0,Ae=P.iridescence>0,_e=P.sheen>0,Je=P.transmission>0,$e=D&&!!P.anisotropyMap,Me=K&&!!P.clearcoatMap,Ze=K&&!!P.clearcoatNormalMap,$=K&&!!P.clearcoatRoughnessMap,me=Ae&&!!P.iridescenceMap,G=Ae&&!!P.iridescenceThicknessMap,Q=_e&&!!P.sheenColorMap,te=_e&&!!P.sheenRoughnessMap,Re=!!P.specularMap,ke=!!P.specularColorMap,nt=!!P.specularIntensityMap,Y=Je&&!!P.transmissionMap,Le=Je&&!!P.thicknessMap,fe=!!P.gradientMap,Ce=!!P.alphaMap,et=P.alphaTest>0,Qe=!!P.alphaHash,ft=!!P.extensions;let Ct=Mr;P.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ct=s.toneMapping);const Zt={shaderID:oe,shaderType:P.type,shaderName:P.name,vertexShader:We,fragmentShader:se,defines:P.defines,customVertexShaderID:xe,customFragmentShaderID:ee,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:m,batching:Ge,batchingColor:Ge&&k._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&k.instanceColor!==null,instancingMorph:Ue&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:vi,alphaToCoverage:!!P.alphaToCoverage,map:je,matcap:he,envMap:Te,envMapMode:Te&&q.mapping,envMapCubeUVHeight:j,aoMap:g,lightMap:ge,bumpMap:A,normalMap:Fe,displacementMap:d&&Se,emissiveMap:E,normalMapObjectSpace:Fe&&P.normalMapType===c1,normalMapTangentSpace:Fe&&P.normalMapType===j0,metalnessMap:re,roughnessMap:U,anisotropy:D,anisotropyMap:$e,clearcoat:K,clearcoatMap:Me,clearcoatNormalMap:Ze,clearcoatRoughnessMap:$,dispersion:le,iridescence:Ae,iridescenceMap:me,iridescenceThicknessMap:G,sheen:_e,sheenColorMap:Q,sheenRoughnessMap:te,specularMap:Re,specularColorMap:ke,specularIntensityMap:nt,transmission:Je,transmissionMap:Y,thicknessMap:Le,gradientMap:fe,opaque:P.transparent===!1&&P.blending===No&&P.alphaToCoverage===!1,alphaMap:Ce,alphaTest:et,alphaHash:Qe,combine:P.combine,mapUv:je&&M(P.map.channel),aoMapUv:g&&M(P.aoMap.channel),lightMapUv:ge&&M(P.lightMap.channel),bumpMapUv:A&&M(P.bumpMap.channel),normalMapUv:Fe&&M(P.normalMap.channel),displacementMapUv:Se&&M(P.displacementMap.channel),emissiveMapUv:E&&M(P.emissiveMap.channel),metalnessMapUv:re&&M(P.metalnessMap.channel),roughnessMapUv:U&&M(P.roughnessMap.channel),anisotropyMapUv:$e&&M(P.anisotropyMap.channel),clearcoatMapUv:Me&&M(P.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&M(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&M(P.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&M(P.iridescenceMap.channel),iridescenceThicknessMapUv:G&&M(P.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&M(P.sheenColorMap.channel),sheenRoughnessMapUv:te&&M(P.sheenRoughnessMap.channel),specularMapUv:Re&&M(P.specularMap.channel),specularColorMapUv:ke&&M(P.specularColorMap.channel),specularIntensityMapUv:nt&&M(P.specularIntensityMap.channel),transmissionMapUv:Y&&M(P.transmissionMap.channel),thicknessMapUv:Le&&M(P.thicknessMap.channel),alphaMapUv:Ce&&M(P.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Fe||D),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(je||Ce),fog:!!H,useFog:P.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ye,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ne,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ct,decodeVideoTexture:je&&P.map.isVideoTexture===!0&&en.getTransfer(P.map.colorSpace)===pn,decodeVideoTextureEmissive:E&&P.emissiveMap.isVideoTexture===!0&&en.getTransfer(P.emissiveMap.colorSpace)===pn,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Pi,flipSided:P.side===gi,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ft&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&P.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function p(P){const C=[];if(P.shaderID?C.push(P.shaderID):(C.push(P.customVertexShaderID),C.push(P.customFragmentShaderID)),P.defines!==void 0)for(const z in P.defines)C.push(z),C.push(P.defines[z]);return P.isRawShaderMaterial===!1&&(S(C,P),b(C,P),C.push(s.outputColorSpace)),C.push(P.customProgramCacheKey),C.join()}function S(P,C){P.push(C.precision),P.push(C.outputColorSpace),P.push(C.envMapMode),P.push(C.envMapCubeUVHeight),P.push(C.mapUv),P.push(C.alphaMapUv),P.push(C.lightMapUv),P.push(C.aoMapUv),P.push(C.bumpMapUv),P.push(C.normalMapUv),P.push(C.displacementMapUv),P.push(C.emissiveMapUv),P.push(C.metalnessMapUv),P.push(C.roughnessMapUv),P.push(C.anisotropyMapUv),P.push(C.clearcoatMapUv),P.push(C.clearcoatNormalMapUv),P.push(C.clearcoatRoughnessMapUv),P.push(C.iridescenceMapUv),P.push(C.iridescenceThicknessMapUv),P.push(C.sheenColorMapUv),P.push(C.sheenRoughnessMapUv),P.push(C.specularMapUv),P.push(C.specularColorMapUv),P.push(C.specularIntensityMapUv),P.push(C.transmissionMapUv),P.push(C.thicknessMapUv),P.push(C.combine),P.push(C.fogExp2),P.push(C.sizeAttenuation),P.push(C.morphTargetsCount),P.push(C.morphAttributeCount),P.push(C.numDirLights),P.push(C.numPointLights),P.push(C.numSpotLights),P.push(C.numSpotLightMaps),P.push(C.numHemiLights),P.push(C.numRectAreaLights),P.push(C.numDirLightShadows),P.push(C.numPointLightShadows),P.push(C.numSpotLightShadows),P.push(C.numSpotLightShadowsWithMaps),P.push(C.numLightProbes),P.push(C.shadowMapType),P.push(C.toneMapping),P.push(C.numClippingPlanes),P.push(C.numClipIntersection),P.push(C.depthPacking)}function b(P,C){a.disableAll(),C.supportsVertexTextures&&a.enable(0),C.instancing&&a.enable(1),C.instancingColor&&a.enable(2),C.instancingMorph&&a.enable(3),C.matcap&&a.enable(4),C.envMap&&a.enable(5),C.normalMapObjectSpace&&a.enable(6),C.normalMapTangentSpace&&a.enable(7),C.clearcoat&&a.enable(8),C.iridescence&&a.enable(9),C.alphaTest&&a.enable(10),C.vertexColors&&a.enable(11),C.vertexAlphas&&a.enable(12),C.vertexUv1s&&a.enable(13),C.vertexUv2s&&a.enable(14),C.vertexUv3s&&a.enable(15),C.vertexTangents&&a.enable(16),C.anisotropy&&a.enable(17),C.alphaHash&&a.enable(18),C.batching&&a.enable(19),C.dispersion&&a.enable(20),C.batchingColor&&a.enable(21),P.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reverseDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),P.push(a.mask)}function y(P){const C=v[P.type];let z;if(C){const N=Ss[C];z=ex.clone(N.uniforms)}else z=P.uniforms;return z}function L(P,C){let z;for(let N=0,k=f.length;N<k;N++){const H=f[N];if(H.cacheKey===C){z=H,++z.usedTimes;break}}return z===void 0&&(z=new Pb(s,C,P,r),f.push(z)),z}function w(P){if(--P.usedTimes===0){const C=f.indexOf(P);f[C]=f[f.length-1],f.pop(),P.destroy()}}function R(P){c.remove(P)}function I(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:w,releaseShaderCache:R,programs:f,dispose:I}}function Ub(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function kb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function a0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function c0(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,m,v,M,x){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:v,renderOrder:u.renderOrder,z:M,group:x},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=M,p.group=x),e++,p}function a(u,d,m,v,M,x){const p=o(u,d,m,v,M,x);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):t.push(p)}function c(u,d,m,v,M,x){const p=o(u,d,m,v,M,x);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||kb),n.length>1&&n.sort(d||a0),i.length>1&&i.sort(d||a0)}function f(){for(let u=e,d=s.length;u<d;u++){const m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:f,sort:l}}function Fb(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new c0,s.set(n,[o])):i>=r.length?(o=new c0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function zb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new vt};break;case"SpotLight":t={position:new O,direction:new O,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function Ob(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Bb=0;function Hb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Vb(s){const e=new zb,t=Ob(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const i=new O,r=new Mt,o=new Mt;function a(l){let f=0,u=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let m=0,v=0,M=0,x=0,p=0,S=0,b=0,y=0,L=0,w=0,R=0;l.sort(Hb);for(let P=0,C=l.length;P<C;P++){const z=l[P],N=z.color,k=z.intensity,H=z.distance,X=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)f+=N.r*k,u+=N.g*k,d+=N.b*k;else if(z.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(z.sh.coefficients[W],k);R++}else if(z.isDirectionalLight){const W=e.get(z);if(W.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const q=z.shadow,j=t.get(z);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=z.shadow.matrix,S++}n.directional[m]=W,m++}else if(z.isSpotLight){const W=e.get(z);W.position.setFromMatrixPosition(z.matrixWorld),W.color.copy(N).multiplyScalar(k),W.distance=H,W.coneCos=Math.cos(z.angle),W.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),W.decay=z.decay,n.spot[M]=W;const q=z.shadow;if(z.map&&(n.spotLightMap[L]=z.map,L++,q.updateMatrices(z),z.castShadow&&w++),n.spotLightMatrix[M]=q.matrix,z.castShadow){const j=t.get(z);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=X,y++}M++}else if(z.isRectAreaLight){const W=e.get(z);W.color.copy(N).multiplyScalar(k),W.halfWidth.set(z.width*.5,0,0),W.halfHeight.set(0,z.height*.5,0),n.rectArea[x]=W,x++}else if(z.isPointLight){const W=e.get(z);if(W.color.copy(z.color).multiplyScalar(z.intensity),W.distance=z.distance,W.decay=z.decay,z.castShadow){const q=z.shadow,j=t.get(z);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[v]=j,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=z.shadow.matrix,b++}n.point[v]=W,v++}else if(z.isHemisphereLight){const W=e.get(z);W.skyColor.copy(z.color).multiplyScalar(k),W.groundColor.copy(z.groundColor).multiplyScalar(k),n.hemi[p]=W,p++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==m||I.pointLength!==v||I.spotLength!==M||I.rectAreaLength!==x||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==L||I.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=x,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+L-w,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,I.directionalLength=m,I.pointLength=v,I.spotLength=M,I.rectAreaLength=x,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=L,I.numLightProbes=R,n.version=Bb++)}function c(l,f){let u=0,d=0,m=0,v=0,M=0;const x=f.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const b=l[p];if(b.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),u++}else if(b.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),m++}else if(b.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){const y=n.hemi[M];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(x),M++}}}return{setup:a,setupView:c,state:n}}function l0(s){const e=new Vb(s),t=[],n=[];function i(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gb(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new l0(s),e.set(i,[a])):r>=o.length?(a=new l0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xb=`uniform sampler2D shadow_pass;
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
}`;function qb(s,e,t){let n=new Fl;const i=new st,r=new st,o=new Yt,a=new Wx({depthPacking:a1}),c=new Xx,l={},f=t.maxTextureSize,u={[Es]:gi,[gi]:Es,[Pi]:Pi},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Wb,fragmentShader:Xb}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const v=new an;v.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new lt(v,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=D0;let p=this.type;this.render=function(w,R,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;const P=s.getRenderTarget(),C=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),N=s.state;N.setBlending(br),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==Ys&&this.type===Ys,H=p===Ys&&this.type!==Ys;for(let X=0,W=w.length;X<W;X++){const q=w[X],j=q.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const oe=j.getFrameExtents();if(i.multiply(oe),r.copy(j.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/oe.x),i.x=r.x*oe.x,j.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/oe.y),i.y=r.y*oe.y,j.mapSize.y=r.y)),j.map===null||k===!0||H===!0){const pe=this.type!==Ys?{minFilter:xi,magFilter:xi}:{};j.map!==null&&j.map.dispose(),j.map=new Er(i.x,i.y,pe),j.map.texture.name=q.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const ce=j.getViewportCount();for(let pe=0;pe<ce;pe++){const Ne=j.getViewport(pe);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),N.viewport(o),j.updateMatrices(q,pe),n=j.getFrustum(),y(R,I,j.camera,q,this.type)}j.isPointLightShadow!==!0&&this.type===Ys&&S(j,I),j.needsUpdate=!1}p=this.type,x.needsUpdate=!1,s.setRenderTarget(P,C,z)};function S(w,R){const I=e.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Er(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(R,null,I,d,M,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(R,null,I,m,M,null)}function b(w,R,I,P){let C=null;const z=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)C=z;else if(C=I.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const N=C.uuid,k=R.uuid;let H=l[N];H===void 0&&(H={},l[N]=H);let X=H[k];X===void 0&&(X=C.clone(),H[k]=X,R.addEventListener("dispose",L)),C=X}if(C.visible=R.visible,C.wireframe=R.wireframe,P===Ys?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:u[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,I.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const N=s.properties.get(C);N.light=I}return C}function y(w,R,I,P,C){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Ys)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const k=e.update(w),H=w.material;if(Array.isArray(H)){const X=k.groups;for(let W=0,q=X.length;W<q;W++){const j=X[W],oe=H[j.materialIndex];if(oe&&oe.visible){const ce=b(w,oe,P,C);w.onBeforeShadow(s,w,R,I,k,ce,j),s.renderBufferDirect(I,null,k,ce,w,j),w.onAfterShadow(s,w,R,I,k,ce,j)}}}else if(H.visible){const X=b(w,H,P,C);w.onBeforeShadow(s,w,R,I,k,X,null),s.renderBufferDirect(I,null,k,X,w,null),w.onAfterShadow(s,w,R,I,k,X,null)}}const N=w.children;for(let k=0,H=N.length;k<H;k++)y(N[k],R,I,P,C)}function L(w){w.target.removeEventListener("dispose",L);for(const I in l){const P=l[I],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}const Yb={[xu]:vu,[yu]:Mu,[_u]:wu,[Bo]:bu,[vu]:xu,[Mu]:yu,[wu]:_u,[bu]:Bo};function jb(s,e){function t(){let Y=!1;const Le=new Yt;let fe=null;const Ce=new Yt(0,0,0,0);return{setMask:function(et){fe!==et&&!Y&&(s.colorMask(et,et,et,et),fe=et)},setLocked:function(et){Y=et},setClear:function(et,Qe,ft,Ct,Zt){Zt===!0&&(et*=Ct,Qe*=Ct,ft*=Ct),Le.set(et,Qe,ft,Ct),Ce.equals(Le)===!1&&(s.clearColor(et,Qe,ft,Ct),Ce.copy(Le))},reset:function(){Y=!1,fe=null,Ce.set(-1,0,0,0)}}}function n(){let Y=!1,Le=!1,fe=null,Ce=null,et=null;return{setReversed:function(Qe){if(Le!==Qe){const ft=e.get("EXT_clip_control");Le?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);const Ct=et;et=null,this.setClear(Ct)}Le=Qe},getReversed:function(){return Le},setTest:function(Qe){Qe?ie(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(Qe){fe!==Qe&&!Y&&(s.depthMask(Qe),fe=Qe)},setFunc:function(Qe){if(Le&&(Qe=Yb[Qe]),Ce!==Qe){switch(Qe){case xu:s.depthFunc(s.NEVER);break;case vu:s.depthFunc(s.ALWAYS);break;case yu:s.depthFunc(s.LESS);break;case Bo:s.depthFunc(s.LEQUAL);break;case _u:s.depthFunc(s.EQUAL);break;case bu:s.depthFunc(s.GEQUAL);break;case Mu:s.depthFunc(s.GREATER);break;case wu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=Qe}},setLocked:function(Qe){Y=Qe},setClear:function(Qe){et!==Qe&&(Le&&(Qe=1-Qe),s.clearDepth(Qe),et=Qe)},reset:function(){Y=!1,fe=null,Ce=null,et=null,Le=!1}}}function i(){let Y=!1,Le=null,fe=null,Ce=null,et=null,Qe=null,ft=null,Ct=null,Zt=null;return{setTest:function(St){Y||(St?ie(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(St){Le!==St&&!Y&&(s.stencilMask(St),Le=St)},setFunc:function(St,_t,Ht){(fe!==St||Ce!==_t||et!==Ht)&&(s.stencilFunc(St,_t,Ht),fe=St,Ce=_t,et=Ht)},setOp:function(St,_t,Ht){(Qe!==St||ft!==_t||Ct!==Ht)&&(s.stencilOp(St,_t,Ht),Qe=St,ft=_t,Ct=Ht)},setLocked:function(St){Y=St},setClear:function(St){Zt!==St&&(s.clearStencil(St),Zt=St)},reset:function(){Y=!1,Le=null,fe=null,Ce=null,et=null,Qe=null,ft=null,Ct=null,Zt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let f={},u={},d=new WeakMap,m=[],v=null,M=!1,x=null,p=null,S=null,b=null,y=null,L=null,w=null,R=new vt(0,0,0),I=0,P=!1,C=null,z=null,N=null,k=null,H=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,q=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=q>=1):j.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=q>=2);let oe=null,ce={};const pe=s.getParameter(s.SCISSOR_BOX),Ne=s.getParameter(s.VIEWPORT),We=new Yt().fromArray(pe),se=new Yt().fromArray(Ne);function xe(Y,Le,fe,Ce){const et=new Uint8Array(4),Qe=s.createTexture();s.bindTexture(Y,Qe),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ft=0;ft<fe;ft++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Le,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,et):s.texImage2D(Le+ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,et);return Qe}const ee={};ee[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(s.DEPTH_TEST),o.setFunc(Bo),A(!1),Fe(Bd),ie(s.CULL_FACE),g(br);function ie(Y){f[Y]!==!0&&(s.enable(Y),f[Y]=!0)}function ye(Y){f[Y]!==!1&&(s.disable(Y),f[Y]=!1)}function Ue(Y,Le){return u[Y]!==Le?(s.bindFramebuffer(Y,Le),u[Y]=Le,Y===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Le),Y===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Le),!0):!1}function Ge(Y,Le){let fe=m,Ce=!1;if(Y){fe=d.get(Le),fe===void 0&&(fe=[],d.set(Le,fe));const et=Y.textures;if(fe.length!==et.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let Qe=0,ft=et.length;Qe<ft;Qe++)fe[Qe]=s.COLOR_ATTACHMENT0+Qe;fe.length=et.length,Ce=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(fe)}function je(Y){return v!==Y?(s.useProgram(Y),v=Y,!0):!1}const he={[Fr]:s.FUNC_ADD,[Lg]:s.FUNC_SUBTRACT,[Ig]:s.FUNC_REVERSE_SUBTRACT};he[Dg]=s.MIN,he[Ng]=s.MAX;const Te={[Ug]:s.ZERO,[kg]:s.ONE,[Fg]:s.SRC_COLOR,[mu]:s.SRC_ALPHA,[Gg]:s.SRC_ALPHA_SATURATE,[Hg]:s.DST_COLOR,[Og]:s.DST_ALPHA,[zg]:s.ONE_MINUS_SRC_COLOR,[gu]:s.ONE_MINUS_SRC_ALPHA,[Vg]:s.ONE_MINUS_DST_COLOR,[Bg]:s.ONE_MINUS_DST_ALPHA,[Wg]:s.CONSTANT_COLOR,[Xg]:s.ONE_MINUS_CONSTANT_COLOR,[qg]:s.CONSTANT_ALPHA,[Yg]:s.ONE_MINUS_CONSTANT_ALPHA};function g(Y,Le,fe,Ce,et,Qe,ft,Ct,Zt,St){if(Y===br){M===!0&&(ye(s.BLEND),M=!1);return}if(M===!1&&(ie(s.BLEND),M=!0),Y!==Pg){if(Y!==x||St!==P){if((p!==Fr||y!==Fr)&&(s.blendEquation(s.FUNC_ADD),p=Fr,y=Fr),St)switch(Y){case No:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ja:s.blendFunc(s.ONE,s.ONE);break;case Hd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case No:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ja:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Hd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}S=null,b=null,L=null,w=null,R.set(0,0,0),I=0,x=Y,P=St}return}et=et||Le,Qe=Qe||fe,ft=ft||Ce,(Le!==p||et!==y)&&(s.blendEquationSeparate(he[Le],he[et]),p=Le,y=et),(fe!==S||Ce!==b||Qe!==L||ft!==w)&&(s.blendFuncSeparate(Te[fe],Te[Ce],Te[Qe],Te[ft]),S=fe,b=Ce,L=Qe,w=ft),(Ct.equals(R)===!1||Zt!==I)&&(s.blendColor(Ct.r,Ct.g,Ct.b,Zt),R.copy(Ct),I=Zt),x=Y,P=!1}function ge(Y,Le){Y.side===Pi?ye(s.CULL_FACE):ie(s.CULL_FACE);let fe=Y.side===gi;Le&&(fe=!fe),A(fe),Y.blending===No&&Y.transparent===!1?g(br):g(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const Ce=Y.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),E(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function A(Y){C!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),C=Y)}function Fe(Y){Y!==Rg?(ie(s.CULL_FACE),Y!==z&&(Y===Bd?s.cullFace(s.BACK):Y===Cg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),z=Y}function Se(Y){Y!==N&&(W&&s.lineWidth(Y),N=Y)}function E(Y,Le,fe){Y?(ie(s.POLYGON_OFFSET_FILL),(k!==Le||H!==fe)&&(s.polygonOffset(Le,fe),k=Le,H=fe)):ye(s.POLYGON_OFFSET_FILL)}function re(Y){Y?ie(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function U(Y){Y===void 0&&(Y=s.TEXTURE0+X-1),oe!==Y&&(s.activeTexture(Y),oe=Y)}function D(Y,Le,fe){fe===void 0&&(oe===null?fe=s.TEXTURE0+X-1:fe=oe);let Ce=ce[fe];Ce===void 0&&(Ce={type:void 0,texture:void 0},ce[fe]=Ce),(Ce.type!==Y||Ce.texture!==Le)&&(oe!==fe&&(s.activeTexture(fe),oe=fe),s.bindTexture(Y,Le||ee[Y]),Ce.type=Y,Ce.texture=Le)}function K(){const Y=ce[oe];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function le(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ae(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Je(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $e(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ze(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function G(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Q(Y){We.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),We.copy(Y))}function te(Y){se.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),se.copy(Y))}function Re(Y,Le){let fe=l.get(Le);fe===void 0&&(fe=new WeakMap,l.set(Le,fe));let Ce=fe.get(Y);Ce===void 0&&(Ce=s.getUniformBlockIndex(Le,Y.name),fe.set(Y,Ce))}function ke(Y,Le){const Ce=l.get(Le).get(Y);c.get(Le)!==Ce&&(s.uniformBlockBinding(Le,Ce,Y.__bindingPointIndex),c.set(Le,Ce))}function nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},oe=null,ce={},u={},d=new WeakMap,m=[],v=null,M=!1,x=null,p=null,S=null,b=null,y=null,L=null,w=null,R=new vt(0,0,0),I=0,P=!1,C=null,z=null,N=null,k=null,H=null,We.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:ye,bindFramebuffer:Ue,drawBuffers:Ge,useProgram:je,setBlending:g,setMaterial:ge,setFlipSided:A,setCullFace:Fe,setLineWidth:Se,setPolygonOffset:E,setScissorTest:re,activeTexture:U,bindTexture:D,unbindTexture:K,compressedTexImage2D:le,compressedTexImage3D:Ae,texImage2D:me,texImage3D:G,updateUBOMapping:Re,uniformBlockBinding:ke,texStorage2D:Ze,texStorage3D:$,texSubImage2D:_e,texSubImage3D:Je,compressedTexSubImage2D:$e,compressedTexSubImage3D:Me,scissor:Q,viewport:te,reset:nt}}function $b(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,f=new WeakMap;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,D){return m?new OffscreenCanvas(U,D):Ja("canvas")}function M(U,D,K){let le=1;const Ae=re(U);if((Ae.width>K||Ae.height>K)&&(le=K/Math.max(Ae.width,Ae.height)),le<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const _e=Math.floor(le*Ae.width),Je=Math.floor(le*Ae.height);u===void 0&&(u=v(_e,Je));const $e=D?v(_e,Je):u;return $e.width=_e,$e.height=Je,$e.getContext("2d").drawImage(U,0,0,_e,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ae.width+"x"+Ae.height+") to ("+_e+"x"+Je+")."),$e}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ae.width+"x"+Ae.height+")."),U;return U}function x(U){return U.generateMipmaps}function p(U){s.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(U,D,K,le,Ae=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let _e=D;if(D===s.RED&&(K===s.FLOAT&&(_e=s.R32F),K===s.HALF_FLOAT&&(_e=s.R16F),K===s.UNSIGNED_BYTE&&(_e=s.R8)),D===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(_e=s.R8UI),K===s.UNSIGNED_SHORT&&(_e=s.R16UI),K===s.UNSIGNED_INT&&(_e=s.R32UI),K===s.BYTE&&(_e=s.R8I),K===s.SHORT&&(_e=s.R16I),K===s.INT&&(_e=s.R32I)),D===s.RG&&(K===s.FLOAT&&(_e=s.RG32F),K===s.HALF_FLOAT&&(_e=s.RG16F),K===s.UNSIGNED_BYTE&&(_e=s.RG8)),D===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(_e=s.RG8UI),K===s.UNSIGNED_SHORT&&(_e=s.RG16UI),K===s.UNSIGNED_INT&&(_e=s.RG32UI),K===s.BYTE&&(_e=s.RG8I),K===s.SHORT&&(_e=s.RG16I),K===s.INT&&(_e=s.RG32I)),D===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(_e=s.RGB8UI),K===s.UNSIGNED_SHORT&&(_e=s.RGB16UI),K===s.UNSIGNED_INT&&(_e=s.RGB32UI),K===s.BYTE&&(_e=s.RGB8I),K===s.SHORT&&(_e=s.RGB16I),K===s.INT&&(_e=s.RGB32I)),D===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(_e=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(_e=s.RGBA16UI),K===s.UNSIGNED_INT&&(_e=s.RGBA32UI),K===s.BYTE&&(_e=s.RGBA8I),K===s.SHORT&&(_e=s.RGBA16I),K===s.INT&&(_e=s.RGBA32I)),D===s.RGB&&K===s.UNSIGNED_INT_5_9_9_9_REV&&(_e=s.RGB9_E5),D===s.RGBA){const Je=Ae?Ll:en.getTransfer(le);K===s.FLOAT&&(_e=s.RGBA32F),K===s.HALF_FLOAT&&(_e=s.RGBA16F),K===s.UNSIGNED_BYTE&&(_e=Je===pn?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(_e=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(_e=s.RGB5_A1)}return(_e===s.R16F||_e===s.R32F||_e===s.RG16F||_e===s.RG32F||_e===s.RGBA16F||_e===s.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function y(U,D){let K;return U?D===null||D===Vr||D===Go?K=s.DEPTH24_STENCIL8:D===cs?K=s.DEPTH32F_STENCIL8:D===$a&&(K=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Vr||D===Go?K=s.DEPTH_COMPONENT24:D===cs?K=s.DEPTH_COMPONENT32F:D===$a&&(K=s.DEPTH_COMPONENT16),K}function L(U,D){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==xi&&U.minFilter!==bi?Math.log2(Math.max(D.width,D.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?D.mipmaps.length:1}function w(U){const D=U.target;D.removeEventListener("dispose",w),I(D),D.isVideoTexture&&f.delete(D)}function R(U){const D=U.target;D.removeEventListener("dispose",R),C(D)}function I(U){const D=n.get(U);if(D.__webglInit===void 0)return;const K=U.source,le=d.get(K);if(le){const Ae=le[D.__cacheKey];Ae.usedTimes--,Ae.usedTimes===0&&P(U),Object.keys(le).length===0&&d.delete(K)}n.remove(U)}function P(U){const D=n.get(U);s.deleteTexture(D.__webglTexture);const K=U.source,le=d.get(K);delete le[D.__cacheKey],o.memory.textures--}function C(U){const D=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(D.__webglFramebuffer[le]))for(let Ae=0;Ae<D.__webglFramebuffer[le].length;Ae++)s.deleteFramebuffer(D.__webglFramebuffer[le][Ae]);else s.deleteFramebuffer(D.__webglFramebuffer[le]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[le])}else{if(Array.isArray(D.__webglFramebuffer))for(let le=0;le<D.__webglFramebuffer.length;le++)s.deleteFramebuffer(D.__webglFramebuffer[le]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let le=0;le<D.__webglColorRenderbuffer.length;le++)D.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[le]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const K=U.textures;for(let le=0,Ae=K.length;le<Ae;le++){const _e=n.get(K[le]);_e.__webglTexture&&(s.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(K[le])}n.remove(U)}let z=0;function N(){z=0}function k(){const U=z;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),z+=1,U}function H(U){const D=[];return D.push(U.wrapS),D.push(U.wrapT),D.push(U.wrapR||0),D.push(U.magFilter),D.push(U.minFilter),D.push(U.anisotropy),D.push(U.internalFormat),D.push(U.format),D.push(U.type),D.push(U.generateMipmaps),D.push(U.premultiplyAlpha),D.push(U.flipY),D.push(U.unpackAlignment),D.push(U.colorSpace),D.join()}function X(U,D){const K=n.get(U);if(U.isVideoTexture&&Se(U),U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){const le=U.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(K,U,D);return}}t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+D)}function W(U,D){const K=n.get(U);if(U.version>0&&K.__version!==U.version){se(K,U,D);return}t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+D)}function q(U,D){const K=n.get(U);if(U.version>0&&K.__version!==U.version){se(K,U,D);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+D)}function j(U,D){const K=n.get(U);if(U.version>0&&K.__version!==U.version){xe(K,U,D);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+D)}const oe={[Ts]:s.REPEAT,[yr]:s.CLAMP_TO_EDGE,[Pl]:s.MIRRORED_REPEAT},ce={[xi]:s.NEAREST,[F0]:s.NEAREST_MIPMAP_NEAREST,[Oa]:s.NEAREST_MIPMAP_LINEAR,[bi]:s.LINEAR,[_l]:s.LINEAR_MIPMAP_NEAREST,[$s]:s.LINEAR_MIPMAP_LINEAR},pe={[l1]:s.NEVER,[m1]:s.ALWAYS,[f1]:s.LESS,[$0]:s.LEQUAL,[u1]:s.EQUAL,[p1]:s.GEQUAL,[h1]:s.GREATER,[d1]:s.NOTEQUAL};function Ne(U,D){if(D.type===cs&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===bi||D.magFilter===_l||D.magFilter===Oa||D.magFilter===$s||D.minFilter===bi||D.minFilter===_l||D.minFilter===Oa||D.minFilter===$s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,oe[D.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,oe[D.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,oe[D.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,ce[D.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,ce[D.minFilter]),D.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,pe[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===xi||D.minFilter!==Oa&&D.minFilter!==$s||D.type===cs&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function We(U,D){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,D.addEventListener("dispose",w));const le=D.source;let Ae=d.get(le);Ae===void 0&&(Ae={},d.set(le,Ae));const _e=H(D);if(_e!==U.__cacheKey){Ae[_e]===void 0&&(Ae[_e]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),Ae[_e].usedTimes++;const Je=Ae[U.__cacheKey];Je!==void 0&&(Ae[U.__cacheKey].usedTimes--,Je.usedTimes===0&&P(D)),U.__cacheKey=_e,U.__webglTexture=Ae[_e].texture}return K}function se(U,D,K){let le=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(le=s.TEXTURE_3D);const Ae=We(U,D),_e=D.source;t.bindTexture(le,U.__webglTexture,s.TEXTURE0+K);const Je=n.get(_e);if(_e.version!==Je.__version||Ae===!0){t.activeTexture(s.TEXTURE0+K);const $e=en.getPrimaries(en.workingColorSpace),Me=D.colorSpace===vr?null:en.getPrimaries(D.colorSpace),Ze=D.colorSpace===vr||$e===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let $=M(D.image,!1,i.maxTextureSize);$=E(D,$);const me=r.convert(D.format,D.colorSpace),G=r.convert(D.type);let Q=b(D.internalFormat,me,G,D.colorSpace,D.isVideoTexture);Ne(le,D);let te;const Re=D.mipmaps,ke=D.isVideoTexture!==!0,nt=Je.__version===void 0||Ae===!0,Y=_e.dataReady,Le=L(D,$);if(D.isDepthTexture)Q=y(D.format===Wo,D.type),nt&&(ke?t.texStorage2D(s.TEXTURE_2D,1,Q,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,Q,$.width,$.height,0,me,G,null));else if(D.isDataTexture)if(Re.length>0){ke&&nt&&t.texStorage2D(s.TEXTURE_2D,Le,Q,Re[0].width,Re[0].height);for(let fe=0,Ce=Re.length;fe<Ce;fe++)te=Re[fe],ke?Y&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,te.width,te.height,me,G,te.data):t.texImage2D(s.TEXTURE_2D,fe,Q,te.width,te.height,0,me,G,te.data);D.generateMipmaps=!1}else ke?(nt&&t.texStorage2D(s.TEXTURE_2D,Le,Q,$.width,$.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,me,G,$.data)):t.texImage2D(s.TEXTURE_2D,0,Q,$.width,$.height,0,me,G,$.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){ke&&nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,Q,Re[0].width,Re[0].height,$.depth);for(let fe=0,Ce=Re.length;fe<Ce;fe++)if(te=Re[fe],D.format!==Hi)if(me!==null)if(ke){if(Y)if(D.layerUpdates.size>0){const et=Op(te.width,te.height,D.format,D.type);for(const Qe of D.layerUpdates){const ft=te.data.subarray(Qe*et/te.data.BYTES_PER_ELEMENT,(Qe+1)*et/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,Qe,te.width,te.height,1,me,ft)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,te.width,te.height,$.depth,me,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,Q,te.width,te.height,$.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,te.width,te.height,$.depth,me,G,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,Q,te.width,te.height,$.depth,0,me,G,te.data)}else{ke&&nt&&t.texStorage2D(s.TEXTURE_2D,Le,Q,Re[0].width,Re[0].height);for(let fe=0,Ce=Re.length;fe<Ce;fe++)te=Re[fe],D.format!==Hi?me!==null?ke?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,te.width,te.height,me,te.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,Q,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?Y&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,te.width,te.height,me,G,te.data):t.texImage2D(s.TEXTURE_2D,fe,Q,te.width,te.height,0,me,G,te.data)}else if(D.isDataArrayTexture)if(ke){if(nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,Q,$.width,$.height,$.depth),Y)if(D.layerUpdates.size>0){const fe=Op($.width,$.height,D.format,D.type);for(const Ce of D.layerUpdates){const et=$.data.subarray(Ce*fe/$.data.BYTES_PER_ELEMENT,(Ce+1)*fe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ce,$.width,$.height,1,me,G,et)}D.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,me,G,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,$.width,$.height,$.depth,0,me,G,$.data);else if(D.isData3DTexture)ke?(nt&&t.texStorage3D(s.TEXTURE_3D,Le,Q,$.width,$.height,$.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,me,G,$.data)):t.texImage3D(s.TEXTURE_3D,0,Q,$.width,$.height,$.depth,0,me,G,$.data);else if(D.isFramebufferTexture){if(nt)if(ke)t.texStorage2D(s.TEXTURE_2D,Le,Q,$.width,$.height);else{let fe=$.width,Ce=$.height;for(let et=0;et<Le;et++)t.texImage2D(s.TEXTURE_2D,et,Q,fe,Ce,0,me,G,null),fe>>=1,Ce>>=1}}else if(Re.length>0){if(ke&&nt){const fe=re(Re[0]);t.texStorage2D(s.TEXTURE_2D,Le,Q,fe.width,fe.height)}for(let fe=0,Ce=Re.length;fe<Ce;fe++)te=Re[fe],ke?Y&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,me,G,te):t.texImage2D(s.TEXTURE_2D,fe,Q,me,G,te);D.generateMipmaps=!1}else if(ke){if(nt){const fe=re($);t.texStorage2D(s.TEXTURE_2D,Le,Q,fe.width,fe.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,G,$)}else t.texImage2D(s.TEXTURE_2D,0,Q,me,G,$);x(D)&&p(le),Je.__version=_e.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function xe(U,D,K){if(D.image.length!==6)return;const le=We(U,D),Ae=D.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+K);const _e=n.get(Ae);if(Ae.version!==_e.__version||le===!0){t.activeTexture(s.TEXTURE0+K);const Je=en.getPrimaries(en.workingColorSpace),$e=D.colorSpace===vr?null:en.getPrimaries(D.colorSpace),Me=D.colorSpace===vr||Je===$e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Ze=D.isCompressedTexture||D.image[0].isCompressedTexture,$=D.image[0]&&D.image[0].isDataTexture,me=[];for(let Ce=0;Ce<6;Ce++)!Ze&&!$?me[Ce]=M(D.image[Ce],!0,i.maxCubemapSize):me[Ce]=$?D.image[Ce].image:D.image[Ce],me[Ce]=E(D,me[Ce]);const G=me[0],Q=r.convert(D.format,D.colorSpace),te=r.convert(D.type),Re=b(D.internalFormat,Q,te,D.colorSpace),ke=D.isVideoTexture!==!0,nt=_e.__version===void 0||le===!0,Y=Ae.dataReady;let Le=L(D,G);Ne(s.TEXTURE_CUBE_MAP,D);let fe;if(Ze){ke&&nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,Re,G.width,G.height);for(let Ce=0;Ce<6;Ce++){fe=me[Ce].mipmaps;for(let et=0;et<fe.length;et++){const Qe=fe[et];D.format!==Hi?Q!==null?ke?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et,0,0,Qe.width,Qe.height,Q,Qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et,Re,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et,0,0,Qe.width,Qe.height,Q,te,Qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et,Re,Qe.width,Qe.height,0,Q,te,Qe.data)}}}else{if(fe=D.mipmaps,ke&&nt){fe.length>0&&Le++;const Ce=re(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,Re,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if($){ke?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,me[Ce].width,me[Ce].height,Q,te,me[Ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Re,me[Ce].width,me[Ce].height,0,Q,te,me[Ce].data);for(let et=0;et<fe.length;et++){const ft=fe[et].image[Ce].image;ke?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et+1,0,0,ft.width,ft.height,Q,te,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et+1,Re,ft.width,ft.height,0,Q,te,ft.data)}}else{ke?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Q,te,me[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Re,Q,te,me[Ce]);for(let et=0;et<fe.length;et++){const Qe=fe[et];ke?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et+1,0,0,Q,te,Qe.image[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et+1,Re,Q,te,Qe.image[Ce])}}}x(D)&&p(s.TEXTURE_CUBE_MAP),_e.__version=Ae.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function ee(U,D,K,le,Ae,_e){const Je=r.convert(K.format,K.colorSpace),$e=r.convert(K.type),Me=b(K.internalFormat,Je,$e,K.colorSpace),Ze=n.get(D),$=n.get(K);if($.__renderTarget=D,!Ze.__hasExternalTextures){const me=Math.max(1,D.width>>_e),G=Math.max(1,D.height>>_e);Ae===s.TEXTURE_3D||Ae===s.TEXTURE_2D_ARRAY?t.texImage3D(Ae,_e,Me,me,G,D.depth,0,Je,$e,null):t.texImage2D(Ae,_e,Me,me,G,0,Je,$e,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),Fe(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,Ae,$.__webglTexture,0,A(D)):(Ae===s.TEXTURE_2D||Ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,Ae,$.__webglTexture,_e),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(U,D,K){if(s.bindRenderbuffer(s.RENDERBUFFER,U),D.depthBuffer){const le=D.depthTexture,Ae=le&&le.isDepthTexture?le.type:null,_e=y(D.stencilBuffer,Ae),Je=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$e=A(D);Fe(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$e,_e,D.width,D.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,$e,_e,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,_e,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Je,s.RENDERBUFFER,U)}else{const le=D.textures;for(let Ae=0;Ae<le.length;Ae++){const _e=le[Ae],Je=r.convert(_e.format,_e.colorSpace),$e=r.convert(_e.type),Me=b(_e.internalFormat,Je,$e,_e.colorSpace),Ze=A(D);K&&Fe(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,Me,D.width,D.height):Fe(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze,Me,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,Me,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(U,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(D.depthTexture);le.__renderTarget=D,(!le.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),X(D.depthTexture,0);const Ae=le.__webglTexture,_e=A(D);if(D.depthTexture.format===Uo)Fe(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ae,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ae,0);else if(D.depthTexture.format===Wo)Fe(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ae,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ae,0);else throw new Error("Unknown depthTexture format")}function Ue(U){const D=n.get(U),K=U.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==U.depthTexture){const le=U.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),le){const Ae=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,le.removeEventListener("dispose",Ae)};le.addEventListener("dispose",Ae),D.__depthDisposeCallback=Ae}D.__boundDepthTexture=le}if(U.depthTexture&&!D.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ye(D.__webglFramebuffer,U)}else if(K){D.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[le]),D.__webglDepthbuffer[le]===void 0)D.__webglDepthbuffer[le]=s.createRenderbuffer(),ie(D.__webglDepthbuffer[le],U,!1);else{const Ae=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=D.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,_e)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),ie(D.__webglDepthbuffer,U,!1);else{const le=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(U,D,K){const le=n.get(U);D!==void 0&&ee(le.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&Ue(U)}function je(U){const D=U.texture,K=n.get(U),le=n.get(D);U.addEventListener("dispose",R);const Ae=U.textures,_e=U.isWebGLCubeRenderTarget===!0,Je=Ae.length>1;if(Je||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=D.version,o.memory.textures++),_e){K.__webglFramebuffer=[];for(let $e=0;$e<6;$e++)if(D.mipmaps&&D.mipmaps.length>0){K.__webglFramebuffer[$e]=[];for(let Me=0;Me<D.mipmaps.length;Me++)K.__webglFramebuffer[$e][Me]=s.createFramebuffer()}else K.__webglFramebuffer[$e]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){K.__webglFramebuffer=[];for(let $e=0;$e<D.mipmaps.length;$e++)K.__webglFramebuffer[$e]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Je)for(let $e=0,Me=Ae.length;$e<Me;$e++){const Ze=n.get(Ae[$e]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&Fe(U)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let $e=0;$e<Ae.length;$e++){const Me=Ae[$e];K.__webglColorRenderbuffer[$e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[$e]);const Ze=r.convert(Me.format,Me.colorSpace),$=r.convert(Me.type),me=b(Me.internalFormat,Ze,$,Me.colorSpace,U.isXRRenderTarget===!0),G=A(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,G,me,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$e,s.RENDERBUFFER,K.__webglColorRenderbuffer[$e])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(K.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,D);for(let $e=0;$e<6;$e++)if(D.mipmaps&&D.mipmaps.length>0)for(let Me=0;Me<D.mipmaps.length;Me++)ee(K.__webglFramebuffer[$e][Me],U,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Me);else ee(K.__webglFramebuffer[$e],U,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0);x(D)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let $e=0,Me=Ae.length;$e<Me;$e++){const Ze=Ae[$e],$=n.get(Ze);t.bindTexture(s.TEXTURE_2D,$.__webglTexture),Ne(s.TEXTURE_2D,Ze),ee(K.__webglFramebuffer,U,Ze,s.COLOR_ATTACHMENT0+$e,s.TEXTURE_2D,0),x(Ze)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let $e=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&($e=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($e,le.__webglTexture),Ne($e,D),D.mipmaps&&D.mipmaps.length>0)for(let Me=0;Me<D.mipmaps.length;Me++)ee(K.__webglFramebuffer[Me],U,D,s.COLOR_ATTACHMENT0,$e,Me);else ee(K.__webglFramebuffer,U,D,s.COLOR_ATTACHMENT0,$e,0);x(D)&&p($e),t.unbindTexture()}U.depthBuffer&&Ue(U)}function he(U){const D=U.textures;for(let K=0,le=D.length;K<le;K++){const Ae=D[K];if(x(Ae)){const _e=S(U),Je=n.get(Ae).__webglTexture;t.bindTexture(_e,Je),p(_e),t.unbindTexture()}}}const Te=[],g=[];function ge(U){if(U.samples>0){if(Fe(U)===!1){const D=U.textures,K=U.width,le=U.height;let Ae=s.COLOR_BUFFER_BIT;const _e=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Je=n.get(U),$e=D.length>1;if($e)for(let Me=0;Me<D.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Me=0;Me<D.length;Me++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Ae|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Ae|=s.STENCIL_BUFFER_BIT)),$e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Je.__webglColorRenderbuffer[Me]);const Ze=n.get(D[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ze,0)}s.blitFramebuffer(0,0,K,le,0,0,K,le,Ae,s.NEAREST),c===!0&&(Te.length=0,g.length=0,Te.push(s.COLOR_ATTACHMENT0+Me),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Te.push(_e),g.push(_e),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,g)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$e)for(let Me=0;Me<D.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Je.__webglColorRenderbuffer[Me]);const Ze=n.get(D[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,Ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const D=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function A(U){return Math.min(i.maxSamples,U.samples)}function Fe(U){const D=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Se(U){const D=o.render.frame;f.get(U)!==D&&(f.set(U,D),U.update())}function E(U,D){const K=U.colorSpace,le=U.format,Ae=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==vi&&K!==vr&&(en.getTransfer(K)===pn?(le!==Hi||Ae!==As)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),D}function re(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=j,this.rebindTextures=Ge,this.setupRenderTarget=je,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Fe}function Kb(s,e){function t(n,i=vr){let r;const o=en.getTransfer(i);if(n===As)return s.UNSIGNED_BYTE;if(n===gh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===xh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===B0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===z0)return s.BYTE;if(n===O0)return s.SHORT;if(n===$a)return s.UNSIGNED_SHORT;if(n===mh)return s.INT;if(n===Vr)return s.UNSIGNED_INT;if(n===cs)return s.FLOAT;if(n===Zo)return s.HALF_FLOAT;if(n===H0)return s.ALPHA;if(n===V0)return s.RGB;if(n===Hi)return s.RGBA;if(n===G0)return s.LUMINANCE;if(n===W0)return s.LUMINANCE_ALPHA;if(n===Uo)return s.DEPTH_COMPONENT;if(n===Wo)return s.DEPTH_STENCIL;if(n===kl)return s.RED;if(n===vh)return s.RED_INTEGER;if(n===X0)return s.RG;if(n===yh)return s.RG_INTEGER;if(n===_h)return s.RGBA_INTEGER;if(n===bl||n===Ml||n===wl||n===Sl)if(o===pn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Au||n===Ru||n===Cu||n===Pu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ru)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lu||n===Iu||n===Du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lu||n===Iu)return o===pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Du)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nu||n===Uu||n===ku||n===Fu||n===zu||n===Ou||n===Bu||n===Hu||n===Vu||n===Gu||n===Wu||n===Xu||n===qu||n===Yu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ku)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ou)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yu)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===ju||n===$u)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return o===pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ju)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$u)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===q0||n===Ku||n===Zu||n===Ju)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Go?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Zb={type:"move"};class su{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const M of e.hand.values()){const x=t.getJointPose(M,n),p=this._getHandJoint(l,M);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),m=.02,v=.005;l.inputState.pinching&&d>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zb)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qb=`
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

}`;class eM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Pn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vn({vertexShader:Jb,fragmentShader:Qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tM extends Jo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,d=null,m=null,v=null;const M=new eM,x=t.getContextAttributes();let p=null,S=null;const b=[],y=[],L=new st;let w=null;const R=new Zn;R.viewport=new Yt;const I=new Zn;I.viewport=new Yt;const P=[R,I],C=new uv;let z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let xe=b[se];return xe===void 0&&(xe=new su,b[se]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(se){let xe=b[se];return xe===void 0&&(xe=new su,b[se]=xe),xe.getGripSpace()},this.getHand=function(se){let xe=b[se];return xe===void 0&&(xe=new su,b[se]=xe),xe.getHandSpace()};function k(se){const xe=y.indexOf(se.inputSource);if(xe===-1)return;const ee=b[xe];ee!==void 0&&(ee.update(se.inputSource,se.frame,l||o),ee.dispatchEvent({type:se.type,data:se.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",X);for(let se=0;se<b.length;se++){const xe=y[se];xe!==null&&(y[se]=null,b[se].disconnect(xe))}z=null,N=null,M.reset(),e.setRenderTarget(p),m=null,d=null,u=null,i=null,S=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(se){if(i=se,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(L),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,ie=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?Wo:Uo,ie=x.stencil?Go:Vr);const Ue={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ue),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Er(d.textureWidth,d.textureHeight,{format:Hi,type:As,depthTexture:new fm(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Er(m.framebufferWidth,m.framebufferHeight,{format:Hi,type:As,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function X(se){for(let xe=0;xe<se.removed.length;xe++){const ee=se.removed[xe],ie=y.indexOf(ee);ie>=0&&(y[ie]=null,b[ie].disconnect(ee))}for(let xe=0;xe<se.added.length;xe++){const ee=se.added[xe];let ie=y.indexOf(ee);if(ie===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=y.length){y.push(ee),ie=Ue;break}else if(y[Ue]===null){y[Ue]=ee,ie=Ue;break}if(ie===-1)break}const ye=b[ie];ye&&ye.connect(ee)}}const W=new O,q=new O;function j(se,xe,ee){W.setFromMatrixPosition(xe.matrixWorld),q.setFromMatrixPosition(ee.matrixWorld);const ie=W.distanceTo(q),ye=xe.projectionMatrix.elements,Ue=ee.projectionMatrix.elements,Ge=ye[14]/(ye[10]-1),je=ye[14]/(ye[10]+1),he=(ye[9]+1)/ye[5],Te=(ye[9]-1)/ye[5],g=(ye[8]-1)/ye[0],ge=(Ue[8]+1)/Ue[0],A=Ge*g,Fe=Ge*ge,Se=ie/(-g+ge),E=Se*-g;if(xe.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(E),se.translateZ(Se),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),ye[10]===-1)se.projectionMatrix.copy(xe.projectionMatrix),se.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{const re=Ge+Se,U=je+Se,D=A-E,K=Fe+(ie-E),le=he*je/U*re,Ae=Te*je/U*re;se.projectionMatrix.makePerspective(D,K,le,Ae,re,U),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function oe(se,xe){xe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(xe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(i===null)return;let xe=se.near,ee=se.far;M.texture!==null&&(M.depthNear>0&&(xe=M.depthNear),M.depthFar>0&&(ee=M.depthFar)),C.near=I.near=R.near=xe,C.far=I.far=R.far=ee,(z!==C.near||N!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),z=C.near,N=C.far),R.layers.mask=se.layers.mask|2,I.layers.mask=se.layers.mask|4,C.layers.mask=R.layers.mask|I.layers.mask;const ie=se.parent,ye=C.cameras;oe(C,ie);for(let Ue=0;Ue<ye.length;Ue++)oe(ye[Ue],ie);ye.length===2?j(C,R,I):C.projectionMatrix.copy(R.projectionMatrix),ce(se,C,ie)};function ce(se,xe,ee){ee===null?se.matrix.copy(xe.matrixWorld):(se.matrix.copy(ee.matrixWorld),se.matrix.invert(),se.matrix.multiply(xe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(xe.projectionMatrix),se.projectionMatrixInverse.copy(xe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Xo*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(se){c=se,d!==null&&(d.fixedFoveation=se),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=se)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(C)};let pe=null;function Ne(se,xe){if(f=xe.getViewerPose(l||o),v=xe,f!==null){const ee=f.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let ie=!1;ee.length!==C.cameras.length&&(C.cameras.length=0,ie=!0);for(let Ue=0;Ue<ee.length;Ue++){const Ge=ee[Ue];let je=null;if(m!==null)je=m.getViewport(Ge);else{const Te=u.getViewSubImage(d,Ge);je=Te.viewport,Ue===0&&(e.setRenderTargetTextures(S,Te.colorTexture,d.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(S))}let he=P[Ue];he===void 0&&(he=new Zn,he.layers.enable(Ue),he.viewport=new Yt,P[Ue]=he),he.matrix.fromArray(Ge.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Ge.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(je.x,je.y,je.width,je.height),Ue===0&&(C.matrix.copy(he.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ie===!0&&C.cameras.push(he)}const ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")){const Ue=u.getDepthInformation(ee[0]);Ue&&Ue.isValid&&Ue.texture&&M.init(e,Ue,i.renderState)}}for(let ee=0;ee<b.length;ee++){const ie=y[ee],ye=b[ee];ie!==null&&ye!==void 0&&ye.update(ie,xe,l||o)}pe&&pe(se,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),v=null}const We=new Mm;We.setAnimationLoop(Ne),this.setAnimationLoop=function(se){pe=se},this.dispose=function(){}}}const Dr=new ls,nM=new Mt;function iM(s,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,nm(s)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function i(x,p,S,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),f(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&m(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),v(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),M(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,S,b):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===gi&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===gi&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const S=e.get(p),b=S.envMap,y=S.envMapRotation;b&&(x.envMap.value=b,Dr.copy(y),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),x.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(Dr)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,S,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=b*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function m(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gi&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,p){p.matcap&&(x.matcap.value=p.matcap)}function M(x,p){const S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function sM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){const y=b.program;n.uniformBlockBinding(S,y)}function l(S,b){let y=i[S.id];y===void 0&&(v(S),y=f(S),i[S.id]=y,S.addEventListener("dispose",x));const L=b.program;n.updateUBOMapping(S,L);const w=e.render.frame;r[S.id]!==w&&(d(S),r[S.id]=w)}function f(S){const b=u();S.__bindingPointIndex=b;const y=s.createBuffer(),L=S.__size,w=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,L,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const b=i[S.id],y=S.uniforms,L=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let w=0,R=y.length;w<R;w++){const I=Array.isArray(y[w])?y[w]:[y[w]];for(let P=0,C=I.length;P<C;P++){const z=I[P];if(m(z,w,P,L)===!0){const N=z.__offset,k=Array.isArray(z.value)?z.value:[z.value];let H=0;for(let X=0;X<k.length;X++){const W=k[X],q=M(W);typeof W=="number"||typeof W=="boolean"?(z.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,N+H,z.__data)):W.isMatrix3?(z.__data[0]=W.elements[0],z.__data[1]=W.elements[1],z.__data[2]=W.elements[2],z.__data[3]=0,z.__data[4]=W.elements[3],z.__data[5]=W.elements[4],z.__data[6]=W.elements[5],z.__data[7]=0,z.__data[8]=W.elements[6],z.__data[9]=W.elements[7],z.__data[10]=W.elements[8],z.__data[11]=0):(W.toArray(z.__data,H),H+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(S,b,y,L){const w=S.value,R=b+"_"+y;if(L[R]===void 0)return typeof w=="number"||typeof w=="boolean"?L[R]=w:L[R]=w.clone(),!0;{const I=L[R];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return L[R]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function v(S){const b=S.uniforms;let y=0;const L=16;for(let R=0,I=b.length;R<I;R++){const P=Array.isArray(b[R])?b[R]:[b[R]];for(let C=0,z=P.length;C<z;C++){const N=P[C],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,X=k.length;H<X;H++){const W=k[H],q=M(W),j=y%L,oe=j%q.boundary,ce=j+oe;y+=oe,ce!==0&&L-ce<q.storage&&(y+=L-ce),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=q.storage}}}const w=y%L;return w>0&&(y+=L-w),S.__size=y,S.__cache={},this}function M(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function x(S){const b=S.target;b.removeEventListener("dispose",x);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class rM{constructor(e={}){const{canvas:t=D1(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),M=new Int32Array(4);let x=null,p=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=Mr,this.toneMappingExposure=1;const y=this;let L=!1,w=0,R=0,I=null,P=-1,C=null;const z=new Yt,N=new Yt;let k=null;const H=new vt(0);let X=0,W=t.width,q=t.height,j=1,oe=null,ce=null;const pe=new Yt(0,0,W,q),Ne=new Yt(0,0,W,q);let We=!1;const se=new Fl;let xe=!1,ee=!1;this.transmissionResolutionScale=1;const ie=new Mt,ye=new Mt,Ue=new O,Ge=new Yt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function Te(){return I===null?j:1}let g=n;function ge(B,ne){return t.getContext(B,ne)}try{const B={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ph}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),g===null){const ne="webgl2";if(g=ge(ne,B),g===null)throw ge(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let A,Fe,Se,E,re,U,D,K,le,Ae,_e,Je,$e,Me,Ze,$,me,G,Q,te,Re,ke,nt,Y;function Le(){A=new p2(g),A.init(),ke=new Kb(g,A),Fe=new c2(g,A,e,ke),Se=new jb(g,A),Fe.reverseDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),E=new x2(g),re=new Ub,U=new $b(g,A,Se,re,Fe,ke,E),D=new f2(y),K=new d2(y),le=new Sv(g),nt=new o2(g,le),Ae=new m2(g,le,E,nt),_e=new y2(g,Ae,le,E),Q=new v2(g,Fe,U),$=new l2(re),Je=new Nb(y,D,K,A,Fe,nt,$),$e=new iM(y,re),Me=new Fb,Ze=new Gb(A),G=new r2(y,D,K,Se,_e,m,c),me=new qb(y,_e,Fe),Y=new sM(g,E,Fe,Se),te=new a2(g,A,E),Re=new g2(g,A,E),E.programs=Je.programs,y.capabilities=Fe,y.extensions=A,y.properties=re,y.renderLists=Me,y.shadowMap=me,y.state=Se,y.info=E}Le();const fe=new tM(y,g);this.xr=fe,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){const B=A.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=A.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(B){B!==void 0&&(j=B,this.setSize(W,q,!1))},this.getSize=function(B){return B.set(W,q)},this.setSize=function(B,ne,we=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=B,q=ne,t.width=Math.floor(B*j),t.height=Math.floor(ne*j),we===!0&&(t.style.width=B+"px",t.style.height=ne+"px"),this.setViewport(0,0,B,ne)},this.getDrawingBufferSize=function(B){return B.set(W*j,q*j).floor()},this.setDrawingBufferSize=function(B,ne,we){W=B,q=ne,j=we,t.width=Math.floor(B*we),t.height=Math.floor(ne*we),this.setViewport(0,0,B,ne)},this.getCurrentViewport=function(B){return B.copy(z)},this.getViewport=function(B){return B.copy(pe)},this.setViewport=function(B,ne,we,Ee){B.isVector4?pe.set(B.x,B.y,B.z,B.w):pe.set(B,ne,we,Ee),Se.viewport(z.copy(pe).multiplyScalar(j).round())},this.getScissor=function(B){return B.copy(Ne)},this.setScissor=function(B,ne,we,Ee){B.isVector4?Ne.set(B.x,B.y,B.z,B.w):Ne.set(B,ne,we,Ee),Se.scissor(N.copy(Ne).multiplyScalar(j).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(B){Se.setScissorTest(We=B)},this.setOpaqueSort=function(B){oe=B},this.setTransparentSort=function(B){ce=B},this.getClearColor=function(B){return B.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor.apply(G,arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha.apply(G,arguments)},this.clear=function(B=!0,ne=!0,we=!0){let Ee=0;if(B){let ae=!1;if(I!==null){const tt=I.texture.format;ae=tt===_h||tt===yh||tt===vh}if(ae){const tt=I.texture.type,at=tt===As||tt===Vr||tt===$a||tt===Go||tt===gh||tt===xh,dt=G.getClearColor(),pt=G.getClearAlpha(),Et=dt.r,bt=dt.g,yt=dt.b;at?(v[0]=Et,v[1]=bt,v[2]=yt,v[3]=pt,g.clearBufferuiv(g.COLOR,0,v)):(M[0]=Et,M[1]=bt,M[2]=yt,M[3]=pt,g.clearBufferiv(g.COLOR,0,M))}else Ee|=g.COLOR_BUFFER_BIT}ne&&(Ee|=g.DEPTH_BUFFER_BIT),we&&(Ee|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),g.clear(Ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),G.dispose(),Me.dispose(),Ze.dispose(),re.dispose(),D.dispose(),K.dispose(),_e.dispose(),nt.dispose(),Y.dispose(),Je.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",qi),fe.removeEventListener("sessionend",Fn),wn.stop()};function Ce(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function et(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const B=E.autoReset,ne=me.enabled,we=me.autoUpdate,Ee=me.needsUpdate,ae=me.type;Le(),E.autoReset=B,me.enabled=ne,me.autoUpdate=we,me.needsUpdate=Ee,me.type=ae}function Qe(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ft(B){const ne=B.target;ne.removeEventListener("dispose",ft),Ct(ne)}function Ct(B){Zt(B),re.remove(B)}function Zt(B){const ne=re.get(B).programs;ne!==void 0&&(ne.forEach(function(we){Je.releaseProgram(we)}),B.isShaderMaterial&&Je.releaseShaderCache(B))}this.renderBufferDirect=function(B,ne,we,Ee,ae,tt){ne===null&&(ne=je);const at=ae.isMesh&&ae.matrixWorld.determinant()<0,dt=ci(B,ne,we,Ee,ae);Se.setMaterial(Ee,at);let pt=we.index,Et=1;if(Ee.wireframe===!0){if(pt=Ae.getWireframeAttribute(we),pt===void 0)return;Et=2}const bt=we.drawRange,yt=we.attributes.position;let Nt=bt.start*Et,At=(bt.start+bt.count)*Et;tt!==null&&(Nt=Math.max(Nt,tt.start*Et),At=Math.min(At,(tt.start+tt.count)*Et)),pt!==null?(Nt=Math.max(Nt,0),At=Math.min(At,pt.count)):yt!=null&&(Nt=Math.max(Nt,0),At=Math.min(At,yt.count));const _n=At-Nt;if(_n<0||_n===1/0)return;nt.setup(ae,Ee,dt,we,pt);let Jt,Ot=te;if(pt!==null&&(Jt=le.get(pt),Ot=Re,Ot.setIndex(Jt)),ae.isMesh)Ee.wireframe===!0?(Se.setLineWidth(Ee.wireframeLinewidth*Te()),Ot.setMode(g.LINES)):Ot.setMode(g.TRIANGLES);else if(ae.isLine){let Oe=Ee.linewidth;Oe===void 0&&(Oe=1),Se.setLineWidth(Oe*Te()),ae.isLineSegments?Ot.setMode(g.LINES):ae.isLineLoop?Ot.setMode(g.LINE_LOOP):Ot.setMode(g.LINE_STRIP)}else ae.isPoints?Ot.setMode(g.POINTS):ae.isSprite&&Ot.setMode(g.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)Ot.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))Ot.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const Oe=ae._multiDrawStarts,Ln=ae._multiDrawCounts,$t=ae._multiDrawCount,li=pt?le.get(pt).bytesPerElement:1,Di=re.get(Ee).currentProgram.getUniforms();for(let de=0;de<$t;de++)Di.setValue(g,"_gl_DrawID",de),Ot.render(Oe[de]/li,Ln[de])}else if(ae.isInstancedMesh)Ot.renderInstances(Nt,_n,ae.count);else if(we.isInstancedBufferGeometry){const Oe=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,Ln=Math.min(we.instanceCount,Oe);Ot.renderInstances(Nt,_n,Ln)}else Ot.render(Nt,_n)};function St(B,ne,we){B.transparent===!0&&B.side===Pi&&B.forceSinglePass===!1?(B.side=gi,B.needsUpdate=!0,ni(B,ne,we),B.side=Es,B.needsUpdate=!0,ni(B,ne,we),B.side=Pi):ni(B,ne,we)}this.compile=function(B,ne,we=null){we===null&&(we=B),p=Ze.get(we),p.init(ne),b.push(p),we.traverseVisible(function(ae){ae.isLight&&ae.layers.test(ne.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),B!==we&&B.traverseVisible(function(ae){ae.isLight&&ae.layers.test(ne.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),p.setupLights();const Ee=new Set;return B.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const tt=ae.material;if(tt)if(Array.isArray(tt))for(let at=0;at<tt.length;at++){const dt=tt[at];St(dt,we,ae),Ee.add(dt)}else St(tt,we,ae),Ee.add(tt)}),b.pop(),p=null,Ee},this.compileAsync=function(B,ne,we=null){const Ee=this.compile(B,ne,we);return new Promise(ae=>{function tt(){if(Ee.forEach(function(at){re.get(at).currentProgram.isReady()&&Ee.delete(at)}),Ee.size===0){ae(B);return}setTimeout(tt,10)}A.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let _t=null;function Ht(B){_t&&_t(B)}function qi(){wn.stop()}function Fn(){wn.start()}const wn=new Mm;wn.setAnimationLoop(Ht),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(B){_t=B,fe.setAnimationLoop(B),B===null?wn.stop():wn.start()},fe.addEventListener("sessionstart",qi),fe.addEventListener("sessionend",Fn),this.render=function(B,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(ne),ne=fe.getCamera()),B.isScene===!0&&B.onBeforeRender(y,B,ne,I),p=Ze.get(B,b.length),p.init(ne),b.push(p),ye.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),se.setFromProjectionMatrix(ye),ee=this.localClippingEnabled,xe=$.init(this.clippingPlanes,ee),x=Me.get(B,S.length),x.init(),S.push(x),fe.enabled===!0&&fe.isPresenting===!0){const tt=y.xr.getDepthSensingMesh();tt!==null&&Mi(tt,ne,-1/0,y.sortObjects)}Mi(B,ne,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(oe,ce),he=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,he&&G.addToRenderList(x,B),this.info.render.frame++,xe===!0&&$.beginShadows();const we=p.state.shadowsArray;me.render(we,B,ne),xe===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const Ee=x.opaque,ae=x.transmissive;if(p.setupLights(),ne.isArrayCamera){const tt=ne.cameras;if(ae.length>0)for(let at=0,dt=tt.length;at<dt;at++){const pt=tt[at];Yi(Ee,ae,B,pt)}he&&G.render(B);for(let at=0,dt=tt.length;at<dt;at++){const pt=tt[at];ti(x,B,pt,pt.viewport)}}else ae.length>0&&Yi(Ee,ae,B,ne),he&&G.render(B),ti(x,B,ne);I!==null&&R===0&&(U.updateMultisampleRenderTarget(I),U.updateRenderTargetMipmap(I)),B.isScene===!0&&B.onAfterRender(y,B,ne),nt.resetDefaultState(),P=-1,C=null,b.pop(),b.length>0?(p=b[b.length-1],xe===!0&&$.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Mi(B,ne,we,Ee){if(B.visible===!1)return;if(B.layers.test(ne.layers)){if(B.isGroup)we=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ne);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||se.intersectsSprite(B)){Ee&&Ge.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ye);const at=_e.update(B),dt=B.material;dt.visible&&x.push(B,at,dt,we,Ge.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||se.intersectsObject(B))){const at=_e.update(B),dt=B.material;if(Ee&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Ge.copy(B.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Ge.copy(at.boundingSphere.center)),Ge.applyMatrix4(B.matrixWorld).applyMatrix4(ye)),Array.isArray(dt)){const pt=at.groups;for(let Et=0,bt=pt.length;Et<bt;Et++){const yt=pt[Et],Nt=dt[yt.materialIndex];Nt&&Nt.visible&&x.push(B,at,Nt,we,Ge.z,yt)}}else dt.visible&&x.push(B,at,dt,we,Ge.z,null)}}const tt=B.children;for(let at=0,dt=tt.length;at<dt;at++)Mi(tt[at],ne,we,Ee)}function ti(B,ne,we,Ee){const ae=B.opaque,tt=B.transmissive,at=B.transparent;p.setupLightsView(we),xe===!0&&$.setGlobalState(y.clippingPlanes,we),Ee&&Se.viewport(z.copy(Ee)),ae.length>0&&zn(ae,ne,we),tt.length>0&&zn(tt,ne,we),at.length>0&&zn(at,ne,we),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Yi(B,ne,we,Ee){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Ee.id]===void 0&&(p.state.transmissionRenderTarget[Ee.id]=new Er(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?Zo:As,minFilter:$s,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:en.workingColorSpace}));const tt=p.state.transmissionRenderTarget[Ee.id],at=Ee.viewport||z;tt.setSize(at.z*y.transmissionResolutionScale,at.w*y.transmissionResolutionScale);const dt=y.getRenderTarget();y.setRenderTarget(tt),y.getClearColor(H),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),he&&G.render(we);const pt=y.toneMapping;y.toneMapping=Mr;const Et=Ee.viewport;if(Ee.viewport!==void 0&&(Ee.viewport=void 0),p.setupLightsView(Ee),xe===!0&&$.setGlobalState(y.clippingPlanes,Ee),zn(B,we,Ee),U.updateMultisampleRenderTarget(tt),U.updateRenderTargetMipmap(tt),A.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let yt=0,Nt=ne.length;yt<Nt;yt++){const At=ne[yt],_n=At.object,Jt=At.geometry,Ot=At.material,Oe=At.group;if(Ot.side===Pi&&_n.layers.test(Ee.layers)){const Ln=Ot.side;Ot.side=gi,Ot.needsUpdate=!0,En(_n,we,Ee,Jt,Ot,Oe),Ot.side=Ln,Ot.needsUpdate=!0,bt=!0}}bt===!0&&(U.updateMultisampleRenderTarget(tt),U.updateRenderTargetMipmap(tt))}y.setRenderTarget(dt),y.setClearColor(H,X),Et!==void 0&&(Ee.viewport=Et),y.toneMapping=pt}function zn(B,ne,we){const Ee=ne.isScene===!0?ne.overrideMaterial:null;for(let ae=0,tt=B.length;ae<tt;ae++){const at=B[ae],dt=at.object,pt=at.geometry,Et=Ee===null?at.material:Ee,bt=at.group;dt.layers.test(we.layers)&&En(dt,ne,we,pt,Et,bt)}}function En(B,ne,we,Ee,ae,tt){B.onBeforeRender(y,ne,we,Ee,ae,tt),B.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ae.onBeforeRender(y,ne,we,Ee,B,tt),ae.transparent===!0&&ae.side===Pi&&ae.forceSinglePass===!1?(ae.side=gi,ae.needsUpdate=!0,y.renderBufferDirect(we,ne,Ee,ae,B,tt),ae.side=Es,ae.needsUpdate=!0,y.renderBufferDirect(we,ne,Ee,ae,B,tt),ae.side=Pi):y.renderBufferDirect(we,ne,Ee,ae,B,tt),B.onAfterRender(y,ne,we,Ee,ae,tt)}function ni(B,ne,we){ne.isScene!==!0&&(ne=je);const Ee=re.get(B),ae=p.state.lights,tt=p.state.shadowsArray,at=ae.state.version,dt=Je.getParameters(B,ae.state,tt,ne,we),pt=Je.getProgramCacheKey(dt);let Et=Ee.programs;Ee.environment=B.isMeshStandardMaterial?ne.environment:null,Ee.fog=ne.fog,Ee.envMap=(B.isMeshStandardMaterial?K:D).get(B.envMap||Ee.environment),Ee.envMapRotation=Ee.environment!==null&&B.envMap===null?ne.environmentRotation:B.envMapRotation,Et===void 0&&(B.addEventListener("dispose",ft),Et=new Map,Ee.programs=Et);let bt=Et.get(pt);if(bt!==void 0){if(Ee.currentProgram===bt&&Ee.lightsStateVersion===at)return ji(B,dt),bt}else dt.uniforms=Je.getUniforms(B),B.onBeforeCompile(dt,y),bt=Je.acquireProgram(dt,pt),Et.set(pt,bt),Ee.uniforms=dt.uniforms;const yt=Ee.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(yt.clippingPlanes=$.uniform),ji(B,dt),Ee.needsLights=$n(B),Ee.lightsStateVersion=at,Ee.needsLights&&(yt.ambientLightColor.value=ae.state.ambient,yt.lightProbe.value=ae.state.probe,yt.directionalLights.value=ae.state.directional,yt.directionalLightShadows.value=ae.state.directionalShadow,yt.spotLights.value=ae.state.spot,yt.spotLightShadows.value=ae.state.spotShadow,yt.rectAreaLights.value=ae.state.rectArea,yt.ltc_1.value=ae.state.rectAreaLTC1,yt.ltc_2.value=ae.state.rectAreaLTC2,yt.pointLights.value=ae.state.point,yt.pointLightShadows.value=ae.state.pointShadow,yt.hemisphereLights.value=ae.state.hemi,yt.directionalShadowMap.value=ae.state.directionalShadowMap,yt.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,yt.spotShadowMap.value=ae.state.spotShadowMap,yt.spotLightMatrix.value=ae.state.spotLightMatrix,yt.spotLightMap.value=ae.state.spotLightMap,yt.pointShadowMap.value=ae.state.pointShadowMap,yt.pointShadowMatrix.value=ae.state.pointShadowMatrix),Ee.currentProgram=bt,Ee.uniformsList=null,bt}function Dn(B){if(B.uniformsList===null){const ne=B.currentProgram.getUniforms();B.uniformsList=Al.seqWithValue(ne.seq,B.uniforms)}return B.uniformsList}function ji(B,ne){const we=re.get(B);we.outputColorSpace=ne.outputColorSpace,we.batching=ne.batching,we.batchingColor=ne.batchingColor,we.instancing=ne.instancing,we.instancingColor=ne.instancingColor,we.instancingMorph=ne.instancingMorph,we.skinning=ne.skinning,we.morphTargets=ne.morphTargets,we.morphNormals=ne.morphNormals,we.morphColors=ne.morphColors,we.morphTargetsCount=ne.morphTargetsCount,we.numClippingPlanes=ne.numClippingPlanes,we.numIntersection=ne.numClipIntersection,we.vertexAlphas=ne.vertexAlphas,we.vertexTangents=ne.vertexTangents,we.toneMapping=ne.toneMapping}function ci(B,ne,we,Ee,ae){ne.isScene!==!0&&(ne=je),U.resetTextureUnits();const tt=ne.fog,at=Ee.isMeshStandardMaterial?ne.environment:null,dt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:vi,pt=(Ee.isMeshStandardMaterial?K:D).get(Ee.envMap||at),Et=Ee.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,bt=!!we.attributes.tangent&&(!!Ee.normalMap||Ee.anisotropy>0),yt=!!we.morphAttributes.position,Nt=!!we.morphAttributes.normal,At=!!we.morphAttributes.color;let _n=Mr;Ee.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_n=y.toneMapping);const Jt=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,Ot=Jt!==void 0?Jt.length:0,Oe=re.get(Ee),Ln=p.state.lights;if(xe===!0&&(ee===!0||B!==C)){const xt=B===C&&Ee.id===P;$.setState(Ee,B,xt)}let $t=!1;Ee.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Ln.state.version||Oe.outputColorSpace!==dt||ae.isBatchedMesh&&Oe.batching===!1||!ae.isBatchedMesh&&Oe.batching===!0||ae.isBatchedMesh&&Oe.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Oe.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Oe.instancing===!1||!ae.isInstancedMesh&&Oe.instancing===!0||ae.isSkinnedMesh&&Oe.skinning===!1||!ae.isSkinnedMesh&&Oe.skinning===!0||ae.isInstancedMesh&&Oe.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Oe.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Oe.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Oe.instancingMorph===!1&&ae.morphTexture!==null||Oe.envMap!==pt||Ee.fog===!0&&Oe.fog!==tt||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==$.numPlanes||Oe.numIntersection!==$.numIntersection)||Oe.vertexAlphas!==Et||Oe.vertexTangents!==bt||Oe.morphTargets!==yt||Oe.morphNormals!==Nt||Oe.morphColors!==At||Oe.toneMapping!==_n||Oe.morphTargetsCount!==Ot)&&($t=!0):($t=!0,Oe.__version=Ee.version);let li=Oe.currentProgram;$t===!0&&(li=ni(Ee,ne,ae));let Di=!1,de=!1,Be=!1;const rt=li.getUniforms(),ot=Oe.uniforms;if(Se.useProgram(li.program)&&(Di=!0,de=!0,Be=!0),Ee.id!==P&&(P=Ee.id,de=!0),Di||C!==B){Se.buffers.depth.getReversed()?(ie.copy(B.projectionMatrix),U1(ie),k1(ie),rt.setValue(g,"projectionMatrix",ie)):rt.setValue(g,"projectionMatrix",B.projectionMatrix),rt.setValue(g,"viewMatrix",B.matrixWorldInverse);const wt=rt.map.cameraPosition;wt!==void 0&&wt.setValue(g,Ue.setFromMatrixPosition(B.matrixWorld)),Fe.logarithmicDepthBuffer&&rt.setValue(g,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(Ee.isMeshPhongMaterial||Ee.isMeshToonMaterial||Ee.isMeshLambertMaterial||Ee.isMeshBasicMaterial||Ee.isMeshStandardMaterial||Ee.isShaderMaterial)&&rt.setValue(g,"isOrthographic",B.isOrthographicCamera===!0),C!==B&&(C=B,de=!0,Be=!0)}if(ae.isSkinnedMesh){rt.setOptional(g,ae,"bindMatrix"),rt.setOptional(g,ae,"bindMatrixInverse");const xt=ae.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),rt.setValue(g,"boneTexture",xt.boneTexture,U))}ae.isBatchedMesh&&(rt.setOptional(g,ae,"batchingTexture"),rt.setValue(g,"batchingTexture",ae._matricesTexture,U),rt.setOptional(g,ae,"batchingIdTexture"),rt.setValue(g,"batchingIdTexture",ae._indirectTexture,U),rt.setOptional(g,ae,"batchingColorTexture"),ae._colorsTexture!==null&&rt.setValue(g,"batchingColorTexture",ae._colorsTexture,U));const ut=we.morphAttributes;if((ut.position!==void 0||ut.normal!==void 0||ut.color!==void 0)&&Q.update(ae,we,li),(de||Oe.receiveShadow!==ae.receiveShadow)&&(Oe.receiveShadow=ae.receiveShadow,rt.setValue(g,"receiveShadow",ae.receiveShadow)),Ee.isMeshGouraudMaterial&&Ee.envMap!==null&&(ot.envMap.value=pt,ot.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),Ee.isMeshStandardMaterial&&Ee.envMap===null&&ne.environment!==null&&(ot.envMapIntensity.value=ne.environmentIntensity),de&&(rt.setValue(g,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&$i(ot,Be),tt&&Ee.fog===!0&&$e.refreshFogUniforms(ot,tt),$e.refreshMaterialUniforms(ot,Ee,j,q,p.state.transmissionRenderTarget[B.id]),Al.upload(g,Dn(Oe),ot,U)),Ee.isShaderMaterial&&Ee.uniformsNeedUpdate===!0&&(Al.upload(g,Dn(Oe),ot,U),Ee.uniformsNeedUpdate=!1),Ee.isSpriteMaterial&&rt.setValue(g,"center",ae.center),rt.setValue(g,"modelViewMatrix",ae.modelViewMatrix),rt.setValue(g,"normalMatrix",ae.normalMatrix),rt.setValue(g,"modelMatrix",ae.matrixWorld),Ee.isShaderMaterial||Ee.isRawShaderMaterial){const xt=Ee.uniformsGroups;for(let wt=0,zt=xt.length;wt<zt;wt++){const mn=xt[wt];Y.update(mn,li),Y.bind(mn,li)}}return li}function $i(B,ne){B.ambientLightColor.needsUpdate=ne,B.lightProbe.needsUpdate=ne,B.directionalLights.needsUpdate=ne,B.directionalLightShadows.needsUpdate=ne,B.pointLights.needsUpdate=ne,B.pointLightShadows.needsUpdate=ne,B.spotLights.needsUpdate=ne,B.spotLightShadows.needsUpdate=ne,B.rectAreaLights.needsUpdate=ne,B.hemisphereLights.needsUpdate=ne}function $n(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(B,ne,we){re.get(B.texture).__webglTexture=ne,re.get(B.depthTexture).__webglTexture=we;const Ee=re.get(B);Ee.__hasExternalTextures=!0,Ee.__autoAllocateDepthBuffer=we===void 0,Ee.__autoAllocateDepthBuffer||A.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(B,ne){const we=re.get(B);we.__webglFramebuffer=ne,we.__useDefaultFramebuffer=ne===void 0};const xn=g.createFramebuffer();this.setRenderTarget=function(B,ne=0,we=0){I=B,w=ne,R=we;let Ee=!0,ae=null,tt=!1,at=!1;if(B){const pt=re.get(B);if(pt.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(g.FRAMEBUFFER,null),Ee=!1;else if(pt.__webglFramebuffer===void 0)U.setupRenderTarget(B);else if(pt.__hasExternalTextures)U.rebindTextures(B,re.get(B.texture).__webglTexture,re.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const yt=B.depthTexture;if(pt.__boundDepthTexture!==yt){if(yt!==null&&re.has(yt)&&(B.width!==yt.image.width||B.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(B)}}const Et=B.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(at=!0);const bt=re.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(bt[ne])?ae=bt[ne][we]:ae=bt[ne],tt=!0):B.samples>0&&U.useMultisampledRTT(B)===!1?ae=re.get(B).__webglMultisampledFramebuffer:Array.isArray(bt)?ae=bt[we]:ae=bt,z.copy(B.viewport),N.copy(B.scissor),k=B.scissorTest}else z.copy(pe).multiplyScalar(j).floor(),N.copy(Ne).multiplyScalar(j).floor(),k=We;if(we!==0&&(ae=xn),Se.bindFramebuffer(g.FRAMEBUFFER,ae)&&Ee&&Se.drawBuffers(B,ae),Se.viewport(z),Se.scissor(N),Se.setScissorTest(k),tt){const pt=re.get(B.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pt.__webglTexture,we)}else if(at){const pt=re.get(B.texture),Et=ne;g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,pt.__webglTexture,we,Et)}else if(B!==null&&we!==0){const pt=re.get(B.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,pt.__webglTexture,we)}P=-1},this.readRenderTargetPixels=function(B,ne,we,Ee,ae,tt,at){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=re.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&at!==void 0&&(dt=dt[at]),dt){Se.bindFramebuffer(g.FRAMEBUFFER,dt);try{const pt=B.texture,Et=pt.format,bt=pt.type;if(!Fe.textureFormatReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=B.width-Ee&&we>=0&&we<=B.height-ae&&g.readPixels(ne,we,Ee,ae,ke.convert(Et),ke.convert(bt),tt)}finally{const pt=I!==null?re.get(I).__webglFramebuffer:null;Se.bindFramebuffer(g.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(B,ne,we,Ee,ae,tt,at){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=re.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&at!==void 0&&(dt=dt[at]),dt){const pt=B.texture,Et=pt.format,bt=pt.type;if(!Fe.textureFormatReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ne>=0&&ne<=B.width-Ee&&we>=0&&we<=B.height-ae){Se.bindFramebuffer(g.FRAMEBUFFER,dt);const yt=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,yt),g.bufferData(g.PIXEL_PACK_BUFFER,tt.byteLength,g.STREAM_READ),g.readPixels(ne,we,Ee,ae,ke.convert(Et),ke.convert(bt),0);const Nt=I!==null?re.get(I).__webglFramebuffer:null;Se.bindFramebuffer(g.FRAMEBUFFER,Nt);const At=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);return g.flush(),await N1(g,At,4),g.bindBuffer(g.PIXEL_PACK_BUFFER,yt),g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,tt),g.deleteBuffer(yt),g.deleteSync(At),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,ne=null,we=0){B.isTexture!==!0&&(Co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ne=arguments[0]||null,B=arguments[1]);const Ee=Math.pow(2,-we),ae=Math.floor(B.image.width*Ee),tt=Math.floor(B.image.height*Ee),at=ne!==null?ne.x:0,dt=ne!==null?ne.y:0;U.setTexture2D(B,0),g.copyTexSubImage2D(g.TEXTURE_2D,we,0,0,at,dt,ae,tt),Se.unbindTexture()};const Ii=g.createFramebuffer(),un=g.createFramebuffer();this.copyTextureToTexture=function(B,ne,we=null,Ee=null,ae=0,tt=null){B.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture function signature has changed."),Ee=arguments[0]||null,B=arguments[1],ne=arguments[2],tt=arguments[3]||0,we=null),tt===null&&(ae!==0?(Co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=ae,ae=0):tt=0);let at,dt,pt,Et,bt,yt,Nt,At,_n;const Jt=B.isCompressedTexture?B.mipmaps[tt]:B.image;if(we!==null)at=we.max.x-we.min.x,dt=we.max.y-we.min.y,pt=we.isBox3?we.max.z-we.min.z:1,Et=we.min.x,bt=we.min.y,yt=we.isBox3?we.min.z:0;else{const ut=Math.pow(2,-ae);at=Math.floor(Jt.width*ut),dt=Math.floor(Jt.height*ut),B.isDataArrayTexture?pt=Jt.depth:B.isData3DTexture?pt=Math.floor(Jt.depth*ut):pt=1,Et=0,bt=0,yt=0}Ee!==null?(Nt=Ee.x,At=Ee.y,_n=Ee.z):(Nt=0,At=0,_n=0);const Ot=ke.convert(ne.format),Oe=ke.convert(ne.type);let Ln;ne.isData3DTexture?(U.setTexture3D(ne,0),Ln=g.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(U.setTexture2DArray(ne,0),Ln=g.TEXTURE_2D_ARRAY):(U.setTexture2D(ne,0),Ln=g.TEXTURE_2D),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,ne.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,ne.unpackAlignment);const $t=g.getParameter(g.UNPACK_ROW_LENGTH),li=g.getParameter(g.UNPACK_IMAGE_HEIGHT),Di=g.getParameter(g.UNPACK_SKIP_PIXELS),de=g.getParameter(g.UNPACK_SKIP_ROWS),Be=g.getParameter(g.UNPACK_SKIP_IMAGES);g.pixelStorei(g.UNPACK_ROW_LENGTH,Jt.width),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,Jt.height),g.pixelStorei(g.UNPACK_SKIP_PIXELS,Et),g.pixelStorei(g.UNPACK_SKIP_ROWS,bt),g.pixelStorei(g.UNPACK_SKIP_IMAGES,yt);const rt=B.isDataArrayTexture||B.isData3DTexture,ot=ne.isDataArrayTexture||ne.isData3DTexture;if(B.isDepthTexture){const ut=re.get(B),xt=re.get(ne),wt=re.get(ut.__renderTarget),zt=re.get(xt.__renderTarget);Se.bindFramebuffer(g.READ_FRAMEBUFFER,wt.__webglFramebuffer),Se.bindFramebuffer(g.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let mn=0;mn<pt;mn++)rt&&(g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,re.get(B).__webglTexture,ae,yt+mn),g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,re.get(ne).__webglTexture,tt,_n+mn)),g.blitFramebuffer(Et,bt,at,dt,Nt,At,at,dt,g.DEPTH_BUFFER_BIT,g.NEAREST);Se.bindFramebuffer(g.READ_FRAMEBUFFER,null),Se.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else if(ae!==0||B.isRenderTargetTexture||re.has(B)){const ut=re.get(B),xt=re.get(ne);Se.bindFramebuffer(g.READ_FRAMEBUFFER,Ii),Se.bindFramebuffer(g.DRAW_FRAMEBUFFER,un);for(let wt=0;wt<pt;wt++)rt?g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,ut.__webglTexture,ae,yt+wt):g.framebufferTexture2D(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,ut.__webglTexture,ae),ot?g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,xt.__webglTexture,tt,_n+wt):g.framebufferTexture2D(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,xt.__webglTexture,tt),ae!==0?g.blitFramebuffer(Et,bt,at,dt,Nt,At,at,dt,g.COLOR_BUFFER_BIT,g.NEAREST):ot?g.copyTexSubImage3D(Ln,tt,Nt,At,_n+wt,Et,bt,at,dt):g.copyTexSubImage2D(Ln,tt,Nt,At,Et,bt,at,dt);Se.bindFramebuffer(g.READ_FRAMEBUFFER,null),Se.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else ot?B.isDataTexture||B.isData3DTexture?g.texSubImage3D(Ln,tt,Nt,At,_n,at,dt,pt,Ot,Oe,Jt.data):ne.isCompressedArrayTexture?g.compressedTexSubImage3D(Ln,tt,Nt,At,_n,at,dt,pt,Ot,Jt.data):g.texSubImage3D(Ln,tt,Nt,At,_n,at,dt,pt,Ot,Oe,Jt):B.isDataTexture?g.texSubImage2D(g.TEXTURE_2D,tt,Nt,At,at,dt,Ot,Oe,Jt.data):B.isCompressedTexture?g.compressedTexSubImage2D(g.TEXTURE_2D,tt,Nt,At,Jt.width,Jt.height,Ot,Jt.data):g.texSubImage2D(g.TEXTURE_2D,tt,Nt,At,at,dt,Ot,Oe,Jt);g.pixelStorei(g.UNPACK_ROW_LENGTH,$t),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,li),g.pixelStorei(g.UNPACK_SKIP_PIXELS,Di),g.pixelStorei(g.UNPACK_SKIP_ROWS,de),g.pixelStorei(g.UNPACK_SKIP_IMAGES,Be),tt===0&&ne.generateMipmaps&&g.generateMipmap(Ln),Se.unbindTexture()},this.copyTextureToTexture3D=function(B,ne,we=null,Ee=null,ae=0){return B.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),we=arguments[0]||null,Ee=arguments[1]||null,B=arguments[2],ne=arguments[3],ae=arguments[4]||0),Co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,ne,we,Ee,ae)},this.initRenderTarget=function(B){re.get(B).__webglFramebuffer===void 0&&U.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?U.setTextureCube(B,0):B.isData3DTexture?U.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?U.setTexture2DArray(B,0):U.setTexture2D(B,0),Se.unbindTexture()},this.resetState=function(){w=0,R=0,I=null,Se.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ks}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=en._getDrawingBufferColorSpace(e),t.unpackColorSpace=en._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=x=>{let p;const S=b=>{const y=b.context;if(p||y.state==="closed"||!y.createScriptProcessor)return;const L=y.createScriptProcessor(2048,2,2);L.onaudioprocess=({inputBuffer:w})=>{const R=w.getChannelData(0),I=w.getChannelData(1),P=new Float32Array(R.length*2);for(let C=0;C<R.length;++C)P[2*C]=R[C],P[2*C+1]=I[C];x(w.sampleRate,P.buffer)},b.connect(L),c.call(L,y.destination),p=()=>{L.onaudioprocess=null,b.disconnect(L),L.disconnect()}};o=S;for(const b of r)S(b);return()=>{o===S&&(o=void 0),p?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:x,disconnect:p}=a;a.connect=function(S,...b){const y=this.context;if(S!==y.destination)return x.call(this,S,...b);let L=i.get(y);if(!L){try{L=y.createGain(),L.gain.value=n(),x.call(L,S)}catch{return x.call(this,S,...b)}i.set(y,L),r.add(L),o?.(L)}return x.call(this,L,...b),S},a.disconnect=function(...S){const b=i.get(this.context);if(!b||S[0]!==this.context.destination)return p.apply(this,S);try{p.call(this,b,...S.slice(1))}catch(y){if(y.name!=="InvalidAccessError")throw y;return p.apply(this,S)}try{return p.apply(this,S)}catch(y){if(y.name!=="InvalidAccessError")throw y}}}const l=globalThis.HTMLMediaElement?.prototype,f=new WeakMap,u=new Set;let d;if(l){let S=function(L){let w=f.get(L);return w||(w={volume:x.get.call(L),muted:p.get.call(L)},f.set(L,w),u.add(new WeakRef(L))),w},b=function(L){const w=S(L),R=n(),I=w.volume*R,P=w.muted||R===0;x.get.call(L)!==I&&x.set.call(L,I),p.get.call(L)!==P&&p.set.call(L,P)};var v=S,M=b;const x=Object.getOwnPropertyDescriptor(l,"volume"),p=Object.getOwnPropertyDescriptor(l,"muted");for(const[L,w]of[["volume",x],["muted",p]])Object.defineProperty(l,L,{...w,set(R){const I=S(this);w.set.call(this,R),I[L]=w.get.call(this),b(this)}});const y=l.play;l.play=function(...L){return b(this),y.apply(this,L)},d=()=>{for(const L of document.querySelectorAll("audio, video"))S(L);for(const L of u){const w=L.deref();w?b(w):u.delete(L)}}}const m=()=>{for(const x of r)x.context.state==="closed"?r.delete(x):x.gain.value=n();d?.()};s.__summerSetBoardSilent=x=>{t!==x&&(t=x,m())},s.__summerSetGameAudio=(x,p)=>(e.muted=!!x,e.volume=Number.isFinite(p)?Math.max(0,Math.min(1,p)):1,s.__summerGameAudioState={...e},m(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function oM(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function aM(s){return oM(s)}const ru=.28,So=4,f0=(s,e)=>s+65536*e;function cM(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function lM(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(S,b,y)=>Math.max(0,Math.min(r-1,Math.floor((S-b)*r/Math.max(y-b,1e-5)))),l=S=>c(S,n.x,i.x),f=S=>c(S,n.z,i.z),u=new Li;function d(S){u.a.fromBufferAttribute(e,t?t.getX(S):S),u.b.fromBufferAttribute(e,t?t.getX(S+1):S+1),u.c.fromBufferAttribute(e,t?t.getX(S+2):S+2)}const{start:m,count:v}=s.drawRange,M=Math.min(t?.count??e.count,m+v);for(let S=m;S+2<M;S+=3){d(S);const{a:b,b:y,c:L}=u,w=l(Math.min(b.x,y.x,L.x)),R=l(Math.max(b.x,y.x,L.x)),I=f(Math.min(b.z,y.z,L.z)),P=f(Math.max(b.z,y.z,L.z));if((R-w+1)*(P-I+1)>64)a.push(S);else for(let C=w;C<=R;C++)for(let z=I;z<=P;z++)o[C+z*r].push(S)}const x=new Hn,p=new Mt;return(S,b)=>{x.copy(S).applyMatrix4(p.copy(b).invert());function y(R){return d(R),u.a.applyMatrix4(b),u.b.applyMatrix4(b),u.c.applyMatrix4(b),S.intersectsTriangle(u)}const L=l(x.max.x),w=f(x.max.z);for(let R=l(x.min.x);R<=L;R++)for(let I=f(x.min.z);I<=w;I++)if(o[R+I*r].some(y))return!0;return a.some(y)}}function Am(s,e){const t=new Map,n=[],i=[],r=new O,o=new O,a=new Mt,c=new Hn,l=new WeakMap;let f=0,u=-1/0;function d(x,p,S,b,y,L){x.getCenter(r).applyMatrix4(p),x.getSize(o).multiplyScalar(.5);const w=p.elements,R=Math.abs(w[1])*o.x+Math.abs(w[5])*o.y+Math.abs(w[9])*o.z;if(R<.025&&L?.userData.collision!==!0||!Number.isFinite(R+r.x+r.y+r.z))return;const I=n[f]??={};I.x=r.x,I.z=r.z,I.bottom=r.y-R,I.top=r.y+R,I.playerOnly=y;const P=Math.hypot(w[0],w[2]),C=I.u=P>1e-5?w[0]/P:1,z=I.v=P>1e-5?w[2]/P:0,N=(pe,Ne)=>Math.abs(pe*w[0]+Ne*w[2])*o.x+Math.abs(pe*w[4]+Ne*w[6])*o.y+Math.abs(pe*w[8]+Ne*w[10])*o.z;if(I.width=N(C,z),I.depth=N(-z,C),!Number.isFinite(I.width+I.depth)||Math.max(I.width,I.depth)<.035)return;I.round=b||S&&Math.abs(I.width-I.depth)<.12*Math.max(I.width,I.depth),b&&(I.width=Math.min(R*.36,Math.max(I.width,I.depth)));const k=Math.abs(w[1])+Math.abs(w[9])>1e-4,H=L&&!S&&L.geometry.type!=="BoxGeometry";L&&(k||H&&Math.max(I.width,I.depth)>.65)&&(I.geometry=L.geometry,(I.matrix??=new Mt).copy(p)),f++;const X=(I.round?I.width:Math.abs(C)*I.width+Math.abs(z)*I.depth)+ru,W=(I.round?I.width:Math.abs(z)*I.width+Math.abs(C)*I.depth)+ru,q=Math.floor((I.x-X)/So),j=Math.floor((I.x+X)/So),oe=Math.floor((I.z-W)/So),ce=Math.floor((I.z+W)/So);if(!Number.isSafeInteger(q)||!Number.isSafeInteger(oe)||!Number.isSafeInteger(j)||!Number.isSafeInteger(ce)||(j-q+1)*(ce-oe+1)>64){i.push(I);return}for(let pe=q;pe<=j;pe++)for(let Ne=oe;Ne<=ce;Ne++){const We=f0(pe,Ne),se=t.get(We);se?se.push(I):t.set(We,[I])}}function m(x,p){const S=x.geometry;if(!S.attributes.position||!S.drawRange.count)return;if(x.userData.collision!==!0){const y=L=>L.visible&&L.opacity>.05&&(!L.transparent||L.depthWrite||L.opacity>.8);if(Array.isArray(x.material)?!x.material.some(y):!y(x.material))return}if(S.boundingBox||S.computeBoundingBox(),!S.boundingBox||S.boundingBox.isEmpty())return;const b=S.type==="SphereGeometry"||S.type==="CylinderGeometry"||S.type==="CapsuleGeometry";if(x instanceof Xi)for(let y=0;y<x.count;y++)x.getMatrixAt(y,a),d(S.boundingBox,a.premultiply(x.matrixWorld),b,!1,p,x);else if(x instanceof sc){const y=x.skeleton?.bones[0],L=x.skeleton?.boneInverses[0];y&&L&&x.bindMode===Su?(y.updateWorldMatrix(!0,!1),a.multiplyMatrices(y.matrixWorld,L).multiply(x.bindMatrix)):a.copy(x.matrixWorld),d(S.boundingBox,a,!0,!0,p)}else d(S.boundingBox,x.matrixWorld,b,!1,p,x)}function v(x,p){if(!(!x.visible||x.userData.collision===!1||x.userData.decoration===!0)){x instanceof lt&&m(x,p);for(const S of x.children)v(S,p)}}function M(x){u=x;for(const[p,S]of t)S.length?S.length=0:t.delete(p);for(let p=0;p<f;p++)n[p].geometry=void 0;i.length=f=0;for(const{node:p,playerOnly:S}of e)p.parent!==s||!p.visible||(p.updateWorldMatrix(!0,!0),v(p,S))}return(x,p,S,b,y,L)=>{if(!e.length)return!1;u!==x&&M(x);function w(R){if(!L&&R.playerOnly||b+.06>=R.top||b+y+.13<=R.bottom||cM(R,p,S)>=ru)return!1;if(R.geometry&&R.matrix){const P=R.geometry;let C=l.get(P);return C||(C=lM(P),l.set(P,C)),c.min.set(p-.24,b+.06,S-.24),c.max.set(p+.24,b+y+.13,S+.24),C(c,R.matrix)}return!0}return!!t.get(f0(Math.floor(p/So),Math.floor(S/So)))?.some(w)||i.some(w)}}function fM(){const s=document.querySelector("#app"),e=new rM({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new rm,i=new Zn(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>Tt.ground(a,c,l),collisions:(a,c,l,f)=>!1,solids:Am(n,[]),blocks(a,c,l,f){if(Tt.collisions(a,c,l,f))return!0;for(const[u,d]of Tt.parts)if(!Oh.has(u)&&d.value.blocks?.(a,c,l,f))return!0;return Tt.solids(Tt.time,a,c,l??Tt.ground(a,c),f??1.62,l===void 0?void 0:Tt.player?.position)}}}const Tt=fM(),Oh=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),uM=new Set(["boat","rowing","rowingChallenge"]);function u0(s,e){return Oh.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof it||t instanceof lt))}function h0(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===Tt.scene&&n.removeFromParent()}function hM(){const s=new Map,e=[];let t=!1;const n=new Set(Tt.scene.children),{ground:i,collisions:r,time:o}=Tt,{background:a,fog:c,environment:l}=Tt.scene,f=Tt.player?.snapshot(),{enabled:u,type:d,autoUpdate:m,needsUpdate:v}=Tt.renderer.shadowMap,M=Tt.camera.clone(),x=Tt.canvas.parentElement,p=new Set(Array.from(x.children));queueMicrotask(()=>{if(!t){for(const[L,w]of[...s].reverse())Tt.parts.get(L)!==w&&h0(w,L);Object.assign(Tt,{ground:i,collisions:r,time:o}),Object.assign(Tt.scene,{background:a,fog:c,environment:l}),Object.assign(Tt.renderer.shadowMap,{enabled:u,type:d,autoUpdate:m,needsUpdate:v}),f&&Tt.player?.restore(f),Tt.camera.copy(M,!1);for(const L of[...Tt.scene.children])n.has(L)||L.removeFromParent();for(const L of Array.from(x.children))p.has(L)||L.remove()}});function S(L,w,...R){if(s.has(L))throw new Error("Duplicate part: "+L);const I=Tt.parts.get(L),P=I?.create===w&&I.args.length===R.length&&R.every((N,k)=>Object.is(N,I.args[k])),C=Tt.scene.children.length,z=P?I:{create:w,args:R,value:w(...R),nodes:Tt.scene.children.slice(C)};if(!P){const N=u0(L,z);for(const k of N)k.userData.summerPart=L;Tt.bridge&&e.push(...N)}return s.set(L,z),z.value}function b(L,w,R,I){for(const[k,H]of s){const X=Tt.parts.get(k);if(!X||X===H||k==="player")continue;const W=X.value,q=H.value;W.snapshot&&q.restore&&q.restore(W.snapshot())}L&&Tt.player!==L&&(f?L.restore(f):Tt.nativeCapture&&L.restore({...L.snapshot(),nativeCapture:!0}));const P=s.get("game"),C=P&&P!==Tt.parts.get("game")?1/60:0;Tt.bridge&&I?.(C,Tt.bridge.getMode()==="play");const z=[];for(const[k,H]of s){if(Oh.has(k)||uM.has(k)||H.value.blocks||H.value.collision===!1)continue;const X=H.args.includes(Tt.blocks);for(const W of H.nodes)z.push({node:W,playerOnly:X})}const N=Am(Tt.scene,z);t=!0;for(const[k,H]of[...Tt.parts].reverse())s.get(k)!==H&&h0(H,k,!!L);Tt.player=L,Tt.parts=s,Tt.solids=N,Tt.build=R,Tt.renderer.shadowMap.needsUpdate=!0,Object.assign(Tt.options,w),Tt.bridge?Tt.bridge.refreshSceneTree():Tt.bridge=aM(Tt.options);for(const k of e)k.parent&&R(k);return n.size,cancelAnimationFrame(Tt.frame),Tt.bridge}function y(L){for(const w of L){const R=w.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[I,P]of Tt.parts){if(I.toLowerCase().replace(/s$/,"")!==R)continue;const C=u0(I,P)[0];if(C)return C}}}return{view:Tt,part:S,commit:b,subject:y,current:()=>Tt.parts===s}}function dM(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new an;let l=0;for(let f=0;f<s.length;++f){const u=s[f];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,f),l+=m}}if(t){let f=0;const u=[];for(let d=0;d<s.length;++d){const m=s[d].index;for(let v=0;v<m.count;++v)u.push(m.getX(v)+f);f+=s[d].attributes.position.count}c.setIndex(u)}for(const f in r){const u=d0(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){const m=[];for(let M=0;M<o[f].length;++M)m.push(o[f][M][d]);const v=d0(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(v)}}return c}function d0(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const f=s[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),a=new yn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const f=s[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let d=0,m=f.count;d<m;d++)for(let v=0;v<t;v++){const M=f.getComponent(d,v);a.setComponent(d+u,v,M)}}else o.set(f.array,c);c+=f.count*t}return i!==void 0&&(a.gpuType=i),a}function p0(s,e){if(e===r1)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Qu||e===Y0){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Qu)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Rm extends ta{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new LM(t)}),this.register(function(t){return new IM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Ya.extractUrlBase(e);o=Ya.resolveURL(l,this.path)}else o=Ya.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new _m(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(f){t(f),r.manager.itemEnd(e)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Cm){try{o[Gt.KHR_BINARY_GLTF]=new DM(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new qM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const u=this.pluginCallbacks[f](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){const u=r.extensionsUsed[f],d=r.extensionsRequired||[];switch(u){case Gt.KHR_MATERIALS_UNLIT:o[u]=new gM;break;case Gt.KHR_DRACO_MESH_COMPRESSION:o[u]=new NM(r,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:o[u]=new UM;break;case Gt.KHR_MESH_QUANTIZATION:o[u]=new kM;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function pM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class mM{constructor(e){this.parser=e,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const f=new vt(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],vi);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Sr(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new bm(f),l.distance=u;break;case"spot":l=new ov(f),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,js(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class gM{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(e,t,n){const i=[];e.color=new vt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],vi),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,An))}return Promise.all(i)}}class xM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class vM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new st(a,a)}return Promise.all(r)}}class yM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ps}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class _M{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class bM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new vt(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],vi)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,An)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class MM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class wM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new vt().setRGB(a[0],a[1],a[2],vi),Promise.all(r)}}class SM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ps}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class EM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new vt().setRGB(a[0],a[1],a[2],vi),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,An)),Promise.all(r)}}class TM{constructor(e){this.parser=e,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class AM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ps}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class RM{constructor(e){this.parser=e,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class CM{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class PM{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class LM{constructor(e){this.name=Gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,f=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,u,d,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){const m=new ArrayBuffer(f*u);return o.decodeGltfBuffer(new Uint8Array(m),f,u,d,i.mode,i.filter),m})})}else return null}}class IM{constructor(e){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Oi.TRIANGLES&&l.mode!==Oi.TRIANGLE_STRIP&&l.mode!==Oi.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(f=>(c[l]=f,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const f=l.pop(),u=f.isGroup?f.children:[f],d=l[0].count,m=[];for(const v of u){const M=new Mt,x=new O,p=new Rs,S=new O(1,1,1),b=new Xi(v.geometry,v.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&S.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,M.compose(x,p,S));for(const y in c)if(y==="_COLOR_0"){const L=c[y];b.instanceColor=new th(L.array,L.itemSize,L.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&v.geometry.setAttribute(y,c[y]);fn.prototype.copy.call(b,v),this.parser.assignFinalMaterial(b),m.push(b)}return f.isGroup?(f.clear(),f.add(...m),f):m[0]}))}}const Cm="glTF",La=12,m0={JSON:1313821514,BIN:5130562};class DM{constructor(e){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,La),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-La,r=new DataView(e,La);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===m0.JSON){const l=new Uint8Array(e,La+o,a);this.content=n.decode(l)}else if(c===m0.BIN){const l=La+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class NM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const f in o){const u=ch[f]||f.toLowerCase();a[u]=o[f]}for(const f in e.attributes){const u=ch[f]||f.toLowerCase();if(o[f]!==void 0){const d=n.accessors[e.attributes[f]],m=zo[d.componentType];l[u]=m.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(u,d){i.decodeDracoFile(f,function(m){for(const v in m.attributes){const M=m.attributes[v],x=c[v];x!==void 0&&(M.normalized=x)}u(m)},a,l,vi,d)})})}}class UM{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class kM{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}}class Pm extends cc{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,f=i-t,u=(n-t)/f,d=u*u,m=d*u,v=e*l,M=v-l,x=-2*m+3*d,p=m-d,S=1-x,b=p-d+u;for(let y=0;y!==a;y++){const L=o[M+y+a],w=o[M+y+c]*f,R=o[v+y+a],I=o[v+y]*f;r[y]=S*L+b*w+x*R+p*I}return r}}const FM=new Rs;class zM extends Pm{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return FM.fromArray(r).normalize().toArray(r),r}}const Oi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},zo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},g0={9728:xi,9729:bi,9984:F0,9985:_l,9986:Oa,9987:$s},x0={33071:yr,33648:Pl,10497:Ts},ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ch={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},OM={CUBICSPLINE:void 0,LINEAR:Za,STEP:Ka},au={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function BM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new qn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Es})),s.DefaultMaterial}function Nr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function js(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function HM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,f=e.length;l<f;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,f=e.length;l<f;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const f=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=f),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function VM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function GM(s){let e;const t=s.extensions&&s.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cu(t.attributes):e=s.indices+":"+cu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+cu(s.targets[n]);return e}function cu(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function lh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function WM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const XM=new Mt;class qM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Dh(this.options.manager):this.textureLoader=new fv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _m(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Nr(r,a,i),js(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,f]of o.children.entries())r(f,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Ya.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ou[i.type],a=zo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new yn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=ou[i.type],l=zo[i.componentType],f=l.BYTES_PER_ELEMENT,u=f*c,d=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0;let M,x;if(m&&m!==u){const p=Math.floor(d/m),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(S);b||(M=new l(a,p*m,i.count*m/f),b=new wh(M,m/f),t.cache.add(S,b)),x=new Wr(b,c,d%m/f,v)}else a===null?M=new l(i.count*c):M=new l(a,d,i.count*c),x=new yn(M,c,v);if(i.sparse!==void 0){const p=ou.SCALAR,S=zo[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,L=new S(o[1],b,i.sparse.count*p),w=new l(o[2],y,i.sparse.count*c);a!==null&&(x=new yn(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let R=0,I=L.length;R<I;R++){const P=L[R];if(x.setX(P,w[R*c]),c>=2&&x.setY(P,w[R*c+1]),c>=3&&x.setZ(P,w[R*c+2]),c>=4&&x.setW(P,w[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=v}return x})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return f.magFilter=g0[d.magFilter]||bi,f.minFilter=g0[d.minFilter]||$s,f.wrapS=x0[d.wrapS]||Ts,f.wrapT=x0[d.wrapT]||Ts,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==xi&&f.minFilter!==bi,i.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const f=Promise.resolve(c).then(function(u){return new Promise(function(d,m){let v=d;t.isImageBitmapLoader===!0&&(v=function(M){const x=new Pn(M);x.needsUpdate=!0,d(x)}),t.load(Ya.resolveURL(u,r.path),v,void 0,m)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),js(u,o),u.userData.mimeType=o.mimeType||WM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Gt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new lm,Gi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new zl,Gi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return qn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Gt.KHR_MATERIALS_UNLIT]){const u=i[Gt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new vt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],vi),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,An)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Pi);const f=r.alphaMode||au.OPAQUE;if(f===au.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===au.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new st(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Rn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rn){const u=r.emissiveFactor;a.emissive=new vt().setRGB(u[0],u[1],u[2],vi)}return r.emissiveTexture!==void 0&&o!==Rn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,An)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),js(u,r),t.associations.set(u,{materials:e}),r.extensions&&Nr(i,u,r),u})}createUniqueName(e){const t=ln.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return v0(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],f=GM(l),u=i[f];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=v0(new an,l,t),i[f]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const f=o[c].material===void 0?BM(this.cache):this.getDependency("material",o[c].material);a.push(f)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),f=c[c.length-1],u=[];for(let m=0,v=f.length;m<v;m++){const M=f[m],x=o[m];let p;const S=l[m];if(x.mode===Oi.TRIANGLES||x.mode===Oi.TRIANGLE_STRIP||x.mode===Oi.TRIANGLE_FAN||x.mode===void 0)p=r.isSkinnedMesh===!0?new sc(M,S):new lt(M,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===Oi.TRIANGLE_STRIP?p.geometry=p0(p.geometry,Y0):x.mode===Oi.TRIANGLE_FAN&&(p.geometry=p0(p.geometry,Qu));else if(x.mode===Oi.LINES)p=new Ah(M,S);else if(x.mode===Oi.LINE_STRIP)p=new Th(M,S);else if(x.mode===Oi.LINE_LOOP)p=new ux(M,S);else if(x.mode===Oi.POINTS)p=new Rh(M,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&VM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),js(p,r),x.extensions&&Nr(i,p,x),t.assignFinalMaterial(p),u.push(p)}for(let m=0,v=u.length;m<v;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&Nr(i,u[0],r),u[0];const d=new it;r.extensions&&Nr(i,d,r),t.associations.set(d,{meshes:e});for(let m=0,v=u.length;m<v;m++)d.add(u[m]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zn(ai.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Uh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),js(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,f=o.length;l<f;l++){const u=o[l];if(u){a.push(u);const d=new Mt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Eh(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],f=[];for(let u=0,d=i.channels.length;u<d;u++){const m=i.channels[u],v=i.samplers[m.sampler],M=m.target,x=M.node,p=i.parameters!==void 0?i.parameters[v.input]:v.input,S=i.parameters!==void 0?i.parameters[v.output]:v.output;M.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(v),f.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(f)]).then(function(u){const d=u[0],m=u[1],v=u[2],M=u[3],x=u[4],p=[];for(let S=0,b=d.length;S<b;S++){const y=d[S],L=m[S],w=v[S],R=M[S],I=x[S];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const P=n._createAnimationTracks(y,L,w,R,I);if(P)for(let C=0;C<P.length;C++)p.push(P[C])}return new Jx(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,f=a.length;l<f;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const f=l[0],u=l[1],d=l[2];d!==null&&f.traverse(function(m){m.isSkinnedMesh&&m.bind(d,XM)});for(let m=0,v=u.length;m<v;m++)f.add(u[m]);return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let f;if(r.isBone===!0?f=new cm:l.length>1?f=new it:l.length===1?f=l[0]:f=new fn,f!==l[0])for(let u=0,d=l.length;u<d;u++)f.add(l[u]);if(r.name&&(f.userData.name=r.name,f.name=o),js(f,r),r.extensions&&Nr(n,f,r),r.matrix!==void 0){const u=new Mt;u.fromArray(r.matrix),f.applyMatrix4(u)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);return i.associations.has(f)||i.associations.set(f,{}),i.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new it;n.name&&(r.name=i.createUniqueName(n.name)),js(r,n),n.extensions&&Nr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let f=0,u=c.length;f<u;f++)r.add(c[f]);const l=f=>{const u=new Map;for(const[d,m]of i.associations)(d instanceof Gi||d instanceof Pn)&&u.set(d,m);return f.traverse(d=>{const m=i.associations.get(d);m!=null&&u.set(d,m)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];hr[r.path]===hr.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(hr[r.path]){case hr.weights:l=Yo;break;case hr.rotation:l=jo;break;case hr.position:case hr.scale:l=$o;break;default:switch(n.itemSize){case 1:l=Yo;break;case 2:case 3:default:l=$o;break}break}const f=i.interpolation!==void 0?OM[i.interpolation]:Za,u=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){const v=new l(c[d]+"."+hr[r.path],t.array,u,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=lh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof jo?zM:Pm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function YM(s,e,t){const n=e.attributes,i=new Hn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){const f=lh(zo[a.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new O,c=new O;for(let l=0,f=r.length;l<f;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],m=d.min,v=d.max;if(m!==void 0&&v!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(v[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(v[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(v[2]))),d.normalized){const M=lh(zo[d.componentType]);c.multiplyScalar(M)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new fs;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function v0(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=ch[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return en.workingColorSpace!==vi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${en.workingColorSpace}" not supported.`),js(s,e),YM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?HM(s,e.targets,t):s})}const rs=Math.PI*2,Qt=(s,e,t)=>Math.min(t,Math.max(e,s)),bs=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),ht=(s,e)=>s+Math.random()*(e-s);function Eo(s,e,t){let n=(e-s+Math.PI)%rs;return n<0&&(n+=rs),n-=Math.PI,s+n*t}function y0(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function Ia(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const dr=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],_0=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],jM=()=>{let s=Math.random();for(const e of _0)if(s-=e.weight,s<=0)return e;return _0[0]},lu="untitled-farm-save-v1",Da=[1,2,4,8],$M=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
.farm-contract{position:absolute;left:50%;top:58px;transform:translateX(-50%);padding:4px 14px 4px 8px;font-size:13px;border-radius:999px;border:3px solid #fff;background:linear-gradient(#fffdf7,#eef7ff);box-shadow:0 4px 0 rgba(62,118,168,.18);display:flex;align-items:center;gap:8px;color:#4b6883;pointer-events:none}
.farm-contract b{color:#2f6b3a}
.farm-upg{position:absolute;left:14px;bottom:14px;display:flex;gap:6px;flex-wrap:wrap;max-width:min(52vw,520px);pointer-events:auto}
.farm-upg button{border:3px solid #fff;border-radius:14px;background:linear-gradient(#fffdf7,#f3ebd8);box-shadow:0 4px 0 rgba(80,50,20,.14);padding:6px 10px;font:800 12px/1.1 "Trebuchet MS",system-ui,sans-serif;color:#5b4330;cursor:pointer}
.farm-upg button:hover{transform:translateY(-1px)}
.farm-upg button.on{background:linear-gradient(#efffe8,#d8f1c7);color:#2f6d35}
.farm-mini{position:absolute;right:14px;bottom:14px;width:170px;height:120px;border-radius:14px;border:3px solid #fff;background:rgba(246,239,220,.92);box-shadow:0 6px 0 rgba(70,45,20,.14);pointer-events:none;overflow:hidden}
.farm-mini canvas{width:100%;height:100%;display:block}
.farm-mode{position:absolute;left:14px;bottom:84px;pointer-events:auto;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.farm-mode button{border:3px solid #fff;border-radius:999px;background:linear-gradient(#fffdf8,#efe5cb);box-shadow:0 3px 0 rgba(80,50,20,.12);padding:5px 10px;font:800 11px/1 "Trebuchet MS",system-ui,sans-serif;color:#6a4b34;cursor:pointer}
.farm-mode button.sel{background:linear-gradient(#fff2b8,#ffd86e);color:#7a4a00}
@media (max-width:960px){.farm-mini{width:120px;height:86px;right:10px;bottom:10px}.farm-upg{max-width:60vw;left:10px;bottom:10px}.farm-mode{left:10px;bottom:74px}}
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',f=(h,_)=>{const T=document.createElement(h);return T.className=_,n.appendChild(T),T};let u=540,d=!1;const m=f("div","farm-wallet"),v=document.createElement("div");v.className="farm-coin",v.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,m.appendChild(v);const M=v.querySelector(".v"),x=document.createElement("div");x.className="farm-chip farm-lvl",x.textContent="🛖 Choza · nivel 1",m.appendChild(x);const p=f("div","farm-status"),S=document.createElement("div");S.className="farm-chip farm-clock";const b=d?"🌧️":"☀️";S.innerHTML=`<span class="clock-v">${b} Día ${Math.floor(u/1440)+1} · ${String(Math.floor(u%1440/60)).padStart(2,"0")}:${String(Math.floor(u%60)).padStart(2,"0")}</span>`,p.appendChild(S);const y=S.querySelector(".clock-v"),L=document.createElement("div");L.className="farm-chip farm-pantry",p.appendChild(L);const w=document.createElement("div");w.className="farm-tools",p.appendChild(w);const R=(h,_,T)=>{const V=document.createElement("button");return V.type="button",V.className="farm-tool",V.textContent=h,V.title=_,V.addEventListener("pointerdown",Z=>Z.preventDefault()),V.addEventListener("click",()=>{no(),T()}),w.appendChild(V),V},I=R("⏸️","Pausar (P)",()=>Td(!ks)),P=R("⏩ 1x","Velocidad del tiempo (T)",()=>Ad()),C=R("🎵","Sonido ambiente (M)",()=>Rd());R("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){md=!0;try{localStorage.removeItem(lu)}catch{}location.reload()}});const z=f("div","farm-chip farm-goal"),N=document.createElement("div");N.className="farm-contract",N.style.display="none",n.appendChild(N);const k=document.createElement("div");k.className="farm-mode",n.appendChild(k);const H=document.createElement("div");H.className="farm-upg",n.appendChild(H);const X=document.createElement("div");X.className="farm-mini";const W=document.createElement("canvas");W.width=170,W.height=120,X.appendChild(W),n.appendChild(X);const q=W.getContext("2d"),j=f("div","farm-toast"),oe=f("div","farm-paused");oe.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const ce=f("div","farm-intro");ce.innerHTML=`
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
    </div>`;const pe=ce.querySelector("#farm-intro-btn"),Ne=f("div","farm-seeds"),We=f("div","farm-hint");We.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla <i>·</i> <kbd>1</kbd>-<kbd>0</kbd> cargar (camión) <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const se=f("div","farm-prompt"),xe=f("div","farm-water");xe.style.cssText='position:absolute;top:14px;right:14px;padding:8px 12px;border-radius:999px;background:rgba(255,250,235,.94);color:#2f6f93;font:800 14px/1 "Trebuchet MS",system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.12);pointer-events:none;z-index:6',n.appendChild(xe);const ee=[];dr.forEach((h,_)=>{const T=document.createElement("button");T.type="button",T.className="farm-seed",T.innerHTML=`<span class="key">${_+1}</span><span class="ico">${h.icon}</span><span class="nm">${h.name}</span><span class="pr"><b>${h.cost} ${l}</b> → +${h.sell-h.cost}</span>`,T.addEventListener("pointerdown",V=>V.preventDefault()),T.addEventListener("click",()=>{Us=_,Dc(),no()}),Ne.appendChild(T),ee.push(T)});const ie=h=>{const _=document.createElement("div");return _.className="farm-bubble",_.textContent=h,n.appendChild(_),_},ye=ie("⬆️"),Ue=(h,_,T,V=1,Z=1)=>{const J=document.createElement("canvas");J.width=h,J.height=_,T(J.getContext("2d"));const ue=new Tl(J);return ue.colorSpace=An,ue.wrapS=ue.wrapT=Ts,ue.repeat.set(V,Z),ue.anisotropy=4,ue},Ge=Ue(256,256,h=>{h.fillStyle="#7fca57",h.fillRect(0,0,256,256);for(let V=0;V<8;V+=2)h.fillStyle="rgba(255,255,255,0.04)",h.fillRect(0,V*32,256,32);for(let V=1;V<8;V+=2)h.fillStyle="rgba(20,80,20,0.03)",h.fillRect(0,V*32,256,32);const _=Ia(7),T=["#73be4a","#8ed862","#7fca57","#9be06f","#6db445","#86d05a"];for(let V=0;V<1400;V++)h.fillStyle=T[Math.floor(_()*T.length)],h.globalAlpha=.22+_()*.28,h.fillRect(_()*256,_()*256,1.5+_()*2.5,2+_()*4);h.globalAlpha=1},15,12),je=Ue(128,128,h=>{h.fillStyle="#7c4e2d",h.fillRect(0,0,128,128);const _=Ia(21);for(let T=0;T<4;T++){const V=T*32;h.fillStyle="#61391f",h.fillRect(0,V+20,128,7),h.fillStyle="rgba(255,220,170,0.16)",h.fillRect(0,V+4,128,5)}for(let T=0;T<260;T++)h.fillStyle=_()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",h.fillRect(_()*128,_()*128,2,2)}),he=(h,_,T,V,Z)=>Ue(128,128,J=>{J.fillStyle=h,J.fillRect(0,0,128,128);for(let ue=0;ue<4;ue++){const Pe=ue*32;J.fillStyle=T,J.fillRect(0,Pe+1,128,4),J.fillStyle=_,J.fillRect(0,Pe+27,128,5);for(let De=-1;De<5;De++){const Ve=De*32+(ue%2?16:0);J.fillStyle=_,J.fillRect(Ve,Pe,3,32),J.fillStyle="rgba(0,0,0,0.10)",J.fillRect(Ve+3,Pe+1,5,30)}}},V,Z),Te=(()=>{const h=document.createElement("canvas");h.width=256,h.height=96;const _=h.getContext("2d");_.fillStyle="#f9e9c4",_.fillRect(0,0,256,96),_.strokeStyle="#9a6634",_.lineWidth=10,_.strokeRect(5,5,246,86),_.fillStyle="#6b3f1c",_.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',_.textAlign="center",_.textBaseline="middle",_.fillText("Mi Granja",128,52);const T=new Tl(h);return T.colorSpace=An,T})(),g={box:new Qs(1,1,1),sph:new qr(1,16,12),puff:new Ih(1,1),cone:new Ol(1,1,12),cyl:new Wi(1,1,1,14),plane:new Js(1,1),quad:new Js(1,1).rotateX(-Math.PI/2),ring:new ac(.46,.6,28)},ge=new Map,A=(h,_={})=>{const T=`${h}|${_.rough??.85}|${_.metal??0}|${_.emissive??""}|${_.ei??1}|${_.flat?1:0}|${_.map?.uuid??""}|${_.opacity??1}`;let V=ge.get(T);return V||(V=new qn({color:h,roughness:_.rough??.85,metalness:_.metal??0,flatShading:!!_.flat,map:_.map??null}),_.emissive!==void 0&&(V.emissive=new vt(_.emissive),V.emissiveIntensity=_.ei??1),_.opacity!==void 0&&(V.transparent=!0,V.opacity=_.opacity),ge.set(T,V)),V},Fe=new Map,Se=(h,_=1)=>{const T=h+"|"+_;let V=Fe.get(T);return V||(V=new Rn({color:h,transparent:_<1,opacity:_}),Fe.set(T,V)),V},E=(h,_,T,V,Z,J,ue=1,Pe=1,De=1,Ve={})=>{const Ke=new lt(_,T);return Ke.position.set(V,Z,J),Ke.scale.set(ue,Pe,De),Ve.r&&Ke.rotation.set(Ve.r[0],Ve.r[1],Ve.r[2]),Ke.castShadow=Ve.s!==!1,Ke.receiveShadow=!!Ve.rec,h.add(Ke),Ke},re=Ue(1,256,h=>{const _=h.createLinearGradient(0,0,0,256);_.addColorStop(0,"#7ec8f2"),_.addColorStop(.45,"#bfe8ff"),_.addColorStop(.78,"#eaf8ff"),_.addColorStop(1,"#f8fff0"),h.fillStyle=_,h.fillRect(0,0,1,256)});s.background=re,s.fog=new wr(13625855,35,95);const U=new nc(16774878,7317594,1.35);s.add(U);const D=new Sr(16770736,2.65);D.position.set(-16,26,12),D.target.position.set(1,0,-.5),D.castShadow=!0,D.shadow.mapSize.set(2048,2048),D.shadow.camera.left=-26,D.shadow.camera.right=26,D.shadow.camera.top=24,D.shadow.camera.bottom=-24,D.shadow.camera.near=6,D.shadow.camera.far=75,D.shadow.bias=-5e-4,D.shadow.normalBias=.02,s.add(D,D.target);const K=new Sr(14217215,.55);K.position.set(18,14,-10),s.add(K);const le=new Sr(16767144,.25);le.position.set(-10,10,-18),s.add(le),E(s,g.plane,A(16777215,{map:Ge,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Ae=[A(9161067,{flat:!0,rough:1}),A(8241248,{flat:!0,rough:1}),A(9752692,{flat:!0,rough:1})];E(s,g.sph,Ae[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),E(s,g.sph,Ae[1],-8,-1,-17.5,11,4.6,6,{s:!1}),E(s,g.sph,Ae[2],20,-.8,-17,9,3.6,5,{s:!1}),E(s,g.sph,Ae[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),E(s,g.sph,Ae[2],-1,-.7,-20,14,3.6,6,{s:!1});const _e=A(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),Je=[],$e=(h,_,T,V,Z)=>{const J=new it;J.position.set(h,_,T),s.add(J),E(J,g.sph,_e,0,0,0,1.8*V,.7*V,1.1*V,{s:!1}),E(J,g.sph,_e,-1.2*V,-.05*V,.2*V,1.2*V,.55*V,.9*V,{s:!1}),E(J,g.sph,_e,1.25*V,-.05*V,-.1*V,1.3*V,.58*V,.95*V,{s:!1}),E(J,g.sph,_e,.3*V,.22*V,-.1*V,1*V,.5*V,.8*V,{s:!1}),Je.push({g:J,baseX:h,sp:Z,phase:Math.random()*Math.PI*2})};$e(-18,14,-28,1.2,.08),$e(-2,15.5,-34,1.6,.05),$e(16,13.5,-30,1.1,.07),$e(28,16,-36,1.8,.04),$e(-32,15,-35,1.4,.045);const Me=A(13480579,{rough:1,flat:!0}),Ze=A(14205583,{rough:1,flat:!0});E(s,g.box,Me,-6.2,.014,-1.4,1.8,.03,3.4,{s:!1,rec:!0}),E(s,g.box,Ze,-4.3,.014,.3,2.2,.03,1.2,{s:!1,rec:!0,r:[0,-.25,0]}),E(s,g.box,Me,-2.2,.014,1.1,2.4,.03,1.2,{s:!1,rec:!0,r:[0,-.12,0]}),E(s,g.box,Ze,.2,.014,1.7,2.2,.03,1.1,{s:!1,rec:!0,r:[0,.08,0]});const $=A(14275270,{rough:1,flat:!0});for(let h=0;h<5;h++)E(s,g.cyl,$,-4.6-h*.55,.03,1.1+h*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,h*.5,0]});const me=[],G=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],Q=.3;let te=!1;const Re={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},ke=(h,_)=>{if(te){const T=h-60,V=_-60;return!!(T<-2.75||T>2.75||V<-2.2||V>2.35||Re.bed&&T>-2.8&&T<-1&&V>-2.5&&V<-.2||Re.table&&Math.hypot(T-.2,V-.1)<.85||Re.kitchen&&T>-3&&T<-1.4&&V>.9&&V<1.8||T>1.45&&T<2.8&&V>-2.3&&V<-1.2)}if(h<-14.5||h>16.5||_<-11.5||_>11.5||h>-8.7&&h<-3.7&&_>-8.5&&_<-3.5&&!(h>-6.9&&h<-5.5&&_>-3.9))return!0;for(const T of G)if(h>T.x1-Q&&h<T.x2+Q&&_>T.z1-Q&&_<T.z2+Q)return!0;for(const T of me){const V=h-T.x,Z=_-T.z,J=T.r+Q;if(V*V+Z*Z<J*J)return!0}if(h>6.1&&h<12.9&&_>-3.6&&_<4.3){const T=h>6.78&&h<12.22&&_>-2.98&&_<3.62,V=h>8.7&&h<10.5&&_>3.25;if(!T&&!V)return!0}for(const T of wi)if(!(!T.built||T.id===0)&&h>T.x1&&h<T.x2&&_>T.z1&&_<T.z2){const V=h>T.x1+.68&&h<T.x2-.68&&_>T.z1+.68&&_<T.z2-.68,Z=h>T.gateX-.75&&h<T.gateX+.75&&_>T.z2-.15;if(!V&&!Z)return!0}return!1},nt=A(9067062),Y=[A(5810251,{flat:!0,rough:1}),A(7060824,{flat:!0,rough:1}),A(4888132,{flat:!0,rough:1})],Le=(h,_,T,V)=>{const Z=new it;Z.position.set(h,0,_),s.add(Z),E(Z,g.cyl,nt,0,.8*T,0,.17*T,1.6*T,.17*T);const J=Y[V%3],ue=Y[(V+1)%3];E(Z,g.puff,J,0,2.3*T,0,1.15*T,.95*T,1.15*T),E(Z,g.puff,ue,.7*T,1.9*T,.25*T,.75*T,.65*T,.75*T,{s:!1}),E(Z,g.puff,J,-.65*T,2*T,-.2*T,.72*T,.62*T,.72*T,{s:!1}),E(Z,g.puff,ue,.1*T,3*T,-.15*T,.68*T,.58*T,.68*T,{s:!1})};Le(-15,-12,1.6,0),Le(-9.5,-13.5,1.45,1),Le(-3.8,-14.2,1.7,2),Le(2.6,-14.6,1.5,0),Le(8.5,-13.2,1.6,1),Le(14.5,-12.6,1.8,2),Le(19.5,-13.4,1.5,0),Le(-15.2,-7.2,1.05,1),Le(-2.2,-9.4,1.1,2),Le(4.3,-9,1,0),Le(13.7,-8.2,1.15,1),Le(15.3,-3.4,.95,2),Le(-15,2,1.1,0),Le(16.4,4.6,.95,1),me.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const fe=Ia(31),Ce=[A(14272674,{rough:1}),A(13482131,{rough:1}),A(14865328,{rough:1})],et=(h,_)=>E(s,g.cyl,Ce[Math.floor(fe()*3)],h+(fe()-.5)*.14,.045,_+(fe()-.5)*.1,.42+fe()*.1,.09,.38+fe()*.08,{r:[0,fe()*3,0],s:!1,rec:!0});for(let h=-2.95;h<5.25;h+=.74)et(-6.2,h);for(let h=-5.45;h<12.3;h+=.74)et(h,5.6);et(9.6,4.95),et(9.6,4.35);const Qe=new it;Qe.position.set(13.8,0,8.8),s.add(Qe);const ft=new lt(new Lh(1,30),A(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));ft.rotation.x=-Math.PI/2,ft.position.y=.03,ft.scale.set(1.85,1.25,1),ft.receiveShadow=!0,Qe.add(ft);const Ct=A(12105130,{flat:!0,rough:1});for(let h=0;h<7;h++){const _=h/7*rs+.3;E(Qe,g.puff,h%2?Ct:A(13026232,{flat:!0,rough:1}),Math.cos(_)*1.9,.1,Math.sin(_)*1.3,.27,.18,.22,{s:!1})}for(let h=0;h<3;h++){const _=h*2.1+.5;E(Qe,g.cyl,A(5221964),Math.cos(_)*.9,.055,Math.sin(_)*.6,.26-h*.04,.02,.24,{s:!1})}E(Qe,g.sph,A(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),me.push({x:13.8,z:8.8,r:1.8});const Zt=E(s,g.cyl,A(7323482,{flat:!0,rough:1}),14.3,.06,8.4,.22,.03,.22,{s:!1});Zt.rotation.y=.4,E(s,g.sph,A(16762845,{rough:.7}),14.3,.09,8.4,.06,.04,.06,{s:!1}),E(s,g.cyl,A(7323482,{flat:!0,rough:1}),13.3,.06,9.2,.16,.03,.16,{s:!1});const St=new it;St.visible=!1,s.add(St),E(St,g.sph,A(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),E(St,g.sph,A(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),E(St,g.cyl,A(7029800),0,.15,0,.018,.14,.018,{s:!1});const _t=new lt(g.ring,new Rn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));_t.rotation.x=-Math.PI/2,_t.position.set(13.2,.045,8.4),_t.visible=!1,s.add(_t);const Ht=A(5217863,{flat:!0,rough:1}),qi=A(6533974,{flat:!0,rough:1}),Fn=(h,_,T)=>{E(s,g.puff,Ht,h,.3*T,_,.5*T,.42*T,.48*T),E(s,g.puff,qi,h+.35*T,.26*T,_+.1*T,.36*T,.32*T,.36*T,{s:!1}),E(s,g.puff,Ht,h-.32*T,.24*T,_-.05*T,.34*T,.3*T,.34*T,{s:!1})};Fn(-8.5,-3.05,.85),Fn(-7.55,-3.2,.62),Fn(-10,-2.9,.95),Fn(13.4,5,.9),Fn(5.2,-3.5,.8),Fn(-.9,-3.6,.85),Fn(-5.4,7.4,.9),E(s,g.puff,Ct,-1.2,.16,7.5,.4,.26,.34,{s:!1}),me.push({x:-1.2,z:7.5,r:.3});const wn=Ia(1337),Mi=[16775408,16767050,16224179,16747100,12164336],ti=Mi.map(h=>A(h,{rough:.7,emissive:h,ei:.08})),Yi=A(5217855),zn=(h,_)=>!(h<-11.2||h>14.4||_<-9||_>7.9||h>-9.9&&h<-2.6&&_>-9&&_<-2.3||h>-3.6&&h<4.7&&_>-2.1&&_<4.4||h>5.9&&h<13.1&&_>-3.9&&_<4.7||Math.abs(h+6.2)<.75&&_>-3.4&&_<6||Math.abs(_-5.6)<.75&&h>-6.9&&h<13||Math.hypot(h-13.8,_-8.8)<2.3||Math.abs(h-9.6)<.6&&_>3.8&&_<6.1);for(let h=0,_=0;h<46&&_<600;_++){const T=-11+wn()*25.2,V=-8.8+wn()*16.6;if(!zn(T,V))continue;h++;const Z=.16+wn()*.14;E(s,g.cyl,Yi,T,Z/2,V,.018,Z,.018,{s:!1}),E(s,g.sph,ti[Math.floor(wn()*Mi.length)],T,Z+.04,V,.075,.06,.075,{s:!1})}const En=A(10132110,{flat:!0,rough:1}),ni=A(11710626,{flat:!0,rough:1}),Dn=(h,_,T)=>E(s,g.sph,Math.random()>.5?En:ni,h,.08*T,_,.28*T,.16*T,.24*T,{s:!1}),ji=A(14273712,{rough:1}),ci=A(13615781,{rough:1});[[-6.2,-2.7],[-6.2,-2.1],[-6.1,-1.5],[-5.8,-.9],[-5.2,-.3],[-4.5,.2],[-3.7,.7],[-2.8,1.1],[-1.9,1.45],[-1,1.75],[-.1,1.95],[.8,2.05]].forEach(([h,_],T)=>{const V=T%2===0?ji:ci,Z=.3+T%3*.04,J=.24+(T+1)%3*.03;E(s,g.cyl,V,h,.028,_,Z,.055,J,{s:!1,rec:!0,r:[0,T%2?.18:-.12,0]})}),[[12.4,7.6],[12.6,10],[15.2,9.7],[15.4,7.8],[13.2,7.2],[14.5,10.2]].forEach(([h,_],T)=>Dn(h,_,.7+T%3*.25));const $i=A(6986309,{flat:!0,rough:1});[[12.6,7.4],[12.9,10.1],[15.1,10],[15.3,7.5],[12.2,9]].forEach(([h,_],T)=>{E(s,g.cyl,A(8030789),h,.35,_,.02,.7,.02,{s:!1}),E(s,g.sph,$i,h,.72,_,.07,.16,.07,{s:!1}),T%2===0&&(E(s,g.cyl,A(8030789),h+.08,.28,_+.05,.018,.56,.018,{s:!1}),E(s,g.sph,$i,h+.08,.58,_+.05,.06,.13,.06,{s:!1}))});const $n=new it;$n.position.set(-4.4,-.01,-1.6),s.add($n),E($n,g.cyl,A(5916210),0,.7,0,.05,1.4,.05),E($n,g.box,A(6968888),0,1.42,0,.22,.08,.22,{s:!1}),E($n,g.box,A(16773808,{emissive:16765802,ei:.9,rough:.4}),0,1.58,0,.16,.24,.16,{s:!1}),E($n,g.box,A(6968888),0,1.74,0,.24,.08,.24,{s:!1}),E($n,g.sph,A(6968888),0,1.84,0,.08,.1,.08,{s:!1}),me.push({x:-4.4,z:-1.6,r:.22});for(let h=0;h<7;h++){const _=-12+h*2.2;E(s,g.box,A(13148266),_,.32,-8.8,.1,.64,.1,{s:!1}),E(s,g.box,A(13148266),_,.55,-8.8,2.1,.08,.08,{s:!1})}Fn(7.5,6.8,.85),Fn(12.8,5.8,.7),Fn(4.2,-7.8,.9),Fn(-12.5,5.5,.8);for(let h=0;h<10;h++){const _=3+Math.random()*8,T=4.5+Math.random()*3.5;E(s,g.sph,ti[Math.floor(Math.random()*Mi.length)],_,.18,T,.075,.06,.075,{s:!1}),E(s,g.cyl,A(5216838),_,.09,T,.018,.18,.018,{s:!1})}const xn=new it;xn.position.set(-3.9,0,4.68),s.add(xn);for(const h of[-.55,.55])E(xn,g.box,A(9067060),h,.62,0,.1,1.24,.1);E(xn,g.box,A(10512954),0,1.18,0,1.6,.66,.1);const Ii=new lt(g.plane,A(16777215,{map:Te,rough:.9}));Ii.position.set(0,1.18,.056),Ii.scale.set(1.5,.58,1),xn.add(Ii),me.push({x:-3.9,z:4.68,r:.3});const un=new it;un.position.set(-6.2,0,-6),s.add(un);const B=A(16642521),ne=A(8145962),we=A(12235430),Ee=A(12086071),ae=A(16767095,{emissive:16758346,ei:.7}),tt=A(16777215,{map:he("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),at=A(16777215,{map:he("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),dt=A(16777215,{map:he("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),pt=(h,_,T,V,Z,J,ue,Pe)=>{const De=new it;h.add(De);const Ve=T/2,Ke=Math.hypot(Ve,Z),ve=Math.atan2(Z,Ve),qe=E(De,g.box,ue,0,V+Z/2,J+Ve/2,_,.16,Ke,{r:[ve,0,0]}),He=E(De,g.box,ue,0,V+Z/2,J-Ve/2,_,.16,Ke,{r:[-ve,0,0]}),Ie=new Hl;Ie.moveTo(-Ve,0),Ie.lineTo(Ve,0),Ie.lineTo(0,Z),Ie.closePath();const ze=new rc(Ie,{depth:_,bevelEnabled:!1});ze.rotateY(Math.PI/2),ze.translate(-_/2,0,0),E(De,ze,B,0,V,J),E(De,g.box,A(Pe),0,V+Z+.05,J,_+.14,.16,.3);for(const Ye of[-1,1])E(De,g.cyl,ae,Ye*(_/2+.012),V+Z*.4,J,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:De,front:qe,back:He}},Et=(h,_,T,V,Z)=>{const J=new it;J.position.set(_,T,V),J.scale.setScalar(Z),h.add(J),E(J,g.box,A(16775920),0,0,0,1.16,1.12,.12),E(J,g.box,ae,0,0,.05,.92,.88,.08,{s:!1}),E(J,g.box,ne,0,0,.1,.08,.9,.04,{s:!1}),E(J,g.box,ne,0,0,.1,.94,.08,.04,{s:!1}),E(J,g.box,A(11105343),0,-.66,.16,1.22,.2,.28);for(let ue=0;ue<4;ue++){const Pe=-.42+ue*.28;E(J,g.sph,A([16739179,16767050,16224179,16777215][ue]),Pe,-.5,.22,.075,.075,.075,{s:!1}),E(J,g.sph,A(5217855),Pe+.07,-.56,.2,.06,.05,.06,{s:!1})}};E(un,g.box,we,0,.2,0,5.8,.4,4.6,{rec:!0}),E(un,g.box,B,0,1.65,0,5.4,2.5,4.2);for(const h of[-1,1])for(const _ of[-1,1])E(un,g.box,ne,h*2.7,1.65,_*2.1,.18,2.5,.18);E(un,g.box,ne,0,2.86,2.12,5.5,.16,.1),E(un,g.box,ne,0,1.46,2.16,1.18,1.92,.16);const bt=new it;bt.position.set(-.44,.4,2.25),un.add(bt),E(bt,g.box,Ee,.44,.8,0,.88,1.6,.09),E(bt,g.cyl,Ee,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),E(bt,g.box,A(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),E(bt,g.box,A(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),E(bt,g.sph,A(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),E(un,g.box,A(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),E(un,g.box,A(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),Et(un,-1.65,1.95,2.15,1),Et(un,1.65,1.95,2.15,1),E(un,g.cyl,ne,.95,.95,2.72,.05,1.6,.05),E(un,g.box,ne,.82,1.72,2.72,.3,.06,.06,{s:!1}),E(un,g.sph,A(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const yt=pt(un,6,5,2.9,1.35,-.05,tt,9324080),Nt=new it;un.add(Nt),E(Nt,g.box,A(12015679),1.7,3.55,-.85,.55,1.6,.55),E(Nt,g.box,A(9388591),1.7,4.42,-.85,.7,.16,.7);const At=new it;un.add(At),E(At,g.box,B,0,3.65,-.05,4.6,1.5,3.5),E(At,g.box,A(15260093),0,2.97,1.86,5,.16,.5);for(const h of[-1,1])E(At,g.box,ne,h*2.3,3.65,1.7,.16,1.5,.16);for(const h of[-1,1])E(At,g.box,ne,h*2.3,3.65,-1.8,.16,1.5,.16);E(At,g.box,ne,0,4.38,1.73,4.7,.14,.1),Et(At,-1.1,3.76,1.74,.84),Et(At,1.1,3.76,1.74,.84);const _n=pt(At,5.6,4.6,4.48,1.5,-.15,at,10240809);E(At,g.box,A(12015679),1.45,5.12,-.85,.6,1.7,.6),E(At,g.box,A(9388591),1.45,6.04,-.85,.76,.18,.76);const Jt=new it;un.add(Jt);const Ot=A(15974734,{rough:.35,metal:.6});E(Jt,g.box,Ot,0,6.06,-.15,5.2,.1,.14,{s:!1}),E(Jt,g.cyl,A(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),E(Jt,g.cone,Ot,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),E(Jt,g.sph,Ot,0,7.04,-.15,.09,.09,.09,{s:!1});for(const h of[-.95,.95])E(Jt,g.cyl,ne,h,1.15,2.72,.06,2.3,.06);for(let h=0;h<6;h++)E(Jt,g.box,A(h%2?16774108:14833226),-.92+h*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let h=0;h<7;h++)E(Jt,g.cone,A([16767050,14833226,6538685,16774108,16224179][h%5]),-1.02+h*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const Oe=new it;Oe.position.set(60,0,60),Oe.visible=!1,s.add(Oe);const Ln=Ue(128,128,h=>{h.fillStyle="#d8b07a",h.fillRect(0,0,128,128);for(let _=0;_<8;_++)for(let T=0;T<2;T++)h.fillStyle=_%2===0?"#deb782":"#cfa46c",h.fillRect(T*64+(_%2?16:0),_*16,62,14),h.strokeStyle="rgba(120,75,35,0.25)",h.strokeRect(T*64+(_%2?16:0),_*16,62,14)},2,2),$t=Ue(128,128,h=>{h.fillStyle="#f6e7c8",h.fillRect(0,0,128,128);for(let _=0;_<220;_++)h.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",h.fillRect(Math.random()*128,Math.random()*128,2,2);h.fillStyle="#e8d3aa",h.fillRect(0,96,128,32),h.fillStyle="#c79a63",h.fillRect(0,94,128,4)},2,1),li=A(16777215,{map:Ln,rough:1}),Di=A(16777215,{map:$t,rough:1}),de=A(15983298,{rough:1}),Be=A(12155466,{rough:1}),rt=A(9067062,{rough:1});E(Oe,g.box,li,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),E(Oe,g.box,Di,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),E(Oe,g.box,Di,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),E(Oe,g.box,Di,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),E(Oe,g.box,de,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),E(Oe,g.box,de,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),E(Oe,g.box,de,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0});const ot=A(10119746,{rough:1});E(Oe,g.box,ot,0,.18,-2.53,6.1,.18,.06,{s:!1}),E(Oe,g.box,ot,-3.03,.18,0,.06,.18,5,{s:!1}),E(Oe,g.box,ot,3.03,.18,0,.06,.18,5,{s:!1}),E(Oe,g.box,ot,-1.9,.18,2.53,2.4,.18,.06,{s:!1}),E(Oe,g.box,ot,1.9,.18,2.53,2.4,.18,.06,{s:!1}),E(Oe,g.box,A(14266490,{rough:1}),0,1.02,-2.54,6,.06,.04,{s:!1}),E(Oe,g.box,A(14266490,{rough:1}),-3.04,1.02,0,.04,.06,5,{s:!1}),E(Oe,g.box,A(14266490,{rough:1}),3.04,1.02,0,.04,.06,5,{s:!1}),E(Oe,g.box,A(13208162),1.5,1.55,-2.53,.6,.9,.04,{s:!1}),E(Oe,g.box,A(15918799),1.5,1.55,-2.5,.48,.74,.03,{s:!1}),E(Oe,g.sph,A(15231610),1.5,1.45,-2.47,.1,.1,.03,{s:!1}),E(Oe,g.sph,A(15900853),1.62,1.55,-2.47,.07,.07,.03,{s:!1}),E(Oe,g.box,A(7250506),1.5,1.28,-2.47,.26,.16,.03,{s:!1}),E(Oe,g.box,rt,0,2.95,0,6.6,.18,.22,{s:!1}),E(Oe,g.box,rt,0,2.95,-1.2,6.6,.14,.16,{s:!1}),E(Oe,g.box,rt,0,2.95,1.2,6.6,.14,.16,{s:!1}),E(Oe,g.box,Be,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),E(Oe,g.box,Be,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),E(Oe,g.box,A(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),E(Oe,g.box,A(11065584,{emissive:13233407,ei:.7,rough:.2,metal:.05}),-3.04,1.7,-.8,.05,.95,.95,{s:!1}),E(Oe,g.box,A(16774863,{emissive:16771240,ei:.25,rough:.4}),-3.01,1.7,-.8,.04,.82,.82,{s:!1}),E(Oe,g.box,rt,-3.02,1.7,-.8,.1,1.08,.1,{s:!1}),E(Oe,g.box,rt,-3.02,1.7,-.8,.1,.1,1.08,{s:!1}),E(Oe,g.box,rt,-3.02,1.7,-1.28,.12,1.08,.1,{s:!1}),E(Oe,g.box,rt,-3.02,1.7,-.32,.12,1.08,.1,{s:!1}),E(Oe,g.box,rt,-3.02,2.2,-.8,.12,.1,1.08,{s:!1}),E(Oe,g.box,rt,-3.02,1.2,-.8,.12,.1,1.08,{s:!1}),E(Oe,g.box,A(11565642,{rough:1}),-2.92,1.14,-.8,.34,.08,1.2,{s:!1,rec:!0});for(const h of[-1,1]){const _=-.8+h*.24;E(Oe,g.box,A(11035962,{rough:.95}),-2.97,1.7,_,.07,.9,.42,{s:!1}),E(Oe,g.box,A(9392685,{rough:1}),-2.93,1.7,_,.02,.78,.06,{s:!1}),E(Oe,g.box,A(9392685,{rough:1}),-2.93,1.95,_,.02,.06,.3,{s:!1}),E(Oe,g.box,A(9392685,{rough:1}),-2.93,1.45,_,.02,.06,.3,{s:!1})}E(Oe,g.box,A(15902648,{rough:1}),-2.9,1.72,-1.23,.06,1,.22,{s:!1}),E(Oe,g.box,A(15902648,{rough:1}),-2.9,1.72,-.37,.06,1,.22,{s:!1}),E(Oe,g.box,A(15239584,{rough:1}),-2.88,2.18,-.8,.08,.12,1.02,{s:!1}),E(Oe,g.box,A(9067062),-.8,1.85,-2.53,1.1,.8,.06,{s:!1}),E(Oe,g.box,A(12575656),-.8,1.85,-2.5,.92,.62,.04,{s:!1}),E(Oe,g.sph,A(16043866),-.95,1.97,-2.47,.12,.12,.03,{s:!1}),E(Oe,g.box,A(7250506),-.65,1.73,-2.47,.35,.22,.03,{s:!1}),E(Oe,g.box,A(8308978),-.8,1.85,-2.48,.86,.28,.02,{s:!1}),E(Oe,g.box,A(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),E(Oe,g.cyl,A(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),E(Oe,g.sph,A(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),E(Oe,g.sph,A(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const ut=new lt(g.box,A(13204050,{rough:1}));ut.position.set(0,.06,2.2),ut.scale.set(1.2,.04,.7),ut.receiveShadow=!0,Oe.add(ut);const xt=new it;xt.position.set(0,0,2.56),Oe.add(xt),E(xt,g.box,A(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),E(xt,g.box,A(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),E(xt,g.box,A(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),E(xt,g.box,A(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),E(xt,g.box,A(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),E(xt,g.box,A(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),E(xt,g.box,A(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),E(xt,g.sph,A(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const wt=new bm(16769704,0,12);wt.position.set(0,2.6,0),Oe.add(wt),E(Oe,g.sph,A(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const zt=new it;zt.position.set(2.1,0,-1.8),Oe.add(zt),E(zt,g.box,A(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const h of[-1,1])for(const _ of[-1,1])E(zt,g.box,A(8015406,{rough:1}),h*.45,.22,_*.28,.1,.44,.1,{s:!1});E(zt,g.box,A(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),E(zt,g.cyl,A(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const mn={},hc={bed:()=>{const h=new it;return h.position.set(-1.9,0,-1.4),Oe.add(h),E(h,g.box,A(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),E(h,g.box,A(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),E(h,g.box,A(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),E(h,g.box,A(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),E(h,g.box,A(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),h},table:()=>{const h=new it;return h.position.set(.2,0,.1),Oe.add(h),E(h,g.cyl,A(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),E(h,g.cyl,A(10119743),0,.28,0,.1,.56,.1,{s:!1}),E(h,g.sph,A(16773580),0,.68,0,.18,.12,.18,{s:!1}),E(h,g.sph,A(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),E(h,g.sph,A(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),h},lamp:()=>{const h=new it;return h.position.set(2.5,0,.9),Oe.add(h),E(h,g.cyl,A(10119743),0,.55,0,.08,1.1,.08,{s:!1}),E(h,g.cyl,A(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),E(h,g.sph,A(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),h},rug:()=>{const h=new it;return h.position.set(-.2,0,.2),Oe.add(h),E(h,g.cyl,A(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),E(h,g.cyl,A(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),h},kitchen:()=>{const h=new it;return h.position.set(-2.2,0,1.3),Oe.add(h),E(h,g.box,A(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),E(h,g.box,A(14140068),0,.92,0,1.45,.08,.75,{s:!1}),E(h,g.box,A(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),E(h,g.cyl,A(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),E(h,g.box,A(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),h}},sa=()=>{for(const h of Object.keys(Re)){const _=Re[h],T=!!mn[h];_&&!T&&(mn[h]=hc[h]()),!_&&T&&(mn[h].removeFromParent(),delete mn[h])}};sa();const vn=new it;vn.position.set(-12.4,0,-5.6),s.add(vn),E(vn,g.box,A(15918799,{rough:1}),0,1.1,0,3.6,2.2,3),E(vn,g.box,A(14139285,{rough:1}),0,.1,1.55,1.1,.08,.55,{s:!1}),E(vn,g.box,A(8015663,{rough:1}),0,1,1.52,1.05,1.85,.1,{s:!1}),E(vn,g.box,A(11102527,{rough:.95}),0,.95,1.56,.86,1.65,.08,{s:!1}),E(vn,g.sph,A(16765802,{rough:.4}),.3,.95,1.62,.045,.045,.045,{s:!1}),E(vn,g.box,A(8015663),-1.05,1.25,1.52,.1,.85,.1,{s:!1}),E(vn,g.box,A(8015663),1.05,1.25,1.52,.1,.85,.1,{s:!1}),E(vn,g.box,A(16774064,{emissive:16768901,ei:.9}),1.15,1.35,0,.06,.6,.6,{s:!1}),E(vn,g.box,A(8015663),1.15,1.35,0,.1,.68,.08,{s:!1}),E(vn,g.box,A(8015663),1.15,1.35,0,.1,.08,.68,{s:!1}),E(vn,g.box,A(16774064,{emissive:16768901,ei:.7}),-1.15,1.35,0,.06,.55,.55,{s:!1}),E(vn,g.box,A(8015663),-1.15,1.35,0,.1,.62,.08,{s:!1}),E(vn,g.box,A(8015663),-1.15,1.35,0,.1,.08,.62,{s:!1}),E(vn,g.box,A(5212794,{rough:1}),-.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,.42]}),E(vn,g.box,A(5212794,{rough:1}),.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,-.42]}),E(vn,g.box,A(8015663),0,2.98,0,.14,.14,3.7,{s:!1}),E(vn,g.cyl,A(9067062),1.9,.7,1.2,.06,1.4,.06,{s:!1}),E(vn,g.box,A(16181192),1.9,1.45,1.2,1.2,.7,.08,{s:!1}),E(vn,g.box,A(13208162),1.9,1.45,1.16,1.32,.82,.04,{s:!1}),E(vn,g.cyl,A(14603974),0,3.2,0,.03,.8,.03,{s:!1}),E(vn,g.box,A(16767050,{rough:.8}),.28,3.45,0,.55,.32,.04,{s:!1}),G.push({x1:-12.4-1.8,x2:-12.4+1.8,z1:-5.6-1.6,z2:-5.6+1.6}),E(s,g.cyl,A(16181192,{rough:1}),-10.6,.03,-3.8,.9,.06,.9,{s:!1}),E(s,g.cyl,A(5212794,{rough:1}),-10.6,.04,-3.8,.72,.06,.72,{s:!1}),E(s,g.cyl,A(9067062),-10.1,.9,-3.3,.06,1.8,.06,{s:!1}),E(s,g.box,A(16773320),-8.9,1.75,-3.3,1.1,.7,.08,{s:!1}),E(s,g.box,A(5212794),-8.9,1.75,-3.34,1.2,.8,.04,{s:!1});const Wl=()=>{const h=new it;s.add(h);const _=A(15909775),T=A(5214155),V=A(6968898),Z=A(15190378),J=A(7029800),ue=A(2761504),Pe=[],De=[];for(const ve of[-1,1]){const qe=new it;qe.position.set(ve*.1,.45,0),h.add(qe),E(qe,g.box,V,0,-.16,0,.14,.34,.16),E(qe,g.box,J,0,-.36,.03,.16,.12,.22,{s:!1}),Pe.push(qe)}const Ve=new it;h.add(Ve),E(Ve,g.box,T,0,.68,0,.4,.4,.28),E(Ve,g.box,V,0,.5,0,.42,.12,.3);for(const ve of[-1,1]){const qe=new it;qe.position.set(ve*.28,.8,0),Ve.add(qe),E(qe,g.box,T,0,-.11,0,.12,.24,.14),E(qe,g.sph,_,0,-.27,0,.07,.07,.07,{s:!1}),De.push(qe)}const Ke=new it;Ke.position.set(0,.95,0),Ve.add(Ke),E(Ke,g.sph,_,0,.1,0,.2,.2,.18),E(Ke,g.cyl,Z,0,.24,0,.34,.04,.34),E(Ke,g.cyl,Z,0,.34,0,.18,.16,.18);for(const ve of[-1,1])E(Ke,g.sph,ue,ve*.07,.13,.16,.025,.03,.02,{s:!1});return h.visible=!1,{group:h,legs:Pe,arms:De,head:Ke}},Tr=()=>{for(;fa.length<Jn.length;)fa.push(Wl());for(let h=0;h<fa.length;h++)fa[h].group.visible=h<Jn.length},Xl=()=>{if(Jn.length>=Jr){Rt.error(),Dt("Ya tienes el máximo de empleados (2)",1.6);return}if(nn<Qr){Rt.error(),gs=.5,Dt(`Te faltan ${Qr-nn} 🪙 para contratar`,1.6);return}zs(-Qr);const h={x:-10+Jn.length*.8,z:-3,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ht(.5,1.5),tx:-9.2,tz:-2.6,cd:0};Jn.push(h),Tr(),tn(new O(h.x,1.8,h.z),"👷 ¡Contratado!","#ffe36e",22),On(new O(h.x,1,h.z),[16767050,9425770,16777215],14,3),_s(),Rt.goal(),kn()},Wt=ie("👷"),sn=[],Ni=A(6963750,{rough:1}),dc=A(16777215,{map:je,rough:1}),Fm=[Ni,Ni,dc,Ni,Ni,Ni],pc=A(16773258,{emissive:16767050,ei:.9,rough:.6});for(let h=0;h<3;h++)for(let _=0;_<4;_++){const T=.6+(_-1.5)*1.85,V=1.15+(h-1)*1.85,Z=new it;Z.position.set(T,0,V),s.add(Z);const J=new lt(g.box,Fm);J.position.set(0,.08,0),J.scale.set(1.35,.16,1.35),J.receiveShadow=!0,Z.add(J);const ue=A(11039812);E(Z,g.box,ue,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),E(Z,g.box,ue,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),E(Z,g.box,ue,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),E(Z,g.box,ue,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Pe=new Rn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),De=new lt(g.ring,Pe);De.rotation.x=-Math.PI/2,De.position.y=.19,De.visible=!1,Z.add(De);const Ve=new Rn({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),Ke=new lt(g.sph,Ve);Ke.scale.set(.1,.15,.1),Ke.position.set(0,.25,0),Ke&&(Ke.visible=!1),Z.add(Ke);const ve=new it;ve.visible=!1,Z.add(ve),E(ve,g.box,pc,0,.2,.75,1.6,.05,.06,{s:!1}),E(ve,g.box,pc,0,.2,-.75,1.6,.05,.06,{s:!1}),E(ve,g.box,pc,.75,.2,0,.06,.05,1.44,{s:!1}),E(ve,g.box,pc,-.75,.2,0,.06,.05,1.44,{s:!1}),sn.push({x:T,z:V,col:_,row:h,group:Z,state:"empty",watered:!1,crop:dr[0],stage:0,t:0,pop:1,cropGroup:null,glow:De,glowMat:Pe,waterDrop:Ke,sparkleT:ht(.4,1.4),frame:ve})}const Wh=new Map,zm=(h,_)=>{const T=h+_,V=Wh.get(T);if(V)return V.clone();const Z=new it;if(h==="wheat")for(let J=0;J<8;J++){const ue=J/8*rs+J%2*.3,Pe=J===0?0:.34+J%3*.07,De=Math.cos(ue)*Pe,Ve=Math.sin(ue)*Pe,Ke=_===0?.18:_===1?.42:.64;E(Z,g.cyl,A(_===2?14659131:_===0?9425770:6271050),De,Ke/2,Ve,.026,Ke,.026,{s:!1}),_>=1&&E(Z,g.cone,A(_===2?15581519:7322965),De+.07,Ke*.55,Ve,.04,.2,.04,{s:!1,r:[0,0,-.7]}),_===2&&E(Z,g.sph,A(15779407),De,Ke+.05,Ve,.06,.13,.06,{s:!1})}else if(h==="carrot"){const J=_===0?3:_===1?5:7,ue=_===0?.15:_===1?.3:.44;for(let Pe=0;Pe<J;Pe++){const De=Pe/J*rs+.4,Ve=Pe===0?0:.08;E(Z,g.cone,A(_===2?4168252:_===1?6008906:9425770),Math.cos(De)*Ve,ue/2,Math.sin(De)*Ve,.055,ue,.055,{s:!1,r:[Math.sin(De)*.5,0,-Math.cos(De)*.5]})}_===2&&E(Z,g.sph,A(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(h==="pumpkin")if(_===0)E(Z,g.sph,A(7317578),0,.08,0,.2,.08,.2,{s:!1}),E(Z,g.cone,A(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),E(Z,g.cone,A(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(_===1){E(Z,g.sph,A(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let J=0;J<5;J++){const ue=J/5*Math.PI*2;E(Z,g.sph,A(15374895),Math.cos(ue)*.1,.28,Math.sin(ue)*.1,.16,.16,.16,{s:!1})}E(Z,g.sph,A(15904069),0,.32,0,.16,.14,.16,{s:!1}),E(Z,g.cyl,A(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let J=0;J<8;J++){const ue=J/8*Math.PI*2,Pe=J%2===0?15763997:15105302;E(Z,g.sph,A(Pe),Math.cos(ue)*.16,.33,Math.sin(ue)*.16,.2,.28,.2,{s:!1})}E(Z,g.sph,A(16095786),0,.36,0,.2,.24,.2,{s:!1}),E(Z,g.sph,A(14249746),0,.18,0,.28,.1,.28,{s:!1}),E(Z,g.cyl,A(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),E(Z,g.cyl,A(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),E(Z,g.sph,A(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),E(Z,g.sph,A(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),E(Z,g.cyl,A(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(h==="melon")if(_===0)E(Z,g.sph,A(7317578),0,.08,0,.2,.08,.2,{s:!1}),E(Z,g.cone,A(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),E(Z,g.cone,A(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(_===1){E(Z,g.sph,A(7250506),0,.14,0,.38,.16,.38,{s:!1}),E(Z,g.sph,A(8832095),0,.3,0,.24,.2,.3,{s:!1}),E(Z,g.sph,A(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let J=0;J<3;J++){const ue=J/3*Math.PI*2;E(Z,g.box,A(5214008),Math.cos(ue)*.1,.31,Math.sin(ue)*.12,.03,.28,.18,{s:!1,r:[0,-ue,0]})}}else{E(Z,g.sph,A(6267462),0,.3,0,.46,.3,.56,{s:!1}),E(Z,g.sph,A(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),E(Z,g.sph,A(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let J=0;J<6;J++){const ue=J/6*Math.PI*2;E(Z,g.box,A(3108650),Math.cos(ue)*.2,.3,Math.sin(ue)*.26,.05,.46,.36,{s:!1,r:[0,-ue,0]})}E(Z,g.sph,A(14543016),0,.12,.34,.16,.08,.12,{s:!1}),E(Z,g.cyl,A(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),E(Z,g.sph,A(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),E(Z,g.sph,A(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const J=_===1?.19:.24;if(_===0)for(let ue=0;ue<3;ue++){const Pe=ue*2.1;E(Z,g.sph,A(9425770),Math.cos(Pe)*.09,.07,Math.sin(Pe)*.09,.07,.06,.07,{s:!1})}else{for(let ue=0;ue<4;ue++){const Pe=ue*1.57+.5;E(Z,g.puff,A(4165436),Math.cos(Pe)*.2,.13,Math.sin(Pe)*.2,J,J*.72,J,{s:!1})}E(Z,g.puff,A(5087302),0,.17,0,J,J*.7,J,{s:!1});for(let ue=0;ue<3;ue++){const Pe=ue*2.1+1;E(Z,g.sph,A(16777215),Math.cos(Pe)*.3,.3,Math.sin(Pe)*.3,.045,.04,.045,{s:!1})}if(_===2)for(let ue=0;ue<6;ue++){const Pe=ue*1.05;E(Z,g.sph,A(14826299),Math.cos(Pe)*.27,.17,Math.sin(Pe)*.27,.08,.085,.08,{s:!1})}}}return Wh.set(T,Z),Z.clone()},ql=(h,_)=>{h.cropGroup&&h.cropGroup.removeFromParent();const T=zm(h.crop.id,_);T.position.set(0,.16,0),T.scale.setScalar(.01),h.group.add(T),h.cropGroup=T,h.pop=0},Ki=new it;Ki.position.set(4.85,0,-1.35),s.add(Ki),E(Ki,g.cyl,A(10119743),0,.95,0,.07,1.9,.07),E(Ki,g.box,A(10119743),0,1.35,0,1.25,.08,.08),E(Ki,g.box,A(14046783),0,1.18,.02,.62,.5,.26),E(Ki,g.box,A(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),E(Ki,g.sph,A(14858359),0,1.64,0,.22,.23,.22),E(Ki,g.cyl,A(15780186),0,1.84,0,.38,.04,.38),E(Ki,g.cone,A(15780186),0,1.98,0,.22,.28,.22);for(const h of[-1,1])E(Ki,g.cone,A(15780186),h*.66,1.3,0,.08,.24,.08,{r:[0,0,h*Math.PI/2],s:!1}),E(Ki,g.sph,A(2761504),h*.07,1.67,.2,.026,.03,.02,{s:!1});me.push({x:4.85,z:-1.35,r:.3});const wi=[{id:0,name:"Corral principal",x1:6.4,x2:12.6,z1:-3.3,z2:4,gateX:9.6,gateZ:4.2,cost:0,built:!0},{id:1,name:"Corral norte",x1:6.4,x2:12.6,z1:-8.8,z2:-4.2,gateX:9.5,gateZ:-4,cost:80,built:!1},{id:2,name:"Corral oeste",x1:-1.5,x2:4.5,z1:-8.8,z2:-4.8,gateX:1.5,gateZ:-4.6,cost:120,built:!1}],Ds=h=>wi.find(_=>_.id===h)??wi[0],mc=h=>bn.filter(_=>_.penId===h),gc=h=>h===0?10:6;let xc=()=>{};const vc=A(11565637),Xh=A(13209430),ra=(h,_,T,V)=>{const Z=Math.hypot(T-h,V-_),J=Math.max(1,Math.round(Z/1.15));for(let Ve=0;Ve<=J;Ve++){const Ke=Ve/J;E(s,g.box,vc,h+(T-h)*Ke,.5,_+(V-_)*Ke,.17,1,.17)}const ue=(h+T)/2,Pe=(_+V)/2,De=Math.atan2(T-h,V-_);for(const Ve of[.38,.74])E(s,g.box,Xh,ue,Ve,Pe,.09,.12,Z,{r:[0,De,0]})};ra(6.4,-3.3,12.6,-3.3),ra(12.6,-3.3,12.6,4),ra(6.4,-3.3,6.4,4),ra(6.4,4,8.6,4),ra(10.6,4,12.6,4);for(const h of[8.6,10.6])E(s,g.box,A(10119224),h,.72,4,.24,1.44,.24),E(s,g.sph,vc,h,1.52,4,.17,.13,.17,{s:!1});G.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const qh=new Map,Om=h=>{if(qh.has(h.id))return;const _=new it;s.add(_),qh.set(h.id,_);const T=(J,ue,Pe,De)=>{const Ve=Math.hypot(Pe-J,De-ue),Ke=Math.max(1,Math.round(Ve/1.15));for(let Ie=0;Ie<=Ke;Ie++){const ze=Ie/Ke;E(_,g.box,vc,J+(Pe-J)*ze,.5,ue+(De-ue)*ze,.17,1,.17)}const ve=(J+Pe)/2,qe=(ue+De)/2,He=Math.atan2(Pe-J,De-ue);for(const Ie of[.38,.74])E(_,g.box,Xh,ve,Ie,qe,.09,.12,Ve,{r:[0,He,0]})};T(h.x1,h.z1,h.x2,h.z1),T(h.x2,h.z1,h.x2,h.z2),T(h.x1,h.z1,h.x1,h.z2);const V=h.gateX-1,Z=h.gateX+1;T(h.x1,h.z2,V,h.z2),T(Z,h.z2,h.x2,h.z2);for(const J of[V,Z])E(_,g.box,A(10119224),J,.72,h.z2,.24,1.44,.24),E(_,g.sph,vc,J,1.52,h.z2,.17,.13,.17,{s:!1});E(_,g.cyl,A(9067062),h.gateX+1.8,.5,h.z2+.25,.05,1,.05,{s:!1}),E(_,g.box,A(16181192),h.gateX+1.8,1,h.z2+.25,.9,.5,.06,{s:!1}),E(_,g.box,A(13208162),h.gateX+1.8,1,h.z2+.22,1,.6,.04,{s:!1}),G.push({x1:h.x1-.1,x2:h.x1+.1,z1:h.z1,z2:h.z2}),G.push({x1:h.x2-.1,x2:h.x2+.1,z1:h.z1,z2:h.z2}),G.push({x1:h.x1,x2:h.x2,z1:h.z1-.1,z2:h.z1+.1}),G.push({x1:h.x1,x2:h.gateX-1,z1:h.z2-.1,z2:h.z2+.1}),G.push({x1:h.gateX+1,x2:h.x2,z1:h.z2-.1,z2:h.z2+.1})},Bm=()=>{for(const h of wi)h.built&&h.id!==0&&Om(h)},Yl=new Map,Hm=h=>{if(Yl.has(h.id)||h.built||h.id===0)return;const _=new it;_.position.set(h.gateX,0,h.z2+.3),s.add(_),Yl.set(h.id,_),E(_,g.cyl,A(9067062),0,.6,0,.06,1.2,.06,{s:!1}),E(_,g.box,A(16773320),0,1.2,0,1.1,.65,.08,{s:!1}),E(_,g.box,A(13208162),0,1.2,-.04,1.2,.75,.04,{s:!1})};for(const h of wi)Hm(h);xc=()=>{Bm();for(const h of wi){const _=Yl.get(h.id);_&&(_.visible=!h.built)}},xc();const er=new it;er.position.set(7.7,0,-2.15),s.add(er),E(er,g.box,A(13587264),0,.62,0,1.9,1.24,1.55),E(er,g.box,A(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),E(er,g.box,A(7028516),0,.4,.79,.5,.62,.06,{s:!1}),E(er,g.box,A(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),E(er,g.box,A(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),E(er,g.box,A(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const yc=A(15253850,{rough:1});E(s,g.cyl,yc,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),E(s,g.cyl,yc,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const us=new it;us.position.set(7.75,0,2.65),s.add(us);const oa=A(10119743);for(const h of[-.6,.6])E(us,g.box,A(9067060),h,.18,0,.12,.36,.5);E(us,g.box,oa,0,.36,0,1.55,.14,.62),E(us,g.box,oa,0,.52,.28,1.55,.3,.07),E(us,g.box,oa,0,.52,-.28,1.55,.3,.07),E(us,g.box,oa,.76,.52,0,.07,.3,.56),E(us,g.box,oa,-.76,.52,0,.07,.3,.56),E(us,g.box,A(7030054),0,.43,0,1.42,.06,.5,{s:!1});const Ar=new it;Ar.position.set(0,.48,0),us.add(Ar),E(Ar,g.sph,yc,-.35,.04,0,.32,.18,.24,{s:!1}),E(Ar,g.sph,yc,.12,.06,.04,.36,.2,.26,{s:!1}),E(Ar,g.sph,A(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const Gn=new it;Gn.position.set(-2.6,0,-5.5),s.add(Gn);const Yh=Ue(128,128,h=>{h.fillStyle="#9a968f",h.fillRect(0,0,128,128);for(let _=0;_<128;_+=20)for(let T=_%40?0:10;T<128;T+=24)h.fillStyle="rgba(70,70,70,0.18)",h.fillRect(T,_,22,18),h.strokeStyle="rgba(50,50,50,0.18)",h.strokeRect(T,_,22,18);for(let _=0;_<260;_++)h.fillStyle="rgba(255,255,255,"+Math.random()*.06+")",h.fillRect(Math.random()*128,Math.random()*128,2,2)},2,1),tr=Ue(128,128,h=>{h.fillStyle="#9a6a45",h.fillRect(0,0,128,128);for(let _=0;_<128;_+=16)h.fillStyle="rgba(70,40,20,0.18)",h.fillRect(0,_,128,2);for(let _=0;_<128;_+=18)h.fillStyle="rgba(55,30,15,0.22)",h.fillRect(_,0,3,128)},2,1);E(Gn,g.cyl,A(10986395,{rough:1,map:Yh}),0,.35,0,.95,.7,.95),E(Gn,g.cyl,A(9407106,{rough:1,map:Yh}),0,.74,0,1.02,.14,1.02),E(Gn,g.cyl,A(6249045,{rough:1}),0,.45,0,.72,.75,.72,{s:!1});const jh=E(Gn,g.cyl,A(4892632,{rough:.2,metal:.1,emissive:1924998,ei:.25}),0,.45,0,.66,.5,.66,{s:!1});E(Gn,g.box,A(9067062,{rough:.95,map:tr}),-.72,1.25,0,.14,1.2,.14,{s:!1}),E(Gn,g.box,A(9067062,{rough:.95,map:tr}),.72,1.25,0,.14,1.2,.14,{s:!1}),E(Gn,g.box,A(8015663,{rough:.95,map:tr}),0,1.86,0,1.8,.12,.18,{s:!1}),E(Gn,g.box,A(9132602,{rough:.95,map:tr}),-.55,2.02,0,1.2,.08,1.15,{s:!1,r:[0,0,.45]}),E(Gn,g.box,A(9132602,{rough:.95,map:tr}),.55,2.02,0,1.2,.08,1.15,{s:!1,r:[0,0,-.45]}),E(Gn,g.box,A(7292200,{rough:.95,map:tr}),0,2.2,0,.16,.08,1.2,{s:!1}),E(Gn,g.cyl,A(8028038,{rough:.5,metal:.4}),0,1.55,0,.04,.7,.04,{s:!1}),E(Gn,g.cyl,A(10119749,{rough:.9,map:tr}),0,1.55,0,.18,.42,.18,{s:!1,r:[0,0,Math.PI/2]}),E(Gn,g.cyl,A(8028038,{rough:.45,metal:.5}),0,1.2,0,.03,.45,.03,{s:!1}),E(Gn,g.cyl,A(9067062,{rough:.9,map:tr}),0,.95,0,.16,.18,.16,{s:!1}),E(Gn,g.cyl,A(7292200,{rough:.9}),0,1.05,0,.17,.03,.17,{s:!1}),E(Gn,g.box,A(5921365),.98,.75,0,.06,.7,.16,{s:!1});const $h=E(Gn,g.box,A(8378367,{emissive:5227519,ei:.5}),.99,.42,0,.05,.06,.12,{s:!1});G.push({x1:-3.7,x2:-1.5,z1:-6.6,z2:-4.4});const Kh=ie("💧");E(s,g.box,A(10189399,{rough:1}),-13,.025,-3.8,2.6,.05,14,{s:!1,rec:!0}),E(s,g.box,A(11569762,{rough:1}),-13,.03,-3.8,2,.05,13.5,{s:!1,rec:!0});for(let h=-10.2;h<=2.8;h+=1.4)E(s,g.box,A(9070664,{rough:1}),-13,.035,h,.5,.02,.25,{s:!1});const Nn=new it;Nn.position.set(-12.9,0,-.5),Nn.rotation.y=Math.PI,s.add(Nn);const Zh=A(13191738,{rough:.7}),_c=A(6961706,{rough:.8}),Vm=A(14145490,{rough:.35,metal:.3}),jl=A(12576511,{rough:.1,metal:.2,emissive:8374271,ei:.15});E(Nn,g.box,A(9067066,{rough:.9}),0,.72,-.9,1.8,.16,2.2),E(Nn,g.box,_c,0,1.05,-1.95,1.8,.7,.1),E(Nn,g.box,_c,-.86,1.05,-.9,.08,.7,2.1),E(Nn,g.box,_c,.86,1.05,-.9,.08,.7,2.1),E(Nn,g.box,_c,0,1.05,.15,1.8,.7,.1),E(Nn,g.box,Zh,0,.95,.95,1.7,1.1,1.3),E(Nn,g.box,Zh,0,1.55,.75,1.62,.55,1),E(Nn,g.box,jl,0,1.58,1.18,1.35,.42,.08,{s:!1}),E(Nn,g.box,jl,-.82,1.55,.72,.06,.38,.7,{s:!1}),E(Nn,g.box,jl,.82,1.55,.72,.06,.38,.7,{s:!1}),E(Nn,g.box,Vm,0,.58,1.62,1.75,.22,.12),E(Nn,g.box,A(16773800,{emissive:16773280,ei:.8}),-.6,.62,1.69,.28,.16,.06,{s:!1}),E(Nn,g.box,A(16773800,{emissive:16773280,ei:.8}),.6,.62,1.69,.28,.16,.06,{s:!1}),E(Nn,g.box,A(16738906,{emissive:16730682,ei:.5}),-.65,.78,-1.98,.25,.12,.05,{s:!1}),E(Nn,g.box,A(16738906,{emissive:16730682,ei:.5}),.65,.78,-1.98,.25,.12,.05,{s:!1});for(const h of[-1,1])for(const _ of[1.05,-1.35])E(Nn,g.cyl,A(3092271,{rough:.9}),h*.92,.34,_,.34,.22,.34,{r:[0,0,Math.PI/2],s:!1}),E(Nn,g.cyl,A(12434872,{rough:.4,metal:.4}),h*.93,.34,_,.16,.24,.16,{r:[0,0,Math.PI/2],s:!1});const $l=new it;$l.position.set(0,.82,-.85),Nn.add($l);const Kl=[],Jh=[15909198,15895115,15231594,10474346,8376486];for(let h=0;h<10;h++){const _=Math.floor(h/5),T=h%5,V=new lt(g.box,A(Jh[h%Jh.length],{rough:.9}));V.position.set(-.56+T*.28,_*.28,-.35+_*.25),V.scale.set(.24,.22,.24),V.castShadow=!0,V.visible=!1,$l.add(V),Kl.push(V)}const Zl=()=>{const h=lf();for(let _=0;_<Kl.length;_++)Kl[_].visible=_<Math.min(10,h)},Qh=ie("🚚");E(s,g.cyl,A(9067062),-11.8,.7,-2.3,.06,1.4,.06,{s:!1}),E(s,g.box,A(16181192),-11.8,1.45,-2.3,1.2,.7,.08,{s:!1}),E(s,g.box,A(13208162),-11.8,1.45,-2.34,1.32,.82,.04,{s:!1});const Gm=(()=>{const h=document.createElement("canvas");h.width=256,h.height=128;const _=h.getContext("2d");_.fillStyle="#f6e7c8",_.fillRect(0,0,256,128),_.strokeStyle="#c98a62",_.lineWidth=10,_.strokeRect(8,8,240,112),_.fillStyle="#7a4a2a",_.font="bold 52px Georgia, serif",_.textAlign="center",_.textBaseline="middle",_.fillText("VENTA",128,52),_.fillStyle="#8a6a45",_.font="24px Georgia, serif",_.fillText("frutas y verduras",128,92);const T=new Tl(h);return T.colorSpace=An,T})(),bc=new lt(g.plane,A(16777215,{map:Gm,rough:.9}));bc.position.set(-11.76,1.45,-2.3),bc.rotation.y=Math.PI/2,bc.scale.set(1.15,.62,1),s.add(bc),E(s,g.box,A(13146722,{rough:.95}),-11.4,.22,1.2,.5,.44,.5,{s:!1}),E(s,g.box,A(12093266,{rough:.95}),-11.4,.58,1.2,.42,.34,.42,{s:!1,r:[0,.2,0]}),E(s,g.box,A(13806194,{rough:.95}),-10.9,.18,1.7,.4,.36,.4,{s:!1,r:[0,-.15,0]});const Zi=new it;Zi.position.set(5.2,0,.8),Zi.rotation.y=-.5,s.add(Zi),E(Zi,g.box,A(10512959),0,.42,0,.9,.18,.55),E(Zi,g.box,A(9263669),0,.58,-.24,.9,.22,.08),E(Zi,g.box,A(9263669),0,.58,.24,.9,.22,.08),E(Zi,g.box,A(9263669),-.42,.58,0,.08,.22,.48),E(Zi,g.cyl,A(5916210),0,.52,.55,.04,.7,.04,{r:[Math.PI/2,0,0]}),E(Zi,g.cyl,A(8020800),0,.52,.88,.06,.12,.06,{r:[Math.PI/2,0,0]});for(const h of[-1,1])E(Zi,g.cyl,A(4143669),h*.46,.2,0,.2,.1,.2,{r:[0,0,Math.PI/2],s:!1});for(const h of[-1,1])E(Zi,g.cyl,A(12101770),h*.47,.2,0,.08,.12,.08,{r:[0,0,Math.PI/2],s:!1});me.push({x:5.2,z:.8,r:.55}),G.push({x1:-13.9,x2:-12,z1:-2.4,z2:1.4});const jr="./art/",Wm={farmer:jr+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:jr+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:jr+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:jr+"chicken/3d_1782483095223.glb",dog:jr+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:jr+"pig/3d_1781346002611.glb"},aa={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},Xm=new Rm,ed=new Map,Jl=h=>{let _=ed.get(h);return _||(_=Xm.loadAsync(Wm[h]).then(T=>T.scene).catch(T=>(console.warn("[farm] no se pudo cargar",h,T),null)),ed.set(h,_)),_},Ql=(h,_)=>{if(h.traverse(Pe=>{Pe.isMesh&&(Pe.castShadow=!0,Pe.receiveShadow=!0)}),_.trimY!==void 0){const Pe=_.trimY;h.traverse(De=>{const Ve=De;if(!Ve.isMesh)return;const Ke=Ve.geometry.getAttribute("position"),ve=Ve.geometry.getIndex();if(!Ke||!ve)return;const qe=[];for(let He=0;He<ve.count;He+=3){const Ie=ve.getX(He),ze=ve.getX(He+1),Ye=ve.getX(He+2);Ke.getY(Ie)<Pe&&Ke.getY(ze)<Pe&&Ke.getY(Ye)<Pe||qe.push(Ie,ze,Ye)}Ve.geometry.setIndex(qe),Ve.geometry.computeBoundingBox(),Ve.geometry.computeBoundingSphere()})}const T=new it;T.add(h),h.rotation.set(_.rotX??0,_.yaw??0,0),T.updateMatrixWorld(!0);let V=new Hn().setFromObject(T);const Z=V.getSize(new O),J=_.h?_.h/Z.y:_.len?_.len/Z.z:_.w?_.w/Z.x:1;h.scale.setScalar(J),T.updateMatrixWorld(!0),V=new Hn().setFromObject(T);const ue=V.getCenter(new O);return h.position.x-=ue.x,h.position.z-=ue.z,h.position.y-=V.min.y,T},ef=(h,_)=>Ql(h.clone(!0),_),td=(h,_)=>{const T=new an;for(const V of Object.keys(h.attributes))T.setAttribute(V,h.getAttribute(V));return T.setIndex(_),T.computeBoundingBox(),T.computeBoundingSphere(),T},qm=h=>{const _=gt=>{if(gt.isMesh)return gt;for(const Lt of gt.children){const mt=_(Lt);if(mt)return mt}return null},T=_(h);if(!T)return null;const V=T.geometry,Z=V.getAttribute("position"),J=V.getIndex();if(!Z||!J)return null;const ue=[[],[],[],[],[],[]];for(let gt=0;gt<J.count;gt+=3){const Lt=J.getX(gt),mt=J.getX(gt+1),Vt=J.getX(gt+2),Mn=(Z.getX(Lt)+Z.getX(mt)+Z.getX(Vt))/3,Ut=(Z.getY(Lt)+Z.getY(mt)+Z.getY(Vt))/3;let ui=0;Ut>.335?ui=1:Math.abs(Mn)>.29&&Ut>-.2&&Ut<.35?ui=Mn>0?2:3:Ut<-.44&&(ui=Mn>=0?4:5),ue[ui].push(Lt,mt,Vt)}const Pe=T.material,De=new it,Ve=new it;Ve.position.set(0,-.44,0),De.add(Ve);const Ke=new lt(td(V,ue[0]),Pe);Ke.position.set(0,.44,0),Ve.add(Ke);const ve=(gt,Lt,mt,Vt)=>{const Mn=new it;Mn.position.set(Lt,mt+.44,Vt);const Ut=new lt(td(V,gt),Pe);return Ut.position.set(-Lt,-(mt+.44),-Vt),Mn.add(Ut),Ve.add(Mn),Mn},qe=ve(ue[1],0,.335,0),He=ve(ue[2],.29,.115,0),Ie=ve(ue[3],-.29,.115,0),ze=ve(ue[4],.115,-.44,0),Ye=ve(ue[5],-.115,-.44,0);return He.rotation.z=-1.2,Ie.rotation.z=1.2,{root:De,rig:{hips:Ve,head:qe,armL:He,armR:Ie,legL:ze,legR:Ye}}},Ym=h=>{const _=qe=>{if(qe.isMesh)return qe;for(const He of qe.children){const Ie=_(He);if(Ie)return Ie}return null},T=_(h);if(!T)return null;const V=T.geometry,Z=V.getAttribute("position"),J=V.getIndex();if(!Z||!J)return null;const ue=[[],[],[],[],[]];for(let qe=0;qe<J.count;qe+=3){const He=J.getX(qe),Ie=J.getX(qe+1),ze=J.getX(qe+2),Ye=Z.getY(He),gt=Z.getY(Ie),Lt=Z.getY(ze);if(Ye<-.38&&gt<-.38&&Lt<-.38)continue;const mt=(Z.getX(He)+Z.getX(Ie)+Z.getX(ze))/3,Vt=(Ye+gt+Lt)/3,Mn=(Z.getZ(He)+Z.getZ(Ie)+Z.getZ(ze))/3;let Ut=0;Vt<-.17&&Mn>.055&&Mn<.34?Ut=mt<0?1:2:Vt<-.2&&Mn<-.235&&Mn>-.46&&(Ut=mt<0?3:4),ue[Ut].push(He,Ie,ze)}const Pe=qe=>{const He=new an;for(const Ie of Object.keys(V.attributes))He.setAttribute(Ie,V.getAttribute(Ie));return He.setIndex(qe),He.computeBoundingBox(),He.computeBoundingSphere(),He},De=T.material,Ve=new it;Ve.add(new lt(Pe(ue[0]),De));const Ke=[],ve=new O;for(let qe=1;qe<=4;qe++){const He=new Hn;for(const gt of ue[qe])He.expandByPoint(ve.fromBufferAttribute(Z,gt));const Ie=He.getCenter(new O),ze=new it;ze.position.set(Ie.x,-.11,Ie.z);const Ye=new lt(Pe(ue[qe]),De);Ye.position.set(-ze.position.x,-ze.position.y,-ze.position.z),ze.add(Ye),Ve.add(ze),Ke.push(ze)}return{root:Ve,legs:Ke}},Mc=h=>{Jl(h.kind).then(_=>{if(!_||xa)return;let T=null;if(h.kind==="cow"){const V=Ym(_);V&&(T=Ql(V.root,{len:aa.cow.len}),h.legs=V.legs)}T||(T=ef(_,aa[h.kind]));for(const V of h.group.children)V.visible=!1;h.group.add(T),h.glb=T})},bn=[],wc=(h,_,T,V,Z=0,J=!1,ue=1,Pe=ht(20,40))=>{const De=new it,Ve=A(16775920),Ke=A(15787216),ve=A(14698554),qe=A(15899182),He=A(2761504);E(De,g.sph,Ve,0,.3,0,.2,.2,.26);for(const Ye of[-1,1])E(De,g.sph,Ke,Ye*.17,.31,-.02,.07,.11,.14,{s:!1});for(let Ye=0;Ye<3;Ye++)E(De,g.cone,Ye===1?Ke:Ve,(Ye-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+Ye*.1,0,(Ye-1)*.35]});const Ie=new it;Ie.position.set(0,.46,.15),De.add(Ie),E(Ie,g.sph,Ve,0,.06,.04,.13,.13,.13),E(Ie,g.sph,ve,0,.19,.02,.055,.07,.09,{s:!1}),E(Ie,g.sph,ve,0,-.04,.1,.035,.055,.035,{s:!1}),E(Ie,g.cone,qe,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const Ye of[-1,1])E(Ie,g.sph,He,Ye*.085,.09,.085,.024,.024,.024,{s:!1});for(const Ye of[-1,1])E(De,g.cyl,qe,Ye*.07,.08,.02,.018,.16,.018,{s:!1});De.position.set(h,0,_),s.add(De);const ze={kind:"chicken",group:De,glb:null,legs:null,gait:0,head:Ie,tail:null,fluff:null,x:h,z:_,yaw:ht(0,rs),tx:h,tz:_,hasTarget:!1,wait:ht(.4,1.8),phase:ht(0,5),speed:1.15,timer:T,slot:V,eat:0,bubble:null,penId:Z,baby:J,grow:ue,breedCd:Pe};return bn.push(ze),Mc(ze),ze},tf=(h,_,T,V,Z=0,J=!1,ue=1,Pe=ht(25,45))=>{const De=new it,Ve=A(16249315,{rough:1,flat:!0}),Ke=A(4207919),ve=A(15781311,{rough:1}),qe=A(1906452);E(De,g.sph,ve,0,.5,0,.24,.2,.3,{s:!1});const He=new it;De.add(He),E(He,g.puff,Ve,0,.55,0,.34,.3,.42),E(He,g.puff,Ve,.2,.58,.1,.2,.2,.24,{s:!1}),E(He,g.puff,Ve,-.2,.58,.08,.2,.2,.24,{s:!1}),E(He,g.puff,Ve,.16,.6,-.2,.2,.2,.22,{s:!1}),E(He,g.puff,Ve,-.16,.62,-.2,.2,.2,.22,{s:!1}),E(He,g.puff,Ve,0,.78,-.02,.22,.18,.26,{s:!1});const Ie=new it;Ie.position.set(0,.64,.38),De.add(Ie),E(Ie,g.sph,Ke,0,0,.05,.15,.16,.17),E(Ie,g.puff,Ve,0,.14,0,.11,.09,.11,{s:!1});for(const Ye of[-1,1])E(Ie,g.sph,Ke,Ye*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,Ye*.5]}),E(Ie,g.sph,A(16777215),Ye*.07,.04,.2,.028,.032,.02,{s:!1}),E(Ie,g.sph,qe,Ye*.07,.04,.215,.016,.02,.012,{s:!1});for(const Ye of[-1,1])for(const gt of[-1,1])E(De,g.cyl,Ke,Ye*.15,.15,gt*.2,.055,.3,.055,{s:!1});De.position.set(h,0,_),s.add(De);const ze={kind:"sheep",group:De,glb:null,legs:null,gait:0,head:Ie,tail:null,fluff:He,x:h,z:_,yaw:ht(0,rs),tx:h,tz:_,hasTarget:!1,wait:ht(.6,2),phase:ht(0,5),speed:.85,timer:T,slot:V,eat:0,bubble:ie("🧶"),penId:Z,baby:J,grow:ue,breedCd:Pe};return bn.push(ze),Mc(ze),ze},nd=(h,_,T,V,Z=0,J=!1,ue=1,Pe=ht(30,55))=>{const De=new it,Ve=A(16775150),Ke=A(3814192),ve=A(15972022),qe=A(15918018),He=A(2301210);E(De,g.sph,Ve,0,.84,0,.42,.36,.62),E(De,g.sph,Ke,.34,.98,.12,.1,.2,.26,{s:!1}),E(De,g.sph,Ke,-.36,.78,-.18,.08,.2,.24,{s:!1}),E(De,g.sph,Ke,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const gt of[-1,1])for(const Lt of[-1,1])E(De,g.cyl,Ve,gt*.24,.26,Lt*.4,.09,.52,.09),E(De,g.cyl,Ke,gt*.24,.055,Lt*.4,.095,.11,.095,{s:!1});const Ie=new it;Ie.position.set(0,1.02,.56),De.add(Ie),E(Ie,g.box,Ve,0,.12,.14,.32,.3,.34),E(Ie,g.box,ve,0,0,.36,.3,.19,.18);for(const gt of[-1,1])E(Ie,g.sph,He,gt*.068,.03,.455,.024,.03,.02,{s:!1}),E(Ie,g.sph,He,gt*.13,.18,.31,.03,.035,.03,{s:!1}),E(Ie,g.sph,Ve,gt*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,gt*.35]}),E(Ie,g.cone,qe,gt*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-gt*.35]});const ze=new it;ze.position.set(0,.9,-.58),De.add(ze),E(ze,g.cyl,Ve,0,-.22,0,.03,.46,.03,{s:!1}),E(ze,g.sph,Ke,0,-.46,0,.06,.09,.06,{s:!1}),De.position.set(h,0,_),s.add(De);const Ye={kind:"cow",group:De,glb:null,legs:null,gait:0,head:Ie,tail:ze,fluff:null,x:h,z:_,yaw:ht(0,rs),tx:h,tz:_,hasTarget:!1,wait:ht(.5,1.8),phase:ht(0,5),speed:.85,timer:T,slot:V,eat:0,bubble:ie("🥛"),penId:Z,baby:J,grow:ue,breedCd:Pe};return bn.push(Ye),Mc(Ye),Ye},id=(h,_,T,V,Z=0,J=!1,ue=1,Pe=ht(25,45))=>{const De=new it,Ve=A(16033720),Ke=A(14713755),ve=A(2761504);E(De,g.sph,Ve,0,.42,0,.3,.28,.44);for(const Ie of[-1,1])for(const ze of[-1,1])E(De,g.cyl,Ke,Ie*.16,.12,ze*.26,.07,.24,.07,{s:!1});const qe=new it;qe.position.set(0,.5,.34),De.add(qe),E(qe,g.sph,Ve,0,0,.05,.2,.19,.2),E(qe,g.cyl,Ke,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const Ie of[-1,1])E(qe,g.cone,Ve,Ie*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,Ie*-.35]}),E(qe,g.sph,ve,Ie*.085,.07,.16,.024,.028,.02,{s:!1});De.position.set(h,0,_),s.add(De);const He={kind:"pig",group:De,glb:null,legs:null,gait:0,head:qe,tail:null,fluff:null,x:h,z:_,yaw:ht(0,rs),tx:h,tz:_,hasTarget:!1,wait:ht(.5,1.8),phase:ht(0,5),speed:.62,timer:T,slot:V,eat:0,bubble:ie("🍄"),penId:Z,baby:J,grow:ue,breedCd:Pe};return bn.push(He),Mc(He),He},nf=(h,_,T,V,Z=0,J=!1,ue=1)=>{const Pe=bn.length;return(h==="chicken"?wc:h==="sheep"?tf:h==="cow"?nd:id)(_,T,V,Pe,Z,J,ue)},jm=(h,_)=>{const T=Ds(_),V=Qt(T.gateX+ht(-1.2,1.2),T.x1+.9,T.x2-.9),Z=Qt((T.z1+T.z2)/2+ht(-.8,.8),T.z1+.9,T.z2-.9),J=nf(h,V,Z,999,_,!0,.15);return tn(new O(V,1.6,Z),h==="cow"?"🐄 ¡Nació un ternero!":h==="sheep"?"🐑 ¡Nació un corderito!":h==="pig"?"🐷 ¡Nació un lechón!":"🐣 ¡Nació un pollito!","#ffe36e",20),On(new O(V,.8,Z),[16773288,16758741,16777215],10,2.6),Rt.ready(),kn(),J};wc(8.45,1.55,3,0),wc(10.2,2.05,6.5,1),wc(11.8,-.85,10,2),tf(9.1,.55,5,3),tf(11.35,1,13,4),nd(10.55,-.55,6,5),id(9.4,2.35,8,6);const $m=(h,_,T)=>{const V=Ds(h);return!(!V.built||_<V.x1+.7||_>V.x2-.7||T<V.z1+.7||T>V.z2-.7||h===0&&(_<9.05&&T<-1.05||_>10.65&&T<-1.75||_<8.8&&T>2))},sd=(h,_,T,V,Z)=>{const J=_-h.x,ue=T-h.z,Pe=Math.hypot(J,ue);if(Pe<=.06)return!1;const De=Math.min(Pe,V*Z);return h.x+=J/Pe*De,h.z+=ue/Pe*De,h.yaw=Eo(h.yaw,Math.atan2(J,ue),1-Math.exp(-7*Z)),h.phase+=Z*V*4.4,!0},Ns=new it;s.add(Ns);const rd=A(15909775),od=A(14240573),sf=A(4156853),ad=A(16042847),Km=A(7029800),rf=A(2366488),Sc=[],ca=[];for(const h of[-1,1]){const _=new it;_.position.set(h*.115,.52,0),Ns.add(_),E(_,g.box,sf,0,-.2,0,.17,.4,.19),E(_,g.box,Km,0,-.44,.035,.19,.15,.27,{s:!1}),Sc.push(_)}const hs=new it;Ns.add(hs),E(hs,g.box,sf,0,.76,0,.5,.46,.34),E(hs,g.box,od,0,.98,0,.54,.2,.36),E(hs,g.box,sf,0,.92,.18,.28,.24,.03,{s:!1});for(const h of[-1,1])E(hs,g.sph,A(16767050,{rough:.5}),h*.09,.97,.2,.03,.03,.02,{s:!1});for(const h of[-1,1]){const _=new it;_.position.set(h*.34,.97,0),hs.add(_),E(_,g.box,od,0,-.13,0,.15,.3,.17),E(_,g.sph,rd,0,-.34,0,.085,.085,.085,{s:!1}),ca.push(_)}const ds=new it;ds.position.set(0,1.13,0),hs.add(ds),E(ds,g.sph,rd,0,.12,0,.23,.23,.22);for(const h of[-1,1])E(ds,g.sph,rf,h*.082,.15,.195,.03,.036,.02,{s:!1}),E(ds,g.sph,A(16095898),h*.14,.08,.172,.048,.036,.03,{s:!1});E(ds,g.sph,A(15774084),0,.09,.225,.038,.034,.03,{s:!1}),E(ds,g.cyl,ad,0,.28,0,.43,.045,.43),E(ds,g.cyl,ad,0,.4,0,.21,.21,.21),E(ds,g.cyl,A(14240573),0,.325,0,.222,.06,.222,{s:!1}),Ns.position.set(-3.25,0,3.85),Ns.rotation.y=.85;let nr=null,of=null;Jl("farmer").then(h=>{if(!h||xa)return;const _=qm(h),T=_?Ql(_.root,aa.farmer):ef(h,aa.farmer);for(const V of Sc)V.visible=!1;hs.visible=!1,Ns.add(T),nr=T,_&&(of=_.rig)});const Ji=new it;s.add(Ji);const Ec=A(13208139),cd=A(15982528),Zm=A(4863011);E(Ji,g.sph,Ec,0,.38,0,.2,.19,.32),E(Ji,g.sph,cd,0,.36,.2,.15,.15,.16,{s:!1});for(const h of[-1,1])for(const _ of[-1,1])E(Ji,g.box,Ec,h*.11,.1,_*.2,.075,.2,.075,{s:!1});const ir=new it;ir.position.set(0,.56,.26),Ji.add(ir),E(ir,g.sph,Ec,0,0,0,.16,.15,.15),E(ir,g.sph,cd,0,-.035,.14,.085,.07,.11,{s:!1}),E(ir,g.sph,rf,0,-.02,.24,.035,.03,.03,{s:!1});for(const h of[-1,1])E(ir,g.box,Zm,h*.13,.09,-.03,.07,.17,.06,{r:[0,0,h*.3],s:!1}),E(ir,g.sph,rf,h*.07,.05,.13,.024,.028,.02,{s:!1});const Tc=new it;Tc.position.set(0,.45,-.3),Ji.add(Tc),E(Tc,g.box,Ec,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const It={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};Ji.position.set(It.x,0,It.z);let Ac=null;Jl("dog").then(h=>{if(!h||xa)return;const _=ef(h,aa.dog);for(const T of Ji.children)T.visible=!1;Ji.add(_),Ac=_});const ld=[],fd=[16767050,16777215,16224179,9425919,16757611];for(let h=0;h<5;h++){const _=new it,T=A(fd[h],{rough:.6,emissive:fd[h],ei:.2}),V=E(_,g.quad,T,-.1,0,0,.22,1,.16,{s:!1}),Z=E(_,g.quad,T,.1,0,0,.22,1,.16,{s:!1});s.add(_),ld.push({g:_,w1:V,w2:Z,cx:ht(-1.5,4),cz:ht(0,5.2),r:ht(1.2,3),sp:ht(.4,.8),ph:ht(0,6)})}const af=520,ud=15,ps=new Float32Array(af*6);{const h=Ia(99);for(let _=0;_<af;_++){const T=h()*34-15,V=h()*27-12,Z=h()*ud;ps[_*6]=T,ps[_*6+1]=Z,ps[_*6+2]=V,ps[_*6+3]=T+.06,ps[_*6+4]=Z-.45,ps[_*6+5]=V}}const hd=new an,cf=new yn(ps,3);cf.setUsage(g1),hd.setAttribute("position",cf);const dd=new zl({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),$r=new Ah(hd,dd);$r.frustumCulled=!1,$r.visible=!1,s.add($r);const pd=[];for(let h=0;h<14;h++){const _=new lt(new qr(.05,6,6),new Rn({color:16774554,transparent:!0,opacity:0}));_.position.set(-6+Math.random()*16,.6+Math.random()*1.6,-4+Math.random()*10),s.add(_),pd.push({m:_,base:_.position.clone(),phase:Math.random()*Math.PI*2,sp:.6+Math.random()*.8})}let nn=30,Us=0,ks=!1,la=!0,Kr=0,ms=!0,Si=0,Zr=0,md=!1,gd=!1;const Jn=[],fa=[],Jr=2,Qr=60;let ua=0,Rc=0,eo=0,xd=-1;const Tn={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0,egg:0,milk:0,wool:0,truffle:0},ii={wheat:0,carrot:0,berry:0,pumpkin:0,melon:0,egg:0,milk:0,wool:0,truffle:0,fish:0},vd={wheat:6,carrot:14,berry:24,pumpkin:30,melon:35,egg:6,milk:14,wool:18,truffle:12,fish:8},Cc={wheat:{name:"Trigo",icon:"🌾",key:"1"},carrot:{name:"Zanahoria",icon:"🥕",key:"2"},berry:{name:"Fresa",icon:"🍓",key:"3"},pumpkin:{name:"Calabaza",icon:"🎃",key:"4"},melon:{name:"Melón",icon:"🍈",key:"5"},egg:{name:"Huevo",icon:"🥚",key:"6"},milk:{name:"Leche",icon:"🥛",key:"7"},wool:{name:"Lana",icon:"🧶",key:"8"},truffle:{name:"Trufa",icon:"🍄",key:"9"},fish:{name:"Pescado",icon:"🐟",key:"0"}},lf=()=>Object.keys(ii).reduce((h,_)=>h+ii[_],0),yd=()=>Object.keys(ii).reduce((h,_)=>h+ii[_]*vd[_],0),_d=()=>{const h=Object.keys(Cc),_=h[Math.floor(Math.random()*h.length)],T=3+Math.floor(Math.random()*4),V=T*vd[_]+10+Math.floor(Math.random()*15);Un={id:_,need:T,done:0,reward:V},ff()},ff=()=>{if(!Un){N.style.display="none";return}const h=Cc[Un.id];N.style.display="",N.innerHTML=`<span class="g-ico">📦</span><span><b>Pedido</b> · ${h.icon} ${Un.done}/${Un.need} · premio <b>+${Un.reward} 🪙</b></span>`},Jm=()=>{Un&&(Un.done>=Un.need?(zs(Un.reward),tn(new O(-12.4,2.6,-.5),`Pedido +${Un.reward} 🪙`,"#9df58a",24),Dt(`Pedido completado: +${Un.reward} 🪙`,2.2),_d(),kn()):ff())},Xt={state:"idle",t:0,x:13.2,z:8.4};let hn=1,ha=1,Pc=0,gs=0,Ui=0,In=24,gn=10,da=8,Qi="auto",Un=null;const es={well:!1,can:!1,boots:!1};let Lc=0,Fs=0,pa=0,qt=0,ma="",xs=null;const Wn={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0,sales:0},be={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},vs={x:be.x,z:be.z},Ei=[],to=[],Ic=[],uf=26,Qm=22,eg=18,bd=26;let Ti=null,ga=null;const tg=h=>{if(!ga)try{const _=h.createBuffer(1,Math.floor(h.sampleRate*2),h.sampleRate),T=_.getChannelData(0);for(let Pe=0;Pe<T.length;Pe++)T[Pe]=Math.random()*2-1;const V=h.createBufferSource();V.buffer=_,V.loop=!0;const Z=h.createBiquadFilter();Z.type="highpass",Z.frequency.value=380;const J=h.createBiquadFilter();J.type="lowpass",J.frequency.value=1900;const ue=h.createGain();ue.gain.value=0,V.connect(Z).connect(J).connect(ue).connect(h.destination),V.start(),ga={src:V,gain:ue}}catch{ga=null}},no=()=>{if(!Ti)try{const h=window.AudioContext??window.webkitAudioContext;h&&(Ti=new h)}catch{Ti=null}return Ti&&Ti.state==="suspended"&&Ti.resume().catch(()=>{}),Ti&&tg(Ti),Ti},rn=(h,_=.12,T="sine",V=.07,Z=0,J=0)=>{const ue=Ti;if(!ue)return;const Pe=ue.currentTime+J,De=ue.createOscillator(),Ve=ue.createGain();De.type=T,De.frequency.setValueAtTime(h,Pe),Z&&De.frequency.exponentialRampToValueAtTime(Math.max(30,h+Z),Pe+_),Ve.gain.setValueAtTime(1e-4,Pe),Ve.gain.exponentialRampToValueAtTime(V,Pe+.012),Ve.gain.exponentialRampToValueAtTime(1e-4,Pe+_),De.connect(Ve).connect(ue.destination),De.start(Pe),De.stop(Pe+_+.03)},ys=(h=.12,_=.05,T=0)=>{const V=Ti;if(!V)return;const Z=V.currentTime+T,J=Math.max(1,Math.floor(V.sampleRate*h)),ue=V.createBuffer(1,J,V.sampleRate),Pe=ue.getChannelData(0);for(let Ke=0;Ke<J;Ke++)Pe[Ke]=(Math.random()*2-1)*(1-Ke/J);const De=V.createBufferSource();De.buffer=ue;const Ve=V.createGain();Ve.gain.value=_,De.connect(Ve).connect(V.destination),De.start(Z)},Rt={plant:()=>{ys(.08,.05),rn(300,.1,"triangle",.08,160)},harvest:(h=!1)=>{rn(660,.09,"triangle",.07),rn(880,.09,"triangle",.07,0,.07),rn(h?1320:1100,.16,"triangle",.075,0,.14),h&&rn(1760,.22,"sine",.06,0,.24)},egg:()=>{rn(520,.08,"sine",.07,220)},milk:()=>{rn(300,.12,"triangle",.08,180),rn(520,.1,"triangle",.06,0,.09)},shear:()=>{ys(.14,.06),ys(.09,.045,.1),rn(620,.1,"triangle",.06,120,.16)},feed:()=>{ys(.07,.06),ys(.07,.05,.1),ys(.07,.055,.2),rn(700,.12,"sine",.05,0,.26)},water:()=>{ys(.16,.05),rn(620,.1,"sine",.05,260,.03),rn(880,.14,"sine",.04,320,.11)},cast:()=>{ys(.09,.04),rn(420,.12,"sine",.05,240)},bite:()=>{rn(880,.08,"triangle",.07),rn(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((h,_)=>rn(h,.14,"triangle",.07,0,_*.08))},pet:()=>{rn(720,.09,"sine",.05,180),rn(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((h,_)=>{rn(h,.22,"triangle",.08,0,_*.09),rn(h*2,.18,"sine",.03,0,_*.09)})},goal:()=>{[784,988,1175].forEach((h,_)=>rn(h,.16,"sine",.06,0,_*.07))},error:()=>{rn(180,.1,"square",.035,-40)},ready:()=>{rn(880,.08,"sine",.035)}},fi={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},ng=(h,_)=>{const T=Ti;if(!T||!ga)return;const V=ms&&T.state==="running"&&!document.hidden;if(ga.gain.gain.setTargetAtTime(V&&d?.075:0,T.currentTime,.45),!V||ks)return;const Z=_>.38,J=_<.22;if(fi.bird-=h,fi.bird<=0&&(fi.bird=ht(2.4,6.8),Z&&!d)){const ue=ht(2200,3300),Pe=2+Math.floor(Math.random()*3);for(let De=0;De<Pe;De++)rn(ue+ht(-180,260),ht(.05,.09),"sine",ht(.009,.018),ht(420,950),De*ht(.09,.15))}if(fi.cricket-=h,fi.cricket<=0&&(fi.cricket=ht(1.1,3),J&&!d)){const ue=ht(3900,4500),Pe=3+Math.floor(Math.random()*3);for(let De=0;De<Pe;De++)rn(ue,.032,"sine",.007,0,De*.075)}if(fi.moo-=h,fi.moo<=0&&(fi.moo=ht(10,22),!d)){const ue=bn.find(Pe=>Pe.kind==="cow"&&Math.hypot(Pe.x-be.x,Pe.z-be.z)<12);if(ue){const Pe=Qt(1-Math.hypot(ue.x-be.x,ue.z-be.z)/14,.2,1)*.03;rn(150,.17,"triangle",Pe,26),rn(134,.62,"triangle",Pe*1.15,-50,.14)}}if(fi.cluck-=h,fi.cluck<=0&&(fi.cluck=ht(4,9),!d)){const ue=bn.find(Pe=>Pe.kind==="chicken"&&Math.hypot(Pe.x-be.x,Pe.z-be.z)<8);if(ue){const Pe=Qt(1-Math.hypot(ue.x-be.x,ue.z-be.z)/10,.25,1)*.022;rn(780,.055,"triangle",Pe,150),rn(650,.07,"triangle",Pe,-50,.1),Math.random()<.6&&rn(730,.055,"triangle",Pe,140,.24)}}if(fi.wave-=h,fi.wave<=0){fi.wave=ht(2.6,5.4);const ue=Math.hypot(be.x-13.8,be.z-8.8);if(ue<10.5&&!d){const Pe=Qt(1-ue/11.5,.2,1)*.03;ys(.9,Pe),ys(.65,Pe*.55,.32)}}};o("keydown",()=>{no()}),o("pointerdown",()=>{no()}),o("pointerdown",()=>{te&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",h=>{te&&document.pointerLockElement===t&&(be.yaw-=h.movementX*.0032,be.pitch=Qt(be.pitch-h.movementY*.0026,-1.2,1.2))});const hf=()=>{la&&(la=!1,ce.classList.add("hide"),no(),window.setTimeout(()=>{ce.isConnected&&(ce.style.display="none")},480))};pe.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation(),hf()}),ce.addEventListener("pointerdown",h=>{pe.contains(h.target)||hf()}),o("keydown",h=>{la&&(h.code==="Enter"||h.code==="Space"||h.code==="KeyE")&&(h.preventDefault(),hf())});let xa=!1;a.addEventListener("abort",()=>{xa=!0;try{Ti?.close()}catch{}});const Dt=(h,_=1.9)=>{j.textContent=h,Lc=_,j.style.opacity="1"},tn=(h,_,T="#ffffff",V=20,Z=1.1)=>{to.length>34&&to.shift().el.remove();const J=document.createElement("div");J.className="farm-float",J.textContent=_,J.style.color=T,J.style.fontSize=V+"px",n.appendChild(J),to.push({el:J,pos:h.clone(),life:Z,max:Z,vel:1.15})},On=(h,_,T=8,V=3)=>{for(let Z=0;Z<T;Z++){let J=Ic.find(De=>De.life<=0);if(!J){if(Ic.length>=96)break;const De=new lt(g.box,Se(_[0]));De.castShadow=!1,s.add(De),J={mesh:De,v:new O,spin:new O,life:0,max:1},Ic.push(J)}J.mesh.visible=!0,J.mesh.material=Se(_[Z%_.length]),J.mesh.position.set(h.x+ht(-.15,.15),h.y+ht(-.1,.15),h.z+ht(-.15,.15));const ue=ht(0,rs),Pe=ht(.4,1)*V;J.v.set(Math.cos(ue)*Pe*.7,ht(.6,1.3)*V,Math.sin(ue)*Pe*.7),J.spin.set(ht(-8,8),ht(-8,8),ht(-8,8)),J.max=J.life=ht(.55,.95),J.mesh.scale.setScalar(ht(.06,.11))}},df=()=>hn===1?150:hn===2?320:0,io=[{text:"Planta tu primer cultivo",done:()=>Wn.planted>=1},{text:"Cosecha 3 cultivos",done:()=>Wn.harvests>=3},{text:"Vende una carga en la camioneta",done:()=>Wn.sales>=1},{text:"Recoge 3 productos de tus animales",done:()=>Wn.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>hn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>hn>=3}],Md=()=>{pa=1,z.innerHTML=Fs<io.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${io[Fs].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},wd=()=>{const h=Math.floor(u/1440)+1,_=Math.floor(u%1440),T=String(Math.floor(_/60)).padStart(2,"0"),V=String(_%60).padStart(2,"0"),Z=d?"🌧️":_>=360&&_<1140?"🌤️":"🌙";y.textContent=`${Z} Día ${h} · ${T}:${V}`},_s=()=>{L.innerHTML=`<span>🌾<b>${Tn.wheat}</b></span><span>🥕<b>${Tn.carrot}</b></span><span>🍓<b>${Tn.berry}</b></span><span>🎃<b>${Tn.pumpkin}</b></span><span>🍈<b>${Tn.melon}</b></span><span>🥚<b>${Tn.egg}</b></span><span>🥛<b>${Tn.milk}</b></span><span>🧶<b>${Tn.wool}</b></span><span>🍄<b>${Tn.truffle}</b></span><span>🐟<b>${Tn.fish}</b></span>`},Dc=()=>{ee.forEach((h,_)=>{h.classList.toggle("sel",_===Us),h.classList.toggle("off",nn<dr[_].cost)})},ig=()=>{In=es.well?40:24,da=(es.well?16:8)+(es.can?4:0),gn=Math.min(gn,In)},sg=h=>{if(es[h]){Dt("Ya tienes esa mejora",1.1);return}const _=h==="well"?120:h==="can"?90:80;if(nn<_){Rt.error(),gs=.4,Dt(`Te faltan ${_-nn} 🪙`,1.4);return}zs(-_),es[h]=!0,ig(),Ed(),va(),Rt.coin(),kn(),Dt(h==="well"?"Pozo mejorado: más agua":h==="can"?"Regadera mejorada: riega más rápido":"Botas: te mueves más rápido",1.8)},pf=[],rg=h=>{Qi=h,pf.forEach((_,T)=>_.classList.toggle("sel",["auto","harvest","water","animals"][T]===h)),Dt("Modo empleados: "+(h==="auto"?"auto":h==="harvest"?"cosechar":h==="water"?"regar":"animales"),1),kn()};["Auto","Cosecha","Riego","Animales"].forEach((h,_)=>{const T=document.createElement("button");T.textContent=h,T.onclick=()=>rg(["auto","harvest","water","animals"][_]),k.appendChild(T),pf.push(T)});const Sd=[],Nc=[{key:"well",label:"Pozo+ (120)"},{key:"can",label:"Regadera+ (90)"},{key:"boots",label:"Botas (80)"}];Nc.forEach(h=>{const _=document.createElement("button");_.textContent=h.label,_.onclick=()=>sg(h.key),H.appendChild(_),Sd.push(_)});function Ed(){Sd.forEach((h,_)=>{const T=es[Nc[_].key];h.classList.toggle("on",!!T),h.textContent=T?Nc[_].label.replace(/s*(.+)/," ✓"):Nc[_].label}),pf.forEach((h,_)=>h.classList.toggle("sel",["auto","harvest","water","animals"][_]===Qi))}const og=()=>{const h=W.width,_=W.height;q.clearRect(0,0,h,_),q.fillStyle="#dff3c8",q.fillRect(0,0,h,_),q.fillStyle="#c7dba2",q.fillRect(0,_*.45,h,_*.55),q.strokeStyle="#d7c39a",q.lineWidth=6,q.beginPath(),q.moveTo(h*.45,0),q.lineTo(h*.45,_*.55),q.lineTo(h*.15,_*.78),q.lineTo(h*.15,_),q.stroke();const T=(Z,J)=>[(Z+18)/36*h,(J+12)/24*_];for(const Z of sn){const[J,ue]=T(Z.x,Z.z);q.fillStyle=Z.state==="ready"?"#f2c24f":Z.state==="growing"?"#7ecb63":"#b98a5a",q.fillRect(J-2,ue-2,4,4)}const V=[[-3.25,3.85,"#c96a4b"],[-10.5,-.55,"#66a8d8"],[11.6,-.2,"#8a6a4a"],[-14.6,-.2,"#8d6a52"]];for(const[Z,J,ue]of V){const[Pe,De]=T(Z,J);q.fillStyle=ue,q.fillRect(Pe-3,De-3,6,6)}{const[Z,J]=T(be.x,be.z);q.fillStyle="#ff4f6a",q.beginPath(),q.arc(Z,J,3,0,Math.PI*2),q.fill(),q.strokeStyle="#fff",q.lineWidth=1,q.stroke()}q.fillStyle="#3f7ad6";for(const Z of Jn){const[J,ue]=T(Z.x,Z.z);q.fillRect(J-2,ue-2,3,3)}{const[Z,J]=T(-12.4,-.5);q.fillStyle="#4d79ff",q.fillRect(Z-3,J-2,6,4)}},va=()=>{I.textContent=ks?"▶️":"⏸️",I.title=ks?"Reanudar (P)":"Pausar (P)",P.textContent=`⏩ ${Da[Kr]}x`,P.classList.toggle("off",Da[Kr]===1),C.textContent=ms?"🎵":"🔇",C.classList.toggle("off",!ms),C.title=ms?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",oe.style.display=ks?"block":"none"},Td=h=>{ks!==h&&(ks=h,va())},Ad=()=>{Kr=(Kr+1)%Da.length,va(),Dt(`Velocidad del tiempo: ${Da[Kr]}x ⏩`,1.2),Rt.ready()},Rd=()=>{ms=!ms,va(),Dt(ms?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),ms&&no()},kn=()=>{(Zr>2||Zr<=0)&&(Zr=2)},zs=h=>{nn+=h,Pc=1,h<0&&(gs=.35),M.textContent=String(nn),Dc(),kn()},Cd=()=>{yt.group.visible=hn===1,Nt.visible=hn===1,At.visible=hn>=2,Jt.visible=hn>=3;const h=hn>=3?dt:at;_n.front.material=h,_n.back.material=h,x.textContent=hn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${hn}`},ag=h=>{const _=dr[Us];if(nn<_.cost){Rt.error(),gs=.5,Dt(`Te faltan ${_.cost-nn} 🪙 para sembrar ${_.name.toLowerCase()}`);return}zs(-_.cost),h.state="growing",h.watered=!1,h.waterDrop.visible=!1,h.crop=_,h.stage=0,h.t=0,ql(h,0),Wn.planted++,tn(new O(h.x,1,h.z),`${_.icon} ${_.name}`,"#fff8e8",15),On(new O(h.x,.3,h.z),[10119743,8146477,12552792],5,1.8),Rt.plant()},Pd=h=>{const _=h.crop,T=Math.random()<.12,V=T?2:1;Wn.harvests++,Tn[_.id]+=V,_s(),T&&Wn.golden++,h.state="empty",h.t=0,h.watered=!1,h.waterDrop.visible=!1,h.glow.visible=!1,h.cropGroup&&(h.cropGroup.removeFromParent(),h.cropGroup=null),tn(new O(h.x,1.25,h.z),T?`¡Dorada! +${V} ${_.icon}`:`+${V} ${_.icon}`,T?"#ffe36e":"#fff2b0",T?24:22),tn(new O(h.x,.85,h.z),_.icon,"#ffffff",20,.9),On(new O(h.x,.7,h.z),T?[16767050,16774056,16756778]:[16767050,16773560,9425770],T?18:11,2.8),Rt.harvest(T),T?Dt("¡Cosecha dorada! Doble cosecha ✨ (véndela en la camioneta)"):Wn.harvests===1&&Dt("Lleva la cosecha a la camioneta para venderla 🚚",2.2),kn()},cg=()=>{if(hn>=3){Rt.error();return}const h=df();if(nn<h){Rt.error(),Dt(`Faltan ${h-nn} 🪙 para mejorar la casa`);return}zs(-h),hn++,Cd(),ha=0,Rt.upgrade(),Dt(hn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const _=new O(-6.2,2.6,-2.9);On(_,[16739179,16767050,6538685,16224179,9425770],28,5.6),On(new O(-7.8,4.6,-3),[16767050,16777215],14,4.6),On(new O(-4.6,4.6,-3),[16767050,16777215],14,4.6),tn(new O(-6.2,4.8+hn*1.1,-4.6),`¡Nivel ${hn}!`,"#ffe36e",28,1.6)},lg={chicken:25,sheep:45,cow:90,pig:60},fg={chicken:"gallina",sheep:"oveja",cow:"vaca",pig:"cerdo"},ug={chicken:"🐔",sheep:"🐑",cow:"🐄",pig:"🐷"},Ld=(h,_)=>{const T=Ds(_);if(!T.built){Rt.error(),Dt("Primero construye el corral",1.4);return}if(mc(_).length>=gc(_)){Rt.error(),Dt("Este corral est? lleno",1.6);return}const V=lg[h];if(nn<V){Rt.error(),gs=.5,Dt("Te faltan "+(V-nn)+" 🪙 para comprar "+fg[h],1.6);return}zs(-V);const Z=Qt(T.gateX+ht(-1.2,1.2),T.x1+.9,T.x2-.9),J=Qt((T.z1+T.z2)/2+ht(-.8,.8),T.z1+.9,T.z2-.9);nf(h,Z,J,h==="chicken"?6:h==="cow"?18:h==="pig"?16:20,_,!1,1),tn(new O(Z,1.8,J),ug[h]+" ?Comprado!","#ffe36e",20),On(new O(Z,.8,J),[16767050,9425770,16777215],10,2.6),Rt.ready(),kn()},hg=h=>{const _=Ds(h);if(!(!_||_.built)){if(nn<_.cost){Rt.error(),gs=.5,Dt("Te faltan "+(_.cost-nn)+" 🪙 para construir el corral",1.6);return}zs(-_.cost),_.built=!0,xc(),On(new O(_.gateX,1,_.z2),[16767050,13208162,9425770],18,3.2),tn(new O(_.gateX,2,_.z2),"📦 ¡Corral listo!","#ffe36e",22),Rt.upgrade(),kn()}},dg=h=>{const _=wi.filter(ue=>ue.built);if(_.length<2){Dt("Construye otro corral para mover animales",1.6);return}const T=_.map(ue=>ue.id),V=T.indexOf(h.penId),Z=T[(V+1)%T.length],J=Ds(Z);if(mc(Z).length>=gc(Z)){Rt.error(),Dt("Ese corral est? lleno",1.4);return}h.penId=Z,h.x=Qt(J.gateX+ht(-1,1),J.x1+.9,J.x2-.9),h.z=Qt((J.z1+J.z2)/2+ht(-.8,.8),J.z1+.9,J.z2-.9),h.tx=h.x,h.tz=h.z,h.hasTarget=!1,h.wait=.2,h.group.position.set(h.x,0,h.z),tn(new O(h.x,1.6,h.z),"📦 Movido a "+J.name,"#cfefff",18),Rt.plant(),kn()},Id=h=>{if(h.baby){Rt.error(),Dt("Aún es pequeño, deja que crezca 🍼",1.4);return}if(h.timer>0){Rt.error(),Dt("Aún no está listo, espera un poco",1.1);return}const _=new O(h.x,h.kind==="cow"?1.45:1.05,h.z);Wn.animalGoods++,h.kind==="cow"?(Tn.milk++,_s(),h.timer=Qm,tn(new O(h.x,2.35,h.z),"+1 🥛","#fff2b8",21),On(_,[16777215,16774089,12576511],9,2.2),Rt.milk()):h.kind==="pig"?(Tn.truffle++,_s(),h.timer=eg,tn(new O(h.x,1.5,h.z),"+1 🍄","#ffd84a",21),On(_,[10119743,14266442,16033720],9,2.2),Rt.shear()):(Tn.wool++,_s(),h.timer=uf,tn(new O(h.x,1.6,h.z),"+1 🧶","#fff2b8",21),On(_,[16777215,16249315,15721161],11,2.2),Rt.shear()),tn(new O(h.x,h.kind==="cow"?2.4:2,h.z),"❤️","#ff6b81",19),kn()},Dd=()=>{if(Ui>0){Rt.error(),Dt(`El comedero estará listo en ${Math.ceil(Ui)} s`);return}Ui=bd,kn(),Ar.visible=!1,Rt.feed(),Dt("¡A comer! 🐔🐑🐄",1.6);for(const h of bn)h.eat=4.8,h.wait=0,h.hasTarget=!1,h.kind==="chicken"?h.timer=Math.max(.8,h.timer-5):h.kind==="cow"?h.timer=Math.max(0,h.timer-9):h.timer=Math.max(0,h.timer-10),tn(new O(h.x,h.kind==="cow"?1.9:h.kind==="sheep"?1.45:h.kind==="pig"?1.25:.95,h.z),"❤️","#ff6b81",h.kind==="chicken"?14:19,1.2);On(new O(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8);for(const h of wi)if(h.built)for(const _ of["chicken","sheep","cow","pig"]){const T=bn.filter(V=>V.penId===h.id&&V.kind===_&&!V.baby&&V.breedCd<=0);T.length>=2&&mc(h.id).length<gc(h.id)&&(T[0].breedCd=120,T[1].breedCd=120,jm(_,h.id))}},Nd=(h,_,T)=>{const V=new it;V.position.set(h,.1,_),V.scale.setScalar(.01),s.add(V),E(V,g.sph,A(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const Z=new lt(g.ring,new Rn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));Z.rotation.x=-Math.PI/2,Z.position.y=.02,Z.scale.setScalar(.28),V.add(Z),Ei.push({group:V,x:h,z:_,age:T})},pg=h=>{const _=Qt(h.x+Math.sin(h.yaw)*.42,7.05,11.9),T=Qt(h.z+Math.cos(h.yaw)*.42,-2.7,3.35);Nd(_,T,0),Rt.egg(),kn()},Ud=h=>h.watered||h.state!=="growing"?!1:gn<=0&&!d?(Rt.error(),Dt("No tienes agua. Recógela en el barril o en el estanque 💧",1.8),!1):(d||(gn=Math.max(0,gn-1)),h.watered=!0,h.waterDrop.visible=!0,h.t=Math.min(h.crop.grow,h.t+h.crop.grow*.3),kn(),tn(new O(h.x,1,h.z),d?"🌧️ ¡Regada!":"💧 ¡Regada!","#8fd3ff",16),On(new O(h.x,.45,h.z),[9425919,12576511,16777215],8,2),Rt.water(),!0),kd=(h=In)=>{if(gn>=In)return Dt("El agua ya está llena 💧",1.2),!1;const _=gn;return gn=Qt(gn+h,0,In),tn(new O(be.x,1.6,be.z),`+${Math.round(gn-_)} 💧`,"#8fd3ff",18),Rt.water(),kn(),!0},mg=()=>{const h=be.x-13.8,_=be.z-8.8,T=Math.hypot(h,_)||1;Xt.state="cast",Xt.t=ht(1.3,2.9),Xt.x=13.8+h/T*1,Xt.z=8.8+_/T*.72,St.position.set(Xt.x,.07,Xt.z),St.visible=!0,_t.position.set(Xt.x,.045,Xt.z),_t.visible=!0,Rt.cast(),Dt("🎣 Lanzas el anzuelo… espera a que pique",1.8)},gg=()=>{const h=jM();Xt.state="idle",Xt.t=0,St.visible=!1,_t.visible=!1,Wn.fish++,Tn.fish++,_s(),tn(new O(be.x,1.8,be.z),`${h.icon} +1`,"#ffe36e",23),tn(new O(be.x,1.35,be.z),`${h.name}`,"#ffffff",16,1.3),On(new O(be.x,1,be.z),h.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],h.id==="dorado"?20:12,3),Rt.catch(),Dt(h.id==="dorado"?"✨ ¡Pez dorado! (vende en la camioneta)":`¡Has pescado ${h.name.toLowerCase()}! (vende en la camioneta)`,2.2),kn()},xg=()=>{It.happy=2.2,Wn.pets++,tn(new O(It.x,1.05,It.z),"❤️","#ff6b81",24),tn(new O(It.x,1.35,It.z),"¡Guau!","#fff8e8",15,1.1),On(new O(It.x,.7,It.z),[16748453,16765404,16777215],9,2.3),Rt.pet(),kn()},Kt=(h,_,T=-1/0,V=1/0)=>typeof h=="number"&&Number.isFinite(h)?Qt(h,T,V):_,Uc=()=>{if(!(md||xa||!n.isConnected))try{localStorage.setItem(lu,JSON.stringify({v:1,savedAt:Date.now(),coins:nn,selected:Us,houseLevel:hn,feedT:Ui,goalIndex:Fs,worldMinutes:u,isRaining:d,rainTimer:ua,rainDuration:Rc,rainCheckTimer:eo,ambientOn:ms,waterStored:gn,WATER_MAX:In,waterRefillPower:da,workerMode:Qi,contract:Un,upgrades:es,pantry:{...Tn},truckCargo:{...ii},stats:{...Wn},player:[be.x,be.z,be.yaw],homeItems:{...Re},pens:wi.map(h=>({id:h.id,built:h.built})),workers:Jn.map(h=>({x:+h.x.toFixed(2),z:+h.z.toFixed(2)})),plots:sn.map(h=>[h.state,h.crop.id,Math.round(h.t*100)/100,h.watered?1:0]),animals:bn.map(h=>({kind:h.kind,x:+h.x.toFixed(2),z:+h.z.toFixed(2),timer:Math.round(Math.max(0,h.timer)*10)/10,penId:h.penId,baby:h.baby?1:0,grow:+h.grow.toFixed(3),breedCd:Math.round(Math.max(0,h.breedCd)*10)/10})),eggs:Ei.map(h=>[h.x,h.z,h.age])}))}catch{}},vg=()=>{let h;try{const _=localStorage.getItem(lu);if(!_)return!1;const T=JSON.parse(_);if(!T||typeof T!="object")return!1;h=T}catch{return!1}if(!h||h.v!==1)return!1;try{nn=Math.round(Kt(h.coins,30,0,1e9)),Us=Math.round(Kt(h.selected,0,0,dr.length-1)),hn=Math.round(Kt(h.houseLevel,1,1,3)),Fs=Math.round(Kt(h.goalIndex,0,0,io.length)),Ui=Kt(h.feedT,0,0,bd),In=Math.round(Kt(h.WATER_MAX,24,24,60)),da=Math.round(Kt(h.waterRefillPower,8,8,30)),gn=Kt(h.waterStored,10,0,In);const _=h.workerMode;Qi=_==="harvest"||_==="water"||_==="animals"?_:"auto";const T=h.contract;T&&typeof T=="object"&&typeof T.id=="string"&&Cc[T.id]?Un={id:T.id,need:Math.round(Kt(T.need,5,1,99)),done:Math.round(Kt(T.done,0,0,99)),reward:Math.round(Kt(T.reward,30,5,9999))}:Un=null;const V=h.upgrades;V&&typeof V=="object"&&(es.well=!!V.well,es.can=!!V.can,es.boots=!!V.boots,es.well&&(In=Math.max(In,40),da=Math.max(da,16))),u=Kt(h.worldMinutes,540,0,1e9),d=h.isRaining===!0,ua=Kt(h.rainTimer,0,0,7200),Rc=Kt(h.rainDuration,0,0,7200),eo=Kt(h.rainCheckTimer,10,0,10),ms=h.ambientOn!==!1;const Z=Array.isArray(h.pens)?h.pens:[];for(const He of Z){if(!He||typeof He!="object")continue;const Ie=He,ze=wi.find(Ye=>Ye.id===Math.round(Kt(Ie.id,-1)));ze&&ze.id!==0&&(ze.built=Ie.built===!0)}const J=h.homeItems;if(J&&typeof J=="object"){const He=J;for(const Ie of Object.keys(Re))Re[Ie]=He[Ie]===!0}const ue=h.pantry;if(ue&&typeof ue=="object"){const He=ue;for(const Ie of Object.keys(Tn))Tn[Ie]=Math.round(Kt(He[Ie],0,0,1e9))}const Pe=h.truckCargo;if(Pe&&typeof Pe=="object"){const He=Pe;for(const Ie of Object.keys(ii))ii[Ie]=Math.round(Kt(He[Ie],0,0,999))}const De=h.stats;if(De&&typeof De=="object"){const He=De;for(const Ie of Object.keys(Wn))Wn[Ie]=Math.round(Kt(He[Ie],0,0,1e9))}if(Array.isArray(h.player)){const He=Kt(h.player[0],be.x,-16,16),Ie=Kt(h.player[1],be.z,-12,12);ke(He,Ie)||(be.x=He,be.z=Ie,be.yaw=Kt(h.player[2],be.yaw),vs.x=be.x,vs.z=be.z)}const Ve=Array.isArray(h.plots)?h.plots:[];for(let He=0;He<sn.length&&He<Ve.length;He++){const Ie=sn[He],ze=Ve[He];if(!Array.isArray(ze))continue;const Ye=ze[0]==="growing"||ze[0]==="ready"?ze[0]:"empty",gt=dr.find(mt=>mt.id===ze[1]);if(Ye==="empty"||!gt)continue;Ie.crop=gt,Ie.state=Ye,Ie.watered=ze[3]===1||ze[3]===!0,Ie.t=Kt(ze[2],0,0,gt.grow*6);const Lt=gt.grow*(Ie.watered?.5:1);Ie.stage=Ye==="ready"||Ie.t>=Lt?2:Ie.t>=Lt*.45?1:0,ql(Ie,Ie.stage),Ie.glow.visible=Ye==="ready",Ie.waterDrop.visible=Ie.watered&&Ye==="growing"}const Ke=Array.isArray(h.animals)?h.animals:[];if(Ke.length>0&&typeof Ke[0]=="object"&&Ke[0]!==null&&"kind"in Ke[0]){for(const He of bn)He.group.removeFromParent(),He.bubble&&He.bubble.remove();bn.length=0;for(const He of Ke.slice(0,30)){if(!He||typeof He!="object")continue;const Ie=He,ze=Ie.kind==="sheep"||Ie.kind==="cow"||Ie.kind==="pig"?Ie.kind:"chicken",Ye=Math.round(Kt(Ie.penId,0,0,2)),gt=Kt(Ie.x,9,-12,12),Lt=Kt(Ie.z,0,-10,10),mt=Kt(Ie.timer,10,0,600),Vt=Ie.baby===1||Ie.baby===!0,Mn=Kt(Ie.grow,Vt?.2:1,0,1),Ut=Kt(Ie.breedCd,30,0,999),ui=nf(ze,gt,Lt,mt,Ye,Vt,Mn);ui&&(ui.breedCd=Ut)}}else bn.forEach((He,Ie)=>{He.timer=Kt(Ke[Ie],He.timer,0,600)});const ve=Array.isArray(h.eggs)?h.eggs:[];for(const He of ve.slice(0,8))Array.isArray(He)&&Nd(Kt(He[0],9,7.05,11.9),Kt(He[1],.5,-2.7,3.35),Kt(He[2],0,0,60));const qe=Array.isArray(h.workers)?h.workers:[];for(const He of qe.slice(0,Jr)){if(!He||typeof He!="object")continue;const Ie=He;let ze=Kt(Ie.x,-8.8,-13,13),Ye=Kt(Ie.z,-3.2,-10,10);ke(ze,Ye)&&(ze=-8.2,Ye=-2.6),Jn.push({x:ze,z:Ye,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ht(.3,1.2),tx:-7.8,tz:-2.4,cd:0})}return Tr(),!0}catch{return!1}},mf=[{key:"bed",label:"Cama de paja",icon:"🛏️",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"🪑",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"🧶",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"Lámpara",icon:"🪔",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"🍳",cost:120,level:3,x:-2.2,z:1.3}],yg=()=>{let h=null;const _=Ve=>{(!h||Ve.score<h.score)&&(h=Ve)};if(te){const Ve=Math.hypot(be.x-60,be.z-62.15);Ve<1.2&&_({kind:"exit",plot:null,animal:null,score:Ve/1.2});const Ke=Math.hypot(be.x-(60+2.1),be.z-(60-1.8));Ke<1.2&&_({kind:"workbench",plot:null,animal:null,score:Ke/1.2+.05});for(const ve of mf){if(Re[ve.key])continue;const qe=Math.hypot(be.x-(60+ve.x),be.z-(60+ve.z));qe<1.1&&_({kind:"homeitem",plot:null,animal:null,score:qe/1.1+.1,item:ve.key})}return h}for(const Ve of sn){const Ke=Math.max(Math.abs(be.x-Ve.x)-.675,0),ve=Math.max(Math.abs(be.z-Ve.z)-.675,0),qe=Math.hypot(Ke,ve);qe<.55&&_({kind:"plot",plot:Ve,animal:null,score:qe/.55+.2})}const T=Math.hypot(be.x+6.2,be.z+3.05);T<1.35&&_({kind:"door",plot:null,animal:null,score:T/1.35+.1});const V=Math.hypot(be.x-7.75,be.z-2.65);V<1.45&&_({kind:"trough",plot:null,animal:null,score:V/1.45+.15});const Z=Math.hypot(be.x- -2.6,be.z- -5.5);Z<1.4&&_({kind:"barrel",plot:null,animal:null,score:Z/1.4+.1});const J=Math.hypot(be.x-13.8,be.z-8.8);if(Xt.state!=="idle"&&J<3.6)return{kind:"pond",plot:null,animal:null,score:0};J<3.05&&_({kind:"pond",plot:null,animal:null,score:J/3.05*.5+.2});const ue=Math.hypot(be.x-It.x,be.z-It.z);ue<1.45&&_({kind:"dog",plot:null,animal:null,score:ue/1.45+.12});const Pe=Math.hypot(be.x- -10.6,be.z- -3.8);Pe<1.4&&_({kind:"hire",plot:null,animal:null,score:Pe/1.4+.1});const De=Math.hypot(be.x- -11.6,be.z- -.5);De<1.8&&_({kind:"truck",plot:null,animal:null,score:De/1.8+.1});for(const Ve of wi){const Ke=Math.hypot(be.x-Ve.gateX,be.z-(Ve.z2+.4));Ke<1.5&&(Ve.built?_({kind:"buy",plot:null,animal:null,score:Ke/1.5+.12,penId:Ve.id,buyKind:"chicken"}):_({kind:"pen",plot:null,animal:null,score:Ke/1.5+.1,penId:Ve.id}))}for(const Ve of bn){const Ke=Ve.kind==="cow"?1.5:Ve.kind==="chicken"?.85:1.05,ve=Math.hypot(be.x-Ve.x,be.z-Ve.z);ve<Ke&&_({kind:Ve.kind,plot:null,animal:Ve,score:ve/Ke+.15})}return h},_g=()=>{te=!0,Oe.visible=!0,be.x=60,be.z=60+1.4,be.yaw=Math.PI,be.pitch=0,sa(),Dt("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},bg=()=>{te=!1,Oe.visible=!1,be.x=-6.2,be.z=-2.2,be.yaw=Math.PI,vs.x=be.x,vs.z=be.z,Dt("🌿 De vuelta a la granja",1.2)},Mg=h=>{const _=mf.find(T=>T.key===h);if(!(!_||Re[h])){if(hn<_.level){Rt.error(),Dt(`Necesitas casa nivel ${_.level} para construir esto`,1.8);return}if(nn<_.cost){Rt.error(),gs=.5,Dt(`Te faltan ${_.cost-nn} 🪙 para ${_.label.toLowerCase()}`,1.6);return}zs(-_.cost),Re[h]=!0,sa(),On(new O(60+_.x,1,60+_.z),[16767050,16774056,9425770,16224179],16,3),tn(new O(60+_.x,1.5,60+_.z),`${_.icon} ¡Listo!`,"#ffe36e",22),Rt.upgrade(),kn()}},wg=()=>{const h=xs;if(h)if((h.kind!=="pond"||Xt.state==="idle")&&(be.act=1),h.kind==="plot"&&h.plot)h.plot.state==="empty"?ag(h.plot):h.plot.state==="ready"?Pd(h.plot):h.plot.watered?Dt("Esta parcela ya está regada 💧",1.2):Ud(h.plot);else if(h.kind==="door")_g();else if(h.kind==="exit")bg();else if(h.kind==="workbench")cg();else if(h.kind==="homeitem"&&h.item)Mg(h.item);else if(h.animal){const _=h.animal;!_.baby&&_.kind!=="chicken"&&_.timer<=0?Id(_):dg(_)}else if(h.kind==="trough")Dd();else if(h.kind==="dog")xg();else if(h.kind==="hire")Xl();else if(h.kind==="pen"&&h.penId!=null)hg(h.penId);else if(h.kind==="buy"&&h.penId!=null)Ld("chicken",h.penId);else if(h.kind==="truck"){const _=lf(),T=yd();if(_<=0){Rt.error(),Dt("Carga la camioneta con 1-0 y luego pulsa E para vender",1.8);return}if(Un){const V=Math.min(ii[Un.id],Math.max(0,Un.need-Un.done));V>0&&(Un.done+=V)}zs(T);for(const V of Object.keys(ii))ii[V]=0;Zl(),Wn.sales=(Wn.sales||0)+1,tn(new O(-12.4,2,-.5),`+${T} 🪙`,"#ffd84a",24),On(new O(-12.4,1,-.5),[16767050,16773560,9425770],14,3),Rt.ready(),Dt(`¡Venta enviada! +${T} 🪙 🚚`,2),Jm(),kn()}else h.kind==="barrel"?gn>=In?Dt("El pozo ya está lleno 💧",1.2):kd(8):h.kind==="pond"&&(Xt.state==="bite"?gg():Xt.state==="cast"?Dt("Aún no pica… espera un poco 🎣",1.2):gn<In?kd(In-gn):mg())},gf=[];for(let h=0;h<12;h++){const _=new qn({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),T=new lt(g.puff,_);T.visible=!1,T.castShadow=!1,s.add(T),gf.push({m:T,mt:_,v:new O,life:0,max:1})}let xf=0;gd=vg(),Cd(),xc(),Zl(),M.textContent=String(nn),Dc(),Md(),wd(),_s(),va(),Un?ff():_d(),Ed(),gd&&(Dt("💾 Partida recuperada",2.2),pa=0),o("pagehide",()=>Uc()),o("beforeunload",()=>Uc()),document.addEventListener("visibilitychange",()=>{document.hidden&&Uc()},{signal:a});const vf=new O,Qn=new O,Sg=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let Fd=1,zd=1;const yf=(h,_,T)=>(vf.set(h,_,T).project(e),{x:(vf.x*.5+.5)*Fd,y:(1-(vf.y*.5+.5))*zd}),ya=(h,_,T,V,Z)=>{if(!h)return;if(!Z){h.style.display!=="none"&&(h.style.display="none");return}const J=yf(_,T,V);h.style.display="block",h.style.transform=`translate(-50%,-100%) translate(${J.x.toFixed(1)}px,${(J.y+Math.sin(qt*4+_)*4).toFixed(1)}px)`},sr=(h,_,T)=>Jn.some((V,Z)=>Z!==T&&V.task===h&&V.target===_),Eg=h=>{Tr();for(let _=0;_<Jn.length;_++){const T=Jn[_],V=fa[_];T.cd=Math.max(0,T.cd-h);const Z=()=>{for(let ve=0;ve<10;ve++){const qe=-10.4+ht(-2.2,2.2),He=-3.2+ht(-1.8,2.2);if(!ke(qe,He)){T.tx=qe,T.tz=He;return}}T.tx=-9.2,T.tz=-2.4};if(T.task==="idle"&&(T.wait-=h,T.wait<=0&&T.cd<=0)){let ve=!1;const qe=Qi==="auto"||Qi==="harvest",He=Qi==="auto"||Qi==="water",Ie=Qi==="auto"||Qi==="animals";if(qe){for(let ze=0;ze<sn.length;ze++)if(sn[ze].state==="ready"&&!sr("harvest",ze,_)){T.task="harvest",T.target=ze,ve=!0;break}}if(!ve&&Ie){for(let ze=0;ze<Ei.length;ze++)if(!sr("egg",ze,_)){T.task="egg",T.target=ze,ve=!0;break}}if(!ve&&Ie)for(let ze=0;ze<bn.length;ze++){const Ye=bn[ze];if(Ye.kind!=="chicken"&&!Ye.baby&&Ye.timer<=0&&!sr("animal",ze,_)){T.task="animal",T.target=ze,ve=!0;break}}if(!ve&&He&&(gn>0||d))for(let ze=0;ze<sn.length;ze++){const Ye=sn[ze];if(Ye.state==="growing"&&!Ye.watered&&!sr("water",ze,_)){T.task="water",T.target=ze,ve=!0;break}}if(!ve&&Qi!=="auto"){for(let ze=0;ze<sn.length&&!ve;ze++)if(sn[ze].state==="ready"&&!sr("harvest",ze,_)){T.task="harvest",T.target=ze,ve=!0;break}for(let ze=0;ze<Ei.length&&!ve;ze++)if(!sr("egg",ze,_)){T.task="egg",T.target=ze,ve=!0;break}for(let ze=0;ze<bn.length&&!ve;ze++){const Ye=bn[ze];if(Ye.kind!=="chicken"&&!Ye.baby&&Ye.timer<=0&&!sr("animal",ze,_)){T.task="animal",T.target=ze,ve=!0;break}}for(let ze=0;ze<sn.length&&!ve;ze++){const Ye=sn[ze];if((gn>0||d)&&Ye.state==="growing"&&!Ye.watered&&!sr("water",ze,_)){T.task="water",T.target=ze,ve=!0;break}}}ve||(Z(),T.wait=ht(1.2,2.4),T.cd=.6)}let J=T.tx,ue=T.tz,Pe=.35,De=!1,Ve=!1;const Ke=wi.find(ve=>ve.built&&ve.id!==0&&T.x>=ve.x1+.2&&T.x<=ve.x2-.2&&T.z>=ve.z1+.2&&T.z<=ve.z2-.2);if(Ke){let ve=T.task==="idle";if(!ve){if(T.task==="harvest"||T.task==="water"){const qe=sn[T.target];qe&&(ve=!(qe.x>=Ke.x1&&qe.x<=Ke.x2&&qe.z>=Ke.z1&&qe.z<=Ke.z2))}else if(T.task==="animal"){const qe=bn[T.target];qe&&(ve=qe.penId!==Ke.id)}else if(T.task==="egg"){const qe=Ei[T.target];qe&&(ve=!(qe.x>=Ke.x1&&qe.x<=Ke.x2&&qe.z>=Ke.z1&&qe.z<=Ke.z2))}}if(ve){const qe=Ke.gateX,He=Ke.z2+1.1,Ie=Ke.z2-.75,ze=Math.abs(T.x-qe)<.95&&T.z>Ie-.2;J=qe,ue=ze?He:Ie,Pe=.28,Ve=!0}}if(!Ve){if(T.task==="harvest"||T.task==="water"){const ve=sn[T.target];!ve||T.task==="harvest"&&ve.state!=="ready"||T.task==="water"&&!(ve.state==="growing"&&!ve.watered)?(T.task="idle",T.wait=.2):(J=ve.x,ue=ve.z+.55,Pe=.55,De=Math.hypot(T.x-J,T.z-ue)<Pe)}else if(T.task==="animal"){const ve=bn[T.target];if(!ve||ve.kind==="chicken"||ve.baby||ve.timer>0)T.task="idle",T.wait=.2;else{const qe=Ds(ve.penId),He=ve.x,Ie=ve.z+(ve.kind==="cow"?.9:.7);if(T.x>=qe.x1+.2&&T.x<=qe.x2-.2&&T.z>=qe.z1+.2&&T.z<=qe.z2-.2)J=He,ue=Ie,Pe=.85,De=Math.hypot(T.x-He,T.z-Ie)<.95;else{const Ye=qe.gateX,gt=qe.z2+1,Lt=qe.z2-.85,mt=Math.abs(T.x-Ye)<1&&Math.abs(T.z-gt)<1.1,Vt=Math.abs(T.x-Ye)<.95&&T.z<gt&&T.z>Lt-.3;J=Ye,ue=mt||Vt?Lt:gt,Pe=.28,De=!1}}}else if(T.task==="egg"){const ve=Ei[T.target];if(!ve)T.task="idle",T.wait=.2;else{const qe=wi.find(He=>ve.x>=He.x1&&ve.x<=He.x2&&ve.z>=He.z1&&ve.z<=He.z2)??null;if(qe)if(T.x>=qe.x1+.2&&T.x<=qe.x2-.2&&T.z>=qe.z1+.2&&T.z<=qe.z2-.2)J=ve.x,ue=ve.z,Pe=.6,De=Math.hypot(T.x-ve.x,T.z-ve.z)<.7;else{const Ie=qe.gateX,ze=qe.z2+1,Ye=qe.z2-.85,gt=Math.abs(T.x-Ie)<1&&Math.abs(T.z-ze)<1.1,Lt=Math.abs(T.x-Ie)<.95&&T.z<ze&&T.z>Ye-.3;J=Ie,ue=gt||Lt?Ye:ze,Pe=.28,De=!1}else J=ve.x,ue=ve.z,Pe=.6,De=Math.hypot(T.x-J,T.z-ue)<Pe}}}if(De){if(T.move=bs(T.move,0,10,h),T.workT+=h,T.workT>.45){if(T.task==="harvest"){const ve=sn[T.target];ve&&ve.state==="ready"&&(Pd(ve),tn(new O(ve.x,1.8,ve.z),"✅","#fff2b8",16,.9))}else if(T.task==="water"){const ve=sn[T.target];ve&&ve.state==="growing"&&!ve.watered&&Ud(ve)&&tn(new O(ve.x,1.8,ve.z),"💧","#cfefff",16,.9)}else if(T.task==="animal"){const ve=bn[T.target];ve&&ve.kind!=="chicken"&&!ve.baby&&ve.timer<=0&&(Id(ve),tn(new O(ve.x,2.2,ve.z),"✅","#fff2b8",16,.9))}else if(T.task==="egg"){const ve=Ei[T.target];if(ve){Tn.egg++,Wn.animalGoods++,_s(),tn(new O(ve.x,.95,ve.z),"+1 🥚","#fff2b8",18),On(new O(ve.x,.35,ve.z),[16767050,16774872,16769902],7,2.2),Rt.egg(),ve.group.removeFromParent();const qe=T.target;Ei.splice(qe,1);for(const He of Jn)He.task==="egg"&&(He.target===qe?(He.task="idle",He.target=-1):He.target>qe&&He.target--)}}T.task="idle",T.target=-1,T.workT=0,T.wait=ht(.4,1),T.cd=.4}}else{T.workT=0;const ve=J-T.x,qe=ue-T.z,He=Math.hypot(ve,qe);if(He>Pe){const ze=T.x,Ye=T.z,gt=Math.min(He-Pe*.5,2.4*h),Lt=T.x+ve/He*gt,mt=T.z+qe/He*gt;let Vt=!1,Mn=!1;if(ke(Lt,T.z)||(T.x=Lt,Vt=!0),ke(T.x,mt)||(T.z=mt,Mn=!0),!Vt&&!Mn){const ui=-qe/He*gt,F=ve/He*gt,Xe=Math.random()<.5?1:-1;ke(T.x+ui*Xe,T.z+F*Xe)?ke(T.x-ui*Xe,T.z-F*Xe)?(T.task="idle",T.target=-1,T.wait=.8,T.cd=1,Z()):(T.x-=ui*Xe,T.z-=F*Xe,Vt=!0):(T.x+=ui*Xe,T.z+=F*Xe,Vt=!0)}const Ut=Math.hypot(T.x-ze,T.z-Ye);T.move=bs(T.move,Ut>5e-4?1:0,10,h),T.phase+=Ut*3.4,Ut>1e-4&&(T.yaw=Eo(T.yaw,Math.atan2(T.x-ze,T.z-Ye),1-Math.exp(-10*h)))}else T.move=bs(T.move,0,10,h),T.task==="idle"&&(T.wait-=h*.5)}if(V){V.group.visible=!te,V.group.position.set(T.x,0,T.z),V.group.rotation.y=T.yaw;const ve=Math.sin(T.phase)*.6*T.move;V.legs[0].rotation.x=ve,V.legs[1].rotation.x=-ve,V.arms[0].rotation.x=-ve*.8,V.arms[1].rotation.x=ve*.8,V.head.rotation.y=Math.sin(qt*.9+_)*.15*(1-T.move),V.group.position.y=Math.abs(Math.sin(T.phase))*.04*T.move}}};function Tg(h){const _=Qt(h,0,.05);!la&&r.has("KeyP")&&Td(!ks),r.has("KeyT")&&Ad(),r.has("KeyM")&&Rd();const T=ks||la,V=T?0:_*Da[Kr];qt+=V,u+=V*1.5,Math.floor(u)!==xd&&(xd=Math.floor(u),wd());const Z=.5-.5*Math.cos(u%1440/1440*rs),J=te;D.intensity=J?.25:(1.55+.95*Z)*(1-.38*Si),U.intensity=J?1.15:(.85+.45*Z)*(1-.22*Si),K.intensity=J?.15:(.25+.25*Z)*(1-.2*Si);const ue=Qt(1-Z*1.15,0,.55);J?(s.background=new vt(15984328),s.fog=null,U.color.setHSL(.1,.25,.95),U.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof wr||(s.fog=new wr(14676991,28,78)),s.fog.color.setHSL(.58,.35,Qt(.9-ue*.55-Si*.12,.18,.92)),s.fog.near=26-Si*6,s.fog.far=78-Si*18,s.background=re,U.color.setHSL(.58,.25,Qt(.92-ue*.45,.25,.95)),U.groundColor.setHSL(.28,.28,Qt(.45-ue*.2,.12,.5))),_e.opacity=J?0:1-Si*.35,_e.transparent=!0,_e.emissiveIntensity=.15+Z*.25,_e.color.setHSL(0,0,Qt(1-ue*.35,.55,1)),$r.visible=!J&&Si>.01;const Pe=.1;ua-=V;const De=10;if(eo=eo-V,eo<=0&&(eo=De,!d&&Math.random()<Pe*(De/60))){d=!0,Rc=ht(120,600),ua=Rc;for(const Ye of sn)Ye.state==="growing"&&!Ye.watered&&(Ye.watered=!0,Ye.waterDrop.visible=!0);Dt("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos y el barril se llena",2.6)}if(d&&ua<=0&&(d=!1,Dt("🌤️ Vuelve a salir el sol",1.8)),Si=bs(Si,d?1:0,2.2,_),$r.visible=!te&&Si>.01,wt.intensity=te?1.4:0,Si>.01&&V>0){const Ye=15*V;for(let gt=0;gt<af;gt++){let Lt=ps[gt*6+1]-Ye;Lt<0&&(Lt+=ud),ps[gt*6+1]=Lt,ps[gt*6+4]=Lt-.45}cf.needsUpdate=!0}$r.visible&&(dd.opacity=.46*Si);const Ve=Qt((ue-.18)/.35,0,1)*(te?0:1);for(const Ye of pd){Ye.phase+=_*Ye.sp,Ye.m.position.x=Ye.base.x+Math.sin(Ye.phase)*.6,Ye.m.position.z=Ye.base.z+Math.cos(Ye.phase*.8)*.6,Ye.m.position.y=Ye.base.y+Math.sin(Ye.phase*1.6)*.25;const gt=Ye.m.material;gt.opacity=Ve*(.35+.65*(.5+.5*Math.sin(Ye.phase*2.3))),Ye.m.visible=gt.opacity>.02}d&&(gn=Qt(gn+V*.8,0,In));const Ke=Qt(gn/In,0,1),ve=Math.max(.02,Ke);jh.scale.set(1,ve,1),jh.position.y=.2+.5*ve/2,$h.scale.y=Math.max(.05,Ke*11),$h.position.y=.4+.06*Math.max(.05,Ke*11)/2,ng(_,Z),Zr-=_,Zr<=0&&(Uc(),Zr=20);const qe=Sg();Fd=qe.w,zd=qe.h,xe.textContent=`💧 Agua: ${Math.floor(gn)}/${In}`,xe.style.display=te?"none":"block";const He=e.aspect||1,Ie=te?45:40;if(e.fov!==Ie&&(e.fov=Ie,e.near=.1,e.far=te?40:160,e.updateProjectionMatrix()),te){const Lt=Math.cos(be.pitch);e.position.set(be.x,1.62,be.z),e.lookAt(be.x+Math.sin(be.yaw)*Lt*2.2,1.62+Math.sin(be.pitch)*2.2,be.z+Math.cos(be.yaw)*Lt*2.2)}else{const Ye=Qt(13.6/(Math.tan(ai.degToRad(Ie/2))*He),22,40),gt=ai.degToRad(50),Lt=Qt(be.x,-10.5,12.5),mt=Qt(be.z,-7.5,7.5);vs.x=bs(vs.x,Lt,4.5,_),vs.z=bs(vs.z,mt,4.5,_);const Vt=vs.x,Mn=vs.z;e.position.set(Vt,.6+Math.sin(gt)*Ye,Mn+Math.cos(gt)*Ye),e.lookAt(Vt,.6,Mn)}e.updateMatrixWorld();const ze=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:r.has("Digit6")?5:r.has("Digit7")?6:r.has("Digit8")?7:r.has("Digit9")?8:r.has("Digit0")?9:-1;if(ze>=0)if(!te&&xs&&xs.kind==="buy"&&xs.penId!=null&&ze<=3){const gt=["chicken","sheep","cow","pig"][ze];Ld(gt,xs.penId)}else if(!te&&xs&&xs.kind==="truck"){const Lt=["wheat","carrot","berry","pumpkin","melon","egg","milk","wool","truffle","fish"][ze],mt=Cc[Lt];Tn[Lt]>0?(Tn[Lt]--,ii[Lt]++,_s(),Zl(),Rt.plant(),tn(new O(-12.4,1.2,-.5),`${mt.icon} cargado`,"#ffe36e",16,.8)):(Rt.error(),Dt(`No tienes ${mt.name.toLowerCase()} en la despensa`,1.2))}else ze<=4&&ze!==Us&&(Us=ze,Dc());if(T){se.style.display="none",ma="";for(const Ye of sn)Ye.frame.visible=!1;xs=null}else{let Ye=0;if(te){let F=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);let Xe=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(Xe+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Xe-=1),be.yaw+=F*V*2.6,Xe!==0){const Pt=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*Xe,dn=be.x,Xn=be.z,ts=be.x+Math.sin(be.yaw)*Pt*V;ke(ts,be.z)||(be.x=ts);const Os=be.z+Math.cos(be.yaw)*Pt*V;ke(be.x,Os)||(be.z=Os),Ye=Math.hypot(be.x-dn,be.z-Xn)}}else{let F=0,Xe=0;(i.has("KeyW")||i.has("ArrowUp"))&&(Xe-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Xe+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);const Pt=Math.hypot(F,Xe);if(Pt>0){F/=Pt,Xe/=Pt;const dn=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,Xn=be.x,ts=be.z,Os=be.x+F*dn*V;ke(Os,be.z)||(be.x=Os);const yi=be.z+Xe*dn*V;ke(be.x,yi)||(be.z=yi),Ye=Math.hypot(be.x-Xn,be.z-ts),be.yaw=Eo(be.yaw,Math.atan2(F,Xe),1-Math.exp(-14*V))}}be.phase+=Ye*3.2,be.move=bs(be.move,Ye>1e-4?1:0,12,V),be.act=Math.max(0,be.act-V*3.2),Ns.position.set(be.x,0,be.z),Ns.rotation.y=be.yaw,Ns.visible=!te;const gt=Math.sin(be.phase)*.7*be.move;if(Sc[0].rotation.x=gt,Sc[1].rotation.x=-gt,ca[0].rotation.x=-gt*.85,ca[1].rotation.x=gt*.85,ca[0].rotation.z=.14+Math.sin(qt*1.8)*.025,ca[1].rotation.z=-.14-Math.sin(qt*1.8)*.025,hs.position.y=Math.abs(Math.sin(be.phase))*.055*be.move+Math.sin(qt*2)*.006,hs.rotation.x=be.move*.06,ds.rotation.y=Math.sin(qt*.8)*.08*(1-be.move),nr){const F=be.move;if(of){const Xe=of,Pt=Math.sin(be.phase),dn=be.act>0?Math.sin(Qt(1-be.act,0,1)*Math.PI):0;Xe.hips.position.y=-.44+Math.abs(Pt)*.045*F+Math.sin(qt*2.2)*.006,Xe.hips.rotation.x=F*.08+dn*.2,Xe.hips.rotation.z=Pt*.04*F,Xe.legL.rotation.x=Pt*.72*F,Xe.legR.rotation.x=-Pt*.72*F,Xe.armL.rotation.x=-Pt*.62*F+Math.sin(qt*1.7)*.05*(1-F)-dn*1.5,Xe.armR.rotation.x=Pt*.62*F-Math.sin(qt*1.7)*.05*(1-F)-dn*1.5,Xe.armL.rotation.z=-1.2-dn*.25,Xe.armR.rotation.z=1.2+dn*.25,Xe.head.rotation.x=-.03*F+Math.sin(qt*1.3)*.03*(1-F)+dn*.22,Xe.head.rotation.y=Math.sin(qt*.8)*.12*(1-F),nr.position.y=0,nr.rotation.set(0,0,0)}else nr.position.y=Math.abs(Math.sin(be.phase))*.07*F+Math.sin(qt*2)*.008,nr.rotation.x=F*.1+Math.sin(be.phase*2)*.025*F,nr.rotation.z=Math.sin(be.phase)*.055*F,nr.rotation.y=Math.sin(qt*.8)*.06*(1-F)}{const F=be.x-It.x,Xe=be.z-It.z,Pt=Math.hypot(F,Xe);let dn=0;if(Pt>1.75){const yi=Math.min(6.4,2.5+(Pt-1.75)*1.9),Bs=It.x,rr=It.z,kc=It.x+F/Pt*yi*V;ke(kc,It.z)||(It.x=kc);const Fc=It.z+Xe/Pt*yi*V;ke(It.x,Fc)||(It.z=Fc),dn=Math.hypot(It.x-Bs,It.z-rr),It.yaw=Eo(It.yaw,Math.atan2(F,Xe),1-Math.exp(-10*V)),It.phase+=dn*4.2}else Pt>.5&&(It.yaw=Eo(It.yaw,Math.atan2(F,Xe),1-Math.exp(-4*V)));if(Pt>11&&!ke(be.x,be.z)){const yi=be.x-Math.sin(be.yaw)*1.8,Bs=be.z-Math.cos(be.yaw)*1.8;ke(yi,Bs)||(It.x=yi,It.z=Bs)}const Xn=dn>5e-4||Pt>1.75;It.happy>0&&(It.happy=Math.max(0,It.happy-V));const ts=It.happy>0,Os=ts?Math.abs(Math.sin(qt*9))*.22:0;Ji.position.set(It.x,(Xn?Math.abs(Math.sin(It.phase))*.07:0)+Os,It.z),Ji.rotation.y=It.yaw+(ts?Math.sin(qt*9)*.35:0),Tc.rotation.y=Math.sin(qt*(ts?24:Xn?16:7))*(ts?.7:Xn?.55:.35),ir.rotation.x=Xn?Math.sin(It.phase*2)*.08:-.08+Math.sin(qt*2)*.03,Ac&&(Ac.rotation.z=Xn?Math.sin(It.phase)*.06:0,Ac.rotation.x=Xn?Math.abs(Math.sin(It.phase))*.06:Math.sin(qt*1.6)*.015)}const Lt=Math.hypot(be.x+6.2,be.z+3.1)<2.5;bt.rotation.y=bs(bt.rotation.y,Lt?1.25:0,7,V),ha<1&&(ha=Math.min(1,ha+V*2.4),un.scale.setScalar(.9+.1*y0(ha)));for(const F of sn){if(F.state==="growing"){F.t+=V;const Xe=F.watered,Pt=1+(Z-.5)*1,dn=Xe?F.crop.grow*.5*Pt:F.crop.grow*Pt,Xn=F.t>=dn?2:F.t>=dn*.45?1:0;Xn!==F.stage&&(F.stage=Xn,ql(F,Xn)),F.t>=dn&&(F.state="ready",F.glow.visible=!0,tn(new O(F.x,1.05,F.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(be.x-F.x,be.z-F.z)<9&&Rt.ready())}F.cropGroup&&(F.pop<1&&(F.pop=Math.min(1,F.pop+V*4.6)),F.cropGroup.rotation.z=Math.sin(qt*1.7+F.col*1.3+F.row*.8)*(F.state==="ready"?.04:.022),F.cropGroup.position.y=.16+(F.state==="ready"?Math.sin(qt*2.6+F.col+F.row)*.02:0),F.cropGroup.scale.setScalar(Math.max(.01,y0(F.pop)))),F.state==="ready"&&(F.glowMat.opacity=.5+.3*Math.sin(qt*4+F.col+F.row),F.sparkleT-=V,F.sparkleT<=0&&(F.sparkleT=ht(1.2,2.4),Math.abs(F.x-be.x)+Math.abs(F.z-be.z)<11&&tn(new O(F.x+ht(-.3,.3),1.15,F.z+ht(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const F of bn){F.baby&&(F.grow=Math.min(1,F.grow+V/120),F.grow>=1&&(F.baby=!1,tn(new O(F.x,1.2,F.z),"🐣 ¡Creció!","#ffe36e",18))),F.breedCd=Math.max(0,F.breedCd-V),F.kind==="chicken"?F.baby||(F.timer<=0?Ei.length<8?(pg(F),F.timer=ht(11,16)):F.timer=.6:F.timer-=V):F.eat<=0&&!F.baby&&(F.timer=Math.max(0,F.timer-V));let Xe=!1;const Pt=F.slot%5,dn=7.02+Pt*.29,Xn=1.92+Pt%2*.12;if(F.eat>0)F.eat-=V,Xe=sd(F,dn,Xn,F.kind==="chicken"?2.7:F.kind==="sheep"?2:F.kind==="pig"?1.25:1.5,V),Xe||(F.yaw=Eo(F.yaw,0,1-Math.exp(-8*V)),F.head.rotation.x=.5+Math.sin(qt*7+F.slot)*.1);else if(F.wait>0)F.wait-=V;else if(F.hasTarget)Xe=sd(F,F.tx,F.tz,F.speed,V),Xe||(F.hasTarget=!1,F.wait=ht(1.1,3.2));else{const yi=Ds(F.penId),Bs=F.kind==="cow",rr=yi.x1+(Bs?1.2:.8),kc=yi.x2-(Bs?1.2:.8),Fc=yi.z1+.8,Ag=yi.z2-.8;for(let Od=0;Od<14&&!F.hasTarget;Od++){const _f=ht(rr,kc),bf=ht(Fc,Ag);$m(F.penId,_f,bf)&&Math.hypot(_f-F.x,bf-F.z)>.7&&(F.tx=_f,F.tz=bf,F.hasTarget=!0)}F.hasTarget||(F.wait=.4)}const ts=Xe?Math.abs(Math.sin(F.phase))*(F.kind==="chicken"?.045:F.kind==="cow"?.05:.02):0,Os=F.baby?.55+.45*F.grow:1;if(F.group.scale.setScalar(Os),F.group.position.set(F.x,ts,F.z),F.group.rotation.y=F.yaw,F.kind==="chicken"?(F.group.rotation.z=Xe?Math.sin(F.phase)*.1:0,F.eat<=0&&(F.head.rotation.x=Xe?Math.sin(F.phase*2)*.12:Math.max(0,Math.sin(qt*2.6+F.slot*1.9))**3*.85)):F.kind==="sheep"&&F.fluff?(F.fluff.scale.setScalar(.42+.58*Qt(1-F.timer/uf,0,1)),F.head.rotation.x=Xe?Math.sin(F.phase*2)*.08:.06*Math.sin(qt*1.4+F.slot)):(F.tail&&(F.tail.rotation.z=Math.sin(qt*4.5+F.slot)*.35),F.eat<=0&&(F.head.rotation.x=Xe?Math.sin(F.phase*2)*.05:0)),F.glb){const Bs=F.eat>0&&Math.hypot(F.x-dn,F.z-Xn)<.4?.23+Math.sin(qt*7+F.slot)*.05:Xe?Math.sin(F.phase*2)*.045:Math.sin(qt*1.3+F.slot)*.015;if(F.glb.rotation.x=bs(F.glb.rotation.x,Bs,10,V),F.kind==="sheep"&&F.glb.scale.setScalar(.84+.16*Qt(1-F.timer/uf,0,1)),(F.kind==="cow"||F.kind==="pig")&&(F.glb.rotation.y=Math.sin(qt*1.1+F.slot)*.04),F.legs){F.gait=bs(F.gait,Xe?1:0,9,V);const rr=Math.sin(F.phase*2)*.58*F.gait;F.legs[0].rotation.x=rr,F.legs[1].rotation.x=-rr,F.legs[2].rotation.x=-rr,F.legs[3].rotation.x=rr,F.glb.rotation.z=Math.sin(F.phase)*.035*F.gait}}}for(let F=Ei.length-1;F>=0;F--){const Xe=Ei[F];if(Xe.age+=V,Xe.group.scale.setScalar(Math.min(1,.15+Xe.age*3.2)*(1+Math.sin(Xe.age*5)*.035)),Xe.group.position.y=.1+Math.sin(Xe.age*3+Xe.x)*.015,Math.hypot(be.x-Xe.x,be.z-Xe.z)<.74){Tn.egg++,Wn.animalGoods++,_s(),tn(new O(Xe.x,.95,Xe.z),"+1 🥚","#fff2b8",18),On(new O(Xe.x,.35,Xe.z),[16767050,16774872,16769902],7,2.2),Rt.egg(),Xe.group.removeFromParent(),Ei.splice(F,1);for(const Pt of Jn)Pt.task==="egg"&&(Pt.target===F?(Pt.task="idle",Pt.target=-1):Pt.target>F&&Pt.target--);kn()}}if(Ui>0&&(Ui-=V,Ui<=0&&(Ui=0,Ar.visible=!0,kn())),te||Eg(V),Xt.state!=="idle"&&(Math.hypot(be.x-13.8,be.z-8.8)>3.7?(Xt.state="idle",Xt.t=0,St.visible=!1,_t.visible=!1):Xt.state==="cast"?(Xt.t-=V,Xt.t<=0&&(Xt.state="bite",Xt.t=.95,Rt.bite(),tn(new O(Xt.x,.7,Xt.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Xt.t-=V,Xt.t<=0&&(Xt.state="idle",St.visible=!1,_t.visible=!1,Dt("Se escapó el pez… 🐟",1.6)))),St.visible){St.position.y=.06+Math.sin(qt*5.5)*.018+(Xt.state==="bite"?Math.abs(Math.sin(qt*22))*.07:0);const F=1.5+Math.sin(qt*(Xt.state==="bite"?12:4.2))*.25;_t.scale.set(F,F,1),_t.position.set(Xt.x,.045,Xt.z)}xs=yg(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&wg(),r.has("KeyF")&&Dd();let mt="",Vt=!1,Mn=!1;for(const F of sn)F.frame.visible=!1;const Ut=xs;if(Ut){if(Ut.kind==="plot"&&Ut.plot){const F=Ut.plot;if(F.frame.visible=!0,Qn.set(F.x,1.15,F.z),F.state==="empty"){const Xe=dr[Us];nn>=Xe.cost?mt=`<kbd>E</kbd>Plantar ${Xe.icon} ${Xe.name}<span class="cost">${Xe.cost} 🪙</span>`:(Vt=!0,mt=`Sin monedas para ${Xe.icon} ${Xe.name} (${Xe.cost} 🪙)`)}else if(F.state==="growing"){const Xe=Math.max(0,F.crop.grow-F.t),Pt=Math.round(Qt(F.t/F.crop.grow,0,1)*100);F.watered?(Vt=!0,mt=`💧 ${F.crop.icon} ${F.crop.name} · ${Math.ceil(Xe)} s<span class="bar"><i style="width:${Pt}%"></i></span>`):mt=`<kbd>E</kbd>Regar ${F.crop.icon} ${F.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${Pt}%"></i></span>`}else mt=`<kbd>E</kbd>Cosechar ${F.crop.icon} ${F.crop.name}<span class="gain">+1 a despensa</span>`}else if(Ut.kind==="door")Qn.set(-6.2,2.8,-2.95),mt="<kbd>E</kbd>Entrar en la casa 🛖";else if(Ut.kind==="exit")Qn.set(60,1.1,62.15),mt="<kbd>E</kbd>Salir a la granja 🌿";else if(Ut.kind==="workbench"){Qn.set(62.1,1.3,58.2);const F=df();hn>=3?(Vt=!0,mt="🏡 ¡Casa al máximo nivel!"):nn>=F?mt=`<kbd>E</kbd>Mejorar casa · nivel ${hn+1}<span class="cost">${F} 🪙</span>`:(Vt=!0,mt=`🛠️ Mejorar a nivel ${hn+1} · faltan ${F-nn} 🪙`)}else if(Ut.kind==="homeitem"&&Ut.item){const F=mf.find(Xe=>Xe.key===Ut.item);F&&(Qn.set(60+F.x,1.2,60+F.z),hn<F.level?(Vt=!0,mt=`${F.icon} ${F.label} · requiere nivel ${F.level}`):nn>=F.cost?mt=`<kbd>E</kbd>Construir ${F.icon} ${F.label}<span class="cost">${F.cost} 🪙</span>`:(Vt=!0,mt=`${F.icon} ${F.label} · faltan ${F.cost-nn} 🪙`))}else if(Ut.kind==="trough")Qn.set(7.75,1.3,2.65),Ui<=0?mt='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(Vt=!0,mt=`🌾 Comedero listo en ${Math.ceil(Ui)} s`);else if(Ut.kind==="barrel")Qn.set(-2.6,1.6,-5.5),gn>=In?(Vt=!0,mt=`💧 Pozo lleno (${gn}/${In})`):mt=`<kbd>E</kbd>Recoger agua del pozo<span class="gain">+8 💧</span><span class="cost">${gn}/${In}</span>`;else if(Ut.animal){const F=Ut.animal;Qn.set(F.x,F.kind==="cow"?2.25:F.kind==="pig"?1.3:1.5,F.z),F.kind==="chicken"?mt='<kbd>E</kbd>Mover gallina a otro corral<span class="cost">📦</span>':F.baby?mt=`<kbd>E</kbd>Mover bebé ${F.kind==="cow"?"ternero":F.kind==="sheep"?"cordero":"lechón"}<span class="cost">${Math.round(F.grow*100)}%</span>`:F.kind==="cow"?F.timer<=0?mt='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':mt=`<kbd>E</kbd>Mover vaca · leche en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.kind==="pig"?F.timer<=0?mt='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':mt=`<kbd>E</kbd>Mover cerdo · trufa en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.timer<=0?mt='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':mt=`<kbd>E</kbd>Mover oveja · lana en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`}else if(Ut.kind==="pond")Qn.set(Xt.x,.5,Xt.z),Xt.state==="bite"?(Mn=!0,mt="<kbd>E</kbd>¡Tira del anzuelo ahora!"):Xt.state==="cast"?(Vt=!0,mt="🎣 Esperando que pique…"):gn<In?mt=`<kbd>E</kbd>Recoger agua del estanque<span class="gain">llenar 💧</span><span class="cost">${gn}/${In}</span>`:mt="<kbd>E</kbd>Pescar en el estanque 🎣";else if(Ut.kind==="dog")Qn.set(It.x,1.2,It.z),mt="<kbd>E</kbd>Acariciar a Toby 🐶";else if(Ut.kind==="truck"){Qn.set(-11.6,1.8,-.5);const F=lf(),Xe=yd();F>0?mt=`<kbd>1</kbd>-<kbd>0</kbd> cargar · <kbd>E</kbd> vender carga<span class="gain">+${Xe} 🪙</span>`:mt='<kbd>1</kbd>🌾 <kbd>2</kbd>🥕 <kbd>3</kbd>🍓 <kbd>4</kbd>🎃 <kbd>5</kbd>🍈 <kbd>6</kbd>🥚 <kbd>7</kbd>🥛 <kbd>8</kbd>🧶 <kbd>9</kbd>🍄 <kbd>0</kbd>🐟 <span class="cost">cargar</span>'}else if(Ut.kind==="hire")Qn.set(-10.6,1.9,-3.8),Jn.length>=Jr?(Vt=!0,mt=`👷 Empleados: ${Jn.length}/${Jr} (completo)`):nn>=Qr?mt=`<kbd>E</kbd>Contratar empleado ${Jn.length}/${Jr}<span class="cost">${Qr} 🪙</span>`:(Vt=!0,mt=`👷 Contratar empleado · faltan ${Qr-nn} 🪙`);else if(Ut.kind==="pen"&&Ut.penId!=null){const F=Ds(Ut.penId);Qn.set(F.gateX,1.8,F.z2+.4),nn>=F.cost?mt=`<kbd>E</kbd>Construir ${F.name}<span class="cost">${F.cost} 🪙</span>`:(Vt=!0,mt=`🪵 ${F.name} · faltan ${F.cost-nn} 🪙`)}else if(Ut.kind==="buy"&&Ut.penId!=null){const F=Ds(Ut.penId);Qn.set(F.gateX,1.8,F.z2+.4),mt=`<kbd>1</kbd>🐔25 <kbd>2</kbd>🐑45 <kbd>3</kbd>🐄90 <kbd>4</kbd>🐷60 <span class="cost">${mc(F.id).length}/${gc(F.id)}</span>`}}if(mt){const F=mt+(Vt?"|s":Mn?"|a":"|n");F!==ma&&(ma=F,se.innerHTML=mt.replace(/🪙/g,l),se.classList.toggle("soft",Vt),se.classList.toggle("alert",Mn),se.style.display="flex");const Xe=yf(Qn.x,Qn.y,Qn.z);se.style.transform=`translate(-50%,-100%) translate(${Xe.x.toFixed(1)}px,${(Xe.y-12).toFixed(1)}px)`}else ma!==""&&(ma="",se.style.display="none");for(const F of bn)F.bubble&&ya(F.bubble,F.x,F.kind==="cow"?2.85:F.kind==="pig"?1.45:2,F.z,!te&&F.timer<=0&&F.eat<=0);ya(ye,-6.2,hn===1?4.8:6.6,-5.9,!te&&hn<3&&nn>=df()),ya(Wt,-9.4,3.8,-3.8,!te&&Jn.length<Jr),Kh.textContent=`💧 ${Math.floor(gn)}/${In}`,ya(Kh,-2.6,2.5,-5.5,!te);const ui=ii.wheat+ii.carrot+ii.berry+ii.pumpkin+ii.melon;Qh.textContent=ui>0?`🚚 ${ui}`:"🚚",ya(Qh,-11.6,2.8,-.5,!te);for(const F of Je)F.g.position.x=F.baseX+Math.sin(qt*F.sp+F.phase)*1.6;for(const F of ld){const Xe=qt*F.sp+F.ph;F.g.position.set(F.cx+Math.cos(Xe)*F.r+Math.sin(Xe*2.3)*.4,.9+Math.sin(Xe*3)*.25,F.cz+Math.sin(Xe*1.4)*F.r*.7),F.g.rotation.y=Math.sin(Xe)*.6;const Pt=Math.sin(qt*22+F.ph)*.85;F.w1.rotation.z=Pt,F.w2.rotation.z=-Pt}if(xf-=V,xf<=0){xf=.5;const F=gf.find(Xe=>Xe.life<=0);if(F){const Xe=-6.2+(hn===1?1.7:1.45),Pt=hn===1?4.52:6.16;F.m.position.set(Xe+ht(-.08,.08),Pt,-6-.85),F.v.set(ht(-.18,.26),ht(.75,1.05),ht(-.06,.1)),F.max=F.life=ht(2,2.8),F.m.visible=!0}}for(const F of gf){if(F.life<=0){F.m.visible&&(F.m.visible=!1);continue}F.life-=V;const Xe=Qt(1-F.life/F.max,0,1);F.m.position.addScaledVector(F.v,V),F.m.scale.setScalar(.2+Xe*.85),F.mt.opacity=(1-Xe)*.62,F.life<=0&&(F.m.visible=!1)}for(const F of Ic){if(F.life<=0)continue;if(F.life-=V,F.life<=0){F.mesh.visible=!1;continue}F.v.y-=9.5*V,F.mesh.position.addScaledVector(F.v,V);const Xe=.06;F.mesh.position.y<Xe&&(F.mesh.position.y=Xe,F.v.y*=-.35,F.v.x*=.6,F.v.z*=.6),F.mesh.rotation.x+=F.spin.x*V,F.mesh.rotation.y+=F.spin.y*V,F.mesh.rotation.z+=F.spin.z*V,F.mesh.scale.setScalar(Math.max(.005,F.mesh.scale.x*(1-V*.9)))}for(let F=to.length-1;F>=0;F--){const Xe=to[F];if(Xe.life-=V,Xe.life<=0){Xe.el.remove(),to.splice(F,1);continue}Xe.pos.y+=Xe.vel*V,Xe.vel=Math.max(.25,Xe.vel-V*.9);const Pt=yf(Xe.pos.x,Xe.pos.y,Xe.pos.z),dn=1-Xe.life/Xe.max,Xn=dn<.16?.55+dn/.16*.6:1.15-Math.min(.15,(dn-.16)*.45);Xe.el.style.transform=`translate(-50%,-50%) translate(${Pt.x.toFixed(1)}px,${Pt.y.toFixed(1)}px) scale(${Xn.toFixed(3)})`,Xe.el.style.opacity=(dn>.7?Qt((1-dn)/.3,0,1):1).toFixed(2)}if(Fs<io.length&&io[Fs].done()){const F=Fs===io.length-1;Fs++,Md(),Dt(F?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),Rt.goal()}}Pc=Math.max(0,Pc-_*3.6),gs=Math.max(0,gs-_*2.2),v.style.transform=`scale(${(1+Pc*.16).toFixed(3)}) rotate(${(Math.sin(qt*55)*gs*7).toFixed(2)}deg)`,pa=Math.max(0,pa-_*2.5),z.style.transform=`translateX(-50%) scale(${(1+pa*.07).toFixed(3)})`,og(),Lc>0&&(Lc-=_,j.style.opacity=Qt(Lc/.35,0,1).toFixed(2))}return{update:Tg,state:()=>({coins:nn,seed:dr[Us].id,houseLevel:hn,feedReady:Ui<=0,plots:sn.map(h=>h.state==="empty"?"empty":`${h.crop.id}:${h.state}:${Math.round(Qt(h.state==="growing"?h.t/h.crop.grow:1,0,1)*100)}%`),animals:bn.map(h=>`${h.kind}:${h.timer<=0?"ready":Math.ceil(h.timer)}`),eggs:Ei.length,player:[Number(be.x.toFixed(2)),Number(be.z.toFixed(2))],stats:Wn,goal:Fs,day:Math.floor(u/1440)+1,clock:`${String(Math.floor(u%1440/60)).padStart(2,"0")}:${String(Math.floor(u%60)).padStart(2,"0")}`,fishing:Xt.state,pantry:{...Tn}})}};function KM(s){const e=new Set;s.background instanceof Pn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Xi&&e.add(t),t instanceof sc&&t.skeleton&&e.add(t.skeleton),t instanceof lc&&e.add(t),"geometry"in t&&t.geometry instanceof an&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Gi){e.add(n);for(const i of Object.values(n))i instanceof Pn&&e.add(i);if(n instanceof Vn)for(const{value:i}of Object.values(n.uniforms))i instanceof Pn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function ZM(s,e,t){const n=new rm;n.background=new vt(11458026);const i=new Zn(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function f(m,v){window.addEventListener(m,M=>{l.isConnected&&!l.hidden&&v(M)},{signal:r.signal})}let u;function d(){r.abort(),l.remove(),n.removeFromParent();try{u?.dispose?.()}catch(m){console.warn(m)}KM(n)}try{if(u=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:f,signal:r.signal}),typeof u?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const m=new Sr(16770493,2.3);m.position.set(4,8,3),n.add(new nc(15004927,11575703,1.8),m)}return u.update(0),{api:u,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:d,failed:!1}}catch(m){throw d(),m}}function JM(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>ZM(s,i,n.aspect);let a=o(),c=a;const l=new it;l.name="Game",t.add(l);const f=new AbortController,{signal:u}=f;function d(){const w=!r();c.hud.hidden!==w&&(c.hud.hidden=w,w&&v());const R=c.scene,I=c.camera;t.background=R.background,t.environment=R.environment,t.fog=R.fog,I.getWorldPosition(n.position),I.getWorldQuaternion(n.quaternion),n.up.copy(I.up),(n.fov!==I.fov||n.zoom!==I.zoom||n.near!==I.near||n.far!==I.far)&&(n.fov=I.fov,n.zoom=I.zoom,n.near=I.near,n.far=I.far,n.updateProjectionMatrix())}function m(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function v(){c.keys.clear(),m()}function M(w){v(),c.scene.removeFromParent(),c.hud.remove(),c=w,l.add(c.scene),i.parentElement.append(c.hud),d()}try{M(a)}catch(w){throw a.dispose(),l.removeFromParent(),w}function x(w){if(w===(c!==a))return;const R=c;M(w?o():a),w||R.dispose(),e.parts.get("game")?.value===L&&e.bridge?.refreshSceneTree()}function p(){const w=c;M(o()),w===a&&(a=c),w.dispose(),e.parts.get("game")?.value===L&&e.bridge?.refreshSceneTree()}function S(w,R){if(!R)return c.keys.delete(w);c.keys.has(w)||(c.keys.add(w),c.pressed.add(w))}function b(w,R){const I=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=w*I,c.pointer.dy+=R*I}function y(w){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const R=i.getBoundingClientRect();!R.width||!R.height||(c.pointer.x=(w.clientX-R.left)*2/R.width-1,c.pointer.y=1-(w.clientY-R.top)*2/R.height)}window.addEventListener("summer:walk",w=>{const R=w.detail;if(!R||R.captured===!1)return v();R.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(R.dx)&&Number.isFinite(R.dy)&&b(R.dx,R.dy),!(typeof R.code!="string"||typeof R.down!="boolean")&&R.code!=="KeyN"&&(R.code==="MouseLeft"&&R.down?c.pressed.add("MouseLeft"):S(R.code,R.down))},{signal:u}),window.addEventListener("keydown",w=>{if(!r()||w.defaultPrevented||w.isComposing||w.metaKey||w.ctrlKey||w.altKey)return;const R=w.target===window?document.activeElement:w.target;if(!(R!==i&&R!==document.body&&R!==document.documentElement)){if(w.code==="Tab"||w.code==="Escape")return v();w.repeat||w.code==="KeyN"||(S(w.code,!0),(w.code==="Space"||w.code.startsWith("Arrow"))&&w.preventDefault())}},{signal:u}),window.addEventListener("keyup",w=>S(w.code,!1),{signal:u}),window.addEventListener("pointerdown",w=>{w.target!==i||w.button!==0||!r()||(y(w),S("MouseLeft",!0))},{signal:u,capture:!0}),window.addEventListener("pointermove",w=>{w.target!==i||!r()||(y(w),b(w.movementX,w.movementY))},{signal:u,capture:!0}),window.addEventListener("pointerup",w=>{w.button===0&&S("MouseLeft",!1)},{signal:u,capture:!0}),window.addEventListener("pointercancel",v,{signal:u,capture:!0}),window.addEventListener("blur",v,{signal:u}),window.addEventListener("focusin",w=>{w.target!==i&&v()},{signal:u}),window.addEventListener("summer:restart",p,{signal:u}),window.addEventListener("summer:settings",w=>{w.detail?.typing&&v()},{signal:u}),window.addEventListener("summer:scene",w=>{w.detail||v()},{signal:u}),document.addEventListener("visibilitychange",v,{signal:u});const L={collision:!1,testing:()=>c!==a,setMode:x,restart:p,update(w){c.pressed.has("KeyR")&&p(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(w)}catch(R){throw c.failed=!0,R}finally{m()}d()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(w){w.live!==void 0&&a.api.restore?.(w.live),w.test&&(M(o()),w.run!==void 0&&c.api.restore?.(w.run));for(const R of w.held??[])c.keys.add(R);c.pointer.x=w.x??0,c.pointer.y=w.y??0},dispose(){f.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return L}const{cos:gr,sin:mi,exp:To,hypot:Bh}=Math,Na=ai.smoothstep;function Lm(s,e){return Bh((s+14)/24,(e+20)/13)+.027*mi(s*.45)*gr(e*.32)}function QM(s,e){const t=Bh(s,e),n=24*To(-(((s-51)/34)**2+((e+68)/28)**2))+27*To(-(((s+75)/42)**2+((e+82)/36)**2))+12*To(-(((s-74)/36)**2+((e+12)/26)**2))+18*To(-(((s+57)/28)**2+((e-14)/42)**2))+9*To(-(((s+1)/24)**2+((e+99)/17)**2)),i=mi(s*.083+e*.017)*gr(e*.098)+.54*mi(s*.21+e*.056)+.31*mi(e*.17),r=(.22*mi(s*.31+e*.19)+.11*mi(e*.4)+Na(t,18,90)*(4.9+2.4*i)+n)*Na(t,1,9),o=2.55*To(-((s/11)**2+((e-1)/6.9)**2)),a=Lm(s,e),c=2.9*(1-Na(a,.64,1.13)),l=(5.6+.45*i)*(1-Na(a,.12,.86));return(r+o)*Na(a,.91,1.3)-c-l}function ew(s,e){const t=new it;t.name="Valley",s.add(t),s.fog=new wr(13097706,26,167);const n=new Sr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new nc(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=N0,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new Dh;function r(ee,ie=!0){const ye=i.load("./summer/"+ee+".png");return ye.wrapS=ye.wrapT=Ts,ye.anisotropy=4,ie&&(ye.colorSpace=An),ye.repeat.set(72,72),ye}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new Js(360,360,256,256).rotateX(-Math.PI/2),f=l.attributes.position,u=new Float32Array(3*f.count),d=new vt,m=ee=>ee*(.4+.6*Math.abs(ee/180));for(let ee=0;ee<f.count;ee++){const ie=m(f.getX(ee)),ye=m(f.getZ(ee)),Ue=QM(ie,ye);f.setXYZ(ee,ie,Ue,ye),l.attributes.uv.setXY(ee,ie/360,ye/360);const Ge=.5+.23*mi(ie*.34+mi(ye*.54))+.22*gr(ye*.41+ie*.19)+.1*mi(ie*1.6+ye*.83);d.setRGB(.62+.7*Ge,1.13+.32*Ge,.38+.19*Ge),d.multiplyScalar(.95+.13*mi(ie*.19+gr(ye*.21))+.12*mi(ye*.092+ie*.14)),d.toArray(u,3*ee)}const v=ee=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(ee)*Math.abs(ee)*256/360/(.2+Math.sqrt(.04+Math.abs(ee)/300)))));function M(ee,ie){const ye=v(ee)+v(ie)*257,Ue=(ee-f.getX(ye))/(f.getX(ye+1)-f.getX(ye)),Ge=(ie-f.getZ(ye))/(f.getZ(ye+257)-f.getZ(ye));return Ue+Ge<=1?f.getY(ye)*(1-Ue-Ge)+f.getY(ye+1)*Ue+f.getY(ye+257)*Ge:f.getY(ye+258)*(Ue+Ge-1)+f.getY(ye+1)*(1-Ge)+f.getY(ye+257)*(1-Ue)}l.setAttribute("color",new yn(u,3)),l.computeVertexNormals();const x=new qn({map:o,roughness:1,vertexColors:!0});x.onBeforeCompile=ee=>{ee.uniforms.reliefMap={value:a},ee.uniforms.rockMap={value:c},ee.vertexShader=`varying vec3 landPos; varying float slope;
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
      `)};const p=new lt(l,x);p.receiveShadow=!0,p.name="Meadow",t.add(p);let S=1277;const b=()=>(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296,y=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],L=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],w=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],R=[[-8,-7,.86],[12,-13,1.2]],I=[];for(let ee=0;ee<135;ee++){const ie=b()*Math.PI*2,ye=32+b()*79,Ue=ye*mi(ie),Ge=ye*gr(ie);if(Lm(Ue,Ge)<1.15||Math.abs(Ue)<14&&Ge<0)continue;const je=Ue>13&&Ge<0||Ue<-47?L:y;ee<58?je.push([Ue,Ge,3+b()*6]):w.push([Ue,Ge,.5+b()*2.6]),ee%4===0&&R.push([Ue+2,Ge+1,1.2+b()])}for(const ee of[.41,1.72,2.35,3.81,5.74])for(let ie=0;ie<12;ie++){const ye=ee+b()*.115;I.push([-14+23.4*gr(ye),-20+12.6*mi(ye),.4+b()*.67])}const P=Array.from({length:8},(ee,ie)=>[gr(ie*Math.PI/8),mi(ie*Math.PI/8)]);function C(ee,ie,ye){const Ue=ee==="rock_c",Ge=ee==="broad_a",je=ye.max.y-ye.min.y,he=ye.getCenter(new O),Te=new Hn,g=[],ge=new O;for(const Fe of ie){if(Fe.material.alphaTest)continue;const Se=Fe.geometry.attributes.position;for(let E=0;E<Se.count;E++)ge.fromBufferAttribute(Se,E).applyMatrix4(Fe.matrixWorld),!Ue&&ge.y<=ye.min.y+.125*je&&Te.expandByPoint(ge),(Ue||ge.y<=ye.min.y+je*(Ge?.36:.155))&&g.push(ge.clone())}Te.isEmpty()?he.y=ye.min.y:(Te.getCenter(he),he.y=Te.min.y);const A=P.map(([Fe,Se])=>{let E=1/0,re=-1/0;for(const D of g){const K=D.x-he.x,le=D.z-he.z;if(!Ue&&!Ge&&K*K+le*le>(.05*je)**2)continue;const Ae=K*Fe+le*Se;E=Math.min(E,Ae),re=Math.max(re,Ae)}const U=je*.016;return[Fe,Se,Math.min(E,-U),Math.max(re,U)]});return{center:he,outline:A}}const z=new Map,N=(ee,ie)=>ee*256+ie,k=6;function H(ee){const{x:ie,z:ye,r:Ue}=ee,Ge=Ue+5;for(let je=Math.floor((ie-Ge)/k);je<=Math.floor((ie+Ge)/k);je++)for(let he=Math.floor((ye-Ge)/k);he<=Math.floor((ye+Ge)/k);he++){const Te=N(je,he),g=z.get(Te);g?g.push(ee):z.set(Te,[ee])}}const X=(ee,ie)=>z.get(N(Math.floor(ee/k),Math.floor(ie/k)));function W(ee,ie,ye=-1/0,Ue){const Ge=X(ee,ie);if(!Ge)return!1;for(const je of Ge){if(ye>=je.top)continue;const he=ee-je.x,Te=ie-je.z;if(he*he+Te*Te>(je.r+.28)**2)continue;let g=!0;for(const[ge,A,Fe,Se]of je.planes){const E=he*ge+Te*A;if(E<Fe-.28||E>Se+.28){g=!1;break}}if(g)return!0}return!1}function q(ee,ie,ye,Ue,Ge=!1){const je=X(ee,ie);if(!je)return!0;for(const{x:he,z:Te,r:g}of je){const ge=he-ee,A=Te-ie;if(Ge){if(ge*ge+A*A<(g+.75)**2)return!1}else if(Math.abs(ge*Ue-A*ye)<3.2+g&&Math.abs(ge*ye+A*Ue-.4)<3.1+g)return!1}return!0}const j=[],oe=new O,ce=[];function pe(ee){if(!(oe.distanceToSquared(ee)<4)){oe.copy(ee);for(const ie of ce)ie()}}const Ne=new Rm;let We=!1;const se=new Set;function xe(ee,ie){const ye=ie.map(()=>b()*Math.PI*2);Ne.load("./summer/"+ee+".glb",({scene:Ue})=>{Ue.updateMatrixWorld(!0);const Ge=[],je=[],he=new Hn;if(Ue.traverse(re=>{if(!(re instanceof lt))return;const U=re.material;if(We){re.geometry.dispose(),U.map?.dispose(),U.dispose();return}if(se.add(U),re.parent?.name==="lod1"||re.name==="lod1"){je.push(re);return}Ge.push(re),he.expandByObject(re)}),We||he.isEmpty())return;const Te=C(ee,Ge,he),g=ie.map(([re,U,D],K)=>{const le=D/(he.max.y-he.min.y),Ae=ye[K],_e=mi(Ae),Je=gr(Ae),$e=ee==="rock_c",Me=ee==="cattails",Ze=M(re,U)-D*($e?.43:Me?.083:.038),$=new fn;if($.scale.setScalar(le),$.rotation.y=Ae,$.position.set(re,Ze-Te.center.y*le,U),$.translateX(-Te.center.x*le),$.translateZ(-Te.center.z*le),$.updateMatrix(),!Me){const me=Te.outline.map(([Re,ke,nt,Y])=>[Re*Je+ke*_e,ke*Je-Re*_e,nt*le,Y*le]),G=Re=>Math.max(-me[Re][2],me[Re][3]),Q=Bh(G(0),G(4)),te=Ze+(he.max.y-Te.center.y)*le;if(H({x:re,z:U,r:Q,top:te,planes:me}),$e||ee==="broad_a"||ee==="fir_c"){const Re=Q+.42;j.push(new Hn(new O(re-Re,Ze-.42,U-Re),new O(re+Re,te+.42,U+Re)))}}return $.matrix}),ge=new Mt,A=new Uint8Array(ie.length);function Fe(re,U){const D=re.material;D.alphaTest&&(D.alphaTest=.65,D.alphaToCoverage=!1,D.color.setRGB(.46,.66,.31),D.metalness=0,D.roughness=1);const K=new Xi(re.geometry,D,ie.length);return K.name=ee,K.castShadow=K.receiveShadow=!0,t.add(K),()=>{K.count=0;for(let le=0;le<g.length;le++)A[le]===U&&K.setMatrixAt(K.count++,ge.multiplyMatrices(g[le],re.matrixWorld));K.visible=K.count>0,K.instanceMatrix.needsUpdate=!0,K.computeBoundingSphere()}}const Se=[...Ge.map(re=>Fe(re,0)),...je.map(re=>Fe(re,1))];function E(re=!1){let U=re;if(je.length)for(let D=0;D<ie.length;D++){const[K,le,Ae]=ie[D],_e=ai.clamp(Ae*6,24,46)+(A[D]?-3:3),Je=(K-oe.x)**2+(le-oe.z)**2>_e*_e?1:0;Je!==A[D]&&(A[D]=Je,U=!0)}if(U)for(const D of Se)D()}E(!0),je.length&&ce.push(E),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return xe("broad_a",y),xe("fir_c",L),xe("rock_c",w),xe("bush_a",R),xe("cattails",I),{ground:M,blocks:W,clearSite:q,avoidance:j,update:pe,dispose(){We=!0,s.remove(t),n.shadow.dispose(),t.traverse(ee=>{ee instanceof lt&&ee.geometry.dispose(),ee instanceof Xi&&ee.dispose()});for(const ee of se){for(const ie of Object.values(ee))ie instanceof Pn&&ie.dispose();ee.dispose()}for(const ee of[x,o,a,c])ee.dispose()}}}function tw(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new Sh(e,256,256,kl);t.wrapS=t.wrapT=Ts,t.magFilter=t.minFilter=bi,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,f=(a&255)<<8,u=(a+1&255)<<8;let d=i-o,m=r-a;d=d*d*(3-2*d),m=m*m*(3-2*m);const v=e[c+f]+d*(e[l+f]-e[c+f]),M=e[c+u]+d*(e[l+u]-e[c+u]);return(v+m*(M-v))/127.5-1}return{tile:t,noise:n}}function nw(s){const n=new an,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:f,exp:u}=Math;for(let d=0;d<896;d++){const m=d*Math.PI*2/896,v=a(m),M=-o(m),x=.86+.14*o(m*3)-c(a(5*m-.42+.46*a(m*9)))*.38,p=1+.21*a(7*m-.6)+.14*a(18*m);for(let S=0;S<=82;S++){const b=175+3.55*S,y=v*b,L=M*b,w=y+s(y*.014,L*.014)*11,R=L+s(L*.011,y*.011)*14;let I=0;for(let W=0,q=.016,j=1;W<5;W++,q*=2.14,j*=.48)I+=(.39-c(s(w*q+3.6*W,R*q+37)))*j;const P=36*p*u(-(((b-246)/45)**2)),C=122*x*u(-(((b-368)/61)**2)),z=f(1,S/10),N=(l(P,C)*(1+I*.41)+I*14)*z-8*(1-z)-48*l(0,1-S*.5),k=d*83+S;if(i[k*3]=y,i[k*3+1]=N,i[k*3+2]=L,S===82)continue;const H=(d+1)%896*83+S,X=(d*82+S)*6;r[X]=k,r[X+1]=H,r[X+2]=H+1,r[X+3]=H+1,r[X+4]=k+1,r[X+5]=k}}return n.setAttribute("position",new yn(i,3)),n.setIndex(new yn(r,1)),n.computeVertexNormals(),n}const iw=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,Im=`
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
`,sw=Im+`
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
`,rw=Im+`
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
`;function ow(s){const{tile:e,noise:t}=tw(),n={value:0};function i(a){return new Vn({uniforms:{field:{value:e},time:n},vertexShader:iw,fragmentShader:a})}const r=new lt(new qr(900,36,18),i(sw));r.material.side=gi,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new lt(nw(t),i(rw));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const Or=-.75;function aw(s,e,t){const n=new Zn,i=new Er(640,384,{type:e.extensions.has("EXT_color_buffer_float")?Zo:As}),r=new Mt,o={value:0},a={value:new O(0,0,-100)},c={value:0},l=new Vn({uniforms:{glitterTint:{value:new vt(16777215)},lakeTint:{value:new vt(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:Pi,forceSinglePass:!0,vertexShader:`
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
    `}),f=new lt(new Js(56,34),l);f.name="Lake",f.rotation.x=-Math.PI/2,f.position.set(-14,Or,-20),s.add(f);const u=cw(s,o,a),d=new O;let m=!1,v=-1;const M=new Mt,x=new O,p=new O,S=new Mt,b=new Hn().setFromObject(f),y=new Mt,L=new mr,w=new Yt,R=new Yt,I=new O,P=new O(0,1,0),C=new Fl;let z=-1/0;function N(k){o.value=k,t.updateWorldMatrix(!0,!1);const H=d.x,X=d.z;d.setFromMatrixPosition(t.matrixWorld);const W=Math.max(.001,k-v),q=Math.hypot(d.x-H,d.z-X)/W,j=Or-d.y,oe=f.visible&&Math.abs(d.x+14)<28&&Math.abs(d.z+20)<17,ce=oe&&j>0;oe&&m!==ce&&v>=0&&q<30&&a.value.set(d.x,d.z,k);const pe=oe&&j>-.56&&j<.7&&q<30;if(c.value=ai.damp(c.value,pe?Math.min(q*.42,1):0,4,W),v=k,m=ce,u.update(ce?j:0),!f.visible||ce){z=-1/0;return}const Ne=t.matrixWorld,We=t.projectionMatrix;if(k>=z&&!e.shadowMap.needsUpdate&&y.equals(We)){const ye=k-z;if(ye<.2&&M.equals(Ne)||ye<1/30-.001&&d.distanceToSquared(x)<1&&I.setFromMatrixColumn(Ne,2).dot(p)>.993)return}if(C.setFromProjectionMatrix(S.multiplyMatrices(We,t.matrixWorldInverse)),!C.intersectsBox(b))return;n.position.copy(d),n.position.y=2*Or-n.position.y,n.up.setFromMatrixColumn(Ne,1).reflect(P).negate(),I.setFromMatrixColumn(Ne,2).negate().reflect(P),n.lookAt(I.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(We),L.set(P,-Or).applyMatrix4(n.matrixWorldInverse),w.set(L.normal.x,L.normal.y,L.normal.z,L.constant),R.set(Math.sign(w.x),Math.sign(w.y),1,1).applyMatrix4(t.projectionMatrixInverse);const se=w.dot(R);if(se<=1e-4)return;w.multiplyScalar(2/se);const xe=n.projectionMatrix.elements;xe[2]=w.x,xe[6]=w.y,xe[10]=w.z+1,xe[14]=w.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const ee=e.getRenderTarget(),ie=e.shadowMap.autoUpdate;f.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),M.copy(Ne),y.copy(We),x.copy(d),p.setFromMatrixColumn(Ne,2),r.multiplyMatrices(We,n.matrixWorldInverse),z=k}finally{e.setRenderTarget(ee),e.shadowMap.autoUpdate=ie,f.visible=!0}}return{level:Or,update:N,dispose(){u.dispose(),s.remove(f),f.geometry.dispose(),l.dispose(),i.dispose()}}}function cw(s,e,t){const n=new it;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:Or}},transparent:!0,depthWrite:!1,blending:ja},o=new wr(1669245,.2,20);o.name="Water";const a=new vt(1669245),c=new vt(405582);let l=null;const f=new Vn({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `});let u;const d=new Vn({...r,vertexShader:`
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
    `}),m=new Xi(new Wi(.48,1.05,10,12,1,!0),d,48);let v=145;const M=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296,x=new Mt;for(let w=0;w<m.count;w++){const R=M()*Math.PI*2,I=Math.sqrt(M()),P=.25+M()*1.25;m.setMatrixAt(w,x.makeScale(P,1,P).setPosition(-15+22*I*Math.cos(R),Or-5,-23+12*I*Math.sin(R)))}m.frustumCulled=!1,n.add(m);const p=new an,S=new Float32Array(720*3);for(let w=0;w<S.length;w++)S[w]=M();p.setAttribute("position",new yn(S,3));const b=new Vn({...r,vertexShader:`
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
    `}),y=new Rh(p,b);y.frustumCulled=!1,n.add(y);function L(w){if(w<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,w/7.2)),o.far=Math.max(10,20-w*1.65),n.visible=!0;const R=s.getObjectByName("Meadow");R instanceof lt?(u||(u=new lt(R.geometry,f),n.add(u)),u.geometry=R.geometry,u.visible=R.visible):u&&(u.visible=!1)}return{update:L,dispose(){L(0),n.removeFromParent(),m.dispose(),m.geometry.dispose(),p.dispose();for(const w of[f,d,b])w.dispose()}}}const Ko=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},b0={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},lw=ai.clamp,M0=s=>s.toFixed(2)+"s";function fw(s,e,t,n,i,r){const o=new it;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new oc(.24),c=new ac(.95,1,48).rotateX(-Math.PI/2),l=new Rn({color:16772523,toneMapped:!1}),f=new Rn({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:Pi}),u=document.createElement("canvas");u.width=u.height=64;const d=u.getContext("2d"),m=d.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"rgba(255,245,187,.95)"),m.addColorStop(.27,"rgba(255,188,88,.63)"),m.addColorStop(1,"rgba(255,145,40,0)"),d.fillStyle=m,d.fillRect(0,0,64,64);const v=new Tl(u);v.colorSpace=An;const M=new om({map:v,depthWrite:!1,blending:ja,toneMapped:!1}),x=[1,.52].map(ge=>{const A=new it,Fe=new lt(a,l);Fe.scale.set(ge,ge*1.48,ge);const Se=new rx(M),E=new lt(c,f);return E.position.y=.07,E.visible=ge===1,A.add(Fe,Se,E),A.visible=!1,o.add(A),{beacon:A,jewel:Fe,glow:Se,ring:E,size:ge}}),p=new lt(a,l);p.scale.set(.7,1.15,.7),p.visible=!1,o.add(p);const S=new Xi(a,l,14),b=new fn;S.frustumCulled=!1,S.visible=!1,o.add(S);let y=1;function L(ge){if(S.visible){if(y+=ge,y>=.64){S.visible=!1;return}for(let A=0;A<S.count;A++){const Fe=A*2.4,Se=(.36+2.2*y)*(.86+.26*Math.sin(A));b.position.set(Math.cos(Fe)*Se,.85+y*(3.4+Math.sin(A*5))-7*y*y,Math.sin(Fe)*Se),b.rotation.set(y*5,Fe,y*3),b.scale.setScalar((.64-y)*.46),b.updateMatrix(),S.setMatrixAt(A,b.matrix)}S.instanceMatrix.needsUpdate=!0}}const w=document.createElement("div");w.hidden=!0,w.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(w);function R(ge,A="#ffe3a4"){w.hidden!==!ge&&(w.hidden=!ge),w.textContent!==ge&&(w.textContent=ge),w.dataset.accent!==A&&(w.dataset.accent=A,w.style.color=A)}let I="ready",P="sprint",C=!0,z=34,N=z,k=0,H=0,X=0,W=0,q=0,j=!1,oe=0,ce=!1,pe=0;const Ne=()=>"summer.rowing.v1."+P;function We(){try{const ge=Number(Ko.getItem(Ne()));oe=ge>0&&ge<=120?ge:0}catch{oe=0}}We();function se(){I==="rowing"&&i?.finishChallenge(),I="ready",N=z,H=k=W=X=q=pe=0,j=ce=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),x.forEach(ge=>{ge.beacon.visible=!1}),S.visible=p.visible=!1,w.hidden=!0}function xe(ge){const A=ge&&typeof ge=="object"?ge:void 0,Fe=A?.route==="slalom"||A?.route==="circuit"?A.route:"sprint",Se=A?.seconds,E=typeof Se=="number"&&Number.isFinite(Se)?lw(Se,3,120):34;(P!==Fe||C!==(ge!==!1))&&(P=Fe,C=ge!==!1,se(),We()),E!==z&&(N=Math.max(0,N+E-z),z=E)}function ee(){I="rowing",e.setAttribute("data-rowing",""),H=k=X=0,N=z,n.setSparkBoost(0),i?.startChallenge()}function ie(ge){const A=r?.location();return C&&!!A&&n.available()&&!n.isAboard()&&!n.canBoard(ge)&&ge.y>=t-.3&&ge.distanceToSquared(A)<=3.5**2}function ye(ge){return I==="rowing"||!ie(ge)?!1:(ee(),q=3,!0)}function Ue(ge){if(I=ge,e.removeAttribute("data-rowing"),W=6,i?.finishChallenge(),j=ge==="success"&&k>0&&(!oe||k<oe),j){oe=k;try{Ko.setItem(Ne(),String(oe))}catch{}}ge==="timeout"&&n.setSparkBoost(0)}const Ge=new AbortController,{signal:je}=Ge;function he(){if(!(!C||!n.available()||!n.isAboard())){if(!n.relaunch()){pe=2;return}se()}}window.addEventListener("summer:restart",se,{signal:je}),window.addEventListener("keydown",ge=>{ge.code!=="KeyR"||ge.repeat||ge.isComposing||ge.ctrlKey||ge.altKey||ge.metaKey||ge.defaultPrevented||ge.target instanceof HTMLElement&&ge.target.matches("input,textarea,[contenteditable=true]")||he()},{signal:je}),window.addEventListener("summer:walk",ge=>{const A=ge.detail;A?.code==="KeyR"&&A.down&&A.captured!==!1&&he()},{signal:je});function Te(ge,A,Fe,Se,E){if(xe(E),!C)return;const re=n.isAboard(),U=n.available()&&!document.hidden;re&&!ce&&(q=4),e.hasAttribute("data-rowing")!==(I==="rowing")&&e.toggleAttribute("data-rowing",I==="rowing"),ce=re,I==="rowing"&&i?.syncChallenge?.(1-N/z);const D=!!E&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),K=U?A:0,le=U&&ie(Se),Ae=r?.location(),_e=!re&&(I==="rowing"||D),Je=_e||!Ae;p.visible=!re&&!n.canBoard(Se)&&(_e||U&&(!!Ae||Se.z<-3)),p.visible&&(Je?p.position.fromArray(n.state().position):p.position.copy(Ae),p.position.y+=(Je?1.36:2.15)+.12*Math.sin(ge*3),p.rotation.y=ge*2);const $e=b0[P],Me=$e[H];if(q=Math.max(0,q-K),pe=Math.max(0,pe-K),X=Math.max(0,X-K),I==="rowing"&&(N=Math.max(0,N-K),H>0&&(k+=K),N||Ue("timeout")),U&&re&&Me&&(I==="ready"||I==="rowing")&&Math.hypot(Se.x-Me[0],Se.z-Me[1])<1.55){I==="ready"&&ee(),H++,X=.75,n.setSparkBoost(Math.min(H,4)*.75);const Ze=H===$e.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:H,final:Ze}})),S.position.set(Me[0],t,Me[1]),S.visible=!0,y=0,Ze&&Ue("success")}if(L(A),x.forEach(({beacon:Ze,jewel:$,glow:me,ring:G,size:Q},te)=>{const Re=$e[H+te];if(Ze.visible=!!Re&&(I==="ready"&&(re||D)||I==="rowing"),!Ze.visible)return;Ze.position.set(Re[0],t,Re[1]);const ke=Math.sin(ge*4+te*1.5);$.position.y=me.position.y=1.12+.16*ke,$.rotation.set(.23*Math.sin(ge),ge*2,0),me.scale.setScalar((2.3+.25*ke)*Q),G.scale.setScalar(1.39+.13*ke)}),!U){w.hidden=!0;return}if(pe)return R("Clear the launch spot to retry","#ffc1a5");if(I==="success"||I==="timeout")if(W-=A,W<=0)se();else{const Ze=re?"   ·   R to retry":le?"   ·   E to retry":"";return I==="timeout"?R("Time’s up"+Ze,"#ffc1a5"):R((j?"Personal best   ":"Finished   ")+M0(k)+Ze,"#baffcf")}if(I==="rowing"){let Ze="";if(!re)Ze=n.canBoard(Se)?"":"Reach the boat";else{const[$,me]=$e[H],G=n.state().heading,Q=Math.atan2(Se.x-$,Se.z-me)-G,te=Math.atan2(Math.sin(Q),Math.cos(Q));Ze=Math.abs(te)>.51?te>0?"← Left":"Right →":X?"Boost":""}return R([H+" / "+$e.length,Math.ceil(N)+"s",Ze].filter(Boolean).join("   ·   "),N<=6?"#ffc1a5":"#ffe3a4")}if(le)return R("E   ·   Start the rowing challenge");if(re&&q)return R("Row through the gold spark"+(oe?"   ·   Best "+M0(oe):""));R("")}function g(){return{phase:I,route:P,seconds:z,remaining:N,elapsed:k,collected:H,feedback:X,resultTime:W,showIntro:q,wasAboard:ce,record:j}}return{collision:!1,talk:ye,update:Te,reset:se,snapshot:g,state:()=>({phase:I,route:P,enabled:C,collected:H,total:b0[P].length,remaining:N,elapsed:k,best:oe}),restore(ge){I=ge.phase,P=ge.route??"sprint",z=ge.seconds??34,N=ge.remaining??z,k=ge.elapsed??0,H=ge.collected,X=ge.feedback,W=ge.resultTime,q=ge.showIntro,ce=ge.wasAboard??n.isAboard(),j=ge.record??!1,We(),S.visible=p.visible=!1,x.forEach(A=>{A.beacon.visible=!1}),e.toggleAttribute("data-rowing",I==="rowing"),I==="rowing"?(i?.syncChallenge?.(1-N/z),n.setSparkBoost(Math.min(H,4)*.75)):i?.finishChallenge()},dispose(){Ge.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),w.remove(),S.dispose(),a.dispose(),c.dispose(),l.dispose(),f.dispose(),M.dispose(),v.dispose()}}}const Hh={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},fu=["base","walls","wood","roof"],uw=new Dh;function hw(s){const[e,t,n]=Hh[s],i=new Yt(1,1,1,0),r=new vt(t);let o=2;function a(f){const u=uw.load("./summer/materials/"+s+"_"+f+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return f==="albedo"&&(u.colorSpace=An),u.wrapS=u.wrapT=Ts,u.anisotropy=s==="planks"?8:4,u}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const w0=new Map;function ic(s){const e=w0.get(s)??hw(s);return w0.set(s,e),e}function dw(s,e=16777215){const t=ic(s),n=new qn({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new st(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",kt.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const Rl={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function pw(){Rl.cottage.forEach(ic);const s=setTimeout(()=>Object.keys(Hh).forEach(ic),1200);return()=>clearTimeout(s)}const uu=new WeakMap;function mw(s,e="cottage",t,n){const r=(Object.hasOwn(Rl,e)?Rl[e]:Rl.cottage).map((c,l)=>{const f=t?.[fu[l]];return ic(f&&Object.hasOwn(Hh,f)?f:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=uu.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new vt)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const f=t?.[fu[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new Yt(c.roughness,c.metal,c.relief,f))}),!uu.has(s)&&(uu.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",f="";fu.forEach((d,m)=>{l+=`uniform sampler2D base${m}, relief${m};
        uniform vec4 average${m}, tile${m};
`,f+=`if (abs(vFinish - ${m+1}.) < .5) {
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
`});const u=`varying vec2 vMeters; varying float vFinish;
`;c.vertexShader=`
      attribute vec3 finishUv;
      attribute vec2 finishStyle;
      uniform vec3 finishPaint[9];
      uniform float finishMeters[4];
    `+u+c.vertexShader.replace("#include <begin_vertex>",`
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
    `),c.fragmentShader=l+u+c.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 grain = vec2(0.);
        float finishRoughness = roughness, finishMetal = metalness;
        ${f}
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
      `)})}const Ua=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function gw(s,e,t,n,i){const r=new it;r.name="Rowboat";const o=new O(1.9,e,-12.6),a=1.25;for(let $=0;$<10&&!Se(o.x,o.z,a,!0);$++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=ic("planks"),f=new qn({map:c,color:2262916,roughness:.7}),u=new qn({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),d=new qn({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),m=new qn({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),v=new qn({color:"#e1cc9b",map:c,roughness:.75}),M=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],x=[];for(const[$,me,G,Q]of M)for(const[te,Re]of Ua)x.push(te*$,G+Q*(Math.abs(Re)/1.86)**2,Re*me);const p=new an,S=[],b=[],y=Ua.length,L=[0];for(let $=0;$<y;$++){const[me,G]=Ua[$],[Q,te]=Ua[($+1)%y];L.push(L[$]+Math.hypot(Q-me,te-G))}const w=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[$,me]of[0,0,4,0,1,1,1,2].entries()){const G=S.length;for(let Q=0;Q<y;Q++){const te=$*y+Q,Re=$*y+(Q+1)%y;S.push(te,te+y,Re+y,te,Re+y,Re);const ke=4*L[Q]/L[y],nt=4*L[Q+1]/L[y],Y=w[$],Le=w[$+1];b.push(ke,Y,ke,Le,nt,Le,ke,Y,nt,Le,nt,Y)}p.addGroup(G,S.length-G,me)}for(const[$,me,G]of[[0,-.3,0],[M.length-1,.105,3]]){const Q=x.length/3;x.push(0,me,0);const te=S.length;for(let Re=0;Re<y;Re++){const ke=$*y+Re,nt=$*y+(Re+1)%y;$===0?S.push(Q,ke,nt):S.push(Q,nt,ke)}for(const Re of S.slice(te))b.push(x[3*Re+2]/1.9,x[3*Re]/.42);p.addGroup(te,S.length-te,G)}p.setAttribute("position",new jt(x,3)),p.setIndex(S),p.computeVertexNormals();const R=p.toNonIndexed();R.setAttribute("uv",new jt(b,2));const I=[f,u,d,m,v],P=new lt(R,I);P.name="Painted hull",r.add(P);const C=[];function z($,me,G,Q,te,Re,ke,nt=r){const Y=new Qs(te,Re,ke),{position:Le,normal:fe,uv:Ce}=Y.attributes,et=te>ke;for(let ft=0;ft<Le.count;ft++){const Ct=et?Le.getX(ft):Le.getZ(ft),Zt=et?Le.getZ(ft):Le.getX(ft),St=Le.getY(ft),_t=Math.abs(et?fe.getX(ft):fe.getZ(ft))>.5,Ht=Math.abs(fe.getY(ft))<.5;Ce.setXY(ft,(_t?Zt:Ct)/1.8+me*1.7+Q*.48,(Ht?St+Zt:Zt)/.37+me*2.1+Q*.65)}C.push(Y);const Qe=new lt(Y,$);Qe.position.set(me,G,Q),nt.add(Qe)}for(const[$,me,G]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])z(d,0,.245,$,me,.045,G*.65),z(m,0,.3,$,me,.074,G);for(const[$,me]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])z(u,$,.12,-.015,.148,.033,me);const N=new Hl;N.moveTo(.68,-.027),N.lineTo(.91,-.081),N.quadraticCurveTo(1.35,-.13,1.43,-.089),N.quadraticCurveTo(1.48,0,1.43,.089),N.quadraticCurveTo(1.35,.13,.91,.081),N.lineTo(.68,.027),N.closePath();const k=new rc(N,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),H=new Wi(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const $ of[k,H]){const{position:me,uv:G}=$.attributes;for(let Q=0;Q<me.count;Q++)G.setXY(Q,me.getX(Q)/1.8+.22,$===H?G.getX(Q)*.32:me.getZ(Q)/.37+.25)}const X=[-1,1].map($=>{const me=new it;me.name="Oar",me.rotation.order="YXZ";const G=new lt(H,d);return G.position.x=.12,me.add(G,new lt(k,u)),r.add(me),z(d,$*.755,.451,.09,.087,.052,.17),{pivot:me,side:$}}),W=new AbortController,{signal:q}=W,j=document.createElement("div");j.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",j.hidden=!0,t.append(j),s.add(r);let oe="";function ce($){if($!==oe&&(oe=$,j.hidden=!$,!!$)){j.style.bottom=pe?"10px":"54px",j.replaceChildren();for(const me of $.split("|")){const[G,Q]=me.split(":"),te=document.createElement("kbd");te.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",j.childNodes.length&&(te.style.marginLeft="12px"),te.textContent=G,j.append(te,Q)}}}let pe=!1,Ne=0,We=0,se=0,xe=0,ee=0,ie=!1,ye=!1,Ue=!1,Ge=!1,je=0,he=0;const Te=()=>ie&&!ye&&!Ue&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",$=>{const me=$.detail;ye=!!me?.underwater,Ue=!!me?.flying},{signal:q});function g($){return!pe&&!Ue&&!ye&&Math.hypot($.x-r.position.x,$.z-r.position.z)<=2.85&&Math.abs($.y-e)<1.65}function ge($,me){const G=$-r.position.x,Q=me-r.position.z;if(G*G+Q*Q>5)return!1;const te=Math.cos(r.rotation.y),Re=Math.sin(r.rotation.y),ke=G*te-Q*Re,nt=G*Re+Q*te,Y=nt-ai.clamp(nt,-1.02,.72);return ke*ke+Y*Y<1.07*1.07}const A=new O;function Fe($){if(!pe)return!1;let me=!1,G=!1;e:for(let Q=1.32;Q<2.85;Q+=.24)for(let te=0;te<18;te++){const Re=r.rotation.y+te*Math.PI/9,ke=r.position.x+Math.cos(Re)*Q,nt=r.position.z-Math.sin(Re)*Q,Y=n(ke,nt);if(!(ge(ke,nt)||Y>e+1.1||i(ke,nt,Math.max(Y,e-1.3),1.62))){if(Y>=e){$.set(ke,Y,nt),G=!0;break e}me||(A.set(ke,Math.max(Y,e-1.3),nt),me=!0)}}return!G&&!me?!1:(G||$.copy(A),pe=!1,t.removeAttribute("data-riding"),Ne=We=xe=ee=0,!0)}function Se($,me,G,Q=!1){const te=Math.sin(G),Re=Math.cos(G);for(const[ke,nt]of Ua){const Y=$+.8*(ke*Re+nt*te),Le=me+.8*(nt*Re-ke*te);if(n(Y,Le)>=e-.23||!Q&&i(Y,Le,e-.3,1.6))return!1}return!0}function E($){const{position:me,interact:G,throttle:Q,steer:te,dt:Re}=$;if(ie=$.active,Ge=g(me),G&&Te()){if(Ge)pe=!0,t.setAttribute("data-riding","");else if(pe){if(Fe(me))return;je=2}}if(pe){if(Te()){ee=te,xe=ai.damp(xe,Math.max(Math.abs(Q),Math.abs(te)*.7),6,Re);const ke=(5.4+.55*We)*xe,nt=se;se+=Re*(Q<0?-1:1)*ke;const Y=te?Math.PI:2*Math.PI;xe>.28&&Math.floor(nt/Y)!==Math.floor(se/Y)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:xe})),Ne=ai.damp(Ne,Q*(Q<0?2.05:3.8+We),2.2,Re);const Le=r.rotation.y-te*(1.1+Math.abs(Ne)*.14)*Re,fe=r.position.x-Math.sin(Le)*Ne*Re,Ce=r.position.z-Math.cos(Le)*Ne*Re;(Math.abs(Ne)>.002||te)&&(Se(fe,Ce,Le)?(r.position.x=fe,r.position.z=Ce,r.rotation.y=Le,he=0):(Q>0&&(he=1.25),Ne=0,te&&Se(r.position.x,r.position.z,Le)&&(r.rotation.y=Le)))}else Ne=ee=xe=0;return je=Math.max(0,je-Re),he=Math.max(0,he-Re),me.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const re=new ac(.84,1,18).rotateX(-Math.PI/2),U=new Rn({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),D=new Xi(re,U,40);D.frustumCulled=!1,D.count=0,s.add(D);const K=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),le=new fn;let Ae=0,_e=0,Je=0;function $e($){const me=ai.clamp($-Je,0,.1);if(Je=$,pe&&xe>.15&&$-_e>.064){_e=$;const Q=Math.sin(r.rotation.y),te=Math.cos(r.rotation.y);for(const{pivot:Re,side:ke}of X){const nt=Re.rotation.z<-.29,Y=ke*(nt?1.94:.61),Le=nt?-.32*Math.sin(se):1.3,fe=K[Ae++%K.length];fe.x=r.position.x+Y*te+Le*Q,fe.z=r.position.z-Y*Q+Le*te,fe.dx=te*ke*.38+Q*Ne*.12,fe.dz=-Q*ke*.38+te*Ne*.12,fe.age=0}}let G=0;for(const Q of K){if(Q.age>=1.2)continue;Q.age+=me;const te=Math.min(1,Q.age/1.2);le.position.set(Q.x+Q.dx*te,e+.045,Q.z+Q.dz*te),le.scale.setScalar((.055+te*.72)*(1-te)),le.updateMatrix(),D.setMatrixAt(G++,le.matrix)}D.count=G,D.visible=G>0,G&&(D.instanceMatrix.needsUpdate=!0)}function Me(){pe=Ge=!1,r.position.copy(o),r.rotation.y=a,Ne=We=xe=se=ee=je=he=0;for(const $ of K)$.age=2;D.count=0,D.visible=!1,t.removeAttribute("data-riding"),ce("")}function Ze(){if(!pe||!Te())return!1;const $=Math.sin(a),me=Math.cos(a);for(let G=0;G<=8;G++){const Q=o.x-G*.45*$,te=o.z-G*.45*me;if(Se(Q,te,a))return Me(),r.position.set(Q,e,te),pe=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",Me,{signal:q}),{control:E,canBoard:g,disembark:Fe,reset:Me,available:Te,relaunch:Ze,blocks:($,me,G=e,Q=1.62)=>!pe&&G+Q>e-.49&&G<e+.58&&ge($,me),isAboard:()=>pe,setSparkBoost($){We=$},snapshot:()=>({aboard:pe,position:r.position.clone(),heading:r.rotation.y,speed:Ne,stroke:se,effort:xe,steer:ee,sparkBoost:We,underwater:ye,flying:Ue}),restore($){for(const me of K)me.age=2;D.count=0,D.visible=!1,je=he=0,r.position.copy($.position),r.rotation.y=$.heading,t.toggleAttribute("data-riding",$.aboard),{aboard:pe,speed:Ne,stroke:se,effort:xe,steer:ee,sparkBoost:We=0,underwater:ye=!1,flying:Ue=!1}=$},state:()=>({aboard:pe,position:r.position.toArray(),heading:r.rotation.y}),update($,me=!1){t.hasAttribute("data-riding")!==pe&&t.toggleAttribute("data-riding",pe),Te()?ce(pe?je?"S:Back into open water":he?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(me||t.clientWidth<410?"":"|Tab:Chat"):Ge?"E:Board rowboat":""):ce(""),r.position.y=e+.025*Math.sin($*1.35),r.rotation.x=.017*Math.sin($*1.1+.4),r.rotation.z=.024*Math.sin($*1.48)-(pe?ee*xe*.022:0);for(const{pivot:G,side:Q}of X)if(pe){const te=se+(Q*ee>0?Math.PI:0);G.position.set(Q*.766,.47,.09),G.rotation.y=(Q<0?Math.PI:0)+Q*Math.sin(te)*xe*.58,G.rotation.z=-.14-Math.cos(te)*xe*.3}else G.position.set(Q*.415,.378,.61),G.rotation.y=Math.PI/2,G.rotation.z=0;$e($)},dispose(){W.abort(),t.removeAttribute("data-riding"),s.remove(r,D),re.dispose(),U.dispose(),D.dispose(),p.dispose(),j.remove(),R.dispose();for(const $ of C)$.dispose();k.dispose(),H.dispose();for(const $ of I)$.dispose()}}}const xw=`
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
`,vw=`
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
`;function yw(s,e){const t={value:0},n=new Vn({vertexShader:xw,fragmentShader:vw,side:Pi,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let f=0;f<155;f++){const u=2.4+r()*27,d=r()*2*Math.PI,m=Math.cos(d)*u,v=Math.sin(d)*u,M=r(),x=2+Math.floor(r()*6);for(let p=0;p<x;p++){const S=m+r()-.5,b=v+r()-.5,y=e(S,b);y<-.15||Math.hypot(e(S+.2,b)-y,e(S,b+.2)-y)>.095||o.push(S,y-.06,b,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?M:r())}}const a=new lv;a.setAttribute("position",new jt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new bv(new Float32Array(o),8);a.setAttribute("root",new Wr(c,4,0)),a.setAttribute("tilt",new Wr(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new fs(new O,35);const l=new lt(a,n);return l.name="Wildflowers",s.add(l),{update(f){t.value=f},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const xl=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],_w=`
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
`,bw=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function Mw(s,e){const t=e.parentElement,n=new AbortController,i=new Yt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,f=0,u=!0;function d(L,w,R){const I=s.getObjectByName(L);if(!(I instanceof lt)||r.has(I))return;const P=I.material;if(!(P instanceof Vn))return;const C=P.fragmentShader,z="#include <colorspace_fragment>";if(!C.includes(R)||!C.includes(z))return;P.uniforms.summerSky={value:i};const N=`uniform vec4 summerSky;
`+C.replace(z,w+`
`+z);P.fragmentShader=N,P.needsUpdate=!0,r.set(I,()=>{P.fragmentShader===N&&(P.fragmentShader=C,delete P.uniforms.summerSky,P.needsUpdate=!0)})}function m(){for(const[L,w]of r)L.parent||(w(),r.delete(L));d("Clouds",_w,"float cover = smoothstep"),d("High country",bw,"vec3 mist = mix"),d("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),u=!1,c=-1}function v(){const L=s.getObjectByName("Valley"),w=L?.children.find(P=>P instanceof Sr),R=L?.children.find(P=>P instanceof nc);if(!(w instanceof Sr&&R instanceof nc))return;const I={lamp:w.color.clone(),power:w.intensity,high:R.color.clone(),low:R.groundColor.clone(),fill:R.intensity};return{group:L,apply(P){const C=xl[P],z=C.id==="day"?I:C;w.color.set(z.lamp),w.intensity=z.power,R.color.set(z.high),R.groundColor.set(z.low),R.intensity=z.fill}}}let M,x,p;function S(L){if(u&&(m(),M?.group?.parent||(M=v())),s.fog instanceof wr&&s.fog.name!=="Water"&&s.fog!==x&&(x=s.fog,p={fog:x.color.clone(),near:x.near,far:x.far},c=-1),c===L)return;const w=xl[L];M?.apply(L);const R=w.id==="day"?p:w;x&&R&&(x.color.set(R.fog),x.near=R.near,x.far=R.far);const I=s.getObjectByName("Lake");if(I instanceof lt&&I.material instanceof Vn){const P=I.material.uniforms;P.glitterTint?.value.set(w.glitter),P.lakeTint?.value.set(w.water)}i.set(0,0,0,0).setComponent(L,1),c=L}function b(){}const y=L=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(L.child.name)&&(u=!0)};return s.addEventListener("childadded",y),s.addEventListener("childremoved",y),window.addEventListener("blur",b,{signal:n.signal}),window.addEventListener("summer:walk",L=>{const{code:w,down:R,captured:I}=L.detail??{};if(I===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(L,w){o=L;const R=Math.max(0,xl.findIndex(I=>I.id===w));(R!==a||R===l||performance.now()>f)&&(l=-1),a=R,S(l>=0?l:a)},state:()=>xl[a].id,dispose(){n.abort(),s.removeEventListener("childadded",y),s.removeEventListener("childremoved",y),c>0&&S(0);for(const L of r.values())L();r.clear()}}}const{sin:hu,cos:ww,PI:du,hypot:Sw}=Math,S0=30;function Ew(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=E0(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=E0(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function E0(s,e,t,n){const i=new it;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((re,U)=>new O(re,S0,30-U*21)),o=r.length-1,a=new qn({color:6903148,flatShading:!0}),c=new qn({color:8761973,flatShading:!0}),l=new Rn({color:16764248}),f=new Rn({color:16775900}),u=new Rn({color:5893628}),d=new oc(1),m=new Fo(1,.018,5,40),v=new Wi(1,1.04,.42,12),M=new Wi(1,.5,2.6,12),x=new it,p=[4.9,4.8,4.45,4,3.7,3.35];for(const[re,U]of r.entries()){const D=new it,K=p[re];D.position.copy(U);const le=new lt(M,a),Ae=new lt(v,c);Ae.position.y=-.21,Ae.scale.set(K,1,K),le.position.y=-1.72,le.scale.set(K*1.04,1,K*1.04);const _e=new lt(m,re===o?l:f);_e.scale.setScalar(K*.89),_e.rotation.x=du/2,D.add(le,Ae,_e);for(let Je=0;Je<8;Je++){const $e=Je*du/4,Me=new lt(d,Je%4===0?u:a);Me.position.set(ww($e)*K*.45,-2.5,hu($e)*K*.45),Me.scale.set(1.24,2+.8*hu(re*19+Je*4),1.24),D.add(Me)}i.add(D)}const S=new lt(d,l),b=new lt(m,f);S.scale.set(.48,.95,.48),b.scale.setScalar(1.08),x.add(S,b);const y=new lt(m,u);y.rotation.x=du/2;const L=new lt(new Wi(.044,.024,1,6),u),w=new O(0,1,0),R=new O;i.add(x,y,L),s.add(i);const I=t.parentElement,P=document.createElement("div");P.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",I.append(P);const C=new AbortController,z={signal:C.signal};let N="available",k=!1,H=0,X=0,W,q=0,j=!1,oe=0,ce=!1;const pe="summer.swing.relay.v1";try{oe=Number(Ko.getItem(pe))||0}catch{}const Ne=r[0].clone(),We=Ne.clone(),se=Ne.clone();let xe=0,ee=0,ie=0,ye=0,Ue=1;const Ge=()=>n.riding()||I.hasAttribute("data-rowing")||I.hasAttribute("data-hand")||I.hasAttribute("data-direction"),je=re=>re.toFixed(2)+"s";function he(){if(W){const re=n.snapshot();n.restore({...W,nativeCapture:re.nativeCapture,keys:[],playing:re.playing}),W=void 0}N="available",j=!1,I.removeAttribute("data-swing"),L.visible=!1}function Te(){if(N=H===o?"finished":"ready",q=0,H===o){if(ce=!oe||X<oe,ce){oe=X;try{Ko.setItem(pe,String(oe))}catch{}}return}We.copy(Ne),se.subVectors(r[H+1],We),Ue=se.length()/21.5,se.normalize(),x.position.copy(We).addScaledVector(se,9*Ue),x.position.y+=7+1.25,y.position.copy(r[H+1]),y.position.y+=.1}function g(){W??=n.snapshot(),H=0,X=0,j=!1,Ne.copy(r[0]),I.setAttribute("data-swing",""),Te();const re=n.snapshot(),U=Math.atan2(-se.x,-se.z);n.restore({...re,yaw:U,targetYaw:U,pitch:-.12,targetPitch:-.12})}function ge(re,U){if(re==="KeyQ"&&!U){j=!1;return}if(!(!U||!n.captured()&&!k||Ge())){if(re==="KeyR"&&W){g();return}re!=="KeyQ"||j||(N==="available"&&g(),j=!0,N==="ready"&&(N="tethered",xe=ee=ye=q=0,ie=7))}}window.addEventListener("summer:walk",re=>{const U=re.detail;U?.captured===!1&&(j=!1),U?.code==="KeyB"&&U.down&&!k&&he(),U?.code&&ge(U.code,U.down)},z),window.addEventListener("keydown",re=>{!re.repeat&&!re.isComposing&&!re.ctrlKey&&!re.metaKey&&!re.altKey&&!re.defaultPrevented&&!(re.target instanceof HTMLElement&&re.target.matches("input,textarea,[contenteditable=true]"))&&ge(re.code,!0)},z),window.addEventListener("keyup",re=>ge(re.code,!1),z),window.addEventListener("blur",()=>{j=!1},z),window.addEventListener("summer:restart",()=>{W=void 0,he(),k&&g()},z);function A(re){if(q+=re,N==="missed"){q>.53&&(Ne.copy(r[H]),Te());return}if(N!=="tethered"&&N!=="coasting")return;N==="tethered"&&!j&&(N="coasting",ye+=4.6,ie+=1.2);const U=9-xe,D=7-ee,K=Sw(U,D)||.001,le=(U*ie+D*ye)/K,Ae=N==="tethered"&&K>9.4?Math.max(0,65*(K-9.4)-5*le):0;ie+=re*Ae*U/K,ye+=re*(Ae*D/K-16),xe+=ie*re;const _e=ee;ee+=ye*re,Ne.copy(We).addScaledVector(se,xe*Ue),Ne.y+=ee,N==="coasting"&&_e>=0&&ee<=0&&Math.abs(21.5-xe)*Ue<p[H+1]*.92?(Ne.y=S0,H++,Te()):(ee<-7||q>3.35||xe>27)&&(N="missed",q=0)}function Fe(re,U){k!==U&&(k=U,he(),U&&!Ge()&&g()),W&&Ge()&&he();const D=k||n.captured();if(!!W&&D){N!=="finished"&&(H>0||N!=="ready")&&(X+=re);const Je=Math.ceil(re*120);for(let $e=0;$e<Je;$e++)A(re/Je)}if(W){const Je=n.snapshot();n.restore({...Je,position:Ne.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const le=N==="tethered"&&q>=1.09&&q<1.87;if(S.rotation.y+=re*2,x.visible=y.visible=!!W&&N!=="finished",y.scale.setScalar((p[H+1]??1)*(.62+.06*hu(6*q))),L.visible=N==="tethered",L.visible&&(R.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),L.position.lerpVectors(R,x.position,.5),R.subVectors(x.position,R),L.scale.y=R.length(),L.quaternion.setFromUnitVectors(w,R.normalize()),L.material=le?l:u),P.hidden=!D||Ge(),P.hidden)return;const Ae=N==="available"?"Hold Q to swing across the sky islands":N==="finished"?(ce?"Personal best  ":"Finished  ")+je(X)+"   ·   R to retry":N==="missed"?"Missed   ·   Back to the last island":N==="tethered"?le?"Release Q now":q<1.09?"Hold Q…":"Too late":N==="coasting"?"Coasting":"Hold Q to swing";P.style.color=le?"#ffe388":"#fff";const _e=W&&N!=="finished"?H+" / "+o+"   ·   "+Ae+"   ·   "+je(X):Ae;P.textContent!==_e&&(P.textContent=_e)}function Se(){if(W)return{home:W,phase:N,index:H,elapsed:X,age:q,record:ce,horizontal:xe,vertical:ee,vx:ie,vy:ye,start:We.clone(),position:Ne.clone()}}function E(re){W=re.home,H=re.index,H<o&&(Ne.copy(re.start),Te()),Ne.copy(re.position),{phase:N,elapsed:X,age:q,record:ce,horizontal:xe,vertical:ee,vx:ie,vy:ye}=re,j=!1,I.setAttribute("data-swing",""),Fe(0,!1)}return{save:Se,resume:E,state:()=>({phase:N,index:H,total:o,elapsed:X,best:oe}),update:Fe,dispose(){C.abort(),he(),P.remove(),i.removeFromParent();for(const re of[a,c,l,f,u,d,m,v,M,L.geometry])re.dispose()}}}const on="#613925",zi="#ac6739",xr="#356564",ws="#efc58b",Ci="#84786c",os="#ffebc4",Br="#4d4745",Vh="#b54f32",Dm=["",on,zi,xr,ws,Ci,os,Br,Vh];function ka(...s){return[new vt,...s.map((e,t)=>{const n=new vt(Dm[t+1]),i=new vt(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const pu={cottage:ka(on,zi,xr,ws,Ci,os,Br,Vh),brick:ka("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:ka("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:ka("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:ka("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},Tw=new Qs,{sin:_i,cos:Hr,atan2:Cl,hypot:T0}=Math,Ur=Cl(1.84,2.7),Ms=.72,Oo=.35,Bi=s=>.86*(1-s*s/25),Nm=.712,Io=1.968,Gh=new WeakMap;function Aw(s,e,t){const n=Gh.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*_i(n.age*11)+.07*_i(n.age*19);else if(!n.phase)return;const o=_i(s.rotation.y),a=Hr(s.rotation.y),c=i*a-r*o,l=i*o+r*a-Io,f=c*c+l*l,u=e.y-s.position.y,d=u>-.1&&u<4&&f<(n.open?2.35**2:1.9**2);d&&!n.phase&&(n.swing=l<0?-1:1),n.open=d;const m=ai.clamp(n.phase+t*(d?4:-2.1),0,1);if(n.phase===m)return;n.phase=m;const v=n.swing*Math.PI*.5*m*m*(3-2*m);return n.leaves[0].rotation.y=v,n.leaves[1].rotation.y=-v,!0}function Rw(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??Oo,f=l+o+.13;function u(x,p){const S=Math.max(0,x),b=Math.max(0,p);return S===0&&b===0||S*S+b*b<n*n}if(s==="tower"){if(l>9.42)return!1;const x=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(x+n)**2||l<.19&&u(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,Bi(t))+1.19)return!1;if(u(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const x=Math.max(0,Bi(t));return f<x-.39?!1:r!==void 0&&l<x-.06&&f>x-.02&&u(a-1.36,c-5)?!0:u(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&f>3.28&&u(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(f>2.72&&u(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||f>4.62-.68*Math.min(3.18,a+n)&&u(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(u(Math.abs(a-2.59)-.17,c-2.18)||u(a-2.7,Math.abs(t+2.03)-.17)||u(Math.max(Ms-a,a-2.7),Math.abs(t-2.03)-.17)||f>2.55&&u(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&u(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&u(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const d=i&&Gh.get(i);if(!d||l>=2.55)return!1;const m=d.leaves[0].rotation.y,v=Nm-a,M=t-Io;return u(Math.abs(v*Hr(m)-M*_i(m)-.354)-.35,Math.abs(v*_i(m)+M*Hr(m))-.061)}function Cw(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,Bi(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return Oo;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(Oo+n)*(3.14-t)/.98-n}}function Um(s,e="cottage",t,n=new qn({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(pu,e)?pu[e]:pu.cottage;return mw(n,e,t,i),n}function Pw(s,e,t){const n=s.children.find(i=>i instanceof lt&&i.geometry.hasAttribute("finishStyle"));n instanceof lt&&n.material instanceof qn&&Um(s.name,e,t,n.material)}function Lw(s,e,t,n,i=0,r=0){const o=new it;o.name=s;const a=e||Vh,c=Um(s,t,n);s==="house"&&(c.shadowSide=Es);const l=new qn({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),f=[],u=[],d=[],m=[],v=new O,M=new vt,x=new O,p=new ls;function S(N,k,H,X,W,q=1,j=1,oe=1,ce=0,pe=0,Ne=1,We=!1){M.set(k).multiplyScalar(Ne);const se=N.attributes.position,xe=s==="bridge"&&k===e,ee=We?4:[on,zi,xr,ws].includes(k)||xe?3:k===os?2:k===Ci||k===Br?1:k==="#98472d"?5:0,ie=xe||We&&e?0:Math.max(0,Dm.indexOf(k)),ye=q>=j&&q>=oe?0:j>=oe?1:2,Ue=N instanceof Wi?N.parameters:void 0,Ge=Ue?Math.PI*(Ue.radiusTop+Ue.radiusBottom):0;p.set(0,pe,ce,"YZX");const je=new Rs().setFromEuler(p);for(let he=0;he<(N.index?.count??se.count);he++){const Te=N.index?.getX(he)??he;v.fromBufferAttribute(se,Te),v.set(v.x*q,v.y*j,v.z*oe),x.fromBufferAttribute(N.attributes.normal,Te);const g=ee===3&&!Ue;if(g){const Fe=x.x?0:x.y?1:2,Se=Fe===ye?(ye+1)%3:ye,E=v.getComponent(Se),re=v.getComponent(3-Fe-Se);d.push(E+H*.71+W,re+X*.37+H-W*.23,0)}const ge=We&&ce&&x.y;if(v.applyQuaternion(je),!g)if(Ue&&Math.abs(x.y)<.9999)d.push(N.attributes.uv.getX(Te),v.y+X,Ge);else if(ge){const Fe=Math.abs(v.x+H)*Hr(Ur)+(4.9-v.y-X)*_i(Ur);d.push(v.z+W,-Fe*.325/.34,0)}else{x.applyQuaternion(je);const Fe=Math.abs(x.y)>.65,Se=Fe||Math.abs(x.z)>Math.abs(x.x)?v.x+H:v.z+W;d.push(Se,Fe?v.z+W:v.y+X,0)}m.push(ee,ie),f.push(v.x+H,v.y+X,v.z+W);let A=1;if(s==="house"){const Fe=v.y+X;if(ee===2&&(A-=.2*Math.max(0,1-Math.abs(Fe-2.91)*1.7)),Fe<=.38&&ee>0&&ee<4){const Se=Math.max(Math.abs(v.x+H)/2.57,Math.abs(v.z+W)/1.98);A-=.23*Math.min(1,Math.max(0,Se-.5)*2)}}u.push(M.r*A,M.g*A,M.b*A)}}function b(N,k,H,X,W,q,j,oe=0,ce=0,pe=1,Ne=!1){S(Tw,N,k,H,X,W,q,j,oe,ce,pe,Ne)}function y(N,k=c){const H=new an;H.setAttribute("position",new jt(f,3)),H.setAttribute("color",new jt(u,3)),k===c&&(H.setAttribute("finishUv",new jt(d,3)),H.setAttribute("finishStyle",new jt(m,2))),H.computeVertexNormals(),H.computeBoundingBox();const X=new lt(H,k);return H.boundingBox.getCenter(X.position),H.center(),X.name=N,X.castShadow=X.receiveShadow=k===c,o.add(X),f.length=u.length=0,d.length=m.length=0,X}if(s==="bridge"){const N=Math.max(.32,i+.22);for(const k of[-5,5])b(Ci,0,.025-N/2,k,2.96,N,.78);y("Stone abutments");for(const k of[-1.13,1.13])for(let H=-5;H<5;H++){const X=Bi(H+1)-Bi(H);b(on,k,Bi(H+.5)-.18,H+.5,T0(1,X)+.04,.34,.23,Cl(X,1),-Math.PI/2)}y("Arched supports");for(let k=0;k<4;k++){for(let H=0;H<8;H++){const X=-5+(k*8+H+.5)*10/32;b(e||zi,0,Bi(X)+.05,X,.304,.12,2.72,Cl(-1.72*X,25),-Math.PI/2,.95+.11*_i(H*8))}y("Deck "+(k+1))}for(const k of[-1.22,1.22]){for(let H=-5;H<=5;H+=2){if(b(on,k,Bi(H)+.51,H,.15,1.18,.15),b(ws,k,Bi(H)+1.1,H,.2,.07,.2),H===5)continue;const X=Bi(H+2)-Bi(H);for(const W of[.47,.96])b(zi,k,Bi(H)+X*.5+W,H+1,T0(2,X),.1,.12,Cl(X,2),-Math.PI/2)}y("Handrail")}return o}if(s==="tower"){let N=function(H,X,W,q,j,oe=!1){S(new Wi(Math.max(.01,q),W,j,16,1,!1,Math.PI),H,0,X,0,1,1,1,0,0,1,oe)};const k=Math.max(1,i+.95);N(Ci,.7-k/2,2.45,2.12,k),N(Br,.7,2.16,2.16,.18),y("Stone footing"),N(os,2.05,2.05,1.85,2.6),b(on,0,1.25,2,.99,2.2,.24),b(xr,0,1.19,2.14,.8,2,.07),b(Ci,0,.17-k/2,2.28,1.3,k,.65),y("Gate"),N(Ci,3.32,1.98,1.98,.23),N(os,4.58,1.85,1.8,2.4),N(on,5.76,1.9,2.25,.42),y("Keep");for(let H=0;H<8;H++){const X=H*Math.PI/4;b(on,1.82*_i(X),4.65,1.82*Hr(X),.62,1.36,.15,0,X)}y("Window recesses");for(let H=0;H<8;H++){const X=H*Math.PI/4;b(ws,1.91*_i(X),4.65,1.91*Hr(X),.36,1.11,.04,0,X)}y("Lanterns",l);for(let H=0;H<7;H++)N(a,6+H*.42,2.51-H*.34,1.98-H*.34,.48,!0);return N(ws,9,.15,.01,.8),y("Spire"),o}const L=Math.max(i,r,.15)+.35;b(Ci,0,(.29-L)/2,0,5.52,L+.29,4.3);for(let N=0;N<3;N++){const k=(N+1)*(Oo+r)/3-r;b(Ci,0,(k-L)/2,2.975-N*.33,1.9,L+k,.34)}y("Stone footing");for(let N=0;N<16;N++){const k=(7*N%13-6)*.24;for(const[H,X]of[[-2.625,k],[k,2.625]])b(zi,(H+X)/2,Oo-.035,(N-7.5)*.27,X-H-.004,.07,.266,0,0,.84+.12*_i(N*9+H))}y("Floorboards");for(const N of[-1,1]){let k=function(W,q,j,oe){b(os,(W+q)/2,(oe+j)/2,N*1.98,q-W,oe-j,.24)};const H=N>0?[[-2.7,-Ms],[Ms,2.7]]:[[-2.7,2.7]];for(const[W,q]of H)k(W,q,Oo,1.15),k(W,q,2.23,2.92);for(const[W,q]of[[-2.7,-2.18],[-1.18,-Ms],[Ms,1.18],[2.18,2.7]])k(W,q,1.15,2.23);N>0?k(-Ms,Ms,2.55,2.92):k(-Ms,Ms,1.15,2.23);const X=N*2.56;b(os,X,.75,0,.28,.8,3.72),b(os,X,2.575,0,.28,.69,3.72),b(os,X,1.69,-1.055,.28,1.08,1.61),b(os,X,1.69,1.305,.28,1.08,1.11)}const w=new Hl;w.moveTo(-2.7,0),w.lineTo(2.7,0),w.lineTo(0,1.84),w.closePath(),S(new rc(w,{depth:4.2,bevelEnabled:!1}),os,0,2.91,-2.1),y("Lime plaster"),b(zi,0,2.895,0,5.24,.08,4.04);for(const N of[-1,1]){for(const k of[-2.65,-.79,.79,2.65])b(on,k,1.64,N*2.12,.14,2.64,.14);for(const k of[.36,2.88]){if(N>0&&k<1)for(const H of[-1,1])b(on,H*1.77,k,2.12,2.1,.18,.17);else b(on,0,k,N*2.12,5.65,.18,.17);b(on,N*2.68,k,0,.16,.18,4.3)}b(on,N*1.39,3.44,2.13,1.56,.13,.13,-N*.72),b(on,N*.56,3.56,2.13,.11,1.35,.14)}for(const N of[-1.78,-.64,.64,1.78])b(on,0,2.8,N,5.18,.15,.15);y("Oak frame"),b(on,0,2.63,2.04,1.78,.16,.39);for(const N of[-1,1])b(on,N*.79,1.45,1.965,.14,2.2,.3);b(zi,0,2.72,2.42,1.82,.11,.83),b(on,0,2.68,2.81,1.9,.13,.08),b(zi,0,.36,2.025,1.45,.025,.44),y("Lintel and threshold");const R=[],I=Ms/5;for(const N of[-1,1]){const k=N*Nm;for(let X=0;X<5;X++)b(xr,N*(X+.5)*I,1.45,Io,I,2.2,.07,0,0,.88+.05*X);for(const X of[-1,1]){const W=Io+.045*X;for(const q of[.49,1.2,2.39])b(xr,N*.358,q,W,.69,.095,.028);for(const q of[.053,.66])b(xr,N*q,1.45,W,.066,2.16,.024);for(const q of[.61,2.28]){b(Br,N*.48,q,W+X*.02,.44,.045,.025);for(const j of[.29,.59])b(ws,N*j,q,W+X*.037,.023,.023,.012)}b(Br,N*.114,1.376,W,.074,.21,.026),b(ws,N*.114,1.4,W+X*.045,.065,.065,.073)}const H=y("Painted door");H.geometry.translate(H.position.x-k,H.position.y,H.position.z-Io),H.position.set(k,0,Io),R.push(H)}for(const N of[-2.12,-.88])for(const k of[-1.78,-1.31])b(on,N,.704,k,.083,.73,.083);b(on,-1.5,.98,-1.54,1.36,.14,.54),b(zi,-1.5,1.087,-1.54,1.47,.08,.65),b("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let N=0;N<4;N++)b(N%2?"#638e89":"#a76a39",-1.54+N*.059,1.137,-1.55+.035*_i(N*2),.115,.003,.056,0,N*.76);for(const N of[-.24,.24])b(ws,-1.45+N,1.15,-1.51,.04,.04,.38,0,.09);for(let N=0;N<3;N++){const k=1.13+N*.065;b(["#4a725d","#96422a","#415677"][N],-1.97,k+.033,-1.57,.269,.065,.35,0,.12*N),b("#fee4a3",-1.97,k+.033,-1.57,.262,.044,.358,0,.12*N)}b(Ci,1.6,.405,-1.51,1.24,.11,.69),b("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const N of[1.1,2.1])b(Ci,N,.79,-1.54,.21,.71,.59);b(Ci,1.6,1.22,-1.54,1.22,.21,.6),b(on,1.6,1.38,-1.51,1.24,.105,.7);for(const N of[-1,1])b(on,1.6,.56,-1.48,.76,.1,.12,.12*N,.38*N);b("#98472d",0,.358,-.08,2.16,.013,1.78);for(const N of[-1,1]){b("#ecc389",0,.366,-.08+.79*N,2.04,.003,.038),b("#ecc389",.995*N,.366,-.08,.038,.003,1.56);for(let k=0;k<15;k++)b("#ddad7a",-.98+k*.14,.357,-.08+.922*N,.048,.009,.076);for(let k=-3;k<=3;k++)b("#e69957",k*.247,.366,-.08+.58*N,.11,.003,.11,0,.785)}for(let N=0;N<3;N++){const k=.62-.17*N;b(["#ebba70","#69423b","#317674"][N],0,.367+N*.002,-.08,k,.002,k,0,.785)}y("Map table, kilim and fireplace");const P=new Ol(1,1,6);for(let N=0;N<5;N++){const k=.19+Math.sin((N+1)*.51)*.27;S(P,N%2?"#ffac36":"#ffce59",1.34+N*.13,.57+k/2,-1.53,.099,k,.123,.2*_i(N))}const C=y("Glowing coals",l);C.geometry.translate(0,C.position.y-.57,0),C.position.y=.57,Gh.set(o,{leaves:R,phase:0,swing:1,open:!1,hearth:C,age:0});function z(N){function k(H,X,W){function q(j,oe,ce,pe,Ne,We,se){H?b(j,X*(2.56+pe),ce,W+oe,se,We,Ne):b(j,W+oe,ce,X*(1.98+pe),Ne,We,se)}if(N){q("#aed6ce",0,1.69,0,.93,1,.018);return}for(const j of[-1,1]){q(on,j*.49,1.69,0,.075,1.13,.34),q(on,0,1.69+j*.525,0,1.08,.08,.34),q(xr,j*.675,1.69,.2,.29,1.05,.08);for(const oe of[1.38,2])q(on,j*.675,oe,.26,.295,.055,.04)}q(zi,0,1.1,.05,1.16,.1,.46),q(on,0,1.69,0,.055,1,.09),q(on,0,1.69,0,.94,.055,.09)}for(const H of[-1,1]){k(!0,H,.25);for(const X of[-1.68,1.68])k(!1,H,X)}}z(!1),b(on,0,3.56,2.16,.96,.9,.16),y("Shutters"),z(!0),y("Glazing",new qn({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const N of[-.2,.2])for(const k of[-.19,.19])b(ws,N,3.56+k,2.25,.35,.33,.04);y("Hearth light",l);for(const N of[-1,1]){b(on,N*1.54,3.7,0,3.8,.16,5.04,-N*Ur);for(const k of[-2.54,2.54])b(zi,N*1.54,3.7,k,3.88,.19,.1,-N*Ur)}y("Rafters");for(const N of[-1,1]){for(let k=0;k<11;k++){const H=(10.5-k)*.34,X=k%2*.5;for(let W=0;W<16+X;W++){const q=Math.max(0,W-X)*.314,j=Math.min(16,W+1-X)*.314,oe=(q+j)*.5-2.512;b(a,N*H*Hr(Ur),4.9-H*_i(Ur),oe,.4,.085,j-q-.004,-N*(Ur+.075),0,1+.17*_i(k*7.8+W*32.5+N),!0)}}y("Clay shingles")}return b(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),b(Ci,1.68,4.31,-.82,.56,1.97,.53),b(Br,1.68,5.25,-.82,.7,.14,.69),b(on,1.68,5.33,-.82,.43,.04,.41),y("Ridge and chimney"),o}function Iw(s,e,t,n,i,r){return{update(o){},dispose(){}}}function Dw(s){return{update(e,t=!1){},dispose(){}}}function Nw(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new O,nearest:1/0})),i=new O,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),f=e.max.y-e.min.y;let u=3584;function d(m,v,M,x){m.lerpVectors(v,M,(x-v.y)/(M.y-v.y))}return s.traverseVisible(m=>{if(!u||!(m instanceof lt)||m instanceof Xi||m instanceof sc)return;const v=m.geometry,M=v.getAttribute("position");if(!M)return;const x=v.index,p=v.drawRange.start,S=Math.min(x?.count??M.count,p+v.drawRange.count),b=3*Math.max(1,Math.ceil((S-p)/(3*Math.min(u,768))));function y(L,w){L.fromBufferAttribute(M,x?x.getX(w):w).applyMatrix4(m.matrixWorld)}for(let L=p;L+2<S&&u>0;L+=b){u--,y(i,L),y(r,L+1),y(o,L+2);const w=Math.min(i.y,r.y,o.y),R=Math.max(i.y,r.y,o.y);for(let I=0;I<n.length;I++){const P=n[I],C=e.min.y+f*(I+.45)/n.length;if(!(C>=w&&C<R)||(i.y>C==r.y>C?(d(a,i,o,C),d(c,r,o,C)):(d(a,i,r,C),i.y>C==o.y>C?d(c,r,o,C):d(c,i,o,C)),a.distanceToSquared(c)<4e-4))continue;const z=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(z)&&(z<P.nearest&&(P.nearest=z,P.target.copy(l)),P.lines.length<48&&P.lines.push(a.clone(),c.clone()))}}}),n.filter(m=>m.lines.length)}function A0(s,e,t=()=>0,n=[],i=!0){const r=new it;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new st},f={value:0},u={value:0},d=new AbortController,m={};function v(de){typeof de?.call=="boolean"&&(m.call=de.call),typeof de?.micMuted=="boolean"&&(m.micMuted=de.micMuted),typeof de?.speaking=="boolean"&&(m.speaking=de.speaking)}v(window.__summerHints),window.addEventListener("summer:settings",de=>{v(de.detail)},{signal:d.signal});const M=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,x=new lt(new qr(1,40,26),new Vn({uniforms:{t:o,lid:a,eyes:l,smile:f,work:c},vertexShader:M,fragmentShader:`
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
    `})),p=new lt(new Js(2,2),new Vn({uniforms:{t:o,work:c,voice:u},vertexShader:M,transparent:!0,depthWrite:!1,blending:ja,fragmentShader:`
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
    `}));r.add(x,p),s.add(r);const S=new an,b=new yn(new Float32Array(1024*3),3),y=new yn(new Float32Array(1024),1),L=new yn(new Float32Array(1024),1);S.setAttribute("opacityScale",L),S.setAttribute("position",b),S.setAttribute("power",y);const w=new Rh(S,new Vn({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));w.name="Summer • stardust",w.visible=!1,w.frustumCulled=!1,w.renderOrder=2,s.add(w);const R=new Ah(new an,new zl({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));R.name="Summer • survey",R.renderOrder=1,R.visible=!1,R.frustumCulled=!1,s.add(R);const I=new yn(new Float32Array(6*488),3);R.geometry.setAttribute("position",I);let P=0,C=0;function z(de,Be,rt=1){P>=y.count||rt<=0||Be<=.001||(b.setXYZ(P,de.x,de.y,de.z),y.setX(P,Be),L.setX(P++,rt))}function N(de,Be){C>=I.count||(I.setXYZ(C++,de.x,de.y,de.z),I.setXYZ(C++,Be.x,Be.y,Be.z))}const{clamp:k,smoothstep:H,damp:X}=ai,W=new O,q=new O,j=new O,oe=new O,ce=new O,pe=new O,Ne=new O,We=new O,se=new O,xe=de=>Math.max(-.75,t(de.x,de.z));let ee=!1,ie=Number(i),ye=0,Ue=0,Ge=0,je=0,he=0,Te=0,g=0,ge=0,A=-10,Fe=0,Se=!1,E=!1;const re=new O,U=new O,D=new O,K=new O,le=new Mt,Ae=new Mt;let _e=-1/0;const Je=new O,$e=new O;let Me=!1,Ze=0;const $=[];let me=[];const G=Array.from({length:28},()=>({at:new O,time:-1/0}));let Q=-1,te=!1,Re=0,ke=6,nt=0,Y=!1,Le=0,fe=-10;const Ce=new O,et=new Rs;let Qe=!1;function ft(){if(Qe)return!1;Qe=!0;try{const de="summer-world-first-flight";if(localStorage.getItem(de))return!1;localStorage.setItem(de,"1")}catch{}return!0}const Ct=[];let Zt=0,St=0,_t=0;const Ht=new Map;let qi=0,Fn=0,wn;const Mi=new WeakMap,ti=[];let Yi=!1,zn;window.addEventListener("summer:locomotion",de=>{Yi=!!de.detail?.riding},{signal:d.signal});const En=new Gr,ni=new O,Dn=new O;let ji=!0;const ci=()=>{ji=!0};s.addEventListener("childadded",ci),s.addEventListener("childremoved",ci),window.addEventListener("summer:terrain-ready",ci,{signal:d.signal});function $i(){if(ji){ji=!1,ti.length=0,zn=void 0;for(const de of n)ti.push(de);for(const de of s.children){if(de.userData.summerPart==="boat"&&de.name==="Rowboat"&&(zn=de),!de.visible||typeof de.userData.summerLevelId!="string")continue;let Be=Mi.get(de);Be||(Be=new Hn().setFromObject(de).expandByScalar(.42),Mi.set(de,Be)),Be.isEmpty()||ti.push(Be)}}}function $n(de){for(const Be of ti){if(!Be.containsPoint(de))continue;const{min:rt,max:ot}=Be,ut=de.x-rt.x<ot.x-de.x?rt.x-.35:ot.x+.35,xt=de.z-rt.z<ot.z-de.z?rt.z-.35:ot.z+.35;Math.abs(de.x-ut)<Math.abs(de.z-xt)?de.x=ut:de.z=xt}de.y=Math.max(de.y,xe(de)+.78)}function xn(de){$n(de);const Be=r.position;En.direction.subVectors(de,Be).setY(0);const rt=En.direction.length();if(rt<.001)return;En.direction.divideScalar(rt),En.origin.copy(Be);let ot=rt;for(const ut of ti){if(ut.min.x>Be.x+14||ut.max.x<Be.x-14||ut.min.z>Be.z+14||ut.max.z<Be.z-14)continue;En.origin.y=ut.max.y-.01;const xt=ut.containsPoint(En.origin);if(!xt&&!En.intersectBox(ut,ni))continue;const wt=xt?0:En.origin.distanceTo(ni);wt>rt||wt>14||xt&&Be.y<ut.max.y||(de.y=Math.max(de.y,ut.max.y+.85),Be.y<ut.max.y+.1&&(ot=Math.min(ot,Math.max(0,wt-.4))))}ot<rt&&(de.x=Be.x+En.direction.x*ot,de.z=Be.z+En.direction.z*ot)}function Ii(){En.origin.copy(Dn),En.direction.subVectors(r.position,Dn);let de=En.direction.length();if(!(de<1e-6)){En.direction.divideScalar(de);for(const Be of ti){if(Be.min.x>Dn.x+de||Be.max.x<Dn.x-de||Be.min.z>Dn.z+de||Be.max.z<Dn.z-de||Be.containsPoint(Dn)||!En.intersectBox(Be,ni))continue;const rt=ni.distanceTo(Dn);if(!(rt>de)){de=Math.max(0,rt-.015),En.at(de,r.position);for(const ot of["x","y","z"])Math.min(Math.abs(ni[ot]-Be.min[ot]),Math.abs(ni[ot]-Be.max[ot]))<.001&&(q[ot]=0)}}}}function un(){e.getWorldDirection(pe).setY(0).normalize(),We.set(-pe.z,0,pe.x),W.copy(e.position).addScaledVector(pe,5).addScaledVector(We,1.7),W.y=k(e.position.y-.37,xe(W)+1.25,xe(W)+2.8),$i(),$n(W),r.position.copy(W),U.copy(W),pe.subVectors(e.position,W),ye=Math.atan2(pe.x,pe.z),ee=!0}function B(de,Be){ee||un(),je=0,Zt=0,St=0,$.length=0,j.copy(de),Be?oe.copy(Be).multiplyScalar(.5).clampScalar(.25,20):(oe.set(1.6,1,1.6),j.y+=oe.y),Ne.subVectors(e.position,j).setY(0),Ne.length()<.3&&Ne.set(1,0,0),Ne.normalize(),We.set(-Ne.z,0,Ne.x);const rt=We.dot(pe.subVectors(r.position,j))>=0?1:-1,ot=Math.min(12,Math.max(oe.x,oe.z))+1.4;W.copy(j).addScaledVector(Ne,.88*ot).addScaledVector(We,.47*rt*ot),W.y=Math.max(xe(W),j.y-oe.y)+1.1+Math.min(oe.y*.6,1.5),$i(),$n(W);const ut=W.distanceTo(r.position);te=ut>4&&Ht.size===0&&ft(),Me=ut>3&&Ht.size===0,Ze=0,te?(e.getWorldDirection(K),se.copy(e.position).addScaledVector(K,4.2),se.y=Math.max(se.y-.2,xe(se)+1.25),$n(se)):Me&&(se.lerpVectors(r.position,W,.52).addScaledVector(We,rt*Math.min(ut*.15,2.4)),se.y=Math.max(xe(se)+1.6,se.y+Math.min(2.9,.32*ut)))}function ne(de,Be){re.copy(de),ge=_t+1.7}function we(){ge=0}function Ee(de){ee||un(),!Se&&(W.copy(de),$i(),$n(W),U.copy(W),Fe=_t+2)}function ae(de,Be){const rt=e.position;if(Yi&&zn?.visible){const wt=zn.rotation.y;return W.copy(zn.position),W.x+=1.31*Math.cos(wt)-.85*Math.sin(wt),W.z-=1.31*Math.sin(wt)+.85*Math.cos(wt),W.y+=1.52+.065*Math.sin(1.6*de),6}const ot=Be&&!E&&rt.distanceToSquared(U)>625;if(E=Be,(_t>=Fe||ot)&&(Fe=_t+.3,D.subVectors(rt,U),ot||Math.abs(D.y)<1.65&&D.setY(0).lengthSq()<1.12)){e.getWorldDirection(K).setY(0).normalize();const wt=K.z*D.x-K.x*D.z>0?1:-1;We.set(-K.z,0,K.x),U.copy(rt).addScaledVector(K,ot?6:.9).addScaledVector(We,wt*(ot?1.6:1.5)),U.y=k(rt.y-.37,xe(U)+1.25,xe(U)+2.8),$n(U),Fe=_t+1.3}const ut=.54-.4*Math.max(g,Le);W.copy(U),W.x+=ut*(.52*Math.sin(.62*de)+.18*Math.cos(1.22*de)),W.z+=ut*.4*Math.sin(.88*de),W.y+=.1*Math.sin(de*1.6)+.11*g;const xt=2.4+1.35*g;return ai.lerp(xt,5.4,H(W.distanceTo(r.position),1.8,8))}function tt(de){de.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const Be=new O;let rt,ot=1/0;return de.traverseVisible(ut=>{if(!(ut instanceof lt)||ut instanceof Xi||ut instanceof sc)return;const xt=ut.geometry;if(!xt.attributes.position||!xt.drawRange.count)return;xt.boundingSphere||xt.computeBoundingSphere();const wt=xt.boundingSphere;if(!wt)return;Be.copy(wt.center).applyMatrix4(ut.matrixWorld);const zt=Be.distanceTo(e.position),mn=wt.radius*ut.matrixWorld.getMaxScaleOnAxis();if(zt>80||mn<.01*zt||mn>Math.min(12,.72*zt)||(Be.project(e),Math.abs(Be.x)>1||Math.abs(Be.y)>1||Math.abs(Be.z)>1))return;const Is=Be.x**2+Be.y**2+.005*zt;Is<ot&&(rt=ut,ot=Is)}),rt}function at(de){if(!(!de||de===r||de===R||de===w)){if(de.userData.summerPart==="game"){const Be=tt(de);if(!Be)return;de=Be}Mi.delete(de),ci(),Ht.set(de.userData.summerLevelId??de.uuid,de),Fn=Math.min(.16,3/Ht.size)}}function dt(de){for(let Be=de;Be;Be=Be.parent){if(!Be.visible)return!1;if(Be===s)return!0}return!1}function pt(){const de=wn?j:r.position;let Be=1/0,rt="";for(const[xt,wt]of Ht){if(!dt(wt)){Ht.delete(xt);continue}const zt=wt.getWorldPosition(ce).distanceToSquared(de);if(!Number.isFinite(zt)){Ht.delete(xt);continue}if(zt<Be&&(Be=zt,rt=xt),Ht.size>240)break}const ot=Ht.get(rt);if(!ot)return;Ht.delete(rt),ot.updateWorldMatrix(!0,!0);const ut=new Hn().setFromObject(ot);if(!(ut.isEmpty()||!Number.isFinite(ut.getSize(ce).lengthSq()))){wn=ot,le.copy(ot.matrixWorld),ge=0,B(ut.getCenter(ce),ut.getSize(new O)),me=Ht.size?[]:Nw(ot,ut,e.position);for(const xt of me)$.push(xt.target);if(!$.length){const wt=new Gr(e.position,new O().subVectors(j,e.position).normalize()).intersectBox(ut,new O);$.push(wt??j.clone())}_e=_t,he=Math.max(1.45,.15*$.length+.66)+k(r.position.distanceTo(W)*.035,0,.82),te&&(he+=.86),Ht.size&&(W.copy(j),W.y+=oe.y+1.7),Ht.size?Ot():Zt=te?.64:Math.min(.34,r.position.distanceTo(W)*.04)}}const Et=new O;function bt(de){if(de.updateWorldMatrix(!0,!1),!de.matrixWorld.equals(le)&&!(Math.abs(le.determinant())<1e-9||!Number.isFinite(de.matrixWorld.determinant()))){Ae.copy(le).invert().premultiply(de.matrixWorld),le.copy(de.matrixWorld),Et.copy(j),j.applyMatrix4(Ae),Je.subVectors(j,Et),W.add(Je),se.add(Je);for(const Be of me)for(const rt of Be.lines)rt.applyMatrix4(Ae);for(const Be of $)Be.applyMatrix4(Ae);for(const Be of Ct)Be.sent>=_e&&Be.goal.applyMatrix4(Ae)}}const yt=new O,Nt=new O;function At(de,Be){return de.copy(Be).addScaledVector(pe.subVectors(e.position,Be).normalize(),.018)}function _n(){const de=je/Math.max(.1,he-.28);for(let Be=0;Be<me.length;Be++){const rt=me[Be],ot=(de-.58*Be/me.length)/.38;if(ot<0||ot>=1)continue;const ut=H(ot,0,.45),xt=H(ot,.55,1),wt=Math.sin(Math.PI*ot);for(let zt=0;zt<rt.lines.length;zt+=2){const mn=rt.lines[zt],Is=rt.lines[zt+1];At(yt,mn),At(Nt,Is),ce.lerpVectors(yt,Nt,ut),N(yt.lerp(Nt,xt),ce),zt%4===0&&z(ce,.52,wt)}z(At(ce,rt.target),1.1,wt)}je>=Zt&&!Ht.size&&je+.32<he&&Ot()}function Jt(de){if(de&&(Q<0||_t-G[Q].time>.018)&&(Q=(Q+1)%G.length,G[Q].at.copy(r.position),G[Q].time=_t),Q<0)return;let Be;for(let rt=0;rt<G.length;rt++){const ot=G[(Q+G.length-rt)%G.length],ut=1-(_t-ot.time)/.42;if(ut<=0)break;Be&&Be.distanceToSquared(ot.at)>.001&&(ut>.5&&N(ot.at,Be),z(ot.at,.24+.58*ut,ut*ut*.85)),Be=ot.at}}function Ot(){const de=$[St%$.length]??j;Ct.length>=16&&Ct.shift(),Ct.push({goal:de.clone(),sent:_t}),St++,Zt=je+(St<$.length?.16:.36)}function Oe(){for(;Ct.length&&_t-Ct[0].sent>1.25;)Ct.shift();for(const{goal:de,sent:Be}of Ct){const rt=_t-Be,ot=Math.min(1,rt/.35),ut=k((rt-.35*.55)/(.35*1.2),0,1);if(ut<1){const wt=k(r.position.distanceTo(de)*.28,.25,9);for(let zt=0;zt<=18;zt++){const mn=ut+(ot-ut)*zt/18;ce.lerpVectors(r.position,de,mn),ce.y+=2*wt*mn*(1-mn),zt&&N(yt,ce),yt.copy(ce),z(ce,(.22+.61*(zt/18)**5)*(1-ut),.7)}}const xt=(rt-.28)/.9;if(!(xt<=0||xt>=1)){z(de,2.8*(1-xt),1-H(xt,.18,.8));for(let wt=0;wt<12;wt++){const zt=(.2+.75*xt)*(.6+.18*Math.sin(wt*13));ce.copy(de),ce.x+=zt*Math.sin(2.4*wt),ce.z+=zt*Math.cos(2.4*wt),ce.y+=zt*(.55+Math.sin(3.8*wt))-xt*xt*.35,z(ce,.45,1-xt)}}}}const Ln=de=>Math.atan2(Math.sin(de),Math.cos(de));let $t=-10;window.addEventListener("summer:walk",de=>{const Be=de.detail;if(Be?.code!=="MouseLeft"||!Be.down||!ee||!r.visible||Se||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(K),D.subVectors(r.position,e.position);const rt=K.dot(D);rt>0&&rt<14&&D.lengthSq()-rt*rt<.31**2&&($t=fe=_t)},{signal:d.signal});function li(de,Be,rt){if(rt&&!ie){Ht.clear();return}if(ee||un(),Be=k(Be,0,.05),je+=Be,_t+=Be,rt){Ht.clear(),ie=Math.max(0,ie-5*Be),r.scale.setScalar(.225*ie),r.visible=ie>0,R.visible=w.visible=!1,Se&&U.copy(r.position),wn=void 0,Se=Me=!1,he=c.value=0,A=-10,Ct.length=0,q.setScalar(0);for(const Wt of G)Wt.time=-1/0;return}if(wn&&!dt(wn)){wn=void 0,he=0,$.length=0,me.length=0,Ct.length=0,c.value=0;for(const Wt of G)Wt.time=-1/0;A=-10,Se=Me=!1,U.copy(r.position)}for(let Wt=0;Wt<4&&Ht.size&&_t>=qi;Wt++)pt(),qi=Math.max(qi,_t-Be)+Fn;const ot=je<he;ot&&wn&&bt(wn);const ut=!!m.call&&!!m.speaking,xt=!!m.call&&!m.micMuted;g=X(g,ut||xt?1:0,4,Be),e.getWorldDirection(K),D.subVectors(r.position,e.position);const wt=D.length(),zt=!ot&&wt<14&&K.dot(D)>.974*wt;zt&&!Y&&_t-fe>3&&(fe=_t),Y=zt,Le=X(Le,zt?1:0,7,Be),f.value=1-H(_t-fe,.08,1.16),u.value=X(u.value,ut?(.3+.5*Math.abs(Math.sin(de*9.1)*Math.sin(de*2.7+1)))*(.6+.4*Math.abs(Math.sin(de*.9))):0,15,Be),c.value=X(c.value,ot?1:0,6,Be),Se&&!ot&&(A=_t,$e.copy(r.position),U.copy(W).addScaledVector(We,W.dot(We)>j.dot(We)?.78:-.78),U.y=k(U.y,xe(U)+1.21,xe(U)+2.76),Fe=_t+2.2,wn=void 0,Me=!1),Se=ot,ie=Math.min(1,ie+Be*4),r.visible=!0;const mn=_t-A,Is=mn<.64?Math.sin(mn*Math.PI/.32)*Math.exp(-3*mn):0,fc=_t-$t,uc=!ot&&fc<.52?Math.sin(fc*Math.PI/.52):0;$i();let ia=ot?te?3.65:5.8:ae(de,xt||ut);if(ce.copy(W),Me&&(Ze+=Be,r.position.distanceTo(se)<.72||Ze>(te?.78:.34)?Me=!1:(ce.copy(se),ia=te?4.2:7)),ot&&!Me&&!Ht.size){const Wt=Math.max(oe.x,oe.z);Wt>7?(ce.set(j.x+Math.cos(je*1.5)*Wt*.5,0,j.z+Math.sin(je*1.5)*Wt*.5),ce.y=Math.max(xe(ce)+3.2+Wt*.07,j.y+oe.y+.78)):(ce.addScaledVector(We,Math.min(1,Wt*.35)*Math.sin(je*1.5)),ce.y+=.18*Math.sin(je*2.6))}if(ce.y+=.055*Math.sin(de*1.45)+.02*Math.sin(de*2.7)+.28*Is+.42*uc,Dn.copy(r.position),xn(ce),q.multiplyScalar(1-2*ia*Be).addScaledVector(pe.subVectors(ce,r.position),ia*ia*Be),r.position.addScaledVector(q,Be),r.position.y=Math.max(r.position.y,xe(r.position)+.78),pe.subVectors(r.position,e.position),Math.abs(pe.y)<.7){const Wt=pe.setY(0).length();Wt<.66&&(Wt<.001&&pe.set(1,0,0),pe.normalize(),r.position.addScaledVector(pe,.66-Wt),q.addScaledVector(pe,-Math.min(0,q.dot(pe))))}Ii();const Yr=q.length();pe.subVectors(ot?j:_t<ge?re:e.position,r.position),zt||ot||ut||xt||wt>8||Yr>1.5?Re=0:_t>ke&&(Re=Math.sin(de*1.9)>0?.88:-.91,nt=_t+1.6+.4*Math.sin(de),ke=_t+7+2*Math.sin(.6*de));const hc=Math.atan2(pe.x,pe.z)+Re*(1-H(_t-nt,-.4,0)),sa=hc+Ln(Math.atan2(q.x,q.z)-hc)*H(Yr,3,5),vn=Ln(sa-ye)*(1-Math.exp(-7*Be));ye+=vn;const Wl=k(-Math.atan2(pe.y,Math.hypot(pe.x,pe.z)),-.65,.68);Ue=X(Ue,Wl*(1-H(Yr,1,7))+.34*H(Yr,1,12)+.03*Math.sin(de*1.1)+.38*Is+.06*u.value,9,Be),Ge=X(Ge,.045*Math.sin(de*.9)+.14*g*Math.sin(.74*de+1)-k(vn/Math.max(Be,.001)*.05,-.3,.3),5,Be),x.rotation.set(Ue,ye,Ge,"YXZ"),Ce.copy(pe).normalize().applyQuaternion(et.copy(x.quaternion).invert()),l.value.x=X(l.value.x,k(Ce.x*1.7,-1,1),11,Be),l.value.y=X(l.value.y,k(Ce.y*1.7,-1,1),11,Be),p.quaternion.copy(e.quaternion);const Tr=.1*uc*Math.cos(fc*Math.PI*4);r.scale.set(1-Tr*.5,1+Tr,1-Tr*.5).multiplyScalar(.262*.86*ie*(1+.012*Math.sin(2.3*de))),p.scale.setScalar(3.25+.8*uc+.15*Math.sin(de*1.69)+.26*u.value+.64*Math.max(Is,0)),o.value=de;const Xl=Math.min(Math.abs(de%7.6-2.4),Math.abs(de%7.6-6.65));if(a.value=H(Xl,.018,.1),P=C=0,ot&&_n(),Jt(ot),Oe(),Te+=Be*(1+2.5*c.value),mn<.62){const Wt=mn/.62;for(let sn=0;sn<16;sn++){const Ni=sn*Math.PI/8,dc=.24+.68*Wt;ce.copy($e),ce.x+=Math.cos(Ni)*dc,ce.y+=(.28+.24*Math.sin(Ni*3))*Wt-.46*Wt*Wt,ce.z+=Math.sin(Ni)*dc,z(ce,.48*(1-Wt),ie*(1-Wt))}}for(let Wt=0;Wt<Math.floor(28*c.value);Wt++){const sn=Wt*2.4+Te*(.4+.2*Math.cos(Wt*5))*(Wt%2?1:-1),Ni=(.48+.16*Math.cos(Wt*7))*(1+.5*c.value);ce.set(Math.cos(sn)*Ni,.35*Math.sin(Wt*2.8)+.1*Math.sin(de*.8+Wt),Math.sin(sn)*Ni),ce.addScaledVector(q,-Math.min(.03+.16*(Wt/28),1.6/Math.max(.1,Yr))),ce.add(r.position),z(ce,.17+.29*c.value,ie*(.55+.42*Math.sin(Wt*9+de*2.4)))}R.visible=C>0,R.material.opacity=ie*(.67+.12*Math.sin(de*5)),R.geometry.setDrawRange(0,C),C&&(I.needsUpdate=!0),w.visible=P>0,S.setDrawRange(0,P),P&&(b.needsUpdate=y.needsUpdate=L.needsUpdate=!0)}function Di(){d.abort(),s.removeEventListener("childadded",ci),s.removeEventListener("childremoved",ci),R.removeFromParent(),R.geometry.dispose(),R.material.dispose(),w.removeFromParent(),S.dispose(),w.material.dispose(),r.removeFromParent(),x.geometry.dispose(),x.material.dispose(),p.geometry.dispose(),p.material.dispose()}return{update:li,begin:ne,finish:we,build:at,flyTo:Ee,building:()=>Ht.size>0||je<he,dispose:Di,snapshot:()=>({placed:ee,welcomed:Qe,riding:Yi,yaw:ye,pitch:Ue,roll:Ge,pos:r.position.clone(),home:(Se?W:U).clone()}),restore(de){ee=de.placed,Qe=de.welcomed,Yi=de.riding??!1,ye=de.yaw,Ue=de.pitch,Ge=de.roll,r.position.copy(de.pos),U.copy(de.home)}}}function Uw(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=ai,f=1.75*.28,u=1.75*.55,d=1.3,m=r-d,v=r+.24,M=new O(0,Math.max(n(0,0),m),0),x=()=>Math.max(0,r-M.y);let p=!1,S=0;const b=()=>!p&&ee===void 0&&M.y<=m+.001,y=()=>b()&&e.position.y<r;let L=1.62,w=0,R=0,I=-1;const P=new Set,C=new AbortController,z={signal:C.signal};let N=!1,k=0,H=-.15,X=k,W=H,q=0,j=0,oe=0,ce=0,pe=0,Ne=0,We=0,se=0,xe=!1,ee,ie=!1,ye,Ue=!1;const Ge=()=>document.pointerLockElement===t,je=()=>ie||Ge(),he=()=>P.size>0||xe||pe>0||ce>0||Math.abs(R)>.001||Math.abs(q)+Math.abs(oe)+Math.abs(j)>.01,Te=document.createElement("div");Te.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",Te.hidden=!0,t.parentElement?.append(Te);function g(G,Q){if(!Number.isFinite(G)||!Number.isFinite(Q))return;const te=t.parentElement?.dataset,Re=.0025*o(Number(te?.sensitivity)||1,.1,5);X-=G*Re,W=o(W+Q*Re*(te?.invertY==="true"?1:-1),-1.38,1.38)}function ge(){ye&&t.hasPointerCapture(ye.pointerId)&&t.releasePointerCapture(ye.pointerId),ye=void 0,Ue=!1}function A(){P.clear(),q=j=pe=0,(p||b())&&(oe=0),xe=!1,ie=!1,Te.hidden=!0,ge(),k=X,H=W,Je()}function Fe(){A(),Ge()&&document.exitPointerLock()}function Se(G,Q){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(G)?(Q?P.has(G)||(P.add(G),G==="Space"&&!p&&!b()&&ee===void 0&&(pe=.13),G==="KeyE"&&!p&&(xe=!0),G==="KeyG"&&!N&&ee===void 0&&!y()&&(p=!p,oe=pe=0,p||(ce=Math.max(0,M.y-n(M.x,M.z))))):P.delete(G),!0):!1}window.addEventListener("summer:walk",G=>{const Q=G.detail;if(!Q||Q.captured===!1)return Fe();Q.captured===!0&&(ie=!0,Te.hidden=!1),ie&&g(Q.dx??0,Q.dy??0),typeof Q.code=="string"&&typeof Q.down=="boolean"&&Se(Q.code,Q.down)},z);const E=G=>G.code||(G.key===" "?"Space":G.key.length===1?"Key"+G.key.toUpperCase():G.key);window.addEventListener("blur",Fe,z),window.addEventListener("focusin",G=>{G.target!==t&&Fe()},z),window.addEventListener("keydown",G=>{if(!N&&!je()||G.defaultPrevented||G.isComposing||G.metaKey||G.ctrlKey||G.altKey)return;const Q=G.target===window?document.activeElement:G.target;if(!(Q!==t&&Q!==document.body&&Q!==document.documentElement)){if(G.key==="Tab"||G.key==="Escape"){je()&&(G.preventDefault(),Fe());return}Se(E(G),!0)&&G.preventDefault()}},z),window.addEventListener("keyup",G=>Se(E(G),!1),z),document.addEventListener("pointerlockchange",()=>{if(!Ge())return A();if(!N)return Fe();ge(),Te.hidden=!1},z),document.addEventListener("mousemove",G=>{Ge()&&g(G.movementX,G.movementY)},z),t.addEventListener("pointerdown",G=>{if(!(!N||je()||!G.isPrimary||G.button!==0||ye)&&(ye=G,t.setPointerCapture(G.pointerId),G.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},z),t.addEventListener("pointermove",G=>{if(!ye||ye.pointerId!==G.pointerId||je())return;const Q=G.clientX-ye.clientX,te=G.clientY-ye.clientY;!Ue&&Math.hypot(Q,te)<=6||(Ue=!0,g(Q*1.6,te*1.6),ye=G)},z),t.addEventListener("lostpointercapture",G=>{ye?.pointerId===G.pointerId&&ge()},z);const re=(G,Q)=>n(G,Q,M.y+L);function U(G,Q){return G*G+Q*Q<=10816&&!i(G,Q,M.y,L)&&re(G,Q)<=M.y+.45}function D(G,Q,te){if(te<=M.y||G*G+Q*Q>10816||re(G,Q)>te||i(G,Q,te,L)||i(M.x,M.z,M.y,L+te-M.y))return!1;let Re=M.y,ke=te;for(let nt=0;nt<7;nt++){const Y=(Re+ke)*.5;i(G,Q,Y,L)?Re=Y:ke=Y}return R-=ke-M.y,M.y=ke,!0}function K(G,Q,te){const Re=M.x,ke=M.z;if(U(Re+G,ke+Q)||D(Re+G,ke+Q,te)){M.x+=G,M.z+=Q;return}let nt=0,Y=0;for(let ft=0;ft<12;ft++){const Ct=ft*Math.PI/6,Zt=Math.cos(Ct),St=Math.sin(Ct);U(Re+.13*Zt,ke+.13*St)||(nt+=Zt,Y+=St)}const Le=nt*nt+Y*Y;if(Le<.01)return;const fe=G*nt+Q*Y;if(fe>0&&fe*fe>.955*Le*(G*G+Q*Q))return;const Ce=Math.max(0,fe)/Le,et=G-Ce*nt,Qe=Q-Ce*Y;U(Re+et,ke+Qe)?(M.x+=et,M.z+=Qe):U(Re+G,ke)?M.x+=G:U(Re,ke+Q)&&(M.z+=Q)}let le=0;function Ae(G){if(le-=G,le>0)return;le=.2;const{x:Q,y:te,z:Re}=M,ke=re(Q,Re);if(!i(Q,Re,te,L)&&ke<=te+.45)return!p&&!b()&&!he()&&!N&&!je()&&Math.abs(te-ke)>.005&&!i(Q,Re,te-.025,L);for(let nt=0;nt<=8;nt+=.2){const Y=nt?24:1;for(let Le=0;Le<Y;Le++){const fe=k+Le*Math.PI*2/Y,Ce=Q+nt*Math.sin(fe),et=Re+nt*Math.cos(fe);if(Ce*Ce+et*et>10816)continue;const Qe=re(Ce,et),ft=p||b()||ce>0?Math.max(te,Qe):Math.max(m,Qe);if(!i(Ce,et,ft,L)){M.set(Ce,ft,et),q=oe=j=pe=R=0,ce=p?0:Math.max(0,ft-Math.max(Qe,m)),Je();return}}}}function _e(G,Q){const{x:te,z:Re}=M,ke=M.y-G,nt=L-Q,Y=Math.ceil(Math.max(Math.abs(ke),Math.abs(ke+nt))/.18);for(let Le=1;Le<=Y;Le++){if(!i(te,Re,G+ke*Le/Y,Q+nt*Le/Y))continue;let fe=(Le-1)/Y,Ce=Le/Y;for(let et=0;et<7;et++){const Qe=(fe+Ce)*.5;i(te,Re,G+ke*Qe,Q+nt*Qe)?Ce=Qe:fe=Qe}M.y=G+ke*fe,L=Q+nt*fe,oe=0,ke<0?ce=0:R=0;break}}function Je(){e.position.copy(M);const G=R>0&&i(M.x,M.z,M.y,L+R)?0:R;e.position.y+=(ee===void 0?L+G:1.06)+We,e.rotation.set(H+se,k,0,"YXZ");const Q=Number(b())|Number(y())<<1|Number(p)<<2|+(ee!==void 0)<<3;I!==Q&&(I=Q,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:b(),underwater:y(),flying:p,riding:ee!==void 0}})))}Je();const $e=(G,Q)=>Number(P.has(G))-Number(P.has(Q));function Me(G,Q,te){N&&!Q&&Fe(),N=Q,N&&p&&(p=!1,oe=0,ce=Math.max(0,M.y-n(M.x,M.z))),G=o(G,0,.065);const Re=$e("KeyD","KeyA"),ke=$e("KeyS","KeyW"),nt=te?.({position:M,active:N||je(),interact:xe,throttle:-ke,steer:Re,dt:G});xe=!1;const Y=ee;if(ee=nt,!(nt===void 0&&Ae(G))&&!N&&!je()&&!he()&&!b()&&Y===void 0&&nt===void 0)return;if(nt!==void 0&&(Y===void 0?(k=X=nt,H=W=-.23):(k+=nt-Y,X+=nt-Y)),X+=$e("ArrowLeft","ArrowRight")*2.2*G,W=o(W+$e("ArrowUp","ArrowDown")*1.6*G,-1.38,1.38),k=a(k,X,35,G),H=a(H,W,35,G),se=a(se,0,13,G),nt!==void 0){q=j=oe=ce=pe=We=R=0,Je();return}Y!==void 0&&(L=b()?1.54:1.62);const fe=P.has("ShiftLeft")||P.has("ShiftRight"),Ce=b(),et=$e("Space","KeyC"),Qe=c(x(),f*.6,u),ft=p||Ce&&(y()||H<-.48)?H:0,Ct=et||-ke*Math.sin(ft),Zt=ke*(et?1:Math.cos(ft)),_t=(p?fe?15:6:l(fe?5.2:2.25,fe?4:2.5,Qe))/Math.max(1,Math.hypot(Re,Zt,Ct)),Ht=Math.cos(k),qi=Math.sin(k),Fn=p?9:Ce?7:14;q=a(q,(Ht*Re+qi*Zt)*_t,Fn,G),j=a(j,(Ht*Zt-qi*Re)*_t,Fn,G);const wn=M.x,Mi=M.z,ti=Math.ceil(Math.hypot(q,j)*G/.075),Yi=!p&&!Ce&&!ce&&!oe?M.y+.32:M.y;for(let xn=0;xn<ti;xn++)K(q*G/ti,j*G/ti,Yi);const zn=M.y,En=L;let ni=!1;const Dn=re(M.x,M.z);if(p){oe=a(oe,Ct*_t,10,G);const xn=Math.max(Dn,m),Ii=zn+oe*G;M.y=o(Ii,xn,Math.max(70,xn)),Ii!==M.y&&(oe=0),L=a(L,1.62,8,G),ce=R=pe=0}else if(Ce&&Dn<=m){const xn=r-Dn,Ii=l(1.54,.48,c(xn,d,d+.88)),un=zn+L>r-.16?.68:.055;oe=a(oe,Ct?Ct*_t:un,8,G);const B=zn+L+oe*G,ne=o(B,Dn+Ii,v);ne!==B&&(oe=0),M.y=Math.max(Dn,ne-1.54),L=ne-M.y,ce=R=pe=0}else{const xn=Math.max(Dn,m);Ce&&(oe=0),pe>0&&ce===0&&!Ce&&(oe=6.8,pe=0),pe=Math.max(0,pe-G),oe<=0&&ce===0&&Math.abs(zn-xn)<=.45?(M.y=xn,ni=!Ce):(M.y=Math.max(xn,zn+(oe-12*G)*G),oe=M.y>xn?oe-24*G:0),ce=Math.max(0,M.y-xn),L=a(L,b()?1.54:1.62,8,G)}_e(zn,En);const ji=zn-M.y;ni&&Math.abs(ji)>.12&&(R+=ji),R=a(o(R,-.35,.35),0,16,G);const ci=Math.hypot(M.x-wn,M.z-Mi);if(p||b()||ce>0)S=0;else{S+=ci;const xn=fe?1.12:.76;S>=xn&&(S%=xn,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:x()>.02,sprint:fe}})))}Ne+=ci;const $i=p||ce>0?0:Math.min(1,ci/Math.max(1e-5,G*5.2));w+=G*2.3+ci*.85;const $n=(Math.sin(w)*.02+Math.sin(w*.57)*.014)*c(M.y+L-r,.04,.22);We=a(We,b()?$n:Math.sin(5*Ne)*.035*$i,18,G),Je()}function Ze(){return{position:M.toArray(),eye:L,stroke:w,stepOffset:R,yaw:k,pitch:H,targetYaw:X,targetPitch:W,distance:Ne,bob:We,kick:se,vx:q,vz:j,vy:oe,lift:ce,jump:pe,nativeCapture:ie,playing:N,rideHeading:ee,flight:p,keys:[...P]}}function $(G){M.fromArray(G.position),p=G.flight??!1,le=S=0,L=G.eye??1.62,w=G.stroke??0,R=G.stepOffset??0,{yaw:k,pitch:H,targetYaw:X,targetPitch:W,distance:Ne,bob:We,kick:se,vx:q,vz:j,vy:oe,lift:ce,jump:pe,nativeCapture:ie,playing:N,rideHeading:ee}=G,P.clear();for(const Q of G.keys)P.add(Q);Te.hidden=!je(),Je()}function me(){p=xe=!1,S=0,ee=void 0,P.clear(),q=j=oe=ce=pe=Ne=R=We=se=w=0,M.set(0,Math.max(n(0,0),m),0),k=X=0,H=W=-.15,L=b()?1.54:1.62,le=0,Ae(0),Je()}return{position:M,update:Me,captured:je,walking:he,swimming:b,waterDepth:x,underwater:y,flying:()=>p,riding:()=>ee!==void 0,snapshot:Ze,restore:$,reset:me,cast(){N&&(se=.019)},dispose(G=!1){C.abort(),ge(),!G&&Ge()&&document.exitPointerLock(),Te.remove()}}}const{sin:Do,cos:fh,PI:Ha,hypot:uh}=Math,{clamp:kw}=ai;function vl(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?kw(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function Fw(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new O),f=(v,M)=>v*v+M*M<1e4&&e(v,M)>n+.14&&!t(v,M),u=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function d(v,M,x,p){if(!f(v,M))return!1;l[0].set(v,e(v,M),M);for(let S=1;S<=o;S++){const b=a==="circuit"?(S-1)*2*Ha/o:a==="slalom"?S===1?0:S%2?-.58:.58:.37*Do((S-1)*1.2),y=Do(x+b),L=fh(x+b),w=l[S-1],R=S===1&&a!=="circuit"?4:p,I=l[S].set(w.x+R*y,0,w.z+R*L);if(!f(I.x,I.z))return!1;I.y=e(I.x,I.z);for(const C of[-c,c]){const z=I.x+L*C,N=I.z-y*C;if(!f(z,N)||Math.abs(e(z,N)-I.y)>.8)return!1}let P=w.y;for(let C=.21;C<R;C+=.21){const z=w.x+C*y,N=w.z+C*L,k=e(z,N);if(Math.abs(k-P)>.31||k<=n+.14||t(z,N))return!1;P=k}}return!0}const m=Math.atan2(r.x,r.z);for(const v of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const M of[5.6,4.3,3.5])if(d(i.x,i.z,m+v*Ha/8,M))return l;u.sort(([v,M],[x,p])=>uh(v-i.x,M-i.z)-uh(x-i.x,p-i.z));for(const v of[5.6,4.3,3.5])for(const[M,x]of u)for(let p=0;p<16;p++)if(d(M,x,Ha*.5+p*Ha/8,v))return l;return[]}function zw(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),f=new it;f.name="Sun run";const u=new Rn({color:16755991}),d=new Rn({color:16776160}),m=new Rn({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),v=new Rn({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),M=new Fo(1,.055,8,56),x=new Fo(.97,.019,6,56),p=new Fo(1,.108,6,56),S=new oc(1),b=new it;b.add(new lt(M,u),new lt(x,d),new lt(p,v));const y=new lt(M,m),L=new it;for(const Me of[!0,!1]){const Ze=new lt(S,d);Ze.scale.set(Me?.105:.25,Me?.32:.085,.1),L.add(Ze)}b.add(L);const w=new fn,R=new Xi(S,d,26);R.frustumCulled=!1;const I=new Xi(S,u,9);I.frustumCulled=!1,f.add(b,y,R,I);const P=document.createElement("div");P.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const C=document.createElement("div");C.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const z=document.createElement("span"),N=document.createElement("span");z.style.color="#ffe095",C.append(z,N);const k=document.createElement("div");k.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",P.append(C,k);let H;function X(){if(!(document.hidden||!window.AudioContext))try{H??=new AudioContext,H.state==="suspended"&&H.resume().catch(()=>{})}catch{}}function W(Me,Ze=0){if(!H||H.state!=="running")return;const $=H.currentTime+Ze,me=H.createOscillator(),G=H.createGain();me.frequency.value=329.63*2**(Me/12),G.gain.setValueAtTime(1e-4,$),G.gain.exponentialRampToValueAtTime(.085,$+.009),G.gain.exponentialRampToValueAtTime(1e-4,$+.42),me.connect(G),G.connect(H.destination),me.onended=()=>{me.disconnect(),G.disconnect()},me.start($),me.stop($+.43)}let q=vl(!0),j,oe=!1,ce=0;const pe=Me=>a.toggleAttribute("data-racing",Me);let Ne=[],We="idle",se="",xe=0,ee=0,ie=0,ye=-10,Ue=0,Ge;const je=Me=>Math.max(0,Me).toFixed(2)+"s",he={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},Te=new O,g=new O;function ge(Me,Ze){const $=Ne[Ze-1],me=Ne[Ze];Me.position.copy(me),Me.position.y+=Math.max(1.1,q.radius),Me.rotation.y=Math.atan2($.x-me.x,$.z-me.z),Me.scale.setScalar(q.radius)}function A(){const Me=Ne[Ue],Ze=Ne[Ue+1];ge(b,Ue+1),y.visible=Ue+1<q.count,y.visible&&ge(y,Ue+2);for(let $=0;$<I.count;$++)g.lerpVectors(Me,Ze,($+1)/(I.count+1)),w.position.set(g.x,i(g.x,g.z)+.15,g.z),w.rotation.set(0,b.rotation.y,0),w.scale.set(.045,.06,.135),w.updateMatrix(),I.setMatrixAt($,w.matrix);I.instanceMatrix.needsUpdate=!0}function Fe(){if(!(!Ne.length||c()||l())){if(oe){const[Me,Ze]=Ne,$=Math.atan2(Me.x-Ze.x,Me.z-Ze.z);n.restore({...n.snapshot(),position:Me.toArray(),yaw:$,targetYaw:$,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}Se()}}function Se(){We="ready",ee=Ue=ie=0,ye=-10,b.visible=I.visible=!0,R.visible=!1,A(),pe(!1),N.style.color="white",z.textContent=he[q.layout],N.textContent="Run through the gold ring to start",k.textContent=""}function E(){Ge?.abort(),Ge=void 0,f.removeFromParent(),P.remove(),pe(!1),We="idle",Ne=[],j=void 0,Ue=ee=xe=0}function re(Me,Ze){if(j=Me,q=vl(Me),e.getWorldDirection(Te),Ne=Ze??Fw(q,i,r,o,n.position,Te),a.append(P),ie=0,!Ne.length){We="blocked",pe(!1),f.removeFromParent(),z.textContent="No clear route",N.textContent="Try fewer rings",k.textContent="";return}se="summer.run."+JSON.stringify([q,Ne.map(G=>[G.x.toFixed(1),G.z.toFixed(1)])]);try{xe=Number(Ko.getItem(se))||0}catch{xe=0}if(f.parent||s.add(f),Se(),Ge)return;Ge=new AbortController;const{signal:$}=Ge,me=()=>{(oe||We!=="ready")&&Fe()};window.addEventListener("keydown",G=>{G.repeat||G.isComposing||G.ctrlKey||G.altKey||G.metaKey||G.defaultPrevented||G.target instanceof HTMLElement&&G.target.matches("textarea,input,[contenteditable=true]")||!oe&&!n.captured()||(X(),G.code==="KeyR"&&me())},{signal:$}),window.addEventListener("summer:walk",G=>{const Q=G.detail;Q?.code==="KeyR"&&Q.down&&me(),Q?.down&&X()},{signal:$}),window.addEventListener("summer:restart",Fe,{signal:$}),t.addEventListener("pointerdown",X,{signal:$})}function U(Me){We=Me?"expired":"finished",ce=ie,pe(!1),b.visible=y.visible=I.visible=!1;const Ze=!Me&&(!xe||ee<xe);if(Ze){xe=ee;try{Ko.setItem(se,String(xe))}catch{}}z.textContent=Me?"Time up":Ze?"Personal best":"Finished",N.textContent=je(ee),k.textContent=(xe&&!Ze?"Best "+je(xe)+" · ":"")+"R to retry",Me?(W(3),W(-2,.15)):(W(12,.09),W(16,.19),W(19,.3),W(24,.46))}function D(Me,Ze){return Me.layout===Ze.layout&&Me.count===Ze.count&&Me.seconds===Ze.seconds&&Me.radius===Ze.radius}function K(Me){return Me.length&&Me.every((Ze,$)=>{if(r(Ze.x,Ze.z))return!1;if($===0)return!0;for(let me=.05;me<1;me+=.05)if(g.lerpVectors(Me[$-1],Ze,me),r(g.x,g.z))return!1;return!0})}function le(){if(Ne.length)return{rules:q,route:Ne,phase:We,index:Ue,elapsed:ee,time:ie,finishedAt:ce,progress:z.textContent,guide:k.textContent}}function Ae(Me,Ze){if(D(vl(Ze),Me.rules)){if(!K(Me.route))return re(Ze);Ne!==Me.route&&re(Ze,Me.route),{phase:We,index:Ue,elapsed:ee,time:ie,finishedAt:ce}=Me,We==="running"?(pe(!0),z.textContent=Me.progress,A()):(We==="finished"||We==="expired")&&(b.visible=y.visible=I.visible=!1,z.textContent=Me.progress,N.textContent=je(ee),k.textContent=Me.guide)}}function _e(Me,Ze,$=!1){const me=$!==oe;if(oe=$,!Ze){We!=="idle"&&E();return}if(j!==Ze){const te=vl(Ze);D(te,q)&&K(Ne)?j=Ze:re(Ze)}ie+=Me;const G=l()||c()||!oe&&(n.flying()||n.swimming());if(We==="blocked"){P.hidden=G||ie>5;return}if(me){if(oe&&!c())Fe();else if(Se(),!oe&&!Me)return}if(G){P.hidden=!0,We==="running"&&!l()&&Se(),pe(!1);return}if((We==="expired"||We==="finished")&&!oe&&ie-ce>5&&(Se(),ie=12),We==="running"&&!a.hasAttribute("data-racing")&&pe(!0),P.hidden=!1,We==="running"||We==="ready"){if(L.rotation.z=ie*.84,L.position.y=.09*Do(ie*3),v.opacity=.23+.08*fh(ie*4),We==="running"){ee+=Me;const Le=q.seconds-ee;if(N.textContent=je(q.seconds?Le:ee),N.style.color=q.seconds&&Le<3?"#ffb99b":"white",q.seconds&&Le<=0){U(!0);return}}const te=Ne[Ue+1],Re=te.x-n.position.x,ke=te.z-n.position.z,nt=uh(Re,ke);e.getWorldDirection(Te);const Y=Math.atan2(Te.x*ke-Te.z*Re,Te.x*Re+Te.z*ke);We==="ready"&&!oe&&ie>9&&(nt>6||Math.abs(Y)>1)&&(P.hidden=!0),Math.abs(Y)>.78?k.textContent=Y<0?"← Turn left":"Turn right →":We==="running"?k.textContent="Shift to sprint · R to retry":k.textContent="WASD to move · Shift to sprint"+(xe?" · Best "+je(xe):""),nt<=q.radius*.92&&Math.abs(n.position.y-te.y)<1.6&&(ye=ie,R.position.copy(b.position),R.rotation.copy(b.rotation),W([0,2,4,7,9,12,14,16][Ue%8]),n.cast(),We="running",pe(!0),z.textContent=++Ue+" / "+q.count,N.textContent=je(q.seconds?q.seconds-ee:ee),Ue===q.count?U(!1):A())}const Q=ie-ye;if(R.visible=Q<.54,R.visible){const te=Q/.54;for(let Re=0;Re<R.count;Re++){const ke=Re*Ha*2/R.count,nt=q.radius*(.8+te*(.8+.3*Do(Re*3)));w.position.set(fh(ke)*nt,Do(ke)*nt-te*te*.7,Do(Re)*te),w.rotation.set(te,ke,ke+te),w.scale.set(.17,.035,.06).multiplyScalar(1-te),w.updateMatrix(),R.setMatrixAt(Re,w.matrix)}R.instanceMatrix.needsUpdate=!0}}function Je(){E(),H&&H.close().catch(()=>{}),R.dispose(),I.dispose();for(const Me of[M,x,p,S,d,u,m,v])Me.dispose()}function $e(){return{phase:We,gate:Ue,total:q.count,elapsed:ee,best:xe}}return{update:_e,state:$e,save:le,resume:Ae,dispose:Je}}const Fa=new O;function Fi(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Fa.copy(e),Fa[n]=0,Fa.normalize();const l=.5*o/(o+a),f=1-Fa.angleTo(s)/c;return Math.sign(Fa[t])===1?f*l:a/(o+a)+l+l*(1-f)}class Ow extends Qs{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new O,c=new O,l=new O(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,v=new O,M=.5/i;for(let x=0,p=0;x<f.length;x+=3,p+=2)switch(a.fromArray(f,x),c.copy(a),c.x-=Math.sign(c.x)*M,c.y-=Math.sign(c.y)*M,c.z-=Math.sign(c.z)*M,c.normalize(),f[x+0]=l.x*Math.sign(a.x)+c.x*r,f[x+1]=l.y*Math.sign(a.y)+c.y*r,f[x+2]=l.z*Math.sign(a.z)+c.z*r,u[x+0]=c.x,u[x+1]=c.y,u[x+2]=c.z,Math.floor(x/m)){case 0:v.set(1,0,0),d[p+0]=Fi(v,c,"z","y",r,n),d[p+1]=1-Fi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[p+0]=1-Fi(v,c,"z","y",r,n),d[p+1]=1-Fi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[p+0]=1-Fi(v,c,"x","z",r,e),d[p+1]=Fi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[p+0]=1-Fi(v,c,"x","z",r,e),d[p+1]=1-Fi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[p+0]=1-Fi(v,c,"x","y",r,e),d[p+1]=1-Fi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[p+0]=Fi(v,c,"x","y",r,e),d[p+1]=1-Fi(v,c,"y","x",r,t);break}}}const R0={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},hh=Math.PI/180;function Bw([s,e,t,n,i,r,o,a,c=0],l){const f=s==="box",u=f?new Ow(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new qr(.5,20,12):new Wi(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:d,normal:m,uv:v}=u.attributes,M=new vt(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),x=new Float32Array(d.count*3),p=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let S=0;S<d.count;S++){let b=v.getX(S),y=v.getY(S);if(f){const w=Math.floor(S*3/d.count),R=w===0?o:i,I=w===1?o:r;b*=R/l,y*=I/l,a==="planks"&&I>R&&([b,y]=[y,-b])}else s!=="ball"&&Math.abs(m.getY(S))>.9999?(b*=i/l,y*=o/l):(b*=p,y*=r/l);v.setXY(S,b+e*.317,y+n*.413);const L=.88+.12*(d.getY(S)/r+.5);x[3*S]=M.r*L,x[3*S+1]=M.g*L,x[3*S+2]=M.b*L}return u.setAttribute("color",new yn(x,3)),u.clearGroups(),u.rotateY(c*hh).translate(e,t,n)}function Hw(s){const e=new it;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new it;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(R0,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(Bw(a,c==="paint"?1:R0[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new qn({roughness:.7}):dw(a);l.vertexColors=!0;const f=new lt(c.length===1?c[0]:dM(c),l);f.name=a,f.castShadow=f.receiveShadow=!0,r.add(f)}e.add(r)}return dh.delete(s),e}function Vw(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,f=0,u]of s){const d=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),u!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:d,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(f*hh),cos:Math.cos(f*hh)})}return{radius:e,bodies:t}}const dh=new WeakMap;function km(s){let e=dh.get(s);return e||(e=Vw(s),dh.set(s,e)),e}function Gw(s){return km(s).radius}function Ww(s,e,t,n,i=0,r=1.62){for(const o of km(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const S=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-S*S))}const f=e-o.x,u=t-o.z,{sin:d,cos:m}=o,v=o.a*l,M=o.b*l,x=Math.abs(f*m-u*d),p=Math.abs(f*d+u*m);if(!(x>v+n||p>M+n)){if(o.box){if(x<=v&&p<=M||Math.max(0,x-v)**2+Math.max(0,p-M)**2<n*n)return!0}else if(v===M){if(x*x+p*p<=(v+n)**2)return!0}else if((x/(v+n))**2+(p/(M+n))**2<=1)return!0}}return!1}function Xw(s,e,t,n,i=-.75,r){const o=pw(),a=new Map;new O,new O,new O,new O,new O;const c=new Mv;c.camera=e;let l;const f=()=>{};window.addEventListener("summer:terrain-ready",f),s.addEventListener("childadded",f),s.addEventListener("childremoved",f);function u(x,p,S,b,y=!1){let L=1/0,w=-1/0;const R=y?12:2;for(let C=-R;C<=R;C++){const z=2.76*C/R;for(let N=-R;N<=R;N++){const k=2.15*N/R,H=t(x+b*z+S*k,p-S*z+b*k);L=Math.min(L,H),w=Math.max(w,H)}}const I=t(x+3.14*S,p+3.14*b),P=Math.max(I,w-.2);return{lo:L,hi:w,entry:I,base:P}}function d(x,p,S=p){}function m(x){x.removeFromParent(),x.traverse(p=>{if(p instanceof lt){p.geometry.dispose();for(const S of[p.material].flat())S.dispose()}})}function v(x,p,S,b){if(x!=="bridge"&&x!=="house"&&x!=="tower")return{y:x==="water"||x==="boat"?i:t(p,S),depth:0,drop:0};const y=Math.sin(b),L=Math.cos(b),{lo:w,hi:R,base:I,entry:P}=u(p,S,y,L,!0);let C=I,z=w;if(x==="bridge"){const N=[-5,5].map(k=>t(p+k*y,S+k*L));C=Math.max(i+.06,...N.map(k=>k-.11)),z=Math.min(...N);for(const k of[-1.48,1.48])for(const H of[-5.39,-4.61,4.61,5.39])z=Math.min(z,t(p+k*L+H*y,S-k*y+H*L))}else x==="tower"&&(C=Math.max(t(p,S),R-.5));return{y:C,depth:C-z,drop:I-P}}function M(x=[],p=!0){if(!Array.isArray(x))return;const S=new Set;for(const y of x){if(!(y?.kind==="prop"?Array.isArray(y.pieces)&&y.pieces.length&&y.pieces.every(w=>Array.isArray(w)&&["box","ball","cylinder","cone"].includes(w[0])&&w.length>=8&&w.slice(1,7).every(Number.isFinite)&&Math.min(w[4],w[5],w[6])>0&&typeof w[7]=="string"&&Number.isFinite(w[8]??0)):["house","tower","bridge"].includes(y?.kind))||!y.id||S.has(y.id)||![y.x,y.z,y.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");S.add(y.id)}const b=new Set(a.keys());for(const y of x){b.delete(y.id);const L=JSON.stringify(y),w=a.get(y.id);if(w?.key===L)continue;const R=JSON.stringify([y.kind,y.x,y.z,y.yaw,y.color,y.pieces,y.anchor]);if(w?.structure===R){Pw(w.group,y.style,y.finishes),Object.assign(w.group.userData,{style:y.style,finishes:y.finishes}),p&&n.build(w.group),w.key=L;continue}const{x:I,z:P}=y,C=y.yaw??0,z=y.kind==="prop"?y.pieces:void 0,{y:N,depth:k,drop:H}=v(z&&y.anchor==="water"?"water":y.kind,I,P,C),X=z?Hw(z):Lw(y.kind,y.color,y.style,y.finishes,k,H);X.userData.summerPart=y.kind,X.userData.summerLevelId=y.id,Object.assign(X.userData,{style:y.style,finishes:y.finishes,stepDrop:H}),z&&(X.userData.pieces=z,X.userData.radius=Math.max(.6,Gw(z)+.28)),X.position.set(I,N,P),X.rotation.y=C,w&&m(w.group),s.add(X),a.set(y.id,{key:L,structure:R,group:X}),p&&n.build(X)}for(const y of b)m(a.get(y).group),a.delete(y)}return{sync:M,look:d,foundation:v,target:()=>l,baseHeight:(x,p,S,b=0)=>v(x,p,S,b).y,ids:()=>[...a.keys()],object:x=>a.get(x)?.group,floor(x,p,S){let b;for(const{group:y}of a.values()){const L=x-y.position.x,w=p-y.position.z;if(L*L+w*w>36)continue;const R=Math.sin(y.rotation.y),I=Math.cos(y.rotation.y),P=S===void 0?void 0:S-y.position.y,C=Cw(y.name,L*I-w*R,L*R+w*I,y.userData.stepDrop,P);C!==void 0&&(b=Math.max(b??-1/0,y.position.y+C))}return b},update(x){let p=!1;for(const{group:S}of a.values())Aw(S,e.position,x)&&(p=!0);return p},blocks(x,p,S,b){for(const{group:y}of a.values()){const L=x-y.position.x,w=p-y.position.z;if(L*L+w*w>(y.userData.radius??6)**2)continue;const R=Math.sin(y.rotation.y),I=Math.cos(y.rotation.y),P=S===void 0?void 0:S-y.position.y;if(y.userData.pieces){if(Ww(y.userData.pieces,L*I-w*R,L*R+w*I,.28,P,b))return!0}else if(Rw(y.name,L*I-w*R,L*R+w*I,.28,y,P,b))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",f),s.removeEventListener("childadded",f),s.removeEventListener("childremoved",f);for(const{group:x}of a.values())m(x)}}}const qw=!1,Yw=!1,jw="day",$w=[],Kw={rings:qw,swing:Yw,mood:jw,builds:$w};document.documentElement.dataset.summerSketch="true";const{view:Sn,part:oi,commit:C0,current:P0}=hM(),{scene:ei,renderer:Ao,canvas:pr,camera:di}=Sn,yl=oi("sound",Dw,pr.parentElement),Ro="levels/main.level.json",L0=$M,I0=void 0;if(L0!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),yl.update(a,!0),n.update(Sn.time+=o,o,a||!n.building())},e=function(o){if(!P0())return;Sn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=oi("game",JM,L0,Sn),n=oi("gameCompanion",A0,ei,di,void 0,void 0,!1);Sn.ground=()=>0,Sn.collisions=()=>!1,Ao.shadowMap.enabled=Ao.shadowMap.autoUpdate=!0;const i=C0(void 0,{activeScene:Ro,getState:()=>({game:t.state(),eye:di.position.toArray(),direction:di.getWorldDirection(new O).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),yl.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:d.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:v.save(),race:m.save()}},e=function(R){c.restore(R.boat),l.restore(R.rowing);const I=R.relay&&!p.swing?R.relay.home:R.player;d.restore({...I,keys:[],playing:!1,nativeCapture:Sn.nativeCapture}),p.swing&&R.relay&&v.resume(R.relay),!p.swing&&p.rings&&R.race&&m.resume(R.race,p.rings)},t=function(R,I){const P=Sn.time+=R;d.update(R,I,c.control),v.update(R,I,p.swing),u.update(R)&&(Ao.shadowMap.needsUpdate=!0),u.look(P,I||d.captured()||d.walking(),d.captured()),x.update(I),yl.update(I),m.update(R,!p.swing&&p.rings,I),i.update(P),o.update(P),f.update(P,R,I),c.update(P,I),l.update(P,R,I,d.position,p.rowing),M.update(I,p.mood),r.update(di.position),a.update(P);const C=new Set(p.builds?.map(H=>H.id)??[]),z=new Set([]);if(I0?.previousLevel!==p.activeScene||!C.equals(z)||I0?.irrigationCached===!1){p.irrigation={};for(const H of p.builds??[])if(H.kind==="plot"&&H.x!==void 0&&H.z!==void 0){const W=Math.hypot(H.x,H.z)<30&&Math.abs((H.y??0)-S)<5;p.irrigation[H.id]=W;const q=u.object(H.id);q&&(q.traverse(j=>{j.userData&&j.userData.waterDrop&&(j.userData.waterDrop.visible=W),j.userData&&j.userData.glowMat&&(j.material.opacity=W?1:.7,j.material.needsUpdate=!0)}),H.watered=W)}}},n=function(R){if(!P0())return;Sn.frame=requestAnimationFrame(n);const I=y.getMode()==="play";if(!I&&!d.captured()&&!d.walking()&&R>w&&R-w<32.333333333333336)return;const P=Math.min(.06,(R-w)/1e3);w=R,I||t(P,!1),y.tick(P,C=>t(C,!0))};Sn.parts.has("game")&&(di.copy(new Zn(68,di.aspect,.08,1200),!1),ei.background=ei.environment=ei.fog=null);const i=oi("mountains",ow,ei),r=oi("valley",ew,ei,Ao),o=oi("grass",yw,ei,r.ground),a=oi("water",aw,ei,Ao,di),c=oi("boat",gw,ei,a.level,pr.parentElement,r.ground,Sn.blocks),l=oi("rowingChallenge",fw,ei,pr.parentElement,a.level,c),f=oi("summer",A0,ei,di,r.ground,r.avoidance),u=oi("site",Xw,ei,di,r.ground,f,a.level,r.clearSite);Sn.ground=(R,I,P)=>u.floor(R,I,P)??r.ground(R,I);const d=oi("player",Uw,ei,di,pr,Sn.support,Sn.blocks,a.level),m=oi("pulse",zw,ei,di,pr,d,Sn.support,Sn.blocks,a.level),v=oi("swing",Ew,ei,di,pr,d),M=oi("direction",Mw,ei,pr),x=oi("hand",Iw,ei,di,pr,u,Sn.place,Sn.finish);let p=Kw;const S=-.75;u.sync(p.builds,!1),p.irrigation=p.irrigation??{};let b;Sn.bridge?.getMode()==="play"&&(b=s());const y=C0(d,{activeScene:Ro,getState:()=>({swimming:d.swimming(),underwater:d.underwater(),flying:d.flying(),swing:v.state(),mood:M.state(),rowing:l.state(),race:m.state(),player:d.position.toArray(),boat:c.state(),rings:p.rings,builds:u.ids(),eye:di.position.toArray(),direction:di.getWorldDirection(new O).toArray(),target:u.target()}),setMode(R){const I=R==="play";yl.update(I),x.update(I),I&&(b&&(m.update(0,!p.swing&&p.rings,!1),v.update(0,!1,p.swing)),b??=s(),c.reset(),l.reset(),d.reset()),m.update(0,!p.swing&&p.rings,I),v.update(0,I,p.swing),I||(d.update(0,!1),b&&(e(b),b=void 0),u.look(Sn.time,!1))},loadScene:L},f.build,t);window.addEventListener("summer:water-plot",R=>{const I=p.builds?.filter(P=>P.kind==="plot")??[];for(const P of I){p.irrigation||(p.irrigation={}),p.irrigation[P.id]=!0;const C=u.object(P.id);C&&C.traverse(z=>{z instanceof lt&&(z.userData&&z.userData.glowMat&&(z.userData.glowMat.opacity=1),z.material&&(z.material.needsUpdate=!0))})}});async function L(R){const I=++Sn.levelVersion;if(R.replace(/^\.\//,"")!==Ro)throw new Error("Unknown level "+R);const P=await fetch("./"+Ro,{cache:"no-store"});if(!P.ok)throw new Error("Cannot load "+Ro);const C=await P.json();if(I===Sn.levelVersion){if(!Array.isArray(C?.builds))throw new Error("Incomplete level. Kept the current world.");if(Sn.options.loadScene!==L)return Sn.options.loadScene?.(Ro);u.sync(C.builds),Ao.shadowMap.needsUpdate=!0,p=C}}let w=performance.now();n(w)}document.querySelector("#summer-loader")?.remove();const Zw=document.getElementById("loader-overlay"),Jw=document.getElementById("loader-percent");document.getElementById("loader-subtext");const Qw=document.getElementById("loader-progress-fill");setTimeout(()=>{Zw.classList.add("is-hidden")},1e3);let za=0;const eS=setInterval(()=>{za+=Math.random()*15,za>=95&&(za=95,clearInterval(eS)),Jw.textContent=Math.round(za)+"%",Qw.style.width=za+"%"},200);
