(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ih="172",ag=0,Sd=1,cg=2,x0=1,v0=2,Gs=3,bs=0,pi=1,Ai=2,yr=0,Do=1,Xa=2,Ed=3,Td=4,lg=5,kr=100,ug=101,fg=102,hg=103,dg=104,pg=200,mg=201,gg=202,xg=203,sf=204,rf=205,vg=206,yg=207,_g=208,bg=209,Mg=210,wg=211,Sg=212,Eg=213,Tg=214,of=0,af=1,cf=2,Oo=3,lf=4,uf=5,ff=6,hf=7,y0=0,Ag=1,Rg=2,_r=0,Cg=1,Pg=2,Lg=3,Ig=4,Dg=5,Ng=6,Ug=7,df="attached",kg="detached",_0=300,Bo=301,Ho=302,pf=303,mf=304,Rl=306,Ms=1e3,xr=1001,wl=1002,mi=1003,b0=1004,ka=1005,_i=1006,dl=1007,Xs=1008,ws=1009,M0=1010,w0=1011,qa=1012,sh=1013,Hr=1014,is=1015,Ko=1016,rh=1017,oh=1018,Vo=1020,S0=35902,E0=1021,T0=1022,Oi=1023,A0=1024,R0=1025,No=1026,Go=1027,Cl=1028,ah=1029,C0=1030,ch=1031,lh=1033,pl=33776,ml=33777,gl=33778,xl=33779,gf=35840,xf=35841,vf=35842,yf=35843,_f=36196,bf=37492,Mf=37496,wf=37808,Sf=37809,Ef=37810,Tf=37811,Af=37812,Rf=37813,Cf=37814,Pf=37815,Lf=37816,If=37817,Df=37818,Nf=37819,Uf=37820,kf=37821,vl=36492,Ff=36494,zf=36495,P0=36283,Of=36284,Bf=36285,Hf=36286,Ya=2300,ja=2301,uu=2302,Ad=2400,Rd=2401,Cd=2402,Fg=2500,zg=0,L0=1,Vf=2,Og=3200,Bg=3201,I0=0,Hg=1,gr="",An="srgb",gi="srgb-linear",Sl="linear",mn="srgb",io=7680,Pd=519,Vg=512,Gg=513,Wg=514,D0=515,Xg=516,qg=517,Yg=518,jg=519,Gf=35044,$g=35048,Ld="300 es",qs=2e3,El=2001;class Zo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Id=1234567;const Oa=Math.PI/180,Wo=180/Math.PI;function Bi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[s&255]+ii[s>>8&255]+ii[s>>16&255]+ii[s>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function zt(s,e,t){return Math.max(e,Math.min(t,s))}function uh(s,e){return(s%e+e)%e}function Kg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Zg(s,e,t){return s!==e?(t-s)/(e-s):0}function Ba(s,e,t){return(1-t)*s+t*e}function Jg(s,e,t,n){return Ba(s,e,1-Math.exp(-t*n))}function Qg(s,e=1){return e-Math.abs(uh(s,e*2)-e)}function e1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function t1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function n1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function i1(s,e){return s+Math.random()*(e-s)}function s1(s){return s*(.5-Math.random())}function r1(s){s!==void 0&&(Id=s);let e=Id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o1(s){return s*Oa}function a1(s){return s*Wo}function c1(s){return(s&s-1)===0&&s!==0}function l1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function u1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function f1(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*x,c*m,a*l);break;case"YXY":s.set(c*m,a*u,c*x,a*l);break;case"ZYZ":s.set(c*x,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ns(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const oi={DEG2RAD:Oa,RAD2DEG:Wo,generateUUID:Bi,clamp:zt,euclideanModulo:uh,mapLinear:Kg,inverseLerp:Zg,lerp:Ba,damp:Jg,pingpong:Qg,smoothstep:e1,smootherstep:t1,randInt:n1,randFloat:i1,randFloatSpread:s1,seededRandom:r1,degToRad:o1,radToDeg:a1,isPowerOfTwo:c1,ceilPowerOfTwo:l1,floorPowerOfTwo:u1,setQuaternionFromProperEuler:f1,normalize:ln,denormalize:ns};class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dt{constructor(e,t,n,i,r,o,a,c,l){Dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],m=n[5],x=n[8],M=i[0],g=i[3],p=i[6],E=i[1],b=i[4],v=i[7],P=i[2],S=i[5],T=i[8];return r[0]=o*M+a*E+c*P,r[3]=o*g+a*b+c*S,r[6]=o*p+a*v+c*T,r[1]=l*M+u*E+f*P,r[4]=l*g+u*b+f*S,r[7]=l*p+u*v+f*T,r[2]=d*M+m*E+x*P,r[5]=d*g+m*b+x*S,r[8]=d*p+m*v+x*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*r,m=l*r-o*c,x=t*f+n*d+i*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=f*M,e[1]=(i*l-u*n)*M,e[2]=(a*n-i*o)*M,e[3]=d*M,e[4]=(u*t-i*c)*M,e[5]=(i*r-a*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fu.makeScale(e,t)),this}rotate(e){return this.premultiply(fu.makeRotation(-e)),this}translate(e,t){return this.premultiply(fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fu=new Dt;function N0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function $a(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function h1(){const s=$a("canvas");return s.style.display="block",s}const Dd={};function Ro(s){s in Dd||(Dd[s]=!0,console.warn(s))}function d1(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function p1(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function m1(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Nd=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g1(){const s={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mn&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mn&&(i.r=Uo(i.r),i.g=Uo(i.g),i.b=Uo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gr?Sl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[gi]:{primaries:e,whitePoint:n,transfer:Sl,toXYZ:Nd,fromXYZ:Ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:mn,toXYZ:Nd,fromXYZ:Ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),s}const Jt=g1();function Ys(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Uo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let so;class x1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{so===void 0&&(so=$a("canvas")),so.width=e.width,so.height=e.height;const n=so.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=so}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$a("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ys(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ys(t[n]/255)*255):t[n]=Ys(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let v1=0;class U0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(hu(i[o].image)):r.push(hu(i[o]))}else r=hu(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function hu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?x1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let y1=0;class Pn extends Zo{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,n=xr,i=xr,r=_i,o=Xs,a=Oi,c=ws,l=Pn.DEFAULT_ANISOTROPY,u=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Bi(),this.name="",this.source=new U0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=_0;Pn.DEFAULT_ANISOTROPY=1;class jt{constructor(e=0,t=0,n=0,i=1){jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],m=c[5],x=c[9],M=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,v=(m+1)/2,P=(p+1)/2,S=(u+d)/4,T=(f+M)/4,L=(x+g)/4;return b>v&&b>P?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=S/n,r=T/n):v>P?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=S/i,r=L/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=T/r,i=L/r),this.set(n,i,r,t),this}let E=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(g-x)/E,this.y=(f-M)/E,this.z=(d-u)/E,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _1 extends Zo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new U0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wr extends _1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class k0 extends Pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mi,this.minFilter=mi,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class b1 extends Pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mi,this.minFilter=mi,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const d=r[o+0],m=r[o+1],x=r[o+2],M=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=x,e[t+3]=M;return}if(f!==M||c!==d||l!==m||u!==x){let g=1-a;const p=c*d+l*m+u*x+f*M,E=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const P=Math.sqrt(b),S=Math.atan2(P,p*E);g=Math.sin(g*S)/P,a=Math.sin(a*S)/P}const v=a*E;if(c=c*g+d*v,l=l*g+m*v,u=u*g+x*v,f=f*g+M*v,g===1-a){const P=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=P,l*=P,u*=P,f*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],d=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+u*f+c*m-l*d,e[t+1]=c*x+u*d+l*f-a*m,e[t+2]=l*x+u*m+a*d-c*f,e[t+3]=u*x-a*f-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),d=c(n/2),m=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*m*x,this._y=l*m*f-d*u*x,this._z=l*u*x+d*m*f,this._w=l*u*f-d*m*x;break;case"YXZ":this._x=d*u*f+l*m*x,this._y=l*m*f-d*u*x,this._z=l*u*x-d*m*f,this._w=l*u*f+d*m*x;break;case"ZXY":this._x=d*u*f-l*m*x,this._y=l*m*f+d*u*x,this._z=l*u*x+d*m*f,this._w=l*u*f-d*m*x;break;case"ZYX":this._x=d*u*f-l*m*x,this._y=l*m*f+d*u*x,this._z=l*u*x-d*m*f,this._w=l*u*f+d*m*x;break;case"YZX":this._x=d*u*f+l*m*x,this._y=l*m*f+d*u*x,this._z=l*u*x-d*m*f,this._w=l*u*f-d*m*x;break;case"XZY":this._x=d*u*f-l*m*x,this._y=l*m*f-d*u*x,this._z=l*u*x+d*m*f,this._w=l*u*f+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return du.copy(this).projectOnVector(e),this.sub(du)}reflect(e){return this.sub(du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const du=new O,kd=new Ss;class On{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zi):Zi.fromBufferAttribute(r,o),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lc.copy(n.boundingBox)),Lc.applyMatrix4(e.matrixWorld),this.union(Lc)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),Ic.subVectors(this.max,xa),ro.subVectors(e.a,xa),oo.subVectors(e.b,xa),ao.subVectors(e.c,xa),sr.subVectors(oo,ro),rr.subVectors(ao,oo),Ar.subVectors(ro,ao);let t=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Ar.z,Ar.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Ar.z,0,-Ar.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Ar.y,Ar.x,0];return!pu(t,ro,oo,ao,Ic)||(t=[1,0,0,0,1,0,0,0,1],!pu(t,ro,oo,ao,Ic))?!1:(Dc.crossVectors(sr,rr),t=[Dc.x,Dc.y,Dc.z],pu(t,ro,oo,ao,Ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Fs=[new O,new O,new O,new O,new O,new O,new O,new O],Zi=new O,Lc=new On,ro=new O,oo=new O,ao=new O,sr=new O,rr=new O,Ar=new O,xa=new O,Ic=new O,Dc=new O,Rr=new O;function pu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Rr.fromArray(s,r);const a=i.x*Math.abs(Rr.x)+i.y*Math.abs(Rr.y)+i.z*Math.abs(Rr.z),c=e.dot(Rr),l=t.dot(Rr),u=n.dot(Rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const M1=new On,va=new O,mu=new O;class rs{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):M1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);const t=va.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(va,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(mu)),this.expandByPoint(va.copy(e.center).sub(mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zs=new O,gu=new O,Nc=new O,or=new O,xu=new O,Uc=new O,vu=new O;class Vr{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zs.copy(this.origin).addScaledVector(this.direction,t),zs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gu.copy(e).add(t).multiplyScalar(.5),Nc.copy(t).sub(e).normalize(),or.copy(this.origin).sub(gu);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Nc),a=or.dot(this.direction),c=-or.dot(Nc),l=or.lengthSq(),u=Math.abs(1-o*o);let f,d,m,x;if(u>0)if(f=o*c-a,d=o*a-c,x=r*u,f>=0)if(d>=-x)if(d<=x){const M=1/u;f*=M,d*=M,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(gu).addScaledVector(Nc,d),m}intersectSphere(e,t){zs.subVectors(e.center,this.origin);const n=zs.dot(this.direction),i=zs.dot(zs)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,zs)!==null}intersectTriangle(e,t,n,i,r){xu.subVectors(t,e),Uc.subVectors(n,e),vu.crossVectors(xu,Uc);let o=this.direction.dot(vu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;or.subVectors(this.origin,e);const c=a*this.direction.dot(Uc.crossVectors(or,Uc));if(c<0)return null;const l=a*this.direction.dot(xu.cross(or));if(l<0||c+l>o)return null;const u=-a*or.dot(vu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt{constructor(e,t,n,i,r,o,a,c,l,u,f,d,m,x,M,g){bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,d,m,x,M,g)}set(e,t,n,i,r,o,a,c,l,u,f,d,m,x,M,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=m,p[7]=x,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/co.setFromMatrixColumn(e,0).length(),r=1/co.setFromMatrixColumn(e,1).length(),o=1/co.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=o*u,m=o*f,x=a*u,M=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+x*l,t[5]=d-M*l,t[9]=-a*c,t[2]=M-d*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,m=c*f,x=l*u,M=l*f;t[0]=d+M*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-x,t[6]=M+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,m=c*f,x=l*u,M=l*f;t[0]=d-M*a,t[4]=-o*f,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*u,t[9]=M-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,m=o*f,x=a*u,M=a*f;t[0]=c*u,t[4]=x*l-m,t[8]=d*l+M,t[1]=c*f,t[5]=M*l+d,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,m=o*l,x=a*c,M=a*l;t[0]=c*u,t[4]=M-d*f,t[8]=x*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*f+x,t[10]=d-M*f}else if(e.order==="XZY"){const d=o*c,m=o*l,x=a*c,M=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+M,t[5]=o*u,t[9]=m*f-x,t[2]=x*f-m,t[6]=a*u,t[10]=M*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(w1,e,S1)}lookAt(e,t,n){const i=this.elements;return Si.subVectors(e,t),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),ar.crossVectors(n,Si),ar.lengthSq()===0&&(Math.abs(n.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),ar.crossVectors(n,Si)),ar.normalize(),kc.crossVectors(Si,ar),i[0]=ar.x,i[4]=kc.x,i[8]=Si.x,i[1]=ar.y,i[5]=kc.y,i[9]=Si.y,i[2]=ar.z,i[6]=kc.z,i[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],m=n[13],x=n[2],M=n[6],g=n[10],p=n[14],E=n[3],b=n[7],v=n[11],P=n[15],S=i[0],T=i[4],L=i[8],C=i[12],R=i[1],z=i[5],N=i[9],k=i[13],H=i[2],q=i[6],X=i[10],K=i[14],j=i[3],ae=i[7],he=i[11],de=i[15];return r[0]=o*S+a*R+c*H+l*j,r[4]=o*T+a*z+c*q+l*ae,r[8]=o*L+a*N+c*X+l*he,r[12]=o*C+a*k+c*K+l*de,r[1]=u*S+f*R+d*H+m*j,r[5]=u*T+f*z+d*q+m*ae,r[9]=u*L+f*N+d*X+m*he,r[13]=u*C+f*k+d*K+m*de,r[2]=x*S+M*R+g*H+p*j,r[6]=x*T+M*z+g*q+p*ae,r[10]=x*L+M*N+g*X+p*he,r[14]=x*C+M*k+g*K+p*de,r[3]=E*S+b*R+v*H+P*j,r[7]=E*T+b*z+v*q+P*ae,r[11]=E*L+b*N+v*X+P*he,r[15]=E*C+b*k+v*K+P*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],m=e[14],x=e[3],M=e[7],g=e[11],p=e[15];return x*(+r*c*f-i*l*f-r*a*d+n*l*d+i*a*m-n*c*m)+M*(+t*c*m-t*l*d+r*o*d-i*o*m+i*l*u-r*c*u)+g*(+t*l*f-t*a*m-r*o*f+n*o*m+r*a*u-n*l*u)+p*(-i*a*u-t*c*f+t*a*d+i*o*f-n*o*d+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],m=e[11],x=e[12],M=e[13],g=e[14],p=e[15],E=f*g*l-M*d*l+M*c*m-a*g*m-f*c*p+a*d*p,b=x*d*l-u*g*l-x*c*m+o*g*m+u*c*p-o*d*p,v=u*M*l-x*f*l+x*a*m-o*M*m-u*a*p+o*f*p,P=x*f*c-u*M*c-x*a*d+o*M*d+u*a*g-o*f*g,S=t*E+n*b+i*v+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=E*T,e[1]=(M*d*r-f*g*r-M*i*m+n*g*m+f*i*p-n*d*p)*T,e[2]=(a*g*r-M*c*r+M*i*l-n*g*l-a*i*p+n*c*p)*T,e[3]=(f*c*r-a*d*r-f*i*l+n*d*l+a*i*m-n*c*m)*T,e[4]=b*T,e[5]=(u*g*r-x*d*r+x*i*m-t*g*m-u*i*p+t*d*p)*T,e[6]=(x*c*r-o*g*r-x*i*l+t*g*l+o*i*p-t*c*p)*T,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*m+t*c*m)*T,e[8]=v*T,e[9]=(x*f*r-u*M*r-x*n*m+t*M*m+u*n*p-t*f*p)*T,e[10]=(o*M*r-x*a*r+x*n*l-t*M*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*m-t*a*m)*T,e[12]=P*T,e[13]=(u*M*i-x*f*i+x*n*d-t*M*d-u*n*g+t*f*g)*T,e[14]=(x*a*i-o*M*i-x*n*c+t*M*c+o*n*g-t*a*g)*T,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,d=r*l,m=r*u,x=r*f,M=o*u,g=o*f,p=a*f,E=c*l,b=c*u,v=c*f,P=n.x,S=n.y,T=n.z;return i[0]=(1-(M+p))*P,i[1]=(m+v)*P,i[2]=(x-b)*P,i[3]=0,i[4]=(m-v)*S,i[5]=(1-(d+p))*S,i[6]=(g+E)*S,i[7]=0,i[8]=(x+b)*T,i[9]=(g-E)*T,i[10]=(1-(d+M))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=co.set(i[0],i[1],i[2]).length();const o=co.set(i[4],i[5],i[6]).length(),a=co.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ji.copy(this);const l=1/r,u=1/o,f=1/a;return Ji.elements[0]*=l,Ji.elements[1]*=l,Ji.elements[2]*=l,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=f,Ji.elements[9]*=f,Ji.elements[10]*=f,t.setFromRotationMatrix(Ji),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=qs){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let m,x;if(a===qs)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===El)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=qs){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),d=(t+e)*l,m=(n+i)*u;let x,M;if(a===qs)x=(o+r)*f,M=-2*f;else if(a===El)x=r*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=M,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const co=new O,Ji=new bt,w1=new O(0,0,0),S1=new O(1,1,1),ar=new O,kc=new O,Si=new O,Fd=new bt,zd=new Ss;class ss{constructor(e=0,t=0,n=0,i=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";class fh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let E1=0;const Od=new O,lo=new Ss,Os=new bt,Fc=new O,ya=new O,T1=new O,A1=new Ss,Bd=new O(1,0,0),Hd=new O(0,1,0),Vd=new O(0,0,1),Gd={type:"added"},R1={type:"removed"},uo={type:"childadded",child:null},yu={type:"childremoved",child:null};class fn extends Zo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new O,t=new ss,n=new Ss,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bt},normalMatrix:{value:new Dt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.multiply(lo),this}rotateOnWorldAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.premultiply(lo),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(Hd,e)}rotateZ(e){return this.rotateOnAxis(Vd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(Hd,e)}translateZ(e){return this.translateOnAxis(Vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fc.copy(e):Fc.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Os.lookAt(ya,Fc,this.up):Os.lookAt(Fc,ya,this.up),this.quaternion.setFromRotationMatrix(Os),i&&(Os.extractRotation(i.matrixWorld),lo.setFromRotationMatrix(Os),this.quaternion.premultiply(lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gd),uo.child=e,this.dispatchEvent(uo),uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R1),yu.child=e,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Os.multiply(e.parent.matrixWorld)),e.applyMatrix4(Os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gd),uo.child=e,this.dispatchEvent(uo),uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,T1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,A1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}fn.DEFAULT_UP=new O(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qi=new O,Bs=new O,_u=new O,Hs=new O,fo=new O,ho=new O,Wd=new O,bu=new O,Mu=new O,wu=new O,Su=new jt,Eu=new jt,Tu=new jt;class Ri{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qi.subVectors(e,t),i.cross(Qi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Qi.subVectors(i,t),Bs.subVectors(n,t),_u.subVectors(e,t);const o=Qi.dot(Qi),a=Qi.dot(Bs),c=Qi.dot(_u),l=Bs.dot(Bs),u=Bs.dot(_u),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,m=(l*c-a*u)*d,x=(o*u-a*c)*d;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Hs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hs.x),c.addScaledVector(o,Hs.y),c.addScaledVector(a,Hs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Su.setScalar(0),Eu.setScalar(0),Tu.setScalar(0),Su.fromBufferAttribute(e,t),Eu.fromBufferAttribute(e,n),Tu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Su,r.x),o.addScaledVector(Eu,r.y),o.addScaledVector(Tu,r.z),o}static isFrontFacing(e,t,n,i){return Qi.subVectors(n,t),Bs.subVectors(e,t),Qi.cross(Bs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),Qi.cross(Bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Ri.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;fo.subVectors(i,n),ho.subVectors(r,n),bu.subVectors(e,n);const c=fo.dot(bu),l=ho.dot(bu);if(c<=0&&l<=0)return t.copy(n);Mu.subVectors(e,i);const u=fo.dot(Mu),f=ho.dot(Mu);if(u>=0&&f<=u)return t.copy(i);const d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(fo,o);wu.subVectors(e,r);const m=fo.dot(wu),x=ho.dot(wu);if(x>=0&&m<=x)return t.copy(r);const M=m*l-c*x;if(M<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(ho,a);const g=u*x-m*f;if(g<=0&&f-u>=0&&m-x>=0)return Wd.subVectors(r,i),a=(f-u)/(f-u+(m-x)),t.copy(i).addScaledVector(Wd,a);const p=1/(g+M+d);return o=M*p,a=d*p,t.copy(n).addScaledVector(fo,o).addScaledVector(ho,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const F0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},zc={h:0,s:0,l:0};function Au(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Jt.workingColorSpace){if(e=uh(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Au(o,r,e+1/3),this.g=Au(o,r,e),this.b=Au(o,r,e-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(e,t=An){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){const n=F0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return Jt.fromWorkingColorSpace(si.copy(this),e),Math.round(zt(si.r*255,0,255))*65536+Math.round(zt(si.g*255,0,255))*256+Math.round(zt(si.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Jt.workingColorSpace){Jt.fromWorkingColorSpace(si.copy(this),t);const n=si.r,i=si.g,r=si.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=An){Jt.fromWorkingColorSpace(si.copy(this),e);const t=si.r,n=si.g,i=si.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(zc);const n=Ba(cr.h,zc.h,t),i=Ba(cr.s,zc.s,t),r=Ba(cr.l,zc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const si=new xt;xt.NAMES=F0;let C1=0;class Hi extends Zo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Do,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sf,this.blendDst=rf,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Do&&(n.blending=this.blending),this.side!==bs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sf&&(n.blendSrc=this.blendSrc),this.blendDst!==rf&&(n.blendDst=this.blendDst),this.blendEquation!==kr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==io&&(n.stencilFail=this.stencilFail),this.stencilZFail!==io&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==io&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rn extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=y0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zn=new O,Oc=new tt;class xn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gf,this.updateRanges=[],this.gpuType=is,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oc.fromBufferAttribute(this,t),Oc.applyMatrix3(e),this.setXY(t,Oc.x,Oc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix3(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gf&&(e.usage=this.usage),e}}class z0 extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class O0 extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $t extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let P1=0;const Ni=new bt,Ru=new fn,po=new O,Ei=new On,_a=new On,Kn=new O;class on extends Zo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(N0(e)?O0:z0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,n){return Ni.makeTranslation(e,t,n),this.applyMatrix4(Ni),this}scale(e,t,n){return Ni.makeScale(e,t,n),this.applyMatrix4(Ni),this}lookAt(e){return Ru.lookAt(e),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Kn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Kn),Kn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Kn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(Kn.addVectors(Ei.min,_a.min),Ei.expandByPoint(Kn),Kn.addVectors(Ei.max,_a.max),Ei.expandByPoint(Kn)):(Ei.expandByPoint(_a.min),Ei.expandByPoint(_a.max))}Ei.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Kn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Kn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Kn.fromBufferAttribute(a,l),c&&(po.fromBufferAttribute(e,l),Kn.add(po)),i=Math.max(i,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new O,c[L]=new O;const l=new O,u=new O,f=new O,d=new tt,m=new tt,x=new tt,M=new O,g=new O;function p(L,C,R){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),u.sub(l),f.sub(l),m.sub(d),x.sub(d);const z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(z),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(z),a[L].add(M),a[C].add(M),a[R].add(M),c[L].add(g),c[C].add(g),c[R].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,C=E.length;L<C;++L){const R=E[L],z=R.start,N=R.count;for(let k=z,H=z+N;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new O,v=new O,P=new O,S=new O;function T(L){P.fromBufferAttribute(i,L),S.copy(P);const C=a[L];b.copy(C),b.sub(P.multiplyScalar(P.dot(C))).normalize(),v.crossVectors(S,C);const z=v.dot(c[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,z)}for(let L=0,C=E.length;L<C;++L){const R=E[L],z=R.start,N=R.count;for(let k=z,H=z+N;k<H;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const i=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,f=new O;if(e)for(let d=0,m=e.count;d<m;d+=3){const x=e.getX(d+0),M=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kn.fromBufferAttribute(e,t),Kn.normalize(),e.setXYZ(t,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u);let m=0,x=0;for(let M=0,g=c.length;M<g;M++){a.isInterleavedBufferAttribute?m=c[M]*a.data.stride+a.offset:m=c[M]*u;for(let p=0;p<u;p++)d[x++]=l[m++]}return new xn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const d=l[u],m=e(d,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){const m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xd=new bt,Cr=new Vr,Bc=new rs,qd=new O,Hc=new O,Vc=new O,Gc=new O,Cu=new O,Wc=new O,Yd=new O,Xc=new O;class lt extends fn{constructor(e=new on,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Wc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Cu.fromBufferAttribute(f,e),o?Wc.addScaledVector(Cu,u):Wc.addScaledVector(Cu.sub(t),u))}t.add(Wc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(r),Cr.copy(e.ray).recast(e.near),!(Bc.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Bc,qd)===null||Cr.origin.distanceToSquared(qd)>(e.far-e.near)**2))&&(Xd.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(Xd),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=d.length;x<M;x++){const g=d[x],p=o[g.materialIndex],E=Math.max(g.start,m.start),b=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let v=E,P=b;v<P;v+=3){const S=a.getX(v),T=a.getX(v+1),L=a.getX(v+2);i=qc(this,p,e,n,l,u,f,S,T,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let g=x,p=M;g<p;g+=3){const E=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);i=qc(this,o,e,n,l,u,f,E,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,M=d.length;x<M;x++){const g=d[x],p=o[g.materialIndex],E=Math.max(g.start,m.start),b=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let v=E,P=b;v<P;v+=3){const S=v,T=v+1,L=v+2;i=qc(this,p,e,n,l,u,f,S,T,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let g=x,p=M;g<p;g+=3){const E=g,b=g+1,v=g+2;i=qc(this,o,e,n,l,u,f,E,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function L1(s,e,t,n,i,r,o,a){let c;if(e.side===pi?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===bs,a),c===null)return null;Xc.copy(a),Xc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Xc);return l<t.near||l>t.far?null:{distance:l,point:Xc.clone(),object:s}}function qc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Hc),s.getVertexPosition(c,Vc),s.getVertexPosition(l,Gc);const u=L1(s,e,t,n,Hc,Vc,Gc,Yd);if(u){const f=new O;Ri.getBarycoord(Yd,Hc,Vc,Gc,f),i&&(u.uv=Ri.getInterpolatedAttribute(i,a,c,l,f,new tt)),r&&(u.uv1=Ri.getInterpolatedAttribute(r,a,c,l,f,new tt)),o&&(u.normal=Ri.getInterpolatedAttribute(o,a,c,l,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new O,materialIndex:0};Ri.getNormal(Hc,Vc,Gc,d.normal),u.face=d,u.barycoord=f}return u}class $s extends on{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let d=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function x(M,g,p,E,b,v,P,S,T,L,C){const R=v/T,z=P/L,N=v/2,k=P/2,H=S/2,q=T+1,X=L+1;let K=0,j=0;const ae=new O;for(let he=0;he<X;he++){const de=he*z-k;for(let Ie=0;Ie<q;Ie++){const Be=Ie*R-N;ae[M]=Be*E,ae[g]=de*b,ae[p]=H,l.push(ae.x,ae.y,ae.z),ae[M]=0,ae[g]=0,ae[p]=S>0?1:-1,u.push(ae.x,ae.y,ae.z),f.push(Ie/T),f.push(1-he/L),K+=1}}for(let he=0;he<L;he++)for(let de=0;de<T;de++){const Ie=d+de+q*he,Be=d+de+q*(he+1),ue=d+(de+1)+q*(he+1),be=d+(de+1)+q*he;c.push(Ie,Be,be),c.push(Be,ue,be),j+=6}a.addGroup(m,j,C),m+=j,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Xo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function hi(s){const e={};for(let t=0;t<s.length;t++){const n=Xo(s[t]);for(const i in n)e[i]=n[i]}return e}function I1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function B0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Jt.workingColorSpace}const D1={clone:Xo,merge:hi};var N1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N1,this.fragmentShader=U1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xo(e.uniforms),this.uniformsGroups=I1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class H0 extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=qs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lr=new O,jd=new tt,$d=new tt;class Zn extends H0{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,jd,$d),t.subVectors($d,jd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const mo=-90,go=1;class k1 extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Zn(mo,go,e,t);i.layers=this.layers,this.add(i);const r=new Zn(mo,go,e,t);r.layers=this.layers,this.add(r);const o=new Zn(mo,go,e,t);o.layers=this.layers,this.add(o);const a=new Zn(mo,go,e,t);a.layers=this.layers,this.add(a);const c=new Zn(mo,go,e,t);c.layers=this.layers,this.add(c);const l=new Zn(mo,go,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===qs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===El)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class V0 extends Pn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Bo,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class F1 extends wr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new V0(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_i}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $s(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Xo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pi,blending:yr});r.uniforms.tEquirect.value=t;const o=new lt(i,r),a=t.minFilter;return t.minFilter===Xs&&(t.minFilter=_i),new k1(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class br{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(e),this.near=t,this.far=n}clone(){return new br(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class G0 extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gf,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ui=new O;class Gr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ln(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ns(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ns(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ns(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ns(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Gr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class W0 extends Hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let xo;const ba=new O,vo=new O,yo=new O,_o=new tt,Ma=new tt,X0=new bt,Yc=new O,wa=new O,jc=new O,Kd=new tt,Pu=new tt,Zd=new tt;class z1 extends fn{constructor(e=new W0){if(super(),this.isSprite=!0,this.type="Sprite",xo===void 0){xo=new on;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hh(t,5);xo.setIndex([0,1,2,0,2,3]),xo.setAttribute("position",new Gr(n,3,0,!1)),xo.setAttribute("uv",new Gr(n,2,3,!1))}this.geometry=xo,this.material=e,this.center=new tt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vo.setFromMatrixScale(this.matrixWorld),X0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vo.multiplyScalar(-yo.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;$c(Yc.set(-.5,-.5,0),yo,o,vo,i,r),$c(wa.set(.5,-.5,0),yo,o,vo,i,r),$c(jc.set(.5,.5,0),yo,o,vo,i,r),Kd.set(0,0),Pu.set(1,0),Zd.set(1,1);let a=e.ray.intersectTriangle(Yc,wa,jc,!1,ba);if(a===null&&($c(wa.set(-.5,.5,0),yo,o,vo,i,r),Pu.set(0,1),a=e.ray.intersectTriangle(Yc,jc,wa,!1,ba),a===null))return;const c=e.ray.origin.distanceTo(ba);c<e.near||c>e.far||t.push({distance:c,point:ba.clone(),uv:Ri.getInterpolation(ba,Yc,wa,jc,Kd,Pu,Zd,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function $c(s,e,t,n,i,r){_o.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ma.x=r*_o.x-i*_o.y,Ma.y=i*_o.x+r*_o.y):Ma.copy(_o),s.copy(e),s.x+=Ma.x,s.y+=Ma.y,s.applyMatrix4(X0)}const Jd=new O,Qd=new jt,ep=new jt,O1=new O,tp=new bt,Kc=new O,Lu=new rs,np=new bt,Iu=new Vr;class tc extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=df,this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kc),this.boundingBox.expandByPoint(Kc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rs),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kc),this.boundingSphere.expandByPoint(Kc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lu.copy(this.boundingSphere),Lu.applyMatrix4(i),e.ray.intersectsSphere(Lu)!==!1&&(np.copy(i).invert(),Iu.copy(e.ray).applyMatrix4(np),!(this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new jt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Qd.fromBufferAttribute(i.attributes.skinIndex,e),ep.fromBufferAttribute(i.attributes.skinWeight,e),Jd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=ep.getComponent(r);if(o!==0){const a=Qd.getComponent(r);tp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(O1.copy(Jd).applyMatrix4(tp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class q0 extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class dh extends Pn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=mi,u=mi,f,d){super(null,o,a,c,l,u,i,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ip=new bt,B1=new bt;class ph{constructor(e=[],t=[]){this.uuid=Bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new bt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:B1;ip.multiplyMatrices(a,t[r]),ip.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ph(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new dh(t,e,e,Oi,is);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new q0),this.bones.push(o),this.boneInverses.push(new bt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Wf extends xn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bo=new bt,sp=new bt,Zc=[],rp=new On,H1=new bt,Sa=new lt,Ea=new rs;class Gi extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,H1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bo),rp.copy(e.boundingBox).applyMatrix4(bo),this.boundingBox.union(rp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bo),Ea.copy(e.boundingSphere).applyMatrix4(bo),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),e.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,bo),sp.multiplyMatrices(n,bo),Sa.matrixWorld=sp,Sa.raycast(e,Zc);for(let o=0,a=Zc.length;o<a;o++){const c=Zc[o];c.instanceId=r,c.object=this,t.push(c)}Zc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new dh(new Float32Array(i*this.count),i,this.count,Cl,is));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Du=new O,V1=new O,G1=new Dt;class dr{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Du.subVectors(n,t).cross(V1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Du),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||G1.getNormalMatrix(e),i=this.coplanarPoint(Du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pr=new rs,Jc=new O;class Pl{constructor(e=new dr,t=new dr,n=new dr,i=new dr,r=new dr,o=new dr){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qs){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],d=i[7],m=i[8],x=i[9],M=i[10],g=i[11],p=i[12],E=i[13],b=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,g-m,v-p).normalize(),n[1].setComponents(c+r,d+l,g+m,v+p).normalize(),n[2].setComponents(c+o,d+u,g+x,v+E).normalize(),n[3].setComponents(c-o,d-u,g-x,v-E).normalize(),n[4].setComponents(c-a,d-f,g-M,v-b).normalize(),t===qs)n[5].setComponents(c+a,d+f,g+M,v+b).normalize();else if(t===El)n[5].setComponents(a,f,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){return Pr.center.set(0,0,0),Pr.radius=.7071067811865476,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Jc.x=i.normal.x>0?e.max.x:e.min.x,Jc.y=i.normal.y>0?e.max.y:e.min.y,Jc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Jc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ll extends Hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tl=new O,Al=new O,op=new bt,Ta=new Vr,Qc=new rs,Nu=new O,ap=new O;class mh extends fn{constructor(e=new on,t=new Ll){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Tl.fromBufferAttribute(t,i-1),Al.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Tl.distanceTo(Al);e.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qc.copy(n.boundingSphere),Qc.applyMatrix4(i),Qc.radius+=r,e.ray.intersectsSphere(Qc)===!1)return;op.copy(i).invert(),Ta.copy(e.ray).applyMatrix4(op);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let M=m,g=x-1;M<g;M+=l){const p=u.getX(M),E=u.getX(M+1),b=el(this,e,Ta,c,p,E);b&&t.push(b)}if(this.isLineLoop){const M=u.getX(x-1),g=u.getX(m),p=el(this,e,Ta,c,M,g);p&&t.push(p)}}else{const m=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let M=m,g=x-1;M<g;M+=l){const p=el(this,e,Ta,c,M,M+1);p&&t.push(p)}if(this.isLineLoop){const M=el(this,e,Ta,c,x-1,m);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function el(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Tl.fromBufferAttribute(o,i),Al.fromBufferAttribute(o,r),t.distanceSqToSegment(Tl,Al,Nu,ap)>n)return;Nu.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Nu);if(!(c<e.near||c>e.far))return{distance:c,point:ap.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const cp=new O,lp=new O;class gh extends mh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)cp.fromBufferAttribute(t,i),lp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+cp.distanceTo(lp);e.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class W1 extends mh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Y0 extends Hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const up=new bt,Xf=new Vr,tl=new rs,nl=new O;class xh extends fn{constructor(e=new on,t=new Y0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(i),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;up.copy(i).invert(),Xf.copy(e.ray).applyMatrix4(up);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=d,M=m;x<M;x++){const g=l.getX(x);nl.fromBufferAttribute(f,g),fp(nl,g,c,i,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,M=m;x<M;x++)nl.fromBufferAttribute(f,x),fp(nl,x,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fp(s,e,t,n,i,r,o){const a=Xf.distanceSqToPoint(s);if(a<t){const c=new O;Xf.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class et extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class yl extends Pn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class j0 extends Pn{constructor(e,t,n,i,r,o,a,c,l,u=No){if(u!==No&&u!==Go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===No&&(n=Hr),n===void 0&&u===Go&&(n=Vo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:mi,this.minFilter=c!==void 0?c:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Es{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,m=(o-u)/d;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new tt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new O,i=[],r=[],o=[],a=new O,c=new bt;for(let m=0;m<=e;m++){const x=m/e;i[m]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(zt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(zt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],m*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vh extends Es{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new tt){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*f+this.aX,l=d*f+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class X1 extends vh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,m*=u,i(o,a,d,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const il=new O,Uu=new yh,ku=new yh,Fu=new yh;class q1 extends Es{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(il.subVectors(i[0],i[1]).add(i[0]),l=il);const f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(il.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=il),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);M<1e-4&&(M=1),x<1e-4&&(x=M),g<1e-4&&(g=M),Uu.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,x,M,g),ku.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,x,M,g),Fu.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,x,M,g)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),ku.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Fu.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(Uu.calc(c),ku.calc(c),Fu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hp(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Y1(s,e){const t=1-s;return t*t*e}function j1(s,e){return 2*(1-s)*s*e}function $1(s,e){return s*s*e}function Ha(s,e,t,n){return Y1(s,e)+j1(s,t)+$1(s,n)}function K1(s,e){const t=1-s;return t*t*t*e}function Z1(s,e){const t=1-s;return 3*t*t*s*e}function J1(s,e){return 3*(1-s)*s*s*e}function Q1(s,e){return s*s*s*e}function Va(s,e,t,n,i){return K1(s,e)+Z1(s,t)+J1(s,n)+Q1(s,i)}class $0 extends Es{constructor(e=new tt,t=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new tt){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Va(e,i.x,r.x,o.x,a.x),Va(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ex extends Es{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Va(e,i.x,r.x,o.x,a.x),Va(e,i.y,r.y,o.y,a.y),Va(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class K0 extends Es{constructor(e=new tt,t=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new tt){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new tt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tx extends Es{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Z0 extends Es{constructor(e=new tt,t=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new tt){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ha(e,i.x,r.x,o.x),Ha(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nx extends Es{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ha(e,i.x,r.x,o.x),Ha(e,i.y,r.y,o.y),Ha(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class J0 extends Es{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new tt){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(hp(a,c.x,l.x,u.x,f.x),hp(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new tt().fromArray(i))}return this}}var qf=Object.freeze({__proto__:null,ArcCurve:X1,CatmullRomCurve3:q1,CubicBezierCurve:$0,CubicBezierCurve3:ex,EllipseCurve:vh,LineCurve:K0,LineCurve3:tx,QuadraticBezierCurve:Z0,QuadraticBezierCurve3:nx,SplineCurve:J0});class ix extends Es{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qf[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new qf[i.type]().fromJSON(i))}return this}}class dp extends ix{constructor(e){super(),this.type="Path",this.currentPoint=new tt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new K0(this.currentPoint.clone(),new tt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Z0(this.currentPoint.clone(),new tt(e,t),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new $0(this.currentPoint.clone(),new tt(e,t),new tt(n,i),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new J0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new vh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _h extends on{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new O,u=new tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _h(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vi extends on{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],d=[],m=[];let x=0;const M=[],g=n/2;let p=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(m,2));function E(){const v=new O,P=new O;let S=0;const T=(t-e)/n;for(let L=0;L<=r;L++){const C=[],R=L/r,z=R*(t-e)+e;for(let N=0;N<=i;N++){const k=N/i,H=k*c+a,q=Math.sin(H),X=Math.cos(H);P.x=z*q,P.y=-R*n+g,P.z=z*X,f.push(P.x,P.y,P.z),v.set(q,T,X).normalize(),d.push(v.x,v.y,v.z),m.push(k,1-R),C.push(x++)}M.push(C)}for(let L=0;L<i;L++)for(let C=0;C<r;C++){const R=M[C][L],z=M[C+1][L],N=M[C+1][L+1],k=M[C][L+1];(e>0||C!==0)&&(u.push(R,z,k),S+=3),(t>0||C!==r-1)&&(u.push(z,N,k),S+=3)}l.addGroup(p,S,0),p+=S}function b(v){const P=x,S=new tt,T=new O;let L=0;const C=v===!0?e:t,R=v===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,g*R,0),d.push(0,R,0),m.push(.5,.5),x++;const z=x;for(let N=0;N<=i;N++){const H=N/i*c+a,q=Math.cos(H),X=Math.sin(H);T.x=C*X,T.y=g*R,T.z=C*q,f.push(T.x,T.y,T.z),d.push(0,R,0),S.x=q*.5+.5,S.y=X*.5*R+.5,m.push(S.x,S.y),x++}for(let N=0;N<i;N++){const k=P+N,H=z+N;v===!0?u.push(H,H+1,k):u.push(H+1,H,k),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Il extends Vi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Il(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dl extends on{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const b=new O,v=new O,P=new O;for(let S=0;S<t.length;S+=3)m(t[S+0],b),m(t[S+1],v),m(t[S+2],P),c(b,v,P,E)}function c(E,b,v,P){const S=P+1,T=[];for(let L=0;L<=S;L++){T[L]=[];const C=E.clone().lerp(v,L/S),R=b.clone().lerp(v,L/S),z=S-L;for(let N=0;N<=z;N++)N===0&&L===S?T[L][N]=C:T[L][N]=C.clone().lerp(R,N/z)}for(let L=0;L<S;L++)for(let C=0;C<2*(S-L)-1;C++){const R=Math.floor(C/2);C%2===0?(d(T[L][R+1]),d(T[L+1][R]),d(T[L][R])):(d(T[L][R+1]),d(T[L+1][R+1]),d(T[L+1][R]))}}function l(E){const b=new O;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(E),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){const E=new O;for(let b=0;b<r.length;b+=3){E.x=r[b+0],E.y=r[b+1],E.z=r[b+2];const v=g(E)/2/Math.PI+.5,P=p(E)/Math.PI+.5;o.push(v,1-P)}x(),f()}function f(){for(let E=0;E<o.length;E+=6){const b=o[E+0],v=o[E+2],P=o[E+4],S=Math.max(b,v,P),T=Math.min(b,v,P);S>.9&&T<.1&&(b<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),P<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function m(E,b){const v=E*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function x(){const E=new O,b=new O,v=new O,P=new O,S=new tt,T=new tt,L=new tt;for(let C=0,R=0;C<r.length;C+=9,R+=6){E.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),S.set(o[R+0],o[R+1]),T.set(o[R+2],o[R+3]),L.set(o[R+4],o[R+5]),P.copy(E).add(b).add(v).divideScalar(3);const z=g(P);M(S,R+0,E,z),M(T,R+2,b,z),M(L,R+4,v,z)}}function M(E,b,v,P){P<0&&E.x===1&&(o[b]=E.x-1),v.x===0&&v.z===0&&(o[b]=P/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.vertices,e.indices,e.radius,e.details)}}class Nl extends dp{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new dp().fromJSON(i))}return this}}const sx={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Q0(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,d,m;if(n&&(r=lx(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let x=t;x<i;x+=t)f=s[x],d=s[x+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>u&&(u=d);m=Math.max(l-a,u-c),m=m!==0?32767/m:0}return Ka(r,o,t,a,c,m,0),o}};function Q0(s,e,t,n,i){let r,o;if(i===_x(s,e,t,n)>0)for(r=e;r<t;r+=n)o=pp(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=pp(r,s[r],s[r+1],o);return o&&Ul(o,o.next)&&(Ja(o),o=o.next),o}function Wr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ul(t,t.next)||Cn(t.prev,t,t.next)===0)){if(Ja(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ka(s,e,t,n,i,r,o){if(!s)return;!o&&r&&px(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?ox(s,n,i,r):rx(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ja(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=ax(Wr(s),e,t),Ka(s,e,t,n,i,r,2)):o===2&&cx(s,e,t,n,i,r):Ka(Wr(s),e,t,n,i,r,1);break}}}function rx(s){const e=s.prev,t=s,n=s.next;if(Cn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=d&&x.y>=f&&x.y<=m&&Co(i,a,r,c,o,l,x.x,x.y)&&Cn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ox(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Cn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,d=o.y,m=a<c?a<l?a:l:c<l?c:l,x=u<f?u<d?u:d:f<d?f:d,M=a>c?a>l?a:l:c>l?c:l,g=u>f?u>d?u:d:f>d?f:d,p=Yf(m,x,e,t,n),E=Yf(M,g,e,t,n);let b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=E;){if(b.x>=m&&b.x<=M&&b.y>=x&&b.y<=g&&b!==i&&b!==o&&Co(a,u,c,f,l,d,b.x,b.y)&&Cn(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=m&&v.x<=M&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&Co(a,u,c,f,l,d,v.x,v.y)&&Cn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=m&&b.x<=M&&b.y>=x&&b.y<=g&&b!==i&&b!==o&&Co(a,u,c,f,l,d,b.x,b.y)&&Cn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=E;){if(v.x>=m&&v.x<=M&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&Co(a,u,c,f,l,d,v.x,v.y)&&Cn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ax(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Ul(i,r)&&em(i,n,n.next,r)&&Za(i,r)&&Za(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ja(n),Ja(n.next),n=s=r),n=n.next}while(n!==s);return Wr(n)}function cx(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xx(o,a)){let c=tm(o,a);o=Wr(o,o.next),c=Wr(c,c.next),Ka(o,e,t,n,i,r,0),Ka(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function lx(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Q0(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(gx(l));for(i.sort(ux),r=0;r<i.length;r++)t=fx(i[r],t);return t}function ux(s,e){return s.x-e.x}function fx(s,e){const t=hx(s,e);if(!t)return e;const n=tm(t,s);return Wr(n,n.next),Wr(t,t.next)}function hx(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Co(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Za(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&dx(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function dx(s,e){return Cn(s.prev,s,e.prev)<0&&Cn(e.next,s,s.next)<0}function px(s,e,t,n){let i=s;do i.z===0&&(i.z=Yf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,mx(i)}function mx(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Yf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function gx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Co(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function xx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!vx(s,e)&&(Za(s,e)&&Za(e,s)&&yx(s,e)&&(Cn(s.prev,s,e.prev)||Cn(s,e.prev,e))||Ul(s,e)&&Cn(s.prev,s,s.next)>0&&Cn(e.prev,e,e.next)>0)}function Cn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ul(s,e){return s.x===e.x&&s.y===e.y}function em(s,e,t,n){const i=rl(Cn(s,e,t)),r=rl(Cn(s,e,n)),o=rl(Cn(t,n,s)),a=rl(Cn(t,n,e));return!!(i!==r&&o!==a||i===0&&sl(s,t,e)||r===0&&sl(s,n,e)||o===0&&sl(t,s,n)||a===0&&sl(t,e,n))}function sl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function rl(s){return s>0?1:s<0?-1:0}function vx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&em(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Za(s,e){return Cn(s.prev,s,s.next)<0?Cn(s,e,s.next)>=0&&Cn(s,s.prev,e)>=0:Cn(s,e,s.prev)<0||Cn(s,s.next,e)<0}function yx(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function tm(s,e){const t=new jf(s.i,s.x,s.y),n=new jf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pp(s,e,t,n){const i=new jf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ja(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function jf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _x(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Ga{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Ga.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];mp(e),gp(n,e);let o=e.length;t.forEach(mp);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,gp(n,t[c]);const a=sx.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function mp(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function gp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class nc extends on{constructor(e=new Nl([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:bx;let b,v=!1,P,S,T,L;p&&(b=p.getSpacedPoints(u),v=!0,d=!1,P=p.computeFrenetFrames(u,!1),S=new O,T=new O,L=new O),d||(g=0,m=0,x=0,M=0);const C=a.extractPoints(l);let R=C.shape;const z=C.holes;if(!Ga.isClockWise(R)){R=R.reverse();for(let me=0,_=z.length;me<_;me++){const V=z[me];Ga.isClockWise(V)&&(z[me]=V.reverse())}}const k=Ga.triangulateShape(R,z),H=R;for(let me=0,_=z.length;me<_;me++){const V=z[me];R=R.concat(V)}function q(me,_,V){return _||console.error("THREE.ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(_,V)}const X=R.length,K=k.length;function j(me,_,V){let xe,ce,Ne;const Ee=me.x-_.x,Ze=me.y-_.y,se=V.x-me.x,U=V.y-me.y,D=Ee*Ee+Ze*Ze,Z=Ee*U-Ze*se;if(Math.abs(Z)>Number.EPSILON){const pe=Math.sqrt(D),Ce=Math.sqrt(se*se+U*U),Me=_.x-Ze/pe,qe=_.y+Ee/pe,Ye=V.x-U/Ce,fe=V.y+se/Ce,We=((Ye-Me)*U-(fe-qe)*se)/(Ee*U-Ze*se);xe=Me+Ee*We-me.x,ce=qe+Ze*We-me.y;const $=xe*xe+ce*ce;if($<=2)return new tt(xe,ce);Ne=Math.sqrt($/2)}else{let pe=!1;Ee>Number.EPSILON?se>Number.EPSILON&&(pe=!0):Ee<-Number.EPSILON?se<-Number.EPSILON&&(pe=!0):Math.sign(Ze)===Math.sign(U)&&(pe=!0),pe?(xe=-Ze,ce=Ee,Ne=Math.sqrt(D)):(xe=Ee,ce=Ze,Ne=Math.sqrt(D/2))}return new tt(xe/Ne,ce/Ne)}const ae=[];for(let me=0,_=H.length,V=_-1,xe=me+1;me<_;me++,V++,xe++)V===_&&(V=0),xe===_&&(xe=0),ae[me]=j(H[me],H[V],H[xe]);const he=[];let de,Ie=ae.concat();for(let me=0,_=z.length;me<_;me++){const V=z[me];de=[];for(let xe=0,ce=V.length,Ne=ce-1,Ee=xe+1;xe<ce;xe++,Ne++,Ee++)Ne===ce&&(Ne=0),Ee===ce&&(Ee=0),de[xe]=j(V[xe],V[Ne],V[Ee]);he.push(de),Ie=Ie.concat(de)}for(let me=0;me<g;me++){const _=me/g,V=m*Math.cos(_*Math.PI/2),xe=x*Math.sin(_*Math.PI/2)+M;for(let ce=0,Ne=H.length;ce<Ne;ce++){const Ee=q(H[ce],ae[ce],xe);ie(Ee.x,Ee.y,-V)}for(let ce=0,Ne=z.length;ce<Ne;ce++){const Ee=z[ce];de=he[ce];for(let Ze=0,se=Ee.length;Ze<se;Ze++){const U=q(Ee[Ze],de[Ze],xe);ie(U.x,U.y,-V)}}}const Be=x+M;for(let me=0;me<X;me++){const _=d?q(R[me],Ie[me],Be):R[me];v?(T.copy(P.normals[0]).multiplyScalar(_.x),S.copy(P.binormals[0]).multiplyScalar(_.y),L.copy(b[0]).add(T).add(S),ie(L.x,L.y,L.z)):ie(_.x,_.y,0)}for(let me=1;me<=u;me++)for(let _=0;_<X;_++){const V=d?q(R[_],Ie[_],Be):R[_];v?(T.copy(P.normals[me]).multiplyScalar(V.x),S.copy(P.binormals[me]).multiplyScalar(V.y),L.copy(b[me]).add(T).add(S),ie(L.x,L.y,L.z)):ie(V.x,V.y,f/u*me)}for(let me=g-1;me>=0;me--){const _=me/g,V=m*Math.cos(_*Math.PI/2),xe=x*Math.sin(_*Math.PI/2)+M;for(let ce=0,Ne=H.length;ce<Ne;ce++){const Ee=q(H[ce],ae[ce],xe);ie(Ee.x,Ee.y,f+V)}for(let ce=0,Ne=z.length;ce<Ne;ce++){const Ee=z[ce];de=he[ce];for(let Ze=0,se=Ee.length;Ze<se;Ze++){const U=q(Ee[Ze],de[Ze],xe);v?ie(U.x,U.y+b[u-1].y,b[u-1].x+V):ie(U.x,U.y,f+V)}}}ue(),be();function ue(){const me=i.length/3;if(d){let _=0,V=X*_;for(let xe=0;xe<K;xe++){const ce=k[xe];y(ce[2]+V,ce[1]+V,ce[0]+V)}_=u+g*2,V=X*_;for(let xe=0;xe<K;xe++){const ce=k[xe];y(ce[0]+V,ce[1]+V,ce[2]+V)}}else{for(let _=0;_<K;_++){const V=k[_];y(V[2],V[1],V[0])}for(let _=0;_<K;_++){const V=k[_];y(V[0]+X*u,V[1]+X*u,V[2]+X*u)}}n.addGroup(me,i.length/3-me,0)}function be(){const me=i.length/3;let _=0;ee(H,_),_+=H.length;for(let V=0,xe=z.length;V<xe;V++){const ce=z[V];ee(ce,_),_+=ce.length}n.addGroup(me,i.length/3-me,1)}function ee(me,_){let V=me.length;for(;--V>=0;){const xe=V;let ce=V-1;ce<0&&(ce=me.length-1);for(let Ne=0,Ee=u+g*2;Ne<Ee;Ne++){const Ze=X*Ne,se=X*(Ne+1),U=_+xe+Ze,D=_+ce+Ze,Z=_+ce+se,pe=_+xe+se;ze(U,D,Z,pe)}}}function ie(me,_,V){c.push(me),c.push(_),c.push(V)}function y(me,_,V){I(me),I(_),I(V);const xe=i.length/3,ce=E.generateTopUV(n,i,xe-3,xe-2,xe-1);Xe(ce[0]),Xe(ce[1]),Xe(ce[2])}function ze(me,_,V,xe){I(me),I(_),I(xe),I(_),I(V),I(xe);const ce=i.length/3,Ne=E.generateSideWallUV(n,i,ce-6,ce-3,ce-2,ce-1);Xe(Ne[0]),Xe(Ne[1]),Xe(Ne[3]),Xe(Ne[1]),Xe(Ne[2]),Xe(Ne[3])}function I(me){i.push(c[me*3+0]),i.push(c[me*3+1]),i.push(c[me*3+2])}function Xe(me){r.push(me.x),r.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Mx(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new qf[i.type]().fromJSON(i)),new nc(n,e.options)}}const bx={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new tt(r,o),new tt(a,c),new tt(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[i*3],m=e[i*3+1],x=e[i*3+2],M=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new tt(o,1-c),new tt(l,1-f),new tt(d,1-x),new tt(M,1-p)]:[new tt(a,1-c),new tt(u,1-f),new tt(m,1-x),new tt(g,1-p)]}};function Mx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class bh extends Dl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bh(e.radius,e.detail)}}class ic extends Dl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ic(e.radius,e.detail)}}class js extends on{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,d=t/c,m=[],x=[],M=[],g=[];for(let p=0;p<u;p++){const E=p*d-o;for(let b=0;b<l;b++){const v=b*f-r;x.push(v,-E,0),M.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){const b=E+l*p,v=E+l*(p+1),P=E+1+l*(p+1),S=E+1+l*p;m.push(b,v,S),m.push(v,P,S)}this.setIndex(m),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(M,3)),this.setAttribute("uv",new $t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.width,e.height,e.widthSegments,e.heightSegments)}}class sc extends on{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const d=(t-e)/i,m=new O,x=new tt;for(let M=0;M<=i;M++){for(let g=0;g<=n;g++){const p=r+g/n*o;m.x=f*Math.cos(p),m.y=f*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,u.push(x.x,x.y)}f+=d}for(let M=0;M<i;M++){const g=M*(n+1);for(let p=0;p<n;p++){const E=p+g,b=E,v=E+n+1,P=E+n+2,S=E+1;a.push(b,v,S),a.push(v,P,S)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xr extends on{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new O,d=new O,m=[],x=[],M=[],g=[];for(let p=0;p<=n;p++){const E=[],b=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){const S=P/t;f.x=-e*Math.cos(i+S*r)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(i+S*r)*Math.sin(o+b*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),g.push(S+v,1-b),E.push(l++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){const b=u[p][E+1],v=u[p][E],P=u[p+1][E],S=u[p+1][E+1];(p!==0||o>0)&&m.push(b,v,S),(p!==n-1||c<Math.PI)&&m.push(v,P,S)}this.setIndex(m),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(M,3)),this.setAttribute("uv",new $t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ko extends on{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new O,f=new O,d=new O;for(let m=0;m<=n;m++)for(let x=0;x<=i;x++){const M=x/i*r,g=m/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(x/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){const M=(i+1)*m+x-1,g=(i+1)*(m-1)+x-1,p=(i+1)*(m-1)+x,E=(i+1)*m+x;o.push(M,g,E),o.push(g,p,E)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Xn extends Hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=I0,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ts extends Xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class wx extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sx extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ol(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ex(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Tx(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function xp(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function nm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class rc{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ax extends rc{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rd:r=e,a=2*t-n;break;case Cd:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rd:o=e,c=2*n-t;break;case Cd:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-t)/(i-t),M=x*x,g=M*x,p=-d*g+2*d*M-d*x,E=(1+d)*g+(-1.5-2*d)*M+(-.5+d)*x+1,b=(-1-m)*g+(1.5+m)*M+.5*x,v=m*g-m*M;for(let P=0;P!==a;++P)r[P]=p*o[u+P]+E*o[l+P]+b*o[c+P]+v*o[f+P];return r}}class Rx extends rc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}}class Cx extends rc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class As{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ol(t,this.TimeBufferType),this.values=ol(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ol(e.times,Array),values:ol(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ax(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ya:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case uu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return uu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Ex(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===uu,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,d=f-n,m=f+n;for(let x=0;x!==n;++x){const M=t[f+x];if(M!==t[d+x]||M!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}As.prototype.TimeBufferType=Float32Array;As.prototype.ValueBufferType=Float32Array;As.prototype.DefaultInterpolation=ja;class Jo extends As{constructor(e,t,n){super(e,t,n)}}Jo.prototype.ValueTypeName="bool";Jo.prototype.ValueBufferType=Array;Jo.prototype.DefaultInterpolation=Ya;Jo.prototype.InterpolantFactoryMethodLinear=void 0;Jo.prototype.InterpolantFactoryMethodSmooth=void 0;class im extends As{}im.prototype.ValueTypeName="color";class qo extends As{}qo.prototype.ValueTypeName="number";class Px extends rc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Ss.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Yo extends As{InterpolantFactoryMethodLinear(e){return new Px(this.times,this.values,this.getValueSize(),e)}}Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;class Qo extends As{constructor(e,t,n){super(e,t,n)}}Qo.prototype.ValueTypeName="string";Qo.prototype.ValueBufferType=Array;Qo.prototype.DefaultInterpolation=Ya;Qo.prototype.InterpolantFactoryMethodLinear=void 0;Qo.prototype.InterpolantFactoryMethodSmooth=void 0;class jo extends As{}jo.prototype.ValueTypeName="vector";class Lx{constructor(e="",t=-1,n=[],i=Fg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Bi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Dx(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(As.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Tx(c);c=xp(c,1,u),l=xp(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new qo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let d=i[f];d||(i[f]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,d,m,x,M){if(m.length!==0){const g=[],p=[];nm(m,g,p,x),g.length!==0&&M.push(new f(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const d=l[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const m={};let x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let M=0;M<d[x].morphTargets.length;M++)m[d[x].morphTargets[M]]=-1;for(const M in m){const g=[],p=[];for(let E=0;E!==d[x].morphTargets.length;++E){const b=d[x];g.push(b.time),p.push(b.morphTarget===M?1:0)}i.push(new qo(".morphTargetInfluence["+M+"]",g,p))}c=m.length*o}else{const m=".bones["+t[f].name+"]";n(jo,m+".position",d,"pos",i),n(Yo,m+".quaternion",d,"rot",i),n(jo,m+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ix(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qo;case"vector":case"vector2":case"vector3":case"vector4":return jo;case"color":return im;case"quaternion":return Yo;case"bool":case"boolean":return Jo;case"string":return Qo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Dx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Ix(s.type);if(s.times===void 0){const t=[],n=[];nm(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const vr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Nx{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){const m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const Ux=new Nx;class ea{constructor(e){this.manager=e!==void 0?e:Ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ea.DEFAULT_MATERIAL_NAME="__DEFAULT";const Vs={};class kx extends Error{constructor(e,t){super(e),this.response=t}}class sm extends ea{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=vr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Vs[e]!==void 0){Vs[e].push({onLoad:t,onProgress:n,onError:i});return}Vs[e]=[],Vs[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Vs[e],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=d?parseInt(d):0,x=m!==0;let M=0;const g=new ReadableStream({start(p){E();function E(){f.read().then(({done:b,value:v})=>{if(b)p.close();else{M+=v.byteLength;const P=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:m});for(let S=0,T=u.length;S<T;S++){const L=u[S];L.onProgress&&L.onProgress(P)}p.enqueue(v),E()}},b=>{p.error(b)})}}});return new Response(g)}else throw new kx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(d);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{vr.add(e,l);const u=Vs[e];delete Vs[e];for(let f=0,d=u.length;f<d;f++){const m=u[f];m.onLoad&&m.onLoad(l)}}).catch(l=>{const u=Vs[e];if(u===void 0)throw this.manager.itemError(e),l;delete Vs[e];for(let f=0,d=u.length;f<d;f++){const m=u[f];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Fx extends ea{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=vr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=$a("img");function c(){u(),vr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Mh extends ea{constructor(e){super(e)}load(e,t,n,i){const r=new Pn,o=new Fx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class oc extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Qa extends oc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const zu=new bt,vp=new O,yp=new O;class wh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(vp),yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yp),t.updateMatrixWorld(),zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class zx extends wh{constructor(){super(new Zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Wo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ox extends oc{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const _p=new bt,Aa=new O,Ou=new O;class Bx extends wh{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Aa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Aa),Ou.copy(n.position),Ou.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ou),n.updateMatrixWorld(),i.makeTranslation(-Aa.x,-Aa.y,-Aa.z),_p.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_p)}}class rm extends oc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Sh extends H0{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hx extends wh{constructor(){super(new Sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mr extends oc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Hx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Wa{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Vx extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Gx extends ea{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=vr.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return vr.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),vr.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});vr.add(e,c),r.manager.itemStart(e)}}class Wx extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Eh="\\[\\]\\.:\\/",Xx=new RegExp("["+Eh+"]","g"),Th="[^"+Eh+"]",qx="[^"+Eh.replace("\\.","")+"]",Yx=/((?:WC+[\/:])*)/.source.replace("WC",Th),jx=/(WCOD+)?/.source.replace("WCOD",qx),$x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),Kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),Zx=new RegExp("^"+Yx+jx+$x+Kx+"$"),Jx=["material","materials","bones","map"];class Qx{constructor(e,t,n){const i=n||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class un{constructor(e,t,n){this.path=t,this.parsedPath=n||un.parseTrackName(t),this.node=un.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new un.Composite(e,t,n):new un(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xx,"")}static parseTrackName(e){const t=Zx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Jx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=un.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}un.Composite=Qx;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ev extends hh{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const bp=new bt;class tv{constructor(e,t,n=0,i=1/0){this.ray=new Vr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new fh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(e,t=!0,n=[]){return $f(e,this,n,t),n.sort(Mp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)$f(e[i],this,n,t);return n.sort(Mp),n}}function Mp(s,e){return s.distance-e.distance}function $f(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)$f(r[o],e,t,!0)}}function wp(s,e,t,n){const i=nv(n);switch(t){case E0:return s*e;case A0:return s*e;case R0:return s*e*2;case Cl:return s*e/i.components*i.byteLength;case ah:return s*e/i.components*i.byteLength;case C0:return s*e*2/i.components*i.byteLength;case ch:return s*e*2/i.components*i.byteLength;case T0:return s*e*3/i.components*i.byteLength;case Oi:return s*e*4/i.components*i.byteLength;case lh:return s*e*4/i.components*i.byteLength;case pl:case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gl:case xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xf:case yf:return Math.max(s,16)*Math.max(e,8)/4;case gf:case vf:return Math.max(s,8)*Math.max(e,8)/2;case _f:case bf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Mf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ef:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Tf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Af:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Rf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Cf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Pf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Lf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case If:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Df:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Nf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Uf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case kf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case vl:case Ff:case zf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case P0:case Of:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Bf:case Hf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nv(s){switch(s){case ws:case M0:return{byteLength:1,components:1};case qa:case w0:case Ko:return{byteLength:2,components:1};case rh:case oh:return{byteLength:2,components:4};case Hr:case sh:case is:return{byteLength:4,components:1};case S0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ih);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function om(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function iv(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<f.length;m++){const x=f[d],M=f[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++d,f[d]=M)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){const M=f[m];s.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rv=`#ifdef USE_ALPHAHASH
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
#endif`,ov=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uv=`#ifdef USE_AOMAP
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
#endif`,fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hv=`#ifdef USE_BATCHING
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
#endif`,dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xv=`#ifdef USE_IRIDESCENCE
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
#endif`,vv=`#ifdef USE_BUMPMAP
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Av=`#define PI 3.141592653589793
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
} // validated`,Rv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cv=`vec3 transformedNormal = objectNormal;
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
#endif`,Pv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xv=`#ifdef USE_GRADIENTMAP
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
}`,qv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$v=`uniform bool receiveShadow;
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
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ty=`PhysicalMaterial material;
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
#endif`,ny=`struct PhysicalMaterial {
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
}`,iy=`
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ay=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dy=`#if defined( USE_POINTS_UV )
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
#endif`,py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,my=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`#ifdef USE_MORPHTARGETS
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
#endif`,_y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,My=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ty=`#ifdef USE_NORMALMAP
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
#endif`,Ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Yy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,u_=`#if DEPTH_PACKING == 3200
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
}`,f_=`#define DISTANCE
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
}`,h_=`#define DISTANCE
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,v_=`uniform vec3 diffuse;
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
}`,y_=`#define LAMBERT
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
}`,__=`#define LAMBERT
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
}`,b_=`#define MATCAP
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
}`,M_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,S_=`#define NORMAL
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
}`,E_=`#define PHONG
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
}`,T_=`#define PHONG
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
}`,A_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
}`,C_=`#define TOON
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
}`,P_=`#define TOON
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
}`,L_=`uniform float size;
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
}`,I_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,U_=`uniform float rotation;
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
}`,k_=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:sv,alphahash_pars_fragment:rv,alphamap_fragment:ov,alphamap_pars_fragment:av,alphatest_fragment:cv,alphatest_pars_fragment:lv,aomap_fragment:uv,aomap_pars_fragment:fv,batching_pars_vertex:hv,batching_vertex:dv,begin_vertex:pv,beginnormal_vertex:mv,bsdfs:gv,iridescence_fragment:xv,bumpmap_pars_fragment:vv,clipping_planes_fragment:yv,clipping_planes_pars_fragment:_v,clipping_planes_pars_vertex:bv,clipping_planes_vertex:Mv,color_fragment:wv,color_pars_fragment:Sv,color_pars_vertex:Ev,color_vertex:Tv,common:Av,cube_uv_reflection_fragment:Rv,defaultnormal_vertex:Cv,displacementmap_pars_vertex:Pv,displacementmap_vertex:Lv,emissivemap_fragment:Iv,emissivemap_pars_fragment:Dv,colorspace_fragment:Nv,colorspace_pars_fragment:Uv,envmap_fragment:kv,envmap_common_pars_fragment:Fv,envmap_pars_fragment:zv,envmap_pars_vertex:Ov,envmap_physical_pars_fragment:Kv,envmap_vertex:Bv,fog_vertex:Hv,fog_pars_vertex:Vv,fog_fragment:Gv,fog_pars_fragment:Wv,gradientmap_pars_fragment:Xv,lightmap_pars_fragment:qv,lights_lambert_fragment:Yv,lights_lambert_pars_fragment:jv,lights_pars_begin:$v,lights_toon_fragment:Zv,lights_toon_pars_fragment:Jv,lights_phong_fragment:Qv,lights_phong_pars_fragment:ey,lights_physical_fragment:ty,lights_physical_pars_fragment:ny,lights_fragment_begin:iy,lights_fragment_maps:sy,lights_fragment_end:ry,logdepthbuf_fragment:oy,logdepthbuf_pars_fragment:ay,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:ly,map_fragment:uy,map_pars_fragment:fy,map_particle_fragment:hy,map_particle_pars_fragment:dy,metalnessmap_fragment:py,metalnessmap_pars_fragment:my,morphinstance_vertex:gy,morphcolor_vertex:xy,morphnormal_vertex:vy,morphtarget_pars_vertex:yy,morphtarget_vertex:_y,normal_fragment_begin:by,normal_fragment_maps:My,normal_pars_fragment:wy,normal_pars_vertex:Sy,normal_vertex:Ey,normalmap_pars_fragment:Ty,clearcoat_normal_fragment_begin:Ay,clearcoat_normal_fragment_maps:Ry,clearcoat_pars_fragment:Cy,iridescence_pars_fragment:Py,opaque_fragment:Ly,packing:Iy,premultiplied_alpha_fragment:Dy,project_vertex:Ny,dithering_fragment:Uy,dithering_pars_fragment:ky,roughnessmap_fragment:Fy,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:By,shadowmap_vertex:Hy,shadowmask_pars_fragment:Vy,skinbase_vertex:Gy,skinning_pars_vertex:Wy,skinning_vertex:Xy,skinnormal_vertex:qy,specularmap_fragment:Yy,specularmap_pars_fragment:jy,tonemapping_fragment:$y,tonemapping_pars_fragment:Ky,transmission_fragment:Zy,transmission_pars_fragment:Jy,uv_pars_fragment:Qy,uv_pars_vertex:e_,uv_vertex:t_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:o_,cube_vert:a_,cube_frag:c_,depth_vert:l_,depth_frag:u_,distanceRGBA_vert:f_,distanceRGBA_frag:h_,equirect_vert:d_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:x_,meshbasic_frag:v_,meshlambert_vert:y_,meshlambert_frag:__,meshmatcap_vert:b_,meshmatcap_frag:M_,meshnormal_vert:w_,meshnormal_frag:S_,meshphong_vert:E_,meshphong_frag:T_,meshphysical_vert:A_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:P_,points_vert:L_,points_frag:I_,shadow_vert:D_,shadow_frag:N_,sprite_vert:U_,sprite_frag:k_},ct={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},_s={basic:{uniforms:hi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:hi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new xt(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:hi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:hi([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:hi([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new xt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:hi([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:hi([ct.points,ct.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:hi([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:hi([ct.common,ct.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:hi([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:hi([ct.sprite,ct.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:hi([ct.common,ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:hi([ct.lights,ct.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};_s.physical={uniforms:hi([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const al={r:0,b:0,g:0},Lr=new ss,F_=new bt;function z_(s,e,t,n,i,r,o){const a=new xt(0);let c=r===!0?0:1,l,u,f=null,d=0,m=null;function x(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function M(b){let v=!1;const P=x(b);P===null?p(a,c):P&&P.isColor&&(p(P,1),v=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,v){const P=x(v);P&&(P.isCubeTexture||P.mapping===Rl)?(u===void 0&&(u=new lt(new $s(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Xo(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Lr.copy(v.backgroundRotation),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(Lr)),u.material.toneMapped=Jt.getTransfer(P.colorSpace)!==mn,(f!==P||d!==P.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,f=P,d=P.version,m=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new lt(new js(2,2),new Bn({name:"BackgroundMaterial",uniforms:Xo(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(P.colorSpace)!==mn,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||d!==P.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=P,d=P.version,m=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(al,B0(s)),n.buffers.color.setClear(al.r,al.g,al.b,v,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:M,addToRenderList:g,dispose:E}}function O_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(R,z,N,k,H){let q=!1;const X=f(k,N,z);r!==X&&(r=X,l(r.object)),q=m(R,k,N,H),q&&x(R,k,N,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(R,z,N,k),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(R){return s.bindVertexArray(R)}function u(R){return s.deleteVertexArray(R)}function f(R,z,N){const k=N.wireframe===!0;let H=n[R.id];H===void 0&&(H={},n[R.id]=H);let q=H[z.id];q===void 0&&(q={},H[z.id]=q);let X=q[k];return X===void 0&&(X=d(c()),q[k]=X),X}function d(R){const z=[],N=[],k=[];for(let H=0;H<t;H++)z[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:k,object:R,attributes:{},index:null}}function m(R,z,N,k){const H=r.attributes,q=z.attributes;let X=0;const K=N.getAttributes();for(const j in K)if(K[j].location>=0){const he=H[j];let de=q[j];if(de===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(de=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(de=R.instanceColor)),he===void 0||he.attribute!==de||de&&he.data!==de.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function x(R,z,N,k){const H={},q=z.attributes;let X=0;const K=N.getAttributes();for(const j in K)if(K[j].location>=0){let he=q[j];he===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(he=R.instanceColor));const de={};de.attribute=he,he&&he.data&&(de.data=he.data),H[j]=de,X++}r.attributes=H,r.attributesNum=X,r.index=k}function M(){const R=r.newAttributes;for(let z=0,N=R.length;z<N;z++)R[z]=0}function g(R){p(R,0)}function p(R,z){const N=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;N[R]=1,k[R]===0&&(s.enableVertexAttribArray(R),k[R]=1),H[R]!==z&&(s.vertexAttribDivisor(R,z),H[R]=z)}function E(){const R=r.newAttributes,z=r.enabledAttributes;for(let N=0,k=z.length;N<k;N++)z[N]!==R[N]&&(s.disableVertexAttribArray(N),z[N]=0)}function b(R,z,N,k,H,q,X){X===!0?s.vertexAttribIPointer(R,z,N,H,q):s.vertexAttribPointer(R,z,N,k,H,q)}function v(R,z,N,k){M();const H=k.attributes,q=N.getAttributes(),X=z.defaultAttributeValues;for(const K in q){const j=q[K];if(j.location>=0){let ae=H[K];if(ae===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor)),ae!==void 0){const he=ae.normalized,de=ae.itemSize,Ie=e.get(ae);if(Ie===void 0)continue;const Be=Ie.buffer,ue=Ie.type,be=Ie.bytesPerElement,ee=ue===s.INT||ue===s.UNSIGNED_INT||ae.gpuType===sh;if(ae.isInterleavedBufferAttribute){const ie=ae.data,y=ie.stride,ze=ae.offset;if(ie.isInstancedInterleavedBuffer){for(let I=0;I<j.locationSize;I++)p(j.location+I,ie.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let I=0;I<j.locationSize;I++)g(j.location+I);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let I=0;I<j.locationSize;I++)b(j.location+I,de/j.locationSize,ue,he,y*be,(ze+de/j.locationSize*I)*be,ee)}else{if(ae.isInstancedBufferAttribute){for(let ie=0;ie<j.locationSize;ie++)p(j.location+ie,ae.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ie=0;ie<j.locationSize;ie++)g(j.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let ie=0;ie<j.locationSize;ie++)b(j.location+ie,de/j.locationSize,ue,he,de*be,de/j.locationSize*ie*be,ee)}}else if(X!==void 0){const he=X[K];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(j.location,he);break;case 3:s.vertexAttrib3fv(j.location,he);break;case 4:s.vertexAttrib4fv(j.location,he);break;default:s.vertexAttrib1fv(j.location,he)}}}}E()}function P(){L();for(const R in n){const z=n[R];for(const N in z){const k=z[N];for(const H in k)u(k[H].object),delete k[H];delete z[N]}delete n[R]}}function S(R){if(n[R.id]===void 0)return;const z=n[R.id];for(const N in z){const k=z[N];for(const H in k)u(k[H].object),delete k[H];delete z[N]}delete n[R.id]}function T(R){for(const z in n){const N=n[z];if(N[R.id]===void 0)continue;const k=N[R.id];for(const H in k)u(k[H].object),delete k[H];delete N[R.id]}}function L(){C(),o=!0,r!==i&&(r=i,l(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:g,disableUnusedAttributes:E}}function B_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];t.update(m,n,1)}function c(l,u,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],u[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let x=0;for(let M=0;M<f;M++)x+=u[M]*d[M];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function H_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Oi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const L=T===Ko&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ws&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==is&&!L)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=x>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:P,maxSamples:S}}function V_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new dr,a=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||n!==0||i;return i=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){const x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,p=s.get(f);if(!i||x===null||x.length===0||r&&!g)r?u(null):l();else{const E=r?0:n,b=E*4;let v=p.clippingState||null;c.value=v,v=u(x,d,b,m);for(let P=0;P!==b;++P)v[P]=t[P];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,m,x){const M=f!==null?f.length:0;let g=null;if(M!==0){if(g=c.value,x!==!0||g===null){const p=m+M*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=m;b!==M;++b,v+=4)o.copy(f[b]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function G_(s){let e=new WeakMap;function t(o,a){return a===pf?o.mapping=Bo:a===mf&&(o.mapping=Ho),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pf||a===mf)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new F1(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Po=4,Sp=[.125,.215,.35,.446,.526,.582],Fr=20,Bu=new Sh,Ep=new xt;let Hu=null,Vu=0,Gu=0,Wu=!1;const Ur=(1+Math.sqrt(5))/2,Mo=1/Ur,Tp=[new O(-Ur,Mo,0),new O(Ur,Mo,0),new O(-Mo,0,Ur),new O(Mo,0,Ur),new O(0,Ur,-Mo),new O(0,Ur,Mo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class Ap{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hu,Vu,Gu),this._renderer.xr.enabled=Wu,e.scissorTest=!1,cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bo||e.mapping===Ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Ko,format:Oi,colorSpace:gi,depthBuffer:!1},i=Rp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W_(r)),this._blurMaterial=X_(r,e,t)}return i}_compileMaterial(e){const t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Bu)}_sceneToCubeUV(e,t,n,i){const a=new Zn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ep),u.toneMapping=_r,u.autoClear=!1;const m=new Rn({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),x=new lt(new $s,m);let M=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,M=!0):(m.color.copy(Ep),M=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const b=this._cubeSize;cl(i,E*b,p>2?b:0,b,b),u.setRenderTarget(i),M&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Bo||e.mapping===Ho;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cp());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;cl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Bu)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tp[(i-r-1)%Tp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new lt(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Fr-1),M=r/x,g=isFinite(r)?1+Math.floor(u*M):Fr;g>Fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fr}`);const p=[];let E=0;for(let T=0;T<Fr;++T){const L=T/M,C=Math.exp(-L*L/2);p.push(C),T===0?E+=C:T<g&&(E+=2*C)}for(let T=0;T<p.length;T++)p[T]=p[T]/E;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=x,d.mipInt.value=b-n;const v=this._sizeLods[i],P=3*v*(i>b-Po?i-b+Po:0),S=4*(this._cubeSize-v);cl(t,P,S,3*v,2*v),c.setRenderTarget(t),c.render(f,Bu)}}function W_(s){const e=[],t=[],n=[];let i=s;const r=s-Po+1+Sp.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Po?c=Sp[o-s+Po-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,M=3,g=2,p=1,E=new Float32Array(M*x*m),b=new Float32Array(g*x*m),v=new Float32Array(p*x*m);for(let S=0;S<m;S++){const T=S%3*2/3-1,L=S>2?0:-1,C=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];E.set(C,M*x*S),b.set(d,g*x*S);const R=[S,S,S,S,S,S];v.set(R,p*x*S)}const P=new on;P.setAttribute("position",new xn(E,M)),P.setAttribute("uv",new xn(b,g)),P.setAttribute("faceIndex",new xn(v,p)),e.push(P),i>Po&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rp(s,e,t){const n=new wr(s,e,t);return n.texture.mapping=Rl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function X_(s,e,t){const n=new Float32Array(Fr),i=new O(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Cp(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Pp(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function q_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===pf||c===mf,u=c===Bo||c===Ho;if(l||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ap(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new Ap(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Y_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function j_(s,e,t,n){const i={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete i[d.id];const m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const m in d)e.update(d[m],s.ARRAY_BUFFER)}function l(f){const d=[],m=f.index,x=f.attributes.position;let M=0;if(m!==null){const E=m.array;M=m.version;for(let b=0,v=E.length;b<v;b+=3){const P=E[b+0],S=E[b+1],T=E[b+2];d.push(P,S,S,T,T,P)}}else if(x!==void 0){const E=x.array;M=x.version;for(let b=0,v=E.length/3-1;b<v;b+=3){const P=b+0,S=b+1,T=b+2;d.push(P,S,S,T,T,P)}}else return;const g=new(N0(d)?O0:z0)(d,1);g.version=M;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){const d=r.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function $_(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){s.drawElements(n,m,r,d*o),t.update(m,n,1)}function l(d,m,x){x!==0&&(s.drawElementsInstanced(n,m,r,d*o,x),t.update(m,n,x))}function u(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,n,1)}function f(d,m,x,M){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],M[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,M,0,x);let p=0;for(let E=0;E<x;E++)p+=m[E]*M[E];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function K_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Z_(s,e,t){const n=new WeakMap,i=new jt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let R=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",R)};var m=R;d!==void 0&&d.texture.dispose();const x=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),M===!0&&(v=2),g===!0&&(v=3);let P=a.attributes.position.count*v,S=1;P>e.maxTextureSize&&(S=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const T=new Float32Array(P*S*4*f),L=new k0(T,P,S,f);L.type=is,L.needsUpdate=!0;const C=v*4;for(let z=0;z<f;z++){const N=p[z],k=E[z],H=b[z],q=P*S*4*z;for(let X=0;X<N.count;X++){const K=X*C;x===!0&&(i.fromBufferAttribute(N,X),T[q+K+0]=i.x,T[q+K+1]=i.y,T[q+K+2]=i.z,T[q+K+3]=0),M===!0&&(i.fromBufferAttribute(k,X),T[q+K+4]=i.x,T[q+K+5]=i.y,T[q+K+6]=i.z,T[q+K+7]=0),g===!0&&(i.fromBufferAttribute(H,X),T[q+K+8]=i.x,T[q+K+9]=i.y,T[q+K+10]=i.z,T[q+K+11]=H.itemSize===4?i.w:1)}}d={count:f,texture:L,size:new tt(P,S)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<l.length;g++)x+=l[g];const M=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(s,"morphTargetBaseInfluence",M),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function J_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const am=new Pn,Lp=new j0(1,1),cm=new k0,lm=new b1,um=new V0,Ip=[],Dp=[],Np=new Float32Array(16),Up=new Float32Array(9),kp=new Float32Array(4);function ta(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ip[i];if(r===void 0&&(r=new Float32Array(i),Ip[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function qn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Yn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function kl(s,e){let t=Dp[e];t===void 0&&(t=new Int32Array(e),Dp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Q_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function e2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;s.uniform2fv(this.addr,e),Yn(t,e)}}function t2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qn(t,e))return;s.uniform3fv(this.addr,e),Yn(t,e)}}function n2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;s.uniform4fv(this.addr,e),Yn(t,e)}}function i2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yn(t,e)}else{if(qn(t,n))return;kp.set(n),s.uniformMatrix2fv(this.addr,!1,kp),Yn(t,n)}}function s2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yn(t,e)}else{if(qn(t,n))return;Up.set(n),s.uniformMatrix3fv(this.addr,!1,Up),Yn(t,n)}}function r2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yn(t,e)}else{if(qn(t,n))return;Np.set(n),s.uniformMatrix4fv(this.addr,!1,Np),Yn(t,n)}}function o2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function a2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;s.uniform2iv(this.addr,e),Yn(t,e)}}function c2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qn(t,e))return;s.uniform3iv(this.addr,e),Yn(t,e)}}function l2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;s.uniform4iv(this.addr,e),Yn(t,e)}}function u2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function f2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;s.uniform2uiv(this.addr,e),Yn(t,e)}}function h2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qn(t,e))return;s.uniform3uiv(this.addr,e),Yn(t,e)}}function d2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;s.uniform4uiv(this.addr,e),Yn(t,e)}}function p2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lp.compareFunction=D0,r=Lp):r=am,t.setTexture2D(e||r,i)}function m2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||lm,i)}function g2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||um,i)}function x2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||cm,i)}function v2(s){switch(s){case 5126:return Q_;case 35664:return e2;case 35665:return t2;case 35666:return n2;case 35674:return i2;case 35675:return s2;case 35676:return r2;case 5124:case 35670:return o2;case 35667:case 35671:return a2;case 35668:case 35672:return c2;case 35669:case 35673:return l2;case 5125:return u2;case 36294:return f2;case 36295:return h2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return g2;case 36289:case 36303:case 36311:case 36292:return x2}}function y2(s,e){s.uniform1fv(this.addr,e)}function _2(s,e){const t=ta(e,this.size,2);s.uniform2fv(this.addr,t)}function b2(s,e){const t=ta(e,this.size,3);s.uniform3fv(this.addr,t)}function M2(s,e){const t=ta(e,this.size,4);s.uniform4fv(this.addr,t)}function w2(s,e){const t=ta(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function S2(s,e){const t=ta(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function E2(s,e){const t=ta(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function T2(s,e){s.uniform1iv(this.addr,e)}function A2(s,e){s.uniform2iv(this.addr,e)}function R2(s,e){s.uniform3iv(this.addr,e)}function C2(s,e){s.uniform4iv(this.addr,e)}function P2(s,e){s.uniform1uiv(this.addr,e)}function L2(s,e){s.uniform2uiv(this.addr,e)}function I2(s,e){s.uniform3uiv(this.addr,e)}function D2(s,e){s.uniform4uiv(this.addr,e)}function N2(s,e,t){const n=this.cache,i=e.length,r=kl(t,i);qn(n,r)||(s.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||am,r[o])}function U2(s,e,t){const n=this.cache,i=e.length,r=kl(t,i);qn(n,r)||(s.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||lm,r[o])}function k2(s,e,t){const n=this.cache,i=e.length,r=kl(t,i);qn(n,r)||(s.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||um,r[o])}function F2(s,e,t){const n=this.cache,i=e.length,r=kl(t,i);qn(n,r)||(s.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||cm,r[o])}function z2(s){switch(s){case 5126:return y2;case 35664:return _2;case 35665:return b2;case 35666:return M2;case 35674:return w2;case 35675:return S2;case 35676:return E2;case 5124:case 35670:return T2;case 35667:case 35671:return A2;case 35668:case 35672:return R2;case 35669:case 35673:return C2;case 5125:return P2;case 36294:return L2;case 36295:return I2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return N2;case 35679:case 36299:case 36307:return U2;case 35680:case 36300:case 36308:case 36293:return k2;case 36289:case 36303:case 36311:case 36292:return F2}}class O2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v2(t.type)}}class B2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z2(t.type)}}class H2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Xu=/(\w+)(\])?(\[|\.)?/g;function Fp(s,e){s.seq.push(e),s.map[e.id]=e}function V2(s,e,t){const n=s.name,i=n.length;for(Xu.lastIndex=0;;){const r=Xu.exec(n),o=Xu.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Fp(t,l===void 0?new O2(a,s,e):new B2(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new H2(a),Fp(t,f)),t=f}}}class _l{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);V2(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function zp(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const G2=37297;let W2=0;function X2(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Op=new Dt;function q2(s){Jt._getMatrix(Op,Jt.workingColorSpace,s);const e=`mat3( ${Op.elements.map(t=>t.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Sl:return[e,"LinearTransferOETF"];case mn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bp(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+X2(s.getShaderSource(e),o)}else return i}function Y2(s,e){const t=q2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j2(s,e){let t;switch(e){case Cg:t="Linear";break;case Pg:t="Reinhard";break;case Lg:t="Cineon";break;case Ig:t="ACESFilmic";break;case Ng:t="AgX";break;case Ug:t="Neutral";break;case Dg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ll=new O;function $2(){Jt.getLuminanceCoefficients(ll);const s=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function Z2(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J2(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Fa(s){return s!==""}function Hp(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kf(s){return s.replace(Q2,tb)}const eb=new Map;function tb(s,e){let t=It[e];if(t===void 0){const n=eb.get(e);if(n!==void 0)t=It[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kf(t)}const nb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(s){return s.replace(nb,ib)}function ib(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function sb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===x0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===v0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gs&&(e="SHADOWMAP_TYPE_VSM"),e}function rb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Bo:case Ho:e="ENVMAP_TYPE_CUBE";break;case Rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ob(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ho:e="ENVMAP_MODE_REFRACTION";break}return e}function ab(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case y0:e="ENVMAP_BLENDING_MULTIPLY";break;case Ag:e="ENVMAP_BLENDING_MIX";break;case Rg:e="ENVMAP_BLENDING_ADD";break}return e}function cb(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lb(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=sb(t),l=rb(t),u=ob(t),f=ab(t),d=cb(t),m=K2(t),x=Z2(r),M=i.createProgram();let g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fa).join(`
`),p.length>0&&(p+=`
`)):(g=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),p=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_r?"#define TONE_MAPPING":"",t.toneMapping!==_r?It.tonemapping_pars_fragment:"",t.toneMapping!==_r?j2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,Y2("linearToOutputTexel",t.outputColorSpace),$2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),o=Kf(o),o=Hp(o,t),o=Vp(o,t),a=Kf(a),a=Hp(a,t),a=Vp(a,t),o=Gp(o),a=Gp(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=E+g+o,v=E+p+a,P=zp(i,i.VERTEX_SHADER,b),S=zp(i,i.FRAGMENT_SHADER,v);i.attachShader(M,P),i.attachShader(M,S),t.index0AttributeName!==void 0?i.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function T(z){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(M).trim(),k=i.getShaderInfoLog(P).trim(),H=i.getShaderInfoLog(S).trim();let q=!0,X=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,P,S);else{const K=Bp(i,P,"vertex"),j=Bp(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+K+`
`+j)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||H==="")&&(X=!1);X&&(z.diagnostics={runnable:q,programLog:N,vertexShader:{log:k,prefix:g},fragmentShader:{log:H,prefix:p}})}i.deleteShader(P),i.deleteShader(S),L=new _l(i,M),C=J2(i,M)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let C;this.getAttributes=function(){return C===void 0&&T(this),C};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(M,G2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W2++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=P,this.fragmentShader=S,this}let ub=0;class fb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new hb(e),t.set(e,n)),n}}class hb{constructor(e){this.id=ub++,this.code=e,this.usedTimes=0}}function db(s,e,t,n,i,r,o){const a=new fh,c=new fb,l=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(C){return l.add(C),C===0?"uv":`uv${C}`}function g(C,R,z,N,k){const H=N.fog,q=k.geometry,X=C.isMeshStandardMaterial?N.environment:null,K=(C.isMeshStandardMaterial?t:e).get(C.envMap||X),j=K&&K.mapping===Rl?K.image.height:null,ae=x[C.type];C.precision!==null&&(m=i.getMaxPrecision(C.precision),m!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",m,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,de=he!==void 0?he.length:0;let Ie=0;q.morphAttributes.position!==void 0&&(Ie=1),q.morphAttributes.normal!==void 0&&(Ie=2),q.morphAttributes.color!==void 0&&(Ie=3);let Be,ue,be,ee;if(ae){const Ct=_s[ae];Be=Ct.vertexShader,ue=Ct.fragmentShader}else Be=C.vertexShader,ue=C.fragmentShader,c.update(C),be=c.getVertexShaderID(C),ee=c.getFragmentShaderID(C);const ie=s.getRenderTarget(),y=s.state.buffers.depth.getReversed(),ze=k.isInstancedMesh===!0,I=k.isBatchedMesh===!0,Xe=!!C.map,me=!!C.matcap,_=!!K,V=!!C.aoMap,xe=!!C.lightMap,ce=!!C.bumpMap,Ne=!!C.normalMap,Ee=!!C.displacementMap,Ze=!!C.emissiveMap,se=!!C.metalnessMap,U=!!C.roughnessMap,D=C.anisotropy>0,Z=C.clearcoat>0,pe=C.dispersion>0,Ce=C.iridescence>0,Me=C.sheen>0,qe=C.transmission>0,Ye=D&&!!C.anisotropyMap,fe=Z&&!!C.clearcoatMap,We=Z&&!!C.clearcoatNormalMap,$=Z&&!!C.clearcoatRoughnessMap,_e=Ce&&!!C.iridescenceMap,W=Ce&&!!C.iridescenceThicknessMap,J=Me&&!!C.sheenColorMap,le=Me&&!!C.sheenRoughnessMap,De=!!C.specularMap,He=!!C.specularColorMap,$e=!!C.specularIntensityMap,Y=qe&&!!C.transmissionMap,Oe=qe&&!!C.thicknessMap,ve=!!C.gradientMap,Te=!!C.alphaMap,je=C.alphaTest>0,Je=!!C.alphaHash,ft=!!C.extensions;let _t=_r;C.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(_t=s.toneMapping);const Bt={shaderID:ae,shaderType:C.type,shaderName:C.name,vertexShader:Be,fragmentShader:ue,defines:C.defines,customVertexShaderID:be,customFragmentShaderID:ee,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:m,batching:I,batchingColor:I&&k._colorsTexture!==null,instancing:ze,instancingColor:ze&&k.instanceColor!==null,instancingMorph:ze&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:gi,alphaToCoverage:!!C.alphaToCoverage,map:Xe,matcap:me,envMap:_,envMapMode:_&&K.mapping,envMapCubeUVHeight:j,aoMap:V,lightMap:xe,bumpMap:ce,normalMap:Ne,displacementMap:d&&Ee,emissiveMap:Ze,normalMapObjectSpace:Ne&&C.normalMapType===Hg,normalMapTangentSpace:Ne&&C.normalMapType===I0,metalnessMap:se,roughnessMap:U,anisotropy:D,anisotropyMap:Ye,clearcoat:Z,clearcoatMap:fe,clearcoatNormalMap:We,clearcoatRoughnessMap:$,dispersion:pe,iridescence:Ce,iridescenceMap:_e,iridescenceThicknessMap:W,sheen:Me,sheenColorMap:J,sheenRoughnessMap:le,specularMap:De,specularColorMap:He,specularIntensityMap:$e,transmission:qe,transmissionMap:Y,thicknessMap:Oe,gradientMap:ve,opaque:C.transparent===!1&&C.blending===Do&&C.alphaToCoverage===!1,alphaMap:Te,alphaTest:je,alphaHash:Je,combine:C.combine,mapUv:Xe&&M(C.map.channel),aoMapUv:V&&M(C.aoMap.channel),lightMapUv:xe&&M(C.lightMap.channel),bumpMapUv:ce&&M(C.bumpMap.channel),normalMapUv:Ne&&M(C.normalMap.channel),displacementMapUv:Ee&&M(C.displacementMap.channel),emissiveMapUv:Ze&&M(C.emissiveMap.channel),metalnessMapUv:se&&M(C.metalnessMap.channel),roughnessMapUv:U&&M(C.roughnessMap.channel),anisotropyMapUv:Ye&&M(C.anisotropyMap.channel),clearcoatMapUv:fe&&M(C.clearcoatMap.channel),clearcoatNormalMapUv:We&&M(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&M(C.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&M(C.iridescenceMap.channel),iridescenceThicknessMapUv:W&&M(C.iridescenceThicknessMap.channel),sheenColorMapUv:J&&M(C.sheenColorMap.channel),sheenRoughnessMapUv:le&&M(C.sheenRoughnessMap.channel),specularMapUv:De&&M(C.specularMap.channel),specularColorMapUv:He&&M(C.specularColorMap.channel),specularIntensityMapUv:$e&&M(C.specularIntensityMap.channel),transmissionMapUv:Y&&M(C.transmissionMap.channel),thicknessMapUv:Oe&&M(C.thicknessMap.channel),alphaMapUv:Te&&M(C.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ne||D),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Xe||Te),fog:!!H,useFog:C.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:y,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ie,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,decodeVideoTexture:Xe&&C.map.isVideoTexture===!0&&Jt.getTransfer(C.map.colorSpace)===mn,decodeVideoTextureEmissive:Ze&&C.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(C.emissiveMap.colorSpace)===mn,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ai,flipSided:C.side===pi,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ft&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&C.extensions.multiDraw===!0||I)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function p(C){const R=[];if(C.shaderID?R.push(C.shaderID):(R.push(C.customVertexShaderID),R.push(C.customFragmentShaderID)),C.defines!==void 0)for(const z in C.defines)R.push(z),R.push(C.defines[z]);return C.isRawShaderMaterial===!1&&(E(R,C),b(R,C),R.push(s.outputColorSpace)),R.push(C.customProgramCacheKey),R.join()}function E(C,R){C.push(R.precision),C.push(R.outputColorSpace),C.push(R.envMapMode),C.push(R.envMapCubeUVHeight),C.push(R.mapUv),C.push(R.alphaMapUv),C.push(R.lightMapUv),C.push(R.aoMapUv),C.push(R.bumpMapUv),C.push(R.normalMapUv),C.push(R.displacementMapUv),C.push(R.emissiveMapUv),C.push(R.metalnessMapUv),C.push(R.roughnessMapUv),C.push(R.anisotropyMapUv),C.push(R.clearcoatMapUv),C.push(R.clearcoatNormalMapUv),C.push(R.clearcoatRoughnessMapUv),C.push(R.iridescenceMapUv),C.push(R.iridescenceThicknessMapUv),C.push(R.sheenColorMapUv),C.push(R.sheenRoughnessMapUv),C.push(R.specularMapUv),C.push(R.specularColorMapUv),C.push(R.specularIntensityMapUv),C.push(R.transmissionMapUv),C.push(R.thicknessMapUv),C.push(R.combine),C.push(R.fogExp2),C.push(R.sizeAttenuation),C.push(R.morphTargetsCount),C.push(R.morphAttributeCount),C.push(R.numDirLights),C.push(R.numPointLights),C.push(R.numSpotLights),C.push(R.numSpotLightMaps),C.push(R.numHemiLights),C.push(R.numRectAreaLights),C.push(R.numDirLightShadows),C.push(R.numPointLightShadows),C.push(R.numSpotLightShadows),C.push(R.numSpotLightShadowsWithMaps),C.push(R.numLightProbes),C.push(R.shadowMapType),C.push(R.toneMapping),C.push(R.numClippingPlanes),C.push(R.numClipIntersection),C.push(R.depthPacking)}function b(C,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),C.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reverseDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),C.push(a.mask)}function v(C){const R=x[C.type];let z;if(R){const N=_s[R];z=D1.clone(N.uniforms)}else z=C.uniforms;return z}function P(C,R){let z;for(let N=0,k=u.length;N<k;N++){const H=u[N];if(H.cacheKey===R){z=H,++z.usedTimes;break}}return z===void 0&&(z=new lb(s,R,C,r),u.push(z)),z}function S(C){if(--C.usedTimes===0){const R=u.indexOf(C);u[R]=u[u.length-1],u.pop(),C.destroy()}}function T(C){c.remove(C)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:L}}function pb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function mb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Xp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function qp(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,d,m,x,M,g){let p=s[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:x,renderOrder:f.renderOrder,z:M,group:g},s[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=M,p.group=g),e++,p}function a(f,d,m,x,M,g){const p=o(f,d,m,x,M,g);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):t.push(p)}function c(f,d,m,x,M,g){const p=o(f,d,m,x,M,g);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||mb),n.length>1&&n.sort(d||Xp),i.length>1&&i.sort(d||Xp)}function u(){for(let f=e,d=s.length;f<d;f++){const m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function gb(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new qp,s.set(n,[o])):i>=r.length?(o=new qp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function xb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new xt};break;case"SpotLight":t={position:new O,direction:new O,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function vb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let yb=0;function _b(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function bb(s){const e=new xb,t=vb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const i=new O,r=new bt,o=new bt;function a(l){let u=0,f=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let m=0,x=0,M=0,g=0,p=0,E=0,b=0,v=0,P=0,S=0,T=0;l.sort(_b);for(let C=0,R=l.length;C<R;C++){const z=l[C],N=z.color,k=z.intensity,H=z.distance,q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=N.r*k,f+=N.g*k,d+=N.b*k;else if(z.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(z.sh.coefficients[X],k);T++}else if(z.isDirectionalLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=z.shadow.matrix,E++}n.directional[m]=X,m++}else if(z.isSpotLight){const X=e.get(z);X.position.setFromMatrixPosition(z.matrixWorld),X.color.copy(N).multiplyScalar(k),X.distance=H,X.coneCos=Math.cos(z.angle),X.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),X.decay=z.decay,n.spot[M]=X;const K=z.shadow;if(z.map&&(n.spotLightMap[P]=z.map,P++,K.updateMatrices(z),z.castShadow&&S++),n.spotLightMatrix[M]=K.matrix,z.castShadow){const j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=q,v++}M++}else if(z.isRectAreaLight){const X=e.get(z);X.color.copy(N).multiplyScalar(k),X.halfWidth.set(z.width*.5,0,0),X.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=X,g++}else if(z.isPointLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),X.distance=z.distance,X.decay=z.decay,z.castShadow){const K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=z.shadow.matrix,b++}n.point[x]=X,x++}else if(z.isHemisphereLight){const X=e.get(z);X.skyColor.copy(z.color).multiplyScalar(k),X.groundColor.copy(z.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==m||L.pointLength!==x||L.spotLength!==M||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==P||L.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+P-S,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,L.directionalLength=m,L.pointLength=x,L.spotLength=M,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=P,L.numLightProbes=T,n.version=yb++)}function c(l,u){let f=0,d=0,m=0,x=0,M=0;const g=u.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const b=l[p];if(b.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(b.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),m++}else if(b.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){const v=n.hemi[M];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),M++}}}return{setup:a,setupView:c,state:n}}function Yp(s){const e=new bb(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Mb(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Yp(s),e.set(i,[a])):r>=o.length?(a=new Yp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sb=`uniform sampler2D shadow_pass;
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
}`;function Eb(s,e,t){let n=new Pl;const i=new tt,r=new tt,o=new jt,a=new wx({depthPacking:Bg}),c=new Sx,l={},u=t.maxTextureSize,f={[bs]:pi,[pi]:bs,[Ai]:Ai},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:wb,fragmentShader:Sb}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const x=new on;x.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new lt(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=x0;let p=this.type;this.render=function(S,T,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const C=s.getRenderTarget(),R=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),N=s.state;N.setBlending(yr),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==Gs&&this.type===Gs,H=p===Gs&&this.type!==Gs;for(let q=0,X=S.length;q<X;q++){const K=S[q],j=K.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const ae=j.getFrameExtents();if(i.multiply(ae),r.copy(j.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ae.x),i.x=r.x*ae.x,j.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ae.y),i.y=r.y*ae.y,j.mapSize.y=r.y)),j.map===null||k===!0||H===!0){const de=this.type!==Gs?{minFilter:mi,magFilter:mi}:{};j.map!==null&&j.map.dispose(),j.map=new wr(i.x,i.y,de),j.map.texture.name=K.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const he=j.getViewportCount();for(let de=0;de<he;de++){const Ie=j.getViewport(de);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),N.viewport(o),j.updateMatrices(K,de),n=j.getFrustum(),v(T,L,j.camera,K,this.type)}j.isPointLightShadow!==!0&&this.type===Gs&&E(j,L),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(C,R,z)};function E(S,T){const L=e.update(M);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new wr(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,L,d,M,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,L,m,M,null)}function b(S,T,L,C){let R=null;const z=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)R=z;else if(R=L.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=R.uuid,k=T.uuid;let H=l[N];H===void 0&&(H={},l[N]=H);let q=H[k];q===void 0&&(q=R.clone(),H[k]=q,T.addEventListener("dispose",P)),R=q}if(R.visible=T.visible,R.wireframe=T.wireframe,C===Gs?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:f[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,L.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const N=s.properties.get(R);N.light=L}return R}function v(S,T,L,C,R){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Gs)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);const k=e.update(S),H=S.material;if(Array.isArray(H)){const q=k.groups;for(let X=0,K=q.length;X<K;X++){const j=q[X],ae=H[j.materialIndex];if(ae&&ae.visible){const he=b(S,ae,C,R);S.onBeforeShadow(s,S,T,L,k,he,j),s.renderBufferDirect(L,null,k,he,S,j),S.onAfterShadow(s,S,T,L,k,he,j)}}}else if(H.visible){const q=b(S,H,C,R);S.onBeforeShadow(s,S,T,L,k,q,null),s.renderBufferDirect(L,null,k,q,S,null),S.onAfterShadow(s,S,T,L,k,q,null)}}const N=S.children;for(let k=0,H=N.length;k<H;k++)v(N[k],T,L,C,R)}function P(S){S.target.removeEventListener("dispose",P);for(const L in l){const C=l[L],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}const Tb={[of]:af,[cf]:ff,[lf]:hf,[Oo]:uf,[af]:of,[ff]:cf,[hf]:lf,[uf]:Oo};function Ab(s,e){function t(){let Y=!1;const Oe=new jt;let ve=null;const Te=new jt(0,0,0,0);return{setMask:function(je){ve!==je&&!Y&&(s.colorMask(je,je,je,je),ve=je)},setLocked:function(je){Y=je},setClear:function(je,Je,ft,_t,Bt){Bt===!0&&(je*=_t,Je*=_t,ft*=_t),Oe.set(je,Je,ft,_t),Te.equals(Oe)===!1&&(s.clearColor(je,Je,ft,_t),Te.copy(Oe))},reset:function(){Y=!1,ve=null,Te.set(-1,0,0,0)}}}function n(){let Y=!1,Oe=!1,ve=null,Te=null,je=null;return{setReversed:function(Je){if(Oe!==Je){const ft=e.get("EXT_clip_control");Oe?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);const _t=je;je=null,this.setClear(_t)}Oe=Je},getReversed:function(){return Oe},setTest:function(Je){Je?ie(s.DEPTH_TEST):y(s.DEPTH_TEST)},setMask:function(Je){ve!==Je&&!Y&&(s.depthMask(Je),ve=Je)},setFunc:function(Je){if(Oe&&(Je=Tb[Je]),Te!==Je){switch(Je){case of:s.depthFunc(s.NEVER);break;case af:s.depthFunc(s.ALWAYS);break;case cf:s.depthFunc(s.LESS);break;case Oo:s.depthFunc(s.LEQUAL);break;case lf:s.depthFunc(s.EQUAL);break;case uf:s.depthFunc(s.GEQUAL);break;case ff:s.depthFunc(s.GREATER);break;case hf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=Je}},setLocked:function(Je){Y=Je},setClear:function(Je){je!==Je&&(Oe&&(Je=1-Je),s.clearDepth(Je),je=Je)},reset:function(){Y=!1,ve=null,Te=null,je=null,Oe=!1}}}function i(){let Y=!1,Oe=null,ve=null,Te=null,je=null,Je=null,ft=null,_t=null,Bt=null;return{setTest:function(Ct){Y||(Ct?ie(s.STENCIL_TEST):y(s.STENCIL_TEST))},setMask:function(Ct){Oe!==Ct&&!Y&&(s.stencilMask(Ct),Oe=Ct)},setFunc:function(Ct,St,Wt){(ve!==Ct||Te!==St||je!==Wt)&&(s.stencilFunc(Ct,St,Wt),ve=Ct,Te=St,je=Wt)},setOp:function(Ct,St,Wt){(Je!==Ct||ft!==St||_t!==Wt)&&(s.stencilOp(Ct,St,Wt),Je=Ct,ft=St,_t=Wt)},setLocked:function(Ct){Y=Ct},setClear:function(Ct){Bt!==Ct&&(s.clearStencil(Ct),Bt=Ct)},reset:function(){Y=!1,Oe=null,ve=null,Te=null,je=null,Je=null,ft=null,_t=null,Bt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},d=new WeakMap,m=[],x=null,M=!1,g=null,p=null,E=null,b=null,v=null,P=null,S=null,T=new xt(0,0,0),L=0,C=!1,R=null,z=null,N=null,k=null,H=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=K>=1):j.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=K>=2);let ae=null,he={};const de=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),Be=new jt().fromArray(de),ue=new jt().fromArray(Ie);function be(Y,Oe,ve,Te){const je=new Uint8Array(4),Je=s.createTexture();s.bindTexture(Y,Je),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ft=0;ft<ve;ft++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Oe,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,je):s.texImage2D(Oe+ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,je);return Je}const ee={};ee[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(s.DEPTH_TEST),o.setFunc(Oo),ce(!1),Ne(Sd),ie(s.CULL_FACE),V(yr);function ie(Y){u[Y]!==!0&&(s.enable(Y),u[Y]=!0)}function y(Y){u[Y]!==!1&&(s.disable(Y),u[Y]=!1)}function ze(Y,Oe){return f[Y]!==Oe?(s.bindFramebuffer(Y,Oe),f[Y]=Oe,Y===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Oe),Y===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Oe),!0):!1}function I(Y,Oe){let ve=m,Te=!1;if(Y){ve=d.get(Oe),ve===void 0&&(ve=[],d.set(Oe,ve));const je=Y.textures;if(ve.length!==je.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Je=0,ft=je.length;Je<ft;Je++)ve[Je]=s.COLOR_ATTACHMENT0+Je;ve.length=je.length,Te=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Te=!0);Te&&s.drawBuffers(ve)}function Xe(Y){return x!==Y?(s.useProgram(Y),x=Y,!0):!1}const me={[kr]:s.FUNC_ADD,[ug]:s.FUNC_SUBTRACT,[fg]:s.FUNC_REVERSE_SUBTRACT};me[hg]=s.MIN,me[dg]=s.MAX;const _={[pg]:s.ZERO,[mg]:s.ONE,[gg]:s.SRC_COLOR,[sf]:s.SRC_ALPHA,[Mg]:s.SRC_ALPHA_SATURATE,[_g]:s.DST_COLOR,[vg]:s.DST_ALPHA,[xg]:s.ONE_MINUS_SRC_COLOR,[rf]:s.ONE_MINUS_SRC_ALPHA,[bg]:s.ONE_MINUS_DST_COLOR,[yg]:s.ONE_MINUS_DST_ALPHA,[wg]:s.CONSTANT_COLOR,[Sg]:s.ONE_MINUS_CONSTANT_COLOR,[Eg]:s.CONSTANT_ALPHA,[Tg]:s.ONE_MINUS_CONSTANT_ALPHA};function V(Y,Oe,ve,Te,je,Je,ft,_t,Bt,Ct){if(Y===yr){M===!0&&(y(s.BLEND),M=!1);return}if(M===!1&&(ie(s.BLEND),M=!0),Y!==lg){if(Y!==g||Ct!==C){if((p!==kr||v!==kr)&&(s.blendEquation(s.FUNC_ADD),p=kr,v=kr),Ct)switch(Y){case Do:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xa:s.blendFunc(s.ONE,s.ONE);break;case Ed:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Td:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Do:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xa:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ed:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Td:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}E=null,b=null,P=null,S=null,T.set(0,0,0),L=0,g=Y,C=Ct}return}je=je||Oe,Je=Je||ve,ft=ft||Te,(Oe!==p||je!==v)&&(s.blendEquationSeparate(me[Oe],me[je]),p=Oe,v=je),(ve!==E||Te!==b||Je!==P||ft!==S)&&(s.blendFuncSeparate(_[ve],_[Te],_[Je],_[ft]),E=ve,b=Te,P=Je,S=ft),(_t.equals(T)===!1||Bt!==L)&&(s.blendColor(_t.r,_t.g,_t.b,Bt),T.copy(_t),L=Bt),g=Y,C=!1}function xe(Y,Oe){Y.side===Ai?y(s.CULL_FACE):ie(s.CULL_FACE);let ve=Y.side===pi;Oe&&(ve=!ve),ce(ve),Y.blending===Do&&Y.transparent===!1?V(yr):V(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const Te=Y.stencilWrite;a.setTest(Te),Te&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ze(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):y(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(Y){R!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),R=Y)}function Ne(Y){Y!==ag?(ie(s.CULL_FACE),Y!==z&&(Y===Sd?s.cullFace(s.BACK):Y===cg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):y(s.CULL_FACE),z=Y}function Ee(Y){Y!==N&&(X&&s.lineWidth(Y),N=Y)}function Ze(Y,Oe,ve){Y?(ie(s.POLYGON_OFFSET_FILL),(k!==Oe||H!==ve)&&(s.polygonOffset(Oe,ve),k=Oe,H=ve)):y(s.POLYGON_OFFSET_FILL)}function se(Y){Y?ie(s.SCISSOR_TEST):y(s.SCISSOR_TEST)}function U(Y){Y===void 0&&(Y=s.TEXTURE0+q-1),ae!==Y&&(s.activeTexture(Y),ae=Y)}function D(Y,Oe,ve){ve===void 0&&(ae===null?ve=s.TEXTURE0+q-1:ve=ae);let Te=he[ve];Te===void 0&&(Te={type:void 0,texture:void 0},he[ve]=Te),(Te.type!==Y||Te.texture!==Oe)&&(ae!==ve&&(s.activeTexture(ve),ae=ve),s.bindTexture(Y,Oe||ee[Y]),Te.type=Y,Te.texture=Oe)}function Z(){const Y=he[ae];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function pe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ce(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ye(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function We(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function W(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function J(Y){Be.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Be.copy(Y))}function le(Y){ue.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ue.copy(Y))}function De(Y,Oe){let ve=l.get(Oe);ve===void 0&&(ve=new WeakMap,l.set(Oe,ve));let Te=ve.get(Y);Te===void 0&&(Te=s.getUniformBlockIndex(Oe,Y.name),ve.set(Y,Te))}function He(Y,Oe){const Te=l.get(Oe).get(Y);c.get(Oe)!==Te&&(s.uniformBlockBinding(Oe,Te,Y.__bindingPointIndex),c.set(Oe,Te))}function $e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ae=null,he={},f={},d=new WeakMap,m=[],x=null,M=!1,g=null,p=null,E=null,b=null,v=null,P=null,S=null,T=new xt(0,0,0),L=0,C=!1,R=null,z=null,N=null,k=null,H=null,Be.set(0,0,s.canvas.width,s.canvas.height),ue.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:y,bindFramebuffer:ze,drawBuffers:I,useProgram:Xe,setBlending:V,setMaterial:xe,setFlipSided:ce,setCullFace:Ne,setLineWidth:Ee,setPolygonOffset:Ze,setScissorTest:se,activeTexture:U,bindTexture:D,unbindTexture:Z,compressedTexImage2D:pe,compressedTexImage3D:Ce,texImage2D:_e,texImage3D:W,updateUBOMapping:De,uniformBlockBinding:He,texStorage2D:We,texStorage3D:$,texSubImage2D:Me,texSubImage3D:qe,compressedTexSubImage2D:Ye,compressedTexSubImage3D:fe,scissor:J,viewport:le,reset:$e}}function Rb(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,D){return m?new OffscreenCanvas(U,D):$a("canvas")}function M(U,D,Z){let pe=1;const Ce=se(U);if((Ce.width>Z||Ce.height>Z)&&(pe=Z/Math.max(Ce.width,Ce.height)),pe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Me=Math.floor(pe*Ce.width),qe=Math.floor(pe*Ce.height);f===void 0&&(f=x(Me,qe));const Ye=D?x(Me,qe):f;return Ye.width=Me,Ye.height=qe,Ye.getContext("2d").drawImage(U,0,0,Me,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+Me+"x"+qe+")."),Ye}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){s.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(U,D,Z,pe,Ce=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Me=D;if(D===s.RED&&(Z===s.FLOAT&&(Me=s.R32F),Z===s.HALF_FLOAT&&(Me=s.R16F),Z===s.UNSIGNED_BYTE&&(Me=s.R8)),D===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.R8UI),Z===s.UNSIGNED_SHORT&&(Me=s.R16UI),Z===s.UNSIGNED_INT&&(Me=s.R32UI),Z===s.BYTE&&(Me=s.R8I),Z===s.SHORT&&(Me=s.R16I),Z===s.INT&&(Me=s.R32I)),D===s.RG&&(Z===s.FLOAT&&(Me=s.RG32F),Z===s.HALF_FLOAT&&(Me=s.RG16F),Z===s.UNSIGNED_BYTE&&(Me=s.RG8)),D===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RG8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RG16UI),Z===s.UNSIGNED_INT&&(Me=s.RG32UI),Z===s.BYTE&&(Me=s.RG8I),Z===s.SHORT&&(Me=s.RG16I),Z===s.INT&&(Me=s.RG32I)),D===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),Z===s.UNSIGNED_INT&&(Me=s.RGB32UI),Z===s.BYTE&&(Me=s.RGB8I),Z===s.SHORT&&(Me=s.RGB16I),Z===s.INT&&(Me=s.RGB32I)),D===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),Z===s.UNSIGNED_INT&&(Me=s.RGBA32UI),Z===s.BYTE&&(Me=s.RGBA8I),Z===s.SHORT&&(Me=s.RGBA16I),Z===s.INT&&(Me=s.RGBA32I)),D===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),D===s.RGBA){const qe=Ce?Sl:Jt.getTransfer(pe);Z===s.FLOAT&&(Me=s.RGBA32F),Z===s.HALF_FLOAT&&(Me=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(Me=qe===mn?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function v(U,D){let Z;return U?D===null||D===Hr||D===Vo?Z=s.DEPTH24_STENCIL8:D===is?Z=s.DEPTH32F_STENCIL8:D===qa&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Hr||D===Vo?Z=s.DEPTH_COMPONENT24:D===is?Z=s.DEPTH_COMPONENT32F:D===qa&&(Z=s.DEPTH_COMPONENT16),Z}function P(U,D){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==mi&&U.minFilter!==_i?Math.log2(Math.max(D.width,D.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?D.mipmaps.length:1}function S(U){const D=U.target;D.removeEventListener("dispose",S),L(D),D.isVideoTexture&&u.delete(D)}function T(U){const D=U.target;D.removeEventListener("dispose",T),R(D)}function L(U){const D=n.get(U);if(D.__webglInit===void 0)return;const Z=U.source,pe=d.get(Z);if(pe){const Ce=pe[D.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&C(U),Object.keys(pe).length===0&&d.delete(Z)}n.remove(U)}function C(U){const D=n.get(U);s.deleteTexture(D.__webglTexture);const Z=U.source,pe=d.get(Z);delete pe[D.__cacheKey],o.memory.textures--}function R(U){const D=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(D.__webglFramebuffer[pe]))for(let Ce=0;Ce<D.__webglFramebuffer[pe].length;Ce++)s.deleteFramebuffer(D.__webglFramebuffer[pe][Ce]);else s.deleteFramebuffer(D.__webglFramebuffer[pe]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[pe])}else{if(Array.isArray(D.__webglFramebuffer))for(let pe=0;pe<D.__webglFramebuffer.length;pe++)s.deleteFramebuffer(D.__webglFramebuffer[pe]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let pe=0;pe<D.__webglColorRenderbuffer.length;pe++)D.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[pe]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const Z=U.textures;for(let pe=0,Ce=Z.length;pe<Ce;pe++){const Me=n.get(Z[pe]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(Z[pe])}n.remove(U)}let z=0;function N(){z=0}function k(){const U=z;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),z+=1,U}function H(U){const D=[];return D.push(U.wrapS),D.push(U.wrapT),D.push(U.wrapR||0),D.push(U.magFilter),D.push(U.minFilter),D.push(U.anisotropy),D.push(U.internalFormat),D.push(U.format),D.push(U.type),D.push(U.generateMipmaps),D.push(U.premultiplyAlpha),D.push(U.flipY),D.push(U.unpackAlignment),D.push(U.colorSpace),D.join()}function q(U,D){const Z=n.get(U);if(U.isVideoTexture&&Ee(U),U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){const pe=U.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(Z,U,D);return}}t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+D)}function X(U,D){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){ue(Z,U,D);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+D)}function K(U,D){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){ue(Z,U,D);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+D)}function j(U,D){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){be(Z,U,D);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+D)}const ae={[Ms]:s.REPEAT,[xr]:s.CLAMP_TO_EDGE,[wl]:s.MIRRORED_REPEAT},he={[mi]:s.NEAREST,[b0]:s.NEAREST_MIPMAP_NEAREST,[ka]:s.NEAREST_MIPMAP_LINEAR,[_i]:s.LINEAR,[dl]:s.LINEAR_MIPMAP_NEAREST,[Xs]:s.LINEAR_MIPMAP_LINEAR},de={[Vg]:s.NEVER,[jg]:s.ALWAYS,[Gg]:s.LESS,[D0]:s.LEQUAL,[Wg]:s.EQUAL,[Yg]:s.GEQUAL,[Xg]:s.GREATER,[qg]:s.NOTEQUAL};function Ie(U,D){if(D.type===is&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===_i||D.magFilter===dl||D.magFilter===ka||D.magFilter===Xs||D.minFilter===_i||D.minFilter===dl||D.minFilter===ka||D.minFilter===Xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,ae[D.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,ae[D.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,ae[D.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,he[D.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,he[D.minFilter]),D.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,de[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===mi||D.minFilter!==ka&&D.minFilter!==Xs||D.type===is&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function Be(U,D){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,D.addEventListener("dispose",S));const pe=D.source;let Ce=d.get(pe);Ce===void 0&&(Ce={},d.set(pe,Ce));const Me=H(D);if(Me!==U.__cacheKey){Ce[Me]===void 0&&(Ce[Me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),Ce[Me].usedTimes++;const qe=Ce[U.__cacheKey];qe!==void 0&&(Ce[U.__cacheKey].usedTimes--,qe.usedTimes===0&&C(D)),U.__cacheKey=Me,U.__webglTexture=Ce[Me].texture}return Z}function ue(U,D,Z){let pe=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(pe=s.TEXTURE_3D);const Ce=Be(U,D),Me=D.source;t.bindTexture(pe,U.__webglTexture,s.TEXTURE0+Z);const qe=n.get(Me);if(Me.version!==qe.__version||Ce===!0){t.activeTexture(s.TEXTURE0+Z);const Ye=Jt.getPrimaries(Jt.workingColorSpace),fe=D.colorSpace===gr?null:Jt.getPrimaries(D.colorSpace),We=D.colorSpace===gr||Ye===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let $=M(D.image,!1,i.maxTextureSize);$=Ze(D,$);const _e=r.convert(D.format,D.colorSpace),W=r.convert(D.type);let J=b(D.internalFormat,_e,W,D.colorSpace,D.isVideoTexture);Ie(pe,D);let le;const De=D.mipmaps,He=D.isVideoTexture!==!0,$e=qe.__version===void 0||Ce===!0,Y=Me.dataReady,Oe=P(D,$);if(D.isDepthTexture)J=v(D.format===Go,D.type),$e&&(He?t.texStorage2D(s.TEXTURE_2D,1,J,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,J,$.width,$.height,0,_e,W,null));else if(D.isDataTexture)if(De.length>0){He&&$e&&t.texStorage2D(s.TEXTURE_2D,Oe,J,De[0].width,De[0].height);for(let ve=0,Te=De.length;ve<Te;ve++)le=De[ve],He?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,le.width,le.height,_e,W,le.data):t.texImage2D(s.TEXTURE_2D,ve,J,le.width,le.height,0,_e,W,le.data);D.generateMipmaps=!1}else He?($e&&t.texStorage2D(s.TEXTURE_2D,Oe,J,$.width,$.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,_e,W,$.data)):t.texImage2D(s.TEXTURE_2D,0,J,$.width,$.height,0,_e,W,$.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){He&&$e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,J,De[0].width,De[0].height,$.depth);for(let ve=0,Te=De.length;ve<Te;ve++)if(le=De[ve],D.format!==Oi)if(_e!==null)if(He){if(Y)if(D.layerUpdates.size>0){const je=wp(le.width,le.height,D.format,D.type);for(const Je of D.layerUpdates){const ft=le.data.subarray(Je*je/le.data.BYTES_PER_ELEMENT,(Je+1)*je/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,Je,le.width,le.height,1,_e,ft)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,le.width,le.height,$.depth,_e,le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,J,le.width,le.height,$.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,le.width,le.height,$.depth,_e,W,le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,J,le.width,le.height,$.depth,0,_e,W,le.data)}else{He&&$e&&t.texStorage2D(s.TEXTURE_2D,Oe,J,De[0].width,De[0].height);for(let ve=0,Te=De.length;ve<Te;ve++)le=De[ve],D.format!==Oi?_e!==null?He?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,le.width,le.height,_e,le.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,J,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,le.width,le.height,_e,W,le.data):t.texImage2D(s.TEXTURE_2D,ve,J,le.width,le.height,0,_e,W,le.data)}else if(D.isDataArrayTexture)if(He){if($e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,J,$.width,$.height,$.depth),Y)if(D.layerUpdates.size>0){const ve=wp($.width,$.height,D.format,D.type);for(const Te of D.layerUpdates){const je=$.data.subarray(Te*ve/$.data.BYTES_PER_ELEMENT,(Te+1)*ve/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Te,$.width,$.height,1,_e,W,je)}D.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,_e,W,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,_e,W,$.data);else if(D.isData3DTexture)He?($e&&t.texStorage3D(s.TEXTURE_3D,Oe,J,$.width,$.height,$.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,_e,W,$.data)):t.texImage3D(s.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,_e,W,$.data);else if(D.isFramebufferTexture){if($e)if(He)t.texStorage2D(s.TEXTURE_2D,Oe,J,$.width,$.height);else{let ve=$.width,Te=$.height;for(let je=0;je<Oe;je++)t.texImage2D(s.TEXTURE_2D,je,J,ve,Te,0,_e,W,null),ve>>=1,Te>>=1}}else if(De.length>0){if(He&&$e){const ve=se(De[0]);t.texStorage2D(s.TEXTURE_2D,Oe,J,ve.width,ve.height)}for(let ve=0,Te=De.length;ve<Te;ve++)le=De[ve],He?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,_e,W,le):t.texImage2D(s.TEXTURE_2D,ve,J,_e,W,le);D.generateMipmaps=!1}else if(He){if($e){const ve=se($);t.texStorage2D(s.TEXTURE_2D,Oe,J,ve.width,ve.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,W,$)}else t.texImage2D(s.TEXTURE_2D,0,J,_e,W,$);g(D)&&p(pe),qe.__version=Me.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function be(U,D,Z){if(D.image.length!==6)return;const pe=Be(U,D),Ce=D.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+Z);const Me=n.get(Ce);if(Ce.version!==Me.__version||pe===!0){t.activeTexture(s.TEXTURE0+Z);const qe=Jt.getPrimaries(Jt.workingColorSpace),Ye=D.colorSpace===gr?null:Jt.getPrimaries(D.colorSpace),fe=D.colorSpace===gr||qe===Ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const We=D.isCompressedTexture||D.image[0].isCompressedTexture,$=D.image[0]&&D.image[0].isDataTexture,_e=[];for(let Te=0;Te<6;Te++)!We&&!$?_e[Te]=M(D.image[Te],!0,i.maxCubemapSize):_e[Te]=$?D.image[Te].image:D.image[Te],_e[Te]=Ze(D,_e[Te]);const W=_e[0],J=r.convert(D.format,D.colorSpace),le=r.convert(D.type),De=b(D.internalFormat,J,le,D.colorSpace),He=D.isVideoTexture!==!0,$e=Me.__version===void 0||pe===!0,Y=Ce.dataReady;let Oe=P(D,W);Ie(s.TEXTURE_CUBE_MAP,D);let ve;if(We){He&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,De,W.width,W.height);for(let Te=0;Te<6;Te++){ve=_e[Te].mipmaps;for(let je=0;je<ve.length;je++){const Je=ve[je];D.format!==Oi?J!==null?He?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,Je.width,Je.height,J,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,De,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,Je.width,Je.height,J,le,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,De,Je.width,Je.height,0,J,le,Je.data)}}}else{if(ve=D.mipmaps,He&&$e){ve.length>0&&Oe++;const Te=se(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,De,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if($){He?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,_e[Te].width,_e[Te].height,J,le,_e[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,_e[Te].width,_e[Te].height,0,J,le,_e[Te].data);for(let je=0;je<ve.length;je++){const ft=ve[je].image[Te].image;He?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,ft.width,ft.height,J,le,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,De,ft.width,ft.height,0,J,le,ft.data)}}else{He?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,J,le,_e[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,J,le,_e[Te]);for(let je=0;je<ve.length;je++){const Je=ve[je];He?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,J,le,Je.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,De,J,le,Je.image[Te])}}}g(D)&&p(s.TEXTURE_CUBE_MAP),Me.__version=Ce.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function ee(U,D,Z,pe,Ce,Me){const qe=r.convert(Z.format,Z.colorSpace),Ye=r.convert(Z.type),fe=b(Z.internalFormat,qe,Ye,Z.colorSpace),We=n.get(D),$=n.get(Z);if($.__renderTarget=D,!We.__hasExternalTextures){const _e=Math.max(1,D.width>>Me),W=Math.max(1,D.height>>Me);Ce===s.TEXTURE_3D||Ce===s.TEXTURE_2D_ARRAY?t.texImage3D(Ce,Me,fe,_e,W,D.depth,0,qe,Ye,null):t.texImage2D(Ce,Me,fe,_e,W,0,qe,Ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,Ce,$.__webglTexture,0,ce(D)):(Ce===s.TEXTURE_2D||Ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,Ce,$.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(U,D,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,U),D.depthBuffer){const pe=D.depthTexture,Ce=pe&&pe.isDepthTexture?pe.type:null,Me=v(D.stencilBuffer,Ce),qe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ye=ce(D);Ne(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,Me,D.width,D.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,Me,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,Me,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,qe,s.RENDERBUFFER,U)}else{const pe=D.textures;for(let Ce=0;Ce<pe.length;Ce++){const Me=pe[Ce],qe=r.convert(Me.format,Me.colorSpace),Ye=r.convert(Me.type),fe=b(Me.internalFormat,qe,Ye,Me.colorSpace),We=ce(D);Z&&Ne(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,We,fe,D.width,D.height):Ne(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We,fe,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,fe,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function y(U,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=n.get(D.depthTexture);pe.__renderTarget=D,(!pe.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),q(D.depthTexture,0);const Ce=pe.__webglTexture,Me=ce(D);if(D.depthTexture.format===No)Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ce,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ce,0);else if(D.depthTexture.format===Go)Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ce,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ce,0);else throw new Error("Unknown depthTexture format")}function ze(U){const D=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==U.depthTexture){const pe=U.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),pe){const Ce=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,pe.removeEventListener("dispose",Ce)};pe.addEventListener("dispose",Ce),D.__depthDisposeCallback=Ce}D.__boundDepthTexture=pe}if(U.depthTexture&&!D.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");y(D.__webglFramebuffer,U)}else if(Z){D.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[pe]),D.__webglDepthbuffer[pe]===void 0)D.__webglDepthbuffer[pe]=s.createRenderbuffer(),ie(D.__webglDepthbuffer[pe],U,!1);else{const Ce=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=D.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,Me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),ie(D.__webglDepthbuffer,U,!1);else{const pe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function I(U,D,Z){const pe=n.get(U);D!==void 0&&ee(pe.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&ze(U)}function Xe(U){const D=U.texture,Z=n.get(U),pe=n.get(D);U.addEventListener("dispose",T);const Ce=U.textures,Me=U.isWebGLCubeRenderTarget===!0,qe=Ce.length>1;if(qe||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=D.version,o.memory.textures++),Me){Z.__webglFramebuffer=[];for(let Ye=0;Ye<6;Ye++)if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer[Ye]=[];for(let fe=0;fe<D.mipmaps.length;fe++)Z.__webglFramebuffer[Ye][fe]=s.createFramebuffer()}else Z.__webglFramebuffer[Ye]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ye=0;Ye<D.mipmaps.length;Ye++)Z.__webglFramebuffer[Ye]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(qe)for(let Ye=0,fe=Ce.length;Ye<fe;Ye++){const We=n.get(Ce[Ye]);We.__webglTexture===void 0&&(We.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&Ne(U)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ye=0;Ye<Ce.length;Ye++){const fe=Ce[Ye];Z.__webglColorRenderbuffer[Ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ye]);const We=r.convert(fe.format,fe.colorSpace),$=r.convert(fe.type),_e=b(fe.internalFormat,We,$,fe.colorSpace,U.isXRRenderTarget===!0),W=ce(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,W,_e,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ye,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,D);for(let Ye=0;Ye<6;Ye++)if(D.mipmaps&&D.mipmaps.length>0)for(let fe=0;fe<D.mipmaps.length;fe++)ee(Z.__webglFramebuffer[Ye][fe],U,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,fe);else ee(Z.__webglFramebuffer[Ye],U,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0);g(D)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Ye=0,fe=Ce.length;Ye<fe;Ye++){const We=Ce[Ye],$=n.get(We);t.bindTexture(s.TEXTURE_2D,$.__webglTexture),Ie(s.TEXTURE_2D,We),ee(Z.__webglFramebuffer,U,We,s.COLOR_ATTACHMENT0+Ye,s.TEXTURE_2D,0),g(We)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let Ye=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ye=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ye,pe.__webglTexture),Ie(Ye,D),D.mipmaps&&D.mipmaps.length>0)for(let fe=0;fe<D.mipmaps.length;fe++)ee(Z.__webglFramebuffer[fe],U,D,s.COLOR_ATTACHMENT0,Ye,fe);else ee(Z.__webglFramebuffer,U,D,s.COLOR_ATTACHMENT0,Ye,0);g(D)&&p(Ye),t.unbindTexture()}U.depthBuffer&&ze(U)}function me(U){const D=U.textures;for(let Z=0,pe=D.length;Z<pe;Z++){const Ce=D[Z];if(g(Ce)){const Me=E(U),qe=n.get(Ce).__webglTexture;t.bindTexture(Me,qe),p(Me),t.unbindTexture()}}}const _=[],V=[];function xe(U){if(U.samples>0){if(Ne(U)===!1){const D=U.textures,Z=U.width,pe=U.height;let Ce=s.COLOR_BUFFER_BIT;const Me=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,qe=n.get(U),Ye=D.length>1;if(Ye)for(let fe=0;fe<D.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let fe=0;fe<D.length;fe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Ce|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Ce|=s.STENCIL_BUFFER_BIT)),Ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,qe.__webglColorRenderbuffer[fe]);const We=n.get(D[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,We,0)}s.blitFramebuffer(0,0,Z,pe,0,0,Z,pe,Ce,s.NEAREST),c===!0&&(_.length=0,V.length=0,_.push(s.COLOR_ATTACHMENT0+fe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(_.push(Me),V.push(Me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ye)for(let fe=0;fe<D.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,qe.__webglColorRenderbuffer[fe]);const We=n.get(D[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,We,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const D=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function ce(U){return Math.min(i.maxSamples,U.samples)}function Ne(U){const D=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ee(U){const D=o.render.frame;u.get(U)!==D&&(u.set(U,D),U.update())}function Ze(U,D){const Z=U.colorSpace,pe=U.format,Ce=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==gi&&Z!==gr&&(Jt.getTransfer(Z)===mn?(pe!==Oi||Ce!==ws)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),D}function se(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=j,this.rebindTextures=I,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ne}function Cb(s,e){function t(n,i=gr){let r;const o=Jt.getTransfer(i);if(n===ws)return s.UNSIGNED_BYTE;if(n===rh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===S0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===M0)return s.BYTE;if(n===w0)return s.SHORT;if(n===qa)return s.UNSIGNED_SHORT;if(n===sh)return s.INT;if(n===Hr)return s.UNSIGNED_INT;if(n===is)return s.FLOAT;if(n===Ko)return s.HALF_FLOAT;if(n===E0)return s.ALPHA;if(n===T0)return s.RGB;if(n===Oi)return s.RGBA;if(n===A0)return s.LUMINANCE;if(n===R0)return s.LUMINANCE_ALPHA;if(n===No)return s.DEPTH_COMPONENT;if(n===Go)return s.DEPTH_STENCIL;if(n===Cl)return s.RED;if(n===ah)return s.RED_INTEGER;if(n===C0)return s.RG;if(n===ch)return s.RG_INTEGER;if(n===lh)return s.RGBA_INTEGER;if(n===pl||n===ml||n===gl||n===xl)if(o===mn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gf||n===xf||n===vf||n===yf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_f||n===bf||n===Mf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_f||n===bf)return o===mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wf||n===Sf||n===Ef||n===Tf||n===Af||n===Rf||n===Cf||n===Pf||n===Lf||n===If||n===Df||n===Nf||n===Uf||n===kf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ef)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Af)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===If)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Df)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===Ff||n===zf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return o===mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ff)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===P0||n===Of||n===Bf||n===Hf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Of)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Pb={type:"move"};class qu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,n),p=this._getHandJoint(l,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&d>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pb)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ib=`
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

}`;class Db{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Pn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bn({vertexShader:Lb,fragmentShader:Ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nb extends Zo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,m=null,x=null;const M=new Db,g=t.getContextAttributes();let p=null,E=null;const b=[],v=[],P=new tt;let S=null;const T=new Zn;T.viewport=new jt;const L=new Zn;L.viewport=new jt;const C=[T,L],R=new Wx;let z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let be=b[ue];return be===void 0&&(be=new qu,b[ue]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ue){let be=b[ue];return be===void 0&&(be=new qu,b[ue]=be),be.getGripSpace()},this.getHand=function(ue){let be=b[ue];return be===void 0&&(be=new qu,b[ue]=be),be.getHandSpace()};function k(ue){const be=v.indexOf(ue.inputSource);if(be===-1)return;const ee=b[be];ee!==void 0&&(ee.update(ue.inputSource,ue.frame,l||o),ee.dispatchEvent({type:ue.type,data:ue.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",q);for(let ue=0;ue<b.length;ue++){const be=v[ue];be!==null&&(v[ue]=null,b[ue].disconnect(be))}z=null,N=null,M.reset(),e.setRenderTarget(p),m=null,d=null,f=null,i=null,E=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ue){l=ue},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(ue){if(i=ue,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(P),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,ie=null,y=null;g.depth&&(y=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?Go:No,ie=g.stencil?Vo:Hr);const ze={colorFormat:t.RGBA8,depthFormat:y,scaleFactor:r};f=new XRWebGLBinding(i,t),d=f.createProjectionLayer(ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new wr(d.textureWidth,d.textureHeight,{format:Oi,type:ws,depthTexture:new j0(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new wr(m.framebufferWidth,m.framebufferHeight,{format:Oi,type:ws,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function q(ue){for(let be=0;be<ue.removed.length;be++){const ee=ue.removed[be],ie=v.indexOf(ee);ie>=0&&(v[ie]=null,b[ie].disconnect(ee))}for(let be=0;be<ue.added.length;be++){const ee=ue.added[be];let ie=v.indexOf(ee);if(ie===-1){for(let ze=0;ze<b.length;ze++)if(ze>=v.length){v.push(ee),ie=ze;break}else if(v[ze]===null){v[ze]=ee,ie=ze;break}if(ie===-1)break}const y=b[ie];y&&y.connect(ee)}}const X=new O,K=new O;function j(ue,be,ee){X.setFromMatrixPosition(be.matrixWorld),K.setFromMatrixPosition(ee.matrixWorld);const ie=X.distanceTo(K),y=be.projectionMatrix.elements,ze=ee.projectionMatrix.elements,I=y[14]/(y[10]-1),Xe=y[14]/(y[10]+1),me=(y[9]+1)/y[5],_=(y[9]-1)/y[5],V=(y[8]-1)/y[0],xe=(ze[8]+1)/ze[0],ce=I*V,Ne=I*xe,Ee=ie/(-V+xe),Ze=Ee*-V;if(be.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(Ze),ue.translateZ(Ee),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),y[10]===-1)ue.projectionMatrix.copy(be.projectionMatrix),ue.projectionMatrixInverse.copy(be.projectionMatrixInverse);else{const se=I+Ee,U=Xe+Ee,D=ce-Ze,Z=Ne+(ie-Ze),pe=me*Xe/U*se,Ce=_*Xe/U*se;ue.projectionMatrix.makePerspective(D,Z,pe,Ce,se,U),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function ae(ue,be){be===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(be.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(i===null)return;let be=ue.near,ee=ue.far;M.texture!==null&&(M.depthNear>0&&(be=M.depthNear),M.depthFar>0&&(ee=M.depthFar)),R.near=L.near=T.near=be,R.far=L.far=T.far=ee,(z!==R.near||N!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,N=R.far),T.layers.mask=ue.layers.mask|2,L.layers.mask=ue.layers.mask|4,R.layers.mask=T.layers.mask|L.layers.mask;const ie=ue.parent,y=R.cameras;ae(R,ie);for(let ze=0;ze<y.length;ze++)ae(y[ze],ie);y.length===2?j(R,T,L):R.projectionMatrix.copy(T.projectionMatrix),he(ue,R,ie)};function he(ue,be,ee){ee===null?ue.matrix.copy(be.matrixWorld):(ue.matrix.copy(ee.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(be.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(be.projectionMatrix),ue.projectionMatrixInverse.copy(be.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Wo*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(ue){c=ue,d!==null&&(d.fixedFoveation=ue),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ue)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(R)};let de=null;function Ie(ue,be){if(u=be.getViewerPose(l||o),x=be,u!==null){const ee=u.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let ie=!1;ee.length!==R.cameras.length&&(R.cameras.length=0,ie=!0);for(let ze=0;ze<ee.length;ze++){const I=ee[ze];let Xe=null;if(m!==null)Xe=m.getViewport(I);else{const _=f.getViewSubImage(d,I);Xe=_.viewport,ze===0&&(e.setRenderTargetTextures(E,_.colorTexture,d.ignoreDepthValues?void 0:_.depthStencilTexture),e.setRenderTarget(E))}let me=C[ze];me===void 0&&(me=new Zn,me.layers.enable(ze),me.viewport=new jt,C[ze]=me),me.matrix.fromArray(I.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(I.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ze===0&&(R.matrix.copy(me.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ie===!0&&R.cameras.push(me)}const y=i.enabledFeatures;if(y&&y.includes("depth-sensing")){const ze=f.getDepthInformation(ee[0]);ze&&ze.isValid&&ze.texture&&M.init(e,ze,i.renderState)}}for(let ee=0;ee<b.length;ee++){const ie=v[ee],y=b[ee];ie!==null&&y!==void 0&&y.update(ie,be,l||o)}de&&de(ue,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),x=null}const Be=new om;Be.setAnimationLoop(Ie),this.setAnimationLoop=function(ue){de=ue},this.dispose=function(){}}}const Ir=new ss,Ub=new bt;function kb(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,B0(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,E,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,E,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=e.get(p),b=E.envMap,v=E.envMapRotation;b&&(g.envMap.value=b,Ir.copy(v),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),g.envMapRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(Ir)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Fb(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){const v=b.program;n.uniformBlockBinding(E,v)}function l(E,b){let v=i[E.id];v===void 0&&(x(E),v=u(E),i[E.id]=v,E.addEventListener("dispose",g));const P=b.program;n.updateUBOMapping(E,P);const S=e.render.frame;r[E.id]!==S&&(d(E),r[E.id]=S)}function u(E){const b=f();E.__bindingPointIndex=b;const v=s.createBuffer(),P=E.__size,S=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,P,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const b=i[E.id],v=E.uniforms,P=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,T=v.length;S<T;S++){const L=Array.isArray(v[S])?v[S]:[v[S]];for(let C=0,R=L.length;C<R;C++){const z=L[C];if(m(z,S,C,P)===!0){const N=z.__offset,k=Array.isArray(z.value)?z.value:[z.value];let H=0;for(let q=0;q<k.length;q++){const X=k[q],K=M(X);typeof X=="number"||typeof X=="boolean"?(z.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,N+H,z.__data)):X.isMatrix3?(z.__data[0]=X.elements[0],z.__data[1]=X.elements[1],z.__data[2]=X.elements[2],z.__data[3]=0,z.__data[4]=X.elements[3],z.__data[5]=X.elements[4],z.__data[6]=X.elements[5],z.__data[7]=0,z.__data[8]=X.elements[6],z.__data[9]=X.elements[7],z.__data[10]=X.elements[8],z.__data[11]=0):(X.toArray(z.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(E,b,v,P){const S=E.value,T=b+"_"+v;if(P[T]===void 0)return typeof S=="number"||typeof S=="boolean"?P[T]=S:P[T]=S.clone(),!0;{const L=P[T];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return P[T]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function x(E){const b=E.uniforms;let v=0;const P=16;for(let T=0,L=b.length;T<L;T++){const C=Array.isArray(b[T])?b[T]:[b[T]];for(let R=0,z=C.length;R<z;R++){const N=C[R],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,q=k.length;H<q;H++){const X=k[H],K=M(X),j=v%P,ae=j%K.boundary,he=j+ae;v+=ae,he!==0&&P-he<K.storage&&(v+=P-he),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=K.storage}}}const S=v%P;return S>0&&(v+=P-S),E.__size=v,E.__cache={},this}function M(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function g(E){const b=E.target;b.removeEventListener("dispose",g);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const E in i)s.deleteBuffer(i[E]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class zb{constructor(e={}){const{canvas:t=h1(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),M=new Int32Array(4);let g=null,p=null;const E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=_r,this.toneMappingExposure=1;const v=this;let P=!1,S=0,T=0,L=null,C=-1,R=null;const z=new jt,N=new jt;let k=null;const H=new xt(0);let q=0,X=t.width,K=t.height,j=1,ae=null,he=null;const de=new jt(0,0,X,K),Ie=new jt(0,0,X,K);let Be=!1;const ue=new Pl;let be=!1,ee=!1;this.transmissionResolutionScale=1;const ie=new bt,y=new bt,ze=new O,I=new jt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function _(){return L===null?j:1}let V=n;function xe(B,re){return t.getContext(B,re)}try{const B={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ih}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Je,!1),V===null){const re="webgl2";if(V=xe(re,B),V===null)throw xe(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let ce,Ne,Ee,Ze,se,U,D,Z,pe,Ce,Me,qe,Ye,fe,We,$,_e,W,J,le,De,He,$e,Y;function Oe(){ce=new Y_(V),ce.init(),He=new Cb(V,ce),Ne=new H_(V,ce,e,He),Ee=new Ab(V,ce),Ne.reverseDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),Ze=new K_(V),se=new pb,U=new Rb(V,ce,Ee,se,Ne,He,Ze),D=new G_(v),Z=new q_(v),pe=new iv(V),$e=new O_(V,pe),Ce=new j_(V,pe,Ze,$e),Me=new J_(V,Ce,pe,Ze),J=new Z_(V,Ne,U),$=new V_(se),qe=new db(v,D,Z,ce,Ne,$e,$),Ye=new kb(v,se),fe=new gb,We=new Mb(ce),W=new z_(v,D,Z,Ee,Me,m,c),_e=new Eb(v,Me,Ne),Y=new Fb(V,Ze,Ne,Ee),le=new B_(V,ce,Ze),De=new $_(V,ce,Ze),Ze.programs=qe.programs,v.capabilities=Ne,v.extensions=ce,v.properties=se,v.renderLists=fe,v.shadowMap=_e,v.state=Ee,v.info=Ze}Oe();const ve=new Nb(v,V);this.xr=ve,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const B=ce.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=ce.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(B){B!==void 0&&(j=B,this.setSize(X,K,!1))},this.getSize=function(B){return B.set(X,K)},this.setSize=function(B,re,we=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=B,K=re,t.width=Math.floor(B*j),t.height=Math.floor(re*j),we===!0&&(t.style.width=B+"px",t.style.height=re+"px"),this.setViewport(0,0,B,re)},this.getDrawingBufferSize=function(B){return B.set(X*j,K*j).floor()},this.setDrawingBufferSize=function(B,re,we){X=B,K=re,j=we,t.width=Math.floor(B*we),t.height=Math.floor(re*we),this.setViewport(0,0,B,re)},this.getCurrentViewport=function(B){return B.copy(z)},this.getViewport=function(B){return B.copy(de)},this.setViewport=function(B,re,we,Ae){B.isVector4?de.set(B.x,B.y,B.z,B.w):de.set(B,re,we,Ae),Ee.viewport(z.copy(de).multiplyScalar(j).round())},this.getScissor=function(B){return B.copy(Ie)},this.setScissor=function(B,re,we,Ae){B.isVector4?Ie.set(B.x,B.y,B.z,B.w):Ie.set(B,re,we,Ae),Ee.scissor(N.copy(Ie).multiplyScalar(j).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(B){Ee.setScissorTest(Be=B)},this.setOpaqueSort=function(B){ae=B},this.setTransparentSort=function(B){he=B},this.getClearColor=function(B){return B.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor.apply(W,arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha.apply(W,arguments)},this.clear=function(B=!0,re=!0,we=!0){let Ae=0;if(B){let oe=!1;if(L!==null){const Qe=L.texture.format;oe=Qe===lh||Qe===ch||Qe===ah}if(oe){const Qe=L.texture.type,ot=Qe===ws||Qe===Hr||Qe===qa||Qe===Vo||Qe===rh||Qe===oh,rt=W.getClearColor(),ht=W.getClearAlpha(),vt=rt.r,Et=rt.g,ke=rt.b;ot?(x[0]=vt,x[1]=Et,x[2]=ke,x[3]=ht,V.clearBufferuiv(V.COLOR,0,x)):(M[0]=vt,M[1]=Et,M[2]=ke,M[3]=ht,V.clearBufferiv(V.COLOR,0,M))}else Ae|=V.COLOR_BUFFER_BIT}re&&(Ae|=V.DEPTH_BUFFER_BIT),we&&(Ae|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),W.dispose(),fe.dispose(),We.dispose(),se.dispose(),D.dispose(),Z.dispose(),Me.dispose(),$e.dispose(),Y.dispose(),qe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Wi),ve.removeEventListener("sessionend",os),Ln.stop()};function Te(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function je(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const B=Ze.autoReset,re=_e.enabled,we=_e.autoUpdate,Ae=_e.needsUpdate,oe=_e.type;Oe(),Ze.autoReset=B,_e.enabled=re,_e.autoUpdate=we,_e.needsUpdate=Ae,_e.type=oe}function Je(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ft(B){const re=B.target;re.removeEventListener("dispose",ft),_t(re)}function _t(B){Bt(B),se.remove(B)}function Bt(B){const re=se.get(B).programs;re!==void 0&&(re.forEach(function(we){qe.releaseProgram(we)}),B.isShaderMaterial&&qe.releaseShaderCache(B))}this.renderBufferDirect=function(B,re,we,Ae,oe,Qe){re===null&&(re=Xe);const ot=oe.isMesh&&oe.matrixWorld.determinant()<0,rt=Jn(B,re,we,Ae,oe);Ee.setMaterial(Ae,ot);let ht=we.index,vt=1;if(Ae.wireframe===!0){if(ht=Ce.getWireframeAttribute(we),ht===void 0)return;vt=2}const Et=we.drawRange,ke=we.attributes.position;let Ut=Et.start*vt,Xt=(Et.start+Et.count)*vt;Qe!==null&&(Ut=Math.max(Ut,Qe.start*vt),Xt=Math.min(Xt,(Qe.start+Qe.count)*vt)),ht!==null?(Ut=Math.max(Ut,0),Xt=Math.min(Xt,ht.count)):ke!=null&&(Ut=Math.max(Ut,0),Xt=Math.min(Xt,ke.count));const vn=Xt-Ut;if(vn<0||vn===1/0)return;$e.setup(oe,Ae,rt,we,ht);let hn,kt=le;if(ht!==null&&(hn=pe.get(ht),kt=De,kt.setIndex(hn)),oe.isMesh)Ae.wireframe===!0?(Ee.setLineWidth(Ae.wireframeLinewidth*_()),kt.setMode(V.LINES)):kt.setMode(V.TRIANGLES);else if(oe.isLine){let yt=Ae.linewidth;yt===void 0&&(yt=1),Ee.setLineWidth(yt*_()),oe.isLineSegments?kt.setMode(V.LINES):oe.isLineLoop?kt.setMode(V.LINE_LOOP):kt.setMode(V.LINE_STRIP)}else oe.isPoints?kt.setMode(V.POINTS):oe.isSprite&&kt.setMode(V.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)kt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))kt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const yt=oe._multiDrawStarts,tn=oe._multiDrawCounts,Ft=oe._multiDrawCount,jn=ht?pe.get(ht).bytesPerElement:1,Hn=se.get(Ae).currentProgram.getUniforms();for(let ge=0;ge<Ft;ge++)Hn.setValue(V,"_gl_DrawID",ge),kt.render(yt[ge]/jn,tn[ge])}else if(oe.isInstancedMesh)kt.renderInstances(Ut,vn,oe.count);else if(we.isInstancedBufferGeometry){const yt=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,tn=Math.min(we.instanceCount,yt);kt.renderInstances(Ut,vn,tn)}else kt.render(Ut,vn)};function Ct(B,re,we){B.transparent===!0&&B.side===Ai&&B.forceSinglePass===!1?(B.side=pi,B.needsUpdate=!0,Nn(B,re,we),B.side=bs,B.needsUpdate=!0,Nn(B,re,we),B.side=Ai):Nn(B,re,we)}this.compile=function(B,re,we=null){we===null&&(we=B),p=We.get(we),p.init(re),b.push(p),we.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),B!==we&&B.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();const Ae=new Set;return B.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Qe=oe.material;if(Qe)if(Array.isArray(Qe))for(let ot=0;ot<Qe.length;ot++){const rt=Qe[ot];Ct(rt,we,oe),Ae.add(rt)}else Ct(Qe,we,oe),Ae.add(Qe)}),b.pop(),p=null,Ae},this.compileAsync=function(B,re,we=null){const Ae=this.compile(B,re,we);return new Promise(oe=>{function Qe(){if(Ae.forEach(function(ot){se.get(ot).currentProgram.isReady()&&Ae.delete(ot)}),Ae.size===0){oe(B);return}setTimeout(Qe,10)}ce.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)})};let St=null;function Wt(B){St&&St(B)}function Wi(){Ln.stop()}function os(){Ln.start()}const Ln=new om;Ln.setAnimationLoop(Wt),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(B){St=B,ve.setAnimationLoop(B),B===null?Ln.stop():Ln.start()},ve.addEventListener("sessionstart",Wi),ve.addEventListener("sessionend",os),this.render=function(B,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(re),re=ve.getCamera()),B.isScene===!0&&B.onBeforeRender(v,B,re,L),p=We.get(B,b.length),p.init(re),b.push(p),y.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),ue.setFromProjectionMatrix(y),ee=this.localClippingEnabled,be=$.init(this.clippingPlanes,ee),g=fe.get(B,E.length),g.init(),E.push(g),ve.enabled===!0&&ve.isPresenting===!0){const Qe=v.xr.getDepthSensingMesh();Qe!==null&&Xi(Qe,re,-1/0,v.sortObjects)}Xi(B,re,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ae,he),me=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,me&&W.addToRenderList(g,B),this.info.render.frame++,be===!0&&$.beginShadows();const we=p.state.shadowsArray;_e.render(we,B,re),be===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const Ae=g.opaque,oe=g.transmissive;if(p.setupLights(),re.isArrayCamera){const Qe=re.cameras;if(oe.length>0)for(let ot=0,rt=Qe.length;ot<rt;ot++){const ht=Qe[ot];qi(Ae,oe,B,ht)}me&&W.render(B);for(let ot=0,rt=Qe.length;ot<rt;ot++){const ht=Qe[ot];ai(g,B,ht,ht.viewport)}}else oe.length>0&&qi(Ae,oe,B,re),me&&W.render(B),ai(g,B,re);L!==null&&T===0&&(U.updateMultisampleRenderTarget(L),U.updateRenderTargetMipmap(L)),B.isScene===!0&&B.onAfterRender(v,B,re),$e.resetDefaultState(),C=-1,R=null,b.pop(),b.length>0?(p=b[b.length-1],be===!0&&$.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Xi(B,re,we,Ae){if(B.visible===!1)return;if(B.layers.test(re.layers)){if(B.isGroup)we=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(re);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||ue.intersectsSprite(B)){Ae&&I.setFromMatrixPosition(B.matrixWorld).applyMatrix4(y);const ot=Me.update(B),rt=B.material;rt.visible&&g.push(B,ot,rt,we,I.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||ue.intersectsObject(B))){const ot=Me.update(B),rt=B.material;if(Ae&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),I.copy(B.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),I.copy(ot.boundingSphere.center)),I.applyMatrix4(B.matrixWorld).applyMatrix4(y)),Array.isArray(rt)){const ht=ot.groups;for(let vt=0,Et=ht.length;vt<Et;vt++){const ke=ht[vt],Ut=rt[ke.materialIndex];Ut&&Ut.visible&&g.push(B,ot,Ut,we,I.z,ke)}}else rt.visible&&g.push(B,ot,rt,we,I.z,null)}}const Qe=B.children;for(let ot=0,rt=Qe.length;ot<rt;ot++)Xi(Qe[ot],re,we,Ae)}function ai(B,re,we,Ae){const oe=B.opaque,Qe=B.transmissive,ot=B.transparent;p.setupLightsView(we),be===!0&&$.setGlobalState(v.clippingPlanes,we),Ae&&Ee.viewport(z.copy(Ae)),oe.length>0&&In(oe,re,we),Qe.length>0&&In(Qe,re,we),ot.length>0&&In(ot,re,we),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function qi(B,re,we,Ae){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Ae.id]===void 0&&(p.state.transmissionRenderTarget[Ae.id]=new wr(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Ko:ws,minFilter:Xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const Qe=p.state.transmissionRenderTarget[Ae.id],ot=Ae.viewport||z;Qe.setSize(ot.z*v.transmissionResolutionScale,ot.w*v.transmissionResolutionScale);const rt=v.getRenderTarget();v.setRenderTarget(Qe),v.getClearColor(H),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),me&&W.render(we);const ht=v.toneMapping;v.toneMapping=_r;const vt=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),p.setupLightsView(Ae),be===!0&&$.setGlobalState(v.clippingPlanes,Ae),In(B,we,Ae),U.updateMultisampleRenderTarget(Qe),U.updateRenderTargetMipmap(Qe),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ke=0,Ut=re.length;ke<Ut;ke++){const Xt=re[ke],vn=Xt.object,hn=Xt.geometry,kt=Xt.material,yt=Xt.group;if(kt.side===Ai&&vn.layers.test(Ae.layers)){const tn=kt.side;kt.side=pi,kt.needsUpdate=!0,an(vn,we,Ae,hn,kt,yt),kt.side=tn,kt.needsUpdate=!0,Et=!0}}Et===!0&&(U.updateMultisampleRenderTarget(Qe),U.updateRenderTargetMipmap(Qe))}v.setRenderTarget(rt),v.setClearColor(H,q),vt!==void 0&&(Ae.viewport=vt),v.toneMapping=ht}function In(B,re,we){const Ae=re.isScene===!0?re.overrideMaterial:null;for(let oe=0,Qe=B.length;oe<Qe;oe++){const ot=B[oe],rt=ot.object,ht=ot.geometry,vt=Ae===null?ot.material:Ae,Et=ot.group;rt.layers.test(we.layers)&&an(rt,re,we,ht,vt,Et)}}function an(B,re,we,Ae,oe,Qe){B.onBeforeRender(v,re,we,Ae,oe,Qe),B.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),oe.onBeforeRender(v,re,we,Ae,B,Qe),oe.transparent===!0&&oe.side===Ai&&oe.forceSinglePass===!1?(oe.side=pi,oe.needsUpdate=!0,v.renderBufferDirect(we,re,Ae,oe,B,Qe),oe.side=bs,oe.needsUpdate=!0,v.renderBufferDirect(we,re,Ae,oe,B,Qe),oe.side=Ai):v.renderBufferDirect(we,re,Ae,oe,B,Qe),B.onAfterRender(v,re,we,Ae,oe,Qe)}function Nn(B,re,we){re.isScene!==!0&&(re=Xe);const Ae=se.get(B),oe=p.state.lights,Qe=p.state.shadowsArray,ot=oe.state.version,rt=qe.getParameters(B,oe.state,Qe,re,we),ht=qe.getProgramCacheKey(rt);let vt=Ae.programs;Ae.environment=B.isMeshStandardMaterial?re.environment:null,Ae.fog=re.fog,Ae.envMap=(B.isMeshStandardMaterial?Z:D).get(B.envMap||Ae.environment),Ae.envMapRotation=Ae.environment!==null&&B.envMap===null?re.environmentRotation:B.envMapRotation,vt===void 0&&(B.addEventListener("dispose",ft),vt=new Map,Ae.programs=vt);let Et=vt.get(ht);if(Et!==void 0){if(Ae.currentProgram===Et&&Ae.lightsStateVersion===ot)return en(B,rt),Et}else rt.uniforms=qe.getUniforms(B),B.onBeforeCompile(rt,v),Et=qe.acquireProgram(rt,ht),vt.set(ht,Et),Ae.uniforms=rt.uniforms;const ke=Ae.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(ke.clippingPlanes=$.uniform),en(B,rt),Ae.needsLights=Ci(B),Ae.lightsStateVersion=ot,Ae.needsLights&&(ke.ambientLightColor.value=oe.state.ambient,ke.lightProbe.value=oe.state.probe,ke.directionalLights.value=oe.state.directional,ke.directionalLightShadows.value=oe.state.directionalShadow,ke.spotLights.value=oe.state.spot,ke.spotLightShadows.value=oe.state.spotShadow,ke.rectAreaLights.value=oe.state.rectArea,ke.ltc_1.value=oe.state.rectAreaLTC1,ke.ltc_2.value=oe.state.rectAreaLTC2,ke.pointLights.value=oe.state.point,ke.pointLightShadows.value=oe.state.pointShadow,ke.hemisphereLights.value=oe.state.hemi,ke.directionalShadowMap.value=oe.state.directionalShadowMap,ke.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,ke.spotShadowMap.value=oe.state.spotShadowMap,ke.spotLightMatrix.value=oe.state.spotLightMatrix,ke.spotLightMap.value=oe.state.spotLightMap,ke.pointShadowMap.value=oe.state.pointShadowMap,ke.pointShadowMatrix.value=oe.state.pointShadowMatrix),Ae.currentProgram=Et,Ae.uniformsList=null,Et}function Mn(B){if(B.uniformsList===null){const re=B.currentProgram.getUniforms();B.uniformsList=_l.seqWithValue(re.seq,B.uniforms)}return B.uniformsList}function en(B,re){const we=se.get(B);we.outputColorSpace=re.outputColorSpace,we.batching=re.batching,we.batchingColor=re.batchingColor,we.instancing=re.instancing,we.instancingColor=re.instancingColor,we.instancingMorph=re.instancingMorph,we.skinning=re.skinning,we.morphTargets=re.morphTargets,we.morphNormals=re.morphNormals,we.morphColors=re.morphColors,we.morphTargetsCount=re.morphTargetsCount,we.numClippingPlanes=re.numClippingPlanes,we.numIntersection=re.numClipIntersection,we.vertexAlphas=re.vertexAlphas,we.vertexTangents=re.vertexTangents,we.toneMapping=re.toneMapping}function Jn(B,re,we,Ae,oe){re.isScene!==!0&&(re=Xe),U.resetTextureUnits();const Qe=re.fog,ot=Ae.isMeshStandardMaterial?re.environment:null,rt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:gi,ht=(Ae.isMeshStandardMaterial?Z:D).get(Ae.envMap||ot),vt=Ae.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,Et=!!we.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),ke=!!we.morphAttributes.position,Ut=!!we.morphAttributes.normal,Xt=!!we.morphAttributes.color;let vn=_r;Ae.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(vn=v.toneMapping);const hn=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,kt=hn!==void 0?hn.length:0,yt=se.get(Ae),tn=p.state.lights;if(be===!0&&(ee===!0||B!==R)){const Mt=B===R&&Ae.id===C;$.setState(Ae,B,Mt)}let Ft=!1;Ae.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==tn.state.version||yt.outputColorSpace!==rt||oe.isBatchedMesh&&yt.batching===!1||!oe.isBatchedMesh&&yt.batching===!0||oe.isBatchedMesh&&yt.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&yt.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&yt.instancing===!1||!oe.isInstancedMesh&&yt.instancing===!0||oe.isSkinnedMesh&&yt.skinning===!1||!oe.isSkinnedMesh&&yt.skinning===!0||oe.isInstancedMesh&&yt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&yt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&yt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&yt.instancingMorph===!1&&oe.morphTexture!==null||yt.envMap!==ht||Ae.fog===!0&&yt.fog!==Qe||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==$.numPlanes||yt.numIntersection!==$.numIntersection)||yt.vertexAlphas!==vt||yt.vertexTangents!==Et||yt.morphTargets!==ke||yt.morphNormals!==Ut||yt.morphColors!==Xt||yt.toneMapping!==vn||yt.morphTargetsCount!==kt)&&(Ft=!0):(Ft=!0,yt.__version=Ae.version);let jn=yt.currentProgram;Ft===!0&&(jn=Nn(Ae,re,oe));let Hn=!1,ge=!1,Fe=!1;const st=jn.getUniforms(),at=yt.uniforms;if(Ee.useProgram(jn.program)&&(Hn=!0,ge=!0,Fe=!0),Ae.id!==C&&(C=Ae.id,ge=!0),Hn||R!==B){Ee.buffers.depth.getReversed()?(ie.copy(B.projectionMatrix),p1(ie),m1(ie),st.setValue(V,"projectionMatrix",ie)):st.setValue(V,"projectionMatrix",B.projectionMatrix),st.setValue(V,"viewMatrix",B.matrixWorldInverse);const wt=st.map.cameraPosition;wt!==void 0&&wt.setValue(V,ze.setFromMatrixPosition(B.matrixWorld)),Ne.logarithmicDepthBuffer&&st.setValue(V,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&st.setValue(V,"isOrthographic",B.isOrthographicCamera===!0),R!==B&&(R=B,ge=!0,Fe=!0)}if(oe.isSkinnedMesh){st.setOptional(V,oe,"bindMatrix"),st.setOptional(V,oe,"bindMatrixInverse");const Mt=oe.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),st.setValue(V,"boneTexture",Mt.boneTexture,U))}oe.isBatchedMesh&&(st.setOptional(V,oe,"batchingTexture"),st.setValue(V,"batchingTexture",oe._matricesTexture,U),st.setOptional(V,oe,"batchingIdTexture"),st.setValue(V,"batchingIdTexture",oe._indirectTexture,U),st.setOptional(V,oe,"batchingColorTexture"),oe._colorsTexture!==null&&st.setValue(V,"batchingColorTexture",oe._colorsTexture,U));const dt=we.morphAttributes;if((dt.position!==void 0||dt.normal!==void 0||dt.color!==void 0)&&J.update(oe,we,jn),(ge||yt.receiveShadow!==oe.receiveShadow)&&(yt.receiveShadow=oe.receiveShadow,st.setValue(V,"receiveShadow",oe.receiveShadow)),Ae.isMeshGouraudMaterial&&Ae.envMap!==null&&(at.envMap.value=ht,at.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),Ae.isMeshStandardMaterial&&Ae.envMap===null&&re.environment!==null&&(at.envMapIntensity.value=re.environmentIntensity),ge&&(st.setValue(V,"toneMappingExposure",v.toneMappingExposure),yt.needsLights&&Un(at,Fe),Qe&&Ae.fog===!0&&Ye.refreshFogUniforms(at,Qe),Ye.refreshMaterialUniforms(at,Ae,j,K,p.state.transmissionRenderTarget[B.id]),_l.upload(V,Mn(yt),at,U)),Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(_l.upload(V,Mn(yt),at,U),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&st.setValue(V,"center",oe.center),st.setValue(V,"modelViewMatrix",oe.modelViewMatrix),st.setValue(V,"normalMatrix",oe.normalMatrix),st.setValue(V,"modelMatrix",oe.matrixWorld),Ae.isShaderMaterial||Ae.isRawShaderMaterial){const Mt=Ae.uniformsGroups;for(let wt=0,Kt=Mt.length;wt<Kt;wt++){const yn=Mt[wt];Y.update(yn,jn),Y.bind(yn,jn)}}return jn}function Un(B,re){B.ambientLightColor.needsUpdate=re,B.lightProbe.needsUpdate=re,B.directionalLights.needsUpdate=re,B.directionalLightShadows.needsUpdate=re,B.pointLights.needsUpdate=re,B.pointLightShadows.needsUpdate=re,B.spotLights.needsUpdate=re,B.spotLightShadows.needsUpdate=re,B.rectAreaLights.needsUpdate=re,B.hemisphereLights.needsUpdate=re}function Ci(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(B,re,we){se.get(B.texture).__webglTexture=re,se.get(B.depthTexture).__webglTexture=we;const Ae=se.get(B);Ae.__hasExternalTextures=!0,Ae.__autoAllocateDepthBuffer=we===void 0,Ae.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(B,re){const we=se.get(B);we.__webglFramebuffer=re,we.__useDefaultFramebuffer=re===void 0};const wn=V.createFramebuffer();this.setRenderTarget=function(B,re=0,we=0){L=B,S=re,T=we;let Ae=!0,oe=null,Qe=!1,ot=!1;if(B){const ht=se.get(B);if(ht.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(V.FRAMEBUFFER,null),Ae=!1;else if(ht.__webglFramebuffer===void 0)U.setupRenderTarget(B);else if(ht.__hasExternalTextures)U.rebindTextures(B,se.get(B.texture).__webglTexture,se.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const ke=B.depthTexture;if(ht.__boundDepthTexture!==ke){if(ke!==null&&se.has(ke)&&(B.width!==ke.image.width||B.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(B)}}const vt=B.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ot=!0);const Et=se.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Et[re])?oe=Et[re][we]:oe=Et[re],Qe=!0):B.samples>0&&U.useMultisampledRTT(B)===!1?oe=se.get(B).__webglMultisampledFramebuffer:Array.isArray(Et)?oe=Et[we]:oe=Et,z.copy(B.viewport),N.copy(B.scissor),k=B.scissorTest}else z.copy(de).multiplyScalar(j).floor(),N.copy(Ie).multiplyScalar(j).floor(),k=Be;if(we!==0&&(oe=wn),Ee.bindFramebuffer(V.FRAMEBUFFER,oe)&&Ae&&Ee.drawBuffers(B,oe),Ee.viewport(z),Ee.scissor(N),Ee.setScissorTest(k),Qe){const ht=se.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+re,ht.__webglTexture,we)}else if(ot){const ht=se.get(B.texture),vt=re;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,ht.__webglTexture,we,vt)}else if(B!==null&&we!==0){const ht=se.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ht.__webglTexture,we)}C=-1},this.readRenderTargetPixels=function(B,re,we,Ae,oe,Qe,ot){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rt=se.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ot!==void 0&&(rt=rt[ot]),rt){Ee.bindFramebuffer(V.FRAMEBUFFER,rt);try{const ht=B.texture,vt=ht.format,Et=ht.type;if(!Ne.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=B.width-Ae&&we>=0&&we<=B.height-oe&&V.readPixels(re,we,Ae,oe,He.convert(vt),He.convert(Et),Qe)}finally{const ht=L!==null?se.get(L).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(B,re,we,Ae,oe,Qe,ot){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let rt=se.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ot!==void 0&&(rt=rt[ot]),rt){const ht=B.texture,vt=ht.format,Et=ht.type;if(!Ne.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(re>=0&&re<=B.width-Ae&&we>=0&&we<=B.height-oe){Ee.bindFramebuffer(V.FRAMEBUFFER,rt);const ke=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ke),V.bufferData(V.PIXEL_PACK_BUFFER,Qe.byteLength,V.STREAM_READ),V.readPixels(re,we,Ae,oe,He.convert(vt),He.convert(Et),0);const Ut=L!==null?se.get(L).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,Ut);const Xt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await d1(V,Xt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ke),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Qe),V.deleteBuffer(ke),V.deleteSync(Xt),Qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,re=null,we=0){B.isTexture!==!0&&(Ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),re=arguments[0]||null,B=arguments[1]);const Ae=Math.pow(2,-we),oe=Math.floor(B.image.width*Ae),Qe=Math.floor(B.image.height*Ae),ot=re!==null?re.x:0,rt=re!==null?re.y:0;U.setTexture2D(B,0),V.copyTexSubImage2D(V.TEXTURE_2D,we,0,0,ot,rt,oe,Qe),Ee.unbindTexture()};const Yi=V.createFramebuffer(),Rs=V.createFramebuffer();this.copyTextureToTexture=function(B,re,we=null,Ae=null,oe=0,Qe=null){B.isTexture!==!0&&(Ro("WebGLRenderer: copyTextureToTexture function signature has changed."),Ae=arguments[0]||null,B=arguments[1],re=arguments[2],Qe=arguments[3]||0,we=null),Qe===null&&(oe!==0?(Ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Qe=oe,oe=0):Qe=0);let ot,rt,ht,vt,Et,ke,Ut,Xt,vn;const hn=B.isCompressedTexture?B.mipmaps[Qe]:B.image;if(we!==null)ot=we.max.x-we.min.x,rt=we.max.y-we.min.y,ht=we.isBox3?we.max.z-we.min.z:1,vt=we.min.x,Et=we.min.y,ke=we.isBox3?we.min.z:0;else{const dt=Math.pow(2,-oe);ot=Math.floor(hn.width*dt),rt=Math.floor(hn.height*dt),B.isDataArrayTexture?ht=hn.depth:B.isData3DTexture?ht=Math.floor(hn.depth*dt):ht=1,vt=0,Et=0,ke=0}Ae!==null?(Ut=Ae.x,Xt=Ae.y,vn=Ae.z):(Ut=0,Xt=0,vn=0);const kt=He.convert(re.format),yt=He.convert(re.type);let tn;re.isData3DTexture?(U.setTexture3D(re,0),tn=V.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(U.setTexture2DArray(re,0),tn=V.TEXTURE_2D_ARRAY):(U.setTexture2D(re,0),tn=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,re.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,re.unpackAlignment);const Ft=V.getParameter(V.UNPACK_ROW_LENGTH),jn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Hn=V.getParameter(V.UNPACK_SKIP_PIXELS),ge=V.getParameter(V.UNPACK_SKIP_ROWS),Fe=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,hn.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,hn.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,vt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Et),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ke);const st=B.isDataArrayTexture||B.isData3DTexture,at=re.isDataArrayTexture||re.isData3DTexture;if(B.isDepthTexture){const dt=se.get(B),Mt=se.get(re),wt=se.get(dt.__renderTarget),Kt=se.get(Mt.__renderTarget);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,wt.__webglFramebuffer),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let yn=0;yn<ht;yn++)st&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.get(B).__webglTexture,oe,ke+yn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.get(re).__webglTexture,Qe,vn+yn)),V.blitFramebuffer(vt,Et,ot,rt,Ut,Xt,ot,rt,V.DEPTH_BUFFER_BIT,V.NEAREST);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(oe!==0||B.isRenderTargetTexture||se.has(B)){const dt=se.get(B),Mt=se.get(re);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,Yi),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,Rs);for(let wt=0;wt<ht;wt++)st?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dt.__webglTexture,oe,ke+wt):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dt.__webglTexture,oe),at?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Mt.__webglTexture,Qe,vn+wt):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mt.__webglTexture,Qe),oe!==0?V.blitFramebuffer(vt,Et,ot,rt,Ut,Xt,ot,rt,V.COLOR_BUFFER_BIT,V.NEAREST):at?V.copyTexSubImage3D(tn,Qe,Ut,Xt,vn+wt,vt,Et,ot,rt):V.copyTexSubImage2D(tn,Qe,Ut,Xt,vt,Et,ot,rt);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else at?B.isDataTexture||B.isData3DTexture?V.texSubImage3D(tn,Qe,Ut,Xt,vn,ot,rt,ht,kt,yt,hn.data):re.isCompressedArrayTexture?V.compressedTexSubImage3D(tn,Qe,Ut,Xt,vn,ot,rt,ht,kt,hn.data):V.texSubImage3D(tn,Qe,Ut,Xt,vn,ot,rt,ht,kt,yt,hn):B.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Qe,Ut,Xt,ot,rt,kt,yt,hn.data):B.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Qe,Ut,Xt,hn.width,hn.height,kt,hn.data):V.texSubImage2D(V.TEXTURE_2D,Qe,Ut,Xt,ot,rt,kt,yt,hn);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ft),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,jn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Hn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ge),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Fe),Qe===0&&re.generateMipmaps&&V.generateMipmap(tn),Ee.unbindTexture()},this.copyTextureToTexture3D=function(B,re,we=null,Ae=null,oe=0){return B.isTexture!==!0&&(Ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),we=arguments[0]||null,Ae=arguments[1]||null,B=arguments[2],re=arguments[3],oe=arguments[4]||0),Ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,re,we,Ae,oe)},this.initRenderTarget=function(B){se.get(B).__webglFramebuffer===void 0&&U.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?U.setTextureCube(B,0):B.isData3DTexture?U.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?U.setTexture2DArray(B,0):U.setTexture2D(B,0),Ee.unbindTexture()},this.resetState=function(){S=0,T=0,L=null,Ee.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Jt._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=g=>{let p;const E=b=>{const v=b.context;if(p||v.state==="closed"||!v.createScriptProcessor)return;const P=v.createScriptProcessor(2048,2,2);P.onaudioprocess=({inputBuffer:S})=>{const T=S.getChannelData(0),L=S.getChannelData(1),C=new Float32Array(T.length*2);for(let R=0;R<T.length;++R)C[2*R]=T[R],C[2*R+1]=L[R];g(S.sampleRate,C.buffer)},b.connect(P),c.call(P,v.destination),p=()=>{P.onaudioprocess=null,b.disconnect(P),P.disconnect()}};o=E;for(const b of r)E(b);return()=>{o===E&&(o=void 0),p?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:g,disconnect:p}=a;a.connect=function(E,...b){const v=this.context;if(E!==v.destination)return g.call(this,E,...b);let P=i.get(v);if(!P){try{P=v.createGain(),P.gain.value=n(),g.call(P,E)}catch{return g.call(this,E,...b)}i.set(v,P),r.add(P),o?.(P)}return g.call(this,P,...b),E},a.disconnect=function(...E){const b=i.get(this.context);if(!b||E[0]!==this.context.destination)return p.apply(this,E);try{p.call(this,b,...E.slice(1))}catch(v){if(v.name!=="InvalidAccessError")throw v;return p.apply(this,E)}try{return p.apply(this,E)}catch(v){if(v.name!=="InvalidAccessError")throw v}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let d;if(l){let E=function(P){let S=u.get(P);return S||(S={volume:g.get.call(P),muted:p.get.call(P)},u.set(P,S),f.add(new WeakRef(P))),S},b=function(P){const S=E(P),T=n(),L=S.volume*T,C=S.muted||T===0;g.get.call(P)!==L&&g.set.call(P,L),p.get.call(P)!==C&&p.set.call(P,C)};var x=E,M=b;const g=Object.getOwnPropertyDescriptor(l,"volume"),p=Object.getOwnPropertyDescriptor(l,"muted");for(const[P,S]of[["volume",g],["muted",p]])Object.defineProperty(l,P,{...S,set(T){const L=E(this);S.set.call(this,T),L[P]=S.get.call(this),b(this)}});const v=l.play;l.play=function(...P){return b(this),v.apply(this,P)},d=()=>{for(const P of document.querySelectorAll("audio, video"))E(P);for(const P of f){const S=P.deref();S?b(S):f.delete(P)}}}const m=()=>{for(const g of r)g.context.state==="closed"?r.delete(g):g.gain.value=n();d?.()};s.__summerSetBoardSilent=g=>{t!==g&&(t=g,m())},s.__summerSetGameAudio=(g,p)=>(e.muted=!!g,e.volume=Number.isFinite(p)?Math.max(0,Math.min(1,p)):1,s.__summerGameAudioState={...e},m(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function Ob(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function Bb(s){return Ob(s)}const Yu=.28,wo=4,jp=(s,e)=>s+65536*e;function Hb(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function Vb(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(E,b,v)=>Math.max(0,Math.min(r-1,Math.floor((E-b)*r/Math.max(v-b,1e-5)))),l=E=>c(E,n.x,i.x),u=E=>c(E,n.z,i.z),f=new Ri;function d(E){f.a.fromBufferAttribute(e,t?t.getX(E):E),f.b.fromBufferAttribute(e,t?t.getX(E+1):E+1),f.c.fromBufferAttribute(e,t?t.getX(E+2):E+2)}const{start:m,count:x}=s.drawRange,M=Math.min(t?.count??e.count,m+x);for(let E=m;E+2<M;E+=3){d(E);const{a:b,b:v,c:P}=f,S=l(Math.min(b.x,v.x,P.x)),T=l(Math.max(b.x,v.x,P.x)),L=u(Math.min(b.z,v.z,P.z)),C=u(Math.max(b.z,v.z,P.z));if((T-S+1)*(C-L+1)>64)a.push(E);else for(let R=S;R<=T;R++)for(let z=L;z<=C;z++)o[R+z*r].push(E)}const g=new On,p=new bt;return(E,b)=>{g.copy(E).applyMatrix4(p.copy(b).invert());function v(T){return d(T),f.a.applyMatrix4(b),f.b.applyMatrix4(b),f.c.applyMatrix4(b),E.intersectsTriangle(f)}const P=l(g.max.x),S=u(g.max.z);for(let T=l(g.min.x);T<=P;T++)for(let L=u(g.min.z);L<=S;L++)if(o[T+L*r].some(v))return!0;return a.some(v)}}function fm(s,e){const t=new Map,n=[],i=[],r=new O,o=new O,a=new bt,c=new On,l=new WeakMap;let u=0,f=-1/0;function d(g,p,E,b,v,P){g.getCenter(r).applyMatrix4(p),g.getSize(o).multiplyScalar(.5);const S=p.elements,T=Math.abs(S[1])*o.x+Math.abs(S[5])*o.y+Math.abs(S[9])*o.z;if(T<.025&&P?.userData.collision!==!0||!Number.isFinite(T+r.x+r.y+r.z))return;const L=n[u]??={};L.x=r.x,L.z=r.z,L.bottom=r.y-T,L.top=r.y+T,L.playerOnly=v;const C=Math.hypot(S[0],S[2]),R=L.u=C>1e-5?S[0]/C:1,z=L.v=C>1e-5?S[2]/C:0,N=(de,Ie)=>Math.abs(de*S[0]+Ie*S[2])*o.x+Math.abs(de*S[4]+Ie*S[6])*o.y+Math.abs(de*S[8]+Ie*S[10])*o.z;if(L.width=N(R,z),L.depth=N(-z,R),!Number.isFinite(L.width+L.depth)||Math.max(L.width,L.depth)<.035)return;L.round=b||E&&Math.abs(L.width-L.depth)<.12*Math.max(L.width,L.depth),b&&(L.width=Math.min(T*.36,Math.max(L.width,L.depth)));const k=Math.abs(S[1])+Math.abs(S[9])>1e-4,H=P&&!E&&P.geometry.type!=="BoxGeometry";P&&(k||H&&Math.max(L.width,L.depth)>.65)&&(L.geometry=P.geometry,(L.matrix??=new bt).copy(p)),u++;const q=(L.round?L.width:Math.abs(R)*L.width+Math.abs(z)*L.depth)+Yu,X=(L.round?L.width:Math.abs(z)*L.width+Math.abs(R)*L.depth)+Yu,K=Math.floor((L.x-q)/wo),j=Math.floor((L.x+q)/wo),ae=Math.floor((L.z-X)/wo),he=Math.floor((L.z+X)/wo);if(!Number.isSafeInteger(K)||!Number.isSafeInteger(ae)||!Number.isSafeInteger(j)||!Number.isSafeInteger(he)||(j-K+1)*(he-ae+1)>64){i.push(L);return}for(let de=K;de<=j;de++)for(let Ie=ae;Ie<=he;Ie++){const Be=jp(de,Ie),ue=t.get(Be);ue?ue.push(L):t.set(Be,[L])}}function m(g,p){const E=g.geometry;if(!E.attributes.position||!E.drawRange.count)return;if(g.userData.collision!==!0){const v=P=>P.visible&&P.opacity>.05&&(!P.transparent||P.depthWrite||P.opacity>.8);if(Array.isArray(g.material)?!g.material.some(v):!v(g.material))return}if(E.boundingBox||E.computeBoundingBox(),!E.boundingBox||E.boundingBox.isEmpty())return;const b=E.type==="SphereGeometry"||E.type==="CylinderGeometry"||E.type==="CapsuleGeometry";if(g instanceof Gi)for(let v=0;v<g.count;v++)g.getMatrixAt(v,a),d(E.boundingBox,a.premultiply(g.matrixWorld),b,!1,p,g);else if(g instanceof tc){const v=g.skeleton?.bones[0],P=g.skeleton?.boneInverses[0];v&&P&&g.bindMode===df?(v.updateWorldMatrix(!0,!1),a.multiplyMatrices(v.matrixWorld,P).multiply(g.bindMatrix)):a.copy(g.matrixWorld),d(E.boundingBox,a,!0,!0,p)}else d(E.boundingBox,g.matrixWorld,b,!1,p,g)}function x(g,p){if(!(!g.visible||g.userData.collision===!1||g.userData.decoration===!0)){g instanceof lt&&m(g,p);for(const E of g.children)x(E,p)}}function M(g){f=g;for(const[p,E]of t)E.length?E.length=0:t.delete(p);for(let p=0;p<u;p++)n[p].geometry=void 0;i.length=u=0;for(const{node:p,playerOnly:E}of e)p.parent!==s||!p.visible||(p.updateWorldMatrix(!0,!0),x(p,E))}return(g,p,E,b,v,P)=>{if(!e.length)return!1;f!==g&&M(g);function S(T){if(!P&&T.playerOnly||b+.06>=T.top||b+v+.13<=T.bottom||Hb(T,p,E)>=Yu)return!1;if(T.geometry&&T.matrix){const C=T.geometry;let R=l.get(C);return R||(R=Vb(C),l.set(C,R)),c.min.set(p-.24,b+.06,E-.24),c.max.set(p+.24,b+v+.13,E+.24),R(c,T.matrix)}return!0}return!!t.get(jp(Math.floor(p/wo),Math.floor(E/wo)))?.some(S)||i.some(S)}}function Gb(){const s=document.querySelector("#app"),e=new zb({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new G0,i=new Zn(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>Tt.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:fm(n,[]),blocks(a,c,l,u){if(Tt.collisions(a,c,l,u))return!0;for(const[f,d]of Tt.parts)if(!Rh.has(f)&&d.value.blocks?.(a,c,l,u))return!0;return Tt.solids(Tt.time,a,c,l??Tt.ground(a,c),u??1.62,l===void 0?void 0:Tt.player?.position)}}}const Tt=Gb(),Rh=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),Wb=new Set(["boat","rowing","rowingChallenge"]);function $p(s,e){return Rh.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof et||t instanceof lt))}function Kp(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===Tt.scene&&n.removeFromParent()}function Xb(){const s=new Map,e=[];let t=!1;const n=new Set(Tt.scene.children),{ground:i,collisions:r,time:o}=Tt,{background:a,fog:c,environment:l}=Tt.scene,u=Tt.player?.snapshot(),{enabled:f,type:d,autoUpdate:m,needsUpdate:x}=Tt.renderer.shadowMap,M=Tt.camera.clone(),g=Tt.canvas.parentElement,p=new Set(Array.from(g.children));queueMicrotask(()=>{if(!t){for(const[P,S]of[...s].reverse())Tt.parts.get(P)!==S&&Kp(S,P);Object.assign(Tt,{ground:i,collisions:r,time:o}),Object.assign(Tt.scene,{background:a,fog:c,environment:l}),Object.assign(Tt.renderer.shadowMap,{enabled:f,type:d,autoUpdate:m,needsUpdate:x}),u&&Tt.player?.restore(u),Tt.camera.copy(M,!1);for(const P of[...Tt.scene.children])n.has(P)||P.removeFromParent();for(const P of Array.from(g.children))p.has(P)||P.remove()}});function E(P,S,...T){if(s.has(P))throw new Error("Duplicate part: "+P);const L=Tt.parts.get(P),C=L?.create===S&&L.args.length===T.length&&T.every((N,k)=>Object.is(N,L.args[k])),R=Tt.scene.children.length,z=C?L:{create:S,args:T,value:S(...T),nodes:Tt.scene.children.slice(R)};if(!C){const N=$p(P,z);for(const k of N)k.userData.summerPart=P;Tt.bridge&&e.push(...N)}return s.set(P,z),z.value}function b(P,S,T,L){for(const[k,H]of s){const q=Tt.parts.get(k);if(!q||q===H||k==="player")continue;const X=q.value,K=H.value;X.snapshot&&K.restore&&K.restore(X.snapshot())}P&&Tt.player!==P&&(u?P.restore(u):Tt.nativeCapture&&P.restore({...P.snapshot(),nativeCapture:!0}));const C=s.get("game"),R=C&&C!==Tt.parts.get("game")?1/60:0;Tt.bridge&&L?.(R,Tt.bridge.getMode()==="play");const z=[];for(const[k,H]of s){if(Rh.has(k)||Wb.has(k)||H.value.blocks||H.value.collision===!1)continue;const q=H.args.includes(Tt.blocks);for(const X of H.nodes)z.push({node:X,playerOnly:q})}const N=fm(Tt.scene,z);t=!0;for(const[k,H]of[...Tt.parts].reverse())s.get(k)!==H&&Kp(H,k,!!P);Tt.player=P,Tt.parts=s,Tt.solids=N,Tt.build=T,Tt.renderer.shadowMap.needsUpdate=!0,Object.assign(Tt.options,S),Tt.bridge?Tt.bridge.refreshSceneTree():Tt.bridge=Bb(Tt.options);for(const k of e)k.parent&&T(k);return n.size,cancelAnimationFrame(Tt.frame),Tt.bridge}function v(P){for(const S of P){const T=S.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[L,C]of Tt.parts){if(L.toLowerCase().replace(/s$/,"")!==T)continue;const R=$p(L,C)[0];if(R)return R}}}return{view:Tt,part:E,commit:b,subject:v,current:()=>Tt.parts===s}}function qb(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new on;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0;const f=[];for(let d=0;d<s.length;++d){const m=s[d].index;for(let x=0;x<m.count;++x)f.push(m.getX(x)+u);u+=s[d].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Zp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){const m=[];for(let M=0;M<o[u].length;++M)m.push(o[u][M][d]);const x=Zp(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function Zp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new xn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let d=0,m=u.count;d<m;d++)for(let x=0;x<t;x++){const M=u.getComponent(d,x);a.setComponent(d+f,x,M)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Jp(s,e){if(e===zg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Vf||e===L0){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Vf)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class hm extends ea{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zb(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new eM(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new Kb(t)}),this.register(function(t){return new sM(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new jb(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new fM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Wa.extractUrlBase(e);o=Wa.resolveURL(l,this.path)}else o=Wa.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new sm(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===dm){try{o[Gt.KHR_BINARY_GLTF]=new hM(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new EM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(f){case Gt.KHR_MATERIALS_UNLIT:o[f]=new $b;break;case Gt.KHR_DRACO_MESH_COMPRESSION:o[f]=new dM(r,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:o[f]=new pM;break;case Gt.KHR_MESH_QUANTIZATION:o[f]=new mM;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Yb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class jb{constructor(e){this.parser=e,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new xt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],gi);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Mr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new rm(u),l.distance=f;break;case"spot":l=new Ox(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ws(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class $b{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(e,t,n){const i=[];e.color=new xt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gi),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,An))}return Promise.all(i)}}class Kb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Zb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ts}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(a,a)}return Promise.all(r)}}class Jb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ts}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Qb{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ts}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class eM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ts}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new xt(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gi)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,An)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class tM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ts}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class nM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ts}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new xt().setRGB(a[0],a[1],a[2],gi),Promise.all(r)}}class iM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ts}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class sM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ts}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new xt().setRGB(a[0],a[1],a[2],gi),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,An)),Promise.all(r)}}class rM{constructor(e){this.parser=e,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ts}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class oM{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ts}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class aM{constructor(e){this.parser=e,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class cM{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class lM{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class uM{constructor(e){this.name=Gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,d,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){const m=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(m),u,f,d,i.mode,i.filter),m})})}else return null}}class fM{constructor(e){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Fi.TRIANGLES&&l.mode!==Fi.TRIANGLE_STRIP&&l.mode!==Fi.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],d=l[0].count,m=[];for(const x of f){const M=new bt,g=new O,p=new Ss,E=new O(1,1,1),b=new Gi(x.geometry,x.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&E.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,M.compose(g,p,E));for(const v in c)if(v==="_COLOR_0"){const P=c[v];b.instanceColor=new Wf(P.array,P.itemSize,P.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);fn.prototype.copy.call(b,x),this.parser.assignFinalMaterial(b),m.push(b)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}}const dm="glTF",Ra=12,Qp={JSON:1313821514,BIN:5130562};class hM{constructor(e){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ra,r=new DataView(e,Ra);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Qp.JSON){const l=new Uint8Array(e,Ra+o,a);this.content=n.decode(l)}else if(c===Qp.BIN){const l=Ra+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class dM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=Zf[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=Zf[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],m=Fo[d.componentType];l[f]=m.name,c[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,d){i.decodeDracoFile(u,function(m){for(const x in m.attributes){const M=m.attributes[x],g=c[x];g!==void 0&&(M.normalized=g)}f(m)},a,l,gi,d)})})}}class pM{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class mM{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}}class pm extends rc{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,d=f*f,m=d*f,x=e*l,M=x-l,g=-2*m+3*d,p=m-d,E=1-g,b=p-d+f;for(let v=0;v!==a;v++){const P=o[M+v+a],S=o[M+v+c]*u,T=o[x+v+a],L=o[x+v]*u;r[v]=E*P+b*S+g*T+p*L}return r}}const gM=new Ss;class xM extends pm{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return gM.fromArray(r).normalize().toArray(r),r}}const Fi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},e0={9728:mi,9729:_i,9984:b0,9985:dl,9986:ka,9987:Xs},t0={33071:xr,33648:wl,10497:Ms},ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ur={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vM={CUBICSPLINE:void 0,LINEAR:ja,STEP:Ya},$u={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Xn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bs})),s.DefaultMaterial}function Dr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ws(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _M(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(d)}if(i){const d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function bM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function MM(s){let e;const t=s.extensions&&s.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ku(t.attributes):e=s.indices+":"+Ku(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ku(s.targets[n]);return e}function Ku(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Jf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const SM=new bt;class EM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Yb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Mh(this.options.manager):this.textureLoader=new Gx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Dr(r,a,i),Ws(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Wa.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ju[i.type],a=Fo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new xn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=ju[i.type],l=Fo[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,d=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0;let M,g;if(m&&m!==f){const p=Math.floor(d/m),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(E);b||(M=new l(a,p*m,i.count*m/u),b=new hh(M,m/u),t.cache.add(E,b)),g=new Gr(b,c,d%m/u,x)}else a===null?M=new l(i.count*c):M=new l(a,d,i.count*c),g=new xn(M,c,x);if(i.sparse!==void 0){const p=ju.SCALAR,E=Fo[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,P=new E(o[1],b,i.sparse.count*p),S=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new xn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,L=P.length;T<L;T++){const C=P[T];if(g.setX(C,S[T*c]),c>=2&&g.setY(C,S[T*c+1]),c>=3&&g.setZ(C,S[T*c+2]),c>=4&&g.setW(C,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=e0[d.magFilter]||_i,u.minFilter=e0[d.minFilter]||Xs,u.wrapS=t0[d.wrapS]||Ms,u.wrapT=t0[d.wrapT]||Ms,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==mi&&u.minFilter!==_i,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(d,m){let x=d;t.isImageBitmapLoader===!0&&(x=function(M){const g=new Pn(M);g.needsUpdate=!0,d(g)}),t.load(Wa.resolveURL(f,r.path),x,void 0,m)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Ws(f,o),f.userData.mimeType=o.mimeType||wM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Gt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Y0,Hi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Ll,Hi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Xn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Gt.KHR_MATERIALS_UNLIT]){const f=i[Gt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new xt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],gi),a.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,An)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ai);const u=r.alphaMode||$u.OPAQUE;if(u===$u.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===$u.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Rn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rn){const f=r.emissiveFactor;a.emissive=new xt().setRGB(f[0],f[1],f[2],gi)}return r.emissiveTexture!==void 0&&o!==Rn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,An)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),Ws(f,r),t.associations.set(f,{materials:e}),r.extensions&&Dr(i,f,r),f})}createUniqueName(e){const t=un.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return n0(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=MM(l),f=i[u];if(f)o.push(f.promise);else{let d;l.extensions&&l.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=n0(new on,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?yM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let m=0,x=u.length;m<x;m++){const M=u[m],g=o[m];let p;const E=l[m];if(g.mode===Fi.TRIANGLES||g.mode===Fi.TRIANGLE_STRIP||g.mode===Fi.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new tc(M,E):new lt(M,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Fi.TRIANGLE_STRIP?p.geometry=Jp(p.geometry,L0):g.mode===Fi.TRIANGLE_FAN&&(p.geometry=Jp(p.geometry,Vf));else if(g.mode===Fi.LINES)p=new gh(M,E);else if(g.mode===Fi.LINE_STRIP)p=new mh(M,E);else if(g.mode===Fi.LINE_LOOP)p=new W1(M,E);else if(g.mode===Fi.POINTS)p=new xh(M,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&bM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ws(p,r),g.extensions&&Dr(i,p,g),t.assignFinalMaterial(p),f.push(p)}for(let m=0,x=f.length;m<x;m++)t.associations.set(f[m],{meshes:e,primitives:m});if(f.length===1)return r.extensions&&Dr(i,f[0],r),f[0];const d=new et;r.extensions&&Dr(i,d,r),t.associations.set(d,{meshes:e});for(let m=0,x=f.length;m<x;m++)d.add(f[m]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zn(oi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Sh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ws(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const d=new bt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ph(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,d=i.channels.length;f<d;f++){const m=i.channels[f],x=i.samplers[m.sampler],M=m.target,g=M.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,E=i.parameters!==void 0?i.parameters[x.output]:x.output;M.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",E)),l.push(x),u.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const d=f[0],m=f[1],x=f[2],M=f[3],g=f[4],p=[];for(let E=0,b=d.length;E<b;E++){const v=d[E],P=m[E],S=x[E],T=M[E],L=g[E];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const C=n._createAnimationTracks(v,P,S,T,L);if(C)for(let R=0;R<C.length;R++)p.push(C[R])}return new Lx(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],d=l[2];d!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(d,SM)});for(let m=0,x=f.length;m<x;m++)u.add(f[m]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new q0:l.length>1?u=new et:l.length===1?u=l[0]:u=new fn,u!==l[0])for(let f=0,d=l.length;f<d;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Ws(u,r),r.extensions&&Dr(n,u,r),r.matrix!==void 0){const f=new bt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new et;n.name&&(r.name=i.createUniqueName(n.name)),Ws(r,n),n.extensions&&Dr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[d,m]of i.associations)(d instanceof Hi||d instanceof Pn)&&f.set(d,m);return u.traverse(d=>{const m=i.associations.get(d);m!=null&&f.set(d,m)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];ur[r.path]===ur.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ur[r.path]){case ur.weights:l=qo;break;case ur.rotation:l=Yo;break;case ur.position:case ur.scale:l=jo;break;default:switch(n.itemSize){case 1:l=qo;break;case 2:case 3:default:l=jo;break}break}const u=i.interpolation!==void 0?vM[i.interpolation]:ja,f=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){const x=new l(c[d]+"."+ur[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Jf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Yo?xM:pm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function TM(s,e,t){const n=e.attributes,i=new On;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){const u=Jf(Fo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const d=t.json.accessors[f.POSITION],m=d.min,x=d.max;if(m!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),d.normalized){const M=Jf(Fo[d.componentType]);c.multiplyScalar(M)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new rs;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function n0(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Zf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Jt.workingColorSpace!==gi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Jt.workingColorSpace}" not supported.`),Ws(s,e),TM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?_M(s,e.targets,t):s})}const es=Math.PI*2,Zt=(s,e,t)=>Math.min(t,Math.max(e,s)),xs=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),ut=(s,e)=>s+Math.random()*(e-s);function So(s,e,t){let n=(e-s+Math.PI)%es;return n<0&&(n+=es),n-=Math.PI,s+n*t}function i0(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function Ca(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const fr=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],s0=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],AM=()=>{let s=Math.random();for(const e of s0)if(s-=e.weight,s<=0)return e;return s0[0]},Zu="untitled-farm-save-v1",Pa=[1,2,4,8],RM=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(h,w)=>{const A=document.createElement(h);return A.className=w,n.appendChild(A),A};let f=540,d=!1;const m=u("div","farm-wallet"),x=document.createElement("div");x.className="farm-coin",x.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,m.appendChild(x);const M=x.querySelector(".v"),g=document.createElement("div");g.className="farm-chip farm-lvl",g.textContent="🛖 Choza · nivel 1",m.appendChild(g);const p=u("div","farm-status"),E=document.createElement("div");E.className="farm-chip farm-clock";const b=d?"🌧️":"☀️";E.innerHTML=`<span class="clock-v">${b} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,p.appendChild(E);const v=E.querySelector(".clock-v"),P=document.createElement("div");P.className="farm-chip farm-pantry",p.appendChild(P);const S=document.createElement("div");S.className="farm-tools",p.appendChild(S);const T=(h,w,A)=>{const G=document.createElement("button");return G.type="button",G.className="farm-tool",G.textContent=h,G.title=w,G.addEventListener("pointerdown",te=>te.preventDefault()),G.addEventListener("click",()=>{to(),A()}),S.appendChild(G),G},L=T("⏸️","Pausar (P)",()=>ud(!Is)),C=T("⏩ 1x","Velocidad del tiempo (T)",()=>fd()),R=T("🎵","Sonido ambiente (M)",()=>hd());T("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){id=!0;try{localStorage.removeItem(Zu)}catch{}location.reload()}});const z=u("div","farm-chip farm-goal"),N=u("div","farm-toast"),k=u("div","farm-paused");k.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const H=u("div","farm-intro");H.innerHTML=`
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
    </div>`;const q=H.querySelector("#farm-intro-btn"),X=u("div","farm-seeds"),K=u("div","farm-hint");K.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla <i>·</i> <kbd>1</kbd>-<kbd>0</kbd> cargar (camión) <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const j=u("div","farm-prompt"),ae=u("div","farm-water");ae.style.cssText='position:absolute;top:14px;right:14px;padding:8px 12px;border-radius:999px;background:rgba(255,250,235,.94);color:#2f6f93;font:800 14px/1 "Trebuchet MS",system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.12);pointer-events:none;z-index:6',n.appendChild(ae);const he=[];fr.forEach((h,w)=>{const A=document.createElement("button");A.type="button",A.className="farm-seed",A.innerHTML=`<span class="key">${w+1}</span><span class="ico">${h.icon}</span><span class="nm">${h.name}</span><span class="pr"><b>${h.cost} ${l}</b> → +${h.sell-h.cost}</span>`,A.addEventListener("pointerdown",G=>G.preventDefault()),A.addEventListener("click",()=>{Ls=w,Ec(),to()}),X.appendChild(A),he.push(A)});const de=h=>{const w=document.createElement("div");return w.className="farm-bubble",w.textContent=h,n.appendChild(w),w},Ie=de("⬆️"),Be=(h,w,A,G=1,te=1)=>{const Q=document.createElement("canvas");Q.width=h,Q.height=w,A(Q.getContext("2d"));const ye=new yl(Q);return ye.colorSpace=An,ye.wrapS=ye.wrapT=Ms,ye.repeat.set(G,te),ye.anisotropy=4,ye},ue=Be(256,256,h=>{h.fillStyle="#7fca57",h.fillRect(0,0,256,256);for(let G=0;G<8;G+=2)h.fillStyle="rgba(255,255,255,0.04)",h.fillRect(0,G*32,256,32);for(let G=1;G<8;G+=2)h.fillStyle="rgba(20,80,20,0.03)",h.fillRect(0,G*32,256,32);const w=Ca(7),A=["#73be4a","#8ed862","#7fca57","#9be06f","#6db445","#86d05a"];for(let G=0;G<1400;G++)h.fillStyle=A[Math.floor(w()*A.length)],h.globalAlpha=.22+w()*.28,h.fillRect(w()*256,w()*256,1.5+w()*2.5,2+w()*4);h.globalAlpha=1},15,12),be=Be(128,128,h=>{h.fillStyle="#7c4e2d",h.fillRect(0,0,128,128);const w=Ca(21);for(let A=0;A<4;A++){const G=A*32;h.fillStyle="#61391f",h.fillRect(0,G+20,128,7),h.fillStyle="rgba(255,220,170,0.16)",h.fillRect(0,G+4,128,5)}for(let A=0;A<260;A++)h.fillStyle=w()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",h.fillRect(w()*128,w()*128,2,2)}),ee=(h,w,A,G,te)=>Be(128,128,Q=>{Q.fillStyle=h,Q.fillRect(0,0,128,128);for(let ye=0;ye<4;ye++){const Le=ye*32;Q.fillStyle=A,Q.fillRect(0,Le+1,128,4),Q.fillStyle=w,Q.fillRect(0,Le+27,128,5);for(let Ue=-1;Ue<5;Ue++){const Ve=Ue*32+(ye%2?16:0);Q.fillStyle=w,Q.fillRect(Ve,Le,3,32),Q.fillStyle="rgba(0,0,0,0.10)",Q.fillRect(Ve+3,Le+1,5,30)}}},G,te),ie=(()=>{const h=document.createElement("canvas");h.width=256,h.height=96;const w=h.getContext("2d");w.fillStyle="#f9e9c4",w.fillRect(0,0,256,96),w.strokeStyle="#9a6634",w.lineWidth=10,w.strokeRect(5,5,246,86),w.fillStyle="#6b3f1c",w.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',w.textAlign="center",w.textBaseline="middle",w.fillText("Mi Granja",128,52);const A=new yl(h);return A.colorSpace=An,A})(),y={box:new $s(1,1,1),sph:new Xr(1,16,12),puff:new bh(1,1),cone:new Il(1,1,12),cyl:new Vi(1,1,1,14),plane:new js(1,1),quad:new js(1,1).rotateX(-Math.PI/2),ring:new sc(.46,.6,28)},ze=new Map,I=(h,w={})=>{const A=`${h}|${w.rough??.85}|${w.metal??0}|${w.emissive??""}|${w.ei??1}|${w.flat?1:0}|${w.map?.uuid??""}|${w.opacity??1}`;let G=ze.get(A);return G||(G=new Xn({color:h,roughness:w.rough??.85,metalness:w.metal??0,flatShading:!!w.flat,map:w.map??null}),w.emissive!==void 0&&(G.emissive=new xt(w.emissive),G.emissiveIntensity=w.ei??1),w.opacity!==void 0&&(G.transparent=!0,G.opacity=w.opacity),ze.set(A,G)),G},Xe=new Map,me=(h,w=1)=>{const A=h+"|"+w;let G=Xe.get(A);return G||(G=new Rn({color:h,transparent:w<1,opacity:w}),Xe.set(A,G)),G},_=(h,w,A,G,te,Q,ye=1,Le=1,Ue=1,Ve={})=>{const Pe=new lt(w,A);return Pe.position.set(G,te,Q),Pe.scale.set(ye,Le,Ue),Ve.r&&Pe.rotation.set(Ve.r[0],Ve.r[1],Ve.r[2]),Pe.castShadow=Ve.s!==!1,Pe.receiveShadow=!!Ve.rec,h.add(Pe),Pe},V=Be(1,256,h=>{const w=h.createLinearGradient(0,0,0,256);w.addColorStop(0,"#7ec8f2"),w.addColorStop(.45,"#bfe8ff"),w.addColorStop(.78,"#eaf8ff"),w.addColorStop(1,"#f8fff0"),h.fillStyle=w,h.fillRect(0,0,1,256)});s.background=V,s.fog=new br(13625855,35,95);const xe=new Qa(16774878,7317594,1.35);s.add(xe);const ce=new Mr(16770736,2.65);ce.position.set(-16,26,12),ce.target.position.set(1,0,-.5),ce.castShadow=!0,ce.shadow.mapSize.set(2048,2048),ce.shadow.camera.left=-26,ce.shadow.camera.right=26,ce.shadow.camera.top=24,ce.shadow.camera.bottom=-24,ce.shadow.camera.near=6,ce.shadow.camera.far=75,ce.shadow.bias=-5e-4,ce.shadow.normalBias=.02,s.add(ce,ce.target);const Ne=new Mr(14217215,.55);Ne.position.set(18,14,-10),s.add(Ne);const Ee=new Mr(16767144,.25);Ee.position.set(-10,10,-18),s.add(Ee),_(s,y.plane,I(16777215,{map:ue,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Ze=[I(9161067,{flat:!0,rough:1}),I(8241248,{flat:!0,rough:1}),I(9752692,{flat:!0,rough:1})];_(s,y.sph,Ze[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),_(s,y.sph,Ze[1],-8,-1,-17.5,11,4.6,6,{s:!1}),_(s,y.sph,Ze[2],20,-.8,-17,9,3.6,5,{s:!1}),_(s,y.sph,Ze[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),_(s,y.sph,Ze[2],-1,-.7,-20,14,3.6,6,{s:!1});const se=I(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),U=[],D=(h,w,A,G,te)=>{const Q=new et;Q.position.set(h,w,A),s.add(Q),_(Q,y.sph,se,0,0,0,1.8*G,.7*G,1.1*G,{s:!1}),_(Q,y.sph,se,-1.2*G,-.05*G,.2*G,1.2*G,.55*G,.9*G,{s:!1}),_(Q,y.sph,se,1.25*G,-.05*G,-.1*G,1.3*G,.58*G,.95*G,{s:!1}),_(Q,y.sph,se,.3*G,.22*G,-.1*G,1*G,.5*G,.8*G,{s:!1}),U.push({g:Q,baseX:h,sp:te,phase:Math.random()*Math.PI*2})};D(-18,14,-28,1.2,.08),D(-2,15.5,-34,1.6,.05),D(16,13.5,-30,1.1,.07),D(28,16,-36,1.8,.04),D(-32,15,-35,1.4,.045);const Z=I(13480579,{rough:1,flat:!0}),pe=I(14205583,{rough:1,flat:!0});_(s,y.box,Z,-6.2,.014,-1.4,1.8,.03,3.4,{s:!1,rec:!0}),_(s,y.box,pe,-4.3,.014,.3,2.2,.03,1.2,{s:!1,rec:!0,r:[0,-.25,0]}),_(s,y.box,Z,-2.2,.014,1.1,2.4,.03,1.2,{s:!1,rec:!0,r:[0,-.12,0]}),_(s,y.box,pe,.2,.014,1.7,2.2,.03,1.1,{s:!1,rec:!0,r:[0,.08,0]});const Ce=I(14275270,{rough:1,flat:!0});for(let h=0;h<5;h++)_(s,y.cyl,Ce,-4.6-h*.55,.03,1.1+h*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,h*.5,0]});const Me=[],qe=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],Ye=.3;let fe=!1;const We={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},$=(h,w)=>{if(fe){const A=h-60,G=w-60;return!!(A<-2.75||A>2.75||G<-2.2||G>2.35||We.bed&&A>-2.8&&A<-1&&G>-2.5&&G<-.2||We.table&&Math.hypot(A-.2,G-.1)<.85||We.kitchen&&A>-3&&A<-1.4&&G>.9&&G<1.8||A>1.45&&A<2.8&&G>-2.3&&G<-1.2)}if(h<-14.5||h>16.5||w<-11.5||w>11.5||h>-8.7&&h<-3.7&&w>-8.5&&w<-3.5&&!(h>-6.9&&h<-5.5&&w>-3.9))return!0;for(const A of qe)if(h>A.x1-Ye&&h<A.x2+Ye&&w>A.z1-Ye&&w<A.z2+Ye)return!0;for(const A of Me){const G=h-A.x,te=w-A.z,Q=A.r+Ye;if(G*G+te*te<Q*Q)return!0}if(h>6.1&&h<12.9&&w>-3.6&&w<4.3){const A=h>6.78&&h<12.22&&w>-2.98&&w<3.62,G=h>8.7&&h<10.5&&w>3.25;if(!A&&!G)return!0}for(const A of bi)if(!(!A.built||A.id===0)&&h>A.x1&&h<A.x2&&w>A.z1&&w<A.z2){const G=h>A.x1+.68&&h<A.x2-.68&&w>A.z1+.68&&w<A.z2-.68,te=h>A.gateX-.75&&h<A.gateX+.75&&w>A.z2-.15;if(!G&&!te)return!0}return!1},_e=I(9067062),W=[I(5810251,{flat:!0,rough:1}),I(7060824,{flat:!0,rough:1}),I(4888132,{flat:!0,rough:1})],J=(h,w,A,G)=>{const te=new et;te.position.set(h,0,w),s.add(te),_(te,y.cyl,_e,0,.8*A,0,.17*A,1.6*A,.17*A);const Q=W[G%3],ye=W[(G+1)%3];_(te,y.puff,Q,0,2.3*A,0,1.15*A,.95*A,1.15*A),_(te,y.puff,ye,.7*A,1.9*A,.25*A,.75*A,.65*A,.75*A,{s:!1}),_(te,y.puff,Q,-.65*A,2*A,-.2*A,.72*A,.62*A,.72*A,{s:!1}),_(te,y.puff,ye,.1*A,3*A,-.15*A,.68*A,.58*A,.68*A,{s:!1})};J(-15,-12,1.6,0),J(-9.5,-13.5,1.45,1),J(-3.8,-14.2,1.7,2),J(2.6,-14.6,1.5,0),J(8.5,-13.2,1.6,1),J(14.5,-12.6,1.8,2),J(19.5,-13.4,1.5,0),J(-15.2,-7.2,1.05,1),J(-2.2,-9.4,1.1,2),J(4.3,-9,1,0),J(13.7,-8.2,1.15,1),J(15.3,-3.4,.95,2),J(-15,2,1.1,0),J(16.4,4.6,.95,1),Me.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const le=Ca(31),De=[I(14272674,{rough:1}),I(13482131,{rough:1}),I(14865328,{rough:1})],He=(h,w)=>_(s,y.cyl,De[Math.floor(le()*3)],h+(le()-.5)*.14,.045,w+(le()-.5)*.1,.42+le()*.1,.09,.38+le()*.08,{r:[0,le()*3,0],s:!1,rec:!0});for(let h=-2.95;h<5.25;h+=.74)He(-6.2,h);for(let h=-5.45;h<12.3;h+=.74)He(h,5.6);He(9.6,4.95),He(9.6,4.35);const $e=new et;$e.position.set(13.8,0,8.8),s.add($e);const Y=new lt(new _h(1,30),I(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Y.rotation.x=-Math.PI/2,Y.position.y=.03,Y.scale.set(1.85,1.25,1),Y.receiveShadow=!0,$e.add(Y);const Oe=I(12105130,{flat:!0,rough:1});for(let h=0;h<7;h++){const w=h/7*es+.3;_($e,y.puff,h%2?Oe:I(13026232,{flat:!0,rough:1}),Math.cos(w)*1.9,.1,Math.sin(w)*1.3,.27,.18,.22,{s:!1})}for(let h=0;h<3;h++){const w=h*2.1+.5;_($e,y.cyl,I(5221964),Math.cos(w)*.9,.055,Math.sin(w)*.6,.26-h*.04,.02,.24,{s:!1})}_($e,y.sph,I(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),Me.push({x:13.8,z:8.8,r:1.8});const ve=_(s,y.cyl,I(7323482,{flat:!0,rough:1}),14.3,.06,8.4,.22,.03,.22,{s:!1});ve.rotation.y=.4,_(s,y.sph,I(16762845,{rough:.7}),14.3,.09,8.4,.06,.04,.06,{s:!1}),_(s,y.cyl,I(7323482,{flat:!0,rough:1}),13.3,.06,9.2,.16,.03,.16,{s:!1});const Te=new et;Te.visible=!1,s.add(Te),_(Te,y.sph,I(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),_(Te,y.sph,I(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),_(Te,y.cyl,I(7029800),0,.15,0,.018,.14,.018,{s:!1});const je=new lt(y.ring,new Rn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));je.rotation.x=-Math.PI/2,je.position.set(13.2,.045,8.4),je.visible=!1,s.add(je);const Je=I(5217863,{flat:!0,rough:1}),ft=I(6533974,{flat:!0,rough:1}),_t=(h,w,A)=>{_(s,y.puff,Je,h,.3*A,w,.5*A,.42*A,.48*A),_(s,y.puff,ft,h+.35*A,.26*A,w+.1*A,.36*A,.32*A,.36*A,{s:!1}),_(s,y.puff,Je,h-.32*A,.24*A,w-.05*A,.34*A,.3*A,.34*A,{s:!1})};_t(-8.5,-3.05,.85),_t(-7.55,-3.2,.62),_t(-10,-2.9,.95),_t(13.4,5,.9),_t(5.2,-3.5,.8),_t(-.9,-3.6,.85),_t(-5.4,7.4,.9),_(s,y.puff,Oe,-1.2,.16,7.5,.4,.26,.34,{s:!1}),Me.push({x:-1.2,z:7.5,r:.3});const Bt=Ca(1337),Ct=[16775408,16767050,16224179,16747100,12164336],St=Ct.map(h=>I(h,{rough:.7,emissive:h,ei:.08})),Wt=I(5217855),Wi=(h,w)=>!(h<-11.2||h>14.4||w<-9||w>7.9||h>-9.9&&h<-2.6&&w>-9&&w<-2.3||h>-3.6&&h<4.7&&w>-2.1&&w<4.4||h>5.9&&h<13.1&&w>-3.9&&w<4.7||Math.abs(h+6.2)<.75&&w>-3.4&&w<6||Math.abs(w-5.6)<.75&&h>-6.9&&h<13||Math.hypot(h-13.8,w-8.8)<2.3||Math.abs(h-9.6)<.6&&w>3.8&&w<6.1);for(let h=0,w=0;h<46&&w<600;w++){const A=-11+Bt()*25.2,G=-8.8+Bt()*16.6;if(!Wi(A,G))continue;h++;const te=.16+Bt()*.14;_(s,y.cyl,Wt,A,te/2,G,.018,te,.018,{s:!1}),_(s,y.sph,St[Math.floor(Bt()*Ct.length)],A,te+.04,G,.075,.06,.075,{s:!1})}const os=I(10132110,{flat:!0,rough:1}),Ln=I(11710626,{flat:!0,rough:1}),Xi=(h,w,A)=>_(s,y.sph,Math.random()>.5?os:Ln,h,.08*A,w,.28*A,.16*A,.24*A,{s:!1}),ai=I(14273712,{rough:1}),qi=I(13615781,{rough:1});[[-6.2,-2.7],[-6.2,-2.1],[-6.1,-1.5],[-5.8,-.9],[-5.2,-.3],[-4.5,.2],[-3.7,.7],[-2.8,1.1],[-1.9,1.45],[-1,1.75],[-.1,1.95],[.8,2.05]].forEach(([h,w],A)=>{const G=A%2===0?ai:qi,te=.3+A%3*.04,Q=.24+(A+1)%3*.03;_(s,y.cyl,G,h,.028,w,te,.055,Q,{s:!1,rec:!0,r:[0,A%2?.18:-.12,0]})}),[[12.4,7.6],[12.6,10],[15.2,9.7],[15.4,7.8],[13.2,7.2],[14.5,10.2]].forEach(([h,w],A)=>Xi(h,w,.7+A%3*.25));const In=I(6986309,{flat:!0,rough:1});[[12.6,7.4],[12.9,10.1],[15.1,10],[15.3,7.5],[12.2,9]].forEach(([h,w],A)=>{_(s,y.cyl,I(8030789),h,.35,w,.02,.7,.02,{s:!1}),_(s,y.sph,In,h,.72,w,.07,.16,.07,{s:!1}),A%2===0&&(_(s,y.cyl,I(8030789),h+.08,.28,w+.05,.018,.56,.018,{s:!1}),_(s,y.sph,In,h+.08,.58,w+.05,.06,.13,.06,{s:!1}))});const an=new et;an.position.set(-4.4,-.01,-1.6),s.add(an),_(an,y.cyl,I(5916210),0,.7,0,.05,1.4,.05),_(an,y.box,I(6968888),0,1.42,0,.22,.08,.22,{s:!1}),_(an,y.box,I(16773808,{emissive:16765802,ei:.9,rough:.4}),0,1.58,0,.16,.24,.16,{s:!1}),_(an,y.box,I(6968888),0,1.74,0,.24,.08,.24,{s:!1}),_(an,y.sph,I(6968888),0,1.84,0,.08,.1,.08,{s:!1}),Me.push({x:-4.4,z:-1.6,r:.22});for(let h=0;h<7;h++){const w=-12+h*2.2;_(s,y.box,I(13148266),w,.32,-8.8,.1,.64,.1,{s:!1}),_(s,y.box,I(13148266),w,.55,-8.8,2.1,.08,.08,{s:!1})}_t(7.5,6.8,.85),_t(12.8,5.8,.7),_t(4.2,-7.8,.9),_t(-12.5,5.5,.8);for(let h=0;h<10;h++){const w=3+Math.random()*8,A=4.5+Math.random()*3.5;_(s,y.sph,St[Math.floor(Math.random()*Ct.length)],w,.18,A,.075,.06,.075,{s:!1}),_(s,y.cyl,I(5216838),w,.09,A,.018,.18,.018,{s:!1})}const Nn=new et;Nn.position.set(-3.9,0,4.68),s.add(Nn);for(const h of[-.55,.55])_(Nn,y.box,I(9067060),h,.62,0,.1,1.24,.1);_(Nn,y.box,I(10512954),0,1.18,0,1.6,.66,.1);const Mn=new lt(y.plane,I(16777215,{map:ie,rough:.9}));Mn.position.set(0,1.18,.056),Mn.scale.set(1.5,.58,1),Nn.add(Mn),Me.push({x:-3.9,z:4.68,r:.3});const en=new et;en.position.set(-6.2,0,-6),s.add(en);const Jn=I(16642521),Un=I(8145962),Ci=I(12235430),wn=I(12086071),Yi=I(16767095,{emissive:16758346,ei:.7}),Rs=I(16777215,{map:ee("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),B=I(16777215,{map:ee("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),re=I(16777215,{map:ee("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),we=(h,w,A,G,te,Q,ye,Le)=>{const Ue=new et;h.add(Ue);const Ve=A/2,Pe=Math.hypot(Ve,te),ne=Math.atan2(te,Ve),Se=_(Ue,y.box,ye,0,G+te/2,Q+Ve/2,w,.16,Pe,{r:[ne,0,0]}),Ke=_(Ue,y.box,ye,0,G+te/2,Q-Ve/2,w,.16,Pe,{r:[-ne,0,0]}),nt=new Nl;nt.moveTo(-Ve,0),nt.lineTo(Ve,0),nt.lineTo(0,te),nt.closePath();const mt=new nc(nt,{depth:w,bevelEnabled:!1});mt.rotateY(Math.PI/2),mt.translate(-w/2,0,0),_(Ue,mt,Jn,0,G,Q),_(Ue,y.box,I(Le),0,G+te+.05,Q,w+.14,.16,.3);for(const it of[-1,1])_(Ue,y.cyl,Yi,it*(w/2+.012),G+te*.4,Q,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:Ue,front:Se,back:Ke}},Ae=(h,w,A,G,te)=>{const Q=new et;Q.position.set(w,A,G),Q.scale.setScalar(te),h.add(Q),_(Q,y.box,I(16775920),0,0,0,1.16,1.12,.12),_(Q,y.box,Yi,0,0,.05,.92,.88,.08,{s:!1}),_(Q,y.box,Un,0,0,.1,.08,.9,.04,{s:!1}),_(Q,y.box,Un,0,0,.1,.94,.08,.04,{s:!1}),_(Q,y.box,I(11105343),0,-.66,.16,1.22,.2,.28);for(let ye=0;ye<4;ye++){const Le=-.42+ye*.28;_(Q,y.sph,I([16739179,16767050,16224179,16777215][ye]),Le,-.5,.22,.075,.075,.075,{s:!1}),_(Q,y.sph,I(5217855),Le+.07,-.56,.2,.06,.05,.06,{s:!1})}};_(en,y.box,Ci,0,.2,0,5.8,.4,4.6,{rec:!0}),_(en,y.box,Jn,0,1.65,0,5.4,2.5,4.2);for(const h of[-1,1])for(const w of[-1,1])_(en,y.box,Un,h*2.7,1.65,w*2.1,.18,2.5,.18);_(en,y.box,Un,0,2.86,2.12,5.5,.16,.1),_(en,y.box,Un,0,1.46,2.16,1.18,1.92,.16);const oe=new et;oe.position.set(-.44,.4,2.25),en.add(oe),_(oe,y.box,wn,.44,.8,0,.88,1.6,.09),_(oe,y.cyl,wn,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),_(oe,y.box,I(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),_(oe,y.box,I(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),_(oe,y.sph,I(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),_(en,y.box,I(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),_(en,y.box,I(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),Ae(en,-1.65,1.95,2.15,1),Ae(en,1.65,1.95,2.15,1),_(en,y.cyl,Un,.95,.95,2.72,.05,1.6,.05),_(en,y.box,Un,.82,1.72,2.72,.3,.06,.06,{s:!1}),_(en,y.sph,I(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const Qe=we(en,6,5,2.9,1.35,-.05,Rs,9324080),ot=new et;en.add(ot),_(ot,y.box,I(12015679),1.7,3.55,-.85,.55,1.6,.55),_(ot,y.box,I(9388591),1.7,4.42,-.85,.7,.16,.7);const rt=new et;en.add(rt),_(rt,y.box,Jn,0,3.65,-.05,4.6,1.5,3.5),_(rt,y.box,I(15260093),0,2.97,1.86,5,.16,.5);for(const h of[-1,1])_(rt,y.box,Un,h*2.3,3.65,1.7,.16,1.5,.16);for(const h of[-1,1])_(rt,y.box,Un,h*2.3,3.65,-1.8,.16,1.5,.16);_(rt,y.box,Un,0,4.38,1.73,4.7,.14,.1),Ae(rt,-1.1,3.76,1.74,.84),Ae(rt,1.1,3.76,1.74,.84);const ht=we(rt,5.6,4.6,4.48,1.5,-.15,B,10240809);_(rt,y.box,I(12015679),1.45,5.12,-.85,.6,1.7,.6),_(rt,y.box,I(9388591),1.45,6.04,-.85,.76,.18,.76);const vt=new et;en.add(vt);const Et=I(15974734,{rough:.35,metal:.6});_(vt,y.box,Et,0,6.06,-.15,5.2,.1,.14,{s:!1}),_(vt,y.cyl,I(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),_(vt,y.cone,Et,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),_(vt,y.sph,Et,0,7.04,-.15,.09,.09,.09,{s:!1});for(const h of[-.95,.95])_(vt,y.cyl,Un,h,1.15,2.72,.06,2.3,.06);for(let h=0;h<6;h++)_(vt,y.box,I(h%2?16774108:14833226),-.92+h*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let h=0;h<7;h++)_(vt,y.cone,I([16767050,14833226,6538685,16774108,16224179][h%5]),-1.02+h*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const ke=new et;ke.position.set(60,0,60),ke.visible=!1,s.add(ke);const Ut=Be(128,128,h=>{h.fillStyle="#d8b07a",h.fillRect(0,0,128,128);for(let w=0;w<8;w++)for(let A=0;A<2;A++)h.fillStyle=w%2===0?"#deb782":"#cfa46c",h.fillRect(A*64+(w%2?16:0),w*16,62,14),h.strokeStyle="rgba(120,75,35,0.25)",h.strokeRect(A*64+(w%2?16:0),w*16,62,14)},2,2),Xt=Be(128,128,h=>{h.fillStyle="#f6e7c8",h.fillRect(0,0,128,128);for(let w=0;w<220;w++)h.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",h.fillRect(Math.random()*128,Math.random()*128,2,2);h.fillStyle="#e8d3aa",h.fillRect(0,96,128,32),h.fillStyle="#c79a63",h.fillRect(0,94,128,4)},2,1),vn=I(16777215,{map:Ut,rough:1}),hn=I(16777215,{map:Xt,rough:1}),kt=I(15983298,{rough:1}),yt=I(12155466,{rough:1}),tn=I(9067062,{rough:1});_(ke,y.box,vn,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),_(ke,y.box,hn,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),_(ke,y.box,hn,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),_(ke,y.box,hn,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),_(ke,y.box,kt,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),_(ke,y.box,kt,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),_(ke,y.box,kt,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0});const Ft=I(10119746,{rough:1});_(ke,y.box,Ft,0,.18,-2.53,6.1,.18,.06,{s:!1}),_(ke,y.box,Ft,-3.03,.18,0,.06,.18,5,{s:!1}),_(ke,y.box,Ft,3.03,.18,0,.06,.18,5,{s:!1}),_(ke,y.box,Ft,-1.9,.18,2.53,2.4,.18,.06,{s:!1}),_(ke,y.box,Ft,1.9,.18,2.53,2.4,.18,.06,{s:!1}),_(ke,y.box,I(14266490,{rough:1}),0,1.02,-2.54,6,.06,.04,{s:!1}),_(ke,y.box,I(14266490,{rough:1}),-3.04,1.02,0,.04,.06,5,{s:!1}),_(ke,y.box,I(14266490,{rough:1}),3.04,1.02,0,.04,.06,5,{s:!1}),_(ke,y.box,I(13208162),1.5,1.55,-2.53,.6,.9,.04,{s:!1}),_(ke,y.box,I(15918799),1.5,1.55,-2.5,.48,.74,.03,{s:!1}),_(ke,y.sph,I(15231610),1.5,1.45,-2.47,.1,.1,.03,{s:!1}),_(ke,y.sph,I(15900853),1.62,1.55,-2.47,.07,.07,.03,{s:!1}),_(ke,y.box,I(7250506),1.5,1.28,-2.47,.26,.16,.03,{s:!1}),_(ke,y.box,tn,0,2.95,0,6.6,.18,.22,{s:!1}),_(ke,y.box,tn,0,2.95,-1.2,6.6,.14,.16,{s:!1}),_(ke,y.box,tn,0,2.95,1.2,6.6,.14,.16,{s:!1}),_(ke,y.box,yt,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),_(ke,y.box,yt,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),_(ke,y.box,I(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),_(ke,y.box,I(11065584,{emissive:13233407,ei:.7,rough:.2,metal:.05}),-3.04,1.7,-.8,.05,.95,.95,{s:!1}),_(ke,y.box,I(16774863,{emissive:16771240,ei:.25,rough:.4}),-3.01,1.7,-.8,.04,.82,.82,{s:!1}),_(ke,y.box,tn,-3.02,1.7,-.8,.1,1.08,.1,{s:!1}),_(ke,y.box,tn,-3.02,1.7,-.8,.1,.1,1.08,{s:!1}),_(ke,y.box,tn,-3.02,1.7,-1.28,.12,1.08,.1,{s:!1}),_(ke,y.box,tn,-3.02,1.7,-.32,.12,1.08,.1,{s:!1}),_(ke,y.box,tn,-3.02,2.2,-.8,.12,.1,1.08,{s:!1}),_(ke,y.box,tn,-3.02,1.2,-.8,.12,.1,1.08,{s:!1}),_(ke,y.box,I(11565642,{rough:1}),-2.92,1.14,-.8,.34,.08,1.2,{s:!1,rec:!0});for(const h of[-1,1]){const w=-.8+h*.24;_(ke,y.box,I(11035962,{rough:.95}),-2.97,1.7,w,.07,.9,.42,{s:!1}),_(ke,y.box,I(9392685,{rough:1}),-2.93,1.7,w,.02,.78,.06,{s:!1}),_(ke,y.box,I(9392685,{rough:1}),-2.93,1.95,w,.02,.06,.3,{s:!1}),_(ke,y.box,I(9392685,{rough:1}),-2.93,1.45,w,.02,.06,.3,{s:!1})}_(ke,y.box,I(15902648,{rough:1}),-2.9,1.72,-1.23,.06,1,.22,{s:!1}),_(ke,y.box,I(15902648,{rough:1}),-2.9,1.72,-.37,.06,1,.22,{s:!1}),_(ke,y.box,I(15239584,{rough:1}),-2.88,2.18,-.8,.08,.12,1.02,{s:!1}),_(ke,y.box,I(9067062),-.8,1.85,-2.53,1.1,.8,.06,{s:!1}),_(ke,y.box,I(12575656),-.8,1.85,-2.5,.92,.62,.04,{s:!1}),_(ke,y.sph,I(16043866),-.95,1.97,-2.47,.12,.12,.03,{s:!1}),_(ke,y.box,I(7250506),-.65,1.73,-2.47,.35,.22,.03,{s:!1}),_(ke,y.box,I(8308978),-.8,1.85,-2.48,.86,.28,.02,{s:!1}),_(ke,y.box,I(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),_(ke,y.cyl,I(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),_(ke,y.sph,I(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),_(ke,y.sph,I(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const jn=new lt(y.box,I(13204050,{rough:1}));jn.position.set(0,.06,2.2),jn.scale.set(1.2,.04,.7),jn.receiveShadow=!0,ke.add(jn);const Hn=new et;Hn.position.set(0,0,2.56),ke.add(Hn),_(Hn,y.box,I(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),_(Hn,y.box,I(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),_(Hn,y.box,I(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),_(Hn,y.box,I(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),_(Hn,y.box,I(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),_(Hn,y.box,I(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),_(Hn,y.box,I(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),_(Hn,y.sph,I(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const ge=new rm(16769704,0,12);ge.position.set(0,2.6,0),ke.add(ge),_(ke,y.sph,I(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const Fe=new et;Fe.position.set(2.1,0,-1.8),ke.add(Fe),_(Fe,y.box,I(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const h of[-1,1])for(const w of[-1,1])_(Fe,y.box,I(8015406,{rough:1}),h*.45,.22,w*.28,.1,.44,.1,{s:!1});_(Fe,y.box,I(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),_(Fe,y.cyl,I(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const st={},yn={bed:()=>{const h=new et;return h.position.set(-1.9,0,-1.4),ke.add(h),_(h,y.box,I(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),_(h,y.box,I(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),_(h,y.box,I(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),_(h,y.box,I(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),_(h,y.box,I(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),h},table:()=>{const h=new et;return h.position.set(.2,0,.1),ke.add(h),_(h,y.cyl,I(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),_(h,y.cyl,I(10119743),0,.28,0,.1,.56,.1,{s:!1}),_(h,y.sph,I(16773580),0,.68,0,.18,.12,.18,{s:!1}),_(h,y.sph,I(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),_(h,y.sph,I(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),h},lamp:()=>{const h=new et;return h.position.set(2.5,0,.9),ke.add(h),_(h,y.cyl,I(10119743),0,.55,0,.08,1.1,.08,{s:!1}),_(h,y.cyl,I(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),_(h,y.sph,I(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),h},rug:()=>{const h=new et;return h.position.set(-.2,0,.2),ke.add(h),_(h,y.cyl,I(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),_(h,y.cyl,I(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),h},kitchen:()=>{const h=new et;return h.position.set(-2.2,0,1.3),ke.add(h),_(h,y.box,I(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),_(h,y.box,I(14140068),0,.92,0,1.45,.08,.75,{s:!1}),_(h,y.box,I(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),_(h,y.cyl,I(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),_(h,y.box,I(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),h}},Pi=()=>{for(const h of Object.keys(We)){const w=We[h],A=!!st[h];w&&!A&&(st[h]=yn[h]()),!w&&A&&(st[h].removeFromParent(),delete st[h])}};Pi();const gn=new et;gn.position.set(-12.4,0,-5.6),s.add(gn),_(gn,y.box,I(15918799,{rough:1}),0,1.1,0,3.6,2.2,3),_(gn,y.box,I(14139285,{rough:1}),0,.1,1.55,1.1,.08,.55,{s:!1}),_(gn,y.box,I(8015663,{rough:1}),0,1,1.52,1.05,1.85,.1,{s:!1}),_(gn,y.box,I(11102527,{rough:.95}),0,.95,1.56,.86,1.65,.08,{s:!1}),_(gn,y.sph,I(16765802,{rough:.4}),.3,.95,1.62,.045,.045,.045,{s:!1}),_(gn,y.box,I(8015663),-1.05,1.25,1.52,.1,.85,.1,{s:!1}),_(gn,y.box,I(8015663),1.05,1.25,1.52,.1,.85,.1,{s:!1}),_(gn,y.box,I(16774064,{emissive:16768901,ei:.9}),1.15,1.35,0,.06,.6,.6,{s:!1}),_(gn,y.box,I(8015663),1.15,1.35,0,.1,.68,.08,{s:!1}),_(gn,y.box,I(8015663),1.15,1.35,0,.1,.08,.68,{s:!1}),_(gn,y.box,I(16774064,{emissive:16768901,ei:.7}),-1.15,1.35,0,.06,.55,.55,{s:!1}),_(gn,y.box,I(8015663),-1.15,1.35,0,.1,.62,.08,{s:!1}),_(gn,y.box,I(8015663),-1.15,1.35,0,.1,.08,.62,{s:!1}),_(gn,y.box,I(5212794,{rough:1}),-.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,.42]}),_(gn,y.box,I(5212794,{rough:1}),.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,-.42]}),_(gn,y.box,I(8015663),0,2.98,0,.14,.14,3.7,{s:!1}),_(gn,y.cyl,I(9067062),1.9,.7,1.2,.06,1.4,.06,{s:!1}),_(gn,y.box,I(16181192),1.9,1.45,1.2,1.2,.7,.08,{s:!1}),_(gn,y.box,I(13208162),1.9,1.45,1.16,1.32,.82,.04,{s:!1}),_(gn,y.cyl,I(14603974),0,3.2,0,.03,.8,.03,{s:!1}),_(gn,y.box,I(16767050,{rough:.8}),.28,3.45,0,.55,.32,.04,{s:!1}),qe.push({x1:-12.4-1.8,x2:-12.4+1.8,z1:-5.6-1.6,z2:-5.6+1.6}),_(s,y.cyl,I(16181192,{rough:1}),-10.6,.03,-3.8,.9,.06,.9,{s:!1}),_(s,y.cyl,I(5212794,{rough:1}),-10.6,.04,-3.8,.72,.06,.72,{s:!1}),_(s,y.cyl,I(9067062),-10.1,.9,-3.3,.06,1.8,.06,{s:!1}),_(s,y.box,I(16773320),-8.9,1.75,-3.3,1.1,.7,.08,{s:!1}),_(s,y.box,I(5212794),-8.9,1.75,-3.34,1.2,.8,.04,{s:!1});const na=()=>{const h=new et;s.add(h);const w=I(15909775),A=I(5214155),G=I(6968898),te=I(15190378),Q=I(7029800),ye=I(2761504),Le=[],Ue=[];for(const ne of[-1,1]){const Se=new et;Se.position.set(ne*.1,.45,0),h.add(Se),_(Se,y.box,G,0,-.16,0,.14,.34,.16),_(Se,y.box,Q,0,-.36,.03,.16,.12,.22,{s:!1}),Le.push(Se)}const Ve=new et;h.add(Ve),_(Ve,y.box,A,0,.68,0,.4,.4,.28),_(Ve,y.box,G,0,.5,0,.42,.12,.3);for(const ne of[-1,1]){const Se=new et;Se.position.set(ne*.28,.8,0),Ve.add(Se),_(Se,y.box,A,0,-.11,0,.12,.24,.14),_(Se,y.sph,w,0,-.27,0,.07,.07,.07,{s:!1}),Ue.push(Se)}const Pe=new et;Pe.position.set(0,.95,0),Ve.add(Pe),_(Pe,y.sph,w,0,.1,0,.2,.2,.18),_(Pe,y.cyl,te,0,.24,0,.34,.04,.34),_(Pe,y.cyl,te,0,.34,0,.18,.16,.18);for(const ne of[-1,1])_(Pe,y.sph,ye,ne*.07,.13,.16,.025,.03,.02,{s:!1});return h.visible=!1,{group:h,legs:Le,arms:Ue,head:Pe}},Ks=()=>{for(;la.length<ti.length;)la.push(na());for(let h=0;h<la.length;h++)la[h].group.visible=h<ti.length},Sr=()=>{if(ti.length>=Zr){At.error(),Ot("Ya tienes el máximo de empleados (2)",1.6);return}if(cn<Jr){At.error(),Ds=.5,Ot(`Te faltan ${Jr-cn} 🪙 para contratar`,1.6);return}Tr(-Jr);const h={x:-10+ti.length*.8,z:-3,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ut(.5,1.5),tx:-9.2,tz:-2.6,cd:0};ti.push(h),Ks(),Qt(new O(h.x,1.8,h.z),"👷 ¡Contratado!","#ffe36e",22),Fn(new O(h.x,1,h.z),[16767050,9425770,16777215],14,3),gs(),At.goal(),$n()},ac=de("👷"),kn=[],Zs=I(6963750,{rough:1}),Fl=I(16777215,{map:be,rough:1}),ia=[Zs,Zs,Fl,Zs,Zs,Zs],qr=I(16773258,{emissive:16767050,ei:.9,rough:.6});for(let h=0;h<3;h++)for(let w=0;w<4;w++){const A=.6+(w-1.5)*1.85,G=1.15+(h-1)*1.85,te=new et;te.position.set(A,0,G),s.add(te);const Q=new lt(y.box,ia);Q.position.set(0,.08,0),Q.scale.set(1.35,.16,1.35),Q.receiveShadow=!0,te.add(Q);const ye=I(11039812);_(te,y.box,ye,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),_(te,y.box,ye,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),_(te,y.box,ye,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),_(te,y.box,ye,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Le=new Rn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),Ue=new lt(y.ring,Le);Ue.rotation.x=-Math.PI/2,Ue.position.y=.19,Ue.visible=!1,te.add(Ue);const Ve=new Rn({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),Pe=new lt(y.sph,Ve);Pe.scale.set(.1,.15,.1),Pe.position.set(0,.25,0),Pe&&(Pe.visible=!1),te.add(Pe);const ne=new et;ne.visible=!1,te.add(ne),_(ne,y.box,qr,0,.2,.75,1.6,.05,.06,{s:!1}),_(ne,y.box,qr,0,.2,-.75,1.6,.05,.06,{s:!1}),_(ne,y.box,qr,.75,.2,0,.06,.05,1.44,{s:!1}),_(ne,y.box,qr,-.75,.2,0,.06,.05,1.44,{s:!1}),kn.push({x:A,z:G,col:w,row:h,group:te,state:"empty",watered:!1,crop:fr[0],stage:0,t:0,pop:1,cropGroup:null,glow:Ue,glowMat:Le,waterDrop:Pe,sparkleT:ut(.4,1.4),frame:ne})}const Ht=new Map,Js=(h,w)=>{const A=h+w,G=Ht.get(A);if(G)return G.clone();const te=new et;if(h==="wheat")for(let Q=0;Q<8;Q++){const ye=Q/8*es+Q%2*.3,Le=Q===0?0:.34+Q%3*.07,Ue=Math.cos(ye)*Le,Ve=Math.sin(ye)*Le,Pe=w===0?.18:w===1?.42:.64;_(te,y.cyl,I(w===2?14659131:w===0?9425770:6271050),Ue,Pe/2,Ve,.026,Pe,.026,{s:!1}),w>=1&&_(te,y.cone,I(w===2?15581519:7322965),Ue+.07,Pe*.55,Ve,.04,.2,.04,{s:!1,r:[0,0,-.7]}),w===2&&_(te,y.sph,I(15779407),Ue,Pe+.05,Ve,.06,.13,.06,{s:!1})}else if(h==="carrot"){const Q=w===0?3:w===1?5:7,ye=w===0?.15:w===1?.3:.44;for(let Le=0;Le<Q;Le++){const Ue=Le/Q*es+.4,Ve=Le===0?0:.08;_(te,y.cone,I(w===2?4168252:w===1?6008906:9425770),Math.cos(Ue)*Ve,ye/2,Math.sin(Ue)*Ve,.055,ye,.055,{s:!1,r:[Math.sin(Ue)*.5,0,-Math.cos(Ue)*.5]})}w===2&&_(te,y.sph,I(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(h==="pumpkin")if(w===0)_(te,y.sph,I(7317578),0,.08,0,.2,.08,.2,{s:!1}),_(te,y.cone,I(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),_(te,y.cone,I(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(w===1){_(te,y.sph,I(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let Q=0;Q<5;Q++){const ye=Q/5*Math.PI*2;_(te,y.sph,I(15374895),Math.cos(ye)*.1,.28,Math.sin(ye)*.1,.16,.16,.16,{s:!1})}_(te,y.sph,I(15904069),0,.32,0,.16,.14,.16,{s:!1}),_(te,y.cyl,I(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let Q=0;Q<8;Q++){const ye=Q/8*Math.PI*2,Le=Q%2===0?15763997:15105302;_(te,y.sph,I(Le),Math.cos(ye)*.16,.33,Math.sin(ye)*.16,.2,.28,.2,{s:!1})}_(te,y.sph,I(16095786),0,.36,0,.2,.24,.2,{s:!1}),_(te,y.sph,I(14249746),0,.18,0,.28,.1,.28,{s:!1}),_(te,y.cyl,I(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),_(te,y.cyl,I(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),_(te,y.sph,I(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),_(te,y.sph,I(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),_(te,y.cyl,I(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(h==="melon")if(w===0)_(te,y.sph,I(7317578),0,.08,0,.2,.08,.2,{s:!1}),_(te,y.cone,I(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),_(te,y.cone,I(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(w===1){_(te,y.sph,I(7250506),0,.14,0,.38,.16,.38,{s:!1}),_(te,y.sph,I(8832095),0,.3,0,.24,.2,.3,{s:!1}),_(te,y.sph,I(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let Q=0;Q<3;Q++){const ye=Q/3*Math.PI*2;_(te,y.box,I(5214008),Math.cos(ye)*.1,.31,Math.sin(ye)*.12,.03,.28,.18,{s:!1,r:[0,-ye,0]})}}else{_(te,y.sph,I(6267462),0,.3,0,.46,.3,.56,{s:!1}),_(te,y.sph,I(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),_(te,y.sph,I(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let Q=0;Q<6;Q++){const ye=Q/6*Math.PI*2;_(te,y.box,I(3108650),Math.cos(ye)*.2,.3,Math.sin(ye)*.26,.05,.46,.36,{s:!1,r:[0,-ye,0]})}_(te,y.sph,I(14543016),0,.12,.34,.16,.08,.12,{s:!1}),_(te,y.cyl,I(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),_(te,y.sph,I(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),_(te,y.sph,I(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const Q=w===1?.19:.24;if(w===0)for(let ye=0;ye<3;ye++){const Le=ye*2.1;_(te,y.sph,I(9425770),Math.cos(Le)*.09,.07,Math.sin(Le)*.09,.07,.06,.07,{s:!1})}else{for(let ye=0;ye<4;ye++){const Le=ye*1.57+.5;_(te,y.puff,I(4165436),Math.cos(Le)*.2,.13,Math.sin(Le)*.2,Q,Q*.72,Q,{s:!1})}_(te,y.puff,I(5087302),0,.17,0,Q,Q*.7,Q,{s:!1});for(let ye=0;ye<3;ye++){const Le=ye*2.1+1;_(te,y.sph,I(16777215),Math.cos(Le)*.3,.3,Math.sin(Le)*.3,.045,.04,.045,{s:!1})}if(w===2)for(let ye=0;ye<6;ye++){const Le=ye*1.05;_(te,y.sph,I(14826299),Math.cos(Le)*.27,.17,Math.sin(Le)*.27,.08,.085,.08,{s:!1})}}}return Ht.set(A,te),te.clone()},as=(h,w)=>{h.cropGroup&&h.cropGroup.removeFromParent();const A=Js(h.crop.id,w);A.position.set(0,.16,0),A.scale.setScalar(.01),h.group.add(A),h.cropGroup=A,h.pop=0},xi=new et;xi.position.set(4.85,0,-1.35),s.add(xi),_(xi,y.cyl,I(10119743),0,.95,0,.07,1.9,.07),_(xi,y.box,I(10119743),0,1.35,0,1.25,.08,.08),_(xi,y.box,I(14046783),0,1.18,.02,.62,.5,.26),_(xi,y.box,I(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),_(xi,y.sph,I(14858359),0,1.64,0,.22,.23,.22),_(xi,y.cyl,I(15780186),0,1.84,0,.38,.04,.38),_(xi,y.cone,I(15780186),0,1.98,0,.22,.28,.22);for(const h of[-1,1])_(xi,y.cone,I(15780186),h*.66,1.3,0,.08,.24,.08,{r:[0,0,h*Math.PI/2],s:!1}),_(xi,y.sph,I(2761504),h*.07,1.67,.2,.026,.03,.02,{s:!1});Me.push({x:4.85,z:-1.35,r:.3});const bi=[{id:0,name:"Corral principal",x1:6.4,x2:12.6,z1:-3.3,z2:4,gateX:9.6,gateZ:4.2,cost:0,built:!0},{id:1,name:"Corral norte",x1:6.4,x2:12.6,z1:-8.8,z2:-4.2,gateX:9.5,gateZ:-4,cost:80,built:!1},{id:2,name:"Corral oeste",x1:-1.5,x2:4.5,z1:-8.8,z2:-4.8,gateX:1.5,gateZ:-4.6,cost:120,built:!1}],Cs=h=>bi.find(w=>w.id===h)??bi[0],cc=h=>Sn.filter(w=>w.penId===h),lc=h=>h===0?10:6;let uc=()=>{};const fc=I(11565637),Dh=I(13209430),sa=(h,w,A,G)=>{const te=Math.hypot(A-h,G-w),Q=Math.max(1,Math.round(te/1.15));for(let Ve=0;Ve<=Q;Ve++){const Pe=Ve/Q;_(s,y.box,fc,h+(A-h)*Pe,.5,w+(G-w)*Pe,.17,1,.17)}const ye=(h+A)/2,Le=(w+G)/2,Ue=Math.atan2(A-h,G-w);for(const Ve of[.38,.74])_(s,y.box,Dh,ye,Ve,Le,.09,.12,te,{r:[0,Ue,0]})};sa(6.4,-3.3,12.6,-3.3),sa(12.6,-3.3,12.6,4),sa(6.4,-3.3,6.4,4),sa(6.4,4,8.6,4),sa(10.6,4,12.6,4);for(const h of[8.6,10.6])_(s,y.box,I(10119224),h,.72,4,.24,1.44,.24),_(s,y.sph,fc,h,1.52,4,.17,.13,.17,{s:!1});qe.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const Nh=new Map,bm=h=>{if(Nh.has(h.id))return;const w=new et;s.add(w),Nh.set(h.id,w);const A=(Q,ye,Le,Ue)=>{const Ve=Math.hypot(Le-Q,Ue-ye),Pe=Math.max(1,Math.round(Ve/1.15));for(let nt=0;nt<=Pe;nt++){const mt=nt/Pe;_(w,y.box,fc,Q+(Le-Q)*mt,.5,ye+(Ue-ye)*mt,.17,1,.17)}const ne=(Q+Le)/2,Se=(ye+Ue)/2,Ke=Math.atan2(Le-Q,Ue-ye);for(const nt of[.38,.74])_(w,y.box,Dh,ne,nt,Se,.09,.12,Ve,{r:[0,Ke,0]})};A(h.x1,h.z1,h.x2,h.z1),A(h.x2,h.z1,h.x2,h.z2),A(h.x1,h.z1,h.x1,h.z2);const G=h.gateX-1,te=h.gateX+1;A(h.x1,h.z2,G,h.z2),A(te,h.z2,h.x2,h.z2);for(const Q of[G,te])_(w,y.box,I(10119224),Q,.72,h.z2,.24,1.44,.24),_(w,y.sph,fc,Q,1.52,h.z2,.17,.13,.17,{s:!1});_(w,y.cyl,I(9067062),h.gateX+1.8,.5,h.z2+.25,.05,1,.05,{s:!1}),_(w,y.box,I(16181192),h.gateX+1.8,1,h.z2+.25,.9,.5,.06,{s:!1}),_(w,y.box,I(13208162),h.gateX+1.8,1,h.z2+.22,1,.6,.04,{s:!1}),qe.push({x1:h.x1-.1,x2:h.x1+.1,z1:h.z1,z2:h.z2}),qe.push({x1:h.x2-.1,x2:h.x2+.1,z1:h.z1,z2:h.z2}),qe.push({x1:h.x1,x2:h.x2,z1:h.z1-.1,z2:h.z1+.1}),qe.push({x1:h.x1,x2:h.gateX-1,z1:h.z2-.1,z2:h.z2+.1}),qe.push({x1:h.gateX+1,x2:h.x2,z1:h.z2-.1,z2:h.z2+.1})},Mm=()=>{for(const h of bi)h.built&&h.id!==0&&bm(h)},zl=new Map,wm=h=>{if(zl.has(h.id)||h.built||h.id===0)return;const w=new et;w.position.set(h.gateX,0,h.z2+.3),s.add(w),zl.set(h.id,w),_(w,y.cyl,I(9067062),0,.6,0,.06,1.2,.06,{s:!1}),_(w,y.box,I(16773320),0,1.2,0,1.1,.65,.08,{s:!1}),_(w,y.box,I(13208162),0,1.2,-.04,1.2,.75,.04,{s:!1})};for(const h of bi)wm(h);uc=()=>{Mm();for(const h of bi){const w=zl.get(h.id);w&&(w.visible=!h.built)}},uc();const Qs=new et;Qs.position.set(7.7,0,-2.15),s.add(Qs),_(Qs,y.box,I(13587264),0,.62,0,1.9,1.24,1.55),_(Qs,y.box,I(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),_(Qs,y.box,I(7028516),0,.4,.79,.5,.62,.06,{s:!1}),_(Qs,y.box,I(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),_(Qs,y.box,I(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),_(Qs,y.box,I(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const hc=I(15253850,{rough:1});_(s,y.cyl,hc,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),_(s,y.cyl,hc,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const cs=new et;cs.position.set(7.75,0,2.65),s.add(cs);const ra=I(10119743);for(const h of[-.6,.6])_(cs,y.box,I(9067060),h,.18,0,.12,.36,.5);_(cs,y.box,ra,0,.36,0,1.55,.14,.62),_(cs,y.box,ra,0,.52,.28,1.55,.3,.07),_(cs,y.box,ra,0,.52,-.28,1.55,.3,.07),_(cs,y.box,ra,.76,.52,0,.07,.3,.56),_(cs,y.box,ra,-.76,.52,0,.07,.3,.56),_(cs,y.box,I(7030054),0,.43,0,1.42,.06,.5,{s:!1});const Er=new et;Er.position.set(0,.48,0),cs.add(Er),_(Er,y.sph,hc,-.35,.04,0,.32,.18,.24,{s:!1}),_(Er,y.sph,hc,.12,.06,.04,.36,.2,.26,{s:!1}),_(Er,y.sph,I(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const Vn=new et;Vn.position.set(-2.6,0,-5.5),s.add(Vn);const Uh=Be(128,128,h=>{h.fillStyle="#9a968f",h.fillRect(0,0,128,128);for(let w=0;w<128;w+=20)for(let A=w%40?0:10;A<128;A+=24)h.fillStyle="rgba(70,70,70,0.18)",h.fillRect(A,w,22,18),h.strokeStyle="rgba(50,50,50,0.18)",h.strokeRect(A,w,22,18);for(let w=0;w<260;w++)h.fillStyle="rgba(255,255,255,"+Math.random()*.06+")",h.fillRect(Math.random()*128,Math.random()*128,2,2)},2,1),er=Be(128,128,h=>{h.fillStyle="#9a6a45",h.fillRect(0,0,128,128);for(let w=0;w<128;w+=16)h.fillStyle="rgba(70,40,20,0.18)",h.fillRect(0,w,128,2);for(let w=0;w<128;w+=18)h.fillStyle="rgba(55,30,15,0.22)",h.fillRect(w,0,3,128)},2,1);_(Vn,y.cyl,I(10986395,{rough:1,map:Uh}),0,.35,0,.95,.7,.95),_(Vn,y.cyl,I(9407106,{rough:1,map:Uh}),0,.74,0,1.02,.14,1.02),_(Vn,y.cyl,I(6249045,{rough:1}),0,.45,0,.72,.75,.72,{s:!1});const kh=_(Vn,y.cyl,I(4892632,{rough:.2,metal:.1,emissive:1924998,ei:.25}),0,.45,0,.66,.5,.66,{s:!1});_(Vn,y.box,I(9067062,{rough:.95,map:er}),-.72,1.25,0,.14,1.2,.14,{s:!1}),_(Vn,y.box,I(9067062,{rough:.95,map:er}),.72,1.25,0,.14,1.2,.14,{s:!1}),_(Vn,y.box,I(8015663,{rough:.95,map:er}),0,1.86,0,1.8,.12,.18,{s:!1}),_(Vn,y.box,I(9132602,{rough:.95,map:er}),-.55,2.02,0,1.2,.08,1.15,{s:!1,r:[0,0,.45]}),_(Vn,y.box,I(9132602,{rough:.95,map:er}),.55,2.02,0,1.2,.08,1.15,{s:!1,r:[0,0,-.45]}),_(Vn,y.box,I(7292200,{rough:.95,map:er}),0,2.2,0,.16,.08,1.2,{s:!1}),_(Vn,y.cyl,I(8028038,{rough:.5,metal:.4}),0,1.55,0,.04,.7,.04,{s:!1}),_(Vn,y.cyl,I(10119749,{rough:.9,map:er}),0,1.55,0,.18,.42,.18,{s:!1,r:[0,0,Math.PI/2]}),_(Vn,y.cyl,I(8028038,{rough:.45,metal:.5}),0,1.2,0,.03,.45,.03,{s:!1}),_(Vn,y.cyl,I(9067062,{rough:.9,map:er}),0,.95,0,.16,.18,.16,{s:!1}),_(Vn,y.cyl,I(7292200,{rough:.9}),0,1.05,0,.17,.03,.17,{s:!1}),_(Vn,y.box,I(5921365),.98,.75,0,.06,.7,.16,{s:!1});const Fh=_(Vn,y.box,I(8378367,{emissive:5227519,ei:.5}),.99,.42,0,.05,.06,.12,{s:!1});qe.push({x1:-3.7,x2:-1.5,z1:-6.6,z2:-4.4});const zh=de("💧");_(s,y.box,I(10189399,{rough:1}),-13,.025,-3.8,2.6,.05,14,{s:!1,rec:!0}),_(s,y.box,I(11569762,{rough:1}),-13,.03,-3.8,2,.05,13.5,{s:!1,rec:!0});for(let h=-10.2;h<=2.8;h+=1.4)_(s,y.box,I(9070664,{rough:1}),-13,.035,h,.5,.02,.25,{s:!1});const Dn=new et;Dn.position.set(-12.9,0,-.5),Dn.rotation.y=Math.PI,s.add(Dn);const Oh=I(13191738,{rough:.7}),dc=I(6961706,{rough:.8}),Sm=I(14145490,{rough:.35,metal:.3}),Ol=I(12576511,{rough:.1,metal:.2,emissive:8374271,ei:.15});_(Dn,y.box,I(9067066,{rough:.9}),0,.72,-.9,1.8,.16,2.2),_(Dn,y.box,dc,0,1.05,-1.95,1.8,.7,.1),_(Dn,y.box,dc,-.86,1.05,-.9,.08,.7,2.1),_(Dn,y.box,dc,.86,1.05,-.9,.08,.7,2.1),_(Dn,y.box,dc,0,1.05,.15,1.8,.7,.1),_(Dn,y.box,Oh,0,.95,.95,1.7,1.1,1.3),_(Dn,y.box,Oh,0,1.55,.75,1.62,.55,1),_(Dn,y.box,Ol,0,1.58,1.18,1.35,.42,.08,{s:!1}),_(Dn,y.box,Ol,-.82,1.55,.72,.06,.38,.7,{s:!1}),_(Dn,y.box,Ol,.82,1.55,.72,.06,.38,.7,{s:!1}),_(Dn,y.box,Sm,0,.58,1.62,1.75,.22,.12),_(Dn,y.box,I(16773800,{emissive:16773280,ei:.8}),-.6,.62,1.69,.28,.16,.06,{s:!1}),_(Dn,y.box,I(16773800,{emissive:16773280,ei:.8}),.6,.62,1.69,.28,.16,.06,{s:!1}),_(Dn,y.box,I(16738906,{emissive:16730682,ei:.5}),-.65,.78,-1.98,.25,.12,.05,{s:!1}),_(Dn,y.box,I(16738906,{emissive:16730682,ei:.5}),.65,.78,-1.98,.25,.12,.05,{s:!1});for(const h of[-1,1])for(const w of[1.05,-1.35])_(Dn,y.cyl,I(3092271,{rough:.9}),h*.92,.34,w,.34,.22,.34,{r:[0,0,Math.PI/2],s:!1}),_(Dn,y.cyl,I(12434872,{rough:.4,metal:.4}),h*.93,.34,w,.16,.24,.16,{r:[0,0,Math.PI/2],s:!1});const Bl=new et;Bl.position.set(0,.82,-.85),Dn.add(Bl);const Hl=[],Bh=[15909198,15895115,15231594,10474346,8376486];for(let h=0;h<10;h++){const w=Math.floor(h/5),A=h%5,G=new lt(y.box,I(Bh[h%Bh.length],{rough:.9}));G.position.set(-.56+A*.28,w*.28,-.35+w*.25),G.scale.set(.24,.22,.24),G.castShadow=!0,G.visible=!1,Bl.add(G),Hl.push(G)}const Vl=()=>{const h=Ql();for(let w=0;w<Hl.length;w++)Hl[w].visible=w<Math.min(10,h)},Hh=de("🚚");_(s,y.cyl,I(9067062),-11.8,.7,-2.3,.06,1.4,.06,{s:!1}),_(s,y.box,I(16181192),-11.8,1.45,-2.3,1.2,.7,.08,{s:!1}),_(s,y.box,I(13208162),-11.8,1.45,-2.34,1.32,.82,.04,{s:!1});const Em=(()=>{const h=document.createElement("canvas");h.width=256,h.height=128;const w=h.getContext("2d");w.fillStyle="#f6e7c8",w.fillRect(0,0,256,128),w.strokeStyle="#c98a62",w.lineWidth=10,w.strokeRect(8,8,240,112),w.fillStyle="#7a4a2a",w.font="bold 52px Georgia, serif",w.textAlign="center",w.textBaseline="middle",w.fillText("VENTA",128,52),w.fillStyle="#8a6a45",w.font="24px Georgia, serif",w.fillText("frutas y verduras",128,92);const A=new yl(h);return A.colorSpace=An,A})(),pc=new lt(y.plane,I(16777215,{map:Em,rough:.9}));pc.position.set(-11.76,1.45,-2.3),pc.rotation.y=Math.PI/2,pc.scale.set(1.15,.62,1),s.add(pc),_(s,y.box,I(13146722,{rough:.95}),-11.4,.22,1.2,.5,.44,.5,{s:!1}),_(s,y.box,I(12093266,{rough:.95}),-11.4,.58,1.2,.42,.34,.42,{s:!1,r:[0,.2,0]}),_(s,y.box,I(13806194,{rough:.95}),-10.9,.18,1.7,.4,.36,.4,{s:!1,r:[0,-.15,0]});const ji=new et;ji.position.set(5.2,0,.8),ji.rotation.y=-.5,s.add(ji),_(ji,y.box,I(10512959),0,.42,0,.9,.18,.55),_(ji,y.box,I(9263669),0,.58,-.24,.9,.22,.08),_(ji,y.box,I(9263669),0,.58,.24,.9,.22,.08),_(ji,y.box,I(9263669),-.42,.58,0,.08,.22,.48),_(ji,y.cyl,I(5916210),0,.52,.55,.04,.7,.04,{r:[Math.PI/2,0,0]}),_(ji,y.cyl,I(8020800),0,.52,.88,.06,.12,.06,{r:[Math.PI/2,0,0]});for(const h of[-1,1])_(ji,y.cyl,I(4143669),h*.46,.2,0,.2,.1,.2,{r:[0,0,Math.PI/2],s:!1});for(const h of[-1,1])_(ji,y.cyl,I(12101770),h*.47,.2,0,.08,.12,.08,{r:[0,0,Math.PI/2],s:!1});Me.push({x:5.2,z:.8,r:.55}),qe.push({x1:-13.9,x2:-12,z1:-2.4,z2:1.4});const Yr="./art/",Tm={farmer:Yr+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:Yr+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:Yr+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:Yr+"chicken/3d_1782483095223.glb",dog:Yr+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:Yr+"pig/3d_1781346002611.glb"},oa={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},Am=new hm,Vh=new Map,Gl=h=>{let w=Vh.get(h);return w||(w=Am.loadAsync(Tm[h]).then(A=>A.scene).catch(A=>(console.warn("[farm] no se pudo cargar",h,A),null)),Vh.set(h,w)),w},Wl=(h,w)=>{if(h.traverse(Le=>{Le.isMesh&&(Le.castShadow=!0,Le.receiveShadow=!0)}),w.trimY!==void 0){const Le=w.trimY;h.traverse(Ue=>{const Ve=Ue;if(!Ve.isMesh)return;const Pe=Ve.geometry.getAttribute("position"),ne=Ve.geometry.getIndex();if(!Pe||!ne)return;const Se=[];for(let Ke=0;Ke<ne.count;Ke+=3){const nt=ne.getX(Ke),mt=ne.getX(Ke+1),it=ne.getX(Ke+2);Pe.getY(nt)<Le&&Pe.getY(mt)<Le&&Pe.getY(it)<Le||Se.push(nt,mt,it)}Ve.geometry.setIndex(Se),Ve.geometry.computeBoundingBox(),Ve.geometry.computeBoundingSphere()})}const A=new et;A.add(h),h.rotation.set(w.rotX??0,w.yaw??0,0),A.updateMatrixWorld(!0);let G=new On().setFromObject(A);const te=G.getSize(new O),Q=w.h?w.h/te.y:w.len?w.len/te.z:w.w?w.w/te.x:1;h.scale.setScalar(Q),A.updateMatrixWorld(!0),G=new On().setFromObject(A);const ye=G.getCenter(new O);return h.position.x-=ye.x,h.position.z-=ye.z,h.position.y-=G.min.y,A},Xl=(h,w)=>Wl(h.clone(!0),w),Gh=(h,w)=>{const A=new on;for(const G of Object.keys(h.attributes))A.setAttribute(G,h.getAttribute(G));return A.setIndex(w),A.computeBoundingBox(),A.computeBoundingSphere(),A},Rm=h=>{const w=gt=>{if(gt.isMesh)return gt;for(const Lt of gt.children){const pt=w(Lt);if(pt)return pt}return null},A=w(h);if(!A)return null;const G=A.geometry,te=G.getAttribute("position"),Q=G.getIndex();if(!te||!Q)return null;const ye=[[],[],[],[],[],[]];for(let gt=0;gt<Q.count;gt+=3){const Lt=Q.getX(gt),pt=Q.getX(gt+1),Vt=Q.getX(gt+2),Tn=(te.getX(Lt)+te.getX(pt)+te.getX(Vt))/3,Nt=(te.getY(Lt)+te.getY(pt)+te.getY(Vt))/3;let Di=0;Nt>.335?Di=1:Math.abs(Tn)>.29&&Nt>-.2&&Nt<.35?Di=Tn>0?2:3:Nt<-.44&&(Di=Tn>=0?4:5),ye[Di].push(Lt,pt,Vt)}const Le=A.material,Ue=new et,Ve=new et;Ve.position.set(0,-.44,0),Ue.add(Ve);const Pe=new lt(Gh(G,ye[0]),Le);Pe.position.set(0,.44,0),Ve.add(Pe);const ne=(gt,Lt,pt,Vt)=>{const Tn=new et;Tn.position.set(Lt,pt+.44,Vt);const Nt=new lt(Gh(G,gt),Le);return Nt.position.set(-Lt,-(pt+.44),-Vt),Tn.add(Nt),Ve.add(Tn),Tn},Se=ne(ye[1],0,.335,0),Ke=ne(ye[2],.29,.115,0),nt=ne(ye[3],-.29,.115,0),mt=ne(ye[4],.115,-.44,0),it=ne(ye[5],-.115,-.44,0);return Ke.rotation.z=-1.2,nt.rotation.z=1.2,{root:Ue,rig:{hips:Ve,head:Se,armL:Ke,armR:nt,legL:mt,legR:it}}},Cm=h=>{const w=Se=>{if(Se.isMesh)return Se;for(const Ke of Se.children){const nt=w(Ke);if(nt)return nt}return null},A=w(h);if(!A)return null;const G=A.geometry,te=G.getAttribute("position"),Q=G.getIndex();if(!te||!Q)return null;const ye=[[],[],[],[],[]];for(let Se=0;Se<Q.count;Se+=3){const Ke=Q.getX(Se),nt=Q.getX(Se+1),mt=Q.getX(Se+2),it=te.getY(Ke),gt=te.getY(nt),Lt=te.getY(mt);if(it<-.38&&gt<-.38&&Lt<-.38)continue;const pt=(te.getX(Ke)+te.getX(nt)+te.getX(mt))/3,Vt=(it+gt+Lt)/3,Tn=(te.getZ(Ke)+te.getZ(nt)+te.getZ(mt))/3;let Nt=0;Vt<-.17&&Tn>.055&&Tn<.34?Nt=pt<0?1:2:Vt<-.2&&Tn<-.235&&Tn>-.46&&(Nt=pt<0?3:4),ye[Nt].push(Ke,nt,mt)}const Le=Se=>{const Ke=new on;for(const nt of Object.keys(G.attributes))Ke.setAttribute(nt,G.getAttribute(nt));return Ke.setIndex(Se),Ke.computeBoundingBox(),Ke.computeBoundingSphere(),Ke},Ue=A.material,Ve=new et;Ve.add(new lt(Le(ye[0]),Ue));const Pe=[],ne=new O;for(let Se=1;Se<=4;Se++){const Ke=new On;for(const gt of ye[Se])Ke.expandByPoint(ne.fromBufferAttribute(te,gt));const nt=Ke.getCenter(new O),mt=new et;mt.position.set(nt.x,-.11,nt.z);const it=new lt(Le(ye[Se]),Ue);it.position.set(-mt.position.x,-mt.position.y,-mt.position.z),mt.add(it),Ve.add(mt),Pe.push(mt)}return{root:Ve,legs:Pe}},mc=h=>{Gl(h.kind).then(w=>{if(!w||ma)return;let A=null;if(h.kind==="cow"){const G=Cm(w);G&&(A=Wl(G.root,{len:oa.cow.len}),h.legs=G.legs)}A||(A=Xl(w,oa[h.kind]));for(const G of h.group.children)G.visible=!1;h.group.add(A),h.glb=A})},Sn=[],gc=(h,w,A,G,te=0,Q=!1,ye=1,Le=ut(20,40))=>{const Ue=new et,Ve=I(16775920),Pe=I(15787216),ne=I(14698554),Se=I(15899182),Ke=I(2761504);_(Ue,y.sph,Ve,0,.3,0,.2,.2,.26);for(const it of[-1,1])_(Ue,y.sph,Pe,it*.17,.31,-.02,.07,.11,.14,{s:!1});for(let it=0;it<3;it++)_(Ue,y.cone,it===1?Pe:Ve,(it-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+it*.1,0,(it-1)*.35]});const nt=new et;nt.position.set(0,.46,.15),Ue.add(nt),_(nt,y.sph,Ve,0,.06,.04,.13,.13,.13),_(nt,y.sph,ne,0,.19,.02,.055,.07,.09,{s:!1}),_(nt,y.sph,ne,0,-.04,.1,.035,.055,.035,{s:!1}),_(nt,y.cone,Se,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const it of[-1,1])_(nt,y.sph,Ke,it*.085,.09,.085,.024,.024,.024,{s:!1});for(const it of[-1,1])_(Ue,y.cyl,Se,it*.07,.08,.02,.018,.16,.018,{s:!1});Ue.position.set(h,0,w),s.add(Ue);const mt={kind:"chicken",group:Ue,glb:null,legs:null,gait:0,head:nt,tail:null,fluff:null,x:h,z:w,yaw:ut(0,es),tx:h,tz:w,hasTarget:!1,wait:ut(.4,1.8),phase:ut(0,5),speed:1.15,timer:A,slot:G,eat:0,bubble:null,penId:te,baby:Q,grow:ye,breedCd:Le};return Sn.push(mt),mc(mt),mt},ql=(h,w,A,G,te=0,Q=!1,ye=1,Le=ut(25,45))=>{const Ue=new et,Ve=I(16249315,{rough:1,flat:!0}),Pe=I(4207919),ne=I(15781311,{rough:1}),Se=I(1906452);_(Ue,y.sph,ne,0,.5,0,.24,.2,.3,{s:!1});const Ke=new et;Ue.add(Ke),_(Ke,y.puff,Ve,0,.55,0,.34,.3,.42),_(Ke,y.puff,Ve,.2,.58,.1,.2,.2,.24,{s:!1}),_(Ke,y.puff,Ve,-.2,.58,.08,.2,.2,.24,{s:!1}),_(Ke,y.puff,Ve,.16,.6,-.2,.2,.2,.22,{s:!1}),_(Ke,y.puff,Ve,-.16,.62,-.2,.2,.2,.22,{s:!1}),_(Ke,y.puff,Ve,0,.78,-.02,.22,.18,.26,{s:!1});const nt=new et;nt.position.set(0,.64,.38),Ue.add(nt),_(nt,y.sph,Pe,0,0,.05,.15,.16,.17),_(nt,y.puff,Ve,0,.14,0,.11,.09,.11,{s:!1});for(const it of[-1,1])_(nt,y.sph,Pe,it*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,it*.5]}),_(nt,y.sph,I(16777215),it*.07,.04,.2,.028,.032,.02,{s:!1}),_(nt,y.sph,Se,it*.07,.04,.215,.016,.02,.012,{s:!1});for(const it of[-1,1])for(const gt of[-1,1])_(Ue,y.cyl,Pe,it*.15,.15,gt*.2,.055,.3,.055,{s:!1});Ue.position.set(h,0,w),s.add(Ue);const mt={kind:"sheep",group:Ue,glb:null,legs:null,gait:0,head:nt,tail:null,fluff:Ke,x:h,z:w,yaw:ut(0,es),tx:h,tz:w,hasTarget:!1,wait:ut(.6,2),phase:ut(0,5),speed:.85,timer:A,slot:G,eat:0,bubble:de("🧶"),penId:te,baby:Q,grow:ye,breedCd:Le};return Sn.push(mt),mc(mt),mt},Wh=(h,w,A,G,te=0,Q=!1,ye=1,Le=ut(30,55))=>{const Ue=new et,Ve=I(16775150),Pe=I(3814192),ne=I(15972022),Se=I(15918018),Ke=I(2301210);_(Ue,y.sph,Ve,0,.84,0,.42,.36,.62),_(Ue,y.sph,Pe,.34,.98,.12,.1,.2,.26,{s:!1}),_(Ue,y.sph,Pe,-.36,.78,-.18,.08,.2,.24,{s:!1}),_(Ue,y.sph,Pe,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const gt of[-1,1])for(const Lt of[-1,1])_(Ue,y.cyl,Ve,gt*.24,.26,Lt*.4,.09,.52,.09),_(Ue,y.cyl,Pe,gt*.24,.055,Lt*.4,.095,.11,.095,{s:!1});const nt=new et;nt.position.set(0,1.02,.56),Ue.add(nt),_(nt,y.box,Ve,0,.12,.14,.32,.3,.34),_(nt,y.box,ne,0,0,.36,.3,.19,.18);for(const gt of[-1,1])_(nt,y.sph,Ke,gt*.068,.03,.455,.024,.03,.02,{s:!1}),_(nt,y.sph,Ke,gt*.13,.18,.31,.03,.035,.03,{s:!1}),_(nt,y.sph,Ve,gt*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,gt*.35]}),_(nt,y.cone,Se,gt*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-gt*.35]});const mt=new et;mt.position.set(0,.9,-.58),Ue.add(mt),_(mt,y.cyl,Ve,0,-.22,0,.03,.46,.03,{s:!1}),_(mt,y.sph,Pe,0,-.46,0,.06,.09,.06,{s:!1}),Ue.position.set(h,0,w),s.add(Ue);const it={kind:"cow",group:Ue,glb:null,legs:null,gait:0,head:nt,tail:mt,fluff:null,x:h,z:w,yaw:ut(0,es),tx:h,tz:w,hasTarget:!1,wait:ut(.5,1.8),phase:ut(0,5),speed:.85,timer:A,slot:G,eat:0,bubble:de("🥛"),penId:te,baby:Q,grow:ye,breedCd:Le};return Sn.push(it),mc(it),it},Xh=(h,w,A,G,te=0,Q=!1,ye=1,Le=ut(25,45))=>{const Ue=new et,Ve=I(16033720),Pe=I(14713755),ne=I(2761504);_(Ue,y.sph,Ve,0,.42,0,.3,.28,.44);for(const nt of[-1,1])for(const mt of[-1,1])_(Ue,y.cyl,Pe,nt*.16,.12,mt*.26,.07,.24,.07,{s:!1});const Se=new et;Se.position.set(0,.5,.34),Ue.add(Se),_(Se,y.sph,Ve,0,0,.05,.2,.19,.2),_(Se,y.cyl,Pe,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const nt of[-1,1])_(Se,y.cone,Ve,nt*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,nt*-.35]}),_(Se,y.sph,ne,nt*.085,.07,.16,.024,.028,.02,{s:!1});Ue.position.set(h,0,w),s.add(Ue);const Ke={kind:"pig",group:Ue,glb:null,legs:null,gait:0,head:Se,tail:null,fluff:null,x:h,z:w,yaw:ut(0,es),tx:h,tz:w,hasTarget:!1,wait:ut(.5,1.8),phase:ut(0,5),speed:.62,timer:A,slot:G,eat:0,bubble:de("🍄"),penId:te,baby:Q,grow:ye,breedCd:Le};return Sn.push(Ke),mc(Ke),Ke},Yl=(h,w,A,G,te=0,Q=!1,ye=1)=>{const Le=Sn.length;return(h==="chicken"?gc:h==="sheep"?ql:h==="cow"?Wh:Xh)(w,A,G,Le,te,Q,ye)},Pm=(h,w)=>{const A=Cs(w),G=Zt(A.gateX+ut(-1.2,1.2),A.x1+.9,A.x2-.9),te=Zt((A.z1+A.z2)/2+ut(-.8,.8),A.z1+.9,A.z2-.9),Q=Yl(h,G,te,999,w,!0,.15);return Qt(new O(G,1.6,te),h==="cow"?"🐄 ¡Nació un ternero!":h==="sheep"?"🐑 ¡Nació un corderito!":h==="pig"?"🐷 ¡Nació un lechón!":"🐣 ¡Nació un pollito!","#ffe36e",20),Fn(new O(G,.8,te),[16773288,16758741,16777215],10,2.6),At.ready(),$n(),Q};gc(8.45,1.55,3,0),gc(10.2,2.05,6.5,1),gc(11.8,-.85,10,2),ql(9.1,.55,5,3),ql(11.35,1,13,4),Wh(10.55,-.55,6,5),Xh(9.4,2.35,8,6);const Lm=(h,w,A)=>{const G=Cs(h);return!(!G.built||w<G.x1+.7||w>G.x2-.7||A<G.z1+.7||A>G.z2-.7||h===0&&(w<9.05&&A<-1.05||w>10.65&&A<-1.75||w<8.8&&A>2))},qh=(h,w,A,G,te)=>{const Q=w-h.x,ye=A-h.z,Le=Math.hypot(Q,ye);if(Le<=.06)return!1;const Ue=Math.min(Le,G*te);return h.x+=Q/Le*Ue,h.z+=ye/Le*Ue,h.yaw=So(h.yaw,Math.atan2(Q,ye),1-Math.exp(-7*te)),h.phase+=te*G*4.4,!0},Ps=new et;s.add(Ps);const Yh=I(15909775),jh=I(14240573),jl=I(4156853),$h=I(16042847),Im=I(7029800),$l=I(2366488),xc=[],aa=[];for(const h of[-1,1]){const w=new et;w.position.set(h*.115,.52,0),Ps.add(w),_(w,y.box,jl,0,-.2,0,.17,.4,.19),_(w,y.box,Im,0,-.44,.035,.19,.15,.27,{s:!1}),xc.push(w)}const ls=new et;Ps.add(ls),_(ls,y.box,jl,0,.76,0,.5,.46,.34),_(ls,y.box,jh,0,.98,0,.54,.2,.36),_(ls,y.box,jl,0,.92,.18,.28,.24,.03,{s:!1});for(const h of[-1,1])_(ls,y.sph,I(16767050,{rough:.5}),h*.09,.97,.2,.03,.03,.02,{s:!1});for(const h of[-1,1]){const w=new et;w.position.set(h*.34,.97,0),ls.add(w),_(w,y.box,jh,0,-.13,0,.15,.3,.17),_(w,y.sph,Yh,0,-.34,0,.085,.085,.085,{s:!1}),aa.push(w)}const us=new et;us.position.set(0,1.13,0),ls.add(us),_(us,y.sph,Yh,0,.12,0,.23,.23,.22);for(const h of[-1,1])_(us,y.sph,$l,h*.082,.15,.195,.03,.036,.02,{s:!1}),_(us,y.sph,I(16095898),h*.14,.08,.172,.048,.036,.03,{s:!1});_(us,y.sph,I(15774084),0,.09,.225,.038,.034,.03,{s:!1}),_(us,y.cyl,$h,0,.28,0,.43,.045,.43),_(us,y.cyl,$h,0,.4,0,.21,.21,.21),_(us,y.cyl,I(14240573),0,.325,0,.222,.06,.222,{s:!1}),Ps.position.set(-3.25,0,3.85),Ps.rotation.y=.85;let tr=null,Kl=null;Gl("farmer").then(h=>{if(!h||ma)return;const w=Rm(h),A=w?Wl(w.root,oa.farmer):Xl(h,oa.farmer);for(const G of xc)G.visible=!1;ls.visible=!1,Ps.add(A),tr=A,w&&(Kl=w.rig)});const $i=new et;s.add($i);const vc=I(13208139),Kh=I(15982528),Dm=I(4863011);_($i,y.sph,vc,0,.38,0,.2,.19,.32),_($i,y.sph,Kh,0,.36,.2,.15,.15,.16,{s:!1});for(const h of[-1,1])for(const w of[-1,1])_($i,y.box,vc,h*.11,.1,w*.2,.075,.2,.075,{s:!1});const nr=new et;nr.position.set(0,.56,.26),$i.add(nr),_(nr,y.sph,vc,0,0,0,.16,.15,.15),_(nr,y.sph,Kh,0,-.035,.14,.085,.07,.11,{s:!1}),_(nr,y.sph,$l,0,-.02,.24,.035,.03,.03,{s:!1});for(const h of[-1,1])_(nr,y.box,Dm,h*.13,.09,-.03,.07,.17,.06,{r:[0,0,h*.3],s:!1}),_(nr,y.sph,$l,h*.07,.05,.13,.024,.028,.02,{s:!1});const yc=new et;yc.position.set(0,.45,-.3),$i.add(yc),_(yc,y.box,vc,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const Pt={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};$i.position.set(Pt.x,0,Pt.z);let _c=null;Gl("dog").then(h=>{if(!h||ma)return;const w=Xl(h,oa.dog);for(const A of $i.children)A.visible=!1;$i.add(w),_c=w});const Zh=[],Jh=[16767050,16777215,16224179,9425919,16757611];for(let h=0;h<5;h++){const w=new et,A=I(Jh[h],{rough:.6,emissive:Jh[h],ei:.2}),G=_(w,y.quad,A,-.1,0,0,.22,1,.16,{s:!1}),te=_(w,y.quad,A,.1,0,0,.22,1,.16,{s:!1});s.add(w),Zh.push({g:w,w1:G,w2:te,cx:ut(-1.5,4),cz:ut(0,5.2),r:ut(1.2,3),sp:ut(.4,.8),ph:ut(0,6)})}const Zl=520,Qh=15,fs=new Float32Array(Zl*6);{const h=Ca(99);for(let w=0;w<Zl;w++){const A=h()*34-15,G=h()*27-12,te=h()*Qh;fs[w*6]=A,fs[w*6+1]=te,fs[w*6+2]=G,fs[w*6+3]=A+.06,fs[w*6+4]=te-.45,fs[w*6+5]=G}}const ed=new on,Jl=new xn(fs,3);Jl.setUsage($g),ed.setAttribute("position",Jl);const td=new Ll({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),jr=new gh(ed,td);jr.frustumCulled=!1,jr.visible=!1,s.add(jr);const nd=[];for(let h=0;h<14;h++){const w=new lt(new Xr(.05,6,6),new Rn({color:16774554,transparent:!0,opacity:0}));w.position.set(-6+Math.random()*16,.6+Math.random()*1.6,-4+Math.random()*10),s.add(w),nd.push({m:w,base:w.position.clone(),phase:Math.random()*Math.PI*2,sp:.6+Math.random()*.8})}let cn=30,Ls=0,Is=!1,ca=!0,$r=0,hs=!0,Mi=0,Kr=0,id=!1,sd=!1;const ti=[],la=[],Zr=2,Jr=60;let ua=0,bc=0,Qr=0,rd=-1;const En={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0,egg:0,milk:0,wool:0,truffle:0},ci={wheat:0,carrot:0,berry:0,pumpkin:0,melon:0,egg:0,milk:0,wool:0,truffle:0,fish:0},Nm={wheat:6,carrot:14,berry:24,pumpkin:30,melon:35,egg:6,milk:14,wool:18,truffle:12,fish:8},Um={wheat:{name:"Trigo",icon:"🌾",key:"1"},carrot:{name:"Zanahoria",icon:"🥕",key:"2"},berry:{name:"Fresa",icon:"🍓",key:"3"},pumpkin:{name:"Calabaza",icon:"🎃",key:"4"},melon:{name:"Melón",icon:"🍈",key:"5"},egg:{name:"Huevo",icon:"🥚",key:"6"},milk:{name:"Leche",icon:"🥛",key:"7"},wool:{name:"Lana",icon:"🧶",key:"8"},truffle:{name:"Trufa",icon:"🍄",key:"9"},fish:{name:"Pescado",icon:"🐟",key:"0"}},Ql=()=>Object.keys(ci).reduce((h,w)=>h+ci[w],0),od=()=>Object.keys(ci).reduce((h,w)=>h+ci[w]*Nm[w],0),qt={state:"idle",t:0,x:13.2,z:8.4};let dn=1,fa=1,Mc=0,Ds=0,Li=0;const ni=24;let _n=10,wc=0,Ns=0,ha=0,Yt=0,da="",ds=null;const Gn={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0,sales:0},Re={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},ps={x:Re.x,z:Re.z},Ii=[],eo=[],Sc=[],eu=26,km=22,Fm=18,ad=26;let wi=null,pa=null;const zm=h=>{if(!pa)try{const w=h.createBuffer(1,Math.floor(h.sampleRate*2),h.sampleRate),A=w.getChannelData(0);for(let Le=0;Le<A.length;Le++)A[Le]=Math.random()*2-1;const G=h.createBufferSource();G.buffer=w,G.loop=!0;const te=h.createBiquadFilter();te.type="highpass",te.frequency.value=380;const Q=h.createBiquadFilter();Q.type="lowpass",Q.frequency.value=1900;const ye=h.createGain();ye.gain.value=0,G.connect(te).connect(Q).connect(ye).connect(h.destination),G.start(),pa={src:G,gain:ye}}catch{pa=null}},to=()=>{if(!wi)try{const h=window.AudioContext??window.webkitAudioContext;h&&(wi=new h)}catch{wi=null}return wi&&wi.state==="suspended"&&wi.resume().catch(()=>{}),wi&&zm(wi),wi},nn=(h,w=.12,A="sine",G=.07,te=0,Q=0)=>{const ye=wi;if(!ye)return;const Le=ye.currentTime+Q,Ue=ye.createOscillator(),Ve=ye.createGain();Ue.type=A,Ue.frequency.setValueAtTime(h,Le),te&&Ue.frequency.exponentialRampToValueAtTime(Math.max(30,h+te),Le+w),Ve.gain.setValueAtTime(1e-4,Le),Ve.gain.exponentialRampToValueAtTime(G,Le+.012),Ve.gain.exponentialRampToValueAtTime(1e-4,Le+w),Ue.connect(Ve).connect(ye.destination),Ue.start(Le),Ue.stop(Le+w+.03)},ms=(h=.12,w=.05,A=0)=>{const G=wi;if(!G)return;const te=G.currentTime+A,Q=Math.max(1,Math.floor(G.sampleRate*h)),ye=G.createBuffer(1,Q,G.sampleRate),Le=ye.getChannelData(0);for(let Pe=0;Pe<Q;Pe++)Le[Pe]=(Math.random()*2-1)*(1-Pe/Q);const Ue=G.createBufferSource();Ue.buffer=ye;const Ve=G.createGain();Ve.gain.value=w,Ue.connect(Ve).connect(G.destination),Ue.start(te)},At={plant:()=>{ms(.08,.05),nn(300,.1,"triangle",.08,160)},harvest:(h=!1)=>{nn(660,.09,"triangle",.07),nn(880,.09,"triangle",.07,0,.07),nn(h?1320:1100,.16,"triangle",.075,0,.14),h&&nn(1760,.22,"sine",.06,0,.24)},egg:()=>{nn(520,.08,"sine",.07,220)},milk:()=>{nn(300,.12,"triangle",.08,180),nn(520,.1,"triangle",.06,0,.09)},shear:()=>{ms(.14,.06),ms(.09,.045,.1),nn(620,.1,"triangle",.06,120,.16)},feed:()=>{ms(.07,.06),ms(.07,.05,.1),ms(.07,.055,.2),nn(700,.12,"sine",.05,0,.26)},water:()=>{ms(.16,.05),nn(620,.1,"sine",.05,260,.03),nn(880,.14,"sine",.04,320,.11)},cast:()=>{ms(.09,.04),nn(420,.12,"sine",.05,240)},bite:()=>{nn(880,.08,"triangle",.07),nn(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((h,w)=>nn(h,.14,"triangle",.07,0,w*.08))},pet:()=>{nn(720,.09,"sine",.05,180),nn(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((h,w)=>{nn(h,.22,"triangle",.08,0,w*.09),nn(h*2,.18,"sine",.03,0,w*.09)})},goal:()=>{[784,988,1175].forEach((h,w)=>nn(h,.16,"sine",.06,0,w*.07))},error:()=>{nn(180,.1,"square",.035,-40)},ready:()=>{nn(880,.08,"sine",.035)}},li={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},Om=(h,w)=>{const A=wi;if(!A||!pa)return;const G=hs&&A.state==="running"&&!document.hidden;if(pa.gain.gain.setTargetAtTime(G&&d?.075:0,A.currentTime,.45),!G||Is)return;const te=w>.38,Q=w<.22;if(li.bird-=h,li.bird<=0&&(li.bird=ut(2.4,6.8),te&&!d)){const ye=ut(2200,3300),Le=2+Math.floor(Math.random()*3);for(let Ue=0;Ue<Le;Ue++)nn(ye+ut(-180,260),ut(.05,.09),"sine",ut(.009,.018),ut(420,950),Ue*ut(.09,.15))}if(li.cricket-=h,li.cricket<=0&&(li.cricket=ut(1.1,3),Q&&!d)){const ye=ut(3900,4500),Le=3+Math.floor(Math.random()*3);for(let Ue=0;Ue<Le;Ue++)nn(ye,.032,"sine",.007,0,Ue*.075)}if(li.moo-=h,li.moo<=0&&(li.moo=ut(10,22),!d)){const ye=Sn.find(Le=>Le.kind==="cow"&&Math.hypot(Le.x-Re.x,Le.z-Re.z)<12);if(ye){const Le=Zt(1-Math.hypot(ye.x-Re.x,ye.z-Re.z)/14,.2,1)*.03;nn(150,.17,"triangle",Le,26),nn(134,.62,"triangle",Le*1.15,-50,.14)}}if(li.cluck-=h,li.cluck<=0&&(li.cluck=ut(4,9),!d)){const ye=Sn.find(Le=>Le.kind==="chicken"&&Math.hypot(Le.x-Re.x,Le.z-Re.z)<8);if(ye){const Le=Zt(1-Math.hypot(ye.x-Re.x,ye.z-Re.z)/10,.25,1)*.022;nn(780,.055,"triangle",Le,150),nn(650,.07,"triangle",Le,-50,.1),Math.random()<.6&&nn(730,.055,"triangle",Le,140,.24)}}if(li.wave-=h,li.wave<=0){li.wave=ut(2.6,5.4);const ye=Math.hypot(Re.x-13.8,Re.z-8.8);if(ye<10.5&&!d){const Le=Zt(1-ye/11.5,.2,1)*.03;ms(.9,Le),ms(.65,Le*.55,.32)}}};o("keydown",()=>{to()}),o("pointerdown",()=>{to()}),o("pointerdown",()=>{fe&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",h=>{fe&&document.pointerLockElement===t&&(Re.yaw-=h.movementX*.0032,Re.pitch=Zt(Re.pitch-h.movementY*.0026,-1.2,1.2))});const tu=()=>{ca&&(ca=!1,H.classList.add("hide"),to(),window.setTimeout(()=>{H.isConnected&&(H.style.display="none")},480))};q.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation(),tu()}),H.addEventListener("pointerdown",h=>{q.contains(h.target)||tu()}),o("keydown",h=>{ca&&(h.code==="Enter"||h.code==="Space"||h.code==="KeyE")&&(h.preventDefault(),tu())});let ma=!1;a.addEventListener("abort",()=>{ma=!0;try{wi?.close()}catch{}});const Ot=(h,w=1.9)=>{N.textContent=h,wc=w,N.style.opacity="1"},Qt=(h,w,A="#ffffff",G=20,te=1.1)=>{eo.length>34&&eo.shift().el.remove();const Q=document.createElement("div");Q.className="farm-float",Q.textContent=w,Q.style.color=A,Q.style.fontSize=G+"px",n.appendChild(Q),eo.push({el:Q,pos:h.clone(),life:te,max:te,vel:1.15})},Fn=(h,w,A=8,G=3)=>{for(let te=0;te<A;te++){let Q=Sc.find(Ue=>Ue.life<=0);if(!Q){if(Sc.length>=96)break;const Ue=new lt(y.box,me(w[0]));Ue.castShadow=!1,s.add(Ue),Q={mesh:Ue,v:new O,spin:new O,life:0,max:1},Sc.push(Q)}Q.mesh.visible=!0,Q.mesh.material=me(w[te%w.length]),Q.mesh.position.set(h.x+ut(-.15,.15),h.y+ut(-.1,.15),h.z+ut(-.15,.15));const ye=ut(0,es),Le=ut(.4,1)*G;Q.v.set(Math.cos(ye)*Le*.7,ut(.6,1.3)*G,Math.sin(ye)*Le*.7),Q.spin.set(ut(-8,8),ut(-8,8),ut(-8,8)),Q.max=Q.life=ut(.55,.95),Q.mesh.scale.setScalar(ut(.06,.11))}},nu=()=>dn===1?150:dn===2?320:0,no=[{text:"Planta tu primer cultivo",done:()=>Gn.planted>=1},{text:"Cosecha 3 cultivos",done:()=>Gn.harvests>=3},{text:"Vende una carga en la camioneta",done:()=>Gn.sales>=1},{text:"Recoge 3 productos de tus animales",done:()=>Gn.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>dn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>dn>=3}],cd=()=>{ha=1,z.innerHTML=Ns<no.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${no[Ns].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},ld=()=>{const h=Math.floor(f/1440)+1,w=Math.floor(f%1440),A=String(Math.floor(w/60)).padStart(2,"0"),G=String(w%60).padStart(2,"0"),te=d?"🌧️":w>=360&&w<1140?"🌤️":"🌙";v.textContent=`${te} Día ${h} · ${A}:${G}`},gs=()=>{P.innerHTML=`<span>🌾<b>${En.wheat}</b></span><span>🥕<b>${En.carrot}</b></span><span>🍓<b>${En.berry}</b></span><span>🎃<b>${En.pumpkin}</b></span><span>🍈<b>${En.melon}</b></span><span>🥚<b>${En.egg}</b></span><span>🥛<b>${En.milk}</b></span><span>🧶<b>${En.wool}</b></span><span>🍄<b>${En.truffle}</b></span><span>🐟<b>${En.fish}</b></span>`},Ec=()=>{he.forEach((h,w)=>{h.classList.toggle("sel",w===Ls),h.classList.toggle("off",cn<fr[w].cost)})},Tc=()=>{L.textContent=Is?"▶️":"⏸️",L.title=Is?"Reanudar (P)":"Pausar (P)",C.textContent=`⏩ ${Pa[$r]}x`,C.classList.toggle("off",Pa[$r]===1),R.textContent=hs?"🎵":"🔇",R.classList.toggle("off",!hs),R.title=hs?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",k.style.display=Is?"block":"none"},ud=h=>{Is!==h&&(Is=h,Tc())},fd=()=>{$r=($r+1)%Pa.length,Tc(),Ot(`Velocidad del tiempo: ${Pa[$r]}x ⏩`,1.2),At.ready()},hd=()=>{hs=!hs,Tc(),Ot(hs?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),hs&&to()},$n=()=>{(Kr>2||Kr<=0)&&(Kr=2)},Tr=h=>{cn+=h,Mc=1,h<0&&(Ds=.35),M.textContent=String(cn),Ec(),$n()},dd=()=>{Qe.group.visible=dn===1,ot.visible=dn===1,rt.visible=dn>=2,vt.visible=dn>=3;const h=dn>=3?re:B;ht.front.material=h,ht.back.material=h,g.textContent=dn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${dn}`},Bm=h=>{const w=fr[Ls];if(cn<w.cost){At.error(),Ds=.5,Ot(`Te faltan ${w.cost-cn} 🪙 para sembrar ${w.name.toLowerCase()}`);return}Tr(-w.cost),h.state="growing",h.watered=!1,h.waterDrop.visible=!1,h.crop=w,h.stage=0,h.t=0,as(h,0),Gn.planted++,Qt(new O(h.x,1,h.z),`${w.icon} ${w.name}`,"#fff8e8",15),Fn(new O(h.x,.3,h.z),[10119743,8146477,12552792],5,1.8),At.plant()},pd=h=>{const w=h.crop,A=Math.random()<.12,G=A?2:1;Gn.harvests++,En[w.id]+=G,gs(),A&&Gn.golden++,h.state="empty",h.t=0,h.watered=!1,h.waterDrop.visible=!1,h.glow.visible=!1,h.cropGroup&&(h.cropGroup.removeFromParent(),h.cropGroup=null),Qt(new O(h.x,1.25,h.z),A?`¡Dorada! +${G} ${w.icon}`:`+${G} ${w.icon}`,A?"#ffe36e":"#fff2b0",A?24:22),Qt(new O(h.x,.85,h.z),w.icon,"#ffffff",20,.9),Fn(new O(h.x,.7,h.z),A?[16767050,16774056,16756778]:[16767050,16773560,9425770],A?18:11,2.8),At.harvest(A),A?Ot("¡Cosecha dorada! Doble cosecha ✨ (véndela en la camioneta)"):Gn.harvests===1&&Ot("Lleva la cosecha a la camioneta para venderla 🚚",2.2),$n()},Hm=()=>{if(dn>=3){At.error();return}const h=nu();if(cn<h){At.error(),Ot(`Faltan ${h-cn} 🪙 para mejorar la casa`);return}Tr(-h),dn++,dd(),fa=0,At.upgrade(),Ot(dn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const w=new O(-6.2,2.6,-2.9);Fn(w,[16739179,16767050,6538685,16224179,9425770],28,5.6),Fn(new O(-7.8,4.6,-3),[16767050,16777215],14,4.6),Fn(new O(-4.6,4.6,-3),[16767050,16777215],14,4.6),Qt(new O(-6.2,4.8+dn*1.1,-4.6),`¡Nivel ${dn}!`,"#ffe36e",28,1.6)},Vm={chicken:25,sheep:45,cow:90,pig:60},Gm={chicken:"gallina",sheep:"oveja",cow:"vaca",pig:"cerdo"},Wm={chicken:"🐔",sheep:"🐑",cow:"🐄",pig:"🐷"},md=(h,w)=>{const A=Cs(w);if(!A.built){At.error(),Ot("Primero construye el corral",1.4);return}if(cc(w).length>=lc(w)){At.error(),Ot("Este corral est? lleno",1.6);return}const G=Vm[h];if(cn<G){At.error(),Ds=.5,Ot("Te faltan "+(G-cn)+" 🪙 para comprar "+Gm[h],1.6);return}Tr(-G);const te=Zt(A.gateX+ut(-1.2,1.2),A.x1+.9,A.x2-.9),Q=Zt((A.z1+A.z2)/2+ut(-.8,.8),A.z1+.9,A.z2-.9);Yl(h,te,Q,h==="chicken"?6:h==="cow"?18:h==="pig"?16:20,w,!1,1),Qt(new O(te,1.8,Q),Wm[h]+" ?Comprado!","#ffe36e",20),Fn(new O(te,.8,Q),[16767050,9425770,16777215],10,2.6),At.ready(),$n()},Xm=h=>{const w=Cs(h);if(!(!w||w.built)){if(cn<w.cost){At.error(),Ds=.5,Ot("Te faltan "+(w.cost-cn)+" 🪙 para construir el corral",1.6);return}Tr(-w.cost),w.built=!0,uc(),Fn(new O(w.gateX,1,w.z2),[16767050,13208162,9425770],18,3.2),Qt(new O(w.gateX,2,w.z2),"📦 ¡Corral listo!","#ffe36e",22),At.upgrade(),$n()}},qm=h=>{const w=bi.filter(ye=>ye.built);if(w.length<2){Ot("Construye otro corral para mover animales",1.6);return}const A=w.map(ye=>ye.id),G=A.indexOf(h.penId),te=A[(G+1)%A.length],Q=Cs(te);if(cc(te).length>=lc(te)){At.error(),Ot("Ese corral est? lleno",1.4);return}h.penId=te,h.x=Zt(Q.gateX+ut(-1,1),Q.x1+.9,Q.x2-.9),h.z=Zt((Q.z1+Q.z2)/2+ut(-.8,.8),Q.z1+.9,Q.z2-.9),h.tx=h.x,h.tz=h.z,h.hasTarget=!1,h.wait=.2,h.group.position.set(h.x,0,h.z),Qt(new O(h.x,1.6,h.z),"📦 Movido a "+Q.name,"#cfefff",18),At.plant(),$n()},gd=h=>{if(h.baby){At.error(),Ot("Aún es pequeño, deja que crezca 🍼",1.4);return}if(h.timer>0){At.error(),Ot("Aún no está listo, espera un poco",1.1);return}const w=new O(h.x,h.kind==="cow"?1.45:1.05,h.z);Gn.animalGoods++,h.kind==="cow"?(En.milk++,gs(),h.timer=km,Qt(new O(h.x,2.35,h.z),"+1 🥛","#fff2b8",21),Fn(w,[16777215,16774089,12576511],9,2.2),At.milk()):h.kind==="pig"?(En.truffle++,gs(),h.timer=Fm,Qt(new O(h.x,1.5,h.z),"+1 🍄","#ffd84a",21),Fn(w,[10119743,14266442,16033720],9,2.2),At.shear()):(En.wool++,gs(),h.timer=eu,Qt(new O(h.x,1.6,h.z),"+1 🧶","#fff2b8",21),Fn(w,[16777215,16249315,15721161],11,2.2),At.shear()),Qt(new O(h.x,h.kind==="cow"?2.4:2,h.z),"❤️","#ff6b81",19),$n()},xd=()=>{if(Li>0){At.error(),Ot(`El comedero estará listo en ${Math.ceil(Li)} s`);return}Li=ad,$n(),Er.visible=!1,At.feed(),Ot("¡A comer! 🐔🐑🐄",1.6);for(const h of Sn)h.eat=4.8,h.wait=0,h.hasTarget=!1,h.kind==="chicken"?h.timer=Math.max(.8,h.timer-5):h.kind==="cow"?h.timer=Math.max(0,h.timer-9):h.timer=Math.max(0,h.timer-10),Qt(new O(h.x,h.kind==="cow"?1.9:h.kind==="sheep"?1.45:h.kind==="pig"?1.25:.95,h.z),"❤️","#ff6b81",h.kind==="chicken"?14:19,1.2);Fn(new O(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8);for(const h of bi)if(h.built)for(const w of["chicken","sheep","cow","pig"]){const A=Sn.filter(G=>G.penId===h.id&&G.kind===w&&!G.baby&&G.breedCd<=0);A.length>=2&&cc(h.id).length<lc(h.id)&&(A[0].breedCd=120,A[1].breedCd=120,Pm(w,h.id))}},vd=(h,w,A)=>{const G=new et;G.position.set(h,.1,w),G.scale.setScalar(.01),s.add(G),_(G,y.sph,I(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const te=new lt(y.ring,new Rn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));te.rotation.x=-Math.PI/2,te.position.y=.02,te.scale.setScalar(.28),G.add(te),Ii.push({group:G,x:h,z:w,age:A})},Ym=h=>{const w=Zt(h.x+Math.sin(h.yaw)*.42,7.05,11.9),A=Zt(h.z+Math.cos(h.yaw)*.42,-2.7,3.35);vd(w,A,0),At.egg(),$n()},yd=h=>h.watered||h.state!=="growing"?!1:_n<=0&&!d?(At.error(),Ot("No tienes agua. Recógela en el barril o en el estanque 💧",1.8),!1):(d||(_n=Math.max(0,_n-1)),h.watered=!0,h.waterDrop.visible=!0,h.t=Math.min(h.crop.grow,h.t+h.crop.grow*.3),$n(),Qt(new O(h.x,1,h.z),d?"🌧️ ¡Regada!":"💧 ¡Regada!","#8fd3ff",16),Fn(new O(h.x,.45,h.z),[9425919,12576511,16777215],8,2),At.water(),!0),_d=(h=ni)=>{if(_n>=ni)return Ot("El agua ya está llena 💧",1.2),!1;const w=_n;return _n=Zt(_n+h,0,ni),Qt(new O(Re.x,1.6,Re.z),`+${Math.round(_n-w)} 💧`,"#8fd3ff",18),At.water(),$n(),!0},jm=()=>{const h=Re.x-13.8,w=Re.z-8.8,A=Math.hypot(h,w)||1;qt.state="cast",qt.t=ut(1.3,2.9),qt.x=13.8+h/A*1,qt.z=8.8+w/A*.72,Te.position.set(qt.x,.07,qt.z),Te.visible=!0,je.position.set(qt.x,.045,qt.z),je.visible=!0,At.cast(),Ot("🎣 Lanzas el anzuelo… espera a que pique",1.8)},$m=()=>{const h=AM();qt.state="idle",qt.t=0,Te.visible=!1,je.visible=!1,Gn.fish++,En.fish++,gs(),Qt(new O(Re.x,1.8,Re.z),`${h.icon} +1`,"#ffe36e",23),Qt(new O(Re.x,1.35,Re.z),`${h.name}`,"#ffffff",16,1.3),Fn(new O(Re.x,1,Re.z),h.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],h.id==="dorado"?20:12,3),At.catch(),Ot(h.id==="dorado"?"✨ ¡Pez dorado! (vende en la camioneta)":`¡Has pescado ${h.name.toLowerCase()}! (vende en la camioneta)`,2.2),$n()},Km=()=>{Pt.happy=2.2,Gn.pets++,Qt(new O(Pt.x,1.05,Pt.z),"❤️","#ff6b81",24),Qt(new O(Pt.x,1.35,Pt.z),"¡Guau!","#fff8e8",15,1.1),Fn(new O(Pt.x,.7,Pt.z),[16748453,16765404,16777215],9,2.3),At.pet(),$n()},sn=(h,w,A=-1/0,G=1/0)=>typeof h=="number"&&Number.isFinite(h)?Zt(h,A,G):w,Ac=()=>{if(!(id||ma||!n.isConnected))try{localStorage.setItem(Zu,JSON.stringify({v:1,savedAt:Date.now(),coins:cn,selected:Ls,houseLevel:dn,feedT:Li,goalIndex:Ns,worldMinutes:f,isRaining:d,rainTimer:ua,rainDuration:bc,rainCheckTimer:Qr,ambientOn:hs,waterStored:_n,pantry:{...En},truckCargo:{...ci},stats:{...Gn},player:[Re.x,Re.z,Re.yaw],homeItems:{...We},pens:bi.map(h=>({id:h.id,built:h.built})),workers:ti.map(h=>({x:+h.x.toFixed(2),z:+h.z.toFixed(2)})),plots:kn.map(h=>[h.state,h.crop.id,Math.round(h.t*100)/100,h.watered?1:0]),animals:Sn.map(h=>({kind:h.kind,x:+h.x.toFixed(2),z:+h.z.toFixed(2),timer:Math.round(Math.max(0,h.timer)*10)/10,penId:h.penId,baby:h.baby?1:0,grow:+h.grow.toFixed(3),breedCd:Math.round(Math.max(0,h.breedCd)*10)/10})),eggs:Ii.map(h=>[h.x,h.z,h.age])}))}catch{}},Zm=()=>{let h;try{const w=localStorage.getItem(Zu);if(!w)return!1;const A=JSON.parse(w);if(!A||typeof A!="object")return!1;h=A}catch{return!1}if(!h||h.v!==1)return!1;try{cn=Math.round(sn(h.coins,30,0,1e9)),Ls=Math.round(sn(h.selected,0,0,fr.length-1)),dn=Math.round(sn(h.houseLevel,1,1,3)),Ns=Math.round(sn(h.goalIndex,0,0,no.length)),Li=sn(h.feedT,0,0,ad),_n=sn(h.waterStored,10,0,ni),f=sn(h.worldMinutes,540,0,1e9),d=h.isRaining===!0,ua=sn(h.rainTimer,0,0,7200),bc=sn(h.rainDuration,0,0,7200),Qr=sn(h.rainCheckTimer,10,0,10),hs=h.ambientOn!==!1;const w=Array.isArray(h.pens)?h.pens:[];for(const Pe of w){if(!Pe||typeof Pe!="object")continue;const ne=Pe,Se=bi.find(Ke=>Ke.id===Math.round(sn(ne.id,-1)));Se&&Se.id!==0&&(Se.built=ne.built===!0)}const A=h.homeItems;if(A&&typeof A=="object"){const Pe=A;for(const ne of Object.keys(We))We[ne]=Pe[ne]===!0}const G=h.pantry;if(G&&typeof G=="object"){const Pe=G;for(const ne of Object.keys(En))En[ne]=Math.round(sn(Pe[ne],0,0,1e9))}const te=h.truckCargo;if(te&&typeof te=="object"){const Pe=te;for(const ne of Object.keys(ci))ci[ne]=Math.round(sn(Pe[ne],0,0,999))}const Q=h.stats;if(Q&&typeof Q=="object"){const Pe=Q;for(const ne of Object.keys(Gn))Gn[ne]=Math.round(sn(Pe[ne],0,0,1e9))}if(Array.isArray(h.player)){const Pe=sn(h.player[0],Re.x,-16,16),ne=sn(h.player[1],Re.z,-12,12);$(Pe,ne)||(Re.x=Pe,Re.z=ne,Re.yaw=sn(h.player[2],Re.yaw),ps.x=Re.x,ps.z=Re.z)}const ye=Array.isArray(h.plots)?h.plots:[];for(let Pe=0;Pe<kn.length&&Pe<ye.length;Pe++){const ne=kn[Pe],Se=ye[Pe];if(!Array.isArray(Se))continue;const Ke=Se[0]==="growing"||Se[0]==="ready"?Se[0]:"empty",nt=fr.find(it=>it.id===Se[1]);if(Ke==="empty"||!nt)continue;ne.crop=nt,ne.state=Ke,ne.watered=Se[3]===1||Se[3]===!0,ne.t=sn(Se[2],0,0,nt.grow*6);const mt=nt.grow*(ne.watered?.5:1);ne.stage=Ke==="ready"||ne.t>=mt?2:ne.t>=mt*.45?1:0,as(ne,ne.stage),ne.glow.visible=Ke==="ready",ne.waterDrop.visible=ne.watered&&Ke==="growing"}const Le=Array.isArray(h.animals)?h.animals:[];if(Le.length>0&&typeof Le[0]=="object"&&Le[0]!==null&&"kind"in Le[0]){for(const Pe of Sn)Pe.group.removeFromParent(),Pe.bubble&&Pe.bubble.remove();Sn.length=0;for(const Pe of Le.slice(0,30)){if(!Pe||typeof Pe!="object")continue;const ne=Pe,Se=ne.kind==="sheep"||ne.kind==="cow"||ne.kind==="pig"?ne.kind:"chicken",Ke=Math.round(sn(ne.penId,0,0,2)),nt=sn(ne.x,9,-12,12),mt=sn(ne.z,0,-10,10),it=sn(ne.timer,10,0,600),gt=ne.baby===1||ne.baby===!0,Lt=sn(ne.grow,gt?.2:1,0,1),pt=sn(ne.breedCd,30,0,999),Vt=Yl(Se,nt,mt,it,Ke,gt,Lt);Vt&&(Vt.breedCd=pt)}}else Sn.forEach((Pe,ne)=>{Pe.timer=sn(Le[ne],Pe.timer,0,600)});const Ue=Array.isArray(h.eggs)?h.eggs:[];for(const Pe of Ue.slice(0,8))Array.isArray(Pe)&&vd(sn(Pe[0],9,7.05,11.9),sn(Pe[1],.5,-2.7,3.35),sn(Pe[2],0,0,60));const Ve=Array.isArray(h.workers)?h.workers:[];for(const Pe of Ve.slice(0,Zr)){if(!Pe||typeof Pe!="object")continue;const ne=Pe;let Se=sn(ne.x,-8.8,-13,13),Ke=sn(ne.z,-3.2,-10,10);$(Se,Ke)&&(Se=-8.2,Ke=-2.6),ti.push({x:Se,z:Ke,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ut(.3,1.2),tx:-7.8,tz:-2.4,cd:0})}return Ks(),!0}catch{return!1}},iu=[{key:"bed",label:"Cama de paja",icon:"🛏️",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"🪑",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"🧶",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"Lámpara",icon:"🪔",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"🍳",cost:120,level:3,x:-2.2,z:1.3}],Jm=()=>{let h=null;const w=Ve=>{(!h||Ve.score<h.score)&&(h=Ve)};if(fe){const Ve=Math.hypot(Re.x-60,Re.z-62.15);Ve<1.2&&w({kind:"exit",plot:null,animal:null,score:Ve/1.2});const Pe=Math.hypot(Re.x-(60+2.1),Re.z-(60-1.8));Pe<1.2&&w({kind:"workbench",plot:null,animal:null,score:Pe/1.2+.05});for(const ne of iu){if(We[ne.key])continue;const Se=Math.hypot(Re.x-(60+ne.x),Re.z-(60+ne.z));Se<1.1&&w({kind:"homeitem",plot:null,animal:null,score:Se/1.1+.1,item:ne.key})}return h}for(const Ve of kn){const Pe=Math.max(Math.abs(Re.x-Ve.x)-.675,0),ne=Math.max(Math.abs(Re.z-Ve.z)-.675,0),Se=Math.hypot(Pe,ne);Se<.55&&w({kind:"plot",plot:Ve,animal:null,score:Se/.55+.2})}const A=Math.hypot(Re.x+6.2,Re.z+3.05);A<1.35&&w({kind:"door",plot:null,animal:null,score:A/1.35+.1});const G=Math.hypot(Re.x-7.75,Re.z-2.65);G<1.45&&w({kind:"trough",plot:null,animal:null,score:G/1.45+.15});const te=Math.hypot(Re.x- -2.6,Re.z- -5.5);te<1.4&&w({kind:"barrel",plot:null,animal:null,score:te/1.4+.1});const Q=Math.hypot(Re.x-13.8,Re.z-8.8);if(qt.state!=="idle"&&Q<3.6)return{kind:"pond",plot:null,animal:null,score:0};Q<3.05&&w({kind:"pond",plot:null,animal:null,score:Q/3.05*.5+.2});const ye=Math.hypot(Re.x-Pt.x,Re.z-Pt.z);ye<1.45&&w({kind:"dog",plot:null,animal:null,score:ye/1.45+.12});const Le=Math.hypot(Re.x- -10.6,Re.z- -3.8);Le<1.4&&w({kind:"hire",plot:null,animal:null,score:Le/1.4+.1});const Ue=Math.hypot(Re.x- -11.6,Re.z- -.5);Ue<1.8&&w({kind:"truck",plot:null,animal:null,score:Ue/1.8+.1});for(const Ve of bi){const Pe=Math.hypot(Re.x-Ve.gateX,Re.z-(Ve.z2+.4));Pe<1.5&&(Ve.built?w({kind:"buy",plot:null,animal:null,score:Pe/1.5+.12,penId:Ve.id,buyKind:"chicken"}):w({kind:"pen",plot:null,animal:null,score:Pe/1.5+.1,penId:Ve.id}))}for(const Ve of Sn){const Pe=Ve.kind==="cow"?1.5:Ve.kind==="chicken"?.85:1.05,ne=Math.hypot(Re.x-Ve.x,Re.z-Ve.z);ne<Pe&&w({kind:Ve.kind,plot:null,animal:Ve,score:ne/Pe+.15})}return h},Qm=()=>{fe=!0,ke.visible=!0,Re.x=60,Re.z=60+1.4,Re.yaw=Math.PI,Re.pitch=0,Pi(),Ot("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},eg=()=>{fe=!1,ke.visible=!1,Re.x=-6.2,Re.z=-2.2,Re.yaw=Math.PI,ps.x=Re.x,ps.z=Re.z,Ot("🌿 De vuelta a la granja",1.2)},tg=h=>{const w=iu.find(A=>A.key===h);if(!(!w||We[h])){if(dn<w.level){At.error(),Ot(`Necesitas casa nivel ${w.level} para construir esto`,1.8);return}if(cn<w.cost){At.error(),Ds=.5,Ot(`Te faltan ${w.cost-cn} 🪙 para ${w.label.toLowerCase()}`,1.6);return}Tr(-w.cost),We[h]=!0,Pi(),Fn(new O(60+w.x,1,60+w.z),[16767050,16774056,9425770,16224179],16,3),Qt(new O(60+w.x,1.5,60+w.z),`${w.icon} ¡Listo!`,"#ffe36e",22),At.upgrade(),$n()}},ng=()=>{const h=ds;if(h)if((h.kind!=="pond"||qt.state==="idle")&&(Re.act=1),h.kind==="plot"&&h.plot)h.plot.state==="empty"?Bm(h.plot):h.plot.state==="ready"?pd(h.plot):h.plot.watered?Ot("Esta parcela ya está regada 💧",1.2):yd(h.plot);else if(h.kind==="door")Qm();else if(h.kind==="exit")eg();else if(h.kind==="workbench")Hm();else if(h.kind==="homeitem"&&h.item)tg(h.item);else if(h.animal){const w=h.animal;!w.baby&&w.kind!=="chicken"&&w.timer<=0?gd(w):qm(w)}else if(h.kind==="trough")xd();else if(h.kind==="dog")Km();else if(h.kind==="hire")Sr();else if(h.kind==="pen"&&h.penId!=null)Xm(h.penId);else if(h.kind==="buy"&&h.penId!=null)md("chicken",h.penId);else if(h.kind==="truck"){const w=Ql(),A=od();if(w<=0){At.error(),Ot("Carga la camioneta con 1-5 y luego pulsa E para vender",1.8);return}Tr(A);for(const G of Object.keys(ci))ci[G]=0;Vl(),Gn.sales=(Gn.sales||0)+1,Qt(new O(-12.4,2,-.5),`+${A} 🪙`,"#ffd84a",24),Fn(new O(-12.4,1,-.5),[16767050,16773560,9425770],14,3),At.ready(),Ot(`¡Venta enviada! +${A} 🪙 🚚`,2),$n()}else h.kind==="barrel"?_n>=ni?Ot("El pozo ya está lleno 💧",1.2):_d(8):h.kind==="pond"&&(qt.state==="bite"?$m():qt.state==="cast"?Ot("Aún no pica… espera un poco 🎣",1.2):_n<ni?_d(ni-_n):jm())},su=[];for(let h=0;h<12;h++){const w=new Xn({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),A=new lt(y.puff,w);A.visible=!1,A.castShadow=!1,s.add(A),su.push({m:A,mt:w,v:new O,life:0,max:1})}let ru=0;sd=Zm(),dd(),uc(),Vl(),M.textContent=String(cn),Ec(),cd(),ld(),gs(),Tc(),sd&&(Ot("💾 Partida recuperada",2.2),ha=0),o("pagehide",()=>Ac()),o("beforeunload",()=>Ac()),document.addEventListener("visibilitychange",()=>{document.hidden&&Ac()},{signal:a});const ou=new O,Qn=new O,ig=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let bd=1,Md=1;const au=(h,w,A)=>(ou.set(h,w,A).project(e),{x:(ou.x*.5+.5)*bd,y:(1-(ou.y*.5+.5))*Md}),ga=(h,w,A,G,te)=>{if(!h)return;if(!te){h.style.display!=="none"&&(h.style.display="none");return}const Q=au(w,A,G);h.style.display="block",h.style.transform=`translate(-50%,-100%) translate(${Q.x.toFixed(1)}px,${(Q.y+Math.sin(Yt*4+w)*4).toFixed(1)}px)`},Rc=(h,w,A)=>ti.some((G,te)=>te!==A&&G.task===h&&G.target===w),sg=h=>{Ks();for(let w=0;w<ti.length;w++){const A=ti[w],G=la[w];A.cd=Math.max(0,A.cd-h);const te=()=>{for(let ne=0;ne<10;ne++){const Se=-10.4+ut(-2.2,2.2),Ke=-3.2+ut(-1.8,2.2);if(!$(Se,Ke)){A.tx=Se,A.tz=Ke;return}}A.tx=-9.2,A.tz=-2.4};if(A.task==="idle"&&(A.wait-=h,A.wait<=0&&A.cd<=0)){let ne=!1;for(let Se=0;Se<kn.length;Se++)if(kn[Se].state==="ready"&&!Rc("harvest",Se,w)){A.task="harvest",A.target=Se,ne=!0;break}if(!ne){for(let Se=0;Se<Ii.length;Se++)if(!Rc("egg",Se,w)){A.task="egg",A.target=Se,ne=!0;break}}if(!ne)for(let Se=0;Se<Sn.length;Se++){const Ke=Sn[Se];if(Ke.kind!=="chicken"&&!Ke.baby&&Ke.timer<=0&&!Rc("animal",Se,w)){A.task="animal",A.target=Se,ne=!0;break}}if(!ne&&(_n>0||d))for(let Se=0;Se<kn.length;Se++){const Ke=kn[Se];if(Ke.state==="growing"&&!Ke.watered&&!Rc("water",Se,w)){A.task="water",A.target=Se,ne=!0;break}}ne||(te(),A.wait=ut(1.2,2.4),A.cd=.6)}let Q=A.tx,ye=A.tz,Le=.35,Ue=!1,Ve=!1;const Pe=bi.find(ne=>ne.built&&ne.id!==0&&A.x>=ne.x1+.2&&A.x<=ne.x2-.2&&A.z>=ne.z1+.2&&A.z<=ne.z2-.2);if(Pe){let ne=A.task==="idle";if(!ne){if(A.task==="harvest"||A.task==="water"){const Se=kn[A.target];Se&&(ne=!(Se.x>=Pe.x1&&Se.x<=Pe.x2&&Se.z>=Pe.z1&&Se.z<=Pe.z2))}else if(A.task==="animal"){const Se=Sn[A.target];Se&&(ne=Se.penId!==Pe.id)}else if(A.task==="egg"){const Se=Ii[A.target];Se&&(ne=!(Se.x>=Pe.x1&&Se.x<=Pe.x2&&Se.z>=Pe.z1&&Se.z<=Pe.z2))}}if(ne){const Se=Pe.gateX,Ke=Pe.z2+1.1,nt=Pe.z2-.75,mt=Math.abs(A.x-Se)<.95&&A.z>nt-.2;Q=Se,ye=mt?Ke:nt,Le=.28,Ve=!0}}if(!Ve){if(A.task==="harvest"||A.task==="water"){const ne=kn[A.target];!ne||A.task==="harvest"&&ne.state!=="ready"||A.task==="water"&&!(ne.state==="growing"&&!ne.watered)?(A.task="idle",A.wait=.2):(Q=ne.x,ye=ne.z+.55,Le=.55,Ue=Math.hypot(A.x-Q,A.z-ye)<Le)}else if(A.task==="animal"){const ne=Sn[A.target];if(!ne||ne.kind==="chicken"||ne.baby||ne.timer>0)A.task="idle",A.wait=.2;else{const Se=Cs(ne.penId),Ke=ne.x,nt=ne.z+(ne.kind==="cow"?.9:.7);if(A.x>=Se.x1+.2&&A.x<=Se.x2-.2&&A.z>=Se.z1+.2&&A.z<=Se.z2-.2)Q=Ke,ye=nt,Le=.85,Ue=Math.hypot(A.x-Ke,A.z-nt)<.95;else{const it=Se.gateX,gt=Se.z2+1,Lt=Se.z2-.85,pt=Math.abs(A.x-it)<1&&Math.abs(A.z-gt)<1.1,Vt=Math.abs(A.x-it)<.95&&A.z<gt&&A.z>Lt-.3;Q=it,ye=pt||Vt?Lt:gt,Le=.28,Ue=!1}}}else if(A.task==="egg"){const ne=Ii[A.target];if(!ne)A.task="idle",A.wait=.2;else{const Se=bi.find(Ke=>ne.x>=Ke.x1&&ne.x<=Ke.x2&&ne.z>=Ke.z1&&ne.z<=Ke.z2)??null;if(Se)if(A.x>=Se.x1+.2&&A.x<=Se.x2-.2&&A.z>=Se.z1+.2&&A.z<=Se.z2-.2)Q=ne.x,ye=ne.z,Le=.6,Ue=Math.hypot(A.x-ne.x,A.z-ne.z)<.7;else{const nt=Se.gateX,mt=Se.z2+1,it=Se.z2-.85,gt=Math.abs(A.x-nt)<1&&Math.abs(A.z-mt)<1.1,Lt=Math.abs(A.x-nt)<.95&&A.z<mt&&A.z>it-.3;Q=nt,ye=gt||Lt?it:mt,Le=.28,Ue=!1}else Q=ne.x,ye=ne.z,Le=.6,Ue=Math.hypot(A.x-Q,A.z-ye)<Le}}}if(Ue){if(A.move=xs(A.move,0,10,h),A.workT+=h,A.workT>.45){if(A.task==="harvest"){const ne=kn[A.target];ne&&ne.state==="ready"&&(pd(ne),Qt(new O(ne.x,1.8,ne.z),"✅","#fff2b8",16,.9))}else if(A.task==="water"){const ne=kn[A.target];ne&&ne.state==="growing"&&!ne.watered&&yd(ne)&&Qt(new O(ne.x,1.8,ne.z),"💧","#cfefff",16,.9)}else if(A.task==="animal"){const ne=Sn[A.target];ne&&ne.kind!=="chicken"&&!ne.baby&&ne.timer<=0&&(gd(ne),Qt(new O(ne.x,2.2,ne.z),"✅","#fff2b8",16,.9))}else if(A.task==="egg"){const ne=Ii[A.target];if(ne){En.egg++,Gn.animalGoods++,gs(),Qt(new O(ne.x,.95,ne.z),"+1 🥚","#fff2b8",18),Fn(new O(ne.x,.35,ne.z),[16767050,16774872,16769902],7,2.2),At.egg(),ne.group.removeFromParent();const Se=A.target;Ii.splice(Se,1);for(const Ke of ti)Ke.task==="egg"&&(Ke.target===Se?(Ke.task="idle",Ke.target=-1):Ke.target>Se&&Ke.target--)}}A.task="idle",A.target=-1,A.workT=0,A.wait=ut(.4,1),A.cd=.4}}else{A.workT=0;const ne=Q-A.x,Se=ye-A.z,Ke=Math.hypot(ne,Se);if(Ke>Le){const mt=A.x,it=A.z,gt=Math.min(Ke-Le*.5,2.4*h),Lt=A.x+ne/Ke*gt,pt=A.z+Se/Ke*gt;let Vt=!1,Tn=!1;if($(Lt,A.z)||(A.x=Lt,Vt=!0),$(A.x,pt)||(A.z=pt,Tn=!0),!Vt&&!Tn){const Di=-Se/Ke*gt,F=ne/Ke*gt,Ge=Math.random()<.5?1:-1;$(A.x+Di*Ge,A.z+F*Ge)?$(A.x-Di*Ge,A.z-F*Ge)?(A.task="idle",A.target=-1,A.wait=.8,A.cd=1,te()):(A.x-=Di*Ge,A.z-=F*Ge,Vt=!0):(A.x+=Di*Ge,A.z+=F*Ge,Vt=!0)}const Nt=Math.hypot(A.x-mt,A.z-it);A.move=xs(A.move,Nt>5e-4?1:0,10,h),A.phase+=Nt*3.4,Nt>1e-4&&(A.yaw=So(A.yaw,Math.atan2(A.x-mt,A.z-it),1-Math.exp(-10*h)))}else A.move=xs(A.move,0,10,h),A.task==="idle"&&(A.wait-=h*.5)}if(G){G.group.visible=!fe,G.group.position.set(A.x,0,A.z),G.group.rotation.y=A.yaw;const ne=Math.sin(A.phase)*.6*A.move;G.legs[0].rotation.x=ne,G.legs[1].rotation.x=-ne,G.arms[0].rotation.x=-ne*.8,G.arms[1].rotation.x=ne*.8,G.head.rotation.y=Math.sin(Yt*.9+w)*.15*(1-A.move),G.group.position.y=Math.abs(Math.sin(A.phase))*.04*A.move}}};function rg(h){const w=Zt(h,0,.05);!ca&&r.has("KeyP")&&ud(!Is),r.has("KeyT")&&fd(),r.has("KeyM")&&hd();const A=Is||ca,G=A?0:w*Pa[$r];Yt+=G,f+=G*1.5,Math.floor(f)!==rd&&(rd=Math.floor(f),ld());const te=.5-.5*Math.cos(f%1440/1440*es),Q=fe;ce.intensity=Q?.25:(1.55+.95*te)*(1-.38*Mi),xe.intensity=Q?1.15:(.85+.45*te)*(1-.22*Mi),Ne.intensity=Q?.15:(.25+.25*te)*(1-.2*Mi);const ye=Zt(1-te*1.15,0,.55);Q?(s.background=new xt(15984328),s.fog=null,xe.color.setHSL(.1,.25,.95),xe.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof br||(s.fog=new br(14676991,28,78)),s.fog.color.setHSL(.58,.35,Zt(.9-ye*.55-Mi*.12,.18,.92)),s.fog.near=26-Mi*6,s.fog.far=78-Mi*18,s.background=V,xe.color.setHSL(.58,.25,Zt(.92-ye*.45,.25,.95)),xe.groundColor.setHSL(.28,.28,Zt(.45-ye*.2,.12,.5))),se.opacity=Q?0:1-Mi*.35,se.transparent=!0,se.emissiveIntensity=.15+te*.25,se.color.setHSL(0,0,Zt(1-ye*.35,.55,1)),jr.visible=!Q&&Mi>.01;const Le=.1;ua-=G;const Ue=10;if(Qr=Qr-G,Qr<=0&&(Qr=Ue,!d&&Math.random()<Le*(Ue/60))){d=!0,bc=ut(120,600),ua=bc;for(const it of kn)it.state==="growing"&&!it.watered&&(it.watered=!0,it.waterDrop.visible=!0);Ot("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos y el barril se llena",2.6)}if(d&&ua<=0&&(d=!1,Ot("🌤️ Vuelve a salir el sol",1.8)),Mi=xs(Mi,d?1:0,2.2,w),jr.visible=!fe&&Mi>.01,ge.intensity=fe?1.4:0,Mi>.01&&G>0){const it=15*G;for(let gt=0;gt<Zl;gt++){let Lt=fs[gt*6+1]-it;Lt<0&&(Lt+=Qh),fs[gt*6+1]=Lt,fs[gt*6+4]=Lt-.45}Jl.needsUpdate=!0}jr.visible&&(td.opacity=.46*Mi);const Ve=Zt((ye-.18)/.35,0,1)*(fe?0:1);for(const it of nd){it.phase+=w*it.sp,it.m.position.x=it.base.x+Math.sin(it.phase)*.6,it.m.position.z=it.base.z+Math.cos(it.phase*.8)*.6,it.m.position.y=it.base.y+Math.sin(it.phase*1.6)*.25;const gt=it.m.material;gt.opacity=Ve*(.35+.65*(.5+.5*Math.sin(it.phase*2.3))),it.m.visible=gt.opacity>.02}d&&(_n=Zt(_n+G*.8,0,ni));const Pe=Zt(_n/ni,0,1),ne=Math.max(.02,Pe);kh.scale.set(1,ne,1),kh.position.y=.2+.5*ne/2,Fh.scale.y=Math.max(.05,Pe*11),Fh.position.y=.4+.06*Math.max(.05,Pe*11)/2,Om(w,te),Kr-=w,Kr<=0&&(Ac(),Kr=20);const Se=ig();bd=Se.w,Md=Se.h,ae.textContent=`💧 Agua: ${Math.floor(_n)}/${ni}`,ae.style.display=fe?"none":"block";const Ke=e.aspect||1,nt=fe?45:40;if(e.fov!==nt&&(e.fov=nt,e.near=.1,e.far=fe?40:160,e.updateProjectionMatrix()),fe){const Lt=Math.cos(Re.pitch);e.position.set(Re.x,1.62,Re.z),e.lookAt(Re.x+Math.sin(Re.yaw)*Lt*2.2,1.62+Math.sin(Re.pitch)*2.2,Re.z+Math.cos(Re.yaw)*Lt*2.2)}else{const it=Zt(13.6/(Math.tan(oi.degToRad(nt/2))*Ke),22,40),gt=oi.degToRad(50),Lt=Zt(Re.x,-10.5,12.5),pt=Zt(Re.z,-7.5,7.5);ps.x=xs(ps.x,Lt,4.5,w),ps.z=xs(ps.z,pt,4.5,w);const Vt=ps.x,Tn=ps.z;e.position.set(Vt,.6+Math.sin(gt)*it,Tn+Math.cos(gt)*it),e.lookAt(Vt,.6,Tn)}e.updateMatrixWorld();const mt=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:r.has("Digit6")?5:r.has("Digit7")?6:r.has("Digit8")?7:r.has("Digit9")?8:r.has("Digit0")?9:-1;if(mt>=0)if(!fe&&ds&&ds.kind==="buy"&&ds.penId!=null&&mt<=3){const gt=["chicken","sheep","cow","pig"][mt];md(gt,ds.penId)}else if(!fe&&ds&&ds.kind==="truck"){const Lt=["wheat","carrot","berry","pumpkin","melon","egg","milk","wool","truffle","fish"][mt],pt=Um[Lt];En[Lt]>0?(En[Lt]--,ci[Lt]++,gs(),Vl(),At.plant(),Qt(new O(-12.4,1.2,-.5),`${pt.icon} cargado`,"#ffe36e",16,.8)):(At.error(),Ot(`No tienes ${pt.name.toLowerCase()} en la despensa`,1.2))}else mt<=4&&mt!==Ls&&(Ls=mt,Ec());if(A){j.style.display="none",da="";for(const it of kn)it.frame.visible=!1;ds=null}else{let it=0;if(fe){let F=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);let Ge=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(Ge+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Ge-=1),Re.yaw+=F*G*2.6,Ge!==0){const Rt=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*Ge,pn=Re.x,Wn=Re.z,Ki=Re.x+Math.sin(Re.yaw)*Rt*G;$(Ki,Re.z)||(Re.x=Ki);const Us=Re.z+Math.cos(Re.yaw)*Rt*G;$(Re.x,Us)||(Re.z=Us),it=Math.hypot(Re.x-pn,Re.z-Wn)}}else{let F=0,Ge=0;(i.has("KeyW")||i.has("ArrowUp"))&&(Ge-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Ge+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);const Rt=Math.hypot(F,Ge);if(Rt>0){F/=Rt,Ge/=Rt;const pn=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,Wn=Re.x,Ki=Re.z,Us=Re.x+F*pn*G;$(Us,Re.z)||(Re.x=Us);const vi=Re.z+Ge*pn*G;$(Re.x,vi)||(Re.z=vi),it=Math.hypot(Re.x-Wn,Re.z-Ki),Re.yaw=So(Re.yaw,Math.atan2(F,Ge),1-Math.exp(-14*G))}}Re.phase+=it*3.2,Re.move=xs(Re.move,it>1e-4?1:0,12,G),Re.act=Math.max(0,Re.act-G*3.2),Ps.position.set(Re.x,0,Re.z),Ps.rotation.y=Re.yaw,Ps.visible=!fe;const gt=Math.sin(Re.phase)*.7*Re.move;if(xc[0].rotation.x=gt,xc[1].rotation.x=-gt,aa[0].rotation.x=-gt*.85,aa[1].rotation.x=gt*.85,aa[0].rotation.z=.14+Math.sin(Yt*1.8)*.025,aa[1].rotation.z=-.14-Math.sin(Yt*1.8)*.025,ls.position.y=Math.abs(Math.sin(Re.phase))*.055*Re.move+Math.sin(Yt*2)*.006,ls.rotation.x=Re.move*.06,us.rotation.y=Math.sin(Yt*.8)*.08*(1-Re.move),tr){const F=Re.move;if(Kl){const Ge=Kl,Rt=Math.sin(Re.phase),pn=Re.act>0?Math.sin(Zt(1-Re.act,0,1)*Math.PI):0;Ge.hips.position.y=-.44+Math.abs(Rt)*.045*F+Math.sin(Yt*2.2)*.006,Ge.hips.rotation.x=F*.08+pn*.2,Ge.hips.rotation.z=Rt*.04*F,Ge.legL.rotation.x=Rt*.72*F,Ge.legR.rotation.x=-Rt*.72*F,Ge.armL.rotation.x=-Rt*.62*F+Math.sin(Yt*1.7)*.05*(1-F)-pn*1.5,Ge.armR.rotation.x=Rt*.62*F-Math.sin(Yt*1.7)*.05*(1-F)-pn*1.5,Ge.armL.rotation.z=-1.2-pn*.25,Ge.armR.rotation.z=1.2+pn*.25,Ge.head.rotation.x=-.03*F+Math.sin(Yt*1.3)*.03*(1-F)+pn*.22,Ge.head.rotation.y=Math.sin(Yt*.8)*.12*(1-F),tr.position.y=0,tr.rotation.set(0,0,0)}else tr.position.y=Math.abs(Math.sin(Re.phase))*.07*F+Math.sin(Yt*2)*.008,tr.rotation.x=F*.1+Math.sin(Re.phase*2)*.025*F,tr.rotation.z=Math.sin(Re.phase)*.055*F,tr.rotation.y=Math.sin(Yt*.8)*.06*(1-F)}{const F=Re.x-Pt.x,Ge=Re.z-Pt.z,Rt=Math.hypot(F,Ge);let pn=0;if(Rt>1.75){const vi=Math.min(6.4,2.5+(Rt-1.75)*1.9),ks=Pt.x,ir=Pt.z,Cc=Pt.x+F/Rt*vi*G;$(Cc,Pt.z)||(Pt.x=Cc);const Pc=Pt.z+Ge/Rt*vi*G;$(Pt.x,Pc)||(Pt.z=Pc),pn=Math.hypot(Pt.x-ks,Pt.z-ir),Pt.yaw=So(Pt.yaw,Math.atan2(F,Ge),1-Math.exp(-10*G)),Pt.phase+=pn*4.2}else Rt>.5&&(Pt.yaw=So(Pt.yaw,Math.atan2(F,Ge),1-Math.exp(-4*G)));if(Rt>11&&!$(Re.x,Re.z)){const vi=Re.x-Math.sin(Re.yaw)*1.8,ks=Re.z-Math.cos(Re.yaw)*1.8;$(vi,ks)||(Pt.x=vi,Pt.z=ks)}const Wn=pn>5e-4||Rt>1.75;Pt.happy>0&&(Pt.happy=Math.max(0,Pt.happy-G));const Ki=Pt.happy>0,Us=Ki?Math.abs(Math.sin(Yt*9))*.22:0;$i.position.set(Pt.x,(Wn?Math.abs(Math.sin(Pt.phase))*.07:0)+Us,Pt.z),$i.rotation.y=Pt.yaw+(Ki?Math.sin(Yt*9)*.35:0),yc.rotation.y=Math.sin(Yt*(Ki?24:Wn?16:7))*(Ki?.7:Wn?.55:.35),nr.rotation.x=Wn?Math.sin(Pt.phase*2)*.08:-.08+Math.sin(Yt*2)*.03,_c&&(_c.rotation.z=Wn?Math.sin(Pt.phase)*.06:0,_c.rotation.x=Wn?Math.abs(Math.sin(Pt.phase))*.06:Math.sin(Yt*1.6)*.015)}const Lt=Math.hypot(Re.x+6.2,Re.z+3.1)<2.5;oe.rotation.y=xs(oe.rotation.y,Lt?1.25:0,7,G),fa<1&&(fa=Math.min(1,fa+G*2.4),en.scale.setScalar(.9+.1*i0(fa)));for(const F of kn){if(F.state==="growing"){F.t+=G;const Ge=F.watered,Rt=1+(te-.5)*1,pn=Ge?F.crop.grow*.5*Rt:F.crop.grow*Rt,Wn=F.t>=pn?2:F.t>=pn*.45?1:0;Wn!==F.stage&&(F.stage=Wn,as(F,Wn)),F.t>=pn&&(F.state="ready",F.glow.visible=!0,Qt(new O(F.x,1.05,F.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(Re.x-F.x,Re.z-F.z)<9&&At.ready())}F.cropGroup&&(F.pop<1&&(F.pop=Math.min(1,F.pop+G*4.6)),F.cropGroup.rotation.z=Math.sin(Yt*1.7+F.col*1.3+F.row*.8)*(F.state==="ready"?.04:.022),F.cropGroup.position.y=.16+(F.state==="ready"?Math.sin(Yt*2.6+F.col+F.row)*.02:0),F.cropGroup.scale.setScalar(Math.max(.01,i0(F.pop)))),F.state==="ready"&&(F.glowMat.opacity=.5+.3*Math.sin(Yt*4+F.col+F.row),F.sparkleT-=G,F.sparkleT<=0&&(F.sparkleT=ut(1.2,2.4),Math.abs(F.x-Re.x)+Math.abs(F.z-Re.z)<11&&Qt(new O(F.x+ut(-.3,.3),1.15,F.z+ut(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const F of Sn){F.baby&&(F.grow=Math.min(1,F.grow+G/120),F.grow>=1&&(F.baby=!1,Qt(new O(F.x,1.2,F.z),"🐣 ¡Creció!","#ffe36e",18))),F.breedCd=Math.max(0,F.breedCd-G),F.kind==="chicken"?F.baby||(F.timer<=0?Ii.length<8?(Ym(F),F.timer=ut(11,16)):F.timer=.6:F.timer-=G):F.eat<=0&&!F.baby&&(F.timer=Math.max(0,F.timer-G));let Ge=!1;const Rt=F.slot%5,pn=7.02+Rt*.29,Wn=1.92+Rt%2*.12;if(F.eat>0)F.eat-=G,Ge=qh(F,pn,Wn,F.kind==="chicken"?2.7:F.kind==="sheep"?2:F.kind==="pig"?1.25:1.5,G),Ge||(F.yaw=So(F.yaw,0,1-Math.exp(-8*G)),F.head.rotation.x=.5+Math.sin(Yt*7+F.slot)*.1);else if(F.wait>0)F.wait-=G;else if(F.hasTarget)Ge=qh(F,F.tx,F.tz,F.speed,G),Ge||(F.hasTarget=!1,F.wait=ut(1.1,3.2));else{const vi=Cs(F.penId),ks=F.kind==="cow",ir=vi.x1+(ks?1.2:.8),Cc=vi.x2-(ks?1.2:.8),Pc=vi.z1+.8,og=vi.z2-.8;for(let wd=0;wd<14&&!F.hasTarget;wd++){const cu=ut(ir,Cc),lu=ut(Pc,og);Lm(F.penId,cu,lu)&&Math.hypot(cu-F.x,lu-F.z)>.7&&(F.tx=cu,F.tz=lu,F.hasTarget=!0)}F.hasTarget||(F.wait=.4)}const Ki=Ge?Math.abs(Math.sin(F.phase))*(F.kind==="chicken"?.045:F.kind==="cow"?.05:.02):0,Us=F.baby?.55+.45*F.grow:1;if(F.group.scale.setScalar(Us),F.group.position.set(F.x,Ki,F.z),F.group.rotation.y=F.yaw,F.kind==="chicken"?(F.group.rotation.z=Ge?Math.sin(F.phase)*.1:0,F.eat<=0&&(F.head.rotation.x=Ge?Math.sin(F.phase*2)*.12:Math.max(0,Math.sin(Yt*2.6+F.slot*1.9))**3*.85)):F.kind==="sheep"&&F.fluff?(F.fluff.scale.setScalar(.42+.58*Zt(1-F.timer/eu,0,1)),F.head.rotation.x=Ge?Math.sin(F.phase*2)*.08:.06*Math.sin(Yt*1.4+F.slot)):(F.tail&&(F.tail.rotation.z=Math.sin(Yt*4.5+F.slot)*.35),F.eat<=0&&(F.head.rotation.x=Ge?Math.sin(F.phase*2)*.05:0)),F.glb){const ks=F.eat>0&&Math.hypot(F.x-pn,F.z-Wn)<.4?.23+Math.sin(Yt*7+F.slot)*.05:Ge?Math.sin(F.phase*2)*.045:Math.sin(Yt*1.3+F.slot)*.015;if(F.glb.rotation.x=xs(F.glb.rotation.x,ks,10,G),F.kind==="sheep"&&F.glb.scale.setScalar(.84+.16*Zt(1-F.timer/eu,0,1)),(F.kind==="cow"||F.kind==="pig")&&(F.glb.rotation.y=Math.sin(Yt*1.1+F.slot)*.04),F.legs){F.gait=xs(F.gait,Ge?1:0,9,G);const ir=Math.sin(F.phase*2)*.58*F.gait;F.legs[0].rotation.x=ir,F.legs[1].rotation.x=-ir,F.legs[2].rotation.x=-ir,F.legs[3].rotation.x=ir,F.glb.rotation.z=Math.sin(F.phase)*.035*F.gait}}}for(let F=Ii.length-1;F>=0;F--){const Ge=Ii[F];if(Ge.age+=G,Ge.group.scale.setScalar(Math.min(1,.15+Ge.age*3.2)*(1+Math.sin(Ge.age*5)*.035)),Ge.group.position.y=.1+Math.sin(Ge.age*3+Ge.x)*.015,Math.hypot(Re.x-Ge.x,Re.z-Ge.z)<.74){En.egg++,Gn.animalGoods++,gs(),Qt(new O(Ge.x,.95,Ge.z),"+1 🥚","#fff2b8",18),Fn(new O(Ge.x,.35,Ge.z),[16767050,16774872,16769902],7,2.2),At.egg(),Ge.group.removeFromParent(),Ii.splice(F,1);for(const Rt of ti)Rt.task==="egg"&&(Rt.target===F?(Rt.task="idle",Rt.target=-1):Rt.target>F&&Rt.target--);$n()}}if(Li>0&&(Li-=G,Li<=0&&(Li=0,Er.visible=!0,$n())),fe||sg(G),qt.state!=="idle"&&(Math.hypot(Re.x-13.8,Re.z-8.8)>3.7?(qt.state="idle",qt.t=0,Te.visible=!1,je.visible=!1):qt.state==="cast"?(qt.t-=G,qt.t<=0&&(qt.state="bite",qt.t=.95,At.bite(),Qt(new O(qt.x,.7,qt.z),"¡Pica! 🎣","#ffe36e",20,.9))):(qt.t-=G,qt.t<=0&&(qt.state="idle",Te.visible=!1,je.visible=!1,Ot("Se escapó el pez… 🐟",1.6)))),Te.visible){Te.position.y=.06+Math.sin(Yt*5.5)*.018+(qt.state==="bite"?Math.abs(Math.sin(Yt*22))*.07:0);const F=1.5+Math.sin(Yt*(qt.state==="bite"?12:4.2))*.25;je.scale.set(F,F,1),je.position.set(qt.x,.045,qt.z)}ds=Jm(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&ng(),r.has("KeyF")&&xd();let pt="",Vt=!1,Tn=!1;for(const F of kn)F.frame.visible=!1;const Nt=ds;if(Nt){if(Nt.kind==="plot"&&Nt.plot){const F=Nt.plot;if(F.frame.visible=!0,Qn.set(F.x,1.15,F.z),F.state==="empty"){const Ge=fr[Ls];cn>=Ge.cost?pt=`<kbd>E</kbd>Plantar ${Ge.icon} ${Ge.name}<span class="cost">${Ge.cost} 🪙</span>`:(Vt=!0,pt=`Sin monedas para ${Ge.icon} ${Ge.name} (${Ge.cost} 🪙)`)}else if(F.state==="growing"){const Ge=Math.max(0,F.crop.grow-F.t),Rt=Math.round(Zt(F.t/F.crop.grow,0,1)*100);F.watered?(Vt=!0,pt=`💧 ${F.crop.icon} ${F.crop.name} · ${Math.ceil(Ge)} s<span class="bar"><i style="width:${Rt}%"></i></span>`):pt=`<kbd>E</kbd>Regar ${F.crop.icon} ${F.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${Rt}%"></i></span>`}else pt=`<kbd>E</kbd>Cosechar ${F.crop.icon} ${F.crop.name}<span class="gain">+1 a despensa</span>`}else if(Nt.kind==="door")Qn.set(-6.2,2.8,-2.95),pt="<kbd>E</kbd>Entrar en la casa 🛖";else if(Nt.kind==="exit")Qn.set(60,1.1,62.15),pt="<kbd>E</kbd>Salir a la granja 🌿";else if(Nt.kind==="workbench"){Qn.set(62.1,1.3,58.2);const F=nu();dn>=3?(Vt=!0,pt="🏡 ¡Casa al máximo nivel!"):cn>=F?pt=`<kbd>E</kbd>Mejorar casa · nivel ${dn+1}<span class="cost">${F} 🪙</span>`:(Vt=!0,pt=`🛠️ Mejorar a nivel ${dn+1} · faltan ${F-cn} 🪙`)}else if(Nt.kind==="homeitem"&&Nt.item){const F=iu.find(Ge=>Ge.key===Nt.item);F&&(Qn.set(60+F.x,1.2,60+F.z),dn<F.level?(Vt=!0,pt=`${F.icon} ${F.label} · requiere nivel ${F.level}`):cn>=F.cost?pt=`<kbd>E</kbd>Construir ${F.icon} ${F.label}<span class="cost">${F.cost} 🪙</span>`:(Vt=!0,pt=`${F.icon} ${F.label} · faltan ${F.cost-cn} 🪙`))}else if(Nt.kind==="trough")Qn.set(7.75,1.3,2.65),Li<=0?pt='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(Vt=!0,pt=`🌾 Comedero listo en ${Math.ceil(Li)} s`);else if(Nt.kind==="barrel")Qn.set(-2.6,1.6,-5.5),_n>=ni?(Vt=!0,pt=`💧 Pozo lleno (${_n}/${ni})`):pt=`<kbd>E</kbd>Recoger agua del pozo<span class="gain">+8 💧</span><span class="cost">${_n}/${ni}</span>`;else if(Nt.animal){const F=Nt.animal;Qn.set(F.x,F.kind==="cow"?2.25:F.kind==="pig"?1.3:1.5,F.z),F.kind==="chicken"?pt='<kbd>E</kbd>Mover gallina a otro corral<span class="cost">📦</span>':F.baby?pt=`<kbd>E</kbd>Mover bebé ${F.kind==="cow"?"ternero":F.kind==="sheep"?"cordero":"lechón"}<span class="cost">${Math.round(F.grow*100)}%</span>`:F.kind==="cow"?F.timer<=0?pt='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':pt=`<kbd>E</kbd>Mover vaca · leche en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.kind==="pig"?F.timer<=0?pt='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':pt=`<kbd>E</kbd>Mover cerdo · trufa en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.timer<=0?pt='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':pt=`<kbd>E</kbd>Mover oveja · lana en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`}else if(Nt.kind==="pond")Qn.set(qt.x,.5,qt.z),qt.state==="bite"?(Tn=!0,pt="<kbd>E</kbd>¡Tira del anzuelo ahora!"):qt.state==="cast"?(Vt=!0,pt="🎣 Esperando que pique…"):_n<ni?pt=`<kbd>E</kbd>Recoger agua del estanque<span class="gain">llenar 💧</span><span class="cost">${_n}/${ni}</span>`:pt="<kbd>E</kbd>Pescar en el estanque 🎣";else if(Nt.kind==="dog")Qn.set(Pt.x,1.2,Pt.z),pt="<kbd>E</kbd>Acariciar a Toby 🐶";else if(Nt.kind==="truck"){Qn.set(-11.6,1.8,-.5);const F=Ql(),Ge=od();F>0?pt=`<kbd>1</kbd>-<kbd>0</kbd> cargar · <kbd>E</kbd> vender carga<span class="gain">+${Ge} 🪙</span>`:pt='<kbd>1</kbd>🌾 <kbd>2</kbd>🥕 <kbd>3</kbd>🍓 <kbd>4</kbd>🎃 <kbd>5</kbd>🍈 <kbd>6</kbd>🥚 <kbd>7</kbd>🥛 <kbd>8</kbd>🧶 <kbd>9</kbd>🍄 <kbd>0</kbd>🐟 <span class="cost">cargar</span>'}else if(Nt.kind==="hire")Qn.set(-10.6,1.9,-3.8),ti.length>=Zr?(Vt=!0,pt=`👷 Empleados: ${ti.length}/${Zr} (completo)`):cn>=Jr?pt=`<kbd>E</kbd>Contratar empleado ${ti.length}/${Zr}<span class="cost">${Jr} 🪙</span>`:(Vt=!0,pt=`👷 Contratar empleado · faltan ${Jr-cn} 🪙`);else if(Nt.kind==="pen"&&Nt.penId!=null){const F=Cs(Nt.penId);Qn.set(F.gateX,1.8,F.z2+.4),cn>=F.cost?pt=`<kbd>E</kbd>Construir ${F.name}<span class="cost">${F.cost} 🪙</span>`:(Vt=!0,pt=`🪵 ${F.name} · faltan ${F.cost-cn} 🪙`)}else if(Nt.kind==="buy"&&Nt.penId!=null){const F=Cs(Nt.penId);Qn.set(F.gateX,1.8,F.z2+.4),pt=`<kbd>1</kbd>🐔25 <kbd>2</kbd>🐑45 <kbd>3</kbd>🐄90 <kbd>4</kbd>🐷60 <span class="cost">${cc(F.id).length}/${lc(F.id)}</span>`}}if(pt){const F=pt+(Vt?"|s":Tn?"|a":"|n");F!==da&&(da=F,j.innerHTML=pt.replace(/🪙/g,l),j.classList.toggle("soft",Vt),j.classList.toggle("alert",Tn),j.style.display="flex");const Ge=au(Qn.x,Qn.y,Qn.z);j.style.transform=`translate(-50%,-100%) translate(${Ge.x.toFixed(1)}px,${(Ge.y-12).toFixed(1)}px)`}else da!==""&&(da="",j.style.display="none");for(const F of Sn)F.bubble&&ga(F.bubble,F.x,F.kind==="cow"?2.85:F.kind==="pig"?1.45:2,F.z,!fe&&F.timer<=0&&F.eat<=0);ga(Ie,-6.2,dn===1?4.8:6.6,-5.9,!fe&&dn<3&&cn>=nu()),ga(ac,-9.4,3.8,-3.8,!fe&&ti.length<Zr),zh.textContent=`💧 ${Math.floor(_n)}/${ni}`,ga(zh,-2.6,2.5,-5.5,!fe);const Di=ci.wheat+ci.carrot+ci.berry+ci.pumpkin+ci.melon;Hh.textContent=Di>0?`🚚 ${Di}`:"🚚",ga(Hh,-11.6,2.8,-.5,!fe);for(const F of U)F.g.position.x=F.baseX+Math.sin(Yt*F.sp+F.phase)*1.6;for(const F of Zh){const Ge=Yt*F.sp+F.ph;F.g.position.set(F.cx+Math.cos(Ge)*F.r+Math.sin(Ge*2.3)*.4,.9+Math.sin(Ge*3)*.25,F.cz+Math.sin(Ge*1.4)*F.r*.7),F.g.rotation.y=Math.sin(Ge)*.6;const Rt=Math.sin(Yt*22+F.ph)*.85;F.w1.rotation.z=Rt,F.w2.rotation.z=-Rt}if(ru-=G,ru<=0){ru=.5;const F=su.find(Ge=>Ge.life<=0);if(F){const Ge=-6.2+(dn===1?1.7:1.45),Rt=dn===1?4.52:6.16;F.m.position.set(Ge+ut(-.08,.08),Rt,-6-.85),F.v.set(ut(-.18,.26),ut(.75,1.05),ut(-.06,.1)),F.max=F.life=ut(2,2.8),F.m.visible=!0}}for(const F of su){if(F.life<=0){F.m.visible&&(F.m.visible=!1);continue}F.life-=G;const Ge=Zt(1-F.life/F.max,0,1);F.m.position.addScaledVector(F.v,G),F.m.scale.setScalar(.2+Ge*.85),F.mt.opacity=(1-Ge)*.62,F.life<=0&&(F.m.visible=!1)}for(const F of Sc){if(F.life<=0)continue;if(F.life-=G,F.life<=0){F.mesh.visible=!1;continue}F.v.y-=9.5*G,F.mesh.position.addScaledVector(F.v,G);const Ge=.06;F.mesh.position.y<Ge&&(F.mesh.position.y=Ge,F.v.y*=-.35,F.v.x*=.6,F.v.z*=.6),F.mesh.rotation.x+=F.spin.x*G,F.mesh.rotation.y+=F.spin.y*G,F.mesh.rotation.z+=F.spin.z*G,F.mesh.scale.setScalar(Math.max(.005,F.mesh.scale.x*(1-G*.9)))}for(let F=eo.length-1;F>=0;F--){const Ge=eo[F];if(Ge.life-=G,Ge.life<=0){Ge.el.remove(),eo.splice(F,1);continue}Ge.pos.y+=Ge.vel*G,Ge.vel=Math.max(.25,Ge.vel-G*.9);const Rt=au(Ge.pos.x,Ge.pos.y,Ge.pos.z),pn=1-Ge.life/Ge.max,Wn=pn<.16?.55+pn/.16*.6:1.15-Math.min(.15,(pn-.16)*.45);Ge.el.style.transform=`translate(-50%,-50%) translate(${Rt.x.toFixed(1)}px,${Rt.y.toFixed(1)}px) scale(${Wn.toFixed(3)})`,Ge.el.style.opacity=(pn>.7?Zt((1-pn)/.3,0,1):1).toFixed(2)}if(Ns<no.length&&no[Ns].done()){const F=Ns===no.length-1;Ns++,cd(),Ot(F?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),At.goal()}}Mc=Math.max(0,Mc-w*3.6),Ds=Math.max(0,Ds-w*2.2),x.style.transform=`scale(${(1+Mc*.16).toFixed(3)}) rotate(${(Math.sin(Yt*55)*Ds*7).toFixed(2)}deg)`,ha=Math.max(0,ha-w*2.5),z.style.transform=`translateX(-50%) scale(${(1+ha*.07).toFixed(3)})`,wc>0&&(wc-=w,N.style.opacity=Zt(wc/.35,0,1).toFixed(2))}return{update:rg,state:()=>({coins:cn,seed:fr[Ls].id,houseLevel:dn,feedReady:Li<=0,plots:kn.map(h=>h.state==="empty"?"empty":`${h.crop.id}:${h.state}:${Math.round(Zt(h.state==="growing"?h.t/h.crop.grow:1,0,1)*100)}%`),animals:Sn.map(h=>`${h.kind}:${h.timer<=0?"ready":Math.ceil(h.timer)}`),eggs:Ii.length,player:[Number(Re.x.toFixed(2)),Number(Re.z.toFixed(2))],stats:Gn,goal:Ns,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:qt.state,pantry:{...En}})}};function CM(s){const e=new Set;s.background instanceof Pn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Gi&&e.add(t),t instanceof tc&&t.skeleton&&e.add(t.skeleton),t instanceof oc&&e.add(t),"geometry"in t&&t.geometry instanceof on&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Hi){e.add(n);for(const i of Object.values(n))i instanceof Pn&&e.add(i);if(n instanceof Bn)for(const{value:i}of Object.values(n.uniforms))i instanceof Pn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function PM(s,e,t){const n=new G0;n.background=new xt(11458026);const i=new Zn(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(m,x){window.addEventListener(m,M=>{l.isConnected&&!l.hidden&&x(M)},{signal:r.signal})}let f;function d(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(m){console.warn(m)}CM(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const m=new Mr(16770493,2.3);m.position.set(4,8,3),n.add(new Qa(15004927,11575703,1.8),m)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:d,failed:!1}}catch(m){throw d(),m}}function LM(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>PM(s,i,n.aspect);let a=o(),c=a;const l=new et;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function d(){const S=!r();c.hud.hidden!==S&&(c.hud.hidden=S,S&&x());const T=c.scene,L=c.camera;t.background=T.background,t.environment=T.environment,t.fog=T.fog,L.getWorldPosition(n.position),L.getWorldQuaternion(n.quaternion),n.up.copy(L.up),(n.fov!==L.fov||n.zoom!==L.zoom||n.near!==L.near||n.far!==L.far)&&(n.fov=L.fov,n.zoom=L.zoom,n.near=L.near,n.far=L.far,n.updateProjectionMatrix())}function m(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function x(){c.keys.clear(),m()}function M(S){x(),c.scene.removeFromParent(),c.hud.remove(),c=S,l.add(c.scene),i.parentElement.append(c.hud),d()}try{M(a)}catch(S){throw a.dispose(),l.removeFromParent(),S}function g(S){if(S===(c!==a))return;const T=c;M(S?o():a),S||T.dispose(),e.parts.get("game")?.value===P&&e.bridge?.refreshSceneTree()}function p(){const S=c;M(o()),S===a&&(a=c),S.dispose(),e.parts.get("game")?.value===P&&e.bridge?.refreshSceneTree()}function E(S,T){if(!T)return c.keys.delete(S);c.keys.has(S)||(c.keys.add(S),c.pressed.add(S))}function b(S,T){const L=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=S*L,c.pointer.dy+=T*L}function v(S){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const T=i.getBoundingClientRect();!T.width||!T.height||(c.pointer.x=(S.clientX-T.left)*2/T.width-1,c.pointer.y=1-(S.clientY-T.top)*2/T.height)}window.addEventListener("summer:walk",S=>{const T=S.detail;if(!T||T.captured===!1)return x();T.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(T.dx)&&Number.isFinite(T.dy)&&b(T.dx,T.dy),!(typeof T.code!="string"||typeof T.down!="boolean")&&T.code!=="KeyN"&&(T.code==="MouseLeft"&&T.down?c.pressed.add("MouseLeft"):E(T.code,T.down))},{signal:f}),window.addEventListener("keydown",S=>{if(!r()||S.defaultPrevented||S.isComposing||S.metaKey||S.ctrlKey||S.altKey)return;const T=S.target===window?document.activeElement:S.target;if(!(T!==i&&T!==document.body&&T!==document.documentElement)){if(S.code==="Tab"||S.code==="Escape")return x();S.repeat||S.code==="KeyN"||(E(S.code,!0),(S.code==="Space"||S.code.startsWith("Arrow"))&&S.preventDefault())}},{signal:f}),window.addEventListener("keyup",S=>E(S.code,!1),{signal:f}),window.addEventListener("pointerdown",S=>{S.target!==i||S.button!==0||!r()||(v(S),E("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",S=>{S.target!==i||!r()||(v(S),b(S.movementX,S.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",S=>{S.button===0&&E("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",x,{signal:f,capture:!0}),window.addEventListener("blur",x,{signal:f}),window.addEventListener("focusin",S=>{S.target!==i&&x()},{signal:f}),window.addEventListener("summer:restart",p,{signal:f}),window.addEventListener("summer:settings",S=>{S.detail?.typing&&x()},{signal:f}),window.addEventListener("summer:scene",S=>{S.detail||x()},{signal:f}),document.addEventListener("visibilitychange",x,{signal:f});const P={collision:!1,testing:()=>c!==a,setMode:g,restart:p,update(S){c.pressed.has("KeyR")&&p(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(S)}catch(T){throw c.failed=!0,T}finally{m()}d()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(S){S.live!==void 0&&a.api.restore?.(S.live),S.test&&(M(o()),S.run!==void 0&&c.api.restore?.(S.run));for(const T of S.held??[])c.keys.add(T);c.pointer.x=S.x??0,c.pointer.y=S.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return P}const{cos:pr,sin:di,exp:Eo,hypot:Ch}=Math,La=oi.smoothstep;function mm(s,e){return Ch((s+14)/24,(e+20)/13)+.027*di(s*.45)*pr(e*.32)}function IM(s,e){const t=Ch(s,e),n=24*Eo(-(((s-51)/34)**2+((e+68)/28)**2))+27*Eo(-(((s+75)/42)**2+((e+82)/36)**2))+12*Eo(-(((s-74)/36)**2+((e+12)/26)**2))+18*Eo(-(((s+57)/28)**2+((e-14)/42)**2))+9*Eo(-(((s+1)/24)**2+((e+99)/17)**2)),i=di(s*.083+e*.017)*pr(e*.098)+.54*di(s*.21+e*.056)+.31*di(e*.17),r=(.22*di(s*.31+e*.19)+.11*di(e*.4)+La(t,18,90)*(4.9+2.4*i)+n)*La(t,1,9),o=2.55*Eo(-((s/11)**2+((e-1)/6.9)**2)),a=mm(s,e),c=2.9*(1-La(a,.64,1.13)),l=(5.6+.45*i)*(1-La(a,.12,.86));return(r+o)*La(a,.91,1.3)-c-l}function DM(s,e){const t=new et;t.name="Valley",s.add(t),s.fog=new br(13097706,26,167);const n=new Mr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new Qa(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=v0,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new Mh;function r(ee,ie=!0){const y=i.load("./summer/"+ee+".png");return y.wrapS=y.wrapT=Ms,y.anisotropy=4,ie&&(y.colorSpace=An),y.repeat.set(72,72),y}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new js(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),d=new xt,m=ee=>ee*(.4+.6*Math.abs(ee/180));for(let ee=0;ee<u.count;ee++){const ie=m(u.getX(ee)),y=m(u.getZ(ee)),ze=IM(ie,y);u.setXYZ(ee,ie,ze,y),l.attributes.uv.setXY(ee,ie/360,y/360);const I=.5+.23*di(ie*.34+di(y*.54))+.22*pr(y*.41+ie*.19)+.1*di(ie*1.6+y*.83);d.setRGB(.62+.7*I,1.13+.32*I,.38+.19*I),d.multiplyScalar(.95+.13*di(ie*.19+pr(y*.21))+.12*di(y*.092+ie*.14)),d.toArray(f,3*ee)}const x=ee=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(ee)*Math.abs(ee)*256/360/(.2+Math.sqrt(.04+Math.abs(ee)/300)))));function M(ee,ie){const y=x(ee)+x(ie)*257,ze=(ee-u.getX(y))/(u.getX(y+1)-u.getX(y)),I=(ie-u.getZ(y))/(u.getZ(y+257)-u.getZ(y));return ze+I<=1?u.getY(y)*(1-ze-I)+u.getY(y+1)*ze+u.getY(y+257)*I:u.getY(y+258)*(ze+I-1)+u.getY(y+1)*(1-I)+u.getY(y+257)*(1-ze)}l.setAttribute("color",new xn(f,3)),l.computeVertexNormals();const g=new Xn({map:o,roughness:1,vertexColors:!0});g.onBeforeCompile=ee=>{ee.uniforms.reliefMap={value:a},ee.uniforms.rockMap={value:c},ee.vertexShader=`varying vec3 landPos; varying float slope;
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
      `)};const p=new lt(l,g);p.receiveShadow=!0,p.name="Meadow",t.add(p);let E=1277;const b=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296,v=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],P=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],S=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],T=[[-8,-7,.86],[12,-13,1.2]],L=[];for(let ee=0;ee<135;ee++){const ie=b()*Math.PI*2,y=32+b()*79,ze=y*di(ie),I=y*pr(ie);if(mm(ze,I)<1.15||Math.abs(ze)<14&&I<0)continue;const Xe=ze>13&&I<0||ze<-47?P:v;ee<58?Xe.push([ze,I,3+b()*6]):S.push([ze,I,.5+b()*2.6]),ee%4===0&&T.push([ze+2,I+1,1.2+b()])}for(const ee of[.41,1.72,2.35,3.81,5.74])for(let ie=0;ie<12;ie++){const y=ee+b()*.115;L.push([-14+23.4*pr(y),-20+12.6*di(y),.4+b()*.67])}const C=Array.from({length:8},(ee,ie)=>[pr(ie*Math.PI/8),di(ie*Math.PI/8)]);function R(ee,ie,y){const ze=ee==="rock_c",I=ee==="broad_a",Xe=y.max.y-y.min.y,me=y.getCenter(new O),_=new On,V=[],xe=new O;for(const Ne of ie){if(Ne.material.alphaTest)continue;const Ee=Ne.geometry.attributes.position;for(let Ze=0;Ze<Ee.count;Ze++)xe.fromBufferAttribute(Ee,Ze).applyMatrix4(Ne.matrixWorld),!ze&&xe.y<=y.min.y+.125*Xe&&_.expandByPoint(xe),(ze||xe.y<=y.min.y+Xe*(I?.36:.155))&&V.push(xe.clone())}_.isEmpty()?me.y=y.min.y:(_.getCenter(me),me.y=_.min.y);const ce=C.map(([Ne,Ee])=>{let Ze=1/0,se=-1/0;for(const D of V){const Z=D.x-me.x,pe=D.z-me.z;if(!ze&&!I&&Z*Z+pe*pe>(.05*Xe)**2)continue;const Ce=Z*Ne+pe*Ee;Ze=Math.min(Ze,Ce),se=Math.max(se,Ce)}const U=Xe*.016;return[Ne,Ee,Math.min(Ze,-U),Math.max(se,U)]});return{center:me,outline:ce}}const z=new Map,N=(ee,ie)=>ee*256+ie,k=6;function H(ee){const{x:ie,z:y,r:ze}=ee,I=ze+5;for(let Xe=Math.floor((ie-I)/k);Xe<=Math.floor((ie+I)/k);Xe++)for(let me=Math.floor((y-I)/k);me<=Math.floor((y+I)/k);me++){const _=N(Xe,me),V=z.get(_);V?V.push(ee):z.set(_,[ee])}}const q=(ee,ie)=>z.get(N(Math.floor(ee/k),Math.floor(ie/k)));function X(ee,ie,y=-1/0,ze){const I=q(ee,ie);if(!I)return!1;for(const Xe of I){if(y>=Xe.top)continue;const me=ee-Xe.x,_=ie-Xe.z;if(me*me+_*_>(Xe.r+.28)**2)continue;let V=!0;for(const[xe,ce,Ne,Ee]of Xe.planes){const Ze=me*xe+_*ce;if(Ze<Ne-.28||Ze>Ee+.28){V=!1;break}}if(V)return!0}return!1}function K(ee,ie,y,ze,I=!1){const Xe=q(ee,ie);if(!Xe)return!0;for(const{x:me,z:_,r:V}of Xe){const xe=me-ee,ce=_-ie;if(I){if(xe*xe+ce*ce<(V+.75)**2)return!1}else if(Math.abs(xe*ze-ce*y)<3.2+V&&Math.abs(xe*y+ce*ze-.4)<3.1+V)return!1}return!0}const j=[],ae=new O,he=[];function de(ee){if(!(ae.distanceToSquared(ee)<4)){ae.copy(ee);for(const ie of he)ie()}}const Ie=new hm;let Be=!1;const ue=new Set;function be(ee,ie){const y=ie.map(()=>b()*Math.PI*2);Ie.load("./summer/"+ee+".glb",({scene:ze})=>{ze.updateMatrixWorld(!0);const I=[],Xe=[],me=new On;if(ze.traverse(se=>{if(!(se instanceof lt))return;const U=se.material;if(Be){se.geometry.dispose(),U.map?.dispose(),U.dispose();return}if(ue.add(U),se.parent?.name==="lod1"||se.name==="lod1"){Xe.push(se);return}I.push(se),me.expandByObject(se)}),Be||me.isEmpty())return;const _=R(ee,I,me),V=ie.map(([se,U,D],Z)=>{const pe=D/(me.max.y-me.min.y),Ce=y[Z],Me=di(Ce),qe=pr(Ce),Ye=ee==="rock_c",fe=ee==="cattails",We=M(se,U)-D*(Ye?.43:fe?.083:.038),$=new fn;if($.scale.setScalar(pe),$.rotation.y=Ce,$.position.set(se,We-_.center.y*pe,U),$.translateX(-_.center.x*pe),$.translateZ(-_.center.z*pe),$.updateMatrix(),!fe){const _e=_.outline.map(([De,He,$e,Y])=>[De*qe+He*Me,He*qe-De*Me,$e*pe,Y*pe]),W=De=>Math.max(-_e[De][2],_e[De][3]),J=Ch(W(0),W(4)),le=We+(me.max.y-_.center.y)*pe;if(H({x:se,z:U,r:J,top:le,planes:_e}),Ye||ee==="broad_a"||ee==="fir_c"){const De=J+.42;j.push(new On(new O(se-De,We-.42,U-De),new O(se+De,le+.42,U+De)))}}return $.matrix}),xe=new bt,ce=new Uint8Array(ie.length);function Ne(se,U){const D=se.material;D.alphaTest&&(D.alphaTest=.65,D.alphaToCoverage=!1,D.color.setRGB(.46,.66,.31),D.metalness=0,D.roughness=1);const Z=new Gi(se.geometry,D,ie.length);return Z.name=ee,Z.castShadow=Z.receiveShadow=!0,t.add(Z),()=>{Z.count=0;for(let pe=0;pe<V.length;pe++)ce[pe]===U&&Z.setMatrixAt(Z.count++,xe.multiplyMatrices(V[pe],se.matrixWorld));Z.visible=Z.count>0,Z.instanceMatrix.needsUpdate=!0,Z.computeBoundingSphere()}}const Ee=[...I.map(se=>Ne(se,0)),...Xe.map(se=>Ne(se,1))];function Ze(se=!1){let U=se;if(Xe.length)for(let D=0;D<ie.length;D++){const[Z,pe,Ce]=ie[D],Me=oi.clamp(Ce*6,24,46)+(ce[D]?-3:3),qe=(Z-ae.x)**2+(pe-ae.z)**2>Me*Me?1:0;qe!==ce[D]&&(ce[D]=qe,U=!0)}if(U)for(const D of Ee)D()}Ze(!0),Xe.length&&he.push(Ze),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return be("broad_a",v),be("fir_c",P),be("rock_c",S),be("bush_a",T),be("cattails",L),{ground:M,blocks:X,clearSite:K,avoidance:j,update:de,dispose(){Be=!0,s.remove(t),n.shadow.dispose(),t.traverse(ee=>{ee instanceof lt&&ee.geometry.dispose(),ee instanceof Gi&&ee.dispose()});for(const ee of ue){for(const ie of Object.values(ee))ie instanceof Pn&&ie.dispose();ee.dispose()}for(const ee of[g,o,a,c])ee.dispose()}}}function NM(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new dh(e,256,256,Cl);t.wrapS=t.wrapT=Ms,t.magFilter=t.minFilter=_i,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let d=i-o,m=r-a;d=d*d*(3-2*d),m=m*m*(3-2*m);const x=e[c+u]+d*(e[l+u]-e[c+u]),M=e[c+f]+d*(e[l+f]-e[c+f]);return(x+m*(M-x))/127.5-1}return{tile:t,noise:n}}function UM(s){const n=new on,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let d=0;d<896;d++){const m=d*Math.PI*2/896,x=a(m),M=-o(m),g=.86+.14*o(m*3)-c(a(5*m-.42+.46*a(m*9)))*.38,p=1+.21*a(7*m-.6)+.14*a(18*m);for(let E=0;E<=82;E++){const b=175+3.55*E,v=x*b,P=M*b,S=v+s(v*.014,P*.014)*11,T=P+s(P*.011,v*.011)*14;let L=0;for(let X=0,K=.016,j=1;X<5;X++,K*=2.14,j*=.48)L+=(.39-c(s(S*K+3.6*X,T*K+37)))*j;const C=36*p*f(-(((b-246)/45)**2)),R=122*g*f(-(((b-368)/61)**2)),z=u(1,E/10),N=(l(C,R)*(1+L*.41)+L*14)*z-8*(1-z)-48*l(0,1-E*.5),k=d*83+E;if(i[k*3]=v,i[k*3+1]=N,i[k*3+2]=P,E===82)continue;const H=(d+1)%896*83+E,q=(d*82+E)*6;r[q]=k,r[q+1]=H,r[q+2]=H+1,r[q+3]=H+1,r[q+4]=k+1,r[q+5]=k}}return n.setAttribute("position",new xn(i,3)),n.setIndex(new xn(r,1)),n.computeVertexNormals(),n}const kM=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,gm=`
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
`,FM=gm+`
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
`,zM=gm+`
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
`;function OM(s){const{tile:e,noise:t}=NM(),n={value:0};function i(a){return new Bn({uniforms:{field:{value:e},time:n},vertexShader:kM,fragmentShader:a})}const r=new lt(new Xr(900,36,18),i(FM));r.material.side=pi,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new lt(UM(t),i(zM));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const zr=-.75;function BM(s,e,t){const n=new Zn,i=new wr(640,384,{type:e.extensions.has("EXT_color_buffer_float")?Ko:ws}),r=new bt,o={value:0},a={value:new O(0,0,-100)},c={value:0},l=new Bn({uniforms:{glitterTint:{value:new xt(16777215)},lakeTint:{value:new xt(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:Ai,forceSinglePass:!0,vertexShader:`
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
    `}),u=new lt(new js(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,zr,-20),s.add(u);const f=HM(s,o,a),d=new O;let m=!1,x=-1;const M=new bt,g=new O,p=new O,E=new bt,b=new On().setFromObject(u),v=new bt,P=new dr,S=new jt,T=new jt,L=new O,C=new O(0,1,0),R=new Pl;let z=-1/0;function N(k){o.value=k,t.updateWorldMatrix(!0,!1);const H=d.x,q=d.z;d.setFromMatrixPosition(t.matrixWorld);const X=Math.max(.001,k-x),K=Math.hypot(d.x-H,d.z-q)/X,j=zr-d.y,ae=u.visible&&Math.abs(d.x+14)<28&&Math.abs(d.z+20)<17,he=ae&&j>0;ae&&m!==he&&x>=0&&K<30&&a.value.set(d.x,d.z,k);const de=ae&&j>-.56&&j<.7&&K<30;if(c.value=oi.damp(c.value,de?Math.min(K*.42,1):0,4,X),x=k,m=he,f.update(he?j:0),!u.visible||he){z=-1/0;return}const Ie=t.matrixWorld,Be=t.projectionMatrix;if(k>=z&&!e.shadowMap.needsUpdate&&v.equals(Be)){const y=k-z;if(y<.2&&M.equals(Ie)||y<1/30-.001&&d.distanceToSquared(g)<1&&L.setFromMatrixColumn(Ie,2).dot(p)>.993)return}if(R.setFromProjectionMatrix(E.multiplyMatrices(Be,t.matrixWorldInverse)),!R.intersectsBox(b))return;n.position.copy(d),n.position.y=2*zr-n.position.y,n.up.setFromMatrixColumn(Ie,1).reflect(C).negate(),L.setFromMatrixColumn(Ie,2).negate().reflect(C),n.lookAt(L.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(Be),P.set(C,-zr).applyMatrix4(n.matrixWorldInverse),S.set(P.normal.x,P.normal.y,P.normal.z,P.constant),T.set(Math.sign(S.x),Math.sign(S.y),1,1).applyMatrix4(t.projectionMatrixInverse);const ue=S.dot(T);if(ue<=1e-4)return;S.multiplyScalar(2/ue);const be=n.projectionMatrix.elements;be[2]=S.x,be[6]=S.y,be[10]=S.z+1,be[14]=S.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const ee=e.getRenderTarget(),ie=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),M.copy(Ie),v.copy(Be),g.copy(d),p.setFromMatrixColumn(Ie,2),r.multiplyMatrices(Be,n.matrixWorldInverse),z=k}finally{e.setRenderTarget(ee),e.shadowMap.autoUpdate=ie,u.visible=!0}}return{level:zr,update:N,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function HM(s,e,t){const n=new et;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:zr}},transparent:!0,depthWrite:!1,blending:Xa},o=new br(1669245,.2,20);o.name="Water";const a=new xt(1669245),c=new xt(405582);let l=null;const u=new Bn({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `});let f;const d=new Bn({...r,vertexShader:`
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
    `}),m=new Gi(new Vi(.48,1.05,10,12,1,!0),d,48);let x=145;const M=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,g=new bt;for(let S=0;S<m.count;S++){const T=M()*Math.PI*2,L=Math.sqrt(M()),C=.25+M()*1.25;m.setMatrixAt(S,g.makeScale(C,1,C).setPosition(-15+22*L*Math.cos(T),zr-5,-23+12*L*Math.sin(T)))}m.frustumCulled=!1,n.add(m);const p=new on,E=new Float32Array(720*3);for(let S=0;S<E.length;S++)E[S]=M();p.setAttribute("position",new xn(E,3));const b=new Bn({...r,vertexShader:`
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
    `}),v=new xh(p,b);v.frustumCulled=!1,n.add(v);function P(S){if(S<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,S/7.2)),o.far=Math.max(10,20-S*1.65),n.visible=!0;const T=s.getObjectByName("Meadow");T instanceof lt?(f||(f=new lt(T.geometry,u),n.add(f)),f.geometry=T.geometry,f.visible=T.visible):f&&(f.visible=!1)}return{update:P,dispose(){P(0),n.removeFromParent(),m.dispose(),m.geometry.dispose(),p.dispose();for(const S of[u,d,b])S.dispose()}}}const $o=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},r0={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},VM=oi.clamp,o0=s=>s.toFixed(2)+"s";function GM(s,e,t,n,i,r){const o=new et;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new ic(.24),c=new sc(.95,1,48).rotateX(-Math.PI/2),l=new Rn({color:16772523,toneMapped:!1}),u=new Rn({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:Ai}),f=document.createElement("canvas");f.width=f.height=64;const d=f.getContext("2d"),m=d.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"rgba(255,245,187,.95)"),m.addColorStop(.27,"rgba(255,188,88,.63)"),m.addColorStop(1,"rgba(255,145,40,0)"),d.fillStyle=m,d.fillRect(0,0,64,64);const x=new yl(f);x.colorSpace=An;const M=new W0({map:x,depthWrite:!1,blending:Xa,toneMapped:!1}),g=[1,.52].map(xe=>{const ce=new et,Ne=new lt(a,l);Ne.scale.set(xe,xe*1.48,xe);const Ee=new z1(M),Ze=new lt(c,u);return Ze.position.y=.07,Ze.visible=xe===1,ce.add(Ne,Ee,Ze),ce.visible=!1,o.add(ce),{beacon:ce,jewel:Ne,glow:Ee,ring:Ze,size:xe}}),p=new lt(a,l);p.scale.set(.7,1.15,.7),p.visible=!1,o.add(p);const E=new Gi(a,l,14),b=new fn;E.frustumCulled=!1,E.visible=!1,o.add(E);let v=1;function P(xe){if(E.visible){if(v+=xe,v>=.64){E.visible=!1;return}for(let ce=0;ce<E.count;ce++){const Ne=ce*2.4,Ee=(.36+2.2*v)*(.86+.26*Math.sin(ce));b.position.set(Math.cos(Ne)*Ee,.85+v*(3.4+Math.sin(ce*5))-7*v*v,Math.sin(Ne)*Ee),b.rotation.set(v*5,Ne,v*3),b.scale.setScalar((.64-v)*.46),b.updateMatrix(),E.setMatrixAt(ce,b.matrix)}E.instanceMatrix.needsUpdate=!0}}const S=document.createElement("div");S.hidden=!0,S.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(S);function T(xe,ce="#ffe3a4"){S.hidden!==!xe&&(S.hidden=!xe),S.textContent!==xe&&(S.textContent=xe),S.dataset.accent!==ce&&(S.dataset.accent=ce,S.style.color=ce)}let L="ready",C="sprint",R=!0,z=34,N=z,k=0,H=0,q=0,X=0,K=0,j=!1,ae=0,he=!1,de=0;const Ie=()=>"summer.rowing.v1."+C;function Be(){try{const xe=Number($o.getItem(Ie()));ae=xe>0&&xe<=120?xe:0}catch{ae=0}}Be();function ue(){L==="rowing"&&i?.finishChallenge(),L="ready",N=z,H=k=X=q=K=de=0,j=he=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),g.forEach(xe=>{xe.beacon.visible=!1}),E.visible=p.visible=!1,S.hidden=!0}function be(xe){const ce=xe&&typeof xe=="object"?xe:void 0,Ne=ce?.route==="slalom"||ce?.route==="circuit"?ce.route:"sprint",Ee=ce?.seconds,Ze=typeof Ee=="number"&&Number.isFinite(Ee)?VM(Ee,3,120):34;(C!==Ne||R!==(xe!==!1))&&(C=Ne,R=xe!==!1,ue(),Be()),Ze!==z&&(N=Math.max(0,N+Ze-z),z=Ze)}function ee(){L="rowing",e.setAttribute("data-rowing",""),H=k=q=0,N=z,n.setSparkBoost(0),i?.startChallenge()}function ie(xe){const ce=r?.location();return R&&!!ce&&n.available()&&!n.isAboard()&&!n.canBoard(xe)&&xe.y>=t-.3&&xe.distanceToSquared(ce)<=3.5**2}function y(xe){return L==="rowing"||!ie(xe)?!1:(ee(),K=3,!0)}function ze(xe){if(L=xe,e.removeAttribute("data-rowing"),X=6,i?.finishChallenge(),j=xe==="success"&&k>0&&(!ae||k<ae),j){ae=k;try{$o.setItem(Ie(),String(ae))}catch{}}xe==="timeout"&&n.setSparkBoost(0)}const I=new AbortController,{signal:Xe}=I;function me(){if(!(!R||!n.available()||!n.isAboard())){if(!n.relaunch()){de=2;return}ue()}}window.addEventListener("summer:restart",ue,{signal:Xe}),window.addEventListener("keydown",xe=>{xe.code!=="KeyR"||xe.repeat||xe.isComposing||xe.ctrlKey||xe.altKey||xe.metaKey||xe.defaultPrevented||xe.target instanceof HTMLElement&&xe.target.matches("input,textarea,[contenteditable=true]")||me()},{signal:Xe}),window.addEventListener("summer:walk",xe=>{const ce=xe.detail;ce?.code==="KeyR"&&ce.down&&ce.captured!==!1&&me()},{signal:Xe});function _(xe,ce,Ne,Ee,Ze){if(be(Ze),!R)return;const se=n.isAboard(),U=n.available()&&!document.hidden;se&&!he&&(K=4),e.hasAttribute("data-rowing")!==(L==="rowing")&&e.toggleAttribute("data-rowing",L==="rowing"),he=se,L==="rowing"&&i?.syncChallenge?.(1-N/z);const D=!!Ze&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),Z=U?ce:0,pe=U&&ie(Ee),Ce=r?.location(),Me=!se&&(L==="rowing"||D),qe=Me||!Ce;p.visible=!se&&!n.canBoard(Ee)&&(Me||U&&(!!Ce||Ee.z<-3)),p.visible&&(qe?p.position.fromArray(n.state().position):p.position.copy(Ce),p.position.y+=(qe?1.36:2.15)+.12*Math.sin(xe*3),p.rotation.y=xe*2);const Ye=r0[C],fe=Ye[H];if(K=Math.max(0,K-Z),de=Math.max(0,de-Z),q=Math.max(0,q-Z),L==="rowing"&&(N=Math.max(0,N-Z),H>0&&(k+=Z),N||ze("timeout")),U&&se&&fe&&(L==="ready"||L==="rowing")&&Math.hypot(Ee.x-fe[0],Ee.z-fe[1])<1.55){L==="ready"&&ee(),H++,q=.75,n.setSparkBoost(Math.min(H,4)*.75);const We=H===Ye.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:H,final:We}})),E.position.set(fe[0],t,fe[1]),E.visible=!0,v=0,We&&ze("success")}if(P(ce),g.forEach(({beacon:We,jewel:$,glow:_e,ring:W,size:J},le)=>{const De=Ye[H+le];if(We.visible=!!De&&(L==="ready"&&(se||D)||L==="rowing"),!We.visible)return;We.position.set(De[0],t,De[1]);const He=Math.sin(xe*4+le*1.5);$.position.y=_e.position.y=1.12+.16*He,$.rotation.set(.23*Math.sin(xe),xe*2,0),_e.scale.setScalar((2.3+.25*He)*J),W.scale.setScalar(1.39+.13*He)}),!U){S.hidden=!0;return}if(de)return T("Clear the launch spot to retry","#ffc1a5");if(L==="success"||L==="timeout")if(X-=ce,X<=0)ue();else{const We=se?"   ·   R to retry":pe?"   ·   E to retry":"";return L==="timeout"?T("Time’s up"+We,"#ffc1a5"):T((j?"Personal best   ":"Finished   ")+o0(k)+We,"#baffcf")}if(L==="rowing"){let We="";if(!se)We=n.canBoard(Ee)?"":"Reach the boat";else{const[$,_e]=Ye[H],W=n.state().heading,J=Math.atan2(Ee.x-$,Ee.z-_e)-W,le=Math.atan2(Math.sin(J),Math.cos(J));We=Math.abs(le)>.51?le>0?"← Left":"Right →":q?"Boost":""}return T([H+" / "+Ye.length,Math.ceil(N)+"s",We].filter(Boolean).join("   ·   "),N<=6?"#ffc1a5":"#ffe3a4")}if(pe)return T("E   ·   Start the rowing challenge");if(se&&K)return T("Row through the gold spark"+(ae?"   ·   Best "+o0(ae):""));T("")}function V(){return{phase:L,route:C,seconds:z,remaining:N,elapsed:k,collected:H,feedback:q,resultTime:X,showIntro:K,wasAboard:he,record:j}}return{collision:!1,talk:y,update:_,reset:ue,snapshot:V,state:()=>({phase:L,route:C,enabled:R,collected:H,total:r0[C].length,remaining:N,elapsed:k,best:ae}),restore(xe){L=xe.phase,C=xe.route??"sprint",z=xe.seconds??34,N=xe.remaining??z,k=xe.elapsed??0,H=xe.collected,q=xe.feedback,X=xe.resultTime,K=xe.showIntro,he=xe.wasAboard??n.isAboard(),j=xe.record??!1,Be(),E.visible=p.visible=!1,g.forEach(ce=>{ce.beacon.visible=!1}),e.toggleAttribute("data-rowing",L==="rowing"),L==="rowing"?(i?.syncChallenge?.(1-N/z),n.setSparkBoost(Math.min(H,4)*.75)):i?.finishChallenge()},dispose(){I.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),S.remove(),E.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),M.dispose(),x.dispose()}}}const Ph={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},Ju=["base","walls","wood","roof"],WM=new Mh;function XM(s){const[e,t,n]=Ph[s],i=new jt(1,1,1,0),r=new xt(t);let o=2;function a(u){const f=WM.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=An),f.wrapS=f.wrapT=Ms,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const a0=new Map;function ec(s){const e=a0.get(s)??XM(s);return a0.set(s,e),e}function qM(s,e=16777215){const t=ec(s),n=new Xn({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new tt(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",It.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const bl={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function YM(){bl.cottage.forEach(ec);const s=setTimeout(()=>Object.keys(Ph).forEach(ec),1200);return()=>clearTimeout(s)}const Qu=new WeakMap;function jM(s,e="cottage",t,n){const r=(Object.hasOwn(bl,e)?bl[e]:bl.cottage).map((c,l)=>{const u=t?.[Ju[l]];return ec(u&&Object.hasOwn(Ph,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=Qu.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new xt)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[Ju[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new jt(c.roughness,c.metal,c.relief,u))}),!Qu.has(s)&&(Qu.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";Ju.forEach((d,m)=>{l+=`uniform sampler2D base${m}, relief${m};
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
      `)})}const Ia=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function $M(s,e,t,n,i){const r=new et;r.name="Rowboat";const o=new O(1.9,e,-12.6),a=1.25;for(let $=0;$<10&&!Ee(o.x,o.z,a,!0);$++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=ec("planks"),u=new Xn({map:c,color:2262916,roughness:.7}),f=new Xn({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),d=new Xn({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),m=new Xn({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),x=new Xn({color:"#e1cc9b",map:c,roughness:.75}),M=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],g=[];for(const[$,_e,W,J]of M)for(const[le,De]of Ia)g.push(le*$,W+J*(Math.abs(De)/1.86)**2,De*_e);const p=new on,E=[],b=[],v=Ia.length,P=[0];for(let $=0;$<v;$++){const[_e,W]=Ia[$],[J,le]=Ia[($+1)%v];P.push(P[$]+Math.hypot(J-_e,le-W))}const S=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[$,_e]of[0,0,4,0,1,1,1,2].entries()){const W=E.length;for(let J=0;J<v;J++){const le=$*v+J,De=$*v+(J+1)%v;E.push(le,le+v,De+v,le,De+v,De);const He=4*P[J]/P[v],$e=4*P[J+1]/P[v],Y=S[$],Oe=S[$+1];b.push(He,Y,He,Oe,$e,Oe,He,Y,$e,Oe,$e,Y)}p.addGroup(W,E.length-W,_e)}for(const[$,_e,W]of[[0,-.3,0],[M.length-1,.105,3]]){const J=g.length/3;g.push(0,_e,0);const le=E.length;for(let De=0;De<v;De++){const He=$*v+De,$e=$*v+(De+1)%v;$===0?E.push(J,He,$e):E.push(J,$e,He)}for(const De of E.slice(le))b.push(g[3*De+2]/1.9,g[3*De]/.42);p.addGroup(le,E.length-le,W)}p.setAttribute("position",new $t(g,3)),p.setIndex(E),p.computeVertexNormals();const T=p.toNonIndexed();T.setAttribute("uv",new $t(b,2));const L=[u,f,d,m,x],C=new lt(T,L);C.name="Painted hull",r.add(C);const R=[];function z($,_e,W,J,le,De,He,$e=r){const Y=new $s(le,De,He),{position:Oe,normal:ve,uv:Te}=Y.attributes,je=le>He;for(let ft=0;ft<Oe.count;ft++){const _t=je?Oe.getX(ft):Oe.getZ(ft),Bt=je?Oe.getZ(ft):Oe.getX(ft),Ct=Oe.getY(ft),St=Math.abs(je?ve.getX(ft):ve.getZ(ft))>.5,Wt=Math.abs(ve.getY(ft))<.5;Te.setXY(ft,(St?Bt:_t)/1.8+_e*1.7+J*.48,(Wt?Ct+Bt:Bt)/.37+_e*2.1+J*.65)}R.push(Y);const Je=new lt(Y,$);Je.position.set(_e,W,J),$e.add(Je)}for(const[$,_e,W]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])z(d,0,.245,$,_e,.045,W*.65),z(m,0,.3,$,_e,.074,W);for(const[$,_e]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])z(f,$,.12,-.015,.148,.033,_e);const N=new Nl;N.moveTo(.68,-.027),N.lineTo(.91,-.081),N.quadraticCurveTo(1.35,-.13,1.43,-.089),N.quadraticCurveTo(1.48,0,1.43,.089),N.quadraticCurveTo(1.35,.13,.91,.081),N.lineTo(.68,.027),N.closePath();const k=new nc(N,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),H=new Vi(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const $ of[k,H]){const{position:_e,uv:W}=$.attributes;for(let J=0;J<_e.count;J++)W.setXY(J,_e.getX(J)/1.8+.22,$===H?W.getX(J)*.32:_e.getZ(J)/.37+.25)}const q=[-1,1].map($=>{const _e=new et;_e.name="Oar",_e.rotation.order="YXZ";const W=new lt(H,d);return W.position.x=.12,_e.add(W,new lt(k,f)),r.add(_e),z(d,$*.755,.451,.09,.087,.052,.17),{pivot:_e,side:$}}),X=new AbortController,{signal:K}=X,j=document.createElement("div");j.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",j.hidden=!0,t.append(j),s.add(r);let ae="";function he($){if($!==ae&&(ae=$,j.hidden=!$,!!$)){j.style.bottom=de?"10px":"54px",j.replaceChildren();for(const _e of $.split("|")){const[W,J]=_e.split(":"),le=document.createElement("kbd");le.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",j.childNodes.length&&(le.style.marginLeft="12px"),le.textContent=W,j.append(le,J)}}}let de=!1,Ie=0,Be=0,ue=0,be=0,ee=0,ie=!1,y=!1,ze=!1,I=!1,Xe=0,me=0;const _=()=>ie&&!y&&!ze&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",$=>{const _e=$.detail;y=!!_e?.underwater,ze=!!_e?.flying},{signal:K});function V($){return!de&&!ze&&!y&&Math.hypot($.x-r.position.x,$.z-r.position.z)<=2.85&&Math.abs($.y-e)<1.65}function xe($,_e){const W=$-r.position.x,J=_e-r.position.z;if(W*W+J*J>5)return!1;const le=Math.cos(r.rotation.y),De=Math.sin(r.rotation.y),He=W*le-J*De,$e=W*De+J*le,Y=$e-oi.clamp($e,-1.02,.72);return He*He+Y*Y<1.07*1.07}const ce=new O;function Ne($){if(!de)return!1;let _e=!1,W=!1;e:for(let J=1.32;J<2.85;J+=.24)for(let le=0;le<18;le++){const De=r.rotation.y+le*Math.PI/9,He=r.position.x+Math.cos(De)*J,$e=r.position.z-Math.sin(De)*J,Y=n(He,$e);if(!(xe(He,$e)||Y>e+1.1||i(He,$e,Math.max(Y,e-1.3),1.62))){if(Y>=e){$.set(He,Y,$e),W=!0;break e}_e||(ce.set(He,Math.max(Y,e-1.3),$e),_e=!0)}}return!W&&!_e?!1:(W||$.copy(ce),de=!1,t.removeAttribute("data-riding"),Ie=Be=be=ee=0,!0)}function Ee($,_e,W,J=!1){const le=Math.sin(W),De=Math.cos(W);for(const[He,$e]of Ia){const Y=$+.8*(He*De+$e*le),Oe=_e+.8*($e*De-He*le);if(n(Y,Oe)>=e-.23||!J&&i(Y,Oe,e-.3,1.6))return!1}return!0}function Ze($){const{position:_e,interact:W,throttle:J,steer:le,dt:De}=$;if(ie=$.active,I=V(_e),W&&_()){if(I)de=!0,t.setAttribute("data-riding","");else if(de){if(Ne(_e))return;Xe=2}}if(de){if(_()){ee=le,be=oi.damp(be,Math.max(Math.abs(J),Math.abs(le)*.7),6,De);const He=(5.4+.55*Be)*be,$e=ue;ue+=De*(J<0?-1:1)*He;const Y=le?Math.PI:2*Math.PI;be>.28&&Math.floor($e/Y)!==Math.floor(ue/Y)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:be})),Ie=oi.damp(Ie,J*(J<0?2.05:3.8+Be),2.2,De);const Oe=r.rotation.y-le*(1.1+Math.abs(Ie)*.14)*De,ve=r.position.x-Math.sin(Oe)*Ie*De,Te=r.position.z-Math.cos(Oe)*Ie*De;(Math.abs(Ie)>.002||le)&&(Ee(ve,Te,Oe)?(r.position.x=ve,r.position.z=Te,r.rotation.y=Oe,me=0):(J>0&&(me=1.25),Ie=0,le&&Ee(r.position.x,r.position.z,Oe)&&(r.rotation.y=Oe)))}else Ie=ee=be=0;return Xe=Math.max(0,Xe-De),me=Math.max(0,me-De),_e.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const se=new sc(.84,1,18).rotateX(-Math.PI/2),U=new Rn({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),D=new Gi(se,U,40);D.frustumCulled=!1,D.count=0,s.add(D);const Z=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),pe=new fn;let Ce=0,Me=0,qe=0;function Ye($){const _e=oi.clamp($-qe,0,.1);if(qe=$,de&&be>.15&&$-Me>.064){Me=$;const J=Math.sin(r.rotation.y),le=Math.cos(r.rotation.y);for(const{pivot:De,side:He}of q){const $e=De.rotation.z<-.29,Y=He*($e?1.94:.61),Oe=$e?-.32*Math.sin(ue):1.3,ve=Z[Ce++%Z.length];ve.x=r.position.x+Y*le+Oe*J,ve.z=r.position.z-Y*J+Oe*le,ve.dx=le*He*.38+J*Ie*.12,ve.dz=-J*He*.38+le*Ie*.12,ve.age=0}}let W=0;for(const J of Z){if(J.age>=1.2)continue;J.age+=_e;const le=Math.min(1,J.age/1.2);pe.position.set(J.x+J.dx*le,e+.045,J.z+J.dz*le),pe.scale.setScalar((.055+le*.72)*(1-le)),pe.updateMatrix(),D.setMatrixAt(W++,pe.matrix)}D.count=W,D.visible=W>0,W&&(D.instanceMatrix.needsUpdate=!0)}function fe(){de=I=!1,r.position.copy(o),r.rotation.y=a,Ie=Be=be=ue=ee=Xe=me=0;for(const $ of Z)$.age=2;D.count=0,D.visible=!1,t.removeAttribute("data-riding"),he("")}function We(){if(!de||!_())return!1;const $=Math.sin(a),_e=Math.cos(a);for(let W=0;W<=8;W++){const J=o.x-W*.45*$,le=o.z-W*.45*_e;if(Ee(J,le,a))return fe(),r.position.set(J,e,le),de=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",fe,{signal:K}),{control:Ze,canBoard:V,disembark:Ne,reset:fe,available:_,relaunch:We,blocks:($,_e,W=e,J=1.62)=>!de&&W+J>e-.49&&W<e+.58&&xe($,_e),isAboard:()=>de,setSparkBoost($){Be=$},snapshot:()=>({aboard:de,position:r.position.clone(),heading:r.rotation.y,speed:Ie,stroke:ue,effort:be,steer:ee,sparkBoost:Be,underwater:y,flying:ze}),restore($){for(const _e of Z)_e.age=2;D.count=0,D.visible=!1,Xe=me=0,r.position.copy($.position),r.rotation.y=$.heading,t.toggleAttribute("data-riding",$.aboard),{aboard:de,speed:Ie,stroke:ue,effort:be,steer:ee,sparkBoost:Be=0,underwater:y=!1,flying:ze=!1}=$},state:()=>({aboard:de,position:r.position.toArray(),heading:r.rotation.y}),update($,_e=!1){t.hasAttribute("data-riding")!==de&&t.toggleAttribute("data-riding",de),_()?he(de?Xe?"S:Back into open water":me?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(_e||t.clientWidth<410?"":"|Tab:Chat"):I?"E:Board rowboat":""):he(""),r.position.y=e+.025*Math.sin($*1.35),r.rotation.x=.017*Math.sin($*1.1+.4),r.rotation.z=.024*Math.sin($*1.48)-(de?ee*be*.022:0);for(const{pivot:W,side:J}of q)if(de){const le=ue+(J*ee>0?Math.PI:0);W.position.set(J*.766,.47,.09),W.rotation.y=(J<0?Math.PI:0)+J*Math.sin(le)*be*.58,W.rotation.z=-.14-Math.cos(le)*be*.3}else W.position.set(J*.415,.378,.61),W.rotation.y=Math.PI/2,W.rotation.z=0;Ye($)},dispose(){X.abort(),t.removeAttribute("data-riding"),s.remove(r,D),se.dispose(),U.dispose(),D.dispose(),p.dispose(),j.remove(),T.dispose();for(const $ of R)$.dispose();k.dispose(),H.dispose();for(const $ of L)$.dispose()}}}const KM=`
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
`,ZM=`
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
`;function JM(s,e){const t={value:0},n=new Bn({vertexShader:KM,fragmentShader:ZM,side:Ai,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,d=r()*2*Math.PI,m=Math.cos(d)*f,x=Math.sin(d)*f,M=r(),g=2+Math.floor(r()*6);for(let p=0;p<g;p++){const E=m+r()-.5,b=x+r()-.5,v=e(E,b);v<-.15||Math.hypot(e(E+.2,b)-v,e(E,b+.2)-v)>.095||o.push(E,v-.06,b,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?M:r())}}const a=new Vx;a.setAttribute("position",new $t([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new ev(new Float32Array(o),8);a.setAttribute("root",new Gr(c,4,0)),a.setAttribute("tilt",new Gr(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new rs(new O,35);const l=new lt(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const ul=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],QM=`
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
`,ew=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function tw(s,e){const t=e.parentElement,n=new AbortController,i=new jt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function d(P,S,T){const L=s.getObjectByName(P);if(!(L instanceof lt)||r.has(L))return;const C=L.material;if(!(C instanceof Bn))return;const R=C.fragmentShader,z="#include <colorspace_fragment>";if(!R.includes(T)||!R.includes(z))return;C.uniforms.summerSky={value:i};const N=`uniform vec4 summerSky;
`+R.replace(z,S+`
`+z);C.fragmentShader=N,C.needsUpdate=!0,r.set(L,()=>{C.fragmentShader===N&&(C.fragmentShader=R,delete C.uniforms.summerSky,C.needsUpdate=!0)})}function m(){for(const[P,S]of r)P.parent||(S(),r.delete(P));d("Clouds",QM,"float cover = smoothstep"),d("High country",ew,"vec3 mist = mix"),d("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function x(){const P=s.getObjectByName("Valley"),S=P?.children.find(C=>C instanceof Mr),T=P?.children.find(C=>C instanceof Qa);if(!(S instanceof Mr&&T instanceof Qa))return;const L={lamp:S.color.clone(),power:S.intensity,high:T.color.clone(),low:T.groundColor.clone(),fill:T.intensity};return{group:P,apply(C){const R=ul[C],z=R.id==="day"?L:R;S.color.set(z.lamp),S.intensity=z.power,T.color.set(z.high),T.groundColor.set(z.low),T.intensity=z.fill}}}let M,g,p;function E(P){if(f&&(m(),M?.group?.parent||(M=x())),s.fog instanceof br&&s.fog.name!=="Water"&&s.fog!==g&&(g=s.fog,p={fog:g.color.clone(),near:g.near,far:g.far},c=-1),c===P)return;const S=ul[P];M?.apply(P);const T=S.id==="day"?p:S;g&&T&&(g.color.set(T.fog),g.near=T.near,g.far=T.far);const L=s.getObjectByName("Lake");if(L instanceof lt&&L.material instanceof Bn){const C=L.material.uniforms;C.glitterTint?.value.set(S.glitter),C.lakeTint?.value.set(S.water)}i.set(0,0,0,0).setComponent(P,1),c=P}function b(){}const v=P=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(P.child.name)&&(f=!0)};return s.addEventListener("childadded",v),s.addEventListener("childremoved",v),window.addEventListener("blur",b,{signal:n.signal}),window.addEventListener("summer:walk",P=>{const{code:S,down:T,captured:L}=P.detail??{};if(L===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(P,S){o=P;const T=Math.max(0,ul.findIndex(L=>L.id===S));(T!==a||T===l||performance.now()>u)&&(l=-1),a=T,E(l>=0?l:a)},state:()=>ul[a].id,dispose(){n.abort(),s.removeEventListener("childadded",v),s.removeEventListener("childremoved",v),c>0&&E(0);for(const P of r.values())P();r.clear()}}}const{sin:ef,cos:nw,PI:tf,hypot:iw}=Math,c0=30;function sw(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=l0(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=l0(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function l0(s,e,t,n){const i=new et;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((se,U)=>new O(se,c0,30-U*21)),o=r.length-1,a=new Xn({color:6903148,flatShading:!0}),c=new Xn({color:8761973,flatShading:!0}),l=new Rn({color:16764248}),u=new Rn({color:16775900}),f=new Rn({color:5893628}),d=new ic(1),m=new ko(1,.018,5,40),x=new Vi(1,1.04,.42,12),M=new Vi(1,.5,2.6,12),g=new et,p=[4.9,4.8,4.45,4,3.7,3.35];for(const[se,U]of r.entries()){const D=new et,Z=p[se];D.position.copy(U);const pe=new lt(M,a),Ce=new lt(x,c);Ce.position.y=-.21,Ce.scale.set(Z,1,Z),pe.position.y=-1.72,pe.scale.set(Z*1.04,1,Z*1.04);const Me=new lt(m,se===o?l:u);Me.scale.setScalar(Z*.89),Me.rotation.x=tf/2,D.add(pe,Ce,Me);for(let qe=0;qe<8;qe++){const Ye=qe*tf/4,fe=new lt(d,qe%4===0?f:a);fe.position.set(nw(Ye)*Z*.45,-2.5,ef(Ye)*Z*.45),fe.scale.set(1.24,2+.8*ef(se*19+qe*4),1.24),D.add(fe)}i.add(D)}const E=new lt(d,l),b=new lt(m,u);E.scale.set(.48,.95,.48),b.scale.setScalar(1.08),g.add(E,b);const v=new lt(m,f);v.rotation.x=tf/2;const P=new lt(new Vi(.044,.024,1,6),f),S=new O(0,1,0),T=new O;i.add(g,v,P),s.add(i);const L=t.parentElement,C=document.createElement("div");C.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",L.append(C);const R=new AbortController,z={signal:R.signal};let N="available",k=!1,H=0,q=0,X,K=0,j=!1,ae=0,he=!1;const de="summer.swing.relay.v1";try{ae=Number($o.getItem(de))||0}catch{}const Ie=r[0].clone(),Be=Ie.clone(),ue=Ie.clone();let be=0,ee=0,ie=0,y=0,ze=1;const I=()=>n.riding()||L.hasAttribute("data-rowing")||L.hasAttribute("data-hand")||L.hasAttribute("data-direction"),Xe=se=>se.toFixed(2)+"s";function me(){if(X){const se=n.snapshot();n.restore({...X,nativeCapture:se.nativeCapture,keys:[],playing:se.playing}),X=void 0}N="available",j=!1,L.removeAttribute("data-swing"),P.visible=!1}function _(){if(N=H===o?"finished":"ready",K=0,H===o){if(he=!ae||q<ae,he){ae=q;try{$o.setItem(de,String(ae))}catch{}}return}Be.copy(Ie),ue.subVectors(r[H+1],Be),ze=ue.length()/21.5,ue.normalize(),g.position.copy(Be).addScaledVector(ue,9*ze),g.position.y+=7+1.25,v.position.copy(r[H+1]),v.position.y+=.1}function V(){X??=n.snapshot(),H=0,q=0,j=!1,Ie.copy(r[0]),L.setAttribute("data-swing",""),_();const se=n.snapshot(),U=Math.atan2(-ue.x,-ue.z);n.restore({...se,yaw:U,targetYaw:U,pitch:-.12,targetPitch:-.12})}function xe(se,U){if(se==="KeyQ"&&!U){j=!1;return}if(!(!U||!n.captured()&&!k||I())){if(se==="KeyR"&&X){V();return}se!=="KeyQ"||j||(N==="available"&&V(),j=!0,N==="ready"&&(N="tethered",be=ee=y=K=0,ie=7))}}window.addEventListener("summer:walk",se=>{const U=se.detail;U?.captured===!1&&(j=!1),U?.code==="KeyB"&&U.down&&!k&&me(),U?.code&&xe(U.code,U.down)},z),window.addEventListener("keydown",se=>{!se.repeat&&!se.isComposing&&!se.ctrlKey&&!se.metaKey&&!se.altKey&&!se.defaultPrevented&&!(se.target instanceof HTMLElement&&se.target.matches("input,textarea,[contenteditable=true]"))&&xe(se.code,!0)},z),window.addEventListener("keyup",se=>xe(se.code,!1),z),window.addEventListener("blur",()=>{j=!1},z),window.addEventListener("summer:restart",()=>{X=void 0,me(),k&&V()},z);function ce(se){if(K+=se,N==="missed"){K>.53&&(Ie.copy(r[H]),_());return}if(N!=="tethered"&&N!=="coasting")return;N==="tethered"&&!j&&(N="coasting",y+=4.6,ie+=1.2);const U=9-be,D=7-ee,Z=iw(U,D)||.001,pe=(U*ie+D*y)/Z,Ce=N==="tethered"&&Z>9.4?Math.max(0,65*(Z-9.4)-5*pe):0;ie+=se*Ce*U/Z,y+=se*(Ce*D/Z-16),be+=ie*se;const Me=ee;ee+=y*se,Ie.copy(Be).addScaledVector(ue,be*ze),Ie.y+=ee,N==="coasting"&&Me>=0&&ee<=0&&Math.abs(21.5-be)*ze<p[H+1]*.92?(Ie.y=c0,H++,_()):(ee<-7||K>3.35||be>27)&&(N="missed",K=0)}function Ne(se,U){k!==U&&(k=U,me(),U&&!I()&&V()),X&&I()&&me();const D=k||n.captured();if(!!X&&D){N!=="finished"&&(H>0||N!=="ready")&&(q+=se);const qe=Math.ceil(se*120);for(let Ye=0;Ye<qe;Ye++)ce(se/qe)}if(X){const qe=n.snapshot();n.restore({...qe,position:Ie.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const pe=N==="tethered"&&K>=1.09&&K<1.87;if(E.rotation.y+=se*2,g.visible=v.visible=!!X&&N!=="finished",v.scale.setScalar((p[H+1]??1)*(.62+.06*ef(6*K))),P.visible=N==="tethered",P.visible&&(T.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),P.position.lerpVectors(T,g.position,.5),T.subVectors(g.position,T),P.scale.y=T.length(),P.quaternion.setFromUnitVectors(S,T.normalize()),P.material=pe?l:f),C.hidden=!D||I(),C.hidden)return;const Ce=N==="available"?"Hold Q to swing across the sky islands":N==="finished"?(he?"Personal best  ":"Finished  ")+Xe(q)+"   ·   R to retry":N==="missed"?"Missed   ·   Back to the last island":N==="tethered"?pe?"Release Q now":K<1.09?"Hold Q…":"Too late":N==="coasting"?"Coasting":"Hold Q to swing";C.style.color=pe?"#ffe388":"#fff";const Me=X&&N!=="finished"?H+" / "+o+"   ·   "+Ce+"   ·   "+Xe(q):Ce;C.textContent!==Me&&(C.textContent=Me)}function Ee(){if(X)return{home:X,phase:N,index:H,elapsed:q,age:K,record:he,horizontal:be,vertical:ee,vx:ie,vy:y,start:Be.clone(),position:Ie.clone()}}function Ze(se){X=se.home,H=se.index,H<o&&(Ie.copy(se.start),_()),Ie.copy(se.position),{phase:N,elapsed:q,age:K,record:he,horizontal:be,vertical:ee,vx:ie,vy:y}=se,j=!1,L.setAttribute("data-swing",""),Ne(0,!1)}return{save:Ee,resume:Ze,state:()=>({phase:N,index:H,total:o,elapsed:q,best:ae}),update:Ne,dispose(){R.abort(),me(),C.remove(),i.removeFromParent();for(const se of[a,c,l,u,f,d,m,x,M,P.geometry])se.dispose()}}}const rn="#613925",ki="#ac6739",mr="#356564",ys="#efc58b",Ti="#84786c",ts="#ffebc4",Or="#4d4745",Lh="#b54f32",xm=["",rn,ki,mr,ys,Ti,ts,Or,Lh];function Da(...s){return[new xt,...s.map((e,t)=>{const n=new xt(xm[t+1]),i=new xt(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const nf={cottage:Da(rn,ki,mr,ys,Ti,ts,Or,Lh),brick:Da("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:Da("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:Da("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:Da("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},rw=new $s,{sin:yi,cos:Br,atan2:Ml,hypot:u0}=Math,Nr=Ml(1.84,2.7),vs=.72,zo=.35,zi=s=>.86*(1-s*s/25),vm=.712,Lo=1.968,Ih=new WeakMap;function ow(s,e,t){const n=Ih.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*yi(n.age*11)+.07*yi(n.age*19);else if(!n.phase)return;const o=yi(s.rotation.y),a=Br(s.rotation.y),c=i*a-r*o,l=i*o+r*a-Lo,u=c*c+l*l,f=e.y-s.position.y,d=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);d&&!n.phase&&(n.swing=l<0?-1:1),n.open=d;const m=oi.clamp(n.phase+t*(d?4:-2.1),0,1);if(n.phase===m)return;n.phase=m;const x=n.swing*Math.PI*.5*m*m*(3-2*m);return n.leaves[0].rotation.y=x,n.leaves[1].rotation.y=-x,!0}function aw(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??zo,u=l+o+.13;function f(g,p){const E=Math.max(0,g),b=Math.max(0,p);return E===0&&b===0||E*E+b*b<n*n}if(s==="tower"){if(l>9.42)return!1;const g=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(g+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,zi(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const g=Math.max(0,zi(t));return u<g-.39?!1:r!==void 0&&l<g-.06&&u>g-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(vs-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const d=i&&Ih.get(i);if(!d||l>=2.55)return!1;const m=d.leaves[0].rotation.y,x=vm-a,M=t-Lo;return f(Math.abs(x*Br(m)-M*yi(m)-.354)-.35,Math.abs(x*yi(m)+M*Br(m))-.061)}function cw(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,zi(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return zo;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(zo+n)*(3.14-t)/.98-n}}function ym(s,e="cottage",t,n=new Xn({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(nf,e)?nf[e]:nf.cottage;return jM(n,e,t,i),n}function lw(s,e,t){const n=s.children.find(i=>i instanceof lt&&i.geometry.hasAttribute("finishStyle"));n instanceof lt&&n.material instanceof Xn&&ym(s.name,e,t,n.material)}function uw(s,e,t,n,i=0,r=0){const o=new et;o.name=s;const a=e||Lh,c=ym(s,t,n);s==="house"&&(c.shadowSide=bs);const l=new Xn({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],d=[],m=[],x=new O,M=new xt,g=new O,p=new ss;function E(N,k,H,q,X,K=1,j=1,ae=1,he=0,de=0,Ie=1,Be=!1){M.set(k).multiplyScalar(Ie);const ue=N.attributes.position,be=s==="bridge"&&k===e,ee=Be?4:[rn,ki,mr,ys].includes(k)||be?3:k===ts?2:k===Ti||k===Or?1:k==="#98472d"?5:0,ie=be||Be&&e?0:Math.max(0,xm.indexOf(k)),y=K>=j&&K>=ae?0:j>=ae?1:2,ze=N instanceof Vi?N.parameters:void 0,I=ze?Math.PI*(ze.radiusTop+ze.radiusBottom):0;p.set(0,de,he,"YZX");const Xe=new Ss().setFromEuler(p);for(let me=0;me<(N.index?.count??ue.count);me++){const _=N.index?.getX(me)??me;x.fromBufferAttribute(ue,_),x.set(x.x*K,x.y*j,x.z*ae),g.fromBufferAttribute(N.attributes.normal,_);const V=ee===3&&!ze;if(V){const Ne=g.x?0:g.y?1:2,Ee=Ne===y?(y+1)%3:y,Ze=x.getComponent(Ee),se=x.getComponent(3-Ne-Ee);d.push(Ze+H*.71+X,se+q*.37+H-X*.23,0)}const xe=Be&&he&&g.y;if(x.applyQuaternion(Xe),!V)if(ze&&Math.abs(g.y)<.9999)d.push(N.attributes.uv.getX(_),x.y+q,I);else if(xe){const Ne=Math.abs(x.x+H)*Br(Nr)+(4.9-x.y-q)*yi(Nr);d.push(x.z+X,-Ne*.325/.34,0)}else{g.applyQuaternion(Xe);const Ne=Math.abs(g.y)>.65,Ee=Ne||Math.abs(g.z)>Math.abs(g.x)?x.x+H:x.z+X;d.push(Ee,Ne?x.z+X:x.y+q,0)}m.push(ee,ie),u.push(x.x+H,x.y+q,x.z+X);let ce=1;if(s==="house"){const Ne=x.y+q;if(ee===2&&(ce-=.2*Math.max(0,1-Math.abs(Ne-2.91)*1.7)),Ne<=.38&&ee>0&&ee<4){const Ee=Math.max(Math.abs(x.x+H)/2.57,Math.abs(x.z+X)/1.98);ce-=.23*Math.min(1,Math.max(0,Ee-.5)*2)}}f.push(M.r*ce,M.g*ce,M.b*ce)}}function b(N,k,H,q,X,K,j,ae=0,he=0,de=1,Ie=!1){E(rw,N,k,H,q,X,K,j,ae,he,de,Ie)}function v(N,k=c){const H=new on;H.setAttribute("position",new $t(u,3)),H.setAttribute("color",new $t(f,3)),k===c&&(H.setAttribute("finishUv",new $t(d,3)),H.setAttribute("finishStyle",new $t(m,2))),H.computeVertexNormals(),H.computeBoundingBox();const q=new lt(H,k);return H.boundingBox.getCenter(q.position),H.center(),q.name=N,q.castShadow=q.receiveShadow=k===c,o.add(q),u.length=f.length=0,d.length=m.length=0,q}if(s==="bridge"){const N=Math.max(.32,i+.22);for(const k of[-5,5])b(Ti,0,.025-N/2,k,2.96,N,.78);v("Stone abutments");for(const k of[-1.13,1.13])for(let H=-5;H<5;H++){const q=zi(H+1)-zi(H);b(rn,k,zi(H+.5)-.18,H+.5,u0(1,q)+.04,.34,.23,Ml(q,1),-Math.PI/2)}v("Arched supports");for(let k=0;k<4;k++){for(let H=0;H<8;H++){const q=-5+(k*8+H+.5)*10/32;b(e||ki,0,zi(q)+.05,q,.304,.12,2.72,Ml(-1.72*q,25),-Math.PI/2,.95+.11*yi(H*8))}v("Deck "+(k+1))}for(const k of[-1.22,1.22]){for(let H=-5;H<=5;H+=2){if(b(rn,k,zi(H)+.51,H,.15,1.18,.15),b(ys,k,zi(H)+1.1,H,.2,.07,.2),H===5)continue;const q=zi(H+2)-zi(H);for(const X of[.47,.96])b(ki,k,zi(H)+q*.5+X,H+1,u0(2,q),.1,.12,Ml(q,2),-Math.PI/2)}v("Handrail")}return o}if(s==="tower"){let N=function(H,q,X,K,j,ae=!1){E(new Vi(Math.max(.01,K),X,j,16,1,!1,Math.PI),H,0,q,0,1,1,1,0,0,1,ae)};const k=Math.max(1,i+.95);N(Ti,.7-k/2,2.45,2.12,k),N(Or,.7,2.16,2.16,.18),v("Stone footing"),N(ts,2.05,2.05,1.85,2.6),b(rn,0,1.25,2,.99,2.2,.24),b(mr,0,1.19,2.14,.8,2,.07),b(Ti,0,.17-k/2,2.28,1.3,k,.65),v("Gate"),N(Ti,3.32,1.98,1.98,.23),N(ts,4.58,1.85,1.8,2.4),N(rn,5.76,1.9,2.25,.42),v("Keep");for(let H=0;H<8;H++){const q=H*Math.PI/4;b(rn,1.82*yi(q),4.65,1.82*Br(q),.62,1.36,.15,0,q)}v("Window recesses");for(let H=0;H<8;H++){const q=H*Math.PI/4;b(ys,1.91*yi(q),4.65,1.91*Br(q),.36,1.11,.04,0,q)}v("Lanterns",l);for(let H=0;H<7;H++)N(a,6+H*.42,2.51-H*.34,1.98-H*.34,.48,!0);return N(ys,9,.15,.01,.8),v("Spire"),o}const P=Math.max(i,r,.15)+.35;b(Ti,0,(.29-P)/2,0,5.52,P+.29,4.3);for(let N=0;N<3;N++){const k=(N+1)*(zo+r)/3-r;b(Ti,0,(k-P)/2,2.975-N*.33,1.9,P+k,.34)}v("Stone footing");for(let N=0;N<16;N++){const k=(7*N%13-6)*.24;for(const[H,q]of[[-2.625,k],[k,2.625]])b(ki,(H+q)/2,zo-.035,(N-7.5)*.27,q-H-.004,.07,.266,0,0,.84+.12*yi(N*9+H))}v("Floorboards");for(const N of[-1,1]){let k=function(X,K,j,ae){b(ts,(X+K)/2,(ae+j)/2,N*1.98,K-X,ae-j,.24)};const H=N>0?[[-2.7,-vs],[vs,2.7]]:[[-2.7,2.7]];for(const[X,K]of H)k(X,K,zo,1.15),k(X,K,2.23,2.92);for(const[X,K]of[[-2.7,-2.18],[-1.18,-vs],[vs,1.18],[2.18,2.7]])k(X,K,1.15,2.23);N>0?k(-vs,vs,2.55,2.92):k(-vs,vs,1.15,2.23);const q=N*2.56;b(ts,q,.75,0,.28,.8,3.72),b(ts,q,2.575,0,.28,.69,3.72),b(ts,q,1.69,-1.055,.28,1.08,1.61),b(ts,q,1.69,1.305,.28,1.08,1.11)}const S=new Nl;S.moveTo(-2.7,0),S.lineTo(2.7,0),S.lineTo(0,1.84),S.closePath(),E(new nc(S,{depth:4.2,bevelEnabled:!1}),ts,0,2.91,-2.1),v("Lime plaster"),b(ki,0,2.895,0,5.24,.08,4.04);for(const N of[-1,1]){for(const k of[-2.65,-.79,.79,2.65])b(rn,k,1.64,N*2.12,.14,2.64,.14);for(const k of[.36,2.88]){if(N>0&&k<1)for(const H of[-1,1])b(rn,H*1.77,k,2.12,2.1,.18,.17);else b(rn,0,k,N*2.12,5.65,.18,.17);b(rn,N*2.68,k,0,.16,.18,4.3)}b(rn,N*1.39,3.44,2.13,1.56,.13,.13,-N*.72),b(rn,N*.56,3.56,2.13,.11,1.35,.14)}for(const N of[-1.78,-.64,.64,1.78])b(rn,0,2.8,N,5.18,.15,.15);v("Oak frame"),b(rn,0,2.63,2.04,1.78,.16,.39);for(const N of[-1,1])b(rn,N*.79,1.45,1.965,.14,2.2,.3);b(ki,0,2.72,2.42,1.82,.11,.83),b(rn,0,2.68,2.81,1.9,.13,.08),b(ki,0,.36,2.025,1.45,.025,.44),v("Lintel and threshold");const T=[],L=vs/5;for(const N of[-1,1]){const k=N*vm;for(let q=0;q<5;q++)b(mr,N*(q+.5)*L,1.45,Lo,L,2.2,.07,0,0,.88+.05*q);for(const q of[-1,1]){const X=Lo+.045*q;for(const K of[.49,1.2,2.39])b(mr,N*.358,K,X,.69,.095,.028);for(const K of[.053,.66])b(mr,N*K,1.45,X,.066,2.16,.024);for(const K of[.61,2.28]){b(Or,N*.48,K,X+q*.02,.44,.045,.025);for(const j of[.29,.59])b(ys,N*j,K,X+q*.037,.023,.023,.012)}b(Or,N*.114,1.376,X,.074,.21,.026),b(ys,N*.114,1.4,X+q*.045,.065,.065,.073)}const H=v("Painted door");H.geometry.translate(H.position.x-k,H.position.y,H.position.z-Lo),H.position.set(k,0,Lo),T.push(H)}for(const N of[-2.12,-.88])for(const k of[-1.78,-1.31])b(rn,N,.704,k,.083,.73,.083);b(rn,-1.5,.98,-1.54,1.36,.14,.54),b(ki,-1.5,1.087,-1.54,1.47,.08,.65),b("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let N=0;N<4;N++)b(N%2?"#638e89":"#a76a39",-1.54+N*.059,1.137,-1.55+.035*yi(N*2),.115,.003,.056,0,N*.76);for(const N of[-.24,.24])b(ys,-1.45+N,1.15,-1.51,.04,.04,.38,0,.09);for(let N=0;N<3;N++){const k=1.13+N*.065;b(["#4a725d","#96422a","#415677"][N],-1.97,k+.033,-1.57,.269,.065,.35,0,.12*N),b("#fee4a3",-1.97,k+.033,-1.57,.262,.044,.358,0,.12*N)}b(Ti,1.6,.405,-1.51,1.24,.11,.69),b("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const N of[1.1,2.1])b(Ti,N,.79,-1.54,.21,.71,.59);b(Ti,1.6,1.22,-1.54,1.22,.21,.6),b(rn,1.6,1.38,-1.51,1.24,.105,.7);for(const N of[-1,1])b(rn,1.6,.56,-1.48,.76,.1,.12,.12*N,.38*N);b("#98472d",0,.358,-.08,2.16,.013,1.78);for(const N of[-1,1]){b("#ecc389",0,.366,-.08+.79*N,2.04,.003,.038),b("#ecc389",.995*N,.366,-.08,.038,.003,1.56);for(let k=0;k<15;k++)b("#ddad7a",-.98+k*.14,.357,-.08+.922*N,.048,.009,.076);for(let k=-3;k<=3;k++)b("#e69957",k*.247,.366,-.08+.58*N,.11,.003,.11,0,.785)}for(let N=0;N<3;N++){const k=.62-.17*N;b(["#ebba70","#69423b","#317674"][N],0,.367+N*.002,-.08,k,.002,k,0,.785)}v("Map table, kilim and fireplace");const C=new Il(1,1,6);for(let N=0;N<5;N++){const k=.19+Math.sin((N+1)*.51)*.27;E(C,N%2?"#ffac36":"#ffce59",1.34+N*.13,.57+k/2,-1.53,.099,k,.123,.2*yi(N))}const R=v("Glowing coals",l);R.geometry.translate(0,R.position.y-.57,0),R.position.y=.57,Ih.set(o,{leaves:T,phase:0,swing:1,open:!1,hearth:R,age:0});function z(N){function k(H,q,X){function K(j,ae,he,de,Ie,Be,ue){H?b(j,q*(2.56+de),he,X+ae,ue,Be,Ie):b(j,X+ae,he,q*(1.98+de),Ie,Be,ue)}if(N){K("#aed6ce",0,1.69,0,.93,1,.018);return}for(const j of[-1,1]){K(rn,j*.49,1.69,0,.075,1.13,.34),K(rn,0,1.69+j*.525,0,1.08,.08,.34),K(mr,j*.675,1.69,.2,.29,1.05,.08);for(const ae of[1.38,2])K(rn,j*.675,ae,.26,.295,.055,.04)}K(ki,0,1.1,.05,1.16,.1,.46),K(rn,0,1.69,0,.055,1,.09),K(rn,0,1.69,0,.94,.055,.09)}for(const H of[-1,1]){k(!0,H,.25);for(const q of[-1.68,1.68])k(!1,H,q)}}z(!1),b(rn,0,3.56,2.16,.96,.9,.16),v("Shutters"),z(!0),v("Glazing",new Xn({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const N of[-.2,.2])for(const k of[-.19,.19])b(ys,N,3.56+k,2.25,.35,.33,.04);v("Hearth light",l);for(const N of[-1,1]){b(rn,N*1.54,3.7,0,3.8,.16,5.04,-N*Nr);for(const k of[-2.54,2.54])b(ki,N*1.54,3.7,k,3.88,.19,.1,-N*Nr)}v("Rafters");for(const N of[-1,1]){for(let k=0;k<11;k++){const H=(10.5-k)*.34,q=k%2*.5;for(let X=0;X<16+q;X++){const K=Math.max(0,X-q)*.314,j=Math.min(16,X+1-q)*.314,ae=(K+j)*.5-2.512;b(a,N*H*Br(Nr),4.9-H*yi(Nr),ae,.4,.085,j-K-.004,-N*(Nr+.075),0,1+.17*yi(k*7.8+X*32.5+N),!0)}}v("Clay shingles")}return b(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),b(Ti,1.68,4.31,-.82,.56,1.97,.53),b(Or,1.68,5.25,-.82,.7,.14,.69),b(rn,1.68,5.33,-.82,.43,.04,.41),v("Ridge and chimney"),o}function fw(s,e,t,n,i,r){return{update(o){},dispose(){}}}function hw(s){return{update(e,t=!1){},dispose(){}}}function dw(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new O,nearest:1/0})),i=new O,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function d(m,x,M,g){m.lerpVectors(x,M,(g-x.y)/(M.y-x.y))}return s.traverseVisible(m=>{if(!f||!(m instanceof lt)||m instanceof Gi||m instanceof tc)return;const x=m.geometry,M=x.getAttribute("position");if(!M)return;const g=x.index,p=x.drawRange.start,E=Math.min(g?.count??M.count,p+x.drawRange.count),b=3*Math.max(1,Math.ceil((E-p)/(3*Math.min(f,768))));function v(P,S){P.fromBufferAttribute(M,g?g.getX(S):S).applyMatrix4(m.matrixWorld)}for(let P=p;P+2<E&&f>0;P+=b){f--,v(i,P),v(r,P+1),v(o,P+2);const S=Math.min(i.y,r.y,o.y),T=Math.max(i.y,r.y,o.y);for(let L=0;L<n.length;L++){const C=n[L],R=e.min.y+u*(L+.45)/n.length;if(!(R>=S&&R<T)||(i.y>R==r.y>R?(d(a,i,o,R),d(c,r,o,R)):(d(a,i,r,R),i.y>R==o.y>R?d(c,r,o,R):d(c,i,o,R)),a.distanceToSquared(c)<4e-4))continue;const z=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(z)&&(z<C.nearest&&(C.nearest=z,C.target.copy(l)),C.lines.length<48&&C.lines.push(a.clone(),c.clone()))}}}),n.filter(m=>m.lines.length)}function f0(s,e,t=()=>0,n=[],i=!0){const r=new et;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new tt},u={value:0},f={value:0},d=new AbortController,m={};function x(ge){typeof ge?.call=="boolean"&&(m.call=ge.call),typeof ge?.micMuted=="boolean"&&(m.micMuted=ge.micMuted),typeof ge?.speaking=="boolean"&&(m.speaking=ge.speaking)}x(window.__summerHints),window.addEventListener("summer:settings",ge=>{x(ge.detail)},{signal:d.signal});const M=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,g=new lt(new Xr(1,40,26),new Bn({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:M,fragmentShader:`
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
    `})),p=new lt(new js(2,2),new Bn({uniforms:{t:o,work:c,voice:f},vertexShader:M,transparent:!0,depthWrite:!1,blending:Xa,fragmentShader:`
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
    `}));r.add(g,p),s.add(r);const E=new on,b=new xn(new Float32Array(1024*3),3),v=new xn(new Float32Array(1024),1),P=new xn(new Float32Array(1024),1);E.setAttribute("opacityScale",P),E.setAttribute("position",b),E.setAttribute("power",v);const S=new xh(E,new Bn({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));S.name="Summer • stardust",S.visible=!1,S.frustumCulled=!1,S.renderOrder=2,s.add(S);const T=new gh(new on,new Ll({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));T.name="Summer • survey",T.renderOrder=1,T.visible=!1,T.frustumCulled=!1,s.add(T);const L=new xn(new Float32Array(6*488),3);T.geometry.setAttribute("position",L);let C=0,R=0;function z(ge,Fe,st=1){C>=v.count||st<=0||Fe<=.001||(b.setXYZ(C,ge.x,ge.y,ge.z),v.setX(C,Fe),P.setX(C++,st))}function N(ge,Fe){R>=L.count||(L.setXYZ(R++,ge.x,ge.y,ge.z),L.setXYZ(R++,Fe.x,Fe.y,Fe.z))}const{clamp:k,smoothstep:H,damp:q}=oi,X=new O,K=new O,j=new O,ae=new O,he=new O,de=new O,Ie=new O,Be=new O,ue=new O,be=ge=>Math.max(-.75,t(ge.x,ge.z));let ee=!1,ie=Number(i),y=0,ze=0,I=0,Xe=0,me=0,_=0,V=0,xe=0,ce=-10,Ne=0,Ee=!1,Ze=!1;const se=new O,U=new O,D=new O,Z=new O,pe=new bt,Ce=new bt;let Me=-1/0;const qe=new O,Ye=new O;let fe=!1,We=0;const $=[];let _e=[];const W=Array.from({length:28},()=>({at:new O,time:-1/0}));let J=-1,le=!1,De=0,He=6,$e=0,Y=!1,Oe=0,ve=-10;const Te=new O,je=new Ss;let Je=!1;function ft(){if(Je)return!1;Je=!0;try{const ge="summer-world-first-flight";if(localStorage.getItem(ge))return!1;localStorage.setItem(ge,"1")}catch{}return!0}const _t=[];let Bt=0,Ct=0,St=0;const Wt=new Map;let Wi=0,os=0,Ln;const Xi=new WeakMap,ai=[];let qi=!1,In;window.addEventListener("summer:locomotion",ge=>{qi=!!ge.detail?.riding},{signal:d.signal});const an=new Vr,Nn=new O,Mn=new O;let en=!0;const Jn=()=>{en=!0};s.addEventListener("childadded",Jn),s.addEventListener("childremoved",Jn),window.addEventListener("summer:terrain-ready",Jn,{signal:d.signal});function Un(){if(en){en=!1,ai.length=0,In=void 0;for(const ge of n)ai.push(ge);for(const ge of s.children){if(ge.userData.summerPart==="boat"&&ge.name==="Rowboat"&&(In=ge),!ge.visible||typeof ge.userData.summerLevelId!="string")continue;let Fe=Xi.get(ge);Fe||(Fe=new On().setFromObject(ge).expandByScalar(.42),Xi.set(ge,Fe)),Fe.isEmpty()||ai.push(Fe)}}}function Ci(ge){for(const Fe of ai){if(!Fe.containsPoint(ge))continue;const{min:st,max:at}=Fe,dt=ge.x-st.x<at.x-ge.x?st.x-.35:at.x+.35,Mt=ge.z-st.z<at.z-ge.z?st.z-.35:at.z+.35;Math.abs(ge.x-dt)<Math.abs(ge.z-Mt)?ge.x=dt:ge.z=Mt}ge.y=Math.max(ge.y,be(ge)+.78)}function wn(ge){Ci(ge);const Fe=r.position;an.direction.subVectors(ge,Fe).setY(0);const st=an.direction.length();if(st<.001)return;an.direction.divideScalar(st),an.origin.copy(Fe);let at=st;for(const dt of ai){if(dt.min.x>Fe.x+14||dt.max.x<Fe.x-14||dt.min.z>Fe.z+14||dt.max.z<Fe.z-14)continue;an.origin.y=dt.max.y-.01;const Mt=dt.containsPoint(an.origin);if(!Mt&&!an.intersectBox(dt,Nn))continue;const wt=Mt?0:an.origin.distanceTo(Nn);wt>st||wt>14||Mt&&Fe.y<dt.max.y||(ge.y=Math.max(ge.y,dt.max.y+.85),Fe.y<dt.max.y+.1&&(at=Math.min(at,Math.max(0,wt-.4))))}at<st&&(ge.x=Fe.x+an.direction.x*at,ge.z=Fe.z+an.direction.z*at)}function Yi(){an.origin.copy(Mn),an.direction.subVectors(r.position,Mn);let ge=an.direction.length();if(!(ge<1e-6)){an.direction.divideScalar(ge);for(const Fe of ai){if(Fe.min.x>Mn.x+ge||Fe.max.x<Mn.x-ge||Fe.min.z>Mn.z+ge||Fe.max.z<Mn.z-ge||Fe.containsPoint(Mn)||!an.intersectBox(Fe,Nn))continue;const st=Nn.distanceTo(Mn);if(!(st>ge)){ge=Math.max(0,st-.015),an.at(ge,r.position);for(const at of["x","y","z"])Math.min(Math.abs(Nn[at]-Fe.min[at]),Math.abs(Nn[at]-Fe.max[at]))<.001&&(K[at]=0)}}}}function Rs(){e.getWorldDirection(de).setY(0).normalize(),Be.set(-de.z,0,de.x),X.copy(e.position).addScaledVector(de,5).addScaledVector(Be,1.7),X.y=k(e.position.y-.37,be(X)+1.25,be(X)+2.8),Un(),Ci(X),r.position.copy(X),U.copy(X),de.subVectors(e.position,X),y=Math.atan2(de.x,de.z),ee=!0}function B(ge,Fe){ee||Rs(),Xe=0,Bt=0,Ct=0,$.length=0,j.copy(ge),Fe?ae.copy(Fe).multiplyScalar(.5).clampScalar(.25,20):(ae.set(1.6,1,1.6),j.y+=ae.y),Ie.subVectors(e.position,j).setY(0),Ie.length()<.3&&Ie.set(1,0,0),Ie.normalize(),Be.set(-Ie.z,0,Ie.x);const st=Be.dot(de.subVectors(r.position,j))>=0?1:-1,at=Math.min(12,Math.max(ae.x,ae.z))+1.4;X.copy(j).addScaledVector(Ie,.88*at).addScaledVector(Be,.47*st*at),X.y=Math.max(be(X),j.y-ae.y)+1.1+Math.min(ae.y*.6,1.5),Un(),Ci(X);const dt=X.distanceTo(r.position);le=dt>4&&Wt.size===0&&ft(),fe=dt>3&&Wt.size===0,We=0,le?(e.getWorldDirection(Z),ue.copy(e.position).addScaledVector(Z,4.2),ue.y=Math.max(ue.y-.2,be(ue)+1.25),Ci(ue)):fe&&(ue.lerpVectors(r.position,X,.52).addScaledVector(Be,st*Math.min(dt*.15,2.4)),ue.y=Math.max(be(ue)+1.6,ue.y+Math.min(2.9,.32*dt)))}function re(ge,Fe){se.copy(ge),xe=St+1.7}function we(){xe=0}function Ae(ge){ee||Rs(),!Ee&&(X.copy(ge),Un(),Ci(X),U.copy(X),Ne=St+2)}function oe(ge,Fe){const st=e.position;if(qi&&In?.visible){const wt=In.rotation.y;return X.copy(In.position),X.x+=1.31*Math.cos(wt)-.85*Math.sin(wt),X.z-=1.31*Math.sin(wt)+.85*Math.cos(wt),X.y+=1.52+.065*Math.sin(1.6*ge),6}const at=Fe&&!Ze&&st.distanceToSquared(U)>625;if(Ze=Fe,(St>=Ne||at)&&(Ne=St+.3,D.subVectors(st,U),at||Math.abs(D.y)<1.65&&D.setY(0).lengthSq()<1.12)){e.getWorldDirection(Z).setY(0).normalize();const wt=Z.z*D.x-Z.x*D.z>0?1:-1;Be.set(-Z.z,0,Z.x),U.copy(st).addScaledVector(Z,at?6:.9).addScaledVector(Be,wt*(at?1.6:1.5)),U.y=k(st.y-.37,be(U)+1.25,be(U)+2.8),Ci(U),Ne=St+1.3}const dt=.54-.4*Math.max(V,Oe);X.copy(U),X.x+=dt*(.52*Math.sin(.62*ge)+.18*Math.cos(1.22*ge)),X.z+=dt*.4*Math.sin(.88*ge),X.y+=.1*Math.sin(ge*1.6)+.11*V;const Mt=2.4+1.35*V;return oi.lerp(Mt,5.4,H(X.distanceTo(r.position),1.8,8))}function Qe(ge){ge.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const Fe=new O;let st,at=1/0;return ge.traverseVisible(dt=>{if(!(dt instanceof lt)||dt instanceof Gi||dt instanceof tc)return;const Mt=dt.geometry;if(!Mt.attributes.position||!Mt.drawRange.count)return;Mt.boundingSphere||Mt.computeBoundingSphere();const wt=Mt.boundingSphere;if(!wt)return;Fe.copy(wt.center).applyMatrix4(dt.matrixWorld);const Kt=Fe.distanceTo(e.position),yn=wt.radius*dt.matrixWorld.getMaxScaleOnAxis();if(Kt>80||yn<.01*Kt||yn>Math.min(12,.72*Kt)||(Fe.project(e),Math.abs(Fe.x)>1||Math.abs(Fe.y)>1||Math.abs(Fe.z)>1))return;const Pi=Fe.x**2+Fe.y**2+.005*Kt;Pi<at&&(st=dt,at=Pi)}),st}function ot(ge){if(!(!ge||ge===r||ge===T||ge===S)){if(ge.userData.summerPart==="game"){const Fe=Qe(ge);if(!Fe)return;ge=Fe}Xi.delete(ge),Jn(),Wt.set(ge.userData.summerLevelId??ge.uuid,ge),os=Math.min(.16,3/Wt.size)}}function rt(ge){for(let Fe=ge;Fe;Fe=Fe.parent){if(!Fe.visible)return!1;if(Fe===s)return!0}return!1}function ht(){const ge=Ln?j:r.position;let Fe=1/0,st="";for(const[Mt,wt]of Wt){if(!rt(wt)){Wt.delete(Mt);continue}const Kt=wt.getWorldPosition(he).distanceToSquared(ge);if(!Number.isFinite(Kt)){Wt.delete(Mt);continue}if(Kt<Fe&&(Fe=Kt,st=Mt),Wt.size>240)break}const at=Wt.get(st);if(!at)return;Wt.delete(st),at.updateWorldMatrix(!0,!0);const dt=new On().setFromObject(at);if(!(dt.isEmpty()||!Number.isFinite(dt.getSize(he).lengthSq()))){Ln=at,pe.copy(at.matrixWorld),xe=0,B(dt.getCenter(he),dt.getSize(new O)),_e=Wt.size?[]:dw(at,dt,e.position);for(const Mt of _e)$.push(Mt.target);if(!$.length){const wt=new Vr(e.position,new O().subVectors(j,e.position).normalize()).intersectBox(dt,new O);$.push(wt??j.clone())}Me=St,me=Math.max(1.45,.15*$.length+.66)+k(r.position.distanceTo(X)*.035,0,.82),le&&(me+=.86),Wt.size&&(X.copy(j),X.y+=ae.y+1.7),Wt.size?kt():Bt=le?.64:Math.min(.34,r.position.distanceTo(X)*.04)}}const vt=new O;function Et(ge){if(ge.updateWorldMatrix(!0,!1),!ge.matrixWorld.equals(pe)&&!(Math.abs(pe.determinant())<1e-9||!Number.isFinite(ge.matrixWorld.determinant()))){Ce.copy(pe).invert().premultiply(ge.matrixWorld),pe.copy(ge.matrixWorld),vt.copy(j),j.applyMatrix4(Ce),qe.subVectors(j,vt),X.add(qe),ue.add(qe);for(const Fe of _e)for(const st of Fe.lines)st.applyMatrix4(Ce);for(const Fe of $)Fe.applyMatrix4(Ce);for(const Fe of _t)Fe.sent>=Me&&Fe.goal.applyMatrix4(Ce)}}const ke=new O,Ut=new O;function Xt(ge,Fe){return ge.copy(Fe).addScaledVector(de.subVectors(e.position,Fe).normalize(),.018)}function vn(){const ge=Xe/Math.max(.1,me-.28);for(let Fe=0;Fe<_e.length;Fe++){const st=_e[Fe],at=(ge-.58*Fe/_e.length)/.38;if(at<0||at>=1)continue;const dt=H(at,0,.45),Mt=H(at,.55,1),wt=Math.sin(Math.PI*at);for(let Kt=0;Kt<st.lines.length;Kt+=2){const yn=st.lines[Kt],Pi=st.lines[Kt+1];Xt(ke,yn),Xt(Ut,Pi),he.lerpVectors(ke,Ut,dt),N(ke.lerp(Ut,Mt),he),Kt%4===0&&z(he,.52,wt)}z(Xt(he,st.target),1.1,wt)}Xe>=Bt&&!Wt.size&&Xe+.32<me&&kt()}function hn(ge){if(ge&&(J<0||St-W[J].time>.018)&&(J=(J+1)%W.length,W[J].at.copy(r.position),W[J].time=St),J<0)return;let Fe;for(let st=0;st<W.length;st++){const at=W[(J+W.length-st)%W.length],dt=1-(St-at.time)/.42;if(dt<=0)break;Fe&&Fe.distanceToSquared(at.at)>.001&&(dt>.5&&N(at.at,Fe),z(at.at,.24+.58*dt,dt*dt*.85)),Fe=at.at}}function kt(){const ge=$[Ct%$.length]??j;_t.length>=16&&_t.shift(),_t.push({goal:ge.clone(),sent:St}),Ct++,Bt=Xe+(Ct<$.length?.16:.36)}function yt(){for(;_t.length&&St-_t[0].sent>1.25;)_t.shift();for(const{goal:ge,sent:Fe}of _t){const st=St-Fe,at=Math.min(1,st/.35),dt=k((st-.35*.55)/(.35*1.2),0,1);if(dt<1){const wt=k(r.position.distanceTo(ge)*.28,.25,9);for(let Kt=0;Kt<=18;Kt++){const yn=dt+(at-dt)*Kt/18;he.lerpVectors(r.position,ge,yn),he.y+=2*wt*yn*(1-yn),Kt&&N(ke,he),ke.copy(he),z(he,(.22+.61*(Kt/18)**5)*(1-dt),.7)}}const Mt=(st-.28)/.9;if(!(Mt<=0||Mt>=1)){z(ge,2.8*(1-Mt),1-H(Mt,.18,.8));for(let wt=0;wt<12;wt++){const Kt=(.2+.75*Mt)*(.6+.18*Math.sin(wt*13));he.copy(ge),he.x+=Kt*Math.sin(2.4*wt),he.z+=Kt*Math.cos(2.4*wt),he.y+=Kt*(.55+Math.sin(3.8*wt))-Mt*Mt*.35,z(he,.45,1-Mt)}}}}const tn=ge=>Math.atan2(Math.sin(ge),Math.cos(ge));let Ft=-10;window.addEventListener("summer:walk",ge=>{const Fe=ge.detail;if(Fe?.code!=="MouseLeft"||!Fe.down||!ee||!r.visible||Ee||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(Z),D.subVectors(r.position,e.position);const st=Z.dot(D);st>0&&st<14&&D.lengthSq()-st*st<.31**2&&(Ft=ve=St)},{signal:d.signal});function jn(ge,Fe,st){if(st&&!ie){Wt.clear();return}if(ee||Rs(),Fe=k(Fe,0,.05),Xe+=Fe,St+=Fe,st){Wt.clear(),ie=Math.max(0,ie-5*Fe),r.scale.setScalar(.225*ie),r.visible=ie>0,T.visible=S.visible=!1,Ee&&U.copy(r.position),Ln=void 0,Ee=fe=!1,me=c.value=0,ce=-10,_t.length=0,K.setScalar(0);for(const Ht of W)Ht.time=-1/0;return}if(Ln&&!rt(Ln)){Ln=void 0,me=0,$.length=0,_e.length=0,_t.length=0,c.value=0;for(const Ht of W)Ht.time=-1/0;ce=-10,Ee=fe=!1,U.copy(r.position)}for(let Ht=0;Ht<4&&Wt.size&&St>=Wi;Ht++)ht(),Wi=Math.max(Wi,St-Fe)+os;const at=Xe<me;at&&Ln&&Et(Ln);const dt=!!m.call&&!!m.speaking,Mt=!!m.call&&!m.micMuted;V=q(V,dt||Mt?1:0,4,Fe),e.getWorldDirection(Z),D.subVectors(r.position,e.position);const wt=D.length(),Kt=!at&&wt<14&&Z.dot(D)>.974*wt;Kt&&!Y&&St-ve>3&&(ve=St),Y=Kt,Oe=q(Oe,Kt?1:0,7,Fe),u.value=1-H(St-ve,.08,1.16),f.value=q(f.value,dt?(.3+.5*Math.abs(Math.sin(ge*9.1)*Math.sin(ge*2.7+1)))*(.6+.4*Math.abs(Math.sin(ge*.9))):0,15,Fe),c.value=q(c.value,at?1:0,6,Fe),Ee&&!at&&(ce=St,Ye.copy(r.position),U.copy(X).addScaledVector(Be,X.dot(Be)>j.dot(Be)?.78:-.78),U.y=k(U.y,be(U)+1.21,be(U)+2.76),Ne=St+2.2,Ln=void 0,fe=!1),Ee=at,ie=Math.min(1,ie+Fe*4),r.visible=!0;const yn=St-ce,Pi=yn<.64?Math.sin(yn*Math.PI/.32)*Math.exp(-3*yn):0,gn=St-Ft,na=!at&&gn<.52?Math.sin(gn*Math.PI/.52):0;Un();let Ks=at?le?3.65:5.8:oe(ge,Mt||dt);if(he.copy(X),fe&&(We+=Fe,r.position.distanceTo(ue)<.72||We>(le?.78:.34)?fe=!1:(he.copy(ue),Ks=le?4.2:7)),at&&!fe&&!Wt.size){const Ht=Math.max(ae.x,ae.z);Ht>7?(he.set(j.x+Math.cos(Xe*1.5)*Ht*.5,0,j.z+Math.sin(Xe*1.5)*Ht*.5),he.y=Math.max(be(he)+3.2+Ht*.07,j.y+ae.y+.78)):(he.addScaledVector(Be,Math.min(1,Ht*.35)*Math.sin(Xe*1.5)),he.y+=.18*Math.sin(Xe*2.6))}if(he.y+=.055*Math.sin(ge*1.45)+.02*Math.sin(ge*2.7)+.28*Pi+.42*na,Mn.copy(r.position),wn(he),K.multiplyScalar(1-2*Ks*Fe).addScaledVector(de.subVectors(he,r.position),Ks*Ks*Fe),r.position.addScaledVector(K,Fe),r.position.y=Math.max(r.position.y,be(r.position)+.78),de.subVectors(r.position,e.position),Math.abs(de.y)<.7){const Ht=de.setY(0).length();Ht<.66&&(Ht<.001&&de.set(1,0,0),de.normalize(),r.position.addScaledVector(de,.66-Ht),K.addScaledVector(de,-Math.min(0,K.dot(de))))}Yi();const Sr=K.length();de.subVectors(at?j:St<xe?se:e.position,r.position),Kt||at||dt||Mt||wt>8||Sr>1.5?De=0:St>He&&(De=Math.sin(ge*1.9)>0?.88:-.91,$e=St+1.6+.4*Math.sin(ge),He=St+7+2*Math.sin(.6*ge));const ac=Math.atan2(de.x,de.z)+De*(1-H(St-$e,-.4,0)),kn=ac+tn(Math.atan2(K.x,K.z)-ac)*H(Sr,3,5),Zs=tn(kn-y)*(1-Math.exp(-7*Fe));y+=Zs;const Fl=k(-Math.atan2(de.y,Math.hypot(de.x,de.z)),-.65,.68);ze=q(ze,Fl*(1-H(Sr,1,7))+.34*H(Sr,1,12)+.03*Math.sin(ge*1.1)+.38*Pi+.06*f.value,9,Fe),I=q(I,.045*Math.sin(ge*.9)+.14*V*Math.sin(.74*ge+1)-k(Zs/Math.max(Fe,.001)*.05,-.3,.3),5,Fe),g.rotation.set(ze,y,I,"YXZ"),Te.copy(de).normalize().applyQuaternion(je.copy(g.quaternion).invert()),l.value.x=q(l.value.x,k(Te.x*1.7,-1,1),11,Fe),l.value.y=q(l.value.y,k(Te.y*1.7,-1,1),11,Fe),p.quaternion.copy(e.quaternion);const ia=.1*na*Math.cos(gn*Math.PI*4);r.scale.set(1-ia*.5,1+ia,1-ia*.5).multiplyScalar(.262*.86*ie*(1+.012*Math.sin(2.3*ge))),p.scale.setScalar(3.25+.8*na+.15*Math.sin(ge*1.69)+.26*f.value+.64*Math.max(Pi,0)),o.value=ge;const qr=Math.min(Math.abs(ge%7.6-2.4),Math.abs(ge%7.6-6.65));if(a.value=H(qr,.018,.1),C=R=0,at&&vn(),hn(at),yt(),_+=Fe*(1+2.5*c.value),yn<.62){const Ht=yn/.62;for(let Js=0;Js<16;Js++){const as=Js*Math.PI/8,xi=.24+.68*Ht;he.copy(Ye),he.x+=Math.cos(as)*xi,he.y+=(.28+.24*Math.sin(as*3))*Ht-.46*Ht*Ht,he.z+=Math.sin(as)*xi,z(he,.48*(1-Ht),ie*(1-Ht))}}for(let Ht=0;Ht<Math.floor(28*c.value);Ht++){const Js=Ht*2.4+_*(.4+.2*Math.cos(Ht*5))*(Ht%2?1:-1),as=(.48+.16*Math.cos(Ht*7))*(1+.5*c.value);he.set(Math.cos(Js)*as,.35*Math.sin(Ht*2.8)+.1*Math.sin(ge*.8+Ht),Math.sin(Js)*as),he.addScaledVector(K,-Math.min(.03+.16*(Ht/28),1.6/Math.max(.1,Sr))),he.add(r.position),z(he,.17+.29*c.value,ie*(.55+.42*Math.sin(Ht*9+ge*2.4)))}T.visible=R>0,T.material.opacity=ie*(.67+.12*Math.sin(ge*5)),T.geometry.setDrawRange(0,R),R&&(L.needsUpdate=!0),S.visible=C>0,E.setDrawRange(0,C),C&&(b.needsUpdate=v.needsUpdate=P.needsUpdate=!0)}function Hn(){d.abort(),s.removeEventListener("childadded",Jn),s.removeEventListener("childremoved",Jn),T.removeFromParent(),T.geometry.dispose(),T.material.dispose(),S.removeFromParent(),E.dispose(),S.material.dispose(),r.removeFromParent(),g.geometry.dispose(),g.material.dispose(),p.geometry.dispose(),p.material.dispose()}return{update:jn,begin:re,finish:we,build:ot,flyTo:Ae,building:()=>Wt.size>0||Xe<me,dispose:Hn,snapshot:()=>({placed:ee,welcomed:Je,riding:qi,yaw:y,pitch:ze,roll:I,pos:r.position.clone(),home:(Ee?X:U).clone()}),restore(ge){ee=ge.placed,Je=ge.welcomed,qi=ge.riding??!1,y=ge.yaw,ze=ge.pitch,I=ge.roll,r.position.copy(ge.pos),U.copy(ge.home)}}}function pw(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=oi,u=1.75*.28,f=1.75*.55,d=1.3,m=r-d,x=r+.24,M=new O(0,Math.max(n(0,0),m),0),g=()=>Math.max(0,r-M.y);let p=!1,E=0;const b=()=>!p&&ee===void 0&&M.y<=m+.001,v=()=>b()&&e.position.y<r;let P=1.62,S=0,T=0,L=-1;const C=new Set,R=new AbortController,z={signal:R.signal};let N=!1,k=0,H=-.15,q=k,X=H,K=0,j=0,ae=0,he=0,de=0,Ie=0,Be=0,ue=0,be=!1,ee,ie=!1,y,ze=!1;const I=()=>document.pointerLockElement===t,Xe=()=>ie||I(),me=()=>C.size>0||be||de>0||he>0||Math.abs(T)>.001||Math.abs(K)+Math.abs(ae)+Math.abs(j)>.01,_=document.createElement("div");_.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",_.hidden=!0,t.parentElement?.append(_);function V(W,J){if(!Number.isFinite(W)||!Number.isFinite(J))return;const le=t.parentElement?.dataset,De=.0025*o(Number(le?.sensitivity)||1,.1,5);q-=W*De,X=o(X+J*De*(le?.invertY==="true"?1:-1),-1.38,1.38)}function xe(){y&&t.hasPointerCapture(y.pointerId)&&t.releasePointerCapture(y.pointerId),y=void 0,ze=!1}function ce(){C.clear(),K=j=de=0,(p||b())&&(ae=0),be=!1,ie=!1,_.hidden=!0,xe(),k=q,H=X,qe()}function Ne(){ce(),I()&&document.exitPointerLock()}function Ee(W,J){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(W)?(J?C.has(W)||(C.add(W),W==="Space"&&!p&&!b()&&ee===void 0&&(de=.13),W==="KeyE"&&!p&&(be=!0),W==="KeyG"&&!N&&ee===void 0&&!v()&&(p=!p,ae=de=0,p||(he=Math.max(0,M.y-n(M.x,M.z))))):C.delete(W),!0):!1}window.addEventListener("summer:walk",W=>{const J=W.detail;if(!J||J.captured===!1)return Ne();J.captured===!0&&(ie=!0,_.hidden=!1),ie&&V(J.dx??0,J.dy??0),typeof J.code=="string"&&typeof J.down=="boolean"&&Ee(J.code,J.down)},z);const Ze=W=>W.code||(W.key===" "?"Space":W.key.length===1?"Key"+W.key.toUpperCase():W.key);window.addEventListener("blur",Ne,z),window.addEventListener("focusin",W=>{W.target!==t&&Ne()},z),window.addEventListener("keydown",W=>{if(!N&&!Xe()||W.defaultPrevented||W.isComposing||W.metaKey||W.ctrlKey||W.altKey)return;const J=W.target===window?document.activeElement:W.target;if(!(J!==t&&J!==document.body&&J!==document.documentElement)){if(W.key==="Tab"||W.key==="Escape"){Xe()&&(W.preventDefault(),Ne());return}Ee(Ze(W),!0)&&W.preventDefault()}},z),window.addEventListener("keyup",W=>Ee(Ze(W),!1),z),document.addEventListener("pointerlockchange",()=>{if(!I())return ce();if(!N)return Ne();xe(),_.hidden=!1},z),document.addEventListener("mousemove",W=>{I()&&V(W.movementX,W.movementY)},z),t.addEventListener("pointerdown",W=>{if(!(!N||Xe()||!W.isPrimary||W.button!==0||y)&&(y=W,t.setPointerCapture(W.pointerId),W.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},z),t.addEventListener("pointermove",W=>{if(!y||y.pointerId!==W.pointerId||Xe())return;const J=W.clientX-y.clientX,le=W.clientY-y.clientY;!ze&&Math.hypot(J,le)<=6||(ze=!0,V(J*1.6,le*1.6),y=W)},z),t.addEventListener("lostpointercapture",W=>{y?.pointerId===W.pointerId&&xe()},z);const se=(W,J)=>n(W,J,M.y+P);function U(W,J){return W*W+J*J<=10816&&!i(W,J,M.y,P)&&se(W,J)<=M.y+.45}function D(W,J,le){if(le<=M.y||W*W+J*J>10816||se(W,J)>le||i(W,J,le,P)||i(M.x,M.z,M.y,P+le-M.y))return!1;let De=M.y,He=le;for(let $e=0;$e<7;$e++){const Y=(De+He)*.5;i(W,J,Y,P)?De=Y:He=Y}return T-=He-M.y,M.y=He,!0}function Z(W,J,le){const De=M.x,He=M.z;if(U(De+W,He+J)||D(De+W,He+J,le)){M.x+=W,M.z+=J;return}let $e=0,Y=0;for(let ft=0;ft<12;ft++){const _t=ft*Math.PI/6,Bt=Math.cos(_t),Ct=Math.sin(_t);U(De+.13*Bt,He+.13*Ct)||($e+=Bt,Y+=Ct)}const Oe=$e*$e+Y*Y;if(Oe<.01)return;const ve=W*$e+J*Y;if(ve>0&&ve*ve>.955*Oe*(W*W+J*J))return;const Te=Math.max(0,ve)/Oe,je=W-Te*$e,Je=J-Te*Y;U(De+je,He+Je)?(M.x+=je,M.z+=Je):U(De+W,He)?M.x+=W:U(De,He+J)&&(M.z+=J)}let pe=0;function Ce(W){if(pe-=W,pe>0)return;pe=.2;const{x:J,y:le,z:De}=M,He=se(J,De);if(!i(J,De,le,P)&&He<=le+.45)return!p&&!b()&&!me()&&!N&&!Xe()&&Math.abs(le-He)>.005&&!i(J,De,le-.025,P);for(let $e=0;$e<=8;$e+=.2){const Y=$e?24:1;for(let Oe=0;Oe<Y;Oe++){const ve=k+Oe*Math.PI*2/Y,Te=J+$e*Math.sin(ve),je=De+$e*Math.cos(ve);if(Te*Te+je*je>10816)continue;const Je=se(Te,je),ft=p||b()||he>0?Math.max(le,Je):Math.max(m,Je);if(!i(Te,je,ft,P)){M.set(Te,ft,je),K=ae=j=de=T=0,he=p?0:Math.max(0,ft-Math.max(Je,m)),qe();return}}}}function Me(W,J){const{x:le,z:De}=M,He=M.y-W,$e=P-J,Y=Math.ceil(Math.max(Math.abs(He),Math.abs(He+$e))/.18);for(let Oe=1;Oe<=Y;Oe++){if(!i(le,De,W+He*Oe/Y,J+$e*Oe/Y))continue;let ve=(Oe-1)/Y,Te=Oe/Y;for(let je=0;je<7;je++){const Je=(ve+Te)*.5;i(le,De,W+He*Je,J+$e*Je)?Te=Je:ve=Je}M.y=W+He*ve,P=J+$e*ve,ae=0,He<0?he=0:T=0;break}}function qe(){e.position.copy(M);const W=T>0&&i(M.x,M.z,M.y,P+T)?0:T;e.position.y+=(ee===void 0?P+W:1.06)+Be,e.rotation.set(H+ue,k,0,"YXZ");const J=Number(b())|Number(v())<<1|Number(p)<<2|+(ee!==void 0)<<3;L!==J&&(L=J,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:b(),underwater:v(),flying:p,riding:ee!==void 0}})))}qe();const Ye=(W,J)=>Number(C.has(W))-Number(C.has(J));function fe(W,J,le){N&&!J&&Ne(),N=J,N&&p&&(p=!1,ae=0,he=Math.max(0,M.y-n(M.x,M.z))),W=o(W,0,.065);const De=Ye("KeyD","KeyA"),He=Ye("KeyS","KeyW"),$e=le?.({position:M,active:N||Xe(),interact:be,throttle:-He,steer:De,dt:W});be=!1;const Y=ee;if(ee=$e,!($e===void 0&&Ce(W))&&!N&&!Xe()&&!me()&&!b()&&Y===void 0&&$e===void 0)return;if($e!==void 0&&(Y===void 0?(k=q=$e,H=X=-.23):(k+=$e-Y,q+=$e-Y)),q+=Ye("ArrowLeft","ArrowRight")*2.2*W,X=o(X+Ye("ArrowUp","ArrowDown")*1.6*W,-1.38,1.38),k=a(k,q,35,W),H=a(H,X,35,W),ue=a(ue,0,13,W),$e!==void 0){K=j=ae=he=de=Be=T=0,qe();return}Y!==void 0&&(P=b()?1.54:1.62);const ve=C.has("ShiftLeft")||C.has("ShiftRight"),Te=b(),je=Ye("Space","KeyC"),Je=c(g(),u*.6,f),ft=p||Te&&(v()||H<-.48)?H:0,_t=je||-He*Math.sin(ft),Bt=He*(je?1:Math.cos(ft)),St=(p?ve?15:6:l(ve?5.2:2.25,ve?4:2.5,Je))/Math.max(1,Math.hypot(De,Bt,_t)),Wt=Math.cos(k),Wi=Math.sin(k),os=p?9:Te?7:14;K=a(K,(Wt*De+Wi*Bt)*St,os,W),j=a(j,(Wt*Bt-Wi*De)*St,os,W);const Ln=M.x,Xi=M.z,ai=Math.ceil(Math.hypot(K,j)*W/.075),qi=!p&&!Te&&!he&&!ae?M.y+.32:M.y;for(let wn=0;wn<ai;wn++)Z(K*W/ai,j*W/ai,qi);const In=M.y,an=P;let Nn=!1;const Mn=se(M.x,M.z);if(p){ae=a(ae,_t*St,10,W);const wn=Math.max(Mn,m),Yi=In+ae*W;M.y=o(Yi,wn,Math.max(70,wn)),Yi!==M.y&&(ae=0),P=a(P,1.62,8,W),he=T=de=0}else if(Te&&Mn<=m){const wn=r-Mn,Yi=l(1.54,.48,c(wn,d,d+.88)),Rs=In+P>r-.16?.68:.055;ae=a(ae,_t?_t*St:Rs,8,W);const B=In+P+ae*W,re=o(B,Mn+Yi,x);re!==B&&(ae=0),M.y=Math.max(Mn,re-1.54),P=re-M.y,he=T=de=0}else{const wn=Math.max(Mn,m);Te&&(ae=0),de>0&&he===0&&!Te&&(ae=6.8,de=0),de=Math.max(0,de-W),ae<=0&&he===0&&Math.abs(In-wn)<=.45?(M.y=wn,Nn=!Te):(M.y=Math.max(wn,In+(ae-12*W)*W),ae=M.y>wn?ae-24*W:0),he=Math.max(0,M.y-wn),P=a(P,b()?1.54:1.62,8,W)}Me(In,an);const en=In-M.y;Nn&&Math.abs(en)>.12&&(T+=en),T=a(o(T,-.35,.35),0,16,W);const Jn=Math.hypot(M.x-Ln,M.z-Xi);if(p||b()||he>0)E=0;else{E+=Jn;const wn=ve?1.12:.76;E>=wn&&(E%=wn,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:g()>.02,sprint:ve}})))}Ie+=Jn;const Un=p||he>0?0:Math.min(1,Jn/Math.max(1e-5,W*5.2));S+=W*2.3+Jn*.85;const Ci=(Math.sin(S)*.02+Math.sin(S*.57)*.014)*c(M.y+P-r,.04,.22);Be=a(Be,b()?Ci:Math.sin(5*Ie)*.035*Un,18,W),qe()}function We(){return{position:M.toArray(),eye:P,stroke:S,stepOffset:T,yaw:k,pitch:H,targetYaw:q,targetPitch:X,distance:Ie,bob:Be,kick:ue,vx:K,vz:j,vy:ae,lift:he,jump:de,nativeCapture:ie,playing:N,rideHeading:ee,flight:p,keys:[...C]}}function $(W){M.fromArray(W.position),p=W.flight??!1,pe=E=0,P=W.eye??1.62,S=W.stroke??0,T=W.stepOffset??0,{yaw:k,pitch:H,targetYaw:q,targetPitch:X,distance:Ie,bob:Be,kick:ue,vx:K,vz:j,vy:ae,lift:he,jump:de,nativeCapture:ie,playing:N,rideHeading:ee}=W,C.clear();for(const J of W.keys)C.add(J);_.hidden=!Xe(),qe()}function _e(){p=be=!1,E=0,ee=void 0,C.clear(),K=j=ae=he=de=Ie=T=Be=ue=S=0,M.set(0,Math.max(n(0,0),m),0),k=q=0,H=X=-.15,P=b()?1.54:1.62,pe=0,Ce(0),qe()}return{position:M,update:fe,captured:Xe,walking:me,swimming:b,waterDepth:g,underwater:v,flying:()=>p,riding:()=>ee!==void 0,snapshot:We,restore:$,reset:_e,cast(){N&&(ue=.019)},dispose(W=!1){R.abort(),xe(),!W&&I()&&document.exitPointerLock(),_.remove()}}}const{sin:Io,cos:Qf,PI:za,hypot:eh}=Math,{clamp:mw}=oi;function fl(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?mw(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function gw(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new O),u=(x,M)=>x*x+M*M<1e4&&e(x,M)>n+.14&&!t(x,M),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function d(x,M,g,p){if(!u(x,M))return!1;l[0].set(x,e(x,M),M);for(let E=1;E<=o;E++){const b=a==="circuit"?(E-1)*2*za/o:a==="slalom"?E===1?0:E%2?-.58:.58:.37*Io((E-1)*1.2),v=Io(g+b),P=Qf(g+b),S=l[E-1],T=E===1&&a!=="circuit"?4:p,L=l[E].set(S.x+T*v,0,S.z+T*P);if(!u(L.x,L.z))return!1;L.y=e(L.x,L.z);for(const R of[-c,c]){const z=L.x+P*R,N=L.z-v*R;if(!u(z,N)||Math.abs(e(z,N)-L.y)>.8)return!1}let C=S.y;for(let R=.21;R<T;R+=.21){const z=S.x+R*v,N=S.z+R*P,k=e(z,N);if(Math.abs(k-C)>.31||k<=n+.14||t(z,N))return!1;C=k}}return!0}const m=Math.atan2(r.x,r.z);for(const x of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const M of[5.6,4.3,3.5])if(d(i.x,i.z,m+x*za/8,M))return l;f.sort(([x,M],[g,p])=>eh(x-i.x,M-i.z)-eh(g-i.x,p-i.z));for(const x of[5.6,4.3,3.5])for(const[M,g]of f)for(let p=0;p<16;p++)if(d(M,g,za*.5+p*za/8,x))return l;return[]}function xw(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new et;u.name="Sun run";const f=new Rn({color:16755991}),d=new Rn({color:16776160}),m=new Rn({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),x=new Rn({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),M=new ko(1,.055,8,56),g=new ko(.97,.019,6,56),p=new ko(1,.108,6,56),E=new ic(1),b=new et;b.add(new lt(M,f),new lt(g,d),new lt(p,x));const v=new lt(M,m),P=new et;for(const fe of[!0,!1]){const We=new lt(E,d);We.scale.set(fe?.105:.25,fe?.32:.085,.1),P.add(We)}b.add(P);const S=new fn,T=new Gi(E,d,26);T.frustumCulled=!1;const L=new Gi(E,f,9);L.frustumCulled=!1,u.add(b,v,T,L);const C=document.createElement("div");C.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const R=document.createElement("div");R.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const z=document.createElement("span"),N=document.createElement("span");z.style.color="#ffe095",R.append(z,N);const k=document.createElement("div");k.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",C.append(R,k);let H;function q(){if(!(document.hidden||!window.AudioContext))try{H??=new AudioContext,H.state==="suspended"&&H.resume().catch(()=>{})}catch{}}function X(fe,We=0){if(!H||H.state!=="running")return;const $=H.currentTime+We,_e=H.createOscillator(),W=H.createGain();_e.frequency.value=329.63*2**(fe/12),W.gain.setValueAtTime(1e-4,$),W.gain.exponentialRampToValueAtTime(.085,$+.009),W.gain.exponentialRampToValueAtTime(1e-4,$+.42),_e.connect(W),W.connect(H.destination),_e.onended=()=>{_e.disconnect(),W.disconnect()},_e.start($),_e.stop($+.43)}let K=fl(!0),j,ae=!1,he=0;const de=fe=>a.toggleAttribute("data-racing",fe);let Ie=[],Be="idle",ue="",be=0,ee=0,ie=0,y=-10,ze=0,I;const Xe=fe=>Math.max(0,fe).toFixed(2)+"s",me={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},_=new O,V=new O;function xe(fe,We){const $=Ie[We-1],_e=Ie[We];fe.position.copy(_e),fe.position.y+=Math.max(1.1,K.radius),fe.rotation.y=Math.atan2($.x-_e.x,$.z-_e.z),fe.scale.setScalar(K.radius)}function ce(){const fe=Ie[ze],We=Ie[ze+1];xe(b,ze+1),v.visible=ze+1<K.count,v.visible&&xe(v,ze+2);for(let $=0;$<L.count;$++)V.lerpVectors(fe,We,($+1)/(L.count+1)),S.position.set(V.x,i(V.x,V.z)+.15,V.z),S.rotation.set(0,b.rotation.y,0),S.scale.set(.045,.06,.135),S.updateMatrix(),L.setMatrixAt($,S.matrix);L.instanceMatrix.needsUpdate=!0}function Ne(){if(!(!Ie.length||c()||l())){if(ae){const[fe,We]=Ie,$=Math.atan2(fe.x-We.x,fe.z-We.z);n.restore({...n.snapshot(),position:fe.toArray(),yaw:$,targetYaw:$,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}Ee()}}function Ee(){Be="ready",ee=ze=ie=0,y=-10,b.visible=L.visible=!0,T.visible=!1,ce(),de(!1),N.style.color="white",z.textContent=me[K.layout],N.textContent="Run through the gold ring to start",k.textContent=""}function Ze(){I?.abort(),I=void 0,u.removeFromParent(),C.remove(),de(!1),Be="idle",Ie=[],j=void 0,ze=ee=be=0}function se(fe,We){if(j=fe,K=fl(fe),e.getWorldDirection(_),Ie=We??gw(K,i,r,o,n.position,_),a.append(C),ie=0,!Ie.length){Be="blocked",de(!1),u.removeFromParent(),z.textContent="No clear route",N.textContent="Try fewer rings",k.textContent="";return}ue="summer.run."+JSON.stringify([K,Ie.map(W=>[W.x.toFixed(1),W.z.toFixed(1)])]);try{be=Number($o.getItem(ue))||0}catch{be=0}if(u.parent||s.add(u),Ee(),I)return;I=new AbortController;const{signal:$}=I,_e=()=>{(ae||Be!=="ready")&&Ne()};window.addEventListener("keydown",W=>{W.repeat||W.isComposing||W.ctrlKey||W.altKey||W.metaKey||W.defaultPrevented||W.target instanceof HTMLElement&&W.target.matches("textarea,input,[contenteditable=true]")||!ae&&!n.captured()||(q(),W.code==="KeyR"&&_e())},{signal:$}),window.addEventListener("summer:walk",W=>{const J=W.detail;J?.code==="KeyR"&&J.down&&_e(),J?.down&&q()},{signal:$}),window.addEventListener("summer:restart",Ne,{signal:$}),t.addEventListener("pointerdown",q,{signal:$})}function U(fe){Be=fe?"expired":"finished",he=ie,de(!1),b.visible=v.visible=L.visible=!1;const We=!fe&&(!be||ee<be);if(We){be=ee;try{$o.setItem(ue,String(be))}catch{}}z.textContent=fe?"Time up":We?"Personal best":"Finished",N.textContent=Xe(ee),k.textContent=(be&&!We?"Best "+Xe(be)+" · ":"")+"R to retry",fe?(X(3),X(-2,.15)):(X(12,.09),X(16,.19),X(19,.3),X(24,.46))}function D(fe,We){return fe.layout===We.layout&&fe.count===We.count&&fe.seconds===We.seconds&&fe.radius===We.radius}function Z(fe){return fe.length&&fe.every((We,$)=>{if(r(We.x,We.z))return!1;if($===0)return!0;for(let _e=.05;_e<1;_e+=.05)if(V.lerpVectors(fe[$-1],We,_e),r(V.x,V.z))return!1;return!0})}function pe(){if(Ie.length)return{rules:K,route:Ie,phase:Be,index:ze,elapsed:ee,time:ie,finishedAt:he,progress:z.textContent,guide:k.textContent}}function Ce(fe,We){if(D(fl(We),fe.rules)){if(!Z(fe.route))return se(We);Ie!==fe.route&&se(We,fe.route),{phase:Be,index:ze,elapsed:ee,time:ie,finishedAt:he}=fe,Be==="running"?(de(!0),z.textContent=fe.progress,ce()):(Be==="finished"||Be==="expired")&&(b.visible=v.visible=L.visible=!1,z.textContent=fe.progress,N.textContent=Xe(ee),k.textContent=fe.guide)}}function Me(fe,We,$=!1){const _e=$!==ae;if(ae=$,!We){Be!=="idle"&&Ze();return}if(j!==We){const le=fl(We);D(le,K)&&Z(Ie)?j=We:se(We)}ie+=fe;const W=l()||c()||!ae&&(n.flying()||n.swimming());if(Be==="blocked"){C.hidden=W||ie>5;return}if(_e){if(ae&&!c())Ne();else if(Ee(),!ae&&!fe)return}if(W){C.hidden=!0,Be==="running"&&!l()&&Ee(),de(!1);return}if((Be==="expired"||Be==="finished")&&!ae&&ie-he>5&&(Ee(),ie=12),Be==="running"&&!a.hasAttribute("data-racing")&&de(!0),C.hidden=!1,Be==="running"||Be==="ready"){if(P.rotation.z=ie*.84,P.position.y=.09*Io(ie*3),x.opacity=.23+.08*Qf(ie*4),Be==="running"){ee+=fe;const Oe=K.seconds-ee;if(N.textContent=Xe(K.seconds?Oe:ee),N.style.color=K.seconds&&Oe<3?"#ffb99b":"white",K.seconds&&Oe<=0){U(!0);return}}const le=Ie[ze+1],De=le.x-n.position.x,He=le.z-n.position.z,$e=eh(De,He);e.getWorldDirection(_);const Y=Math.atan2(_.x*He-_.z*De,_.x*De+_.z*He);Be==="ready"&&!ae&&ie>9&&($e>6||Math.abs(Y)>1)&&(C.hidden=!0),Math.abs(Y)>.78?k.textContent=Y<0?"← Turn left":"Turn right →":Be==="running"?k.textContent="Shift to sprint · R to retry":k.textContent="WASD to move · Shift to sprint"+(be?" · Best "+Xe(be):""),$e<=K.radius*.92&&Math.abs(n.position.y-le.y)<1.6&&(y=ie,T.position.copy(b.position),T.rotation.copy(b.rotation),X([0,2,4,7,9,12,14,16][ze%8]),n.cast(),Be="running",de(!0),z.textContent=++ze+" / "+K.count,N.textContent=Xe(K.seconds?K.seconds-ee:ee),ze===K.count?U(!1):ce())}const J=ie-y;if(T.visible=J<.54,T.visible){const le=J/.54;for(let De=0;De<T.count;De++){const He=De*za*2/T.count,$e=K.radius*(.8+le*(.8+.3*Io(De*3)));S.position.set(Qf(He)*$e,Io(He)*$e-le*le*.7,Io(De)*le),S.rotation.set(le,He,He+le),S.scale.set(.17,.035,.06).multiplyScalar(1-le),S.updateMatrix(),T.setMatrixAt(De,S.matrix)}T.instanceMatrix.needsUpdate=!0}}function qe(){Ze(),H&&H.close().catch(()=>{}),T.dispose(),L.dispose();for(const fe of[M,g,p,E,d,f,m,x])fe.dispose()}function Ye(){return{phase:Be,gate:ze,total:K.count,elapsed:ee,best:be}}return{update:Me,state:Ye,save:pe,resume:Ce,dispose:qe}}const Na=new O;function Ui(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Na.copy(e),Na[n]=0,Na.normalize();const l=.5*o/(o+a),u=1-Na.angleTo(s)/c;return Math.sign(Na[t])===1?u*l:a/(o+a)+l+l*(1-u)}class vw extends $s{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new O,c=new O,l=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new O,M=.5/i;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*M,c.y-=Math.sign(c.y)*M,c.z-=Math.sign(c.z)*M,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*r,u[g+1]=l.y*Math.sign(a.y)+c.y*r,u[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),d[p+0]=Ui(x,c,"z","y",r,n),d[p+1]=1-Ui(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[p+0]=1-Ui(x,c,"z","y",r,n),d[p+1]=1-Ui(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[p+0]=1-Ui(x,c,"x","z",r,e),d[p+1]=Ui(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[p+0]=1-Ui(x,c,"x","z",r,e),d[p+1]=1-Ui(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[p+0]=1-Ui(x,c,"x","y",r,e),d[p+1]=1-Ui(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[p+0]=Ui(x,c,"x","y",r,e),d[p+1]=1-Ui(x,c,"y","x",r,t);break}}}const h0={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},th=Math.PI/180;function yw([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new vw(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new Xr(.5,20,12):new Vi(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:d,normal:m,uv:x}=f.attributes,M=new xt(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),g=new Float32Array(d.count*3),p=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let E=0;E<d.count;E++){let b=x.getX(E),v=x.getY(E);if(u){const S=Math.floor(E*3/d.count),T=S===0?o:i,L=S===1?o:r;b*=T/l,v*=L/l,a==="planks"&&L>T&&([b,v]=[v,-b])}else s!=="ball"&&Math.abs(m.getY(E))>.9999?(b*=i/l,v*=o/l):(b*=p,v*=r/l);x.setXY(E,b+e*.317,v+n*.413);const P=.88+.12*(d.getY(E)/r+.5);g[3*E]=M.r*P,g[3*E+1]=M.g*P,g[3*E+2]=M.b*P}return f.setAttribute("color",new xn(g,3)),f.clearGroups(),f.rotateY(c*th).translate(e,t,n)}function _w(s){const e=new et;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new et;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(h0,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(yw(a,c==="paint"?1:h0[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Xn({roughness:.7}):qM(a);l.vertexColors=!0;const u=new lt(c.length===1?c[0]:qb(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return nh.delete(s),e}function bw(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const d=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:d,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*th),cos:Math.cos(u*th)})}return{radius:e,bodies:t}}const nh=new WeakMap;function _m(s){let e=nh.get(s);return e||(e=bw(s),nh.set(s,e)),e}function Mw(s){return _m(s).radius}function ww(s,e,t,n,i=0,r=1.62){for(const o of _m(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const E=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-E*E))}const u=e-o.x,f=t-o.z,{sin:d,cos:m}=o,x=o.a*l,M=o.b*l,g=Math.abs(u*m-f*d),p=Math.abs(u*d+f*m);if(!(g>x+n||p>M+n)){if(o.box){if(g<=x&&p<=M||Math.max(0,g-x)**2+Math.max(0,p-M)**2<n*n)return!0}else if(x===M){if(g*g+p*p<=(x+n)**2)return!0}else if((g/(x+n))**2+(p/(M+n))**2<=1)return!0}}return!1}function Sw(s,e,t,n,i=-.75,r){const o=YM(),a=new Map;new O,new O,new O,new O,new O;const c=new tv;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(g,p,E,b,v=!1){let P=1/0,S=-1/0;const T=v?12:2;for(let R=-T;R<=T;R++){const z=2.76*R/T;for(let N=-T;N<=T;N++){const k=2.15*N/T,H=t(g+b*z+E*k,p-E*z+b*k);P=Math.min(P,H),S=Math.max(S,H)}}const L=t(g+3.14*E,p+3.14*b),C=Math.max(L,S-.2);return{lo:P,hi:S,entry:L,base:C}}function d(g,p,E=p){}function m(g){g.removeFromParent(),g.traverse(p=>{if(p instanceof lt){p.geometry.dispose();for(const E of[p.material].flat())E.dispose()}})}function x(g,p,E,b){if(g!=="bridge"&&g!=="house"&&g!=="tower")return{y:g==="water"||g==="boat"?i:t(p,E),depth:0,drop:0};const v=Math.sin(b),P=Math.cos(b),{lo:S,hi:T,base:L,entry:C}=f(p,E,v,P,!0);let R=L,z=S;if(g==="bridge"){const N=[-5,5].map(k=>t(p+k*v,E+k*P));R=Math.max(i+.06,...N.map(k=>k-.11)),z=Math.min(...N);for(const k of[-1.48,1.48])for(const H of[-5.39,-4.61,4.61,5.39])z=Math.min(z,t(p+k*P+H*v,E-k*v+H*P))}else g==="tower"&&(R=Math.max(t(p,E),T-.5));return{y:R,depth:R-z,drop:L-C}}function M(g=[],p=!0){if(!Array.isArray(g))return;const E=new Set;for(const v of g){if(!(v?.kind==="prop"?Array.isArray(v.pieces)&&v.pieces.length&&v.pieces.every(S=>Array.isArray(S)&&["box","ball","cylinder","cone"].includes(S[0])&&S.length>=8&&S.slice(1,7).every(Number.isFinite)&&Math.min(S[4],S[5],S[6])>0&&typeof S[7]=="string"&&Number.isFinite(S[8]??0)):["house","tower","bridge"].includes(v?.kind))||!v.id||E.has(v.id)||![v.x,v.z,v.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");E.add(v.id)}const b=new Set(a.keys());for(const v of g){b.delete(v.id);const P=JSON.stringify(v),S=a.get(v.id);if(S?.key===P)continue;const T=JSON.stringify([v.kind,v.x,v.z,v.yaw,v.color,v.pieces,v.anchor]);if(S?.structure===T){lw(S.group,v.style,v.finishes),Object.assign(S.group.userData,{style:v.style,finishes:v.finishes}),p&&n.build(S.group),S.key=P;continue}const{x:L,z:C}=v,R=v.yaw??0,z=v.kind==="prop"?v.pieces:void 0,{y:N,depth:k,drop:H}=x(z&&v.anchor==="water"?"water":v.kind,L,C,R),q=z?_w(z):uw(v.kind,v.color,v.style,v.finishes,k,H);q.userData.summerPart=v.kind,q.userData.summerLevelId=v.id,Object.assign(q.userData,{style:v.style,finishes:v.finishes,stepDrop:H}),z&&(q.userData.pieces=z,q.userData.radius=Math.max(.6,Mw(z)+.28)),q.position.set(L,N,C),q.rotation.y=R,S&&m(S.group),s.add(q),a.set(v.id,{key:P,structure:T,group:q}),p&&n.build(q)}for(const v of b)m(a.get(v).group),a.delete(v)}return{sync:M,look:d,foundation:x,target:()=>l,baseHeight:(g,p,E,b=0)=>x(g,p,E,b).y,ids:()=>[...a.keys()],object:g=>a.get(g)?.group,floor(g,p,E){let b;for(const{group:v}of a.values()){const P=g-v.position.x,S=p-v.position.z;if(P*P+S*S>36)continue;const T=Math.sin(v.rotation.y),L=Math.cos(v.rotation.y),C=E===void 0?void 0:E-v.position.y,R=cw(v.name,P*L-S*T,P*T+S*L,v.userData.stepDrop,C);R!==void 0&&(b=Math.max(b??-1/0,v.position.y+R))}return b},update(g){let p=!1;for(const{group:E}of a.values())ow(E,e.position,g)&&(p=!0);return p},blocks(g,p,E,b){for(const{group:v}of a.values()){const P=g-v.position.x,S=p-v.position.z;if(P*P+S*S>(v.userData.radius??6)**2)continue;const T=Math.sin(v.rotation.y),L=Math.cos(v.rotation.y),C=E===void 0?void 0:E-v.position.y;if(v.userData.pieces){if(ww(v.userData.pieces,P*L-S*T,P*T+S*L,.28,C,b))return!0}else if(aw(v.name,P*L-S*T,P*T+S*L,.28,v,C,b))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:g}of a.values())m(g)}}}const Ew=!1,Tw=!1,Aw="day",Rw=[],Cw={rings:Ew,swing:Tw,mood:Aw,builds:Rw};document.documentElement.dataset.summerSketch="true";const{view:bn,part:ri,commit:d0,current:p0}=Xb(),{scene:ei,renderer:To,canvas:hr,camera:fi}=bn,hl=ri("sound",hw,hr.parentElement),Ao="levels/main.level.json",m0=RM,g0=void 0;if(m0!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),hl.update(a,!0),n.update(bn.time+=o,o,a||!n.building())},e=function(o){if(!p0())return;bn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=ri("game",LM,m0,bn),n=ri("gameCompanion",f0,ei,fi,void 0,void 0,!1);bn.ground=()=>0,bn.collisions=()=>!1,To.shadowMap.enabled=To.shadowMap.autoUpdate=!0;const i=d0(void 0,{activeScene:Ao,getState:()=>({game:t.state(),eye:fi.position.toArray(),direction:fi.getWorldDirection(new O).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),hl.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:d.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:x.save(),race:m.save()}},e=function(T){c.restore(T.boat),l.restore(T.rowing);const L=T.relay&&!p.swing?T.relay.home:T.player;d.restore({...L,keys:[],playing:!1,nativeCapture:bn.nativeCapture}),p.swing&&T.relay&&x.resume(T.relay),!p.swing&&p.rings&&T.race&&m.resume(T.race,p.rings)},t=function(T,L){const C=bn.time+=T;d.update(T,L,c.control),x.update(T,L,p.swing),f.update(T)&&(To.shadowMap.needsUpdate=!0),f.look(C,L||d.captured()||d.walking(),d.captured()),g.update(L),hl.update(L),m.update(T,!p.swing&&p.rings,L),i.update(C),o.update(C),u.update(C,T,L),c.update(C,L),l.update(C,T,L,d.position,p.rowing),M.update(L,p.mood),r.update(fi.position),a.update(C);const R=new Set(p.builds?.map(H=>H.id)??[]),z=new Set([]);if(g0?.previousLevel!==p.activeScene||!R.equals(z)||g0?.irrigationCached===!1){p.irrigation={};for(const H of p.builds??[])if(H.kind==="plot"&&H.x!==void 0&&H.z!==void 0){const X=Math.hypot(H.x,H.z)<30&&Math.abs((H.y??0)-E)<5;p.irrigation[H.id]=X;const K=f.object(H.id);K&&(K.traverse(j=>{j.userData&&j.userData.waterDrop&&(j.userData.waterDrop.visible=X),j.userData&&j.userData.glowMat&&(j.material.opacity=X?1:.7,j.material.needsUpdate=!0)}),H.watered=X)}}},n=function(T){if(!p0())return;bn.frame=requestAnimationFrame(n);const L=v.getMode()==="play";if(!L&&!d.captured()&&!d.walking()&&T>S&&T-S<32.333333333333336)return;const C=Math.min(.06,(T-S)/1e3);S=T,L||t(C,!1),v.tick(C,R=>t(R,!0))};bn.parts.has("game")&&(fi.copy(new Zn(68,fi.aspect,.08,1200),!1),ei.background=ei.environment=ei.fog=null);const i=ri("mountains",OM,ei),r=ri("valley",DM,ei,To),o=ri("grass",JM,ei,r.ground),a=ri("water",BM,ei,To,fi),c=ri("boat",$M,ei,a.level,hr.parentElement,r.ground,bn.blocks),l=ri("rowingChallenge",GM,ei,hr.parentElement,a.level,c),u=ri("summer",f0,ei,fi,r.ground,r.avoidance),f=ri("site",Sw,ei,fi,r.ground,u,a.level,r.clearSite);bn.ground=(T,L,C)=>f.floor(T,L,C)??r.ground(T,L);const d=ri("player",pw,ei,fi,hr,bn.support,bn.blocks,a.level),m=ri("pulse",xw,ei,fi,hr,d,bn.support,bn.blocks,a.level),x=ri("swing",sw,ei,fi,hr,d),M=ri("direction",tw,ei,hr),g=ri("hand",fw,ei,fi,hr,f,bn.place,bn.finish);let p=Cw;const E=-.75;f.sync(p.builds,!1),p.irrigation=p.irrigation??{};let b;bn.bridge?.getMode()==="play"&&(b=s());const v=d0(d,{activeScene:Ao,getState:()=>({swimming:d.swimming(),underwater:d.underwater(),flying:d.flying(),swing:x.state(),mood:M.state(),rowing:l.state(),race:m.state(),player:d.position.toArray(),boat:c.state(),rings:p.rings,builds:f.ids(),eye:fi.position.toArray(),direction:fi.getWorldDirection(new O).toArray(),target:f.target()}),setMode(T){const L=T==="play";hl.update(L),g.update(L),L&&(b&&(m.update(0,!p.swing&&p.rings,!1),x.update(0,!1,p.swing)),b??=s(),c.reset(),l.reset(),d.reset()),m.update(0,!p.swing&&p.rings,L),x.update(0,L,p.swing),L||(d.update(0,!1),b&&(e(b),b=void 0),f.look(bn.time,!1))},loadScene:P},u.build,t);window.addEventListener("summer:water-plot",T=>{const L=p.builds?.filter(C=>C.kind==="plot")??[];for(const C of L){p.irrigation||(p.irrigation={}),p.irrigation[C.id]=!0;const R=f.object(C.id);R&&R.traverse(z=>{z instanceof lt&&(z.userData&&z.userData.glowMat&&(z.userData.glowMat.opacity=1),z.material&&(z.material.needsUpdate=!0))})}});async function P(T){const L=++bn.levelVersion;if(T.replace(/^\.\//,"")!==Ao)throw new Error("Unknown level "+T);const C=await fetch("./"+Ao,{cache:"no-store"});if(!C.ok)throw new Error("Cannot load "+Ao);const R=await C.json();if(L===bn.levelVersion){if(!Array.isArray(R?.builds))throw new Error("Incomplete level. Kept the current world.");if(bn.options.loadScene!==P)return bn.options.loadScene?.(Ao);f.sync(R.builds),To.shadowMap.needsUpdate=!0,p=R}}let S=performance.now();n(S)}document.querySelector("#summer-loader")?.remove();const Pw=document.getElementById("loader-overlay"),Lw=document.getElementById("loader-percent");document.getElementById("loader-subtext");const Iw=document.getElementById("loader-progress-fill");setTimeout(()=>{Pw.classList.add("is-hidden")},1e3);let Ua=0;const Dw=setInterval(()=>{Ua+=Math.random()*15,Ua>=95&&(Ua=95,clearInterval(Dw)),Lw.textContent=Math.round(Ua)+"%",Iw.style.width=Ua+"%"},200);
