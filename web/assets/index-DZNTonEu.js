(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ku="172",c0=0,jf=1,l0=2,Vd=1,Hd=2,Ms=3,is=0,ei=1,xi=2,qs=0,to=1,ma=2,Kf=3,$f=4,u0=5,cr=100,f0=101,h0=102,d0=103,p0=104,m0=200,g0=201,x0=202,v0=203,Kl=204,$l=205,_0=206,y0=207,M0=208,b0=209,w0=210,S0=211,E0=212,T0=213,A0=214,Zl=0,Jl=1,Ql=2,ao=3,eu=4,tu=5,nu=6,iu=7,Gd=0,R0=1,C0=2,Ys=0,P0=1,L0=2,I0=3,D0=4,N0=5,U0=6,F0=7,su="attached",O0="detached",Wd=300,co=301,lo=302,ru=303,ou=304,Oc=306,ss=1e3,Ws=1001,Ic=1002,ti=1003,Xd=1004,oa=1005,ai=1006,wc=1007,ws=1008,rs=1009,qd=1010,Yd=1011,ga=1012,$u=1013,dr=1014,qi=1015,yo=1016,Zu=1017,Ju=1018,uo=1020,jd=35902,Kd=1021,$d=1022,Pi=1023,Zd=1024,Jd=1025,no=1026,fo=1027,kc=1028,Qu=1029,Qd=1030,ef=1031,tf=1033,Sc=33776,Ec=33777,Tc=33778,Ac=33779,au=35840,cu=35841,lu=35842,uu=35843,fu=36196,hu=37492,du=37496,pu=37808,mu=37809,gu=37810,xu=37811,vu=37812,_u=37813,yu=37814,Mu=37815,bu=37816,wu=37817,Su=37818,Eu=37819,Tu=37820,Au=37821,Rc=36492,Ru=36494,Cu=36495,ep=36283,Pu=36284,Lu=36285,Iu=36286,xa=2300,va=2301,nl=2302,Zf=2400,Jf=2401,Qf=2402,k0=2500,z0=0,tp=1,Du=2,B0=3200,V0=3201,np=0,H0=1,Gs="",yn="srgb",ni="srgb-linear",Dc="linear",Qt="srgb",Ar=7680,eh=519,G0=512,W0=513,X0=514,ip=515,q0=516,Y0=517,j0=518,K0=519,Nu=35044,$0=35048,th="300 es",Ss=2e3,Nc=2001;class Mo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nh=1234567;const la=Math.PI/180,ho=180/Math.PI;function Li(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function At(s,e,t){return Math.max(e,Math.min(t,s))}function nf(s,e){return(s%e+e)%e}function Z0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function J0(s,e,t){return s!==e?(t-s)/(e-s):0}function ua(s,e,t){return(1-t)*s+t*e}function Q0(s,e,t,n){return ua(s,e,1-Math.exp(-t*n))}function em(s,e=1){return e-Math.abs(nf(s,e*2)-e)}function tm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function nm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function im(s,e){return s+Math.floor(Math.random()*(e-s+1))}function sm(s,e){return s+Math.random()*(e-s)}function rm(s){return s*(.5-Math.random())}function om(s){s!==void 0&&(nh=s);let e=nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function am(s){return s*la}function cm(s){return s*ho}function lm(s){return(s&s-1)===0&&s!==0}function um(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function fm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hm(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Xi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function jt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Gn={DEG2RAD:la,RAD2DEG:ho,generateUUID:Li,clamp:At,euclideanModulo:nf,mapLinear:Z0,inverseLerp:J0,lerp:ua,damp:Q0,pingpong:em,smoothstep:tm,smootherstep:nm,randInt:im,randFloat:sm,randFloatSpread:rm,seededRandom:om,degToRad:am,radToDeg:cm,isPowerOfTwo:lm,ceilPowerOfTwo:um,floorPowerOfTwo:fm,setQuaternionFromProperEuler:hm,normalize:jt,denormalize:Xi};class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Et{constructor(e,t,n,i,r,o,a,c,l){Et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],_=i[0],m=i[3],d=i[6],M=i[1],v=i[4],x=i[7],T=i[2],y=i[5],w=i[8];return r[0]=o*_+a*M+c*T,r[3]=o*m+a*v+c*y,r[6]=o*d+a*x+c*w,r[1]=l*_+u*M+f*T,r[4]=l*m+u*v+f*y,r[7]=l*d+u*x+f*w,r[2]=h*_+p*M+g*T,r[5]=h*m+p*v+g*y,r[8]=h*d+p*x+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,p=l*r-o*c,g=t*f+n*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=h*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(il.makeScale(e,t)),this}rotate(e){return this.premultiply(il.makeRotation(-e)),this}translate(e,t){return this.premultiply(il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const il=new Et;function sp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _a(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dm(){const s=_a("canvas");return s.style.display="block",s}const ih={};function $r(s){s in ih||(ih[s]=!0,console.warn(s))}function pm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function mm(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function gm(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const sh=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){const s={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qt&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qt&&(i.r=io(i.r),i.g=io(i.g),i.b=io(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gs?Dc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ni]:{primaries:e,whitePoint:n,transfer:Dc,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:Qt,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),s}const Ht=xm();function Es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function io(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Rr;class vm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rr===void 0&&(Rr=_a("canvas")),Rr.width=e.width,Rr.height=e.height;const n=Rr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Rr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_a("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Es(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Es(t[n]/255)*255):t[n]=Es(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _m=0;class rp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(sl(i[o].image)):r.push(sl(i[o]))}else r=sl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function sl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?vm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ym=0;class gn extends Mo{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,n=Ws,i=Ws,r=ai,o=ws,a=Pi,c=rs,l=gn.DEFAULT_ANISOTROPY,u=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Li(),this.name="",this.source=new rp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case Ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case Ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Wd;gn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,n=0,i=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,x=(p+1)/2,T=(d+1)/2,y=(u+h)/4,w=(f+_)/4,A=(g+m)/4;return v>x&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=y/n,r=w/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=y/i,r=A/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=w/r,i=A/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mm extends Mo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new gn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new rp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class js extends Mm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class op extends gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ti,this.minFilter=ti,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bm extends gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ti,this.minFilter=ti,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(f!==_||c!==h||l!==p||u!==g){let m=1-a;const d=c*h+l*p+u*g+f*_,M=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const T=Math.sqrt(v),y=Math.atan2(T,d*M);m=Math.sin(m*y)/T,a=Math.sin(a*y)/T}const x=a*M;if(c=c*m+h*x,l=l*m+p*x,u=u*m+g*x,f=f*m+_*x,m===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=T,l*=T,u*=T,f*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*p-l*h,e[t+1]=c*g+u*h+l*f-a*p,e[t+2]=l*g+u*p+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),h=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rl=new z,oh=new os;class Sn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),Ha.subVectors(this.max,zo),Cr.subVectors(e.a,zo),Pr.subVectors(e.b,zo),Lr.subVectors(e.c,zo),Ls.subVectors(Pr,Cr),Is.subVectors(Lr,Pr),Qs.subVectors(Cr,Lr);let t=[0,-Ls.z,Ls.y,0,-Is.z,Is.y,0,-Qs.z,Qs.y,Ls.z,0,-Ls.x,Is.z,0,-Is.x,Qs.z,0,-Qs.x,-Ls.y,Ls.x,0,-Is.y,Is.x,0,-Qs.y,Qs.x,0];return!ol(t,Cr,Pr,Lr,Ha)||(t=[1,0,0,0,1,0,0,0,1],!ol(t,Cr,Pr,Lr,Ha))?!1:(Ga.crossVectors(Ls,Is),t=[Ga.x,Ga.y,Ga.z],ol(t,Cr,Pr,Lr,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ms=[new z,new z,new z,new z,new z,new z,new z,new z],Bi=new z,Va=new Sn,Cr=new z,Pr=new z,Lr=new z,Ls=new z,Is=new z,Qs=new z,zo=new z,Ha=new z,Ga=new z,er=new z;function ol(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){er.fromArray(s,r);const a=i.x*Math.abs(er.x)+i.y*Math.abs(er.y)+i.z*Math.abs(er.z),c=e.dot(er),l=t.dot(er),u=n.dot(er);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const wm=new Sn,Bo=new z,al=new z;class ji{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):wm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);const t=Bo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Bo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(al)),this.expandByPoint(Bo.copy(e.center).sub(al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gs=new z,cl=new z,Wa=new z,Ds=new z,ll=new z,Xa=new z,ul=new z;class pr{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){cl.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Ds.copy(this.origin).sub(cl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=Ds.dot(this.direction),c=-Ds.dot(Wa),l=Ds.lengthSq(),u=Math.abs(1-o*o);let f,h,p,g;if(u>0)if(f=o*c-a,h=o*a-c,g=r*u,f>=0)if(h>=-g)if(h<=g){const _=1/u;f*=_,h*=_,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(cl).addScaledVector(Wa,h),p}intersectSphere(e,t){gs.subVectors(e.center,this.origin);const n=gs.dot(this.direction),i=gs.dot(gs)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,i,r){ll.subVectors(t,e),Xa.subVectors(n,e),ul.crossVectors(ll,Xa);let o=this.direction.dot(ul),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ds.subVectors(this.origin,e);const c=a*this.direction.dot(Xa.crossVectors(Ds,Xa));if(c<0)return null;const l=a*this.direction.dot(ll.cross(Ds));if(l<0||c+l>o)return null;const u=-a*Ds.dot(ul);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,n,i,r,o,a,c,l,u,f,h,p,g,_,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,h,p,g,_,m)}set(e,t,n,i,r,o,a,c,l,u,f,h,p,g,_,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,p=o*f,g=a*u,_=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,p=c*f,g=l*u,_=l*f;t[0]=h+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,p=c*f,g=l*u,_=l*f;t[0]=h-_*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,p=o*f,g=a*u,_=a*f;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+_,t[1]=c*f,t[5]=_*l+h,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+g,t[10]=h-_*f}else if(e.order==="XZY"){const h=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+_,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,Em)}lookAt(e,t,n){const i=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Ns.crossVectors(n,pi),Ns.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Ns.crossVectors(n,pi)),Ns.normalize(),qa.crossVectors(pi,Ns),i[0]=Ns.x,i[4]=qa.x,i[8]=pi.x,i[1]=Ns.y,i[5]=qa.y,i[9]=pi.y,i[2]=Ns.z,i[6]=qa.z,i[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],M=n[3],v=n[7],x=n[11],T=n[15],y=i[0],w=i[4],A=i[8],E=i[12],S=i[1],N=i[5],P=i[9],D=i[13],k=i[2],G=i[6],H=i[10],K=i[14],q=i[3],ne=i[7],ce=i[11],he=i[15];return r[0]=o*y+a*S+c*k+l*q,r[4]=o*w+a*N+c*G+l*ne,r[8]=o*A+a*P+c*H+l*ce,r[12]=o*E+a*D+c*K+l*he,r[1]=u*y+f*S+h*k+p*q,r[5]=u*w+f*N+h*G+p*ne,r[9]=u*A+f*P+h*H+p*ce,r[13]=u*E+f*D+h*K+p*he,r[2]=g*y+_*S+m*k+d*q,r[6]=g*w+_*N+m*G+d*ne,r[10]=g*A+_*P+m*H+d*ce,r[14]=g*E+_*D+m*K+d*he,r[3]=M*y+v*S+x*k+T*q,r[7]=M*w+v*N+x*G+T*ne,r[11]=M*A+v*P+x*H+T*ce,r[15]=M*E+v*D+x*K+T*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+r*c*f-i*l*f-r*a*h+n*l*h+i*a*p-n*c*p)+_*(+t*c*p-t*l*h+r*o*h-i*o*p+i*l*u-r*c*u)+m*(+t*l*f-t*a*p-r*o*f+n*o*p+r*a*u-n*l*u)+d*(-i*a*u-t*c*f+t*a*h+i*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],M=f*m*l-_*h*l+_*c*p-a*m*p-f*c*d+a*h*d,v=g*h*l-u*m*l-g*c*p+o*m*p+u*c*d-o*h*d,x=u*_*l-g*f*l+g*a*p-o*_*p-u*a*d+o*f*d,T=g*f*c-u*_*c-g*a*h+o*_*h+u*a*m-o*f*m,y=t*M+n*v+i*x+r*T;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/y;return e[0]=M*w,e[1]=(_*h*r-f*m*r-_*i*p+n*m*p+f*i*d-n*h*d)*w,e[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*d+n*c*d)*w,e[3]=(f*c*r-a*h*r-f*i*l+n*h*l+a*i*p-n*c*p)*w,e[4]=v*w,e[5]=(u*m*r-g*h*r+g*i*p-t*m*p-u*i*d+t*h*d)*w,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*d-t*c*d)*w,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*p+t*c*p)*w,e[8]=x*w,e[9]=(g*f*r-u*_*r-g*n*p+t*_*p+u*n*d-t*f*d)*w,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*d+t*a*d)*w,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*p-t*a*p)*w,e[12]=T*w,e[13]=(u*_*i-g*f*i+g*n*h-t*_*h-u*n*m+t*f*m)*w,e[14]=(g*a*i-o*_*i-g*n*c+t*_*c+o*n*m-t*a*m)*w,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*h+t*a*h)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,p=r*u,g=r*f,_=o*u,m=o*f,d=a*f,M=c*l,v=c*u,x=c*f,T=n.x,y=n.y,w=n.z;return i[0]=(1-(_+d))*T,i[1]=(p+x)*T,i[2]=(g-v)*T,i[3]=0,i[4]=(p-x)*y,i[5]=(1-(h+d))*y,i[6]=(m+M)*y,i[7]=0,i[8]=(g+v)*w,i[9]=(m-M)*w,i[10]=(1-(h+_))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ir.set(i[0],i[1],i[2]).length();const o=Ir.set(i[4],i[5],i[6]).length(),a=Ir.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Vi.copy(this);const l=1/r,u=1/o,f=1/a;return Vi.elements[0]*=l,Vi.elements[1]*=l,Vi.elements[2]*=l,Vi.elements[4]*=u,Vi.elements[5]*=u,Vi.elements[6]*=u,Vi.elements[8]*=f,Vi.elements[9]*=f,Vi.elements[10]*=f,t.setFromRotationMatrix(Vi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ss){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let p,g;if(a===Ss)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Nc)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ss){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),h=(t+e)*l,p=(n+i)*u;let g,_;if(a===Ss)g=(o+r)*f,_=-2*f;else if(a===Nc)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ir=new z,Vi=new ht,Sm=new z(0,0,0),Em=new z(1,1,1),Ns=new z,qa=new z,pi=new z,ah=new ht,ch=new os;class Yi{constructor(e=0,t=0,n=0,i=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class sf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tm=0;const lh=new z,Dr=new os,xs=new ht,Ya=new z,Vo=new z,Am=new z,Rm=new os,uh=new z(1,0,0),fh=new z(0,1,0),hh=new z(0,0,1),dh={type:"added"},Cm={type:"removed"},Nr={type:"childadded",child:null},fl={type:"childremoved",child:null};class $t extends Mo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new z,t=new Yi,n=new os,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Et}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(uh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(hh,e)}translateOnAxis(e,t){return lh.copy(e).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Vo,Ya,this.up):xs.lookAt(Ya,Vo,this.up),this.quaternion.setFromRotationMatrix(xs),i&&(xs.extractRotation(i.matrixWorld),Dr.setFromRotationMatrix(xs),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dh),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cm),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dh),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,Am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}$t.DEFAULT_UP=new z(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hi=new z,vs=new z,hl=new z,_s=new z,Ur=new z,Fr=new z,ph=new z,dl=new z,pl=new z,ml=new z,gl=new kt,xl=new kt,vl=new kt;class vi{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hi.subVectors(e,t),i.cross(Hi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Hi.subVectors(i,t),vs.subVectors(n,t),hl.subVectors(e,t);const o=Hi.dot(Hi),a=Hi.dot(vs),c=Hi.dot(hl),l=vs.dot(vs),u=vs.dot(hl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,_s)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_s.x),c.addScaledVector(o,_s.y),c.addScaledVector(a,_s.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return gl.setScalar(0),xl.setScalar(0),vl.setScalar(0),gl.fromBufferAttribute(e,t),xl.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(gl,r.x),o.addScaledVector(xl,r.y),o.addScaledVector(vl,r.z),o}static isFrontFacing(e,t,n,i){return Hi.subVectors(n,t),vs.subVectors(e,t),Hi.cross(vs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Hi.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return vi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ur.subVectors(i,n),Fr.subVectors(r,n),dl.subVectors(e,n);const c=Ur.dot(dl),l=Fr.dot(dl);if(c<=0&&l<=0)return t.copy(n);pl.subVectors(e,i);const u=Ur.dot(pl),f=Fr.dot(pl);if(u>=0&&f<=u)return t.copy(i);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ur,o);ml.subVectors(e,r);const p=Ur.dot(ml),g=Fr.dot(ml);if(g>=0&&p<=g)return t.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Fr,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return ph.subVectors(r,i),a=(f-u)/(f-u+(p-g)),t.copy(i).addScaledVector(ph,a);const d=1/(m+_+h);return o=_*d,a=h*d,t.copy(n).addScaledVector(Ur,o).addScaledVector(Fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},ja={h:0,s:0,l:0};function _l(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ct{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ht.workingColorSpace){if(e=nf(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_l(o,r,e+1/3),this.g=_l(o,r,e),this.b=_l(o,r,e-1/3)}return Ht.toWorkingColorSpace(this,i),this}setStyle(e,t=yn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){const n=ap[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return Ht.fromWorkingColorSpace(Bn.copy(this),e),Math.round(At(Bn.r*255,0,255))*65536+Math.round(At(Bn.g*255,0,255))*256+Math.round(At(Bn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.fromWorkingColorSpace(Bn.copy(this),t);const n=Bn.r,i=Bn.g,r=Bn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=yn){Ht.fromWorkingColorSpace(Bn.copy(this),e);const t=Bn.r,n=Bn.g,i=Bn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(ja);const n=ua(Us.h,ja.h,t),i=ua(Us.s,ja.s,t),r=ua(Us.l,ja.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new ct;ct.NAMES=ap;let Pm=0;class Ii extends Mo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=to,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=$l,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(n.blending=this.blending),this.side!==is&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kl&&(n.blendSrc=this.blendSrc),this.blendDst!==$l&&(n.blendDst=this.blendDst),this.blendEquation!==cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mn extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wn=new z,Ka=new je;class on{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nu&&(e.usage=this.usage),e}}class cp extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class lp extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class zt extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Lm=0;const Ei=new ht,yl=new $t,Or=new z,mi=new Sn,Ho=new Sn,Nn=new z;class Yt extends Mo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sp(e)?lp:cp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(mi.min,Ho.min),mi.expandByPoint(Nn),Nn.addVectors(mi.max,Ho.max),mi.expandByPoint(Nn)):(mi.expandByPoint(Ho.min),mi.expandByPoint(Ho.max))}mi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Nn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Nn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Nn.fromBufferAttribute(a,l),c&&(Or.fromBufferAttribute(e,l),Nn.add(Or)),i=Math.max(i,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new z,c[A]=new z;const l=new z,u=new z,f=new z,h=new je,p=new je,g=new je,_=new z,m=new z;function d(A,E,S){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,S),h.fromBufferAttribute(r,A),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),u.sub(l),f.sub(l),p.sub(h),g.sub(h);const N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(N),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(N),a[A].add(_),a[E].add(_),a[S].add(_),c[A].add(m),c[E].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,E=M.length;A<E;++A){const S=M[A],N=S.start,P=S.count;for(let D=N,k=N+P;D<k;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const v=new z,x=new z,T=new z,y=new z;function w(A){T.fromBufferAttribute(i,A),y.copy(T);const E=a[A];v.copy(E),v.sub(T.multiplyScalar(T.dot(E))).normalize(),x.crossVectors(y,E);const N=x.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,N)}for(let A=0,E=M.length;A<E;++A){const S=M[A],N=S.start,P=S.count;for(let D=N,k=N+P;D<k;D+=3)w(e.getX(D+0)),w(e.getX(D+1)),w(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let d=0;d<u;d++)h[g++]=l[p++]}return new on(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mh=new ht,tr=new pr,$a=new ji,gh=new z,Za=new z,Ja=new z,Qa=new z,Ml=new z,ec=new z,xh=new z,tc=new z;class st extends $t{constructor(e=new Yt,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ec.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Ml.fromBufferAttribute(f,e),o?ec.addScaledVector(Ml,u):ec.addScaledVector(Ml.sub(t),u))}t.add(ec)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!($a.containsPoint(tr.origin)===!1&&(tr.intersectSphere($a,gh)===null||tr.origin.distanceToSquared(gh)>(e.far-e.near)**2))&&(mh.copy(r).invert(),tr.copy(e.ray).applyMatrix4(mh),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],d=o[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,T=v;x<T;x+=3){const y=a.getX(x),w=a.getX(x+1),A=a.getX(x+2);i=nc(this,d,e,n,l,u,f,y,w,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);i=nc(this,o,e,n,l,u,f,M,v,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],d=o[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,T=v;x<T;x+=3){const y=x,w=x+1,A=x+2;i=nc(this,d,e,n,l,u,f,y,w,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const M=m,v=m+1,x=m+2;i=nc(this,o,e,n,l,u,f,M,v,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Im(s,e,t,n,i,r,o,a){let c;if(e.side===ei?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===is,a),c===null)return null;tc.copy(a),tc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(tc);return l<t.near||l>t.far?null:{distance:l,point:tc.clone(),object:s}}function nc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Za),s.getVertexPosition(c,Ja),s.getVertexPosition(l,Qa);const u=Im(s,e,t,n,Za,Ja,Qa,xh);if(u){const f=new z;vi.getBarycoord(xh,Za,Ja,Qa,f),i&&(u.uv=vi.getInterpolatedAttribute(i,a,c,l,f,new je)),r&&(u.uv1=vi.getInterpolatedAttribute(r,a,c,l,f,new je)),o&&(u.normal=vi.getInterpolatedAttribute(o,a,c,l,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new z,materialIndex:0};vi.getNormal(Za,Ja,Qa,h.normal),u.face=h,u.barycoord=f}return u}class As extends Yt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function g(_,m,d,M,v,x,T,y,w,A,E){const S=x/w,N=T/A,P=x/2,D=T/2,k=y/2,G=w+1,H=A+1;let K=0,q=0;const ne=new z;for(let ce=0;ce<H;ce++){const he=ce*N-D;for(let Re=0;Re<G;Re++){const Ne=Re*S-P;ne[_]=Ne*M,ne[m]=he*v,ne[d]=k,l.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[d]=y>0?1:-1,u.push(ne.x,ne.y,ne.z),f.push(Re/w),f.push(1-ce/A),K+=1}}for(let ce=0;ce<A;ce++)for(let he=0;he<w;he++){const Re=h+he+G*ce,Ne=h+he+G*(ce+1),re=h+(he+1)+G*(ce+1),me=h+(he+1)+G*ce;c.push(Re,Ne,me),c.push(Ne,re,me),q+=6}a.addGroup(p,q,E),p+=q,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new As(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function po(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jn(s){const e={};for(let t=0;t<s.length;t++){const n=po(s[t]);for(const i in n)e[i]=n[i]}return e}function Dm(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function up(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}const Nm={clone:po,merge:Jn};var Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=Dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class fp extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Ss}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fs=new z,vh=new je,_h=new je;class Un extends fp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,t){return this.getViewBounds(e,vh,_h),t.subVectors(_h,vh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(la*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const kr=-90,zr=1;class Om extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Un(kr,zr,e,t);i.layers=this.layers,this.add(i);const r=new Un(kr,zr,e,t);r.layers=this.layers,this.add(r);const o=new Un(kr,zr,e,t);o.layers=this.layers,this.add(o);const a=new Un(kr,zr,e,t);a.layers=this.layers,this.add(a);const c=new Un(kr,zr,e,t);c.layers=this.layers,this.add(c);const l=new Un(kr,zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ss)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Nc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hp extends gn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:co,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class km extends js{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new hp(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new As(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ei,blending:qs});r.uniforms.tEquirect.value=t;const o=new st(i,r),a=t.minFilter;return t.minFilter===ws&&(t.minFilter=ai),new Om(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Ea{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=n}clone(){return new Ea(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class dp extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class rf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nu,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $n=new z;class mr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class pp extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Br;const Go=new z,Vr=new z,Hr=new z,Gr=new je,Wo=new je,mp=new ht,ic=new z,Xo=new z,sc=new z,yh=new je,bl=new je,Mh=new je;class zm extends $t{constructor(e=new pp){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new Yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rf(t,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new mr(n,3,0,!1)),Br.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=Br,this.material=e,this.center=new je(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),mp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-Hr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;rc(ic.set(-.5,-.5,0),Hr,o,Vr,i,r),rc(Xo.set(.5,-.5,0),Hr,o,Vr,i,r),rc(sc.set(.5,.5,0),Hr,o,Vr,i,r),yh.set(0,0),bl.set(1,0),Mh.set(1,1);let a=e.ray.intersectTriangle(ic,Xo,sc,!1,Go);if(a===null&&(rc(Xo.set(-.5,.5,0),Hr,o,Vr,i,r),bl.set(0,1),a=e.ray.intersectTriangle(ic,sc,Xo,!1,Go),a===null))return;const c=e.ray.origin.distanceTo(Go);c<e.near||c>e.far||t.push({distance:c,point:Go.clone(),uv:vi.getInterpolation(Go,ic,Xo,sc,yh,bl,Mh,new je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function rc(s,e,t,n,i,r){Gr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Wo.x=r*Gr.x-i*Gr.y,Wo.y=i*Gr.x+r*Gr.y):Wo.copy(Gr),s.copy(e),s.x+=Wo.x,s.y+=Wo.y,s.applyMatrix4(mp)}const bh=new z,wh=new kt,Sh=new kt,Bm=new z,Eh=new ht,oc=new z,wl=new ji,Th=new ht,Sl=new pr;class Ta extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=su,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oc),this.boundingBox.expandByPoint(oc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ji),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oc),this.boundingSphere.expandByPoint(oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(i),e.ray.intersectsSphere(wl)!==!1&&(Th.copy(i).invert(),Sl.copy(e.ray).applyMatrix4(Th),!(this.boundingBox!==null&&Sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===O0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;wh.fromBufferAttribute(i.attributes.skinIndex,e),Sh.fromBufferAttribute(i.attributes.skinWeight,e),bh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Sh.getComponent(r);if(o!==0){const a=wh.getComponent(r);Eh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Bm.copy(bh).applyMatrix4(Eh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class gp extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class of extends gn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=ti,u=ti,f,h){super(null,o,a,c,l,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ah=new ht,Vm=new ht;class af{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Vm;Ah.multiplyMatrices(a,t[r]),Ah.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new af(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new of(t,e,e,Pi,qi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new gp),this.bones.push(o),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Uu extends on{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Wr=new ht,Rh=new ht,ac=[],Ch=new Sn,Hm=new ht,qo=new st,Yo=new ji;class Ni extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Ch.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Ch)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Yo.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(n),e.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Wr),Rh.multiplyMatrices(n,Wr),qo.matrixWorld=Rh,qo.raycast(e,ac);for(let o=0,a=ac.length;o<a;o++){const c=ac[o];c.instanceId=r,c.object=this,t.push(c)}ac.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new of(new Float32Array(i*this.count),i,this.count,kc,qi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const El=new z,Gm=new z,Wm=new Et;class Bs{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=El.subVectors(n,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(El),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Wm.getNormalMatrix(e),i=this.coplanarPoint(El).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new ji,cc=new z;class zc{constructor(e=new Bs,t=new Bs,n=new Bs,i=new Bs,r=new Bs,o=new Bs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ss){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],h=i[7],p=i[8],g=i[9],_=i[10],m=i[11],d=i[12],M=i[13],v=i[14],x=i[15];if(n[0].setComponents(c-r,h-l,m-p,x-d).normalize(),n[1].setComponents(c+r,h+l,m+p,x+d).normalize(),n[2].setComponents(c+o,h+u,m+g,x+M).normalize(),n[3].setComponents(c-o,h-u,m-g,x-M).normalize(),n[4].setComponents(c-a,h-f,m-_,x-v).normalize(),t===Ss)n[5].setComponents(c+a,h+f,m+_,x+v).normalize();else if(t===Nc)n[5].setComponents(a,f,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(cc.x=i.normal.x>0?e.max.x:e.min.x,cc.y=i.normal.y>0?e.max.y:e.min.y,cc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bc extends Ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Uc=new z,Fc=new z,Ph=new ht,jo=new pr,lc=new ji,Tl=new z,Lh=new z;class cf extends $t{constructor(e=new Yt,t=new Bc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Uc.fromBufferAttribute(t,i-1),Fc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Uc.distanceTo(Fc);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(i),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;Ph.copy(i).invert(),jo.copy(e.ray).applyMatrix4(Ph);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const d=u.getX(_),M=u.getX(_+1),v=uc(this,e,jo,c,d,M);v&&t.push(v)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),d=uc(this,e,jo,c,_,m);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const d=uc(this,e,jo,c,_,_+1);d&&t.push(d)}if(this.isLineLoop){const _=uc(this,e,jo,c,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function uc(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Uc.fromBufferAttribute(o,i),Fc.fromBufferAttribute(o,r),t.distanceSqToSegment(Uc,Fc,Tl,Lh)>n)return;Tl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Tl);if(!(c<e.near||c>e.far))return{distance:c,point:Lh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Ih=new z,Dh=new z;class lf extends cf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ih.fromBufferAttribute(t,i),Dh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ih.distanceTo(Dh);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xm extends cf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class xp extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Nh=new ht,Fu=new pr,fc=new ji,hc=new z;class uf extends $t{constructor(e=new Yt,t=new xp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(i),fc.radius+=r,e.ray.intersectsSphere(fc)===!1)return;Nh.copy(i).invert(),Fu.copy(e.ray).applyMatrix4(Nh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=h,_=p;g<_;g++){const m=l.getX(g);hc.fromBufferAttribute(f,m),Uh(hc,m,c,i,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,_=p;g<_;g++)hc.fromBufferAttribute(f,g),Uh(hc,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Uh(s,e,t,n,i,r,o){const a=Fu.distanceSqToPoint(s);if(a<t){const c=new z;Fu.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ot extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ou extends gn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vp extends gn{constructor(e,t,n,i,r,o,a,c,l,u=no){if(u!==no&&u!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===no&&(n=dr),n===void 0&&u===fo&&(n=uo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ti,this.minFilter=c!==void 0?c:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class as{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,p=(o-u)/h;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new je:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new z,i=[],r=[],o=[],a=new z,c=new ht;for(let p=0;p<=e;p++){const g=p/e;i[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(At(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(At(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ff extends as{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new je){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class qm extends ff{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hf(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,i(o,a,h,p)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const dc=new z,Al=new hf,Rl=new hf,Cl=new hf;class Ym extends as{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(dc.subVectors(i[0],i[1]).add(i[0]),l=dc);const f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(dc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=dc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Al.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,_,m),Rl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,_,m),Cl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Rl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Cl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Al.calc(c),Rl.calc(c),Cl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fh(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function jm(s,e){const t=1-s;return t*t*e}function Km(s,e){return 2*(1-s)*s*e}function $m(s,e){return s*s*e}function fa(s,e,t,n){return jm(s,e)+Km(s,t)+$m(s,n)}function Zm(s,e){const t=1-s;return t*t*t*e}function Jm(s,e){const t=1-s;return 3*t*t*s*e}function Qm(s,e){return 3*(1-s)*s*s*e}function eg(s,e){return s*s*s*e}function ha(s,e,t,n,i){return Zm(s,e)+Jm(s,t)+Qm(s,n)+eg(s,i)}class _p extends as{constructor(e=new je,t=new je,n=new je,i=new je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new je){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(e,i.x,r.x,o.x,a.x),ha(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tg extends as{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(e,i.x,r.x,o.x,a.x),ha(e,i.y,r.y,o.y,a.y),ha(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yp extends as{constructor(e=new je,t=new je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new je){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ng extends as{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mp extends as{constructor(e=new je,t=new je,n=new je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new je){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fa(e,i.x,r.x,o.x),fa(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ig extends as{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fa(e,i.x,r.x,o.x),fa(e,i.y,r.y,o.y),fa(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bp extends as{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new je){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Fh(a,c.x,l.x,u.x,f.x),Fh(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new je().fromArray(i))}return this}}var ku=Object.freeze({__proto__:null,ArcCurve:qm,CatmullRomCurve3:Ym,CubicBezierCurve:_p,CubicBezierCurve3:tg,EllipseCurve:ff,LineCurve:yp,LineCurve3:ng,QuadraticBezierCurve:Mp,QuadraticBezierCurve3:ig,SplineCurve:bp});class sg extends as{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ku[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ku[i.type]().fromJSON(i))}return this}}class Oh extends sg{constructor(e){super(),this.type="Path",this.currentPoint=new je,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yp(this.currentPoint.clone(),new je(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Mp(this.currentPoint.clone(),new je(e,t),new je(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new _p(this.currentPoint.clone(),new je(e,t),new je(n,i),new je(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new ff(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class df extends Yt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new z,u=new je;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=n+f/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new df(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Di extends Yt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],p=[];let g=0;const _=[],m=n/2;let d=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(p,2));function M(){const x=new z,T=new z;let y=0;const w=(t-e)/n;for(let A=0;A<=r;A++){const E=[],S=A/r,N=S*(t-e)+e;for(let P=0;P<=i;P++){const D=P/i,k=D*c+a,G=Math.sin(k),H=Math.cos(k);T.x=N*G,T.y=-S*n+m,T.z=N*H,f.push(T.x,T.y,T.z),x.set(G,w,H).normalize(),h.push(x.x,x.y,x.z),p.push(D,1-S),E.push(g++)}_.push(E)}for(let A=0;A<i;A++)for(let E=0;E<r;E++){const S=_[E][A],N=_[E+1][A],P=_[E+1][A+1],D=_[E][A+1];(e>0||E!==0)&&(u.push(S,N,D),y+=3),(t>0||E!==r-1)&&(u.push(N,P,D),y+=3)}l.addGroup(d,y,0),d+=y}function v(x){const T=g,y=new je,w=new z;let A=0;const E=x===!0?e:t,S=x===!0?1:-1;for(let P=1;P<=i;P++)f.push(0,m*S,0),h.push(0,S,0),p.push(.5,.5),g++;const N=g;for(let P=0;P<=i;P++){const k=P/i*c+a,G=Math.cos(k),H=Math.sin(k);w.x=E*H,w.y=m*S,w.z=E*G,f.push(w.x,w.y,w.z),h.push(0,S,0),y.x=G*.5+.5,y.y=H*.5*S+.5,p.push(y.x,y.y),g++}for(let P=0;P<i;P++){const D=T+P,k=N+P;x===!0?u.push(k,k+1,D):u.push(k+1,k,D),A+=3}l.addGroup(d,A,x===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vc extends Di{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Vc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hc extends Yt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new z,x=new z,T=new z;for(let y=0;y<t.length;y+=3)p(t[y+0],v),p(t[y+1],x),p(t[y+2],T),c(v,x,T,M)}function c(M,v,x,T){const y=T+1,w=[];for(let A=0;A<=y;A++){w[A]=[];const E=M.clone().lerp(x,A/y),S=v.clone().lerp(x,A/y),N=y-A;for(let P=0;P<=N;P++)P===0&&A===y?w[A][P]=E:w[A][P]=E.clone().lerp(S,P/N)}for(let A=0;A<y;A++)for(let E=0;E<2*(y-A)-1;E++){const S=Math.floor(E/2);E%2===0?(h(w[A][S+1]),h(w[A+1][S]),h(w[A][S])):(h(w[A][S+1]),h(w[A+1][S+1]),h(w[A+1][S]))}}function l(M){const v=new z;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){const M=new z;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const x=m(M)/2/Math.PI+.5,T=d(M)/Math.PI+.5;o.push(x,1-T)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){const v=o[M+0],x=o[M+2],T=o[M+4],y=Math.max(v,x,T),w=Math.min(v,x,T);y>.9&&w<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function p(M,v){const x=M*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){const M=new z,v=new z,x=new z,T=new z,y=new je,w=new je,A=new je;for(let E=0,S=0;E<r.length;E+=9,S+=6){M.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),y.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),T.copy(M).add(v).add(x).divideScalar(3);const N=m(T);_(y,S+0,M,N),_(w,S+2,v,N),_(A,S+4,x,N)}}function _(M,v,x,T){T<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hc(e.vertices,e.indices,e.radius,e.details)}}class Gc extends Oh{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Oh().fromJSON(i))}return this}}const rg={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=wp(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,p;if(n&&(r=ug(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let g=t;g<i;g+=t)f=s[g],h=s[g+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);p=Math.max(l-a,u-c),p=p!==0?32767/p:0}return ya(r,o,t,a,c,p,0),o}};function wp(s,e,t,n,i){let r,o;if(i===Mg(s,e,t,n)>0)for(r=e;r<t;r+=n)o=kh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=kh(r,s[r],s[r+1],o);return o&&Wc(o,o.next)&&(ba(o),o=o.next),o}function gr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Wc(t,t.next)||mn(t.prev,t,t.next)===0)){if(ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ya(s,e,t,n,i,r,o){if(!s)return;!o&&r&&mg(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?ag(s,n,i,r):og(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),ba(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=cg(gr(s),e,t),ya(s,e,t,n,i,r,2)):o===2&&lg(s,e,t,n,i,r):ya(gr(s),e,t,n,i,r,1);break}}}function og(s){const e=s.prev,t=s,n=s.next;if(mn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=i>r?i>o?i:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&Zr(i,a,r,c,o,l,g.x,g.y)&&mn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ag(s,e,t,n){const i=s.prev,r=s,o=s.next;if(mn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,h=o.y,p=a<c?a<l?a:l:c<l?c:l,g=u<f?u<h?u:h:f<h?f:h,_=a>c?a>l?a:l:c>l?c:l,m=u>f?u>h?u:h:f>h?f:h,d=zu(p,g,e,t,n),M=zu(_,m,e,t,n);let v=s.prevZ,x=s.nextZ;for(;v&&v.z>=d&&x&&x.z<=M;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Zr(a,u,c,f,l,h,v.x,v.y)&&mn(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Zr(a,u,c,f,l,h,x.x,x.y)&&mn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Zr(a,u,c,f,l,h,v.x,v.y)&&mn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Zr(a,u,c,f,l,h,x.x,x.y)&&mn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function cg(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Wc(i,r)&&Sp(i,n,n.next,r)&&Ma(i,r)&&Ma(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ba(n),ba(n.next),n=s=r),n=n.next}while(n!==s);return gr(n)}function lg(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vg(o,a)){let c=Ep(o,a);o=gr(o,o.next),c=gr(c,c.next),ya(o,e,t,n,i,r,0),ya(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ug(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=wp(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(xg(l));for(i.sort(fg),r=0;r<i.length;r++)t=hg(i[r],t);return t}function fg(s,e){return s.x-e.x}function hg(s,e){const t=dg(s,e);if(!t)return e;const n=Ep(t,s);return gr(n,n.next),gr(t,t.next)}function dg(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Zr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Ma(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&pg(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function pg(s,e){return mn(s.prev,s,e.prev)<0&&mn(e.next,s,s.next)<0}function mg(s,e,t,n){let i=s;do i.z===0&&(i.z=zu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gg(i)}function gg(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function zu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function xg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Zr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function vg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!_g(s,e)&&(Ma(s,e)&&Ma(e,s)&&yg(s,e)&&(mn(s.prev,s,e.prev)||mn(s,e.prev,e))||Wc(s,e)&&mn(s.prev,s,s.next)>0&&mn(e.prev,e,e.next)>0)}function mn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Wc(s,e){return s.x===e.x&&s.y===e.y}function Sp(s,e,t,n){const i=mc(mn(s,e,t)),r=mc(mn(s,e,n)),o=mc(mn(t,n,s)),a=mc(mn(t,n,e));return!!(i!==r&&o!==a||i===0&&pc(s,t,e)||r===0&&pc(s,n,e)||o===0&&pc(t,s,n)||a===0&&pc(t,e,n))}function pc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function mc(s){return s>0?1:s<0?-1:0}function _g(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Sp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ma(s,e){return mn(s.prev,s,s.next)<0?mn(s,e,s.next)>=0&&mn(s,s.prev,e)>=0:mn(s,e,s.prev)<0||mn(s,s.next,e)<0}function yg(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Ep(s,e){const t=new Bu(s.i,s.x,s.y),n=new Bu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kh(s,e,t,n){const i=new Bu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ba(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bu(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class da{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return da.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];zh(e),Bh(n,e);let o=e.length;t.forEach(zh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Bh(n,t[c]);const a=rg.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function zh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Bh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Aa extends Yt{constructor(e=new Gc([new je(.5,.5),new je(-.5,.5),new je(-.5,-.5),new je(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new zt(i,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:bg;let v,x=!1,T,y,w,A;d&&(v=d.getSpacedPoints(u),x=!0,h=!1,T=d.computeFrenetFrames(u,!1),y=new z,w=new z,A=new z),h||(m=0,p=0,g=0,_=0);const E=a.extractPoints(l);let S=E.shape;const N=E.holes;if(!da.isClockWise(S)){S=S.reverse();for(let L=0,we=N.length;L<we;L++){const O=N[L];da.isClockWise(O)&&(N[L]=O.reverse())}}const D=da.triangulateShape(S,N),k=S;for(let L=0,we=N.length;L<we;L++){const O=N[L];S=S.concat(O)}function G(L,we,O){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(we,O)}const H=S.length,K=D.length;function q(L,we,O){let de,le,Pe;const Me=L.x-we.x,He=L.y-we.y,ie=O.x-L.x,I=O.y-L.y,R=Me*Me+He*He,$=Me*I-He*ie;if(Math.abs($)>Number.EPSILON){const ue=Math.sqrt(R),Ee=Math.sqrt(ie*ie+I*I),be=we.x-He/ue,Be=we.y+Me/ue,ke=O.x-I/Ee,pe=O.y+ie/Ee,Fe=((ke-be)*I-(pe-Be)*ie)/(Me*I-He*ie);de=be+Me*Fe-L.x,le=Be+He*Fe-L.y;const Y=de*de+le*le;if(Y<=2)return new je(de,le);Pe=Math.sqrt(Y/2)}else{let ue=!1;Me>Number.EPSILON?ie>Number.EPSILON&&(ue=!0):Me<-Number.EPSILON?ie<-Number.EPSILON&&(ue=!0):Math.sign(He)===Math.sign(I)&&(ue=!0),ue?(de=-He,le=Me,Pe=Math.sqrt(R)):(de=Me,le=He,Pe=Math.sqrt(R/2))}return new je(de/Pe,le/Pe)}const ne=[];for(let L=0,we=k.length,O=we-1,de=L+1;L<we;L++,O++,de++)O===we&&(O=0),de===we&&(de=0),ne[L]=q(k[L],k[O],k[de]);const ce=[];let he,Re=ne.concat();for(let L=0,we=N.length;L<we;L++){const O=N[L];he=[];for(let de=0,le=O.length,Pe=le-1,Me=de+1;de<le;de++,Pe++,Me++)Pe===le&&(Pe=0),Me===le&&(Me=0),he[de]=q(O[de],O[Pe],O[Me]);ce.push(he),Re=Re.concat(he)}for(let L=0;L<m;L++){const we=L/m,O=p*Math.cos(we*Math.PI/2),de=g*Math.sin(we*Math.PI/2)+_;for(let le=0,Pe=k.length;le<Pe;le++){const Me=G(k[le],ne[le],de);C(Me.x,Me.y,-O)}for(let le=0,Pe=N.length;le<Pe;le++){const Me=N[le];he=ce[le];for(let He=0,ie=Me.length;He<ie;He++){const I=G(Me[He],he[He],de);C(I.x,I.y,-O)}}}const Ne=g+_;for(let L=0;L<H;L++){const we=h?G(S[L],Re[L],Ne):S[L];x?(w.copy(T.normals[0]).multiplyScalar(we.x),y.copy(T.binormals[0]).multiplyScalar(we.y),A.copy(v[0]).add(w).add(y),C(A.x,A.y,A.z)):C(we.x,we.y,0)}for(let L=1;L<=u;L++)for(let we=0;we<H;we++){const O=h?G(S[we],Re[we],Ne):S[we];x?(w.copy(T.normals[L]).multiplyScalar(O.x),y.copy(T.binormals[L]).multiplyScalar(O.y),A.copy(v[L]).add(w).add(y),C(A.x,A.y,A.z)):C(O.x,O.y,f/u*L)}for(let L=m-1;L>=0;L--){const we=L/m,O=p*Math.cos(we*Math.PI/2),de=g*Math.sin(we*Math.PI/2)+_;for(let le=0,Pe=k.length;le<Pe;le++){const Me=G(k[le],ne[le],de);C(Me.x,Me.y,f+O)}for(let le=0,Pe=N.length;le<Pe;le++){const Me=N[le];he=ce[le];for(let He=0,ie=Me.length;He<ie;He++){const I=G(Me[He],he[He],de);x?C(I.x,I.y+v[u-1].y,v[u-1].x+O):C(I.x,I.y,f+O)}}}re(),me();function re(){const L=i.length/3;if(h){let we=0,O=H*we;for(let de=0;de<K;de++){const le=D[de];ve(le[2]+O,le[1]+O,le[0]+O)}we=u+m*2,O=H*we;for(let de=0;de<K;de++){const le=D[de];ve(le[0]+O,le[1]+O,le[2]+O)}}else{for(let we=0;we<K;we++){const O=D[we];ve(O[2],O[1],O[0])}for(let we=0;we<K;we++){const O=D[we];ve(O[0]+H*u,O[1]+H*u,O[2]+H*u)}}n.addGroup(L,i.length/3-L,0)}function me(){const L=i.length/3;let we=0;Q(k,we),we+=k.length;for(let O=0,de=N.length;O<de;O++){const le=N[O];Q(le,we),we+=le.length}n.addGroup(L,i.length/3-L,1)}function Q(L,we){let O=L.length;for(;--O>=0;){const de=O;let le=O-1;le<0&&(le=L.length-1);for(let Pe=0,Me=u+m*2;Pe<Me;Pe++){const He=H*Pe,ie=H*(Pe+1),I=we+de+He,R=we+le+He,$=we+le+ie,ue=we+de+ie;W(I,R,$,ue)}}}function C(L,we,O){c.push(L),c.push(we),c.push(O)}function ve(L,we,O){De(L),De(we),De(O);const de=i.length/3,le=M.generateTopUV(n,i,de-3,de-2,de-1);Oe(le[0]),Oe(le[1]),Oe(le[2])}function W(L,we,O,de){De(L),De(we),De(de),De(we),De(O),De(de);const le=i.length/3,Pe=M.generateSideWallUV(n,i,le-6,le-3,le-2,le-1);Oe(Pe[0]),Oe(Pe[1]),Oe(Pe[3]),Oe(Pe[1]),Oe(Pe[2]),Oe(Pe[3])}function De(L){i.push(c[L*3+0]),i.push(c[L*3+1]),i.push(c[L*3+2])}function Oe(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return wg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ku[i.type]().fromJSON(i)),new Aa(n,e.options)}}const bg={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new je(r,o),new je(a,c),new je(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],p=e[i*3+1],g=e[i*3+2],_=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new je(o,1-c),new je(l,1-f),new je(h,1-g),new je(_,1-d)]:[new je(a,1-c),new je(u,1-f),new je(p,1-g),new je(m,1-d)]}};function wg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class pf extends Hc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pf(e.radius,e.detail)}}class Ra extends Hc{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ra(e.radius,e.detail)}}class Ts extends Yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,p=[],g=[],_=[],m=[];for(let d=0;d<u;d++){const M=d*h-o;for(let v=0;v<l;v++){const x=v*f-r;g.push(x,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){const v=M+l*d,x=M+l*(d+1),T=M+1+l*(d+1),y=M+1+l*d;p.push(v,x,y),p.push(x,T,y)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ts(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ca extends Yt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/i,p=new z,g=new je;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const d=r+m/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}f+=h}for(let _=0;_<i;_++){const m=_*(n+1);for(let d=0;d<n;d++){const M=d+m,v=M,x=M+n+1,T=M+n+2,y=M+1;a.push(v,x,y),a.push(x,T,y)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bo extends Yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new z,h=new z,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){const M=[],v=d/n;let x=0;d===0&&o===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const y=T/t;f.x=-e*Math.cos(i+y*r)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(i+y*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(y+x,1-v),M.push(l++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){const v=u[d][M+1],x=u[d][M],T=u[d+1][M],y=u[d+1][M+1];(d!==0||o>0)&&p.push(v,x,y),(d!==n-1||c<Math.PI)&&p.push(x,T,y)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class so extends Yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new z,f=new z,h=new z;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,d=(i+1)*(p-1)+g,M=(i+1)*p+g;o.push(_,m,M),o.push(m,d,M)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new so(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Rn extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=np,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cs extends Rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Sg extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Eg extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function gc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Tg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ag(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Vh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Tp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Pa{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Rg extends Pa{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jf:r=e,a=2*t-n;break;case Qf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jf:o=e,c=2*n-t;break;case Qf:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,d=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let T=0;T!==a;++T)r[T]=d*o[u+T]+M*o[l+T]+v*o[c+T]+x*o[f+T];return r}}class Cg extends Pa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class Pg extends Pa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ls{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gc(t,this.TimeBufferType),this.values=gc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gc(e.times,Array),values:gc(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xa:t=this.InterpolantFactoryMethodDiscrete;break;case va:t=this.InterpolantFactoryMethodLinear;break;case nl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Tg(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){const _=t[f+g];if(_!==t[h+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ls.prototype.TimeBufferType=Float32Array;ls.prototype.ValueBufferType=Float32Array;ls.prototype.DefaultInterpolation=va;class wo extends ls{constructor(e,t,n){super(e,t,n)}}wo.prototype.ValueTypeName="bool";wo.prototype.ValueBufferType=Array;wo.prototype.DefaultInterpolation=xa;wo.prototype.InterpolantFactoryMethodLinear=void 0;wo.prototype.InterpolantFactoryMethodSmooth=void 0;class Ap extends ls{}Ap.prototype.ValueTypeName="color";class mo extends ls{}mo.prototype.ValueTypeName="number";class Lg extends Pa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)os.slerpFlat(r,0,o,l-a,o,l,c);return r}}class go extends ls{InterpolantFactoryMethodLinear(e){return new Lg(this.times,this.values,this.getValueSize(),e)}}go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;class So extends ls{constructor(e,t,n){super(e,t,n)}}So.prototype.ValueTypeName="string";So.prototype.ValueBufferType=Array;So.prototype.DefaultInterpolation=xa;So.prototype.InterpolantFactoryMethodLinear=void 0;So.prototype.InterpolantFactoryMethodSmooth=void 0;class xo extends ls{}xo.prototype.ValueTypeName="vector";class Ig{constructor(e="",t=-1,n=[],i=k0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Li(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ng(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ls.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Ag(c);c=Vh(c,1,u),l=Vh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new mo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=i[f];h||(i[f]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,p,g,_){if(p.length!==0){const m=[],d=[];Tp(p,m,d,g),m.length!==0&&_.push(new f(h,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const p={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let _=0;_<h[g].morphTargets.length;_++)p[h[g].morphTargets[_]]=-1;for(const _ in p){const m=[],d=[];for(let M=0;M!==h[g].morphTargets.length;++M){const v=h[g];m.push(v.time),d.push(v.morphTarget===_?1:0)}i.push(new mo(".morphTargetInfluence["+_+"]",m,d))}c=p.length*o}else{const p=".bones["+t[f].name+"]";n(xo,p+".position",h,"pos",i),n(go,p+".quaternion",h,"rot",i),n(xo,p+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Dg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mo;case"vector":case"vector2":case"vector3":case"vector4":return xo;case"color":return Ap;case"quaternion":return go;case"bool":case"boolean":return wo;case"string":return So}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ng(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Dg(s.type);if(s.times===void 0){const t=[],n=[];Tp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Xs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ug{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}}const Fg=new Ug;class Eo{constructor(e){this.manager=e!==void 0?e:Fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";const ys={};class Og extends Error{constructor(e,t){super(e),this.response=t}}class Rp extends Eo{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Xs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ys[e]!==void 0){ys[e].push({onLoad:t,onProgress:n,onError:i});return}ys[e]=[],ys[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=ys[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0;let _=0;const m=new ReadableStream({start(d){M();function M(){f.read().then(({done:v,value:x})=>{if(v)d.close();else{_+=x.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let y=0,w=u.length;y<w;y++){const A=u[y];A.onProgress&&A.onProgress(T)}d.enqueue(x),M()}},v=>{d.error(v)})}}});return new Response(m)}else throw new Og(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Xs.add(e,l);const u=ys[e];delete ys[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=ys[e];if(u===void 0)throw this.manager.itemError(e),l;delete ys[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class kg extends Eo{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Xs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=_a("img");function c(){u(),Xs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class mf extends Eo{constructor(e){super(e)}load(e,t,n,i){const r=new gn,o=new kg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class La extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wa extends La{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Pl=new ht,Hh=new z,Gh=new z;class gf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zc,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),Pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class zg extends gf{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ho*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Bg extends La{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Wh=new ht,Ko=new z,Ll=new z;class Vg extends gf{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ko.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ko),Ll.copy(n.position),Ll.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ll),n.updateMatrixWorld(),i.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh)}}class Hg extends La{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class xf extends fp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Gg extends gf{constructor(){super(new xf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vo extends La{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Gg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pa{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Wg extends Yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Xg extends Eo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Xs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Xs.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Xs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Xs.add(e,c),r.manager.itemStart(e)}}class qg extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const vf="\\[\\]\\.:\\/",Yg=new RegExp("["+vf+"]","g"),_f="[^"+vf+"]",jg="[^"+vf.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",_f),$g=/(WCOD+)?/.source.replace("WCOD",jg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),Qg=new RegExp("^"+Kg+$g+Zg+Jg+"$"),ex=["material","materials","bones","map"];class tx{constructor(e,t,n){const i=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Kt{constructor(e,t,n){this.path=t,this.parsedPath=n||Kt.parseTrackName(t),this.node=Kt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Kt.Composite(e,t,n):new Kt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(e){const t=Qg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Kt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Kt.Composite=tx;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class nx extends rf{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Xh=new ht;class ix{constructor(e,t,n=0,i=1/0){this.ray=new pr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new sf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xh),this}intersectObject(e,t=!0,n=[]){return Vu(e,this,n,t),n.sort(qh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Vu(e[i],this,n,t);return n.sort(qh),n}}function qh(s,e){return s.distance-e.distance}function Vu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Vu(r[o],e,t,!0)}}function Yh(s,e,t,n){const i=sx(n);switch(t){case Kd:return s*e;case Zd:return s*e;case Jd:return s*e*2;case kc:return s*e/i.components*i.byteLength;case Qu:return s*e/i.components*i.byteLength;case Qd:return s*e*2/i.components*i.byteLength;case ef:return s*e*2/i.components*i.byteLength;case $d:return s*e*3/i.components*i.byteLength;case Pi:return s*e*4/i.components*i.byteLength;case tf:return s*e*4/i.components*i.byteLength;case Sc:case Ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case cu:case uu:return Math.max(s,16)*Math.max(e,8)/4;case au:case lu:return Math.max(s,8)*Math.max(e,8)/2;case fu:case hu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case du:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case gu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case vu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case _u:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Mu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case bu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Su:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Au:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Ru:case Cu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ep:case Pu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Lu:case Iu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sx(s){switch(s){case rs:case qd:return{byteLength:1,components:1};case ga:case Yd:case yo:return{byteLength:2,components:1};case Zu:case Ju:return{byteLength:2,components:4};case dr:case $u:case qi:return{byteLength:4,components:1};case jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ku}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ku);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function rx(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){const g=f[h],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){const _=f[p];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ax=`#ifdef USE_ALPHAHASH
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
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hx=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,s1=`struct PhysicalMaterial {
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
}`,r1=`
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m1=`#if defined( USE_POINTS_UV )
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
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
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
#endif`,C1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W1=`float getShadowMask() {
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
}`,X1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,K1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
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
}`,hv=`#if DEPTH_PACKING == 3200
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
}`,dv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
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
}`,vv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#define LAMBERT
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
}`,bv=`#define LAMBERT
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
}`,wv=`#define MATCAP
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
}`,Sv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define PHONG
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define STANDARD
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
}`,Pv=`#define STANDARD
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
}`,Lv=`#define TOON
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
}`,Iv=`#define TOON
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
}`,Dv=`uniform float size;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Fv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,kv=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:ox,alphahash_pars_fragment:ax,alphamap_fragment:cx,alphamap_pars_fragment:lx,alphatest_fragment:ux,alphatest_pars_fragment:fx,aomap_fragment:hx,aomap_pars_fragment:dx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:xx,bsdfs:vx,iridescence_fragment:_x,bumpmap_pars_fragment:yx,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:bx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Sx,color_fragment:Ex,color_pars_fragment:Tx,color_pars_vertex:Ax,color_vertex:Rx,common:Cx,cube_uv_reflection_fragment:Px,defaultnormal_vertex:Lx,displacementmap_pars_vertex:Ix,displacementmap_vertex:Dx,emissivemap_fragment:Nx,emissivemap_pars_fragment:Ux,colorspace_fragment:Fx,colorspace_pars_fragment:Ox,envmap_fragment:kx,envmap_common_pars_fragment:zx,envmap_pars_fragment:Bx,envmap_pars_vertex:Vx,envmap_physical_pars_fragment:Jx,envmap_vertex:Hx,fog_vertex:Gx,fog_pars_vertex:Wx,fog_fragment:Xx,fog_pars_fragment:qx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:jx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:$x,lights_pars_begin:Zx,lights_toon_fragment:Qx,lights_toon_pars_fragment:e1,lights_phong_fragment:t1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:o1,lights_fragment_end:a1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:l1,logdepthbuf_pars_vertex:u1,logdepthbuf_vertex:f1,map_fragment:h1,map_pars_fragment:d1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:x1,morphinstance_vertex:v1,morphcolor_vertex:_1,morphnormal_vertex:y1,morphtarget_pars_vertex:M1,morphtarget_vertex:b1,normal_fragment_begin:w1,normal_fragment_maps:S1,normal_pars_fragment:E1,normal_pars_vertex:T1,normal_vertex:A1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:I1,opaque_fragment:D1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:F1,dithering_fragment:O1,dithering_pars_fragment:k1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:B1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:H1,shadowmap_vertex:G1,shadowmask_pars_fragment:W1,skinbase_vertex:X1,skinning_pars_vertex:q1,skinning_vertex:Y1,skinnormal_vertex:j1,specularmap_fragment:K1,specularmap_pars_fragment:$1,tonemapping_fragment:Z1,tonemapping_pars_fragment:J1,transmission_fragment:Q1,transmission_pars_fragment:ev,uv_pars_fragment:tv,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:sv,background_vert:rv,background_frag:ov,backgroundCube_vert:av,backgroundCube_frag:cv,cube_vert:lv,cube_frag:uv,depth_vert:fv,depth_frag:hv,distanceRGBA_vert:dv,distanceRGBA_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:xv,linedashed_frag:vv,meshbasic_vert:_v,meshbasic_frag:yv,meshlambert_vert:Mv,meshlambert_frag:bv,meshmatcap_vert:wv,meshmatcap_frag:Sv,meshnormal_vert:Ev,meshnormal_frag:Tv,meshphong_vert:Av,meshphong_frag:Rv,meshphysical_vert:Cv,meshphysical_frag:Pv,meshtoon_vert:Lv,meshtoon_frag:Iv,points_vert:Dv,points_frag:Nv,shadow_vert:Uv,shadow_frag:Fv,sprite_vert:Ov,sprite_frag:kv},tt={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},ns={basic:{uniforms:Jn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Jn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new ct(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Jn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Jn([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Jn([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new ct(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Jn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Jn([tt.points,tt.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Jn([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Jn([tt.common,tt.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Jn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Jn([tt.sprite,tt.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Jn([tt.common,tt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Jn([tt.lights,tt.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};ns.physical={uniforms:Jn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const xc={r:0,b:0,g:0},ir=new Yi,zv=new ht;function Bv(s,e,t,n,i,r,o){const a=new ct(0);let c=r===!0?0:1,l,u,f=null,h=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1;const T=g(v);T===null?d(a,c):T&&T.isColor&&(d(T,1),x=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Oc)?(u===void 0&&(u=new st(new As(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:po(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ir.copy(x.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zv.makeRotationFromEuler(ir)),u.material.toneMapped=Ht.getTransfer(T.colorSpace)!==Qt,(f!==T||h!==T.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,f=T,h=T.version,p=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new st(new Ts(2,2),new En({name:"BackgroundMaterial",uniforms:po(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(T.colorSpace)!==Qt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||h!==T.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,f=T,h=T.version,p=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,x){v.getRGB(xc,up(s)),n.buffers.color.setClear(xc.r,xc.g,xc.b,x,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:_,addToRenderList:m,dispose:M}}function Vv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(S,N,P,D,k){let G=!1;const H=f(D,P,N);r!==H&&(r=H,l(r.object)),G=p(S,D,P,k),G&&g(S,D,P,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(S,N,P,D),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function f(S,N,P){const D=P.wireframe===!0;let k=n[S.id];k===void 0&&(k={},n[S.id]=k);let G=k[N.id];G===void 0&&(G={},k[N.id]=G);let H=G[D];return H===void 0&&(H=h(c()),G[D]=H),H}function h(S){const N=[],P=[],D=[];for(let k=0;k<t;k++)N[k]=0,P[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:D,object:S,attributes:{},index:null}}function p(S,N,P,D){const k=r.attributes,G=N.attributes;let H=0;const K=P.getAttributes();for(const q in K)if(K[q].location>=0){const ce=k[q];let he=G[q];if(he===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),ce===void 0||ce.attribute!==he||he&&ce.data!==he.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(S,N,P,D){const k={},G=N.attributes;let H=0;const K=P.getAttributes();for(const q in K)if(K[q].location>=0){let ce=G[q];ce===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor));const he={};he.attribute=ce,ce&&ce.data&&(he.data=ce.data),k[q]=he,H++}r.attributes=k,r.attributesNum=H,r.index=D}function _(){const S=r.newAttributes;for(let N=0,P=S.length;N<P;N++)S[N]=0}function m(S){d(S,0)}function d(S,N){const P=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;P[S]=1,D[S]===0&&(s.enableVertexAttribArray(S),D[S]=1),k[S]!==N&&(s.vertexAttribDivisor(S,N),k[S]=N)}function M(){const S=r.newAttributes,N=r.enabledAttributes;for(let P=0,D=N.length;P<D;P++)N[P]!==S[P]&&(s.disableVertexAttribArray(P),N[P]=0)}function v(S,N,P,D,k,G,H){H===!0?s.vertexAttribIPointer(S,N,P,k,G):s.vertexAttribPointer(S,N,P,D,k,G)}function x(S,N,P,D){_();const k=D.attributes,G=P.getAttributes(),H=N.defaultAttributeValues;for(const K in G){const q=G[K];if(q.location>=0){let ne=k[K];if(ne===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor)),ne!==void 0){const ce=ne.normalized,he=ne.itemSize,Re=e.get(ne);if(Re===void 0)continue;const Ne=Re.buffer,re=Re.type,me=Re.bytesPerElement,Q=re===s.INT||re===s.UNSIGNED_INT||ne.gpuType===$u;if(ne.isInterleavedBufferAttribute){const C=ne.data,ve=C.stride,W=ne.offset;if(C.isInstancedInterleavedBuffer){for(let De=0;De<q.locationSize;De++)d(q.location+De,C.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let De=0;De<q.locationSize;De++)m(q.location+De);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let De=0;De<q.locationSize;De++)v(q.location+De,he/q.locationSize,re,ce,ve*me,(W+he/q.locationSize*De)*me,Q)}else{if(ne.isInstancedBufferAttribute){for(let C=0;C<q.locationSize;C++)d(q.location+C,ne.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let C=0;C<q.locationSize;C++)m(q.location+C);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let C=0;C<q.locationSize;C++)v(q.location+C,he/q.locationSize,re,ce,he*me,he/q.locationSize*C*me,Q)}}else if(H!==void 0){const ce=H[K];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(q.location,ce);break;case 3:s.vertexAttrib3fv(q.location,ce);break;case 4:s.vertexAttrib4fv(q.location,ce);break;default:s.vertexAttrib1fv(q.location,ce)}}}}M()}function T(){A();for(const S in n){const N=n[S];for(const P in N){const D=N[P];for(const k in D)u(D[k].object),delete D[k];delete N[P]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;const N=n[S.id];for(const P in N){const D=N[P];for(const k in D)u(D[k].object),delete D[k];delete N[P]}delete n[S.id]}function w(S){for(const N in n){const P=n[N];if(P[S.id]===void 0)continue;const D=P[S.id];for(const k in D)u(D[k].object),delete D[k];delete P[S.id]}}function A(){E(),o=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Hv(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,n,1)}function c(l,u,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*h[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Pi&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const A=w===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==rs&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==qi&&!A)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:T,maxSamples:y}}function Wv(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Bs,a=new Et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||i;return i=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,d=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{const M=r?0:n,v=M*4;let x=d.clippingState||null;c.value=x,x=u(g,h,v,p);for(let T=0;T!==v;++T)x[T]=t[T];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const d=p+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,x=p;v!==_;++v,x+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Xv(s){let e=new WeakMap;function t(o,a){return a===ru?o.mapping=co:a===ou&&(o.mapping=lo),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ru||a===ou)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new km(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Jr=4,jh=[.125,.215,.35,.446,.526,.582],lr=20,Il=new xf,Kh=new ct;let Dl=null,Nl=0,Ul=0,Fl=!1;const ar=(1+Math.sqrt(5))/2,Xr=1/ar,$h=[new z(-ar,Xr,0),new z(ar,Xr,0),new z(-Xr,0,ar),new z(Xr,0,ar),new z(0,ar,-Xr),new z(0,ar,Xr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class Zh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Nl,Ul),this._renderer.xr.enabled=Fl,e.scissorTest=!1,vc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===co||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:yo,format:Pi,colorSpace:ni,depthBuffer:!1},i=Jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qv(r)),this._blurMaterial=Yv(r,e,t)}return i}_compileMaterial(e){const t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Il)}_sceneToCubeUV(e,t,n,i){const a=new Un(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Kh),u.toneMapping=Ys,u.autoClear=!1;const p=new Mn({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),g=new st(new As,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Kh),_=!0);for(let d=0;d<6;d++){const M=d%3;M===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):M===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const v=this._cubeSize;vc(i,M*v,d>2?v:0,v,v),u.setRenderTarget(i),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===co||e.mapping===lo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;vc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Il)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$h[(i-r-1)%$h.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new st(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*lr-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):lr;m>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);const d=[];let M=0;for(let w=0;w<lr;++w){const A=w/_,E=Math.exp(-A*A/2);d.push(E),w===0?M+=E:w<m&&(M+=2*E)}for(let w=0;w<d.length;w++)d[w]=d[w]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;const x=this._sizeLods[i],T=3*x*(i>v-Jr?i-v+Jr:0),y=4*(this._cubeSize-x);vc(t,T,y,3*x,2*x),c.setRenderTarget(t),c.render(f,Il)}}function qv(s){const e=[],t=[],n=[];let i=s;const r=s-Jr+1+jh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Jr?c=jh[o-s+Jr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,_=3,m=2,d=1,M=new Float32Array(_*g*p),v=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let y=0;y<p;y++){const w=y%3*2/3-1,A=y>2?0:-1,E=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];M.set(E,_*g*y),v.set(h,m*g*y);const S=[y,y,y,y,y,y];x.set(S,d*g*y)}const T=new Yt;T.setAttribute("position",new on(M,_)),T.setAttribute("uv",new on(v,m)),T.setAttribute("faceIndex",new on(x,d)),e.push(T),i>Jr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jh(s,e,t){const n=new js(s,e,t);return n.texture.mapping=Oc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Yv(s,e,t){const n=new Float32Array(lr),i=new z(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yf(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Qh(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yf(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function ed(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qs,depthTest:!1,depthWrite:!1})}function yf(){return`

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
	`}function jv(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ru||c===ou,u=c===co||c===lo;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Zh(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new Zh(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Kv(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&$r("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $v(s,e,t,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const p in h)e.update(h[p],s.ARRAY_BUFFER)}function l(f){const h=[],p=f.index,g=f.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let v=0,x=M.length;v<x;v+=3){const T=M[v+0],y=M[v+1],w=M[v+2];h.push(T,y,y,w,w,T)}}else if(g!==void 0){const M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const T=v+0,y=v+1,w=v+2;h.push(T,y,y,w,w,T)}}else return;const m=new(sp(h)?lp:cp)(h,1);m.version=_;const d=r.get(f);d&&e.remove(d),r.set(f,m)}function u(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Zv(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){s.drawElements(n,p,r,h*o),t.update(p,n,1)}function l(h,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,h*o,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(h,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)l(h[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,_,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*_[M];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Jv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Qv(s,e,t){const n=new WeakMap,i=new kt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var p=S;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,y=1;T>e.maxTextureSize&&(y=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const w=new Float32Array(T*y*4*f),A=new op(w,T,y,f);A.type=qi,A.needsUpdate=!0;const E=x*4;for(let N=0;N<f;N++){const P=d[N],D=M[N],k=v[N],G=T*y*4*N;for(let H=0;H<P.count;H++){const K=H*E;g===!0&&(i.fromBufferAttribute(P,H),w[G+K+0]=i.x,w[G+K+1]=i.y,w[G+K+2]=i.z,w[G+K+3]=0),_===!0&&(i.fromBufferAttribute(D,H),w[G+K+4]=i.x,w[G+K+5]=i.y,w[G+K+6]=i.z,w[G+K+7]=0),m===!0&&(i.fromBufferAttribute(k,H),w[G+K+8]=i.x,w[G+K+9]=i.y,w[G+K+10]=i.z,w[G+K+11]=k.itemSize===4?i.w:1)}}h={count:f,texture:A,size:new je(T,y)},n.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function e_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Pp=new gn,td=new vp(1,1),Lp=new op,Ip=new bm,Dp=new hp,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function To(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=nd[i];if(r===void 0&&(r=new Float32Array(i),nd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Cn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Xc(s,e){let t=id[e];t===void 0&&(t=new Int32Array(e),id[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function t_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function n_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2fv(this.addr,e),Pn(t,e)}}function i_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;s.uniform3fv(this.addr,e),Pn(t,e)}}function s_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4fv(this.addr,e),Pn(t,e)}}function r_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;od.set(n),s.uniformMatrix2fv(this.addr,!1,od),Pn(t,n)}}function o_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;rd.set(n),s.uniformMatrix3fv(this.addr,!1,rd),Pn(t,n)}}function a_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;sd.set(n),s.uniformMatrix4fv(this.addr,!1,sd),Pn(t,n)}}function c_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function l_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2iv(this.addr,e),Pn(t,e)}}function u_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;s.uniform3iv(this.addr,e),Pn(t,e)}}function f_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4iv(this.addr,e),Pn(t,e)}}function h_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function d_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2uiv(this.addr,e),Pn(t,e)}}function p_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;s.uniform3uiv(this.addr,e),Pn(t,e)}}function m_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4uiv(this.addr,e),Pn(t,e)}}function g_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(td.compareFunction=ip,r=td):r=Pp,t.setTexture2D(e||r,i)}function x_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ip,i)}function v_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Dp,i)}function __(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Lp,i)}function y_(s){switch(s){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return c_;case 35667:case 35671:return l_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return h_;case 36294:return d_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return __}}function M_(s,e){s.uniform1fv(this.addr,e)}function b_(s,e){const t=To(e,this.size,2);s.uniform2fv(this.addr,t)}function w_(s,e){const t=To(e,this.size,3);s.uniform3fv(this.addr,t)}function S_(s,e){const t=To(e,this.size,4);s.uniform4fv(this.addr,t)}function E_(s,e){const t=To(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function T_(s,e){const t=To(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function A_(s,e){const t=To(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function R_(s,e){s.uniform1iv(this.addr,e)}function C_(s,e){s.uniform2iv(this.addr,e)}function P_(s,e){s.uniform3iv(this.addr,e)}function L_(s,e){s.uniform4iv(this.addr,e)}function I_(s,e){s.uniform1uiv(this.addr,e)}function D_(s,e){s.uniform2uiv(this.addr,e)}function N_(s,e){s.uniform3uiv(this.addr,e)}function U_(s,e){s.uniform4uiv(this.addr,e)}function F_(s,e,t){const n=this.cache,i=e.length,r=Xc(t,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Pp,r[o])}function O_(s,e,t){const n=this.cache,i=e.length,r=Xc(t,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ip,r[o])}function k_(s,e,t){const n=this.cache,i=e.length,r=Xc(t,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Dp,r[o])}function z_(s,e,t){const n=this.cache,i=e.length,r=Xc(t,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Lp,r[o])}function B_(s){switch(s){case 5126:return M_;case 35664:return b_;case 35665:return w_;case 35666:return S_;case 35674:return E_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return L_;case 5125:return I_;case 36294:return D_;case 36295:return N_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return z_}}class V_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y_(t.type)}}class H_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}}class G_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Ol=/(\w+)(\])?(\[|\.)?/g;function ad(s,e){s.seq.push(e),s.map[e.id]=e}function W_(s,e,t){const n=s.name,i=n.length;for(Ol.lastIndex=0;;){const r=Ol.exec(n),o=Ol.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ad(t,l===void 0?new V_(a,s,e):new H_(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new G_(a),ad(t,f)),t=f}}}class Cc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);W_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function cd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const X_=37297;let q_=0;function Y_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ld=new Et;function j_(s){Ht._getMatrix(ld,Ht.workingColorSpace,s);const e=`mat3( ${ld.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(s)){case Dc:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ud(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Y_(s.getShaderSource(e),o)}else return i}function K_(s,e){const t=j_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $_(s,e){let t;switch(e){case P0:t="Linear";break;case L0:t="Reinhard";break;case I0:t="Cineon";break;case D0:t="ACESFilmic";break;case U0:t="AgX";break;case F0:t="Neutral";break;case N0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _c=new z;function Z_(){Ht.getLuminanceCoefficients(_c);const s=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Q_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ey(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function aa(s){return s!==""}function fd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(s){return s.replace(ty,iy)}const ny=new Map;function iy(s,e){let t=St[e];if(t===void 0){const n=ny.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hu(t)}const sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(s){return s.replace(sy,ry)}function ry(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function oy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Vd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ms&&(e="SHADOWMAP_TYPE_VSM"),e}function ay(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case co:case lo:e="ENVMAP_TYPE_CUBE";break;case Oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cy(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case lo:e="ENVMAP_MODE_REFRACTION";break}return e}function ly(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Gd:e="ENVMAP_BLENDING_MULTIPLY";break;case R0:e="ENVMAP_BLENDING_MIX";break;case C0:e="ENVMAP_BLENDING_ADD";break}return e}function uy(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fy(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=oy(t),l=ay(t),u=cy(t),f=ly(t),h=uy(t),p=J_(t),g=Q_(r),_=i.createProgram();let m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),d.length>0&&(d+=`
`)):(m=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),d=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ys?"#define TONE_MAPPING":"",t.toneMapping!==Ys?St.tonemapping_pars_fragment:"",t.toneMapping!==Ys?$_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),Z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),o=Hu(o),o=fd(o,t),o=hd(o,t),a=Hu(a),a=fd(a,t),a=hd(a,t),o=dd(o),a=dd(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=M+m+o,x=M+d+a,T=cd(i,i.VERTEX_SHADER,v),y=cd(i,i.FRAGMENT_SHADER,x);i.attachShader(_,T),i.attachShader(_,y),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(N){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(_).trim(),D=i.getShaderInfoLog(T).trim(),k=i.getShaderInfoLog(y).trim();let G=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,y);else{const K=ud(i,T,"vertex"),q=ud(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+P+`
`+K+`
`+q)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||k==="")&&(H=!1);H&&(N.diagnostics={runnable:G,programLog:P,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:d}})}i.deleteShader(T),i.deleteShader(y),A=new Cc(i,_),E=ey(i,_)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,X_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=y,this}let hy=0;class dy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new py(e),t.set(e,n)),n}}class py{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}}function my(s,e,t,n,i,r,o){const a=new sf,c=new dy,l=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,N,P,D){const k=P.fog,G=D.geometry,H=E.isMeshStandardMaterial?P.environment:null,K=(E.isMeshStandardMaterial?t:e).get(E.envMap||H),q=K&&K.mapping===Oc?K.image.height:null,ne=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const ce=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,he=ce!==void 0?ce.length:0;let Re=0;G.morphAttributes.position!==void 0&&(Re=1),G.morphAttributes.normal!==void 0&&(Re=2),G.morphAttributes.color!==void 0&&(Re=3);let Ne,re,me,Q;if(ne){const Mt=ns[ne];Ne=Mt.vertexShader,re=Mt.fragmentShader}else Ne=E.vertexShader,re=E.fragmentShader,c.update(E),me=c.getVertexShaderID(E),Q=c.getFragmentShaderID(E);const C=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),W=D.isInstancedMesh===!0,De=D.isBatchedMesh===!0,Oe=!!E.map,L=!!E.matcap,we=!!K,O=!!E.aoMap,de=!!E.lightMap,le=!!E.bumpMap,Pe=!!E.normalMap,Me=!!E.displacementMap,He=!!E.emissiveMap,ie=!!E.metalnessMap,I=!!E.roughnessMap,R=E.anisotropy>0,$=E.clearcoat>0,ue=E.dispersion>0,Ee=E.iridescence>0,be=E.sheen>0,Be=E.transmission>0,ke=R&&!!E.anisotropyMap,pe=$&&!!E.clearcoatMap,Fe=$&&!!E.clearcoatNormalMap,Y=$&&!!E.clearcoatRoughnessMap,ge=Ee&&!!E.iridescenceMap,B=Ee&&!!E.iridescenceThicknessMap,J=be&&!!E.sheenColorMap,ae=be&&!!E.sheenRoughnessMap,Ce=!!E.specularMap,Ue=!!E.specularColorMap,Xe=!!E.specularIntensityMap,X=Be&&!!E.transmissionMap,Le=Be&&!!E.thicknessMap,te=!!E.gradientMap,Te=!!E.alphaMap,Ve=E.alphaTest>0,qe=!!E.alphaHash,rt=!!E.extensions;let _t=Ys;E.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_t=s.toneMapping);const Bt={shaderID:ne,shaderType:E.type,shaderName:E.name,vertexShader:Ne,fragmentShader:re,defines:E.defines,customVertexShaderID:me,customFragmentShaderID:Q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:De,batchingColor:De&&D._colorsTexture!==null,instancing:W,instancingColor:W&&D.instanceColor!==null,instancingMorph:W&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:C===null?s.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ni,alphaToCoverage:!!E.alphaToCoverage,map:Oe,matcap:L,envMap:we,envMapMode:we&&K.mapping,envMapCubeUVHeight:q,aoMap:O,lightMap:de,bumpMap:le,normalMap:Pe,displacementMap:h&&Me,emissiveMap:He,normalMapObjectSpace:Pe&&E.normalMapType===H0,normalMapTangentSpace:Pe&&E.normalMapType===np,metalnessMap:ie,roughnessMap:I,anisotropy:R,anisotropyMap:ke,clearcoat:$,clearcoatMap:pe,clearcoatNormalMap:Fe,clearcoatRoughnessMap:Y,dispersion:ue,iridescence:Ee,iridescenceMap:ge,iridescenceThicknessMap:B,sheen:be,sheenColorMap:J,sheenRoughnessMap:ae,specularMap:Ce,specularColorMap:Ue,specularIntensityMap:Xe,transmission:Be,transmissionMap:X,thicknessMap:Le,gradientMap:te,opaque:E.transparent===!1&&E.blending===to&&E.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ve,alphaHash:qe,combine:E.combine,mapUv:Oe&&_(E.map.channel),aoMapUv:O&&_(E.aoMap.channel),lightMapUv:de&&_(E.lightMap.channel),bumpMapUv:le&&_(E.bumpMap.channel),normalMapUv:Pe&&_(E.normalMap.channel),displacementMapUv:Me&&_(E.displacementMap.channel),emissiveMapUv:He&&_(E.emissiveMap.channel),metalnessMapUv:ie&&_(E.metalnessMap.channel),roughnessMapUv:I&&_(E.roughnessMap.channel),anisotropyMapUv:ke&&_(E.anisotropyMap.channel),clearcoatMapUv:pe&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:B&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:J&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:ae&&_(E.sheenRoughnessMap.channel),specularMapUv:Ce&&_(E.specularMap.channel),specularColorMapUv:Ue&&_(E.specularColorMap.channel),specularIntensityMapUv:Xe&&_(E.specularIntensityMap.channel),transmissionMapUv:X&&_(E.transmissionMap.channel),thicknessMapUv:Le&&_(E.thicknessMap.channel),alphaMapUv:Te&&_(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Pe||R),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Oe||Te),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,decodeVideoTexture:Oe&&E.map.isVideoTexture===!0&&Ht.getTransfer(E.map.colorSpace)===Qt,decodeVideoTextureEmissive:He&&E.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(E.emissiveMap.colorSpace)===Qt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xi,flipSided:E.side===ei,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:rt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&E.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function d(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const N in E.defines)S.push(N),S.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(M(S,E),v(S,E),S.push(s.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function v(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const S=g[E.type];let N;if(S){const P=ns[S];N=Nm.clone(P.uniforms)}else N=E.uniforms;return N}function T(E,S){let N;for(let P=0,D=u.length;P<D;P++){const k=u[P];if(k.cacheKey===S){N=k,++N.usedTimes;break}}return N===void 0&&(N=new fy(s,S,E,r),u.push(N)),N}function y(E){if(--E.usedTimes===0){const S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function w(E){c.remove(E)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:T,releaseProgram:y,releaseShaderCache:w,programs:u,dispose:A}}function gy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function xy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function md(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function gd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,p,g,_,m){let d=s[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},s[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=_,d.group=m),e++,d}function a(f,h,p,g,_,m){const d=o(f,h,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function c(f,h,p,g,_,m){const d=o(f,h,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,h){t.length>1&&t.sort(f||xy),n.length>1&&n.sort(h||md),i.length>1&&i.sort(h||md)}function u(){for(let f=e,h=s.length;f<h;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function vy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new gd,s.set(n,[o])):i>=r.length?(o=new gd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function _y(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ct};break;case"SpotLight":t={position:new z,direction:new z,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function yy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let My=0;function by(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function wy(s){const e=new _y,t=yy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const i=new z,r=new ht,o=new ht;function a(l){let u=0,f=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,M=0,v=0,x=0,T=0,y=0,w=0;l.sort(by);for(let E=0,S=l.length;E<S;E++){const N=l[E],P=N.color,D=N.intensity,k=N.distance,G=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=P.r*D,f+=P.g*D,h+=P.b*D;else if(N.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(N.sh.coefficients[H],D);w++}else if(N.isDirectionalLight){const H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,q=t.get(N);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=N.shadow.matrix,M++}n.directional[p]=H,p++}else if(N.isSpotLight){const H=e.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(P).multiplyScalar(D),H.distance=k,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[_]=H;const K=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,K.updateMatrices(N),N.castShadow&&y++),n.spotLightMatrix[_]=K.matrix,N.castShadow){const q=t.get(N);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=G,x++}_++}else if(N.isRectAreaLight){const H=e.get(N);H.color.copy(P).multiplyScalar(D),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=H,m++}else if(N.isPointLight){const H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){const K=N.shadow,q=t.get(N);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,q.shadowCameraNear=K.camera.near,q.shadowCameraFar=K.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=N.shadow.matrix,v++}n.point[g]=H,g++}else if(N.isHemisphereLight){const H=e.get(N);H.skyColor.copy(N.color).multiplyScalar(D),H.groundColor.copy(N.groundColor).multiplyScalar(D),n.hemi[d]=H,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=tt.LTC_FLOAT_1,n.rectAreaLTC2=tt.LTC_FLOAT_2):(n.rectAreaLTC1=tt.LTC_HALF_1,n.rectAreaLTC2=tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==x||A.numSpotMaps!==T||A.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+T-y,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=w,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=x,A.numSpotMaps=T,A.numLightProbes=w,n.version=My++)}function c(l,u){let f=0,h=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const v=l[d];if(v.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(v.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function xd(s){const e=new wy(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Sy(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new xd(s),e.set(i,[a])):r>=o.length?(a=new xd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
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
}`;function Ay(s,e,t){let n=new zc;const i=new je,r=new je,o=new kt,a=new Sg({depthPacking:V0}),c=new Eg,l={},u=t.maxTextureSize,f={[is]:ei,[ei]:is,[xi]:xi},h=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Ey,fragmentShader:Ty}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Yt;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new st(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vd;let d=this.type;this.render=function(y,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const E=s.getRenderTarget(),S=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),P=s.state;P.setBlending(qs),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const D=d!==Ms&&this.type===Ms,k=d===Ms&&this.type!==Ms;for(let G=0,H=y.length;G<H;G++){const K=y[G],q=K.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const ne=q.getFrameExtents();if(i.multiply(ne),r.copy(q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ne.x),i.x=r.x*ne.x,q.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ne.y),i.y=r.y*ne.y,q.mapSize.y=r.y)),q.map===null||D===!0||k===!0){const he=this.type!==Ms?{minFilter:ti,magFilter:ti}:{};q.map!==null&&q.map.dispose(),q.map=new js(i.x,i.y,he),q.map.texture.name=K.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const ce=q.getViewportCount();for(let he=0;he<ce;he++){const Re=q.getViewport(he);o.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),P.viewport(o),q.updateMatrices(K,he),n=q.getFrustum(),x(w,A,q.camera,K,this.type)}q.isPointLightShadow!==!0&&this.type===Ms&&M(q,A),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(E,S,N)};function M(y,w){const A=e.update(_);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new js(i.x,i.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(w,null,A,h,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(w,null,A,p,_,null)}function v(y,w,A,E){let S=null;const N=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)S=N;else if(S=A.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const P=S.uuid,D=w.uuid;let k=l[P];k===void 0&&(k={},l[P]=k);let G=k[D];G===void 0&&(G=S.clone(),k[D]=G,w.addEventListener("dispose",T)),S=G}if(S.visible=w.visible,S.wireframe=w.wireframe,E===Ms?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:f[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=s.properties.get(S);P.light=A}return S}function x(y,w,A,E,S){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Ms)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);const D=e.update(y),k=y.material;if(Array.isArray(k)){const G=D.groups;for(let H=0,K=G.length;H<K;H++){const q=G[H],ne=k[q.materialIndex];if(ne&&ne.visible){const ce=v(y,ne,E,S);y.onBeforeShadow(s,y,w,A,D,ce,q),s.renderBufferDirect(A,null,D,ce,y,q),y.onAfterShadow(s,y,w,A,D,ce,q)}}}else if(k.visible){const G=v(y,k,E,S);y.onBeforeShadow(s,y,w,A,D,G,null),s.renderBufferDirect(A,null,D,G,y,null),y.onAfterShadow(s,y,w,A,D,G,null)}}const P=y.children;for(let D=0,k=P.length;D<k;D++)x(P[D],w,A,E,S)}function T(y){y.target.removeEventListener("dispose",T);for(const A in l){const E=l[A],S=y.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Ry={[Zl]:Jl,[Ql]:nu,[eu]:iu,[ao]:tu,[Jl]:Zl,[nu]:Ql,[iu]:eu,[tu]:ao};function Cy(s,e){function t(){let X=!1;const Le=new kt;let te=null;const Te=new kt(0,0,0,0);return{setMask:function(Ve){te!==Ve&&!X&&(s.colorMask(Ve,Ve,Ve,Ve),te=Ve)},setLocked:function(Ve){X=Ve},setClear:function(Ve,qe,rt,_t,Bt){Bt===!0&&(Ve*=_t,qe*=_t,rt*=_t),Le.set(Ve,qe,rt,_t),Te.equals(Le)===!1&&(s.clearColor(Ve,qe,rt,_t),Te.copy(Le))},reset:function(){X=!1,te=null,Te.set(-1,0,0,0)}}}function n(){let X=!1,Le=!1,te=null,Te=null,Ve=null;return{setReversed:function(qe){if(Le!==qe){const rt=e.get("EXT_clip_control");Le?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);const _t=Ve;Ve=null,this.setClear(_t)}Le=qe},getReversed:function(){return Le},setTest:function(qe){qe?C(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(qe){te!==qe&&!X&&(s.depthMask(qe),te=qe)},setFunc:function(qe){if(Le&&(qe=Ry[qe]),Te!==qe){switch(qe){case Zl:s.depthFunc(s.NEVER);break;case Jl:s.depthFunc(s.ALWAYS);break;case Ql:s.depthFunc(s.LESS);break;case ao:s.depthFunc(s.LEQUAL);break;case eu:s.depthFunc(s.EQUAL);break;case tu:s.depthFunc(s.GEQUAL);break;case nu:s.depthFunc(s.GREATER);break;case iu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=qe}},setLocked:function(qe){X=qe},setClear:function(qe){Ve!==qe&&(Le&&(qe=1-qe),s.clearDepth(qe),Ve=qe)},reset:function(){X=!1,te=null,Te=null,Ve=null,Le=!1}}}function i(){let X=!1,Le=null,te=null,Te=null,Ve=null,qe=null,rt=null,_t=null,Bt=null;return{setTest:function(Mt){X||(Mt?C(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(Mt){Le!==Mt&&!X&&(s.stencilMask(Mt),Le=Mt)},setFunc:function(Mt,vt,Lt){(te!==Mt||Te!==vt||Ve!==Lt)&&(s.stencilFunc(Mt,vt,Lt),te=Mt,Te=vt,Ve=Lt)},setOp:function(Mt,vt,Lt){(qe!==Mt||rt!==vt||_t!==Lt)&&(s.stencilOp(Mt,vt,Lt),qe=Mt,rt=vt,_t=Lt)},setLocked:function(Mt){X=Mt},setClear:function(Mt){Bt!==Mt&&(s.clearStencil(Mt),Bt=Mt)},reset:function(){X=!1,Le=null,te=null,Te=null,Ve=null,qe=null,rt=null,_t=null,Bt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,p=[],g=null,_=!1,m=null,d=null,M=null,v=null,x=null,T=null,y=null,w=new ct(0,0,0),A=0,E=!1,S=null,N=null,P=null,D=null,k=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,K=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=K>=2);let ne=null,ce={};const he=s.getParameter(s.SCISSOR_BOX),Re=s.getParameter(s.VIEWPORT),Ne=new kt().fromArray(he),re=new kt().fromArray(Re);function me(X,Le,te,Te){const Ve=new Uint8Array(4),qe=s.createTexture();s.bindTexture(X,qe),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let rt=0;rt<te;rt++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Le,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,Ve):s.texImage2D(Le+rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ve);return qe}const Q={};Q[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),C(s.DEPTH_TEST),o.setFunc(ao),le(!1),Pe(jf),C(s.CULL_FACE),O(qs);function C(X){u[X]!==!0&&(s.enable(X),u[X]=!0)}function ve(X){u[X]!==!1&&(s.disable(X),u[X]=!1)}function W(X,Le){return f[X]!==Le?(s.bindFramebuffer(X,Le),f[X]=Le,X===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Le),X===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Le),!0):!1}function De(X,Le){let te=p,Te=!1;if(X){te=h.get(Le),te===void 0&&(te=[],h.set(Le,te));const Ve=X.textures;if(te.length!==Ve.length||te[0]!==s.COLOR_ATTACHMENT0){for(let qe=0,rt=Ve.length;qe<rt;qe++)te[qe]=s.COLOR_ATTACHMENT0+qe;te.length=Ve.length,Te=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,Te=!0);Te&&s.drawBuffers(te)}function Oe(X){return g!==X?(s.useProgram(X),g=X,!0):!1}const L={[cr]:s.FUNC_ADD,[f0]:s.FUNC_SUBTRACT,[h0]:s.FUNC_REVERSE_SUBTRACT};L[d0]=s.MIN,L[p0]=s.MAX;const we={[m0]:s.ZERO,[g0]:s.ONE,[x0]:s.SRC_COLOR,[Kl]:s.SRC_ALPHA,[w0]:s.SRC_ALPHA_SATURATE,[M0]:s.DST_COLOR,[_0]:s.DST_ALPHA,[v0]:s.ONE_MINUS_SRC_COLOR,[$l]:s.ONE_MINUS_SRC_ALPHA,[b0]:s.ONE_MINUS_DST_COLOR,[y0]:s.ONE_MINUS_DST_ALPHA,[S0]:s.CONSTANT_COLOR,[E0]:s.ONE_MINUS_CONSTANT_COLOR,[T0]:s.CONSTANT_ALPHA,[A0]:s.ONE_MINUS_CONSTANT_ALPHA};function O(X,Le,te,Te,Ve,qe,rt,_t,Bt,Mt){if(X===qs){_===!0&&(ve(s.BLEND),_=!1);return}if(_===!1&&(C(s.BLEND),_=!0),X!==u0){if(X!==m||Mt!==E){if((d!==cr||x!==cr)&&(s.blendEquation(s.FUNC_ADD),d=cr,x=cr),Mt)switch(X){case to:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ma:s.blendFunc(s.ONE,s.ONE);break;case Kf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $f:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case to:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ma:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Kf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $f:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,v=null,T=null,y=null,w.set(0,0,0),A=0,m=X,E=Mt}return}Ve=Ve||Le,qe=qe||te,rt=rt||Te,(Le!==d||Ve!==x)&&(s.blendEquationSeparate(L[Le],L[Ve]),d=Le,x=Ve),(te!==M||Te!==v||qe!==T||rt!==y)&&(s.blendFuncSeparate(we[te],we[Te],we[qe],we[rt]),M=te,v=Te,T=qe,y=rt),(_t.equals(w)===!1||Bt!==A)&&(s.blendColor(_t.r,_t.g,_t.b,Bt),w.copy(_t),A=Bt),m=X,E=!1}function de(X,Le){X.side===xi?ve(s.CULL_FACE):C(s.CULL_FACE);let te=X.side===ei;Le&&(te=!te),le(te),X.blending===to&&X.transparent===!1?O(qs):O(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const Te=X.stencilWrite;a.setTest(Te),Te&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),He(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?C(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function le(X){S!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),S=X)}function Pe(X){X!==c0?(C(s.CULL_FACE),X!==N&&(X===jf?s.cullFace(s.BACK):X===l0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),N=X}function Me(X){X!==P&&(H&&s.lineWidth(X),P=X)}function He(X,Le,te){X?(C(s.POLYGON_OFFSET_FILL),(D!==Le||k!==te)&&(s.polygonOffset(Le,te),D=Le,k=te)):ve(s.POLYGON_OFFSET_FILL)}function ie(X){X?C(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function I(X){X===void 0&&(X=s.TEXTURE0+G-1),ne!==X&&(s.activeTexture(X),ne=X)}function R(X,Le,te){te===void 0&&(ne===null?te=s.TEXTURE0+G-1:te=ne);let Te=ce[te];Te===void 0&&(Te={type:void 0,texture:void 0},ce[te]=Te),(Te.type!==X||Te.texture!==Le)&&(ne!==te&&(s.activeTexture(te),ne=te),s.bindTexture(X,Le||Q[X]),Te.type=X,Te.texture=Le)}function $(){const X=ce[ne];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ue(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Y(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function B(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function J(X){Ne.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Ne.copy(X))}function ae(X){re.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),re.copy(X))}function Ce(X,Le){let te=l.get(Le);te===void 0&&(te=new WeakMap,l.set(Le,te));let Te=te.get(X);Te===void 0&&(Te=s.getUniformBlockIndex(Le,X.name),te.set(X,Te))}function Ue(X,Le){const Te=l.get(Le).get(X);c.get(Le)!==Te&&(s.uniformBlockBinding(Le,Te,X.__bindingPointIndex),c.set(Le,Te))}function Xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ne=null,ce={},f={},h=new WeakMap,p=[],g=null,_=!1,m=null,d=null,M=null,v=null,x=null,T=null,y=null,w=new ct(0,0,0),A=0,E=!1,S=null,N=null,P=null,D=null,k=null,Ne.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:C,disable:ve,bindFramebuffer:W,drawBuffers:De,useProgram:Oe,setBlending:O,setMaterial:de,setFlipSided:le,setCullFace:Pe,setLineWidth:Me,setPolygonOffset:He,setScissorTest:ie,activeTexture:I,bindTexture:R,unbindTexture:$,compressedTexImage2D:ue,compressedTexImage3D:Ee,texImage2D:ge,texImage3D:B,updateUBOMapping:Ce,uniformBlockBinding:Ue,texStorage2D:Fe,texStorage3D:Y,texSubImage2D:be,texSubImage3D:Be,compressedTexSubImage2D:ke,compressedTexSubImage3D:pe,scissor:J,viewport:ae,reset:Xe}}function Py(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return p?new OffscreenCanvas(I,R):_a("canvas")}function _(I,R,$){let ue=1;const Ee=ie(I);if((Ee.width>$||Ee.height>$)&&(ue=$/Math.max(Ee.width,Ee.height)),ue<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const be=Math.floor(ue*Ee.width),Be=Math.floor(ue*Ee.height);f===void 0&&(f=g(be,Be));const ke=R?g(be,Be):f;return ke.width=be,ke.height=Be,ke.getContext("2d").drawImage(I,0,0,be,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+be+"x"+Be+")."),ke}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){s.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(I,R,$,ue,Ee=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let be=R;if(R===s.RED&&($===s.FLOAT&&(be=s.R32F),$===s.HALF_FLOAT&&(be=s.R16F),$===s.UNSIGNED_BYTE&&(be=s.R8)),R===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(be=s.R8UI),$===s.UNSIGNED_SHORT&&(be=s.R16UI),$===s.UNSIGNED_INT&&(be=s.R32UI),$===s.BYTE&&(be=s.R8I),$===s.SHORT&&(be=s.R16I),$===s.INT&&(be=s.R32I)),R===s.RG&&($===s.FLOAT&&(be=s.RG32F),$===s.HALF_FLOAT&&(be=s.RG16F),$===s.UNSIGNED_BYTE&&(be=s.RG8)),R===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(be=s.RG8UI),$===s.UNSIGNED_SHORT&&(be=s.RG16UI),$===s.UNSIGNED_INT&&(be=s.RG32UI),$===s.BYTE&&(be=s.RG8I),$===s.SHORT&&(be=s.RG16I),$===s.INT&&(be=s.RG32I)),R===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(be=s.RGB8UI),$===s.UNSIGNED_SHORT&&(be=s.RGB16UI),$===s.UNSIGNED_INT&&(be=s.RGB32UI),$===s.BYTE&&(be=s.RGB8I),$===s.SHORT&&(be=s.RGB16I),$===s.INT&&(be=s.RGB32I)),R===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(be=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(be=s.RGBA16UI),$===s.UNSIGNED_INT&&(be=s.RGBA32UI),$===s.BYTE&&(be=s.RGBA8I),$===s.SHORT&&(be=s.RGBA16I),$===s.INT&&(be=s.RGBA32I)),R===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(be=s.RGB9_E5),R===s.RGBA){const Be=Ee?Dc:Ht.getTransfer(ue);$===s.FLOAT&&(be=s.RGBA32F),$===s.HALF_FLOAT&&(be=s.RGBA16F),$===s.UNSIGNED_BYTE&&(be=Be===Qt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(be=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(be=s.RGB5_A1)}return(be===s.R16F||be===s.R32F||be===s.RG16F||be===s.RG32F||be===s.RGBA16F||be===s.RGBA32F)&&e.get("EXT_color_buffer_float"),be}function x(I,R){let $;return I?R===null||R===dr||R===uo?$=s.DEPTH24_STENCIL8:R===qi?$=s.DEPTH32F_STENCIL8:R===ga&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===dr||R===uo?$=s.DEPTH_COMPONENT24:R===qi?$=s.DEPTH_COMPONENT32F:R===ga&&($=s.DEPTH_COMPONENT16),$}function T(I,R){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==ti&&I.minFilter!==ai?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function y(I){const R=I.target;R.removeEventListener("dispose",y),A(R),R.isVideoTexture&&u.delete(R)}function w(I){const R=I.target;R.removeEventListener("dispose",w),S(R)}function A(I){const R=n.get(I);if(R.__webglInit===void 0)return;const $=I.source,ue=h.get($);if(ue){const Ee=ue[R.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&E(I),Object.keys(ue).length===0&&h.delete($)}n.remove(I)}function E(I){const R=n.get(I);s.deleteTexture(R.__webglTexture);const $=I.source,ue=h.get($);delete ue[R.__cacheKey],o.memory.textures--}function S(I){const R=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(R.__webglFramebuffer[ue]))for(let Ee=0;Ee<R.__webglFramebuffer[ue].length;Ee++)s.deleteFramebuffer(R.__webglFramebuffer[ue][Ee]);else s.deleteFramebuffer(R.__webglFramebuffer[ue]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[ue])}else{if(Array.isArray(R.__webglFramebuffer))for(let ue=0;ue<R.__webglFramebuffer.length;ue++)s.deleteFramebuffer(R.__webglFramebuffer[ue]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ue=0;ue<R.__webglColorRenderbuffer.length;ue++)R.__webglColorRenderbuffer[ue]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[ue]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const $=I.textures;for(let ue=0,Ee=$.length;ue<Ee;ue++){const be=n.get($[ue]);be.__webglTexture&&(s.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove($[ue])}n.remove(I)}let N=0;function P(){N=0}function D(){const I=N;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),N+=1,I}function k(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function G(I,R){const $=n.get(I);if(I.isVideoTexture&&Me(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){const ue=I.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re($,I,R);return}}t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+R)}function H(I,R){const $=n.get(I);if(I.version>0&&$.__version!==I.version){re($,I,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+R)}function K(I,R){const $=n.get(I);if(I.version>0&&$.__version!==I.version){re($,I,R);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+R)}function q(I,R){const $=n.get(I);if(I.version>0&&$.__version!==I.version){me($,I,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+R)}const ne={[ss]:s.REPEAT,[Ws]:s.CLAMP_TO_EDGE,[Ic]:s.MIRRORED_REPEAT},ce={[ti]:s.NEAREST,[Xd]:s.NEAREST_MIPMAP_NEAREST,[oa]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[wc]:s.LINEAR_MIPMAP_NEAREST,[ws]:s.LINEAR_MIPMAP_LINEAR},he={[G0]:s.NEVER,[K0]:s.ALWAYS,[W0]:s.LESS,[ip]:s.LEQUAL,[X0]:s.EQUAL,[j0]:s.GEQUAL,[q0]:s.GREATER,[Y0]:s.NOTEQUAL};function Re(I,R){if(R.type===qi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ai||R.magFilter===wc||R.magFilter===oa||R.magFilter===ws||R.minFilter===ai||R.minFilter===wc||R.minFilter===oa||R.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ne[R.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ne[R.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ne[R.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ce[R.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ce[R.minFilter]),R.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,he[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ti||R.minFilter!==oa&&R.minFilter!==ws||R.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ne(I,R){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",y));const ue=R.source;let Ee=h.get(ue);Ee===void 0&&(Ee={},h.set(ue,Ee));const be=k(R);if(be!==I.__cacheKey){Ee[be]===void 0&&(Ee[be]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Ee[be].usedTimes++;const Be=Ee[I.__cacheKey];Be!==void 0&&(Ee[I.__cacheKey].usedTimes--,Be.usedTimes===0&&E(R)),I.__cacheKey=be,I.__webglTexture=Ee[be].texture}return $}function re(I,R,$){let ue=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ue=s.TEXTURE_3D);const Ee=Ne(I,R),be=R.source;t.bindTexture(ue,I.__webglTexture,s.TEXTURE0+$);const Be=n.get(be);if(be.version!==Be.__version||Ee===!0){t.activeTexture(s.TEXTURE0+$);const ke=Ht.getPrimaries(Ht.workingColorSpace),pe=R.colorSpace===Gs?null:Ht.getPrimaries(R.colorSpace),Fe=R.colorSpace===Gs||ke===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Y=_(R.image,!1,i.maxTextureSize);Y=He(R,Y);const ge=r.convert(R.format,R.colorSpace),B=r.convert(R.type);let J=v(R.internalFormat,ge,B,R.colorSpace,R.isVideoTexture);Re(ue,R);let ae;const Ce=R.mipmaps,Ue=R.isVideoTexture!==!0,Xe=Be.__version===void 0||Ee===!0,X=be.dataReady,Le=T(R,Y);if(R.isDepthTexture)J=x(R.format===fo,R.type),Xe&&(Ue?t.texStorage2D(s.TEXTURE_2D,1,J,Y.width,Y.height):t.texImage2D(s.TEXTURE_2D,0,J,Y.width,Y.height,0,ge,B,null));else if(R.isDataTexture)if(Ce.length>0){Ue&&Xe&&t.texStorage2D(s.TEXTURE_2D,Le,J,Ce[0].width,Ce[0].height);for(let te=0,Te=Ce.length;te<Te;te++)ae=Ce[te],Ue?X&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ae.width,ae.height,ge,B,ae.data):t.texImage2D(s.TEXTURE_2D,te,J,ae.width,ae.height,0,ge,B,ae.data);R.generateMipmaps=!1}else Ue?(Xe&&t.texStorage2D(s.TEXTURE_2D,Le,J,Y.width,Y.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Y.width,Y.height,ge,B,Y.data)):t.texImage2D(s.TEXTURE_2D,0,J,Y.width,Y.height,0,ge,B,Y.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ue&&Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,J,Ce[0].width,Ce[0].height,Y.depth);for(let te=0,Te=Ce.length;te<Te;te++)if(ae=Ce[te],R.format!==Pi)if(ge!==null)if(Ue){if(X)if(R.layerUpdates.size>0){const Ve=Yh(ae.width,ae.height,R.format,R.type);for(const qe of R.layerUpdates){const rt=ae.data.subarray(qe*Ve/ae.data.BYTES_PER_ELEMENT,(qe+1)*Ve/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,qe,ae.width,ae.height,1,ge,rt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,ae.width,ae.height,Y.depth,ge,ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,J,ae.width,ae.height,Y.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,ae.width,ae.height,Y.depth,ge,B,ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,J,ae.width,ae.height,Y.depth,0,ge,B,ae.data)}else{Ue&&Xe&&t.texStorage2D(s.TEXTURE_2D,Le,J,Ce[0].width,Ce[0].height);for(let te=0,Te=Ce.length;te<Te;te++)ae=Ce[te],R.format!==Pi?ge!==null?Ue?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,ae.width,ae.height,ge,ae.data):t.compressedTexImage2D(s.TEXTURE_2D,te,J,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?X&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ae.width,ae.height,ge,B,ae.data):t.texImage2D(s.TEXTURE_2D,te,J,ae.width,ae.height,0,ge,B,ae.data)}else if(R.isDataArrayTexture)if(Ue){if(Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,J,Y.width,Y.height,Y.depth),X)if(R.layerUpdates.size>0){const te=Yh(Y.width,Y.height,R.format,R.type);for(const Te of R.layerUpdates){const Ve=Y.data.subarray(Te*te/Y.data.BYTES_PER_ELEMENT,(Te+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Te,Y.width,Y.height,1,ge,B,Ve)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ge,B,Y.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,J,Y.width,Y.height,Y.depth,0,ge,B,Y.data);else if(R.isData3DTexture)Ue?(Xe&&t.texStorage3D(s.TEXTURE_3D,Le,J,Y.width,Y.height,Y.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ge,B,Y.data)):t.texImage3D(s.TEXTURE_3D,0,J,Y.width,Y.height,Y.depth,0,ge,B,Y.data);else if(R.isFramebufferTexture){if(Xe)if(Ue)t.texStorage2D(s.TEXTURE_2D,Le,J,Y.width,Y.height);else{let te=Y.width,Te=Y.height;for(let Ve=0;Ve<Le;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,J,te,Te,0,ge,B,null),te>>=1,Te>>=1}}else if(Ce.length>0){if(Ue&&Xe){const te=ie(Ce[0]);t.texStorage2D(s.TEXTURE_2D,Le,J,te.width,te.height)}for(let te=0,Te=Ce.length;te<Te;te++)ae=Ce[te],Ue?X&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ge,B,ae):t.texImage2D(s.TEXTURE_2D,te,J,ge,B,ae);R.generateMipmaps=!1}else if(Ue){if(Xe){const te=ie(Y);t.texStorage2D(s.TEXTURE_2D,Le,J,te.width,te.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,B,Y)}else t.texImage2D(s.TEXTURE_2D,0,J,ge,B,Y);m(R)&&d(ue),Be.__version=be.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function me(I,R,$){if(R.image.length!==6)return;const ue=Ne(I,R),Ee=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+$);const be=n.get(Ee);if(Ee.version!==be.__version||ue===!0){t.activeTexture(s.TEXTURE0+$);const Be=Ht.getPrimaries(Ht.workingColorSpace),ke=R.colorSpace===Gs?null:Ht.getPrimaries(R.colorSpace),pe=R.colorSpace===Gs||Be===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Fe=R.isCompressedTexture||R.image[0].isCompressedTexture,Y=R.image[0]&&R.image[0].isDataTexture,ge=[];for(let Te=0;Te<6;Te++)!Fe&&!Y?ge[Te]=_(R.image[Te],!0,i.maxCubemapSize):ge[Te]=Y?R.image[Te].image:R.image[Te],ge[Te]=He(R,ge[Te]);const B=ge[0],J=r.convert(R.format,R.colorSpace),ae=r.convert(R.type),Ce=v(R.internalFormat,J,ae,R.colorSpace),Ue=R.isVideoTexture!==!0,Xe=be.__version===void 0||ue===!0,X=Ee.dataReady;let Le=T(R,B);Re(s.TEXTURE_CUBE_MAP,R);let te;if(Fe){Ue&&Xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,Ce,B.width,B.height);for(let Te=0;Te<6;Te++){te=ge[Te].mipmaps;for(let Ve=0;Ve<te.length;Ve++){const qe=te[Ve];R.format!==Pi?J!==null?Ue?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ve,0,0,qe.width,qe.height,J,qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ve,Ce,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ve,0,0,qe.width,qe.height,J,ae,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ve,Ce,qe.width,qe.height,0,J,ae,qe.data)}}}else{if(te=R.mipmaps,Ue&&Xe){te.length>0&&Le++;const Te=ie(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,Ce,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Y){Ue?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ge[Te].width,ge[Te].height,J,ae,ge[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ce,ge[Te].width,ge[Te].height,0,J,ae,ge[Te].data);for(let Ve=0;Ve<te.length;Ve++){const rt=te[Ve].image[Te].image;Ue?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ve+1,0,0,rt.width,rt.height,J,ae,rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ve+1,Ce,rt.width,rt.height,0,J,ae,rt.data)}}else{Ue?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,J,ae,ge[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ce,J,ae,ge[Te]);for(let Ve=0;Ve<te.length;Ve++){const qe=te[Ve];Ue?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ve+1,0,0,J,ae,qe.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ve+1,Ce,J,ae,qe.image[Te])}}}m(R)&&d(s.TEXTURE_CUBE_MAP),be.__version=Ee.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Q(I,R,$,ue,Ee,be){const Be=r.convert($.format,$.colorSpace),ke=r.convert($.type),pe=v($.internalFormat,Be,ke,$.colorSpace),Fe=n.get(R),Y=n.get($);if(Y.__renderTarget=R,!Fe.__hasExternalTextures){const ge=Math.max(1,R.width>>be),B=Math.max(1,R.height>>be);Ee===s.TEXTURE_3D||Ee===s.TEXTURE_2D_ARRAY?t.texImage3D(Ee,be,pe,ge,B,R.depth,0,Be,ke,null):t.texImage2D(Ee,be,pe,ge,B,0,Be,ke,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Pe(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,Ee,Y.__webglTexture,0,le(R)):(Ee===s.TEXTURE_2D||Ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,Ee,Y.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function C(I,R,$){if(s.bindRenderbuffer(s.RENDERBUFFER,I),R.depthBuffer){const ue=R.depthTexture,Ee=ue&&ue.isDepthTexture?ue.type:null,be=x(R.stencilBuffer,Ee),Be=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ke=le(R);Pe(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke,be,R.width,R.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,be,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,be,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Be,s.RENDERBUFFER,I)}else{const ue=R.textures;for(let Ee=0;Ee<ue.length;Ee++){const be=ue[Ee],Be=r.convert(be.format,be.colorSpace),ke=r.convert(be.type),pe=v(be.internalFormat,Be,ke,be.colorSpace),Fe=le(R);$&&Pe(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,pe,R.width,R.height):Pe(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe,pe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,pe,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ue=n.get(R.depthTexture);ue.__renderTarget=R,(!ue.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),G(R.depthTexture,0);const Ee=ue.__webglTexture,be=le(R);if(R.depthTexture.format===no)Pe(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ee,0,be):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ee,0);else if(R.depthTexture.format===fo)Pe(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ee,0,be):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function W(I){const R=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const ue=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ue){const Ee=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ue.removeEventListener("dispose",Ee)};ue.addEventListener("dispose",Ee),R.__depthDisposeCallback=Ee}R.__boundDepthTexture=ue}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ve(R.__webglFramebuffer,I)}else if($){R.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ue]),R.__webglDepthbuffer[ue]===void 0)R.__webglDepthbuffer[ue]=s.createRenderbuffer(),C(R.__webglDepthbuffer[ue],I,!1);else{const Ee=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=R.__webglDepthbuffer[ue];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,be)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),C(R.__webglDepthbuffer,I,!1);else{const ue=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,Ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(I,R,$){const ue=n.get(I);R!==void 0&&Q(ue.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&W(I)}function Oe(I){const R=I.texture,$=n.get(I),ue=n.get(R);I.addEventListener("dispose",w);const Ee=I.textures,be=I.isWebGLCubeRenderTarget===!0,Be=Ee.length>1;if(Be||(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=R.version,o.memory.textures++),be){$.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[ke]=[];for(let pe=0;pe<R.mipmaps.length;pe++)$.__webglFramebuffer[ke][pe]=s.createFramebuffer()}else $.__webglFramebuffer[ke]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let ke=0;ke<R.mipmaps.length;ke++)$.__webglFramebuffer[ke]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Be)for(let ke=0,pe=Ee.length;ke<pe;ke++){const Fe=n.get(Ee[ke]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Pe(I)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ke=0;ke<Ee.length;ke++){const pe=Ee[ke];$.__webglColorRenderbuffer[ke]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[ke]);const Fe=r.convert(pe.format,pe.colorSpace),Y=r.convert(pe.type),ge=v(pe.internalFormat,Fe,Y,pe.colorSpace,I.isXRRenderTarget===!0),B=le(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,B,ge,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,$.__webglColorRenderbuffer[ke])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),C($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),Re(s.TEXTURE_CUBE_MAP,R);for(let ke=0;ke<6;ke++)if(R.mipmaps&&R.mipmaps.length>0)for(let pe=0;pe<R.mipmaps.length;pe++)Q($.__webglFramebuffer[ke][pe],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,pe);else Q($.__webglFramebuffer[ke],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);m(R)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let ke=0,pe=Ee.length;ke<pe;ke++){const Fe=Ee[ke],Y=n.get(Fe);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture),Re(s.TEXTURE_2D,Fe),Q($.__webglFramebuffer,I,Fe,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,0),m(Fe)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let ke=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ke=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ke,ue.__webglTexture),Re(ke,R),R.mipmaps&&R.mipmaps.length>0)for(let pe=0;pe<R.mipmaps.length;pe++)Q($.__webglFramebuffer[pe],I,R,s.COLOR_ATTACHMENT0,ke,pe);else Q($.__webglFramebuffer,I,R,s.COLOR_ATTACHMENT0,ke,0);m(R)&&d(ke),t.unbindTexture()}I.depthBuffer&&W(I)}function L(I){const R=I.textures;for(let $=0,ue=R.length;$<ue;$++){const Ee=R[$];if(m(Ee)){const be=M(I),Be=n.get(Ee).__webglTexture;t.bindTexture(be,Be),d(be),t.unbindTexture()}}}const we=[],O=[];function de(I){if(I.samples>0){if(Pe(I)===!1){const R=I.textures,$=I.width,ue=I.height;let Ee=s.COLOR_BUFFER_BIT;const be=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Be=n.get(I),ke=R.length>1;if(ke)for(let pe=0;pe<R.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let pe=0;pe<R.length;pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Ee|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Ee|=s.STENCIL_BUFFER_BIT)),ke){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Be.__webglColorRenderbuffer[pe]);const Fe=n.get(R[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Fe,0)}s.blitFramebuffer(0,0,$,ue,0,0,$,ue,Ee,s.NEAREST),c===!0&&(we.length=0,O.length=0,we.push(s.COLOR_ATTACHMENT0+pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(we.push(be),O.push(be),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ke)for(let pe=0;pe<R.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,Be.__webglColorRenderbuffer[pe]);const Fe=n.get(R[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const R=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function le(I){return Math.min(i.maxSamples,I.samples)}function Pe(I){const R=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Me(I){const R=o.render.frame;u.get(I)!==R&&(u.set(I,R),I.update())}function He(I,R){const $=I.colorSpace,ue=I.format,Ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==ni&&$!==Gs&&(Ht.getTransfer($)===Qt?(ue!==Pi||Ee!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=q,this.rebindTextures=De,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Pe}function Ly(s,e){function t(n,i=Gs){let r;const o=Ht.getTransfer(i);if(n===rs)return s.UNSIGNED_BYTE;if(n===Zu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ju)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return s.BYTE;if(n===Yd)return s.SHORT;if(n===ga)return s.UNSIGNED_SHORT;if(n===$u)return s.INT;if(n===dr)return s.UNSIGNED_INT;if(n===qi)return s.FLOAT;if(n===yo)return s.HALF_FLOAT;if(n===Kd)return s.ALPHA;if(n===$d)return s.RGB;if(n===Pi)return s.RGBA;if(n===Zd)return s.LUMINANCE;if(n===Jd)return s.LUMINANCE_ALPHA;if(n===no)return s.DEPTH_COMPONENT;if(n===fo)return s.DEPTH_STENCIL;if(n===kc)return s.RED;if(n===Qu)return s.RED_INTEGER;if(n===Qd)return s.RG;if(n===ef)return s.RG_INTEGER;if(n===tf)return s.RGBA_INTEGER;if(n===Sc||n===Ec||n===Tc||n===Ac)if(o===Qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ac)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===au||n===cu||n===lu||n===uu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fu||n===hu||n===du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fu||n===hu)return o===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===du)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pu||n===mu||n===gu||n===xu||n===vu||n===_u||n===yu||n===Mu||n===bu||n===wu||n===Su||n===Eu||n===Tu||n===Au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_u)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Su)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tu)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Au)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Ru||n===Cu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return o===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ru)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ep||n===Pu||n===Lu||n===Iu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Iu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===uo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Iy={type:"move"};class kl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iy)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`;class Uy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new gn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new En({vertexShader:Dy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fy extends Mo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,g=null;const _=new Uy,m=t.getContextAttributes();let d=null,M=null;const v=[],x=[],T=new je;let y=null;const w=new Un;w.viewport=new kt;const A=new Un;A.viewport=new kt;const E=[w,A],S=new qg;let N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let me=v[re];return me===void 0&&(me=new kl,v[re]=me),me.getTargetRaySpace()},this.getControllerGrip=function(re){let me=v[re];return me===void 0&&(me=new kl,v[re]=me),me.getGripSpace()},this.getHand=function(re){let me=v[re];return me===void 0&&(me=new kl,v[re]=me),me.getHandSpace()};function D(re){const me=x.indexOf(re.inputSource);if(me===-1)return;const Q=v[me];Q!==void 0&&(Q.update(re.inputSource,re.frame,l||o),Q.dispatchEvent({type:re.type,data:re.inputSource}))}function k(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",G);for(let re=0;re<v.length;re++){const me=x[re];me!==null&&(x[re]=null,v[re].disconnect(me))}N=null,P=null,_.reset(),e.setRenderTarget(d),p=null,h=null,f=null,i=null,M=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(re){if(i=re,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",k),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(T),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Q=null,C=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?fo:no,C=m.stencil?uo:dr);const W={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(W),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new js(h.textureWidth,h.textureHeight,{format:Pi,type:rs,depthTexture:new vp(h.textureWidth,h.textureHeight,C,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new js(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:rs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ne.setContext(i),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(re){for(let me=0;me<re.removed.length;me++){const Q=re.removed[me],C=x.indexOf(Q);C>=0&&(x[C]=null,v[C].disconnect(Q))}for(let me=0;me<re.added.length;me++){const Q=re.added[me];let C=x.indexOf(Q);if(C===-1){for(let W=0;W<v.length;W++)if(W>=x.length){x.push(Q),C=W;break}else if(x[W]===null){x[W]=Q,C=W;break}if(C===-1)break}const ve=v[C];ve&&ve.connect(Q)}}const H=new z,K=new z;function q(re,me,Q){H.setFromMatrixPosition(me.matrixWorld),K.setFromMatrixPosition(Q.matrixWorld);const C=H.distanceTo(K),ve=me.projectionMatrix.elements,W=Q.projectionMatrix.elements,De=ve[14]/(ve[10]-1),Oe=ve[14]/(ve[10]+1),L=(ve[9]+1)/ve[5],we=(ve[9]-1)/ve[5],O=(ve[8]-1)/ve[0],de=(W[8]+1)/W[0],le=De*O,Pe=De*de,Me=C/(-O+de),He=Me*-O;if(me.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(He),re.translateZ(Me),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),ve[10]===-1)re.projectionMatrix.copy(me.projectionMatrix),re.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const ie=De+Me,I=Oe+Me,R=le-He,$=Pe+(C-He),ue=L*Oe/I*ie,Ee=we*Oe/I*ie;re.projectionMatrix.makePerspective(R,$,ue,Ee,ie,I),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function ne(re,me){me===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(me.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(i===null)return;let me=re.near,Q=re.far;_.texture!==null&&(_.depthNear>0&&(me=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),S.near=A.near=w.near=me,S.far=A.far=w.far=Q,(N!==S.near||P!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),N=S.near,P=S.far),w.layers.mask=re.layers.mask|2,A.layers.mask=re.layers.mask|4,S.layers.mask=w.layers.mask|A.layers.mask;const C=re.parent,ve=S.cameras;ne(S,C);for(let W=0;W<ve.length;W++)ne(ve[W],C);ve.length===2?q(S,w,A):S.projectionMatrix.copy(w.projectionMatrix),ce(re,S,C)};function ce(re,me,Q){Q===null?re.matrix.copy(me.matrixWorld):(re.matrix.copy(Q.matrixWorld),re.matrix.invert(),re.matrix.multiply(me.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(me.projectionMatrix),re.projectionMatrixInverse.copy(me.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=ho*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(re){c=re,h!==null&&(h.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let he=null;function Re(re,me){if(u=me.getViewerPose(l||o),g=me,u!==null){const Q=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let C=!1;Q.length!==S.cameras.length&&(S.cameras.length=0,C=!0);for(let W=0;W<Q.length;W++){const De=Q[W];let Oe=null;if(p!==null)Oe=p.getViewport(De);else{const we=f.getViewSubImage(h,De);Oe=we.viewport,W===0&&(e.setRenderTargetTextures(M,we.colorTexture,h.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(M))}let L=E[W];L===void 0&&(L=new Un,L.layers.enable(W),L.viewport=new kt,E[W]=L),L.matrix.fromArray(De.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(De.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),W===0&&(S.matrix.copy(L.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),C===!0&&S.cameras.push(L)}const ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")){const W=f.getDepthInformation(Q[0]);W&&W.isValid&&W.texture&&_.init(e,W,i.renderState)}}for(let Q=0;Q<v.length;Q++){const C=x[Q],ve=v[Q];C!==null&&ve!==void 0&&ve.update(C,me,l||o)}he&&he(re,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}const Ne=new Cp;Ne.setAnimationLoop(Re),this.setAnimationLoop=function(re){he=re},this.dispose=function(){}}}const sr=new Yi,Oy=new ht;function ky(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,up(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,M,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,M,v):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ei&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ei&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=e.get(d),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,sr.copy(x),sr.x*=-1,sr.y*=-1,sr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(sr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ei&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zy(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const x=v.program;n.uniformBlockBinding(M,x)}function l(M,v){let x=i[M.id];x===void 0&&(g(M),x=u(M),i[M.id]=x,M.addEventListener("dispose",m));const T=v.program;n.updateUBOMapping(M,T);const y=e.render.frame;r[M.id]!==y&&(h(M),r[M.id]=y)}function u(M){const v=f();M.__bindingPointIndex=v;const x=s.createBuffer(),T=M.__size,y=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const v=i[M.id],x=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let y=0,w=x.length;y<w;y++){const A=Array.isArray(x[y])?x[y]:[x[y]];for(let E=0,S=A.length;E<S;E++){const N=A[E];if(p(N,y,E,T)===!0){const P=N.__offset,D=Array.isArray(N.value)?N.value:[N.value];let k=0;for(let G=0;G<D.length;G++){const H=D[G],K=_(H);typeof H=="number"||typeof H=="boolean"?(N.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,P+k,N.__data)):H.isMatrix3?(N.__data[0]=H.elements[0],N.__data[1]=H.elements[1],N.__data[2]=H.elements[2],N.__data[3]=0,N.__data[4]=H.elements[3],N.__data[5]=H.elements[4],N.__data[6]=H.elements[5],N.__data[7]=0,N.__data[8]=H.elements[6],N.__data[9]=H.elements[7],N.__data[10]=H.elements[8],N.__data[11]=0):(H.toArray(N.__data,k),k+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,v,x,T){const y=M.value,w=v+"_"+x;if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:T[w]=y.clone(),!0;{const A=T[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[w]=y,!0}else if(A.equals(y)===!1)return A.copy(y),!0}return!1}function g(M){const v=M.uniforms;let x=0;const T=16;for(let w=0,A=v.length;w<A;w++){const E=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,N=E.length;S<N;S++){const P=E[S],D=Array.isArray(P.value)?P.value:[P.value];for(let k=0,G=D.length;k<G;k++){const H=D[k],K=_(H),q=x%T,ne=q%K.boundary,ce=q+ne;x+=ne,ce!==0&&T-ce<K.storage&&(x+=T-ce),P.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=K.storage}}}const y=x%T;return y>0&&(x+=T-y),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function d(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}class By{constructor(e={}){const{canvas:t=dm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=Ys,this.toneMappingExposure=1;const x=this;let T=!1,y=0,w=0,A=null,E=-1,S=null;const N=new kt,P=new kt;let D=null;const k=new ct(0);let G=0,H=t.width,K=t.height,q=1,ne=null,ce=null;const he=new kt(0,0,H,K),Re=new kt(0,0,H,K);let Ne=!1;const re=new zc;let me=!1,Q=!1;this.transmissionResolutionScale=1;const C=new ht,ve=new ht,W=new z,De=new kt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let L=!1;function we(){return A===null?q:1}let O=n;function de(F,ee){return t.getContext(F,ee)}try{const F={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ku}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",qe,!1),O===null){const ee="webgl2";if(O=de(ee,F),O===null)throw de(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let le,Pe,Me,He,ie,I,R,$,ue,Ee,be,Be,ke,pe,Fe,Y,ge,B,J,ae,Ce,Ue,Xe,X;function Le(){le=new Kv(O),le.init(),Ue=new Ly(O,le),Pe=new Gv(O,le,e,Ue),Me=new Cy(O,le),Pe.reverseDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),He=new Jv(O),ie=new gy,I=new Py(O,le,Me,ie,Pe,Ue,He),R=new Xv(x),$=new jv(x),ue=new rx(O),Xe=new Vv(O,ue),Ee=new $v(O,ue,He,Xe),be=new e_(O,Ee,ue,He),J=new Qv(O,Pe,I),Y=new Wv(ie),Be=new my(x,R,$,le,Pe,Xe,Y),ke=new ky(x,ie),pe=new vy,Fe=new Sy(le),B=new Bv(x,R,$,Me,be,p,c),ge=new Ay(x,be,Pe),X=new zy(O,He,Pe,Me),ae=new Hv(O,le,He),Ce=new Zv(O,le,He),He.programs=Be.programs,x.capabilities=Pe,x.extensions=le,x.properties=ie,x.renderLists=pe,x.shadowMap=ge,x.state=Me,x.info=He}Le();const te=new Fy(x,O);this.xr=te,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const F=le.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=le.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(F){F!==void 0&&(q=F,this.setSize(H,K,!1))},this.getSize=function(F){return F.set(H,K)},this.setSize=function(F,ee,_e=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=F,K=ee,t.width=Math.floor(F*q),t.height=Math.floor(ee*q),_e===!0&&(t.style.width=F+"px",t.style.height=ee+"px"),this.setViewport(0,0,F,ee)},this.getDrawingBufferSize=function(F){return F.set(H*q,K*q).floor()},this.setDrawingBufferSize=function(F,ee,_e){H=F,K=ee,q=_e,t.width=Math.floor(F*_e),t.height=Math.floor(ee*_e),this.setViewport(0,0,F,ee)},this.getCurrentViewport=function(F){return F.copy(N)},this.getViewport=function(F){return F.copy(he)},this.setViewport=function(F,ee,_e,ye){F.isVector4?he.set(F.x,F.y,F.z,F.w):he.set(F,ee,_e,ye),Me.viewport(N.copy(he).multiplyScalar(q).round())},this.getScissor=function(F){return F.copy(Re)},this.setScissor=function(F,ee,_e,ye){F.isVector4?Re.set(F.x,F.y,F.z,F.w):Re.set(F,ee,_e,ye),Me.scissor(P.copy(Re).multiplyScalar(q).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(F){Me.setScissorTest(Ne=F)},this.setOpaqueSort=function(F){ne=F},this.setTransparentSort=function(F){ce=F},this.getClearColor=function(F){return F.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor.apply(B,arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha.apply(B,arguments)},this.clear=function(F=!0,ee=!0,_e=!0){let ye=0;if(F){let se=!1;if(A!==null){const ze=A.texture.format;se=ze===tf||ze===ef||ze===Qu}if(se){const ze=A.texture.type,Je=ze===rs||ze===dr||ze===ga||ze===uo||ze===Zu||ze===Ju,Qe=B.getClearColor(),nt=B.getClearAlpha(),gt=Qe.r,pt=Qe.g,lt=Qe.b;Je?(g[0]=gt,g[1]=pt,g[2]=lt,g[3]=nt,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=gt,_[1]=pt,_[2]=lt,_[3]=nt,O.clearBufferiv(O.COLOR,0,_))}else ye|=O.COLOR_BUFFER_BIT}ee&&(ye|=O.DEPTH_BUFFER_BIT),_e&&(ye|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),B.dispose(),pe.dispose(),Fe.dispose(),ie.dispose(),R.dispose(),$.dispose(),be.dispose(),Xe.dispose(),X.dispose(),Be.dispose(),te.dispose(),te.removeEventListener("sessionstart",ii),te.removeEventListener("sessionend",Ln),bn.stop()};function Te(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const F=He.autoReset,ee=ge.enabled,_e=ge.autoUpdate,ye=ge.needsUpdate,se=ge.type;Le(),He.autoReset=F,ge.enabled=ee,ge.autoUpdate=_e,ge.needsUpdate=ye,ge.type=se}function qe(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function rt(F){const ee=F.target;ee.removeEventListener("dispose",rt),_t(ee)}function _t(F){Bt(F),ie.remove(F)}function Bt(F){const ee=ie.get(F).programs;ee!==void 0&&(ee.forEach(function(_e){Be.releaseProgram(_e)}),F.isShaderMaterial&&Be.releaseShaderCache(F))}this.renderBufferDirect=function(F,ee,_e,ye,se,ze){ee===null&&(ee=Oe);const Je=se.isMesh&&se.matrixWorld.determinant()<0,Qe=Wn(F,ee,_e,ye,se);Me.setMaterial(ye,Je);let nt=_e.index,gt=1;if(ye.wireframe===!0){if(nt=Ee.getWireframeAttribute(_e),nt===void 0)return;gt=2}const pt=_e.drawRange,lt=_e.attributes.position;let Tt=pt.start*gt,Rt=(pt.start+pt.count)*gt;ze!==null&&(Tt=Math.max(Tt,ze.start*gt),Rt=Math.min(Rt,(ze.start+ze.count)*gt)),nt!==null?(Tt=Math.max(Tt,0),Rt=Math.min(Rt,nt.count)):lt!=null&&(Tt=Math.max(Tt,0),Rt=Math.min(Rt,lt.count));const nn=Rt-Tt;if(nn<0||nn===1/0)return;Xe.setup(se,ye,Qe,_e,nt);let Jt,Ct=ae;if(nt!==null&&(Jt=ue.get(nt),Ct=Ce,Ct.setIndex(Jt)),se.isMesh)ye.wireframe===!0?(Me.setLineWidth(ye.wireframeLinewidth*we()),Ct.setMode(O.LINES)):Ct.setMode(O.TRIANGLES);else if(se.isLine){let ut=ye.linewidth;ut===void 0&&(ut=1),Me.setLineWidth(ut*we()),se.isLineSegments?Ct.setMode(O.LINES):se.isLineLoop?Ct.setMode(O.LINE_LOOP):Ct.setMode(O.LINE_STRIP)}else se.isPoints?Ct.setMode(O.POINTS):se.isSprite&&Ct.setMode(O.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)Ct.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Ct.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{const ut=se._multiDrawStarts,vn=se._multiDrawCounts,Pt=se._multiDrawCount,en=nt?ue.get(nt).bytesPerElement:1,Mi=ie.get(ye).currentProgram.getUniforms();for(let fe=0;fe<Pt;fe++)Mi.setValue(O,"_gl_DrawID",fe),Ct.render(ut[fe]/en,vn[fe])}else if(se.isInstancedMesh)Ct.renderInstances(Tt,nn,se.count);else if(_e.isInstancedBufferGeometry){const ut=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,vn=Math.min(_e.instanceCount,ut);Ct.renderInstances(Tt,nn,vn)}else Ct.render(Tt,nn)};function Mt(F,ee,_e){F.transparent===!0&&F.side===xi&&F.forceSinglePass===!1?(F.side=ei,F.needsUpdate=!0,cn(F,ee,_e),F.side=is,F.needsUpdate=!0,cn(F,ee,_e),F.side=xi):cn(F,ee,_e)}this.compile=function(F,ee,_e=null){_e===null&&(_e=F),d=Fe.get(_e),d.init(ee),v.push(d),_e.traverseVisible(function(se){se.isLight&&se.layers.test(ee.layers)&&(d.pushLight(se),se.castShadow&&d.pushShadow(se))}),F!==_e&&F.traverseVisible(function(se){se.isLight&&se.layers.test(ee.layers)&&(d.pushLight(se),se.castShadow&&d.pushShadow(se))}),d.setupLights();const ye=new Set;return F.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;const ze=se.material;if(ze)if(Array.isArray(ze))for(let Je=0;Je<ze.length;Je++){const Qe=ze[Je];Mt(Qe,_e,se),ye.add(Qe)}else Mt(ze,_e,se),ye.add(ze)}),v.pop(),d=null,ye},this.compileAsync=function(F,ee,_e=null){const ye=this.compile(F,ee,_e);return new Promise(se=>{function ze(){if(ye.forEach(function(Je){ie.get(Je).currentProgram.isReady()&&ye.delete(Je)}),ye.size===0){se(F);return}setTimeout(ze,10)}le.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let vt=null;function Lt(F){vt&&vt(F)}function ii(){bn.stop()}function Ln(){bn.start()}const bn=new Cp;bn.setAnimationLoop(Lt),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(F){vt=F,te.setAnimationLoop(F),F===null?bn.stop():bn.start()},te.addEventListener("sessionstart",ii),te.addEventListener("sessionend",Ln),this.render=function(F,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(ee),ee=te.getCamera()),F.isScene===!0&&F.onBeforeRender(x,F,ee,A),d=Fe.get(F,v.length),d.init(ee),v.push(d),ve.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),re.setFromProjectionMatrix(ve),Q=this.localClippingEnabled,me=Y.init(this.clippingPlanes,Q),m=pe.get(F,M.length),m.init(),M.push(m),te.enabled===!0&&te.isPresenting===!0){const ze=x.xr.getDepthSensingMesh();ze!==null&&si(ze,ee,-1/0,x.sortObjects)}si(F,ee,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,ce),L=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,L&&B.addToRenderList(m,F),this.info.render.frame++,me===!0&&Y.beginShadows();const _e=d.state.shadowsArray;ge.render(_e,F,ee),me===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();const ye=m.opaque,se=m.transmissive;if(d.setupLights(),ee.isArrayCamera){const ze=ee.cameras;if(se.length>0)for(let Je=0,Qe=ze.length;Je<Qe;Je++){const nt=ze[Je];_i(ye,se,F,nt)}L&&B.render(F);for(let Je=0,Qe=ze.length;Je<Qe;Je++){const nt=ze[Je];tn(m,F,nt,nt.viewport)}}else se.length>0&&_i(ye,se,F,ee),L&&B.render(F),tn(m,F,ee);A!==null&&w===0&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),F.isScene===!0&&F.onAfterRender(x,F,ee),Xe.resetDefaultState(),E=-1,S=null,v.pop(),v.length>0?(d=v[v.length-1],me===!0&&Y.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function si(F,ee,_e,ye){if(F.visible===!1)return;if(F.layers.test(ee.layers)){if(F.isGroup)_e=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ee);else if(F.isLight)d.pushLight(F),F.castShadow&&d.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||re.intersectsSprite(F)){ye&&De.setFromMatrixPosition(F.matrixWorld).applyMatrix4(ve);const Je=be.update(F),Qe=F.material;Qe.visible&&m.push(F,Je,Qe,_e,De.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||re.intersectsObject(F))){const Je=be.update(F),Qe=F.material;if(ye&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),De.copy(F.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),De.copy(Je.boundingSphere.center)),De.applyMatrix4(F.matrixWorld).applyMatrix4(ve)),Array.isArray(Qe)){const nt=Je.groups;for(let gt=0,pt=nt.length;gt<pt;gt++){const lt=nt[gt],Tt=Qe[lt.materialIndex];Tt&&Tt.visible&&m.push(F,Je,Tt,_e,De.z,lt)}}else Qe.visible&&m.push(F,Je,Qe,_e,De.z,null)}}const ze=F.children;for(let Je=0,Qe=ze.length;Je<Qe;Je++)si(ze[Je],ee,_e,ye)}function tn(F,ee,_e,ye){const se=F.opaque,ze=F.transmissive,Je=F.transparent;d.setupLightsView(_e),me===!0&&Y.setGlobalState(x.clippingPlanes,_e),ye&&Me.viewport(N.copy(ye)),se.length>0&&Zt(se,ee,_e),ze.length>0&&Zt(ze,ee,_e),Je.length>0&&Zt(Je,ee,_e),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function _i(F,ee,_e,ye){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ye.id]===void 0&&(d.state.transmissionRenderTarget[ye.id]=new js(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?yo:rs,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));const ze=d.state.transmissionRenderTarget[ye.id],Je=ye.viewport||N;ze.setSize(Je.z*x.transmissionResolutionScale,Je.w*x.transmissionResolutionScale);const Qe=x.getRenderTarget();x.setRenderTarget(ze),x.getClearColor(k),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),L&&B.render(_e);const nt=x.toneMapping;x.toneMapping=Ys;const gt=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),d.setupLightsView(ye),me===!0&&Y.setGlobalState(x.clippingPlanes,ye),Zt(F,_e,ye),I.updateMultisampleRenderTarget(ze),I.updateRenderTargetMipmap(ze),le.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let lt=0,Tt=ee.length;lt<Tt;lt++){const Rt=ee[lt],nn=Rt.object,Jt=Rt.geometry,Ct=Rt.material,ut=Rt.group;if(Ct.side===xi&&nn.layers.test(ye.layers)){const vn=Ct.side;Ct.side=ei,Ct.needsUpdate=!0,an(nn,_e,ye,Jt,Ct,ut),Ct.side=vn,Ct.needsUpdate=!0,pt=!0}}pt===!0&&(I.updateMultisampleRenderTarget(ze),I.updateRenderTargetMipmap(ze))}x.setRenderTarget(Qe),x.setClearColor(k,G),gt!==void 0&&(ye.viewport=gt),x.toneMapping=nt}function Zt(F,ee,_e){const ye=ee.isScene===!0?ee.overrideMaterial:null;for(let se=0,ze=F.length;se<ze;se++){const Je=F[se],Qe=Je.object,nt=Je.geometry,gt=ye===null?Je.material:ye,pt=Je.group;Qe.layers.test(_e.layers)&&an(Qe,ee,_e,nt,gt,pt)}}function an(F,ee,_e,ye,se,ze){F.onBeforeRender(x,ee,_e,ye,se,ze),F.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),se.onBeforeRender(x,ee,_e,ye,F,ze),se.transparent===!0&&se.side===xi&&se.forceSinglePass===!1?(se.side=ei,se.needsUpdate=!0,x.renderBufferDirect(_e,ee,ye,se,F,ze),se.side=is,se.needsUpdate=!0,x.renderBufferDirect(_e,ee,ye,se,F,ze),se.side=xi):x.renderBufferDirect(_e,ee,ye,se,F,ze),F.onAfterRender(x,ee,_e,ye,se,ze)}function cn(F,ee,_e){ee.isScene!==!0&&(ee=Oe);const ye=ie.get(F),se=d.state.lights,ze=d.state.shadowsArray,Je=se.state.version,Qe=Be.getParameters(F,se.state,ze,ee,_e),nt=Be.getProgramCacheKey(Qe);let gt=ye.programs;ye.environment=F.isMeshStandardMaterial?ee.environment:null,ye.fog=ee.fog,ye.envMap=(F.isMeshStandardMaterial?$:R).get(F.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&F.envMap===null?ee.environmentRotation:F.envMapRotation,gt===void 0&&(F.addEventListener("dispose",rt),gt=new Map,ye.programs=gt);let pt=gt.get(nt);if(pt!==void 0){if(ye.currentProgram===pt&&ye.lightsStateVersion===Je)return Ui(F,Qe),pt}else Qe.uniforms=Be.getUniforms(F),F.onBeforeCompile(Qe,x),pt=Be.acquireProgram(Qe,nt),gt.set(nt,pt),ye.uniforms=Qe.uniforms;const lt=ye.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(lt.clippingPlanes=Y.uniform),Ui(F,Qe),ye.needsLights=li(F),ye.lightsStateVersion=Je,ye.needsLights&&(lt.ambientLightColor.value=se.state.ambient,lt.lightProbe.value=se.state.probe,lt.directionalLights.value=se.state.directional,lt.directionalLightShadows.value=se.state.directionalShadow,lt.spotLights.value=se.state.spot,lt.spotLightShadows.value=se.state.spotShadow,lt.rectAreaLights.value=se.state.rectArea,lt.ltc_1.value=se.state.rectAreaLTC1,lt.ltc_2.value=se.state.rectAreaLTC2,lt.pointLights.value=se.state.point,lt.pointLightShadows.value=se.state.pointShadow,lt.hemisphereLights.value=se.state.hemi,lt.directionalShadowMap.value=se.state.directionalShadowMap,lt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,lt.spotShadowMap.value=se.state.spotShadowMap,lt.spotLightMatrix.value=se.state.spotLightMatrix,lt.spotLightMap.value=se.state.spotLightMap,lt.pointShadowMap.value=se.state.pointShadowMap,lt.pointShadowMatrix.value=se.state.pointShadowMatrix),ye.currentProgram=pt,ye.uniformsList=null,pt}function ln(F){if(F.uniformsList===null){const ee=F.currentProgram.getUniforms();F.uniformsList=Cc.seqWithValue(ee.seq,F.uniforms)}return F.uniformsList}function Ui(F,ee){const _e=ie.get(F);_e.outputColorSpace=ee.outputColorSpace,_e.batching=ee.batching,_e.batchingColor=ee.batchingColor,_e.instancing=ee.instancing,_e.instancingColor=ee.instancingColor,_e.instancingMorph=ee.instancingMorph,_e.skinning=ee.skinning,_e.morphTargets=ee.morphTargets,_e.morphNormals=ee.morphNormals,_e.morphColors=ee.morphColors,_e.morphTargetsCount=ee.morphTargetsCount,_e.numClippingPlanes=ee.numClippingPlanes,_e.numIntersection=ee.numClipIntersection,_e.vertexAlphas=ee.vertexAlphas,_e.vertexTangents=ee.vertexTangents,_e.toneMapping=ee.toneMapping}function Wn(F,ee,_e,ye,se){ee.isScene!==!0&&(ee=Oe),I.resetTextureUnits();const ze=ee.fog,Je=ye.isMeshStandardMaterial?ee.environment:null,Qe=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ni,nt=(ye.isMeshStandardMaterial?$:R).get(ye.envMap||Je),gt=ye.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,pt=!!_e.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),lt=!!_e.morphAttributes.position,Tt=!!_e.morphAttributes.normal,Rt=!!_e.morphAttributes.color;let nn=Ys;ye.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(nn=x.toneMapping);const Jt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,Ct=Jt!==void 0?Jt.length:0,ut=ie.get(ye),vn=d.state.lights;if(me===!0&&(Q===!0||F!==S)){const at=F===S&&ye.id===E;Y.setState(ye,F,at)}let Pt=!1;ye.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==vn.state.version||ut.outputColorSpace!==Qe||se.isBatchedMesh&&ut.batching===!1||!se.isBatchedMesh&&ut.batching===!0||se.isBatchedMesh&&ut.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&ut.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&ut.instancing===!1||!se.isInstancedMesh&&ut.instancing===!0||se.isSkinnedMesh&&ut.skinning===!1||!se.isSkinnedMesh&&ut.skinning===!0||se.isInstancedMesh&&ut.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&ut.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&ut.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&ut.instancingMorph===!1&&se.morphTexture!==null||ut.envMap!==nt||ye.fog===!0&&ut.fog!==ze||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==Y.numPlanes||ut.numIntersection!==Y.numIntersection)||ut.vertexAlphas!==gt||ut.vertexTangents!==pt||ut.morphTargets!==lt||ut.morphNormals!==Tt||ut.morphColors!==Rt||ut.toneMapping!==nn||ut.morphTargetsCount!==Ct)&&(Pt=!0):(Pt=!0,ut.__version=ye.version);let en=ut.currentProgram;Pt===!0&&(en=cn(ye,ee,se));let Mi=!1,fe=!1,Ie=!1;const Ze=en.getUniforms(),et=ut.uniforms;if(Me.useProgram(en.program)&&(Mi=!0,fe=!0,Ie=!0),ye.id!==E&&(E=ye.id,fe=!0),Mi||S!==F){Me.buffers.depth.getReversed()?(C.copy(F.projectionMatrix),mm(C),gm(C),Ze.setValue(O,"projectionMatrix",C)):Ze.setValue(O,"projectionMatrix",F.projectionMatrix),Ze.setValue(O,"viewMatrix",F.matrixWorldInverse);const dt=Ze.map.cameraPosition;dt!==void 0&&dt.setValue(O,W.setFromMatrixPosition(F.matrixWorld)),Pe.logarithmicDepthBuffer&&Ze.setValue(O,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&Ze.setValue(O,"isOrthographic",F.isOrthographicCamera===!0),S!==F&&(S=F,fe=!0,Ie=!0)}if(se.isSkinnedMesh){Ze.setOptional(O,se,"bindMatrix"),Ze.setOptional(O,se,"bindMatrixInverse");const at=se.skeleton;at&&(at.boneTexture===null&&at.computeBoneTexture(),Ze.setValue(O,"boneTexture",at.boneTexture,I))}se.isBatchedMesh&&(Ze.setOptional(O,se,"batchingTexture"),Ze.setValue(O,"batchingTexture",se._matricesTexture,I),Ze.setOptional(O,se,"batchingIdTexture"),Ze.setValue(O,"batchingIdTexture",se._indirectTexture,I),Ze.setOptional(O,se,"batchingColorTexture"),se._colorsTexture!==null&&Ze.setValue(O,"batchingColorTexture",se._colorsTexture,I));const it=_e.morphAttributes;if((it.position!==void 0||it.normal!==void 0||it.color!==void 0)&&J.update(se,_e,en),(fe||ut.receiveShadow!==se.receiveShadow)&&(ut.receiveShadow=se.receiveShadow,Ze.setValue(O,"receiveShadow",se.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(et.envMap.value=nt,et.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&ee.environment!==null&&(et.envMapIntensity.value=ee.environmentIntensity),fe&&(Ze.setValue(O,"toneMappingExposure",x.toneMappingExposure),ut.needsLights&&ci(et,Ie),ze&&ye.fog===!0&&ke.refreshFogUniforms(et,ze),ke.refreshMaterialUniforms(et,ye,q,K,d.state.transmissionRenderTarget[F.id]),Cc.upload(O,ln(ut),et,I)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Cc.upload(O,ln(ut),et,I),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&Ze.setValue(O,"center",se.center),Ze.setValue(O,"modelViewMatrix",se.modelViewMatrix),Ze.setValue(O,"normalMatrix",se.normalMatrix),Ze.setValue(O,"modelMatrix",se.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){const at=ye.uniformsGroups;for(let dt=0,Ft=at.length;dt<Ft;dt++){const sn=at[dt];X.update(sn,en),X.bind(sn,en)}}return en}function ci(F,ee){F.ambientLightColor.needsUpdate=ee,F.lightProbe.needsUpdate=ee,F.directionalLights.needsUpdate=ee,F.directionalLightShadows.needsUpdate=ee,F.pointLights.needsUpdate=ee,F.pointLightShadows.needsUpdate=ee,F.spotLights.needsUpdate=ee,F.spotLightShadows.needsUpdate=ee,F.rectAreaLights.needsUpdate=ee,F.hemisphereLights.needsUpdate=ee}function li(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(F,ee,_e){ie.get(F.texture).__webglTexture=ee,ie.get(F.depthTexture).__webglTexture=_e;const ye=ie.get(F);ye.__hasExternalTextures=!0,ye.__autoAllocateDepthBuffer=_e===void 0,ye.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ye.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,ee){const _e=ie.get(F);_e.__webglFramebuffer=ee,_e.__useDefaultFramebuffer=ee===void 0};const xn=O.createFramebuffer();this.setRenderTarget=function(F,ee=0,_e=0){A=F,y=ee,w=_e;let ye=!0,se=null,ze=!1,Je=!1;if(F){const nt=ie.get(F);if(nt.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(O.FRAMEBUFFER,null),ye=!1;else if(nt.__webglFramebuffer===void 0)I.setupRenderTarget(F);else if(nt.__hasExternalTextures)I.rebindTextures(F,ie.get(F.texture).__webglTexture,ie.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const lt=F.depthTexture;if(nt.__boundDepthTexture!==lt){if(lt!==null&&ie.has(lt)&&(F.width!==lt.image.width||F.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(F)}}const gt=F.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(Je=!0);const pt=ie.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(pt[ee])?se=pt[ee][_e]:se=pt[ee],ze=!0):F.samples>0&&I.useMultisampledRTT(F)===!1?se=ie.get(F).__webglMultisampledFramebuffer:Array.isArray(pt)?se=pt[_e]:se=pt,N.copy(F.viewport),P.copy(F.scissor),D=F.scissorTest}else N.copy(he).multiplyScalar(q).floor(),P.copy(Re).multiplyScalar(q).floor(),D=Ne;if(_e!==0&&(se=xn),Me.bindFramebuffer(O.FRAMEBUFFER,se)&&ye&&Me.drawBuffers(F,se),Me.viewport(N),Me.scissor(P),Me.setScissorTest(D),ze){const nt=ie.get(F.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+ee,nt.__webglTexture,_e)}else if(Je){const nt=ie.get(F.texture),gt=ee;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,nt.__webglTexture,_e,gt)}else if(F!==null&&_e!==0){const nt=ie.get(F.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nt.__webglTexture,_e)}E=-1},this.readRenderTargetPixels=function(F,ee,_e,ye,se,ze,Je){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=ie.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Je!==void 0&&(Qe=Qe[Je]),Qe){Me.bindFramebuffer(O.FRAMEBUFFER,Qe);try{const nt=F.texture,gt=nt.format,pt=nt.type;if(!Pe.textureFormatReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=F.width-ye&&_e>=0&&_e<=F.height-se&&O.readPixels(ee,_e,ye,se,Ue.convert(gt),Ue.convert(pt),ze)}finally{const nt=A!==null?ie.get(A).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(F,ee,_e,ye,se,ze,Je){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=ie.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Je!==void 0&&(Qe=Qe[Je]),Qe){const nt=F.texture,gt=nt.format,pt=nt.type;if(!Pe.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=F.width-ye&&_e>=0&&_e<=F.height-se){Me.bindFramebuffer(O.FRAMEBUFFER,Qe);const lt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.bufferData(O.PIXEL_PACK_BUFFER,ze.byteLength,O.STREAM_READ),O.readPixels(ee,_e,ye,se,Ue.convert(gt),Ue.convert(pt),0);const Tt=A!==null?ie.get(A).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,Tt);const Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await pm(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ze),O.deleteBuffer(lt),O.deleteSync(Rt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,ee=null,_e=0){F.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,F=arguments[1]);const ye=Math.pow(2,-_e),se=Math.floor(F.image.width*ye),ze=Math.floor(F.image.height*ye),Je=ee!==null?ee.x:0,Qe=ee!==null?ee.y:0;I.setTexture2D(F,0),O.copyTexSubImage2D(O.TEXTURE_2D,_e,0,0,Je,Qe,se,ze),Me.unbindTexture()};const yi=O.createFramebuffer(),Tn=O.createFramebuffer();this.copyTextureToTexture=function(F,ee,_e=null,ye=null,se=0,ze=null){F.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),ye=arguments[0]||null,F=arguments[1],ee=arguments[2],ze=arguments[3]||0,_e=null),ze===null&&(se!==0?($r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ze=se,se=0):ze=0);let Je,Qe,nt,gt,pt,lt,Tt,Rt,nn;const Jt=F.isCompressedTexture?F.mipmaps[ze]:F.image;if(_e!==null)Je=_e.max.x-_e.min.x,Qe=_e.max.y-_e.min.y,nt=_e.isBox3?_e.max.z-_e.min.z:1,gt=_e.min.x,pt=_e.min.y,lt=_e.isBox3?_e.min.z:0;else{const it=Math.pow(2,-se);Je=Math.floor(Jt.width*it),Qe=Math.floor(Jt.height*it),F.isDataArrayTexture?nt=Jt.depth:F.isData3DTexture?nt=Math.floor(Jt.depth*it):nt=1,gt=0,pt=0,lt=0}ye!==null?(Tt=ye.x,Rt=ye.y,nn=ye.z):(Tt=0,Rt=0,nn=0);const Ct=Ue.convert(ee.format),ut=Ue.convert(ee.type);let vn;ee.isData3DTexture?(I.setTexture3D(ee,0),vn=O.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(I.setTexture2DArray(ee,0),vn=O.TEXTURE_2D_ARRAY):(I.setTexture2D(ee,0),vn=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,ee.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,ee.unpackAlignment);const Pt=O.getParameter(O.UNPACK_ROW_LENGTH),en=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Mi=O.getParameter(O.UNPACK_SKIP_PIXELS),fe=O.getParameter(O.UNPACK_SKIP_ROWS),Ie=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Jt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Jt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,gt),O.pixelStorei(O.UNPACK_SKIP_ROWS,pt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,lt);const Ze=F.isDataArrayTexture||F.isData3DTexture,et=ee.isDataArrayTexture||ee.isData3DTexture;if(F.isDepthTexture){const it=ie.get(F),at=ie.get(ee),dt=ie.get(it.__renderTarget),Ft=ie.get(at.__renderTarget);Me.bindFramebuffer(O.READ_FRAMEBUFFER,dt.__webglFramebuffer),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let sn=0;sn<nt;sn++)Ze&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.get(F).__webglTexture,se,lt+sn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.get(ee).__webglTexture,ze,nn+sn)),O.blitFramebuffer(gt,pt,Je,Qe,Tt,Rt,Je,Qe,O.DEPTH_BUFFER_BIT,O.NEAREST);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(se!==0||F.isRenderTargetTexture||ie.has(F)){const it=ie.get(F),at=ie.get(ee);Me.bindFramebuffer(O.READ_FRAMEBUFFER,yi),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Tn);for(let dt=0;dt<nt;dt++)Ze?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,it.__webglTexture,se,lt+dt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,it.__webglTexture,se),et?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,at.__webglTexture,ze,nn+dt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,at.__webglTexture,ze),se!==0?O.blitFramebuffer(gt,pt,Je,Qe,Tt,Rt,Je,Qe,O.COLOR_BUFFER_BIT,O.NEAREST):et?O.copyTexSubImage3D(vn,ze,Tt,Rt,nn+dt,gt,pt,Je,Qe):O.copyTexSubImage2D(vn,ze,Tt,Rt,gt,pt,Je,Qe);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else et?F.isDataTexture||F.isData3DTexture?O.texSubImage3D(vn,ze,Tt,Rt,nn,Je,Qe,nt,Ct,ut,Jt.data):ee.isCompressedArrayTexture?O.compressedTexSubImage3D(vn,ze,Tt,Rt,nn,Je,Qe,nt,Ct,Jt.data):O.texSubImage3D(vn,ze,Tt,Rt,nn,Je,Qe,nt,Ct,ut,Jt):F.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ze,Tt,Rt,Je,Qe,Ct,ut,Jt.data):F.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ze,Tt,Rt,Jt.width,Jt.height,Ct,Jt.data):O.texSubImage2D(O.TEXTURE_2D,ze,Tt,Rt,Je,Qe,Ct,ut,Jt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Pt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,en),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Mi),O.pixelStorei(O.UNPACK_SKIP_ROWS,fe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ie),ze===0&&ee.generateMipmaps&&O.generateMipmap(vn),Me.unbindTexture()},this.copyTextureToTexture3D=function(F,ee,_e=null,ye=null,se=0){return F.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),_e=arguments[0]||null,ye=arguments[1]||null,F=arguments[2],ee=arguments[3],se=arguments[4]||0),$r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,ee,_e,ye,se)},this.initRenderTarget=function(F){ie.get(F).__webglFramebuffer===void 0&&I.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?I.setTextureCube(F,0):F.isData3DTexture?I.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?I.setTexture2DArray(F,0):I.setTexture2D(F,0),Me.unbindTexture()},this.resetState=function(){y=0,w=0,A=null,Me.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=m=>{let d;const M=v=>{const x=v.context;if(d||x.state==="closed"||!x.createScriptProcessor)return;const T=x.createScriptProcessor(2048,2,2);T.onaudioprocess=({inputBuffer:y})=>{const w=y.getChannelData(0),A=y.getChannelData(1),E=new Float32Array(w.length*2);for(let S=0;S<w.length;++S)E[2*S]=w[S],E[2*S+1]=A[S];m(y.sampleRate,E.buffer)},v.connect(T),c.call(T,x.destination),d=()=>{T.onaudioprocess=null,v.disconnect(T),T.disconnect()}};o=M;for(const v of r)M(v);return()=>{o===M&&(o=void 0),d?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:m,disconnect:d}=a;a.connect=function(M,...v){const x=this.context;if(M!==x.destination)return m.call(this,M,...v);let T=i.get(x);if(!T){try{T=x.createGain(),T.gain.value=n(),m.call(T,M)}catch{return m.call(this,M,...v)}i.set(x,T),r.add(T),o?.(T)}return m.call(this,T,...v),M},a.disconnect=function(...M){const v=i.get(this.context);if(!v||M[0]!==this.context.destination)return d.apply(this,M);try{d.call(this,v,...M.slice(1))}catch(x){if(x.name!=="InvalidAccessError")throw x;return d.apply(this,M)}try{return d.apply(this,M)}catch(x){if(x.name!=="InvalidAccessError")throw x}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let h;if(l){let M=function(T){let y=u.get(T);return y||(y={volume:m.get.call(T),muted:d.get.call(T)},u.set(T,y),f.add(new WeakRef(T))),y},v=function(T){const y=M(T),w=n(),A=y.volume*w,E=y.muted||w===0;m.get.call(T)!==A&&m.set.call(T,A),d.get.call(T)!==E&&d.set.call(T,E)};var g=M,_=v;const m=Object.getOwnPropertyDescriptor(l,"volume"),d=Object.getOwnPropertyDescriptor(l,"muted");for(const[T,y]of[["volume",m],["muted",d]])Object.defineProperty(l,T,{...y,set(w){const A=M(this);y.set.call(this,w),A[T]=y.get.call(this),v(this)}});const x=l.play;l.play=function(...T){return v(this),x.apply(this,T)},h=()=>{for(const T of document.querySelectorAll("audio, video"))M(T);for(const T of f){const y=T.deref();y?v(y):f.delete(T)}}}const p=()=>{for(const m of r)m.context.state==="closed"?r.delete(m):m.gain.value=n();h?.()};s.__summerSetBoardSilent=m=>{t!==m&&(t=m,p())},s.__summerSetGameAudio=(m,d)=>(e.muted=!!m,e.volume=Number.isFinite(d)?Math.max(0,Math.min(1,d)):1,s.__summerGameAudioState={...e},p(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function Vy(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function Hy(s){return Vy(s)}const zl=.28,qr=4,vd=(s,e)=>s+65536*e;function Gy(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function Wy(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(M,v,x)=>Math.max(0,Math.min(r-1,Math.floor((M-v)*r/Math.max(x-v,1e-5)))),l=M=>c(M,n.x,i.x),u=M=>c(M,n.z,i.z),f=new vi;function h(M){f.a.fromBufferAttribute(e,t?t.getX(M):M),f.b.fromBufferAttribute(e,t?t.getX(M+1):M+1),f.c.fromBufferAttribute(e,t?t.getX(M+2):M+2)}const{start:p,count:g}=s.drawRange,_=Math.min(t?.count??e.count,p+g);for(let M=p;M+2<_;M+=3){h(M);const{a:v,b:x,c:T}=f,y=l(Math.min(v.x,x.x,T.x)),w=l(Math.max(v.x,x.x,T.x)),A=u(Math.min(v.z,x.z,T.z)),E=u(Math.max(v.z,x.z,T.z));if((w-y+1)*(E-A+1)>64)a.push(M);else for(let S=y;S<=w;S++)for(let N=A;N<=E;N++)o[S+N*r].push(M)}const m=new Sn,d=new ht;return(M,v)=>{m.copy(M).applyMatrix4(d.copy(v).invert());function x(w){return h(w),f.a.applyMatrix4(v),f.b.applyMatrix4(v),f.c.applyMatrix4(v),M.intersectsTriangle(f)}const T=l(m.max.x),y=u(m.max.z);for(let w=l(m.min.x);w<=T;w++)for(let A=u(m.min.z);A<=y;A++)if(o[w+A*r].some(x))return!0;return a.some(x)}}function Np(s,e){const t=new Map,n=[],i=[],r=new z,o=new z,a=new ht,c=new Sn,l=new WeakMap;let u=0,f=-1/0;function h(m,d,M,v,x,T){m.getCenter(r).applyMatrix4(d),m.getSize(o).multiplyScalar(.5);const y=d.elements,w=Math.abs(y[1])*o.x+Math.abs(y[5])*o.y+Math.abs(y[9])*o.z;if(w<.025&&T?.userData.collision!==!0||!Number.isFinite(w+r.x+r.y+r.z))return;const A=n[u]??={};A.x=r.x,A.z=r.z,A.bottom=r.y-w,A.top=r.y+w,A.playerOnly=x;const E=Math.hypot(y[0],y[2]),S=A.u=E>1e-5?y[0]/E:1,N=A.v=E>1e-5?y[2]/E:0,P=(he,Re)=>Math.abs(he*y[0]+Re*y[2])*o.x+Math.abs(he*y[4]+Re*y[6])*o.y+Math.abs(he*y[8]+Re*y[10])*o.z;if(A.width=P(S,N),A.depth=P(-N,S),!Number.isFinite(A.width+A.depth)||Math.max(A.width,A.depth)<.035)return;A.round=v||M&&Math.abs(A.width-A.depth)<.12*Math.max(A.width,A.depth),v&&(A.width=Math.min(w*.36,Math.max(A.width,A.depth)));const D=Math.abs(y[1])+Math.abs(y[9])>1e-4,k=T&&!M&&T.geometry.type!=="BoxGeometry";T&&(D||k&&Math.max(A.width,A.depth)>.65)&&(A.geometry=T.geometry,(A.matrix??=new ht).copy(d)),u++;const G=(A.round?A.width:Math.abs(S)*A.width+Math.abs(N)*A.depth)+zl,H=(A.round?A.width:Math.abs(N)*A.width+Math.abs(S)*A.depth)+zl,K=Math.floor((A.x-G)/qr),q=Math.floor((A.x+G)/qr),ne=Math.floor((A.z-H)/qr),ce=Math.floor((A.z+H)/qr);if(!Number.isSafeInteger(K)||!Number.isSafeInteger(ne)||!Number.isSafeInteger(q)||!Number.isSafeInteger(ce)||(q-K+1)*(ce-ne+1)>64){i.push(A);return}for(let he=K;he<=q;he++)for(let Re=ne;Re<=ce;Re++){const Ne=vd(he,Re),re=t.get(Ne);re?re.push(A):t.set(Ne,[A])}}function p(m,d){const M=m.geometry;if(!M.attributes.position||!M.drawRange.count)return;if(m.userData.collision!==!0){const x=T=>T.visible&&T.opacity>.05&&(!T.transparent||T.depthWrite||T.opacity>.8);if(Array.isArray(m.material)?!m.material.some(x):!x(m.material))return}if(M.boundingBox||M.computeBoundingBox(),!M.boundingBox||M.boundingBox.isEmpty())return;const v=M.type==="SphereGeometry"||M.type==="CylinderGeometry"||M.type==="CapsuleGeometry";if(m instanceof Ni)for(let x=0;x<m.count;x++)m.getMatrixAt(x,a),h(M.boundingBox,a.premultiply(m.matrixWorld),v,!1,d,m);else if(m instanceof Ta){const x=m.skeleton?.bones[0],T=m.skeleton?.boneInverses[0];x&&T&&m.bindMode===su?(x.updateWorldMatrix(!0,!1),a.multiplyMatrices(x.matrixWorld,T).multiply(m.bindMatrix)):a.copy(m.matrixWorld),h(M.boundingBox,a,!0,!0,d)}else h(M.boundingBox,m.matrixWorld,v,!1,d,m)}function g(m,d){if(!(!m.visible||m.userData.collision===!1||m.userData.decoration===!0)){m instanceof st&&p(m,d);for(const M of m.children)g(M,d)}}function _(m){f=m;for(const[d,M]of t)M.length?M.length=0:t.delete(d);for(let d=0;d<u;d++)n[d].geometry=void 0;i.length=u=0;for(const{node:d,playerOnly:M}of e)d.parent!==s||!d.visible||(d.updateWorldMatrix(!0,!0),g(d,M))}return(m,d,M,v,x,T)=>{if(!e.length)return!1;f!==m&&_(m);function y(w){if(!T&&w.playerOnly||v+.06>=w.top||v+x+.13<=w.bottom||Gy(w,d,M)>=zl)return!1;if(w.geometry&&w.matrix){const E=w.geometry;let S=l.get(E);return S||(S=Wy(E),l.set(E,S)),c.min.set(d-.24,v+.06,M-.24),c.max.set(d+.24,v+x+.13,M+.24),S(c,w.matrix)}return!0}return!!t.get(vd(Math.floor(d/qr),Math.floor(M/qr)))?.some(y)||i.some(y)}}function Xy(){const s=document.querySelector("#app"),e=new By({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new dp,i=new Un(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>xt.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:Np(n,[]),blocks(a,c,l,u){if(xt.collisions(a,c,l,u))return!0;for(const[f,h]of xt.parts)if(!Mf.has(f)&&h.value.blocks?.(a,c,l,u))return!0;return xt.solids(xt.time,a,c,l??xt.ground(a,c),u??1.62,l===void 0?void 0:xt.player?.position)}}}const xt=Xy(),Mf=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),qy=new Set(["boat","rowing","rowingChallenge"]);function _d(s,e){return Mf.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof ot||t instanceof st))}function yd(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===xt.scene&&n.removeFromParent()}function Yy(){const s=new Map,e=[];let t=!1;const n=new Set(xt.scene.children),{ground:i,collisions:r,time:o}=xt,{background:a,fog:c,environment:l}=xt.scene,u=xt.player?.snapshot(),{enabled:f,type:h,autoUpdate:p,needsUpdate:g}=xt.renderer.shadowMap,_=xt.camera.clone(),m=xt.canvas.parentElement,d=new Set(Array.from(m.children));queueMicrotask(()=>{if(!t){for(const[T,y]of[...s].reverse())xt.parts.get(T)!==y&&yd(y,T);Object.assign(xt,{ground:i,collisions:r,time:o}),Object.assign(xt.scene,{background:a,fog:c,environment:l}),Object.assign(xt.renderer.shadowMap,{enabled:f,type:h,autoUpdate:p,needsUpdate:g}),u&&xt.player?.restore(u),xt.camera.copy(_,!1);for(const T of[...xt.scene.children])n.has(T)||T.removeFromParent();for(const T of Array.from(m.children))d.has(T)||T.remove()}});function M(T,y,...w){if(s.has(T))throw new Error("Duplicate part: "+T);const A=xt.parts.get(T),E=A?.create===y&&A.args.length===w.length&&w.every((P,D)=>Object.is(P,A.args[D])),S=xt.scene.children.length,N=E?A:{create:y,args:w,value:y(...w),nodes:xt.scene.children.slice(S)};if(!E){const P=_d(T,N);for(const D of P)D.userData.summerPart=T;xt.bridge&&e.push(...P)}return s.set(T,N),N.value}function v(T,y,w,A){for(const[D,k]of s){const G=xt.parts.get(D);if(!G||G===k||D==="player")continue;const H=G.value,K=k.value;H.snapshot&&K.restore&&K.restore(H.snapshot())}T&&xt.player!==T&&(u?T.restore(u):xt.nativeCapture&&T.restore({...T.snapshot(),nativeCapture:!0}));const E=s.get("game"),S=E&&E!==xt.parts.get("game")?1/60:0;xt.bridge&&A?.(S,xt.bridge.getMode()==="play");const N=[];for(const[D,k]of s){if(Mf.has(D)||qy.has(D)||k.value.blocks||k.value.collision===!1)continue;const G=k.args.includes(xt.blocks);for(const H of k.nodes)N.push({node:H,playerOnly:G})}const P=Np(xt.scene,N);t=!0;for(const[D,k]of[...xt.parts].reverse())s.get(D)!==k&&yd(k,D,!!T);xt.player=T,xt.parts=s,xt.solids=P,xt.build=w,xt.renderer.shadowMap.needsUpdate=!0,Object.assign(xt.options,y),xt.bridge?xt.bridge.refreshSceneTree():xt.bridge=Hy(xt.options);for(const D of e)D.parent&&w(D);return n.size,cancelAnimationFrame(xt.frame),xt.bridge}function x(T){for(const y of T){const w=y.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[A,E]of xt.parts){if(A.toLowerCase().replace(/s$/,"")!==w)continue;const S=_d(A,E)[0];if(S)return S}}}return{view:xt,part:M,commit:v,subject:x,current:()=>xt.parts===s}}function jy(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Yt;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const f=[];for(let h=0;h<s.length;++h){const p=s[h].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=s[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Md(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let _=0;_<o[u].length;++_)p.push(o[u][_][h]);const g=Md(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Md(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new on(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){const _=u.getComponent(h,g);a.setComponent(h+f,g,_)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function bd(s,e){if(e===z0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Du||e===tp){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Du)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Up extends Eo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qy(t)}),this.register(function(t){return new eM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new sM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new Jy(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new $y(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new dM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=pa.extractUrlBase(e);o=pa.resolveURL(l,this.path)}else o=pa.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Rp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Fp){try{o[Ut.KHR_BINARY_GLTF]=new pM(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new AM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Ut.KHR_MATERIALS_UNLIT:o[f]=new Zy;break;case Ut.KHR_DRACO_MESH_COMPRESSION:o[f]=new mM(r,this.dracoLoader);break;case Ut.KHR_TEXTURE_TRANSFORM:o[f]=new gM;break;case Ut.KHR_MESH_QUANTIZATION:o[f]=new xM;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Ky(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class $y{constructor(e){this.parser=e,this.name=Ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new ct(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],ni);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new vo(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hg(u),l.distance=f;break;case"spot":l=new Bg(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,bs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Zy{constructor(){this.name=Ut.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(e,t,n){const i=[];e.color=new ct(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ni),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,yn))}return Promise.all(i)}}class Jy{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Qy{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(a,a)}return Promise.all(r)}}class eM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cs}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class tM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class nM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ct(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ni)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,yn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class iM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class sM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ct().setRGB(a[0],a[1],a[2],ni),Promise.all(r)}}class rM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cs}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class oM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ct().setRGB(a[0],a[1],a[2],ni),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,yn)),Promise.all(r)}}class aM{constructor(e){this.parser=e,this.name=Ut.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class cM{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class lM{constructor(e){this.parser=e,this.name=Ut.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class uM{constructor(e){this.parser=e,this.name=Ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class fM{constructor(e){this.parser=e,this.name=Ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class hM{constructor(e){this.name=Ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(p),u,f,h,i.mode,i.filter),p})})}else return null}}class dM{constructor(e){this.name=Ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Ri.TRIANGLES&&l.mode!==Ri.TRIANGLE_STRIP&&l.mode!==Ri.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,p=[];for(const g of f){const _=new ht,m=new z,d=new os,M=new z(1,1,1),v=new Ni(g.geometry,g.material,h);for(let x=0;x<h;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,_.compose(m,d,M));for(const x in c)if(x==="_COLOR_0"){const T=c[x];v.instanceColor=new Uu(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);$t.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Fp="glTF",$o=12,wd={JSON:1313821514,BIN:5130562};class pM{constructor(e){this.name=Ut.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,$o),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-$o,r=new DataView(e,$o);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===wd.JSON){const l=new Uint8Array(e,$o+o,a);this.content=n.decode(l)}else if(c===wd.BIN){const l=$o+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class mM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=Gu[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=Gu[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],p=ro[h.componentType];l[f]=p.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(p){for(const g in p.attributes){const _=p.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}f(p)},a,l,ni,h)})})}}class gM{constructor(){this.name=Ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class xM{constructor(){this.name=Ut.KHR_MESH_QUANTIZATION}}class Op extends Pa{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,p=h*f,g=e*l,_=g-l,m=-2*p+3*h,d=p-h,M=1-m,v=d-h+f;for(let x=0;x!==a;x++){const T=o[_+x+a],y=o[_+x+c]*u,w=o[g+x+a],A=o[g+x]*u;r[x]=M*T+v*y+m*w+d*A}return r}}const vM=new os;class _M extends Op{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return vM.fromArray(r).normalize().toArray(r),r}}const Ri={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sd={9728:ti,9729:ai,9984:Xd,9985:wc,9986:oa,9987:ws},Ed={33071:Ws,33648:Ic,10497:ss},Bl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yM={CUBICSPLINE:void 0,LINEAR:va,STEP:xa},Vl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function MM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:is})),s.DefaultMaterial}function rr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function bs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function wM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function SM(s){let e;const t=s.extensions&&s.extensions[Ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hl(t.attributes):e=s.indices+":"+Hl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Hl(s.targets[n]);return e}function Hl(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Wu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function EM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const TM=new ht;class AM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ky,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new mf(this.options.manager):this.textureLoader=new Xg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return rr(r,a,i),bs(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ut.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(pa.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Bl[i.type],a=ro[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new on(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Bl[i.type],l=ro[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(p&&p!==f){const d=Math.floor(h/p),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count;let v=t.cache.get(M);v||(_=new l(a,d*p,i.count*p/u),v=new rf(_,p/u),t.cache.add(M,v)),m=new mr(v,c,h%p/u,g)}else a===null?_=new l(i.count*c):_=new l(a,h,i.count*c),m=new on(_,c,g);if(i.sparse!==void 0){const d=Bl.SCALAR,M=ro[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,T=new M(o[1],v,i.sparse.count*d),y=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new on(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,A=T.length;w<A;w++){const E=T[w];if(m.setX(E,y[w*c]),c>=2&&m.setY(E,y[w*c+1]),c>=3&&m.setZ(E,y[w*c+2]),c>=4&&m.setW(E,y[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Sd[h.magFilter]||ai,u.minFilter=Sd[h.minFilter]||ws,u.wrapS=Ed[h.wrapS]||ss,u.wrapT=Ed[h.wrapT]||ss,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ti&&u.minFilter!==ai,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,p){let g=h;t.isImageBitmapLoader===!0&&(g=function(_){const m=new gn(_);m.needsUpdate=!0,h(m)}),t.load(pa.resolveURL(f,r.path),g,void 0,p)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),bs(f,o),f.userData.mimeType=o.mimeType||EM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ut.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new xp,Ii.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Bc,Ii.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Ut.KHR_MATERIALS_UNLIT]){const f=i[Ut.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new ct(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],ni),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,yn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=xi);const u=r.alphaMode||Vl.OPAQUE;if(u===Vl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Vl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Mn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Mn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Mn){const f=r.emissiveFactor;a.emissive=new ct().setRGB(f[0],f[1],f[2],ni)}return r.emissiveTexture!==void 0&&o!==Mn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,yn)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),bs(f,r),t.associations.set(f,{materials:e}),r.extensions&&rr(i,f,r),f})}createUniqueName(e){const t=Kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Td(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=SM(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Ut.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Td(new Yt,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?MM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let p=0,g=u.length;p<g;p++){const _=u[p],m=o[p];let d;const M=l[p];if(m.mode===Ri.TRIANGLES||m.mode===Ri.TRIANGLE_STRIP||m.mode===Ri.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Ta(_,M):new st(_,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Ri.TRIANGLE_STRIP?d.geometry=bd(d.geometry,tp):m.mode===Ri.TRIANGLE_FAN&&(d.geometry=bd(d.geometry,Du));else if(m.mode===Ri.LINES)d=new lf(_,M);else if(m.mode===Ri.LINE_STRIP)d=new cf(_,M);else if(m.mode===Ri.LINE_LOOP)d=new Xm(_,M);else if(m.mode===Ri.POINTS)d=new uf(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&wM(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),bs(d,r),m.extensions&&rr(i,d,m),t.assignFinalMaterial(d),f.push(d)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&rr(i,f[0],r),f[0];const h=new ot;r.extensions&&rr(i,h,r),t.associations.set(h,{meshes:e});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Un(Gn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new xf(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),bs(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new ht;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new af(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){const p=i.channels[f],g=i.samplers[p.sampler],_=p.target,m=_.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",M)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],p=f[1],g=f[2],_=f[3],m=f[4],d=[];for(let M=0,v=h.length;M<v;M++){const x=h[M],T=p[M],y=g[M],w=_[M],A=m[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const E=n._createAnimationTracks(x,T,y,w,A);if(E)for(let S=0;S<E.length;S++)d.push(E[S])}return new Ig(r,void 0,d)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,TM)});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new gp:l.length>1?u=new ot:l.length===1?u=l[0]:u=new $t,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),bs(u,r),r.extensions&&rr(n,u,r),r.matrix!==void 0){const f=new ht;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new ot;n.name&&(r.name=i.createUniqueName(n.name)),bs(r,n),n.extensions&&rr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,p]of i.associations)(h instanceof Ii||h instanceof gn)&&f.set(h,p);return u.traverse(h=>{const p=i.associations.get(h);p!=null&&f.set(h,p)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Os[r.path]===Os.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Os[r.path]){case Os.weights:l=mo;break;case Os.rotation:l=go;break;case Os.position:case Os.scale:l=xo;break;default:switch(n.itemSize){case 1:l=mo;break;case 2:case 3:default:l=xo;break}break}const u=i.interpolation!==void 0?yM[i.interpolation]:va,f=this._getArrayFromAccessor(n);for(let h=0,p=c.length;h<p;h++){const g=new l(c[h]+"."+Os[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Wu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof go?_M:Op;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function RM(s,e,t){const n=e.attributes,i=new Sn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){const u=Wu(ro[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new z,c=new z;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){const _=Wu(ro[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new ji;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Td(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Gu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ht.workingColorSpace!==ni&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ht.workingColorSpace}" not supported.`),bs(s,e),RM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?bM(s,e.targets,t):s})}const Gi=Math.PI*2,Vn=(s,e,t)=>Math.min(t,Math.max(e,s)),Zo=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),ft=(s,e)=>s+Math.random()*(e-s);function Jo(s,e,t){let n=(e-s+Math.PI)%Gi;return n<0&&(n+=Gi),n-=Math.PI,s+n*t}function Ad(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function Qo(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const ks=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],Rd=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],CM=()=>{let s=Math.random();for(const e of Rd)if(s-=e.weight,s<=0)return e;return Rd[0]},Gl="untitled-farm-save-v1",ea=[1,2,4,8],PM=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(b,U)=>{const j=document.createElement(b);return j.className=U,n.appendChild(j),j};let f=540,h=!1;const p=u("div","farm-wallet"),g=document.createElement("div");g.className="farm-coin",g.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,p.appendChild(g);const _=g.querySelector(".v"),m=document.createElement("div");m.className="farm-chip farm-lvl",m.textContent="🏡 Casa · nivel 1",p.appendChild(m);const d=u("div","farm-status"),M=document.createElement("div");M.className="farm-chip farm-clock";const v=h?"🌧️":"☀️";M.innerHTML=`<span class="clock-v">${v} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,d.appendChild(M);const x=M.querySelector(".clock-v"),T=document.createElement("div");T.className="farm-chip farm-pantry",d.appendChild(T);const y=document.createElement("div");y.className="farm-tools",d.appendChild(y);const w=(b,U,j)=>{const Z=document.createElement("button");return Z.type="button",Z.className="farm-tool",Z.textContent=b,Z.title=U,Z.addEventListener("pointerdown",oe=>oe.preventDefault()),Z.addEventListener("click",()=>{wr(),j()}),y.appendChild(Z),Z},A=w("⏸️","Pausar (P)",()=>Of(!hs)),E=w("⏩ 1x","Velocidad del tiempo (T)",()=>kf()),S=w("🎵","Sonido ambiente (M)",()=>zf());w("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){Lf=!0;try{localStorage.removeItem(Gl)}catch{}location.reload()}});const N=u("div","farm-chip farm-goal"),P=u("div","farm-toast"),D=u("div","farm-paused");D.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const k=u("div","farm-intro");k.innerHTML=`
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
    </div>`;const G=k.querySelector("#farm-intro-btn"),H=u("div","farm-seeds"),K=u("div","farm-hint");K.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const q=u("div","farm-prompt"),ne=[];ks.forEach((b,U)=>{const j=document.createElement("button");j.type="button",j.className="farm-seed",j.innerHTML=`<span class="key">${U+1}</span><span class="ico">${b.icon}</span><span class="nm">${b.name}</span><span class="pr"><b>${b.cost} ${l}</b> → +${b.sell-b.cost}</span>`,j.addEventListener("pointerdown",Z=>Z.preventDefault()),j.addEventListener("click",()=>{fs=U,ka(),wr()}),H.appendChild(j),ne.push(j)});const ce=b=>{const U=document.createElement("div");return U.className="farm-bubble",U.textContent=b,n.appendChild(U),U},he=ce("⬆️"),Re=(b,U,j,Z=1,oe=1)=>{const Se=document.createElement("canvas");Se.width=b,Se.height=U,j(Se.getContext("2d"));const xe=new Ou(Se);return xe.colorSpace=yn,xe.wrapS=xe.wrapT=ss,xe.repeat.set(Z,oe),xe.anisotropy=4,xe},Ne=Re(256,256,b=>{b.fillStyle="#8ccf5c",b.fillRect(0,0,256,256);for(let Z=0;Z<8;Z+=2)b.fillStyle="rgba(255,255,255,0.055)",b.fillRect(0,Z*32,256,32);for(let Z=1;Z<8;Z+=2)b.fillStyle="rgba(20,80,20,0.05)",b.fillRect(0,Z*32,256,32);const U=Qo(7),j=["#7fc252","#97d769","#84c857","#a2dd75","#74b74c","#8fd260"];for(let Z=0;Z<1100;Z++)b.fillStyle=j[Math.floor(U()*j.length)],b.globalAlpha=.35+U()*.4,b.fillRect(U()*256,U()*256,1.5+U()*2.5,2+U()*4);b.globalAlpha=1},15,12),re=Re(128,128,b=>{b.fillStyle="#7c4e2d",b.fillRect(0,0,128,128);const U=Qo(21);for(let j=0;j<4;j++){const Z=j*32;b.fillStyle="#61391f",b.fillRect(0,Z+20,128,7),b.fillStyle="rgba(255,220,170,0.16)",b.fillRect(0,Z+4,128,5)}for(let j=0;j<260;j++)b.fillStyle=U()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",b.fillRect(U()*128,U()*128,2,2)}),me=(b,U,j,Z,oe)=>Re(128,128,Se=>{Se.fillStyle=b,Se.fillRect(0,0,128,128);for(let xe=0;xe<4;xe++){const Ae=xe*32;Se.fillStyle=j,Se.fillRect(0,Ae+1,128,4),Se.fillStyle=U,Se.fillRect(0,Ae+27,128,5);for(let Ge=-1;Ge<5;Ge++){const Ke=Ge*32+(xe%2?16:0);Se.fillStyle=U,Se.fillRect(Ke,Ae,3,32),Se.fillStyle="rgba(0,0,0,0.10)",Se.fillRect(Ke+3,Ae+1,5,30)}}},Z,oe),Q=(()=>{const b=document.createElement("canvas");b.width=256,b.height=96;const U=b.getContext("2d");U.fillStyle="#f9e9c4",U.fillRect(0,0,256,96),U.strokeStyle="#9a6634",U.lineWidth=10,U.strokeRect(5,5,246,86),U.fillStyle="#6b3f1c",U.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',U.textAlign="center",U.textBaseline="middle",U.fillText("Mi Granja",128,52);const j=new Ou(b);return j.colorSpace=yn,j})(),C={box:new As(1,1,1),sph:new bo(1,16,12),puff:new pf(1,1),cone:new Vc(1,1,12),cyl:new Di(1,1,1,14),plane:new Ts(1,1),quad:new Ts(1,1).rotateX(-Math.PI/2),ring:new Ca(.46,.6,28)},ve=new Map,W=(b,U={})=>{const j=`${b}|${U.rough??.85}|${U.metal??0}|${U.emissive??""}|${U.ei??1}|${U.flat?1:0}|${U.map?.uuid??""}|${U.opacity??1}`;let Z=ve.get(j);return Z||(Z=new Rn({color:b,roughness:U.rough??.85,metalness:U.metal??0,flatShading:!!U.flat,map:U.map??null}),U.emissive!==void 0&&(Z.emissive=new ct(U.emissive),Z.emissiveIntensity=U.ei??1),U.opacity!==void 0&&(Z.transparent=!0,Z.opacity=U.opacity),ve.set(j,Z)),Z},De=new Map,Oe=(b,U=1)=>{const j=b+"|"+U;let Z=De.get(j);return Z||(Z=new Mn({color:b,transparent:U<1,opacity:U}),De.set(j,Z)),Z},L=(b,U,j,Z,oe,Se,xe=1,Ae=1,Ge=1,Ke={})=>{const $e=new st(U,j);return $e.position.set(Z,oe,Se),$e.scale.set(xe,Ae,Ge),Ke.r&&$e.rotation.set(Ke.r[0],Ke.r[1],Ke.r[2]),$e.castShadow=Ke.s!==!1,$e.receiveShadow=!!Ke.rec,b.add($e),$e};s.background=new ct(10475507);const we=new wa(14939391,7313994,1.2);s.add(we);const O=new vo(16773586,2.3);O.position.set(-16,26,12),O.target.position.set(1,0,-.5),O.castShadow=!0,O.shadow.mapSize.set(2048,2048),O.shadow.camera.left=-22,O.shadow.camera.right=22,O.shadow.camera.top=20,O.shadow.camera.bottom=-20,O.shadow.camera.near=6,O.shadow.camera.far=68,O.shadow.bias=-6e-4,O.shadow.normalBias=.03,s.add(O,O.target),L(s,C.plane,W(16777215,{map:Ne,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const de=[W(9161067,{flat:!0,rough:1}),W(8241248,{flat:!0,rough:1}),W(9752692,{flat:!0,rough:1})];L(s,C.sph,de[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),L(s,C.sph,de[1],-8,-1,-17.5,11,4.6,6,{s:!1}),L(s,C.sph,de[2],20,-.8,-17,9,3.6,5,{s:!1}),L(s,C.sph,de[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),L(s,C.sph,de[2],-1,-.7,-20,14,3.6,6,{s:!1});const le=[],Pe=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],Me=.3,He=(b,U)=>{if(b<-11.4||b>14.6||U<-9.2||U>8)return!0;for(const j of Pe)if(b>j.x1-Me&&b<j.x2+Me&&U>j.z1-Me&&U<j.z2+Me)return!0;for(const j of le){const Z=b-j.x,oe=U-j.z,Se=j.r+Me;if(Z*Z+oe*oe<Se*Se)return!0}if(b>6.1&&b<12.9&&U>-3.6&&U<4.3){const j=b>6.78&&b<12.22&&U>-2.98&&U<3.62,Z=b>8.86&&b<10.34&&U>3.3;if(!j&&!Z)return!0}return!1},ie=W(9067062),I=[W(5810251,{flat:!0,rough:1}),W(7060824,{flat:!0,rough:1}),W(4888132,{flat:!0,rough:1})],R=(b,U,j,Z)=>{const oe=new ot;oe.position.set(b,0,U),s.add(oe),L(oe,C.cyl,ie,0,.8*j,0,.17*j,1.6*j,.17*j);const Se=I[Z%3],xe=I[(Z+1)%3];L(oe,C.puff,Se,0,2.3*j,0,1.15*j,.95*j,1.15*j),L(oe,C.puff,xe,.7*j,1.9*j,.25*j,.75*j,.65*j,.75*j,{s:!1}),L(oe,C.puff,Se,-.65*j,2*j,-.2*j,.72*j,.62*j,.72*j,{s:!1}),L(oe,C.puff,xe,.1*j,3*j,-.15*j,.68*j,.58*j,.68*j,{s:!1})};R(-15,-12,1.6,0),R(-9.5,-13.5,1.45,1),R(-3.8,-14.2,1.7,2),R(2.6,-14.6,1.5,0),R(8.5,-13.2,1.6,1),R(14.5,-12.6,1.8,2),R(19.5,-13.4,1.5,0),R(-11.2,-6.6,1.05,1),R(-2.2,-9.4,1.1,2),R(4.3,-9,1,0),R(13.7,-8.2,1.15,1),R(15.3,-3.4,.95,2),R(-13.4,.4,1.1,0),R(16.4,4.6,.95,1),le.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const $=Qo(31),ue=[W(14272674,{rough:1}),W(13482131,{rough:1}),W(14865328,{rough:1})],Ee=(b,U)=>L(s,C.cyl,ue[Math.floor($()*3)],b+($()-.5)*.14,.045,U+($()-.5)*.1,.42+$()*.1,.09,.38+$()*.08,{r:[0,$()*3,0],s:!1,rec:!0});for(let b=-2.95;b<5.25;b+=.74)Ee(-6.2,b);for(let b=-5.45;b<12.3;b+=.74)Ee(b,5.6);Ee(9.6,4.95),Ee(9.6,4.35);const be=new ot;be.position.set(-10.3,0,6.3),s.add(be);const Be=new st(new df(1,30),W(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Be.rotation.x=-Math.PI/2,Be.position.y=.03,Be.scale.set(1.85,1.25,1),Be.receiveShadow=!0,be.add(Be);const ke=W(12105130,{flat:!0,rough:1});for(let b=0;b<7;b++){const U=b/7*Gi+.3;L(be,C.puff,b%2?ke:W(13026232,{flat:!0,rough:1}),Math.cos(U)*1.9,.1,Math.sin(U)*1.3,.27,.18,.22,{s:!1})}for(let b=0;b<3;b++){const U=b*2.1+.5;L(be,C.cyl,W(5221964),Math.cos(U)*.9,.055,Math.sin(U)*.6,.26-b*.04,.02,.24,{s:!1})}L(be,C.sph,W(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),le.push({x:-10.3,z:6.3,r:1.8});const pe=new ot;pe.visible=!1,s.add(pe),L(pe,C.sph,W(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),L(pe,C.sph,W(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),L(pe,C.cyl,W(7029800),0,.15,0,.018,.14,.018,{s:!1});const Fe=new st(C.ring,new Mn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));Fe.rotation.x=-Math.PI/2,Fe.position.set(-9.6,.045,5.9),Fe.visible=!1,s.add(Fe);const Y=W(5217863,{flat:!0,rough:1}),ge=W(6533974,{flat:!0,rough:1}),B=(b,U,j)=>{L(s,C.puff,Y,b,.3*j,U,.5*j,.42*j,.48*j),L(s,C.puff,ge,b+.35*j,.26*j,U+.1*j,.36*j,.32*j,.36*j,{s:!1}),L(s,C.puff,Y,b-.32*j,.24*j,U-.05*j,.34*j,.3*j,.34*j,{s:!1})};B(-8.5,-3.05,.85),B(-7.55,-3.2,.62),B(-10,-2.9,.95),B(13.4,5,.9),B(5.2,-3.5,.8),B(-.9,-3.6,.85),B(-5.4,7.4,.9),L(s,C.puff,ke,-1.2,.16,7.5,.4,.26,.34,{s:!1}),le.push({x:-1.2,z:7.5,r:.3});const J=Qo(1337),ae=[16775408,16767050,16224179,16747100,12164336],Ce=ae.map(b=>W(b,{rough:.7,emissive:b,ei:.08})),Ue=W(5217855),Xe=(b,U)=>!(b<-11.2||b>14.4||U<-9||U>7.9||b>-9.9&&b<-2.6&&U>-9&&U<-2.3||b>-3.6&&b<4.7&&U>-2.1&&U<4.4||b>5.9&&b<13.1&&U>-3.9&&U<4.7||Math.abs(b+6.2)<.75&&U>-3.4&&U<6||Math.abs(U-5.6)<.75&&b>-6.9&&b<13||Math.hypot(b+10.3,U-6.3)<2.3||Math.abs(b-9.6)<.6&&U>3.8&&U<6.1);for(let b=0,U=0;b<46&&U<600;U++){const j=-11+J()*25.2,Z=-8.8+J()*16.6;if(!Xe(j,Z))continue;b++;const oe=.16+J()*.14;L(s,C.cyl,Ue,j,oe/2,Z,.018,oe,.018,{s:!1}),L(s,C.sph,Ce[Math.floor(J()*ae.length)],j,oe+.04,Z,.075,.06,.075,{s:!1})}const X=new ot;X.position.set(-3.9,0,4.68),s.add(X);for(const b of[-.55,.55])L(X,C.box,W(9067060),b,.62,0,.1,1.24,.1);L(X,C.box,W(10512954),0,1.18,0,1.6,.66,.1);const Le=new st(C.plane,W(16777215,{map:Q,rough:.9}));Le.position.set(0,1.18,.056),Le.scale.set(1.5,.58,1),X.add(Le),le.push({x:-3.9,z:4.68,r:.3});const te=new ot;te.position.set(-6.2,0,-6),s.add(te);const Te=W(16642521),Ve=W(8145962),qe=W(12235430),rt=W(12086071),_t=W(16767095,{emissive:16758346,ei:.7}),Bt=W(16777215,{map:me("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),Mt=W(16777215,{map:me("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),vt=W(16777215,{map:me("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),Lt=(b,U,j,Z,oe,Se,xe,Ae)=>{const Ge=new ot;b.add(Ge);const Ke=j/2,$e=Math.hypot(Ke,oe),yt=Math.atan2(oe,Ke),mt=L(Ge,C.box,xe,0,Z+oe/2,Se+Ke/2,U,.16,$e,{r:[yt,0,0]}),wt=L(Ge,C.box,xe,0,Z+oe/2,Se-Ke/2,U,.16,$e,{r:[-yt,0,0]}),Wt=new Gc;Wt.moveTo(-Ke,0),Wt.lineTo(Ke,0),Wt.lineTo(0,oe),Wt.closePath();const Dt=new Aa(Wt,{depth:U,bevelEnabled:!1});Dt.rotateY(Math.PI/2),Dt.translate(-U/2,0,0),L(Ge,Dt,Te,0,Z,Se),L(Ge,C.box,W(Ae),0,Z+oe+.05,Se,U+.14,.16,.3);for(const fn of[-1,1])L(Ge,C.cyl,_t,fn*(U/2+.012),Z+oe*.4,Se,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:Ge,front:mt,back:wt}},ii=(b,U,j,Z,oe)=>{const Se=new ot;Se.position.set(U,j,Z),Se.scale.setScalar(oe),b.add(Se),L(Se,C.box,W(16775920),0,0,0,1.16,1.12,.12),L(Se,C.box,_t,0,0,.05,.92,.88,.08,{s:!1}),L(Se,C.box,Ve,0,0,.1,.08,.9,.04,{s:!1}),L(Se,C.box,Ve,0,0,.1,.94,.08,.04,{s:!1}),L(Se,C.box,W(11105343),0,-.66,.16,1.22,.2,.28);for(let xe=0;xe<4;xe++){const Ae=-.42+xe*.28;L(Se,C.sph,W([16739179,16767050,16224179,16777215][xe]),Ae,-.5,.22,.075,.075,.075,{s:!1}),L(Se,C.sph,W(5217855),Ae+.07,-.56,.2,.06,.05,.06,{s:!1})}};L(te,C.box,qe,0,.2,0,5.8,.4,4.6,{rec:!0}),L(te,C.box,Te,0,1.65,0,5.4,2.5,4.2);for(const b of[-1,1])for(const U of[-1,1])L(te,C.box,Ve,b*2.7,1.65,U*2.1,.18,2.5,.18);L(te,C.box,Ve,0,2.86,2.12,5.5,.16,.1),L(te,C.box,Ve,0,1.46,2.16,1.18,1.92,.16);const Ln=new ot;Ln.position.set(-.44,.4,2.25),te.add(Ln),L(Ln,C.box,rt,.44,.8,0,.88,1.6,.09),L(Ln,C.cyl,rt,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),L(Ln,C.box,W(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),L(Ln,C.box,W(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),L(Ln,C.sph,W(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),L(te,C.box,W(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),L(te,C.box,W(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),ii(te,-1.65,1.95,2.15,1),ii(te,1.65,1.95,2.15,1),L(te,C.cyl,Ve,.95,.95,2.72,.05,1.6,.05),L(te,C.box,Ve,.82,1.72,2.72,.3,.06,.06,{s:!1}),L(te,C.sph,W(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const bn=Lt(te,6,5,2.9,1.35,-.05,Bt,9324080),si=new ot;te.add(si),L(si,C.box,W(12015679),1.7,3.55,-.85,.55,1.6,.55),L(si,C.box,W(9388591),1.7,4.42,-.85,.7,.16,.7);const tn=new ot;te.add(tn),L(tn,C.box,Te,0,3.65,-.05,4.6,1.5,3.5),L(tn,C.box,W(15260093),0,2.97,1.86,5,.16,.5);for(const b of[-1,1])L(tn,C.box,Ve,b*2.3,3.65,1.7,.16,1.5,.16);for(const b of[-1,1])L(tn,C.box,Ve,b*2.3,3.65,-1.8,.16,1.5,.16);L(tn,C.box,Ve,0,4.38,1.73,4.7,.14,.1),ii(tn,-1.1,3.76,1.74,.84),ii(tn,1.1,3.76,1.74,.84);const _i=Lt(tn,5.6,4.6,4.48,1.5,-.15,Mt,10240809);L(tn,C.box,W(12015679),1.45,5.12,-.85,.6,1.7,.6),L(tn,C.box,W(9388591),1.45,6.04,-.85,.76,.18,.76);const Zt=new ot;te.add(Zt);const an=W(15974734,{rough:.35,metal:.6});L(Zt,C.box,an,0,6.06,-.15,5.2,.1,.14,{s:!1}),L(Zt,C.cyl,W(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),L(Zt,C.cone,an,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),L(Zt,C.sph,an,0,7.04,-.15,.09,.09,.09,{s:!1});for(const b of[-.95,.95])L(Zt,C.cyl,Ve,b,1.15,2.72,.06,2.3,.06);for(let b=0;b<6;b++)L(Zt,C.box,W(b%2?16774108:14833226),-.92+b*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let b=0;b<7;b++)L(Zt,C.cone,W([16767050,14833226,6538685,16774108,16224179][b%5]),-1.02+b*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const cn=[],ln=W(6963750,{rough:1}),Ui=W(16777215,{map:re,rough:1}),Wn=[ln,ln,Ui,ln,ln,ln],ci=W(16773258,{emissive:16767050,ei:.9,rough:.6});for(let b=0;b<3;b++)for(let U=0;U<4;U++){const j=.6+(U-1.5)*1.85,Z=1.15+(b-1)*1.85,oe=new ot;oe.position.set(j,0,Z),s.add(oe);const Se=new st(C.box,Wn);Se.position.set(0,.08,0),Se.scale.set(1.35,.16,1.35),Se.receiveShadow=!0,oe.add(Se);const xe=W(11039812);L(oe,C.box,xe,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),L(oe,C.box,xe,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),L(oe,C.box,xe,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),L(oe,C.box,xe,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Ae=new Mn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),Ge=new st(C.ring,Ae);Ge.rotation.x=-Math.PI/2,Ge.position.y=.19,Ge.visible=!1,oe.add(Ge);const Ke=new Mn({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),$e=new st(C.sph,Ke);$e.scale.set(.1,.15,.1),$e.position.set(0,.25,0),$e&&($e.visible=!1),oe.add($e);const yt=new ot;yt.visible=!1,oe.add(yt),L(yt,C.box,ci,0,.2,.75,1.6,.05,.06,{s:!1}),L(yt,C.box,ci,0,.2,-.75,1.6,.05,.06,{s:!1}),L(yt,C.box,ci,.75,.2,0,.06,.05,1.44,{s:!1}),L(yt,C.box,ci,-.75,.2,0,.06,.05,1.44,{s:!1}),cn.push({x:j,z:Z,col:U,row:b,group:oe,state:"empty",watered:!1,crop:ks[0],stage:0,t:0,pop:1,cropGroup:null,glow:Ge,glowMat:Ae,waterDrop:$e,sparkleT:ft(.4,1.4),frame:yt})}const li=new Map,xn=(b,U)=>{const j=b+U,Z=li.get(j);if(Z)return Z.clone();const oe=new ot;if(b==="wheat")for(let Se=0;Se<8;Se++){const xe=Se/8*Gi+Se%2*.3,Ae=Se===0?0:.34+Se%3*.07,Ge=Math.cos(xe)*Ae,Ke=Math.sin(xe)*Ae,$e=U===0?.18:U===1?.42:.64;L(oe,C.cyl,W(U===2?14659131:U===0?9425770:6271050),Ge,$e/2,Ke,.026,$e,.026,{s:!1}),U>=1&&L(oe,C.cone,W(U===2?15581519:7322965),Ge+.07,$e*.55,Ke,.04,.2,.04,{s:!1,r:[0,0,-.7]}),U===2&&L(oe,C.sph,W(15779407),Ge,$e+.05,Ke,.06,.13,.06,{s:!1})}else if(b==="carrot"){const Se=U===0?3:U===1?5:7,xe=U===0?.15:U===1?.3:.44;for(let Ae=0;Ae<Se;Ae++){const Ge=Ae/Se*Gi+.4,Ke=Ae===0?0:.08;L(oe,C.cone,W(U===2?4168252:U===1?6008906:9425770),Math.cos(Ge)*Ke,xe/2,Math.sin(Ge)*Ke,.055,xe,.055,{s:!1,r:[Math.sin(Ge)*.5,0,-Math.cos(Ge)*.5]})}U===2&&L(oe,C.sph,W(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(b==="pumpkin")U===0?L(oe,C.sph,W(9215538),0,.1,0,.3,.3,.3):U===1?(L(oe,C.sph,W(9215538),0,.3,0,.5,.5,.5),L(oe,C.sph,W(16753920),0,.55,0,.4,.4,.4)):(L(oe,C.sph,W(16753920),0,.8,0,.6,.6,.6),L(oe,C.cone,W(9215538),0,1.3,0,.3,.3,.3,{r:[Math.PI/2,0,0]}));else if(b==="melon")U===0?L(oe,C.sph,W(2511),0,.1,0,.3,.3,.3):U===1?(L(oe,C.sph,W(1734),0,.3,0,.5,.5,.5),L(oe,C.sph,W(4095),0,.55,0,.4,.4,.4)):(L(oe,C.sph,W(4095),0,.8,0,.6,.6,.6),L(oe,C.cyl,W(2511),0,1.3,0,.3,.3,.3));else{const Se=U===1?.19:.24;if(U===0)for(let xe=0;xe<3;xe++){const Ae=xe*2.1;L(oe,C.sph,W(9425770),Math.cos(Ae)*.09,.07,Math.sin(Ae)*.09,.07,.06,.07,{s:!1})}else{for(let xe=0;xe<4;xe++){const Ae=xe*1.57+.5;L(oe,C.puff,W(4165436),Math.cos(Ae)*.2,.13,Math.sin(Ae)*.2,Se,Se*.72,Se,{s:!1})}L(oe,C.puff,W(5087302),0,.17,0,Se,Se*.7,Se,{s:!1});for(let xe=0;xe<3;xe++){const Ae=xe*2.1+1;L(oe,C.sph,W(16777215),Math.cos(Ae)*.3,.3,Math.sin(Ae)*.3,.045,.04,.045,{s:!1})}if(U===2)for(let xe=0;xe<6;xe++){const Ae=xe*1.05;L(oe,C.sph,W(14826299),Math.cos(Ae)*.27,.17,Math.sin(Ae)*.27,.08,.085,.08,{s:!1})}}}return li.set(j,oe),oe.clone()},yi=(b,U)=>{b.cropGroup&&b.cropGroup.removeFromParent();const j=xn(b.crop.id,U);j.position.set(0,.16,0),j.scale.setScalar(.01),b.group.add(j),b.cropGroup=j,b.pop=0},Tn=new ot;Tn.position.set(4.85,0,-1.35),s.add(Tn),L(Tn,C.cyl,W(10119743),0,.95,0,.07,1.9,.07),L(Tn,C.box,W(10119743),0,1.35,0,1.25,.08,.08),L(Tn,C.box,W(14046783),0,1.18,.02,.62,.5,.26),L(Tn,C.box,W(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),L(Tn,C.sph,W(14858359),0,1.64,0,.22,.23,.22),L(Tn,C.cyl,W(15780186),0,1.84,0,.38,.04,.38),L(Tn,C.cone,W(15780186),0,1.98,0,.22,.28,.22);for(const b of[-1,1])L(Tn,C.cone,W(15780186),b*.66,1.3,0,.08,.24,.08,{r:[0,0,b*Math.PI/2],s:!1}),L(Tn,C.sph,W(2761504),b*.07,1.67,.2,.026,.03,.02,{s:!1});le.push({x:4.85,z:-1.35,r:.3});const F=W(11565637),ee=W(13209430),_e=(b,U,j,Z)=>{const oe=Math.hypot(j-b,Z-U),Se=Math.max(1,Math.round(oe/1.15));for(let Ke=0;Ke<=Se;Ke++){const $e=Ke/Se;L(s,C.box,F,b+(j-b)*$e,.5,U+(Z-U)*$e,.17,1,.17)}const xe=(b+j)/2,Ae=(U+Z)/2,Ge=Math.atan2(j-b,Z-U);for(const Ke of[.38,.74])L(s,C.box,ee,xe,Ke,Ae,.09,.12,oe,{r:[0,Ge,0]})};_e(6.4,-3.3,12.6,-3.3),_e(12.6,-3.3,12.6,4),_e(6.4,-3.3,6.4,4),_e(6.4,4,8.6,4),_e(10.6,4,12.6,4);for(const b of[8.6,10.6])L(s,C.box,W(10119224),b,.72,4,.24,1.44,.24),L(s,C.sph,F,b,1.52,4,.17,.13,.17,{s:!1});Pe.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const ye=new ot;ye.position.set(7.7,0,-2.15),s.add(ye),L(ye,C.box,W(13587264),0,.62,0,1.9,1.24,1.55),L(ye,C.box,W(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),L(ye,C.box,W(7028516),0,.4,.79,.5,.62,.06,{s:!1}),L(ye,C.box,W(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),L(ye,C.box,W(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),L(ye,C.box,W(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const se=W(15253850,{rough:1});L(s,C.cyl,se,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),L(s,C.cyl,se,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const ze=new ot;ze.position.set(7.75,0,2.65),s.add(ze);const Je=W(10119743);for(const b of[-.6,.6])L(ze,C.box,W(9067060),b,.18,0,.12,.36,.5);L(ze,C.box,Je,0,.36,0,1.55,.14,.62),L(ze,C.box,Je,0,.52,.28,1.55,.3,.07),L(ze,C.box,Je,0,.52,-.28,1.55,.3,.07),L(ze,C.box,Je,.76,.52,0,.07,.3,.56),L(ze,C.box,Je,-.76,.52,0,.07,.3,.56),L(ze,C.box,W(7030054),0,.43,0,1.42,.06,.5,{s:!1});const Qe=new ot;Qe.position.set(0,.48,0),ze.add(Qe),L(Qe,C.sph,se,-.35,.04,0,.32,.18,.24,{s:!1}),L(Qe,C.sph,se,.12,.06,.04,.36,.2,.26,{s:!1}),L(Qe,C.sph,W(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const nt="./art/",gt={farmer:nt+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:nt+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:nt+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:nt+"chicken/3d_1782483095223.glb",dog:nt+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:nt+"pig/3d_1781346002611.glb"},pt={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},lt=new Up,Tt=new Map,Rt=b=>{let U=Tt.get(b);return U||(U=lt.loadAsync(gt[b]).then(j=>j.scene).catch(j=>(console.warn("[farm] no se pudo cargar",b,j),null)),Tt.set(b,U)),U},nn=(b,U)=>{if(b.traverse(Ae=>{Ae.isMesh&&(Ae.castShadow=!0,Ae.receiveShadow=!0)}),U.trimY!==void 0){const Ae=U.trimY;b.traverse(Ge=>{const Ke=Ge;if(!Ke.isMesh)return;const $e=Ke.geometry.getAttribute("position"),yt=Ke.geometry.getIndex();if(!$e||!yt)return;const mt=[];for(let wt=0;wt<yt.count;wt+=3){const Wt=yt.getX(wt),Dt=yt.getX(wt+1),fn=yt.getX(wt+2);$e.getY(Wt)<Ae&&$e.getY(Dt)<Ae&&$e.getY(fn)<Ae||mt.push(Wt,Dt,fn)}Ke.geometry.setIndex(mt),Ke.geometry.computeBoundingBox(),Ke.geometry.computeBoundingSphere()})}const j=new ot;j.add(b),b.rotation.set(U.rotX??0,U.yaw??0,0),j.updateMatrixWorld(!0);let Z=new Sn().setFromObject(j);const oe=Z.getSize(new z),Se=U.h?U.h/oe.y:U.len?U.len/oe.z:U.w?U.w/oe.x:1;b.scale.setScalar(Se),j.updateMatrixWorld(!0),Z=new Sn().setFromObject(j);const xe=Z.getCenter(new z);return b.position.x-=xe.x,b.position.z-=xe.z,b.position.y-=Z.min.y,j},Jt=(b,U)=>nn(b.clone(!0),U),Ct=(b,U)=>{const j=new Yt;for(const Z of Object.keys(b.attributes))j.setAttribute(Z,b.getAttribute(Z));return j.setIndex(U),j.computeBoundingBox(),j.computeBoundingSphere(),j},ut=b=>{const U=hn=>{if(hn.isMesh)return hn;for(const Kn of hn.children){const On=U(Kn);if(On)return On}return null},j=U(b);if(!j)return null;const Z=j.geometry,oe=Z.getAttribute("position"),Se=Z.getIndex();if(!oe||!Se)return null;const xe=[[],[],[],[],[],[]];for(let hn=0;hn<Se.count;hn+=3){const Kn=Se.getX(hn),On=Se.getX(hn+1),zi=Se.getX(hn+2),Nt=(oe.getX(Kn)+oe.getX(On)+oe.getX(zi))/3,pn=(oe.getY(Kn)+oe.getY(On)+oe.getY(zi))/3;let Ps=0;pn>.335?Ps=1:Math.abs(Nt)>.29&&pn>-.2&&pn<.35?Ps=Nt>0?2:3:pn<-.44&&(Ps=Nt>=0?4:5),xe[Ps].push(Kn,On,zi)}const Ae=j.material,Ge=new ot,Ke=new ot;Ke.position.set(0,-.44,0),Ge.add(Ke);const $e=new st(Ct(Z,xe[0]),Ae);$e.position.set(0,.44,0),Ke.add($e);const yt=(hn,Kn,On,zi)=>{const Nt=new ot;Nt.position.set(Kn,On+.44,zi);const pn=new st(Ct(Z,hn),Ae);return pn.position.set(-Kn,-(On+.44),-zi),Nt.add(pn),Ke.add(Nt),Nt},mt=yt(xe[1],0,.335,0),wt=yt(xe[2],.29,.115,0),Wt=yt(xe[3],-.29,.115,0),Dt=yt(xe[4],.115,-.44,0),fn=yt(xe[5],-.115,-.44,0);return wt.rotation.z=-1.2,Wt.rotation.z=1.2,{root:Ge,rig:{hips:Ke,head:mt,armL:wt,armR:Wt,legL:Dt,legR:fn}}},vn=b=>{const U=mt=>{if(mt.isMesh)return mt;for(const wt of mt.children){const Wt=U(wt);if(Wt)return Wt}return null},j=U(b);if(!j)return null;const Z=j.geometry,oe=Z.getAttribute("position"),Se=Z.getIndex();if(!oe||!Se)return null;const xe=[[],[],[],[],[]];for(let mt=0;mt<Se.count;mt+=3){const wt=Se.getX(mt),Wt=Se.getX(mt+1),Dt=Se.getX(mt+2),fn=oe.getY(wt),hn=oe.getY(Wt),Kn=oe.getY(Dt);if(fn<-.38&&hn<-.38&&Kn<-.38)continue;const On=(oe.getX(wt)+oe.getX(Wt)+oe.getX(Dt))/3,zi=(fn+hn+Kn)/3,Nt=(oe.getZ(wt)+oe.getZ(Wt)+oe.getZ(Dt))/3;let pn=0;zi<-.17&&Nt>.055&&Nt<.34?pn=On<0?1:2:zi<-.2&&Nt<-.235&&Nt>-.46&&(pn=On<0?3:4),xe[pn].push(wt,Wt,Dt)}const Ae=mt=>{const wt=new Yt;for(const Wt of Object.keys(Z.attributes))wt.setAttribute(Wt,Z.getAttribute(Wt));return wt.setIndex(mt),wt.computeBoundingBox(),wt.computeBoundingSphere(),wt},Ge=j.material,Ke=new ot;Ke.add(new st(Ae(xe[0]),Ge));const $e=[],yt=new z;for(let mt=1;mt<=4;mt++){const wt=new Sn;for(const hn of xe[mt])wt.expandByPoint(yt.fromBufferAttribute(oe,hn));const Wt=wt.getCenter(new z),Dt=new ot;Dt.position.set(Wt.x,-.11,Wt.z);const fn=new st(Ae(xe[mt]),Ge);fn.position.set(-Dt.position.x,-Dt.position.y,-Dt.position.z),Dt.add(fn),Ke.add(Dt),$e.push(Dt)}return{root:Ke,legs:$e}},Pt=b=>{Rt(b.kind).then(U=>{if(!U||Oo)return;let j=null;if(b.kind==="cow"){const Z=vn(U);Z&&(j=nn(Z.root,{len:pt.cow.len}),b.legs=Z.legs)}j||(j=Jt(U,pt[b.kind]));for(const Z of b.group.children)Z.visible=!1;b.group.add(j),b.glb=j})},en=[],Mi=(b,U,j,Z)=>{const oe=new ot,Se=W(16775920),xe=W(15787216),Ae=W(14698554),Ge=W(15899182),Ke=W(2761504);L(oe,C.sph,Se,0,.3,0,.2,.2,.26);for(const mt of[-1,1])L(oe,C.sph,xe,mt*.17,.31,-.02,.07,.11,.14,{s:!1});for(let mt=0;mt<3;mt++)L(oe,C.cone,mt===1?xe:Se,(mt-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+mt*.1,0,(mt-1)*.35]});const $e=new ot;$e.position.set(0,.46,.15),oe.add($e),L($e,C.sph,Se,0,.06,.04,.13,.13,.13),L($e,C.sph,Ae,0,.19,.02,.055,.07,.09,{s:!1}),L($e,C.sph,Ae,0,-.04,.1,.035,.055,.035,{s:!1}),L($e,C.cone,Ge,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const mt of[-1,1])L($e,C.sph,Ke,mt*.085,.09,.085,.024,.024,.024,{s:!1});for(const mt of[-1,1])L(oe,C.cyl,Ge,mt*.07,.08,.02,.018,.16,.018,{s:!1});oe.position.set(b,0,U),s.add(oe);const yt={kind:"chicken",group:oe,glb:null,legs:null,gait:0,head:$e,tail:null,fluff:null,x:b,z:U,yaw:ft(0,Gi),tx:b,tz:U,hasTarget:!1,wait:ft(.4,1.8),phase:ft(0,5),speed:1.15,timer:j,slot:Z,eat:0,bubble:null};en.push(yt),Pt(yt)},fe=(b,U,j,Z)=>{const oe=new ot,Se=W(16249315,{rough:1,flat:!0}),xe=W(4207919),Ae=W(15781311,{rough:1}),Ge=W(1906452);L(oe,C.sph,Ae,0,.5,0,.24,.2,.3,{s:!1});const Ke=new ot;oe.add(Ke),L(Ke,C.puff,Se,0,.55,0,.34,.3,.42),L(Ke,C.puff,Se,.2,.58,.1,.2,.2,.24,{s:!1}),L(Ke,C.puff,Se,-.2,.58,.08,.2,.2,.24,{s:!1}),L(Ke,C.puff,Se,.16,.6,-.2,.2,.2,.22,{s:!1}),L(Ke,C.puff,Se,-.16,.62,-.2,.2,.2,.22,{s:!1}),L(Ke,C.puff,Se,0,.78,-.02,.22,.18,.26,{s:!1});const $e=new ot;$e.position.set(0,.64,.38),oe.add($e),L($e,C.sph,xe,0,0,.05,.15,.16,.17),L($e,C.puff,Se,0,.14,0,.11,.09,.11,{s:!1});for(const mt of[-1,1])L($e,C.sph,xe,mt*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,mt*.5]}),L($e,C.sph,W(16777215),mt*.07,.04,.2,.028,.032,.02,{s:!1}),L($e,C.sph,Ge,mt*.07,.04,.215,.016,.02,.012,{s:!1});for(const mt of[-1,1])for(const wt of[-1,1])L(oe,C.cyl,xe,mt*.15,.15,wt*.2,.055,.3,.055,{s:!1});oe.position.set(b,0,U),s.add(oe);const yt={kind:"sheep",group:oe,glb:null,legs:null,gait:0,head:$e,tail:null,fluff:Ke,x:b,z:U,yaw:ft(0,Gi),tx:b,tz:U,hasTarget:!1,wait:ft(.6,2),phase:ft(0,5),speed:.85,timer:j,slot:Z,eat:0,bubble:ce("🧶")};en.push(yt),Pt(yt)},Ie=(b,U,j,Z)=>{const oe=new ot,Se=W(16775150),xe=W(3814192),Ae=W(15972022),Ge=W(15918018),Ke=W(2301210);L(oe,C.sph,Se,0,.84,0,.42,.36,.62),L(oe,C.sph,xe,.34,.98,.12,.1,.2,.26,{s:!1}),L(oe,C.sph,xe,-.36,.78,-.18,.08,.2,.24,{s:!1}),L(oe,C.sph,xe,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const wt of[-1,1])for(const Wt of[-1,1])L(oe,C.cyl,Se,wt*.24,.26,Wt*.4,.09,.52,.09),L(oe,C.cyl,xe,wt*.24,.055,Wt*.4,.095,.11,.095,{s:!1});const $e=new ot;$e.position.set(0,1.02,.56),oe.add($e),L($e,C.box,Se,0,.12,.14,.32,.3,.34),L($e,C.box,Ae,0,0,.36,.3,.19,.18);for(const wt of[-1,1])L($e,C.sph,Ke,wt*.068,.03,.455,.024,.03,.02,{s:!1}),L($e,C.sph,Ke,wt*.13,.18,.31,.03,.035,.03,{s:!1}),L($e,C.sph,Se,wt*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,wt*.35]}),L($e,C.cone,Ge,wt*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-wt*.35]});const yt=new ot;yt.position.set(0,.9,-.58),oe.add(yt),L(yt,C.cyl,Se,0,-.22,0,.03,.46,.03,{s:!1}),L(yt,C.sph,xe,0,-.46,0,.06,.09,.06,{s:!1}),oe.position.set(b,0,U),s.add(oe);const mt={kind:"cow",group:oe,glb:null,legs:null,gait:0,head:$e,tail:yt,fluff:null,x:b,z:U,yaw:ft(0,Gi),tx:b,tz:U,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.85,timer:j,slot:Z,eat:0,bubble:ce("🥛")};en.push(mt),Pt(mt)},Ze=(b,U,j,Z)=>{const oe=new ot,Se=W(16033720),xe=W(14713755),Ae=W(2761504);L(oe,C.sph,Se,0,.42,0,.3,.28,.44);for(const $e of[-1,1])for(const yt of[-1,1])L(oe,C.cyl,xe,$e*.16,.12,yt*.26,.07,.24,.07,{s:!1});const Ge=new ot;Ge.position.set(0,.5,.34),oe.add(Ge),L(Ge,C.sph,Se,0,0,.05,.2,.19,.2),L(Ge,C.cyl,xe,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const $e of[-1,1])L(Ge,C.cone,Se,$e*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,$e*-.35]}),L(Ge,C.sph,Ae,$e*.085,.07,.16,.024,.028,.02,{s:!1});oe.position.set(b,0,U),s.add(oe);const Ke={kind:"pig",group:oe,glb:null,legs:null,gait:0,head:Ge,tail:null,fluff:null,x:b,z:U,yaw:ft(0,Gi),tx:b,tz:U,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.62,timer:j,slot:Z,eat:0,bubble:ce("🍄")};en.push(Ke),Pt(Ke)};Mi(8.45,1.55,3,0),Mi(10.2,2.05,6.5,1),Mi(11.8,-.85,10,2),fe(9.1,.55,5,3),fe(11.35,1,13,4),Ie(10.55,-.55,6,5),Ze(9.4,2.35,8,6);const et=(b,U)=>!(b<7.1||b>11.9||U<-2.6||U>3.3||b<9.05&&U<-1.05||b>10.65&&U<-1.75||b<8.8&&U>2),it=(b,U,j,Z,oe)=>{const Se=U-b.x,xe=j-b.z,Ae=Math.hypot(Se,xe);if(Ae<=.06)return!1;const Ge=Math.min(Ae,Z*oe);return b.x+=Se/Ae*Ge,b.z+=xe/Ae*Ge,b.yaw=Jo(b.yaw,Math.atan2(Se,xe),1-Math.exp(-7*oe)),b.phase+=oe*Z*4.4,!0},at=new ot;s.add(at);const dt=W(15909775),Ft=W(14240573),sn=W(4156853),Fi=W(16042847),Ao=W(7029800),Ks=W(2366488),us=[],Oi=[];for(const b of[-1,1]){const U=new ot;U.position.set(b*.115,.52,0),at.add(U),L(U,C.box,sn,0,-.2,0,.17,.4,.19),L(U,C.box,Ao,0,-.44,.035,.19,.15,.27,{s:!1}),us.push(U)}const ui=new ot;at.add(ui),L(ui,C.box,sn,0,.76,0,.5,.46,.34),L(ui,C.box,Ft,0,.98,0,.54,.2,.36),L(ui,C.box,sn,0,.92,.18,.28,.24,.03,{s:!1});for(const b of[-1,1])L(ui,C.sph,W(16767050,{rough:.5}),b*.09,.97,.2,.03,.03,.02,{s:!1});for(const b of[-1,1]){const U=new ot;U.position.set(b*.34,.97,0),ui.add(U),L(U,C.box,Ft,0,-.13,0,.15,.3,.17),L(U,C.sph,dt,0,-.34,0,.085,.085,.085,{s:!1}),Oi.push(U)}const bi=new ot;bi.position.set(0,1.13,0),ui.add(bi),L(bi,C.sph,dt,0,.12,0,.23,.23,.22);for(const b of[-1,1])L(bi,C.sph,Ks,b*.082,.15,.195,.03,.036,.02,{s:!1}),L(bi,C.sph,W(16095898),b*.14,.08,.172,.048,.036,.03,{s:!1});L(bi,C.sph,W(15774084),0,.09,.225,.038,.034,.03,{s:!1}),L(bi,C.cyl,Fi,0,.28,0,.43,.045,.43),L(bi,C.cyl,Fi,0,.4,0,.21,.21,.21),L(bi,C.cyl,W(14240573),0,.325,0,.222,.06,.222,{s:!1}),at.position.set(-3.25,0,3.85),at.rotation.y=.85;let ki=null,Ro=null;Rt("farmer").then(b=>{if(!b||Oo)return;const U=ut(b),j=U?nn(U.root,pt.farmer):Jt(b,pt.farmer);for(const Z of us)Z.visible=!1;ui.visible=!1,at.add(j),ki=j,U&&(Ro=U.rig)});const Xn=new ot;s.add(Xn);const xr=W(13208139),It=W(15982528),Rs=W(4863011);L(Xn,C.sph,xr,0,.38,0,.2,.19,.32),L(Xn,C.sph,It,0,.36,.2,.15,.15,.16,{s:!1});for(const b of[-1,1])for(const U of[-1,1])L(Xn,C.box,xr,b*.11,.1,U*.2,.075,.2,.075,{s:!1});const qn=new ot;qn.position.set(0,.56,.26),Xn.add(qn),L(qn,C.sph,xr,0,0,0,.16,.15,.15),L(qn,C.sph,It,0,-.035,.14,.085,.07,.11,{s:!1}),L(qn,C.sph,Ks,0,-.02,.24,.035,.03,.03,{s:!1});for(const b of[-1,1])L(qn,C.box,Rs,b*.13,.09,-.03,.07,.17,.06,{r:[0,0,b*.3],s:!1}),L(qn,C.sph,Ks,b*.07,.05,.13,.024,.028,.02,{s:!1});const $s=new ot;$s.position.set(0,.45,-.3),Xn.add($s),L($s,C.box,xr,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const bt={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};Xn.position.set(bt.x,0,bt.z);let Ia=null;Rt("dog").then(b=>{if(!b||Oo)return;const U=Jt(b,pt.dog);for(const j of Xn.children)j.visible=!1;Xn.add(U),Ia=U});const Tf=[],Af=[16767050,16777215,16224179,9425919,16757611];for(let b=0;b<5;b++){const U=new ot,j=W(Af[b],{rough:.6,emissive:Af[b],ei:.2}),Z=L(U,C.quad,j,-.1,0,0,.22,1,.16,{s:!1}),oe=L(U,C.quad,j,.1,0,0,.22,1,.16,{s:!1});s.add(U),Tf.push({g:U,w1:Z,w2:oe,cx:ft(-1.5,4),cz:ft(0,5.2),r:ft(1.2,3),sp:ft(.4,.8),ph:ft(0,6)})}const qc=520,Rf=15,Ki=new Float32Array(qc*6);{const b=Qo(99);for(let U=0;U<qc;U++){const j=b()*34-15,Z=b()*27-12,oe=b()*Rf;Ki[U*6]=j,Ki[U*6+1]=oe,Ki[U*6+2]=Z,Ki[U*6+3]=j+.06,Ki[U*6+4]=oe-.45,Ki[U*6+5]=Z}}const Cf=new Yt,Yc=new on(Ki,3);Yc.setUsage($0),Cf.setAttribute("position",Yc);const Pf=new Bc({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),Co=new lf(Cf,Pf);Co.frustumCulled=!1,Co.visible=!1,s.add(Co);let Yn=30,fs=0,hs=!1,Po=!0,vr=0,$i=!0,_r=0,yr=0,Lf=!1,If=!1,Lo=0,Da=0,Mr=0,Df=-1;const wi={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0},Ot={state:"idle",t:0,x:-9.6,z:5.9};let un=1,Io=1,Na=0,Do=0,Si=0,Ua=0,ds=0,No=0,Vt=0,Uo="",Fa=null;const ri={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0},We={x:-3.25,z:3.85,yaw:.85,phase:0,move:0,act:0},Zs=[],br=[],Oa=[],jc=26,Wp=22,Xp=18,Nf=26;let fi=null,Fo=null;const qp=b=>{if(!Fo)try{const U=b.createBuffer(1,Math.floor(b.sampleRate*2),b.sampleRate),j=U.getChannelData(0);for(let Ae=0;Ae<j.length;Ae++)j[Ae]=Math.random()*2-1;const Z=b.createBufferSource();Z.buffer=U,Z.loop=!0;const oe=b.createBiquadFilter();oe.type="highpass",oe.frequency.value=380;const Se=b.createBiquadFilter();Se.type="lowpass",Se.frequency.value=1900;const xe=b.createGain();xe.gain.value=0,Z.connect(oe).connect(Se).connect(xe).connect(b.destination),Z.start(),Fo={src:Z,gain:xe}}catch{Fo=null}},wr=()=>{if(!fi)try{const b=window.AudioContext??window.webkitAudioContext;b&&(fi=new b)}catch{fi=null}return fi&&fi.state==="suspended"&&fi.resume().catch(()=>{}),fi&&qp(fi),fi},Xt=(b,U=.12,j="sine",Z=.07,oe=0,Se=0)=>{const xe=fi;if(!xe)return;const Ae=xe.currentTime+Se,Ge=xe.createOscillator(),Ke=xe.createGain();Ge.type=j,Ge.frequency.setValueAtTime(b,Ae),oe&&Ge.frequency.exponentialRampToValueAtTime(Math.max(30,b+oe),Ae+U),Ke.gain.setValueAtTime(1e-4,Ae),Ke.gain.exponentialRampToValueAtTime(Z,Ae+.012),Ke.gain.exponentialRampToValueAtTime(1e-4,Ae+U),Ge.connect(Ke).connect(xe.destination),Ge.start(Ae),Ge.stop(Ae+U+.03)},Zi=(b=.12,U=.05,j=0)=>{const Z=fi;if(!Z)return;const oe=Z.currentTime+j,Se=Math.max(1,Math.floor(Z.sampleRate*b)),xe=Z.createBuffer(1,Se,Z.sampleRate),Ae=xe.getChannelData(0);for(let $e=0;$e<Se;$e++)Ae[$e]=(Math.random()*2-1)*(1-$e/Se);const Ge=Z.createBufferSource();Ge.buffer=xe;const Ke=Z.createGain();Ke.gain.value=U,Ge.connect(Ke).connect(Z.destination),Ge.start(oe)},_n={plant:()=>{Zi(.08,.05),Xt(300,.1,"triangle",.08,160)},harvest:(b=!1)=>{Xt(660,.09,"triangle",.07),Xt(880,.09,"triangle",.07,0,.07),Xt(b?1320:1100,.16,"triangle",.075,0,.14),b&&Xt(1760,.22,"sine",.06,0,.24)},egg:()=>{Xt(520,.08,"sine",.07,220)},milk:()=>{Xt(300,.12,"triangle",.08,180),Xt(520,.1,"triangle",.06,0,.09)},shear:()=>{Zi(.14,.06),Zi(.09,.045,.1),Xt(620,.1,"triangle",.06,120,.16)},feed:()=>{Zi(.07,.06),Zi(.07,.05,.1),Zi(.07,.055,.2),Xt(700,.12,"sine",.05,0,.26)},water:()=>{Zi(.16,.05),Xt(620,.1,"sine",.05,260,.03),Xt(880,.14,"sine",.04,320,.11)},cast:()=>{Zi(.09,.04),Xt(420,.12,"sine",.05,240)},bite:()=>{Xt(880,.08,"triangle",.07),Xt(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((b,U)=>Xt(b,.14,"triangle",.07,0,U*.08))},pet:()=>{Xt(720,.09,"sine",.05,180),Xt(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((b,U)=>{Xt(b,.22,"triangle",.08,0,U*.09),Xt(b*2,.18,"sine",.03,0,U*.09)})},goal:()=>{[784,988,1175].forEach((b,U)=>Xt(b,.16,"sine",.06,0,U*.07))},error:()=>{Xt(180,.1,"square",.035,-40)},ready:()=>{Xt(880,.08,"sine",.035)}},jn={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},Yp=(b,U)=>{const j=fi;if(!j||!Fo)return;const Z=$i&&j.state==="running"&&!document.hidden;if(Fo.gain.gain.setTargetAtTime(Z&&h?.075:0,j.currentTime,.45),!Z||hs)return;const oe=U>.38,Se=U<.22;if(jn.bird-=b,jn.bird<=0&&(jn.bird=ft(2.4,6.8),oe&&!h)){const xe=ft(2200,3300),Ae=2+Math.floor(Math.random()*3);for(let Ge=0;Ge<Ae;Ge++)Xt(xe+ft(-180,260),ft(.05,.09),"sine",ft(.009,.018),ft(420,950),Ge*ft(.09,.15))}if(jn.cricket-=b,jn.cricket<=0&&(jn.cricket=ft(1.1,3),Se&&!h)){const xe=ft(3900,4500),Ae=3+Math.floor(Math.random()*3);for(let Ge=0;Ge<Ae;Ge++)Xt(xe,.032,"sine",.007,0,Ge*.075)}if(jn.moo-=b,jn.moo<=0&&(jn.moo=ft(10,22),!h)){const xe=en.find(Ae=>Ae.kind==="cow"&&Math.hypot(Ae.x-We.x,Ae.z-We.z)<12);if(xe){const Ae=Vn(1-Math.hypot(xe.x-We.x,xe.z-We.z)/14,.2,1)*.03;Xt(150,.17,"triangle",Ae,26),Xt(134,.62,"triangle",Ae*1.15,-50,.14)}}if(jn.cluck-=b,jn.cluck<=0&&(jn.cluck=ft(4,9),!h)){const xe=en.find(Ae=>Ae.kind==="chicken"&&Math.hypot(Ae.x-We.x,Ae.z-We.z)<8);if(xe){const Ae=Vn(1-Math.hypot(xe.x-We.x,xe.z-We.z)/10,.25,1)*.022;Xt(780,.055,"triangle",Ae,150),Xt(650,.07,"triangle",Ae,-50,.1),Math.random()<.6&&Xt(730,.055,"triangle",Ae,140,.24)}}if(jn.wave-=b,jn.wave<=0){jn.wave=ft(2.6,5.4);const xe=Math.hypot(We.x+10.3,We.z-6.3);if(xe<10.5&&!h){const Ae=Vn(1-xe/11.5,.2,1)*.03;Zi(.9,Ae),Zi(.65,Ae*.55,.32)}}};o("keydown",()=>{wr()}),o("pointerdown",()=>{wr()});const Kc=()=>{Po&&(Po=!1,k.classList.add("hide"),wr(),window.setTimeout(()=>{k.isConnected&&(k.style.display="none")},480))};G.addEventListener("click",b=>{b.preventDefault(),b.stopPropagation(),Kc()}),k.addEventListener("pointerdown",b=>{G.contains(b.target)||Kc()}),o("keydown",b=>{Po&&(b.code==="Enter"||b.code==="Space"||b.code==="KeyE")&&(b.preventDefault(),Kc())});let Oo=!1;a.addEventListener("abort",()=>{Oo=!0;try{fi?.close()}catch{}});const Fn=(b,U=1.9)=>{P.textContent=b,Ua=U,P.style.opacity="1"},In=(b,U,j="#ffffff",Z=20,oe=1.1)=>{br.length>34&&br.shift().el.remove();const Se=document.createElement("div");Se.className="farm-float",Se.textContent=U,Se.style.color=j,Se.style.fontSize=Z+"px",n.appendChild(Se),br.push({el:Se,pos:b.clone(),life:oe,max:oe,vel:1.15})},hi=(b,U,j=8,Z=3)=>{for(let oe=0;oe<j;oe++){let Se=Oa.find(Ge=>Ge.life<=0);if(!Se){if(Oa.length>=96)break;const Ge=new st(C.box,Oe(U[0]));Ge.castShadow=!1,s.add(Ge),Se={mesh:Ge,v:new z,spin:new z,life:0,max:1},Oa.push(Se)}Se.mesh.visible=!0,Se.mesh.material=Oe(U[oe%U.length]),Se.mesh.position.set(b.x+ft(-.15,.15),b.y+ft(-.1,.15),b.z+ft(-.15,.15));const xe=ft(0,Gi),Ae=ft(.4,1)*Z;Se.v.set(Math.cos(xe)*Ae*.7,ft(.6,1.3)*Z,Math.sin(xe)*Ae*.7),Se.spin.set(ft(-8,8),ft(-8,8),ft(-8,8)),Se.max=Se.life=ft(.55,.95),Se.mesh.scale.setScalar(ft(.06,.11))}},$c=()=>un===1?150:un===2?320:0,Sr=[{text:"Planta tu primer cultivo",done:()=>ri.planted>=1},{text:"Cosecha 3 cultivos",done:()=>ri.harvests>=3},{text:"Recoge 3 productos de tus animales",done:()=>ri.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>un>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>un>=3}],Uf=()=>{No=1,N.innerHTML=ds<Sr.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${Sr[ds].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},Ff=()=>{const b=Math.floor(f/1440)+1,U=Math.floor(f%1440),j=String(Math.floor(U/60)).padStart(2,"0"),Z=String(U%60).padStart(2,"0"),oe=h?"🌧️":U>=360&&U<1140?"🌤️":"🌙";x.textContent=`${oe} Día ${b} · ${j}:${Z}`},Zc=()=>{T.innerHTML=`<span>🌾<b>${wi.wheat}</b></span><span>🥕<b>${wi.carrot}</b></span><span>🍓<b>${wi.berry}</b></span><span>🎃<b>${wi.pumpkin}</b></span><span>🍈<b>${wi.melon}</b></span><span>🐟<b>${wi.fish}</b></span>`},ka=()=>{ne.forEach((b,U)=>{b.classList.toggle("sel",U===fs),b.classList.toggle("off",Yn<ks[U].cost)})},za=()=>{A.textContent=hs?"▶️":"⏸️",A.title=hs?"Reanudar (P)":"Pausar (P)",E.textContent=`⏩ ${ea[vr]}x`,E.classList.toggle("off",ea[vr]===1),S.textContent=$i?"🎵":"🔇",S.classList.toggle("off",!$i),S.title=$i?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",D.style.display=hs?"block":"none"},Of=b=>{hs!==b&&(hs=b,za())},kf=()=>{vr=(vr+1)%ea.length,za(),Fn(`Velocidad del tiempo: ${ea[vr]}x ⏩`,1.2),_n.ready()},zf=()=>{$i=!$i,za(),Fn($i?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),$i&&wr()},Er=()=>{(yr>2||yr<=0)&&(yr=2)},Cs=b=>{Yn+=b,Na=1,b<0&&(Do=.35),_.textContent=String(Yn),ka(),Er()},Bf=()=>{bn.group.visible=un===1,si.visible=un===1,tn.visible=un>=2,Zt.visible=un>=3;const b=un>=3?vt:Mt;_i.front.material=b,_i.back.material=b,m.textContent=`🏡 Casa nivel ${un}`},jp=b=>{const U=ks[fs];if(Yn<U.cost){_n.error(),Do=.5,Fn(`Te faltan ${U.cost-Yn} 🪙 para sembrar ${U.name.toLowerCase()}`);return}Cs(-U.cost),b.state="growing",b.watered=!1,b.waterDrop.visible=!1,b.crop=U,b.stage=0,b.t=0,yi(b,0),ri.planted++,In(new z(b.x,1,b.z),`${U.icon} ${U.name}`,"#fff8e8",15),hi(new z(b.x,.3,b.z),[10119743,8146477,12552792],5,1.8),_n.plant()},Kp=b=>{const U=b.crop,j=Math.random()<.12,Z=j?U.sell*2:U.sell;Cs(Z),ri.harvests++,wi[U.id]++,Zc(),j&&ri.golden++,b.state="empty",b.t=0,b.watered=!1,b.waterDrop.visible=!1,b.glow.visible=!1,b.cropGroup&&(b.cropGroup.removeFromParent(),b.cropGroup=null),In(new z(b.x,1.25,b.z),j?`¡Dorada! +${Z} 🪙`:`+${Z} 🪙`,j?"#ffe36e":"#ffd84a",j?24:22),In(new z(b.x,.85,b.z),U.icon,"#ffffff",20,.9),hi(new z(b.x,.7,b.z),j?[16767050,16774056,16756778]:[16767050,16773560,9425770],j?18:11,2.8),_n.harvest(j),j&&Fn("¡Cosecha dorada! Ganas el doble ✨")},$p=()=>{if(un>=3){_n.error();return}const b=$c();if(Yn<b){_n.error(),Fn(`Faltan ${b-Yn} 🪙 para mejorar la casa`);return}Cs(-b),un++,Bf(),Io=0,_n.upgrade(),Fn(un===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const U=new z(-6.2,2.6,-2.9);hi(U,[16739179,16767050,6538685,16224179,9425770],28,5.6),hi(new z(-7.8,4.6,-3),[16767050,16777215],14,4.6),hi(new z(-4.6,4.6,-3),[16767050,16777215],14,4.6),In(new z(-6.2,4.8+un*1.1,-4.6),`¡Nivel ${un}!`,"#ffe36e",28,1.6)},Zp=b=>{if(b.timer>0){_n.error();return}const U=new z(b.x,b.kind==="cow"?1.45:1.05,b.z);ri.animalGoods++,b.kind==="cow"?(Cs(14),b.timer=Wp,In(new z(b.x,2.35,b.z),"+14 🥛","#ffd84a",21),hi(U,[16777215,16774089,12576511],9,2.2),_n.milk()):b.kind==="pig"?(Cs(12),b.timer=Xp,In(new z(b.x,1.5,b.z),"+12 🍄","#ffd84a",21),hi(U,[10119743,14266442,16033720],9,2.2),_n.shear()):(Cs(18),b.timer=jc,In(new z(b.x,1.6,b.z),"+18 🧶","#ffd84a",21),hi(U,[16777215,16249315,15721161],11,2.2),_n.shear()),In(new z(b.x,b.kind==="cow"?2.4:2,b.z),"❤️","#ff6b81",19)},Vf=()=>{if(Si>0){_n.error(),Fn(`El comedero estará listo en ${Math.ceil(Si)} s`);return}Si=Nf,Er(),Qe.visible=!1,_n.feed(),Fn("¡A comer! 🐔🐑🐄",1.6);for(const b of en)b.eat=4.8,b.wait=0,b.hasTarget=!1,b.kind==="chicken"?b.timer=Math.max(.8,b.timer-5):b.kind==="cow"?b.timer=Math.max(0,b.timer-9):b.timer=Math.max(0,b.timer-10),In(new z(b.x,b.kind==="cow"?1.9:b.kind==="sheep"?1.45:b.kind==="pig"?1.25:.95,b.z),"❤️","#ff6b81",b.kind==="chicken"?14:19,1.2);hi(new z(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8)},Hf=(b,U,j)=>{const Z=new ot;Z.position.set(b,.1,U),Z.scale.setScalar(.01),s.add(Z),L(Z,C.sph,W(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const oe=new st(C.ring,new Mn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));oe.rotation.x=-Math.PI/2,oe.position.y=.02,oe.scale.setScalar(.28),Z.add(oe),Zs.push({group:Z,x:b,z:U,age:j})},Jp=b=>{const U=Vn(b.x+Math.sin(b.yaw)*.42,7.05,11.9),j=Vn(b.z+Math.cos(b.yaw)*.42,-2.7,3.35);Hf(U,j,0),_n.egg(),Er()},Qp=b=>{b.watered||b.state!=="growing"||(b.watered=!0,b.waterDrop.visible=!0,b.t=Math.min(b.crop.grow,b.t+b.crop.grow*.3),Er(),In(new z(b.x,1,b.z),"💧 ¡Regada!","#8fd3ff",16),hi(new z(b.x,.45,b.z),[9425919,12576511,16777215],8,2),_n.water())},e0=()=>{const b=We.x+10.3,U=We.z-6.3,j=Math.hypot(b,U)||1;Ot.state="cast",Ot.t=ft(1.3,2.9),Ot.x=-10.3+b/j*1,Ot.z=6.3+U/j*.72,pe.position.set(Ot.x,.07,Ot.z),pe.visible=!0,Fe.position.set(Ot.x,.045,Ot.z),Fe.visible=!0,_n.cast(),Fn("🎣 Lanzas el anzuelo… espera a que pique",1.8)},t0=()=>{const b=CM();Ot.state="idle",Ot.t=0,pe.visible=!1,Fe.visible=!1,Cs(b.value),ri.fish++,wi.fish++,Zc(),In(new z(We.x,1.8,We.z),`${b.icon} +${b.value} 🪙`,"#ffe36e",23),In(new z(We.x,1.35,We.z),`${b.name}`,"#ffffff",16,1.3),hi(new z(We.x,1,We.z),b.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],b.id==="dorado"?20:12,3),_n.catch(),Fn(b.id==="dorado"?`✨ ¡Pez dorado! +${b.value} 🪙`:`¡Has pescado ${b.name.toLowerCase()}! +${b.value} 🪙`,2.2)},n0=()=>{bt.happy=2.2,ri.pets++,In(new z(bt.x,1.05,bt.z),"❤️","#ff6b81",24),In(new z(bt.x,1.35,bt.z),"¡Guau!","#fff8e8",15,1.1),hi(new z(bt.x,.7,bt.z),[16748453,16765404,16777215],9,2.3),_n.pet(),Er()},An=(b,U,j=-1/0,Z=1/0)=>typeof b=="number"&&Number.isFinite(b)?Vn(b,j,Z):U,Ba=()=>{if(!(Lf||Oo||!n.isConnected))try{localStorage.setItem(Gl,JSON.stringify({v:1,savedAt:Date.now(),coins:Yn,selected:fs,houseLevel:un,feedT:Si,goalIndex:ds,worldMinutes:f,isRaining:h,rainTimer:Lo,rainDuration:Da,rainCheckTimer:Mr,ambientOn:$i,pantry:{...wi},stats:{...ri},player:[We.x,We.z,We.yaw],plots:cn.map(b=>[b.state,b.crop.id,Math.round(b.t*100)/100,b.watered?1:0]),animals:en.map(b=>Math.round(Math.max(0,b.timer)*10)/10),eggs:Zs.map(b=>[b.x,b.z,b.age])}))}catch{}},i0=()=>{let b;try{const U=localStorage.getItem(Gl);if(!U)return!1;const j=JSON.parse(U);if(!j||typeof j!="object")return!1;b=j}catch{return!1}if(!b||b.v!==1)return!1;try{Yn=Math.round(An(b.coins,30,0,1e9)),fs=Math.round(An(b.selected,0,0,ks.length-1)),un=Math.round(An(b.houseLevel,1,1,3)),ds=Math.round(An(b.goalIndex,0,0,Sr.length)),Si=An(b.feedT,0,0,Nf),f=An(b.worldMinutes,540,0,1e9),h=b.isRaining===!0,Lo=An(b.rainTimer,0,0,7200),Da=An(b.rainDuration,0,0,7200),Mr=An(b.rainCheckTimer,10,0,10),$i=b.ambientOn!==!1;const U=b.pantry;if(U&&typeof U=="object"){const xe=U;for(const Ae of Object.keys(wi))wi[Ae]=Math.round(An(xe[Ae],0,0,1e9))}const j=b.stats;if(j&&typeof j=="object"){const xe=j;for(const Ae of Object.keys(ri))ri[Ae]=Math.round(An(xe[Ae],0,0,1e9))}if(Array.isArray(b.player)){const xe=An(b.player[0],We.x,-13,13),Ae=An(b.player[1],We.z,-11,11);He(xe,Ae)||(We.x=xe,We.z=Ae,We.yaw=An(b.player[2],We.yaw))}const Z=Array.isArray(b.plots)?b.plots:[];for(let xe=0;xe<cn.length&&xe<Z.length;xe++){const Ae=cn[xe],Ge=Z[xe];if(!Array.isArray(Ge))continue;const Ke=Ge[0]==="growing"||Ge[0]==="ready"?Ge[0]:"empty",$e=ks.find(mt=>mt.id===Ge[1]);if(Ke==="empty"||!$e)continue;Ae.crop=$e,Ae.state=Ke,Ae.watered=Ge[3]===1||Ge[3]===!0,Ae.t=An(Ge[2],0,0,$e.grow*6);const yt=$e.grow*(Ae.watered?.5:1);Ae.stage=Ke==="ready"||Ae.t>=yt?2:Ae.t>=yt*.45?1:0,yi(Ae,Ae.stage),Ae.glow.visible=Ke==="ready",Ae.waterDrop.visible=Ae.watered&&Ke==="growing"}const oe=Array.isArray(b.animals)?b.animals:[];en.forEach((xe,Ae)=>{xe.timer=An(oe[Ae],xe.timer,0,600)});const Se=Array.isArray(b.eggs)?b.eggs:[];for(const xe of Se.slice(0,8))Array.isArray(xe)&&Hf(An(xe[0],9,7.05,11.9),An(xe[1],.5,-2.7,3.35),An(xe[2],0,0,60));return!0}catch{return!1}},s0=()=>{let b=null;const U=xe=>{(!b||xe.score<b.score)&&(b=xe)};for(const xe of cn){const Ae=Math.max(Math.abs(We.x-xe.x)-.675,0),Ge=Math.max(Math.abs(We.z-xe.z)-.675,0),Ke=Math.hypot(Ae,Ge);Ke<.55&&U({kind:"plot",plot:xe,animal:null,score:Ke/.55+.2})}const j=Math.hypot(We.x+6.2,We.z+3.05);j<1.35&&U({kind:"door",plot:null,animal:null,score:j/1.35+.1});const Z=Math.hypot(We.x-7.75,We.z-2.65);Z<1.45&&U({kind:"trough",plot:null,animal:null,score:Z/1.45+.15});const oe=Math.hypot(We.x+10.3,We.z-6.3);if(Ot.state!=="idle"&&oe<3.6)return{kind:"pond",plot:null,animal:null,score:0};oe<3.05&&U({kind:"pond",plot:null,animal:null,score:oe/3.05*.5+.2});const Se=Math.hypot(We.x-bt.x,We.z-bt.z);Se<1.45&&U({kind:"dog",plot:null,animal:null,score:Se/1.45+.12});for(const xe of en){if(xe.kind==="chicken")continue;const Ae=xe.kind==="cow"?1.5:1.05,Ge=Math.hypot(We.x-xe.x,We.z-xe.z);Ge<Ae&&U({kind:xe.kind,plot:null,animal:xe,score:Ge/Ae+.15})}return b},r0=()=>{const b=Fa;b&&((b.kind!=="pond"||Ot.state==="idle")&&(We.act=1),b.kind==="plot"&&b.plot?b.plot.state==="empty"?jp(b.plot):b.plot.state==="ready"?Kp(b.plot):b.plot.watered?Fn("Esta parcela ya está regada 💧",1.2):Qp(b.plot):b.kind==="door"?$p():b.animal?Zp(b.animal):b.kind==="trough"?Vf():b.kind==="dog"?n0():b.kind==="pond"&&(Ot.state==="idle"?e0():Ot.state==="bite"?t0():Fn("Aún no pica… espera un poco 🎣",1.2)))},Jc=[];for(let b=0;b<12;b++){const U=new Rn({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),j=new st(C.puff,U);j.visible=!1,j.castShadow=!1,s.add(j),Jc.push({m:j,mt:U,v:new z,life:0,max:1})}let Qc=0;If=i0(),Bf(),_.textContent=String(Yn),ka(),Uf(),Ff(),Zc(),za(),If&&(Fn("💾 Partida recuperada",2.2),No=0),o("pagehide",()=>Ba()),o("beforeunload",()=>Ba()),document.addEventListener("visibilitychange",()=>{document.hidden&&Ba()},{signal:a});const el=new z,ps=new z,o0=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let Gf=1,Wf=1;const tl=(b,U,j)=>(el.set(b,U,j).project(e),{x:(el.x*.5+.5)*Gf,y:(1-(el.y*.5+.5))*Wf}),Xf=(b,U,j,Z,oe)=>{if(!b)return;if(!oe){b.style.display!=="none"&&(b.style.display="none");return}const Se=tl(U,j,Z);b.style.display="block",b.style.transform=`translate(-50%,-100%) translate(${Se.x.toFixed(1)}px,${(Se.y+Math.sin(Vt*4+U)*4).toFixed(1)}px)`};function a0(b){const U=Vn(b,0,.05);!Po&&r.has("KeyP")&&Of(!hs),r.has("KeyT")&&kf(),r.has("KeyM")&&zf();const j=hs||Po,Z=j?0:U*ea[vr];Vt+=Z,f+=Z*1.5,Math.floor(f)!==Df&&(Df=Math.floor(f),Ff());const oe=.5-.5*Math.cos(f%1440/1440*Gi);O.intensity=(1.55+.95*oe)*(1-.38*_r),we.intensity=(.85+.45*oe)*(1-.22*_r);const Se=.1;Lo-=Z;const xe=10;if(Mr=Mr-Z,Mr<=0&&(Mr=xe,!h&&Math.random()<Se*(xe/60))){h=!0,Da=ft(120,600),Lo=Da;for(const Dt of cn)Dt.state==="growing"&&!Dt.watered&&(Dt.watered=!0,Dt.waterDrop.visible=!0);Fn("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos",2.4)}if(h&&Lo<=0&&(h=!1,Fn("🌤️ Vuelve a salir el sol",1.8)),_r=Zo(_r,h?1:0,2.2,U),Co.visible=_r>.01,Co.visible&&(Pf.opacity=.46*_r,Z>0)){const Dt=15*Z;for(let fn=0;fn<qc;fn++){let hn=Ki[fn*6+1]-Dt;hn<0&&(hn+=Rf),Ki[fn*6+1]=hn,Ki[fn*6+4]=hn-.45}Yc.needsUpdate=!0}Yp(U,oe),yr-=U,yr<=0&&(Ba(),yr=20);const Ae=o0();Gf=Ae.w,Wf=Ae.h;const Ge=e.aspect||1,Ke=40;e.fov!==Ke&&(e.fov=Ke,e.near=.1,e.far=110,e.updateProjectionMatrix());const $e=Vn(13.6/(Math.tan(Gn.degToRad(Ke/2))*Ge),26,46),yt=Gn.degToRad(50),mt=2.2+(We.x-2.2)*.06,wt=-.8+(We.z+.8)*.05;e.position.set(mt,.6+Math.sin(yt)*$e,wt+Math.cos(yt)*$e),e.lookAt(mt,.6,wt),e.updateMatrixWorld();const Wt=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:-1;if(Wt>=0&&Wt!==fs&&(fs=Wt,ka()),j){q.style.display="none",Uo="";for(const Dt of cn)Dt.frame.visible=!1;Fa=null}else{let Dt=0,fn=0;(i.has("KeyW")||i.has("ArrowUp"))&&(fn-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(fn+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(Dt-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(Dt+=1);const hn=Math.hypot(Dt,fn);let Kn=0;if(hn>0){Dt/=hn,fn/=hn;const V=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,Ye=We.x,Gt=We.z,rn=We.x+Dt*V*Z;He(rn,We.z)||(We.x=rn);const Dn=We.z+fn*V*Z;He(We.x,Dn)||(We.z=Dn),Kn=Math.hypot(We.x-Ye,We.z-Gt),We.yaw=Jo(We.yaw,Math.atan2(Dt,fn),1-Math.exp(-14*Z))}We.phase+=Kn*3.2,We.move=Zo(We.move,Kn>1e-4?1:0,12,Z),We.act=Math.max(0,We.act-Z*3.2),at.position.set(We.x,0,We.z),at.rotation.y=We.yaw;const On=Math.sin(We.phase)*.7*We.move;if(us[0].rotation.x=On,us[1].rotation.x=-On,Oi[0].rotation.x=-On*.85,Oi[1].rotation.x=On*.85,Oi[0].rotation.z=.14+Math.sin(Vt*1.8)*.025,Oi[1].rotation.z=-.14-Math.sin(Vt*1.8)*.025,ui.position.y=Math.abs(Math.sin(We.phase))*.055*We.move+Math.sin(Vt*2)*.006,ui.rotation.x=We.move*.06,bi.rotation.y=Math.sin(Vt*.8)*.08*(1-We.move),ki){const V=We.move;if(Ro){const Ye=Ro,Gt=Math.sin(We.phase),rn=We.act>0?Math.sin(Vn(1-We.act,0,1)*Math.PI):0;Ye.hips.position.y=-.44+Math.abs(Gt)*.045*V+Math.sin(Vt*2.2)*.006,Ye.hips.rotation.x=V*.08+rn*.2,Ye.hips.rotation.z=Gt*.04*V,Ye.legL.rotation.x=Gt*.72*V,Ye.legR.rotation.x=-Gt*.72*V,Ye.armL.rotation.x=-Gt*.62*V+Math.sin(Vt*1.7)*.05*(1-V)-rn*1.5,Ye.armR.rotation.x=Gt*.62*V-Math.sin(Vt*1.7)*.05*(1-V)-rn*1.5,Ye.armL.rotation.z=-1.2-rn*.25,Ye.armR.rotation.z=1.2+rn*.25,Ye.head.rotation.x=-.03*V+Math.sin(Vt*1.3)*.03*(1-V)+rn*.22,Ye.head.rotation.y=Math.sin(Vt*.8)*.12*(1-V),ki.position.y=0,ki.rotation.set(0,0,0)}else ki.position.y=Math.abs(Math.sin(We.phase))*.07*V+Math.sin(Vt*2)*.008,ki.rotation.x=V*.1+Math.sin(We.phase*2)*.025*V,ki.rotation.z=Math.sin(We.phase)*.055*V,ki.rotation.y=Math.sin(Vt*.8)*.06*(1-V)}{const V=We.x-bt.x,Ye=We.z-bt.z,Gt=Math.hypot(V,Ye);let rn=0;if(Gt>1.75){const Qi=Math.min(6.4,2.5+(Gt-1.75)*1.9),di=bt.x,ko=bt.z,qf=bt.x+V/Gt*Qi*Z;He(qf,bt.z)||(bt.x=qf);const Yf=bt.z+Ye/Gt*Qi*Z;He(bt.x,Yf)||(bt.z=Yf),rn=Math.hypot(bt.x-di,bt.z-ko),bt.yaw=Jo(bt.yaw,Math.atan2(V,Ye),1-Math.exp(-10*Z)),bt.phase+=rn*4.2}else Gt>.5&&(bt.yaw=Jo(bt.yaw,Math.atan2(V,Ye),1-Math.exp(-4*Z)));if(Gt>11&&!He(We.x,We.z)){const Qi=We.x-Math.sin(We.yaw)*1.8,di=We.z-Math.cos(We.yaw)*1.8;He(Qi,di)||(bt.x=Qi,bt.z=di)}const Dn=rn>5e-4||Gt>1.75;bt.happy>0&&(bt.happy=Math.max(0,bt.happy-Z));const Tr=bt.happy>0,Js=Tr?Math.abs(Math.sin(Vt*9))*.22:0;Xn.position.set(bt.x,(Dn?Math.abs(Math.sin(bt.phase))*.07:0)+Js,bt.z),Xn.rotation.y=bt.yaw+(Tr?Math.sin(Vt*9)*.35:0),$s.rotation.y=Math.sin(Vt*(Tr?24:Dn?16:7))*(Tr?.7:Dn?.55:.35),qn.rotation.x=Dn?Math.sin(bt.phase*2)*.08:-.08+Math.sin(Vt*2)*.03,Ia&&(Ia.rotation.z=Dn?Math.sin(bt.phase)*.06:0,Ia.rotation.x=Dn?Math.abs(Math.sin(bt.phase))*.06:Math.sin(Vt*1.6)*.015)}const zi=Math.hypot(We.x+6.2,We.z+3.1)<2.5;Ln.rotation.y=Zo(Ln.rotation.y,zi?1.25:0,7,Z),Io<1&&(Io=Math.min(1,Io+Z*2.4),te.scale.setScalar(.9+.1*Ad(Io)));for(const V of cn){if(V.state==="growing"){V.t+=Z;const Ye=V.watered,Gt=1+(oe-.5)*1,rn=Ye?V.crop.grow*.5*Gt:V.crop.grow*Gt,Dn=V.t>=rn?2:V.t>=rn*.45?1:0;Dn!==V.stage&&(V.stage=Dn,yi(V,Dn)),V.t>=rn&&(V.state="ready",V.glow.visible=!0,In(new z(V.x,1.05,V.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(We.x-V.x,We.z-V.z)<9&&_n.ready())}V.cropGroup&&(V.pop<1&&(V.pop=Math.min(1,V.pop+Z*4.6)),V.cropGroup.rotation.z=Math.sin(Vt*1.7+V.col*1.3+V.row*.8)*(V.state==="ready"?.04:.022),V.cropGroup.position.y=.16+(V.state==="ready"?Math.sin(Vt*2.6+V.col+V.row)*.02:0),V.cropGroup.scale.setScalar(Math.max(.01,Ad(V.pop)))),V.state==="ready"&&(V.glowMat.opacity=.5+.3*Math.sin(Vt*4+V.col+V.row),V.sparkleT-=Z,V.sparkleT<=0&&(V.sparkleT=ft(1.2,2.4),Math.abs(V.x-We.x)+Math.abs(V.z-We.z)<11&&In(new z(V.x+ft(-.3,.3),1.15,V.z+ft(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const V of en){V.kind==="chicken"?V.timer<=0?Zs.length<8?(Jp(V),V.timer=ft(11,16)):V.timer=.6:V.timer-=Z:V.eat<=0&&(V.timer=Math.max(0,V.timer-Z));let Ye=!1;const Gt=V.slot%5,rn=7.02+Gt*.29,Dn=1.92+Gt%2*.12;if(V.eat>0)V.eat-=Z,Ye=it(V,rn,Dn,V.kind==="chicken"?2.7:V.kind==="sheep"?2:V.kind==="pig"?1.25:1.5,Z),Ye||(V.yaw=Jo(V.yaw,0,1-Math.exp(-8*Z)),V.head.rotation.x=.5+Math.sin(Vt*7+V.slot)*.1);else if(V.wait>0)V.wait-=Z;else if(V.hasTarget)Ye=it(V,V.tx,V.tz,V.speed,Z),Ye||(V.hasTarget=!1,V.wait=ft(1.1,3.2));else{const Js=V.kind==="cow";for(let Qi=0;Qi<14&&!V.hasTarget;Qi++){const di=ft(Js?7.7:7.1,Js?11.3:11.9),ko=ft(Js?-1.9:-2.6,Js?2.7:3.3);et(di,ko)&&Math.hypot(di-V.x,ko-V.z)>.7&&(V.tx=di,V.tz=ko,V.hasTarget=!0)}V.hasTarget||(V.wait=.4)}const Tr=Ye?Math.abs(Math.sin(V.phase))*(V.kind==="chicken"?.045:V.kind==="cow"?.05:.02):0;if(V.group.position.set(V.x,Tr,V.z),V.group.rotation.y=V.yaw,V.kind==="chicken"?(V.group.rotation.z=Ye?Math.sin(V.phase)*.1:0,V.eat<=0&&(V.head.rotation.x=Ye?Math.sin(V.phase*2)*.12:Math.max(0,Math.sin(Vt*2.6+V.slot*1.9))**3*.85)):V.kind==="sheep"&&V.fluff?(V.fluff.scale.setScalar(.42+.58*Vn(1-V.timer/jc,0,1)),V.head.rotation.x=Ye?Math.sin(V.phase*2)*.08:.06*Math.sin(Vt*1.4+V.slot)):(V.tail&&(V.tail.rotation.z=Math.sin(Vt*4.5+V.slot)*.35),V.eat<=0&&(V.head.rotation.x=Ye?Math.sin(V.phase*2)*.05:0)),V.glb){const Qi=V.eat>0&&Math.hypot(V.x-rn,V.z-Dn)<.4?.23+Math.sin(Vt*7+V.slot)*.05:Ye?Math.sin(V.phase*2)*.045:Math.sin(Vt*1.3+V.slot)*.015;if(V.glb.rotation.x=Zo(V.glb.rotation.x,Qi,10,Z),V.kind==="sheep"&&V.glb.scale.setScalar(.84+.16*Vn(1-V.timer/jc,0,1)),(V.kind==="cow"||V.kind==="pig")&&(V.glb.rotation.y=Math.sin(Vt*1.1+V.slot)*.04),V.legs){V.gait=Zo(V.gait,Ye?1:0,9,Z);const di=Math.sin(V.phase*2)*.58*V.gait;V.legs[0].rotation.x=di,V.legs[1].rotation.x=-di,V.legs[2].rotation.x=-di,V.legs[3].rotation.x=di,V.glb.rotation.z=Math.sin(V.phase)*.035*V.gait}}}for(let V=Zs.length-1;V>=0;V--){const Ye=Zs[V];Ye.age+=Z,Ye.group.scale.setScalar(Math.min(1,.15+Ye.age*3.2)*(1+Math.sin(Ye.age*5)*.035)),Ye.group.position.y=.1+Math.sin(Ye.age*3+Ye.x)*.015,Math.hypot(We.x-Ye.x,We.z-Ye.z)<.74&&(Cs(6),ri.animalGoods++,In(new z(Ye.x,.95,Ye.z),"+6 🥚","#ffd84a",18),hi(new z(Ye.x,.35,Ye.z),[16767050,16774872,16769902],7,2.2),_n.egg(),Ye.group.removeFromParent(),Zs.splice(V,1))}if(Si>0&&(Si-=Z,Si<=0&&(Si=0,Qe.visible=!0,Er())),Ot.state!=="idle"&&(Math.hypot(We.x+10.3,We.z-6.3)>3.7?(Ot.state="idle",Ot.t=0,pe.visible=!1,Fe.visible=!1):Ot.state==="cast"?(Ot.t-=Z,Ot.t<=0&&(Ot.state="bite",Ot.t=.95,_n.bite(),In(new z(Ot.x,.7,Ot.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Ot.t-=Z,Ot.t<=0&&(Ot.state="idle",pe.visible=!1,Fe.visible=!1,Fn("Se escapó el pez… 🐟",1.6)))),pe.visible){pe.position.y=.06+Math.sin(Vt*5.5)*.018+(Ot.state==="bite"?Math.abs(Math.sin(Vt*22))*.07:0);const V=1.5+Math.sin(Vt*(Ot.state==="bite"?12:4.2))*.25;Fe.scale.set(V,V,1),Fe.position.set(Ot.x,.045,Ot.z)}Fa=s0(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&r0(),r.has("KeyF")&&Vf();let Nt="",pn=!1,Ps=!1;for(const V of cn)V.frame.visible=!1;const Ji=Fa;if(Ji)if(Ji.kind==="plot"&&Ji.plot){const V=Ji.plot;if(V.frame.visible=!0,ps.set(V.x,1.15,V.z),V.state==="empty"){const Ye=ks[fs];Yn>=Ye.cost?Nt=`<kbd>E</kbd>Plantar ${Ye.icon} ${Ye.name}<span class="cost">${Ye.cost} 🪙</span>`:(pn=!0,Nt=`Sin monedas para ${Ye.icon} ${Ye.name} (${Ye.cost} 🪙)`)}else if(V.state==="growing"){const Ye=Math.max(0,V.crop.grow-V.t),Gt=Math.round(Vn(V.t/V.crop.grow,0,1)*100);V.watered?(pn=!0,Nt=`💧 ${V.crop.icon} ${V.crop.name} · ${Math.ceil(Ye)} s<span class="bar"><i style="width:${Gt}%"></i></span>`):Nt=`<kbd>E</kbd>Regar ${V.crop.icon} ${V.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${Gt}%"></i></span>`}else Nt=`<kbd>E</kbd>Cosechar ${V.crop.icon} ${V.crop.name}<span class="gain">+${V.crop.sell} 🪙</span>`}else if(Ji.kind==="door"){ps.set(-6.2,2.8,-2.95);const V=$c();un>=3?(pn=!0,Nt="🏡 ¡Casa al máximo nivel!"):Yn>=V?Nt=`<kbd>E</kbd>Mejorar casa · nivel ${un+1}<span class="cost">${V} 🪙</span>`:(pn=!0,Nt=`🏡 Nivel ${un+1} · faltan ${V-Yn} 🪙`)}else if(Ji.kind==="trough")ps.set(7.75,1.3,2.65),Si<=0?Nt='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(pn=!0,Nt=`🌾 Comedero listo en ${Math.ceil(Si)} s`);else if(Ji.animal){const V=Ji.animal;ps.set(V.x,V.kind==="cow"?2.25:V.kind==="pig"?1.3:1.5,V.z),V.kind==="cow"?V.timer<=0?Nt='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':(pn=!0,Nt=`🥛 Leche lista en ${Math.ceil(V.timer)} s`):V.kind==="pig"?V.timer<=0?Nt='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':(pn=!0,Nt=`🐷 Trufa lista en ${Math.ceil(V.timer)} s`):V.timer<=0?Nt='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':(pn=!0,Nt=`🧶 Lana lista en ${Math.ceil(V.timer)} s`)}else Ji.kind==="pond"?(ps.set(Ot.x,.5,Ot.z),Ot.state==="idle"?Nt="<kbd>E</kbd>Pescar en el estanque 🎣":Ot.state==="cast"?(pn=!0,Nt="🎣 Esperando que pique…"):(Ps=!0,Nt="<kbd>E</kbd>¡Tira del anzuelo ahora!")):Ji.kind==="dog"&&(ps.set(bt.x,1.2,bt.z),Nt="<kbd>E</kbd>Acariciar a Toby 🐶");if(Nt){const V=Nt+(pn?"|s":Ps?"|a":"|n");V!==Uo&&(Uo=V,q.innerHTML=Nt.replace(/🪙/g,l),q.classList.toggle("soft",pn),q.classList.toggle("alert",Ps),q.style.display="flex");const Ye=tl(ps.x,ps.y,ps.z);q.style.transform=`translate(-50%,-100%) translate(${Ye.x.toFixed(1)}px,${(Ye.y-12).toFixed(1)}px)`}else Uo!==""&&(Uo="",q.style.display="none");for(const V of en)V.bubble&&Xf(V.bubble,V.x,V.kind==="cow"?2.85:V.kind==="pig"?1.45:2,V.z,V.timer<=0&&V.eat<=0);Xf(he,-6.2,un===1?4.8:6.6,-5.9,un<3&&Yn>=$c());for(const V of Tf){const Ye=Vt*V.sp+V.ph;V.g.position.set(V.cx+Math.cos(Ye)*V.r+Math.sin(Ye*2.3)*.4,.9+Math.sin(Ye*3)*.25,V.cz+Math.sin(Ye*1.4)*V.r*.7),V.g.rotation.y=Math.sin(Ye)*.6;const Gt=Math.sin(Vt*22+V.ph)*.85;V.w1.rotation.z=Gt,V.w2.rotation.z=-Gt}if(Qc-=Z,Qc<=0){Qc=.5;const V=Jc.find(Ye=>Ye.life<=0);if(V){const Ye=-6.2+(un===1?1.7:1.45),Gt=un===1?4.52:6.16;V.m.position.set(Ye+ft(-.08,.08),Gt,-6-.85),V.v.set(ft(-.18,.26),ft(.75,1.05),ft(-.06,.1)),V.max=V.life=ft(2,2.8),V.m.visible=!0}}for(const V of Jc){if(V.life<=0){V.m.visible&&(V.m.visible=!1);continue}V.life-=Z;const Ye=Vn(1-V.life/V.max,0,1);V.m.position.addScaledVector(V.v,Z),V.m.scale.setScalar(.2+Ye*.85),V.mt.opacity=(1-Ye)*.62,V.life<=0&&(V.m.visible=!1)}for(const V of Oa){if(V.life<=0)continue;if(V.life-=Z,V.life<=0){V.mesh.visible=!1;continue}V.v.y-=9.5*Z,V.mesh.position.addScaledVector(V.v,Z);const Ye=.06;V.mesh.position.y<Ye&&(V.mesh.position.y=Ye,V.v.y*=-.35,V.v.x*=.6,V.v.z*=.6),V.mesh.rotation.x+=V.spin.x*Z,V.mesh.rotation.y+=V.spin.y*Z,V.mesh.rotation.z+=V.spin.z*Z,V.mesh.scale.setScalar(Math.max(.005,V.mesh.scale.x*(1-Z*.9)))}for(let V=br.length-1;V>=0;V--){const Ye=br[V];if(Ye.life-=Z,Ye.life<=0){Ye.el.remove(),br.splice(V,1);continue}Ye.pos.y+=Ye.vel*Z,Ye.vel=Math.max(.25,Ye.vel-Z*.9);const Gt=tl(Ye.pos.x,Ye.pos.y,Ye.pos.z),rn=1-Ye.life/Ye.max,Dn=rn<.16?.55+rn/.16*.6:1.15-Math.min(.15,(rn-.16)*.45);Ye.el.style.transform=`translate(-50%,-50%) translate(${Gt.x.toFixed(1)}px,${Gt.y.toFixed(1)}px) scale(${Dn.toFixed(3)})`,Ye.el.style.opacity=(rn>.7?Vn((1-rn)/.3,0,1):1).toFixed(2)}if(ds<Sr.length&&Sr[ds].done()){const V=ds===Sr.length-1;ds++,Uf(),Fn(V?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),_n.goal()}}Na=Math.max(0,Na-U*3.6),Do=Math.max(0,Do-U*2.2),g.style.transform=`scale(${(1+Na*.16).toFixed(3)}) rotate(${(Math.sin(Vt*55)*Do*7).toFixed(2)}deg)`,No=Math.max(0,No-U*2.5),N.style.transform=`translateX(-50%) scale(${(1+No*.07).toFixed(3)})`,Ua>0&&(Ua-=U,P.style.opacity=Vn(Ua/.35,0,1).toFixed(2))}return{update:a0,state:()=>({coins:Yn,seed:ks[fs].id,houseLevel:un,feedReady:Si<=0,plots:cn.map(b=>b.state==="empty"?"empty":`${b.crop.id}:${b.state}:${Math.round(Vn(b.state==="growing"?b.t/b.crop.grow:1,0,1)*100)}%`),animals:en.map(b=>`${b.kind}:${b.timer<=0?"ready":Math.ceil(b.timer)}`),eggs:Zs.length,player:[Number(We.x.toFixed(2)),Number(We.z.toFixed(2))],stats:ri,goal:ds,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:Ot.state,pantry:{...wi}})}};function LM(s){const e=new Set;s.background instanceof gn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Ni&&e.add(t),t instanceof Ta&&t.skeleton&&e.add(t.skeleton),t instanceof La&&e.add(t),"geometry"in t&&t.geometry instanceof Yt&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Ii){e.add(n);for(const i of Object.values(n))i instanceof gn&&e.add(i);if(n instanceof En)for(const{value:i}of Object.values(n.uniforms))i instanceof gn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function IM(s,e,t){const n=new dp;n.background=new ct(11458026);const i=new Un(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(p,g){window.addEventListener(p,_=>{l.isConnected&&!l.hidden&&g(_)},{signal:r.signal})}let f;function h(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(p){console.warn(p)}LM(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const p=new vo(16770493,2.3);p.position.set(4,8,3),n.add(new wa(15004927,11575703,1.8),p)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:h,failed:!1}}catch(p){throw h(),p}}function DM(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>IM(s,i,n.aspect);let a=o(),c=a;const l=new ot;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function h(){const y=!r();c.hud.hidden!==y&&(c.hud.hidden=y,y&&g());const w=c.scene,A=c.camera;t.background=w.background,t.environment=w.environment,t.fog=w.fog,A.getWorldPosition(n.position),A.getWorldQuaternion(n.quaternion),n.up.copy(A.up),(n.fov!==A.fov||n.zoom!==A.zoom||n.near!==A.near||n.far!==A.far)&&(n.fov=A.fov,n.zoom=A.zoom,n.near=A.near,n.far=A.far,n.updateProjectionMatrix())}function p(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function g(){c.keys.clear(),p()}function _(y){g(),c.scene.removeFromParent(),c.hud.remove(),c=y,l.add(c.scene),i.parentElement.append(c.hud),h()}try{_(a)}catch(y){throw a.dispose(),l.removeFromParent(),y}function m(y){if(y===(c!==a))return;const w=c;_(y?o():a),y||w.dispose(),e.parts.get("game")?.value===T&&e.bridge?.refreshSceneTree()}function d(){const y=c;_(o()),y===a&&(a=c),y.dispose(),e.parts.get("game")?.value===T&&e.bridge?.refreshSceneTree()}function M(y,w){if(!w)return c.keys.delete(y);c.keys.has(y)||(c.keys.add(y),c.pressed.add(y))}function v(y,w){const A=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=y*A,c.pointer.dy+=w*A}function x(y){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const w=i.getBoundingClientRect();!w.width||!w.height||(c.pointer.x=(y.clientX-w.left)*2/w.width-1,c.pointer.y=1-(y.clientY-w.top)*2/w.height)}window.addEventListener("summer:walk",y=>{const w=y.detail;if(!w||w.captured===!1)return g();w.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(w.dx)&&Number.isFinite(w.dy)&&v(w.dx,w.dy),!(typeof w.code!="string"||typeof w.down!="boolean")&&w.code!=="KeyN"&&(w.code==="MouseLeft"&&w.down?c.pressed.add("MouseLeft"):M(w.code,w.down))},{signal:f}),window.addEventListener("keydown",y=>{if(!r()||y.defaultPrevented||y.isComposing||y.metaKey||y.ctrlKey||y.altKey)return;const w=y.target===window?document.activeElement:y.target;if(!(w!==i&&w!==document.body&&w!==document.documentElement)){if(y.code==="Tab"||y.code==="Escape")return g();y.repeat||y.code==="KeyN"||(M(y.code,!0),(y.code==="Space"||y.code.startsWith("Arrow"))&&y.preventDefault())}},{signal:f}),window.addEventListener("keyup",y=>M(y.code,!1),{signal:f}),window.addEventListener("pointerdown",y=>{y.target!==i||y.button!==0||!r()||(x(y),M("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",y=>{y.target!==i||!r()||(x(y),v(y.movementX,y.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",y=>{y.button===0&&M("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",g,{signal:f,capture:!0}),window.addEventListener("blur",g,{signal:f}),window.addEventListener("focusin",y=>{y.target!==i&&g()},{signal:f}),window.addEventListener("summer:restart",d,{signal:f}),window.addEventListener("summer:settings",y=>{y.detail?.typing&&g()},{signal:f}),window.addEventListener("summer:scene",y=>{y.detail||g()},{signal:f}),document.addEventListener("visibilitychange",g,{signal:f});const T={collision:!1,testing:()=>c!==a,setMode:m,restart:d,update(y){c.pressed.has("KeyR")&&d(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(y)}catch(w){throw c.failed=!0,w}finally{p()}h()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(y){y.live!==void 0&&a.api.restore?.(y.live),y.test&&(_(o()),y.run!==void 0&&c.api.restore?.(y.run));for(const w of y.held??[])c.keys.add(w);c.pointer.x=y.x??0,c.pointer.y=y.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return T}const{cos:Vs,sin:Qn,exp:Yr,hypot:bf}=Math,ta=Gn.smoothstep;function kp(s,e){return bf((s+14)/24,(e+20)/13)+.027*Qn(s*.45)*Vs(e*.32)}function NM(s,e){const t=bf(s,e),n=24*Yr(-(((s-51)/34)**2+((e+68)/28)**2))+27*Yr(-(((s+75)/42)**2+((e+82)/36)**2))+12*Yr(-(((s-74)/36)**2+((e+12)/26)**2))+18*Yr(-(((s+57)/28)**2+((e-14)/42)**2))+9*Yr(-(((s+1)/24)**2+((e+99)/17)**2)),i=Qn(s*.083+e*.017)*Vs(e*.098)+.54*Qn(s*.21+e*.056)+.31*Qn(e*.17),r=(.22*Qn(s*.31+e*.19)+.11*Qn(e*.4)+ta(t,18,90)*(4.9+2.4*i)+n)*ta(t,1,9),o=2.55*Yr(-((s/11)**2+((e-1)/6.9)**2)),a=kp(s,e),c=2.9*(1-ta(a,.64,1.13)),l=(5.6+.45*i)*(1-ta(a,.12,.86));return(r+o)*ta(a,.91,1.3)-c-l}function UM(s,e){const t=new ot;t.name="Valley",s.add(t),s.fog=new Ea(13097706,26,167);const n=new vo(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new wa(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=Hd,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new mf;function r(Q,C=!0){const ve=i.load("./summer/"+Q+".png");return ve.wrapS=ve.wrapT=ss,ve.anisotropy=4,C&&(ve.colorSpace=yn),ve.repeat.set(72,72),ve}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new Ts(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),h=new ct,p=Q=>Q*(.4+.6*Math.abs(Q/180));for(let Q=0;Q<u.count;Q++){const C=p(u.getX(Q)),ve=p(u.getZ(Q)),W=NM(C,ve);u.setXYZ(Q,C,W,ve),l.attributes.uv.setXY(Q,C/360,ve/360);const De=.5+.23*Qn(C*.34+Qn(ve*.54))+.22*Vs(ve*.41+C*.19)+.1*Qn(C*1.6+ve*.83);h.setRGB(.62+.7*De,1.13+.32*De,.38+.19*De),h.multiplyScalar(.95+.13*Qn(C*.19+Vs(ve*.21))+.12*Qn(ve*.092+C*.14)),h.toArray(f,3*Q)}const g=Q=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(Q)*Math.abs(Q)*256/360/(.2+Math.sqrt(.04+Math.abs(Q)/300)))));function _(Q,C){const ve=g(Q)+g(C)*257,W=(Q-u.getX(ve))/(u.getX(ve+1)-u.getX(ve)),De=(C-u.getZ(ve))/(u.getZ(ve+257)-u.getZ(ve));return W+De<=1?u.getY(ve)*(1-W-De)+u.getY(ve+1)*W+u.getY(ve+257)*De:u.getY(ve+258)*(W+De-1)+u.getY(ve+1)*(1-De)+u.getY(ve+257)*(1-W)}l.setAttribute("color",new on(f,3)),l.computeVertexNormals();const m=new Rn({map:o,roughness:1,vertexColors:!0});m.onBeforeCompile=Q=>{Q.uniforms.reliefMap={value:a},Q.uniforms.rockMap={value:c},Q.vertexShader=`varying vec3 landPos; varying float slope;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 landPos=position; slope=1.-abs(normal.y);`),Q.fragmentShader=`uniform sampler2D reliefMap; uniform sampler2D rockMap; varying vec3 landPos; varying float slope;
`+Q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      `)};const d=new st(l,m);d.receiveShadow=!0,d.name="Meadow",t.add(d);let M=1277;const v=()=>(M=Math.imul(M,1664525)+1013904223>>>0)/4294967296,x=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],T=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],y=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],w=[[-8,-7,.86],[12,-13,1.2]],A=[];for(let Q=0;Q<135;Q++){const C=v()*Math.PI*2,ve=32+v()*79,W=ve*Qn(C),De=ve*Vs(C);if(kp(W,De)<1.15||Math.abs(W)<14&&De<0)continue;const Oe=W>13&&De<0||W<-47?T:x;Q<58?Oe.push([W,De,3+v()*6]):y.push([W,De,.5+v()*2.6]),Q%4===0&&w.push([W+2,De+1,1.2+v()])}for(const Q of[.41,1.72,2.35,3.81,5.74])for(let C=0;C<12;C++){const ve=Q+v()*.115;A.push([-14+23.4*Vs(ve),-20+12.6*Qn(ve),.4+v()*.67])}const E=Array.from({length:8},(Q,C)=>[Vs(C*Math.PI/8),Qn(C*Math.PI/8)]);function S(Q,C,ve){const W=Q==="rock_c",De=Q==="broad_a",Oe=ve.max.y-ve.min.y,L=ve.getCenter(new z),we=new Sn,O=[],de=new z;for(const Pe of C){if(Pe.material.alphaTest)continue;const Me=Pe.geometry.attributes.position;for(let He=0;He<Me.count;He++)de.fromBufferAttribute(Me,He).applyMatrix4(Pe.matrixWorld),!W&&de.y<=ve.min.y+.125*Oe&&we.expandByPoint(de),(W||de.y<=ve.min.y+Oe*(De?.36:.155))&&O.push(de.clone())}we.isEmpty()?L.y=ve.min.y:(we.getCenter(L),L.y=we.min.y);const le=E.map(([Pe,Me])=>{let He=1/0,ie=-1/0;for(const R of O){const $=R.x-L.x,ue=R.z-L.z;if(!W&&!De&&$*$+ue*ue>(.05*Oe)**2)continue;const Ee=$*Pe+ue*Me;He=Math.min(He,Ee),ie=Math.max(ie,Ee)}const I=Oe*.016;return[Pe,Me,Math.min(He,-I),Math.max(ie,I)]});return{center:L,outline:le}}const N=new Map,P=(Q,C)=>Q*256+C,D=6;function k(Q){const{x:C,z:ve,r:W}=Q,De=W+5;for(let Oe=Math.floor((C-De)/D);Oe<=Math.floor((C+De)/D);Oe++)for(let L=Math.floor((ve-De)/D);L<=Math.floor((ve+De)/D);L++){const we=P(Oe,L),O=N.get(we);O?O.push(Q):N.set(we,[Q])}}const G=(Q,C)=>N.get(P(Math.floor(Q/D),Math.floor(C/D)));function H(Q,C,ve=-1/0,W){const De=G(Q,C);if(!De)return!1;for(const Oe of De){if(ve>=Oe.top)continue;const L=Q-Oe.x,we=C-Oe.z;if(L*L+we*we>(Oe.r+.28)**2)continue;let O=!0;for(const[de,le,Pe,Me]of Oe.planes){const He=L*de+we*le;if(He<Pe-.28||He>Me+.28){O=!1;break}}if(O)return!0}return!1}function K(Q,C,ve,W,De=!1){const Oe=G(Q,C);if(!Oe)return!0;for(const{x:L,z:we,r:O}of Oe){const de=L-Q,le=we-C;if(De){if(de*de+le*le<(O+.75)**2)return!1}else if(Math.abs(de*W-le*ve)<3.2+O&&Math.abs(de*ve+le*W-.4)<3.1+O)return!1}return!0}const q=[],ne=new z,ce=[];function he(Q){if(!(ne.distanceToSquared(Q)<4)){ne.copy(Q);for(const C of ce)C()}}const Re=new Up;let Ne=!1;const re=new Set;function me(Q,C){const ve=C.map(()=>v()*Math.PI*2);Re.load("./summer/"+Q+".glb",({scene:W})=>{W.updateMatrixWorld(!0);const De=[],Oe=[],L=new Sn;if(W.traverse(ie=>{if(!(ie instanceof st))return;const I=ie.material;if(Ne){ie.geometry.dispose(),I.map?.dispose(),I.dispose();return}if(re.add(I),ie.parent?.name==="lod1"||ie.name==="lod1"){Oe.push(ie);return}De.push(ie),L.expandByObject(ie)}),Ne||L.isEmpty())return;const we=S(Q,De,L),O=C.map(([ie,I,R],$)=>{const ue=R/(L.max.y-L.min.y),Ee=ve[$],be=Qn(Ee),Be=Vs(Ee),ke=Q==="rock_c",pe=Q==="cattails",Fe=_(ie,I)-R*(ke?.43:pe?.083:.038),Y=new $t;if(Y.scale.setScalar(ue),Y.rotation.y=Ee,Y.position.set(ie,Fe-we.center.y*ue,I),Y.translateX(-we.center.x*ue),Y.translateZ(-we.center.z*ue),Y.updateMatrix(),!pe){const ge=we.outline.map(([Ce,Ue,Xe,X])=>[Ce*Be+Ue*be,Ue*Be-Ce*be,Xe*ue,X*ue]),B=Ce=>Math.max(-ge[Ce][2],ge[Ce][3]),J=bf(B(0),B(4)),ae=Fe+(L.max.y-we.center.y)*ue;if(k({x:ie,z:I,r:J,top:ae,planes:ge}),ke||Q==="broad_a"||Q==="fir_c"){const Ce=J+.42;q.push(new Sn(new z(ie-Ce,Fe-.42,I-Ce),new z(ie+Ce,ae+.42,I+Ce)))}}return Y.matrix}),de=new ht,le=new Uint8Array(C.length);function Pe(ie,I){const R=ie.material;R.alphaTest&&(R.alphaTest=.65,R.alphaToCoverage=!1,R.color.setRGB(.46,.66,.31),R.metalness=0,R.roughness=1);const $=new Ni(ie.geometry,R,C.length);return $.name=Q,$.castShadow=$.receiveShadow=!0,t.add($),()=>{$.count=0;for(let ue=0;ue<O.length;ue++)le[ue]===I&&$.setMatrixAt($.count++,de.multiplyMatrices(O[ue],ie.matrixWorld));$.visible=$.count>0,$.instanceMatrix.needsUpdate=!0,$.computeBoundingSphere()}}const Me=[...De.map(ie=>Pe(ie,0)),...Oe.map(ie=>Pe(ie,1))];function He(ie=!1){let I=ie;if(Oe.length)for(let R=0;R<C.length;R++){const[$,ue,Ee]=C[R],be=Gn.clamp(Ee*6,24,46)+(le[R]?-3:3),Be=($-ne.x)**2+(ue-ne.z)**2>be*be?1:0;Be!==le[R]&&(le[R]=Be,I=!0)}if(I)for(const R of Me)R()}He(!0),Oe.length&&ce.push(He),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return me("broad_a",x),me("fir_c",T),me("rock_c",y),me("bush_a",w),me("cattails",A),{ground:_,blocks:H,clearSite:K,avoidance:q,update:he,dispose(){Ne=!0,s.remove(t),n.shadow.dispose(),t.traverse(Q=>{Q instanceof st&&Q.geometry.dispose(),Q instanceof Ni&&Q.dispose()});for(const Q of re){for(const C of Object.values(Q))C instanceof gn&&C.dispose();Q.dispose()}for(const Q of[m,o,a,c])Q.dispose()}}}function FM(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new of(e,256,256,kc);t.wrapS=t.wrapT=ss,t.magFilter=t.minFilter=ai,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let h=i-o,p=r-a;h=h*h*(3-2*h),p=p*p*(3-2*p);const g=e[c+u]+h*(e[l+u]-e[c+u]),_=e[c+f]+h*(e[l+f]-e[c+f]);return(g+p*(_-g))/127.5-1}return{tile:t,noise:n}}function OM(s){const n=new Yt,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let h=0;h<896;h++){const p=h*Math.PI*2/896,g=a(p),_=-o(p),m=.86+.14*o(p*3)-c(a(5*p-.42+.46*a(p*9)))*.38,d=1+.21*a(7*p-.6)+.14*a(18*p);for(let M=0;M<=82;M++){const v=175+3.55*M,x=g*v,T=_*v,y=x+s(x*.014,T*.014)*11,w=T+s(T*.011,x*.011)*14;let A=0;for(let H=0,K=.016,q=1;H<5;H++,K*=2.14,q*=.48)A+=(.39-c(s(y*K+3.6*H,w*K+37)))*q;const E=36*d*f(-(((v-246)/45)**2)),S=122*m*f(-(((v-368)/61)**2)),N=u(1,M/10),P=(l(E,S)*(1+A*.41)+A*14)*N-8*(1-N)-48*l(0,1-M*.5),D=h*83+M;if(i[D*3]=x,i[D*3+1]=P,i[D*3+2]=T,M===82)continue;const k=(h+1)%896*83+M,G=(h*82+M)*6;r[G]=D,r[G+1]=k,r[G+2]=k+1,r[G+3]=k+1,r[G+4]=D+1,r[G+5]=D}}return n.setAttribute("position",new on(i,3)),n.setIndex(new on(r,1)),n.computeVertexNormals(),n}const kM=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,zp=`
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
`,zM=zp+`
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
`,BM=zp+`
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
`;function VM(s){const{tile:e,noise:t}=FM(),n={value:0};function i(a){return new En({uniforms:{field:{value:e},time:n},vertexShader:kM,fragmentShader:a})}const r=new st(new bo(900,36,18),i(zM));r.material.side=ei,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new st(OM(t),i(BM));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const ur=-.75;function HM(s,e,t){const n=new Un,i=new js(640,384,{type:e.extensions.has("EXT_color_buffer_float")?yo:rs}),r=new ht,o={value:0},a={value:new z(0,0,-100)},c={value:0},l=new En({uniforms:{glitterTint:{value:new ct(16777215)},lakeTint:{value:new ct(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:xi,forceSinglePass:!0,vertexShader:`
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
    `}),u=new st(new Ts(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,ur,-20),s.add(u);const f=GM(s,o,a),h=new z;let p=!1,g=-1;const _=new ht,m=new z,d=new z,M=new ht,v=new Sn().setFromObject(u),x=new ht,T=new Bs,y=new kt,w=new kt,A=new z,E=new z(0,1,0),S=new zc;let N=-1/0;function P(D){o.value=D,t.updateWorldMatrix(!0,!1);const k=h.x,G=h.z;h.setFromMatrixPosition(t.matrixWorld);const H=Math.max(.001,D-g),K=Math.hypot(h.x-k,h.z-G)/H,q=ur-h.y,ne=u.visible&&Math.abs(h.x+14)<28&&Math.abs(h.z+20)<17,ce=ne&&q>0;ne&&p!==ce&&g>=0&&K<30&&a.value.set(h.x,h.z,D);const he=ne&&q>-.56&&q<.7&&K<30;if(c.value=Gn.damp(c.value,he?Math.min(K*.42,1):0,4,H),g=D,p=ce,f.update(ce?q:0),!u.visible||ce){N=-1/0;return}const Re=t.matrixWorld,Ne=t.projectionMatrix;if(D>=N&&!e.shadowMap.needsUpdate&&x.equals(Ne)){const ve=D-N;if(ve<.2&&_.equals(Re)||ve<1/30-.001&&h.distanceToSquared(m)<1&&A.setFromMatrixColumn(Re,2).dot(d)>.993)return}if(S.setFromProjectionMatrix(M.multiplyMatrices(Ne,t.matrixWorldInverse)),!S.intersectsBox(v))return;n.position.copy(h),n.position.y=2*ur-n.position.y,n.up.setFromMatrixColumn(Re,1).reflect(E).negate(),A.setFromMatrixColumn(Re,2).negate().reflect(E),n.lookAt(A.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(Ne),T.set(E,-ur).applyMatrix4(n.matrixWorldInverse),y.set(T.normal.x,T.normal.y,T.normal.z,T.constant),w.set(Math.sign(y.x),Math.sign(y.y),1,1).applyMatrix4(t.projectionMatrixInverse);const re=y.dot(w);if(re<=1e-4)return;y.multiplyScalar(2/re);const me=n.projectionMatrix.elements;me[2]=y.x,me[6]=y.y,me[10]=y.z+1,me[14]=y.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const Q=e.getRenderTarget(),C=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),_.copy(Re),x.copy(Ne),m.copy(h),d.setFromMatrixColumn(Re,2),r.multiplyMatrices(Ne,n.matrixWorldInverse),N=D}finally{e.setRenderTarget(Q),e.shadowMap.autoUpdate=C,u.visible=!0}}return{level:ur,update:P,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function GM(s,e,t){const n=new ot;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:ur}},transparent:!0,depthWrite:!1,blending:ma},o=new Ea(1669245,.2,20);o.name="Water";const a=new ct(1669245),c=new ct(405582);let l=null;const u=new En({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `}),p=new Ni(new Di(.48,1.05,10,12,1,!0),h,48);let g=145;const _=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,m=new ht;for(let y=0;y<p.count;y++){const w=_()*Math.PI*2,A=Math.sqrt(_()),E=.25+_()*1.25;p.setMatrixAt(y,m.makeScale(E,1,E).setPosition(-15+22*A*Math.cos(w),ur-5,-23+12*A*Math.sin(w)))}p.frustumCulled=!1,n.add(p);const d=new Yt,M=new Float32Array(720*3);for(let y=0;y<M.length;y++)M[y]=_();d.setAttribute("position",new on(M,3));const v=new En({...r,vertexShader:`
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
    `}),x=new uf(d,v);x.frustumCulled=!1,n.add(x);function T(y){if(y<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,y/7.2)),o.far=Math.max(10,20-y*1.65),n.visible=!0;const w=s.getObjectByName("Meadow");w instanceof st?(f||(f=new st(w.geometry,u),n.add(f)),f.geometry=w.geometry,f.visible=w.visible):f&&(f.visible=!1)}return{update:T,dispose(){T(0),n.removeFromParent(),p.dispose(),p.geometry.dispose(),d.dispose();for(const y of[u,h,v])y.dispose()}}}const _o=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},Cd={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},WM=Gn.clamp,Pd=s=>s.toFixed(2)+"s";function XM(s,e,t,n,i,r){const o=new ot;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new Ra(.24),c=new Ca(.95,1,48).rotateX(-Math.PI/2),l=new Mn({color:16772523,toneMapped:!1}),u=new Mn({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:xi}),f=document.createElement("canvas");f.width=f.height=64;const h=f.getContext("2d"),p=h.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,245,187,.95)"),p.addColorStop(.27,"rgba(255,188,88,.63)"),p.addColorStop(1,"rgba(255,145,40,0)"),h.fillStyle=p,h.fillRect(0,0,64,64);const g=new Ou(f);g.colorSpace=yn;const _=new pp({map:g,depthWrite:!1,blending:ma,toneMapped:!1}),m=[1,.52].map(de=>{const le=new ot,Pe=new st(a,l);Pe.scale.set(de,de*1.48,de);const Me=new zm(_),He=new st(c,u);return He.position.y=.07,He.visible=de===1,le.add(Pe,Me,He),le.visible=!1,o.add(le),{beacon:le,jewel:Pe,glow:Me,ring:He,size:de}}),d=new st(a,l);d.scale.set(.7,1.15,.7),d.visible=!1,o.add(d);const M=new Ni(a,l,14),v=new $t;M.frustumCulled=!1,M.visible=!1,o.add(M);let x=1;function T(de){if(M.visible){if(x+=de,x>=.64){M.visible=!1;return}for(let le=0;le<M.count;le++){const Pe=le*2.4,Me=(.36+2.2*x)*(.86+.26*Math.sin(le));v.position.set(Math.cos(Pe)*Me,.85+x*(3.4+Math.sin(le*5))-7*x*x,Math.sin(Pe)*Me),v.rotation.set(x*5,Pe,x*3),v.scale.setScalar((.64-x)*.46),v.updateMatrix(),M.setMatrixAt(le,v.matrix)}M.instanceMatrix.needsUpdate=!0}}const y=document.createElement("div");y.hidden=!0,y.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(y);function w(de,le="#ffe3a4"){y.hidden!==!de&&(y.hidden=!de),y.textContent!==de&&(y.textContent=de),y.dataset.accent!==le&&(y.dataset.accent=le,y.style.color=le)}let A="ready",E="sprint",S=!0,N=34,P=N,D=0,k=0,G=0,H=0,K=0,q=!1,ne=0,ce=!1,he=0;const Re=()=>"summer.rowing.v1."+E;function Ne(){try{const de=Number(_o.getItem(Re()));ne=de>0&&de<=120?de:0}catch{ne=0}}Ne();function re(){A==="rowing"&&i?.finishChallenge(),A="ready",P=N,k=D=H=G=K=he=0,q=ce=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),m.forEach(de=>{de.beacon.visible=!1}),M.visible=d.visible=!1,y.hidden=!0}function me(de){const le=de&&typeof de=="object"?de:void 0,Pe=le?.route==="slalom"||le?.route==="circuit"?le.route:"sprint",Me=le?.seconds,He=typeof Me=="number"&&Number.isFinite(Me)?WM(Me,3,120):34;(E!==Pe||S!==(de!==!1))&&(E=Pe,S=de!==!1,re(),Ne()),He!==N&&(P=Math.max(0,P+He-N),N=He)}function Q(){A="rowing",e.setAttribute("data-rowing",""),k=D=G=0,P=N,n.setSparkBoost(0),i?.startChallenge()}function C(de){const le=r?.location();return S&&!!le&&n.available()&&!n.isAboard()&&!n.canBoard(de)&&de.y>=t-.3&&de.distanceToSquared(le)<=3.5**2}function ve(de){return A==="rowing"||!C(de)?!1:(Q(),K=3,!0)}function W(de){if(A=de,e.removeAttribute("data-rowing"),H=6,i?.finishChallenge(),q=de==="success"&&D>0&&(!ne||D<ne),q){ne=D;try{_o.setItem(Re(),String(ne))}catch{}}de==="timeout"&&n.setSparkBoost(0)}const De=new AbortController,{signal:Oe}=De;function L(){if(!(!S||!n.available()||!n.isAboard())){if(!n.relaunch()){he=2;return}re()}}window.addEventListener("summer:restart",re,{signal:Oe}),window.addEventListener("keydown",de=>{de.code!=="KeyR"||de.repeat||de.isComposing||de.ctrlKey||de.altKey||de.metaKey||de.defaultPrevented||de.target instanceof HTMLElement&&de.target.matches("input,textarea,[contenteditable=true]")||L()},{signal:Oe}),window.addEventListener("summer:walk",de=>{const le=de.detail;le?.code==="KeyR"&&le.down&&le.captured!==!1&&L()},{signal:Oe});function we(de,le,Pe,Me,He){if(me(He),!S)return;const ie=n.isAboard(),I=n.available()&&!document.hidden;ie&&!ce&&(K=4),e.hasAttribute("data-rowing")!==(A==="rowing")&&e.toggleAttribute("data-rowing",A==="rowing"),ce=ie,A==="rowing"&&i?.syncChallenge?.(1-P/N);const R=!!He&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),$=I?le:0,ue=I&&C(Me),Ee=r?.location(),be=!ie&&(A==="rowing"||R),Be=be||!Ee;d.visible=!ie&&!n.canBoard(Me)&&(be||I&&(!!Ee||Me.z<-3)),d.visible&&(Be?d.position.fromArray(n.state().position):d.position.copy(Ee),d.position.y+=(Be?1.36:2.15)+.12*Math.sin(de*3),d.rotation.y=de*2);const ke=Cd[E],pe=ke[k];if(K=Math.max(0,K-$),he=Math.max(0,he-$),G=Math.max(0,G-$),A==="rowing"&&(P=Math.max(0,P-$),k>0&&(D+=$),P||W("timeout")),I&&ie&&pe&&(A==="ready"||A==="rowing")&&Math.hypot(Me.x-pe[0],Me.z-pe[1])<1.55){A==="ready"&&Q(),k++,G=.75,n.setSparkBoost(Math.min(k,4)*.75);const Fe=k===ke.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:k,final:Fe}})),M.position.set(pe[0],t,pe[1]),M.visible=!0,x=0,Fe&&W("success")}if(T(le),m.forEach(({beacon:Fe,jewel:Y,glow:ge,ring:B,size:J},ae)=>{const Ce=ke[k+ae];if(Fe.visible=!!Ce&&(A==="ready"&&(ie||R)||A==="rowing"),!Fe.visible)return;Fe.position.set(Ce[0],t,Ce[1]);const Ue=Math.sin(de*4+ae*1.5);Y.position.y=ge.position.y=1.12+.16*Ue,Y.rotation.set(.23*Math.sin(de),de*2,0),ge.scale.setScalar((2.3+.25*Ue)*J),B.scale.setScalar(1.39+.13*Ue)}),!I){y.hidden=!0;return}if(he)return w("Clear the launch spot to retry","#ffc1a5");if(A==="success"||A==="timeout")if(H-=le,H<=0)re();else{const Fe=ie?"   ·   R to retry":ue?"   ·   E to retry":"";return A==="timeout"?w("Time’s up"+Fe,"#ffc1a5"):w((q?"Personal best   ":"Finished   ")+Pd(D)+Fe,"#baffcf")}if(A==="rowing"){let Fe="";if(!ie)Fe=n.canBoard(Me)?"":"Reach the boat";else{const[Y,ge]=ke[k],B=n.state().heading,J=Math.atan2(Me.x-Y,Me.z-ge)-B,ae=Math.atan2(Math.sin(J),Math.cos(J));Fe=Math.abs(ae)>.51?ae>0?"← Left":"Right →":G?"Boost":""}return w([k+" / "+ke.length,Math.ceil(P)+"s",Fe].filter(Boolean).join("   ·   "),P<=6?"#ffc1a5":"#ffe3a4")}if(ue)return w("E   ·   Start the rowing challenge");if(ie&&K)return w("Row through the gold spark"+(ne?"   ·   Best "+Pd(ne):""));w("")}function O(){return{phase:A,route:E,seconds:N,remaining:P,elapsed:D,collected:k,feedback:G,resultTime:H,showIntro:K,wasAboard:ce,record:q}}return{collision:!1,talk:ve,update:we,reset:re,snapshot:O,state:()=>({phase:A,route:E,enabled:S,collected:k,total:Cd[E].length,remaining:P,elapsed:D,best:ne}),restore(de){A=de.phase,E=de.route??"sprint",N=de.seconds??34,P=de.remaining??N,D=de.elapsed??0,k=de.collected,G=de.feedback,H=de.resultTime,K=de.showIntro,ce=de.wasAboard??n.isAboard(),q=de.record??!1,Ne(),M.visible=d.visible=!1,m.forEach(le=>{le.beacon.visible=!1}),e.toggleAttribute("data-rowing",A==="rowing"),A==="rowing"?(i?.syncChallenge?.(1-P/N),n.setSparkBoost(Math.min(k,4)*.75)):i?.finishChallenge()},dispose(){De.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),y.remove(),M.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),_.dispose(),g.dispose()}}}const wf={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},Wl=["base","walls","wood","roof"],qM=new mf;function YM(s){const[e,t,n]=wf[s],i=new kt(1,1,1,0),r=new ct(t);let o=2;function a(u){const f=qM.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=yn),f.wrapS=f.wrapT=ss,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const Ld=new Map;function Sa(s){const e=Ld.get(s)??YM(s);return Ld.set(s,e),e}function jM(s,e=16777215){const t=Sa(s),n=new Rn({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new je(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",St.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const Pc={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function KM(){Pc.cottage.forEach(Sa);const s=setTimeout(()=>Object.keys(wf).forEach(Sa),1200);return()=>clearTimeout(s)}const Xl=new WeakMap;function $M(s,e="cottage",t,n){const r=(Object.hasOwn(Pc,e)?Pc[e]:Pc.cottage).map((c,l)=>{const u=t?.[Wl[l]];return Sa(u&&Object.hasOwn(wf,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=Xl.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new ct)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[Wl[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new kt(c.roughness,c.metal,c.relief,u))}),!Xl.has(s)&&(Xl.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";Wl.forEach((h,p)=>{l+=`uniform sampler2D base${p}, relief${p};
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
      `)})}const na=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function ZM(s,e,t,n,i){const r=new ot;r.name="Rowboat";const o=new z(1.9,e,-12.6),a=1.25;for(let Y=0;Y<10&&!Me(o.x,o.z,a,!0);Y++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=Sa("planks"),u=new Rn({map:c,color:2262916,roughness:.7}),f=new Rn({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),h=new Rn({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),p=new Rn({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),g=new Rn({color:"#e1cc9b",map:c,roughness:.75}),_=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],m=[];for(const[Y,ge,B,J]of _)for(const[ae,Ce]of na)m.push(ae*Y,B+J*(Math.abs(Ce)/1.86)**2,Ce*ge);const d=new Yt,M=[],v=[],x=na.length,T=[0];for(let Y=0;Y<x;Y++){const[ge,B]=na[Y],[J,ae]=na[(Y+1)%x];T.push(T[Y]+Math.hypot(J-ge,ae-B))}const y=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[Y,ge]of[0,0,4,0,1,1,1,2].entries()){const B=M.length;for(let J=0;J<x;J++){const ae=Y*x+J,Ce=Y*x+(J+1)%x;M.push(ae,ae+x,Ce+x,ae,Ce+x,Ce);const Ue=4*T[J]/T[x],Xe=4*T[J+1]/T[x],X=y[Y],Le=y[Y+1];v.push(Ue,X,Ue,Le,Xe,Le,Ue,X,Xe,Le,Xe,X)}d.addGroup(B,M.length-B,ge)}for(const[Y,ge,B]of[[0,-.3,0],[_.length-1,.105,3]]){const J=m.length/3;m.push(0,ge,0);const ae=M.length;for(let Ce=0;Ce<x;Ce++){const Ue=Y*x+Ce,Xe=Y*x+(Ce+1)%x;Y===0?M.push(J,Ue,Xe):M.push(J,Xe,Ue)}for(const Ce of M.slice(ae))v.push(m[3*Ce+2]/1.9,m[3*Ce]/.42);d.addGroup(ae,M.length-ae,B)}d.setAttribute("position",new zt(m,3)),d.setIndex(M),d.computeVertexNormals();const w=d.toNonIndexed();w.setAttribute("uv",new zt(v,2));const A=[u,f,h,p,g],E=new st(w,A);E.name="Painted hull",r.add(E);const S=[];function N(Y,ge,B,J,ae,Ce,Ue,Xe=r){const X=new As(ae,Ce,Ue),{position:Le,normal:te,uv:Te}=X.attributes,Ve=ae>Ue;for(let rt=0;rt<Le.count;rt++){const _t=Ve?Le.getX(rt):Le.getZ(rt),Bt=Ve?Le.getZ(rt):Le.getX(rt),Mt=Le.getY(rt),vt=Math.abs(Ve?te.getX(rt):te.getZ(rt))>.5,Lt=Math.abs(te.getY(rt))<.5;Te.setXY(rt,(vt?Bt:_t)/1.8+ge*1.7+J*.48,(Lt?Mt+Bt:Bt)/.37+ge*2.1+J*.65)}S.push(X);const qe=new st(X,Y);qe.position.set(ge,B,J),Xe.add(qe)}for(const[Y,ge,B]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])N(h,0,.245,Y,ge,.045,B*.65),N(p,0,.3,Y,ge,.074,B);for(const[Y,ge]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])N(f,Y,.12,-.015,.148,.033,ge);const P=new Gc;P.moveTo(.68,-.027),P.lineTo(.91,-.081),P.quadraticCurveTo(1.35,-.13,1.43,-.089),P.quadraticCurveTo(1.48,0,1.43,.089),P.quadraticCurveTo(1.35,.13,.91,.081),P.lineTo(.68,.027),P.closePath();const D=new Aa(P,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),k=new Di(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const Y of[D,k]){const{position:ge,uv:B}=Y.attributes;for(let J=0;J<ge.count;J++)B.setXY(J,ge.getX(J)/1.8+.22,Y===k?B.getX(J)*.32:ge.getZ(J)/.37+.25)}const G=[-1,1].map(Y=>{const ge=new ot;ge.name="Oar",ge.rotation.order="YXZ";const B=new st(k,h);return B.position.x=.12,ge.add(B,new st(D,f)),r.add(ge),N(h,Y*.755,.451,.09,.087,.052,.17),{pivot:ge,side:Y}}),H=new AbortController,{signal:K}=H,q=document.createElement("div");q.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",q.hidden=!0,t.append(q),s.add(r);let ne="";function ce(Y){if(Y!==ne&&(ne=Y,q.hidden=!Y,!!Y)){q.style.bottom=he?"10px":"54px",q.replaceChildren();for(const ge of Y.split("|")){const[B,J]=ge.split(":"),ae=document.createElement("kbd");ae.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",q.childNodes.length&&(ae.style.marginLeft="12px"),ae.textContent=B,q.append(ae,J)}}}let he=!1,Re=0,Ne=0,re=0,me=0,Q=0,C=!1,ve=!1,W=!1,De=!1,Oe=0,L=0;const we=()=>C&&!ve&&!W&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",Y=>{const ge=Y.detail;ve=!!ge?.underwater,W=!!ge?.flying},{signal:K});function O(Y){return!he&&!W&&!ve&&Math.hypot(Y.x-r.position.x,Y.z-r.position.z)<=2.85&&Math.abs(Y.y-e)<1.65}function de(Y,ge){const B=Y-r.position.x,J=ge-r.position.z;if(B*B+J*J>5)return!1;const ae=Math.cos(r.rotation.y),Ce=Math.sin(r.rotation.y),Ue=B*ae-J*Ce,Xe=B*Ce+J*ae,X=Xe-Gn.clamp(Xe,-1.02,.72);return Ue*Ue+X*X<1.07*1.07}const le=new z;function Pe(Y){if(!he)return!1;let ge=!1,B=!1;e:for(let J=1.32;J<2.85;J+=.24)for(let ae=0;ae<18;ae++){const Ce=r.rotation.y+ae*Math.PI/9,Ue=r.position.x+Math.cos(Ce)*J,Xe=r.position.z-Math.sin(Ce)*J,X=n(Ue,Xe);if(!(de(Ue,Xe)||X>e+1.1||i(Ue,Xe,Math.max(X,e-1.3),1.62))){if(X>=e){Y.set(Ue,X,Xe),B=!0;break e}ge||(le.set(Ue,Math.max(X,e-1.3),Xe),ge=!0)}}return!B&&!ge?!1:(B||Y.copy(le),he=!1,t.removeAttribute("data-riding"),Re=Ne=me=Q=0,!0)}function Me(Y,ge,B,J=!1){const ae=Math.sin(B),Ce=Math.cos(B);for(const[Ue,Xe]of na){const X=Y+.8*(Ue*Ce+Xe*ae),Le=ge+.8*(Xe*Ce-Ue*ae);if(n(X,Le)>=e-.23||!J&&i(X,Le,e-.3,1.6))return!1}return!0}function He(Y){const{position:ge,interact:B,throttle:J,steer:ae,dt:Ce}=Y;if(C=Y.active,De=O(ge),B&&we()){if(De)he=!0,t.setAttribute("data-riding","");else if(he){if(Pe(ge))return;Oe=2}}if(he){if(we()){Q=ae,me=Gn.damp(me,Math.max(Math.abs(J),Math.abs(ae)*.7),6,Ce);const Ue=(5.4+.55*Ne)*me,Xe=re;re+=Ce*(J<0?-1:1)*Ue;const X=ae?Math.PI:2*Math.PI;me>.28&&Math.floor(Xe/X)!==Math.floor(re/X)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:me})),Re=Gn.damp(Re,J*(J<0?2.05:3.8+Ne),2.2,Ce);const Le=r.rotation.y-ae*(1.1+Math.abs(Re)*.14)*Ce,te=r.position.x-Math.sin(Le)*Re*Ce,Te=r.position.z-Math.cos(Le)*Re*Ce;(Math.abs(Re)>.002||ae)&&(Me(te,Te,Le)?(r.position.x=te,r.position.z=Te,r.rotation.y=Le,L=0):(J>0&&(L=1.25),Re=0,ae&&Me(r.position.x,r.position.z,Le)&&(r.rotation.y=Le)))}else Re=Q=me=0;return Oe=Math.max(0,Oe-Ce),L=Math.max(0,L-Ce),ge.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const ie=new Ca(.84,1,18).rotateX(-Math.PI/2),I=new Mn({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),R=new Ni(ie,I,40);R.frustumCulled=!1,R.count=0,s.add(R);const $=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),ue=new $t;let Ee=0,be=0,Be=0;function ke(Y){const ge=Gn.clamp(Y-Be,0,.1);if(Be=Y,he&&me>.15&&Y-be>.064){be=Y;const J=Math.sin(r.rotation.y),ae=Math.cos(r.rotation.y);for(const{pivot:Ce,side:Ue}of G){const Xe=Ce.rotation.z<-.29,X=Ue*(Xe?1.94:.61),Le=Xe?-.32*Math.sin(re):1.3,te=$[Ee++%$.length];te.x=r.position.x+X*ae+Le*J,te.z=r.position.z-X*J+Le*ae,te.dx=ae*Ue*.38+J*Re*.12,te.dz=-J*Ue*.38+ae*Re*.12,te.age=0}}let B=0;for(const J of $){if(J.age>=1.2)continue;J.age+=ge;const ae=Math.min(1,J.age/1.2);ue.position.set(J.x+J.dx*ae,e+.045,J.z+J.dz*ae),ue.scale.setScalar((.055+ae*.72)*(1-ae)),ue.updateMatrix(),R.setMatrixAt(B++,ue.matrix)}R.count=B,R.visible=B>0,B&&(R.instanceMatrix.needsUpdate=!0)}function pe(){he=De=!1,r.position.copy(o),r.rotation.y=a,Re=Ne=me=re=Q=Oe=L=0;for(const Y of $)Y.age=2;R.count=0,R.visible=!1,t.removeAttribute("data-riding"),ce("")}function Fe(){if(!he||!we())return!1;const Y=Math.sin(a),ge=Math.cos(a);for(let B=0;B<=8;B++){const J=o.x-B*.45*Y,ae=o.z-B*.45*ge;if(Me(J,ae,a))return pe(),r.position.set(J,e,ae),he=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",pe,{signal:K}),{control:He,canBoard:O,disembark:Pe,reset:pe,available:we,relaunch:Fe,blocks:(Y,ge,B=e,J=1.62)=>!he&&B+J>e-.49&&B<e+.58&&de(Y,ge),isAboard:()=>he,setSparkBoost(Y){Ne=Y},snapshot:()=>({aboard:he,position:r.position.clone(),heading:r.rotation.y,speed:Re,stroke:re,effort:me,steer:Q,sparkBoost:Ne,underwater:ve,flying:W}),restore(Y){for(const ge of $)ge.age=2;R.count=0,R.visible=!1,Oe=L=0,r.position.copy(Y.position),r.rotation.y=Y.heading,t.toggleAttribute("data-riding",Y.aboard),{aboard:he,speed:Re,stroke:re,effort:me,steer:Q,sparkBoost:Ne=0,underwater:ve=!1,flying:W=!1}=Y},state:()=>({aboard:he,position:r.position.toArray(),heading:r.rotation.y}),update(Y,ge=!1){t.hasAttribute("data-riding")!==he&&t.toggleAttribute("data-riding",he),we()?ce(he?Oe?"S:Back into open water":L?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(ge||t.clientWidth<410?"":"|Tab:Chat"):De?"E:Board rowboat":""):ce(""),r.position.y=e+.025*Math.sin(Y*1.35),r.rotation.x=.017*Math.sin(Y*1.1+.4),r.rotation.z=.024*Math.sin(Y*1.48)-(he?Q*me*.022:0);for(const{pivot:B,side:J}of G)if(he){const ae=re+(J*Q>0?Math.PI:0);B.position.set(J*.766,.47,.09),B.rotation.y=(J<0?Math.PI:0)+J*Math.sin(ae)*me*.58,B.rotation.z=-.14-Math.cos(ae)*me*.3}else B.position.set(J*.415,.378,.61),B.rotation.y=Math.PI/2,B.rotation.z=0;ke(Y)},dispose(){H.abort(),t.removeAttribute("data-riding"),s.remove(r,R),ie.dispose(),I.dispose(),R.dispose(),d.dispose(),q.remove(),w.dispose();for(const Y of S)Y.dispose();D.dispose(),k.dispose();for(const Y of A)Y.dispose()}}}const JM=`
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
`,QM=`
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
`;function eb(s,e){const t={value:0},n=new En({vertexShader:JM,fragmentShader:QM,side:xi,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,h=r()*2*Math.PI,p=Math.cos(h)*f,g=Math.sin(h)*f,_=r(),m=2+Math.floor(r()*6);for(let d=0;d<m;d++){const M=p+r()-.5,v=g+r()-.5,x=e(M,v);x<-.15||Math.hypot(e(M+.2,v)-x,e(M,v+.2)-x)>.095||o.push(M,x-.06,v,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?_:r())}}const a=new Wg;a.setAttribute("position",new zt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new nx(new Float32Array(o),8);a.setAttribute("root",new mr(c,4,0)),a.setAttribute("tilt",new mr(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new ji(new z,35);const l=new st(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const yc=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],tb=`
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
`,nb=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function ib(s,e){const t=e.parentElement,n=new AbortController,i=new kt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function h(T,y,w){const A=s.getObjectByName(T);if(!(A instanceof st)||r.has(A))return;const E=A.material;if(!(E instanceof En))return;const S=E.fragmentShader,N="#include <colorspace_fragment>";if(!S.includes(w)||!S.includes(N))return;E.uniforms.summerSky={value:i};const P=`uniform vec4 summerSky;
`+S.replace(N,y+`
`+N);E.fragmentShader=P,E.needsUpdate=!0,r.set(A,()=>{E.fragmentShader===P&&(E.fragmentShader=S,delete E.uniforms.summerSky,E.needsUpdate=!0)})}function p(){for(const[T,y]of r)T.parent||(y(),r.delete(T));h("Clouds",tb,"float cover = smoothstep"),h("High country",nb,"vec3 mist = mix"),h("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function g(){const T=s.getObjectByName("Valley"),y=T?.children.find(E=>E instanceof vo),w=T?.children.find(E=>E instanceof wa);if(!(y instanceof vo&&w instanceof wa))return;const A={lamp:y.color.clone(),power:y.intensity,high:w.color.clone(),low:w.groundColor.clone(),fill:w.intensity};return{group:T,apply(E){const S=yc[E],N=S.id==="day"?A:S;y.color.set(N.lamp),y.intensity=N.power,w.color.set(N.high),w.groundColor.set(N.low),w.intensity=N.fill}}}let _,m,d;function M(T){if(f&&(p(),_?.group?.parent||(_=g())),s.fog instanceof Ea&&s.fog.name!=="Water"&&s.fog!==m&&(m=s.fog,d={fog:m.color.clone(),near:m.near,far:m.far},c=-1),c===T)return;const y=yc[T];_?.apply(T);const w=y.id==="day"?d:y;m&&w&&(m.color.set(w.fog),m.near=w.near,m.far=w.far);const A=s.getObjectByName("Lake");if(A instanceof st&&A.material instanceof En){const E=A.material.uniforms;E.glitterTint?.value.set(y.glitter),E.lakeTint?.value.set(y.water)}i.set(0,0,0,0).setComponent(T,1),c=T}function v(){}const x=T=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(T.child.name)&&(f=!0)};return s.addEventListener("childadded",x),s.addEventListener("childremoved",x),window.addEventListener("blur",v,{signal:n.signal}),window.addEventListener("summer:walk",T=>{const{code:y,down:w,captured:A}=T.detail??{};if(A===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(T,y){o=T;const w=Math.max(0,yc.findIndex(A=>A.id===y));(w!==a||w===l||performance.now()>u)&&(l=-1),a=w,M(l>=0?l:a)},state:()=>yc[a].id,dispose(){n.abort(),s.removeEventListener("childadded",x),s.removeEventListener("childremoved",x),c>0&&M(0);for(const T of r.values())T();r.clear()}}}const{sin:ql,cos:sb,PI:Yl,hypot:rb}=Math,Id=30;function ob(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=Dd(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=Dd(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function Dd(s,e,t,n){const i=new ot;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((ie,I)=>new z(ie,Id,30-I*21)),o=r.length-1,a=new Rn({color:6903148,flatShading:!0}),c=new Rn({color:8761973,flatShading:!0}),l=new Mn({color:16764248}),u=new Mn({color:16775900}),f=new Mn({color:5893628}),h=new Ra(1),p=new so(1,.018,5,40),g=new Di(1,1.04,.42,12),_=new Di(1,.5,2.6,12),m=new ot,d=[4.9,4.8,4.45,4,3.7,3.35];for(const[ie,I]of r.entries()){const R=new ot,$=d[ie];R.position.copy(I);const ue=new st(_,a),Ee=new st(g,c);Ee.position.y=-.21,Ee.scale.set($,1,$),ue.position.y=-1.72,ue.scale.set($*1.04,1,$*1.04);const be=new st(p,ie===o?l:u);be.scale.setScalar($*.89),be.rotation.x=Yl/2,R.add(ue,Ee,be);for(let Be=0;Be<8;Be++){const ke=Be*Yl/4,pe=new st(h,Be%4===0?f:a);pe.position.set(sb(ke)*$*.45,-2.5,ql(ke)*$*.45),pe.scale.set(1.24,2+.8*ql(ie*19+Be*4),1.24),R.add(pe)}i.add(R)}const M=new st(h,l),v=new st(p,u);M.scale.set(.48,.95,.48),v.scale.setScalar(1.08),m.add(M,v);const x=new st(p,f);x.rotation.x=Yl/2;const T=new st(new Di(.044,.024,1,6),f),y=new z(0,1,0),w=new z;i.add(m,x,T),s.add(i);const A=t.parentElement,E=document.createElement("div");E.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",A.append(E);const S=new AbortController,N={signal:S.signal};let P="available",D=!1,k=0,G=0,H,K=0,q=!1,ne=0,ce=!1;const he="summer.swing.relay.v1";try{ne=Number(_o.getItem(he))||0}catch{}const Re=r[0].clone(),Ne=Re.clone(),re=Re.clone();let me=0,Q=0,C=0,ve=0,W=1;const De=()=>n.riding()||A.hasAttribute("data-rowing")||A.hasAttribute("data-hand")||A.hasAttribute("data-direction"),Oe=ie=>ie.toFixed(2)+"s";function L(){if(H){const ie=n.snapshot();n.restore({...H,nativeCapture:ie.nativeCapture,keys:[],playing:ie.playing}),H=void 0}P="available",q=!1,A.removeAttribute("data-swing"),T.visible=!1}function we(){if(P=k===o?"finished":"ready",K=0,k===o){if(ce=!ne||G<ne,ce){ne=G;try{_o.setItem(he,String(ne))}catch{}}return}Ne.copy(Re),re.subVectors(r[k+1],Ne),W=re.length()/21.5,re.normalize(),m.position.copy(Ne).addScaledVector(re,9*W),m.position.y+=7+1.25,x.position.copy(r[k+1]),x.position.y+=.1}function O(){H??=n.snapshot(),k=0,G=0,q=!1,Re.copy(r[0]),A.setAttribute("data-swing",""),we();const ie=n.snapshot(),I=Math.atan2(-re.x,-re.z);n.restore({...ie,yaw:I,targetYaw:I,pitch:-.12,targetPitch:-.12})}function de(ie,I){if(ie==="KeyQ"&&!I){q=!1;return}if(!(!I||!n.captured()&&!D||De())){if(ie==="KeyR"&&H){O();return}ie!=="KeyQ"||q||(P==="available"&&O(),q=!0,P==="ready"&&(P="tethered",me=Q=ve=K=0,C=7))}}window.addEventListener("summer:walk",ie=>{const I=ie.detail;I?.captured===!1&&(q=!1),I?.code==="KeyB"&&I.down&&!D&&L(),I?.code&&de(I.code,I.down)},N),window.addEventListener("keydown",ie=>{!ie.repeat&&!ie.isComposing&&!ie.ctrlKey&&!ie.metaKey&&!ie.altKey&&!ie.defaultPrevented&&!(ie.target instanceof HTMLElement&&ie.target.matches("input,textarea,[contenteditable=true]"))&&de(ie.code,!0)},N),window.addEventListener("keyup",ie=>de(ie.code,!1),N),window.addEventListener("blur",()=>{q=!1},N),window.addEventListener("summer:restart",()=>{H=void 0,L(),D&&O()},N);function le(ie){if(K+=ie,P==="missed"){K>.53&&(Re.copy(r[k]),we());return}if(P!=="tethered"&&P!=="coasting")return;P==="tethered"&&!q&&(P="coasting",ve+=4.6,C+=1.2);const I=9-me,R=7-Q,$=rb(I,R)||.001,ue=(I*C+R*ve)/$,Ee=P==="tethered"&&$>9.4?Math.max(0,65*($-9.4)-5*ue):0;C+=ie*Ee*I/$,ve+=ie*(Ee*R/$-16),me+=C*ie;const be=Q;Q+=ve*ie,Re.copy(Ne).addScaledVector(re,me*W),Re.y+=Q,P==="coasting"&&be>=0&&Q<=0&&Math.abs(21.5-me)*W<d[k+1]*.92?(Re.y=Id,k++,we()):(Q<-7||K>3.35||me>27)&&(P="missed",K=0)}function Pe(ie,I){D!==I&&(D=I,L(),I&&!De()&&O()),H&&De()&&L();const R=D||n.captured();if(!!H&&R){P!=="finished"&&(k>0||P!=="ready")&&(G+=ie);const Be=Math.ceil(ie*120);for(let ke=0;ke<Be;ke++)le(ie/Be)}if(H){const Be=n.snapshot();n.restore({...Be,position:Re.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const ue=P==="tethered"&&K>=1.09&&K<1.87;if(M.rotation.y+=ie*2,m.visible=x.visible=!!H&&P!=="finished",x.scale.setScalar((d[k+1]??1)*(.62+.06*ql(6*K))),T.visible=P==="tethered",T.visible&&(w.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),T.position.lerpVectors(w,m.position,.5),w.subVectors(m.position,w),T.scale.y=w.length(),T.quaternion.setFromUnitVectors(y,w.normalize()),T.material=ue?l:f),E.hidden=!R||De(),E.hidden)return;const Ee=P==="available"?"Hold Q to swing across the sky islands":P==="finished"?(ce?"Personal best  ":"Finished  ")+Oe(G)+"   ·   R to retry":P==="missed"?"Missed   ·   Back to the last island":P==="tethered"?ue?"Release Q now":K<1.09?"Hold Q…":"Too late":P==="coasting"?"Coasting":"Hold Q to swing";E.style.color=ue?"#ffe388":"#fff";const be=H&&P!=="finished"?k+" / "+o+"   ·   "+Ee+"   ·   "+Oe(G):Ee;E.textContent!==be&&(E.textContent=be)}function Me(){if(H)return{home:H,phase:P,index:k,elapsed:G,age:K,record:ce,horizontal:me,vertical:Q,vx:C,vy:ve,start:Ne.clone(),position:Re.clone()}}function He(ie){H=ie.home,k=ie.index,k<o&&(Re.copy(ie.start),we()),Re.copy(ie.position),{phase:P,elapsed:G,age:K,record:ce,horizontal:me,vertical:Q,vx:C,vy:ve}=ie,q=!1,A.setAttribute("data-swing",""),Pe(0,!1)}return{save:Me,resume:He,state:()=>({phase:P,index:k,total:o,elapsed:G,best:ne}),update:Pe,dispose(){S.abort(),L(),E.remove(),i.removeFromParent();for(const ie of[a,c,l,u,f,h,p,g,_,T.geometry])ie.dispose()}}}const qt="#613925",Ai="#ac6739",Hs="#356564",ts="#efc58b",gi="#84786c",Wi="#ffebc4",fr="#4d4745",Sf="#b54f32",Bp=["",qt,Ai,Hs,ts,gi,Wi,fr,Sf];function ia(...s){return[new ct,...s.map((e,t)=>{const n=new ct(Bp[t+1]),i=new ct(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const jl={cottage:ia(qt,Ai,Hs,ts,gi,Wi,fr,Sf),brick:ia("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:ia("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:ia("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:ia("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},ab=new As,{sin:oi,cos:hr,atan2:Lc,hypot:Nd}=Math,or=Lc(1.84,2.7),es=.72,oo=.35,Ci=s=>.86*(1-s*s/25),Vp=.712,Qr=1.968,Ef=new WeakMap;function cb(s,e,t){const n=Ef.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*oi(n.age*11)+.07*oi(n.age*19);else if(!n.phase)return;const o=oi(s.rotation.y),a=hr(s.rotation.y),c=i*a-r*o,l=i*o+r*a-Qr,u=c*c+l*l,f=e.y-s.position.y,h=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);h&&!n.phase&&(n.swing=l<0?-1:1),n.open=h;const p=Gn.clamp(n.phase+t*(h?4:-2.1),0,1);if(n.phase===p)return;n.phase=p;const g=n.swing*Math.PI*.5*p*p*(3-2*p);return n.leaves[0].rotation.y=g,n.leaves[1].rotation.y=-g,!0}function lb(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??oo,u=l+o+.13;function f(m,d){const M=Math.max(0,m),v=Math.max(0,d);return M===0&&v===0||M*M+v*v<n*n}if(s==="tower"){if(l>9.42)return!1;const m=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(m+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,Ci(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const m=Math.max(0,Ci(t));return u<m-.39?!1:r!==void 0&&l<m-.06&&u>m-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(es-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const h=i&&Ef.get(i);if(!h||l>=2.55)return!1;const p=h.leaves[0].rotation.y,g=Vp-a,_=t-Qr;return f(Math.abs(g*hr(p)-_*oi(p)-.354)-.35,Math.abs(g*oi(p)+_*hr(p))-.061)}function ub(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,Ci(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return oo;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(oo+n)*(3.14-t)/.98-n}}function Hp(s,e="cottage",t,n=new Rn({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(jl,e)?jl[e]:jl.cottage;return $M(n,e,t,i),n}function fb(s,e,t){const n=s.children.find(i=>i instanceof st&&i.geometry.hasAttribute("finishStyle"));n instanceof st&&n.material instanceof Rn&&Hp(s.name,e,t,n.material)}function hb(s,e,t,n,i=0,r=0){const o=new ot;o.name=s;const a=e||Sf,c=Hp(s,t,n);s==="house"&&(c.shadowSide=is);const l=new Rn({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],h=[],p=[],g=new z,_=new ct,m=new z,d=new Yi;function M(P,D,k,G,H,K=1,q=1,ne=1,ce=0,he=0,Re=1,Ne=!1){_.set(D).multiplyScalar(Re);const re=P.attributes.position,me=s==="bridge"&&D===e,Q=Ne?4:[qt,Ai,Hs,ts].includes(D)||me?3:D===Wi?2:D===gi||D===fr?1:D==="#98472d"?5:0,C=me||Ne&&e?0:Math.max(0,Bp.indexOf(D)),ve=K>=q&&K>=ne?0:q>=ne?1:2,W=P instanceof Di?P.parameters:void 0,De=W?Math.PI*(W.radiusTop+W.radiusBottom):0;d.set(0,he,ce,"YZX");const Oe=new os().setFromEuler(d);for(let L=0;L<(P.index?.count??re.count);L++){const we=P.index?.getX(L)??L;g.fromBufferAttribute(re,we),g.set(g.x*K,g.y*q,g.z*ne),m.fromBufferAttribute(P.attributes.normal,we);const O=Q===3&&!W;if(O){const Pe=m.x?0:m.y?1:2,Me=Pe===ve?(ve+1)%3:ve,He=g.getComponent(Me),ie=g.getComponent(3-Pe-Me);h.push(He+k*.71+H,ie+G*.37+k-H*.23,0)}const de=Ne&&ce&&m.y;if(g.applyQuaternion(Oe),!O)if(W&&Math.abs(m.y)<.9999)h.push(P.attributes.uv.getX(we),g.y+G,De);else if(de){const Pe=Math.abs(g.x+k)*hr(or)+(4.9-g.y-G)*oi(or);h.push(g.z+H,-Pe*.325/.34,0)}else{m.applyQuaternion(Oe);const Pe=Math.abs(m.y)>.65,Me=Pe||Math.abs(m.z)>Math.abs(m.x)?g.x+k:g.z+H;h.push(Me,Pe?g.z+H:g.y+G,0)}p.push(Q,C),u.push(g.x+k,g.y+G,g.z+H);let le=1;if(s==="house"){const Pe=g.y+G;if(Q===2&&(le-=.2*Math.max(0,1-Math.abs(Pe-2.91)*1.7)),Pe<=.38&&Q>0&&Q<4){const Me=Math.max(Math.abs(g.x+k)/2.57,Math.abs(g.z+H)/1.98);le-=.23*Math.min(1,Math.max(0,Me-.5)*2)}}f.push(_.r*le,_.g*le,_.b*le)}}function v(P,D,k,G,H,K,q,ne=0,ce=0,he=1,Re=!1){M(ab,P,D,k,G,H,K,q,ne,ce,he,Re)}function x(P,D=c){const k=new Yt;k.setAttribute("position",new zt(u,3)),k.setAttribute("color",new zt(f,3)),D===c&&(k.setAttribute("finishUv",new zt(h,3)),k.setAttribute("finishStyle",new zt(p,2))),k.computeVertexNormals(),k.computeBoundingBox();const G=new st(k,D);return k.boundingBox.getCenter(G.position),k.center(),G.name=P,G.castShadow=G.receiveShadow=D===c,o.add(G),u.length=f.length=0,h.length=p.length=0,G}if(s==="bridge"){const P=Math.max(.32,i+.22);for(const D of[-5,5])v(gi,0,.025-P/2,D,2.96,P,.78);x("Stone abutments");for(const D of[-1.13,1.13])for(let k=-5;k<5;k++){const G=Ci(k+1)-Ci(k);v(qt,D,Ci(k+.5)-.18,k+.5,Nd(1,G)+.04,.34,.23,Lc(G,1),-Math.PI/2)}x("Arched supports");for(let D=0;D<4;D++){for(let k=0;k<8;k++){const G=-5+(D*8+k+.5)*10/32;v(e||Ai,0,Ci(G)+.05,G,.304,.12,2.72,Lc(-1.72*G,25),-Math.PI/2,.95+.11*oi(k*8))}x("Deck "+(D+1))}for(const D of[-1.22,1.22]){for(let k=-5;k<=5;k+=2){if(v(qt,D,Ci(k)+.51,k,.15,1.18,.15),v(ts,D,Ci(k)+1.1,k,.2,.07,.2),k===5)continue;const G=Ci(k+2)-Ci(k);for(const H of[.47,.96])v(Ai,D,Ci(k)+G*.5+H,k+1,Nd(2,G),.1,.12,Lc(G,2),-Math.PI/2)}x("Handrail")}return o}if(s==="tower"){let P=function(k,G,H,K,q,ne=!1){M(new Di(Math.max(.01,K),H,q,16,1,!1,Math.PI),k,0,G,0,1,1,1,0,0,1,ne)};const D=Math.max(1,i+.95);P(gi,.7-D/2,2.45,2.12,D),P(fr,.7,2.16,2.16,.18),x("Stone footing"),P(Wi,2.05,2.05,1.85,2.6),v(qt,0,1.25,2,.99,2.2,.24),v(Hs,0,1.19,2.14,.8,2,.07),v(gi,0,.17-D/2,2.28,1.3,D,.65),x("Gate"),P(gi,3.32,1.98,1.98,.23),P(Wi,4.58,1.85,1.8,2.4),P(qt,5.76,1.9,2.25,.42),x("Keep");for(let k=0;k<8;k++){const G=k*Math.PI/4;v(qt,1.82*oi(G),4.65,1.82*hr(G),.62,1.36,.15,0,G)}x("Window recesses");for(let k=0;k<8;k++){const G=k*Math.PI/4;v(ts,1.91*oi(G),4.65,1.91*hr(G),.36,1.11,.04,0,G)}x("Lanterns",l);for(let k=0;k<7;k++)P(a,6+k*.42,2.51-k*.34,1.98-k*.34,.48,!0);return P(ts,9,.15,.01,.8),x("Spire"),o}const T=Math.max(i,r,.15)+.35;v(gi,0,(.29-T)/2,0,5.52,T+.29,4.3);for(let P=0;P<3;P++){const D=(P+1)*(oo+r)/3-r;v(gi,0,(D-T)/2,2.975-P*.33,1.9,T+D,.34)}x("Stone footing");for(let P=0;P<16;P++){const D=(7*P%13-6)*.24;for(const[k,G]of[[-2.625,D],[D,2.625]])v(Ai,(k+G)/2,oo-.035,(P-7.5)*.27,G-k-.004,.07,.266,0,0,.84+.12*oi(P*9+k))}x("Floorboards");for(const P of[-1,1]){let D=function(H,K,q,ne){v(Wi,(H+K)/2,(ne+q)/2,P*1.98,K-H,ne-q,.24)};const k=P>0?[[-2.7,-es],[es,2.7]]:[[-2.7,2.7]];for(const[H,K]of k)D(H,K,oo,1.15),D(H,K,2.23,2.92);for(const[H,K]of[[-2.7,-2.18],[-1.18,-es],[es,1.18],[2.18,2.7]])D(H,K,1.15,2.23);P>0?D(-es,es,2.55,2.92):D(-es,es,1.15,2.23);const G=P*2.56;v(Wi,G,.75,0,.28,.8,3.72),v(Wi,G,2.575,0,.28,.69,3.72),v(Wi,G,1.69,-1.055,.28,1.08,1.61),v(Wi,G,1.69,1.305,.28,1.08,1.11)}const y=new Gc;y.moveTo(-2.7,0),y.lineTo(2.7,0),y.lineTo(0,1.84),y.closePath(),M(new Aa(y,{depth:4.2,bevelEnabled:!1}),Wi,0,2.91,-2.1),x("Lime plaster"),v(Ai,0,2.895,0,5.24,.08,4.04);for(const P of[-1,1]){for(const D of[-2.65,-.79,.79,2.65])v(qt,D,1.64,P*2.12,.14,2.64,.14);for(const D of[.36,2.88]){if(P>0&&D<1)for(const k of[-1,1])v(qt,k*1.77,D,2.12,2.1,.18,.17);else v(qt,0,D,P*2.12,5.65,.18,.17);v(qt,P*2.68,D,0,.16,.18,4.3)}v(qt,P*1.39,3.44,2.13,1.56,.13,.13,-P*.72),v(qt,P*.56,3.56,2.13,.11,1.35,.14)}for(const P of[-1.78,-.64,.64,1.78])v(qt,0,2.8,P,5.18,.15,.15);x("Oak frame"),v(qt,0,2.63,2.04,1.78,.16,.39);for(const P of[-1,1])v(qt,P*.79,1.45,1.965,.14,2.2,.3);v(Ai,0,2.72,2.42,1.82,.11,.83),v(qt,0,2.68,2.81,1.9,.13,.08),v(Ai,0,.36,2.025,1.45,.025,.44),x("Lintel and threshold");const w=[],A=es/5;for(const P of[-1,1]){const D=P*Vp;for(let G=0;G<5;G++)v(Hs,P*(G+.5)*A,1.45,Qr,A,2.2,.07,0,0,.88+.05*G);for(const G of[-1,1]){const H=Qr+.045*G;for(const K of[.49,1.2,2.39])v(Hs,P*.358,K,H,.69,.095,.028);for(const K of[.053,.66])v(Hs,P*K,1.45,H,.066,2.16,.024);for(const K of[.61,2.28]){v(fr,P*.48,K,H+G*.02,.44,.045,.025);for(const q of[.29,.59])v(ts,P*q,K,H+G*.037,.023,.023,.012)}v(fr,P*.114,1.376,H,.074,.21,.026),v(ts,P*.114,1.4,H+G*.045,.065,.065,.073)}const k=x("Painted door");k.geometry.translate(k.position.x-D,k.position.y,k.position.z-Qr),k.position.set(D,0,Qr),w.push(k)}for(const P of[-2.12,-.88])for(const D of[-1.78,-1.31])v(qt,P,.704,D,.083,.73,.083);v(qt,-1.5,.98,-1.54,1.36,.14,.54),v(Ai,-1.5,1.087,-1.54,1.47,.08,.65),v("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let P=0;P<4;P++)v(P%2?"#638e89":"#a76a39",-1.54+P*.059,1.137,-1.55+.035*oi(P*2),.115,.003,.056,0,P*.76);for(const P of[-.24,.24])v(ts,-1.45+P,1.15,-1.51,.04,.04,.38,0,.09);for(let P=0;P<3;P++){const D=1.13+P*.065;v(["#4a725d","#96422a","#415677"][P],-1.97,D+.033,-1.57,.269,.065,.35,0,.12*P),v("#fee4a3",-1.97,D+.033,-1.57,.262,.044,.358,0,.12*P)}v(gi,1.6,.405,-1.51,1.24,.11,.69),v("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const P of[1.1,2.1])v(gi,P,.79,-1.54,.21,.71,.59);v(gi,1.6,1.22,-1.54,1.22,.21,.6),v(qt,1.6,1.38,-1.51,1.24,.105,.7);for(const P of[-1,1])v(qt,1.6,.56,-1.48,.76,.1,.12,.12*P,.38*P);v("#98472d",0,.358,-.08,2.16,.013,1.78);for(const P of[-1,1]){v("#ecc389",0,.366,-.08+.79*P,2.04,.003,.038),v("#ecc389",.995*P,.366,-.08,.038,.003,1.56);for(let D=0;D<15;D++)v("#ddad7a",-.98+D*.14,.357,-.08+.922*P,.048,.009,.076);for(let D=-3;D<=3;D++)v("#e69957",D*.247,.366,-.08+.58*P,.11,.003,.11,0,.785)}for(let P=0;P<3;P++){const D=.62-.17*P;v(["#ebba70","#69423b","#317674"][P],0,.367+P*.002,-.08,D,.002,D,0,.785)}x("Map table, kilim and fireplace");const E=new Vc(1,1,6);for(let P=0;P<5;P++){const D=.19+Math.sin((P+1)*.51)*.27;M(E,P%2?"#ffac36":"#ffce59",1.34+P*.13,.57+D/2,-1.53,.099,D,.123,.2*oi(P))}const S=x("Glowing coals",l);S.geometry.translate(0,S.position.y-.57,0),S.position.y=.57,Ef.set(o,{leaves:w,phase:0,swing:1,open:!1,hearth:S,age:0});function N(P){function D(k,G,H){function K(q,ne,ce,he,Re,Ne,re){k?v(q,G*(2.56+he),ce,H+ne,re,Ne,Re):v(q,H+ne,ce,G*(1.98+he),Re,Ne,re)}if(P){K("#aed6ce",0,1.69,0,.93,1,.018);return}for(const q of[-1,1]){K(qt,q*.49,1.69,0,.075,1.13,.34),K(qt,0,1.69+q*.525,0,1.08,.08,.34),K(Hs,q*.675,1.69,.2,.29,1.05,.08);for(const ne of[1.38,2])K(qt,q*.675,ne,.26,.295,.055,.04)}K(Ai,0,1.1,.05,1.16,.1,.46),K(qt,0,1.69,0,.055,1,.09),K(qt,0,1.69,0,.94,.055,.09)}for(const k of[-1,1]){D(!0,k,.25);for(const G of[-1.68,1.68])D(!1,k,G)}}N(!1),v(qt,0,3.56,2.16,.96,.9,.16),x("Shutters"),N(!0),x("Glazing",new Rn({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const P of[-.2,.2])for(const D of[-.19,.19])v(ts,P,3.56+D,2.25,.35,.33,.04);x("Hearth light",l);for(const P of[-1,1]){v(qt,P*1.54,3.7,0,3.8,.16,5.04,-P*or);for(const D of[-2.54,2.54])v(Ai,P*1.54,3.7,D,3.88,.19,.1,-P*or)}x("Rafters");for(const P of[-1,1]){for(let D=0;D<11;D++){const k=(10.5-D)*.34,G=D%2*.5;for(let H=0;H<16+G;H++){const K=Math.max(0,H-G)*.314,q=Math.min(16,H+1-G)*.314,ne=(K+q)*.5-2.512;v(a,P*k*hr(or),4.9-k*oi(or),ne,.4,.085,q-K-.004,-P*(or+.075),0,1+.17*oi(D*7.8+H*32.5+P),!0)}}x("Clay shingles")}return v(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),v(gi,1.68,4.31,-.82,.56,1.97,.53),v(fr,1.68,5.25,-.82,.7,.14,.69),v(qt,1.68,5.33,-.82,.43,.04,.41),x("Ridge and chimney"),o}function db(s,e,t,n,i,r){return{update(o){},dispose(){}}}function pb(s){return{update(e,t=!1){},dispose(){}}}function mb(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new z,nearest:1/0})),i=new z,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function h(p,g,_,m){p.lerpVectors(g,_,(m-g.y)/(_.y-g.y))}return s.traverseVisible(p=>{if(!f||!(p instanceof st)||p instanceof Ni||p instanceof Ta)return;const g=p.geometry,_=g.getAttribute("position");if(!_)return;const m=g.index,d=g.drawRange.start,M=Math.min(m?.count??_.count,d+g.drawRange.count),v=3*Math.max(1,Math.ceil((M-d)/(3*Math.min(f,768))));function x(T,y){T.fromBufferAttribute(_,m?m.getX(y):y).applyMatrix4(p.matrixWorld)}for(let T=d;T+2<M&&f>0;T+=v){f--,x(i,T),x(r,T+1),x(o,T+2);const y=Math.min(i.y,r.y,o.y),w=Math.max(i.y,r.y,o.y);for(let A=0;A<n.length;A++){const E=n[A],S=e.min.y+u*(A+.45)/n.length;if(!(S>=y&&S<w)||(i.y>S==r.y>S?(h(a,i,o,S),h(c,r,o,S)):(h(a,i,r,S),i.y>S==o.y>S?h(c,r,o,S):h(c,i,o,S)),a.distanceToSquared(c)<4e-4))continue;const N=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(N)&&(N<E.nearest&&(E.nearest=N,E.target.copy(l)),E.lines.length<48&&E.lines.push(a.clone(),c.clone()))}}}),n.filter(p=>p.lines.length)}function Ud(s,e,t=()=>0,n=[],i=!0){const r=new ot;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new je},u={value:0},f={value:0},h=new AbortController,p={};function g(fe){typeof fe?.call=="boolean"&&(p.call=fe.call),typeof fe?.micMuted=="boolean"&&(p.micMuted=fe.micMuted),typeof fe?.speaking=="boolean"&&(p.speaking=fe.speaking)}g(window.__summerHints),window.addEventListener("summer:settings",fe=>{g(fe.detail)},{signal:h.signal});const _=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,m=new st(new bo(1,40,26),new En({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:_,fragmentShader:`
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
    `})),d=new st(new Ts(2,2),new En({uniforms:{t:o,work:c,voice:f},vertexShader:_,transparent:!0,depthWrite:!1,blending:ma,fragmentShader:`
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
    `}));r.add(m,d),s.add(r);const M=new Yt,v=new on(new Float32Array(1024*3),3),x=new on(new Float32Array(1024),1),T=new on(new Float32Array(1024),1);M.setAttribute("opacityScale",T),M.setAttribute("position",v),M.setAttribute("power",x);const y=new uf(M,new En({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));y.name="Summer • stardust",y.visible=!1,y.frustumCulled=!1,y.renderOrder=2,s.add(y);const w=new lf(new Yt,new Bc({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));w.name="Summer • survey",w.renderOrder=1,w.visible=!1,w.frustumCulled=!1,s.add(w);const A=new on(new Float32Array(6*488),3);w.geometry.setAttribute("position",A);let E=0,S=0;function N(fe,Ie,Ze=1){E>=x.count||Ze<=0||Ie<=.001||(v.setXYZ(E,fe.x,fe.y,fe.z),x.setX(E,Ie),T.setX(E++,Ze))}function P(fe,Ie){S>=A.count||(A.setXYZ(S++,fe.x,fe.y,fe.z),A.setXYZ(S++,Ie.x,Ie.y,Ie.z))}const{clamp:D,smoothstep:k,damp:G}=Gn,H=new z,K=new z,q=new z,ne=new z,ce=new z,he=new z,Re=new z,Ne=new z,re=new z,me=fe=>Math.max(-.75,t(fe.x,fe.z));let Q=!1,C=Number(i),ve=0,W=0,De=0,Oe=0,L=0,we=0,O=0,de=0,le=-10,Pe=0,Me=!1,He=!1;const ie=new z,I=new z,R=new z,$=new z,ue=new ht,Ee=new ht;let be=-1/0;const Be=new z,ke=new z;let pe=!1,Fe=0;const Y=[];let ge=[];const B=Array.from({length:28},()=>({at:new z,time:-1/0}));let J=-1,ae=!1,Ce=0,Ue=6,Xe=0,X=!1,Le=0,te=-10;const Te=new z,Ve=new os;let qe=!1;function rt(){if(qe)return!1;qe=!0;try{const fe="summer-world-first-flight";if(localStorage.getItem(fe))return!1;localStorage.setItem(fe,"1")}catch{}return!0}const _t=[];let Bt=0,Mt=0,vt=0;const Lt=new Map;let ii=0,Ln=0,bn;const si=new WeakMap,tn=[];let _i=!1,Zt;window.addEventListener("summer:locomotion",fe=>{_i=!!fe.detail?.riding},{signal:h.signal});const an=new pr,cn=new z,ln=new z;let Ui=!0;const Wn=()=>{Ui=!0};s.addEventListener("childadded",Wn),s.addEventListener("childremoved",Wn),window.addEventListener("summer:terrain-ready",Wn,{signal:h.signal});function ci(){if(Ui){Ui=!1,tn.length=0,Zt=void 0;for(const fe of n)tn.push(fe);for(const fe of s.children){if(fe.userData.summerPart==="boat"&&fe.name==="Rowboat"&&(Zt=fe),!fe.visible||typeof fe.userData.summerLevelId!="string")continue;let Ie=si.get(fe);Ie||(Ie=new Sn().setFromObject(fe).expandByScalar(.42),si.set(fe,Ie)),Ie.isEmpty()||tn.push(Ie)}}}function li(fe){for(const Ie of tn){if(!Ie.containsPoint(fe))continue;const{min:Ze,max:et}=Ie,it=fe.x-Ze.x<et.x-fe.x?Ze.x-.35:et.x+.35,at=fe.z-Ze.z<et.z-fe.z?Ze.z-.35:et.z+.35;Math.abs(fe.x-it)<Math.abs(fe.z-at)?fe.x=it:fe.z=at}fe.y=Math.max(fe.y,me(fe)+.78)}function xn(fe){li(fe);const Ie=r.position;an.direction.subVectors(fe,Ie).setY(0);const Ze=an.direction.length();if(Ze<.001)return;an.direction.divideScalar(Ze),an.origin.copy(Ie);let et=Ze;for(const it of tn){if(it.min.x>Ie.x+14||it.max.x<Ie.x-14||it.min.z>Ie.z+14||it.max.z<Ie.z-14)continue;an.origin.y=it.max.y-.01;const at=it.containsPoint(an.origin);if(!at&&!an.intersectBox(it,cn))continue;const dt=at?0:an.origin.distanceTo(cn);dt>Ze||dt>14||at&&Ie.y<it.max.y||(fe.y=Math.max(fe.y,it.max.y+.85),Ie.y<it.max.y+.1&&(et=Math.min(et,Math.max(0,dt-.4))))}et<Ze&&(fe.x=Ie.x+an.direction.x*et,fe.z=Ie.z+an.direction.z*et)}function yi(){an.origin.copy(ln),an.direction.subVectors(r.position,ln);let fe=an.direction.length();if(!(fe<1e-6)){an.direction.divideScalar(fe);for(const Ie of tn){if(Ie.min.x>ln.x+fe||Ie.max.x<ln.x-fe||Ie.min.z>ln.z+fe||Ie.max.z<ln.z-fe||Ie.containsPoint(ln)||!an.intersectBox(Ie,cn))continue;const Ze=cn.distanceTo(ln);if(!(Ze>fe)){fe=Math.max(0,Ze-.015),an.at(fe,r.position);for(const et of["x","y","z"])Math.min(Math.abs(cn[et]-Ie.min[et]),Math.abs(cn[et]-Ie.max[et]))<.001&&(K[et]=0)}}}}function Tn(){e.getWorldDirection(he).setY(0).normalize(),Ne.set(-he.z,0,he.x),H.copy(e.position).addScaledVector(he,5).addScaledVector(Ne,1.7),H.y=D(e.position.y-.37,me(H)+1.25,me(H)+2.8),ci(),li(H),r.position.copy(H),I.copy(H),he.subVectors(e.position,H),ve=Math.atan2(he.x,he.z),Q=!0}function F(fe,Ie){Q||Tn(),Oe=0,Bt=0,Mt=0,Y.length=0,q.copy(fe),Ie?ne.copy(Ie).multiplyScalar(.5).clampScalar(.25,20):(ne.set(1.6,1,1.6),q.y+=ne.y),Re.subVectors(e.position,q).setY(0),Re.length()<.3&&Re.set(1,0,0),Re.normalize(),Ne.set(-Re.z,0,Re.x);const Ze=Ne.dot(he.subVectors(r.position,q))>=0?1:-1,et=Math.min(12,Math.max(ne.x,ne.z))+1.4;H.copy(q).addScaledVector(Re,.88*et).addScaledVector(Ne,.47*Ze*et),H.y=Math.max(me(H),q.y-ne.y)+1.1+Math.min(ne.y*.6,1.5),ci(),li(H);const it=H.distanceTo(r.position);ae=it>4&&Lt.size===0&&rt(),pe=it>3&&Lt.size===0,Fe=0,ae?(e.getWorldDirection($),re.copy(e.position).addScaledVector($,4.2),re.y=Math.max(re.y-.2,me(re)+1.25),li(re)):pe&&(re.lerpVectors(r.position,H,.52).addScaledVector(Ne,Ze*Math.min(it*.15,2.4)),re.y=Math.max(me(re)+1.6,re.y+Math.min(2.9,.32*it)))}function ee(fe,Ie){ie.copy(fe),de=vt+1.7}function _e(){de=0}function ye(fe){Q||Tn(),!Me&&(H.copy(fe),ci(),li(H),I.copy(H),Pe=vt+2)}function se(fe,Ie){const Ze=e.position;if(_i&&Zt?.visible){const dt=Zt.rotation.y;return H.copy(Zt.position),H.x+=1.31*Math.cos(dt)-.85*Math.sin(dt),H.z-=1.31*Math.sin(dt)+.85*Math.cos(dt),H.y+=1.52+.065*Math.sin(1.6*fe),6}const et=Ie&&!He&&Ze.distanceToSquared(I)>625;if(He=Ie,(vt>=Pe||et)&&(Pe=vt+.3,R.subVectors(Ze,I),et||Math.abs(R.y)<1.65&&R.setY(0).lengthSq()<1.12)){e.getWorldDirection($).setY(0).normalize();const dt=$.z*R.x-$.x*R.z>0?1:-1;Ne.set(-$.z,0,$.x),I.copy(Ze).addScaledVector($,et?6:.9).addScaledVector(Ne,dt*(et?1.6:1.5)),I.y=D(Ze.y-.37,me(I)+1.25,me(I)+2.8),li(I),Pe=vt+1.3}const it=.54-.4*Math.max(O,Le);H.copy(I),H.x+=it*(.52*Math.sin(.62*fe)+.18*Math.cos(1.22*fe)),H.z+=it*.4*Math.sin(.88*fe),H.y+=.1*Math.sin(fe*1.6)+.11*O;const at=2.4+1.35*O;return Gn.lerp(at,5.4,k(H.distanceTo(r.position),1.8,8))}function ze(fe){fe.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const Ie=new z;let Ze,et=1/0;return fe.traverseVisible(it=>{if(!(it instanceof st)||it instanceof Ni||it instanceof Ta)return;const at=it.geometry;if(!at.attributes.position||!at.drawRange.count)return;at.boundingSphere||at.computeBoundingSphere();const dt=at.boundingSphere;if(!dt)return;Ie.copy(dt.center).applyMatrix4(it.matrixWorld);const Ft=Ie.distanceTo(e.position),sn=dt.radius*it.matrixWorld.getMaxScaleOnAxis();if(Ft>80||sn<.01*Ft||sn>Math.min(12,.72*Ft)||(Ie.project(e),Math.abs(Ie.x)>1||Math.abs(Ie.y)>1||Math.abs(Ie.z)>1))return;const Fi=Ie.x**2+Ie.y**2+.005*Ft;Fi<et&&(Ze=it,et=Fi)}),Ze}function Je(fe){if(!(!fe||fe===r||fe===w||fe===y)){if(fe.userData.summerPart==="game"){const Ie=ze(fe);if(!Ie)return;fe=Ie}si.delete(fe),Wn(),Lt.set(fe.userData.summerLevelId??fe.uuid,fe),Ln=Math.min(.16,3/Lt.size)}}function Qe(fe){for(let Ie=fe;Ie;Ie=Ie.parent){if(!Ie.visible)return!1;if(Ie===s)return!0}return!1}function nt(){const fe=bn?q:r.position;let Ie=1/0,Ze="";for(const[at,dt]of Lt){if(!Qe(dt)){Lt.delete(at);continue}const Ft=dt.getWorldPosition(ce).distanceToSquared(fe);if(!Number.isFinite(Ft)){Lt.delete(at);continue}if(Ft<Ie&&(Ie=Ft,Ze=at),Lt.size>240)break}const et=Lt.get(Ze);if(!et)return;Lt.delete(Ze),et.updateWorldMatrix(!0,!0);const it=new Sn().setFromObject(et);if(!(it.isEmpty()||!Number.isFinite(it.getSize(ce).lengthSq()))){bn=et,ue.copy(et.matrixWorld),de=0,F(it.getCenter(ce),it.getSize(new z)),ge=Lt.size?[]:mb(et,it,e.position);for(const at of ge)Y.push(at.target);if(!Y.length){const dt=new pr(e.position,new z().subVectors(q,e.position).normalize()).intersectBox(it,new z);Y.push(dt??q.clone())}be=vt,L=Math.max(1.45,.15*Y.length+.66)+D(r.position.distanceTo(H)*.035,0,.82),ae&&(L+=.86),Lt.size&&(H.copy(q),H.y+=ne.y+1.7),Lt.size?Ct():Bt=ae?.64:Math.min(.34,r.position.distanceTo(H)*.04)}}const gt=new z;function pt(fe){if(fe.updateWorldMatrix(!0,!1),!fe.matrixWorld.equals(ue)&&!(Math.abs(ue.determinant())<1e-9||!Number.isFinite(fe.matrixWorld.determinant()))){Ee.copy(ue).invert().premultiply(fe.matrixWorld),ue.copy(fe.matrixWorld),gt.copy(q),q.applyMatrix4(Ee),Be.subVectors(q,gt),H.add(Be),re.add(Be);for(const Ie of ge)for(const Ze of Ie.lines)Ze.applyMatrix4(Ee);for(const Ie of Y)Ie.applyMatrix4(Ee);for(const Ie of _t)Ie.sent>=be&&Ie.goal.applyMatrix4(Ee)}}const lt=new z,Tt=new z;function Rt(fe,Ie){return fe.copy(Ie).addScaledVector(he.subVectors(e.position,Ie).normalize(),.018)}function nn(){const fe=Oe/Math.max(.1,L-.28);for(let Ie=0;Ie<ge.length;Ie++){const Ze=ge[Ie],et=(fe-.58*Ie/ge.length)/.38;if(et<0||et>=1)continue;const it=k(et,0,.45),at=k(et,.55,1),dt=Math.sin(Math.PI*et);for(let Ft=0;Ft<Ze.lines.length;Ft+=2){const sn=Ze.lines[Ft],Fi=Ze.lines[Ft+1];Rt(lt,sn),Rt(Tt,Fi),ce.lerpVectors(lt,Tt,it),P(lt.lerp(Tt,at),ce),Ft%4===0&&N(ce,.52,dt)}N(Rt(ce,Ze.target),1.1,dt)}Oe>=Bt&&!Lt.size&&Oe+.32<L&&Ct()}function Jt(fe){if(fe&&(J<0||vt-B[J].time>.018)&&(J=(J+1)%B.length,B[J].at.copy(r.position),B[J].time=vt),J<0)return;let Ie;for(let Ze=0;Ze<B.length;Ze++){const et=B[(J+B.length-Ze)%B.length],it=1-(vt-et.time)/.42;if(it<=0)break;Ie&&Ie.distanceToSquared(et.at)>.001&&(it>.5&&P(et.at,Ie),N(et.at,.24+.58*it,it*it*.85)),Ie=et.at}}function Ct(){const fe=Y[Mt%Y.length]??q;_t.length>=16&&_t.shift(),_t.push({goal:fe.clone(),sent:vt}),Mt++,Bt=Oe+(Mt<Y.length?.16:.36)}function ut(){for(;_t.length&&vt-_t[0].sent>1.25;)_t.shift();for(const{goal:fe,sent:Ie}of _t){const Ze=vt-Ie,et=Math.min(1,Ze/.35),it=D((Ze-.35*.55)/(.35*1.2),0,1);if(it<1){const dt=D(r.position.distanceTo(fe)*.28,.25,9);for(let Ft=0;Ft<=18;Ft++){const sn=it+(et-it)*Ft/18;ce.lerpVectors(r.position,fe,sn),ce.y+=2*dt*sn*(1-sn),Ft&&P(lt,ce),lt.copy(ce),N(ce,(.22+.61*(Ft/18)**5)*(1-it),.7)}}const at=(Ze-.28)/.9;if(!(at<=0||at>=1)){N(fe,2.8*(1-at),1-k(at,.18,.8));for(let dt=0;dt<12;dt++){const Ft=(.2+.75*at)*(.6+.18*Math.sin(dt*13));ce.copy(fe),ce.x+=Ft*Math.sin(2.4*dt),ce.z+=Ft*Math.cos(2.4*dt),ce.y+=Ft*(.55+Math.sin(3.8*dt))-at*at*.35,N(ce,.45,1-at)}}}}const vn=fe=>Math.atan2(Math.sin(fe),Math.cos(fe));let Pt=-10;window.addEventListener("summer:walk",fe=>{const Ie=fe.detail;if(Ie?.code!=="MouseLeft"||!Ie.down||!Q||!r.visible||Me||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection($),R.subVectors(r.position,e.position);const Ze=$.dot(R);Ze>0&&Ze<14&&R.lengthSq()-Ze*Ze<.31**2&&(Pt=te=vt)},{signal:h.signal});function en(fe,Ie,Ze){if(Ze&&!C){Lt.clear();return}if(Q||Tn(),Ie=D(Ie,0,.05),Oe+=Ie,vt+=Ie,Ze){Lt.clear(),C=Math.max(0,C-5*Ie),r.scale.setScalar(.225*C),r.visible=C>0,w.visible=y.visible=!1,Me&&I.copy(r.position),bn=void 0,Me=pe=!1,L=c.value=0,le=-10,_t.length=0,K.setScalar(0);for(const It of B)It.time=-1/0;return}if(bn&&!Qe(bn)){bn=void 0,L=0,Y.length=0,ge.length=0,_t.length=0,c.value=0;for(const It of B)It.time=-1/0;le=-10,Me=pe=!1,I.copy(r.position)}for(let It=0;It<4&&Lt.size&&vt>=ii;It++)nt(),ii=Math.max(ii,vt-Ie)+Ln;const et=Oe<L;et&&bn&&pt(bn);const it=!!p.call&&!!p.speaking,at=!!p.call&&!p.micMuted;O=G(O,it||at?1:0,4,Ie),e.getWorldDirection($),R.subVectors(r.position,e.position);const dt=R.length(),Ft=!et&&dt<14&&$.dot(R)>.974*dt;Ft&&!X&&vt-te>3&&(te=vt),X=Ft,Le=G(Le,Ft?1:0,7,Ie),u.value=1-k(vt-te,.08,1.16),f.value=G(f.value,it?(.3+.5*Math.abs(Math.sin(fe*9.1)*Math.sin(fe*2.7+1)))*(.6+.4*Math.abs(Math.sin(fe*.9))):0,15,Ie),c.value=G(c.value,et?1:0,6,Ie),Me&&!et&&(le=vt,ke.copy(r.position),I.copy(H).addScaledVector(Ne,H.dot(Ne)>q.dot(Ne)?.78:-.78),I.y=D(I.y,me(I)+1.21,me(I)+2.76),Pe=vt+2.2,bn=void 0,pe=!1),Me=et,C=Math.min(1,C+Ie*4),r.visible=!0;const sn=vt-le,Fi=sn<.64?Math.sin(sn*Math.PI/.32)*Math.exp(-3*sn):0,Ao=vt-Pt,Ks=!et&&Ao<.52?Math.sin(Ao*Math.PI/.52):0;ci();let us=et?ae?3.65:5.8:se(fe,at||it);if(ce.copy(H),pe&&(Fe+=Ie,r.position.distanceTo(re)<.72||Fe>(ae?.78:.34)?pe=!1:(ce.copy(re),us=ae?4.2:7)),et&&!pe&&!Lt.size){const It=Math.max(ne.x,ne.z);It>7?(ce.set(q.x+Math.cos(Oe*1.5)*It*.5,0,q.z+Math.sin(Oe*1.5)*It*.5),ce.y=Math.max(me(ce)+3.2+It*.07,q.y+ne.y+.78)):(ce.addScaledVector(Ne,Math.min(1,It*.35)*Math.sin(Oe*1.5)),ce.y+=.18*Math.sin(Oe*2.6))}if(ce.y+=.055*Math.sin(fe*1.45)+.02*Math.sin(fe*2.7)+.28*Fi+.42*Ks,ln.copy(r.position),xn(ce),K.multiplyScalar(1-2*us*Ie).addScaledVector(he.subVectors(ce,r.position),us*us*Ie),r.position.addScaledVector(K,Ie),r.position.y=Math.max(r.position.y,me(r.position)+.78),he.subVectors(r.position,e.position),Math.abs(he.y)<.7){const It=he.setY(0).length();It<.66&&(It<.001&&he.set(1,0,0),he.normalize(),r.position.addScaledVector(he,.66-It),K.addScaledVector(he,-Math.min(0,K.dot(he))))}yi();const Oi=K.length();he.subVectors(et?q:vt<de?ie:e.position,r.position),Ft||et||it||at||dt>8||Oi>1.5?Ce=0:vt>Ue&&(Ce=Math.sin(fe*1.9)>0?.88:-.91,Xe=vt+1.6+.4*Math.sin(fe),Ue=vt+7+2*Math.sin(.6*fe));const ui=Math.atan2(he.x,he.z)+Ce*(1-k(vt-Xe,-.4,0)),bi=ui+vn(Math.atan2(K.x,K.z)-ui)*k(Oi,3,5),ki=vn(bi-ve)*(1-Math.exp(-7*Ie));ve+=ki;const Ro=D(-Math.atan2(he.y,Math.hypot(he.x,he.z)),-.65,.68);W=G(W,Ro*(1-k(Oi,1,7))+.34*k(Oi,1,12)+.03*Math.sin(fe*1.1)+.38*Fi+.06*f.value,9,Ie),De=G(De,.045*Math.sin(fe*.9)+.14*O*Math.sin(.74*fe+1)-D(ki/Math.max(Ie,.001)*.05,-.3,.3),5,Ie),m.rotation.set(W,ve,De,"YXZ"),Te.copy(he).normalize().applyQuaternion(Ve.copy(m.quaternion).invert()),l.value.x=G(l.value.x,D(Te.x*1.7,-1,1),11,Ie),l.value.y=G(l.value.y,D(Te.y*1.7,-1,1),11,Ie),d.quaternion.copy(e.quaternion);const Xn=.1*Ks*Math.cos(Ao*Math.PI*4);r.scale.set(1-Xn*.5,1+Xn,1-Xn*.5).multiplyScalar(.262*.86*C*(1+.012*Math.sin(2.3*fe))),d.scale.setScalar(3.25+.8*Ks+.15*Math.sin(fe*1.69)+.26*f.value+.64*Math.max(Fi,0)),o.value=fe;const xr=Math.min(Math.abs(fe%7.6-2.4),Math.abs(fe%7.6-6.65));if(a.value=k(xr,.018,.1),E=S=0,et&&nn(),Jt(et),ut(),we+=Ie*(1+2.5*c.value),sn<.62){const It=sn/.62;for(let Rs=0;Rs<16;Rs++){const qn=Rs*Math.PI/8,$s=.24+.68*It;ce.copy(ke),ce.x+=Math.cos(qn)*$s,ce.y+=(.28+.24*Math.sin(qn*3))*It-.46*It*It,ce.z+=Math.sin(qn)*$s,N(ce,.48*(1-It),C*(1-It))}}for(let It=0;It<Math.floor(28*c.value);It++){const Rs=It*2.4+we*(.4+.2*Math.cos(It*5))*(It%2?1:-1),qn=(.48+.16*Math.cos(It*7))*(1+.5*c.value);ce.set(Math.cos(Rs)*qn,.35*Math.sin(It*2.8)+.1*Math.sin(fe*.8+It),Math.sin(Rs)*qn),ce.addScaledVector(K,-Math.min(.03+.16*(It/28),1.6/Math.max(.1,Oi))),ce.add(r.position),N(ce,.17+.29*c.value,C*(.55+.42*Math.sin(It*9+fe*2.4)))}w.visible=S>0,w.material.opacity=C*(.67+.12*Math.sin(fe*5)),w.geometry.setDrawRange(0,S),S&&(A.needsUpdate=!0),y.visible=E>0,M.setDrawRange(0,E),E&&(v.needsUpdate=x.needsUpdate=T.needsUpdate=!0)}function Mi(){h.abort(),s.removeEventListener("childadded",Wn),s.removeEventListener("childremoved",Wn),w.removeFromParent(),w.geometry.dispose(),w.material.dispose(),y.removeFromParent(),M.dispose(),y.material.dispose(),r.removeFromParent(),m.geometry.dispose(),m.material.dispose(),d.geometry.dispose(),d.material.dispose()}return{update:en,begin:ee,finish:_e,build:Je,flyTo:ye,building:()=>Lt.size>0||Oe<L,dispose:Mi,snapshot:()=>({placed:Q,welcomed:qe,riding:_i,yaw:ve,pitch:W,roll:De,pos:r.position.clone(),home:(Me?H:I).clone()}),restore(fe){Q=fe.placed,qe=fe.welcomed,_i=fe.riding??!1,ve=fe.yaw,W=fe.pitch,De=fe.roll,r.position.copy(fe.pos),I.copy(fe.home)}}}function gb(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=Gn,u=1.75*.28,f=1.75*.55,h=1.3,p=r-h,g=r+.24,_=new z(0,Math.max(n(0,0),p),0),m=()=>Math.max(0,r-_.y);let d=!1,M=0;const v=()=>!d&&Q===void 0&&_.y<=p+.001,x=()=>v()&&e.position.y<r;let T=1.62,y=0,w=0,A=-1;const E=new Set,S=new AbortController,N={signal:S.signal};let P=!1,D=0,k=-.15,G=D,H=k,K=0,q=0,ne=0,ce=0,he=0,Re=0,Ne=0,re=0,me=!1,Q,C=!1,ve,W=!1;const De=()=>document.pointerLockElement===t,Oe=()=>C||De(),L=()=>E.size>0||me||he>0||ce>0||Math.abs(w)>.001||Math.abs(K)+Math.abs(ne)+Math.abs(q)>.01,we=document.createElement("div");we.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",we.hidden=!0,t.parentElement?.append(we);function O(B,J){if(!Number.isFinite(B)||!Number.isFinite(J))return;const ae=t.parentElement?.dataset,Ce=.0025*o(Number(ae?.sensitivity)||1,.1,5);G-=B*Ce,H=o(H+J*Ce*(ae?.invertY==="true"?1:-1),-1.38,1.38)}function de(){ve&&t.hasPointerCapture(ve.pointerId)&&t.releasePointerCapture(ve.pointerId),ve=void 0,W=!1}function le(){E.clear(),K=q=he=0,(d||v())&&(ne=0),me=!1,C=!1,we.hidden=!0,de(),D=G,k=H,Be()}function Pe(){le(),De()&&document.exitPointerLock()}function Me(B,J){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(B)?(J?E.has(B)||(E.add(B),B==="Space"&&!d&&!v()&&Q===void 0&&(he=.13),B==="KeyE"&&!d&&(me=!0),B==="KeyG"&&!P&&Q===void 0&&!x()&&(d=!d,ne=he=0,d||(ce=Math.max(0,_.y-n(_.x,_.z))))):E.delete(B),!0):!1}window.addEventListener("summer:walk",B=>{const J=B.detail;if(!J||J.captured===!1)return Pe();J.captured===!0&&(C=!0,we.hidden=!1),C&&O(J.dx??0,J.dy??0),typeof J.code=="string"&&typeof J.down=="boolean"&&Me(J.code,J.down)},N);const He=B=>B.code||(B.key===" "?"Space":B.key.length===1?"Key"+B.key.toUpperCase():B.key);window.addEventListener("blur",Pe,N),window.addEventListener("focusin",B=>{B.target!==t&&Pe()},N),window.addEventListener("keydown",B=>{if(!P&&!Oe()||B.defaultPrevented||B.isComposing||B.metaKey||B.ctrlKey||B.altKey)return;const J=B.target===window?document.activeElement:B.target;if(!(J!==t&&J!==document.body&&J!==document.documentElement)){if(B.key==="Tab"||B.key==="Escape"){Oe()&&(B.preventDefault(),Pe());return}Me(He(B),!0)&&B.preventDefault()}},N),window.addEventListener("keyup",B=>Me(He(B),!1),N),document.addEventListener("pointerlockchange",()=>{if(!De())return le();if(!P)return Pe();de(),we.hidden=!1},N),document.addEventListener("mousemove",B=>{De()&&O(B.movementX,B.movementY)},N),t.addEventListener("pointerdown",B=>{if(!(!P||Oe()||!B.isPrimary||B.button!==0||ve)&&(ve=B,t.setPointerCapture(B.pointerId),B.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},N),t.addEventListener("pointermove",B=>{if(!ve||ve.pointerId!==B.pointerId||Oe())return;const J=B.clientX-ve.clientX,ae=B.clientY-ve.clientY;!W&&Math.hypot(J,ae)<=6||(W=!0,O(J*1.6,ae*1.6),ve=B)},N),t.addEventListener("lostpointercapture",B=>{ve?.pointerId===B.pointerId&&de()},N);const ie=(B,J)=>n(B,J,_.y+T);function I(B,J){return B*B+J*J<=10816&&!i(B,J,_.y,T)&&ie(B,J)<=_.y+.45}function R(B,J,ae){if(ae<=_.y||B*B+J*J>10816||ie(B,J)>ae||i(B,J,ae,T)||i(_.x,_.z,_.y,T+ae-_.y))return!1;let Ce=_.y,Ue=ae;for(let Xe=0;Xe<7;Xe++){const X=(Ce+Ue)*.5;i(B,J,X,T)?Ce=X:Ue=X}return w-=Ue-_.y,_.y=Ue,!0}function $(B,J,ae){const Ce=_.x,Ue=_.z;if(I(Ce+B,Ue+J)||R(Ce+B,Ue+J,ae)){_.x+=B,_.z+=J;return}let Xe=0,X=0;for(let rt=0;rt<12;rt++){const _t=rt*Math.PI/6,Bt=Math.cos(_t),Mt=Math.sin(_t);I(Ce+.13*Bt,Ue+.13*Mt)||(Xe+=Bt,X+=Mt)}const Le=Xe*Xe+X*X;if(Le<.01)return;const te=B*Xe+J*X;if(te>0&&te*te>.955*Le*(B*B+J*J))return;const Te=Math.max(0,te)/Le,Ve=B-Te*Xe,qe=J-Te*X;I(Ce+Ve,Ue+qe)?(_.x+=Ve,_.z+=qe):I(Ce+B,Ue)?_.x+=B:I(Ce,Ue+J)&&(_.z+=J)}let ue=0;function Ee(B){if(ue-=B,ue>0)return;ue=.2;const{x:J,y:ae,z:Ce}=_,Ue=ie(J,Ce);if(!i(J,Ce,ae,T)&&Ue<=ae+.45)return!d&&!v()&&!L()&&!P&&!Oe()&&Math.abs(ae-Ue)>.005&&!i(J,Ce,ae-.025,T);for(let Xe=0;Xe<=8;Xe+=.2){const X=Xe?24:1;for(let Le=0;Le<X;Le++){const te=D+Le*Math.PI*2/X,Te=J+Xe*Math.sin(te),Ve=Ce+Xe*Math.cos(te);if(Te*Te+Ve*Ve>10816)continue;const qe=ie(Te,Ve),rt=d||v()||ce>0?Math.max(ae,qe):Math.max(p,qe);if(!i(Te,Ve,rt,T)){_.set(Te,rt,Ve),K=ne=q=he=w=0,ce=d?0:Math.max(0,rt-Math.max(qe,p)),Be();return}}}}function be(B,J){const{x:ae,z:Ce}=_,Ue=_.y-B,Xe=T-J,X=Math.ceil(Math.max(Math.abs(Ue),Math.abs(Ue+Xe))/.18);for(let Le=1;Le<=X;Le++){if(!i(ae,Ce,B+Ue*Le/X,J+Xe*Le/X))continue;let te=(Le-1)/X,Te=Le/X;for(let Ve=0;Ve<7;Ve++){const qe=(te+Te)*.5;i(ae,Ce,B+Ue*qe,J+Xe*qe)?Te=qe:te=qe}_.y=B+Ue*te,T=J+Xe*te,ne=0,Ue<0?ce=0:w=0;break}}function Be(){e.position.copy(_);const B=w>0&&i(_.x,_.z,_.y,T+w)?0:w;e.position.y+=(Q===void 0?T+B:1.06)+Ne,e.rotation.set(k+re,D,0,"YXZ");const J=Number(v())|Number(x())<<1|Number(d)<<2|+(Q!==void 0)<<3;A!==J&&(A=J,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:v(),underwater:x(),flying:d,riding:Q!==void 0}})))}Be();const ke=(B,J)=>Number(E.has(B))-Number(E.has(J));function pe(B,J,ae){P&&!J&&Pe(),P=J,P&&d&&(d=!1,ne=0,ce=Math.max(0,_.y-n(_.x,_.z))),B=o(B,0,.065);const Ce=ke("KeyD","KeyA"),Ue=ke("KeyS","KeyW"),Xe=ae?.({position:_,active:P||Oe(),interact:me,throttle:-Ue,steer:Ce,dt:B});me=!1;const X=Q;if(Q=Xe,!(Xe===void 0&&Ee(B))&&!P&&!Oe()&&!L()&&!v()&&X===void 0&&Xe===void 0)return;if(Xe!==void 0&&(X===void 0?(D=G=Xe,k=H=-.23):(D+=Xe-X,G+=Xe-X)),G+=ke("ArrowLeft","ArrowRight")*2.2*B,H=o(H+ke("ArrowUp","ArrowDown")*1.6*B,-1.38,1.38),D=a(D,G,35,B),k=a(k,H,35,B),re=a(re,0,13,B),Xe!==void 0){K=q=ne=ce=he=Ne=w=0,Be();return}X!==void 0&&(T=v()?1.54:1.62);const te=E.has("ShiftLeft")||E.has("ShiftRight"),Te=v(),Ve=ke("Space","KeyC"),qe=c(m(),u*.6,f),rt=d||Te&&(x()||k<-.48)?k:0,_t=Ve||-Ue*Math.sin(rt),Bt=Ue*(Ve?1:Math.cos(rt)),vt=(d?te?15:6:l(te?5.2:2.25,te?4:2.5,qe))/Math.max(1,Math.hypot(Ce,Bt,_t)),Lt=Math.cos(D),ii=Math.sin(D),Ln=d?9:Te?7:14;K=a(K,(Lt*Ce+ii*Bt)*vt,Ln,B),q=a(q,(Lt*Bt-ii*Ce)*vt,Ln,B);const bn=_.x,si=_.z,tn=Math.ceil(Math.hypot(K,q)*B/.075),_i=!d&&!Te&&!ce&&!ne?_.y+.32:_.y;for(let xn=0;xn<tn;xn++)$(K*B/tn,q*B/tn,_i);const Zt=_.y,an=T;let cn=!1;const ln=ie(_.x,_.z);if(d){ne=a(ne,_t*vt,10,B);const xn=Math.max(ln,p),yi=Zt+ne*B;_.y=o(yi,xn,Math.max(70,xn)),yi!==_.y&&(ne=0),T=a(T,1.62,8,B),ce=w=he=0}else if(Te&&ln<=p){const xn=r-ln,yi=l(1.54,.48,c(xn,h,h+.88)),Tn=Zt+T>r-.16?.68:.055;ne=a(ne,_t?_t*vt:Tn,8,B);const F=Zt+T+ne*B,ee=o(F,ln+yi,g);ee!==F&&(ne=0),_.y=Math.max(ln,ee-1.54),T=ee-_.y,ce=w=he=0}else{const xn=Math.max(ln,p);Te&&(ne=0),he>0&&ce===0&&!Te&&(ne=6.8,he=0),he=Math.max(0,he-B),ne<=0&&ce===0&&Math.abs(Zt-xn)<=.45?(_.y=xn,cn=!Te):(_.y=Math.max(xn,Zt+(ne-12*B)*B),ne=_.y>xn?ne-24*B:0),ce=Math.max(0,_.y-xn),T=a(T,v()?1.54:1.62,8,B)}be(Zt,an);const Ui=Zt-_.y;cn&&Math.abs(Ui)>.12&&(w+=Ui),w=a(o(w,-.35,.35),0,16,B);const Wn=Math.hypot(_.x-bn,_.z-si);if(d||v()||ce>0)M=0;else{M+=Wn;const xn=te?1.12:.76;M>=xn&&(M%=xn,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:m()>.02,sprint:te}})))}Re+=Wn;const ci=d||ce>0?0:Math.min(1,Wn/Math.max(1e-5,B*5.2));y+=B*2.3+Wn*.85;const li=(Math.sin(y)*.02+Math.sin(y*.57)*.014)*c(_.y+T-r,.04,.22);Ne=a(Ne,v()?li:Math.sin(5*Re)*.035*ci,18,B),Be()}function Fe(){return{position:_.toArray(),eye:T,stroke:y,stepOffset:w,yaw:D,pitch:k,targetYaw:G,targetPitch:H,distance:Re,bob:Ne,kick:re,vx:K,vz:q,vy:ne,lift:ce,jump:he,nativeCapture:C,playing:P,rideHeading:Q,flight:d,keys:[...E]}}function Y(B){_.fromArray(B.position),d=B.flight??!1,ue=M=0,T=B.eye??1.62,y=B.stroke??0,w=B.stepOffset??0,{yaw:D,pitch:k,targetYaw:G,targetPitch:H,distance:Re,bob:Ne,kick:re,vx:K,vz:q,vy:ne,lift:ce,jump:he,nativeCapture:C,playing:P,rideHeading:Q}=B,E.clear();for(const J of B.keys)E.add(J);we.hidden=!Oe(),Be()}function ge(){d=me=!1,M=0,Q=void 0,E.clear(),K=q=ne=ce=he=Re=w=Ne=re=y=0,_.set(0,Math.max(n(0,0),p),0),D=G=0,k=H=-.15,T=v()?1.54:1.62,ue=0,Ee(0),Be()}return{position:_,update:pe,captured:Oe,walking:L,swimming:v,waterDepth:m,underwater:x,flying:()=>d,riding:()=>Q!==void 0,snapshot:Fe,restore:Y,reset:ge,cast(){P&&(re=.019)},dispose(B=!1){S.abort(),de(),!B&&De()&&document.exitPointerLock(),we.remove()}}}const{sin:eo,cos:Xu,PI:ca,hypot:qu}=Math,{clamp:xb}=Gn;function Mc(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?xb(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function vb(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new z),u=(g,_)=>g*g+_*_<1e4&&e(g,_)>n+.14&&!t(g,_),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function h(g,_,m,d){if(!u(g,_))return!1;l[0].set(g,e(g,_),_);for(let M=1;M<=o;M++){const v=a==="circuit"?(M-1)*2*ca/o:a==="slalom"?M===1?0:M%2?-.58:.58:.37*eo((M-1)*1.2),x=eo(m+v),T=Xu(m+v),y=l[M-1],w=M===1&&a!=="circuit"?4:d,A=l[M].set(y.x+w*x,0,y.z+w*T);if(!u(A.x,A.z))return!1;A.y=e(A.x,A.z);for(const S of[-c,c]){const N=A.x+T*S,P=A.z-x*S;if(!u(N,P)||Math.abs(e(N,P)-A.y)>.8)return!1}let E=y.y;for(let S=.21;S<w;S+=.21){const N=y.x+S*x,P=y.z+S*T,D=e(N,P);if(Math.abs(D-E)>.31||D<=n+.14||t(N,P))return!1;E=D}}return!0}const p=Math.atan2(r.x,r.z);for(const g of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const _ of[5.6,4.3,3.5])if(h(i.x,i.z,p+g*ca/8,_))return l;f.sort(([g,_],[m,d])=>qu(g-i.x,_-i.z)-qu(m-i.x,d-i.z));for(const g of[5.6,4.3,3.5])for(const[_,m]of f)for(let d=0;d<16;d++)if(h(_,m,ca*.5+d*ca/8,g))return l;return[]}function _b(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new ot;u.name="Sun run";const f=new Mn({color:16755991}),h=new Mn({color:16776160}),p=new Mn({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),g=new Mn({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),_=new so(1,.055,8,56),m=new so(.97,.019,6,56),d=new so(1,.108,6,56),M=new Ra(1),v=new ot;v.add(new st(_,f),new st(m,h),new st(d,g));const x=new st(_,p),T=new ot;for(const pe of[!0,!1]){const Fe=new st(M,h);Fe.scale.set(pe?.105:.25,pe?.32:.085,.1),T.add(Fe)}v.add(T);const y=new $t,w=new Ni(M,h,26);w.frustumCulled=!1;const A=new Ni(M,f,9);A.frustumCulled=!1,u.add(v,x,w,A);const E=document.createElement("div");E.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const S=document.createElement("div");S.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const N=document.createElement("span"),P=document.createElement("span");N.style.color="#ffe095",S.append(N,P);const D=document.createElement("div");D.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",E.append(S,D);let k;function G(){if(!(document.hidden||!window.AudioContext))try{k??=new AudioContext,k.state==="suspended"&&k.resume().catch(()=>{})}catch{}}function H(pe,Fe=0){if(!k||k.state!=="running")return;const Y=k.currentTime+Fe,ge=k.createOscillator(),B=k.createGain();ge.frequency.value=329.63*2**(pe/12),B.gain.setValueAtTime(1e-4,Y),B.gain.exponentialRampToValueAtTime(.085,Y+.009),B.gain.exponentialRampToValueAtTime(1e-4,Y+.42),ge.connect(B),B.connect(k.destination),ge.onended=()=>{ge.disconnect(),B.disconnect()},ge.start(Y),ge.stop(Y+.43)}let K=Mc(!0),q,ne=!1,ce=0;const he=pe=>a.toggleAttribute("data-racing",pe);let Re=[],Ne="idle",re="",me=0,Q=0,C=0,ve=-10,W=0,De;const Oe=pe=>Math.max(0,pe).toFixed(2)+"s",L={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},we=new z,O=new z;function de(pe,Fe){const Y=Re[Fe-1],ge=Re[Fe];pe.position.copy(ge),pe.position.y+=Math.max(1.1,K.radius),pe.rotation.y=Math.atan2(Y.x-ge.x,Y.z-ge.z),pe.scale.setScalar(K.radius)}function le(){const pe=Re[W],Fe=Re[W+1];de(v,W+1),x.visible=W+1<K.count,x.visible&&de(x,W+2);for(let Y=0;Y<A.count;Y++)O.lerpVectors(pe,Fe,(Y+1)/(A.count+1)),y.position.set(O.x,i(O.x,O.z)+.15,O.z),y.rotation.set(0,v.rotation.y,0),y.scale.set(.045,.06,.135),y.updateMatrix(),A.setMatrixAt(Y,y.matrix);A.instanceMatrix.needsUpdate=!0}function Pe(){if(!(!Re.length||c()||l())){if(ne){const[pe,Fe]=Re,Y=Math.atan2(pe.x-Fe.x,pe.z-Fe.z);n.restore({...n.snapshot(),position:pe.toArray(),yaw:Y,targetYaw:Y,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}Me()}}function Me(){Ne="ready",Q=W=C=0,ve=-10,v.visible=A.visible=!0,w.visible=!1,le(),he(!1),P.style.color="white",N.textContent=L[K.layout],P.textContent="Run through the gold ring to start",D.textContent=""}function He(){De?.abort(),De=void 0,u.removeFromParent(),E.remove(),he(!1),Ne="idle",Re=[],q=void 0,W=Q=me=0}function ie(pe,Fe){if(q=pe,K=Mc(pe),e.getWorldDirection(we),Re=Fe??vb(K,i,r,o,n.position,we),a.append(E),C=0,!Re.length){Ne="blocked",he(!1),u.removeFromParent(),N.textContent="No clear route",P.textContent="Try fewer rings",D.textContent="";return}re="summer.run."+JSON.stringify([K,Re.map(B=>[B.x.toFixed(1),B.z.toFixed(1)])]);try{me=Number(_o.getItem(re))||0}catch{me=0}if(u.parent||s.add(u),Me(),De)return;De=new AbortController;const{signal:Y}=De,ge=()=>{(ne||Ne!=="ready")&&Pe()};window.addEventListener("keydown",B=>{B.repeat||B.isComposing||B.ctrlKey||B.altKey||B.metaKey||B.defaultPrevented||B.target instanceof HTMLElement&&B.target.matches("textarea,input,[contenteditable=true]")||!ne&&!n.captured()||(G(),B.code==="KeyR"&&ge())},{signal:Y}),window.addEventListener("summer:walk",B=>{const J=B.detail;J?.code==="KeyR"&&J.down&&ge(),J?.down&&G()},{signal:Y}),window.addEventListener("summer:restart",Pe,{signal:Y}),t.addEventListener("pointerdown",G,{signal:Y})}function I(pe){Ne=pe?"expired":"finished",ce=C,he(!1),v.visible=x.visible=A.visible=!1;const Fe=!pe&&(!me||Q<me);if(Fe){me=Q;try{_o.setItem(re,String(me))}catch{}}N.textContent=pe?"Time up":Fe?"Personal best":"Finished",P.textContent=Oe(Q),D.textContent=(me&&!Fe?"Best "+Oe(me)+" · ":"")+"R to retry",pe?(H(3),H(-2,.15)):(H(12,.09),H(16,.19),H(19,.3),H(24,.46))}function R(pe,Fe){return pe.layout===Fe.layout&&pe.count===Fe.count&&pe.seconds===Fe.seconds&&pe.radius===Fe.radius}function $(pe){return pe.length&&pe.every((Fe,Y)=>{if(r(Fe.x,Fe.z))return!1;if(Y===0)return!0;for(let ge=.05;ge<1;ge+=.05)if(O.lerpVectors(pe[Y-1],Fe,ge),r(O.x,O.z))return!1;return!0})}function ue(){if(Re.length)return{rules:K,route:Re,phase:Ne,index:W,elapsed:Q,time:C,finishedAt:ce,progress:N.textContent,guide:D.textContent}}function Ee(pe,Fe){if(R(Mc(Fe),pe.rules)){if(!$(pe.route))return ie(Fe);Re!==pe.route&&ie(Fe,pe.route),{phase:Ne,index:W,elapsed:Q,time:C,finishedAt:ce}=pe,Ne==="running"?(he(!0),N.textContent=pe.progress,le()):(Ne==="finished"||Ne==="expired")&&(v.visible=x.visible=A.visible=!1,N.textContent=pe.progress,P.textContent=Oe(Q),D.textContent=pe.guide)}}function be(pe,Fe,Y=!1){const ge=Y!==ne;if(ne=Y,!Fe){Ne!=="idle"&&He();return}if(q!==Fe){const ae=Mc(Fe);R(ae,K)&&$(Re)?q=Fe:ie(Fe)}C+=pe;const B=l()||c()||!ne&&(n.flying()||n.swimming());if(Ne==="blocked"){E.hidden=B||C>5;return}if(ge){if(ne&&!c())Pe();else if(Me(),!ne&&!pe)return}if(B){E.hidden=!0,Ne==="running"&&!l()&&Me(),he(!1);return}if((Ne==="expired"||Ne==="finished")&&!ne&&C-ce>5&&(Me(),C=12),Ne==="running"&&!a.hasAttribute("data-racing")&&he(!0),E.hidden=!1,Ne==="running"||Ne==="ready"){if(T.rotation.z=C*.84,T.position.y=.09*eo(C*3),g.opacity=.23+.08*Xu(C*4),Ne==="running"){Q+=pe;const Le=K.seconds-Q;if(P.textContent=Oe(K.seconds?Le:Q),P.style.color=K.seconds&&Le<3?"#ffb99b":"white",K.seconds&&Le<=0){I(!0);return}}const ae=Re[W+1],Ce=ae.x-n.position.x,Ue=ae.z-n.position.z,Xe=qu(Ce,Ue);e.getWorldDirection(we);const X=Math.atan2(we.x*Ue-we.z*Ce,we.x*Ce+we.z*Ue);Ne==="ready"&&!ne&&C>9&&(Xe>6||Math.abs(X)>1)&&(E.hidden=!0),Math.abs(X)>.78?D.textContent=X<0?"← Turn left":"Turn right →":Ne==="running"?D.textContent="Shift to sprint · R to retry":D.textContent="WASD to move · Shift to sprint"+(me?" · Best "+Oe(me):""),Xe<=K.radius*.92&&Math.abs(n.position.y-ae.y)<1.6&&(ve=C,w.position.copy(v.position),w.rotation.copy(v.rotation),H([0,2,4,7,9,12,14,16][W%8]),n.cast(),Ne="running",he(!0),N.textContent=++W+" / "+K.count,P.textContent=Oe(K.seconds?K.seconds-Q:Q),W===K.count?I(!1):le())}const J=C-ve;if(w.visible=J<.54,w.visible){const ae=J/.54;for(let Ce=0;Ce<w.count;Ce++){const Ue=Ce*ca*2/w.count,Xe=K.radius*(.8+ae*(.8+.3*eo(Ce*3)));y.position.set(Xu(Ue)*Xe,eo(Ue)*Xe-ae*ae*.7,eo(Ce)*ae),y.rotation.set(ae,Ue,Ue+ae),y.scale.set(.17,.035,.06).multiplyScalar(1-ae),y.updateMatrix(),w.setMatrixAt(Ce,y.matrix)}w.instanceMatrix.needsUpdate=!0}}function Be(){He(),k&&k.close().catch(()=>{}),w.dispose(),A.dispose();for(const pe of[_,m,d,M,h,f,p,g])pe.dispose()}function ke(){return{phase:Ne,gate:W,total:K.count,elapsed:Q,best:me}}return{update:be,state:ke,save:ue,resume:Ee,dispose:Be}}const sa=new z;function Ti(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;sa.copy(e),sa[n]=0,sa.normalize();const l=.5*o/(o+a),u=1-sa.angleTo(s)/c;return Math.sign(sa[t])===1?u*l:a/(o+a)+l+l*(1-u)}class yb extends As{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,g=new z,_=.5/i;for(let m=0,d=0;m<u.length;m+=3,d+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*r,u[m+1]=l.y*Math.sign(a.y)+c.y*r,u[m+2]=l.z*Math.sign(a.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),h[d+0]=Ti(g,c,"z","y",r,n),h[d+1]=1-Ti(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),h[d+0]=1-Ti(g,c,"z","y",r,n),h[d+1]=1-Ti(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),h[d+0]=1-Ti(g,c,"x","z",r,e),h[d+1]=Ti(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),h[d+0]=1-Ti(g,c,"x","z",r,e),h[d+1]=1-Ti(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),h[d+0]=1-Ti(g,c,"x","y",r,e),h[d+1]=1-Ti(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),h[d+0]=Ti(g,c,"x","y",r,e),h[d+1]=1-Ti(g,c,"y","x",r,t);break}}}const Fd={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},Yu=Math.PI/180;function Mb([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new yb(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new bo(.5,20,12):new Di(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:h,normal:p,uv:g}=f.attributes,_=new ct(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),m=new Float32Array(h.count*3),d=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let M=0;M<h.count;M++){let v=g.getX(M),x=g.getY(M);if(u){const y=Math.floor(M*3/h.count),w=y===0?o:i,A=y===1?o:r;v*=w/l,x*=A/l,a==="planks"&&A>w&&([v,x]=[x,-v])}else s!=="ball"&&Math.abs(p.getY(M))>.9999?(v*=i/l,x*=o/l):(v*=d,x*=r/l);g.setXY(M,v+e*.317,x+n*.413);const T=.88+.12*(h.getY(M)/r+.5);m[3*M]=_.r*T,m[3*M+1]=_.g*T,m[3*M+2]=_.b*T}return f.setAttribute("color",new on(m,3)),f.clearGroups(),f.rotateY(c*Yu).translate(e,t,n)}function bb(s){const e=new ot;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new ot;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(Fd,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(Mb(a,c==="paint"?1:Fd[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Rn({roughness:.7}):jM(a);l.vertexColors=!0;const u=new st(c.length===1?c[0]:jy(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return ju.delete(s),e}function wb(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const h=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:h,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*Yu),cos:Math.cos(u*Yu)})}return{radius:e,bodies:t}}const ju=new WeakMap;function Gp(s){let e=ju.get(s);return e||(e=wb(s),ju.set(s,e)),e}function Sb(s){return Gp(s).radius}function Eb(s,e,t,n,i=0,r=1.62){for(const o of Gp(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const M=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-M*M))}const u=e-o.x,f=t-o.z,{sin:h,cos:p}=o,g=o.a*l,_=o.b*l,m=Math.abs(u*p-f*h),d=Math.abs(u*h+f*p);if(!(m>g+n||d>_+n)){if(o.box){if(m<=g&&d<=_||Math.max(0,m-g)**2+Math.max(0,d-_)**2<n*n)return!0}else if(g===_){if(m*m+d*d<=(g+n)**2)return!0}else if((m/(g+n))**2+(d/(_+n))**2<=1)return!0}}return!1}function Tb(s,e,t,n,i=-.75,r){const o=KM(),a=new Map;new z,new z,new z,new z,new z;const c=new ix;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(m,d,M,v,x=!1){let T=1/0,y=-1/0;const w=x?12:2;for(let S=-w;S<=w;S++){const N=2.76*S/w;for(let P=-w;P<=w;P++){const D=2.15*P/w,k=t(m+v*N+M*D,d-M*N+v*D);T=Math.min(T,k),y=Math.max(y,k)}}const A=t(m+3.14*M,d+3.14*v),E=Math.max(A,y-.2);return{lo:T,hi:y,entry:A,base:E}}function h(m,d,M=d){}function p(m){m.removeFromParent(),m.traverse(d=>{if(d instanceof st){d.geometry.dispose();for(const M of[d.material].flat())M.dispose()}})}function g(m,d,M,v){if(m!=="bridge"&&m!=="house"&&m!=="tower")return{y:m==="water"||m==="boat"?i:t(d,M),depth:0,drop:0};const x=Math.sin(v),T=Math.cos(v),{lo:y,hi:w,base:A,entry:E}=f(d,M,x,T,!0);let S=A,N=y;if(m==="bridge"){const P=[-5,5].map(D=>t(d+D*x,M+D*T));S=Math.max(i+.06,...P.map(D=>D-.11)),N=Math.min(...P);for(const D of[-1.48,1.48])for(const k of[-5.39,-4.61,4.61,5.39])N=Math.min(N,t(d+D*T+k*x,M-D*x+k*T))}else m==="tower"&&(S=Math.max(t(d,M),w-.5));return{y:S,depth:S-N,drop:A-E}}function _(m=[],d=!0){if(!Array.isArray(m))return;const M=new Set;for(const x of m){if(!(x?.kind==="prop"?Array.isArray(x.pieces)&&x.pieces.length&&x.pieces.every(y=>Array.isArray(y)&&["box","ball","cylinder","cone"].includes(y[0])&&y.length>=8&&y.slice(1,7).every(Number.isFinite)&&Math.min(y[4],y[5],y[6])>0&&typeof y[7]=="string"&&Number.isFinite(y[8]??0)):["house","tower","bridge"].includes(x?.kind))||!x.id||M.has(x.id)||![x.x,x.z,x.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");M.add(x.id)}const v=new Set(a.keys());for(const x of m){v.delete(x.id);const T=JSON.stringify(x),y=a.get(x.id);if(y?.key===T)continue;const w=JSON.stringify([x.kind,x.x,x.z,x.yaw,x.color,x.pieces,x.anchor]);if(y?.structure===w){fb(y.group,x.style,x.finishes),Object.assign(y.group.userData,{style:x.style,finishes:x.finishes}),d&&n.build(y.group),y.key=T;continue}const{x:A,z:E}=x,S=x.yaw??0,N=x.kind==="prop"?x.pieces:void 0,{y:P,depth:D,drop:k}=g(N&&x.anchor==="water"?"water":x.kind,A,E,S),G=N?bb(N):hb(x.kind,x.color,x.style,x.finishes,D,k);G.userData.summerPart=x.kind,G.userData.summerLevelId=x.id,Object.assign(G.userData,{style:x.style,finishes:x.finishes,stepDrop:k}),N&&(G.userData.pieces=N,G.userData.radius=Math.max(.6,Sb(N)+.28)),G.position.set(A,P,E),G.rotation.y=S,y&&p(y.group),s.add(G),a.set(x.id,{key:T,structure:w,group:G}),d&&n.build(G)}for(const x of v)p(a.get(x).group),a.delete(x)}return{sync:_,look:h,foundation:g,target:()=>l,baseHeight:(m,d,M,v=0)=>g(m,d,M,v).y,ids:()=>[...a.keys()],object:m=>a.get(m)?.group,floor(m,d,M){let v;for(const{group:x}of a.values()){const T=m-x.position.x,y=d-x.position.z;if(T*T+y*y>36)continue;const w=Math.sin(x.rotation.y),A=Math.cos(x.rotation.y),E=M===void 0?void 0:M-x.position.y,S=ub(x.name,T*A-y*w,T*w+y*A,x.userData.stepDrop,E);S!==void 0&&(v=Math.max(v??-1/0,x.position.y+S))}return v},update(m){let d=!1;for(const{group:M}of a.values())cb(M,e.position,m)&&(d=!0);return d},blocks(m,d,M,v){for(const{group:x}of a.values()){const T=m-x.position.x,y=d-x.position.z;if(T*T+y*y>(x.userData.radius??6)**2)continue;const w=Math.sin(x.rotation.y),A=Math.cos(x.rotation.y),E=M===void 0?void 0:M-x.position.y;if(x.userData.pieces){if(Eb(x.userData.pieces,T*A-y*w,T*w+y*A,.28,E,v))return!0}else if(lb(x.name,T*A-y*w,T*w+y*A,.28,x,E,v))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:m}of a.values())p(m)}}}const Ab=!1,Rb=!1,Cb="day",Pb=[],Lb={rings:Ab,swing:Rb,mood:Cb,builds:Pb};document.documentElement.dataset.summerSketch="true";const{view:dn,part:Hn,commit:Od,current:kd}=Yy(),{scene:kn,renderer:jr,canvas:zs,camera:Zn}=dn,bc=Hn("sound",pb,zs.parentElement),Kr="levels/main.level.json",zd=PM,Bd=void 0;if(zd!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),bc.update(a,!0),n.update(dn.time+=o,o,a||!n.building())},e=function(o){if(!kd())return;dn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=Hn("game",DM,zd,dn),n=Hn("gameCompanion",Ud,kn,Zn,void 0,void 0,!1);dn.ground=()=>0,dn.collisions=()=>!1,jr.shadowMap.enabled=jr.shadowMap.autoUpdate=!0;const i=Od(void 0,{activeScene:Kr,getState:()=>({game:t.state(),eye:Zn.position.toArray(),direction:Zn.getWorldDirection(new z).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),bc.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:h.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:g.save(),race:p.save()}},e=function(w){c.restore(w.boat),l.restore(w.rowing);const A=w.relay&&!d.swing?w.relay.home:w.player;h.restore({...A,keys:[],playing:!1,nativeCapture:dn.nativeCapture}),d.swing&&w.relay&&g.resume(w.relay),!d.swing&&d.rings&&w.race&&p.resume(w.race,d.rings)},t=function(w,A){const E=dn.time+=w;h.update(w,A,c.control),g.update(w,A,d.swing),f.update(w)&&(jr.shadowMap.needsUpdate=!0),f.look(E,A||h.captured()||h.walking(),h.captured()),m.update(A),bc.update(A),p.update(w,!d.swing&&d.rings,A),i.update(E),o.update(E),u.update(E,w,A),c.update(E,A),l.update(E,w,A,h.position,d.rowing),_.update(A,d.mood),r.update(Zn.position),a.update(E);const S=new Set(d.builds?.map(k=>k.id)??[]),N=new Set([]);if(Bd?.previousLevel!==d.activeScene||!S.equals(N)||Bd?.irrigationCached===!1){d.irrigation={};for(const k of d.builds??[])if(k.kind==="plot"&&k.x!==void 0&&k.z!==void 0){const H=Math.hypot(k.x,k.z)<30&&Math.abs((k.y??0)-M)<5;d.irrigation[k.id]=H;const K=f.object(k.id);K&&(K.traverse(q=>{q.userData&&q.userData.waterDrop&&(q.userData.waterDrop.visible=H),q.userData&&q.userData.glowMat&&(q.material.opacity=H?1:.7,q.material.needsUpdate=!0)}),k.watered=H)}}},n=function(w){if(!kd())return;dn.frame=requestAnimationFrame(n);const A=x.getMode()==="play";if(!A&&!h.captured()&&!h.walking()&&w>y&&w-y<32.333333333333336)return;const E=Math.min(.06,(w-y)/1e3);y=w,A||t(E,!1),x.tick(E,S=>t(S,!0))};dn.parts.has("game")&&(Zn.copy(new Un(68,Zn.aspect,.08,1200),!1),kn.background=kn.environment=kn.fog=null);const i=Hn("mountains",VM,kn),r=Hn("valley",UM,kn,jr),o=Hn("grass",eb,kn,r.ground),a=Hn("water",HM,kn,jr,Zn),c=Hn("boat",ZM,kn,a.level,zs.parentElement,r.ground,dn.blocks),l=Hn("rowingChallenge",XM,kn,zs.parentElement,a.level,c),u=Hn("summer",Ud,kn,Zn,r.ground,r.avoidance),f=Hn("site",Tb,kn,Zn,r.ground,u,a.level,r.clearSite);dn.ground=(w,A,E)=>f.floor(w,A,E)??r.ground(w,A);const h=Hn("player",gb,kn,Zn,zs,dn.support,dn.blocks,a.level),p=Hn("pulse",_b,kn,Zn,zs,h,dn.support,dn.blocks,a.level),g=Hn("swing",ob,kn,Zn,zs,h),_=Hn("direction",ib,kn,zs),m=Hn("hand",db,kn,Zn,zs,f,dn.place,dn.finish);let d=Lb;const M=-.75;f.sync(d.builds,!1),d.irrigation=d.irrigation??{};let v;dn.bridge?.getMode()==="play"&&(v=s());const x=Od(h,{activeScene:Kr,getState:()=>({swimming:h.swimming(),underwater:h.underwater(),flying:h.flying(),swing:g.state(),mood:_.state(),rowing:l.state(),race:p.state(),player:h.position.toArray(),boat:c.state(),rings:d.rings,builds:f.ids(),eye:Zn.position.toArray(),direction:Zn.getWorldDirection(new z).toArray(),target:f.target()}),setMode(w){const A=w==="play";bc.update(A),m.update(A),A&&(v&&(p.update(0,!d.swing&&d.rings,!1),g.update(0,!1,d.swing)),v??=s(),c.reset(),l.reset(),h.reset()),p.update(0,!d.swing&&d.rings,A),g.update(0,A,d.swing),A||(h.update(0,!1),v&&(e(v),v=void 0),f.look(dn.time,!1))},loadScene:T},u.build,t);window.addEventListener("summer:water-plot",w=>{const A=d.builds?.filter(E=>E.kind==="plot")??[];for(const E of A){d.irrigation||(d.irrigation={}),d.irrigation[E.id]=!0;const S=f.object(E.id);S&&S.traverse(N=>{N instanceof st&&(N.userData&&N.userData.glowMat&&(N.userData.glowMat.opacity=1),N.material&&(N.material.needsUpdate=!0))})}});async function T(w){const A=++dn.levelVersion;if(w.replace(/^\.\//,"")!==Kr)throw new Error("Unknown level "+w);const E=await fetch("./"+Kr,{cache:"no-store"});if(!E.ok)throw new Error("Cannot load "+Kr);const S=await E.json();if(A===dn.levelVersion){if(!Array.isArray(S?.builds))throw new Error("Incomplete level. Kept the current world.");if(dn.options.loadScene!==T)return dn.options.loadScene?.(Kr);f.sync(S.builds),jr.shadowMap.needsUpdate=!0,d=S}}let y=performance.now();n(y)}document.querySelector("#summer-loader")?.remove();const Ib=document.getElementById("loader-overlay"),Db=document.getElementById("loader-percent");document.getElementById("loader-subtext");const Nb=document.getElementById("loader-progress-fill");setTimeout(()=>{Ib.classList.add("is-hidden")},1e3);let ra=0;const Ub=setInterval(()=>{ra+=Math.random()*15,ra>=95&&(ra=95,clearInterval(Ub)),Db.textContent=Math.round(ra)+"%",Nb.style.width=ra+"%"},200);
