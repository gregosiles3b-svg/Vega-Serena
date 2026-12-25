(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ih="172",ig=0,Md=1,sg=2,m0=1,g0=2,qs=3,Ss=0,di=1,Ci=2,_r=0,Do=1,qa=2,wd=3,Sd=4,rg=5,Fr=100,og=101,ag=102,cg=103,lg=104,ug=200,fg=201,hg=202,dg=203,sf=204,rf=205,pg=206,mg=207,gg=208,xg=209,vg=210,yg=211,_g=212,bg=213,Mg=214,of=0,af=1,cf=2,Oo=3,lf=4,uf=5,ff=6,hf=7,x0=0,wg=1,Sg=2,br=0,Eg=1,Tg=2,Ag=3,Rg=4,Cg=5,Pg=6,Lg=7,df="attached",Ig="detached",v0=300,Bo=301,Ho=302,pf=303,mf=304,Cl=306,Es=1e3,vr=1001,Sl=1002,pi=1003,y0=1004,ka=1005,bi=1006,pl=1007,js=1008,Ts=1009,_0=1010,b0=1011,Ya=1012,sh=1013,Hr=1014,rs=1015,Ko=1016,rh=1017,oh=1018,Vo=1020,M0=35902,w0=1021,S0=1022,Hi=1023,E0=1024,T0=1025,No=1026,Go=1027,Pl=1028,ah=1029,A0=1030,ch=1031,lh=1033,ml=33776,gl=33777,xl=33778,vl=33779,gf=35840,xf=35841,vf=35842,yf=35843,_f=36196,bf=37492,Mf=37496,wf=37808,Sf=37809,Ef=37810,Tf=37811,Af=37812,Rf=37813,Cf=37814,Pf=37815,Lf=37816,If=37817,Df=37818,Nf=37819,Uf=37820,Ff=37821,yl=36492,kf=36494,zf=36495,R0=36283,Of=36284,Bf=36285,Hf=36286,ja=2300,$a=2301,uu=2302,Ed=2400,Td=2401,Ad=2402,Dg=2500,Ng=0,C0=1,Vf=2,Ug=3200,Fg=3201,P0=0,kg=1,xr="",Rn="srgb",mi="srgb-linear",El="linear",gn="srgb",io=7680,Rd=519,zg=512,Og=513,Bg=514,L0=515,Hg=516,Vg=517,Gg=518,Wg=519,Gf=35044,Xg=35048,Cd="300 es",$s=2e3,Tl=2001;class Zo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pd=1234567;const Ba=Math.PI/180,Wo=180/Math.PI;function Vi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[s&255]+ii[s>>8&255]+ii[s>>16&255]+ii[s>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function zt(s,e,t){return Math.max(e,Math.min(t,s))}function uh(s,e){return(s%e+e)%e}function qg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Yg(s,e,t){return s!==e?(t-s)/(e-s):0}function Ha(s,e,t){return(1-t)*s+t*e}function jg(s,e,t,n){return Ha(s,e,1-Math.exp(-t*n))}function $g(s,e=1){return e-Math.abs(uh(s,e*2)-e)}function Kg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Zg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Jg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Qg(s,e){return s+Math.random()*(e-s)}function e1(s){return s*(.5-Math.random())}function t1(s){s!==void 0&&(Pd=s);let e=Pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n1(s){return s*Ba}function i1(s){return s*Wo}function s1(s){return(s&s-1)===0&&s!==0}function r1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function o1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function a1(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*x,c*m,a*l);break;case"YXY":s.set(c*m,a*u,c*x,a*l);break;case"ZYZ":s.set(c*x,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ss(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function un(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const oi={DEG2RAD:Ba,RAD2DEG:Wo,generateUUID:Vi,clamp:zt,euclideanModulo:uh,mapLinear:qg,inverseLerp:Yg,lerp:Ha,damp:jg,pingpong:$g,smoothstep:Kg,smootherstep:Zg,randInt:Jg,randFloat:Qg,randFloatSpread:e1,seededRandom:t1,degToRad:n1,radToDeg:i1,isPowerOfTwo:s1,ceilPowerOfTwo:r1,floorPowerOfTwo:o1,setQuaternionFromProperEuler:a1,normalize:un,denormalize:ss};class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(e,t,n,i,r,o,a,c,l){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],m=n[5],x=n[8],M=i[0],g=i[3],p=i[6],E=i[1],b=i[4],v=i[7],P=i[2],S=i[5],T=i[8];return r[0]=o*M+a*E+c*P,r[3]=o*g+a*b+c*S,r[6]=o*p+a*v+c*T,r[1]=l*M+u*E+f*P,r[4]=l*g+u*b+f*S,r[7]=l*p+u*v+f*T,r[2]=h*M+m*E+x*P,r[5]=h*g+m*b+x*S,r[8]=h*p+m*v+x*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,m=l*r-o*c,x=t*f+n*h+i*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=f*M,e[1]=(i*l-u*n)*M,e[2]=(a*n-i*o)*M,e[3]=h*M,e[4]=(u*t-i*c)*M,e[5]=(i*r-a*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fu.makeScale(e,t)),this}rotate(e){return this.premultiply(fu.makeRotation(-e)),this}translate(e,t){return this.premultiply(fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fu=new It;function I0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ka(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function c1(){const s=Ka("canvas");return s.style.display="block",s}const Ld={};function Ro(s){s in Ld||(Ld[s]=!0,console.warn(s))}function l1(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function u1(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function f1(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Id=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h1(){const s={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gn&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gn&&(i.r=Uo(i.r),i.g=Uo(i.g),i.b=Uo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xr?El:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[mi]:{primaries:e,whitePoint:n,transfer:El,toXYZ:Id,fromXYZ:Dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:gn,toXYZ:Id,fromXYZ:Dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),s}const Qt=h1();function Ks(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Uo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let so;class d1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{so===void 0&&(so=Ka("canvas")),so.width=e.width,so.height=e.height;const n=so.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=so}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ka("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ks(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ks(t[n]/255)*255):t[n]=Ks(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let p1=0;class D0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(hu(i[o].image)):r.push(hu(i[o]))}else r=hu(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function hu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?d1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let m1=0;class Ln extends Zo{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,n=vr,i=vr,r=bi,o=js,a=Hi,c=Ts,l=Ln.DEFAULT_ANISOTROPY,u=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Vi(),this.name="",this.source=new D0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==v0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case Sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case Sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=v0;Ln.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,t=0,n=0,i=1){$t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],m=c[5],x=c[9],M=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,v=(m+1)/2,P=(p+1)/2,S=(u+h)/4,T=(f+M)/4,I=(x+g)/4;return b>v&&b>P?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=S/n,r=T/n):v>P?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=S/i,r=I/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=T/r,i=I/r),this.set(n,i,r,t),this}let E=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(g-x)/E,this.y=(f-M)/E,this.z=(h-u)/E,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class g1 extends Zo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ln(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new D0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sr extends g1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class N0 extends Ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class x1 extends Ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class As{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],m=r[o+1],x=r[o+2],M=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=M;return}if(f!==M||c!==h||l!==m||u!==x){let g=1-a;const p=c*h+l*m+u*x+f*M,E=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const P=Math.sqrt(b),S=Math.atan2(P,p*E);g=Math.sin(g*S)/P,a=Math.sin(a*S)/P}const v=a*E;if(c=c*g+h*v,l=l*g+m*v,u=u*g+x*v,f=f*g+M*v,g===1-a){const P=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=P,l*=P,u*=P,f*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],h=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+u*f+c*m-l*h,e[t+1]=c*x+u*h+l*f-a*m,e[t+2]=l*x+u*m+a*h-c*f,e[t+3]=u*x-a*f-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),h=c(n/2),m=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"YXZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"ZXY":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"ZYX":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"YZX":this._x=h*u*f+l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f-h*m*x;break;case"XZY":this._x=h*u*f-l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f+h*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return du.copy(this).projectOnVector(e),this.sub(du)}reflect(e){return this.sub(du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const du=new O,Nd=new As;class Bn{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qi):Qi.fromBufferAttribute(r,o),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ic.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ic.copy(n.boundingBox)),Ic.applyMatrix4(e.matrixWorld),this.union(Ic)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),Dc.subVectors(this.max,va),ro.subVectors(e.a,va),oo.subVectors(e.b,va),ao.subVectors(e.c,va),or.subVectors(oo,ro),ar.subVectors(ao,oo),Ar.subVectors(ro,ao);let t=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Ar.z,Ar.y,or.z,0,-or.x,ar.z,0,-ar.x,Ar.z,0,-Ar.x,-or.y,or.x,0,-ar.y,ar.x,0,-Ar.y,Ar.x,0];return!pu(t,ro,oo,ao,Dc)||(t=[1,0,0,0,1,0,0,0,1],!pu(t,ro,oo,ao,Dc))?!1:(Nc.crossVectors(or,ar),t=[Nc.x,Nc.y,Nc.z],pu(t,ro,oo,ao,Dc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Bs=[new O,new O,new O,new O,new O,new O,new O,new O],Qi=new O,Ic=new Bn,ro=new O,oo=new O,ao=new O,or=new O,ar=new O,Ar=new O,va=new O,Dc=new O,Nc=new O,Rr=new O;function pu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Rr.fromArray(s,r);const a=i.x*Math.abs(Rr.x)+i.y*Math.abs(Rr.y)+i.z*Math.abs(Rr.z),c=e.dot(Rr),l=t.dot(Rr),u=n.dot(Rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const v1=new Bn,ya=new O,mu=new O;class as{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):v1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);const t=ya.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ya,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(mu)),this.expandByPoint(ya.copy(e.center).sub(mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hs=new O,gu=new O,Uc=new O,cr=new O,xu=new O,Fc=new O,vu=new O;class Vr{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hs.copy(this.origin).addScaledVector(this.direction,t),Hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gu.copy(e).add(t).multiplyScalar(.5),Uc.copy(t).sub(e).normalize(),cr.copy(this.origin).sub(gu);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Uc),a=cr.dot(this.direction),c=-cr.dot(Uc),l=cr.lengthSq(),u=Math.abs(1-o*o);let f,h,m,x;if(u>0)if(f=o*c-a,h=o*a-c,x=r*u,f>=0)if(h>=-x)if(h<=x){const M=1/u;f*=M,h*=M,m=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(gu).addScaledVector(Uc,h),m}intersectSphere(e,t){Hs.subVectors(e.center,this.origin);const n=Hs.dot(this.direction),i=Hs.dot(Hs)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hs)!==null}intersectTriangle(e,t,n,i,r){xu.subVectors(t,e),Fc.subVectors(n,e),vu.crossVectors(xu,Fc);let o=this.direction.dot(vu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cr.subVectors(this.origin,e);const c=a*this.direction.dot(Fc.crossVectors(cr,Fc));if(c<0)return null;const l=a*this.direction.dot(xu.cross(cr));if(l<0||c+l>o)return null;const u=-a*cr.dot(vu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt{constructor(e,t,n,i,r,o,a,c,l,u,f,h,m,x,M,g){bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,h,m,x,M,g)}set(e,t,n,i,r,o,a,c,l,u,f,h,m,x,M,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=x,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/co.setFromMatrixColumn(e,0).length(),r=1/co.setFromMatrixColumn(e,1).length(),o=1/co.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,m=o*f,x=a*u,M=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+x*l,t[5]=h-M*l,t[9]=-a*c,t[2]=M-h*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,m=c*f,x=l*u,M=l*f;t[0]=h+M*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-x,t[6]=M+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,m=c*f,x=l*u,M=l*f;t[0]=h-M*a,t[4]=-o*f,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*u,t[9]=M-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,m=o*f,x=a*u,M=a*f;t[0]=c*u,t[4]=x*l-m,t[8]=h*l+M,t[1]=c*f,t[5]=M*l+h,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,m=o*l,x=a*c,M=a*l;t[0]=c*u,t[4]=M-h*f,t[8]=x*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*f+x,t[10]=h-M*f}else if(e.order==="XZY"){const h=o*c,m=o*l,x=a*c,M=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+M,t[5]=o*u,t[9]=m*f-x,t[2]=x*f-m,t[6]=a*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y1,e,_1)}lookAt(e,t,n){const i=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),lr.crossVectors(n,Ti),lr.lengthSq()===0&&(Math.abs(n.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),lr.crossVectors(n,Ti)),lr.normalize(),kc.crossVectors(Ti,lr),i[0]=lr.x,i[4]=kc.x,i[8]=Ti.x,i[1]=lr.y,i[5]=kc.y,i[9]=Ti.y,i[2]=lr.z,i[6]=kc.z,i[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],m=n[13],x=n[2],M=n[6],g=n[10],p=n[14],E=n[3],b=n[7],v=n[11],P=n[15],S=i[0],T=i[4],I=i[8],C=i[12],R=i[1],z=i[5],N=i[9],F=i[13],H=i[2],q=i[6],X=i[10],K=i[14],j=i[3],ae=i[7],he=i[11],de=i[15];return r[0]=o*S+a*R+c*H+l*j,r[4]=o*T+a*z+c*q+l*ae,r[8]=o*I+a*N+c*X+l*he,r[12]=o*C+a*F+c*K+l*de,r[1]=u*S+f*R+h*H+m*j,r[5]=u*T+f*z+h*q+m*ae,r[9]=u*I+f*N+h*X+m*he,r[13]=u*C+f*F+h*K+m*de,r[2]=x*S+M*R+g*H+p*j,r[6]=x*T+M*z+g*q+p*ae,r[10]=x*I+M*N+g*X+p*he,r[14]=x*C+M*F+g*K+p*de,r[3]=E*S+b*R+v*H+P*j,r[7]=E*T+b*z+v*q+P*ae,r[11]=E*I+b*N+v*X+P*he,r[15]=E*C+b*F+v*K+P*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],m=e[14],x=e[3],M=e[7],g=e[11],p=e[15];return x*(+r*c*f-i*l*f-r*a*h+n*l*h+i*a*m-n*c*m)+M*(+t*c*m-t*l*h+r*o*h-i*o*m+i*l*u-r*c*u)+g*(+t*l*f-t*a*m-r*o*f+n*o*m+r*a*u-n*l*u)+p*(-i*a*u-t*c*f+t*a*h+i*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],m=e[11],x=e[12],M=e[13],g=e[14],p=e[15],E=f*g*l-M*h*l+M*c*m-a*g*m-f*c*p+a*h*p,b=x*h*l-u*g*l-x*c*m+o*g*m+u*c*p-o*h*p,v=u*M*l-x*f*l+x*a*m-o*M*m-u*a*p+o*f*p,P=x*f*c-u*M*c-x*a*h+o*M*h+u*a*g-o*f*g,S=t*E+n*b+i*v+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=E*T,e[1]=(M*h*r-f*g*r-M*i*m+n*g*m+f*i*p-n*h*p)*T,e[2]=(a*g*r-M*c*r+M*i*l-n*g*l-a*i*p+n*c*p)*T,e[3]=(f*c*r-a*h*r-f*i*l+n*h*l+a*i*m-n*c*m)*T,e[4]=b*T,e[5]=(u*g*r-x*h*r+x*i*m-t*g*m-u*i*p+t*h*p)*T,e[6]=(x*c*r-o*g*r-x*i*l+t*g*l+o*i*p-t*c*p)*T,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*m+t*c*m)*T,e[8]=v*T,e[9]=(x*f*r-u*M*r-x*n*m+t*M*m+u*n*p-t*f*p)*T,e[10]=(o*M*r-x*a*r+x*n*l-t*M*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*m-t*a*m)*T,e[12]=P*T,e[13]=(u*M*i-x*f*i+x*n*h-t*M*h-u*n*g+t*f*g)*T,e[14]=(x*a*i-o*M*i-x*n*c+t*M*c+o*n*g-t*a*g)*T,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*h+t*a*h)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,m=r*u,x=r*f,M=o*u,g=o*f,p=a*f,E=c*l,b=c*u,v=c*f,P=n.x,S=n.y,T=n.z;return i[0]=(1-(M+p))*P,i[1]=(m+v)*P,i[2]=(x-b)*P,i[3]=0,i[4]=(m-v)*S,i[5]=(1-(h+p))*S,i[6]=(g+E)*S,i[7]=0,i[8]=(x+b)*T,i[9]=(g-E)*T,i[10]=(1-(h+M))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=co.set(i[0],i[1],i[2]).length();const o=co.set(i[4],i[5],i[6]).length(),a=co.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],es.copy(this);const l=1/r,u=1/o,f=1/a;return es.elements[0]*=l,es.elements[1]*=l,es.elements[2]*=l,es.elements[4]*=u,es.elements[5]*=u,es.elements[6]*=u,es.elements[8]*=f,es.elements[9]*=f,es.elements[10]*=f,t.setFromRotationMatrix(es),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=$s){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let m,x;if(a===$s)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Tl)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=$s){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),h=(t+e)*l,m=(n+i)*u;let x,M;if(a===$s)x=(o+r)*f,M=-2*f;else if(a===Tl)x=r*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=M,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const co=new O,es=new bt,y1=new O(0,0,0),_1=new O(1,1,1),lr=new O,kc=new O,Ti=new O,Ud=new bt,Fd=new As;class os{constructor(e=0,t=0,n=0,i=os.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}os.DEFAULT_ORDER="XYZ";class fh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let b1=0;const kd=new O,lo=new As,Vs=new bt,zc=new O,_a=new O,M1=new O,w1=new As,zd=new O(1,0,0),Od=new O(0,1,0),Bd=new O(0,0,1),Hd={type:"added"},S1={type:"removed"},uo={type:"childadded",child:null},yu={type:"childremoved",child:null};class hn extends Zo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new O,t=new os,n=new As,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bt},normalMatrix:{value:new It}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.multiply(lo),this}rotateOnWorldAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.premultiply(lo),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zc.copy(e):zc.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vs.lookAt(_a,zc,this.up):Vs.lookAt(zc,_a,this.up),this.quaternion.setFromRotationMatrix(Vs),i&&(Vs.extractRotation(i.matrixWorld),lo.setFromRotationMatrix(Vs),this.quaternion.premultiply(lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hd),uo.child=e,this.dispatchEvent(uo),uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S1),yu.child=e,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hd),uo.child=e,this.dispatchEvent(uo),uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,M1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,w1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}hn.DEFAULT_UP=new O(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ts=new O,Gs=new O,_u=new O,Ws=new O,fo=new O,ho=new O,Vd=new O,bu=new O,Mu=new O,wu=new O,Su=new $t,Eu=new $t,Tu=new $t;class Pi{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ts.subVectors(e,t),i.cross(ts);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ts.subVectors(i,t),Gs.subVectors(n,t),_u.subVectors(e,t);const o=ts.dot(ts),a=ts.dot(Gs),c=ts.dot(_u),l=Gs.dot(Gs),u=Gs.dot(_u),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(l*c-a*u)*h,x=(o*u-a*c)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ws)===null?!1:Ws.x>=0&&Ws.y>=0&&Ws.x+Ws.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ws.x),c.addScaledVector(o,Ws.y),c.addScaledVector(a,Ws.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Su.setScalar(0),Eu.setScalar(0),Tu.setScalar(0),Su.fromBufferAttribute(e,t),Eu.fromBufferAttribute(e,n),Tu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Su,r.x),o.addScaledVector(Eu,r.y),o.addScaledVector(Tu,r.z),o}static isFrontFacing(e,t,n,i){return ts.subVectors(n,t),Gs.subVectors(e,t),ts.cross(Gs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ts.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),ts.cross(Gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Pi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;fo.subVectors(i,n),ho.subVectors(r,n),bu.subVectors(e,n);const c=fo.dot(bu),l=ho.dot(bu);if(c<=0&&l<=0)return t.copy(n);Mu.subVectors(e,i);const u=fo.dot(Mu),f=ho.dot(Mu);if(u>=0&&f<=u)return t.copy(i);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(fo,o);wu.subVectors(e,r);const m=fo.dot(wu),x=ho.dot(wu);if(x>=0&&m<=x)return t.copy(r);const M=m*l-c*x;if(M<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(ho,a);const g=u*x-m*f;if(g<=0&&f-u>=0&&m-x>=0)return Vd.subVectors(r,i),a=(f-u)/(f-u+(m-x)),t.copy(i).addScaledVector(Vd,a);const p=1/(g+M+h);return o=M*p,a=h*p,t.copy(n).addScaledVector(fo,o).addScaledVector(ho,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const U0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},Oc={h:0,s:0,l:0};function Au(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Qt.workingColorSpace){if(e=uh(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Au(o,r,e+1/3),this.g=Au(o,r,e),this.b=Au(o,r,e-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(e,t=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const n=U0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return Qt.fromWorkingColorSpace(si.copy(this),e),Math.round(zt(si.r*255,0,255))*65536+Math.round(zt(si.g*255,0,255))*256+Math.round(zt(si.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qt.workingColorSpace){Qt.fromWorkingColorSpace(si.copy(this),t);const n=si.r,i=si.g,r=si.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=Rn){Qt.fromWorkingColorSpace(si.copy(this),e);const t=si.r,n=si.g,i=si.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+t,ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ur),e.getHSL(Oc);const n=Ha(ur.h,Oc.h,t),i=Ha(ur.s,Oc.s,t),r=Ha(ur.l,Oc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const si=new xt;xt.NAMES=U0;let E1=0;class Gi extends Zo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Do,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sf,this.blendDst=rf,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Do&&(n.blending=this.blending),this.side!==Ss&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sf&&(n.blendSrc=this.blendSrc),this.blendDst!==rf&&(n.blendDst=this.blendDst),this.blendEquation!==Fr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==io&&(n.stencilFail=this.stencilFail),this.stencilZFail!==io&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==io&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cn extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=x0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const On=new O,Bc=new tt;class vn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gf,this.updateRanges=[],this.gpuType=rs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bc.fromBufferAttribute(this,t),Bc.applyMatrix3(e),this.setXY(t,Bc.x,Bc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),i=un(i,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gf&&(e.usage=this.usage),e}}class F0 extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class k0 extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Kt extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let T1=0;const Fi=new bt,Ru=new hn,po=new O,Ai=new Bn,ba=new Bn,$n=new O;class an extends Zo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(I0(e)?k0:F0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new It().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,n){return Fi.makeTranslation(e,t,n),this.applyMatrix4(Fi),this}scale(e,t,n){return Fi.makeScale(e,t,n),this.applyMatrix4(Fi),this}lookAt(e){return Ru.lookAt(e),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?($n.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint($n),$n.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint($n)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ba.setFromBufferAttribute(a),this.morphTargetsRelative?($n.addVectors(Ai.min,ba.min),Ai.expandByPoint($n),$n.addVectors(Ai.max,ba.max),Ai.expandByPoint($n)):(Ai.expandByPoint(ba.min),Ai.expandByPoint(ba.max))}Ai.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)$n.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared($n));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)$n.fromBufferAttribute(a,l),c&&(po.fromBufferAttribute(e,l),$n.add(po)),i=Math.max(i,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new O,c[I]=new O;const l=new O,u=new O,f=new O,h=new tt,m=new tt,x=new tt,M=new O,g=new O;function p(I,C,R){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,R),h.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),u.sub(l),f.sub(l),m.sub(h),x.sub(h);const z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(z),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(z),a[I].add(M),a[C].add(M),a[R].add(M),c[I].add(g),c[C].add(g),c[R].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,C=E.length;I<C;++I){const R=E[I],z=R.start,N=R.count;for(let F=z,H=z+N;F<H;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const b=new O,v=new O,P=new O,S=new O;function T(I){P.fromBufferAttribute(i,I),S.copy(P);const C=a[I];b.copy(C),b.sub(P.multiplyScalar(P.dot(C))).normalize(),v.crossVectors(S,C);const z=v.dot(c[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,z)}for(let I=0,C=E.length;I<C;++I){const R=E[I],z=R.start,N=R.count;for(let F=z,H=z+N;F<H;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const i=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,f=new O;if(e)for(let h=0,m=e.count;h<m;h+=3){const x=e.getX(h+0),M=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let m=0,x=0;for(let M=0,g=c.length;M<g;M++){a.isInterleavedBufferAttribute?m=c[M]*a.data.stride+a.offset:m=c[M]*u;for(let p=0;p<u;p++)h[x++]=l[m++]}return new vn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],m=e(h,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gd=new bt,Cr=new Vr,Hc=new as,Wd=new O,Vc=new O,Gc=new O,Wc=new O,Cu=new O,Xc=new O,Xd=new O,qc=new O;class lt extends hn{constructor(e=new an,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Xc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Cu.fromBufferAttribute(f,e),o?Xc.addScaledVector(Cu,u):Xc.addScaledVector(Cu.sub(t),u))}t.add(Xc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hc.copy(n.boundingSphere),Hc.applyMatrix4(r),Cr.copy(e.ray).recast(e.near),!(Hc.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Hc,Wd)===null||Cr.origin.distanceToSquared(Wd)>(e.far-e.near)**2))&&(Gd.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(Gd),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){const g=h[x],p=o[g.materialIndex],E=Math.max(g.start,m.start),b=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let v=E,P=b;v<P;v+=3){const S=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);i=Yc(this,p,e,n,l,u,f,S,T,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let g=x,p=M;g<p;g+=3){const E=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);i=Yc(this,o,e,n,l,u,f,E,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){const g=h[x],p=o[g.materialIndex],E=Math.max(g.start,m.start),b=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let v=E,P=b;v<P;v+=3){const S=v,T=v+1,I=v+2;i=Yc(this,p,e,n,l,u,f,S,T,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let g=x,p=M;g<p;g+=3){const E=g,b=g+1,v=g+2;i=Yc(this,o,e,n,l,u,f,E,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function A1(s,e,t,n,i,r,o,a){let c;if(e.side===di?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Ss,a),c===null)return null;qc.copy(a),qc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(qc);return l<t.near||l>t.far?null:{distance:l,point:qc.clone(),object:s}}function Yc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Vc),s.getVertexPosition(c,Gc),s.getVertexPosition(l,Wc);const u=A1(s,e,t,n,Vc,Gc,Wc,Xd);if(u){const f=new O;Pi.getBarycoord(Xd,Vc,Gc,Wc,f),i&&(u.uv=Pi.getInterpolatedAttribute(i,a,c,l,f,new tt)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,a,c,l,f,new tt)),o&&(u.normal=Pi.getInterpolatedAttribute(o,a,c,l,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new O,materialIndex:0};Pi.getNormal(Vc,Gc,Wc,h.normal),u.face=h,u.barycoord=f}return u}class Js extends an{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2));function x(M,g,p,E,b,v,P,S,T,I,C){const R=v/T,z=P/I,N=v/2,F=P/2,H=S/2,q=T+1,X=I+1;let K=0,j=0;const ae=new O;for(let he=0;he<X;he++){const de=he*z-F;for(let Ie=0;Ie<q;Ie++){const Be=Ie*R-N;ae[M]=Be*E,ae[g]=de*b,ae[p]=H,l.push(ae.x,ae.y,ae.z),ae[M]=0,ae[g]=0,ae[p]=S>0?1:-1,u.push(ae.x,ae.y,ae.z),f.push(Ie/T),f.push(1-he/I),K+=1}}for(let he=0;he<I;he++)for(let de=0;de<T;de++){const Ie=h+de+q*he,Be=h+de+q*(he+1),ue=h+(de+1)+q*(he+1),be=h+(de+1)+q*he;c.push(Ie,Be,be),c.push(Be,ue,be),j+=6}a.addGroup(m,j,C),m+=j,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Xo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function fi(s){const e={};for(let t=0;t<s.length;t++){const n=Xo(s[t]);for(const i in n)e[i]=n[i]}return e}function R1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function z0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qt.workingColorSpace}const C1={clone:Xo,merge:fi};var P1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P1,this.fragmentShader=L1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xo(e.uniforms),this.uniformsGroups=R1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class O0 extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=$s}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fr=new O,qd=new tt,Yd=new tt;class Kn extends O0{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Yd),t.subVectors(Yd,qd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const mo=-90,go=1;class I1 extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Kn(mo,go,e,t);i.layers=this.layers,this.add(i);const r=new Kn(mo,go,e,t);r.layers=this.layers,this.add(r);const o=new Kn(mo,go,e,t);o.layers=this.layers,this.add(o);const a=new Kn(mo,go,e,t);a.layers=this.layers,this.add(a);const c=new Kn(mo,go,e,t);c.layers=this.layers,this.add(c);const l=new Kn(mo,go,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===$s)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class B0 extends Ln{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Bo,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class D1 extends Sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new B0(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Js(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Xo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:di,blending:_r});r.uniforms.tEquirect.value=t;const o=new lt(i,r),a=t.minFilter;return t.minFilter===js&&(t.minFilter=bi),new I1(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Mr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(e),this.near=t,this.far=n}clone(){return new Mr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class H0 extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gf,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const li=new O;class Gr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=un(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ss(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ss(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ss(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ss(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=un(t,this.array),n=un(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=un(t,this.array),n=un(n,this.array),i=un(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=un(t,this.array),n=un(n,this.array),i=un(i,this.array),r=un(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Gr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class V0 extends Gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let xo;const Ma=new O,vo=new O,yo=new O,_o=new tt,wa=new tt,G0=new bt,jc=new O,Sa=new O,$c=new O,jd=new tt,Pu=new tt,$d=new tt;class N1 extends hn{constructor(e=new V0){if(super(),this.isSprite=!0,this.type="Sprite",xo===void 0){xo=new an;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hh(t,5);xo.setIndex([0,1,2,0,2,3]),xo.setAttribute("position",new Gr(n,3,0,!1)),xo.setAttribute("uv",new Gr(n,2,3,!1))}this.geometry=xo,this.material=e,this.center=new tt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vo.setFromMatrixScale(this.matrixWorld),G0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vo.multiplyScalar(-yo.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Kc(jc.set(-.5,-.5,0),yo,o,vo,i,r),Kc(Sa.set(.5,-.5,0),yo,o,vo,i,r),Kc($c.set(.5,.5,0),yo,o,vo,i,r),jd.set(0,0),Pu.set(1,0),$d.set(1,1);let a=e.ray.intersectTriangle(jc,Sa,$c,!1,Ma);if(a===null&&(Kc(Sa.set(-.5,.5,0),yo,o,vo,i,r),Pu.set(0,1),a=e.ray.intersectTriangle(jc,$c,Sa,!1,Ma),a===null))return;const c=e.ray.origin.distanceTo(Ma);c<e.near||c>e.far||t.push({distance:c,point:Ma.clone(),uv:Pi.getInterpolation(Ma,jc,Sa,$c,jd,Pu,$d,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Kc(s,e,t,n,i,r){_o.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(wa.x=r*_o.x-i*_o.y,wa.y=i*_o.x+r*_o.y):wa.copy(_o),s.copy(e),s.x+=wa.x,s.y+=wa.y,s.applyMatrix4(G0)}const Kd=new O,Zd=new $t,Jd=new $t,U1=new O,Qd=new bt,Zc=new O,Lu=new as,ep=new bt,Iu=new Vr;class nc extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=df,this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zc),this.boundingBox.expandByPoint(Zc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new as),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zc),this.boundingSphere.expandByPoint(Zc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lu.copy(this.boundingSphere),Lu.applyMatrix4(i),e.ray.intersectsSphere(Lu)!==!1&&(ep.copy(i).invert(),Iu.copy(e.ray).applyMatrix4(ep),!(this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new $t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ig?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Zd.fromBufferAttribute(i.attributes.skinIndex,e),Jd.fromBufferAttribute(i.attributes.skinWeight,e),Kd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Jd.getComponent(r);if(o!==0){const a=Zd.getComponent(r);Qd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(U1.copy(Kd).applyMatrix4(Qd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class W0 extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class dh extends Ln{constructor(e=null,t=1,n=1,i,r,o,a,c,l=pi,u=pi,f,h){super(null,o,a,c,l,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const tp=new bt,F1=new bt;class ph{constructor(e=[],t=[]){this.uuid=Vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new bt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:F1;tp.multiplyMatrices(a,t[r]),tp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ph(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new dh(t,e,e,Hi,rs);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new W0),this.bones.push(o),this.boneInverses.push(new bt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Wf extends vn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bo=new bt,np=new bt,Jc=[],ip=new Bn,k1=new bt,Ea=new lt,Ta=new as;class Xi extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,k1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bo),ip.copy(e.boundingBox).applyMatrix4(bo),this.boundingBox.union(ip)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bo),Ta.copy(e.boundingSphere).applyMatrix4(bo),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(n),e.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,bo),np.multiplyMatrices(n,bo),Ea.matrixWorld=np,Ea.raycast(e,Jc);for(let o=0,a=Jc.length;o<a;o++){const c=Jc[o];c.instanceId=r,c.object=this,t.push(c)}Jc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new dh(new Float32Array(i*this.count),i,this.count,Pl,rs));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Du=new O,z1=new O,O1=new It;class pr{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Du.subVectors(n,t).cross(z1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Du),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||O1.getNormalMatrix(e),i=this.coplanarPoint(Du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pr=new as,Qc=new O;class Ll{constructor(e=new pr,t=new pr,n=new pr,i=new pr,r=new pr,o=new pr){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$s){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],h=i[7],m=i[8],x=i[9],M=i[10],g=i[11],p=i[12],E=i[13],b=i[14],v=i[15];if(n[0].setComponents(c-r,h-l,g-m,v-p).normalize(),n[1].setComponents(c+r,h+l,g+m,v+p).normalize(),n[2].setComponents(c+o,h+u,g+x,v+E).normalize(),n[3].setComponents(c-o,h-u,g-x,v-E).normalize(),n[4].setComponents(c-a,h-f,g-M,v-b).normalize(),t===$s)n[5].setComponents(c+a,h+f,g+M,v+b).normalize();else if(t===Tl)n[5].setComponents(a,f,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){return Pr.center.set(0,0,0),Pr.radius=.7071067811865476,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Qc.x=i.normal.x>0?e.max.x:e.min.x,Qc.y=i.normal.y>0?e.max.y:e.min.y,Qc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Il extends Gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Al=new O,Rl=new O,sp=new bt,Aa=new Vr,el=new as,Nu=new O,rp=new O;class mh extends hn{constructor(e=new an,t=new Il){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Al.fromBufferAttribute(t,i-1),Rl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Al.distanceTo(Rl);e.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(i),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;sp.copy(i).invert(),Aa.copy(e.ray).applyMatrix4(sp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let M=m,g=x-1;M<g;M+=l){const p=u.getX(M),E=u.getX(M+1),b=tl(this,e,Aa,c,p,E);b&&t.push(b)}if(this.isLineLoop){const M=u.getX(x-1),g=u.getX(m),p=tl(this,e,Aa,c,M,g);p&&t.push(p)}}else{const m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let M=m,g=x-1;M<g;M+=l){const p=tl(this,e,Aa,c,M,M+1);p&&t.push(p)}if(this.isLineLoop){const M=tl(this,e,Aa,c,x-1,m);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function tl(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Al.fromBufferAttribute(o,i),Rl.fromBufferAttribute(o,r),t.distanceSqToSegment(Al,Rl,Nu,rp)>n)return;Nu.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Nu);if(!(c<e.near||c>e.far))return{distance:c,point:rp.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const op=new O,ap=new O;class gh extends mh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)op.fromBufferAttribute(t,i),ap.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+op.distanceTo(ap);e.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class B1 extends mh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class X0 extends Gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cp=new bt,Xf=new Vr,nl=new as,il=new O;class xh extends hn{constructor(e=new an,t=new X0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(i),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;cp.copy(i).invert(),Xf.copy(e.ray).applyMatrix4(cp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=h,M=m;x<M;x++){const g=l.getX(x);il.fromBufferAttribute(f,g),lp(il,g,c,i,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=h,M=m;x<M;x++)il.fromBufferAttribute(f,x),lp(il,x,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function lp(s,e,t,n,i,r,o){const a=Xf.distanceSqToPoint(s);if(a<t){const c=new O;Xf.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class et extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class _l extends Ln{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class q0 extends Ln{constructor(e,t,n,i,r,o,a,c,l,u=No){if(u!==No&&u!==Go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===No&&(n=Hr),n===void 0&&u===Go&&(n=Vo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pi,this.minFilter=c!==void 0?c:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Rs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,m=(o-u)/h;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new tt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new O,i=[],r=[],o=[],a=new O,c=new bt;for(let m=0;m<=e;m++){const x=m/e;i[m]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(zt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(zt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],m*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vh extends Rs{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new tt){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,m=l-this.aY;c=h*u-m*f+this.aX,l=h*f+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class H1 extends vh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,m*=u,i(o,a,h,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const sl=new O,Uu=new yh,Fu=new yh,ku=new yh;class V1 extends Rs{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(sl.subVectors(i[0],i[1]).add(i[0]),l=sl);const f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(sl.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=sl),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(u),m);M<1e-4&&(M=1),x<1e-4&&(x=M),g<1e-4&&(g=M),Uu.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,M,g),Fu.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,M,g),ku.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,M,g)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Fu.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),ku.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Uu.calc(c),Fu.calc(c),ku.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function up(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function G1(s,e){const t=1-s;return t*t*e}function W1(s,e){return 2*(1-s)*s*e}function X1(s,e){return s*s*e}function Va(s,e,t,n){return G1(s,e)+W1(s,t)+X1(s,n)}function q1(s,e){const t=1-s;return t*t*t*e}function Y1(s,e){const t=1-s;return 3*t*t*s*e}function j1(s,e){return 3*(1-s)*s*s*e}function $1(s,e){return s*s*s*e}function Ga(s,e,t,n,i){return q1(s,e)+Y1(s,t)+j1(s,n)+$1(s,i)}class Y0 extends Rs{constructor(e=new tt,t=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new tt){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ga(e,i.x,r.x,o.x,a.x),Ga(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class K1 extends Rs{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ga(e,i.x,r.x,o.x,a.x),Ga(e,i.y,r.y,o.y,a.y),Ga(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class j0 extends Rs{constructor(e=new tt,t=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new tt){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new tt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Z1 extends Rs{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $0 extends Rs{constructor(e=new tt,t=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new tt){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Va(e,i.x,r.x,o.x),Va(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class J1 extends Rs{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Va(e,i.x,r.x,o.x),Va(e,i.y,r.y,o.y),Va(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class K0 extends Rs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new tt){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(up(a,c.x,l.x,u.x,f.x),up(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new tt().fromArray(i))}return this}}var qf=Object.freeze({__proto__:null,ArcCurve:H1,CatmullRomCurve3:V1,CubicBezierCurve:Y0,CubicBezierCurve3:K1,EllipseCurve:vh,LineCurve:j0,LineCurve3:Z1,QuadraticBezierCurve:$0,QuadraticBezierCurve3:J1,SplineCurve:K0});class Q1 extends Rs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qf[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new qf[i.type]().fromJSON(i))}return this}}class fp extends Q1{constructor(e){super(),this.type="Path",this.currentPoint=new tt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new j0(this.currentPoint.clone(),new tt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new $0(this.currentPoint.clone(),new tt(e,t),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Y0(this.currentPoint.clone(),new tt(e,t),new tt(n,i),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new K0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new vh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _h extends an{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new O,u=new tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _h(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wi extends an{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],m=[];let x=0;const M=[],g=n/2;let p=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(m,2));function E(){const v=new O,P=new O;let S=0;const T=(t-e)/n;for(let I=0;I<=r;I++){const C=[],R=I/r,z=R*(t-e)+e;for(let N=0;N<=i;N++){const F=N/i,H=F*c+a,q=Math.sin(H),X=Math.cos(H);P.x=z*q,P.y=-R*n+g,P.z=z*X,f.push(P.x,P.y,P.z),v.set(q,T,X).normalize(),h.push(v.x,v.y,v.z),m.push(F,1-R),C.push(x++)}M.push(C)}for(let I=0;I<i;I++)for(let C=0;C<r;C++){const R=M[C][I],z=M[C+1][I],N=M[C+1][I+1],F=M[C][I+1];(e>0||C!==0)&&(u.push(R,z,F),S+=3),(t>0||C!==r-1)&&(u.push(z,N,F),S+=3)}l.addGroup(p,S,0),p+=S}function b(v){const P=x,S=new tt,T=new O;let I=0;const C=v===!0?e:t,R=v===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,g*R,0),h.push(0,R,0),m.push(.5,.5),x++;const z=x;for(let N=0;N<=i;N++){const H=N/i*c+a,q=Math.cos(H),X=Math.sin(H);T.x=C*X,T.y=g*R,T.z=C*q,f.push(T.x,T.y,T.z),h.push(0,R,0),S.x=q*.5+.5,S.y=X*.5*R+.5,m.push(S.x,S.y),x++}for(let N=0;N<i;N++){const F=P+N,H=z+N;v===!0?u.push(H,H+1,F):u.push(H+1,H,F),I+=3}l.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dl extends Wi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Dl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nl extends an{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const b=new O,v=new O,P=new O;for(let S=0;S<t.length;S+=3)m(t[S+0],b),m(t[S+1],v),m(t[S+2],P),c(b,v,P,E)}function c(E,b,v,P){const S=P+1,T=[];for(let I=0;I<=S;I++){T[I]=[];const C=E.clone().lerp(v,I/S),R=b.clone().lerp(v,I/S),z=S-I;for(let N=0;N<=z;N++)N===0&&I===S?T[I][N]=C:T[I][N]=C.clone().lerp(R,N/z)}for(let I=0;I<S;I++)for(let C=0;C<2*(S-I)-1;C++){const R=Math.floor(C/2);C%2===0?(h(T[I][R+1]),h(T[I+1][R]),h(T[I][R])):(h(T[I][R+1]),h(T[I+1][R+1]),h(T[I+1][R]))}}function l(E){const b=new O;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(E),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){const E=new O;for(let b=0;b<r.length;b+=3){E.x=r[b+0],E.y=r[b+1],E.z=r[b+2];const v=g(E)/2/Math.PI+.5,P=p(E)/Math.PI+.5;o.push(v,1-P)}x(),f()}function f(){for(let E=0;E<o.length;E+=6){const b=o[E+0],v=o[E+2],P=o[E+4],S=Math.max(b,v,P),T=Math.min(b,v,P);S>.9&&T<.1&&(b<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),P<.2&&(o[E+4]+=1))}}function h(E){r.push(E.x,E.y,E.z)}function m(E,b){const v=E*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function x(){const E=new O,b=new O,v=new O,P=new O,S=new tt,T=new tt,I=new tt;for(let C=0,R=0;C<r.length;C+=9,R+=6){E.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),S.set(o[R+0],o[R+1]),T.set(o[R+2],o[R+3]),I.set(o[R+4],o[R+5]),P.copy(E).add(b).add(v).divideScalar(3);const z=g(P);M(S,R+0,E,z),M(T,R+2,b,z),M(I,R+4,v,z)}}function M(E,b,v,P){P<0&&E.x===1&&(o[b]=E.x-1),v.x===0&&v.z===0&&(o[b]=P/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.vertices,e.indices,e.radius,e.details)}}class Ul extends fp{constructor(e){super(e),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new fp().fromJSON(i))}return this}}const ex={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Z0(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,m;if(n&&(r=rx(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let x=t;x<i;x+=t)f=s[x],h=s[x+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);m=Math.max(l-a,u-c),m=m!==0?32767/m:0}return Za(r,o,t,a,c,m,0),o}};function Z0(s,e,t,n,i){let r,o;if(i===gx(s,e,t,n)>0)for(r=e;r<t;r+=n)o=hp(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=hp(r,s[r],s[r+1],o);return o&&Fl(o,o.next)&&(Qa(o),o=o.next),o}function Wr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Fl(t,t.next)||Pn(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Za(s,e,t,n,i,r,o){if(!s)return;!o&&r&&ux(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?nx(s,n,i,r):tx(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Qa(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=ix(Wr(s),e,t),Za(s,e,t,n,i,r,2)):o===2&&sx(s,e,t,n,i,r):Za(Wr(s),e,t,n,i,r,1);break}}}function tx(s){const e=s.prev,t=s,n=s.next;if(Pn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=m&&Co(i,a,r,c,o,l,x.x,x.y)&&Pn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function nx(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Pn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,h=o.y,m=a<c?a<l?a:l:c<l?c:l,x=u<f?u<h?u:h:f<h?f:h,M=a>c?a>l?a:l:c>l?c:l,g=u>f?u>h?u:h:f>h?f:h,p=Yf(m,x,e,t,n),E=Yf(M,g,e,t,n);let b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=E;){if(b.x>=m&&b.x<=M&&b.y>=x&&b.y<=g&&b!==i&&b!==o&&Co(a,u,c,f,l,h,b.x,b.y)&&Pn(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=m&&v.x<=M&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&Co(a,u,c,f,l,h,v.x,v.y)&&Pn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=m&&b.x<=M&&b.y>=x&&b.y<=g&&b!==i&&b!==o&&Co(a,u,c,f,l,h,b.x,b.y)&&Pn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=E;){if(v.x>=m&&v.x<=M&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&Co(a,u,c,f,l,h,v.x,v.y)&&Pn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ix(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Fl(i,r)&&J0(i,n,n.next,r)&&Ja(i,r)&&Ja(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Qa(n),Qa(n.next),n=s=r),n=n.next}while(n!==s);return Wr(n)}function sx(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dx(o,a)){let c=Q0(o,a);o=Wr(o,o.next),c=Wr(c,c.next),Za(o,e,t,n,i,r,0),Za(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function rx(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Z0(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(hx(l));for(i.sort(ox),r=0;r<i.length;r++)t=ax(i[r],t);return t}function ox(s,e){return s.x-e.x}function ax(s,e){const t=cx(s,e);if(!t)return e;const n=Q0(t,s);return Wr(n,n.next),Wr(t,t.next)}function cx(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Co(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Ja(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&lx(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function lx(s,e){return Pn(s.prev,s,e.prev)<0&&Pn(e.next,s,s.next)<0}function ux(s,e,t,n){let i=s;do i.z===0&&(i.z=Yf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,fx(i)}function fx(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Yf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function hx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Co(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function dx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!px(s,e)&&(Ja(s,e)&&Ja(e,s)&&mx(s,e)&&(Pn(s.prev,s,e.prev)||Pn(s,e.prev,e))||Fl(s,e)&&Pn(s.prev,s,s.next)>0&&Pn(e.prev,e,e.next)>0)}function Pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Fl(s,e){return s.x===e.x&&s.y===e.y}function J0(s,e,t,n){const i=ol(Pn(s,e,t)),r=ol(Pn(s,e,n)),o=ol(Pn(t,n,s)),a=ol(Pn(t,n,e));return!!(i!==r&&o!==a||i===0&&rl(s,t,e)||r===0&&rl(s,n,e)||o===0&&rl(t,s,n)||a===0&&rl(t,e,n))}function rl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ol(s){return s>0?1:s<0?-1:0}function px(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&J0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ja(s,e){return Pn(s.prev,s,s.next)<0?Pn(s,e,s.next)>=0&&Pn(s,s.prev,e)>=0:Pn(s,e,s.prev)<0||Pn(s,s.next,e)<0}function mx(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Q0(s,e){const t=new jf(s.i,s.x,s.y),n=new jf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hp(s,e,t,n){const i=new jf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function jf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Wa{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Wa.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];dp(e),pp(n,e);let o=e.length;t.forEach(dp);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,pp(n,t[c]);const a=ex.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function dp(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function pp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class ic extends an{constructor(e=new Ul([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Kt(i,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:xx;let b,v=!1,P,S,T,I;p&&(b=p.getSpacedPoints(u),v=!0,h=!1,P=p.computeFrenetFrames(u,!1),S=new O,T=new O,I=new O),h||(g=0,m=0,x=0,M=0);const C=a.extractPoints(l);let R=C.shape;const z=C.holes;if(!Wa.isClockWise(R)){R=R.reverse();for(let me=0,_=z.length;me<_;me++){const V=z[me];Wa.isClockWise(V)&&(z[me]=V.reverse())}}const F=Wa.triangulateShape(R,z),H=R;for(let me=0,_=z.length;me<_;me++){const V=z[me];R=R.concat(V)}function q(me,_,V){return _||console.error("THREE.ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(_,V)}const X=R.length,K=F.length;function j(me,_,V){let xe,ce,Ne;const Ee=me.x-_.x,Ze=me.y-_.y,se=V.x-me.x,U=V.y-me.y,D=Ee*Ee+Ze*Ze,Z=Ee*U-Ze*se;if(Math.abs(Z)>Number.EPSILON){const pe=Math.sqrt(D),Ce=Math.sqrt(se*se+U*U),Me=_.x-Ze/pe,qe=_.y+Ee/pe,Ye=V.x-U/Ce,fe=V.y+se/Ce,We=((Ye-Me)*U-(fe-qe)*se)/(Ee*U-Ze*se);xe=Me+Ee*We-me.x,ce=qe+Ze*We-me.y;const $=xe*xe+ce*ce;if($<=2)return new tt(xe,ce);Ne=Math.sqrt($/2)}else{let pe=!1;Ee>Number.EPSILON?se>Number.EPSILON&&(pe=!0):Ee<-Number.EPSILON?se<-Number.EPSILON&&(pe=!0):Math.sign(Ze)===Math.sign(U)&&(pe=!0),pe?(xe=-Ze,ce=Ee,Ne=Math.sqrt(D)):(xe=Ee,ce=Ze,Ne=Math.sqrt(D/2))}return new tt(xe/Ne,ce/Ne)}const ae=[];for(let me=0,_=H.length,V=_-1,xe=me+1;me<_;me++,V++,xe++)V===_&&(V=0),xe===_&&(xe=0),ae[me]=j(H[me],H[V],H[xe]);const he=[];let de,Ie=ae.concat();for(let me=0,_=z.length;me<_;me++){const V=z[me];de=[];for(let xe=0,ce=V.length,Ne=ce-1,Ee=xe+1;xe<ce;xe++,Ne++,Ee++)Ne===ce&&(Ne=0),Ee===ce&&(Ee=0),de[xe]=j(V[xe],V[Ne],V[Ee]);he.push(de),Ie=Ie.concat(de)}for(let me=0;me<g;me++){const _=me/g,V=m*Math.cos(_*Math.PI/2),xe=x*Math.sin(_*Math.PI/2)+M;for(let ce=0,Ne=H.length;ce<Ne;ce++){const Ee=q(H[ce],ae[ce],xe);ie(Ee.x,Ee.y,-V)}for(let ce=0,Ne=z.length;ce<Ne;ce++){const Ee=z[ce];de=he[ce];for(let Ze=0,se=Ee.length;Ze<se;Ze++){const U=q(Ee[Ze],de[Ze],xe);ie(U.x,U.y,-V)}}}const Be=x+M;for(let me=0;me<X;me++){const _=h?q(R[me],Ie[me],Be):R[me];v?(T.copy(P.normals[0]).multiplyScalar(_.x),S.copy(P.binormals[0]).multiplyScalar(_.y),I.copy(b[0]).add(T).add(S),ie(I.x,I.y,I.z)):ie(_.x,_.y,0)}for(let me=1;me<=u;me++)for(let _=0;_<X;_++){const V=h?q(R[_],Ie[_],Be):R[_];v?(T.copy(P.normals[me]).multiplyScalar(V.x),S.copy(P.binormals[me]).multiplyScalar(V.y),I.copy(b[me]).add(T).add(S),ie(I.x,I.y,I.z)):ie(V.x,V.y,f/u*me)}for(let me=g-1;me>=0;me--){const _=me/g,V=m*Math.cos(_*Math.PI/2),xe=x*Math.sin(_*Math.PI/2)+M;for(let ce=0,Ne=H.length;ce<Ne;ce++){const Ee=q(H[ce],ae[ce],xe);ie(Ee.x,Ee.y,f+V)}for(let ce=0,Ne=z.length;ce<Ne;ce++){const Ee=z[ce];de=he[ce];for(let Ze=0,se=Ee.length;Ze<se;Ze++){const U=q(Ee[Ze],de[Ze],xe);v?ie(U.x,U.y+b[u-1].y,b[u-1].x+V):ie(U.x,U.y,f+V)}}}ue(),be();function ue(){const me=i.length/3;if(h){let _=0,V=X*_;for(let xe=0;xe<K;xe++){const ce=F[xe];y(ce[2]+V,ce[1]+V,ce[0]+V)}_=u+g*2,V=X*_;for(let xe=0;xe<K;xe++){const ce=F[xe];y(ce[0]+V,ce[1]+V,ce[2]+V)}}else{for(let _=0;_<K;_++){const V=F[_];y(V[2],V[1],V[0])}for(let _=0;_<K;_++){const V=F[_];y(V[0]+X*u,V[1]+X*u,V[2]+X*u)}}n.addGroup(me,i.length/3-me,0)}function be(){const me=i.length/3;let _=0;ee(H,_),_+=H.length;for(let V=0,xe=z.length;V<xe;V++){const ce=z[V];ee(ce,_),_+=ce.length}n.addGroup(me,i.length/3-me,1)}function ee(me,_){let V=me.length;for(;--V>=0;){const xe=V;let ce=V-1;ce<0&&(ce=me.length-1);for(let Ne=0,Ee=u+g*2;Ne<Ee;Ne++){const Ze=X*Ne,se=X*(Ne+1),U=_+xe+Ze,D=_+ce+Ze,Z=_+ce+se,pe=_+xe+se;ze(U,D,Z,pe)}}}function ie(me,_,V){c.push(me),c.push(_),c.push(V)}function y(me,_,V){L(me),L(_),L(V);const xe=i.length/3,ce=E.generateTopUV(n,i,xe-3,xe-2,xe-1);Xe(ce[0]),Xe(ce[1]),Xe(ce[2])}function ze(me,_,V,xe){L(me),L(_),L(xe),L(_),L(V),L(xe);const ce=i.length/3,Ne=E.generateSideWallUV(n,i,ce-6,ce-3,ce-2,ce-1);Xe(Ne[0]),Xe(Ne[1]),Xe(Ne[3]),Xe(Ne[1]),Xe(Ne[2]),Xe(Ne[3])}function L(me){i.push(c[me*3+0]),i.push(c[me*3+1]),i.push(c[me*3+2])}function Xe(me){r.push(me.x),r.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vx(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new qf[i.type]().fromJSON(i)),new ic(n,e.options)}}const xx={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new tt(r,o),new tt(a,c),new tt(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],m=e[i*3+1],x=e[i*3+2],M=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new tt(o,1-c),new tt(l,1-f),new tt(h,1-x),new tt(M,1-p)]:[new tt(a,1-c),new tt(u,1-f),new tt(m,1-x),new tt(g,1-p)]}};function vx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class bh extends Nl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bh(e.radius,e.detail)}}class sc extends Nl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new sc(e.radius,e.detail)}}class Zs extends an{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,m=[],x=[],M=[],g=[];for(let p=0;p<u;p++){const E=p*h-o;for(let b=0;b<l;b++){const v=b*f-r;x.push(v,-E,0),M.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){const b=E+l*p,v=E+l*(p+1),P=E+1+l*(p+1),S=E+1+l*p;m.push(b,v,S),m.push(v,P,S)}this.setIndex(m),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(M,3)),this.setAttribute("uv",new Kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.width,e.height,e.widthSegments,e.heightSegments)}}class rc extends an{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/i,m=new O,x=new tt;for(let M=0;M<=i;M++){for(let g=0;g<=n;g++){const p=r+g/n*o;m.x=f*Math.cos(p),m.y=f*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let M=0;M<i;M++){const g=M*(n+1);for(let p=0;p<n;p++){const E=p+g,b=E,v=E+n+1,P=E+n+2,S=E+1;a.push(b,v,S),a.push(v,P,S)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xr extends an{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new O,h=new O,m=[],x=[],M=[],g=[];for(let p=0;p<=n;p++){const E=[],b=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){const S=P/t;f.x=-e*Math.cos(i+S*r)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(i+S*r)*Math.sin(o+b*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),g.push(S+v,1-b),E.push(l++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){const b=u[p][E+1],v=u[p][E],P=u[p+1][E],S=u[p+1][E+1];(p!==0||o>0)&&m.push(b,v,S),(p!==n-1||c<Math.PI)&&m.push(v,P,S)}this.setIndex(m),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(M,3)),this.setAttribute("uv",new Kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fo extends an{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new O,f=new O,h=new O;for(let m=0;m<=n;m++)for(let x=0;x<=i;x++){const M=x/i*r,g=m/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(x/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){const M=(i+1)*m+x-1,g=(i+1)*(m-1)+x-1,p=(i+1)*(m-1)+x,E=(i+1)*m+x;o.push(M,g,E),o.push(g,p,E)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Xn extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=P0,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cs extends Xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class yx extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ug,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _x extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function al(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function bx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mx(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function mp(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function em(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class oc{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class wx extends oc{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ed,endingEnd:Ed}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Td:r=e,a=2*t-n;break;case Ad:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Td:o=e,c=2*n-t;break;case Ad:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(i-t),M=x*x,g=M*x,p=-h*g+2*h*M-h*x,E=(1+h)*g+(-1.5-2*h)*M+(-.5+h)*x+1,b=(-1-m)*g+(1.5+m)*M+.5*x,v=m*g-m*M;for(let P=0;P!==a;++P)r[P]=p*o[u+P]+E*o[l+P]+b*o[c+P]+v*o[f+P];return r}}class Sx extends oc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class Ex extends oc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ps{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=al(t,this.TimeBufferType),this.values=al(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:al(e.times,Array),values:al(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ex(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ja:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case uu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return uu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&bx(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===uu,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,h=f-n,m=f+n;for(let x=0;x!==n;++x){const M=t[f+x];if(M!==t[h+x]||M!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let m=0;m!==n;++m)t[h+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Ps.prototype.TimeBufferType=Float32Array;Ps.prototype.ValueBufferType=Float32Array;Ps.prototype.DefaultInterpolation=$a;class Jo extends Ps{constructor(e,t,n){super(e,t,n)}}Jo.prototype.ValueTypeName="bool";Jo.prototype.ValueBufferType=Array;Jo.prototype.DefaultInterpolation=ja;Jo.prototype.InterpolantFactoryMethodLinear=void 0;Jo.prototype.InterpolantFactoryMethodSmooth=void 0;class tm extends Ps{}tm.prototype.ValueTypeName="color";class qo extends Ps{}qo.prototype.ValueTypeName="number";class Tx extends oc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)As.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Yo extends Ps{InterpolantFactoryMethodLinear(e){return new Tx(this.times,this.values,this.getValueSize(),e)}}Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;class Qo extends Ps{constructor(e,t,n){super(e,t,n)}}Qo.prototype.ValueTypeName="string";Qo.prototype.ValueBufferType=Array;Qo.prototype.DefaultInterpolation=ja;Qo.prototype.InterpolantFactoryMethodLinear=void 0;Qo.prototype.InterpolantFactoryMethodSmooth=void 0;class jo extends Ps{}jo.prototype.ValueTypeName="vector";class Ax{constructor(e="",t=-1,n=[],i=Dg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Vi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Cx(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Ps.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Mx(c);c=mp(c,1,u),l=mp(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new qo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=i[f];h||(i[f]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,m,x,M){if(m.length!==0){const g=[],p=[];em(m,g,p,x),g.length!==0&&M.push(new f(h,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const m={};let x;for(x=0;x<h.length;x++)if(h[x].morphTargets)for(let M=0;M<h[x].morphTargets.length;M++)m[h[x].morphTargets[M]]=-1;for(const M in m){const g=[],p=[];for(let E=0;E!==h[x].morphTargets.length;++E){const b=h[x];g.push(b.time),p.push(b.morphTarget===M?1:0)}i.push(new qo(".morphTargetInfluence["+M+"]",g,p))}c=m.length*o}else{const m=".bones["+t[f].name+"]";n(jo,m+".position",h,"pos",i),n(Yo,m+".quaternion",h,"rot",i),n(jo,m+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Rx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qo;case"vector":case"vector2":case"vector3":case"vector4":return jo;case"color":return tm;case"quaternion":return Yo;case"bool":case"boolean":return Jo;case"string":return Qo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Cx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Rx(s.type);if(s.times===void 0){const t=[],n=[];em(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const yr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Px{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const Lx=new Px;class ea{constructor(e){this.manager=e!==void 0?e:Lx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ea.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xs={};class Ix extends Error{constructor(e,t){super(e),this.response=t}}class nm extends ea{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=yr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Xs[e]!==void 0){Xs[e].push({onLoad:t,onProgress:n,onError:i});return}Xs[e]=[],Xs[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Xs[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=h?parseInt(h):0,x=m!==0;let M=0;const g=new ReadableStream({start(p){E();function E(){f.read().then(({done:b,value:v})=>{if(b)p.close();else{M+=v.byteLength;const P=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:m});for(let S=0,T=u.length;S<T;S++){const I=u[S];I.onProgress&&I.onProgress(P)}p.enqueue(v),E()}},b=>{p.error(b)})}}});return new Response(g)}else throw new Ix(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(h);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{yr.add(e,l);const u=Xs[e];delete Xs[e];for(let f=0,h=u.length;f<h;f++){const m=u[f];m.onLoad&&m.onLoad(l)}}).catch(l=>{const u=Xs[e];if(u===void 0)throw this.manager.itemError(e),l;delete Xs[e];for(let f=0,h=u.length;f<h;f++){const m=u[f];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Dx extends ea{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=yr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Ka("img");function c(){u(),yr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Mh extends ea{constructor(e){super(e)}load(e,t,n,i){const r=new Ln,o=new Dx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ac extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ec extends ac{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const zu=new bt,gp=new O,xp=new O;class wh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ll,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(gp),xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xp),t.updateMatrixWorld(),zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Nx extends wh{constructor(){super(new Kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Wo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ux extends ac{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const vp=new bt,Ra=new O,Ou=new O;class Fx extends wh{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ra.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ra),Ou.copy(n.position),Ou.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ou),n.updateMatrixWorld(),i.makeTranslation(-Ra.x,-Ra.y,-Ra.z),vp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vp)}}class im extends ac{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Fx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Sh extends O0{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kx extends wh{constructor(){super(new Sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wr extends ac{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new kx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xa{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class zx extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Ox extends ea{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=yr.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return yr.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),yr.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});yr.add(e,c),r.manager.itemStart(e)}}class Bx extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Eh="\\[\\]\\.:\\/",Hx=new RegExp("["+Eh+"]","g"),Th="[^"+Eh+"]",Vx="[^"+Eh.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",Th),Wx=/(WCOD+)?/.source.replace("WCOD",Vx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),Yx=new RegExp("^"+Gx+Wx+Xx+qx+"$"),jx=["material","materials","bones","map"];class $x{constructor(e,t,n){const i=n||fn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class fn{constructor(e,t,n){this.path=t,this.parsedPath=n||fn.parseTrackName(t),this.node=fn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new fn.Composite(e,t,n):new fn(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hx,"")}static parseTrackName(e){const t=Yx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);jx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=fn.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}fn.Composite=$x;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Kx extends hh{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const yp=new bt;class Zx{constructor(e,t,n=0,i=1/0){this.ray=new Vr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new fh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yp),this}intersectObject(e,t=!0,n=[]){return $f(e,this,n,t),n.sort(_p),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)$f(e[i],this,n,t);return n.sort(_p),n}}function _p(s,e){return s.distance-e.distance}function $f(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)$f(r[o],e,t,!0)}}function bp(s,e,t,n){const i=Jx(n);switch(t){case w0:return s*e;case E0:return s*e;case T0:return s*e*2;case Pl:return s*e/i.components*i.byteLength;case ah:return s*e/i.components*i.byteLength;case A0:return s*e*2/i.components*i.byteLength;case ch:return s*e*2/i.components*i.byteLength;case S0:return s*e*3/i.components*i.byteLength;case Hi:return s*e*4/i.components*i.byteLength;case lh:return s*e*4/i.components*i.byteLength;case ml:case gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xl:case vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xf:case yf:return Math.max(s,16)*Math.max(e,8)/4;case gf:case vf:return Math.max(s,8)*Math.max(e,8)/2;case _f:case bf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Mf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ef:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Tf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Af:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Rf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Cf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Pf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Lf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case If:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Df:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Nf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Uf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ff:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case yl:case kf:case zf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case R0:case Of:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Bf:case Hf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(s){switch(s){case Ts:case _0:return{byteLength:1,components:1};case Ya:case b0:case Ko:return{byteLength:2,components:1};case rh:case oh:return{byteLength:2,components:4};case Hr:case sh:case rs:return{byteLength:4,components:1};case M0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ih);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sm(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qx(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<f.length;m++){const x=f[h],M=f[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,f[h]=M)}f.length=h+1;for(let m=0,x=f.length;m<x;m++){const M=f[m];s.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tv=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ov=`#ifdef USE_AOMAP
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
#endif`,av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cv=`#ifdef USE_BATCHING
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
#endif`,lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dv=`#ifdef USE_IRIDESCENCE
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
#endif`,pv=`#ifdef USE_BUMPMAP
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wv=`#define PI 3.141592653589793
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
} // validated`,Sv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ev=`vec3 transformedNormal = objectNormal;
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
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ov=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hv=`#ifdef USE_GRADIENTMAP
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
}`,Vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xv=`uniform bool receiveShadow;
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
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zv=`PhysicalMaterial material;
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
#endif`,Jv=`struct PhysicalMaterial {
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
}`,Qv=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ny=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ly=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,py=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`#ifdef USE_MORPHTARGETS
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
#endif`,gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,My=`#ifdef USE_NORMALMAP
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
#endif`,wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zy=`float getShadowMask() {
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
}`,Oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,Hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e_=`uniform sampler2D t2D;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,o_=`#if DEPTH_PACKING == 3200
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
}`,a_=`#define DISTANCE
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
}`,c_=`#define DISTANCE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,h_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define LAMBERT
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
}`,x_=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,__=`#define NORMAL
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
}`,b_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,w_=`#define STANDARD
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
}`,S_=`#define STANDARD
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
}`,E_=`#define TOON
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
}`,T_=`#define TOON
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
}`,A_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,P_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:ev,alphahash_pars_fragment:tv,alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:sv,alphatest_pars_fragment:rv,aomap_fragment:ov,aomap_pars_fragment:av,batching_pars_vertex:cv,batching_vertex:lv,begin_vertex:uv,beginnormal_vertex:fv,bsdfs:hv,iridescence_fragment:dv,bumpmap_pars_fragment:pv,clipping_planes_fragment:mv,clipping_planes_pars_fragment:gv,clipping_planes_pars_vertex:xv,clipping_planes_vertex:vv,color_fragment:yv,color_pars_fragment:_v,color_pars_vertex:bv,color_vertex:Mv,common:wv,cube_uv_reflection_fragment:Sv,defaultnormal_vertex:Ev,displacementmap_pars_vertex:Tv,displacementmap_vertex:Av,emissivemap_fragment:Rv,emissivemap_pars_fragment:Cv,colorspace_fragment:Pv,colorspace_pars_fragment:Lv,envmap_fragment:Iv,envmap_common_pars_fragment:Dv,envmap_pars_fragment:Nv,envmap_pars_vertex:Uv,envmap_physical_pars_fragment:qv,envmap_vertex:Fv,fog_vertex:kv,fog_pars_vertex:zv,fog_fragment:Ov,fog_pars_fragment:Bv,gradientmap_pars_fragment:Hv,lightmap_pars_fragment:Vv,lights_lambert_fragment:Gv,lights_lambert_pars_fragment:Wv,lights_pars_begin:Xv,lights_toon_fragment:Yv,lights_toon_pars_fragment:jv,lights_phong_fragment:$v,lights_phong_pars_fragment:Kv,lights_physical_fragment:Zv,lights_physical_pars_fragment:Jv,lights_fragment_begin:Qv,lights_fragment_maps:ey,lights_fragment_end:ty,logdepthbuf_fragment:ny,logdepthbuf_pars_fragment:iy,logdepthbuf_pars_vertex:sy,logdepthbuf_vertex:ry,map_fragment:oy,map_pars_fragment:ay,map_particle_fragment:cy,map_particle_pars_fragment:ly,metalnessmap_fragment:uy,metalnessmap_pars_fragment:fy,morphinstance_vertex:hy,morphcolor_vertex:dy,morphnormal_vertex:py,morphtarget_pars_vertex:my,morphtarget_vertex:gy,normal_fragment_begin:xy,normal_fragment_maps:vy,normal_pars_fragment:yy,normal_pars_vertex:_y,normal_vertex:by,normalmap_pars_fragment:My,clearcoat_normal_fragment_begin:wy,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:Ey,iridescence_pars_fragment:Ty,opaque_fragment:Ay,packing:Ry,premultiplied_alpha_fragment:Cy,project_vertex:Py,dithering_fragment:Ly,dithering_pars_fragment:Iy,roughnessmap_fragment:Dy,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:Uy,shadowmap_pars_vertex:Fy,shadowmap_vertex:ky,shadowmask_pars_fragment:zy,skinbase_vertex:Oy,skinning_pars_vertex:By,skinning_vertex:Hy,skinnormal_vertex:Vy,specularmap_fragment:Gy,specularmap_pars_fragment:Wy,tonemapping_fragment:Xy,tonemapping_pars_fragment:qy,transmission_fragment:Yy,transmission_pars_fragment:jy,uv_pars_fragment:$y,uv_pars_vertex:Ky,uv_vertex:Zy,worldpos_vertex:Jy,background_vert:Qy,background_frag:e_,backgroundCube_vert:t_,backgroundCube_frag:n_,cube_vert:i_,cube_frag:s_,depth_vert:r_,depth_frag:o_,distanceRGBA_vert:a_,distanceRGBA_frag:c_,equirect_vert:l_,equirect_frag:u_,linedashed_vert:f_,linedashed_frag:h_,meshbasic_vert:d_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:g_,meshmatcap_vert:x_,meshmatcap_frag:v_,meshnormal_vert:y_,meshnormal_frag:__,meshphong_vert:b_,meshphong_frag:M_,meshphysical_vert:w_,meshphysical_frag:S_,meshtoon_vert:E_,meshtoon_frag:T_,points_vert:A_,points_frag:R_,shadow_vert:C_,shadow_frag:P_,sprite_vert:L_,sprite_frag:I_},ct={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},ws={basic:{uniforms:fi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:fi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new xt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:fi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:fi([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:fi([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new xt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:fi([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:fi([ct.points,ct.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:fi([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:fi([ct.common,ct.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:fi([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:fi([ct.sprite,ct.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:fi([ct.common,ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:fi([ct.lights,ct.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};ws.physical={uniforms:fi([ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const cl={r:0,b:0,g:0},Lr=new os,D_=new bt;function N_(s,e,t,n,i,r,o){const a=new xt(0);let c=r===!0?0:1,l,u,f=null,h=0,m=null;function x(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function M(b){let v=!1;const P=x(b);P===null?p(a,c):P&&P.isColor&&(p(P,1),v=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,v){const P=x(v);P&&(P.isCubeTexture||P.mapping===Cl)?(u===void 0&&(u=new lt(new Js(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Xo(ws.backgroundCube.uniforms),vertexShader:ws.backgroundCube.vertexShader,fragmentShader:ws.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Lr.copy(v.backgroundRotation),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(D_.makeRotationFromEuler(Lr)),u.material.toneMapped=Qt.getTransfer(P.colorSpace)!==gn,(f!==P||h!==P.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,f=P,h=P.version,m=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new lt(new Zs(2,2),new Hn({name:"BackgroundMaterial",uniforms:Xo(ws.background.uniforms),vertexShader:ws.background.vertexShader,fragmentShader:ws.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(P.colorSpace)!==gn,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||h!==P.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=P,h=P.version,m=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(cl,z0(s)),n.buffers.color.setClear(cl.r,cl.g,cl.b,v,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:M,addToRenderList:g,dispose:E}}function U_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(R,z,N,F,H){let q=!1;const X=f(F,N,z);r!==X&&(r=X,l(r.object)),q=m(R,F,N,H),q&&x(R,F,N,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(R,z,N,F),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(R){return s.bindVertexArray(R)}function u(R){return s.deleteVertexArray(R)}function f(R,z,N){const F=N.wireframe===!0;let H=n[R.id];H===void 0&&(H={},n[R.id]=H);let q=H[z.id];q===void 0&&(q={},H[z.id]=q);let X=q[F];return X===void 0&&(X=h(c()),q[F]=X),X}function h(R){const z=[],N=[],F=[];for(let H=0;H<t;H++)z[H]=0,N[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:F,object:R,attributes:{},index:null}}function m(R,z,N,F){const H=r.attributes,q=z.attributes;let X=0;const K=N.getAttributes();for(const j in K)if(K[j].location>=0){const he=H[j];let de=q[j];if(de===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(de=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(de=R.instanceColor)),he===void 0||he.attribute!==de||de&&he.data!==de.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function x(R,z,N,F){const H={},q=z.attributes;let X=0;const K=N.getAttributes();for(const j in K)if(K[j].location>=0){let he=q[j];he===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(he=R.instanceColor));const de={};de.attribute=he,he&&he.data&&(de.data=he.data),H[j]=de,X++}r.attributes=H,r.attributesNum=X,r.index=F}function M(){const R=r.newAttributes;for(let z=0,N=R.length;z<N;z++)R[z]=0}function g(R){p(R,0)}function p(R,z){const N=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;N[R]=1,F[R]===0&&(s.enableVertexAttribArray(R),F[R]=1),H[R]!==z&&(s.vertexAttribDivisor(R,z),H[R]=z)}function E(){const R=r.newAttributes,z=r.enabledAttributes;for(let N=0,F=z.length;N<F;N++)z[N]!==R[N]&&(s.disableVertexAttribArray(N),z[N]=0)}function b(R,z,N,F,H,q,X){X===!0?s.vertexAttribIPointer(R,z,N,H,q):s.vertexAttribPointer(R,z,N,F,H,q)}function v(R,z,N,F){M();const H=F.attributes,q=N.getAttributes(),X=z.defaultAttributeValues;for(const K in q){const j=q[K];if(j.location>=0){let ae=H[K];if(ae===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor)),ae!==void 0){const he=ae.normalized,de=ae.itemSize,Ie=e.get(ae);if(Ie===void 0)continue;const Be=Ie.buffer,ue=Ie.type,be=Ie.bytesPerElement,ee=ue===s.INT||ue===s.UNSIGNED_INT||ae.gpuType===sh;if(ae.isInterleavedBufferAttribute){const ie=ae.data,y=ie.stride,ze=ae.offset;if(ie.isInstancedInterleavedBuffer){for(let L=0;L<j.locationSize;L++)p(j.location+L,ie.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let L=0;L<j.locationSize;L++)g(j.location+L);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let L=0;L<j.locationSize;L++)b(j.location+L,de/j.locationSize,ue,he,y*be,(ze+de/j.locationSize*L)*be,ee)}else{if(ae.isInstancedBufferAttribute){for(let ie=0;ie<j.locationSize;ie++)p(j.location+ie,ae.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ie=0;ie<j.locationSize;ie++)g(j.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let ie=0;ie<j.locationSize;ie++)b(j.location+ie,de/j.locationSize,ue,he,de*be,de/j.locationSize*ie*be,ee)}}else if(X!==void 0){const he=X[K];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(j.location,he);break;case 3:s.vertexAttrib3fv(j.location,he);break;case 4:s.vertexAttrib4fv(j.location,he);break;default:s.vertexAttrib1fv(j.location,he)}}}}E()}function P(){I();for(const R in n){const z=n[R];for(const N in z){const F=z[N];for(const H in F)u(F[H].object),delete F[H];delete z[N]}delete n[R]}}function S(R){if(n[R.id]===void 0)return;const z=n[R.id];for(const N in z){const F=z[N];for(const H in F)u(F[H].object),delete F[H];delete z[N]}delete n[R.id]}function T(R){for(const z in n){const N=n[z];if(N[R.id]===void 0)continue;const F=N[R.id];for(const H in F)u(F[H].object),delete F[H];delete N[R.id]}}function I(){C(),o=!0,r!==i&&(r=i,l(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:g,disableUnusedAttributes:E}}function F_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];t.update(m,n,1)}function c(l,u,f,h){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],u[x],h[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let x=0;for(let M=0;M<f;M++)x+=u[M]*h[M];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function k_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Hi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const I=T===Ko&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ts&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==rs&&!I)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=x>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:P,maxSamples:S}}function z_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new pr,a=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||n!==0||i;return i=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,p=s.get(f);if(!i||x===null||x.length===0||r&&!g)r?u(null):l();else{const E=r?0:n,b=E*4;let v=p.clippingState||null;c.value=v,v=u(x,h,b,m);for(let P=0;P!==b;++P)v[P]=t[P];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,m,x){const M=f!==null?f.length:0;let g=null;if(M!==0){if(g=c.value,x!==!0||g===null){const p=m+M*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=m;b!==M;++b,v+=4)o.copy(f[b]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function O_(s){let e=new WeakMap;function t(o,a){return a===pf?o.mapping=Bo:a===mf&&(o.mapping=Ho),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pf||a===mf)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new D1(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Po=4,Mp=[.125,.215,.35,.446,.526,.582],kr=20,Bu=new Sh,wp=new xt;let Hu=null,Vu=0,Gu=0,Wu=!1;const Ur=(1+Math.sqrt(5))/2,Mo=1/Ur,Sp=[new O(-Ur,Mo,0),new O(Ur,Mo,0),new O(-Mo,0,Ur),new O(Mo,0,Ur),new O(0,Ur,-Mo),new O(0,Ur,Mo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class Ep{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hu,Vu,Gu),this._renderer.xr.enabled=Wu,e.scissorTest=!1,ll(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bo||e.mapping===Ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Ko,format:Hi,colorSpace:mi,depthBuffer:!1},i=Tp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B_(r)),this._blurMaterial=H_(r,e,t)}return i}_compileMaterial(e){const t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Bu)}_sceneToCubeUV(e,t,n,i){const a=new Kn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(wp),u.toneMapping=br,u.autoClear=!1;const m=new Cn({name:"PMREM.Background",side:di,depthWrite:!1,depthTest:!1}),x=new lt(new Js,m);let M=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,M=!0):(m.color.copy(wp),M=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const b=this._cubeSize;ll(i,E*b,p>2?b:0,b,b),u.setRenderTarget(i),M&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Bo||e.mapping===Ho;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ap());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;ll(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Bu)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sp[(i-r-1)%Sp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new lt(this._lodPlanes[i],l),h=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*kr-1),M=r/x,g=isFinite(r)?1+Math.floor(u*M):kr;g>kr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${kr}`);const p=[];let E=0;for(let T=0;T<kr;++T){const I=T/M,C=Math.exp(-I*I/2);p.push(C),T===0?E+=C:T<g&&(E+=2*C)}for(let T=0;T<p.length;T++)p[T]=p[T]/E;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=x,h.mipInt.value=b-n;const v=this._sizeLods[i],P=3*v*(i>b-Po?i-b+Po:0),S=4*(this._cubeSize-v);ll(t,P,S,3*v,2*v),c.setRenderTarget(t),c.render(f,Bu)}}function B_(s){const e=[],t=[],n=[];let i=s;const r=s-Po+1+Mp.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Po?c=Mp[o-s+Po-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,M=3,g=2,p=1,E=new Float32Array(M*x*m),b=new Float32Array(g*x*m),v=new Float32Array(p*x*m);for(let S=0;S<m;S++){const T=S%3*2/3-1,I=S>2?0:-1,C=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];E.set(C,M*x*S),b.set(h,g*x*S);const R=[S,S,S,S,S,S];v.set(R,p*x*S)}const P=new an;P.setAttribute("position",new vn(E,M)),P.setAttribute("uv",new vn(b,g)),P.setAttribute("faceIndex",new vn(v,p)),e.push(P),i>Po&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tp(s,e,t){const n=new Sr(s,e,t);return n.texture.mapping=Cl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ll(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function H_(s,e,t){const n=new Float32Array(kr),i=new O(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Ap(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Rp(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function V_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===pf||c===mf,u=c===Bo||c===Ho;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Ep(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new Ep(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function G_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function W_(s,e,t,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete i[h.id];const m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const m in h)e.update(h[m],s.ARRAY_BUFFER)}function l(f){const h=[],m=f.index,x=f.attributes.position;let M=0;if(m!==null){const E=m.array;M=m.version;for(let b=0,v=E.length;b<v;b+=3){const P=E[b+0],S=E[b+1],T=E[b+2];h.push(P,S,S,T,T,P)}}else if(x!==void 0){const E=x.array;M=x.version;for(let b=0,v=E.length/3-1;b<v;b+=3){const P=b+0,S=b+1,T=b+2;h.push(P,S,S,T,T,P)}}else return;const g=new(I0(h)?k0:F0)(h,1);g.version=M;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){const h=r.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function X_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,m){s.drawElements(n,m,r,h*o),t.update(m,n,1)}function l(h,m,x){x!==0&&(s.drawElementsInstanced(n,m,r,h*o,x),t.update(m,n,x))}function u(h,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,n,1)}function f(h,m,x,M){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/o,m[p],M[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,h,0,M,0,x);let p=0;for(let E=0;E<x;E++)p+=m[E]*M[E];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function q_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Y_(s,e,t){const n=new WeakMap,i=new $t;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let R=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",R)};var m=R;h!==void 0&&h.texture.dispose();const x=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),M===!0&&(v=2),g===!0&&(v=3);let P=a.attributes.position.count*v,S=1;P>e.maxTextureSize&&(S=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const T=new Float32Array(P*S*4*f),I=new N0(T,P,S,f);I.type=rs,I.needsUpdate=!0;const C=v*4;for(let z=0;z<f;z++){const N=p[z],F=E[z],H=b[z],q=P*S*4*z;for(let X=0;X<N.count;X++){const K=X*C;x===!0&&(i.fromBufferAttribute(N,X),T[q+K+0]=i.x,T[q+K+1]=i.y,T[q+K+2]=i.z,T[q+K+3]=0),M===!0&&(i.fromBufferAttribute(F,X),T[q+K+4]=i.x,T[q+K+5]=i.y,T[q+K+6]=i.z,T[q+K+7]=0),g===!0&&(i.fromBufferAttribute(H,X),T[q+K+8]=i.x,T[q+K+9]=i.y,T[q+K+10]=i.z,T[q+K+11]=H.itemSize===4?i.w:1)}}h={count:f,texture:I,size:new tt(P,S)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<l.length;g++)x+=l[g];const M=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(s,"morphTargetBaseInfluence",M),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function j_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const rm=new Ln,Cp=new q0(1,1),om=new N0,am=new x1,cm=new B0,Pp=[],Lp=[],Ip=new Float32Array(16),Dp=new Float32Array(9),Np=new Float32Array(4);function ta(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Pp[i];if(r===void 0&&(r=new Float32Array(i),Pp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function qn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Yn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function kl(s,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function $_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function K_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;s.uniform2fv(this.addr,e),Yn(t,e)}}function Z_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qn(t,e))return;s.uniform3fv(this.addr,e),Yn(t,e)}}function J_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;s.uniform4fv(this.addr,e),Yn(t,e)}}function Q_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yn(t,e)}else{if(qn(t,n))return;Np.set(n),s.uniformMatrix2fv(this.addr,!1,Np),Yn(t,n)}}function e2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yn(t,e)}else{if(qn(t,n))return;Dp.set(n),s.uniformMatrix3fv(this.addr,!1,Dp),Yn(t,n)}}function t2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yn(t,e)}else{if(qn(t,n))return;Ip.set(n),s.uniformMatrix4fv(this.addr,!1,Ip),Yn(t,n)}}function n2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function i2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;s.uniform2iv(this.addr,e),Yn(t,e)}}function s2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qn(t,e))return;s.uniform3iv(this.addr,e),Yn(t,e)}}function r2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;s.uniform4iv(this.addr,e),Yn(t,e)}}function o2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function a2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;s.uniform2uiv(this.addr,e),Yn(t,e)}}function c2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qn(t,e))return;s.uniform3uiv(this.addr,e),Yn(t,e)}}function l2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;s.uniform4uiv(this.addr,e),Yn(t,e)}}function u2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Cp.compareFunction=L0,r=Cp):r=rm,t.setTexture2D(e||r,i)}function f2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||am,i)}function h2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||cm,i)}function d2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||om,i)}function p2(s){switch(s){case 5126:return $_;case 35664:return K_;case 35665:return Z_;case 35666:return J_;case 35674:return Q_;case 35675:return e2;case 35676:return t2;case 5124:case 35670:return n2;case 35667:case 35671:return i2;case 35668:case 35672:return s2;case 35669:case 35673:return r2;case 5125:return o2;case 36294:return a2;case 36295:return c2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return d2}}function m2(s,e){s.uniform1fv(this.addr,e)}function g2(s,e){const t=ta(e,this.size,2);s.uniform2fv(this.addr,t)}function x2(s,e){const t=ta(e,this.size,3);s.uniform3fv(this.addr,t)}function v2(s,e){const t=ta(e,this.size,4);s.uniform4fv(this.addr,t)}function y2(s,e){const t=ta(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function _2(s,e){const t=ta(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function b2(s,e){const t=ta(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function M2(s,e){s.uniform1iv(this.addr,e)}function w2(s,e){s.uniform2iv(this.addr,e)}function S2(s,e){s.uniform3iv(this.addr,e)}function E2(s,e){s.uniform4iv(this.addr,e)}function T2(s,e){s.uniform1uiv(this.addr,e)}function A2(s,e){s.uniform2uiv(this.addr,e)}function R2(s,e){s.uniform3uiv(this.addr,e)}function C2(s,e){s.uniform4uiv(this.addr,e)}function P2(s,e,t){const n=this.cache,i=e.length,r=kl(t,i);qn(n,r)||(s.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||rm,r[o])}function L2(s,e,t){const n=this.cache,i=e.length,r=kl(t,i);qn(n,r)||(s.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||am,r[o])}function I2(s,e,t){const n=this.cache,i=e.length,r=kl(t,i);qn(n,r)||(s.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||cm,r[o])}function D2(s,e,t){const n=this.cache,i=e.length,r=kl(t,i);qn(n,r)||(s.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||om,r[o])}function N2(s){switch(s){case 5126:return m2;case 35664:return g2;case 35665:return x2;case 35666:return v2;case 35674:return y2;case 35675:return _2;case 35676:return b2;case 5124:case 35670:return M2;case 35667:case 35671:return w2;case 35668:case 35672:return S2;case 35669:case 35673:return E2;case 5125:return T2;case 36294:return A2;case 36295:return R2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return D2}}class U2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p2(t.type)}}class F2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N2(t.type)}}class k2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Xu=/(\w+)(\])?(\[|\.)?/g;function Up(s,e){s.seq.push(e),s.map[e.id]=e}function z2(s,e,t){const n=s.name,i=n.length;for(Xu.lastIndex=0;;){const r=Xu.exec(n),o=Xu.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Up(t,l===void 0?new U2(a,s,e):new F2(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new k2(a),Up(t,f)),t=f}}}class bl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);z2(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Fp(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const O2=37297;let B2=0;function H2(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const kp=new It;function V2(s){Qt._getMatrix(kp,Qt.workingColorSpace,s);const e=`mat3( ${kp.elements.map(t=>t.toFixed(4))} )`;switch(Qt.getTransfer(s)){case El:return[e,"LinearTransferOETF"];case gn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function zp(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+H2(s.getShaderSource(e),o)}else return i}function G2(s,e){const t=V2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function W2(s,e){let t;switch(e){case Eg:t="Linear";break;case Tg:t="Reinhard";break;case Ag:t="Cineon";break;case Rg:t="ACESFilmic";break;case Pg:t="AgX";break;case Lg:t="Neutral";break;case Cg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ul=new O;function X2(){Qt.getLuminanceCoefficients(ul);const s=ul.x.toFixed(4),e=ul.y.toFixed(4),t=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function Y2(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function j2(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function za(s){return s!==""}function Op(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kf(s){return s.replace($2,Z2)}const K2=new Map;function Z2(s,e){let t=Lt[e];if(t===void 0){const n=K2.get(e);if(n!==void 0)t=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kf(t)}const J2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(s){return s.replace(J2,Q2)}function Q2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function eb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===m0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===g0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qs&&(e="SHADOWMAP_TYPE_VSM"),e}function tb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Bo:case Ho:e="ENVMAP_TYPE_CUBE";break;case Cl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nb(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ho:e="ENVMAP_MODE_REFRACTION";break}return e}function ib(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case x0:e="ENVMAP_BLENDING_MULTIPLY";break;case wg:e="ENVMAP_BLENDING_MIX";break;case Sg:e="ENVMAP_BLENDING_ADD";break}return e}function sb(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rb(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=eb(t),l=tb(t),u=nb(t),f=ib(t),h=sb(t),m=q2(t),x=Y2(r),M=i.createProgram();let g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(za).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(za).join(`
`),p.length>0&&(p+=`
`)):(g=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),p=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==br?"#define TONE_MAPPING":"",t.toneMapping!==br?Lt.tonemapping_pars_fragment:"",t.toneMapping!==br?W2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,G2("linearToOutputTexel",t.outputColorSpace),X2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),o=Kf(o),o=Op(o,t),o=Bp(o,t),a=Kf(a),a=Op(a,t),a=Bp(a,t),o=Hp(o),a=Hp(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=E+g+o,v=E+p+a,P=Fp(i,i.VERTEX_SHADER,b),S=Fp(i,i.FRAGMENT_SHADER,v);i.attachShader(M,P),i.attachShader(M,S),t.index0AttributeName!==void 0?i.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function T(z){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(M).trim(),F=i.getShaderInfoLog(P).trim(),H=i.getShaderInfoLog(S).trim();let q=!0,X=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,P,S);else{const K=zp(i,P,"vertex"),j=zp(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+K+`
`+j)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(X=!1);X&&(z.diagnostics={runnable:q,programLog:N,vertexShader:{log:F,prefix:g},fragmentShader:{log:H,prefix:p}})}i.deleteShader(P),i.deleteShader(S),I=new bl(i,M),C=j2(i,M)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let C;this.getAttributes=function(){return C===void 0&&T(this),C};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(M,O2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B2++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=P,this.fragmentShader=S,this}let ob=0;class ab{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new cb(e),t.set(e,n)),n}}class cb{constructor(e){this.id=ob++,this.code=e,this.usedTimes=0}}function lb(s,e,t,n,i,r,o){const a=new fh,c=new ab,l=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(C){return l.add(C),C===0?"uv":`uv${C}`}function g(C,R,z,N,F){const H=N.fog,q=F.geometry,X=C.isMeshStandardMaterial?N.environment:null,K=(C.isMeshStandardMaterial?t:e).get(C.envMap||X),j=K&&K.mapping===Cl?K.image.height:null,ae=x[C.type];C.precision!==null&&(m=i.getMaxPrecision(C.precision),m!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",m,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,de=he!==void 0?he.length:0;let Ie=0;q.morphAttributes.position!==void 0&&(Ie=1),q.morphAttributes.normal!==void 0&&(Ie=2),q.morphAttributes.color!==void 0&&(Ie=3);let Be,ue,be,ee;if(ae){const Ct=ws[ae];Be=Ct.vertexShader,ue=Ct.fragmentShader}else Be=C.vertexShader,ue=C.fragmentShader,c.update(C),be=c.getVertexShaderID(C),ee=c.getFragmentShaderID(C);const ie=s.getRenderTarget(),y=s.state.buffers.depth.getReversed(),ze=F.isInstancedMesh===!0,L=F.isBatchedMesh===!0,Xe=!!C.map,me=!!C.matcap,_=!!K,V=!!C.aoMap,xe=!!C.lightMap,ce=!!C.bumpMap,Ne=!!C.normalMap,Ee=!!C.displacementMap,Ze=!!C.emissiveMap,se=!!C.metalnessMap,U=!!C.roughnessMap,D=C.anisotropy>0,Z=C.clearcoat>0,pe=C.dispersion>0,Ce=C.iridescence>0,Me=C.sheen>0,qe=C.transmission>0,Ye=D&&!!C.anisotropyMap,fe=Z&&!!C.clearcoatMap,We=Z&&!!C.clearcoatNormalMap,$=Z&&!!C.clearcoatRoughnessMap,_e=Ce&&!!C.iridescenceMap,W=Ce&&!!C.iridescenceThicknessMap,J=Me&&!!C.sheenColorMap,le=Me&&!!C.sheenRoughnessMap,De=!!C.specularMap,He=!!C.specularColorMap,$e=!!C.specularIntensityMap,Y=qe&&!!C.transmissionMap,Oe=qe&&!!C.thicknessMap,ve=!!C.gradientMap,Te=!!C.alphaMap,je=C.alphaTest>0,Je=!!C.alphaHash,ft=!!C.extensions;let _t=br;C.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(_t=s.toneMapping);const Bt={shaderID:ae,shaderType:C.type,shaderName:C.name,vertexShader:Be,fragmentShader:ue,defines:C.defines,customVertexShaderID:be,customFragmentShaderID:ee,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:m,batching:L,batchingColor:L&&F._colorsTexture!==null,instancing:ze,instancingColor:ze&&F.instanceColor!==null,instancingMorph:ze&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:mi,alphaToCoverage:!!C.alphaToCoverage,map:Xe,matcap:me,envMap:_,envMapMode:_&&K.mapping,envMapCubeUVHeight:j,aoMap:V,lightMap:xe,bumpMap:ce,normalMap:Ne,displacementMap:h&&Ee,emissiveMap:Ze,normalMapObjectSpace:Ne&&C.normalMapType===kg,normalMapTangentSpace:Ne&&C.normalMapType===P0,metalnessMap:se,roughnessMap:U,anisotropy:D,anisotropyMap:Ye,clearcoat:Z,clearcoatMap:fe,clearcoatNormalMap:We,clearcoatRoughnessMap:$,dispersion:pe,iridescence:Ce,iridescenceMap:_e,iridescenceThicknessMap:W,sheen:Me,sheenColorMap:J,sheenRoughnessMap:le,specularMap:De,specularColorMap:He,specularIntensityMap:$e,transmission:qe,transmissionMap:Y,thicknessMap:Oe,gradientMap:ve,opaque:C.transparent===!1&&C.blending===Do&&C.alphaToCoverage===!1,alphaMap:Te,alphaTest:je,alphaHash:Je,combine:C.combine,mapUv:Xe&&M(C.map.channel),aoMapUv:V&&M(C.aoMap.channel),lightMapUv:xe&&M(C.lightMap.channel),bumpMapUv:ce&&M(C.bumpMap.channel),normalMapUv:Ne&&M(C.normalMap.channel),displacementMapUv:Ee&&M(C.displacementMap.channel),emissiveMapUv:Ze&&M(C.emissiveMap.channel),metalnessMapUv:se&&M(C.metalnessMap.channel),roughnessMapUv:U&&M(C.roughnessMap.channel),anisotropyMapUv:Ye&&M(C.anisotropyMap.channel),clearcoatMapUv:fe&&M(C.clearcoatMap.channel),clearcoatNormalMapUv:We&&M(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&M(C.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&M(C.iridescenceMap.channel),iridescenceThicknessMapUv:W&&M(C.iridescenceThicknessMap.channel),sheenColorMapUv:J&&M(C.sheenColorMap.channel),sheenRoughnessMapUv:le&&M(C.sheenRoughnessMap.channel),specularMapUv:De&&M(C.specularMap.channel),specularColorMapUv:He&&M(C.specularColorMap.channel),specularIntensityMapUv:$e&&M(C.specularIntensityMap.channel),transmissionMapUv:Y&&M(C.transmissionMap.channel),thicknessMapUv:Oe&&M(C.thicknessMap.channel),alphaMapUv:Te&&M(C.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ne||D),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(Xe||Te),fog:!!H,useFog:C.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:y,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ie,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,decodeVideoTexture:Xe&&C.map.isVideoTexture===!0&&Qt.getTransfer(C.map.colorSpace)===gn,decodeVideoTextureEmissive:Ze&&C.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(C.emissiveMap.colorSpace)===gn,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ci,flipSided:C.side===di,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ft&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&C.extensions.multiDraw===!0||L)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function p(C){const R=[];if(C.shaderID?R.push(C.shaderID):(R.push(C.customVertexShaderID),R.push(C.customFragmentShaderID)),C.defines!==void 0)for(const z in C.defines)R.push(z),R.push(C.defines[z]);return C.isRawShaderMaterial===!1&&(E(R,C),b(R,C),R.push(s.outputColorSpace)),R.push(C.customProgramCacheKey),R.join()}function E(C,R){C.push(R.precision),C.push(R.outputColorSpace),C.push(R.envMapMode),C.push(R.envMapCubeUVHeight),C.push(R.mapUv),C.push(R.alphaMapUv),C.push(R.lightMapUv),C.push(R.aoMapUv),C.push(R.bumpMapUv),C.push(R.normalMapUv),C.push(R.displacementMapUv),C.push(R.emissiveMapUv),C.push(R.metalnessMapUv),C.push(R.roughnessMapUv),C.push(R.anisotropyMapUv),C.push(R.clearcoatMapUv),C.push(R.clearcoatNormalMapUv),C.push(R.clearcoatRoughnessMapUv),C.push(R.iridescenceMapUv),C.push(R.iridescenceThicknessMapUv),C.push(R.sheenColorMapUv),C.push(R.sheenRoughnessMapUv),C.push(R.specularMapUv),C.push(R.specularColorMapUv),C.push(R.specularIntensityMapUv),C.push(R.transmissionMapUv),C.push(R.thicknessMapUv),C.push(R.combine),C.push(R.fogExp2),C.push(R.sizeAttenuation),C.push(R.morphTargetsCount),C.push(R.morphAttributeCount),C.push(R.numDirLights),C.push(R.numPointLights),C.push(R.numSpotLights),C.push(R.numSpotLightMaps),C.push(R.numHemiLights),C.push(R.numRectAreaLights),C.push(R.numDirLightShadows),C.push(R.numPointLightShadows),C.push(R.numSpotLightShadows),C.push(R.numSpotLightShadowsWithMaps),C.push(R.numLightProbes),C.push(R.shadowMapType),C.push(R.toneMapping),C.push(R.numClippingPlanes),C.push(R.numClipIntersection),C.push(R.depthPacking)}function b(C,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),C.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reverseDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),C.push(a.mask)}function v(C){const R=x[C.type];let z;if(R){const N=ws[R];z=C1.clone(N.uniforms)}else z=C.uniforms;return z}function P(C,R){let z;for(let N=0,F=u.length;N<F;N++){const H=u[N];if(H.cacheKey===R){z=H,++z.usedTimes;break}}return z===void 0&&(z=new rb(s,R,C,r),u.push(z)),z}function S(C){if(--C.usedTimes===0){const R=u.indexOf(C);u[R]=u[u.length-1],u.pop(),C.destroy()}}function T(C){c.remove(C)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:I}}function ub(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function fb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Gp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Wp(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,m,x,M,g){let p=s[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:m,groupOrder:x,renderOrder:f.renderOrder,z:M,group:g},s[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=m,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=M,p.group=g),e++,p}function a(f,h,m,x,M,g){const p=o(f,h,m,x,M,g);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):t.push(p)}function c(f,h,m,x,M,g){const p=o(f,h,m,x,M,g);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||fb),n.length>1&&n.sort(h||Gp),i.length>1&&i.sort(h||Gp)}function u(){for(let f=e,h=s.length;f<h;f++){const m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function hb(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Wp,s.set(n,[o])):i>=r.length?(o=new Wp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function db(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new xt};break;case"SpotLight":t={position:new O,direction:new O,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function pb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let mb=0;function gb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function xb(s){const e=new db,t=pb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const i=new O,r=new bt,o=new bt;function a(l){let u=0,f=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let m=0,x=0,M=0,g=0,p=0,E=0,b=0,v=0,P=0,S=0,T=0;l.sort(gb);for(let C=0,R=l.length;C<R;C++){const z=l[C],N=z.color,F=z.intensity,H=z.distance,q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=N.r*F,f+=N.g*F,h+=N.b*F;else if(z.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(z.sh.coefficients[X],F);T++}else if(z.isDirectionalLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=z.shadow.matrix,E++}n.directional[m]=X,m++}else if(z.isSpotLight){const X=e.get(z);X.position.setFromMatrixPosition(z.matrixWorld),X.color.copy(N).multiplyScalar(F),X.distance=H,X.coneCos=Math.cos(z.angle),X.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),X.decay=z.decay,n.spot[M]=X;const K=z.shadow;if(z.map&&(n.spotLightMap[P]=z.map,P++,K.updateMatrices(z),z.castShadow&&S++),n.spotLightMatrix[M]=K.matrix,z.castShadow){const j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=q,v++}M++}else if(z.isRectAreaLight){const X=e.get(z);X.color.copy(N).multiplyScalar(F),X.halfWidth.set(z.width*.5,0,0),X.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=X,g++}else if(z.isPointLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),X.distance=z.distance,X.decay=z.decay,z.castShadow){const K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=z.shadow.matrix,b++}n.point[x]=X,x++}else if(z.isHemisphereLight){const X=e.get(z);X.skyColor.copy(z.color).multiplyScalar(F),X.groundColor.copy(z.groundColor).multiplyScalar(F),n.hemi[p]=X,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const I=n.hash;(I.directionalLength!==m||I.pointLength!==x||I.spotLength!==M||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==P||I.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+P-S,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,I.directionalLength=m,I.pointLength=x,I.spotLength=M,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=P,I.numLightProbes=T,n.version=mb++)}function c(l,u){let f=0,h=0,m=0,x=0,M=0;const g=u.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const b=l[p];if(b.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(b.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),m++}else if(b.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){const v=n.hemi[M];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),M++}}}return{setup:a,setupView:c,state:n}}function Xp(s){const e=new xb(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vb(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Xp(s),e.set(i,[a])):r>=o.length?(a=new Xp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_b=`uniform sampler2D shadow_pass;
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
}`;function bb(s,e,t){let n=new Ll;const i=new tt,r=new tt,o=new $t,a=new yx({depthPacking:Fg}),c=new _x,l={},u=t.maxTextureSize,f={[Ss]:di,[di]:Ss,[Ci]:Ci},h=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:yb,fragmentShader:_b}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const x=new an;x.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new lt(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=m0;let p=this.type;this.render=function(S,T,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const C=s.getRenderTarget(),R=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),N=s.state;N.setBlending(_r),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=p!==qs&&this.type===qs,H=p===qs&&this.type!==qs;for(let q=0,X=S.length;q<X;q++){const K=S[q],j=K.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const ae=j.getFrameExtents();if(i.multiply(ae),r.copy(j.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ae.x),i.x=r.x*ae.x,j.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ae.y),i.y=r.y*ae.y,j.mapSize.y=r.y)),j.map===null||F===!0||H===!0){const de=this.type!==qs?{minFilter:pi,magFilter:pi}:{};j.map!==null&&j.map.dispose(),j.map=new Sr(i.x,i.y,de),j.map.texture.name=K.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const he=j.getViewportCount();for(let de=0;de<he;de++){const Ie=j.getViewport(de);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),N.viewport(o),j.updateMatrices(K,de),n=j.getFrustum(),v(T,I,j.camera,K,this.type)}j.isPointLightShadow!==!0&&this.type===qs&&E(j,I),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(C,R,z)};function E(S,T){const I=e.update(M);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Sr(i.x,i.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,I,h,M,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,I,m,M,null)}function b(S,T,I,C){let R=null;const z=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)R=z;else if(R=I.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=R.uuid,F=T.uuid;let H=l[N];H===void 0&&(H={},l[N]=H);let q=H[F];q===void 0&&(q=R.clone(),H[F]=q,T.addEventListener("dispose",P)),R=q}if(R.visible=T.visible,R.wireframe=T.wireframe,C===qs?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:f[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,I.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const N=s.properties.get(R);N.light=I}return R}function v(S,T,I,C,R){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===qs)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);const F=e.update(S),H=S.material;if(Array.isArray(H)){const q=F.groups;for(let X=0,K=q.length;X<K;X++){const j=q[X],ae=H[j.materialIndex];if(ae&&ae.visible){const he=b(S,ae,C,R);S.onBeforeShadow(s,S,T,I,F,he,j),s.renderBufferDirect(I,null,F,he,S,j),S.onAfterShadow(s,S,T,I,F,he,j)}}}else if(H.visible){const q=b(S,H,C,R);S.onBeforeShadow(s,S,T,I,F,q,null),s.renderBufferDirect(I,null,F,q,S,null),S.onAfterShadow(s,S,T,I,F,q,null)}}const N=S.children;for(let F=0,H=N.length;F<H;F++)v(N[F],T,I,C,R)}function P(S){S.target.removeEventListener("dispose",P);for(const I in l){const C=l[I],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}const Mb={[of]:af,[cf]:ff,[lf]:hf,[Oo]:uf,[af]:of,[ff]:cf,[hf]:lf,[uf]:Oo};function wb(s,e){function t(){let Y=!1;const Oe=new $t;let ve=null;const Te=new $t(0,0,0,0);return{setMask:function(je){ve!==je&&!Y&&(s.colorMask(je,je,je,je),ve=je)},setLocked:function(je){Y=je},setClear:function(je,Je,ft,_t,Bt){Bt===!0&&(je*=_t,Je*=_t,ft*=_t),Oe.set(je,Je,ft,_t),Te.equals(Oe)===!1&&(s.clearColor(je,Je,ft,_t),Te.copy(Oe))},reset:function(){Y=!1,ve=null,Te.set(-1,0,0,0)}}}function n(){let Y=!1,Oe=!1,ve=null,Te=null,je=null;return{setReversed:function(Je){if(Oe!==Je){const ft=e.get("EXT_clip_control");Oe?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);const _t=je;je=null,this.setClear(_t)}Oe=Je},getReversed:function(){return Oe},setTest:function(Je){Je?ie(s.DEPTH_TEST):y(s.DEPTH_TEST)},setMask:function(Je){ve!==Je&&!Y&&(s.depthMask(Je),ve=Je)},setFunc:function(Je){if(Oe&&(Je=Mb[Je]),Te!==Je){switch(Je){case of:s.depthFunc(s.NEVER);break;case af:s.depthFunc(s.ALWAYS);break;case cf:s.depthFunc(s.LESS);break;case Oo:s.depthFunc(s.LEQUAL);break;case lf:s.depthFunc(s.EQUAL);break;case uf:s.depthFunc(s.GEQUAL);break;case ff:s.depthFunc(s.GREATER);break;case hf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=Je}},setLocked:function(Je){Y=Je},setClear:function(Je){je!==Je&&(Oe&&(Je=1-Je),s.clearDepth(Je),je=Je)},reset:function(){Y=!1,ve=null,Te=null,je=null,Oe=!1}}}function i(){let Y=!1,Oe=null,ve=null,Te=null,je=null,Je=null,ft=null,_t=null,Bt=null;return{setTest:function(Ct){Y||(Ct?ie(s.STENCIL_TEST):y(s.STENCIL_TEST))},setMask:function(Ct){Oe!==Ct&&!Y&&(s.stencilMask(Ct),Oe=Ct)},setFunc:function(Ct,St,Wt){(ve!==Ct||Te!==St||je!==Wt)&&(s.stencilFunc(Ct,St,Wt),ve=Ct,Te=St,je=Wt)},setOp:function(Ct,St,Wt){(Je!==Ct||ft!==St||_t!==Wt)&&(s.stencilOp(Ct,St,Wt),Je=Ct,ft=St,_t=Wt)},setLocked:function(Ct){Y=Ct},setClear:function(Ct){Bt!==Ct&&(s.clearStencil(Ct),Bt=Ct)},reset:function(){Y=!1,Oe=null,ve=null,Te=null,je=null,Je=null,ft=null,_t=null,Bt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,m=[],x=null,M=!1,g=null,p=null,E=null,b=null,v=null,P=null,S=null,T=new xt(0,0,0),I=0,C=!1,R=null,z=null,N=null,F=null,H=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=K>=1):j.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=K>=2);let ae=null,he={};const de=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),Be=new $t().fromArray(de),ue=new $t().fromArray(Ie);function be(Y,Oe,ve,Te){const je=new Uint8Array(4),Je=s.createTexture();s.bindTexture(Y,Je),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ft=0;ft<ve;ft++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Oe,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,je):s.texImage2D(Oe+ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,je);return Je}const ee={};ee[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(s.DEPTH_TEST),o.setFunc(Oo),ce(!1),Ne(Md),ie(s.CULL_FACE),V(_r);function ie(Y){u[Y]!==!0&&(s.enable(Y),u[Y]=!0)}function y(Y){u[Y]!==!1&&(s.disable(Y),u[Y]=!1)}function ze(Y,Oe){return f[Y]!==Oe?(s.bindFramebuffer(Y,Oe),f[Y]=Oe,Y===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Oe),Y===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Oe),!0):!1}function L(Y,Oe){let ve=m,Te=!1;if(Y){ve=h.get(Oe),ve===void 0&&(ve=[],h.set(Oe,ve));const je=Y.textures;if(ve.length!==je.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Je=0,ft=je.length;Je<ft;Je++)ve[Je]=s.COLOR_ATTACHMENT0+Je;ve.length=je.length,Te=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Te=!0);Te&&s.drawBuffers(ve)}function Xe(Y){return x!==Y?(s.useProgram(Y),x=Y,!0):!1}const me={[Fr]:s.FUNC_ADD,[og]:s.FUNC_SUBTRACT,[ag]:s.FUNC_REVERSE_SUBTRACT};me[cg]=s.MIN,me[lg]=s.MAX;const _={[ug]:s.ZERO,[fg]:s.ONE,[hg]:s.SRC_COLOR,[sf]:s.SRC_ALPHA,[vg]:s.SRC_ALPHA_SATURATE,[gg]:s.DST_COLOR,[pg]:s.DST_ALPHA,[dg]:s.ONE_MINUS_SRC_COLOR,[rf]:s.ONE_MINUS_SRC_ALPHA,[xg]:s.ONE_MINUS_DST_COLOR,[mg]:s.ONE_MINUS_DST_ALPHA,[yg]:s.CONSTANT_COLOR,[_g]:s.ONE_MINUS_CONSTANT_COLOR,[bg]:s.CONSTANT_ALPHA,[Mg]:s.ONE_MINUS_CONSTANT_ALPHA};function V(Y,Oe,ve,Te,je,Je,ft,_t,Bt,Ct){if(Y===_r){M===!0&&(y(s.BLEND),M=!1);return}if(M===!1&&(ie(s.BLEND),M=!0),Y!==rg){if(Y!==g||Ct!==C){if((p!==Fr||v!==Fr)&&(s.blendEquation(s.FUNC_ADD),p=Fr,v=Fr),Ct)switch(Y){case Do:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qa:s.blendFunc(s.ONE,s.ONE);break;case wd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Do:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qa:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case wd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}E=null,b=null,P=null,S=null,T.set(0,0,0),I=0,g=Y,C=Ct}return}je=je||Oe,Je=Je||ve,ft=ft||Te,(Oe!==p||je!==v)&&(s.blendEquationSeparate(me[Oe],me[je]),p=Oe,v=je),(ve!==E||Te!==b||Je!==P||ft!==S)&&(s.blendFuncSeparate(_[ve],_[Te],_[Je],_[ft]),E=ve,b=Te,P=Je,S=ft),(_t.equals(T)===!1||Bt!==I)&&(s.blendColor(_t.r,_t.g,_t.b,Bt),T.copy(_t),I=Bt),g=Y,C=!1}function xe(Y,Oe){Y.side===Ci?y(s.CULL_FACE):ie(s.CULL_FACE);let ve=Y.side===di;Oe&&(ve=!ve),ce(ve),Y.blending===Do&&Y.transparent===!1?V(_r):V(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const Te=Y.stencilWrite;a.setTest(Te),Te&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ze(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):y(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(Y){R!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),R=Y)}function Ne(Y){Y!==ig?(ie(s.CULL_FACE),Y!==z&&(Y===Md?s.cullFace(s.BACK):Y===sg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):y(s.CULL_FACE),z=Y}function Ee(Y){Y!==N&&(X&&s.lineWidth(Y),N=Y)}function Ze(Y,Oe,ve){Y?(ie(s.POLYGON_OFFSET_FILL),(F!==Oe||H!==ve)&&(s.polygonOffset(Oe,ve),F=Oe,H=ve)):y(s.POLYGON_OFFSET_FILL)}function se(Y){Y?ie(s.SCISSOR_TEST):y(s.SCISSOR_TEST)}function U(Y){Y===void 0&&(Y=s.TEXTURE0+q-1),ae!==Y&&(s.activeTexture(Y),ae=Y)}function D(Y,Oe,ve){ve===void 0&&(ae===null?ve=s.TEXTURE0+q-1:ve=ae);let Te=he[ve];Te===void 0&&(Te={type:void 0,texture:void 0},he[ve]=Te),(Te.type!==Y||Te.texture!==Oe)&&(ae!==ve&&(s.activeTexture(ve),ae=ve),s.bindTexture(Y,Oe||ee[Y]),Te.type=Y,Te.texture=Oe)}function Z(){const Y=he[ae];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function pe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ce(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ye(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function We(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function W(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function J(Y){Be.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Be.copy(Y))}function le(Y){ue.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ue.copy(Y))}function De(Y,Oe){let ve=l.get(Oe);ve===void 0&&(ve=new WeakMap,l.set(Oe,ve));let Te=ve.get(Y);Te===void 0&&(Te=s.getUniformBlockIndex(Oe,Y.name),ve.set(Y,Te))}function He(Y,Oe){const Te=l.get(Oe).get(Y);c.get(Oe)!==Te&&(s.uniformBlockBinding(Oe,Te,Y.__bindingPointIndex),c.set(Oe,Te))}function $e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ae=null,he={},f={},h=new WeakMap,m=[],x=null,M=!1,g=null,p=null,E=null,b=null,v=null,P=null,S=null,T=new xt(0,0,0),I=0,C=!1,R=null,z=null,N=null,F=null,H=null,Be.set(0,0,s.canvas.width,s.canvas.height),ue.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:y,bindFramebuffer:ze,drawBuffers:L,useProgram:Xe,setBlending:V,setMaterial:xe,setFlipSided:ce,setCullFace:Ne,setLineWidth:Ee,setPolygonOffset:Ze,setScissorTest:se,activeTexture:U,bindTexture:D,unbindTexture:Z,compressedTexImage2D:pe,compressedTexImage3D:Ce,texImage2D:_e,texImage3D:W,updateUBOMapping:De,uniformBlockBinding:He,texStorage2D:We,texStorage3D:$,texSubImage2D:Me,texSubImage3D:qe,compressedTexSubImage2D:Ye,compressedTexSubImage3D:fe,scissor:J,viewport:le,reset:$e}}function Sb(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,D){return m?new OffscreenCanvas(U,D):Ka("canvas")}function M(U,D,Z){let pe=1;const Ce=se(U);if((Ce.width>Z||Ce.height>Z)&&(pe=Z/Math.max(Ce.width,Ce.height)),pe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Me=Math.floor(pe*Ce.width),qe=Math.floor(pe*Ce.height);f===void 0&&(f=x(Me,qe));const Ye=D?x(Me,qe):f;return Ye.width=Me,Ye.height=qe,Ye.getContext("2d").drawImage(U,0,0,Me,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+Me+"x"+qe+")."),Ye}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){s.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(U,D,Z,pe,Ce=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Me=D;if(D===s.RED&&(Z===s.FLOAT&&(Me=s.R32F),Z===s.HALF_FLOAT&&(Me=s.R16F),Z===s.UNSIGNED_BYTE&&(Me=s.R8)),D===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.R8UI),Z===s.UNSIGNED_SHORT&&(Me=s.R16UI),Z===s.UNSIGNED_INT&&(Me=s.R32UI),Z===s.BYTE&&(Me=s.R8I),Z===s.SHORT&&(Me=s.R16I),Z===s.INT&&(Me=s.R32I)),D===s.RG&&(Z===s.FLOAT&&(Me=s.RG32F),Z===s.HALF_FLOAT&&(Me=s.RG16F),Z===s.UNSIGNED_BYTE&&(Me=s.RG8)),D===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RG8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RG16UI),Z===s.UNSIGNED_INT&&(Me=s.RG32UI),Z===s.BYTE&&(Me=s.RG8I),Z===s.SHORT&&(Me=s.RG16I),Z===s.INT&&(Me=s.RG32I)),D===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),Z===s.UNSIGNED_INT&&(Me=s.RGB32UI),Z===s.BYTE&&(Me=s.RGB8I),Z===s.SHORT&&(Me=s.RGB16I),Z===s.INT&&(Me=s.RGB32I)),D===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),Z===s.UNSIGNED_INT&&(Me=s.RGBA32UI),Z===s.BYTE&&(Me=s.RGBA8I),Z===s.SHORT&&(Me=s.RGBA16I),Z===s.INT&&(Me=s.RGBA32I)),D===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),D===s.RGBA){const qe=Ce?El:Qt.getTransfer(pe);Z===s.FLOAT&&(Me=s.RGBA32F),Z===s.HALF_FLOAT&&(Me=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(Me=qe===gn?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function v(U,D){let Z;return U?D===null||D===Hr||D===Vo?Z=s.DEPTH24_STENCIL8:D===rs?Z=s.DEPTH32F_STENCIL8:D===Ya&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Hr||D===Vo?Z=s.DEPTH_COMPONENT24:D===rs?Z=s.DEPTH_COMPONENT32F:D===Ya&&(Z=s.DEPTH_COMPONENT16),Z}function P(U,D){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==pi&&U.minFilter!==bi?Math.log2(Math.max(D.width,D.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?D.mipmaps.length:1}function S(U){const D=U.target;D.removeEventListener("dispose",S),I(D),D.isVideoTexture&&u.delete(D)}function T(U){const D=U.target;D.removeEventListener("dispose",T),R(D)}function I(U){const D=n.get(U);if(D.__webglInit===void 0)return;const Z=U.source,pe=h.get(Z);if(pe){const Ce=pe[D.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&C(U),Object.keys(pe).length===0&&h.delete(Z)}n.remove(U)}function C(U){const D=n.get(U);s.deleteTexture(D.__webglTexture);const Z=U.source,pe=h.get(Z);delete pe[D.__cacheKey],o.memory.textures--}function R(U){const D=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(D.__webglFramebuffer[pe]))for(let Ce=0;Ce<D.__webglFramebuffer[pe].length;Ce++)s.deleteFramebuffer(D.__webglFramebuffer[pe][Ce]);else s.deleteFramebuffer(D.__webglFramebuffer[pe]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[pe])}else{if(Array.isArray(D.__webglFramebuffer))for(let pe=0;pe<D.__webglFramebuffer.length;pe++)s.deleteFramebuffer(D.__webglFramebuffer[pe]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let pe=0;pe<D.__webglColorRenderbuffer.length;pe++)D.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[pe]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const Z=U.textures;for(let pe=0,Ce=Z.length;pe<Ce;pe++){const Me=n.get(Z[pe]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(Z[pe])}n.remove(U)}let z=0;function N(){z=0}function F(){const U=z;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),z+=1,U}function H(U){const D=[];return D.push(U.wrapS),D.push(U.wrapT),D.push(U.wrapR||0),D.push(U.magFilter),D.push(U.minFilter),D.push(U.anisotropy),D.push(U.internalFormat),D.push(U.format),D.push(U.type),D.push(U.generateMipmaps),D.push(U.premultiplyAlpha),D.push(U.flipY),D.push(U.unpackAlignment),D.push(U.colorSpace),D.join()}function q(U,D){const Z=n.get(U);if(U.isVideoTexture&&Ee(U),U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){const pe=U.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(Z,U,D);return}}t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+D)}function X(U,D){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){ue(Z,U,D);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+D)}function K(U,D){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){ue(Z,U,D);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+D)}function j(U,D){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){be(Z,U,D);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+D)}const ae={[Es]:s.REPEAT,[vr]:s.CLAMP_TO_EDGE,[Sl]:s.MIRRORED_REPEAT},he={[pi]:s.NEAREST,[y0]:s.NEAREST_MIPMAP_NEAREST,[ka]:s.NEAREST_MIPMAP_LINEAR,[bi]:s.LINEAR,[pl]:s.LINEAR_MIPMAP_NEAREST,[js]:s.LINEAR_MIPMAP_LINEAR},de={[zg]:s.NEVER,[Wg]:s.ALWAYS,[Og]:s.LESS,[L0]:s.LEQUAL,[Bg]:s.EQUAL,[Gg]:s.GEQUAL,[Hg]:s.GREATER,[Vg]:s.NOTEQUAL};function Ie(U,D){if(D.type===rs&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===bi||D.magFilter===pl||D.magFilter===ka||D.magFilter===js||D.minFilter===bi||D.minFilter===pl||D.minFilter===ka||D.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,ae[D.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,ae[D.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,ae[D.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,he[D.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,he[D.minFilter]),D.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,de[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===pi||D.minFilter!==ka&&D.minFilter!==js||D.type===rs&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function Be(U,D){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,D.addEventListener("dispose",S));const pe=D.source;let Ce=h.get(pe);Ce===void 0&&(Ce={},h.set(pe,Ce));const Me=H(D);if(Me!==U.__cacheKey){Ce[Me]===void 0&&(Ce[Me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),Ce[Me].usedTimes++;const qe=Ce[U.__cacheKey];qe!==void 0&&(Ce[U.__cacheKey].usedTimes--,qe.usedTimes===0&&C(D)),U.__cacheKey=Me,U.__webglTexture=Ce[Me].texture}return Z}function ue(U,D,Z){let pe=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(pe=s.TEXTURE_3D);const Ce=Be(U,D),Me=D.source;t.bindTexture(pe,U.__webglTexture,s.TEXTURE0+Z);const qe=n.get(Me);if(Me.version!==qe.__version||Ce===!0){t.activeTexture(s.TEXTURE0+Z);const Ye=Qt.getPrimaries(Qt.workingColorSpace),fe=D.colorSpace===xr?null:Qt.getPrimaries(D.colorSpace),We=D.colorSpace===xr||Ye===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let $=M(D.image,!1,i.maxTextureSize);$=Ze(D,$);const _e=r.convert(D.format,D.colorSpace),W=r.convert(D.type);let J=b(D.internalFormat,_e,W,D.colorSpace,D.isVideoTexture);Ie(pe,D);let le;const De=D.mipmaps,He=D.isVideoTexture!==!0,$e=qe.__version===void 0||Ce===!0,Y=Me.dataReady,Oe=P(D,$);if(D.isDepthTexture)J=v(D.format===Go,D.type),$e&&(He?t.texStorage2D(s.TEXTURE_2D,1,J,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,J,$.width,$.height,0,_e,W,null));else if(D.isDataTexture)if(De.length>0){He&&$e&&t.texStorage2D(s.TEXTURE_2D,Oe,J,De[0].width,De[0].height);for(let ve=0,Te=De.length;ve<Te;ve++)le=De[ve],He?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,le.width,le.height,_e,W,le.data):t.texImage2D(s.TEXTURE_2D,ve,J,le.width,le.height,0,_e,W,le.data);D.generateMipmaps=!1}else He?($e&&t.texStorage2D(s.TEXTURE_2D,Oe,J,$.width,$.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,_e,W,$.data)):t.texImage2D(s.TEXTURE_2D,0,J,$.width,$.height,0,_e,W,$.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){He&&$e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,J,De[0].width,De[0].height,$.depth);for(let ve=0,Te=De.length;ve<Te;ve++)if(le=De[ve],D.format!==Hi)if(_e!==null)if(He){if(Y)if(D.layerUpdates.size>0){const je=bp(le.width,le.height,D.format,D.type);for(const Je of D.layerUpdates){const ft=le.data.subarray(Je*je/le.data.BYTES_PER_ELEMENT,(Je+1)*je/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,Je,le.width,le.height,1,_e,ft)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,le.width,le.height,$.depth,_e,le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,J,le.width,le.height,$.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,le.width,le.height,$.depth,_e,W,le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,J,le.width,le.height,$.depth,0,_e,W,le.data)}else{He&&$e&&t.texStorage2D(s.TEXTURE_2D,Oe,J,De[0].width,De[0].height);for(let ve=0,Te=De.length;ve<Te;ve++)le=De[ve],D.format!==Hi?_e!==null?He?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,le.width,le.height,_e,le.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,J,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,le.width,le.height,_e,W,le.data):t.texImage2D(s.TEXTURE_2D,ve,J,le.width,le.height,0,_e,W,le.data)}else if(D.isDataArrayTexture)if(He){if($e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,J,$.width,$.height,$.depth),Y)if(D.layerUpdates.size>0){const ve=bp($.width,$.height,D.format,D.type);for(const Te of D.layerUpdates){const je=$.data.subarray(Te*ve/$.data.BYTES_PER_ELEMENT,(Te+1)*ve/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Te,$.width,$.height,1,_e,W,je)}D.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,_e,W,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,_e,W,$.data);else if(D.isData3DTexture)He?($e&&t.texStorage3D(s.TEXTURE_3D,Oe,J,$.width,$.height,$.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,_e,W,$.data)):t.texImage3D(s.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,_e,W,$.data);else if(D.isFramebufferTexture){if($e)if(He)t.texStorage2D(s.TEXTURE_2D,Oe,J,$.width,$.height);else{let ve=$.width,Te=$.height;for(let je=0;je<Oe;je++)t.texImage2D(s.TEXTURE_2D,je,J,ve,Te,0,_e,W,null),ve>>=1,Te>>=1}}else if(De.length>0){if(He&&$e){const ve=se(De[0]);t.texStorage2D(s.TEXTURE_2D,Oe,J,ve.width,ve.height)}for(let ve=0,Te=De.length;ve<Te;ve++)le=De[ve],He?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,_e,W,le):t.texImage2D(s.TEXTURE_2D,ve,J,_e,W,le);D.generateMipmaps=!1}else if(He){if($e){const ve=se($);t.texStorage2D(s.TEXTURE_2D,Oe,J,ve.width,ve.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,W,$)}else t.texImage2D(s.TEXTURE_2D,0,J,_e,W,$);g(D)&&p(pe),qe.__version=Me.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function be(U,D,Z){if(D.image.length!==6)return;const pe=Be(U,D),Ce=D.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+Z);const Me=n.get(Ce);if(Ce.version!==Me.__version||pe===!0){t.activeTexture(s.TEXTURE0+Z);const qe=Qt.getPrimaries(Qt.workingColorSpace),Ye=D.colorSpace===xr?null:Qt.getPrimaries(D.colorSpace),fe=D.colorSpace===xr||qe===Ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const We=D.isCompressedTexture||D.image[0].isCompressedTexture,$=D.image[0]&&D.image[0].isDataTexture,_e=[];for(let Te=0;Te<6;Te++)!We&&!$?_e[Te]=M(D.image[Te],!0,i.maxCubemapSize):_e[Te]=$?D.image[Te].image:D.image[Te],_e[Te]=Ze(D,_e[Te]);const W=_e[0],J=r.convert(D.format,D.colorSpace),le=r.convert(D.type),De=b(D.internalFormat,J,le,D.colorSpace),He=D.isVideoTexture!==!0,$e=Me.__version===void 0||pe===!0,Y=Ce.dataReady;let Oe=P(D,W);Ie(s.TEXTURE_CUBE_MAP,D);let ve;if(We){He&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,De,W.width,W.height);for(let Te=0;Te<6;Te++){ve=_e[Te].mipmaps;for(let je=0;je<ve.length;je++){const Je=ve[je];D.format!==Hi?J!==null?He?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,Je.width,Je.height,J,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,De,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,Je.width,Je.height,J,le,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,De,Je.width,Je.height,0,J,le,Je.data)}}}else{if(ve=D.mipmaps,He&&$e){ve.length>0&&Oe++;const Te=se(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,De,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if($){He?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,_e[Te].width,_e[Te].height,J,le,_e[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,_e[Te].width,_e[Te].height,0,J,le,_e[Te].data);for(let je=0;je<ve.length;je++){const ft=ve[je].image[Te].image;He?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,ft.width,ft.height,J,le,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,De,ft.width,ft.height,0,J,le,ft.data)}}else{He?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,J,le,_e[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,J,le,_e[Te]);for(let je=0;je<ve.length;je++){const Je=ve[je];He?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,J,le,Je.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,De,J,le,Je.image[Te])}}}g(D)&&p(s.TEXTURE_CUBE_MAP),Me.__version=Ce.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function ee(U,D,Z,pe,Ce,Me){const qe=r.convert(Z.format,Z.colorSpace),Ye=r.convert(Z.type),fe=b(Z.internalFormat,qe,Ye,Z.colorSpace),We=n.get(D),$=n.get(Z);if($.__renderTarget=D,!We.__hasExternalTextures){const _e=Math.max(1,D.width>>Me),W=Math.max(1,D.height>>Me);Ce===s.TEXTURE_3D||Ce===s.TEXTURE_2D_ARRAY?t.texImage3D(Ce,Me,fe,_e,W,D.depth,0,qe,Ye,null):t.texImage2D(Ce,Me,fe,_e,W,0,qe,Ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,Ce,$.__webglTexture,0,ce(D)):(Ce===s.TEXTURE_2D||Ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,Ce,$.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(U,D,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,U),D.depthBuffer){const pe=D.depthTexture,Ce=pe&&pe.isDepthTexture?pe.type:null,Me=v(D.stencilBuffer,Ce),qe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ye=ce(D);Ne(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,Me,D.width,D.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,Me,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,Me,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,qe,s.RENDERBUFFER,U)}else{const pe=D.textures;for(let Ce=0;Ce<pe.length;Ce++){const Me=pe[Ce],qe=r.convert(Me.format,Me.colorSpace),Ye=r.convert(Me.type),fe=b(Me.internalFormat,qe,Ye,Me.colorSpace),We=ce(D);Z&&Ne(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,We,fe,D.width,D.height):Ne(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We,fe,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,fe,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function y(U,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=n.get(D.depthTexture);pe.__renderTarget=D,(!pe.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),q(D.depthTexture,0);const Ce=pe.__webglTexture,Me=ce(D);if(D.depthTexture.format===No)Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ce,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ce,0);else if(D.depthTexture.format===Go)Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ce,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ce,0);else throw new Error("Unknown depthTexture format")}function ze(U){const D=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==U.depthTexture){const pe=U.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),pe){const Ce=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,pe.removeEventListener("dispose",Ce)};pe.addEventListener("dispose",Ce),D.__depthDisposeCallback=Ce}D.__boundDepthTexture=pe}if(U.depthTexture&&!D.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");y(D.__webglFramebuffer,U)}else if(Z){D.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[pe]),D.__webglDepthbuffer[pe]===void 0)D.__webglDepthbuffer[pe]=s.createRenderbuffer(),ie(D.__webglDepthbuffer[pe],U,!1);else{const Ce=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=D.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,Me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),ie(D.__webglDepthbuffer,U,!1);else{const pe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function L(U,D,Z){const pe=n.get(U);D!==void 0&&ee(pe.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&ze(U)}function Xe(U){const D=U.texture,Z=n.get(U),pe=n.get(D);U.addEventListener("dispose",T);const Ce=U.textures,Me=U.isWebGLCubeRenderTarget===!0,qe=Ce.length>1;if(qe||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=D.version,o.memory.textures++),Me){Z.__webglFramebuffer=[];for(let Ye=0;Ye<6;Ye++)if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer[Ye]=[];for(let fe=0;fe<D.mipmaps.length;fe++)Z.__webglFramebuffer[Ye][fe]=s.createFramebuffer()}else Z.__webglFramebuffer[Ye]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ye=0;Ye<D.mipmaps.length;Ye++)Z.__webglFramebuffer[Ye]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(qe)for(let Ye=0,fe=Ce.length;Ye<fe;Ye++){const We=n.get(Ce[Ye]);We.__webglTexture===void 0&&(We.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&Ne(U)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ye=0;Ye<Ce.length;Ye++){const fe=Ce[Ye];Z.__webglColorRenderbuffer[Ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ye]);const We=r.convert(fe.format,fe.colorSpace),$=r.convert(fe.type),_e=b(fe.internalFormat,We,$,fe.colorSpace,U.isXRRenderTarget===!0),W=ce(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,W,_e,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ye,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,D);for(let Ye=0;Ye<6;Ye++)if(D.mipmaps&&D.mipmaps.length>0)for(let fe=0;fe<D.mipmaps.length;fe++)ee(Z.__webglFramebuffer[Ye][fe],U,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,fe);else ee(Z.__webglFramebuffer[Ye],U,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0);g(D)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Ye=0,fe=Ce.length;Ye<fe;Ye++){const We=Ce[Ye],$=n.get(We);t.bindTexture(s.TEXTURE_2D,$.__webglTexture),Ie(s.TEXTURE_2D,We),ee(Z.__webglFramebuffer,U,We,s.COLOR_ATTACHMENT0+Ye,s.TEXTURE_2D,0),g(We)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let Ye=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ye=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ye,pe.__webglTexture),Ie(Ye,D),D.mipmaps&&D.mipmaps.length>0)for(let fe=0;fe<D.mipmaps.length;fe++)ee(Z.__webglFramebuffer[fe],U,D,s.COLOR_ATTACHMENT0,Ye,fe);else ee(Z.__webglFramebuffer,U,D,s.COLOR_ATTACHMENT0,Ye,0);g(D)&&p(Ye),t.unbindTexture()}U.depthBuffer&&ze(U)}function me(U){const D=U.textures;for(let Z=0,pe=D.length;Z<pe;Z++){const Ce=D[Z];if(g(Ce)){const Me=E(U),qe=n.get(Ce).__webglTexture;t.bindTexture(Me,qe),p(Me),t.unbindTexture()}}}const _=[],V=[];function xe(U){if(U.samples>0){if(Ne(U)===!1){const D=U.textures,Z=U.width,pe=U.height;let Ce=s.COLOR_BUFFER_BIT;const Me=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,qe=n.get(U),Ye=D.length>1;if(Ye)for(let fe=0;fe<D.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let fe=0;fe<D.length;fe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Ce|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Ce|=s.STENCIL_BUFFER_BIT)),Ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,qe.__webglColorRenderbuffer[fe]);const We=n.get(D[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,We,0)}s.blitFramebuffer(0,0,Z,pe,0,0,Z,pe,Ce,s.NEAREST),c===!0&&(_.length=0,V.length=0,_.push(s.COLOR_ATTACHMENT0+fe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(_.push(Me),V.push(Me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ye)for(let fe=0;fe<D.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,qe.__webglColorRenderbuffer[fe]);const We=n.get(D[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,We,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const D=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function ce(U){return Math.min(i.maxSamples,U.samples)}function Ne(U){const D=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ee(U){const D=o.render.frame;u.get(U)!==D&&(u.set(U,D),U.update())}function Ze(U,D){const Z=U.colorSpace,pe=U.format,Ce=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==mi&&Z!==xr&&(Qt.getTransfer(Z)===gn?(pe!==Hi||Ce!==Ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),D}function se(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=j,this.rebindTextures=L,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ne}function Eb(s,e){function t(n,i=xr){let r;const o=Qt.getTransfer(i);if(n===Ts)return s.UNSIGNED_BYTE;if(n===rh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===M0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_0)return s.BYTE;if(n===b0)return s.SHORT;if(n===Ya)return s.UNSIGNED_SHORT;if(n===sh)return s.INT;if(n===Hr)return s.UNSIGNED_INT;if(n===rs)return s.FLOAT;if(n===Ko)return s.HALF_FLOAT;if(n===w0)return s.ALPHA;if(n===S0)return s.RGB;if(n===Hi)return s.RGBA;if(n===E0)return s.LUMINANCE;if(n===T0)return s.LUMINANCE_ALPHA;if(n===No)return s.DEPTH_COMPONENT;if(n===Go)return s.DEPTH_STENCIL;if(n===Pl)return s.RED;if(n===ah)return s.RED_INTEGER;if(n===A0)return s.RG;if(n===ch)return s.RG_INTEGER;if(n===lh)return s.RGBA_INTEGER;if(n===ml||n===gl||n===xl||n===vl)if(o===gn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gf||n===xf||n===vf||n===yf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_f||n===bf||n===Mf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_f||n===bf)return o===gn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mf)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wf||n===Sf||n===Ef||n===Tf||n===Af||n===Rf||n===Cf||n===Pf||n===Lf||n===If||n===Df||n===Nf||n===Uf||n===Ff)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wf)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sf)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ef)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tf)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Af)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rf)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cf)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pf)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lf)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===If)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Df)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nf)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uf)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ff)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===kf||n===zf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return o===gn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===R0||n===Of||n===Bf||n===Hf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Of)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Tb={type:"move"};class qu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,n),p=this._getHandJoint(l,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&h>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tb)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rb=`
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

}`;class Cb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ln,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Hn({vertexShader:Ab,fragmentShader:Rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pb extends Zo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,m=null,x=null;const M=new Cb,g=t.getContextAttributes();let p=null,E=null;const b=[],v=[],P=new tt;let S=null;const T=new Kn;T.viewport=new $t;const I=new Kn;I.viewport=new $t;const C=[T,I],R=new Bx;let z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let be=b[ue];return be===void 0&&(be=new qu,b[ue]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ue){let be=b[ue];return be===void 0&&(be=new qu,b[ue]=be),be.getGripSpace()},this.getHand=function(ue){let be=b[ue];return be===void 0&&(be=new qu,b[ue]=be),be.getHandSpace()};function F(ue){const be=v.indexOf(ue.inputSource);if(be===-1)return;const ee=b[be];ee!==void 0&&(ee.update(ue.inputSource,ue.frame,l||o),ee.dispatchEvent({type:ue.type,data:ue.inputSource}))}function H(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",q);for(let ue=0;ue<b.length;ue++){const be=v[ue];be!==null&&(v[ue]=null,b[ue].disconnect(be))}z=null,N=null,M.reset(),e.setRenderTarget(p),m=null,h=null,f=null,i=null,E=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ue){l=ue},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(ue){if(i=ue,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",H),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(P),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,ie=null,y=null;g.depth&&(y=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?Go:No,ie=g.stencil?Vo:Hr);const ze={colorFormat:t.RGBA8,depthFormat:y,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(ze),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new Sr(h.textureWidth,h.textureHeight,{format:Hi,type:Ts,depthTexture:new q0(h.textureWidth,h.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Sr(m.framebufferWidth,m.framebufferHeight,{format:Hi,type:Ts,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function q(ue){for(let be=0;be<ue.removed.length;be++){const ee=ue.removed[be],ie=v.indexOf(ee);ie>=0&&(v[ie]=null,b[ie].disconnect(ee))}for(let be=0;be<ue.added.length;be++){const ee=ue.added[be];let ie=v.indexOf(ee);if(ie===-1){for(let ze=0;ze<b.length;ze++)if(ze>=v.length){v.push(ee),ie=ze;break}else if(v[ze]===null){v[ze]=ee,ie=ze;break}if(ie===-1)break}const y=b[ie];y&&y.connect(ee)}}const X=new O,K=new O;function j(ue,be,ee){X.setFromMatrixPosition(be.matrixWorld),K.setFromMatrixPosition(ee.matrixWorld);const ie=X.distanceTo(K),y=be.projectionMatrix.elements,ze=ee.projectionMatrix.elements,L=y[14]/(y[10]-1),Xe=y[14]/(y[10]+1),me=(y[9]+1)/y[5],_=(y[9]-1)/y[5],V=(y[8]-1)/y[0],xe=(ze[8]+1)/ze[0],ce=L*V,Ne=L*xe,Ee=ie/(-V+xe),Ze=Ee*-V;if(be.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(Ze),ue.translateZ(Ee),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),y[10]===-1)ue.projectionMatrix.copy(be.projectionMatrix),ue.projectionMatrixInverse.copy(be.projectionMatrixInverse);else{const se=L+Ee,U=Xe+Ee,D=ce-Ze,Z=Ne+(ie-Ze),pe=me*Xe/U*se,Ce=_*Xe/U*se;ue.projectionMatrix.makePerspective(D,Z,pe,Ce,se,U),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function ae(ue,be){be===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(be.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(i===null)return;let be=ue.near,ee=ue.far;M.texture!==null&&(M.depthNear>0&&(be=M.depthNear),M.depthFar>0&&(ee=M.depthFar)),R.near=I.near=T.near=be,R.far=I.far=T.far=ee,(z!==R.near||N!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,N=R.far),T.layers.mask=ue.layers.mask|2,I.layers.mask=ue.layers.mask|4,R.layers.mask=T.layers.mask|I.layers.mask;const ie=ue.parent,y=R.cameras;ae(R,ie);for(let ze=0;ze<y.length;ze++)ae(y[ze],ie);y.length===2?j(R,T,I):R.projectionMatrix.copy(T.projectionMatrix),he(ue,R,ie)};function he(ue,be,ee){ee===null?ue.matrix.copy(be.matrixWorld):(ue.matrix.copy(ee.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(be.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(be.projectionMatrix),ue.projectionMatrixInverse.copy(be.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Wo*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(ue){c=ue,h!==null&&(h.fixedFoveation=ue),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ue)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(R)};let de=null;function Ie(ue,be){if(u=be.getViewerPose(l||o),x=be,u!==null){const ee=u.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let ie=!1;ee.length!==R.cameras.length&&(R.cameras.length=0,ie=!0);for(let ze=0;ze<ee.length;ze++){const L=ee[ze];let Xe=null;if(m!==null)Xe=m.getViewport(L);else{const _=f.getViewSubImage(h,L);Xe=_.viewport,ze===0&&(e.setRenderTargetTextures(E,_.colorTexture,h.ignoreDepthValues?void 0:_.depthStencilTexture),e.setRenderTarget(E))}let me=C[ze];me===void 0&&(me=new Kn,me.layers.enable(ze),me.viewport=new $t,C[ze]=me),me.matrix.fromArray(L.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(L.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ze===0&&(R.matrix.copy(me.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ie===!0&&R.cameras.push(me)}const y=i.enabledFeatures;if(y&&y.includes("depth-sensing")){const ze=f.getDepthInformation(ee[0]);ze&&ze.isValid&&ze.texture&&M.init(e,ze,i.renderState)}}for(let ee=0;ee<b.length;ee++){const ie=v[ee],y=b[ee];ie!==null&&y!==void 0&&y.update(ie,be,l||o)}de&&de(ue,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),x=null}const Be=new sm;Be.setAnimationLoop(Ie),this.setAnimationLoop=function(ue){de=ue},this.dispose=function(){}}}const Ir=new os,Lb=new bt;function Ib(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,z0(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,E,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&m(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,E,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===di&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===di&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=e.get(p),b=E.envMap,v=E.envMapRotation;b&&(g.envMap.value=b,Ir.copy(v),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),g.envMapRotation.value.setFromMatrix4(Lb.makeRotationFromEuler(Ir)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===di&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Db(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){const v=b.program;n.uniformBlockBinding(E,v)}function l(E,b){let v=i[E.id];v===void 0&&(x(E),v=u(E),i[E.id]=v,E.addEventListener("dispose",g));const P=b.program;n.updateUBOMapping(E,P);const S=e.render.frame;r[E.id]!==S&&(h(E),r[E.id]=S)}function u(E){const b=f();E.__bindingPointIndex=b;const v=s.createBuffer(),P=E.__size,S=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,P,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){const b=i[E.id],v=E.uniforms,P=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,T=v.length;S<T;S++){const I=Array.isArray(v[S])?v[S]:[v[S]];for(let C=0,R=I.length;C<R;C++){const z=I[C];if(m(z,S,C,P)===!0){const N=z.__offset,F=Array.isArray(z.value)?z.value:[z.value];let H=0;for(let q=0;q<F.length;q++){const X=F[q],K=M(X);typeof X=="number"||typeof X=="boolean"?(z.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,N+H,z.__data)):X.isMatrix3?(z.__data[0]=X.elements[0],z.__data[1]=X.elements[1],z.__data[2]=X.elements[2],z.__data[3]=0,z.__data[4]=X.elements[3],z.__data[5]=X.elements[4],z.__data[6]=X.elements[5],z.__data[7]=0,z.__data[8]=X.elements[6],z.__data[9]=X.elements[7],z.__data[10]=X.elements[8],z.__data[11]=0):(X.toArray(z.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(E,b,v,P){const S=E.value,T=b+"_"+v;if(P[T]===void 0)return typeof S=="number"||typeof S=="boolean"?P[T]=S:P[T]=S.clone(),!0;{const I=P[T];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return P[T]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function x(E){const b=E.uniforms;let v=0;const P=16;for(let T=0,I=b.length;T<I;T++){const C=Array.isArray(b[T])?b[T]:[b[T]];for(let R=0,z=C.length;R<z;R++){const N=C[R],F=Array.isArray(N.value)?N.value:[N.value];for(let H=0,q=F.length;H<q;H++){const X=F[H],K=M(X),j=v%P,ae=j%K.boundary,he=j+ae;v+=ae,he!==0&&P-he<K.storage&&(v+=P-he),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=K.storage}}}const S=v%P;return S>0&&(v+=P-S),E.__size=v,E.__cache={},this}function M(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function g(E){const b=E.target;b.removeEventListener("dispose",g);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const E in i)s.deleteBuffer(i[E]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Nb{constructor(e={}){const{canvas:t=c1(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),M=new Int32Array(4);let g=null,p=null;const E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=br,this.toneMappingExposure=1;const v=this;let P=!1,S=0,T=0,I=null,C=-1,R=null;const z=new $t,N=new $t;let F=null;const H=new xt(0);let q=0,X=t.width,K=t.height,j=1,ae=null,he=null;const de=new $t(0,0,X,K),Ie=new $t(0,0,X,K);let Be=!1;const ue=new Ll;let be=!1,ee=!1;this.transmissionResolutionScale=1;const ie=new bt,y=new bt,ze=new O,L=new $t,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function _(){return I===null?j:1}let V=n;function xe(B,re){return t.getContext(B,re)}try{const B={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ih}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Je,!1),V===null){const re="webgl2";if(V=xe(re,B),V===null)throw xe(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let ce,Ne,Ee,Ze,se,U,D,Z,pe,Ce,Me,qe,Ye,fe,We,$,_e,W,J,le,De,He,$e,Y;function Oe(){ce=new G_(V),ce.init(),He=new Eb(V,ce),Ne=new k_(V,ce,e,He),Ee=new wb(V,ce),Ne.reverseDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),Ze=new q_(V),se=new ub,U=new Sb(V,ce,Ee,se,Ne,He,Ze),D=new O_(v),Z=new V_(v),pe=new Qx(V),$e=new U_(V,pe),Ce=new W_(V,pe,Ze,$e),Me=new j_(V,Ce,pe,Ze),J=new Y_(V,Ne,U),$=new z_(se),qe=new lb(v,D,Z,ce,Ne,$e,$),Ye=new Ib(v,se),fe=new hb,We=new vb(ce),W=new N_(v,D,Z,Ee,Me,m,c),_e=new bb(v,Me,Ne),Y=new Db(V,Ze,Ne,Ee),le=new F_(V,ce,Ze),De=new X_(V,ce,Ze),Ze.programs=qe.programs,v.capabilities=Ne,v.extensions=ce,v.properties=se,v.renderLists=fe,v.shadowMap=_e,v.state=Ee,v.info=Ze}Oe();const ve=new Pb(v,V);this.xr=ve,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const B=ce.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=ce.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(B){B!==void 0&&(j=B,this.setSize(X,K,!1))},this.getSize=function(B){return B.set(X,K)},this.setSize=function(B,re,we=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=B,K=re,t.width=Math.floor(B*j),t.height=Math.floor(re*j),we===!0&&(t.style.width=B+"px",t.style.height=re+"px"),this.setViewport(0,0,B,re)},this.getDrawingBufferSize=function(B){return B.set(X*j,K*j).floor()},this.setDrawingBufferSize=function(B,re,we){X=B,K=re,j=we,t.width=Math.floor(B*we),t.height=Math.floor(re*we),this.setViewport(0,0,B,re)},this.getCurrentViewport=function(B){return B.copy(z)},this.getViewport=function(B){return B.copy(de)},this.setViewport=function(B,re,we,Ae){B.isVector4?de.set(B.x,B.y,B.z,B.w):de.set(B,re,we,Ae),Ee.viewport(z.copy(de).multiplyScalar(j).round())},this.getScissor=function(B){return B.copy(Ie)},this.setScissor=function(B,re,we,Ae){B.isVector4?Ie.set(B.x,B.y,B.z,B.w):Ie.set(B,re,we,Ae),Ee.scissor(N.copy(Ie).multiplyScalar(j).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(B){Ee.setScissorTest(Be=B)},this.setOpaqueSort=function(B){ae=B},this.setTransparentSort=function(B){he=B},this.getClearColor=function(B){return B.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor.apply(W,arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha.apply(W,arguments)},this.clear=function(B=!0,re=!0,we=!0){let Ae=0;if(B){let oe=!1;if(I!==null){const Qe=I.texture.format;oe=Qe===lh||Qe===ch||Qe===ah}if(oe){const Qe=I.texture.type,ot=Qe===Ts||Qe===Hr||Qe===Ya||Qe===Vo||Qe===rh||Qe===oh,rt=W.getClearColor(),ht=W.getClearAlpha(),vt=rt.r,Et=rt.g,Fe=rt.b;ot?(x[0]=vt,x[1]=Et,x[2]=Fe,x[3]=ht,V.clearBufferuiv(V.COLOR,0,x)):(M[0]=vt,M[1]=Et,M[2]=Fe,M[3]=ht,V.clearBufferiv(V.COLOR,0,M))}else Ae|=V.COLOR_BUFFER_BIT}re&&(Ae|=V.DEPTH_BUFFER_BIT),we&&(Ae|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),W.dispose(),fe.dispose(),We.dispose(),se.dispose(),D.dispose(),Z.dispose(),Me.dispose(),$e.dispose(),Y.dispose(),qe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",qi),ve.removeEventListener("sessionend",cs),In.stop()};function Te(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function je(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const B=Ze.autoReset,re=_e.enabled,we=_e.autoUpdate,Ae=_e.needsUpdate,oe=_e.type;Oe(),Ze.autoReset=B,_e.enabled=re,_e.autoUpdate=we,_e.needsUpdate=Ae,_e.type=oe}function Je(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ft(B){const re=B.target;re.removeEventListener("dispose",ft),_t(re)}function _t(B){Bt(B),se.remove(B)}function Bt(B){const re=se.get(B).programs;re!==void 0&&(re.forEach(function(we){qe.releaseProgram(we)}),B.isShaderMaterial&&qe.releaseShaderCache(B))}this.renderBufferDirect=function(B,re,we,Ae,oe,Qe){re===null&&(re=Xe);const ot=oe.isMesh&&oe.matrixWorld.determinant()<0,rt=Zn(B,re,we,Ae,oe);Ee.setMaterial(Ae,ot);let ht=we.index,vt=1;if(Ae.wireframe===!0){if(ht=Ce.getWireframeAttribute(we),ht===void 0)return;vt=2}const Et=we.drawRange,Fe=we.attributes.position;let Ut=Et.start*vt,Xt=(Et.start+Et.count)*vt;Qe!==null&&(Ut=Math.max(Ut,Qe.start*vt),Xt=Math.min(Xt,(Qe.start+Qe.count)*vt)),ht!==null?(Ut=Math.max(Ut,0),Xt=Math.min(Xt,ht.count)):Fe!=null&&(Ut=Math.max(Ut,0),Xt=Math.min(Xt,Fe.count));const yn=Xt-Ut;if(yn<0||yn===1/0)return;$e.setup(oe,Ae,rt,we,ht);let dn,Ft=le;if(ht!==null&&(dn=pe.get(ht),Ft=De,Ft.setIndex(dn)),oe.isMesh)Ae.wireframe===!0?(Ee.setLineWidth(Ae.wireframeLinewidth*_()),Ft.setMode(V.LINES)):Ft.setMode(V.TRIANGLES);else if(oe.isLine){let yt=Ae.linewidth;yt===void 0&&(yt=1),Ee.setLineWidth(yt*_()),oe.isLineSegments?Ft.setMode(V.LINES):oe.isLineLoop?Ft.setMode(V.LINE_LOOP):Ft.setMode(V.LINE_STRIP)}else oe.isPoints?Ft.setMode(V.POINTS):oe.isSprite&&Ft.setMode(V.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Ft.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Ft.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const yt=oe._multiDrawStarts,nn=oe._multiDrawCounts,kt=oe._multiDrawCount,jn=ht?pe.get(ht).bytesPerElement:1,Vn=se.get(Ae).currentProgram.getUniforms();for(let ge=0;ge<kt;ge++)Vn.setValue(V,"_gl_DrawID",ge),Ft.render(yt[ge]/jn,nn[ge])}else if(oe.isInstancedMesh)Ft.renderInstances(Ut,yn,oe.count);else if(we.isInstancedBufferGeometry){const yt=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,nn=Math.min(we.instanceCount,yt);Ft.renderInstances(Ut,yn,nn)}else Ft.render(Ut,yn)};function Ct(B,re,we){B.transparent===!0&&B.side===Ci&&B.forceSinglePass===!1?(B.side=di,B.needsUpdate=!0,Un(B,re,we),B.side=Ss,B.needsUpdate=!0,Un(B,re,we),B.side=Ci):Un(B,re,we)}this.compile=function(B,re,we=null){we===null&&(we=B),p=We.get(we),p.init(re),b.push(p),we.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),B!==we&&B.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();const Ae=new Set;return B.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Qe=oe.material;if(Qe)if(Array.isArray(Qe))for(let ot=0;ot<Qe.length;ot++){const rt=Qe[ot];Ct(rt,we,oe),Ae.add(rt)}else Ct(Qe,we,oe),Ae.add(Qe)}),b.pop(),p=null,Ae},this.compileAsync=function(B,re,we=null){const Ae=this.compile(B,re,we);return new Promise(oe=>{function Qe(){if(Ae.forEach(function(ot){se.get(ot).currentProgram.isReady()&&Ae.delete(ot)}),Ae.size===0){oe(B);return}setTimeout(Qe,10)}ce.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)})};let St=null;function Wt(B){St&&St(B)}function qi(){In.stop()}function cs(){In.start()}const In=new sm;In.setAnimationLoop(Wt),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(B){St=B,ve.setAnimationLoop(B),B===null?In.stop():In.start()},ve.addEventListener("sessionstart",qi),ve.addEventListener("sessionend",cs),this.render=function(B,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(re),re=ve.getCamera()),B.isScene===!0&&B.onBeforeRender(v,B,re,I),p=We.get(B,b.length),p.init(re),b.push(p),y.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),ue.setFromProjectionMatrix(y),ee=this.localClippingEnabled,be=$.init(this.clippingPlanes,ee),g=fe.get(B,E.length),g.init(),E.push(g),ve.enabled===!0&&ve.isPresenting===!0){const Qe=v.xr.getDepthSensingMesh();Qe!==null&&Yi(Qe,re,-1/0,v.sortObjects)}Yi(B,re,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ae,he),me=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,me&&W.addToRenderList(g,B),this.info.render.frame++,be===!0&&$.beginShadows();const we=p.state.shadowsArray;_e.render(we,B,re),be===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const Ae=g.opaque,oe=g.transmissive;if(p.setupLights(),re.isArrayCamera){const Qe=re.cameras;if(oe.length>0)for(let ot=0,rt=Qe.length;ot<rt;ot++){const ht=Qe[ot];ji(Ae,oe,B,ht)}me&&W.render(B);for(let ot=0,rt=Qe.length;ot<rt;ot++){const ht=Qe[ot];ai(g,B,ht,ht.viewport)}}else oe.length>0&&ji(Ae,oe,B,re),me&&W.render(B),ai(g,B,re);I!==null&&T===0&&(U.updateMultisampleRenderTarget(I),U.updateRenderTargetMipmap(I)),B.isScene===!0&&B.onAfterRender(v,B,re),$e.resetDefaultState(),C=-1,R=null,b.pop(),b.length>0?(p=b[b.length-1],be===!0&&$.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Yi(B,re,we,Ae){if(B.visible===!1)return;if(B.layers.test(re.layers)){if(B.isGroup)we=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(re);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||ue.intersectsSprite(B)){Ae&&L.setFromMatrixPosition(B.matrixWorld).applyMatrix4(y);const ot=Me.update(B),rt=B.material;rt.visible&&g.push(B,ot,rt,we,L.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||ue.intersectsObject(B))){const ot=Me.update(B),rt=B.material;if(Ae&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),L.copy(B.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),L.copy(ot.boundingSphere.center)),L.applyMatrix4(B.matrixWorld).applyMatrix4(y)),Array.isArray(rt)){const ht=ot.groups;for(let vt=0,Et=ht.length;vt<Et;vt++){const Fe=ht[vt],Ut=rt[Fe.materialIndex];Ut&&Ut.visible&&g.push(B,ot,Ut,we,L.z,Fe)}}else rt.visible&&g.push(B,ot,rt,we,L.z,null)}}const Qe=B.children;for(let ot=0,rt=Qe.length;ot<rt;ot++)Yi(Qe[ot],re,we,Ae)}function ai(B,re,we,Ae){const oe=B.opaque,Qe=B.transmissive,ot=B.transparent;p.setupLightsView(we),be===!0&&$.setGlobalState(v.clippingPlanes,we),Ae&&Ee.viewport(z.copy(Ae)),oe.length>0&&Dn(oe,re,we),Qe.length>0&&Dn(Qe,re,we),ot.length>0&&Dn(ot,re,we),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function ji(B,re,we,Ae){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Ae.id]===void 0&&(p.state.transmissionRenderTarget[Ae.id]=new Sr(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Ko:Ts,minFilter:js,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const Qe=p.state.transmissionRenderTarget[Ae.id],ot=Ae.viewport||z;Qe.setSize(ot.z*v.transmissionResolutionScale,ot.w*v.transmissionResolutionScale);const rt=v.getRenderTarget();v.setRenderTarget(Qe),v.getClearColor(H),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),me&&W.render(we);const ht=v.toneMapping;v.toneMapping=br;const vt=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),p.setupLightsView(Ae),be===!0&&$.setGlobalState(v.clippingPlanes,Ae),Dn(B,we,Ae),U.updateMultisampleRenderTarget(Qe),U.updateRenderTargetMipmap(Qe),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Fe=0,Ut=re.length;Fe<Ut;Fe++){const Xt=re[Fe],yn=Xt.object,dn=Xt.geometry,Ft=Xt.material,yt=Xt.group;if(Ft.side===Ci&&yn.layers.test(Ae.layers)){const nn=Ft.side;Ft.side=di,Ft.needsUpdate=!0,cn(yn,we,Ae,dn,Ft,yt),Ft.side=nn,Ft.needsUpdate=!0,Et=!0}}Et===!0&&(U.updateMultisampleRenderTarget(Qe),U.updateRenderTargetMipmap(Qe))}v.setRenderTarget(rt),v.setClearColor(H,q),vt!==void 0&&(Ae.viewport=vt),v.toneMapping=ht}function Dn(B,re,we){const Ae=re.isScene===!0?re.overrideMaterial:null;for(let oe=0,Qe=B.length;oe<Qe;oe++){const ot=B[oe],rt=ot.object,ht=ot.geometry,vt=Ae===null?ot.material:Ae,Et=ot.group;rt.layers.test(we.layers)&&cn(rt,re,we,ht,vt,Et)}}function cn(B,re,we,Ae,oe,Qe){B.onBeforeRender(v,re,we,Ae,oe,Qe),B.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),oe.onBeforeRender(v,re,we,Ae,B,Qe),oe.transparent===!0&&oe.side===Ci&&oe.forceSinglePass===!1?(oe.side=di,oe.needsUpdate=!0,v.renderBufferDirect(we,re,Ae,oe,B,Qe),oe.side=Ss,oe.needsUpdate=!0,v.renderBufferDirect(we,re,Ae,oe,B,Qe),oe.side=Ci):v.renderBufferDirect(we,re,Ae,oe,B,Qe),B.onAfterRender(v,re,we,Ae,oe,Qe)}function Un(B,re,we){re.isScene!==!0&&(re=Xe);const Ae=se.get(B),oe=p.state.lights,Qe=p.state.shadowsArray,ot=oe.state.version,rt=qe.getParameters(B,oe.state,Qe,re,we),ht=qe.getProgramCacheKey(rt);let vt=Ae.programs;Ae.environment=B.isMeshStandardMaterial?re.environment:null,Ae.fog=re.fog,Ae.envMap=(B.isMeshStandardMaterial?Z:D).get(B.envMap||Ae.environment),Ae.envMapRotation=Ae.environment!==null&&B.envMap===null?re.environmentRotation:B.envMapRotation,vt===void 0&&(B.addEventListener("dispose",ft),vt=new Map,Ae.programs=vt);let Et=vt.get(ht);if(Et!==void 0){if(Ae.currentProgram===Et&&Ae.lightsStateVersion===ot)return tn(B,rt),Et}else rt.uniforms=qe.getUniforms(B),B.onBeforeCompile(rt,v),Et=qe.acquireProgram(rt,ht),vt.set(ht,Et),Ae.uniforms=rt.uniforms;const Fe=Ae.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Fe.clippingPlanes=$.uniform),tn(B,rt),Ae.needsLights=Li(B),Ae.lightsStateVersion=ot,Ae.needsLights&&(Fe.ambientLightColor.value=oe.state.ambient,Fe.lightProbe.value=oe.state.probe,Fe.directionalLights.value=oe.state.directional,Fe.directionalLightShadows.value=oe.state.directionalShadow,Fe.spotLights.value=oe.state.spot,Fe.spotLightShadows.value=oe.state.spotShadow,Fe.rectAreaLights.value=oe.state.rectArea,Fe.ltc_1.value=oe.state.rectAreaLTC1,Fe.ltc_2.value=oe.state.rectAreaLTC2,Fe.pointLights.value=oe.state.point,Fe.pointLightShadows.value=oe.state.pointShadow,Fe.hemisphereLights.value=oe.state.hemi,Fe.directionalShadowMap.value=oe.state.directionalShadowMap,Fe.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Fe.spotShadowMap.value=oe.state.spotShadowMap,Fe.spotLightMatrix.value=oe.state.spotLightMatrix,Fe.spotLightMap.value=oe.state.spotLightMap,Fe.pointShadowMap.value=oe.state.pointShadowMap,Fe.pointShadowMatrix.value=oe.state.pointShadowMatrix),Ae.currentProgram=Et,Ae.uniformsList=null,Et}function Sn(B){if(B.uniformsList===null){const re=B.currentProgram.getUniforms();B.uniformsList=bl.seqWithValue(re.seq,B.uniforms)}return B.uniformsList}function tn(B,re){const we=se.get(B);we.outputColorSpace=re.outputColorSpace,we.batching=re.batching,we.batchingColor=re.batchingColor,we.instancing=re.instancing,we.instancingColor=re.instancingColor,we.instancingMorph=re.instancingMorph,we.skinning=re.skinning,we.morphTargets=re.morphTargets,we.morphNormals=re.morphNormals,we.morphColors=re.morphColors,we.morphTargetsCount=re.morphTargetsCount,we.numClippingPlanes=re.numClippingPlanes,we.numIntersection=re.numClipIntersection,we.vertexAlphas=re.vertexAlphas,we.vertexTangents=re.vertexTangents,we.toneMapping=re.toneMapping}function Zn(B,re,we,Ae,oe){re.isScene!==!0&&(re=Xe),U.resetTextureUnits();const Qe=re.fog,ot=Ae.isMeshStandardMaterial?re.environment:null,rt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:mi,ht=(Ae.isMeshStandardMaterial?Z:D).get(Ae.envMap||ot),vt=Ae.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,Et=!!we.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),Fe=!!we.morphAttributes.position,Ut=!!we.morphAttributes.normal,Xt=!!we.morphAttributes.color;let yn=br;Ae.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(yn=v.toneMapping);const dn=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,Ft=dn!==void 0?dn.length:0,yt=se.get(Ae),nn=p.state.lights;if(be===!0&&(ee===!0||B!==R)){const Mt=B===R&&Ae.id===C;$.setState(Ae,B,Mt)}let kt=!1;Ae.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==nn.state.version||yt.outputColorSpace!==rt||oe.isBatchedMesh&&yt.batching===!1||!oe.isBatchedMesh&&yt.batching===!0||oe.isBatchedMesh&&yt.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&yt.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&yt.instancing===!1||!oe.isInstancedMesh&&yt.instancing===!0||oe.isSkinnedMesh&&yt.skinning===!1||!oe.isSkinnedMesh&&yt.skinning===!0||oe.isInstancedMesh&&yt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&yt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&yt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&yt.instancingMorph===!1&&oe.morphTexture!==null||yt.envMap!==ht||Ae.fog===!0&&yt.fog!==Qe||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==$.numPlanes||yt.numIntersection!==$.numIntersection)||yt.vertexAlphas!==vt||yt.vertexTangents!==Et||yt.morphTargets!==Fe||yt.morphNormals!==Ut||yt.morphColors!==Xt||yt.toneMapping!==yn||yt.morphTargetsCount!==Ft)&&(kt=!0):(kt=!0,yt.__version=Ae.version);let jn=yt.currentProgram;kt===!0&&(jn=Un(Ae,re,oe));let Vn=!1,ge=!1,ke=!1;const st=jn.getUniforms(),at=yt.uniforms;if(Ee.useProgram(jn.program)&&(Vn=!0,ge=!0,ke=!0),Ae.id!==C&&(C=Ae.id,ge=!0),Vn||R!==B){Ee.buffers.depth.getReversed()?(ie.copy(B.projectionMatrix),u1(ie),f1(ie),st.setValue(V,"projectionMatrix",ie)):st.setValue(V,"projectionMatrix",B.projectionMatrix),st.setValue(V,"viewMatrix",B.matrixWorldInverse);const wt=st.map.cameraPosition;wt!==void 0&&wt.setValue(V,ze.setFromMatrixPosition(B.matrixWorld)),Ne.logarithmicDepthBuffer&&st.setValue(V,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&st.setValue(V,"isOrthographic",B.isOrthographicCamera===!0),R!==B&&(R=B,ge=!0,ke=!0)}if(oe.isSkinnedMesh){st.setOptional(V,oe,"bindMatrix"),st.setOptional(V,oe,"bindMatrixInverse");const Mt=oe.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),st.setValue(V,"boneTexture",Mt.boneTexture,U))}oe.isBatchedMesh&&(st.setOptional(V,oe,"batchingTexture"),st.setValue(V,"batchingTexture",oe._matricesTexture,U),st.setOptional(V,oe,"batchingIdTexture"),st.setValue(V,"batchingIdTexture",oe._indirectTexture,U),st.setOptional(V,oe,"batchingColorTexture"),oe._colorsTexture!==null&&st.setValue(V,"batchingColorTexture",oe._colorsTexture,U));const dt=we.morphAttributes;if((dt.position!==void 0||dt.normal!==void 0||dt.color!==void 0)&&J.update(oe,we,jn),(ge||yt.receiveShadow!==oe.receiveShadow)&&(yt.receiveShadow=oe.receiveShadow,st.setValue(V,"receiveShadow",oe.receiveShadow)),Ae.isMeshGouraudMaterial&&Ae.envMap!==null&&(at.envMap.value=ht,at.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),Ae.isMeshStandardMaterial&&Ae.envMap===null&&re.environment!==null&&(at.envMapIntensity.value=re.environmentIntensity),ge&&(st.setValue(V,"toneMappingExposure",v.toneMappingExposure),yt.needsLights&&Fn(at,ke),Qe&&Ae.fog===!0&&Ye.refreshFogUniforms(at,Qe),Ye.refreshMaterialUniforms(at,Ae,j,K,p.state.transmissionRenderTarget[B.id]),bl.upload(V,Sn(yt),at,U)),Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(bl.upload(V,Sn(yt),at,U),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&st.setValue(V,"center",oe.center),st.setValue(V,"modelViewMatrix",oe.modelViewMatrix),st.setValue(V,"normalMatrix",oe.normalMatrix),st.setValue(V,"modelMatrix",oe.matrixWorld),Ae.isShaderMaterial||Ae.isRawShaderMaterial){const Mt=Ae.uniformsGroups;for(let wt=0,Zt=Mt.length;wt<Zt;wt++){const _n=Mt[wt];Y.update(_n,jn),Y.bind(_n,jn)}}return jn}function Fn(B,re){B.ambientLightColor.needsUpdate=re,B.lightProbe.needsUpdate=re,B.directionalLights.needsUpdate=re,B.directionalLightShadows.needsUpdate=re,B.pointLights.needsUpdate=re,B.pointLightShadows.needsUpdate=re,B.spotLights.needsUpdate=re,B.spotLightShadows.needsUpdate=re,B.rectAreaLights.needsUpdate=re,B.hemisphereLights.needsUpdate=re}function Li(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(B,re,we){se.get(B.texture).__webglTexture=re,se.get(B.depthTexture).__webglTexture=we;const Ae=se.get(B);Ae.__hasExternalTextures=!0,Ae.__autoAllocateDepthBuffer=we===void 0,Ae.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(B,re){const we=se.get(B);we.__webglFramebuffer=re,we.__useDefaultFramebuffer=re===void 0};const En=V.createFramebuffer();this.setRenderTarget=function(B,re=0,we=0){I=B,S=re,T=we;let Ae=!0,oe=null,Qe=!1,ot=!1;if(B){const ht=se.get(B);if(ht.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(V.FRAMEBUFFER,null),Ae=!1;else if(ht.__webglFramebuffer===void 0)U.setupRenderTarget(B);else if(ht.__hasExternalTextures)U.rebindTextures(B,se.get(B.texture).__webglTexture,se.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const Fe=B.depthTexture;if(ht.__boundDepthTexture!==Fe){if(Fe!==null&&se.has(Fe)&&(B.width!==Fe.image.width||B.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(B)}}const vt=B.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ot=!0);const Et=se.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Et[re])?oe=Et[re][we]:oe=Et[re],Qe=!0):B.samples>0&&U.useMultisampledRTT(B)===!1?oe=se.get(B).__webglMultisampledFramebuffer:Array.isArray(Et)?oe=Et[we]:oe=Et,z.copy(B.viewport),N.copy(B.scissor),F=B.scissorTest}else z.copy(de).multiplyScalar(j).floor(),N.copy(Ie).multiplyScalar(j).floor(),F=Be;if(we!==0&&(oe=En),Ee.bindFramebuffer(V.FRAMEBUFFER,oe)&&Ae&&Ee.drawBuffers(B,oe),Ee.viewport(z),Ee.scissor(N),Ee.setScissorTest(F),Qe){const ht=se.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+re,ht.__webglTexture,we)}else if(ot){const ht=se.get(B.texture),vt=re;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,ht.__webglTexture,we,vt)}else if(B!==null&&we!==0){const ht=se.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ht.__webglTexture,we)}C=-1},this.readRenderTargetPixels=function(B,re,we,Ae,oe,Qe,ot){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rt=se.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ot!==void 0&&(rt=rt[ot]),rt){Ee.bindFramebuffer(V.FRAMEBUFFER,rt);try{const ht=B.texture,vt=ht.format,Et=ht.type;if(!Ne.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=B.width-Ae&&we>=0&&we<=B.height-oe&&V.readPixels(re,we,Ae,oe,He.convert(vt),He.convert(Et),Qe)}finally{const ht=I!==null?se.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(B,re,we,Ae,oe,Qe,ot){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let rt=se.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ot!==void 0&&(rt=rt[ot]),rt){const ht=B.texture,vt=ht.format,Et=ht.type;if(!Ne.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(re>=0&&re<=B.width-Ae&&we>=0&&we<=B.height-oe){Ee.bindFramebuffer(V.FRAMEBUFFER,rt);const Fe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Fe),V.bufferData(V.PIXEL_PACK_BUFFER,Qe.byteLength,V.STREAM_READ),V.readPixels(re,we,Ae,oe,He.convert(vt),He.convert(Et),0);const Ut=I!==null?se.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,Ut);const Xt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await l1(V,Xt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Fe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Qe),V.deleteBuffer(Fe),V.deleteSync(Xt),Qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,re=null,we=0){B.isTexture!==!0&&(Ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),re=arguments[0]||null,B=arguments[1]);const Ae=Math.pow(2,-we),oe=Math.floor(B.image.width*Ae),Qe=Math.floor(B.image.height*Ae),ot=re!==null?re.x:0,rt=re!==null?re.y:0;U.setTexture2D(B,0),V.copyTexSubImage2D(V.TEXTURE_2D,we,0,0,ot,rt,oe,Qe),Ee.unbindTexture()};const $i=V.createFramebuffer(),Ls=V.createFramebuffer();this.copyTextureToTexture=function(B,re,we=null,Ae=null,oe=0,Qe=null){B.isTexture!==!0&&(Ro("WebGLRenderer: copyTextureToTexture function signature has changed."),Ae=arguments[0]||null,B=arguments[1],re=arguments[2],Qe=arguments[3]||0,we=null),Qe===null&&(oe!==0?(Ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Qe=oe,oe=0):Qe=0);let ot,rt,ht,vt,Et,Fe,Ut,Xt,yn;const dn=B.isCompressedTexture?B.mipmaps[Qe]:B.image;if(we!==null)ot=we.max.x-we.min.x,rt=we.max.y-we.min.y,ht=we.isBox3?we.max.z-we.min.z:1,vt=we.min.x,Et=we.min.y,Fe=we.isBox3?we.min.z:0;else{const dt=Math.pow(2,-oe);ot=Math.floor(dn.width*dt),rt=Math.floor(dn.height*dt),B.isDataArrayTexture?ht=dn.depth:B.isData3DTexture?ht=Math.floor(dn.depth*dt):ht=1,vt=0,Et=0,Fe=0}Ae!==null?(Ut=Ae.x,Xt=Ae.y,yn=Ae.z):(Ut=0,Xt=0,yn=0);const Ft=He.convert(re.format),yt=He.convert(re.type);let nn;re.isData3DTexture?(U.setTexture3D(re,0),nn=V.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(U.setTexture2DArray(re,0),nn=V.TEXTURE_2D_ARRAY):(U.setTexture2D(re,0),nn=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,re.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,re.unpackAlignment);const kt=V.getParameter(V.UNPACK_ROW_LENGTH),jn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Vn=V.getParameter(V.UNPACK_SKIP_PIXELS),ge=V.getParameter(V.UNPACK_SKIP_ROWS),ke=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,dn.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,dn.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,vt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Et),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Fe);const st=B.isDataArrayTexture||B.isData3DTexture,at=re.isDataArrayTexture||re.isData3DTexture;if(B.isDepthTexture){const dt=se.get(B),Mt=se.get(re),wt=se.get(dt.__renderTarget),Zt=se.get(Mt.__renderTarget);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,wt.__webglFramebuffer),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let _n=0;_n<ht;_n++)st&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.get(B).__webglTexture,oe,Fe+_n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.get(re).__webglTexture,Qe,yn+_n)),V.blitFramebuffer(vt,Et,ot,rt,Ut,Xt,ot,rt,V.DEPTH_BUFFER_BIT,V.NEAREST);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(oe!==0||B.isRenderTargetTexture||se.has(B)){const dt=se.get(B),Mt=se.get(re);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,$i),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ls);for(let wt=0;wt<ht;wt++)st?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dt.__webglTexture,oe,Fe+wt):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dt.__webglTexture,oe),at?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Mt.__webglTexture,Qe,yn+wt):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mt.__webglTexture,Qe),oe!==0?V.blitFramebuffer(vt,Et,ot,rt,Ut,Xt,ot,rt,V.COLOR_BUFFER_BIT,V.NEAREST):at?V.copyTexSubImage3D(nn,Qe,Ut,Xt,yn+wt,vt,Et,ot,rt):V.copyTexSubImage2D(nn,Qe,Ut,Xt,vt,Et,ot,rt);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else at?B.isDataTexture||B.isData3DTexture?V.texSubImage3D(nn,Qe,Ut,Xt,yn,ot,rt,ht,Ft,yt,dn.data):re.isCompressedArrayTexture?V.compressedTexSubImage3D(nn,Qe,Ut,Xt,yn,ot,rt,ht,Ft,dn.data):V.texSubImage3D(nn,Qe,Ut,Xt,yn,ot,rt,ht,Ft,yt,dn):B.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Qe,Ut,Xt,ot,rt,Ft,yt,dn.data):B.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Qe,Ut,Xt,dn.width,dn.height,Ft,dn.data):V.texSubImage2D(V.TEXTURE_2D,Qe,Ut,Xt,ot,rt,Ft,yt,dn);V.pixelStorei(V.UNPACK_ROW_LENGTH,kt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,jn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Vn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ge),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ke),Qe===0&&re.generateMipmaps&&V.generateMipmap(nn),Ee.unbindTexture()},this.copyTextureToTexture3D=function(B,re,we=null,Ae=null,oe=0){return B.isTexture!==!0&&(Ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),we=arguments[0]||null,Ae=arguments[1]||null,B=arguments[2],re=arguments[3],oe=arguments[4]||0),Ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,re,we,Ae,oe)},this.initRenderTarget=function(B){se.get(B).__webglFramebuffer===void 0&&U.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?U.setTextureCube(B,0):B.isData3DTexture?U.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?U.setTexture2DArray(B,0):U.setTexture2D(B,0),Ee.unbindTexture()},this.resetState=function(){S=0,T=0,I=null,Ee.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $s}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qt._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=g=>{let p;const E=b=>{const v=b.context;if(p||v.state==="closed"||!v.createScriptProcessor)return;const P=v.createScriptProcessor(2048,2,2);P.onaudioprocess=({inputBuffer:S})=>{const T=S.getChannelData(0),I=S.getChannelData(1),C=new Float32Array(T.length*2);for(let R=0;R<T.length;++R)C[2*R]=T[R],C[2*R+1]=I[R];g(S.sampleRate,C.buffer)},b.connect(P),c.call(P,v.destination),p=()=>{P.onaudioprocess=null,b.disconnect(P),P.disconnect()}};o=E;for(const b of r)E(b);return()=>{o===E&&(o=void 0),p?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:g,disconnect:p}=a;a.connect=function(E,...b){const v=this.context;if(E!==v.destination)return g.call(this,E,...b);let P=i.get(v);if(!P){try{P=v.createGain(),P.gain.value=n(),g.call(P,E)}catch{return g.call(this,E,...b)}i.set(v,P),r.add(P),o?.(P)}return g.call(this,P,...b),E},a.disconnect=function(...E){const b=i.get(this.context);if(!b||E[0]!==this.context.destination)return p.apply(this,E);try{p.call(this,b,...E.slice(1))}catch(v){if(v.name!=="InvalidAccessError")throw v;return p.apply(this,E)}try{return p.apply(this,E)}catch(v){if(v.name!=="InvalidAccessError")throw v}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let h;if(l){let E=function(P){let S=u.get(P);return S||(S={volume:g.get.call(P),muted:p.get.call(P)},u.set(P,S),f.add(new WeakRef(P))),S},b=function(P){const S=E(P),T=n(),I=S.volume*T,C=S.muted||T===0;g.get.call(P)!==I&&g.set.call(P,I),p.get.call(P)!==C&&p.set.call(P,C)};var x=E,M=b;const g=Object.getOwnPropertyDescriptor(l,"volume"),p=Object.getOwnPropertyDescriptor(l,"muted");for(const[P,S]of[["volume",g],["muted",p]])Object.defineProperty(l,P,{...S,set(T){const I=E(this);S.set.call(this,T),I[P]=S.get.call(this),b(this)}});const v=l.play;l.play=function(...P){return b(this),v.apply(this,P)},h=()=>{for(const P of document.querySelectorAll("audio, video"))E(P);for(const P of f){const S=P.deref();S?b(S):f.delete(P)}}}const m=()=>{for(const g of r)g.context.state==="closed"?r.delete(g):g.gain.value=n();h?.()};s.__summerSetBoardSilent=g=>{t!==g&&(t=g,m())},s.__summerSetGameAudio=(g,p)=>(e.muted=!!g,e.volume=Number.isFinite(p)?Math.max(0,Math.min(1,p)):1,s.__summerGameAudioState={...e},m(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function Ub(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function Fb(s){return Ub(s)}const Yu=.28,wo=4,qp=(s,e)=>s+65536*e;function kb(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function zb(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(E,b,v)=>Math.max(0,Math.min(r-1,Math.floor((E-b)*r/Math.max(v-b,1e-5)))),l=E=>c(E,n.x,i.x),u=E=>c(E,n.z,i.z),f=new Pi;function h(E){f.a.fromBufferAttribute(e,t?t.getX(E):E),f.b.fromBufferAttribute(e,t?t.getX(E+1):E+1),f.c.fromBufferAttribute(e,t?t.getX(E+2):E+2)}const{start:m,count:x}=s.drawRange,M=Math.min(t?.count??e.count,m+x);for(let E=m;E+2<M;E+=3){h(E);const{a:b,b:v,c:P}=f,S=l(Math.min(b.x,v.x,P.x)),T=l(Math.max(b.x,v.x,P.x)),I=u(Math.min(b.z,v.z,P.z)),C=u(Math.max(b.z,v.z,P.z));if((T-S+1)*(C-I+1)>64)a.push(E);else for(let R=S;R<=T;R++)for(let z=I;z<=C;z++)o[R+z*r].push(E)}const g=new Bn,p=new bt;return(E,b)=>{g.copy(E).applyMatrix4(p.copy(b).invert());function v(T){return h(T),f.a.applyMatrix4(b),f.b.applyMatrix4(b),f.c.applyMatrix4(b),E.intersectsTriangle(f)}const P=l(g.max.x),S=u(g.max.z);for(let T=l(g.min.x);T<=P;T++)for(let I=u(g.min.z);I<=S;I++)if(o[T+I*r].some(v))return!0;return a.some(v)}}function lm(s,e){const t=new Map,n=[],i=[],r=new O,o=new O,a=new bt,c=new Bn,l=new WeakMap;let u=0,f=-1/0;function h(g,p,E,b,v,P){g.getCenter(r).applyMatrix4(p),g.getSize(o).multiplyScalar(.5);const S=p.elements,T=Math.abs(S[1])*o.x+Math.abs(S[5])*o.y+Math.abs(S[9])*o.z;if(T<.025&&P?.userData.collision!==!0||!Number.isFinite(T+r.x+r.y+r.z))return;const I=n[u]??={};I.x=r.x,I.z=r.z,I.bottom=r.y-T,I.top=r.y+T,I.playerOnly=v;const C=Math.hypot(S[0],S[2]),R=I.u=C>1e-5?S[0]/C:1,z=I.v=C>1e-5?S[2]/C:0,N=(de,Ie)=>Math.abs(de*S[0]+Ie*S[2])*o.x+Math.abs(de*S[4]+Ie*S[6])*o.y+Math.abs(de*S[8]+Ie*S[10])*o.z;if(I.width=N(R,z),I.depth=N(-z,R),!Number.isFinite(I.width+I.depth)||Math.max(I.width,I.depth)<.035)return;I.round=b||E&&Math.abs(I.width-I.depth)<.12*Math.max(I.width,I.depth),b&&(I.width=Math.min(T*.36,Math.max(I.width,I.depth)));const F=Math.abs(S[1])+Math.abs(S[9])>1e-4,H=P&&!E&&P.geometry.type!=="BoxGeometry";P&&(F||H&&Math.max(I.width,I.depth)>.65)&&(I.geometry=P.geometry,(I.matrix??=new bt).copy(p)),u++;const q=(I.round?I.width:Math.abs(R)*I.width+Math.abs(z)*I.depth)+Yu,X=(I.round?I.width:Math.abs(z)*I.width+Math.abs(R)*I.depth)+Yu,K=Math.floor((I.x-q)/wo),j=Math.floor((I.x+q)/wo),ae=Math.floor((I.z-X)/wo),he=Math.floor((I.z+X)/wo);if(!Number.isSafeInteger(K)||!Number.isSafeInteger(ae)||!Number.isSafeInteger(j)||!Number.isSafeInteger(he)||(j-K+1)*(he-ae+1)>64){i.push(I);return}for(let de=K;de<=j;de++)for(let Ie=ae;Ie<=he;Ie++){const Be=qp(de,Ie),ue=t.get(Be);ue?ue.push(I):t.set(Be,[I])}}function m(g,p){const E=g.geometry;if(!E.attributes.position||!E.drawRange.count)return;if(g.userData.collision!==!0){const v=P=>P.visible&&P.opacity>.05&&(!P.transparent||P.depthWrite||P.opacity>.8);if(Array.isArray(g.material)?!g.material.some(v):!v(g.material))return}if(E.boundingBox||E.computeBoundingBox(),!E.boundingBox||E.boundingBox.isEmpty())return;const b=E.type==="SphereGeometry"||E.type==="CylinderGeometry"||E.type==="CapsuleGeometry";if(g instanceof Xi)for(let v=0;v<g.count;v++)g.getMatrixAt(v,a),h(E.boundingBox,a.premultiply(g.matrixWorld),b,!1,p,g);else if(g instanceof nc){const v=g.skeleton?.bones[0],P=g.skeleton?.boneInverses[0];v&&P&&g.bindMode===df?(v.updateWorldMatrix(!0,!1),a.multiplyMatrices(v.matrixWorld,P).multiply(g.bindMatrix)):a.copy(g.matrixWorld),h(E.boundingBox,a,!0,!0,p)}else h(E.boundingBox,g.matrixWorld,b,!1,p,g)}function x(g,p){if(!(!g.visible||g.userData.collision===!1||g.userData.decoration===!0)){g instanceof lt&&m(g,p);for(const E of g.children)x(E,p)}}function M(g){f=g;for(const[p,E]of t)E.length?E.length=0:t.delete(p);for(let p=0;p<u;p++)n[p].geometry=void 0;i.length=u=0;for(const{node:p,playerOnly:E}of e)p.parent!==s||!p.visible||(p.updateWorldMatrix(!0,!0),x(p,E))}return(g,p,E,b,v,P)=>{if(!e.length)return!1;f!==g&&M(g);function S(T){if(!P&&T.playerOnly||b+.06>=T.top||b+v+.13<=T.bottom||kb(T,p,E)>=Yu)return!1;if(T.geometry&&T.matrix){const C=T.geometry;let R=l.get(C);return R||(R=zb(C),l.set(C,R)),c.min.set(p-.24,b+.06,E-.24),c.max.set(p+.24,b+v+.13,E+.24),R(c,T.matrix)}return!0}return!!t.get(qp(Math.floor(p/wo),Math.floor(E/wo)))?.some(S)||i.some(S)}}function Ob(){const s=document.querySelector("#app"),e=new Nb({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new H0,i=new Kn(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>Tt.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:lm(n,[]),blocks(a,c,l,u){if(Tt.collisions(a,c,l,u))return!0;for(const[f,h]of Tt.parts)if(!Rh.has(f)&&h.value.blocks?.(a,c,l,u))return!0;return Tt.solids(Tt.time,a,c,l??Tt.ground(a,c),u??1.62,l===void 0?void 0:Tt.player?.position)}}}const Tt=Ob(),Rh=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),Bb=new Set(["boat","rowing","rowingChallenge"]);function Yp(s,e){return Rh.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof et||t instanceof lt))}function jp(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===Tt.scene&&n.removeFromParent()}function Hb(){const s=new Map,e=[];let t=!1;const n=new Set(Tt.scene.children),{ground:i,collisions:r,time:o}=Tt,{background:a,fog:c,environment:l}=Tt.scene,u=Tt.player?.snapshot(),{enabled:f,type:h,autoUpdate:m,needsUpdate:x}=Tt.renderer.shadowMap,M=Tt.camera.clone(),g=Tt.canvas.parentElement,p=new Set(Array.from(g.children));queueMicrotask(()=>{if(!t){for(const[P,S]of[...s].reverse())Tt.parts.get(P)!==S&&jp(S,P);Object.assign(Tt,{ground:i,collisions:r,time:o}),Object.assign(Tt.scene,{background:a,fog:c,environment:l}),Object.assign(Tt.renderer.shadowMap,{enabled:f,type:h,autoUpdate:m,needsUpdate:x}),u&&Tt.player?.restore(u),Tt.camera.copy(M,!1);for(const P of[...Tt.scene.children])n.has(P)||P.removeFromParent();for(const P of Array.from(g.children))p.has(P)||P.remove()}});function E(P,S,...T){if(s.has(P))throw new Error("Duplicate part: "+P);const I=Tt.parts.get(P),C=I?.create===S&&I.args.length===T.length&&T.every((N,F)=>Object.is(N,I.args[F])),R=Tt.scene.children.length,z=C?I:{create:S,args:T,value:S(...T),nodes:Tt.scene.children.slice(R)};if(!C){const N=Yp(P,z);for(const F of N)F.userData.summerPart=P;Tt.bridge&&e.push(...N)}return s.set(P,z),z.value}function b(P,S,T,I){for(const[F,H]of s){const q=Tt.parts.get(F);if(!q||q===H||F==="player")continue;const X=q.value,K=H.value;X.snapshot&&K.restore&&K.restore(X.snapshot())}P&&Tt.player!==P&&(u?P.restore(u):Tt.nativeCapture&&P.restore({...P.snapshot(),nativeCapture:!0}));const C=s.get("game"),R=C&&C!==Tt.parts.get("game")?1/60:0;Tt.bridge&&I?.(R,Tt.bridge.getMode()==="play");const z=[];for(const[F,H]of s){if(Rh.has(F)||Bb.has(F)||H.value.blocks||H.value.collision===!1)continue;const q=H.args.includes(Tt.blocks);for(const X of H.nodes)z.push({node:X,playerOnly:q})}const N=lm(Tt.scene,z);t=!0;for(const[F,H]of[...Tt.parts].reverse())s.get(F)!==H&&jp(H,F,!!P);Tt.player=P,Tt.parts=s,Tt.solids=N,Tt.build=T,Tt.renderer.shadowMap.needsUpdate=!0,Object.assign(Tt.options,S),Tt.bridge?Tt.bridge.refreshSceneTree():Tt.bridge=Fb(Tt.options);for(const F of e)F.parent&&T(F);return n.size,cancelAnimationFrame(Tt.frame),Tt.bridge}function v(P){for(const S of P){const T=S.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[I,C]of Tt.parts){if(I.toLowerCase().replace(/s$/,"")!==T)continue;const R=Yp(I,C)[0];if(R)return R}}}return{view:Tt,part:E,commit:b,subject:v,current:()=>Tt.parts===s}}function Vb(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new an;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0;const f=[];for(let h=0;h<s.length;++h){const m=s[h].index;for(let x=0;x<m.count;++x)f.push(m.getX(x)+u);u+=s[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=$p(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const m=[];for(let M=0;M<o[u].length;++M)m.push(o[u][M][h]);const x=$p(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function $p(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new vn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,m=u.count;h<m;h++)for(let x=0;x<t;x++){const M=u.getComponent(h,x);a.setComponent(h+f,x,M)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Kp(s,e){if(e===Ng)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Vf||e===C0){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Vf)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class um extends ea{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yb(t)}),this.register(function(t){return new jb(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new sM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new Kb(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new qb(t)}),this.register(function(t){return new eM(t)}),this.register(function(t){return new $b(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new Wb(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new aM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Xa.extractUrlBase(e);o=Xa.resolveURL(l,this.path)}else o=Xa.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new nm(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===fm){try{o[Gt.KHR_BINARY_GLTF]=new cM(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new bM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Gt.KHR_MATERIALS_UNLIT:o[f]=new Xb;break;case Gt.KHR_DRACO_MESH_COMPRESSION:o[f]=new lM(r,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:o[f]=new uM;break;case Gt.KHR_MESH_QUANTIZATION:o[f]=new fM;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Gb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Wb{constructor(e){this.parser=e,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new xt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],mi);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new wr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new im(u),l.distance=f;break;case"spot":l=new Ux(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ys(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Xb{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Cn}extendParams(e,t,n){const i=[];e.color=new xt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],mi),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Rn))}return Promise.all(i)}}class qb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Yb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(a,a)}return Promise.all(r)}}class jb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cs}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class $b{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Kb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new xt(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],mi)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Rn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Zb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Jb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new xt().setRGB(a[0],a[1],a[2],mi),Promise.all(r)}}class Qb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cs}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class eM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new xt().setRGB(a[0],a[1],a[2],mi),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Rn)),Promise.all(r)}}class tM{constructor(e){this.parser=e,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class nM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class iM{constructor(e){this.parser=e,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class sM{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class rM{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class oM{constructor(e){this.name=Gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){const m=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(m),u,f,h,i.mode,i.filter),m})})}else return null}}class aM{constructor(e){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Oi.TRIANGLES&&l.mode!==Oi.TRIANGLE_STRIP&&l.mode!==Oi.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,m=[];for(const x of f){const M=new bt,g=new O,p=new As,E=new O(1,1,1),b=new Xi(x.geometry,x.material,h);for(let v=0;v<h;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&E.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,M.compose(g,p,E));for(const v in c)if(v==="_COLOR_0"){const P=c[v];b.instanceColor=new Wf(P.array,P.itemSize,P.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);hn.prototype.copy.call(b,x),this.parser.assignFinalMaterial(b),m.push(b)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}}const fm="glTF",Ca=12,Zp={JSON:1313821514,BIN:5130562};class cM{constructor(e){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ca,r=new DataView(e,Ca);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Zp.JSON){const l=new Uint8Array(e,Ca+o,a);this.content=n.decode(l)}else if(c===Zp.BIN){const l=Ca+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class lM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=Zf[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=Zf[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],m=ko[h.componentType];l[f]=m.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(m){for(const x in m.attributes){const M=m.attributes[x],g=c[x];g!==void 0&&(M.normalized=g)}f(m)},a,l,mi,h)})})}}class uM{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class fM{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}}class hm extends oc{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,m=h*f,x=e*l,M=x-l,g=-2*m+3*h,p=m-h,E=1-g,b=p-h+f;for(let v=0;v!==a;v++){const P=o[M+v+a],S=o[M+v+c]*u,T=o[x+v+a],I=o[x+v]*u;r[v]=E*P+b*S+g*T+p*I}return r}}const hM=new As;class dM extends hm{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return hM.fromArray(r).normalize().toArray(r),r}}const Oi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ko={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jp={9728:pi,9729:bi,9984:y0,9985:pl,9986:ka,9987:js},Qp={33071:vr,33648:Sl,10497:Es},ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pM={CUBICSPLINE:void 0,LINEAR:$a,STEP:ja},$u={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Xn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ss})),s.DefaultMaterial}function Dr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ys(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function xM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vM(s){let e;const t=s.extensions&&s.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ku(t.attributes):e=s.indices+":"+Ku(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ku(s.targets[n]);return e}function Ku(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Jf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const _M=new bt;class bM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Gb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Mh(this.options.manager):this.textureLoader=new Ox(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Dr(r,a,i),Ys(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Xa.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ju[i.type],a=ko[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new vn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=ju[i.type],l=ko[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0;let M,g;if(m&&m!==f){const p=Math.floor(h/m),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(E);b||(M=new l(a,p*m,i.count*m/u),b=new hh(M,m/u),t.cache.add(E,b)),g=new Gr(b,c,h%m/u,x)}else a===null?M=new l(i.count*c):M=new l(a,h,i.count*c),g=new vn(M,c,x);if(i.sparse!==void 0){const p=ju.SCALAR,E=ko[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,P=new E(o[1],b,i.sparse.count*p),S=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new vn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,I=P.length;T<I;T++){const C=P[T];if(g.setX(C,S[T*c]),c>=2&&g.setY(C,S[T*c+1]),c>=3&&g.setZ(C,S[T*c+2]),c>=4&&g.setW(C,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Jp[h.magFilter]||bi,u.minFilter=Jp[h.minFilter]||js,u.wrapS=Qp[h.wrapS]||Es,u.wrapT=Qp[h.wrapT]||Es,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pi&&u.minFilter!==bi,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,m){let x=h;t.isImageBitmapLoader===!0&&(x=function(M){const g=new Ln(M);g.needsUpdate=!0,h(g)}),t.load(Xa.resolveURL(f,r.path),x,void 0,m)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Ys(f,o),f.userData.mimeType=o.mimeType||yM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Gt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new X0,Gi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Il,Gi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Xn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Gt.KHR_MATERIALS_UNLIT]){const f=i[Gt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new xt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],mi),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Rn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ci);const u=r.alphaMode||$u.OPAQUE;if(u===$u.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===$u.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Cn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Cn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Cn){const f=r.emissiveFactor;a.emissive=new xt().setRGB(f[0],f[1],f[2],mi)}return r.emissiveTexture!==void 0&&o!==Cn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rn)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),Ys(f,r),t.associations.set(f,{materials:e}),r.extensions&&Dr(i,f,r),f})}createUniqueName(e){const t=fn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return e0(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=vM(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=e0(new an,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?mM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let m=0,x=u.length;m<x;m++){const M=u[m],g=o[m];let p;const E=l[m];if(g.mode===Oi.TRIANGLES||g.mode===Oi.TRIANGLE_STRIP||g.mode===Oi.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new nc(M,E):new lt(M,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Oi.TRIANGLE_STRIP?p.geometry=Kp(p.geometry,C0):g.mode===Oi.TRIANGLE_FAN&&(p.geometry=Kp(p.geometry,Vf));else if(g.mode===Oi.LINES)p=new gh(M,E);else if(g.mode===Oi.LINE_STRIP)p=new mh(M,E);else if(g.mode===Oi.LINE_LOOP)p=new B1(M,E);else if(g.mode===Oi.POINTS)p=new xh(M,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&xM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ys(p,r),g.extensions&&Dr(i,p,g),t.assignFinalMaterial(p),f.push(p)}for(let m=0,x=f.length;m<x;m++)t.associations.set(f[m],{meshes:e,primitives:m});if(f.length===1)return r.extensions&&Dr(i,f[0],r),f[0];const h=new et;r.extensions&&Dr(i,h,r),t.associations.set(h,{meshes:e});for(let m=0,x=f.length;m<x;m++)h.add(f[m]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kn(oi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Sh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ys(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new bt;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ph(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){const m=i.channels[f],x=i.samplers[m.sampler],M=m.target,g=M.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,E=i.parameters!==void 0?i.parameters[x.output]:x.output;M.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",E)),l.push(x),u.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],m=f[1],x=f[2],M=f[3],g=f[4],p=[];for(let E=0,b=h.length;E<b;E++){const v=h[E],P=m[E],S=x[E],T=M[E],I=g[E];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const C=n._createAnimationTracks(v,P,S,T,I);if(C)for(let R=0;R<C.length;R++)p.push(C[R])}return new Ax(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(h,_M)});for(let m=0,x=f.length;m<x;m++)u.add(f[m]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new W0:l.length>1?u=new et:l.length===1?u=l[0]:u=new hn,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Ys(u,r),r.extensions&&Dr(n,u,r),r.matrix!==void 0){const f=new bt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new et;n.name&&(r.name=i.createUniqueName(n.name)),Ys(r,n),n.extensions&&Dr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,m]of i.associations)(h instanceof Gi||h instanceof Ln)&&f.set(h,m);return u.traverse(h=>{const m=i.associations.get(h);m!=null&&f.set(h,m)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];hr[r.path]===hr.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(hr[r.path]){case hr.weights:l=qo;break;case hr.rotation:l=Yo;break;case hr.position:case hr.scale:l=jo;break;default:switch(n.itemSize){case 1:l=qo;break;case 2:case 3:default:l=jo;break}break}const u=i.interpolation!==void 0?pM[i.interpolation]:$a,f=this._getArrayFromAccessor(n);for(let h=0,m=c.length;h<m;h++){const x=new l(c[h]+"."+hr[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Jf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Yo?dM:hm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function MM(s,e,t){const n=e.attributes,i=new Bn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){const u=Jf(ko[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],m=h.min,x=h.max;if(m!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),h.normalized){const M=Jf(ko[h.componentType]);c.multiplyScalar(M)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new as;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function e0(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Zf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Qt.workingColorSpace!==mi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qt.workingColorSpace}" not supported.`),Ys(s,e),MM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?gM(s,e.targets,t):s})}const ns=Math.PI*2,Jt=(s,e,t)=>Math.min(t,Math.max(e,s)),ys=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),ut=(s,e)=>s+Math.random()*(e-s);function So(s,e,t){let n=(e-s+Math.PI)%ns;return n<0&&(n+=ns),n-=Math.PI,s+n*t}function t0(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function Pa(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const _s=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],n0=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],wM=()=>{let s=Math.random();for(const e of n0)if(s-=e.weight,s<=0)return e;return n0[0]},Zu="untitled-farm-save-v1",La=[1,2,4,8],SM=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(d,w)=>{const A=document.createElement(d);return A.className=w,n.appendChild(A),A};let f=540,h=!1;const m=u("div","farm-wallet"),x=document.createElement("div");x.className="farm-coin",x.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,m.appendChild(x);const M=x.querySelector(".v"),g=document.createElement("div");g.className="farm-chip farm-lvl",g.textContent="🛖 Choza · nivel 1",m.appendChild(g);const p=u("div","farm-status"),E=document.createElement("div");E.className="farm-chip farm-clock";const b=h?"🌧️":"☀️";E.innerHTML=`<span class="clock-v">${b} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,p.appendChild(E);const v=E.querySelector(".clock-v"),P=document.createElement("div");P.className="farm-chip farm-pantry",p.appendChild(P);const S=document.createElement("div");S.className="farm-tools",p.appendChild(S);const T=(d,w,A)=>{const G=document.createElement("button");return G.type="button",G.className="farm-tool",G.textContent=d,G.title=w,G.addEventListener("pointerdown",te=>te.preventDefault()),G.addEventListener("click",()=>{to(),A()}),S.appendChild(G),G},I=T("⏸️","Pausar (P)",()=>cd(!Us)),C=T("⏩ 1x","Velocidad del tiempo (T)",()=>ld()),R=T("🎵","Sonido ambiente (M)",()=>ud());T("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){nd=!0;try{localStorage.removeItem(Zu)}catch{}location.reload()}});const z=u("div","farm-chip farm-goal"),N=u("div","farm-toast"),F=u("div","farm-paused");F.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const H=u("div","farm-intro");H.innerHTML=`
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
    </div>`;const q=H.querySelector("#farm-intro-btn"),X=u("div","farm-seeds"),K=u("div","farm-hint");K.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla/cargar <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const j=u("div","farm-prompt"),ae=u("div","farm-water");ae.style.cssText='position:absolute;top:14px;right:14px;padding:8px 12px;border-radius:999px;background:rgba(255,250,235,.94);color:#2f6f93;font:800 14px/1 "Trebuchet MS",system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.12);pointer-events:none;z-index:6',n.appendChild(ae);const he=[];_s.forEach((d,w)=>{const A=document.createElement("button");A.type="button",A.className="farm-seed",A.innerHTML=`<span class="key">${w+1}</span><span class="ico">${d.icon}</span><span class="nm">${d.name}</span><span class="pr"><b>${d.cost} ${l}</b> → +${d.sell-d.cost}</span>`,A.addEventListener("pointerdown",G=>G.preventDefault()),A.addEventListener("click",()=>{Ns=w,Tc(),to()}),X.appendChild(A),he.push(A)});const de=d=>{const w=document.createElement("div");return w.className="farm-bubble",w.textContent=d,n.appendChild(w),w},Ie=de("⬆️"),Be=(d,w,A,G=1,te=1)=>{const Q=document.createElement("canvas");Q.width=d,Q.height=w,A(Q.getContext("2d"));const ye=new _l(Q);return ye.colorSpace=Rn,ye.wrapS=ye.wrapT=Es,ye.repeat.set(G,te),ye.anisotropy=4,ye},ue=Be(256,256,d=>{d.fillStyle="#7fca57",d.fillRect(0,0,256,256);for(let G=0;G<8;G+=2)d.fillStyle="rgba(255,255,255,0.04)",d.fillRect(0,G*32,256,32);for(let G=1;G<8;G+=2)d.fillStyle="rgba(20,80,20,0.03)",d.fillRect(0,G*32,256,32);const w=Pa(7),A=["#73be4a","#8ed862","#7fca57","#9be06f","#6db445","#86d05a"];for(let G=0;G<1400;G++)d.fillStyle=A[Math.floor(w()*A.length)],d.globalAlpha=.22+w()*.28,d.fillRect(w()*256,w()*256,1.5+w()*2.5,2+w()*4);d.globalAlpha=1},15,12),be=Be(128,128,d=>{d.fillStyle="#7c4e2d",d.fillRect(0,0,128,128);const w=Pa(21);for(let A=0;A<4;A++){const G=A*32;d.fillStyle="#61391f",d.fillRect(0,G+20,128,7),d.fillStyle="rgba(255,220,170,0.16)",d.fillRect(0,G+4,128,5)}for(let A=0;A<260;A++)d.fillStyle=w()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",d.fillRect(w()*128,w()*128,2,2)}),ee=(d,w,A,G,te)=>Be(128,128,Q=>{Q.fillStyle=d,Q.fillRect(0,0,128,128);for(let ye=0;ye<4;ye++){const Le=ye*32;Q.fillStyle=A,Q.fillRect(0,Le+1,128,4),Q.fillStyle=w,Q.fillRect(0,Le+27,128,5);for(let Ue=-1;Ue<5;Ue++){const Ve=Ue*32+(ye%2?16:0);Q.fillStyle=w,Q.fillRect(Ve,Le,3,32),Q.fillStyle="rgba(0,0,0,0.10)",Q.fillRect(Ve+3,Le+1,5,30)}}},G,te),ie=(()=>{const d=document.createElement("canvas");d.width=256,d.height=96;const w=d.getContext("2d");w.fillStyle="#f9e9c4",w.fillRect(0,0,256,96),w.strokeStyle="#9a6634",w.lineWidth=10,w.strokeRect(5,5,246,86),w.fillStyle="#6b3f1c",w.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',w.textAlign="center",w.textBaseline="middle",w.fillText("Mi Granja",128,52);const A=new _l(d);return A.colorSpace=Rn,A})(),y={box:new Js(1,1,1),sph:new Xr(1,16,12),puff:new bh(1,1),cone:new Dl(1,1,12),cyl:new Wi(1,1,1,14),plane:new Zs(1,1),quad:new Zs(1,1).rotateX(-Math.PI/2),ring:new rc(.46,.6,28)},ze=new Map,L=(d,w={})=>{const A=`${d}|${w.rough??.85}|${w.metal??0}|${w.emissive??""}|${w.ei??1}|${w.flat?1:0}|${w.map?.uuid??""}|${w.opacity??1}`;let G=ze.get(A);return G||(G=new Xn({color:d,roughness:w.rough??.85,metalness:w.metal??0,flatShading:!!w.flat,map:w.map??null}),w.emissive!==void 0&&(G.emissive=new xt(w.emissive),G.emissiveIntensity=w.ei??1),w.opacity!==void 0&&(G.transparent=!0,G.opacity=w.opacity),ze.set(A,G)),G},Xe=new Map,me=(d,w=1)=>{const A=d+"|"+w;let G=Xe.get(A);return G||(G=new Cn({color:d,transparent:w<1,opacity:w}),Xe.set(A,G)),G},_=(d,w,A,G,te,Q,ye=1,Le=1,Ue=1,Ve={})=>{const Pe=new lt(w,A);return Pe.position.set(G,te,Q),Pe.scale.set(ye,Le,Ue),Ve.r&&Pe.rotation.set(Ve.r[0],Ve.r[1],Ve.r[2]),Pe.castShadow=Ve.s!==!1,Pe.receiveShadow=!!Ve.rec,d.add(Pe),Pe},V=Be(1,256,d=>{const w=d.createLinearGradient(0,0,0,256);w.addColorStop(0,"#7ec8f2"),w.addColorStop(.45,"#bfe8ff"),w.addColorStop(.78,"#eaf8ff"),w.addColorStop(1,"#f8fff0"),d.fillStyle=w,d.fillRect(0,0,1,256)});s.background=V,s.fog=new Mr(13625855,35,95);const xe=new ec(16774878,7317594,1.35);s.add(xe);const ce=new wr(16770736,2.65);ce.position.set(-16,26,12),ce.target.position.set(1,0,-.5),ce.castShadow=!0,ce.shadow.mapSize.set(2048,2048),ce.shadow.camera.left=-26,ce.shadow.camera.right=26,ce.shadow.camera.top=24,ce.shadow.camera.bottom=-24,ce.shadow.camera.near=6,ce.shadow.camera.far=75,ce.shadow.bias=-5e-4,ce.shadow.normalBias=.02,s.add(ce,ce.target);const Ne=new wr(14217215,.55);Ne.position.set(18,14,-10),s.add(Ne);const Ee=new wr(16767144,.25);Ee.position.set(-10,10,-18),s.add(Ee),_(s,y.plane,L(16777215,{map:ue,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Ze=[L(9161067,{flat:!0,rough:1}),L(8241248,{flat:!0,rough:1}),L(9752692,{flat:!0,rough:1})];_(s,y.sph,Ze[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),_(s,y.sph,Ze[1],-8,-1,-17.5,11,4.6,6,{s:!1}),_(s,y.sph,Ze[2],20,-.8,-17,9,3.6,5,{s:!1}),_(s,y.sph,Ze[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),_(s,y.sph,Ze[2],-1,-.7,-20,14,3.6,6,{s:!1});const se=L(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),U=[],D=(d,w,A,G,te)=>{const Q=new et;Q.position.set(d,w,A),s.add(Q),_(Q,y.sph,se,0,0,0,1.8*G,.7*G,1.1*G,{s:!1}),_(Q,y.sph,se,-1.2*G,-.05*G,.2*G,1.2*G,.55*G,.9*G,{s:!1}),_(Q,y.sph,se,1.25*G,-.05*G,-.1*G,1.3*G,.58*G,.95*G,{s:!1}),_(Q,y.sph,se,.3*G,.22*G,-.1*G,1*G,.5*G,.8*G,{s:!1}),U.push({g:Q,baseX:d,sp:te,phase:Math.random()*Math.PI*2})};D(-18,14,-28,1.2,.08),D(-2,15.5,-34,1.6,.05),D(16,13.5,-30,1.1,.07),D(28,16,-36,1.8,.04),D(-32,15,-35,1.4,.045);const Z=L(13480579,{rough:1,flat:!0}),pe=L(14205583,{rough:1,flat:!0});_(s,y.box,Z,-6.2,.014,-1.4,1.8,.03,3.4,{s:!1,rec:!0}),_(s,y.box,pe,-4.3,.014,.3,2.2,.03,1.2,{s:!1,rec:!0,r:[0,-.25,0]}),_(s,y.box,Z,-2.2,.014,1.1,2.4,.03,1.2,{s:!1,rec:!0,r:[0,-.12,0]}),_(s,y.box,pe,.2,.014,1.7,2.2,.03,1.1,{s:!1,rec:!0,r:[0,.08,0]});const Ce=L(14275270,{rough:1,flat:!0});for(let d=0;d<5;d++)_(s,y.cyl,Ce,-4.6-d*.55,.03,1.1+d*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,d*.5,0]});const Me=[],qe=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],Ye=.3;let fe=!1;const We={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},$=(d,w)=>{if(fe){const A=d-60,G=w-60;return!!(A<-2.75||A>2.75||G<-2.2||G>2.35||We.bed&&A>-2.8&&A<-1&&G>-2.5&&G<-.2||We.table&&Math.hypot(A-.2,G-.1)<.85||We.kitchen&&A>-3&&A<-1.4&&G>.9&&G<1.8||A>1.45&&A<2.8&&G>-2.3&&G<-1.2)}if(d<-14.5||d>16.5||w<-11.5||w>11.5)return!0;for(const A of qe)if(d>A.x1-Ye&&d<A.x2+Ye&&w>A.z1-Ye&&w<A.z2+Ye)return!0;for(const A of Me){const G=d-A.x,te=w-A.z,Q=A.r+Ye;if(G*G+te*te<Q*Q)return!0}if(d>6.1&&d<12.9&&w>-3.6&&w<4.3){const A=d>6.78&&d<12.22&&w>-2.98&&w<3.62,G=d>8.7&&d<10.5&&w>3.25;if(!A&&!G)return!0}for(const A of Mi)if(!(!A.built||A.id===0)&&d>A.x1&&d<A.x2&&w>A.z1&&w<A.z2){const G=d>A.x1+.68&&d<A.x2-.68&&w>A.z1+.68&&w<A.z2-.68,te=d>A.gateX-.75&&d<A.gateX+.75&&w>A.z2-.15;if(!G&&!te)return!0}return!1},_e=L(9067062),W=[L(5810251,{flat:!0,rough:1}),L(7060824,{flat:!0,rough:1}),L(4888132,{flat:!0,rough:1})],J=(d,w,A,G)=>{const te=new et;te.position.set(d,0,w),s.add(te),_(te,y.cyl,_e,0,.8*A,0,.17*A,1.6*A,.17*A);const Q=W[G%3],ye=W[(G+1)%3];_(te,y.puff,Q,0,2.3*A,0,1.15*A,.95*A,1.15*A),_(te,y.puff,ye,.7*A,1.9*A,.25*A,.75*A,.65*A,.75*A,{s:!1}),_(te,y.puff,Q,-.65*A,2*A,-.2*A,.72*A,.62*A,.72*A,{s:!1}),_(te,y.puff,ye,.1*A,3*A,-.15*A,.68*A,.58*A,.68*A,{s:!1})};J(-15,-12,1.6,0),J(-9.5,-13.5,1.45,1),J(-3.8,-14.2,1.7,2),J(2.6,-14.6,1.5,0),J(8.5,-13.2,1.6,1),J(14.5,-12.6,1.8,2),J(19.5,-13.4,1.5,0),J(-15.2,-7.2,1.05,1),J(-2.2,-9.4,1.1,2),J(4.3,-9,1,0),J(13.7,-8.2,1.15,1),J(15.3,-3.4,.95,2),J(-15,2,1.1,0),J(16.4,4.6,.95,1),Me.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const le=Pa(31),De=[L(14272674,{rough:1}),L(13482131,{rough:1}),L(14865328,{rough:1})],He=(d,w)=>_(s,y.cyl,De[Math.floor(le()*3)],d+(le()-.5)*.14,.045,w+(le()-.5)*.1,.42+le()*.1,.09,.38+le()*.08,{r:[0,le()*3,0],s:!1,rec:!0});for(let d=-2.95;d<5.25;d+=.74)He(-6.2,d);for(let d=-5.45;d<12.3;d+=.74)He(d,5.6);He(9.6,4.95),He(9.6,4.35);const $e=new et;$e.position.set(13.8,0,8.8),s.add($e);const Y=new lt(new _h(1,30),L(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Y.rotation.x=-Math.PI/2,Y.position.y=.03,Y.scale.set(1.85,1.25,1),Y.receiveShadow=!0,$e.add(Y);const Oe=L(12105130,{flat:!0,rough:1});for(let d=0;d<7;d++){const w=d/7*ns+.3;_($e,y.puff,d%2?Oe:L(13026232,{flat:!0,rough:1}),Math.cos(w)*1.9,.1,Math.sin(w)*1.3,.27,.18,.22,{s:!1})}for(let d=0;d<3;d++){const w=d*2.1+.5;_($e,y.cyl,L(5221964),Math.cos(w)*.9,.055,Math.sin(w)*.6,.26-d*.04,.02,.24,{s:!1})}_($e,y.sph,L(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),Me.push({x:13.8,z:8.8,r:1.8});const ve=_(s,y.cyl,L(7323482,{flat:!0,rough:1}),14.3,.06,8.4,.22,.03,.22,{s:!1});ve.rotation.y=.4,_(s,y.sph,L(16762845,{rough:.7}),14.3,.09,8.4,.06,.04,.06,{s:!1}),_(s,y.cyl,L(7323482,{flat:!0,rough:1}),13.3,.06,9.2,.16,.03,.16,{s:!1});const Te=new et;Te.visible=!1,s.add(Te),_(Te,y.sph,L(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),_(Te,y.sph,L(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),_(Te,y.cyl,L(7029800),0,.15,0,.018,.14,.018,{s:!1});const je=new lt(y.ring,new Cn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));je.rotation.x=-Math.PI/2,je.position.set(13.2,.045,8.4),je.visible=!1,s.add(je);const Je=L(5217863,{flat:!0,rough:1}),ft=L(6533974,{flat:!0,rough:1}),_t=(d,w,A)=>{_(s,y.puff,Je,d,.3*A,w,.5*A,.42*A,.48*A),_(s,y.puff,ft,d+.35*A,.26*A,w+.1*A,.36*A,.32*A,.36*A,{s:!1}),_(s,y.puff,Je,d-.32*A,.24*A,w-.05*A,.34*A,.3*A,.34*A,{s:!1})};_t(-8.5,-3.05,.85),_t(-7.55,-3.2,.62),_t(-10,-2.9,.95),_t(13.4,5,.9),_t(5.2,-3.5,.8),_t(-.9,-3.6,.85),_t(-5.4,7.4,.9),_(s,y.puff,Oe,-1.2,.16,7.5,.4,.26,.34,{s:!1}),Me.push({x:-1.2,z:7.5,r:.3});const Bt=Pa(1337),Ct=[16775408,16767050,16224179,16747100,12164336],St=Ct.map(d=>L(d,{rough:.7,emissive:d,ei:.08})),Wt=L(5217855),qi=(d,w)=>!(d<-11.2||d>14.4||w<-9||w>7.9||d>-9.9&&d<-2.6&&w>-9&&w<-2.3||d>-3.6&&d<4.7&&w>-2.1&&w<4.4||d>5.9&&d<13.1&&w>-3.9&&w<4.7||Math.abs(d+6.2)<.75&&w>-3.4&&w<6||Math.abs(w-5.6)<.75&&d>-6.9&&d<13||Math.hypot(d-13.8,w-8.8)<2.3||Math.abs(d-9.6)<.6&&w>3.8&&w<6.1);for(let d=0,w=0;d<46&&w<600;w++){const A=-11+Bt()*25.2,G=-8.8+Bt()*16.6;if(!qi(A,G))continue;d++;const te=.16+Bt()*.14;_(s,y.cyl,Wt,A,te/2,G,.018,te,.018,{s:!1}),_(s,y.sph,St[Math.floor(Bt()*Ct.length)],A,te+.04,G,.075,.06,.075,{s:!1})}const cs=L(10132110,{flat:!0,rough:1}),In=L(11710626,{flat:!0,rough:1}),Yi=(d,w,A)=>_(s,y.sph,Math.random()>.5?cs:In,d,.08*A,w,.28*A,.16*A,.24*A,{s:!1}),ai=L(14273712,{rough:1}),ji=L(13615781,{rough:1});[[-6.2,-2.7],[-6.2,-2.1],[-6.1,-1.5],[-5.8,-.9],[-5.2,-.3],[-4.5,.2],[-3.7,.7],[-2.8,1.1],[-1.9,1.45],[-1,1.75],[-.1,1.95],[.8,2.05]].forEach(([d,w],A)=>{const G=A%2===0?ai:ji,te=.3+A%3*.04,Q=.24+(A+1)%3*.03;_(s,y.cyl,G,d,.028,w,te,.055,Q,{s:!1,rec:!0,r:[0,A%2?.18:-.12,0]})}),[[12.4,7.6],[12.6,10],[15.2,9.7],[15.4,7.8],[13.2,7.2],[14.5,10.2]].forEach(([d,w],A)=>Yi(d,w,.7+A%3*.25));const Dn=L(6986309,{flat:!0,rough:1});[[12.6,7.4],[12.9,10.1],[15.1,10],[15.3,7.5],[12.2,9]].forEach(([d,w],A)=>{_(s,y.cyl,L(8030789),d,.35,w,.02,.7,.02,{s:!1}),_(s,y.sph,Dn,d,.72,w,.07,.16,.07,{s:!1}),A%2===0&&(_(s,y.cyl,L(8030789),d+.08,.28,w+.05,.018,.56,.018,{s:!1}),_(s,y.sph,Dn,d+.08,.58,w+.05,.06,.13,.06,{s:!1}))});const cn=new et;cn.position.set(-4.4,-.01,-1.6),s.add(cn),_(cn,y.cyl,L(5916210),0,.7,0,.05,1.4,.05),_(cn,y.box,L(6968888),0,1.42,0,.22,.08,.22,{s:!1}),_(cn,y.box,L(16773808,{emissive:16765802,ei:.9,rough:.4}),0,1.58,0,.16,.24,.16,{s:!1}),_(cn,y.box,L(6968888),0,1.74,0,.24,.08,.24,{s:!1}),_(cn,y.sph,L(6968888),0,1.84,0,.08,.1,.08,{s:!1}),Me.push({x:-4.4,z:-1.6,r:.22});for(let d=0;d<7;d++){const w=-12+d*2.2;_(s,y.box,L(13148266),w,.32,-8.8,.1,.64,.1,{s:!1}),_(s,y.box,L(13148266),w,.55,-8.8,2.1,.08,.08,{s:!1})}_t(7.5,6.8,.85),_t(12.8,5.8,.7),_t(4.2,-7.8,.9),_t(-12.5,5.5,.8);for(let d=0;d<10;d++){const w=3+Math.random()*8,A=4.5+Math.random()*3.5;_(s,y.sph,St[Math.floor(Math.random()*Ct.length)],w,.18,A,.075,.06,.075,{s:!1}),_(s,y.cyl,L(5216838),w,.09,A,.018,.18,.018,{s:!1})}const Un=new et;Un.position.set(-3.9,0,4.68),s.add(Un);for(const d of[-.55,.55])_(Un,y.box,L(9067060),d,.62,0,.1,1.24,.1);_(Un,y.box,L(10512954),0,1.18,0,1.6,.66,.1);const Sn=new lt(y.plane,L(16777215,{map:ie,rough:.9}));Sn.position.set(0,1.18,.056),Sn.scale.set(1.5,.58,1),Un.add(Sn),Me.push({x:-3.9,z:4.68,r:.3});const tn=new et;tn.position.set(-6.2,0,-6),s.add(tn);const Zn=L(16642521),Fn=L(8145962),Li=L(12235430),En=L(12086071),$i=L(16767095,{emissive:16758346,ei:.7}),Ls=L(16777215,{map:ee("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),B=L(16777215,{map:ee("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),re=L(16777215,{map:ee("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),we=(d,w,A,G,te,Q,ye,Le)=>{const Ue=new et;d.add(Ue);const Ve=A/2,Pe=Math.hypot(Ve,te),ne=Math.atan2(te,Ve),Se=_(Ue,y.box,ye,0,G+te/2,Q+Ve/2,w,.16,Pe,{r:[ne,0,0]}),Ke=_(Ue,y.box,ye,0,G+te/2,Q-Ve/2,w,.16,Pe,{r:[-ne,0,0]}),nt=new Ul;nt.moveTo(-Ve,0),nt.lineTo(Ve,0),nt.lineTo(0,te),nt.closePath();const gt=new ic(nt,{depth:w,bevelEnabled:!1});gt.rotateY(Math.PI/2),gt.translate(-w/2,0,0),_(Ue,gt,Zn,0,G,Q),_(Ue,y.box,L(Le),0,G+te+.05,Q,w+.14,.16,.3);for(const it of[-1,1])_(Ue,y.cyl,$i,it*(w/2+.012),G+te*.4,Q,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:Ue,front:Se,back:Ke}},Ae=(d,w,A,G,te)=>{const Q=new et;Q.position.set(w,A,G),Q.scale.setScalar(te),d.add(Q),_(Q,y.box,L(16775920),0,0,0,1.16,1.12,.12),_(Q,y.box,$i,0,0,.05,.92,.88,.08,{s:!1}),_(Q,y.box,Fn,0,0,.1,.08,.9,.04,{s:!1}),_(Q,y.box,Fn,0,0,.1,.94,.08,.04,{s:!1}),_(Q,y.box,L(11105343),0,-.66,.16,1.22,.2,.28);for(let ye=0;ye<4;ye++){const Le=-.42+ye*.28;_(Q,y.sph,L([16739179,16767050,16224179,16777215][ye]),Le,-.5,.22,.075,.075,.075,{s:!1}),_(Q,y.sph,L(5217855),Le+.07,-.56,.2,.06,.05,.06,{s:!1})}};_(tn,y.box,Li,0,.2,0,5.8,.4,4.6,{rec:!0}),_(tn,y.box,Zn,0,1.65,0,5.4,2.5,4.2);for(const d of[-1,1])for(const w of[-1,1])_(tn,y.box,Fn,d*2.7,1.65,w*2.1,.18,2.5,.18);_(tn,y.box,Fn,0,2.86,2.12,5.5,.16,.1),_(tn,y.box,Fn,0,1.46,2.16,1.18,1.92,.16);const oe=new et;oe.position.set(-.44,.4,2.25),tn.add(oe),_(oe,y.box,En,.44,.8,0,.88,1.6,.09),_(oe,y.cyl,En,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),_(oe,y.box,L(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),_(oe,y.box,L(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),_(oe,y.sph,L(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),_(tn,y.box,L(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),_(tn,y.box,L(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),Ae(tn,-1.65,1.95,2.15,1),Ae(tn,1.65,1.95,2.15,1),_(tn,y.cyl,Fn,.95,.95,2.72,.05,1.6,.05),_(tn,y.box,Fn,.82,1.72,2.72,.3,.06,.06,{s:!1}),_(tn,y.sph,L(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const Qe=we(tn,6,5,2.9,1.35,-.05,Ls,9324080),ot=new et;tn.add(ot),_(ot,y.box,L(12015679),1.7,3.55,-.85,.55,1.6,.55),_(ot,y.box,L(9388591),1.7,4.42,-.85,.7,.16,.7);const rt=new et;tn.add(rt),_(rt,y.box,Zn,0,3.65,-.05,4.6,1.5,3.5),_(rt,y.box,L(15260093),0,2.97,1.86,5,.16,.5);for(const d of[-1,1])_(rt,y.box,Fn,d*2.3,3.65,1.7,.16,1.5,.16);for(const d of[-1,1])_(rt,y.box,Fn,d*2.3,3.65,-1.8,.16,1.5,.16);_(rt,y.box,Fn,0,4.38,1.73,4.7,.14,.1),Ae(rt,-1.1,3.76,1.74,.84),Ae(rt,1.1,3.76,1.74,.84);const ht=we(rt,5.6,4.6,4.48,1.5,-.15,B,10240809);_(rt,y.box,L(12015679),1.45,5.12,-.85,.6,1.7,.6),_(rt,y.box,L(9388591),1.45,6.04,-.85,.76,.18,.76);const vt=new et;tn.add(vt);const Et=L(15974734,{rough:.35,metal:.6});_(vt,y.box,Et,0,6.06,-.15,5.2,.1,.14,{s:!1}),_(vt,y.cyl,L(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),_(vt,y.cone,Et,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),_(vt,y.sph,Et,0,7.04,-.15,.09,.09,.09,{s:!1});for(const d of[-.95,.95])_(vt,y.cyl,Fn,d,1.15,2.72,.06,2.3,.06);for(let d=0;d<6;d++)_(vt,y.box,L(d%2?16774108:14833226),-.92+d*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let d=0;d<7;d++)_(vt,y.cone,L([16767050,14833226,6538685,16774108,16224179][d%5]),-1.02+d*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const Fe=new et;Fe.position.set(60,0,60),Fe.visible=!1,s.add(Fe);const Ut=Be(128,128,d=>{d.fillStyle="#d8b07a",d.fillRect(0,0,128,128);for(let w=0;w<8;w++)for(let A=0;A<2;A++)d.fillStyle=w%2===0?"#deb782":"#cfa46c",d.fillRect(A*64+(w%2?16:0),w*16,62,14),d.strokeStyle="rgba(120,75,35,0.25)",d.strokeRect(A*64+(w%2?16:0),w*16,62,14)},2,2),Xt=Be(128,128,d=>{d.fillStyle="#f6e7c8",d.fillRect(0,0,128,128);for(let w=0;w<220;w++)d.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",d.fillRect(Math.random()*128,Math.random()*128,2,2);d.fillStyle="#e8d3aa",d.fillRect(0,96,128,32),d.fillStyle="#c79a63",d.fillRect(0,94,128,4)},2,1),yn=L(16777215,{map:Ut,rough:1}),dn=L(16777215,{map:Xt,rough:1}),Ft=L(15983298,{rough:1}),yt=L(12155466,{rough:1}),nn=L(9067062,{rough:1});_(Fe,y.box,yn,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),_(Fe,y.box,dn,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),_(Fe,y.box,dn,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),_(Fe,y.box,dn,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),_(Fe,y.box,Ft,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),_(Fe,y.box,Ft,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),_(Fe,y.box,Ft,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0});const kt=L(10119746,{rough:1});_(Fe,y.box,kt,0,.18,-2.53,6.1,.18,.06,{s:!1}),_(Fe,y.box,kt,-3.03,.18,0,.06,.18,5,{s:!1}),_(Fe,y.box,kt,3.03,.18,0,.06,.18,5,{s:!1}),_(Fe,y.box,kt,-1.9,.18,2.53,2.4,.18,.06,{s:!1}),_(Fe,y.box,kt,1.9,.18,2.53,2.4,.18,.06,{s:!1}),_(Fe,y.box,L(14266490,{rough:1}),0,1.02,-2.54,6,.06,.04,{s:!1}),_(Fe,y.box,L(14266490,{rough:1}),-3.04,1.02,0,.04,.06,5,{s:!1}),_(Fe,y.box,L(14266490,{rough:1}),3.04,1.02,0,.04,.06,5,{s:!1}),_(Fe,y.box,L(13208162),1.5,1.55,-2.53,.6,.9,.04,{s:!1}),_(Fe,y.box,L(15918799),1.5,1.55,-2.5,.48,.74,.03,{s:!1}),_(Fe,y.sph,L(15231610),1.5,1.45,-2.47,.1,.1,.03,{s:!1}),_(Fe,y.sph,L(15900853),1.62,1.55,-2.47,.07,.07,.03,{s:!1}),_(Fe,y.box,L(7250506),1.5,1.28,-2.47,.26,.16,.03,{s:!1}),_(Fe,y.box,nn,0,2.95,0,6.6,.18,.22,{s:!1}),_(Fe,y.box,nn,0,2.95,-1.2,6.6,.14,.16,{s:!1}),_(Fe,y.box,nn,0,2.95,1.2,6.6,.14,.16,{s:!1}),_(Fe,y.box,yt,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),_(Fe,y.box,yt,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),_(Fe,y.box,L(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),_(Fe,y.box,L(11065584,{emissive:13233407,ei:.7,rough:.2,metal:.05}),-3.04,1.7,-.8,.05,.95,.95,{s:!1}),_(Fe,y.box,L(16774863,{emissive:16771240,ei:.25,rough:.4}),-3.01,1.7,-.8,.04,.82,.82,{s:!1}),_(Fe,y.box,nn,-3.02,1.7,-.8,.1,1.08,.1,{s:!1}),_(Fe,y.box,nn,-3.02,1.7,-.8,.1,.1,1.08,{s:!1}),_(Fe,y.box,nn,-3.02,1.7,-1.28,.12,1.08,.1,{s:!1}),_(Fe,y.box,nn,-3.02,1.7,-.32,.12,1.08,.1,{s:!1}),_(Fe,y.box,nn,-3.02,2.2,-.8,.12,.1,1.08,{s:!1}),_(Fe,y.box,nn,-3.02,1.2,-.8,.12,.1,1.08,{s:!1}),_(Fe,y.box,L(11565642,{rough:1}),-2.92,1.14,-.8,.34,.08,1.2,{s:!1,rec:!0});for(const d of[-1,1]){const w=-.8+d*.24;_(Fe,y.box,L(11035962,{rough:.95}),-2.97,1.7,w,.07,.9,.42,{s:!1}),_(Fe,y.box,L(9392685,{rough:1}),-2.93,1.7,w,.02,.78,.06,{s:!1}),_(Fe,y.box,L(9392685,{rough:1}),-2.93,1.95,w,.02,.06,.3,{s:!1}),_(Fe,y.box,L(9392685,{rough:1}),-2.93,1.45,w,.02,.06,.3,{s:!1})}_(Fe,y.box,L(15902648,{rough:1}),-2.9,1.72,-1.23,.06,1,.22,{s:!1}),_(Fe,y.box,L(15902648,{rough:1}),-2.9,1.72,-.37,.06,1,.22,{s:!1}),_(Fe,y.box,L(15239584,{rough:1}),-2.88,2.18,-.8,.08,.12,1.02,{s:!1}),_(Fe,y.box,L(9067062),-.8,1.85,-2.53,1.1,.8,.06,{s:!1}),_(Fe,y.box,L(12575656),-.8,1.85,-2.5,.92,.62,.04,{s:!1}),_(Fe,y.sph,L(16043866),-.95,1.97,-2.47,.12,.12,.03,{s:!1}),_(Fe,y.box,L(7250506),-.65,1.73,-2.47,.35,.22,.03,{s:!1}),_(Fe,y.box,L(8308978),-.8,1.85,-2.48,.86,.28,.02,{s:!1}),_(Fe,y.box,L(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),_(Fe,y.cyl,L(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),_(Fe,y.sph,L(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),_(Fe,y.sph,L(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const jn=new lt(y.box,L(13204050,{rough:1}));jn.position.set(0,.06,2.2),jn.scale.set(1.2,.04,.7),jn.receiveShadow=!0,Fe.add(jn);const Vn=new et;Vn.position.set(0,0,2.56),Fe.add(Vn),_(Vn,y.box,L(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),_(Vn,y.box,L(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),_(Vn,y.box,L(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),_(Vn,y.box,L(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),_(Vn,y.box,L(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),_(Vn,y.box,L(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),_(Vn,y.box,L(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),_(Vn,y.sph,L(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const ge=new im(16769704,0,12);ge.position.set(0,2.6,0),Fe.add(ge),_(Fe,y.sph,L(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const ke=new et;ke.position.set(2.1,0,-1.8),Fe.add(ke),_(ke,y.box,L(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const d of[-1,1])for(const w of[-1,1])_(ke,y.box,L(8015406,{rough:1}),d*.45,.22,w*.28,.1,.44,.1,{s:!1});_(ke,y.box,L(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),_(ke,y.cyl,L(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const st={},_n={bed:()=>{const d=new et;return d.position.set(-1.9,0,-1.4),Fe.add(d),_(d,y.box,L(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),_(d,y.box,L(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),_(d,y.box,L(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),_(d,y.box,L(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),_(d,y.box,L(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),d},table:()=>{const d=new et;return d.position.set(.2,0,.1),Fe.add(d),_(d,y.cyl,L(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),_(d,y.cyl,L(10119743),0,.28,0,.1,.56,.1,{s:!1}),_(d,y.sph,L(16773580),0,.68,0,.18,.12,.18,{s:!1}),_(d,y.sph,L(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),_(d,y.sph,L(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),d},lamp:()=>{const d=new et;return d.position.set(2.5,0,.9),Fe.add(d),_(d,y.cyl,L(10119743),0,.55,0,.08,1.1,.08,{s:!1}),_(d,y.cyl,L(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),_(d,y.sph,L(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),d},rug:()=>{const d=new et;return d.position.set(-.2,0,.2),Fe.add(d),_(d,y.cyl,L(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),_(d,y.cyl,L(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),d},kitchen:()=>{const d=new et;return d.position.set(-2.2,0,1.3),Fe.add(d),_(d,y.box,L(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),_(d,y.box,L(14140068),0,.92,0,1.45,.08,.75,{s:!1}),_(d,y.box,L(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),_(d,y.cyl,L(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),_(d,y.box,L(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),d}},Ii=()=>{for(const d of Object.keys(We)){const w=We[d],A=!!st[d];w&&!A&&(st[d]=_n[d]()),!w&&A&&(st[d].removeFromParent(),delete st[d])}};Ii();const xn=new et;xn.position.set(-12.4,0,-5.6),s.add(xn),_(xn,y.box,L(15918799,{rough:1}),0,1.1,0,3.6,2.2,3),_(xn,y.box,L(14139285,{rough:1}),0,.1,1.55,1.1,.08,.55,{s:!1}),_(xn,y.box,L(8015663,{rough:1}),0,1,1.52,1.05,1.85,.1,{s:!1}),_(xn,y.box,L(11102527,{rough:.95}),0,.95,1.56,.86,1.65,.08,{s:!1}),_(xn,y.sph,L(16765802,{rough:.4}),.3,.95,1.62,.045,.045,.045,{s:!1}),_(xn,y.box,L(8015663),-1.05,1.25,1.52,.1,.85,.1,{s:!1}),_(xn,y.box,L(8015663),1.05,1.25,1.52,.1,.85,.1,{s:!1}),_(xn,y.box,L(16774064,{emissive:16768901,ei:.9}),1.15,1.35,0,.06,.6,.6,{s:!1}),_(xn,y.box,L(8015663),1.15,1.35,0,.1,.68,.08,{s:!1}),_(xn,y.box,L(8015663),1.15,1.35,0,.1,.08,.68,{s:!1}),_(xn,y.box,L(16774064,{emissive:16768901,ei:.7}),-1.15,1.35,0,.06,.55,.55,{s:!1}),_(xn,y.box,L(8015663),-1.15,1.35,0,.1,.62,.08,{s:!1}),_(xn,y.box,L(8015663),-1.15,1.35,0,.1,.08,.62,{s:!1}),_(xn,y.box,L(5212794,{rough:1}),-.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,.42]}),_(xn,y.box,L(5212794,{rough:1}),.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,-.42]}),_(xn,y.box,L(8015663),0,2.98,0,.14,.14,3.7,{s:!1}),_(xn,y.cyl,L(9067062),1.9,.7,1.2,.06,1.4,.06,{s:!1}),_(xn,y.box,L(16181192),1.9,1.45,1.2,1.2,.7,.08,{s:!1}),_(xn,y.box,L(13208162),1.9,1.45,1.16,1.32,.82,.04,{s:!1}),_(xn,y.cyl,L(14603974),0,3.2,0,.03,.8,.03,{s:!1}),_(xn,y.box,L(16767050,{rough:.8}),.28,3.45,0,.55,.32,.04,{s:!1}),qe.push({x1:-12.4-1.8,x2:-12.4+1.8,z1:-5.6-1.6,z2:-5.6+1.6}),_(s,y.cyl,L(16181192,{rough:1}),-10.6,.03,-3.8,.9,.06,.9,{s:!1}),_(s,y.cyl,L(5212794,{rough:1}),-10.6,.04,-3.8,.72,.06,.72,{s:!1}),_(s,y.cyl,L(9067062),-10.1,.9,-3.3,.06,1.8,.06,{s:!1}),_(s,y.box,L(16773320),-8.9,1.75,-3.3,1.1,.7,.08,{s:!1}),_(s,y.box,L(5212794),-8.9,1.75,-3.34,1.2,.8,.04,{s:!1});const na=()=>{const d=new et;s.add(d);const w=L(15909775),A=L(5214155),G=L(6968898),te=L(15190378),Q=L(7029800),ye=L(2761504),Le=[],Ue=[];for(const ne of[-1,1]){const Se=new et;Se.position.set(ne*.1,.45,0),d.add(Se),_(Se,y.box,G,0,-.16,0,.14,.34,.16),_(Se,y.box,Q,0,-.36,.03,.16,.12,.22,{s:!1}),Le.push(Se)}const Ve=new et;d.add(Ve),_(Ve,y.box,A,0,.68,0,.4,.4,.28),_(Ve,y.box,G,0,.5,0,.42,.12,.3);for(const ne of[-1,1]){const Se=new et;Se.position.set(ne*.28,.8,0),Ve.add(Se),_(Se,y.box,A,0,-.11,0,.12,.24,.14),_(Se,y.sph,w,0,-.27,0,.07,.07,.07,{s:!1}),Ue.push(Se)}const Pe=new et;Pe.position.set(0,.95,0),Ve.add(Pe),_(Pe,y.sph,w,0,.1,0,.2,.2,.18),_(Pe,y.cyl,te,0,.24,0,.34,.04,.34),_(Pe,y.cyl,te,0,.34,0,.18,.16,.18);for(const ne of[-1,1])_(Pe,y.sph,ye,ne*.07,.13,.16,.025,.03,.02,{s:!1});return d.visible=!1,{group:d,legs:Le,arms:Ue,head:Pe}},Qs=()=>{for(;la.length<ei.length;)la.push(na());for(let d=0;d<la.length;d++)la[d].group.visible=d<ei.length},Er=()=>{if(ei.length>=Zr){At.error(),Ot("Ya tienes el máximo de empleados (2)",1.6);return}if(ln<Jr){At.error(),Fs=.5,Ot(`Te faltan ${Jr-ln} 🪙 para contratar`,1.6);return}Ei(-Jr);const d={x:-10+ei.length*.8,z:-3,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ut(.5,1.5),tx:-9.2,tz:-2.6,cd:0};ei.push(d),Qs(),en(new O(d.x,1.8,d.z),"👷 ¡Contratado!","#ffe36e",22),zn(new O(d.x,1,d.z),[16767050,9425770,16777215],14,3),ga(),At.goal(),ni()},cc=de("👷"),kn=[],er=L(6963750,{rough:1}),zl=L(16777215,{map:be,rough:1}),ia=[er,er,zl,er,er,er],qr=L(16773258,{emissive:16767050,ei:.9,rough:.6});for(let d=0;d<3;d++)for(let w=0;w<4;w++){const A=.6+(w-1.5)*1.85,G=1.15+(d-1)*1.85,te=new et;te.position.set(A,0,G),s.add(te);const Q=new lt(y.box,ia);Q.position.set(0,.08,0),Q.scale.set(1.35,.16,1.35),Q.receiveShadow=!0,te.add(Q);const ye=L(11039812);_(te,y.box,ye,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),_(te,y.box,ye,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),_(te,y.box,ye,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),_(te,y.box,ye,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Le=new Cn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),Ue=new lt(y.ring,Le);Ue.rotation.x=-Math.PI/2,Ue.position.y=.19,Ue.visible=!1,te.add(Ue);const Ve=new Cn({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),Pe=new lt(y.sph,Ve);Pe.scale.set(.1,.15,.1),Pe.position.set(0,.25,0),Pe&&(Pe.visible=!1),te.add(Pe);const ne=new et;ne.visible=!1,te.add(ne),_(ne,y.box,qr,0,.2,.75,1.6,.05,.06,{s:!1}),_(ne,y.box,qr,0,.2,-.75,1.6,.05,.06,{s:!1}),_(ne,y.box,qr,.75,.2,0,.06,.05,1.44,{s:!1}),_(ne,y.box,qr,-.75,.2,0,.06,.05,1.44,{s:!1}),kn.push({x:A,z:G,col:w,row:d,group:te,state:"empty",watered:!1,crop:_s[0],stage:0,t:0,pop:1,cropGroup:null,glow:Ue,glowMat:Le,waterDrop:Pe,sparkleT:ut(.4,1.4),frame:ne})}const Ht=new Map,tr=(d,w)=>{const A=d+w,G=Ht.get(A);if(G)return G.clone();const te=new et;if(d==="wheat")for(let Q=0;Q<8;Q++){const ye=Q/8*ns+Q%2*.3,Le=Q===0?0:.34+Q%3*.07,Ue=Math.cos(ye)*Le,Ve=Math.sin(ye)*Le,Pe=w===0?.18:w===1?.42:.64;_(te,y.cyl,L(w===2?14659131:w===0?9425770:6271050),Ue,Pe/2,Ve,.026,Pe,.026,{s:!1}),w>=1&&_(te,y.cone,L(w===2?15581519:7322965),Ue+.07,Pe*.55,Ve,.04,.2,.04,{s:!1,r:[0,0,-.7]}),w===2&&_(te,y.sph,L(15779407),Ue,Pe+.05,Ve,.06,.13,.06,{s:!1})}else if(d==="carrot"){const Q=w===0?3:w===1?5:7,ye=w===0?.15:w===1?.3:.44;for(let Le=0;Le<Q;Le++){const Ue=Le/Q*ns+.4,Ve=Le===0?0:.08;_(te,y.cone,L(w===2?4168252:w===1?6008906:9425770),Math.cos(Ue)*Ve,ye/2,Math.sin(Ue)*Ve,.055,ye,.055,{s:!1,r:[Math.sin(Ue)*.5,0,-Math.cos(Ue)*.5]})}w===2&&_(te,y.sph,L(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(d==="pumpkin")if(w===0)_(te,y.sph,L(7317578),0,.08,0,.2,.08,.2,{s:!1}),_(te,y.cone,L(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),_(te,y.cone,L(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(w===1){_(te,y.sph,L(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let Q=0;Q<5;Q++){const ye=Q/5*Math.PI*2;_(te,y.sph,L(15374895),Math.cos(ye)*.1,.28,Math.sin(ye)*.1,.16,.16,.16,{s:!1})}_(te,y.sph,L(15904069),0,.32,0,.16,.14,.16,{s:!1}),_(te,y.cyl,L(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let Q=0;Q<8;Q++){const ye=Q/8*Math.PI*2,Le=Q%2===0?15763997:15105302;_(te,y.sph,L(Le),Math.cos(ye)*.16,.33,Math.sin(ye)*.16,.2,.28,.2,{s:!1})}_(te,y.sph,L(16095786),0,.36,0,.2,.24,.2,{s:!1}),_(te,y.sph,L(14249746),0,.18,0,.28,.1,.28,{s:!1}),_(te,y.cyl,L(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),_(te,y.cyl,L(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),_(te,y.sph,L(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),_(te,y.sph,L(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),_(te,y.cyl,L(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(d==="melon")if(w===0)_(te,y.sph,L(7317578),0,.08,0,.2,.08,.2,{s:!1}),_(te,y.cone,L(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),_(te,y.cone,L(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(w===1){_(te,y.sph,L(7250506),0,.14,0,.38,.16,.38,{s:!1}),_(te,y.sph,L(8832095),0,.3,0,.24,.2,.3,{s:!1}),_(te,y.sph,L(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let Q=0;Q<3;Q++){const ye=Q/3*Math.PI*2;_(te,y.box,L(5214008),Math.cos(ye)*.1,.31,Math.sin(ye)*.12,.03,.28,.18,{s:!1,r:[0,-ye,0]})}}else{_(te,y.sph,L(6267462),0,.3,0,.46,.3,.56,{s:!1}),_(te,y.sph,L(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),_(te,y.sph,L(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let Q=0;Q<6;Q++){const ye=Q/6*Math.PI*2;_(te,y.box,L(3108650),Math.cos(ye)*.2,.3,Math.sin(ye)*.26,.05,.46,.36,{s:!1,r:[0,-ye,0]})}_(te,y.sph,L(14543016),0,.12,.34,.16,.08,.12,{s:!1}),_(te,y.cyl,L(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),_(te,y.sph,L(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),_(te,y.sph,L(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const Q=w===1?.19:.24;if(w===0)for(let ye=0;ye<3;ye++){const Le=ye*2.1;_(te,y.sph,L(9425770),Math.cos(Le)*.09,.07,Math.sin(Le)*.09,.07,.06,.07,{s:!1})}else{for(let ye=0;ye<4;ye++){const Le=ye*1.57+.5;_(te,y.puff,L(4165436),Math.cos(Le)*.2,.13,Math.sin(Le)*.2,Q,Q*.72,Q,{s:!1})}_(te,y.puff,L(5087302),0,.17,0,Q,Q*.7,Q,{s:!1});for(let ye=0;ye<3;ye++){const Le=ye*2.1+1;_(te,y.sph,L(16777215),Math.cos(Le)*.3,.3,Math.sin(Le)*.3,.045,.04,.045,{s:!1})}if(w===2)for(let ye=0;ye<6;ye++){const Le=ye*1.05;_(te,y.sph,L(14826299),Math.cos(Le)*.27,.17,Math.sin(Le)*.27,.08,.085,.08,{s:!1})}}}return Ht.set(A,te),te.clone()},ls=(d,w)=>{d.cropGroup&&d.cropGroup.removeFromParent();const A=tr(d.crop.id,w);A.position.set(0,.16,0),A.scale.setScalar(.01),d.group.add(A),d.cropGroup=A,d.pop=0},gi=new et;gi.position.set(4.85,0,-1.35),s.add(gi),_(gi,y.cyl,L(10119743),0,.95,0,.07,1.9,.07),_(gi,y.box,L(10119743),0,1.35,0,1.25,.08,.08),_(gi,y.box,L(14046783),0,1.18,.02,.62,.5,.26),_(gi,y.box,L(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),_(gi,y.sph,L(14858359),0,1.64,0,.22,.23,.22),_(gi,y.cyl,L(15780186),0,1.84,0,.38,.04,.38),_(gi,y.cone,L(15780186),0,1.98,0,.22,.28,.22);for(const d of[-1,1])_(gi,y.cone,L(15780186),d*.66,1.3,0,.08,.24,.08,{r:[0,0,d*Math.PI/2],s:!1}),_(gi,y.sph,L(2761504),d*.07,1.67,.2,.026,.03,.02,{s:!1});Me.push({x:4.85,z:-1.35,r:.3});const Mi=[{id:0,name:"Corral principal",x1:6.4,x2:12.6,z1:-3.3,z2:4,gateX:9.6,gateZ:4.2,cost:0,built:!0},{id:1,name:"Corral norte",x1:6.4,x2:12.6,z1:-8.8,z2:-4.2,gateX:9.5,gateZ:-4,cost:80,built:!1},{id:2,name:"Corral oeste",x1:-1.5,x2:4.5,z1:-8.8,z2:-4.8,gateX:1.5,gateZ:-4.6,cost:120,built:!1}],Is=d=>Mi.find(w=>w.id===d)??Mi[0],lc=d=>Tn.filter(w=>w.penId===d),uc=d=>d===0?10:6;let fc=()=>{};const hc=L(11565637),Dh=L(13209430),sa=(d,w,A,G)=>{const te=Math.hypot(A-d,G-w),Q=Math.max(1,Math.round(te/1.15));for(let Ve=0;Ve<=Q;Ve++){const Pe=Ve/Q;_(s,y.box,hc,d+(A-d)*Pe,.5,w+(G-w)*Pe,.17,1,.17)}const ye=(d+A)/2,Le=(w+G)/2,Ue=Math.atan2(A-d,G-w);for(const Ve of[.38,.74])_(s,y.box,Dh,ye,Ve,Le,.09,.12,te,{r:[0,Ue,0]})};sa(6.4,-3.3,12.6,-3.3),sa(12.6,-3.3,12.6,4),sa(6.4,-3.3,6.4,4),sa(6.4,4,8.6,4),sa(10.6,4,12.6,4);for(const d of[8.6,10.6])_(s,y.box,L(10119224),d,.72,4,.24,1.44,.24),_(s,y.sph,hc,d,1.52,4,.17,.13,.17,{s:!1});qe.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const Nh=new Map,ym=d=>{if(Nh.has(d.id))return;const w=new et;s.add(w),Nh.set(d.id,w);const A=(Q,ye,Le,Ue)=>{const Ve=Math.hypot(Le-Q,Ue-ye),Pe=Math.max(1,Math.round(Ve/1.15));for(let nt=0;nt<=Pe;nt++){const gt=nt/Pe;_(w,y.box,hc,Q+(Le-Q)*gt,.5,ye+(Ue-ye)*gt,.17,1,.17)}const ne=(Q+Le)/2,Se=(ye+Ue)/2,Ke=Math.atan2(Le-Q,Ue-ye);for(const nt of[.38,.74])_(w,y.box,Dh,ne,nt,Se,.09,.12,Ve,{r:[0,Ke,0]})};A(d.x1,d.z1,d.x2,d.z1),A(d.x2,d.z1,d.x2,d.z2),A(d.x1,d.z1,d.x1,d.z2);const G=d.gateX-1,te=d.gateX+1;A(d.x1,d.z2,G,d.z2),A(te,d.z2,d.x2,d.z2);for(const Q of[G,te])_(w,y.box,L(10119224),Q,.72,d.z2,.24,1.44,.24),_(w,y.sph,hc,Q,1.52,d.z2,.17,.13,.17,{s:!1});_(w,y.cyl,L(9067062),d.gateX+1.8,.5,d.z2+.25,.05,1,.05,{s:!1}),_(w,y.box,L(16181192),d.gateX+1.8,1,d.z2+.25,.9,.5,.06,{s:!1}),_(w,y.box,L(13208162),d.gateX+1.8,1,d.z2+.22,1,.6,.04,{s:!1}),qe.push({x1:d.x1-.1,x2:d.x1+.1,z1:d.z1,z2:d.z2}),qe.push({x1:d.x2-.1,x2:d.x2+.1,z1:d.z1,z2:d.z2}),qe.push({x1:d.x1,x2:d.x2,z1:d.z1-.1,z2:d.z1+.1}),qe.push({x1:d.x1,x2:d.gateX-1,z1:d.z2-.1,z2:d.z2+.1}),qe.push({x1:d.gateX+1,x2:d.x2,z1:d.z2-.1,z2:d.z2+.1})},_m=()=>{for(const d of Mi)d.built&&d.id!==0&&ym(d)},Ol=new Map,bm=d=>{if(Ol.has(d.id)||d.built||d.id===0)return;const w=new et;w.position.set(d.gateX,0,d.z2+.3),s.add(w),Ol.set(d.id,w),_(w,y.cyl,L(9067062),0,.6,0,.06,1.2,.06,{s:!1}),_(w,y.box,L(16773320),0,1.2,0,1.1,.65,.08,{s:!1}),_(w,y.box,L(13208162),0,1.2,-.04,1.2,.75,.04,{s:!1})};for(const d of Mi)bm(d);fc=()=>{_m();for(const d of Mi){const w=Ol.get(d.id);w&&(w.visible=!d.built)}},fc();const nr=new et;nr.position.set(7.7,0,-2.15),s.add(nr),_(nr,y.box,L(13587264),0,.62,0,1.9,1.24,1.55),_(nr,y.box,L(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),_(nr,y.box,L(7028516),0,.4,.79,.5,.62,.06,{s:!1}),_(nr,y.box,L(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),_(nr,y.box,L(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),_(nr,y.box,L(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const dc=L(15253850,{rough:1});_(s,y.cyl,dc,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),_(s,y.cyl,dc,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const us=new et;us.position.set(7.75,0,2.65),s.add(us);const ra=L(10119743);for(const d of[-.6,.6])_(us,y.box,L(9067060),d,.18,0,.12,.36,.5);_(us,y.box,ra,0,.36,0,1.55,.14,.62),_(us,y.box,ra,0,.52,.28,1.55,.3,.07),_(us,y.box,ra,0,.52,-.28,1.55,.3,.07),_(us,y.box,ra,.76,.52,0,.07,.3,.56),_(us,y.box,ra,-.76,.52,0,.07,.3,.56),_(us,y.box,L(7030054),0,.43,0,1.42,.06,.5,{s:!1});const Tr=new et;Tr.position.set(0,.48,0),us.add(Tr),_(Tr,y.sph,dc,-.35,.04,0,.32,.18,.24,{s:!1}),_(Tr,y.sph,dc,.12,.06,.04,.36,.2,.26,{s:!1}),_(Tr,y.sph,L(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const bn=new et;bn.position.set(-2.6,0,-5.5),s.add(bn);const xi=Be(128,128,d=>{d.fillStyle="#a06a42",d.fillRect(0,0,128,128);for(let w=0;w<128;w+=14)d.fillStyle="rgba(65,38,18,0.22)",d.fillRect(0,w,128,2);for(let w=0;w<128;w+=16)d.fillStyle="rgba(55,30,15,0.28)",d.fillRect(w,0,3,128),d.fillStyle="rgba(255,225,185,0.06)",d.fillRect(w+4,0,2,128);for(let w=0;w<260;w++)d.fillStyle="rgba(40,20,10,"+Math.random()*.08+")",d.fillRect(Math.random()*128,Math.random()*128,2,2)},2,1);_(bn,y.box,L(8017462,{rough:.95,map:xi}),0,.12,0,1,.12,1,{s:!1}),_(bn,y.box,L(6964778,{rough:.95,map:xi}),0,.28,0,.18,.28,.18,{s:!1}),_(bn,y.box,L(6964778,{rough:.95,map:xi}),.28,.22,.28,.12,.44,.12,{s:!1,r:[.2,0,.2]}),_(bn,y.box,L(6964778,{rough:.95,map:xi}),-.28,.22,.28,.12,.44,.12,{s:!1,r:[.2,0,-.2]}),_(bn,y.box,L(6964778,{rough:.95,map:xi}),.28,.22,-.28,.12,.44,.12,{s:!1,r:[-.2,0,.2]}),_(bn,y.box,L(6964778,{rough:.95,map:xi}),-.28,.22,-.28,.12,.44,.12,{s:!1,r:[-.2,0,-.2]}),_(bn,y.cyl,L(11565648,{rough:.95,map:xi}),0,.78,0,.54,.9,.54);for(let d=0;d<12;d++){const w=d/12*Math.PI*2,A=Math.cos(w)*.56,G=Math.sin(w)*.56;_(bn,y.box,L(10775106,{rough:.95,map:xi}),A,.78,G,.16,.94,.06,{s:!1,r:[0,-w,0]})}_(bn,y.cyl,L(8028038,{rough:.45,metal:.55}),0,.42,0,.6,.05,.6,{s:!1}),_(bn,y.cyl,L(8028038,{rough:.45,metal:.55}),0,.78,0,.6,.05,.6,{s:!1}),_(bn,y.cyl,L(8028038,{rough:.45,metal:.55}),0,1.14,0,.6,.05,.6,{s:!1}),_(bn,y.cyl,L(6964778,{rough:.9,map:xi}),0,1.22,0,.46,.05,.46,{s:!1}),_(bn,y.cyl,L(9132602,{rough:.95,map:xi}),0,1.26,0,.52,.06,.52,{s:!1}),_(bn,y.box,L(8017462,{rough:.95,map:xi}),0,1.3,0,.62,.05,.62,{s:!1});const Uh=_(bn,y.cyl,L(4892632,{rough:.2,metal:.1,emissive:1924998,ei:.25}),0,.82,0,.43,.74,.43,{s:!1});_(bn,y.box,L(3100511),.6,.82,0,.06,.78,.2,{s:!1});const Fh=_(bn,y.box,L(8378367,{emissive:5227519,ei:.6}),.61,.46,0,.05,.06,.16,{s:!1});_(bn,y.cyl,L(10134440,{rough:.3,metal:.6}),.6,.48,.14,.05,.2,.05,{s:!1,r:[0,0,Math.PI/2]}),_(bn,y.sph,L(10134440,{rough:.3,metal:.6}),.72,.48,.14,.04,.04,.04,{s:!1}),_(bn,y.box,L(9067062,{rough:.95,map:xi}),0,1.36,-.22,.1,.55,.1,{s:!1,r:[.35,0,0]}),_(bn,y.box,L(10119749,{rough:.95,map:xi}),0,1.62,-.42,.96,.07,.72,{s:!1,r:[.35,0,0]}),_(bn,y.box,L(9067062,{rough:.95,map:xi}),0,1.56,-.42,.84,.05,.58,{s:!1,r:[.35,0,0]}),qe.push({x1:-3.25,x2:-1.95,z1:-6.15,z2:-4.85});const kh=de("💧");_(s,y.box,L(10189399,{rough:1}),-13,.025,-3.8,2.6,.05,14,{s:!1,rec:!0}),_(s,y.box,L(11569762,{rough:1}),-13,.03,-3.8,2,.05,13.5,{s:!1,rec:!0});for(let d=-10.2;d<=2.8;d+=1.4)_(s,y.box,L(9070664,{rough:1}),-13,.035,d,.5,.02,.25,{s:!1});const Nn=new et;Nn.position.set(-12.9,0,-.5),Nn.rotation.y=Math.PI,s.add(Nn);const zh=L(13191738,{rough:.7}),pc=L(6961706,{rough:.8}),Mm=L(14145490,{rough:.35,metal:.3}),Bl=L(12576511,{rough:.1,metal:.2,emissive:8374271,ei:.15});_(Nn,y.box,L(9067066,{rough:.9}),0,.72,-.9,1.8,.16,2.2),_(Nn,y.box,pc,0,1.05,-1.95,1.8,.7,.1),_(Nn,y.box,pc,-.86,1.05,-.9,.08,.7,2.1),_(Nn,y.box,pc,.86,1.05,-.9,.08,.7,2.1),_(Nn,y.box,pc,0,1.05,.15,1.8,.7,.1),_(Nn,y.box,zh,0,.95,.95,1.7,1.1,1.3),_(Nn,y.box,zh,0,1.55,.75,1.62,.55,1),_(Nn,y.box,Bl,0,1.58,1.18,1.35,.42,.08,{s:!1}),_(Nn,y.box,Bl,-.82,1.55,.72,.06,.38,.7,{s:!1}),_(Nn,y.box,Bl,.82,1.55,.72,.06,.38,.7,{s:!1}),_(Nn,y.box,Mm,0,.58,1.62,1.75,.22,.12),_(Nn,y.box,L(16773800,{emissive:16773280,ei:.8}),-.6,.62,1.69,.28,.16,.06,{s:!1}),_(Nn,y.box,L(16773800,{emissive:16773280,ei:.8}),.6,.62,1.69,.28,.16,.06,{s:!1}),_(Nn,y.box,L(16738906,{emissive:16730682,ei:.5}),-.65,.78,-1.98,.25,.12,.05,{s:!1}),_(Nn,y.box,L(16738906,{emissive:16730682,ei:.5}),.65,.78,-1.98,.25,.12,.05,{s:!1});for(const d of[-1,1])for(const w of[1.05,-1.35])_(Nn,y.cyl,L(3092271,{rough:.9}),d*.92,.34,w,.34,.22,.34,{r:[0,0,Math.PI/2],s:!1}),_(Nn,y.cyl,L(12434872,{rough:.4,metal:.4}),d*.93,.34,w,.16,.24,.16,{r:[0,0,Math.PI/2],s:!1});const Hl=new et;Hl.position.set(0,.82,-.85),Nn.add(Hl);const Vl=[],Oh=[15909198,15895115,15231594,10474346,8376486];for(let d=0;d<10;d++){const w=Math.floor(d/5),A=d%5,G=new lt(y.box,L(Oh[d%Oh.length],{rough:.9}));G.position.set(-.56+A*.28,w*.28,-.35+w*.25),G.scale.set(.24,.22,.24),G.castShadow=!0,G.visible=!1,Hl.add(G),Vl.push(G)}const Gl=()=>{const d=qt.wheat+qt.carrot+qt.berry+qt.pumpkin+qt.melon;for(let w=0;w<Vl.length;w++)Vl[w].visible=w<Math.min(10,d)},Bh=de("🚚");_(s,y.cyl,L(9067062),-11.8,.7,-2.3,.06,1.4,.06,{s:!1}),_(s,y.box,L(16181192),-11.8,1.45,-2.3,1.2,.7,.08,{s:!1}),_(s,y.box,L(13208162),-11.8,1.45,-2.34,1.32,.82,.04,{s:!1});const wm=(()=>{const d=document.createElement("canvas");d.width=256,d.height=128;const w=d.getContext("2d");w.fillStyle="#f6e7c8",w.fillRect(0,0,256,128),w.strokeStyle="#c98a62",w.lineWidth=10,w.strokeRect(8,8,240,112),w.fillStyle="#7a4a2a",w.font="bold 52px Georgia, serif",w.textAlign="center",w.textBaseline="middle",w.fillText("VENTA",128,52),w.fillStyle="#8a6a45",w.font="24px Georgia, serif",w.fillText("frutas y verduras",128,92);const A=new _l(d);return A.colorSpace=Rn,A})(),mc=new lt(y.plane,L(16777215,{map:wm,rough:.9}));mc.position.set(-11.76,1.45,-2.3),mc.rotation.y=Math.PI/2,mc.scale.set(1.15,.62,1),s.add(mc),_(s,y.box,L(13146722,{rough:.95}),-11.4,.22,1.2,.5,.44,.5,{s:!1}),_(s,y.box,L(12093266,{rough:.95}),-11.4,.58,1.2,.42,.34,.42,{s:!1,r:[0,.2,0]}),_(s,y.box,L(13806194,{rough:.95}),-10.9,.18,1.7,.4,.36,.4,{s:!1,r:[0,-.15,0]});const Ki=new et;Ki.position.set(5.2,0,.8),Ki.rotation.y=-.5,s.add(Ki),_(Ki,y.box,L(10512959),0,.42,0,.9,.18,.55),_(Ki,y.box,L(9263669),0,.58,-.24,.9,.22,.08),_(Ki,y.box,L(9263669),0,.58,.24,.9,.22,.08),_(Ki,y.box,L(9263669),-.42,.58,0,.08,.22,.48),_(Ki,y.cyl,L(5916210),0,.52,.55,.04,.7,.04,{r:[Math.PI/2,0,0]}),_(Ki,y.cyl,L(8020800),0,.52,.88,.06,.12,.06,{r:[Math.PI/2,0,0]});for(const d of[-1,1])_(Ki,y.cyl,L(4143669),d*.46,.2,0,.2,.1,.2,{r:[0,0,Math.PI/2],s:!1});for(const d of[-1,1])_(Ki,y.cyl,L(12101770),d*.47,.2,0,.08,.12,.08,{r:[0,0,Math.PI/2],s:!1});Me.push({x:5.2,z:.8,r:.55}),qe.push({x1:-13.9,x2:-12,z1:-2.4,z2:1.4});const Yr="./art/",Sm={farmer:Yr+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:Yr+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:Yr+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:Yr+"chicken/3d_1782483095223.glb",dog:Yr+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:Yr+"pig/3d_1781346002611.glb"},oa={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},Em=new um,Hh=new Map,Wl=d=>{let w=Hh.get(d);return w||(w=Em.loadAsync(Sm[d]).then(A=>A.scene).catch(A=>(console.warn("[farm] no se pudo cargar",d,A),null)),Hh.set(d,w)),w},Xl=(d,w)=>{if(d.traverse(Le=>{Le.isMesh&&(Le.castShadow=!0,Le.receiveShadow=!0)}),w.trimY!==void 0){const Le=w.trimY;d.traverse(Ue=>{const Ve=Ue;if(!Ve.isMesh)return;const Pe=Ve.geometry.getAttribute("position"),ne=Ve.geometry.getIndex();if(!Pe||!ne)return;const Se=[];for(let Ke=0;Ke<ne.count;Ke+=3){const nt=ne.getX(Ke),gt=ne.getX(Ke+1),it=ne.getX(Ke+2);Pe.getY(nt)<Le&&Pe.getY(gt)<Le&&Pe.getY(it)<Le||Se.push(nt,gt,it)}Ve.geometry.setIndex(Se),Ve.geometry.computeBoundingBox(),Ve.geometry.computeBoundingSphere()})}const A=new et;A.add(d),d.rotation.set(w.rotX??0,w.yaw??0,0),A.updateMatrixWorld(!0);let G=new Bn().setFromObject(A);const te=G.getSize(new O),Q=w.h?w.h/te.y:w.len?w.len/te.z:w.w?w.w/te.x:1;d.scale.setScalar(Q),A.updateMatrixWorld(!0),G=new Bn().setFromObject(A);const ye=G.getCenter(new O);return d.position.x-=ye.x,d.position.z-=ye.z,d.position.y-=G.min.y,A},ql=(d,w)=>Xl(d.clone(!0),w),Vh=(d,w)=>{const A=new an;for(const G of Object.keys(d.attributes))A.setAttribute(G,d.getAttribute(G));return A.setIndex(w),A.computeBoundingBox(),A.computeBoundingSphere(),A},Tm=d=>{const w=pt=>{if(pt.isMesh)return pt;for(const Dt of pt.children){const mt=w(Dt);if(mt)return mt}return null},A=w(d);if(!A)return null;const G=A.geometry,te=G.getAttribute("position"),Q=G.getIndex();if(!te||!Q)return null;const ye=[[],[],[],[],[],[]];for(let pt=0;pt<Q.count;pt+=3){const Dt=Q.getX(pt),mt=Q.getX(pt+1),Vt=Q.getX(pt+2),An=(te.getX(Dt)+te.getX(mt)+te.getX(Vt))/3,Nt=(te.getY(Dt)+te.getY(mt)+te.getY(Vt))/3;let Ui=0;Nt>.335?Ui=1:Math.abs(An)>.29&&Nt>-.2&&Nt<.35?Ui=An>0?2:3:Nt<-.44&&(Ui=An>=0?4:5),ye[Ui].push(Dt,mt,Vt)}const Le=A.material,Ue=new et,Ve=new et;Ve.position.set(0,-.44,0),Ue.add(Ve);const Pe=new lt(Vh(G,ye[0]),Le);Pe.position.set(0,.44,0),Ve.add(Pe);const ne=(pt,Dt,mt,Vt)=>{const An=new et;An.position.set(Dt,mt+.44,Vt);const Nt=new lt(Vh(G,pt),Le);return Nt.position.set(-Dt,-(mt+.44),-Vt),An.add(Nt),Ve.add(An),An},Se=ne(ye[1],0,.335,0),Ke=ne(ye[2],.29,.115,0),nt=ne(ye[3],-.29,.115,0),gt=ne(ye[4],.115,-.44,0),it=ne(ye[5],-.115,-.44,0);return Ke.rotation.z=-1.2,nt.rotation.z=1.2,{root:Ue,rig:{hips:Ve,head:Se,armL:Ke,armR:nt,legL:gt,legR:it}}},Am=d=>{const w=Se=>{if(Se.isMesh)return Se;for(const Ke of Se.children){const nt=w(Ke);if(nt)return nt}return null},A=w(d);if(!A)return null;const G=A.geometry,te=G.getAttribute("position"),Q=G.getIndex();if(!te||!Q)return null;const ye=[[],[],[],[],[]];for(let Se=0;Se<Q.count;Se+=3){const Ke=Q.getX(Se),nt=Q.getX(Se+1),gt=Q.getX(Se+2),it=te.getY(Ke),pt=te.getY(nt),Dt=te.getY(gt);if(it<-.38&&pt<-.38&&Dt<-.38)continue;const mt=(te.getX(Ke)+te.getX(nt)+te.getX(gt))/3,Vt=(it+pt+Dt)/3,An=(te.getZ(Ke)+te.getZ(nt)+te.getZ(gt))/3;let Nt=0;Vt<-.17&&An>.055&&An<.34?Nt=mt<0?1:2:Vt<-.2&&An<-.235&&An>-.46&&(Nt=mt<0?3:4),ye[Nt].push(Ke,nt,gt)}const Le=Se=>{const Ke=new an;for(const nt of Object.keys(G.attributes))Ke.setAttribute(nt,G.getAttribute(nt));return Ke.setIndex(Se),Ke.computeBoundingBox(),Ke.computeBoundingSphere(),Ke},Ue=A.material,Ve=new et;Ve.add(new lt(Le(ye[0]),Ue));const Pe=[],ne=new O;for(let Se=1;Se<=4;Se++){const Ke=new Bn;for(const pt of ye[Se])Ke.expandByPoint(ne.fromBufferAttribute(te,pt));const nt=Ke.getCenter(new O),gt=new et;gt.position.set(nt.x,-.11,nt.z);const it=new lt(Le(ye[Se]),Ue);it.position.set(-gt.position.x,-gt.position.y,-gt.position.z),gt.add(it),Ve.add(gt),Pe.push(gt)}return{root:Ve,legs:Pe}},gc=d=>{Wl(d.kind).then(w=>{if(!w||ma)return;let A=null;if(d.kind==="cow"){const G=Am(w);G&&(A=Xl(G.root,{len:oa.cow.len}),d.legs=G.legs)}A||(A=ql(w,oa[d.kind]));for(const G of d.group.children)G.visible=!1;d.group.add(A),d.glb=A})},Tn=[],xc=(d,w,A,G,te=0,Q=!1,ye=1,Le=ut(20,40))=>{const Ue=new et,Ve=L(16775920),Pe=L(15787216),ne=L(14698554),Se=L(15899182),Ke=L(2761504);_(Ue,y.sph,Ve,0,.3,0,.2,.2,.26);for(const it of[-1,1])_(Ue,y.sph,Pe,it*.17,.31,-.02,.07,.11,.14,{s:!1});for(let it=0;it<3;it++)_(Ue,y.cone,it===1?Pe:Ve,(it-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+it*.1,0,(it-1)*.35]});const nt=new et;nt.position.set(0,.46,.15),Ue.add(nt),_(nt,y.sph,Ve,0,.06,.04,.13,.13,.13),_(nt,y.sph,ne,0,.19,.02,.055,.07,.09,{s:!1}),_(nt,y.sph,ne,0,-.04,.1,.035,.055,.035,{s:!1}),_(nt,y.cone,Se,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const it of[-1,1])_(nt,y.sph,Ke,it*.085,.09,.085,.024,.024,.024,{s:!1});for(const it of[-1,1])_(Ue,y.cyl,Se,it*.07,.08,.02,.018,.16,.018,{s:!1});Ue.position.set(d,0,w),s.add(Ue);const gt={kind:"chicken",group:Ue,glb:null,legs:null,gait:0,head:nt,tail:null,fluff:null,x:d,z:w,yaw:ut(0,ns),tx:d,tz:w,hasTarget:!1,wait:ut(.4,1.8),phase:ut(0,5),speed:1.15,timer:A,slot:G,eat:0,bubble:null,penId:te,baby:Q,grow:ye,breedCd:Le};return Tn.push(gt),gc(gt),gt},Yl=(d,w,A,G,te=0,Q=!1,ye=1,Le=ut(25,45))=>{const Ue=new et,Ve=L(16249315,{rough:1,flat:!0}),Pe=L(4207919),ne=L(15781311,{rough:1}),Se=L(1906452);_(Ue,y.sph,ne,0,.5,0,.24,.2,.3,{s:!1});const Ke=new et;Ue.add(Ke),_(Ke,y.puff,Ve,0,.55,0,.34,.3,.42),_(Ke,y.puff,Ve,.2,.58,.1,.2,.2,.24,{s:!1}),_(Ke,y.puff,Ve,-.2,.58,.08,.2,.2,.24,{s:!1}),_(Ke,y.puff,Ve,.16,.6,-.2,.2,.2,.22,{s:!1}),_(Ke,y.puff,Ve,-.16,.62,-.2,.2,.2,.22,{s:!1}),_(Ke,y.puff,Ve,0,.78,-.02,.22,.18,.26,{s:!1});const nt=new et;nt.position.set(0,.64,.38),Ue.add(nt),_(nt,y.sph,Pe,0,0,.05,.15,.16,.17),_(nt,y.puff,Ve,0,.14,0,.11,.09,.11,{s:!1});for(const it of[-1,1])_(nt,y.sph,Pe,it*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,it*.5]}),_(nt,y.sph,L(16777215),it*.07,.04,.2,.028,.032,.02,{s:!1}),_(nt,y.sph,Se,it*.07,.04,.215,.016,.02,.012,{s:!1});for(const it of[-1,1])for(const pt of[-1,1])_(Ue,y.cyl,Pe,it*.15,.15,pt*.2,.055,.3,.055,{s:!1});Ue.position.set(d,0,w),s.add(Ue);const gt={kind:"sheep",group:Ue,glb:null,legs:null,gait:0,head:nt,tail:null,fluff:Ke,x:d,z:w,yaw:ut(0,ns),tx:d,tz:w,hasTarget:!1,wait:ut(.6,2),phase:ut(0,5),speed:.85,timer:A,slot:G,eat:0,bubble:de("🧶"),penId:te,baby:Q,grow:ye,breedCd:Le};return Tn.push(gt),gc(gt),gt},Gh=(d,w,A,G,te=0,Q=!1,ye=1,Le=ut(30,55))=>{const Ue=new et,Ve=L(16775150),Pe=L(3814192),ne=L(15972022),Se=L(15918018),Ke=L(2301210);_(Ue,y.sph,Ve,0,.84,0,.42,.36,.62),_(Ue,y.sph,Pe,.34,.98,.12,.1,.2,.26,{s:!1}),_(Ue,y.sph,Pe,-.36,.78,-.18,.08,.2,.24,{s:!1}),_(Ue,y.sph,Pe,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const pt of[-1,1])for(const Dt of[-1,1])_(Ue,y.cyl,Ve,pt*.24,.26,Dt*.4,.09,.52,.09),_(Ue,y.cyl,Pe,pt*.24,.055,Dt*.4,.095,.11,.095,{s:!1});const nt=new et;nt.position.set(0,1.02,.56),Ue.add(nt),_(nt,y.box,Ve,0,.12,.14,.32,.3,.34),_(nt,y.box,ne,0,0,.36,.3,.19,.18);for(const pt of[-1,1])_(nt,y.sph,Ke,pt*.068,.03,.455,.024,.03,.02,{s:!1}),_(nt,y.sph,Ke,pt*.13,.18,.31,.03,.035,.03,{s:!1}),_(nt,y.sph,Ve,pt*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,pt*.35]}),_(nt,y.cone,Se,pt*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-pt*.35]});const gt=new et;gt.position.set(0,.9,-.58),Ue.add(gt),_(gt,y.cyl,Ve,0,-.22,0,.03,.46,.03,{s:!1}),_(gt,y.sph,Pe,0,-.46,0,.06,.09,.06,{s:!1}),Ue.position.set(d,0,w),s.add(Ue);const it={kind:"cow",group:Ue,glb:null,legs:null,gait:0,head:nt,tail:gt,fluff:null,x:d,z:w,yaw:ut(0,ns),tx:d,tz:w,hasTarget:!1,wait:ut(.5,1.8),phase:ut(0,5),speed:.85,timer:A,slot:G,eat:0,bubble:de("🥛"),penId:te,baby:Q,grow:ye,breedCd:Le};return Tn.push(it),gc(it),it},Wh=(d,w,A,G,te=0,Q=!1,ye=1,Le=ut(25,45))=>{const Ue=new et,Ve=L(16033720),Pe=L(14713755),ne=L(2761504);_(Ue,y.sph,Ve,0,.42,0,.3,.28,.44);for(const nt of[-1,1])for(const gt of[-1,1])_(Ue,y.cyl,Pe,nt*.16,.12,gt*.26,.07,.24,.07,{s:!1});const Se=new et;Se.position.set(0,.5,.34),Ue.add(Se),_(Se,y.sph,Ve,0,0,.05,.2,.19,.2),_(Se,y.cyl,Pe,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const nt of[-1,1])_(Se,y.cone,Ve,nt*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,nt*-.35]}),_(Se,y.sph,ne,nt*.085,.07,.16,.024,.028,.02,{s:!1});Ue.position.set(d,0,w),s.add(Ue);const Ke={kind:"pig",group:Ue,glb:null,legs:null,gait:0,head:Se,tail:null,fluff:null,x:d,z:w,yaw:ut(0,ns),tx:d,tz:w,hasTarget:!1,wait:ut(.5,1.8),phase:ut(0,5),speed:.62,timer:A,slot:G,eat:0,bubble:de("🍄"),penId:te,baby:Q,grow:ye,breedCd:Le};return Tn.push(Ke),gc(Ke),Ke},jl=(d,w,A,G,te=0,Q=!1,ye=1)=>{const Le=Tn.length;return(d==="chicken"?xc:d==="sheep"?Yl:d==="cow"?Gh:Wh)(w,A,G,Le,te,Q,ye)},Rm=(d,w)=>{const A=Is(w),G=Jt(A.gateX+ut(-1.2,1.2),A.x1+.9,A.x2-.9),te=Jt((A.z1+A.z2)/2+ut(-.8,.8),A.z1+.9,A.z2-.9),Q=jl(d,G,te,999,w,!0,.15);return en(new O(G,1.6,te),d==="cow"?"🐄 ¡Nació un ternero!":d==="sheep"?"🐑 ¡Nació un corderito!":d==="pig"?"🐷 ¡Nació un lechón!":"🐣 ¡Nació un pollito!","#ffe36e",20),zn(new O(G,.8,te),[16773288,16758741,16777215],10,2.6),At.ready(),ni(),Q};xc(8.45,1.55,3,0),xc(10.2,2.05,6.5,1),xc(11.8,-.85,10,2),Yl(9.1,.55,5,3),Yl(11.35,1,13,4),Gh(10.55,-.55,6,5),Wh(9.4,2.35,8,6);const Cm=(d,w,A)=>{const G=Is(d);return!(!G.built||w<G.x1+.7||w>G.x2-.7||A<G.z1+.7||A>G.z2-.7||d===0&&(w<9.05&&A<-1.05||w>10.65&&A<-1.75||w<8.8&&A>2))},Xh=(d,w,A,G,te)=>{const Q=w-d.x,ye=A-d.z,Le=Math.hypot(Q,ye);if(Le<=.06)return!1;const Ue=Math.min(Le,G*te);return d.x+=Q/Le*Ue,d.z+=ye/Le*Ue,d.yaw=So(d.yaw,Math.atan2(Q,ye),1-Math.exp(-7*te)),d.phase+=te*G*4.4,!0},Ds=new et;s.add(Ds);const qh=L(15909775),Yh=L(14240573),$l=L(4156853),jh=L(16042847),Pm=L(7029800),Kl=L(2366488),vc=[],aa=[];for(const d of[-1,1]){const w=new et;w.position.set(d*.115,.52,0),Ds.add(w),_(w,y.box,$l,0,-.2,0,.17,.4,.19),_(w,y.box,Pm,0,-.44,.035,.19,.15,.27,{s:!1}),vc.push(w)}const fs=new et;Ds.add(fs),_(fs,y.box,$l,0,.76,0,.5,.46,.34),_(fs,y.box,Yh,0,.98,0,.54,.2,.36),_(fs,y.box,$l,0,.92,.18,.28,.24,.03,{s:!1});for(const d of[-1,1])_(fs,y.sph,L(16767050,{rough:.5}),d*.09,.97,.2,.03,.03,.02,{s:!1});for(const d of[-1,1]){const w=new et;w.position.set(d*.34,.97,0),fs.add(w),_(w,y.box,Yh,0,-.13,0,.15,.3,.17),_(w,y.sph,qh,0,-.34,0,.085,.085,.085,{s:!1}),aa.push(w)}const hs=new et;hs.position.set(0,1.13,0),fs.add(hs),_(hs,y.sph,qh,0,.12,0,.23,.23,.22);for(const d of[-1,1])_(hs,y.sph,Kl,d*.082,.15,.195,.03,.036,.02,{s:!1}),_(hs,y.sph,L(16095898),d*.14,.08,.172,.048,.036,.03,{s:!1});_(hs,y.sph,L(15774084),0,.09,.225,.038,.034,.03,{s:!1}),_(hs,y.cyl,jh,0,.28,0,.43,.045,.43),_(hs,y.cyl,jh,0,.4,0,.21,.21,.21),_(hs,y.cyl,L(14240573),0,.325,0,.222,.06,.222,{s:!1}),Ds.position.set(-3.25,0,3.85),Ds.rotation.y=.85;let ir=null,Zl=null;Wl("farmer").then(d=>{if(!d||ma)return;const w=Tm(d),A=w?Xl(w.root,oa.farmer):ql(d,oa.farmer);for(const G of vc)G.visible=!1;fs.visible=!1,Ds.add(A),ir=A,w&&(Zl=w.rig)});const Zi=new et;s.add(Zi);const yc=L(13208139),$h=L(15982528),Lm=L(4863011);_(Zi,y.sph,yc,0,.38,0,.2,.19,.32),_(Zi,y.sph,$h,0,.36,.2,.15,.15,.16,{s:!1});for(const d of[-1,1])for(const w of[-1,1])_(Zi,y.box,yc,d*.11,.1,w*.2,.075,.2,.075,{s:!1});const sr=new et;sr.position.set(0,.56,.26),Zi.add(sr),_(sr,y.sph,yc,0,0,0,.16,.15,.15),_(sr,y.sph,$h,0,-.035,.14,.085,.07,.11,{s:!1}),_(sr,y.sph,Kl,0,-.02,.24,.035,.03,.03,{s:!1});for(const d of[-1,1])_(sr,y.box,Lm,d*.13,.09,-.03,.07,.17,.06,{r:[0,0,d*.3],s:!1}),_(sr,y.sph,Kl,d*.07,.05,.13,.024,.028,.02,{s:!1});const _c=new et;_c.position.set(0,.45,-.3),Zi.add(_c),_(_c,y.box,yc,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const Pt={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};Zi.position.set(Pt.x,0,Pt.z);let bc=null;Wl("dog").then(d=>{if(!d||ma)return;const w=ql(d,oa.dog);for(const A of Zi.children)A.visible=!1;Zi.add(w),bc=w});const Kh=[],Zh=[16767050,16777215,16224179,9425919,16757611];for(let d=0;d<5;d++){const w=new et,A=L(Zh[d],{rough:.6,emissive:Zh[d],ei:.2}),G=_(w,y.quad,A,-.1,0,0,.22,1,.16,{s:!1}),te=_(w,y.quad,A,.1,0,0,.22,1,.16,{s:!1});s.add(w),Kh.push({g:w,w1:G,w2:te,cx:ut(-1.5,4),cz:ut(0,5.2),r:ut(1.2,3),sp:ut(.4,.8),ph:ut(0,6)})}const Jl=520,Jh=15,ds=new Float32Array(Jl*6);{const d=Pa(99);for(let w=0;w<Jl;w++){const A=d()*34-15,G=d()*27-12,te=d()*Jh;ds[w*6]=A,ds[w*6+1]=te,ds[w*6+2]=G,ds[w*6+3]=A+.06,ds[w*6+4]=te-.45,ds[w*6+5]=G}}const Qh=new an,Ql=new vn(ds,3);Ql.setUsage(Xg),Qh.setAttribute("position",Ql);const ed=new Il({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),jr=new gh(Qh,ed);jr.frustumCulled=!1,jr.visible=!1,s.add(jr);const td=[];for(let d=0;d<14;d++){const w=new lt(new Xr(.05,6,6),new Cn({color:16774554,transparent:!0,opacity:0}));w.position.set(-6+Math.random()*16,.6+Math.random()*1.6,-4+Math.random()*10),s.add(w),td.push({m:w,base:w.position.clone(),phase:Math.random()*Math.PI*2,sp:.6+Math.random()*.8})}let ln=30,Ns=0,Us=!1,ca=!0,$r=0,ps=!0,wi=0,Kr=0,nd=!1,id=!1;const ei=[],la=[],Zr=2,Jr=60;let ua=0,Mc=0,Qr=0,sd=-1;const vi={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0},qt={wheat:0,carrot:0,berry:0,pumpkin:0,melon:0},ms={wheat:6,carrot:14,berry:24,pumpkin:30,melon:35},Yt={state:"idle",t:0,x:13.2,z:8.4};let pn=1,fa=1,wc=0,Fs=0,Di=0;const ti=24;let Mn=10,Sc=0,ks=0,ha=0,jt=0,da="",gs=null;const Gn={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0,sales:0},Re={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},xs={x:Re.x,z:Re.z},Ni=[],eo=[],Ec=[],eu=26,Im=22,Dm=18,rd=26;let Si=null,pa=null;const Nm=d=>{if(!pa)try{const w=d.createBuffer(1,Math.floor(d.sampleRate*2),d.sampleRate),A=w.getChannelData(0);for(let Le=0;Le<A.length;Le++)A[Le]=Math.random()*2-1;const G=d.createBufferSource();G.buffer=w,G.loop=!0;const te=d.createBiquadFilter();te.type="highpass",te.frequency.value=380;const Q=d.createBiquadFilter();Q.type="lowpass",Q.frequency.value=1900;const ye=d.createGain();ye.gain.value=0,G.connect(te).connect(Q).connect(ye).connect(d.destination),G.start(),pa={src:G,gain:ye}}catch{pa=null}},to=()=>{if(!Si)try{const d=window.AudioContext??window.webkitAudioContext;d&&(Si=new d)}catch{Si=null}return Si&&Si.state==="suspended"&&Si.resume().catch(()=>{}),Si&&Nm(Si),Si},sn=(d,w=.12,A="sine",G=.07,te=0,Q=0)=>{const ye=Si;if(!ye)return;const Le=ye.currentTime+Q,Ue=ye.createOscillator(),Ve=ye.createGain();Ue.type=A,Ue.frequency.setValueAtTime(d,Le),te&&Ue.frequency.exponentialRampToValueAtTime(Math.max(30,d+te),Le+w),Ve.gain.setValueAtTime(1e-4,Le),Ve.gain.exponentialRampToValueAtTime(G,Le+.012),Ve.gain.exponentialRampToValueAtTime(1e-4,Le+w),Ue.connect(Ve).connect(ye.destination),Ue.start(Le),Ue.stop(Le+w+.03)},vs=(d=.12,w=.05,A=0)=>{const G=Si;if(!G)return;const te=G.currentTime+A,Q=Math.max(1,Math.floor(G.sampleRate*d)),ye=G.createBuffer(1,Q,G.sampleRate),Le=ye.getChannelData(0);for(let Pe=0;Pe<Q;Pe++)Le[Pe]=(Math.random()*2-1)*(1-Pe/Q);const Ue=G.createBufferSource();Ue.buffer=ye;const Ve=G.createGain();Ve.gain.value=w,Ue.connect(Ve).connect(G.destination),Ue.start(te)},At={plant:()=>{vs(.08,.05),sn(300,.1,"triangle",.08,160)},harvest:(d=!1)=>{sn(660,.09,"triangle",.07),sn(880,.09,"triangle",.07,0,.07),sn(d?1320:1100,.16,"triangle",.075,0,.14),d&&sn(1760,.22,"sine",.06,0,.24)},egg:()=>{sn(520,.08,"sine",.07,220)},milk:()=>{sn(300,.12,"triangle",.08,180),sn(520,.1,"triangle",.06,0,.09)},shear:()=>{vs(.14,.06),vs(.09,.045,.1),sn(620,.1,"triangle",.06,120,.16)},feed:()=>{vs(.07,.06),vs(.07,.05,.1),vs(.07,.055,.2),sn(700,.12,"sine",.05,0,.26)},water:()=>{vs(.16,.05),sn(620,.1,"sine",.05,260,.03),sn(880,.14,"sine",.04,320,.11)},cast:()=>{vs(.09,.04),sn(420,.12,"sine",.05,240)},bite:()=>{sn(880,.08,"triangle",.07),sn(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((d,w)=>sn(d,.14,"triangle",.07,0,w*.08))},pet:()=>{sn(720,.09,"sine",.05,180),sn(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((d,w)=>{sn(d,.22,"triangle",.08,0,w*.09),sn(d*2,.18,"sine",.03,0,w*.09)})},goal:()=>{[784,988,1175].forEach((d,w)=>sn(d,.16,"sine",.06,0,w*.07))},error:()=>{sn(180,.1,"square",.035,-40)},ready:()=>{sn(880,.08,"sine",.035)}},ci={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},Um=(d,w)=>{const A=Si;if(!A||!pa)return;const G=ps&&A.state==="running"&&!document.hidden;if(pa.gain.gain.setTargetAtTime(G&&h?.075:0,A.currentTime,.45),!G||Us)return;const te=w>.38,Q=w<.22;if(ci.bird-=d,ci.bird<=0&&(ci.bird=ut(2.4,6.8),te&&!h)){const ye=ut(2200,3300),Le=2+Math.floor(Math.random()*3);for(let Ue=0;Ue<Le;Ue++)sn(ye+ut(-180,260),ut(.05,.09),"sine",ut(.009,.018),ut(420,950),Ue*ut(.09,.15))}if(ci.cricket-=d,ci.cricket<=0&&(ci.cricket=ut(1.1,3),Q&&!h)){const ye=ut(3900,4500),Le=3+Math.floor(Math.random()*3);for(let Ue=0;Ue<Le;Ue++)sn(ye,.032,"sine",.007,0,Ue*.075)}if(ci.moo-=d,ci.moo<=0&&(ci.moo=ut(10,22),!h)){const ye=Tn.find(Le=>Le.kind==="cow"&&Math.hypot(Le.x-Re.x,Le.z-Re.z)<12);if(ye){const Le=Jt(1-Math.hypot(ye.x-Re.x,ye.z-Re.z)/14,.2,1)*.03;sn(150,.17,"triangle",Le,26),sn(134,.62,"triangle",Le*1.15,-50,.14)}}if(ci.cluck-=d,ci.cluck<=0&&(ci.cluck=ut(4,9),!h)){const ye=Tn.find(Le=>Le.kind==="chicken"&&Math.hypot(Le.x-Re.x,Le.z-Re.z)<8);if(ye){const Le=Jt(1-Math.hypot(ye.x-Re.x,ye.z-Re.z)/10,.25,1)*.022;sn(780,.055,"triangle",Le,150),sn(650,.07,"triangle",Le,-50,.1),Math.random()<.6&&sn(730,.055,"triangle",Le,140,.24)}}if(ci.wave-=d,ci.wave<=0){ci.wave=ut(2.6,5.4);const ye=Math.hypot(Re.x-13.8,Re.z-8.8);if(ye<10.5&&!h){const Le=Jt(1-ye/11.5,.2,1)*.03;vs(.9,Le),vs(.65,Le*.55,.32)}}};o("keydown",()=>{to()}),o("pointerdown",()=>{to()}),o("pointerdown",()=>{fe&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",d=>{fe&&document.pointerLockElement===t&&(Re.yaw-=d.movementX*.0032,Re.pitch=Jt(Re.pitch-d.movementY*.0026,-1.2,1.2))});const tu=()=>{ca&&(ca=!1,H.classList.add("hide"),to(),window.setTimeout(()=>{H.isConnected&&(H.style.display="none")},480))};q.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),tu()}),H.addEventListener("pointerdown",d=>{q.contains(d.target)||tu()}),o("keydown",d=>{ca&&(d.code==="Enter"||d.code==="Space"||d.code==="KeyE")&&(d.preventDefault(),tu())});let ma=!1;a.addEventListener("abort",()=>{ma=!0;try{Si?.close()}catch{}});const Ot=(d,w=1.9)=>{N.textContent=d,Sc=w,N.style.opacity="1"},en=(d,w,A="#ffffff",G=20,te=1.1)=>{eo.length>34&&eo.shift().el.remove();const Q=document.createElement("div");Q.className="farm-float",Q.textContent=w,Q.style.color=A,Q.style.fontSize=G+"px",n.appendChild(Q),eo.push({el:Q,pos:d.clone(),life:te,max:te,vel:1.15})},zn=(d,w,A=8,G=3)=>{for(let te=0;te<A;te++){let Q=Ec.find(Ue=>Ue.life<=0);if(!Q){if(Ec.length>=96)break;const Ue=new lt(y.box,me(w[0]));Ue.castShadow=!1,s.add(Ue),Q={mesh:Ue,v:new O,spin:new O,life:0,max:1},Ec.push(Q)}Q.mesh.visible=!0,Q.mesh.material=me(w[te%w.length]),Q.mesh.position.set(d.x+ut(-.15,.15),d.y+ut(-.1,.15),d.z+ut(-.15,.15));const ye=ut(0,ns),Le=ut(.4,1)*G;Q.v.set(Math.cos(ye)*Le*.7,ut(.6,1.3)*G,Math.sin(ye)*Le*.7),Q.spin.set(ut(-8,8),ut(-8,8),ut(-8,8)),Q.max=Q.life=ut(.55,.95),Q.mesh.scale.setScalar(ut(.06,.11))}},nu=()=>pn===1?150:pn===2?320:0,no=[{text:"Planta tu primer cultivo",done:()=>Gn.planted>=1},{text:"Cosecha 3 cultivos",done:()=>Gn.harvests>=3},{text:"Vende una carga en la camioneta",done:()=>Gn.sales>=1},{text:"Recoge 3 productos de tus animales",done:()=>Gn.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>pn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>pn>=3}],od=()=>{ha=1,z.innerHTML=ks<no.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${no[ks].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},ad=()=>{const d=Math.floor(f/1440)+1,w=Math.floor(f%1440),A=String(Math.floor(w/60)).padStart(2,"0"),G=String(w%60).padStart(2,"0"),te=h?"🌧️":w>=360&&w<1140?"🌤️":"🌙";v.textContent=`${te} Día ${d} · ${A}:${G}`},ga=()=>{P.innerHTML=`<span>🌾<b>${vi.wheat}</b></span><span>🥕<b>${vi.carrot}</b></span><span>🍓<b>${vi.berry}</b></span><span>🎃<b>${vi.pumpkin}</b></span><span>🍈<b>${vi.melon}</b></span><span>🐟<b>${vi.fish}</b></span>`},Tc=()=>{he.forEach((d,w)=>{d.classList.toggle("sel",w===Ns),d.classList.toggle("off",ln<_s[w].cost)})},Ac=()=>{I.textContent=Us?"▶️":"⏸️",I.title=Us?"Reanudar (P)":"Pausar (P)",C.textContent=`⏩ ${La[$r]}x`,C.classList.toggle("off",La[$r]===1),R.textContent=ps?"🎵":"🔇",R.classList.toggle("off",!ps),R.title=ps?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",F.style.display=Us?"block":"none"},cd=d=>{Us!==d&&(Us=d,Ac())},ld=()=>{$r=($r+1)%La.length,Ac(),Ot(`Velocidad del tiempo: ${La[$r]}x ⏩`,1.2),At.ready()},ud=()=>{ps=!ps,Ac(),Ot(ps?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),ps&&to()},ni=()=>{(Kr>2||Kr<=0)&&(Kr=2)},Ei=d=>{ln+=d,wc=1,d<0&&(Fs=.35),M.textContent=String(ln),Tc(),ni()},fd=()=>{Qe.group.visible=pn===1,ot.visible=pn===1,rt.visible=pn>=2,vt.visible=pn>=3;const d=pn>=3?re:B;ht.front.material=d,ht.back.material=d,g.textContent=pn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${pn}`},Fm=d=>{const w=_s[Ns];if(ln<w.cost){At.error(),Fs=.5,Ot(`Te faltan ${w.cost-ln} 🪙 para sembrar ${w.name.toLowerCase()}`);return}Ei(-w.cost),d.state="growing",d.watered=!1,d.waterDrop.visible=!1,d.crop=w,d.stage=0,d.t=0,ls(d,0),Gn.planted++,en(new O(d.x,1,d.z),`${w.icon} ${w.name}`,"#fff8e8",15),zn(new O(d.x,.3,d.z),[10119743,8146477,12552792],5,1.8),At.plant()},hd=d=>{const w=d.crop,A=Math.random()<.12,G=A?2:1;Gn.harvests++,vi[w.id]+=G,ga(),A&&Gn.golden++,d.state="empty",d.t=0,d.watered=!1,d.waterDrop.visible=!1,d.glow.visible=!1,d.cropGroup&&(d.cropGroup.removeFromParent(),d.cropGroup=null),en(new O(d.x,1.25,d.z),A?`¡Dorada! +${G} ${w.icon}`:`+${G} ${w.icon}`,A?"#ffe36e":"#fff2b0",A?24:22),en(new O(d.x,.85,d.z),w.icon,"#ffffff",20,.9),zn(new O(d.x,.7,d.z),A?[16767050,16774056,16756778]:[16767050,16773560,9425770],A?18:11,2.8),At.harvest(A),A?Ot("¡Cosecha dorada! Doble cosecha ✨ (véndela en la camioneta)"):Gn.harvests===1&&Ot("Lleva la cosecha a la camioneta para venderla 🚚",2.2),ni()},km=()=>{if(pn>=3){At.error();return}const d=nu();if(ln<d){At.error(),Ot(`Faltan ${d-ln} 🪙 para mejorar la casa`);return}Ei(-d),pn++,fd(),fa=0,At.upgrade(),Ot(pn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const w=new O(-6.2,2.6,-2.9);zn(w,[16739179,16767050,6538685,16224179,9425770],28,5.6),zn(new O(-7.8,4.6,-3),[16767050,16777215],14,4.6),zn(new O(-4.6,4.6,-3),[16767050,16777215],14,4.6),en(new O(-6.2,4.8+pn*1.1,-4.6),`¡Nivel ${pn}!`,"#ffe36e",28,1.6)},zm={chicken:25,sheep:45,cow:90,pig:60},Om={chicken:"gallina",sheep:"oveja",cow:"vaca",pig:"cerdo"},Bm={chicken:"🐔",sheep:"🐑",cow:"🐄",pig:"🐷"},dd=(d,w)=>{const A=Is(w);if(!A.built){At.error(),Ot("Primero construye el corral",1.4);return}if(lc(w).length>=uc(w)){At.error(),Ot("Este corral est? lleno",1.6);return}const G=zm[d];if(ln<G){At.error(),Fs=.5,Ot("Te faltan "+(G-ln)+" 🪙 para comprar "+Om[d],1.6);return}Ei(-G);const te=Jt(A.gateX+ut(-1.2,1.2),A.x1+.9,A.x2-.9),Q=Jt((A.z1+A.z2)/2+ut(-.8,.8),A.z1+.9,A.z2-.9);jl(d,te,Q,d==="chicken"?6:d==="cow"?18:d==="pig"?16:20,w,!1,1),en(new O(te,1.8,Q),Bm[d]+" ?Comprado!","#ffe36e",20),zn(new O(te,.8,Q),[16767050,9425770,16777215],10,2.6),At.ready(),ni()},Hm=d=>{const w=Is(d);if(!(!w||w.built)){if(ln<w.cost){At.error(),Fs=.5,Ot("Te faltan "+(w.cost-ln)+" 🪙 para construir el corral",1.6);return}Ei(-w.cost),w.built=!0,fc(),zn(new O(w.gateX,1,w.z2),[16767050,13208162,9425770],18,3.2),en(new O(w.gateX,2,w.z2),"📦 ¡Corral listo!","#ffe36e",22),At.upgrade(),ni()}},Vm=d=>{const w=Mi.filter(ye=>ye.built);if(w.length<2){Ot("Construye otro corral para mover animales",1.6);return}const A=w.map(ye=>ye.id),G=A.indexOf(d.penId),te=A[(G+1)%A.length],Q=Is(te);if(lc(te).length>=uc(te)){At.error(),Ot("Ese corral est? lleno",1.4);return}d.penId=te,d.x=Jt(Q.gateX+ut(-1,1),Q.x1+.9,Q.x2-.9),d.z=Jt((Q.z1+Q.z2)/2+ut(-.8,.8),Q.z1+.9,Q.z2-.9),d.tx=d.x,d.tz=d.z,d.hasTarget=!1,d.wait=.2,d.group.position.set(d.x,0,d.z),en(new O(d.x,1.6,d.z),"📦 Movido a "+Q.name,"#cfefff",18),At.plant(),ni()},pd=d=>{if(d.baby){At.error(),Ot("Aún es pequeño, deja que crezca 🍼",1.4);return}if(d.timer>0){At.error(),Ot("Aún no está listo, espera un poco",1.1);return}const w=new O(d.x,d.kind==="cow"?1.45:1.05,d.z);Gn.animalGoods++,d.kind==="cow"?(Ei(14),d.timer=Im,en(new O(d.x,2.35,d.z),"+14 🥛","#ffd84a",21),zn(w,[16777215,16774089,12576511],9,2.2),At.milk()):d.kind==="pig"?(Ei(12),d.timer=Dm,en(new O(d.x,1.5,d.z),"+12 🍄","#ffd84a",21),zn(w,[10119743,14266442,16033720],9,2.2),At.shear()):(Ei(18),d.timer=eu,en(new O(d.x,1.6,d.z),"+18 🧶","#ffd84a",21),zn(w,[16777215,16249315,15721161],11,2.2),At.shear()),en(new O(d.x,d.kind==="cow"?2.4:2,d.z),"❤️","#ff6b81",19),ni()},md=()=>{if(Di>0){At.error(),Ot(`El comedero estará listo en ${Math.ceil(Di)} s`);return}Di=rd,ni(),Tr.visible=!1,At.feed(),Ot("¡A comer! 🐔🐑🐄",1.6);for(const d of Tn)d.eat=4.8,d.wait=0,d.hasTarget=!1,d.kind==="chicken"?d.timer=Math.max(.8,d.timer-5):d.kind==="cow"?d.timer=Math.max(0,d.timer-9):d.timer=Math.max(0,d.timer-10),en(new O(d.x,d.kind==="cow"?1.9:d.kind==="sheep"?1.45:d.kind==="pig"?1.25:.95,d.z),"❤️","#ff6b81",d.kind==="chicken"?14:19,1.2);zn(new O(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8);for(const d of Mi)if(d.built)for(const w of["chicken","sheep","cow","pig"]){const A=Tn.filter(G=>G.penId===d.id&&G.kind===w&&!G.baby&&G.breedCd<=0);A.length>=2&&lc(d.id).length<uc(d.id)&&(A[0].breedCd=120,A[1].breedCd=120,Rm(w,d.id))}},gd=(d,w,A)=>{const G=new et;G.position.set(d,.1,w),G.scale.setScalar(.01),s.add(G),_(G,y.sph,L(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const te=new lt(y.ring,new Cn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));te.rotation.x=-Math.PI/2,te.position.y=.02,te.scale.setScalar(.28),G.add(te),Ni.push({group:G,x:d,z:w,age:A})},Gm=d=>{const w=Jt(d.x+Math.sin(d.yaw)*.42,7.05,11.9),A=Jt(d.z+Math.cos(d.yaw)*.42,-2.7,3.35);gd(w,A,0),At.egg(),ni()},xd=d=>d.watered||d.state!=="growing"?!1:Mn<=0&&!h?(At.error(),Ot("No tienes agua. Recógela en el barril o en el estanque 💧",1.8),!1):(h||(Mn=Math.max(0,Mn-1)),d.watered=!0,d.waterDrop.visible=!0,d.t=Math.min(d.crop.grow,d.t+d.crop.grow*.3),ni(),en(new O(d.x,1,d.z),h?"🌧️ ¡Regada!":"💧 ¡Regada!","#8fd3ff",16),zn(new O(d.x,.45,d.z),[9425919,12576511,16777215],8,2),At.water(),!0),vd=(d=ti)=>{if(Mn>=ti)return Ot("El agua ya está llena 💧",1.2),!1;const w=Mn;return Mn=Jt(Mn+d,0,ti),en(new O(Re.x,1.6,Re.z),`+${Math.round(Mn-w)} 💧`,"#8fd3ff",18),At.water(),ni(),!0},Wm=()=>{const d=Re.x-13.8,w=Re.z-8.8,A=Math.hypot(d,w)||1;Yt.state="cast",Yt.t=ut(1.3,2.9),Yt.x=13.8+d/A*1,Yt.z=8.8+w/A*.72,Te.position.set(Yt.x,.07,Yt.z),Te.visible=!0,je.position.set(Yt.x,.045,Yt.z),je.visible=!0,At.cast(),Ot("🎣 Lanzas el anzuelo… espera a que pique",1.8)},Xm=()=>{const d=wM();Yt.state="idle",Yt.t=0,Te.visible=!1,je.visible=!1,Ei(d.value),Gn.fish++,vi.fish++,ga(),en(new O(Re.x,1.8,Re.z),`${d.icon} +${d.value} 🪙`,"#ffe36e",23),en(new O(Re.x,1.35,Re.z),`${d.name}`,"#ffffff",16,1.3),zn(new O(Re.x,1,Re.z),d.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],d.id==="dorado"?20:12,3),At.catch(),Ot(d.id==="dorado"?`✨ ¡Pez dorado! +${d.value} 🪙`:`¡Has pescado ${d.name.toLowerCase()}! +${d.value} 🪙`,2.2)},qm=()=>{Pt.happy=2.2,Gn.pets++,en(new O(Pt.x,1.05,Pt.z),"❤️","#ff6b81",24),en(new O(Pt.x,1.35,Pt.z),"¡Guau!","#fff8e8",15,1.1),zn(new O(Pt.x,.7,Pt.z),[16748453,16765404,16777215],9,2.3),At.pet(),ni()},rn=(d,w,A=-1/0,G=1/0)=>typeof d=="number"&&Number.isFinite(d)?Jt(d,A,G):w,Rc=()=>{if(!(nd||ma||!n.isConnected))try{localStorage.setItem(Zu,JSON.stringify({v:1,savedAt:Date.now(),coins:ln,selected:Ns,houseLevel:pn,feedT:Di,goalIndex:ks,worldMinutes:f,isRaining:h,rainTimer:ua,rainDuration:Mc,rainCheckTimer:Qr,ambientOn:ps,waterStored:Mn,pantry:{...vi},truckCargo:{...qt},stats:{...Gn},player:[Re.x,Re.z,Re.yaw],homeItems:{...We},pens:Mi.map(d=>({id:d.id,built:d.built})),workers:ei.map(d=>({x:+d.x.toFixed(2),z:+d.z.toFixed(2)})),plots:kn.map(d=>[d.state,d.crop.id,Math.round(d.t*100)/100,d.watered?1:0]),animals:Tn.map(d=>({kind:d.kind,x:+d.x.toFixed(2),z:+d.z.toFixed(2),timer:Math.round(Math.max(0,d.timer)*10)/10,penId:d.penId,baby:d.baby?1:0,grow:+d.grow.toFixed(3),breedCd:Math.round(Math.max(0,d.breedCd)*10)/10})),eggs:Ni.map(d=>[d.x,d.z,d.age])}))}catch{}},Ym=()=>{let d;try{const w=localStorage.getItem(Zu);if(!w)return!1;const A=JSON.parse(w);if(!A||typeof A!="object")return!1;d=A}catch{return!1}if(!d||d.v!==1)return!1;try{ln=Math.round(rn(d.coins,30,0,1e9)),Ns=Math.round(rn(d.selected,0,0,_s.length-1)),pn=Math.round(rn(d.houseLevel,1,1,3)),ks=Math.round(rn(d.goalIndex,0,0,no.length)),Di=rn(d.feedT,0,0,rd),Mn=rn(d.waterStored,10,0,ti),f=rn(d.worldMinutes,540,0,1e9),h=d.isRaining===!0,ua=rn(d.rainTimer,0,0,7200),Mc=rn(d.rainDuration,0,0,7200),Qr=rn(d.rainCheckTimer,10,0,10),ps=d.ambientOn!==!1;const w=Array.isArray(d.pens)?d.pens:[];for(const Pe of w){if(!Pe||typeof Pe!="object")continue;const ne=Pe,Se=Mi.find(Ke=>Ke.id===Math.round(rn(ne.id,-1)));Se&&Se.id!==0&&(Se.built=ne.built===!0)}const A=d.homeItems;if(A&&typeof A=="object"){const Pe=A;for(const ne of Object.keys(We))We[ne]=Pe[ne]===!0}const G=d.pantry;if(G&&typeof G=="object"){const Pe=G;for(const ne of Object.keys(vi))vi[ne]=Math.round(rn(Pe[ne],0,0,1e9))}const te=d.truckCargo;if(te&&typeof te=="object"){const Pe=te;for(const ne of Object.keys(qt))qt[ne]=Math.round(rn(Pe[ne],0,0,999))}const Q=d.stats;if(Q&&typeof Q=="object"){const Pe=Q;for(const ne of Object.keys(Gn))Gn[ne]=Math.round(rn(Pe[ne],0,0,1e9))}if(Array.isArray(d.player)){const Pe=rn(d.player[0],Re.x,-16,16),ne=rn(d.player[1],Re.z,-12,12);$(Pe,ne)||(Re.x=Pe,Re.z=ne,Re.yaw=rn(d.player[2],Re.yaw),xs.x=Re.x,xs.z=Re.z)}const ye=Array.isArray(d.plots)?d.plots:[];for(let Pe=0;Pe<kn.length&&Pe<ye.length;Pe++){const ne=kn[Pe],Se=ye[Pe];if(!Array.isArray(Se))continue;const Ke=Se[0]==="growing"||Se[0]==="ready"?Se[0]:"empty",nt=_s.find(it=>it.id===Se[1]);if(Ke==="empty"||!nt)continue;ne.crop=nt,ne.state=Ke,ne.watered=Se[3]===1||Se[3]===!0,ne.t=rn(Se[2],0,0,nt.grow*6);const gt=nt.grow*(ne.watered?.5:1);ne.stage=Ke==="ready"||ne.t>=gt?2:ne.t>=gt*.45?1:0,ls(ne,ne.stage),ne.glow.visible=Ke==="ready",ne.waterDrop.visible=ne.watered&&Ke==="growing"}const Le=Array.isArray(d.animals)?d.animals:[];if(Le.length>0&&typeof Le[0]=="object"&&Le[0]!==null&&"kind"in Le[0]){for(const Pe of Tn)Pe.group.removeFromParent(),Pe.bubble&&Pe.bubble.remove();Tn.length=0;for(const Pe of Le.slice(0,30)){if(!Pe||typeof Pe!="object")continue;const ne=Pe,Se=ne.kind==="sheep"||ne.kind==="cow"||ne.kind==="pig"?ne.kind:"chicken",Ke=Math.round(rn(ne.penId,0,0,2)),nt=rn(ne.x,9,-12,12),gt=rn(ne.z,0,-10,10),it=rn(ne.timer,10,0,600),pt=ne.baby===1||ne.baby===!0,Dt=rn(ne.grow,pt?.2:1,0,1),mt=rn(ne.breedCd,30,0,999),Vt=jl(Se,nt,gt,it,Ke,pt,Dt);Vt&&(Vt.breedCd=mt)}}else Tn.forEach((Pe,ne)=>{Pe.timer=rn(Le[ne],Pe.timer,0,600)});const Ue=Array.isArray(d.eggs)?d.eggs:[];for(const Pe of Ue.slice(0,8))Array.isArray(Pe)&&gd(rn(Pe[0],9,7.05,11.9),rn(Pe[1],.5,-2.7,3.35),rn(Pe[2],0,0,60));const Ve=Array.isArray(d.workers)?d.workers:[];for(const Pe of Ve.slice(0,Zr)){if(!Pe||typeof Pe!="object")continue;const ne=Pe;let Se=rn(ne.x,-8.8,-13,13),Ke=rn(ne.z,-3.2,-10,10);$(Se,Ke)&&(Se=-8.2,Ke=-2.6),ei.push({x:Se,z:Ke,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ut(.3,1.2),tx:-7.8,tz:-2.4,cd:0})}return Qs(),!0}catch{return!1}},iu=[{key:"bed",label:"Cama de paja",icon:"🛏️",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"🪑",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"🧶",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"Lámpara",icon:"🪔",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"🍳",cost:120,level:3,x:-2.2,z:1.3}],jm=()=>{let d=null;const w=Ve=>{(!d||Ve.score<d.score)&&(d=Ve)};if(fe){const Ve=Math.hypot(Re.x-60,Re.z-62.15);Ve<1.2&&w({kind:"exit",plot:null,animal:null,score:Ve/1.2});const Pe=Math.hypot(Re.x-(60+2.1),Re.z-(60-1.8));Pe<1.2&&w({kind:"workbench",plot:null,animal:null,score:Pe/1.2+.05});for(const ne of iu){if(We[ne.key])continue;const Se=Math.hypot(Re.x-(60+ne.x),Re.z-(60+ne.z));Se<1.1&&w({kind:"homeitem",plot:null,animal:null,score:Se/1.1+.1,item:ne.key})}return d}for(const Ve of kn){const Pe=Math.max(Math.abs(Re.x-Ve.x)-.675,0),ne=Math.max(Math.abs(Re.z-Ve.z)-.675,0),Se=Math.hypot(Pe,ne);Se<.55&&w({kind:"plot",plot:Ve,animal:null,score:Se/.55+.2})}const A=Math.hypot(Re.x+6.2,Re.z+3.05);A<1.35&&w({kind:"door",plot:null,animal:null,score:A/1.35+.1});const G=Math.hypot(Re.x-7.75,Re.z-2.65);G<1.45&&w({kind:"trough",plot:null,animal:null,score:G/1.45+.15});const te=Math.hypot(Re.x- -2.6,Re.z- -5.5);te<1.4&&w({kind:"barrel",plot:null,animal:null,score:te/1.4+.1});const Q=Math.hypot(Re.x-13.8,Re.z-8.8);if(Yt.state!=="idle"&&Q<3.6)return{kind:"pond",plot:null,animal:null,score:0};Q<3.05&&w({kind:"pond",plot:null,animal:null,score:Q/3.05*.5+.2});const ye=Math.hypot(Re.x-Pt.x,Re.z-Pt.z);ye<1.45&&w({kind:"dog",plot:null,animal:null,score:ye/1.45+.12});const Le=Math.hypot(Re.x- -10.6,Re.z- -3.8);Le<1.4&&w({kind:"hire",plot:null,animal:null,score:Le/1.4+.1});const Ue=Math.hypot(Re.x- -11.6,Re.z- -.5);Ue<1.8&&w({kind:"truck",plot:null,animal:null,score:Ue/1.8+.1});for(const Ve of Mi){const Pe=Math.hypot(Re.x-Ve.gateX,Re.z-(Ve.z2+.4));Pe<1.5&&(Ve.built?w({kind:"buy",plot:null,animal:null,score:Pe/1.5+.12,penId:Ve.id,buyKind:"chicken"}):w({kind:"pen",plot:null,animal:null,score:Pe/1.5+.1,penId:Ve.id}))}for(const Ve of Tn){const Pe=Ve.kind==="cow"?1.5:Ve.kind==="chicken"?.85:1.05,ne=Math.hypot(Re.x-Ve.x,Re.z-Ve.z);ne<Pe&&w({kind:Ve.kind,plot:null,animal:Ve,score:ne/Pe+.15})}return d},$m=()=>{fe=!0,Fe.visible=!0,Re.x=60,Re.z=60+1.4,Re.yaw=Math.PI,Re.pitch=0,Ii(),Ot("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},Km=()=>{fe=!1,Fe.visible=!1,Re.x=-6.2,Re.z=-2.2,Re.yaw=Math.PI,xs.x=Re.x,xs.z=Re.z,Ot("🌿 De vuelta a la granja",1.2)},Zm=d=>{const w=iu.find(A=>A.key===d);if(!(!w||We[d])){if(pn<w.level){At.error(),Ot(`Necesitas casa nivel ${w.level} para construir esto`,1.8);return}if(ln<w.cost){At.error(),Fs=.5,Ot(`Te faltan ${w.cost-ln} 🪙 para ${w.label.toLowerCase()}`,1.6);return}Ei(-w.cost),We[d]=!0,Ii(),zn(new O(60+w.x,1,60+w.z),[16767050,16774056,9425770,16224179],16,3),en(new O(60+w.x,1.5,60+w.z),`${w.icon} ¡Listo!`,"#ffe36e",22),At.upgrade(),ni()}},Jm=()=>{const d=gs;if(d)if((d.kind!=="pond"||Yt.state==="idle")&&(Re.act=1),d.kind==="plot"&&d.plot)d.plot.state==="empty"?Fm(d.plot):d.plot.state==="ready"?hd(d.plot):d.plot.watered?Ot("Esta parcela ya está regada 💧",1.2):xd(d.plot);else if(d.kind==="door")$m();else if(d.kind==="exit")Km();else if(d.kind==="workbench")km();else if(d.kind==="homeitem"&&d.item)Zm(d.item);else if(d.animal){const w=d.animal;!w.baby&&w.kind!=="chicken"&&w.timer<=0?pd(w):Vm(w)}else if(d.kind==="trough")md();else if(d.kind==="dog")qm();else if(d.kind==="hire")Er();else if(d.kind==="pen"&&d.penId!=null)Hm(d.penId);else if(d.kind==="buy"&&d.penId!=null)dd("chicken",d.penId);else if(d.kind==="truck"){const w=qt.wheat+qt.carrot+qt.berry+qt.pumpkin+qt.melon,A=qt.wheat*ms.wheat+qt.carrot*ms.carrot+qt.berry*ms.berry+qt.pumpkin*ms.pumpkin+qt.melon*ms.melon;if(w<=0){At.error(),Ot("Carga la camioneta con 1-5 y luego pulsa E para vender",1.8);return}Ei(A);for(const G of Object.keys(qt))qt[G]=0;Gl(),Gn.sales=(Gn.sales||0)+1,en(new O(-12.4,2,-.5),`+${A} 🪙`,"#ffd84a",24),zn(new O(-12.4,1,-.5),[16767050,16773560,9425770],14,3),At.ready(),Ot(`¡Venta enviada! +${A} 🪙 🚚`,2),ni()}else d.kind==="barrel"?Mn>=ti?Ot("El tanque ya está lleno 💧",1.2):vd(8):d.kind==="pond"&&(Yt.state==="bite"?Xm():Yt.state==="cast"?Ot("Aún no pica… espera un poco 🎣",1.2):Mn<ti?vd(ti-Mn):Wm())},su=[];for(let d=0;d<12;d++){const w=new Xn({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),A=new lt(y.puff,w);A.visible=!1,A.castShadow=!1,s.add(A),su.push({m:A,mt:w,v:new O,life:0,max:1})}let ru=0;id=Ym(),fd(),fc(),Gl(),M.textContent=String(ln),Tc(),od(),ad(),ga(),Ac(),id&&(Ot("💾 Partida recuperada",2.2),ha=0),o("pagehide",()=>Rc()),o("beforeunload",()=>Rc()),document.addEventListener("visibilitychange",()=>{document.hidden&&Rc()},{signal:a});const ou=new O,Jn=new O,Qm=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let yd=1,_d=1;const au=(d,w,A)=>(ou.set(d,w,A).project(e),{x:(ou.x*.5+.5)*yd,y:(1-(ou.y*.5+.5))*_d}),xa=(d,w,A,G,te)=>{if(!d)return;if(!te){d.style.display!=="none"&&(d.style.display="none");return}const Q=au(w,A,G);d.style.display="block",d.style.transform=`translate(-50%,-100%) translate(${Q.x.toFixed(1)}px,${(Q.y+Math.sin(jt*4+w)*4).toFixed(1)}px)`},Cc=(d,w,A)=>ei.some((G,te)=>te!==A&&G.task===d&&G.target===w),eg=d=>{Qs();for(let w=0;w<ei.length;w++){const A=ei[w],G=la[w];A.cd=Math.max(0,A.cd-d);const te=()=>{for(let ne=0;ne<10;ne++){const Se=-10.4+ut(-2.2,2.2),Ke=-3.2+ut(-1.8,2.2);if(!$(Se,Ke)){A.tx=Se,A.tz=Ke;return}}A.tx=-9.2,A.tz=-2.4};if(A.task==="idle"&&(A.wait-=d,A.wait<=0&&A.cd<=0)){let ne=!1;for(let Se=0;Se<kn.length;Se++)if(kn[Se].state==="ready"&&!Cc("harvest",Se,w)){A.task="harvest",A.target=Se,ne=!0;break}if(!ne){for(let Se=0;Se<Ni.length;Se++)if(!Cc("egg",Se,w)){A.task="egg",A.target=Se,ne=!0;break}}if(!ne)for(let Se=0;Se<Tn.length;Se++){const Ke=Tn[Se];if(Ke.kind!=="chicken"&&!Ke.baby&&Ke.timer<=0&&!Cc("animal",Se,w)){A.task="animal",A.target=Se,ne=!0;break}}if(!ne&&(Mn>0||h))for(let Se=0;Se<kn.length;Se++){const Ke=kn[Se];if(Ke.state==="growing"&&!Ke.watered&&!Cc("water",Se,w)){A.task="water",A.target=Se,ne=!0;break}}ne||(te(),A.wait=ut(1.2,2.4),A.cd=.6)}let Q=A.tx,ye=A.tz,Le=.35,Ue=!1,Ve=!1;const Pe=Mi.find(ne=>ne.built&&ne.id!==0&&A.x>=ne.x1+.2&&A.x<=ne.x2-.2&&A.z>=ne.z1+.2&&A.z<=ne.z2-.2);if(Pe){let ne=A.task==="idle";if(!ne){if(A.task==="harvest"||A.task==="water"){const Se=kn[A.target];Se&&(ne=!(Se.x>=Pe.x1&&Se.x<=Pe.x2&&Se.z>=Pe.z1&&Se.z<=Pe.z2))}else if(A.task==="animal"){const Se=Tn[A.target];Se&&(ne=Se.penId!==Pe.id)}else if(A.task==="egg"){const Se=Ni[A.target];Se&&(ne=!(Se.x>=Pe.x1&&Se.x<=Pe.x2&&Se.z>=Pe.z1&&Se.z<=Pe.z2))}}if(ne){const Se=Pe.gateX,Ke=Pe.z2+1.1,nt=Pe.z2-.75,gt=Math.abs(A.x-Se)<.95&&A.z>nt-.2;Q=Se,ye=gt?Ke:nt,Le=.28,Ve=!0}}if(!Ve){if(A.task==="harvest"||A.task==="water"){const ne=kn[A.target];!ne||A.task==="harvest"&&ne.state!=="ready"||A.task==="water"&&!(ne.state==="growing"&&!ne.watered)?(A.task="idle",A.wait=.2):(Q=ne.x,ye=ne.z+.55,Le=.55,Ue=Math.hypot(A.x-Q,A.z-ye)<Le)}else if(A.task==="animal"){const ne=Tn[A.target];if(!ne||ne.kind==="chicken"||ne.baby||ne.timer>0)A.task="idle",A.wait=.2;else{const Se=Is(ne.penId),Ke=ne.x,nt=ne.z+(ne.kind==="cow"?.9:.7);if(A.x>=Se.x1+.2&&A.x<=Se.x2-.2&&A.z>=Se.z1+.2&&A.z<=Se.z2-.2)Q=Ke,ye=nt,Le=.85,Ue=Math.hypot(A.x-Ke,A.z-nt)<.95;else{const it=Se.gateX,pt=Se.z2+1,Dt=Se.z2-.85,mt=Math.abs(A.x-it)<1&&Math.abs(A.z-pt)<1.1,Vt=Math.abs(A.x-it)<.95&&A.z<pt&&A.z>Dt-.3;Q=it,ye=mt||Vt?Dt:pt,Le=.28,Ue=!1}}}else if(A.task==="egg"){const ne=Ni[A.target];if(!ne)A.task="idle",A.wait=.2;else{const Se=Mi.find(Ke=>ne.x>=Ke.x1&&ne.x<=Ke.x2&&ne.z>=Ke.z1&&ne.z<=Ke.z2)??null;if(Se)if(A.x>=Se.x1+.2&&A.x<=Se.x2-.2&&A.z>=Se.z1+.2&&A.z<=Se.z2-.2)Q=ne.x,ye=ne.z,Le=.6,Ue=Math.hypot(A.x-ne.x,A.z-ne.z)<.7;else{const nt=Se.gateX,gt=Se.z2+1,it=Se.z2-.85,pt=Math.abs(A.x-nt)<1&&Math.abs(A.z-gt)<1.1,Dt=Math.abs(A.x-nt)<.95&&A.z<gt&&A.z>it-.3;Q=nt,ye=pt||Dt?it:gt,Le=.28,Ue=!1}else Q=ne.x,ye=ne.z,Le=.6,Ue=Math.hypot(A.x-Q,A.z-ye)<Le}}}if(Ue){if(A.move=ys(A.move,0,10,d),A.workT+=d,A.workT>.45){if(A.task==="harvest"){const ne=kn[A.target];ne&&ne.state==="ready"&&(hd(ne),en(new O(ne.x,1.8,ne.z),"✅","#fff2b8",16,.9))}else if(A.task==="water"){const ne=kn[A.target];ne&&ne.state==="growing"&&!ne.watered&&xd(ne)&&en(new O(ne.x,1.8,ne.z),"💧","#cfefff",16,.9)}else if(A.task==="animal"){const ne=Tn[A.target];ne&&ne.kind!=="chicken"&&!ne.baby&&ne.timer<=0&&(pd(ne),en(new O(ne.x,2.2,ne.z),"✅","#fff2b8",16,.9))}else if(A.task==="egg"){const ne=Ni[A.target];if(ne){Ei(6),Gn.animalGoods++,en(new O(ne.x,.95,ne.z),"+6 🪙","#ffd84a",18),zn(new O(ne.x,.35,ne.z),[16767050,16774872,16769902],7,2.2),At.egg(),ne.group.removeFromParent();const Se=A.target;Ni.splice(Se,1);for(const Ke of ei)Ke.task==="egg"&&(Ke.target===Se?(Ke.task="idle",Ke.target=-1):Ke.target>Se&&Ke.target--)}}A.task="idle",A.target=-1,A.workT=0,A.wait=ut(.4,1),A.cd=.4}}else{A.workT=0;const ne=Q-A.x,Se=ye-A.z,Ke=Math.hypot(ne,Se);if(Ke>Le){const gt=A.x,it=A.z,pt=Math.min(Ke-Le*.5,2.4*d),Dt=A.x+ne/Ke*pt,mt=A.z+Se/Ke*pt;let Vt=!1,An=!1;if($(Dt,A.z)||(A.x=Dt,Vt=!0),$(A.x,mt)||(A.z=mt,An=!0),!Vt&&!An){const Ui=-Se/Ke*pt,k=ne/Ke*pt,Ge=Math.random()<.5?1:-1;$(A.x+Ui*Ge,A.z+k*Ge)?$(A.x-Ui*Ge,A.z-k*Ge)?(A.task="idle",A.target=-1,A.wait=.8,A.cd=1,te()):(A.x-=Ui*Ge,A.z-=k*Ge,Vt=!0):(A.x+=Ui*Ge,A.z+=k*Ge,Vt=!0)}const Nt=Math.hypot(A.x-gt,A.z-it);A.move=ys(A.move,Nt>5e-4?1:0,10,d),A.phase+=Nt*3.4,Nt>1e-4&&(A.yaw=So(A.yaw,Math.atan2(A.x-gt,A.z-it),1-Math.exp(-10*d)))}else A.move=ys(A.move,0,10,d),A.task==="idle"&&(A.wait-=d*.5)}if(G){G.group.visible=!fe,G.group.position.set(A.x,0,A.z),G.group.rotation.y=A.yaw;const ne=Math.sin(A.phase)*.6*A.move;G.legs[0].rotation.x=ne,G.legs[1].rotation.x=-ne,G.arms[0].rotation.x=-ne*.8,G.arms[1].rotation.x=ne*.8,G.head.rotation.y=Math.sin(jt*.9+w)*.15*(1-A.move),G.group.position.y=Math.abs(Math.sin(A.phase))*.04*A.move}}};function tg(d){const w=Jt(d,0,.05);!ca&&r.has("KeyP")&&cd(!Us),r.has("KeyT")&&ld(),r.has("KeyM")&&ud();const A=Us||ca,G=A?0:w*La[$r];jt+=G,f+=G*1.5,Math.floor(f)!==sd&&(sd=Math.floor(f),ad());const te=.5-.5*Math.cos(f%1440/1440*ns),Q=fe;ce.intensity=Q?.25:(1.55+.95*te)*(1-.38*wi),xe.intensity=Q?1.15:(.85+.45*te)*(1-.22*wi),Ne.intensity=Q?.15:(.25+.25*te)*(1-.2*wi);const ye=Jt(1-te*1.15,0,.55);Q?(s.background=new xt(15984328),s.fog=null,xe.color.setHSL(.1,.25,.95),xe.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof Mr||(s.fog=new Mr(14676991,28,78)),s.fog.color.setHSL(.58,.35,Jt(.9-ye*.55-wi*.12,.18,.92)),s.fog.near=26-wi*6,s.fog.far=78-wi*18,s.background=V,xe.color.setHSL(.58,.25,Jt(.92-ye*.45,.25,.95)),xe.groundColor.setHSL(.28,.28,Jt(.45-ye*.2,.12,.5))),se.opacity=Q?0:1-wi*.35,se.transparent=!0,se.emissiveIntensity=.15+te*.25,se.color.setHSL(0,0,Jt(1-ye*.35,.55,1)),jr.visible=!Q&&wi>.01;const Le=.1;ua-=G;const Ue=10;if(Qr=Qr-G,Qr<=0&&(Qr=Ue,!h&&Math.random()<Le*(Ue/60))){h=!0,Mc=ut(120,600),ua=Mc;for(const it of kn)it.state==="growing"&&!it.watered&&(it.watered=!0,it.waterDrop.visible=!0);Ot("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos y el barril se llena",2.6)}if(h&&ua<=0&&(h=!1,Ot("🌤️ Vuelve a salir el sol",1.8)),wi=ys(wi,h?1:0,2.2,w),jr.visible=!fe&&wi>.01,ge.intensity=fe?1.4:0,wi>.01&&G>0){const it=15*G;for(let pt=0;pt<Jl;pt++){let Dt=ds[pt*6+1]-it;Dt<0&&(Dt+=Jh),ds[pt*6+1]=Dt,ds[pt*6+4]=Dt-.45}Ql.needsUpdate=!0}jr.visible&&(ed.opacity=.46*wi);const Ve=Jt((ye-.18)/.35,0,1)*(fe?0:1);for(const it of td){it.phase+=w*it.sp,it.m.position.x=it.base.x+Math.sin(it.phase)*.6,it.m.position.z=it.base.z+Math.cos(it.phase*.8)*.6,it.m.position.y=it.base.y+Math.sin(it.phase*1.6)*.25;const pt=it.m.material;pt.opacity=Ve*(.35+.65*(.5+.5*Math.sin(it.phase*2.3))),it.m.visible=pt.opacity>.02}h&&(Mn=Jt(Mn+G*.8,0,ti));const Pe=Jt(Mn/ti,0,1),ne=Math.max(.02,Pe);Uh.scale.set(1,ne,1),Uh.position.y=.45+.74*ne/2,Fh.scale.y=Math.max(.05,Pe*13),Fh.position.y=.43+.06*Math.max(.05,Pe*13)/2,Um(w,te),Kr-=w,Kr<=0&&(Rc(),Kr=20);const Se=Qm();yd=Se.w,_d=Se.h,ae.textContent=`💧 Agua: ${Math.floor(Mn)}/${ti}`,ae.style.display=fe?"none":"block";const Ke=e.aspect||1,nt=fe?45:40;if(e.fov!==nt&&(e.fov=nt,e.near=.1,e.far=fe?40:160,e.updateProjectionMatrix()),fe){const Dt=Math.cos(Re.pitch);e.position.set(Re.x,1.62,Re.z),e.lookAt(Re.x+Math.sin(Re.yaw)*Dt*2.2,1.62+Math.sin(Re.pitch)*2.2,Re.z+Math.cos(Re.yaw)*Dt*2.2)}else{const it=Jt(13.6/(Math.tan(oi.degToRad(nt/2))*Ke),22,40),pt=oi.degToRad(50),Dt=Jt(Re.x,-10.5,12.5),mt=Jt(Re.z,-7.5,7.5);xs.x=ys(xs.x,Dt,4.5,w),xs.z=ys(xs.z,mt,4.5,w);const Vt=xs.x,An=xs.z;e.position.set(Vt,.6+Math.sin(pt)*it,An+Math.cos(pt)*it),e.lookAt(Vt,.6,An)}e.updateMatrixWorld();const gt=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:-1;if(gt>=0)if(!fe&&gs&&gs.kind==="buy"&&gs.penId!=null&&gt<=3){const pt=["chicken","sheep","cow","pig"][gt];dd(pt,gs.penId)}else if(!fe&&gs&&gs.kind==="truck"){const it=["wheat","carrot","berry","pumpkin","melon"],pt=gt,Dt=it[pt];vi[Dt]>0?(vi[Dt]--,qt[Dt]++,ga(),Gl(),At.plant(),en(new O(-12.4,1.2,-.5),`${_s[pt].icon} cargado`,"#ffe36e",16,.8)):(At.error(),Ot(`No tienes ${_s[pt].name.toLowerCase()} en la despensa`,1.2))}else gt!==Ns&&(Ns=gt,Tc());if(A){j.style.display="none",da="";for(const it of kn)it.frame.visible=!1;gs=null}else{let it=0;if(fe){let k=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(k-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(k+=1);let Ge=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(Ge+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Ge-=1),Re.yaw+=k*G*2.6,Ge!==0){const Rt=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*Ge,mn=Re.x,Wn=Re.z,Ji=Re.x+Math.sin(Re.yaw)*Rt*G;$(Ji,Re.z)||(Re.x=Ji);const zs=Re.z+Math.cos(Re.yaw)*Rt*G;$(Re.x,zs)||(Re.z=zs),it=Math.hypot(Re.x-mn,Re.z-Wn)}}else{let k=0,Ge=0;(i.has("KeyW")||i.has("ArrowUp"))&&(Ge-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Ge+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(k-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(k+=1);const Rt=Math.hypot(k,Ge);if(Rt>0){k/=Rt,Ge/=Rt;const mn=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,Wn=Re.x,Ji=Re.z,zs=Re.x+k*mn*G;$(zs,Re.z)||(Re.x=zs);const yi=Re.z+Ge*mn*G;$(Re.x,yi)||(Re.z=yi),it=Math.hypot(Re.x-Wn,Re.z-Ji),Re.yaw=So(Re.yaw,Math.atan2(k,Ge),1-Math.exp(-14*G))}}Re.phase+=it*3.2,Re.move=ys(Re.move,it>1e-4?1:0,12,G),Re.act=Math.max(0,Re.act-G*3.2),Ds.position.set(Re.x,0,Re.z),Ds.rotation.y=Re.yaw,Ds.visible=!fe;const pt=Math.sin(Re.phase)*.7*Re.move;if(vc[0].rotation.x=pt,vc[1].rotation.x=-pt,aa[0].rotation.x=-pt*.85,aa[1].rotation.x=pt*.85,aa[0].rotation.z=.14+Math.sin(jt*1.8)*.025,aa[1].rotation.z=-.14-Math.sin(jt*1.8)*.025,fs.position.y=Math.abs(Math.sin(Re.phase))*.055*Re.move+Math.sin(jt*2)*.006,fs.rotation.x=Re.move*.06,hs.rotation.y=Math.sin(jt*.8)*.08*(1-Re.move),ir){const k=Re.move;if(Zl){const Ge=Zl,Rt=Math.sin(Re.phase),mn=Re.act>0?Math.sin(Jt(1-Re.act,0,1)*Math.PI):0;Ge.hips.position.y=-.44+Math.abs(Rt)*.045*k+Math.sin(jt*2.2)*.006,Ge.hips.rotation.x=k*.08+mn*.2,Ge.hips.rotation.z=Rt*.04*k,Ge.legL.rotation.x=Rt*.72*k,Ge.legR.rotation.x=-Rt*.72*k,Ge.armL.rotation.x=-Rt*.62*k+Math.sin(jt*1.7)*.05*(1-k)-mn*1.5,Ge.armR.rotation.x=Rt*.62*k-Math.sin(jt*1.7)*.05*(1-k)-mn*1.5,Ge.armL.rotation.z=-1.2-mn*.25,Ge.armR.rotation.z=1.2+mn*.25,Ge.head.rotation.x=-.03*k+Math.sin(jt*1.3)*.03*(1-k)+mn*.22,Ge.head.rotation.y=Math.sin(jt*.8)*.12*(1-k),ir.position.y=0,ir.rotation.set(0,0,0)}else ir.position.y=Math.abs(Math.sin(Re.phase))*.07*k+Math.sin(jt*2)*.008,ir.rotation.x=k*.1+Math.sin(Re.phase*2)*.025*k,ir.rotation.z=Math.sin(Re.phase)*.055*k,ir.rotation.y=Math.sin(jt*.8)*.06*(1-k)}{const k=Re.x-Pt.x,Ge=Re.z-Pt.z,Rt=Math.hypot(k,Ge);let mn=0;if(Rt>1.75){const yi=Math.min(6.4,2.5+(Rt-1.75)*1.9),Os=Pt.x,rr=Pt.z,Pc=Pt.x+k/Rt*yi*G;$(Pc,Pt.z)||(Pt.x=Pc);const Lc=Pt.z+Ge/Rt*yi*G;$(Pt.x,Lc)||(Pt.z=Lc),mn=Math.hypot(Pt.x-Os,Pt.z-rr),Pt.yaw=So(Pt.yaw,Math.atan2(k,Ge),1-Math.exp(-10*G)),Pt.phase+=mn*4.2}else Rt>.5&&(Pt.yaw=So(Pt.yaw,Math.atan2(k,Ge),1-Math.exp(-4*G)));if(Rt>11&&!$(Re.x,Re.z)){const yi=Re.x-Math.sin(Re.yaw)*1.8,Os=Re.z-Math.cos(Re.yaw)*1.8;$(yi,Os)||(Pt.x=yi,Pt.z=Os)}const Wn=mn>5e-4||Rt>1.75;Pt.happy>0&&(Pt.happy=Math.max(0,Pt.happy-G));const Ji=Pt.happy>0,zs=Ji?Math.abs(Math.sin(jt*9))*.22:0;Zi.position.set(Pt.x,(Wn?Math.abs(Math.sin(Pt.phase))*.07:0)+zs,Pt.z),Zi.rotation.y=Pt.yaw+(Ji?Math.sin(jt*9)*.35:0),_c.rotation.y=Math.sin(jt*(Ji?24:Wn?16:7))*(Ji?.7:Wn?.55:.35),sr.rotation.x=Wn?Math.sin(Pt.phase*2)*.08:-.08+Math.sin(jt*2)*.03,bc&&(bc.rotation.z=Wn?Math.sin(Pt.phase)*.06:0,bc.rotation.x=Wn?Math.abs(Math.sin(Pt.phase))*.06:Math.sin(jt*1.6)*.015)}const Dt=Math.hypot(Re.x+6.2,Re.z+3.1)<2.5;oe.rotation.y=ys(oe.rotation.y,Dt?1.25:0,7,G),fa<1&&(fa=Math.min(1,fa+G*2.4),tn.scale.setScalar(.9+.1*t0(fa)));for(const k of kn){if(k.state==="growing"){k.t+=G;const Ge=k.watered,Rt=1+(te-.5)*1,mn=Ge?k.crop.grow*.5*Rt:k.crop.grow*Rt,Wn=k.t>=mn?2:k.t>=mn*.45?1:0;Wn!==k.stage&&(k.stage=Wn,ls(k,Wn)),k.t>=mn&&(k.state="ready",k.glow.visible=!0,en(new O(k.x,1.05,k.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(Re.x-k.x,Re.z-k.z)<9&&At.ready())}k.cropGroup&&(k.pop<1&&(k.pop=Math.min(1,k.pop+G*4.6)),k.cropGroup.rotation.z=Math.sin(jt*1.7+k.col*1.3+k.row*.8)*(k.state==="ready"?.04:.022),k.cropGroup.position.y=.16+(k.state==="ready"?Math.sin(jt*2.6+k.col+k.row)*.02:0),k.cropGroup.scale.setScalar(Math.max(.01,t0(k.pop)))),k.state==="ready"&&(k.glowMat.opacity=.5+.3*Math.sin(jt*4+k.col+k.row),k.sparkleT-=G,k.sparkleT<=0&&(k.sparkleT=ut(1.2,2.4),Math.abs(k.x-Re.x)+Math.abs(k.z-Re.z)<11&&en(new O(k.x+ut(-.3,.3),1.15,k.z+ut(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const k of Tn){k.baby&&(k.grow=Math.min(1,k.grow+G/120),k.grow>=1&&(k.baby=!1,en(new O(k.x,1.2,k.z),"🐣 ¡Creció!","#ffe36e",18))),k.breedCd=Math.max(0,k.breedCd-G),k.kind==="chicken"?k.baby||(k.timer<=0?Ni.length<8?(Gm(k),k.timer=ut(11,16)):k.timer=.6:k.timer-=G):k.eat<=0&&!k.baby&&(k.timer=Math.max(0,k.timer-G));let Ge=!1;const Rt=k.slot%5,mn=7.02+Rt*.29,Wn=1.92+Rt%2*.12;if(k.eat>0)k.eat-=G,Ge=Xh(k,mn,Wn,k.kind==="chicken"?2.7:k.kind==="sheep"?2:k.kind==="pig"?1.25:1.5,G),Ge||(k.yaw=So(k.yaw,0,1-Math.exp(-8*G)),k.head.rotation.x=.5+Math.sin(jt*7+k.slot)*.1);else if(k.wait>0)k.wait-=G;else if(k.hasTarget)Ge=Xh(k,k.tx,k.tz,k.speed,G),Ge||(k.hasTarget=!1,k.wait=ut(1.1,3.2));else{const yi=Is(k.penId),Os=k.kind==="cow",rr=yi.x1+(Os?1.2:.8),Pc=yi.x2-(Os?1.2:.8),Lc=yi.z1+.8,ng=yi.z2-.8;for(let bd=0;bd<14&&!k.hasTarget;bd++){const cu=ut(rr,Pc),lu=ut(Lc,ng);Cm(k.penId,cu,lu)&&Math.hypot(cu-k.x,lu-k.z)>.7&&(k.tx=cu,k.tz=lu,k.hasTarget=!0)}k.hasTarget||(k.wait=.4)}const Ji=Ge?Math.abs(Math.sin(k.phase))*(k.kind==="chicken"?.045:k.kind==="cow"?.05:.02):0,zs=k.baby?.55+.45*k.grow:1;if(k.group.scale.setScalar(zs),k.group.position.set(k.x,Ji,k.z),k.group.rotation.y=k.yaw,k.kind==="chicken"?(k.group.rotation.z=Ge?Math.sin(k.phase)*.1:0,k.eat<=0&&(k.head.rotation.x=Ge?Math.sin(k.phase*2)*.12:Math.max(0,Math.sin(jt*2.6+k.slot*1.9))**3*.85)):k.kind==="sheep"&&k.fluff?(k.fluff.scale.setScalar(.42+.58*Jt(1-k.timer/eu,0,1)),k.head.rotation.x=Ge?Math.sin(k.phase*2)*.08:.06*Math.sin(jt*1.4+k.slot)):(k.tail&&(k.tail.rotation.z=Math.sin(jt*4.5+k.slot)*.35),k.eat<=0&&(k.head.rotation.x=Ge?Math.sin(k.phase*2)*.05:0)),k.glb){const Os=k.eat>0&&Math.hypot(k.x-mn,k.z-Wn)<.4?.23+Math.sin(jt*7+k.slot)*.05:Ge?Math.sin(k.phase*2)*.045:Math.sin(jt*1.3+k.slot)*.015;if(k.glb.rotation.x=ys(k.glb.rotation.x,Os,10,G),k.kind==="sheep"&&k.glb.scale.setScalar(.84+.16*Jt(1-k.timer/eu,0,1)),(k.kind==="cow"||k.kind==="pig")&&(k.glb.rotation.y=Math.sin(jt*1.1+k.slot)*.04),k.legs){k.gait=ys(k.gait,Ge?1:0,9,G);const rr=Math.sin(k.phase*2)*.58*k.gait;k.legs[0].rotation.x=rr,k.legs[1].rotation.x=-rr,k.legs[2].rotation.x=-rr,k.legs[3].rotation.x=rr,k.glb.rotation.z=Math.sin(k.phase)*.035*k.gait}}}for(let k=Ni.length-1;k>=0;k--){const Ge=Ni[k];if(Ge.age+=G,Ge.group.scale.setScalar(Math.min(1,.15+Ge.age*3.2)*(1+Math.sin(Ge.age*5)*.035)),Ge.group.position.y=.1+Math.sin(Ge.age*3+Ge.x)*.015,Math.hypot(Re.x-Ge.x,Re.z-Ge.z)<.74){Ei(6),Gn.animalGoods++,en(new O(Ge.x,.95,Ge.z),"+6 🥚","#ffd84a",18),zn(new O(Ge.x,.35,Ge.z),[16767050,16774872,16769902],7,2.2),At.egg(),Ge.group.removeFromParent(),Ni.splice(k,1);for(const Rt of ei)Rt.task==="egg"&&(Rt.target===k?(Rt.task="idle",Rt.target=-1):Rt.target>k&&Rt.target--)}}if(Di>0&&(Di-=G,Di<=0&&(Di=0,Tr.visible=!0,ni())),fe||eg(G),Yt.state!=="idle"&&(Math.hypot(Re.x-13.8,Re.z-8.8)>3.7?(Yt.state="idle",Yt.t=0,Te.visible=!1,je.visible=!1):Yt.state==="cast"?(Yt.t-=G,Yt.t<=0&&(Yt.state="bite",Yt.t=.95,At.bite(),en(new O(Yt.x,.7,Yt.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Yt.t-=G,Yt.t<=0&&(Yt.state="idle",Te.visible=!1,je.visible=!1,Ot("Se escapó el pez… 🐟",1.6)))),Te.visible){Te.position.y=.06+Math.sin(jt*5.5)*.018+(Yt.state==="bite"?Math.abs(Math.sin(jt*22))*.07:0);const k=1.5+Math.sin(jt*(Yt.state==="bite"?12:4.2))*.25;je.scale.set(k,k,1),je.position.set(Yt.x,.045,Yt.z)}gs=jm(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&Jm(),r.has("KeyF")&&md();let mt="",Vt=!1,An=!1;for(const k of kn)k.frame.visible=!1;const Nt=gs;if(Nt){if(Nt.kind==="plot"&&Nt.plot){const k=Nt.plot;if(k.frame.visible=!0,Jn.set(k.x,1.15,k.z),k.state==="empty"){const Ge=_s[Ns];ln>=Ge.cost?mt=`<kbd>E</kbd>Plantar ${Ge.icon} ${Ge.name}<span class="cost">${Ge.cost} 🪙</span>`:(Vt=!0,mt=`Sin monedas para ${Ge.icon} ${Ge.name} (${Ge.cost} 🪙)`)}else if(k.state==="growing"){const Ge=Math.max(0,k.crop.grow-k.t),Rt=Math.round(Jt(k.t/k.crop.grow,0,1)*100);k.watered?(Vt=!0,mt=`💧 ${k.crop.icon} ${k.crop.name} · ${Math.ceil(Ge)} s<span class="bar"><i style="width:${Rt}%"></i></span>`):mt=`<kbd>E</kbd>Regar ${k.crop.icon} ${k.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${Rt}%"></i></span>`}else mt=`<kbd>E</kbd>Cosechar ${k.crop.icon} ${k.crop.name}<span class="gain">+1 a despensa</span>`}else if(Nt.kind==="door")Jn.set(-6.2,2.8,-2.95),mt="<kbd>E</kbd>Entrar en la casa 🛖";else if(Nt.kind==="exit")Jn.set(60,1.1,62.15),mt="<kbd>E</kbd>Salir a la granja 🌿";else if(Nt.kind==="workbench"){Jn.set(62.1,1.3,58.2);const k=nu();pn>=3?(Vt=!0,mt="🏡 ¡Casa al máximo nivel!"):ln>=k?mt=`<kbd>E</kbd>Mejorar casa · nivel ${pn+1}<span class="cost">${k} 🪙</span>`:(Vt=!0,mt=`🛠️ Mejorar a nivel ${pn+1} · faltan ${k-ln} 🪙`)}else if(Nt.kind==="homeitem"&&Nt.item){const k=iu.find(Ge=>Ge.key===Nt.item);k&&(Jn.set(60+k.x,1.2,60+k.z),pn<k.level?(Vt=!0,mt=`${k.icon} ${k.label} · requiere nivel ${k.level}`):ln>=k.cost?mt=`<kbd>E</kbd>Construir ${k.icon} ${k.label}<span class="cost">${k.cost} 🪙</span>`:(Vt=!0,mt=`${k.icon} ${k.label} · faltan ${k.cost-ln} 🪙`))}else if(Nt.kind==="trough")Jn.set(7.75,1.3,2.65),Di<=0?mt='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(Vt=!0,mt=`🌾 Comedero listo en ${Math.ceil(Di)} s`);else if(Nt.kind==="barrel")Jn.set(-2.6,1.9,-5.5),Mn>=ti?(Vt=!0,mt=`💧 Tanque lleno (${Mn}/${ti})`):mt=`<kbd>E</kbd>Recoger agua del tanque<span class="gain">+8 💧</span><span class="cost">${Mn}/${ti}</span>`;else if(Nt.animal){const k=Nt.animal;Jn.set(k.x,k.kind==="cow"?2.25:k.kind==="pig"?1.3:1.5,k.z),k.kind==="chicken"?mt='<kbd>E</kbd>Mover gallina a otro corral<span class="cost">📦</span>':k.baby?mt=`<kbd>E</kbd>Mover bebé ${k.kind==="cow"?"ternero":k.kind==="sheep"?"cordero":"lechón"}<span class="cost">${Math.round(k.grow*100)}%</span>`:k.kind==="cow"?k.timer<=0?mt='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':mt=`<kbd>E</kbd>Mover vaca · leche en ${Math.ceil(k.timer)}s<span class="cost">📦</span>`:k.kind==="pig"?k.timer<=0?mt='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':mt=`<kbd>E</kbd>Mover cerdo · trufa en ${Math.ceil(k.timer)}s<span class="cost">📦</span>`:k.timer<=0?mt='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':mt=`<kbd>E</kbd>Mover oveja · lana en ${Math.ceil(k.timer)}s<span class="cost">📦</span>`}else if(Nt.kind==="pond")Jn.set(Yt.x,.5,Yt.z),Yt.state==="bite"?(An=!0,mt="<kbd>E</kbd>¡Tira del anzuelo ahora!"):Yt.state==="cast"?(Vt=!0,mt="🎣 Esperando que pique…"):Mn<ti?mt=`<kbd>E</kbd>Recoger agua del estanque<span class="gain">llenar 💧</span><span class="cost">${Mn}/${ti}</span>`:mt="<kbd>E</kbd>Pescar en el estanque 🎣";else if(Nt.kind==="dog")Jn.set(Pt.x,1.2,Pt.z),mt="<kbd>E</kbd>Acariciar a Toby 🐶";else if(Nt.kind==="truck"){Jn.set(-11.6,1.8,-.5);const k=qt.wheat+qt.carrot+qt.berry+qt.pumpkin+qt.melon,Ge=qt.wheat*ms.wheat+qt.carrot*ms.carrot+qt.berry*ms.berry+qt.pumpkin*ms.pumpkin+qt.melon*ms.melon;k>0?mt=`<kbd>1</kbd>-<kbd>5</kbd> cargar · <kbd>E</kbd> vender carga<span class="gain">+${Ge} 🪙</span>`:mt='<kbd>1</kbd>🌾6 <kbd>2</kbd>🥕14 <kbd>3</kbd>🍓24 <kbd>4</kbd>🎃30 <kbd>5</kbd>🍈35 <span class="cost">cargar</span>'}else if(Nt.kind==="hire")Jn.set(-10.6,1.9,-3.8),ei.length>=Zr?(Vt=!0,mt=`👷 Empleados: ${ei.length}/${Zr} (completo)`):ln>=Jr?mt=`<kbd>E</kbd>Contratar empleado ${ei.length}/${Zr}<span class="cost">${Jr} 🪙</span>`:(Vt=!0,mt=`👷 Contratar empleado · faltan ${Jr-ln} 🪙`);else if(Nt.kind==="pen"&&Nt.penId!=null){const k=Is(Nt.penId);Jn.set(k.gateX,1.8,k.z2+.4),ln>=k.cost?mt=`<kbd>E</kbd>Construir ${k.name}<span class="cost">${k.cost} 🪙</span>`:(Vt=!0,mt=`🪵 ${k.name} · faltan ${k.cost-ln} 🪙`)}else if(Nt.kind==="buy"&&Nt.penId!=null){const k=Is(Nt.penId);Jn.set(k.gateX,1.8,k.z2+.4),mt=`<kbd>1</kbd>🐔25 <kbd>2</kbd>🐑45 <kbd>3</kbd>🐄90 <kbd>4</kbd>🐷60 <span class="cost">${lc(k.id).length}/${uc(k.id)}</span>`}}if(mt){const k=mt+(Vt?"|s":An?"|a":"|n");k!==da&&(da=k,j.innerHTML=mt.replace(/🪙/g,l),j.classList.toggle("soft",Vt),j.classList.toggle("alert",An),j.style.display="flex");const Ge=au(Jn.x,Jn.y,Jn.z);j.style.transform=`translate(-50%,-100%) translate(${Ge.x.toFixed(1)}px,${(Ge.y-12).toFixed(1)}px)`}else da!==""&&(da="",j.style.display="none");for(const k of Tn)k.bubble&&xa(k.bubble,k.x,k.kind==="cow"?2.85:k.kind==="pig"?1.45:2,k.z,!fe&&k.timer<=0&&k.eat<=0);xa(Ie,-6.2,pn===1?4.8:6.6,-5.9,!fe&&pn<3&&ln>=nu()),xa(cc,-9.4,3.8,-3.8,!fe&&ei.length<Zr),kh.textContent=`💧 ${Math.floor(Mn)}/${ti}`,xa(kh,-2.6,2.6,-5.5,!fe);const Ui=qt.wheat+qt.carrot+qt.berry+qt.pumpkin+qt.melon;Bh.textContent=Ui>0?`🚚 ${Ui}`:"🚚",xa(Bh,-11.6,2.8,-.5,!fe);for(const k of U)k.g.position.x=k.baseX+Math.sin(jt*k.sp+k.phase)*1.6;for(const k of Kh){const Ge=jt*k.sp+k.ph;k.g.position.set(k.cx+Math.cos(Ge)*k.r+Math.sin(Ge*2.3)*.4,.9+Math.sin(Ge*3)*.25,k.cz+Math.sin(Ge*1.4)*k.r*.7),k.g.rotation.y=Math.sin(Ge)*.6;const Rt=Math.sin(jt*22+k.ph)*.85;k.w1.rotation.z=Rt,k.w2.rotation.z=-Rt}if(ru-=G,ru<=0){ru=.5;const k=su.find(Ge=>Ge.life<=0);if(k){const Ge=-6.2+(pn===1?1.7:1.45),Rt=pn===1?4.52:6.16;k.m.position.set(Ge+ut(-.08,.08),Rt,-6-.85),k.v.set(ut(-.18,.26),ut(.75,1.05),ut(-.06,.1)),k.max=k.life=ut(2,2.8),k.m.visible=!0}}for(const k of su){if(k.life<=0){k.m.visible&&(k.m.visible=!1);continue}k.life-=G;const Ge=Jt(1-k.life/k.max,0,1);k.m.position.addScaledVector(k.v,G),k.m.scale.setScalar(.2+Ge*.85),k.mt.opacity=(1-Ge)*.62,k.life<=0&&(k.m.visible=!1)}for(const k of Ec){if(k.life<=0)continue;if(k.life-=G,k.life<=0){k.mesh.visible=!1;continue}k.v.y-=9.5*G,k.mesh.position.addScaledVector(k.v,G);const Ge=.06;k.mesh.position.y<Ge&&(k.mesh.position.y=Ge,k.v.y*=-.35,k.v.x*=.6,k.v.z*=.6),k.mesh.rotation.x+=k.spin.x*G,k.mesh.rotation.y+=k.spin.y*G,k.mesh.rotation.z+=k.spin.z*G,k.mesh.scale.setScalar(Math.max(.005,k.mesh.scale.x*(1-G*.9)))}for(let k=eo.length-1;k>=0;k--){const Ge=eo[k];if(Ge.life-=G,Ge.life<=0){Ge.el.remove(),eo.splice(k,1);continue}Ge.pos.y+=Ge.vel*G,Ge.vel=Math.max(.25,Ge.vel-G*.9);const Rt=au(Ge.pos.x,Ge.pos.y,Ge.pos.z),mn=1-Ge.life/Ge.max,Wn=mn<.16?.55+mn/.16*.6:1.15-Math.min(.15,(mn-.16)*.45);Ge.el.style.transform=`translate(-50%,-50%) translate(${Rt.x.toFixed(1)}px,${Rt.y.toFixed(1)}px) scale(${Wn.toFixed(3)})`,Ge.el.style.opacity=(mn>.7?Jt((1-mn)/.3,0,1):1).toFixed(2)}if(ks<no.length&&no[ks].done()){const k=ks===no.length-1;ks++,od(),Ot(k?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),At.goal()}}wc=Math.max(0,wc-w*3.6),Fs=Math.max(0,Fs-w*2.2),x.style.transform=`scale(${(1+wc*.16).toFixed(3)}) rotate(${(Math.sin(jt*55)*Fs*7).toFixed(2)}deg)`,ha=Math.max(0,ha-w*2.5),z.style.transform=`translateX(-50%) scale(${(1+ha*.07).toFixed(3)})`,Sc>0&&(Sc-=w,N.style.opacity=Jt(Sc/.35,0,1).toFixed(2))}return{update:tg,state:()=>({coins:ln,seed:_s[Ns].id,houseLevel:pn,feedReady:Di<=0,plots:kn.map(d=>d.state==="empty"?"empty":`${d.crop.id}:${d.state}:${Math.round(Jt(d.state==="growing"?d.t/d.crop.grow:1,0,1)*100)}%`),animals:Tn.map(d=>`${d.kind}:${d.timer<=0?"ready":Math.ceil(d.timer)}`),eggs:Ni.length,player:[Number(Re.x.toFixed(2)),Number(Re.z.toFixed(2))],stats:Gn,goal:ks,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:Yt.state,pantry:{...vi}})}};function EM(s){const e=new Set;s.background instanceof Ln&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Xi&&e.add(t),t instanceof nc&&t.skeleton&&e.add(t.skeleton),t instanceof ac&&e.add(t),"geometry"in t&&t.geometry instanceof an&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Gi){e.add(n);for(const i of Object.values(n))i instanceof Ln&&e.add(i);if(n instanceof Hn)for(const{value:i}of Object.values(n.uniforms))i instanceof Ln&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function TM(s,e,t){const n=new H0;n.background=new xt(11458026);const i=new Kn(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(m,x){window.addEventListener(m,M=>{l.isConnected&&!l.hidden&&x(M)},{signal:r.signal})}let f;function h(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(m){console.warn(m)}EM(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const m=new wr(16770493,2.3);m.position.set(4,8,3),n.add(new ec(15004927,11575703,1.8),m)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:h,failed:!1}}catch(m){throw h(),m}}function AM(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>TM(s,i,n.aspect);let a=o(),c=a;const l=new et;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function h(){const S=!r();c.hud.hidden!==S&&(c.hud.hidden=S,S&&x());const T=c.scene,I=c.camera;t.background=T.background,t.environment=T.environment,t.fog=T.fog,I.getWorldPosition(n.position),I.getWorldQuaternion(n.quaternion),n.up.copy(I.up),(n.fov!==I.fov||n.zoom!==I.zoom||n.near!==I.near||n.far!==I.far)&&(n.fov=I.fov,n.zoom=I.zoom,n.near=I.near,n.far=I.far,n.updateProjectionMatrix())}function m(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function x(){c.keys.clear(),m()}function M(S){x(),c.scene.removeFromParent(),c.hud.remove(),c=S,l.add(c.scene),i.parentElement.append(c.hud),h()}try{M(a)}catch(S){throw a.dispose(),l.removeFromParent(),S}function g(S){if(S===(c!==a))return;const T=c;M(S?o():a),S||T.dispose(),e.parts.get("game")?.value===P&&e.bridge?.refreshSceneTree()}function p(){const S=c;M(o()),S===a&&(a=c),S.dispose(),e.parts.get("game")?.value===P&&e.bridge?.refreshSceneTree()}function E(S,T){if(!T)return c.keys.delete(S);c.keys.has(S)||(c.keys.add(S),c.pressed.add(S))}function b(S,T){const I=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=S*I,c.pointer.dy+=T*I}function v(S){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const T=i.getBoundingClientRect();!T.width||!T.height||(c.pointer.x=(S.clientX-T.left)*2/T.width-1,c.pointer.y=1-(S.clientY-T.top)*2/T.height)}window.addEventListener("summer:walk",S=>{const T=S.detail;if(!T||T.captured===!1)return x();T.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(T.dx)&&Number.isFinite(T.dy)&&b(T.dx,T.dy),!(typeof T.code!="string"||typeof T.down!="boolean")&&T.code!=="KeyN"&&(T.code==="MouseLeft"&&T.down?c.pressed.add("MouseLeft"):E(T.code,T.down))},{signal:f}),window.addEventListener("keydown",S=>{if(!r()||S.defaultPrevented||S.isComposing||S.metaKey||S.ctrlKey||S.altKey)return;const T=S.target===window?document.activeElement:S.target;if(!(T!==i&&T!==document.body&&T!==document.documentElement)){if(S.code==="Tab"||S.code==="Escape")return x();S.repeat||S.code==="KeyN"||(E(S.code,!0),(S.code==="Space"||S.code.startsWith("Arrow"))&&S.preventDefault())}},{signal:f}),window.addEventListener("keyup",S=>E(S.code,!1),{signal:f}),window.addEventListener("pointerdown",S=>{S.target!==i||S.button!==0||!r()||(v(S),E("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",S=>{S.target!==i||!r()||(v(S),b(S.movementX,S.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",S=>{S.button===0&&E("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",x,{signal:f,capture:!0}),window.addEventListener("blur",x,{signal:f}),window.addEventListener("focusin",S=>{S.target!==i&&x()},{signal:f}),window.addEventListener("summer:restart",p,{signal:f}),window.addEventListener("summer:settings",S=>{S.detail?.typing&&x()},{signal:f}),window.addEventListener("summer:scene",S=>{S.detail||x()},{signal:f}),document.addEventListener("visibilitychange",x,{signal:f});const P={collision:!1,testing:()=>c!==a,setMode:g,restart:p,update(S){c.pressed.has("KeyR")&&p(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(S)}catch(T){throw c.failed=!0,T}finally{m()}h()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(S){S.live!==void 0&&a.api.restore?.(S.live),S.test&&(M(o()),S.run!==void 0&&c.api.restore?.(S.run));for(const T of S.held??[])c.keys.add(T);c.pointer.x=S.x??0,c.pointer.y=S.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return P}const{cos:mr,sin:hi,exp:Eo,hypot:Ch}=Math,Ia=oi.smoothstep;function dm(s,e){return Ch((s+14)/24,(e+20)/13)+.027*hi(s*.45)*mr(e*.32)}function RM(s,e){const t=Ch(s,e),n=24*Eo(-(((s-51)/34)**2+((e+68)/28)**2))+27*Eo(-(((s+75)/42)**2+((e+82)/36)**2))+12*Eo(-(((s-74)/36)**2+((e+12)/26)**2))+18*Eo(-(((s+57)/28)**2+((e-14)/42)**2))+9*Eo(-(((s+1)/24)**2+((e+99)/17)**2)),i=hi(s*.083+e*.017)*mr(e*.098)+.54*hi(s*.21+e*.056)+.31*hi(e*.17),r=(.22*hi(s*.31+e*.19)+.11*hi(e*.4)+Ia(t,18,90)*(4.9+2.4*i)+n)*Ia(t,1,9),o=2.55*Eo(-((s/11)**2+((e-1)/6.9)**2)),a=dm(s,e),c=2.9*(1-Ia(a,.64,1.13)),l=(5.6+.45*i)*(1-Ia(a,.12,.86));return(r+o)*Ia(a,.91,1.3)-c-l}function CM(s,e){const t=new et;t.name="Valley",s.add(t),s.fog=new Mr(13097706,26,167);const n=new wr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new ec(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=g0,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new Mh;function r(ee,ie=!0){const y=i.load("./summer/"+ee+".png");return y.wrapS=y.wrapT=Es,y.anisotropy=4,ie&&(y.colorSpace=Rn),y.repeat.set(72,72),y}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new Zs(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),h=new xt,m=ee=>ee*(.4+.6*Math.abs(ee/180));for(let ee=0;ee<u.count;ee++){const ie=m(u.getX(ee)),y=m(u.getZ(ee)),ze=RM(ie,y);u.setXYZ(ee,ie,ze,y),l.attributes.uv.setXY(ee,ie/360,y/360);const L=.5+.23*hi(ie*.34+hi(y*.54))+.22*mr(y*.41+ie*.19)+.1*hi(ie*1.6+y*.83);h.setRGB(.62+.7*L,1.13+.32*L,.38+.19*L),h.multiplyScalar(.95+.13*hi(ie*.19+mr(y*.21))+.12*hi(y*.092+ie*.14)),h.toArray(f,3*ee)}const x=ee=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(ee)*Math.abs(ee)*256/360/(.2+Math.sqrt(.04+Math.abs(ee)/300)))));function M(ee,ie){const y=x(ee)+x(ie)*257,ze=(ee-u.getX(y))/(u.getX(y+1)-u.getX(y)),L=(ie-u.getZ(y))/(u.getZ(y+257)-u.getZ(y));return ze+L<=1?u.getY(y)*(1-ze-L)+u.getY(y+1)*ze+u.getY(y+257)*L:u.getY(y+258)*(ze+L-1)+u.getY(y+1)*(1-L)+u.getY(y+257)*(1-ze)}l.setAttribute("color",new vn(f,3)),l.computeVertexNormals();const g=new Xn({map:o,roughness:1,vertexColors:!0});g.onBeforeCompile=ee=>{ee.uniforms.reliefMap={value:a},ee.uniforms.rockMap={value:c},ee.vertexShader=`varying vec3 landPos; varying float slope;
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
      `)};const p=new lt(l,g);p.receiveShadow=!0,p.name="Meadow",t.add(p);let E=1277;const b=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296,v=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],P=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],S=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],T=[[-8,-7,.86],[12,-13,1.2]],I=[];for(let ee=0;ee<135;ee++){const ie=b()*Math.PI*2,y=32+b()*79,ze=y*hi(ie),L=y*mr(ie);if(dm(ze,L)<1.15||Math.abs(ze)<14&&L<0)continue;const Xe=ze>13&&L<0||ze<-47?P:v;ee<58?Xe.push([ze,L,3+b()*6]):S.push([ze,L,.5+b()*2.6]),ee%4===0&&T.push([ze+2,L+1,1.2+b()])}for(const ee of[.41,1.72,2.35,3.81,5.74])for(let ie=0;ie<12;ie++){const y=ee+b()*.115;I.push([-14+23.4*mr(y),-20+12.6*hi(y),.4+b()*.67])}const C=Array.from({length:8},(ee,ie)=>[mr(ie*Math.PI/8),hi(ie*Math.PI/8)]);function R(ee,ie,y){const ze=ee==="rock_c",L=ee==="broad_a",Xe=y.max.y-y.min.y,me=y.getCenter(new O),_=new Bn,V=[],xe=new O;for(const Ne of ie){if(Ne.material.alphaTest)continue;const Ee=Ne.geometry.attributes.position;for(let Ze=0;Ze<Ee.count;Ze++)xe.fromBufferAttribute(Ee,Ze).applyMatrix4(Ne.matrixWorld),!ze&&xe.y<=y.min.y+.125*Xe&&_.expandByPoint(xe),(ze||xe.y<=y.min.y+Xe*(L?.36:.155))&&V.push(xe.clone())}_.isEmpty()?me.y=y.min.y:(_.getCenter(me),me.y=_.min.y);const ce=C.map(([Ne,Ee])=>{let Ze=1/0,se=-1/0;for(const D of V){const Z=D.x-me.x,pe=D.z-me.z;if(!ze&&!L&&Z*Z+pe*pe>(.05*Xe)**2)continue;const Ce=Z*Ne+pe*Ee;Ze=Math.min(Ze,Ce),se=Math.max(se,Ce)}const U=Xe*.016;return[Ne,Ee,Math.min(Ze,-U),Math.max(se,U)]});return{center:me,outline:ce}}const z=new Map,N=(ee,ie)=>ee*256+ie,F=6;function H(ee){const{x:ie,z:y,r:ze}=ee,L=ze+5;for(let Xe=Math.floor((ie-L)/F);Xe<=Math.floor((ie+L)/F);Xe++)for(let me=Math.floor((y-L)/F);me<=Math.floor((y+L)/F);me++){const _=N(Xe,me),V=z.get(_);V?V.push(ee):z.set(_,[ee])}}const q=(ee,ie)=>z.get(N(Math.floor(ee/F),Math.floor(ie/F)));function X(ee,ie,y=-1/0,ze){const L=q(ee,ie);if(!L)return!1;for(const Xe of L){if(y>=Xe.top)continue;const me=ee-Xe.x,_=ie-Xe.z;if(me*me+_*_>(Xe.r+.28)**2)continue;let V=!0;for(const[xe,ce,Ne,Ee]of Xe.planes){const Ze=me*xe+_*ce;if(Ze<Ne-.28||Ze>Ee+.28){V=!1;break}}if(V)return!0}return!1}function K(ee,ie,y,ze,L=!1){const Xe=q(ee,ie);if(!Xe)return!0;for(const{x:me,z:_,r:V}of Xe){const xe=me-ee,ce=_-ie;if(L){if(xe*xe+ce*ce<(V+.75)**2)return!1}else if(Math.abs(xe*ze-ce*y)<3.2+V&&Math.abs(xe*y+ce*ze-.4)<3.1+V)return!1}return!0}const j=[],ae=new O,he=[];function de(ee){if(!(ae.distanceToSquared(ee)<4)){ae.copy(ee);for(const ie of he)ie()}}const Ie=new um;let Be=!1;const ue=new Set;function be(ee,ie){const y=ie.map(()=>b()*Math.PI*2);Ie.load("./summer/"+ee+".glb",({scene:ze})=>{ze.updateMatrixWorld(!0);const L=[],Xe=[],me=new Bn;if(ze.traverse(se=>{if(!(se instanceof lt))return;const U=se.material;if(Be){se.geometry.dispose(),U.map?.dispose(),U.dispose();return}if(ue.add(U),se.parent?.name==="lod1"||se.name==="lod1"){Xe.push(se);return}L.push(se),me.expandByObject(se)}),Be||me.isEmpty())return;const _=R(ee,L,me),V=ie.map(([se,U,D],Z)=>{const pe=D/(me.max.y-me.min.y),Ce=y[Z],Me=hi(Ce),qe=mr(Ce),Ye=ee==="rock_c",fe=ee==="cattails",We=M(se,U)-D*(Ye?.43:fe?.083:.038),$=new hn;if($.scale.setScalar(pe),$.rotation.y=Ce,$.position.set(se,We-_.center.y*pe,U),$.translateX(-_.center.x*pe),$.translateZ(-_.center.z*pe),$.updateMatrix(),!fe){const _e=_.outline.map(([De,He,$e,Y])=>[De*qe+He*Me,He*qe-De*Me,$e*pe,Y*pe]),W=De=>Math.max(-_e[De][2],_e[De][3]),J=Ch(W(0),W(4)),le=We+(me.max.y-_.center.y)*pe;if(H({x:se,z:U,r:J,top:le,planes:_e}),Ye||ee==="broad_a"||ee==="fir_c"){const De=J+.42;j.push(new Bn(new O(se-De,We-.42,U-De),new O(se+De,le+.42,U+De)))}}return $.matrix}),xe=new bt,ce=new Uint8Array(ie.length);function Ne(se,U){const D=se.material;D.alphaTest&&(D.alphaTest=.65,D.alphaToCoverage=!1,D.color.setRGB(.46,.66,.31),D.metalness=0,D.roughness=1);const Z=new Xi(se.geometry,D,ie.length);return Z.name=ee,Z.castShadow=Z.receiveShadow=!0,t.add(Z),()=>{Z.count=0;for(let pe=0;pe<V.length;pe++)ce[pe]===U&&Z.setMatrixAt(Z.count++,xe.multiplyMatrices(V[pe],se.matrixWorld));Z.visible=Z.count>0,Z.instanceMatrix.needsUpdate=!0,Z.computeBoundingSphere()}}const Ee=[...L.map(se=>Ne(se,0)),...Xe.map(se=>Ne(se,1))];function Ze(se=!1){let U=se;if(Xe.length)for(let D=0;D<ie.length;D++){const[Z,pe,Ce]=ie[D],Me=oi.clamp(Ce*6,24,46)+(ce[D]?-3:3),qe=(Z-ae.x)**2+(pe-ae.z)**2>Me*Me?1:0;qe!==ce[D]&&(ce[D]=qe,U=!0)}if(U)for(const D of Ee)D()}Ze(!0),Xe.length&&he.push(Ze),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return be("broad_a",v),be("fir_c",P),be("rock_c",S),be("bush_a",T),be("cattails",I),{ground:M,blocks:X,clearSite:K,avoidance:j,update:de,dispose(){Be=!0,s.remove(t),n.shadow.dispose(),t.traverse(ee=>{ee instanceof lt&&ee.geometry.dispose(),ee instanceof Xi&&ee.dispose()});for(const ee of ue){for(const ie of Object.values(ee))ie instanceof Ln&&ie.dispose();ee.dispose()}for(const ee of[g,o,a,c])ee.dispose()}}}function PM(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new dh(e,256,256,Pl);t.wrapS=t.wrapT=Es,t.magFilter=t.minFilter=bi,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let h=i-o,m=r-a;h=h*h*(3-2*h),m=m*m*(3-2*m);const x=e[c+u]+h*(e[l+u]-e[c+u]),M=e[c+f]+h*(e[l+f]-e[c+f]);return(x+m*(M-x))/127.5-1}return{tile:t,noise:n}}function LM(s){const n=new an,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let h=0;h<896;h++){const m=h*Math.PI*2/896,x=a(m),M=-o(m),g=.86+.14*o(m*3)-c(a(5*m-.42+.46*a(m*9)))*.38,p=1+.21*a(7*m-.6)+.14*a(18*m);for(let E=0;E<=82;E++){const b=175+3.55*E,v=x*b,P=M*b,S=v+s(v*.014,P*.014)*11,T=P+s(P*.011,v*.011)*14;let I=0;for(let X=0,K=.016,j=1;X<5;X++,K*=2.14,j*=.48)I+=(.39-c(s(S*K+3.6*X,T*K+37)))*j;const C=36*p*f(-(((b-246)/45)**2)),R=122*g*f(-(((b-368)/61)**2)),z=u(1,E/10),N=(l(C,R)*(1+I*.41)+I*14)*z-8*(1-z)-48*l(0,1-E*.5),F=h*83+E;if(i[F*3]=v,i[F*3+1]=N,i[F*3+2]=P,E===82)continue;const H=(h+1)%896*83+E,q=(h*82+E)*6;r[q]=F,r[q+1]=H,r[q+2]=H+1,r[q+3]=H+1,r[q+4]=F+1,r[q+5]=F}}return n.setAttribute("position",new vn(i,3)),n.setIndex(new vn(r,1)),n.computeVertexNormals(),n}const IM=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,pm=`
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
`,DM=pm+`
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
`,NM=pm+`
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
`;function UM(s){const{tile:e,noise:t}=PM(),n={value:0};function i(a){return new Hn({uniforms:{field:{value:e},time:n},vertexShader:IM,fragmentShader:a})}const r=new lt(new Xr(900,36,18),i(DM));r.material.side=di,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new lt(LM(t),i(NM));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const zr=-.75;function FM(s,e,t){const n=new Kn,i=new Sr(640,384,{type:e.extensions.has("EXT_color_buffer_float")?Ko:Ts}),r=new bt,o={value:0},a={value:new O(0,0,-100)},c={value:0},l=new Hn({uniforms:{glitterTint:{value:new xt(16777215)},lakeTint:{value:new xt(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:Ci,forceSinglePass:!0,vertexShader:`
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
    `}),u=new lt(new Zs(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,zr,-20),s.add(u);const f=kM(s,o,a),h=new O;let m=!1,x=-1;const M=new bt,g=new O,p=new O,E=new bt,b=new Bn().setFromObject(u),v=new bt,P=new pr,S=new $t,T=new $t,I=new O,C=new O(0,1,0),R=new Ll;let z=-1/0;function N(F){o.value=F,t.updateWorldMatrix(!0,!1);const H=h.x,q=h.z;h.setFromMatrixPosition(t.matrixWorld);const X=Math.max(.001,F-x),K=Math.hypot(h.x-H,h.z-q)/X,j=zr-h.y,ae=u.visible&&Math.abs(h.x+14)<28&&Math.abs(h.z+20)<17,he=ae&&j>0;ae&&m!==he&&x>=0&&K<30&&a.value.set(h.x,h.z,F);const de=ae&&j>-.56&&j<.7&&K<30;if(c.value=oi.damp(c.value,de?Math.min(K*.42,1):0,4,X),x=F,m=he,f.update(he?j:0),!u.visible||he){z=-1/0;return}const Ie=t.matrixWorld,Be=t.projectionMatrix;if(F>=z&&!e.shadowMap.needsUpdate&&v.equals(Be)){const y=F-z;if(y<.2&&M.equals(Ie)||y<1/30-.001&&h.distanceToSquared(g)<1&&I.setFromMatrixColumn(Ie,2).dot(p)>.993)return}if(R.setFromProjectionMatrix(E.multiplyMatrices(Be,t.matrixWorldInverse)),!R.intersectsBox(b))return;n.position.copy(h),n.position.y=2*zr-n.position.y,n.up.setFromMatrixColumn(Ie,1).reflect(C).negate(),I.setFromMatrixColumn(Ie,2).negate().reflect(C),n.lookAt(I.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(Be),P.set(C,-zr).applyMatrix4(n.matrixWorldInverse),S.set(P.normal.x,P.normal.y,P.normal.z,P.constant),T.set(Math.sign(S.x),Math.sign(S.y),1,1).applyMatrix4(t.projectionMatrixInverse);const ue=S.dot(T);if(ue<=1e-4)return;S.multiplyScalar(2/ue);const be=n.projectionMatrix.elements;be[2]=S.x,be[6]=S.y,be[10]=S.z+1,be[14]=S.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const ee=e.getRenderTarget(),ie=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),M.copy(Ie),v.copy(Be),g.copy(h),p.setFromMatrixColumn(Ie,2),r.multiplyMatrices(Be,n.matrixWorldInverse),z=F}finally{e.setRenderTarget(ee),e.shadowMap.autoUpdate=ie,u.visible=!0}}return{level:zr,update:N,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function kM(s,e,t){const n=new et;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:zr}},transparent:!0,depthWrite:!1,blending:qa},o=new Mr(1669245,.2,20);o.name="Water";const a=new xt(1669245),c=new xt(405582);let l=null;const u=new Hn({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `});let f;const h=new Hn({...r,vertexShader:`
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
    `}),m=new Xi(new Wi(.48,1.05,10,12,1,!0),h,48);let x=145;const M=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,g=new bt;for(let S=0;S<m.count;S++){const T=M()*Math.PI*2,I=Math.sqrt(M()),C=.25+M()*1.25;m.setMatrixAt(S,g.makeScale(C,1,C).setPosition(-15+22*I*Math.cos(T),zr-5,-23+12*I*Math.sin(T)))}m.frustumCulled=!1,n.add(m);const p=new an,E=new Float32Array(720*3);for(let S=0;S<E.length;S++)E[S]=M();p.setAttribute("position",new vn(E,3));const b=new Hn({...r,vertexShader:`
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
    `}),v=new xh(p,b);v.frustumCulled=!1,n.add(v);function P(S){if(S<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,S/7.2)),o.far=Math.max(10,20-S*1.65),n.visible=!0;const T=s.getObjectByName("Meadow");T instanceof lt?(f||(f=new lt(T.geometry,u),n.add(f)),f.geometry=T.geometry,f.visible=T.visible):f&&(f.visible=!1)}return{update:P,dispose(){P(0),n.removeFromParent(),m.dispose(),m.geometry.dispose(),p.dispose();for(const S of[u,h,b])S.dispose()}}}const $o=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},i0={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},zM=oi.clamp,s0=s=>s.toFixed(2)+"s";function OM(s,e,t,n,i,r){const o=new et;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new sc(.24),c=new rc(.95,1,48).rotateX(-Math.PI/2),l=new Cn({color:16772523,toneMapped:!1}),u=new Cn({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:Ci}),f=document.createElement("canvas");f.width=f.height=64;const h=f.getContext("2d"),m=h.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"rgba(255,245,187,.95)"),m.addColorStop(.27,"rgba(255,188,88,.63)"),m.addColorStop(1,"rgba(255,145,40,0)"),h.fillStyle=m,h.fillRect(0,0,64,64);const x=new _l(f);x.colorSpace=Rn;const M=new V0({map:x,depthWrite:!1,blending:qa,toneMapped:!1}),g=[1,.52].map(xe=>{const ce=new et,Ne=new lt(a,l);Ne.scale.set(xe,xe*1.48,xe);const Ee=new N1(M),Ze=new lt(c,u);return Ze.position.y=.07,Ze.visible=xe===1,ce.add(Ne,Ee,Ze),ce.visible=!1,o.add(ce),{beacon:ce,jewel:Ne,glow:Ee,ring:Ze,size:xe}}),p=new lt(a,l);p.scale.set(.7,1.15,.7),p.visible=!1,o.add(p);const E=new Xi(a,l,14),b=new hn;E.frustumCulled=!1,E.visible=!1,o.add(E);let v=1;function P(xe){if(E.visible){if(v+=xe,v>=.64){E.visible=!1;return}for(let ce=0;ce<E.count;ce++){const Ne=ce*2.4,Ee=(.36+2.2*v)*(.86+.26*Math.sin(ce));b.position.set(Math.cos(Ne)*Ee,.85+v*(3.4+Math.sin(ce*5))-7*v*v,Math.sin(Ne)*Ee),b.rotation.set(v*5,Ne,v*3),b.scale.setScalar((.64-v)*.46),b.updateMatrix(),E.setMatrixAt(ce,b.matrix)}E.instanceMatrix.needsUpdate=!0}}const S=document.createElement("div");S.hidden=!0,S.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(S);function T(xe,ce="#ffe3a4"){S.hidden!==!xe&&(S.hidden=!xe),S.textContent!==xe&&(S.textContent=xe),S.dataset.accent!==ce&&(S.dataset.accent=ce,S.style.color=ce)}let I="ready",C="sprint",R=!0,z=34,N=z,F=0,H=0,q=0,X=0,K=0,j=!1,ae=0,he=!1,de=0;const Ie=()=>"summer.rowing.v1."+C;function Be(){try{const xe=Number($o.getItem(Ie()));ae=xe>0&&xe<=120?xe:0}catch{ae=0}}Be();function ue(){I==="rowing"&&i?.finishChallenge(),I="ready",N=z,H=F=X=q=K=de=0,j=he=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),g.forEach(xe=>{xe.beacon.visible=!1}),E.visible=p.visible=!1,S.hidden=!0}function be(xe){const ce=xe&&typeof xe=="object"?xe:void 0,Ne=ce?.route==="slalom"||ce?.route==="circuit"?ce.route:"sprint",Ee=ce?.seconds,Ze=typeof Ee=="number"&&Number.isFinite(Ee)?zM(Ee,3,120):34;(C!==Ne||R!==(xe!==!1))&&(C=Ne,R=xe!==!1,ue(),Be()),Ze!==z&&(N=Math.max(0,N+Ze-z),z=Ze)}function ee(){I="rowing",e.setAttribute("data-rowing",""),H=F=q=0,N=z,n.setSparkBoost(0),i?.startChallenge()}function ie(xe){const ce=r?.location();return R&&!!ce&&n.available()&&!n.isAboard()&&!n.canBoard(xe)&&xe.y>=t-.3&&xe.distanceToSquared(ce)<=3.5**2}function y(xe){return I==="rowing"||!ie(xe)?!1:(ee(),K=3,!0)}function ze(xe){if(I=xe,e.removeAttribute("data-rowing"),X=6,i?.finishChallenge(),j=xe==="success"&&F>0&&(!ae||F<ae),j){ae=F;try{$o.setItem(Ie(),String(ae))}catch{}}xe==="timeout"&&n.setSparkBoost(0)}const L=new AbortController,{signal:Xe}=L;function me(){if(!(!R||!n.available()||!n.isAboard())){if(!n.relaunch()){de=2;return}ue()}}window.addEventListener("summer:restart",ue,{signal:Xe}),window.addEventListener("keydown",xe=>{xe.code!=="KeyR"||xe.repeat||xe.isComposing||xe.ctrlKey||xe.altKey||xe.metaKey||xe.defaultPrevented||xe.target instanceof HTMLElement&&xe.target.matches("input,textarea,[contenteditable=true]")||me()},{signal:Xe}),window.addEventListener("summer:walk",xe=>{const ce=xe.detail;ce?.code==="KeyR"&&ce.down&&ce.captured!==!1&&me()},{signal:Xe});function _(xe,ce,Ne,Ee,Ze){if(be(Ze),!R)return;const se=n.isAboard(),U=n.available()&&!document.hidden;se&&!he&&(K=4),e.hasAttribute("data-rowing")!==(I==="rowing")&&e.toggleAttribute("data-rowing",I==="rowing"),he=se,I==="rowing"&&i?.syncChallenge?.(1-N/z);const D=!!Ze&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),Z=U?ce:0,pe=U&&ie(Ee),Ce=r?.location(),Me=!se&&(I==="rowing"||D),qe=Me||!Ce;p.visible=!se&&!n.canBoard(Ee)&&(Me||U&&(!!Ce||Ee.z<-3)),p.visible&&(qe?p.position.fromArray(n.state().position):p.position.copy(Ce),p.position.y+=(qe?1.36:2.15)+.12*Math.sin(xe*3),p.rotation.y=xe*2);const Ye=i0[C],fe=Ye[H];if(K=Math.max(0,K-Z),de=Math.max(0,de-Z),q=Math.max(0,q-Z),I==="rowing"&&(N=Math.max(0,N-Z),H>0&&(F+=Z),N||ze("timeout")),U&&se&&fe&&(I==="ready"||I==="rowing")&&Math.hypot(Ee.x-fe[0],Ee.z-fe[1])<1.55){I==="ready"&&ee(),H++,q=.75,n.setSparkBoost(Math.min(H,4)*.75);const We=H===Ye.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:H,final:We}})),E.position.set(fe[0],t,fe[1]),E.visible=!0,v=0,We&&ze("success")}if(P(ce),g.forEach(({beacon:We,jewel:$,glow:_e,ring:W,size:J},le)=>{const De=Ye[H+le];if(We.visible=!!De&&(I==="ready"&&(se||D)||I==="rowing"),!We.visible)return;We.position.set(De[0],t,De[1]);const He=Math.sin(xe*4+le*1.5);$.position.y=_e.position.y=1.12+.16*He,$.rotation.set(.23*Math.sin(xe),xe*2,0),_e.scale.setScalar((2.3+.25*He)*J),W.scale.setScalar(1.39+.13*He)}),!U){S.hidden=!0;return}if(de)return T("Clear the launch spot to retry","#ffc1a5");if(I==="success"||I==="timeout")if(X-=ce,X<=0)ue();else{const We=se?"   ·   R to retry":pe?"   ·   E to retry":"";return I==="timeout"?T("Time’s up"+We,"#ffc1a5"):T((j?"Personal best   ":"Finished   ")+s0(F)+We,"#baffcf")}if(I==="rowing"){let We="";if(!se)We=n.canBoard(Ee)?"":"Reach the boat";else{const[$,_e]=Ye[H],W=n.state().heading,J=Math.atan2(Ee.x-$,Ee.z-_e)-W,le=Math.atan2(Math.sin(J),Math.cos(J));We=Math.abs(le)>.51?le>0?"← Left":"Right →":q?"Boost":""}return T([H+" / "+Ye.length,Math.ceil(N)+"s",We].filter(Boolean).join("   ·   "),N<=6?"#ffc1a5":"#ffe3a4")}if(pe)return T("E   ·   Start the rowing challenge");if(se&&K)return T("Row through the gold spark"+(ae?"   ·   Best "+s0(ae):""));T("")}function V(){return{phase:I,route:C,seconds:z,remaining:N,elapsed:F,collected:H,feedback:q,resultTime:X,showIntro:K,wasAboard:he,record:j}}return{collision:!1,talk:y,update:_,reset:ue,snapshot:V,state:()=>({phase:I,route:C,enabled:R,collected:H,total:i0[C].length,remaining:N,elapsed:F,best:ae}),restore(xe){I=xe.phase,C=xe.route??"sprint",z=xe.seconds??34,N=xe.remaining??z,F=xe.elapsed??0,H=xe.collected,q=xe.feedback,X=xe.resultTime,K=xe.showIntro,he=xe.wasAboard??n.isAboard(),j=xe.record??!1,Be(),E.visible=p.visible=!1,g.forEach(ce=>{ce.beacon.visible=!1}),e.toggleAttribute("data-rowing",I==="rowing"),I==="rowing"?(i?.syncChallenge?.(1-N/z),n.setSparkBoost(Math.min(H,4)*.75)):i?.finishChallenge()},dispose(){L.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),S.remove(),E.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),M.dispose(),x.dispose()}}}const Ph={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},Ju=["base","walls","wood","roof"],BM=new Mh;function HM(s){const[e,t,n]=Ph[s],i=new $t(1,1,1,0),r=new xt(t);let o=2;function a(u){const f=BM.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=Rn),f.wrapS=f.wrapT=Es,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const r0=new Map;function tc(s){const e=r0.get(s)??HM(s);return r0.set(s,e),e}function VM(s,e=16777215){const t=tc(s),n=new Xn({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new tt(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Lt.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const Ml={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function GM(){Ml.cottage.forEach(tc);const s=setTimeout(()=>Object.keys(Ph).forEach(tc),1200);return()=>clearTimeout(s)}const Qu=new WeakMap;function WM(s,e="cottage",t,n){const r=(Object.hasOwn(Ml,e)?Ml[e]:Ml.cottage).map((c,l)=>{const u=t?.[Ju[l]];return tc(u&&Object.hasOwn(Ph,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=Qu.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new xt)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[Ju[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new $t(c.roughness,c.metal,c.relief,u))}),!Qu.has(s)&&(Qu.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";Ju.forEach((h,m)=>{l+=`uniform sampler2D base${m}, relief${m};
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
      `)})}const Da=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function XM(s,e,t,n,i){const r=new et;r.name="Rowboat";const o=new O(1.9,e,-12.6),a=1.25;for(let $=0;$<10&&!Ee(o.x,o.z,a,!0);$++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=tc("planks"),u=new Xn({map:c,color:2262916,roughness:.7}),f=new Xn({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),h=new Xn({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),m=new Xn({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),x=new Xn({color:"#e1cc9b",map:c,roughness:.75}),M=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],g=[];for(const[$,_e,W,J]of M)for(const[le,De]of Da)g.push(le*$,W+J*(Math.abs(De)/1.86)**2,De*_e);const p=new an,E=[],b=[],v=Da.length,P=[0];for(let $=0;$<v;$++){const[_e,W]=Da[$],[J,le]=Da[($+1)%v];P.push(P[$]+Math.hypot(J-_e,le-W))}const S=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[$,_e]of[0,0,4,0,1,1,1,2].entries()){const W=E.length;for(let J=0;J<v;J++){const le=$*v+J,De=$*v+(J+1)%v;E.push(le,le+v,De+v,le,De+v,De);const He=4*P[J]/P[v],$e=4*P[J+1]/P[v],Y=S[$],Oe=S[$+1];b.push(He,Y,He,Oe,$e,Oe,He,Y,$e,Oe,$e,Y)}p.addGroup(W,E.length-W,_e)}for(const[$,_e,W]of[[0,-.3,0],[M.length-1,.105,3]]){const J=g.length/3;g.push(0,_e,0);const le=E.length;for(let De=0;De<v;De++){const He=$*v+De,$e=$*v+(De+1)%v;$===0?E.push(J,He,$e):E.push(J,$e,He)}for(const De of E.slice(le))b.push(g[3*De+2]/1.9,g[3*De]/.42);p.addGroup(le,E.length-le,W)}p.setAttribute("position",new Kt(g,3)),p.setIndex(E),p.computeVertexNormals();const T=p.toNonIndexed();T.setAttribute("uv",new Kt(b,2));const I=[u,f,h,m,x],C=new lt(T,I);C.name="Painted hull",r.add(C);const R=[];function z($,_e,W,J,le,De,He,$e=r){const Y=new Js(le,De,He),{position:Oe,normal:ve,uv:Te}=Y.attributes,je=le>He;for(let ft=0;ft<Oe.count;ft++){const _t=je?Oe.getX(ft):Oe.getZ(ft),Bt=je?Oe.getZ(ft):Oe.getX(ft),Ct=Oe.getY(ft),St=Math.abs(je?ve.getX(ft):ve.getZ(ft))>.5,Wt=Math.abs(ve.getY(ft))<.5;Te.setXY(ft,(St?Bt:_t)/1.8+_e*1.7+J*.48,(Wt?Ct+Bt:Bt)/.37+_e*2.1+J*.65)}R.push(Y);const Je=new lt(Y,$);Je.position.set(_e,W,J),$e.add(Je)}for(const[$,_e,W]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])z(h,0,.245,$,_e,.045,W*.65),z(m,0,.3,$,_e,.074,W);for(const[$,_e]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])z(f,$,.12,-.015,.148,.033,_e);const N=new Ul;N.moveTo(.68,-.027),N.lineTo(.91,-.081),N.quadraticCurveTo(1.35,-.13,1.43,-.089),N.quadraticCurveTo(1.48,0,1.43,.089),N.quadraticCurveTo(1.35,.13,.91,.081),N.lineTo(.68,.027),N.closePath();const F=new ic(N,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),H=new Wi(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const $ of[F,H]){const{position:_e,uv:W}=$.attributes;for(let J=0;J<_e.count;J++)W.setXY(J,_e.getX(J)/1.8+.22,$===H?W.getX(J)*.32:_e.getZ(J)/.37+.25)}const q=[-1,1].map($=>{const _e=new et;_e.name="Oar",_e.rotation.order="YXZ";const W=new lt(H,h);return W.position.x=.12,_e.add(W,new lt(F,f)),r.add(_e),z(h,$*.755,.451,.09,.087,.052,.17),{pivot:_e,side:$}}),X=new AbortController,{signal:K}=X,j=document.createElement("div");j.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",j.hidden=!0,t.append(j),s.add(r);let ae="";function he($){if($!==ae&&(ae=$,j.hidden=!$,!!$)){j.style.bottom=de?"10px":"54px",j.replaceChildren();for(const _e of $.split("|")){const[W,J]=_e.split(":"),le=document.createElement("kbd");le.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",j.childNodes.length&&(le.style.marginLeft="12px"),le.textContent=W,j.append(le,J)}}}let de=!1,Ie=0,Be=0,ue=0,be=0,ee=0,ie=!1,y=!1,ze=!1,L=!1,Xe=0,me=0;const _=()=>ie&&!y&&!ze&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",$=>{const _e=$.detail;y=!!_e?.underwater,ze=!!_e?.flying},{signal:K});function V($){return!de&&!ze&&!y&&Math.hypot($.x-r.position.x,$.z-r.position.z)<=2.85&&Math.abs($.y-e)<1.65}function xe($,_e){const W=$-r.position.x,J=_e-r.position.z;if(W*W+J*J>5)return!1;const le=Math.cos(r.rotation.y),De=Math.sin(r.rotation.y),He=W*le-J*De,$e=W*De+J*le,Y=$e-oi.clamp($e,-1.02,.72);return He*He+Y*Y<1.07*1.07}const ce=new O;function Ne($){if(!de)return!1;let _e=!1,W=!1;e:for(let J=1.32;J<2.85;J+=.24)for(let le=0;le<18;le++){const De=r.rotation.y+le*Math.PI/9,He=r.position.x+Math.cos(De)*J,$e=r.position.z-Math.sin(De)*J,Y=n(He,$e);if(!(xe(He,$e)||Y>e+1.1||i(He,$e,Math.max(Y,e-1.3),1.62))){if(Y>=e){$.set(He,Y,$e),W=!0;break e}_e||(ce.set(He,Math.max(Y,e-1.3),$e),_e=!0)}}return!W&&!_e?!1:(W||$.copy(ce),de=!1,t.removeAttribute("data-riding"),Ie=Be=be=ee=0,!0)}function Ee($,_e,W,J=!1){const le=Math.sin(W),De=Math.cos(W);for(const[He,$e]of Da){const Y=$+.8*(He*De+$e*le),Oe=_e+.8*($e*De-He*le);if(n(Y,Oe)>=e-.23||!J&&i(Y,Oe,e-.3,1.6))return!1}return!0}function Ze($){const{position:_e,interact:W,throttle:J,steer:le,dt:De}=$;if(ie=$.active,L=V(_e),W&&_()){if(L)de=!0,t.setAttribute("data-riding","");else if(de){if(Ne(_e))return;Xe=2}}if(de){if(_()){ee=le,be=oi.damp(be,Math.max(Math.abs(J),Math.abs(le)*.7),6,De);const He=(5.4+.55*Be)*be,$e=ue;ue+=De*(J<0?-1:1)*He;const Y=le?Math.PI:2*Math.PI;be>.28&&Math.floor($e/Y)!==Math.floor(ue/Y)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:be})),Ie=oi.damp(Ie,J*(J<0?2.05:3.8+Be),2.2,De);const Oe=r.rotation.y-le*(1.1+Math.abs(Ie)*.14)*De,ve=r.position.x-Math.sin(Oe)*Ie*De,Te=r.position.z-Math.cos(Oe)*Ie*De;(Math.abs(Ie)>.002||le)&&(Ee(ve,Te,Oe)?(r.position.x=ve,r.position.z=Te,r.rotation.y=Oe,me=0):(J>0&&(me=1.25),Ie=0,le&&Ee(r.position.x,r.position.z,Oe)&&(r.rotation.y=Oe)))}else Ie=ee=be=0;return Xe=Math.max(0,Xe-De),me=Math.max(0,me-De),_e.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const se=new rc(.84,1,18).rotateX(-Math.PI/2),U=new Cn({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),D=new Xi(se,U,40);D.frustumCulled=!1,D.count=0,s.add(D);const Z=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),pe=new hn;let Ce=0,Me=0,qe=0;function Ye($){const _e=oi.clamp($-qe,0,.1);if(qe=$,de&&be>.15&&$-Me>.064){Me=$;const J=Math.sin(r.rotation.y),le=Math.cos(r.rotation.y);for(const{pivot:De,side:He}of q){const $e=De.rotation.z<-.29,Y=He*($e?1.94:.61),Oe=$e?-.32*Math.sin(ue):1.3,ve=Z[Ce++%Z.length];ve.x=r.position.x+Y*le+Oe*J,ve.z=r.position.z-Y*J+Oe*le,ve.dx=le*He*.38+J*Ie*.12,ve.dz=-J*He*.38+le*Ie*.12,ve.age=0}}let W=0;for(const J of Z){if(J.age>=1.2)continue;J.age+=_e;const le=Math.min(1,J.age/1.2);pe.position.set(J.x+J.dx*le,e+.045,J.z+J.dz*le),pe.scale.setScalar((.055+le*.72)*(1-le)),pe.updateMatrix(),D.setMatrixAt(W++,pe.matrix)}D.count=W,D.visible=W>0,W&&(D.instanceMatrix.needsUpdate=!0)}function fe(){de=L=!1,r.position.copy(o),r.rotation.y=a,Ie=Be=be=ue=ee=Xe=me=0;for(const $ of Z)$.age=2;D.count=0,D.visible=!1,t.removeAttribute("data-riding"),he("")}function We(){if(!de||!_())return!1;const $=Math.sin(a),_e=Math.cos(a);for(let W=0;W<=8;W++){const J=o.x-W*.45*$,le=o.z-W*.45*_e;if(Ee(J,le,a))return fe(),r.position.set(J,e,le),de=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",fe,{signal:K}),{control:Ze,canBoard:V,disembark:Ne,reset:fe,available:_,relaunch:We,blocks:($,_e,W=e,J=1.62)=>!de&&W+J>e-.49&&W<e+.58&&xe($,_e),isAboard:()=>de,setSparkBoost($){Be=$},snapshot:()=>({aboard:de,position:r.position.clone(),heading:r.rotation.y,speed:Ie,stroke:ue,effort:be,steer:ee,sparkBoost:Be,underwater:y,flying:ze}),restore($){for(const _e of Z)_e.age=2;D.count=0,D.visible=!1,Xe=me=0,r.position.copy($.position),r.rotation.y=$.heading,t.toggleAttribute("data-riding",$.aboard),{aboard:de,speed:Ie,stroke:ue,effort:be,steer:ee,sparkBoost:Be=0,underwater:y=!1,flying:ze=!1}=$},state:()=>({aboard:de,position:r.position.toArray(),heading:r.rotation.y}),update($,_e=!1){t.hasAttribute("data-riding")!==de&&t.toggleAttribute("data-riding",de),_()?he(de?Xe?"S:Back into open water":me?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(_e||t.clientWidth<410?"":"|Tab:Chat"):L?"E:Board rowboat":""):he(""),r.position.y=e+.025*Math.sin($*1.35),r.rotation.x=.017*Math.sin($*1.1+.4),r.rotation.z=.024*Math.sin($*1.48)-(de?ee*be*.022:0);for(const{pivot:W,side:J}of q)if(de){const le=ue+(J*ee>0?Math.PI:0);W.position.set(J*.766,.47,.09),W.rotation.y=(J<0?Math.PI:0)+J*Math.sin(le)*be*.58,W.rotation.z=-.14-Math.cos(le)*be*.3}else W.position.set(J*.415,.378,.61),W.rotation.y=Math.PI/2,W.rotation.z=0;Ye($)},dispose(){X.abort(),t.removeAttribute("data-riding"),s.remove(r,D),se.dispose(),U.dispose(),D.dispose(),p.dispose(),j.remove(),T.dispose();for(const $ of R)$.dispose();F.dispose(),H.dispose();for(const $ of I)$.dispose()}}}const qM=`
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
`,YM=`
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
`;function jM(s,e){const t={value:0},n=new Hn({vertexShader:qM,fragmentShader:YM,side:Ci,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,h=r()*2*Math.PI,m=Math.cos(h)*f,x=Math.sin(h)*f,M=r(),g=2+Math.floor(r()*6);for(let p=0;p<g;p++){const E=m+r()-.5,b=x+r()-.5,v=e(E,b);v<-.15||Math.hypot(e(E+.2,b)-v,e(E,b+.2)-v)>.095||o.push(E,v-.06,b,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?M:r())}}const a=new zx;a.setAttribute("position",new Kt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new Kx(new Float32Array(o),8);a.setAttribute("root",new Gr(c,4,0)),a.setAttribute("tilt",new Gr(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new as(new O,35);const l=new lt(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const fl=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],$M=`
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
`,KM=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function ZM(s,e){const t=e.parentElement,n=new AbortController,i=new $t(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function h(P,S,T){const I=s.getObjectByName(P);if(!(I instanceof lt)||r.has(I))return;const C=I.material;if(!(C instanceof Hn))return;const R=C.fragmentShader,z="#include <colorspace_fragment>";if(!R.includes(T)||!R.includes(z))return;C.uniforms.summerSky={value:i};const N=`uniform vec4 summerSky;
`+R.replace(z,S+`
`+z);C.fragmentShader=N,C.needsUpdate=!0,r.set(I,()=>{C.fragmentShader===N&&(C.fragmentShader=R,delete C.uniforms.summerSky,C.needsUpdate=!0)})}function m(){for(const[P,S]of r)P.parent||(S(),r.delete(P));h("Clouds",$M,"float cover = smoothstep"),h("High country",KM,"vec3 mist = mix"),h("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function x(){const P=s.getObjectByName("Valley"),S=P?.children.find(C=>C instanceof wr),T=P?.children.find(C=>C instanceof ec);if(!(S instanceof wr&&T instanceof ec))return;const I={lamp:S.color.clone(),power:S.intensity,high:T.color.clone(),low:T.groundColor.clone(),fill:T.intensity};return{group:P,apply(C){const R=fl[C],z=R.id==="day"?I:R;S.color.set(z.lamp),S.intensity=z.power,T.color.set(z.high),T.groundColor.set(z.low),T.intensity=z.fill}}}let M,g,p;function E(P){if(f&&(m(),M?.group?.parent||(M=x())),s.fog instanceof Mr&&s.fog.name!=="Water"&&s.fog!==g&&(g=s.fog,p={fog:g.color.clone(),near:g.near,far:g.far},c=-1),c===P)return;const S=fl[P];M?.apply(P);const T=S.id==="day"?p:S;g&&T&&(g.color.set(T.fog),g.near=T.near,g.far=T.far);const I=s.getObjectByName("Lake");if(I instanceof lt&&I.material instanceof Hn){const C=I.material.uniforms;C.glitterTint?.value.set(S.glitter),C.lakeTint?.value.set(S.water)}i.set(0,0,0,0).setComponent(P,1),c=P}function b(){}const v=P=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(P.child.name)&&(f=!0)};return s.addEventListener("childadded",v),s.addEventListener("childremoved",v),window.addEventListener("blur",b,{signal:n.signal}),window.addEventListener("summer:walk",P=>{const{code:S,down:T,captured:I}=P.detail??{};if(I===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(P,S){o=P;const T=Math.max(0,fl.findIndex(I=>I.id===S));(T!==a||T===l||performance.now()>u)&&(l=-1),a=T,E(l>=0?l:a)},state:()=>fl[a].id,dispose(){n.abort(),s.removeEventListener("childadded",v),s.removeEventListener("childremoved",v),c>0&&E(0);for(const P of r.values())P();r.clear()}}}const{sin:ef,cos:JM,PI:tf,hypot:QM}=Math,o0=30;function ew(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=a0(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=a0(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function a0(s,e,t,n){const i=new et;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((se,U)=>new O(se,o0,30-U*21)),o=r.length-1,a=new Xn({color:6903148,flatShading:!0}),c=new Xn({color:8761973,flatShading:!0}),l=new Cn({color:16764248}),u=new Cn({color:16775900}),f=new Cn({color:5893628}),h=new sc(1),m=new Fo(1,.018,5,40),x=new Wi(1,1.04,.42,12),M=new Wi(1,.5,2.6,12),g=new et,p=[4.9,4.8,4.45,4,3.7,3.35];for(const[se,U]of r.entries()){const D=new et,Z=p[se];D.position.copy(U);const pe=new lt(M,a),Ce=new lt(x,c);Ce.position.y=-.21,Ce.scale.set(Z,1,Z),pe.position.y=-1.72,pe.scale.set(Z*1.04,1,Z*1.04);const Me=new lt(m,se===o?l:u);Me.scale.setScalar(Z*.89),Me.rotation.x=tf/2,D.add(pe,Ce,Me);for(let qe=0;qe<8;qe++){const Ye=qe*tf/4,fe=new lt(h,qe%4===0?f:a);fe.position.set(JM(Ye)*Z*.45,-2.5,ef(Ye)*Z*.45),fe.scale.set(1.24,2+.8*ef(se*19+qe*4),1.24),D.add(fe)}i.add(D)}const E=new lt(h,l),b=new lt(m,u);E.scale.set(.48,.95,.48),b.scale.setScalar(1.08),g.add(E,b);const v=new lt(m,f);v.rotation.x=tf/2;const P=new lt(new Wi(.044,.024,1,6),f),S=new O(0,1,0),T=new O;i.add(g,v,P),s.add(i);const I=t.parentElement,C=document.createElement("div");C.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",I.append(C);const R=new AbortController,z={signal:R.signal};let N="available",F=!1,H=0,q=0,X,K=0,j=!1,ae=0,he=!1;const de="summer.swing.relay.v1";try{ae=Number($o.getItem(de))||0}catch{}const Ie=r[0].clone(),Be=Ie.clone(),ue=Ie.clone();let be=0,ee=0,ie=0,y=0,ze=1;const L=()=>n.riding()||I.hasAttribute("data-rowing")||I.hasAttribute("data-hand")||I.hasAttribute("data-direction"),Xe=se=>se.toFixed(2)+"s";function me(){if(X){const se=n.snapshot();n.restore({...X,nativeCapture:se.nativeCapture,keys:[],playing:se.playing}),X=void 0}N="available",j=!1,I.removeAttribute("data-swing"),P.visible=!1}function _(){if(N=H===o?"finished":"ready",K=0,H===o){if(he=!ae||q<ae,he){ae=q;try{$o.setItem(de,String(ae))}catch{}}return}Be.copy(Ie),ue.subVectors(r[H+1],Be),ze=ue.length()/21.5,ue.normalize(),g.position.copy(Be).addScaledVector(ue,9*ze),g.position.y+=7+1.25,v.position.copy(r[H+1]),v.position.y+=.1}function V(){X??=n.snapshot(),H=0,q=0,j=!1,Ie.copy(r[0]),I.setAttribute("data-swing",""),_();const se=n.snapshot(),U=Math.atan2(-ue.x,-ue.z);n.restore({...se,yaw:U,targetYaw:U,pitch:-.12,targetPitch:-.12})}function xe(se,U){if(se==="KeyQ"&&!U){j=!1;return}if(!(!U||!n.captured()&&!F||L())){if(se==="KeyR"&&X){V();return}se!=="KeyQ"||j||(N==="available"&&V(),j=!0,N==="ready"&&(N="tethered",be=ee=y=K=0,ie=7))}}window.addEventListener("summer:walk",se=>{const U=se.detail;U?.captured===!1&&(j=!1),U?.code==="KeyB"&&U.down&&!F&&me(),U?.code&&xe(U.code,U.down)},z),window.addEventListener("keydown",se=>{!se.repeat&&!se.isComposing&&!se.ctrlKey&&!se.metaKey&&!se.altKey&&!se.defaultPrevented&&!(se.target instanceof HTMLElement&&se.target.matches("input,textarea,[contenteditable=true]"))&&xe(se.code,!0)},z),window.addEventListener("keyup",se=>xe(se.code,!1),z),window.addEventListener("blur",()=>{j=!1},z),window.addEventListener("summer:restart",()=>{X=void 0,me(),F&&V()},z);function ce(se){if(K+=se,N==="missed"){K>.53&&(Ie.copy(r[H]),_());return}if(N!=="tethered"&&N!=="coasting")return;N==="tethered"&&!j&&(N="coasting",y+=4.6,ie+=1.2);const U=9-be,D=7-ee,Z=QM(U,D)||.001,pe=(U*ie+D*y)/Z,Ce=N==="tethered"&&Z>9.4?Math.max(0,65*(Z-9.4)-5*pe):0;ie+=se*Ce*U/Z,y+=se*(Ce*D/Z-16),be+=ie*se;const Me=ee;ee+=y*se,Ie.copy(Be).addScaledVector(ue,be*ze),Ie.y+=ee,N==="coasting"&&Me>=0&&ee<=0&&Math.abs(21.5-be)*ze<p[H+1]*.92?(Ie.y=o0,H++,_()):(ee<-7||K>3.35||be>27)&&(N="missed",K=0)}function Ne(se,U){F!==U&&(F=U,me(),U&&!L()&&V()),X&&L()&&me();const D=F||n.captured();if(!!X&&D){N!=="finished"&&(H>0||N!=="ready")&&(q+=se);const qe=Math.ceil(se*120);for(let Ye=0;Ye<qe;Ye++)ce(se/qe)}if(X){const qe=n.snapshot();n.restore({...qe,position:Ie.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const pe=N==="tethered"&&K>=1.09&&K<1.87;if(E.rotation.y+=se*2,g.visible=v.visible=!!X&&N!=="finished",v.scale.setScalar((p[H+1]??1)*(.62+.06*ef(6*K))),P.visible=N==="tethered",P.visible&&(T.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),P.position.lerpVectors(T,g.position,.5),T.subVectors(g.position,T),P.scale.y=T.length(),P.quaternion.setFromUnitVectors(S,T.normalize()),P.material=pe?l:f),C.hidden=!D||L(),C.hidden)return;const Ce=N==="available"?"Hold Q to swing across the sky islands":N==="finished"?(he?"Personal best  ":"Finished  ")+Xe(q)+"   ·   R to retry":N==="missed"?"Missed   ·   Back to the last island":N==="tethered"?pe?"Release Q now":K<1.09?"Hold Q…":"Too late":N==="coasting"?"Coasting":"Hold Q to swing";C.style.color=pe?"#ffe388":"#fff";const Me=X&&N!=="finished"?H+" / "+o+"   ·   "+Ce+"   ·   "+Xe(q):Ce;C.textContent!==Me&&(C.textContent=Me)}function Ee(){if(X)return{home:X,phase:N,index:H,elapsed:q,age:K,record:he,horizontal:be,vertical:ee,vx:ie,vy:y,start:Be.clone(),position:Ie.clone()}}function Ze(se){X=se.home,H=se.index,H<o&&(Ie.copy(se.start),_()),Ie.copy(se.position),{phase:N,elapsed:q,age:K,record:he,horizontal:be,vertical:ee,vx:ie,vy:y}=se,j=!1,I.setAttribute("data-swing",""),Ne(0,!1)}return{save:Ee,resume:Ze,state:()=>({phase:N,index:H,total:o,elapsed:q,best:ae}),update:Ne,dispose(){R.abort(),me(),C.remove(),i.removeFromParent();for(const se of[a,c,l,u,f,h,m,x,M,P.geometry])se.dispose()}}}const on="#613925",zi="#ac6739",gr="#356564",Ms="#efc58b",Ri="#84786c",is="#ffebc4",Or="#4d4745",Lh="#b54f32",mm=["",on,zi,gr,Ms,Ri,is,Or,Lh];function Na(...s){return[new xt,...s.map((e,t)=>{const n=new xt(mm[t+1]),i=new xt(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const nf={cottage:Na(on,zi,gr,Ms,Ri,is,Or,Lh),brick:Na("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:Na("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:Na("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:Na("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},tw=new Js,{sin:_i,cos:Br,atan2:wl,hypot:c0}=Math,Nr=wl(1.84,2.7),bs=.72,zo=.35,Bi=s=>.86*(1-s*s/25),gm=.712,Lo=1.968,Ih=new WeakMap;function nw(s,e,t){const n=Ih.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*_i(n.age*11)+.07*_i(n.age*19);else if(!n.phase)return;const o=_i(s.rotation.y),a=Br(s.rotation.y),c=i*a-r*o,l=i*o+r*a-Lo,u=c*c+l*l,f=e.y-s.position.y,h=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);h&&!n.phase&&(n.swing=l<0?-1:1),n.open=h;const m=oi.clamp(n.phase+t*(h?4:-2.1),0,1);if(n.phase===m)return;n.phase=m;const x=n.swing*Math.PI*.5*m*m*(3-2*m);return n.leaves[0].rotation.y=x,n.leaves[1].rotation.y=-x,!0}function iw(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??zo,u=l+o+.13;function f(g,p){const E=Math.max(0,g),b=Math.max(0,p);return E===0&&b===0||E*E+b*b<n*n}if(s==="tower"){if(l>9.42)return!1;const g=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(g+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,Bi(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const g=Math.max(0,Bi(t));return u<g-.39?!1:r!==void 0&&l<g-.06&&u>g-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(bs-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const h=i&&Ih.get(i);if(!h||l>=2.55)return!1;const m=h.leaves[0].rotation.y,x=gm-a,M=t-Lo;return f(Math.abs(x*Br(m)-M*_i(m)-.354)-.35,Math.abs(x*_i(m)+M*Br(m))-.061)}function sw(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,Bi(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return zo;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(zo+n)*(3.14-t)/.98-n}}function xm(s,e="cottage",t,n=new Xn({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(nf,e)?nf[e]:nf.cottage;return WM(n,e,t,i),n}function rw(s,e,t){const n=s.children.find(i=>i instanceof lt&&i.geometry.hasAttribute("finishStyle"));n instanceof lt&&n.material instanceof Xn&&xm(s.name,e,t,n.material)}function ow(s,e,t,n,i=0,r=0){const o=new et;o.name=s;const a=e||Lh,c=xm(s,t,n);s==="house"&&(c.shadowSide=Ss);const l=new Xn({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],h=[],m=[],x=new O,M=new xt,g=new O,p=new os;function E(N,F,H,q,X,K=1,j=1,ae=1,he=0,de=0,Ie=1,Be=!1){M.set(F).multiplyScalar(Ie);const ue=N.attributes.position,be=s==="bridge"&&F===e,ee=Be?4:[on,zi,gr,Ms].includes(F)||be?3:F===is?2:F===Ri||F===Or?1:F==="#98472d"?5:0,ie=be||Be&&e?0:Math.max(0,mm.indexOf(F)),y=K>=j&&K>=ae?0:j>=ae?1:2,ze=N instanceof Wi?N.parameters:void 0,L=ze?Math.PI*(ze.radiusTop+ze.radiusBottom):0;p.set(0,de,he,"YZX");const Xe=new As().setFromEuler(p);for(let me=0;me<(N.index?.count??ue.count);me++){const _=N.index?.getX(me)??me;x.fromBufferAttribute(ue,_),x.set(x.x*K,x.y*j,x.z*ae),g.fromBufferAttribute(N.attributes.normal,_);const V=ee===3&&!ze;if(V){const Ne=g.x?0:g.y?1:2,Ee=Ne===y?(y+1)%3:y,Ze=x.getComponent(Ee),se=x.getComponent(3-Ne-Ee);h.push(Ze+H*.71+X,se+q*.37+H-X*.23,0)}const xe=Be&&he&&g.y;if(x.applyQuaternion(Xe),!V)if(ze&&Math.abs(g.y)<.9999)h.push(N.attributes.uv.getX(_),x.y+q,L);else if(xe){const Ne=Math.abs(x.x+H)*Br(Nr)+(4.9-x.y-q)*_i(Nr);h.push(x.z+X,-Ne*.325/.34,0)}else{g.applyQuaternion(Xe);const Ne=Math.abs(g.y)>.65,Ee=Ne||Math.abs(g.z)>Math.abs(g.x)?x.x+H:x.z+X;h.push(Ee,Ne?x.z+X:x.y+q,0)}m.push(ee,ie),u.push(x.x+H,x.y+q,x.z+X);let ce=1;if(s==="house"){const Ne=x.y+q;if(ee===2&&(ce-=.2*Math.max(0,1-Math.abs(Ne-2.91)*1.7)),Ne<=.38&&ee>0&&ee<4){const Ee=Math.max(Math.abs(x.x+H)/2.57,Math.abs(x.z+X)/1.98);ce-=.23*Math.min(1,Math.max(0,Ee-.5)*2)}}f.push(M.r*ce,M.g*ce,M.b*ce)}}function b(N,F,H,q,X,K,j,ae=0,he=0,de=1,Ie=!1){E(tw,N,F,H,q,X,K,j,ae,he,de,Ie)}function v(N,F=c){const H=new an;H.setAttribute("position",new Kt(u,3)),H.setAttribute("color",new Kt(f,3)),F===c&&(H.setAttribute("finishUv",new Kt(h,3)),H.setAttribute("finishStyle",new Kt(m,2))),H.computeVertexNormals(),H.computeBoundingBox();const q=new lt(H,F);return H.boundingBox.getCenter(q.position),H.center(),q.name=N,q.castShadow=q.receiveShadow=F===c,o.add(q),u.length=f.length=0,h.length=m.length=0,q}if(s==="bridge"){const N=Math.max(.32,i+.22);for(const F of[-5,5])b(Ri,0,.025-N/2,F,2.96,N,.78);v("Stone abutments");for(const F of[-1.13,1.13])for(let H=-5;H<5;H++){const q=Bi(H+1)-Bi(H);b(on,F,Bi(H+.5)-.18,H+.5,c0(1,q)+.04,.34,.23,wl(q,1),-Math.PI/2)}v("Arched supports");for(let F=0;F<4;F++){for(let H=0;H<8;H++){const q=-5+(F*8+H+.5)*10/32;b(e||zi,0,Bi(q)+.05,q,.304,.12,2.72,wl(-1.72*q,25),-Math.PI/2,.95+.11*_i(H*8))}v("Deck "+(F+1))}for(const F of[-1.22,1.22]){for(let H=-5;H<=5;H+=2){if(b(on,F,Bi(H)+.51,H,.15,1.18,.15),b(Ms,F,Bi(H)+1.1,H,.2,.07,.2),H===5)continue;const q=Bi(H+2)-Bi(H);for(const X of[.47,.96])b(zi,F,Bi(H)+q*.5+X,H+1,c0(2,q),.1,.12,wl(q,2),-Math.PI/2)}v("Handrail")}return o}if(s==="tower"){let N=function(H,q,X,K,j,ae=!1){E(new Wi(Math.max(.01,K),X,j,16,1,!1,Math.PI),H,0,q,0,1,1,1,0,0,1,ae)};const F=Math.max(1,i+.95);N(Ri,.7-F/2,2.45,2.12,F),N(Or,.7,2.16,2.16,.18),v("Stone footing"),N(is,2.05,2.05,1.85,2.6),b(on,0,1.25,2,.99,2.2,.24),b(gr,0,1.19,2.14,.8,2,.07),b(Ri,0,.17-F/2,2.28,1.3,F,.65),v("Gate"),N(Ri,3.32,1.98,1.98,.23),N(is,4.58,1.85,1.8,2.4),N(on,5.76,1.9,2.25,.42),v("Keep");for(let H=0;H<8;H++){const q=H*Math.PI/4;b(on,1.82*_i(q),4.65,1.82*Br(q),.62,1.36,.15,0,q)}v("Window recesses");for(let H=0;H<8;H++){const q=H*Math.PI/4;b(Ms,1.91*_i(q),4.65,1.91*Br(q),.36,1.11,.04,0,q)}v("Lanterns",l);for(let H=0;H<7;H++)N(a,6+H*.42,2.51-H*.34,1.98-H*.34,.48,!0);return N(Ms,9,.15,.01,.8),v("Spire"),o}const P=Math.max(i,r,.15)+.35;b(Ri,0,(.29-P)/2,0,5.52,P+.29,4.3);for(let N=0;N<3;N++){const F=(N+1)*(zo+r)/3-r;b(Ri,0,(F-P)/2,2.975-N*.33,1.9,P+F,.34)}v("Stone footing");for(let N=0;N<16;N++){const F=(7*N%13-6)*.24;for(const[H,q]of[[-2.625,F],[F,2.625]])b(zi,(H+q)/2,zo-.035,(N-7.5)*.27,q-H-.004,.07,.266,0,0,.84+.12*_i(N*9+H))}v("Floorboards");for(const N of[-1,1]){let F=function(X,K,j,ae){b(is,(X+K)/2,(ae+j)/2,N*1.98,K-X,ae-j,.24)};const H=N>0?[[-2.7,-bs],[bs,2.7]]:[[-2.7,2.7]];for(const[X,K]of H)F(X,K,zo,1.15),F(X,K,2.23,2.92);for(const[X,K]of[[-2.7,-2.18],[-1.18,-bs],[bs,1.18],[2.18,2.7]])F(X,K,1.15,2.23);N>0?F(-bs,bs,2.55,2.92):F(-bs,bs,1.15,2.23);const q=N*2.56;b(is,q,.75,0,.28,.8,3.72),b(is,q,2.575,0,.28,.69,3.72),b(is,q,1.69,-1.055,.28,1.08,1.61),b(is,q,1.69,1.305,.28,1.08,1.11)}const S=new Ul;S.moveTo(-2.7,0),S.lineTo(2.7,0),S.lineTo(0,1.84),S.closePath(),E(new ic(S,{depth:4.2,bevelEnabled:!1}),is,0,2.91,-2.1),v("Lime plaster"),b(zi,0,2.895,0,5.24,.08,4.04);for(const N of[-1,1]){for(const F of[-2.65,-.79,.79,2.65])b(on,F,1.64,N*2.12,.14,2.64,.14);for(const F of[.36,2.88]){if(N>0&&F<1)for(const H of[-1,1])b(on,H*1.77,F,2.12,2.1,.18,.17);else b(on,0,F,N*2.12,5.65,.18,.17);b(on,N*2.68,F,0,.16,.18,4.3)}b(on,N*1.39,3.44,2.13,1.56,.13,.13,-N*.72),b(on,N*.56,3.56,2.13,.11,1.35,.14)}for(const N of[-1.78,-.64,.64,1.78])b(on,0,2.8,N,5.18,.15,.15);v("Oak frame"),b(on,0,2.63,2.04,1.78,.16,.39);for(const N of[-1,1])b(on,N*.79,1.45,1.965,.14,2.2,.3);b(zi,0,2.72,2.42,1.82,.11,.83),b(on,0,2.68,2.81,1.9,.13,.08),b(zi,0,.36,2.025,1.45,.025,.44),v("Lintel and threshold");const T=[],I=bs/5;for(const N of[-1,1]){const F=N*gm;for(let q=0;q<5;q++)b(gr,N*(q+.5)*I,1.45,Lo,I,2.2,.07,0,0,.88+.05*q);for(const q of[-1,1]){const X=Lo+.045*q;for(const K of[.49,1.2,2.39])b(gr,N*.358,K,X,.69,.095,.028);for(const K of[.053,.66])b(gr,N*K,1.45,X,.066,2.16,.024);for(const K of[.61,2.28]){b(Or,N*.48,K,X+q*.02,.44,.045,.025);for(const j of[.29,.59])b(Ms,N*j,K,X+q*.037,.023,.023,.012)}b(Or,N*.114,1.376,X,.074,.21,.026),b(Ms,N*.114,1.4,X+q*.045,.065,.065,.073)}const H=v("Painted door");H.geometry.translate(H.position.x-F,H.position.y,H.position.z-Lo),H.position.set(F,0,Lo),T.push(H)}for(const N of[-2.12,-.88])for(const F of[-1.78,-1.31])b(on,N,.704,F,.083,.73,.083);b(on,-1.5,.98,-1.54,1.36,.14,.54),b(zi,-1.5,1.087,-1.54,1.47,.08,.65),b("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let N=0;N<4;N++)b(N%2?"#638e89":"#a76a39",-1.54+N*.059,1.137,-1.55+.035*_i(N*2),.115,.003,.056,0,N*.76);for(const N of[-.24,.24])b(Ms,-1.45+N,1.15,-1.51,.04,.04,.38,0,.09);for(let N=0;N<3;N++){const F=1.13+N*.065;b(["#4a725d","#96422a","#415677"][N],-1.97,F+.033,-1.57,.269,.065,.35,0,.12*N),b("#fee4a3",-1.97,F+.033,-1.57,.262,.044,.358,0,.12*N)}b(Ri,1.6,.405,-1.51,1.24,.11,.69),b("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const N of[1.1,2.1])b(Ri,N,.79,-1.54,.21,.71,.59);b(Ri,1.6,1.22,-1.54,1.22,.21,.6),b(on,1.6,1.38,-1.51,1.24,.105,.7);for(const N of[-1,1])b(on,1.6,.56,-1.48,.76,.1,.12,.12*N,.38*N);b("#98472d",0,.358,-.08,2.16,.013,1.78);for(const N of[-1,1]){b("#ecc389",0,.366,-.08+.79*N,2.04,.003,.038),b("#ecc389",.995*N,.366,-.08,.038,.003,1.56);for(let F=0;F<15;F++)b("#ddad7a",-.98+F*.14,.357,-.08+.922*N,.048,.009,.076);for(let F=-3;F<=3;F++)b("#e69957",F*.247,.366,-.08+.58*N,.11,.003,.11,0,.785)}for(let N=0;N<3;N++){const F=.62-.17*N;b(["#ebba70","#69423b","#317674"][N],0,.367+N*.002,-.08,F,.002,F,0,.785)}v("Map table, kilim and fireplace");const C=new Dl(1,1,6);for(let N=0;N<5;N++){const F=.19+Math.sin((N+1)*.51)*.27;E(C,N%2?"#ffac36":"#ffce59",1.34+N*.13,.57+F/2,-1.53,.099,F,.123,.2*_i(N))}const R=v("Glowing coals",l);R.geometry.translate(0,R.position.y-.57,0),R.position.y=.57,Ih.set(o,{leaves:T,phase:0,swing:1,open:!1,hearth:R,age:0});function z(N){function F(H,q,X){function K(j,ae,he,de,Ie,Be,ue){H?b(j,q*(2.56+de),he,X+ae,ue,Be,Ie):b(j,X+ae,he,q*(1.98+de),Ie,Be,ue)}if(N){K("#aed6ce",0,1.69,0,.93,1,.018);return}for(const j of[-1,1]){K(on,j*.49,1.69,0,.075,1.13,.34),K(on,0,1.69+j*.525,0,1.08,.08,.34),K(gr,j*.675,1.69,.2,.29,1.05,.08);for(const ae of[1.38,2])K(on,j*.675,ae,.26,.295,.055,.04)}K(zi,0,1.1,.05,1.16,.1,.46),K(on,0,1.69,0,.055,1,.09),K(on,0,1.69,0,.94,.055,.09)}for(const H of[-1,1]){F(!0,H,.25);for(const q of[-1.68,1.68])F(!1,H,q)}}z(!1),b(on,0,3.56,2.16,.96,.9,.16),v("Shutters"),z(!0),v("Glazing",new Xn({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const N of[-.2,.2])for(const F of[-.19,.19])b(Ms,N,3.56+F,2.25,.35,.33,.04);v("Hearth light",l);for(const N of[-1,1]){b(on,N*1.54,3.7,0,3.8,.16,5.04,-N*Nr);for(const F of[-2.54,2.54])b(zi,N*1.54,3.7,F,3.88,.19,.1,-N*Nr)}v("Rafters");for(const N of[-1,1]){for(let F=0;F<11;F++){const H=(10.5-F)*.34,q=F%2*.5;for(let X=0;X<16+q;X++){const K=Math.max(0,X-q)*.314,j=Math.min(16,X+1-q)*.314,ae=(K+j)*.5-2.512;b(a,N*H*Br(Nr),4.9-H*_i(Nr),ae,.4,.085,j-K-.004,-N*(Nr+.075),0,1+.17*_i(F*7.8+X*32.5+N),!0)}}v("Clay shingles")}return b(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),b(Ri,1.68,4.31,-.82,.56,1.97,.53),b(Or,1.68,5.25,-.82,.7,.14,.69),b(on,1.68,5.33,-.82,.43,.04,.41),v("Ridge and chimney"),o}function aw(s,e,t,n,i,r){return{update(o){},dispose(){}}}function cw(s){return{update(e,t=!1){},dispose(){}}}function lw(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new O,nearest:1/0})),i=new O,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function h(m,x,M,g){m.lerpVectors(x,M,(g-x.y)/(M.y-x.y))}return s.traverseVisible(m=>{if(!f||!(m instanceof lt)||m instanceof Xi||m instanceof nc)return;const x=m.geometry,M=x.getAttribute("position");if(!M)return;const g=x.index,p=x.drawRange.start,E=Math.min(g?.count??M.count,p+x.drawRange.count),b=3*Math.max(1,Math.ceil((E-p)/(3*Math.min(f,768))));function v(P,S){P.fromBufferAttribute(M,g?g.getX(S):S).applyMatrix4(m.matrixWorld)}for(let P=p;P+2<E&&f>0;P+=b){f--,v(i,P),v(r,P+1),v(o,P+2);const S=Math.min(i.y,r.y,o.y),T=Math.max(i.y,r.y,o.y);for(let I=0;I<n.length;I++){const C=n[I],R=e.min.y+u*(I+.45)/n.length;if(!(R>=S&&R<T)||(i.y>R==r.y>R?(h(a,i,o,R),h(c,r,o,R)):(h(a,i,r,R),i.y>R==o.y>R?h(c,r,o,R):h(c,i,o,R)),a.distanceToSquared(c)<4e-4))continue;const z=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(z)&&(z<C.nearest&&(C.nearest=z,C.target.copy(l)),C.lines.length<48&&C.lines.push(a.clone(),c.clone()))}}}),n.filter(m=>m.lines.length)}function l0(s,e,t=()=>0,n=[],i=!0){const r=new et;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new tt},u={value:0},f={value:0},h=new AbortController,m={};function x(ge){typeof ge?.call=="boolean"&&(m.call=ge.call),typeof ge?.micMuted=="boolean"&&(m.micMuted=ge.micMuted),typeof ge?.speaking=="boolean"&&(m.speaking=ge.speaking)}x(window.__summerHints),window.addEventListener("summer:settings",ge=>{x(ge.detail)},{signal:h.signal});const M=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,g=new lt(new Xr(1,40,26),new Hn({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:M,fragmentShader:`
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
    `})),p=new lt(new Zs(2,2),new Hn({uniforms:{t:o,work:c,voice:f},vertexShader:M,transparent:!0,depthWrite:!1,blending:qa,fragmentShader:`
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
    `}));r.add(g,p),s.add(r);const E=new an,b=new vn(new Float32Array(1024*3),3),v=new vn(new Float32Array(1024),1),P=new vn(new Float32Array(1024),1);E.setAttribute("opacityScale",P),E.setAttribute("position",b),E.setAttribute("power",v);const S=new xh(E,new Hn({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));S.name="Summer • stardust",S.visible=!1,S.frustumCulled=!1,S.renderOrder=2,s.add(S);const T=new gh(new an,new Il({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));T.name="Summer • survey",T.renderOrder=1,T.visible=!1,T.frustumCulled=!1,s.add(T);const I=new vn(new Float32Array(6*488),3);T.geometry.setAttribute("position",I);let C=0,R=0;function z(ge,ke,st=1){C>=v.count||st<=0||ke<=.001||(b.setXYZ(C,ge.x,ge.y,ge.z),v.setX(C,ke),P.setX(C++,st))}function N(ge,ke){R>=I.count||(I.setXYZ(R++,ge.x,ge.y,ge.z),I.setXYZ(R++,ke.x,ke.y,ke.z))}const{clamp:F,smoothstep:H,damp:q}=oi,X=new O,K=new O,j=new O,ae=new O,he=new O,de=new O,Ie=new O,Be=new O,ue=new O,be=ge=>Math.max(-.75,t(ge.x,ge.z));let ee=!1,ie=Number(i),y=0,ze=0,L=0,Xe=0,me=0,_=0,V=0,xe=0,ce=-10,Ne=0,Ee=!1,Ze=!1;const se=new O,U=new O,D=new O,Z=new O,pe=new bt,Ce=new bt;let Me=-1/0;const qe=new O,Ye=new O;let fe=!1,We=0;const $=[];let _e=[];const W=Array.from({length:28},()=>({at:new O,time:-1/0}));let J=-1,le=!1,De=0,He=6,$e=0,Y=!1,Oe=0,ve=-10;const Te=new O,je=new As;let Je=!1;function ft(){if(Je)return!1;Je=!0;try{const ge="summer-world-first-flight";if(localStorage.getItem(ge))return!1;localStorage.setItem(ge,"1")}catch{}return!0}const _t=[];let Bt=0,Ct=0,St=0;const Wt=new Map;let qi=0,cs=0,In;const Yi=new WeakMap,ai=[];let ji=!1,Dn;window.addEventListener("summer:locomotion",ge=>{ji=!!ge.detail?.riding},{signal:h.signal});const cn=new Vr,Un=new O,Sn=new O;let tn=!0;const Zn=()=>{tn=!0};s.addEventListener("childadded",Zn),s.addEventListener("childremoved",Zn),window.addEventListener("summer:terrain-ready",Zn,{signal:h.signal});function Fn(){if(tn){tn=!1,ai.length=0,Dn=void 0;for(const ge of n)ai.push(ge);for(const ge of s.children){if(ge.userData.summerPart==="boat"&&ge.name==="Rowboat"&&(Dn=ge),!ge.visible||typeof ge.userData.summerLevelId!="string")continue;let ke=Yi.get(ge);ke||(ke=new Bn().setFromObject(ge).expandByScalar(.42),Yi.set(ge,ke)),ke.isEmpty()||ai.push(ke)}}}function Li(ge){for(const ke of ai){if(!ke.containsPoint(ge))continue;const{min:st,max:at}=ke,dt=ge.x-st.x<at.x-ge.x?st.x-.35:at.x+.35,Mt=ge.z-st.z<at.z-ge.z?st.z-.35:at.z+.35;Math.abs(ge.x-dt)<Math.abs(ge.z-Mt)?ge.x=dt:ge.z=Mt}ge.y=Math.max(ge.y,be(ge)+.78)}function En(ge){Li(ge);const ke=r.position;cn.direction.subVectors(ge,ke).setY(0);const st=cn.direction.length();if(st<.001)return;cn.direction.divideScalar(st),cn.origin.copy(ke);let at=st;for(const dt of ai){if(dt.min.x>ke.x+14||dt.max.x<ke.x-14||dt.min.z>ke.z+14||dt.max.z<ke.z-14)continue;cn.origin.y=dt.max.y-.01;const Mt=dt.containsPoint(cn.origin);if(!Mt&&!cn.intersectBox(dt,Un))continue;const wt=Mt?0:cn.origin.distanceTo(Un);wt>st||wt>14||Mt&&ke.y<dt.max.y||(ge.y=Math.max(ge.y,dt.max.y+.85),ke.y<dt.max.y+.1&&(at=Math.min(at,Math.max(0,wt-.4))))}at<st&&(ge.x=ke.x+cn.direction.x*at,ge.z=ke.z+cn.direction.z*at)}function $i(){cn.origin.copy(Sn),cn.direction.subVectors(r.position,Sn);let ge=cn.direction.length();if(!(ge<1e-6)){cn.direction.divideScalar(ge);for(const ke of ai){if(ke.min.x>Sn.x+ge||ke.max.x<Sn.x-ge||ke.min.z>Sn.z+ge||ke.max.z<Sn.z-ge||ke.containsPoint(Sn)||!cn.intersectBox(ke,Un))continue;const st=Un.distanceTo(Sn);if(!(st>ge)){ge=Math.max(0,st-.015),cn.at(ge,r.position);for(const at of["x","y","z"])Math.min(Math.abs(Un[at]-ke.min[at]),Math.abs(Un[at]-ke.max[at]))<.001&&(K[at]=0)}}}}function Ls(){e.getWorldDirection(de).setY(0).normalize(),Be.set(-de.z,0,de.x),X.copy(e.position).addScaledVector(de,5).addScaledVector(Be,1.7),X.y=F(e.position.y-.37,be(X)+1.25,be(X)+2.8),Fn(),Li(X),r.position.copy(X),U.copy(X),de.subVectors(e.position,X),y=Math.atan2(de.x,de.z),ee=!0}function B(ge,ke){ee||Ls(),Xe=0,Bt=0,Ct=0,$.length=0,j.copy(ge),ke?ae.copy(ke).multiplyScalar(.5).clampScalar(.25,20):(ae.set(1.6,1,1.6),j.y+=ae.y),Ie.subVectors(e.position,j).setY(0),Ie.length()<.3&&Ie.set(1,0,0),Ie.normalize(),Be.set(-Ie.z,0,Ie.x);const st=Be.dot(de.subVectors(r.position,j))>=0?1:-1,at=Math.min(12,Math.max(ae.x,ae.z))+1.4;X.copy(j).addScaledVector(Ie,.88*at).addScaledVector(Be,.47*st*at),X.y=Math.max(be(X),j.y-ae.y)+1.1+Math.min(ae.y*.6,1.5),Fn(),Li(X);const dt=X.distanceTo(r.position);le=dt>4&&Wt.size===0&&ft(),fe=dt>3&&Wt.size===0,We=0,le?(e.getWorldDirection(Z),ue.copy(e.position).addScaledVector(Z,4.2),ue.y=Math.max(ue.y-.2,be(ue)+1.25),Li(ue)):fe&&(ue.lerpVectors(r.position,X,.52).addScaledVector(Be,st*Math.min(dt*.15,2.4)),ue.y=Math.max(be(ue)+1.6,ue.y+Math.min(2.9,.32*dt)))}function re(ge,ke){se.copy(ge),xe=St+1.7}function we(){xe=0}function Ae(ge){ee||Ls(),!Ee&&(X.copy(ge),Fn(),Li(X),U.copy(X),Ne=St+2)}function oe(ge,ke){const st=e.position;if(ji&&Dn?.visible){const wt=Dn.rotation.y;return X.copy(Dn.position),X.x+=1.31*Math.cos(wt)-.85*Math.sin(wt),X.z-=1.31*Math.sin(wt)+.85*Math.cos(wt),X.y+=1.52+.065*Math.sin(1.6*ge),6}const at=ke&&!Ze&&st.distanceToSquared(U)>625;if(Ze=ke,(St>=Ne||at)&&(Ne=St+.3,D.subVectors(st,U),at||Math.abs(D.y)<1.65&&D.setY(0).lengthSq()<1.12)){e.getWorldDirection(Z).setY(0).normalize();const wt=Z.z*D.x-Z.x*D.z>0?1:-1;Be.set(-Z.z,0,Z.x),U.copy(st).addScaledVector(Z,at?6:.9).addScaledVector(Be,wt*(at?1.6:1.5)),U.y=F(st.y-.37,be(U)+1.25,be(U)+2.8),Li(U),Ne=St+1.3}const dt=.54-.4*Math.max(V,Oe);X.copy(U),X.x+=dt*(.52*Math.sin(.62*ge)+.18*Math.cos(1.22*ge)),X.z+=dt*.4*Math.sin(.88*ge),X.y+=.1*Math.sin(ge*1.6)+.11*V;const Mt=2.4+1.35*V;return oi.lerp(Mt,5.4,H(X.distanceTo(r.position),1.8,8))}function Qe(ge){ge.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const ke=new O;let st,at=1/0;return ge.traverseVisible(dt=>{if(!(dt instanceof lt)||dt instanceof Xi||dt instanceof nc)return;const Mt=dt.geometry;if(!Mt.attributes.position||!Mt.drawRange.count)return;Mt.boundingSphere||Mt.computeBoundingSphere();const wt=Mt.boundingSphere;if(!wt)return;ke.copy(wt.center).applyMatrix4(dt.matrixWorld);const Zt=ke.distanceTo(e.position),_n=wt.radius*dt.matrixWorld.getMaxScaleOnAxis();if(Zt>80||_n<.01*Zt||_n>Math.min(12,.72*Zt)||(ke.project(e),Math.abs(ke.x)>1||Math.abs(ke.y)>1||Math.abs(ke.z)>1))return;const Ii=ke.x**2+ke.y**2+.005*Zt;Ii<at&&(st=dt,at=Ii)}),st}function ot(ge){if(!(!ge||ge===r||ge===T||ge===S)){if(ge.userData.summerPart==="game"){const ke=Qe(ge);if(!ke)return;ge=ke}Yi.delete(ge),Zn(),Wt.set(ge.userData.summerLevelId??ge.uuid,ge),cs=Math.min(.16,3/Wt.size)}}function rt(ge){for(let ke=ge;ke;ke=ke.parent){if(!ke.visible)return!1;if(ke===s)return!0}return!1}function ht(){const ge=In?j:r.position;let ke=1/0,st="";for(const[Mt,wt]of Wt){if(!rt(wt)){Wt.delete(Mt);continue}const Zt=wt.getWorldPosition(he).distanceToSquared(ge);if(!Number.isFinite(Zt)){Wt.delete(Mt);continue}if(Zt<ke&&(ke=Zt,st=Mt),Wt.size>240)break}const at=Wt.get(st);if(!at)return;Wt.delete(st),at.updateWorldMatrix(!0,!0);const dt=new Bn().setFromObject(at);if(!(dt.isEmpty()||!Number.isFinite(dt.getSize(he).lengthSq()))){In=at,pe.copy(at.matrixWorld),xe=0,B(dt.getCenter(he),dt.getSize(new O)),_e=Wt.size?[]:lw(at,dt,e.position);for(const Mt of _e)$.push(Mt.target);if(!$.length){const wt=new Vr(e.position,new O().subVectors(j,e.position).normalize()).intersectBox(dt,new O);$.push(wt??j.clone())}Me=St,me=Math.max(1.45,.15*$.length+.66)+F(r.position.distanceTo(X)*.035,0,.82),le&&(me+=.86),Wt.size&&(X.copy(j),X.y+=ae.y+1.7),Wt.size?Ft():Bt=le?.64:Math.min(.34,r.position.distanceTo(X)*.04)}}const vt=new O;function Et(ge){if(ge.updateWorldMatrix(!0,!1),!ge.matrixWorld.equals(pe)&&!(Math.abs(pe.determinant())<1e-9||!Number.isFinite(ge.matrixWorld.determinant()))){Ce.copy(pe).invert().premultiply(ge.matrixWorld),pe.copy(ge.matrixWorld),vt.copy(j),j.applyMatrix4(Ce),qe.subVectors(j,vt),X.add(qe),ue.add(qe);for(const ke of _e)for(const st of ke.lines)st.applyMatrix4(Ce);for(const ke of $)ke.applyMatrix4(Ce);for(const ke of _t)ke.sent>=Me&&ke.goal.applyMatrix4(Ce)}}const Fe=new O,Ut=new O;function Xt(ge,ke){return ge.copy(ke).addScaledVector(de.subVectors(e.position,ke).normalize(),.018)}function yn(){const ge=Xe/Math.max(.1,me-.28);for(let ke=0;ke<_e.length;ke++){const st=_e[ke],at=(ge-.58*ke/_e.length)/.38;if(at<0||at>=1)continue;const dt=H(at,0,.45),Mt=H(at,.55,1),wt=Math.sin(Math.PI*at);for(let Zt=0;Zt<st.lines.length;Zt+=2){const _n=st.lines[Zt],Ii=st.lines[Zt+1];Xt(Fe,_n),Xt(Ut,Ii),he.lerpVectors(Fe,Ut,dt),N(Fe.lerp(Ut,Mt),he),Zt%4===0&&z(he,.52,wt)}z(Xt(he,st.target),1.1,wt)}Xe>=Bt&&!Wt.size&&Xe+.32<me&&Ft()}function dn(ge){if(ge&&(J<0||St-W[J].time>.018)&&(J=(J+1)%W.length,W[J].at.copy(r.position),W[J].time=St),J<0)return;let ke;for(let st=0;st<W.length;st++){const at=W[(J+W.length-st)%W.length],dt=1-(St-at.time)/.42;if(dt<=0)break;ke&&ke.distanceToSquared(at.at)>.001&&(dt>.5&&N(at.at,ke),z(at.at,.24+.58*dt,dt*dt*.85)),ke=at.at}}function Ft(){const ge=$[Ct%$.length]??j;_t.length>=16&&_t.shift(),_t.push({goal:ge.clone(),sent:St}),Ct++,Bt=Xe+(Ct<$.length?.16:.36)}function yt(){for(;_t.length&&St-_t[0].sent>1.25;)_t.shift();for(const{goal:ge,sent:ke}of _t){const st=St-ke,at=Math.min(1,st/.35),dt=F((st-.35*.55)/(.35*1.2),0,1);if(dt<1){const wt=F(r.position.distanceTo(ge)*.28,.25,9);for(let Zt=0;Zt<=18;Zt++){const _n=dt+(at-dt)*Zt/18;he.lerpVectors(r.position,ge,_n),he.y+=2*wt*_n*(1-_n),Zt&&N(Fe,he),Fe.copy(he),z(he,(.22+.61*(Zt/18)**5)*(1-dt),.7)}}const Mt=(st-.28)/.9;if(!(Mt<=0||Mt>=1)){z(ge,2.8*(1-Mt),1-H(Mt,.18,.8));for(let wt=0;wt<12;wt++){const Zt=(.2+.75*Mt)*(.6+.18*Math.sin(wt*13));he.copy(ge),he.x+=Zt*Math.sin(2.4*wt),he.z+=Zt*Math.cos(2.4*wt),he.y+=Zt*(.55+Math.sin(3.8*wt))-Mt*Mt*.35,z(he,.45,1-Mt)}}}}const nn=ge=>Math.atan2(Math.sin(ge),Math.cos(ge));let kt=-10;window.addEventListener("summer:walk",ge=>{const ke=ge.detail;if(ke?.code!=="MouseLeft"||!ke.down||!ee||!r.visible||Ee||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(Z),D.subVectors(r.position,e.position);const st=Z.dot(D);st>0&&st<14&&D.lengthSq()-st*st<.31**2&&(kt=ve=St)},{signal:h.signal});function jn(ge,ke,st){if(st&&!ie){Wt.clear();return}if(ee||Ls(),ke=F(ke,0,.05),Xe+=ke,St+=ke,st){Wt.clear(),ie=Math.max(0,ie-5*ke),r.scale.setScalar(.225*ie),r.visible=ie>0,T.visible=S.visible=!1,Ee&&U.copy(r.position),In=void 0,Ee=fe=!1,me=c.value=0,ce=-10,_t.length=0,K.setScalar(0);for(const Ht of W)Ht.time=-1/0;return}if(In&&!rt(In)){In=void 0,me=0,$.length=0,_e.length=0,_t.length=0,c.value=0;for(const Ht of W)Ht.time=-1/0;ce=-10,Ee=fe=!1,U.copy(r.position)}for(let Ht=0;Ht<4&&Wt.size&&St>=qi;Ht++)ht(),qi=Math.max(qi,St-ke)+cs;const at=Xe<me;at&&In&&Et(In);const dt=!!m.call&&!!m.speaking,Mt=!!m.call&&!m.micMuted;V=q(V,dt||Mt?1:0,4,ke),e.getWorldDirection(Z),D.subVectors(r.position,e.position);const wt=D.length(),Zt=!at&&wt<14&&Z.dot(D)>.974*wt;Zt&&!Y&&St-ve>3&&(ve=St),Y=Zt,Oe=q(Oe,Zt?1:0,7,ke),u.value=1-H(St-ve,.08,1.16),f.value=q(f.value,dt?(.3+.5*Math.abs(Math.sin(ge*9.1)*Math.sin(ge*2.7+1)))*(.6+.4*Math.abs(Math.sin(ge*.9))):0,15,ke),c.value=q(c.value,at?1:0,6,ke),Ee&&!at&&(ce=St,Ye.copy(r.position),U.copy(X).addScaledVector(Be,X.dot(Be)>j.dot(Be)?.78:-.78),U.y=F(U.y,be(U)+1.21,be(U)+2.76),Ne=St+2.2,In=void 0,fe=!1),Ee=at,ie=Math.min(1,ie+ke*4),r.visible=!0;const _n=St-ce,Ii=_n<.64?Math.sin(_n*Math.PI/.32)*Math.exp(-3*_n):0,xn=St-kt,na=!at&&xn<.52?Math.sin(xn*Math.PI/.52):0;Fn();let Qs=at?le?3.65:5.8:oe(ge,Mt||dt);if(he.copy(X),fe&&(We+=ke,r.position.distanceTo(ue)<.72||We>(le?.78:.34)?fe=!1:(he.copy(ue),Qs=le?4.2:7)),at&&!fe&&!Wt.size){const Ht=Math.max(ae.x,ae.z);Ht>7?(he.set(j.x+Math.cos(Xe*1.5)*Ht*.5,0,j.z+Math.sin(Xe*1.5)*Ht*.5),he.y=Math.max(be(he)+3.2+Ht*.07,j.y+ae.y+.78)):(he.addScaledVector(Be,Math.min(1,Ht*.35)*Math.sin(Xe*1.5)),he.y+=.18*Math.sin(Xe*2.6))}if(he.y+=.055*Math.sin(ge*1.45)+.02*Math.sin(ge*2.7)+.28*Ii+.42*na,Sn.copy(r.position),En(he),K.multiplyScalar(1-2*Qs*ke).addScaledVector(de.subVectors(he,r.position),Qs*Qs*ke),r.position.addScaledVector(K,ke),r.position.y=Math.max(r.position.y,be(r.position)+.78),de.subVectors(r.position,e.position),Math.abs(de.y)<.7){const Ht=de.setY(0).length();Ht<.66&&(Ht<.001&&de.set(1,0,0),de.normalize(),r.position.addScaledVector(de,.66-Ht),K.addScaledVector(de,-Math.min(0,K.dot(de))))}$i();const Er=K.length();de.subVectors(at?j:St<xe?se:e.position,r.position),Zt||at||dt||Mt||wt>8||Er>1.5?De=0:St>He&&(De=Math.sin(ge*1.9)>0?.88:-.91,$e=St+1.6+.4*Math.sin(ge),He=St+7+2*Math.sin(.6*ge));const cc=Math.atan2(de.x,de.z)+De*(1-H(St-$e,-.4,0)),kn=cc+nn(Math.atan2(K.x,K.z)-cc)*H(Er,3,5),er=nn(kn-y)*(1-Math.exp(-7*ke));y+=er;const zl=F(-Math.atan2(de.y,Math.hypot(de.x,de.z)),-.65,.68);ze=q(ze,zl*(1-H(Er,1,7))+.34*H(Er,1,12)+.03*Math.sin(ge*1.1)+.38*Ii+.06*f.value,9,ke),L=q(L,.045*Math.sin(ge*.9)+.14*V*Math.sin(.74*ge+1)-F(er/Math.max(ke,.001)*.05,-.3,.3),5,ke),g.rotation.set(ze,y,L,"YXZ"),Te.copy(de).normalize().applyQuaternion(je.copy(g.quaternion).invert()),l.value.x=q(l.value.x,F(Te.x*1.7,-1,1),11,ke),l.value.y=q(l.value.y,F(Te.y*1.7,-1,1),11,ke),p.quaternion.copy(e.quaternion);const ia=.1*na*Math.cos(xn*Math.PI*4);r.scale.set(1-ia*.5,1+ia,1-ia*.5).multiplyScalar(.262*.86*ie*(1+.012*Math.sin(2.3*ge))),p.scale.setScalar(3.25+.8*na+.15*Math.sin(ge*1.69)+.26*f.value+.64*Math.max(Ii,0)),o.value=ge;const qr=Math.min(Math.abs(ge%7.6-2.4),Math.abs(ge%7.6-6.65));if(a.value=H(qr,.018,.1),C=R=0,at&&yn(),dn(at),yt(),_+=ke*(1+2.5*c.value),_n<.62){const Ht=_n/.62;for(let tr=0;tr<16;tr++){const ls=tr*Math.PI/8,gi=.24+.68*Ht;he.copy(Ye),he.x+=Math.cos(ls)*gi,he.y+=(.28+.24*Math.sin(ls*3))*Ht-.46*Ht*Ht,he.z+=Math.sin(ls)*gi,z(he,.48*(1-Ht),ie*(1-Ht))}}for(let Ht=0;Ht<Math.floor(28*c.value);Ht++){const tr=Ht*2.4+_*(.4+.2*Math.cos(Ht*5))*(Ht%2?1:-1),ls=(.48+.16*Math.cos(Ht*7))*(1+.5*c.value);he.set(Math.cos(tr)*ls,.35*Math.sin(Ht*2.8)+.1*Math.sin(ge*.8+Ht),Math.sin(tr)*ls),he.addScaledVector(K,-Math.min(.03+.16*(Ht/28),1.6/Math.max(.1,Er))),he.add(r.position),z(he,.17+.29*c.value,ie*(.55+.42*Math.sin(Ht*9+ge*2.4)))}T.visible=R>0,T.material.opacity=ie*(.67+.12*Math.sin(ge*5)),T.geometry.setDrawRange(0,R),R&&(I.needsUpdate=!0),S.visible=C>0,E.setDrawRange(0,C),C&&(b.needsUpdate=v.needsUpdate=P.needsUpdate=!0)}function Vn(){h.abort(),s.removeEventListener("childadded",Zn),s.removeEventListener("childremoved",Zn),T.removeFromParent(),T.geometry.dispose(),T.material.dispose(),S.removeFromParent(),E.dispose(),S.material.dispose(),r.removeFromParent(),g.geometry.dispose(),g.material.dispose(),p.geometry.dispose(),p.material.dispose()}return{update:jn,begin:re,finish:we,build:ot,flyTo:Ae,building:()=>Wt.size>0||Xe<me,dispose:Vn,snapshot:()=>({placed:ee,welcomed:Je,riding:ji,yaw:y,pitch:ze,roll:L,pos:r.position.clone(),home:(Ee?X:U).clone()}),restore(ge){ee=ge.placed,Je=ge.welcomed,ji=ge.riding??!1,y=ge.yaw,ze=ge.pitch,L=ge.roll,r.position.copy(ge.pos),U.copy(ge.home)}}}function uw(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=oi,u=1.75*.28,f=1.75*.55,h=1.3,m=r-h,x=r+.24,M=new O(0,Math.max(n(0,0),m),0),g=()=>Math.max(0,r-M.y);let p=!1,E=0;const b=()=>!p&&ee===void 0&&M.y<=m+.001,v=()=>b()&&e.position.y<r;let P=1.62,S=0,T=0,I=-1;const C=new Set,R=new AbortController,z={signal:R.signal};let N=!1,F=0,H=-.15,q=F,X=H,K=0,j=0,ae=0,he=0,de=0,Ie=0,Be=0,ue=0,be=!1,ee,ie=!1,y,ze=!1;const L=()=>document.pointerLockElement===t,Xe=()=>ie||L(),me=()=>C.size>0||be||de>0||he>0||Math.abs(T)>.001||Math.abs(K)+Math.abs(ae)+Math.abs(j)>.01,_=document.createElement("div");_.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",_.hidden=!0,t.parentElement?.append(_);function V(W,J){if(!Number.isFinite(W)||!Number.isFinite(J))return;const le=t.parentElement?.dataset,De=.0025*o(Number(le?.sensitivity)||1,.1,5);q-=W*De,X=o(X+J*De*(le?.invertY==="true"?1:-1),-1.38,1.38)}function xe(){y&&t.hasPointerCapture(y.pointerId)&&t.releasePointerCapture(y.pointerId),y=void 0,ze=!1}function ce(){C.clear(),K=j=de=0,(p||b())&&(ae=0),be=!1,ie=!1,_.hidden=!0,xe(),F=q,H=X,qe()}function Ne(){ce(),L()&&document.exitPointerLock()}function Ee(W,J){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(W)?(J?C.has(W)||(C.add(W),W==="Space"&&!p&&!b()&&ee===void 0&&(de=.13),W==="KeyE"&&!p&&(be=!0),W==="KeyG"&&!N&&ee===void 0&&!v()&&(p=!p,ae=de=0,p||(he=Math.max(0,M.y-n(M.x,M.z))))):C.delete(W),!0):!1}window.addEventListener("summer:walk",W=>{const J=W.detail;if(!J||J.captured===!1)return Ne();J.captured===!0&&(ie=!0,_.hidden=!1),ie&&V(J.dx??0,J.dy??0),typeof J.code=="string"&&typeof J.down=="boolean"&&Ee(J.code,J.down)},z);const Ze=W=>W.code||(W.key===" "?"Space":W.key.length===1?"Key"+W.key.toUpperCase():W.key);window.addEventListener("blur",Ne,z),window.addEventListener("focusin",W=>{W.target!==t&&Ne()},z),window.addEventListener("keydown",W=>{if(!N&&!Xe()||W.defaultPrevented||W.isComposing||W.metaKey||W.ctrlKey||W.altKey)return;const J=W.target===window?document.activeElement:W.target;if(!(J!==t&&J!==document.body&&J!==document.documentElement)){if(W.key==="Tab"||W.key==="Escape"){Xe()&&(W.preventDefault(),Ne());return}Ee(Ze(W),!0)&&W.preventDefault()}},z),window.addEventListener("keyup",W=>Ee(Ze(W),!1),z),document.addEventListener("pointerlockchange",()=>{if(!L())return ce();if(!N)return Ne();xe(),_.hidden=!1},z),document.addEventListener("mousemove",W=>{L()&&V(W.movementX,W.movementY)},z),t.addEventListener("pointerdown",W=>{if(!(!N||Xe()||!W.isPrimary||W.button!==0||y)&&(y=W,t.setPointerCapture(W.pointerId),W.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},z),t.addEventListener("pointermove",W=>{if(!y||y.pointerId!==W.pointerId||Xe())return;const J=W.clientX-y.clientX,le=W.clientY-y.clientY;!ze&&Math.hypot(J,le)<=6||(ze=!0,V(J*1.6,le*1.6),y=W)},z),t.addEventListener("lostpointercapture",W=>{y?.pointerId===W.pointerId&&xe()},z);const se=(W,J)=>n(W,J,M.y+P);function U(W,J){return W*W+J*J<=10816&&!i(W,J,M.y,P)&&se(W,J)<=M.y+.45}function D(W,J,le){if(le<=M.y||W*W+J*J>10816||se(W,J)>le||i(W,J,le,P)||i(M.x,M.z,M.y,P+le-M.y))return!1;let De=M.y,He=le;for(let $e=0;$e<7;$e++){const Y=(De+He)*.5;i(W,J,Y,P)?De=Y:He=Y}return T-=He-M.y,M.y=He,!0}function Z(W,J,le){const De=M.x,He=M.z;if(U(De+W,He+J)||D(De+W,He+J,le)){M.x+=W,M.z+=J;return}let $e=0,Y=0;for(let ft=0;ft<12;ft++){const _t=ft*Math.PI/6,Bt=Math.cos(_t),Ct=Math.sin(_t);U(De+.13*Bt,He+.13*Ct)||($e+=Bt,Y+=Ct)}const Oe=$e*$e+Y*Y;if(Oe<.01)return;const ve=W*$e+J*Y;if(ve>0&&ve*ve>.955*Oe*(W*W+J*J))return;const Te=Math.max(0,ve)/Oe,je=W-Te*$e,Je=J-Te*Y;U(De+je,He+Je)?(M.x+=je,M.z+=Je):U(De+W,He)?M.x+=W:U(De,He+J)&&(M.z+=J)}let pe=0;function Ce(W){if(pe-=W,pe>0)return;pe=.2;const{x:J,y:le,z:De}=M,He=se(J,De);if(!i(J,De,le,P)&&He<=le+.45)return!p&&!b()&&!me()&&!N&&!Xe()&&Math.abs(le-He)>.005&&!i(J,De,le-.025,P);for(let $e=0;$e<=8;$e+=.2){const Y=$e?24:1;for(let Oe=0;Oe<Y;Oe++){const ve=F+Oe*Math.PI*2/Y,Te=J+$e*Math.sin(ve),je=De+$e*Math.cos(ve);if(Te*Te+je*je>10816)continue;const Je=se(Te,je),ft=p||b()||he>0?Math.max(le,Je):Math.max(m,Je);if(!i(Te,je,ft,P)){M.set(Te,ft,je),K=ae=j=de=T=0,he=p?0:Math.max(0,ft-Math.max(Je,m)),qe();return}}}}function Me(W,J){const{x:le,z:De}=M,He=M.y-W,$e=P-J,Y=Math.ceil(Math.max(Math.abs(He),Math.abs(He+$e))/.18);for(let Oe=1;Oe<=Y;Oe++){if(!i(le,De,W+He*Oe/Y,J+$e*Oe/Y))continue;let ve=(Oe-1)/Y,Te=Oe/Y;for(let je=0;je<7;je++){const Je=(ve+Te)*.5;i(le,De,W+He*Je,J+$e*Je)?Te=Je:ve=Je}M.y=W+He*ve,P=J+$e*ve,ae=0,He<0?he=0:T=0;break}}function qe(){e.position.copy(M);const W=T>0&&i(M.x,M.z,M.y,P+T)?0:T;e.position.y+=(ee===void 0?P+W:1.06)+Be,e.rotation.set(H+ue,F,0,"YXZ");const J=Number(b())|Number(v())<<1|Number(p)<<2|+(ee!==void 0)<<3;I!==J&&(I=J,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:b(),underwater:v(),flying:p,riding:ee!==void 0}})))}qe();const Ye=(W,J)=>Number(C.has(W))-Number(C.has(J));function fe(W,J,le){N&&!J&&Ne(),N=J,N&&p&&(p=!1,ae=0,he=Math.max(0,M.y-n(M.x,M.z))),W=o(W,0,.065);const De=Ye("KeyD","KeyA"),He=Ye("KeyS","KeyW"),$e=le?.({position:M,active:N||Xe(),interact:be,throttle:-He,steer:De,dt:W});be=!1;const Y=ee;if(ee=$e,!($e===void 0&&Ce(W))&&!N&&!Xe()&&!me()&&!b()&&Y===void 0&&$e===void 0)return;if($e!==void 0&&(Y===void 0?(F=q=$e,H=X=-.23):(F+=$e-Y,q+=$e-Y)),q+=Ye("ArrowLeft","ArrowRight")*2.2*W,X=o(X+Ye("ArrowUp","ArrowDown")*1.6*W,-1.38,1.38),F=a(F,q,35,W),H=a(H,X,35,W),ue=a(ue,0,13,W),$e!==void 0){K=j=ae=he=de=Be=T=0,qe();return}Y!==void 0&&(P=b()?1.54:1.62);const ve=C.has("ShiftLeft")||C.has("ShiftRight"),Te=b(),je=Ye("Space","KeyC"),Je=c(g(),u*.6,f),ft=p||Te&&(v()||H<-.48)?H:0,_t=je||-He*Math.sin(ft),Bt=He*(je?1:Math.cos(ft)),St=(p?ve?15:6:l(ve?5.2:2.25,ve?4:2.5,Je))/Math.max(1,Math.hypot(De,Bt,_t)),Wt=Math.cos(F),qi=Math.sin(F),cs=p?9:Te?7:14;K=a(K,(Wt*De+qi*Bt)*St,cs,W),j=a(j,(Wt*Bt-qi*De)*St,cs,W);const In=M.x,Yi=M.z,ai=Math.ceil(Math.hypot(K,j)*W/.075),ji=!p&&!Te&&!he&&!ae?M.y+.32:M.y;for(let En=0;En<ai;En++)Z(K*W/ai,j*W/ai,ji);const Dn=M.y,cn=P;let Un=!1;const Sn=se(M.x,M.z);if(p){ae=a(ae,_t*St,10,W);const En=Math.max(Sn,m),$i=Dn+ae*W;M.y=o($i,En,Math.max(70,En)),$i!==M.y&&(ae=0),P=a(P,1.62,8,W),he=T=de=0}else if(Te&&Sn<=m){const En=r-Sn,$i=l(1.54,.48,c(En,h,h+.88)),Ls=Dn+P>r-.16?.68:.055;ae=a(ae,_t?_t*St:Ls,8,W);const B=Dn+P+ae*W,re=o(B,Sn+$i,x);re!==B&&(ae=0),M.y=Math.max(Sn,re-1.54),P=re-M.y,he=T=de=0}else{const En=Math.max(Sn,m);Te&&(ae=0),de>0&&he===0&&!Te&&(ae=6.8,de=0),de=Math.max(0,de-W),ae<=0&&he===0&&Math.abs(Dn-En)<=.45?(M.y=En,Un=!Te):(M.y=Math.max(En,Dn+(ae-12*W)*W),ae=M.y>En?ae-24*W:0),he=Math.max(0,M.y-En),P=a(P,b()?1.54:1.62,8,W)}Me(Dn,cn);const tn=Dn-M.y;Un&&Math.abs(tn)>.12&&(T+=tn),T=a(o(T,-.35,.35),0,16,W);const Zn=Math.hypot(M.x-In,M.z-Yi);if(p||b()||he>0)E=0;else{E+=Zn;const En=ve?1.12:.76;E>=En&&(E%=En,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:g()>.02,sprint:ve}})))}Ie+=Zn;const Fn=p||he>0?0:Math.min(1,Zn/Math.max(1e-5,W*5.2));S+=W*2.3+Zn*.85;const Li=(Math.sin(S)*.02+Math.sin(S*.57)*.014)*c(M.y+P-r,.04,.22);Be=a(Be,b()?Li:Math.sin(5*Ie)*.035*Fn,18,W),qe()}function We(){return{position:M.toArray(),eye:P,stroke:S,stepOffset:T,yaw:F,pitch:H,targetYaw:q,targetPitch:X,distance:Ie,bob:Be,kick:ue,vx:K,vz:j,vy:ae,lift:he,jump:de,nativeCapture:ie,playing:N,rideHeading:ee,flight:p,keys:[...C]}}function $(W){M.fromArray(W.position),p=W.flight??!1,pe=E=0,P=W.eye??1.62,S=W.stroke??0,T=W.stepOffset??0,{yaw:F,pitch:H,targetYaw:q,targetPitch:X,distance:Ie,bob:Be,kick:ue,vx:K,vz:j,vy:ae,lift:he,jump:de,nativeCapture:ie,playing:N,rideHeading:ee}=W,C.clear();for(const J of W.keys)C.add(J);_.hidden=!Xe(),qe()}function _e(){p=be=!1,E=0,ee=void 0,C.clear(),K=j=ae=he=de=Ie=T=Be=ue=S=0,M.set(0,Math.max(n(0,0),m),0),F=q=0,H=X=-.15,P=b()?1.54:1.62,pe=0,Ce(0),qe()}return{position:M,update:fe,captured:Xe,walking:me,swimming:b,waterDepth:g,underwater:v,flying:()=>p,riding:()=>ee!==void 0,snapshot:We,restore:$,reset:_e,cast(){N&&(ue=.019)},dispose(W=!1){R.abort(),xe(),!W&&L()&&document.exitPointerLock(),_.remove()}}}const{sin:Io,cos:Qf,PI:Oa,hypot:eh}=Math,{clamp:fw}=oi;function hl(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?fw(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function hw(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new O),u=(x,M)=>x*x+M*M<1e4&&e(x,M)>n+.14&&!t(x,M),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function h(x,M,g,p){if(!u(x,M))return!1;l[0].set(x,e(x,M),M);for(let E=1;E<=o;E++){const b=a==="circuit"?(E-1)*2*Oa/o:a==="slalom"?E===1?0:E%2?-.58:.58:.37*Io((E-1)*1.2),v=Io(g+b),P=Qf(g+b),S=l[E-1],T=E===1&&a!=="circuit"?4:p,I=l[E].set(S.x+T*v,0,S.z+T*P);if(!u(I.x,I.z))return!1;I.y=e(I.x,I.z);for(const R of[-c,c]){const z=I.x+P*R,N=I.z-v*R;if(!u(z,N)||Math.abs(e(z,N)-I.y)>.8)return!1}let C=S.y;for(let R=.21;R<T;R+=.21){const z=S.x+R*v,N=S.z+R*P,F=e(z,N);if(Math.abs(F-C)>.31||F<=n+.14||t(z,N))return!1;C=F}}return!0}const m=Math.atan2(r.x,r.z);for(const x of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const M of[5.6,4.3,3.5])if(h(i.x,i.z,m+x*Oa/8,M))return l;f.sort(([x,M],[g,p])=>eh(x-i.x,M-i.z)-eh(g-i.x,p-i.z));for(const x of[5.6,4.3,3.5])for(const[M,g]of f)for(let p=0;p<16;p++)if(h(M,g,Oa*.5+p*Oa/8,x))return l;return[]}function dw(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new et;u.name="Sun run";const f=new Cn({color:16755991}),h=new Cn({color:16776160}),m=new Cn({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),x=new Cn({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),M=new Fo(1,.055,8,56),g=new Fo(.97,.019,6,56),p=new Fo(1,.108,6,56),E=new sc(1),b=new et;b.add(new lt(M,f),new lt(g,h),new lt(p,x));const v=new lt(M,m),P=new et;for(const fe of[!0,!1]){const We=new lt(E,h);We.scale.set(fe?.105:.25,fe?.32:.085,.1),P.add(We)}b.add(P);const S=new hn,T=new Xi(E,h,26);T.frustumCulled=!1;const I=new Xi(E,f,9);I.frustumCulled=!1,u.add(b,v,T,I);const C=document.createElement("div");C.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const R=document.createElement("div");R.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const z=document.createElement("span"),N=document.createElement("span");z.style.color="#ffe095",R.append(z,N);const F=document.createElement("div");F.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",C.append(R,F);let H;function q(){if(!(document.hidden||!window.AudioContext))try{H??=new AudioContext,H.state==="suspended"&&H.resume().catch(()=>{})}catch{}}function X(fe,We=0){if(!H||H.state!=="running")return;const $=H.currentTime+We,_e=H.createOscillator(),W=H.createGain();_e.frequency.value=329.63*2**(fe/12),W.gain.setValueAtTime(1e-4,$),W.gain.exponentialRampToValueAtTime(.085,$+.009),W.gain.exponentialRampToValueAtTime(1e-4,$+.42),_e.connect(W),W.connect(H.destination),_e.onended=()=>{_e.disconnect(),W.disconnect()},_e.start($),_e.stop($+.43)}let K=hl(!0),j,ae=!1,he=0;const de=fe=>a.toggleAttribute("data-racing",fe);let Ie=[],Be="idle",ue="",be=0,ee=0,ie=0,y=-10,ze=0,L;const Xe=fe=>Math.max(0,fe).toFixed(2)+"s",me={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},_=new O,V=new O;function xe(fe,We){const $=Ie[We-1],_e=Ie[We];fe.position.copy(_e),fe.position.y+=Math.max(1.1,K.radius),fe.rotation.y=Math.atan2($.x-_e.x,$.z-_e.z),fe.scale.setScalar(K.radius)}function ce(){const fe=Ie[ze],We=Ie[ze+1];xe(b,ze+1),v.visible=ze+1<K.count,v.visible&&xe(v,ze+2);for(let $=0;$<I.count;$++)V.lerpVectors(fe,We,($+1)/(I.count+1)),S.position.set(V.x,i(V.x,V.z)+.15,V.z),S.rotation.set(0,b.rotation.y,0),S.scale.set(.045,.06,.135),S.updateMatrix(),I.setMatrixAt($,S.matrix);I.instanceMatrix.needsUpdate=!0}function Ne(){if(!(!Ie.length||c()||l())){if(ae){const[fe,We]=Ie,$=Math.atan2(fe.x-We.x,fe.z-We.z);n.restore({...n.snapshot(),position:fe.toArray(),yaw:$,targetYaw:$,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}Ee()}}function Ee(){Be="ready",ee=ze=ie=0,y=-10,b.visible=I.visible=!0,T.visible=!1,ce(),de(!1),N.style.color="white",z.textContent=me[K.layout],N.textContent="Run through the gold ring to start",F.textContent=""}function Ze(){L?.abort(),L=void 0,u.removeFromParent(),C.remove(),de(!1),Be="idle",Ie=[],j=void 0,ze=ee=be=0}function se(fe,We){if(j=fe,K=hl(fe),e.getWorldDirection(_),Ie=We??hw(K,i,r,o,n.position,_),a.append(C),ie=0,!Ie.length){Be="blocked",de(!1),u.removeFromParent(),z.textContent="No clear route",N.textContent="Try fewer rings",F.textContent="";return}ue="summer.run."+JSON.stringify([K,Ie.map(W=>[W.x.toFixed(1),W.z.toFixed(1)])]);try{be=Number($o.getItem(ue))||0}catch{be=0}if(u.parent||s.add(u),Ee(),L)return;L=new AbortController;const{signal:$}=L,_e=()=>{(ae||Be!=="ready")&&Ne()};window.addEventListener("keydown",W=>{W.repeat||W.isComposing||W.ctrlKey||W.altKey||W.metaKey||W.defaultPrevented||W.target instanceof HTMLElement&&W.target.matches("textarea,input,[contenteditable=true]")||!ae&&!n.captured()||(q(),W.code==="KeyR"&&_e())},{signal:$}),window.addEventListener("summer:walk",W=>{const J=W.detail;J?.code==="KeyR"&&J.down&&_e(),J?.down&&q()},{signal:$}),window.addEventListener("summer:restart",Ne,{signal:$}),t.addEventListener("pointerdown",q,{signal:$})}function U(fe){Be=fe?"expired":"finished",he=ie,de(!1),b.visible=v.visible=I.visible=!1;const We=!fe&&(!be||ee<be);if(We){be=ee;try{$o.setItem(ue,String(be))}catch{}}z.textContent=fe?"Time up":We?"Personal best":"Finished",N.textContent=Xe(ee),F.textContent=(be&&!We?"Best "+Xe(be)+" · ":"")+"R to retry",fe?(X(3),X(-2,.15)):(X(12,.09),X(16,.19),X(19,.3),X(24,.46))}function D(fe,We){return fe.layout===We.layout&&fe.count===We.count&&fe.seconds===We.seconds&&fe.radius===We.radius}function Z(fe){return fe.length&&fe.every((We,$)=>{if(r(We.x,We.z))return!1;if($===0)return!0;for(let _e=.05;_e<1;_e+=.05)if(V.lerpVectors(fe[$-1],We,_e),r(V.x,V.z))return!1;return!0})}function pe(){if(Ie.length)return{rules:K,route:Ie,phase:Be,index:ze,elapsed:ee,time:ie,finishedAt:he,progress:z.textContent,guide:F.textContent}}function Ce(fe,We){if(D(hl(We),fe.rules)){if(!Z(fe.route))return se(We);Ie!==fe.route&&se(We,fe.route),{phase:Be,index:ze,elapsed:ee,time:ie,finishedAt:he}=fe,Be==="running"?(de(!0),z.textContent=fe.progress,ce()):(Be==="finished"||Be==="expired")&&(b.visible=v.visible=I.visible=!1,z.textContent=fe.progress,N.textContent=Xe(ee),F.textContent=fe.guide)}}function Me(fe,We,$=!1){const _e=$!==ae;if(ae=$,!We){Be!=="idle"&&Ze();return}if(j!==We){const le=hl(We);D(le,K)&&Z(Ie)?j=We:se(We)}ie+=fe;const W=l()||c()||!ae&&(n.flying()||n.swimming());if(Be==="blocked"){C.hidden=W||ie>5;return}if(_e){if(ae&&!c())Ne();else if(Ee(),!ae&&!fe)return}if(W){C.hidden=!0,Be==="running"&&!l()&&Ee(),de(!1);return}if((Be==="expired"||Be==="finished")&&!ae&&ie-he>5&&(Ee(),ie=12),Be==="running"&&!a.hasAttribute("data-racing")&&de(!0),C.hidden=!1,Be==="running"||Be==="ready"){if(P.rotation.z=ie*.84,P.position.y=.09*Io(ie*3),x.opacity=.23+.08*Qf(ie*4),Be==="running"){ee+=fe;const Oe=K.seconds-ee;if(N.textContent=Xe(K.seconds?Oe:ee),N.style.color=K.seconds&&Oe<3?"#ffb99b":"white",K.seconds&&Oe<=0){U(!0);return}}const le=Ie[ze+1],De=le.x-n.position.x,He=le.z-n.position.z,$e=eh(De,He);e.getWorldDirection(_);const Y=Math.atan2(_.x*He-_.z*De,_.x*De+_.z*He);Be==="ready"&&!ae&&ie>9&&($e>6||Math.abs(Y)>1)&&(C.hidden=!0),Math.abs(Y)>.78?F.textContent=Y<0?"← Turn left":"Turn right →":Be==="running"?F.textContent="Shift to sprint · R to retry":F.textContent="WASD to move · Shift to sprint"+(be?" · Best "+Xe(be):""),$e<=K.radius*.92&&Math.abs(n.position.y-le.y)<1.6&&(y=ie,T.position.copy(b.position),T.rotation.copy(b.rotation),X([0,2,4,7,9,12,14,16][ze%8]),n.cast(),Be="running",de(!0),z.textContent=++ze+" / "+K.count,N.textContent=Xe(K.seconds?K.seconds-ee:ee),ze===K.count?U(!1):ce())}const J=ie-y;if(T.visible=J<.54,T.visible){const le=J/.54;for(let De=0;De<T.count;De++){const He=De*Oa*2/T.count,$e=K.radius*(.8+le*(.8+.3*Io(De*3)));S.position.set(Qf(He)*$e,Io(He)*$e-le*le*.7,Io(De)*le),S.rotation.set(le,He,He+le),S.scale.set(.17,.035,.06).multiplyScalar(1-le),S.updateMatrix(),T.setMatrixAt(De,S.matrix)}T.instanceMatrix.needsUpdate=!0}}function qe(){Ze(),H&&H.close().catch(()=>{}),T.dispose(),I.dispose();for(const fe of[M,g,p,E,h,f,m,x])fe.dispose()}function Ye(){return{phase:Be,gate:ze,total:K.count,elapsed:ee,best:be}}return{update:Me,state:Ye,save:pe,resume:Ce,dispose:qe}}const Ua=new O;function ki(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Ua.copy(e),Ua[n]=0,Ua.normalize();const l=.5*o/(o+a),u=1-Ua.angleTo(s)/c;return Math.sign(Ua[t])===1?u*l:a/(o+a)+l+l*(1-u)}class pw extends Js{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new O,c=new O,l=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,m=u.length/6,x=new O,M=.5/i;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*M,c.y-=Math.sign(c.y)*M,c.z-=Math.sign(c.z)*M,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*r,u[g+1]=l.y*Math.sign(a.y)+c.y*r,u[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),h[p+0]=ki(x,c,"z","y",r,n),h[p+1]=1-ki(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),h[p+0]=1-ki(x,c,"z","y",r,n),h[p+1]=1-ki(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),h[p+0]=1-ki(x,c,"x","z",r,e),h[p+1]=ki(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),h[p+0]=1-ki(x,c,"x","z",r,e),h[p+1]=1-ki(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),h[p+0]=1-ki(x,c,"x","y",r,e),h[p+1]=1-ki(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),h[p+0]=ki(x,c,"x","y",r,e),h[p+1]=1-ki(x,c,"y","x",r,t);break}}}const u0={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},th=Math.PI/180;function mw([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new pw(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new Xr(.5,20,12):new Wi(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:h,normal:m,uv:x}=f.attributes,M=new xt(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),g=new Float32Array(h.count*3),p=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let E=0;E<h.count;E++){let b=x.getX(E),v=x.getY(E);if(u){const S=Math.floor(E*3/h.count),T=S===0?o:i,I=S===1?o:r;b*=T/l,v*=I/l,a==="planks"&&I>T&&([b,v]=[v,-b])}else s!=="ball"&&Math.abs(m.getY(E))>.9999?(b*=i/l,v*=o/l):(b*=p,v*=r/l);x.setXY(E,b+e*.317,v+n*.413);const P=.88+.12*(h.getY(E)/r+.5);g[3*E]=M.r*P,g[3*E+1]=M.g*P,g[3*E+2]=M.b*P}return f.setAttribute("color",new vn(g,3)),f.clearGroups(),f.rotateY(c*th).translate(e,t,n)}function gw(s){const e=new et;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new et;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(u0,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(mw(a,c==="paint"?1:u0[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Xn({roughness:.7}):VM(a);l.vertexColors=!0;const u=new lt(c.length===1?c[0]:Vb(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return nh.delete(s),e}function xw(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const h=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:h,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*th),cos:Math.cos(u*th)})}return{radius:e,bodies:t}}const nh=new WeakMap;function vm(s){let e=nh.get(s);return e||(e=xw(s),nh.set(s,e)),e}function vw(s){return vm(s).radius}function yw(s,e,t,n,i=0,r=1.62){for(const o of vm(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const E=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-E*E))}const u=e-o.x,f=t-o.z,{sin:h,cos:m}=o,x=o.a*l,M=o.b*l,g=Math.abs(u*m-f*h),p=Math.abs(u*h+f*m);if(!(g>x+n||p>M+n)){if(o.box){if(g<=x&&p<=M||Math.max(0,g-x)**2+Math.max(0,p-M)**2<n*n)return!0}else if(x===M){if(g*g+p*p<=(x+n)**2)return!0}else if((g/(x+n))**2+(p/(M+n))**2<=1)return!0}}return!1}function _w(s,e,t,n,i=-.75,r){const o=GM(),a=new Map;new O,new O,new O,new O,new O;const c=new Zx;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(g,p,E,b,v=!1){let P=1/0,S=-1/0;const T=v?12:2;for(let R=-T;R<=T;R++){const z=2.76*R/T;for(let N=-T;N<=T;N++){const F=2.15*N/T,H=t(g+b*z+E*F,p-E*z+b*F);P=Math.min(P,H),S=Math.max(S,H)}}const I=t(g+3.14*E,p+3.14*b),C=Math.max(I,S-.2);return{lo:P,hi:S,entry:I,base:C}}function h(g,p,E=p){}function m(g){g.removeFromParent(),g.traverse(p=>{if(p instanceof lt){p.geometry.dispose();for(const E of[p.material].flat())E.dispose()}})}function x(g,p,E,b){if(g!=="bridge"&&g!=="house"&&g!=="tower")return{y:g==="water"||g==="boat"?i:t(p,E),depth:0,drop:0};const v=Math.sin(b),P=Math.cos(b),{lo:S,hi:T,base:I,entry:C}=f(p,E,v,P,!0);let R=I,z=S;if(g==="bridge"){const N=[-5,5].map(F=>t(p+F*v,E+F*P));R=Math.max(i+.06,...N.map(F=>F-.11)),z=Math.min(...N);for(const F of[-1.48,1.48])for(const H of[-5.39,-4.61,4.61,5.39])z=Math.min(z,t(p+F*P+H*v,E-F*v+H*P))}else g==="tower"&&(R=Math.max(t(p,E),T-.5));return{y:R,depth:R-z,drop:I-C}}function M(g=[],p=!0){if(!Array.isArray(g))return;const E=new Set;for(const v of g){if(!(v?.kind==="prop"?Array.isArray(v.pieces)&&v.pieces.length&&v.pieces.every(S=>Array.isArray(S)&&["box","ball","cylinder","cone"].includes(S[0])&&S.length>=8&&S.slice(1,7).every(Number.isFinite)&&Math.min(S[4],S[5],S[6])>0&&typeof S[7]=="string"&&Number.isFinite(S[8]??0)):["house","tower","bridge"].includes(v?.kind))||!v.id||E.has(v.id)||![v.x,v.z,v.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");E.add(v.id)}const b=new Set(a.keys());for(const v of g){b.delete(v.id);const P=JSON.stringify(v),S=a.get(v.id);if(S?.key===P)continue;const T=JSON.stringify([v.kind,v.x,v.z,v.yaw,v.color,v.pieces,v.anchor]);if(S?.structure===T){rw(S.group,v.style,v.finishes),Object.assign(S.group.userData,{style:v.style,finishes:v.finishes}),p&&n.build(S.group),S.key=P;continue}const{x:I,z:C}=v,R=v.yaw??0,z=v.kind==="prop"?v.pieces:void 0,{y:N,depth:F,drop:H}=x(z&&v.anchor==="water"?"water":v.kind,I,C,R),q=z?gw(z):ow(v.kind,v.color,v.style,v.finishes,F,H);q.userData.summerPart=v.kind,q.userData.summerLevelId=v.id,Object.assign(q.userData,{style:v.style,finishes:v.finishes,stepDrop:H}),z&&(q.userData.pieces=z,q.userData.radius=Math.max(.6,vw(z)+.28)),q.position.set(I,N,C),q.rotation.y=R,S&&m(S.group),s.add(q),a.set(v.id,{key:P,structure:T,group:q}),p&&n.build(q)}for(const v of b)m(a.get(v).group),a.delete(v)}return{sync:M,look:h,foundation:x,target:()=>l,baseHeight:(g,p,E,b=0)=>x(g,p,E,b).y,ids:()=>[...a.keys()],object:g=>a.get(g)?.group,floor(g,p,E){let b;for(const{group:v}of a.values()){const P=g-v.position.x,S=p-v.position.z;if(P*P+S*S>36)continue;const T=Math.sin(v.rotation.y),I=Math.cos(v.rotation.y),C=E===void 0?void 0:E-v.position.y,R=sw(v.name,P*I-S*T,P*T+S*I,v.userData.stepDrop,C);R!==void 0&&(b=Math.max(b??-1/0,v.position.y+R))}return b},update(g){let p=!1;for(const{group:E}of a.values())nw(E,e.position,g)&&(p=!0);return p},blocks(g,p,E,b){for(const{group:v}of a.values()){const P=g-v.position.x,S=p-v.position.z;if(P*P+S*S>(v.userData.radius??6)**2)continue;const T=Math.sin(v.rotation.y),I=Math.cos(v.rotation.y),C=E===void 0?void 0:E-v.position.y;if(v.userData.pieces){if(yw(v.userData.pieces,P*I-S*T,P*T+S*I,.28,C,b))return!0}else if(iw(v.name,P*I-S*T,P*T+S*I,.28,v,C,b))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:g}of a.values())m(g)}}}const bw=!1,Mw=!1,ww="day",Sw=[],Ew={rings:bw,swing:Mw,mood:ww,builds:Sw};document.documentElement.dataset.summerSketch="true";const{view:wn,part:ri,commit:f0,current:h0}=Hb(),{scene:Qn,renderer:To,canvas:dr,camera:ui}=wn,dl=ri("sound",cw,dr.parentElement),Ao="levels/main.level.json",d0=SM,p0=void 0;if(d0!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),dl.update(a,!0),n.update(wn.time+=o,o,a||!n.building())},e=function(o){if(!h0())return;wn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=ri("game",AM,d0,wn),n=ri("gameCompanion",l0,Qn,ui,void 0,void 0,!1);wn.ground=()=>0,wn.collisions=()=>!1,To.shadowMap.enabled=To.shadowMap.autoUpdate=!0;const i=f0(void 0,{activeScene:Ao,getState:()=>({game:t.state(),eye:ui.position.toArray(),direction:ui.getWorldDirection(new O).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),dl.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:h.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:x.save(),race:m.save()}},e=function(T){c.restore(T.boat),l.restore(T.rowing);const I=T.relay&&!p.swing?T.relay.home:T.player;h.restore({...I,keys:[],playing:!1,nativeCapture:wn.nativeCapture}),p.swing&&T.relay&&x.resume(T.relay),!p.swing&&p.rings&&T.race&&m.resume(T.race,p.rings)},t=function(T,I){const C=wn.time+=T;h.update(T,I,c.control),x.update(T,I,p.swing),f.update(T)&&(To.shadowMap.needsUpdate=!0),f.look(C,I||h.captured()||h.walking(),h.captured()),g.update(I),dl.update(I),m.update(T,!p.swing&&p.rings,I),i.update(C),o.update(C),u.update(C,T,I),c.update(C,I),l.update(C,T,I,h.position,p.rowing),M.update(I,p.mood),r.update(ui.position),a.update(C);const R=new Set(p.builds?.map(H=>H.id)??[]),z=new Set([]);if(p0?.previousLevel!==p.activeScene||!R.equals(z)||p0?.irrigationCached===!1){p.irrigation={};for(const H of p.builds??[])if(H.kind==="plot"&&H.x!==void 0&&H.z!==void 0){const X=Math.hypot(H.x,H.z)<30&&Math.abs((H.y??0)-E)<5;p.irrigation[H.id]=X;const K=f.object(H.id);K&&(K.traverse(j=>{j.userData&&j.userData.waterDrop&&(j.userData.waterDrop.visible=X),j.userData&&j.userData.glowMat&&(j.material.opacity=X?1:.7,j.material.needsUpdate=!0)}),H.watered=X)}}},n=function(T){if(!h0())return;wn.frame=requestAnimationFrame(n);const I=v.getMode()==="play";if(!I&&!h.captured()&&!h.walking()&&T>S&&T-S<32.333333333333336)return;const C=Math.min(.06,(T-S)/1e3);S=T,I||t(C,!1),v.tick(C,R=>t(R,!0))};wn.parts.has("game")&&(ui.copy(new Kn(68,ui.aspect,.08,1200),!1),Qn.background=Qn.environment=Qn.fog=null);const i=ri("mountains",UM,Qn),r=ri("valley",CM,Qn,To),o=ri("grass",jM,Qn,r.ground),a=ri("water",FM,Qn,To,ui),c=ri("boat",XM,Qn,a.level,dr.parentElement,r.ground,wn.blocks),l=ri("rowingChallenge",OM,Qn,dr.parentElement,a.level,c),u=ri("summer",l0,Qn,ui,r.ground,r.avoidance),f=ri("site",_w,Qn,ui,r.ground,u,a.level,r.clearSite);wn.ground=(T,I,C)=>f.floor(T,I,C)??r.ground(T,I);const h=ri("player",uw,Qn,ui,dr,wn.support,wn.blocks,a.level),m=ri("pulse",dw,Qn,ui,dr,h,wn.support,wn.blocks,a.level),x=ri("swing",ew,Qn,ui,dr,h),M=ri("direction",ZM,Qn,dr),g=ri("hand",aw,Qn,ui,dr,f,wn.place,wn.finish);let p=Ew;const E=-.75;f.sync(p.builds,!1),p.irrigation=p.irrigation??{};let b;wn.bridge?.getMode()==="play"&&(b=s());const v=f0(h,{activeScene:Ao,getState:()=>({swimming:h.swimming(),underwater:h.underwater(),flying:h.flying(),swing:x.state(),mood:M.state(),rowing:l.state(),race:m.state(),player:h.position.toArray(),boat:c.state(),rings:p.rings,builds:f.ids(),eye:ui.position.toArray(),direction:ui.getWorldDirection(new O).toArray(),target:f.target()}),setMode(T){const I=T==="play";dl.update(I),g.update(I),I&&(b&&(m.update(0,!p.swing&&p.rings,!1),x.update(0,!1,p.swing)),b??=s(),c.reset(),l.reset(),h.reset()),m.update(0,!p.swing&&p.rings,I),x.update(0,I,p.swing),I||(h.update(0,!1),b&&(e(b),b=void 0),f.look(wn.time,!1))},loadScene:P},u.build,t);window.addEventListener("summer:water-plot",T=>{const I=p.builds?.filter(C=>C.kind==="plot")??[];for(const C of I){p.irrigation||(p.irrigation={}),p.irrigation[C.id]=!0;const R=f.object(C.id);R&&R.traverse(z=>{z instanceof lt&&(z.userData&&z.userData.glowMat&&(z.userData.glowMat.opacity=1),z.material&&(z.material.needsUpdate=!0))})}});async function P(T){const I=++wn.levelVersion;if(T.replace(/^\.\//,"")!==Ao)throw new Error("Unknown level "+T);const C=await fetch("./"+Ao,{cache:"no-store"});if(!C.ok)throw new Error("Cannot load "+Ao);const R=await C.json();if(I===wn.levelVersion){if(!Array.isArray(R?.builds))throw new Error("Incomplete level. Kept the current world.");if(wn.options.loadScene!==P)return wn.options.loadScene?.(Ao);f.sync(R.builds),To.shadowMap.needsUpdate=!0,p=R}}let S=performance.now();n(S)}document.querySelector("#summer-loader")?.remove();const Tw=document.getElementById("loader-overlay"),Aw=document.getElementById("loader-percent");document.getElementById("loader-subtext");const Rw=document.getElementById("loader-progress-fill");setTimeout(()=>{Tw.classList.add("is-hidden")},1e3);let Fa=0;const Cw=setInterval(()=>{Fa+=Math.random()*15,Fa>=95&&(Fa=95,clearInterval(Cw)),Aw.textContent=Math.round(Fa)+"%",Rw.style.width=Fa+"%"},200);
